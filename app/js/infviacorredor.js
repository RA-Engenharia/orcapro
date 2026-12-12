/* =====================================================================
 * infviacorredor.js — CORREDOR DA VIA (INF-4, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *
 * O QUE FAZ  eixo (js/infeixo.js) + greide (js/infeixoperfil.js) + seção-tipo (js/infviasecao.js) + terreno (BimTerreno.superficie) →
 *   · uma SEÇÃO a cada `passo` m, em cada ponto notável do eixo e do greide e nas fronteiras de região;
 *   · TALUDE até o terreno nas duas bordas (corte sobe a 1/corteH, aterro desce a 1/aterroH; banqueta opcional — as mesmas convenções e os mesmos padrões
 *     da terraplenagem, js/infterraplenagem.js; o pé é achado onde terreno = projeto: passos de 0,25 m, bissecção);
 *   · VOLUMES de corte e de aterro (plataforma até a FORMAÇÃO, e talude), volumes por CAMADA do pavimento (m³), ÁREAS (revestimento, sarjeta, calçada, canteiro, m²)
 *     e COMPRIMENTOS (meio-fio, sarjeta, m);
 *   · a malha 3D (pista, sarjeta, meio-fio, calçada, canteiro, talude) e o recorte do terreno sob a pista (sem sobreposição nem buraco);
 *   · Brückner pelo eixo (js/infterrabruckner.js).
 *
 * O MÉTODO DOS VOLUMES (é dinheiro, por isso escrito aqui)
 *   Em cada seção, a área é EXATA sobre a triangulação do terreno: o terreno ao longo da linha da seção é linear entre cruzamentos com as arestas do TIN; a diferença
 *   d = terreno − projeto é linear em cada pedaço, e a área e o momento ∫ off·dA saem em forma fechada. Entre duas seções:
 *        V = L · ( Ā − k · M̄ ),   Ā e M̄ = médias de área e de momento (∫ off dA, off + à direita) das duas seções, k = curvatura do eixo no meio do intervalo (1/m, + à direita)
 *   O termo k·M̄ é a correção de curvatura (teorema de Pappus): a faixa mais externa é mais longa que o eixo. Em reta (k = 0) é a média das áreas. Em curva circular com
 *   seção constante é EXATO. A média das áreas só é exata onde a área varia linearmente com a estaca: onde o terreno muda de plano entre seções a diferença para o volume
 *   verdadeiro fica no relatório da terraplenagem (mesma limitação, mesmo método de js/infeixosecao.js).
 *   Espessura de camada: VERTICAL (a normal ao greide difere por cos θ).
 *
 * Teste: node tools/test-infviacorredor.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function PF() { return dep("InfEixoPerfil", "./infeixoperfil.js"); }
  function SE() { return dep("InfEixoSecao", "./infeixosecao.js"); }
  function VS() { return dep("InfViaSecao", "./infviasecao.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function BR() { return dep("InfTerraBruckner", "./infterrabruckner.js"); }
  function TP() { return dep("InfTerraplenagem", "./infterraplenagem.js"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fmt(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  var PADROES = { passo: 10, corteH: 1.0, aterroH: 1.5, passoPe: 0.25, distMax: 80 };

  /* ------------------------------------------------------------------ ÁREA E MOMENTO (exatos) DE UMA POLILINHA DE PROJETO × TERRENO */
  function acum(R, o0, d0, o1, d1) {
    var L = o1 - o0; if (L <= 1e-12) return;
    function pedaco(a, da, b, db, sinal) {   /* d linear ≥ 0 (sinal +1: corte) ou ≤ 0 (−1: aterro) em [a, b] */
      var dd0 = Math.abs(da), dd1 = Math.abs(db), l = b - a; if (l <= 1e-15) return;
      var A = (dd0 + dd1) / 2 * l, M = l / 6 * (dd0 * (2 * a + b) + dd1 * (a + 2 * b));
      if (sinal > 0) { R.cA += A; R.cM += M; } else { R.aA += A; R.aM += M; }
    }
    if (d0 >= 0 && d1 >= 0) pedaco(o0, d0, o1, d1, 1);
    else if (d0 <= 0 && d1 <= 0) pedaco(o0, d0, o1, d1, -1);
    else { var tz = o0 + L * d0 / (d0 - d1); if (d0 > 0) { pedaco(o0, d0, tz, 0, 1); pedaco(tz, 0, o1, d1, -1); } else { pedaco(o0, d0, tz, 0, -1); pedaco(tz, 0, o1, d1, 1); } }
  }
  /* verts = [{off, y}] (projeto), crescente em off (degrau = dois pontos com o mesmo off). Terreno ao longo da normal da seção em sc. */
  function integra(S, sc, nn, verts) {
    var P = PF(), R = { cA: 0, cM: 0, aA: 0, aM: 0, falhas: 0 };
    function pt(off) { return [sc.x + nn[0] * off, sc.z + nn[1] * off]; }
    function ter(off) { var q = pt(off); return P.cotaTol(S, q[0], q[1], sc.x, sc.z); }
    for (var i = 0; i + 1 < verts.length; i++) {
      var a = verts[i], b = verts[i + 1], L = b.off - a.off; if (L <= 1e-9) continue;
      var qa = pt(a.off), qb = pt(b.off), ts = P.cruzamentos(S, qa[0], qa[1], qb[0], qb[1]), os = [a.off], j;
      for (j = 0; j < ts.length; j++) { var o = a.off + ts[j] * L; if (o - os[os.length - 1] > 1e-9 && b.off - o > 1e-9) os.push(o); }
      os.push(b.off);
      var yp = function (o) { return a.y + (b.y - a.y) * (o - a.off) / L; };
      var dprev = null, oprev = null;
      for (j = 0; j < os.length; j++) {
        var t = ter(os[j]), d = t == null ? null : t - yp(os[j]);
        if (j > 0) { if (d == null || dprev == null) R.falhas++; else acum(R, oprev, dprev, os[j], d); }
        dprev = d; oprev = os[j];
      }
    }
    return R;
  }

  /* ------------------------------------------------------------------ TALUDE */
  /* o desnível acumulado F(dist) do talude com banqueta: sobe/desce a `alturaH` de desnível, segue `largura` na horizontal, repete */
  function vertsTalude(H, bAlt, bLarg, dist) {
    var v = [[0, 0]], x = 0, y = 0;
    if (!(bAlt > 0 && bLarg > 0)) { v.push([dist, dist / H]); return v; }
    var segH = bAlt * H;
    while (x < dist - 1e-9) {
      var dx = Math.min(segH, dist - x); x += dx; y += dx / H; v.push([x, y]);
      if (x >= dist - 1e-9) break;
      dx = Math.min(bLarg, dist - x); x += dx; v.push([x, y]);
    }
    return v;
  }
  function desnivel(H, bAlt, bLarg, d) {
    if (!(bAlt > 0 && bLarg > 0)) return d / H;
    var seg = bAlt * H, per = seg + bLarg, n = Math.floor(d / per), r = d - n * per;
    return n * bAlt + Math.min(r, seg) / H;
  }
  /* pé do talude para um lado (lado = ±1); devolve { tipo, dist, pts: [{off, y}] (da borda ao pé, em ordem a partir da borda), aviso } */
  function acharPe(S, sc, nn, lado, offB, yB, tal, avisos, estaca) {
    var P = PF();
    function ter(dist) { var o = offB + lado * dist, q = [sc.x + nn[0] * o, sc.z + nn[1] * o]; return P.cotaTol(S, q[0], q[1], sc.x, sc.z); }
    var t0 = ter(0); if (t0 == null) { avisos.push("Estaca " + estaca + ": a borda da " + (lado > 0 ? "direita" : "esquerda") + " está fora da área levantada: sem talude."); return null; }
    var g0 = t0 - yB;
    if (Math.abs(g0) < 1e-9) return { tipo: "zero", dist: 0, pts: [{ off: offB, y: yB }] };
    var corte = g0 > 0, H = corte ? tal.corteH : tal.aterroH, sg = corte ? 1 : -1;
    function proj(d) { return yB + sg * desnivel(H, tal.bAlturaH, tal.bLargura, d); }
    function gap(d) { var t = ter(d); return t == null ? null : t - proj(d); }
    var st = tal.passoPe, d = 0, gprev = g0, achou = false, dmax = tal.distMax, dprev = 0;
    while (d < dmax) {
      var dn = Math.min(dmax, d + st), gg = gap(dn);
      if (gg == null) { avisos.push("Estaca " + estaca + ": o talude da " + (lado > 0 ? "direita" : "esquerda") + " sai da área levantada: pé na borda do levantamento."); d = dprev = d; achou = true; break; }
      if ((gprev > 0) !== (gg > 0) || Math.abs(gg) < 1e-12) {
        var lo = d, hi = dn, glo = gprev;
        for (var it = 0; it < 60; it++) { var mid = (lo + hi) / 2, gm = gap(mid); if (gm == null) { hi = mid; continue; } if ((glo > 0) === (gm > 0)) { lo = mid; glo = gm; } else hi = mid; }
        d = (lo + hi) / 2; achou = true; break;
      }
      dprev = d; d = dn; gprev = gg;
    }
    if (!achou) { avisos.push("Estaca " + estaca + ": o talude da " + (lado > 0 ? "direita" : "esquerda") + " não encontrou o terreno em " + fmt(dmax, 0) + " m: pé limitado a esse alcance."); d = dmax; }
    var pts = vertsTalude(H, tal.bAlturaH, tal.bLargura, d).map(function (p) { return { off: offB + lado * p[0], y: yB + sg * p[1] }; });
    return { tipo: corte ? "corte" : "aterro", dist: d, pts: pts, H: H };
  }

  /* ------------------------------------------------------------------ AMOSTRAGEM */
  function curvatura(A, s, passo) {
    var X = EX(), d = Math.min(0.25, passo / 4), s0 = Math.max(A.def.estacaInicial, s - d), s1 = Math.min(A.sFim, s + d);
    if (s1 - s0 < 1e-9) return 0;
    var a0 = X.coordenada(A, s0, 0).az, a1 = X.coordenada(A, s1, 0).az, da = a1 - a0;
    while (da > Math.PI) da -= 2 * Math.PI; while (da <= -Math.PI) da += 2 * Math.PI;
    return da / (s1 - s0);   /* + horário = curva à direita */
  }
  function lista(def, A, G) {
    var X = EX(), passo = def.passo > 0 ? def.passo : PADROES.passo, out = [], s0 = A.def.estacaInicial, s1 = A.sFim, k;
    /* a faixa de estacas do corredor (interseção: a via secundária só existe a partir da esquina) e as marcas extras (fronteiras das aberturas) */
    var lim0 = Math.max(s0, fin(def.sIni) ? def.sIni : s0), lim1 = Math.min(s1, fin(def.sFim) ? def.sFim : s1);
    X.estacas(A, passo, true).forEach(function (e) { out.push({ s: e.s, tipo: e.tipo, rotulo: e.rotulo }); });
    arr(G && G.notaveis).forEach(function (nv) { if ((nv.tipo === "PCV" || nv.tipo === "PTV" || nv.tipo === "MAX" || nv.tipo === "MIN") && nv.s >= s0 - 1e-9 && nv.s <= s1 + 1e-9) out.push({ s: nv.s, tipo: nv.tipo, rotulo: nv.rotulo }); });
    var fronteiras = [];
    regioesNorm(def).forEach(function (r) { [r.s0, r.s1].forEach(function (v) { if (fin(v) && v > s0 + 1e-9 && v < s1 - 1e-9) { out.push({ s: v, tipo: "REGIAO", rotulo: "região" }); fronteiras.push(v); } }); if (r.transicao > 0 && fin(r.s0)) out.push({ s: Math.min(s1, r.s0 + r.transicao), tipo: "REGIAO", rotulo: "fim da transição" }); });
    arr(def.estacoesExtras).forEach(function (v) { if (fin(v) && v > lim0 + 1e-9 && v < lim1 - 1e-9) out.push({ s: v, tipo: "MARCA", rotulo: "marca" }); });
    out.push({ s: lim0, tipo: "ESTACA", rotulo: "" }); out.push({ s: lim1, tipo: "ESTACA", rotulo: "" });
    out = out.filter(function (e) { return e.s >= lim0 - 1e-9 && e.s <= lim1 + 1e-9; });
    out.sort(function (a, b) { return a.s - b.s; });
    var u = []; out.forEach(function (e) { var l = u[u.length - 1]; if (l && Math.abs(l.s - e.s) < 1e-6) { if (l.tipo === "ESTACA" && e.tipo !== "ESTACA") { l.tipo = e.tipo; l.rotulo = e.rotulo; } } else u.push({ s: e.s, tipo: e.tipo, rotulo: e.rotulo }); });
    /* nas fronteiras de região há DUAS seções no mesmo ponto (a de antes e a de depois): o intervalo anterior fecha com a seção antiga, o seguinte abre com a nova */
    var v2 = []; u.forEach(function (e) {
      if (fronteiras.some(function (f) { return Math.abs(f - e.s) < 1e-6; })) { v2.push({ s: e.s, tipo: e.tipo, rotulo: e.rotulo, lado: -1 }); v2.push({ s: e.s, tipo: e.tipo, rotulo: e.rotulo, lado: 1 }); }
      else v2.push({ s: e.s, tipo: e.tipo, rotulo: e.rotulo, lado: 0 });
    });
    /* RAMOS: os cortes (a pista que atravessa a interseção em cruz) separam o corredor em trechos que não se ligam */
    var cortes = arr(def.cortes).filter(function (c) { return fin(c.s0) && fin(c.s1) && c.s1 > c.s0; }).sort(function (a, b) { return a.s0 - b.s0; });
    if (!cortes.length) return v2;
    var lim = [], cur = lim0;
    cortes.forEach(function (c) { if (c.s0 > cur + 1e-9) lim.push([cur, c.s0]); cur = Math.max(cur, c.s1); });
    if (cur < lim1 - 1e-9) lim.push([cur, lim1]);
    var out2 = [];
    lim.forEach(function (r, ri) {
      var has0 = false, has1 = false;
      v2.forEach(function (e) { if (e.s >= r[0] - 1e-9 && e.s <= r[1] + 1e-9) { out2.push({ s: e.s, tipo: e.tipo, rotulo: e.rotulo, lado: e.lado, ramo: ri }); if (Math.abs(e.s - r[0]) < 1e-9) has0 = true; if (Math.abs(e.s - r[1]) < 1e-9) has1 = true; } });
      if (!has0) out2.push({ s: r[0], tipo: "MARCA", rotulo: "marca", lado: 0, ramo: ri }); if (!has1) out2.push({ s: r[1], tipo: "MARCA", rotulo: "marca", lado: 0, ramo: ri });
    });
    out2.sort(function (a, b) { return a.ramo - b.ramo || a.s - b.s || a.lado - b.lado; });
    return out2;
  }
  function mesmo(a, b) { return a.regiao === b.regiao && (a.ramo || 0) === (b.ramo || 0); }
  /* a abertura (def.aberturas: [{ s0, s1, lado }]) que cobre o intervalo [sa, sb]: { E: bool, D: bool } — lado ±1 (o lado do eixo onde a via secundária se abre) */
  function aberto(def, sa, sb) {
    var o = { E: false, D: false };
    arr(def && def.aberturas).forEach(function (j) { if (sa >= num(j.s0, 1e18) - 1e-7 && sb <= num(j.s1, -1e18) + 1e-7) { if (j.lado < 0) o.E = true; else o.D = true; } });
    return o;
  }

  /* ------------------------------------------------------------------ REGIÕES E TRANSIÇÃO */
  function regioesNorm(def) {
    var R = arr(def.regioes).map(function (r) { return { s0: num(r.s0, null), s1: num(r.s1, null), tipo: String(r.tipo), transicao: Math.max(0, num(r.transicao, 0)) }; }).filter(function (r) { return r.s0 != null && r.s1 != null && r.s1 > r.s0 && r.tipo; });
    R.sort(function (a, b) { return a.s0 - b.s0; }); return R;
  }
  function tipoEm(def, s, tipos, avisos, lado) {
    var R = regioesNorm(def), V = VS(), ida = null, i;
    for (i = 0; i < R.length; i++) { if (lado < 0 ? (s > R[i].s0 + 1e-9 && s <= R[i].s1 + 1e-9) : (lado > 0 ? (s >= R[i].s0 - 1e-9 && s < R[i].s1 - 1e-9) : (s >= R[i].s0 - 1e-9 && s <= R[i].s1 + 1e-9))) ida = i; }
    var padrao = def.tipoPadrao, tp = ida != null ? R[ida].tipo : padrao;
    /* transição: nos primeiros `transicao` metros da região, mistura com o tipo anterior */
    if (ida != null && R[ida].transicao > 0 && s < R[ida].s0 + R[ida].transicao) {
      var ant = ida > 0 && R[ida - 1].s1 >= R[ida].s0 - 1e-6 ? R[ida - 1].tipo : padrao, A = tipos[ant], B = tipos[R[ida].tipo], f = (s - R[ida].s0) / R[ida].transicao;
      if (A && B && mesmaEstrutura(A, B)) return { id: R[ida].tipo + "~" + ant + "@" + (Math.round(f * 1000) / 1000), tipo: misturar(A, B, f), regiao: ida, mistura: true };
      if (avisos && avisos.indexOf("transicao-" + ida) < 0) { avisos.push("transicao-" + ida); avisos.push("Região " + (ida + 1) + ": as seções " + ant + " e " + R[ida].tipo + " têm estruturas diferentes; a mudança é brusca (sem transição)."); }
    }
    return { id: tp, tipo: tipos[tp], regiao: ida == null ? -1 : ida, mistura: false };
  }
  function mesmaEstrutura(A, B) {
    function sig(L) { return L.map(function (e) { return e.tipo + (e.tipo === "meio_fio" ? e.sentido : ""); }).join("|"); }
    return sig(A.lado) === sig(B.lado) && sig(A.ladoE) === sig(B.ladoE);
  }
  function misturar(A, B, f) {
    var V = VS(), T = V.clone(B);
    function mix(a, b) { return a + (b - a) * f; }
    ["lado", "ladoE"].forEach(function (k) { T[k].forEach(function (e, i) { var a = A[k][i]; ["largura", "faixaServico", "faixaLivre", "faixaAcesso", "caimento", "altura", "topo", "base"].forEach(function (c) { if (typeof e[c] === "number" && typeof a[c] === "number") e[c] = mix(a[c], e[c]); }); if (e.tipo === "calcada") e.largura = e.faixaServico + e.faixaLivre + e.faixaAcesso; }); });
    return T;
  }

  /* ------------------------------------------------------------------ UMA SEÇÃO DO CORREDOR */
  function secaoDe(ctx, e, idxReg) {
    var X = EX(), V = VS(), P = PF(), avisos = ctx.avisos;
    var tp = tipoEm(ctx.def, e.s, ctx.tipos, ctx.avisosRegiao, e.lado);
    if (!tp.tipo) return { s: e.s, ok: false, motivo: "seção-tipo '" + tp.id + "' não encontrada" };
    var viaBase = ctx.via(tp.regiao >= 0 ? regioesNorm(ctx.def)[tp.regiao].tipo : ctx.def.tipoPadrao);
    var sc = viaBase.secaoNoEixo(e.s), Tn = tp.tipo;
    var slE = Math.max(0, sc.larguraE - viaBase.secao.larguraE), slD = Math.max(0, sc.larguraD - viaBase.secao.larguraD);
    var sc2 = { cotaEixo: sc.cotaEixo, iE: sc.iE, iD: sc.iD, larguraE: V.larguraPista(Tn.ladoE) + slE, larguraD: V.larguraPista(Tn.lado) + slD };
    var perf = V.perfil(Tn, sc2), M = V.medidasSecao(Tn, perf);
    var nn = X.dirDireita(sc.az), est = X.estacaTxt(e.s, ctx.A.estaca);
    var R = { s: e.s, estaca: est, tipoPonto: e.tipo, rotulo: e.rotulo, x: sc.x, z: sc.z, az: sc.az, cotaEixo: sc.cotaEixo, regime: sc.regime, tipoId: tp.id, regiao: tp.regiao, ramo: e.ramo || 0, nn: nn, perfil: perf, medidas: M, tipoSecao: Tn, k: 0, ok: true };
    R.medidasLado = { E: V.medidasSecao(Tn, { trechos: perf.trechos.filter(function (t) { return t.lado < 0; }) }), D: V.medidasSecao(Tn, { trechos: perf.trechos.filter(function (t) { return t.lado > 0; }) }) };
    R.k = curvatura(ctx.A, e.s, ctx.def.passo > 0 ? ctx.def.passo : PADROES.passo);
    if (!ctx.S) return R;
    /* PLATAFORMA até a formação: projeto = linha da formação */
    var form = perf.formacao.map(function (p) { return { off: p.off, y: p.y }; });
    var ip = integra(ctx.S, sc, nn, form);
    R.plat = { cA: ip.cA, cM: ip.cM, aA: ip.aA, aM: ip.aM, falhas: ip.falhas };
    /* terreno nos eixos e nas bordas (para as notas e a cota vermelha) */
    var tEixo = P.cotaTol(ctx.S, sc.x, sc.z, sc.x, sc.z); R.cotaTerreno = tEixo; R.cotaVermelha = tEixo == null ? null : sc.cotaEixo - tEixo;
    /* TALUDES nas duas bordas */
    if (ctx.tal.ativo) {
      var fE = perf.formacao[0], fD = perf.formacao[perf.formacao.length - 1];
      R.taludeE = acharPe(ctx.S, sc, nn, -1, fE.off, fE.y, ctx.tal, avisos, est); R.taludeD = acharPe(ctx.S, sc, nn, 1, fD.off, fD.y, ctx.tal, avisos, est);
      [R.taludeE, R.taludeD].forEach(function (td, ix) {
        if (!td) return;
        var vs = td.pts.map(function (p) { return { off: p.off, y: p.y }; }); if (ix === 0) vs.reverse();
        var it = integra(ctx.S, sc, nn, vs); td.cA = it.cA; td.cM = it.cM; td.aA = it.aA; td.aM = it.aM; td.falhas = it.falhas;
        var comp = 0, mid = 0; for (var q = 0; q + 1 < td.pts.length; q++) { var dx = td.pts[q + 1].off - td.pts[q].off, dy = td.pts[q + 1].y - td.pts[q].y, l = Math.sqrt(dx * dx + dy * dy); comp += l; mid += l * (td.pts[q].off + td.pts[q + 1].off) / 2; }
        td.superficie = comp; td.superficieM = mid;   /* área de talude por m (m²/m) e seu momento */
      });
    }
    /* o contorno do pé (para o recorte do terreno): pontos extremos */
    var pE = R.taludeE ? R.taludeE.pts[R.taludeE.pts.length - 1] : { off: perf.formacao[0].off, y: perf.formacao[0].y }, pD = R.taludeD ? R.taludeD.pts[R.taludeD.pts.length - 1] : { off: perf.formacao[perf.formacao.length - 1].off, y: perf.formacao[perf.formacao.length - 1].y };
    R.peE = { off: pE.off, x: sc.x + nn[0] * pE.off, z: sc.z + nn[1] * pE.off, y: pE.y }; R.peD = { off: pD.off, x: sc.x + nn[0] * pD.off, z: sc.z + nn[1] * pD.off, y: pD.y };
    R.nn = nn;
    return R;
  }

  /* ------------------------------------------------------------------ CORREDOR */
  /* def = { A (InfEixo.calcular), G (greide), tipos: { id: secao-tipo }, tipoPadrao, regioes: [{ s0, s1, tipo, transicao }], super: [...] (superelevação por curva),
             passo, talude: { ativo, corteH, aterroH, bAlturaH, bLargura }, fh, dmtBotaFora, dmtEmprestimo }
     opts = { prev: corredor anterior (reaproveita as seções fora de [mudou.s0, mudou.s1]), mudou: { s0, s1 } } */
  function calcular(def, S, opts) {
    opts = opts || {}; var t0 = Date.now();
    var X = EX(), V = VS(), SEg = SE(), avisos = [], pend = [];
    var R = { ok: false, avisos: avisos, pendencias: pend, estacoes: [], intervalos: [] };
    if (!def || !def.A || !def.A.ok) { R.motivo = "Eixo inválido."; return R; }
    if (!def.G || !def.G.ok) { R.motivo = "Greide inválido."; return R; }
    var tipos = {}; Object.keys(def.tipos || {}).forEach(function (k) { tipos[k] = V.normalizar(def.tipos[k]); });
    if (!tipos[def.tipoPadrao]) { R.motivo = "Seção-tipo padrão '" + def.tipoPadrao + "' não encontrada."; return R; }
    var tal = { ativo: !def.talude || def.talude.ativo !== false, corteH: Math.max(0.1, num(def.talude && def.talude.corteH, PADROES.corteH)), aterroH: Math.max(0.1, num(def.talude && def.talude.aterroH, PADROES.aterroH)), bAlturaH: num(def.talude && def.talude.bAlturaH, 0), bLargura: num(def.talude && def.talude.bLargura, 0), passoPe: PADROES.passoPe, distMax: Math.max(5, num(def.talude && def.talude.distMax, PADROES.distMax)) };
    if (tal.ativo && !(def.talude && def.talude.corteH != null && def.talude.aterroH != null)) pend.push("Inclinação dos taludes: usado corte " + fmt(tal.corteH, 2) + " e aterro " + fmt(tal.aterroH, 2) + " (H:V) — valor inicial usual de projeto, confirmar com a geotecnia (não é norma). Estabilidade do talude não verificada.");
    var vias = {};
    function via(id) {
      if (vias[id]) return vias[id];
      var T = tipos[id] || tipos[def.tipoPadrao];
      var sd = V.secaoParaVia(T, { super: def.super, superelevMax: def.superelevMax, fonte: def.fonteSuper });
      var v = SEg.criarVia(def.A, def.G, sd); vias[id] = v; v.avisos.forEach(function (a) { if (avisos.indexOf(a) < 0) avisos.push(a); }); v.pendencias.forEach(function (p) { if (pend.indexOf(p) < 0) pend.push(p); });
      return v;
    }
    Object.keys(tipos).forEach(function (id) { var vv = V.validar(tipos[id]); vv.avisos.forEach(function (a) { avisos.push("Seção " + id + ": " + a); }); vv.pendencias.forEach(function (p) { pend.push("Seção " + id + ": " + p); }); });
    var ctx = { def: def, A: def.A, G: def.G, S: S, tipos: tipos, via: via, tal: tal, avisos: avisos, avisosRegiao: [] };
    var lst = lista(def, def.A, def.G), prevMap = {}, mudou = opts.mudou || null;
    if (opts.prev && opts.prev.estacoes) opts.prev.estacoes.forEach(function (e) { prevMap[e.s.toFixed(6) + "|" + e.tipoId + "|" + (e.ramo || 0)] = e; });
    var reuse = 0, refeitas = 0;
    lst.forEach(function (e) {
      var tp = tipoEm(def, e.s, tipos, null, e.lado), key = e.s.toFixed(6) + "|" + tp.id + "|" + (e.ramo || 0), anterior = prevMap[key];
      var dentro = !mudou || (e.s >= num(mudou.s0, -Infinity) - 1e-9 && e.s <= num(mudou.s1, Infinity) + 1e-9);
      var st;
      if (anterior && !dentro && opts.prev && opts.prev.S === S) { st = anterior; reuse++; }
      else { st = secaoDe(ctx, e); refeitas++; }
      R.estacoes.push(st);
    });
    ctx.avisosRegiao.forEach(function (a) { if (a.indexOf("transicao-") !== 0) avisos.push(a); });
    R.reutilizadas = reuse; R.refeitas = refeitas; R.S = S; R.tipos = tipos; R.def = def; R.tal = tal;
    if (!S) { pend.push("Sem terreno: sem volumes de corte e aterro, sem talude."); }
    agregar(R, def);
    R.ok = true; R.ms = Date.now() - t0;
    R.texto = "Corredor do eixo " + (def.A.def.nome || "") + ": " + R.estacoes.length + " seções (passo " + fmt(def.passo > 0 ? def.passo : PADROES.passo, 1) + " m + pontos notáveis). Volume entre seções V = L·(Ā − k·M̄) (média das áreas exatas sobre a triangulação, com a correção de curvatura de Pappus); camadas com espessura vertical; plataforma até a formação (fundo das camadas), talude do bordo da formação até o terreno.";
    return R;
  }

  /* soma pelos intervalos */
  function agregar(R, def) {
    var E = R.estacoes, i, tot = { corteP: 0, aterroP: 0, corteT: 0, aterroT: 0, taludeArea: 0, revestimento: 0, sarjeta: 0, calcada: 0, canteiro: 0, ciclo: 0, meioFioM: 0, sarjetaM: 0, concretoMeioFio: 0, camadas: {}, camadasCalcada: {}, comprimento: 0 };
    R.intervalos = [];
    var BRK = BR(), est = [];
    for (i = 0; i < E.length; i++) {
      var b = E[i], iv = null;
      if (i > 0) {
        var a = E[i - 1], L = b.s - a.s;
        if (L > 1e-9 && a.ok && b.ok && mesmo(a, b)) {
          var kmid = curvaMeio(def, a.s, b.s);
          iv = { de: a.s, ate: b.s, L: L, k: kmid, estacaDe: a.estaca, estacaAte: b.estaca };
          var V = function (qa, qb, ma, mb) { return L * ((qa + qb) / 2 - kmid * (ma + mb) / 2); };
          var jan = aberto(def, a.s, b.s); if (jan.E || jan.D) iv.aberto = jan;
          if (a.plat && b.plat) {
            iv.corteP = V(a.plat.cA, b.plat.cA, a.plat.cM, b.plat.cM); iv.aterroP = V(a.plat.aA, b.plat.aA, a.plat.aM, b.plat.aM);
            var cT = 0, aT = 0, sT = 0;
            ["taludeE", "taludeD"].forEach(function (k) { var ta = a[k], tb = b[k]; if (!ta || !tb || jan[k.slice(-1)]) return; cT += V(ta.cA, tb.cA, ta.cM, tb.cM); aT += V(ta.aA, tb.aA, ta.aM, tb.aM); sT += L * ((ta.superficie + tb.superficie) / 2 - kmid * (ta.superficieM + tb.superficieM) / 2); });
            iv.corteT = cT; iv.aterroT = aT; iv.taludeArea = sT;
            tot.corteP += iv.corteP; tot.aterroP += iv.aterroP; tot.corteT += cT; tot.aterroT += aT; tot.taludeArea += sT;
          }
          var ma = a.medidas, mb = b.medidas;
          ["revestimento", "sarjeta", "calcada", "canteiro", "ciclo"].forEach(function (k) { var v = V(ma[k].A, mb[k].A, ma[k].M, mb[k].M); iv[k] = v; tot[k] += v; });
          Object.keys(ma.camadas).forEach(function (id) { var v = V(ma.camadas[id].A, mb.camadas[id] ? mb.camadas[id].A : 0, ma.camadas[id].M, mb.camadas[id] ? mb.camadas[id].M : 0); tot.camadas[id] = tot.camadas[id] || { volume: 0, material: ma.camadas[id].material, nome: ma.camadas[id].nome, espessura: ma.camadas[id].espessura }; tot.camadas[id].volume += v; (iv.camadas = iv.camadas || {})[id] = v; });
          Object.keys(ma.camadasCalcada).forEach(function (id) { var v = V(ma.camadasCalcada[id].A, mb.camadasCalcada[id] ? mb.camadasCalcada[id].A : 0, ma.camadasCalcada[id].M, mb.camadasCalcada[id] ? mb.camadasCalcada[id].M : 0); tot.camadasCalcada[id] = tot.camadasCalcada[id] || { volume: 0, material: ma.camadasCalcada[id].material, nome: ma.camadasCalcada[id].nome, espessura: ma.camadasCalcada[id].espessura }; tot.camadasCalcada[id].volume += v; });
          tot.concretoMeioFio += V(ma.concretoMeioFio.A, mb.concretoMeioFio.A, ma.concretoMeioFio.M, mb.concretoMeioFio.M);
          /* comprimentos: meio-fio e sarjeta (linhas), cada uma com seu afastamento */
          var fa = faces(a, "meio_fio"), fb = faces(b, "meio_fio"), sa = faces(a, "sarjeta"), sb = faces(b, "sarjeta");
          iv.meioFioM = V(fa.n, fb.n, fa.m, fb.m); iv.sarjetaM = V(sa.n, sb.n, sa.m, sb.m); tot.meioFioM += iv.meioFioM; tot.sarjetaM += iv.sarjetaM;
          /* ABERTURA (esquina de interseção): neste trecho o meio-fio, a sarjeta e o passeio do lado aberto não existem — saem das somas (a esquina os devolve pelo raio) */
          ["E", "D"].forEach(function (lk) {
            if (!jan[lk]) return;
            var ld = lk === "E" ? -1 : 1, ms = a.medidasLado[lk], mt = b.medidasLado[lk];
            ["calcada", "sarjeta"].forEach(function (k) { var v = V(ms[k].A, mt[k].A, ms[k].M, mt[k].M); iv[k] -= v; tot[k] -= v; });
            Object.keys(ms.camadasCalcada).forEach(function (id) { var v = V(ms.camadasCalcada[id].A, mt.camadasCalcada[id] ? mt.camadasCalcada[id].A : 0, ms.camadasCalcada[id].M, mt.camadasCalcada[id] ? mt.camadasCalcada[id].M : 0); tot.camadasCalcada[id].volume -= v; });
            Object.keys(ma.camadas).forEach(function (id) { var esp = ma.camadas[id].espessura, v = V(ms.sarjeta.A * esp, mt.sarjeta.A * esp, ms.sarjeta.M * esp, mt.sarjeta.M * esp); tot.camadas[id].volume -= v; iv.camadas[id] -= v; });
            var cm = V(ms.concretoMeioFio.A, mt.concretoMeioFio.A, ms.concretoMeioFio.M, mt.concretoMeioFio.M); tot.concretoMeioFio -= cm;
            var gA = faces(a, "meio_fio", ld), gB = faces(b, "meio_fio", ld), hA = faces(a, "sarjeta", ld), hB = faces(b, "sarjeta", ld);
            var dm = V(gA.n, gB.n, gA.m, gB.m), ds = V(hA.n, hB.n, hA.m, hB.m); iv.meioFioM -= dm; iv.sarjetaM -= ds; tot.meioFioM -= dm; tot.sarjetaM -= ds;
          });
          tot.comprimento += L;
        }
      }
      if (iv) R.intervalos.push(iv);
      if (b.plat) { est.push({ s: b.s, volC: iv && iv.corteP != null ? iv.corteP + iv.corteT : 0, volA: iv && iv.aterroP != null ? iv.aterroP + iv.aterroT : 0, estaca: b.estaca }); }
    }
    R.totais = tot; R.volCorte = tot.corteP + tot.corteT; R.volAterro = tot.aterroP + tot.aterroT;
    var fh = num(def.fh, null); if (fh == null || !(fh > 0)) { if (R.estacoes.some(function (e) { return e.plat; })) R.pendencias.push("Fh (fator de homogeneização) não informado: usado 1,000 — informar com a fonte (ensaio do solo)."); fh = 1; }
    R.fh = fh;
    if (est.length >= 2 && BRK) { R.linear = BRK.linear(est, { fh: fh }); R.resumo = R.linear.ok ? BRK.resumo(R.linear, { dmtBotaFora: def.dmtBotaFora, dmtEmprestimo: def.dmtEmprestimo }) : null; }
  }
  /* as linhas de meio-fio / sarjeta de uma seção (número e soma dos afastamentos do meio da linha) */
  function faces(st, cls, lado) {
    var n = 0, m = 0;
    st.perfil.trechos.forEach(function (t) {
      if (t.cls !== cls || (lado != null && t.lado !== lado)) return;
      if (cls === "meio_fio") { n++; m += t.sinal > 0 ? (t.lado > 0 ? t.off0 : t.off1) : (t.lado > 0 ? t.off0 : t.off1); }
      else { n++; m += (t.off0 + t.off1) / 2; }
    });
    return { n: n, m: m };
  }
  function curvaMeio(def, s0, s1) {
    return curvatura(def.A, (s0 + s1) / 2, s1 - s0);
  }

  /* ------------------------------------------------------------------ MALHA 3D */
  var MAT_TALUDE = { corte: "terra", aterro: "grama", zero: "grama" };
  function FM() { return dep("InfFamilias", "./inffamilias.js"); }
  function hash2(a, b) { var h = Math.imul((a * 73856093) ^ (b * 19349663), 2654435761) >>> 0; return h / 4294967296; }
  function suave(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  /* cota da superfície da seção no afastamento `off` (interpolada entre os pontos do perfil) */
  function yDoPerfil(st, off) {
    var P = st.perfil.pontos, k;
    for (k = 0; k + 1 < P.length; k++) if (off >= P[k].off - 1e-9 && off <= P[k + 1].off + 1e-9 && P[k + 1].off - P[k].off > 1e-9) return P[k].y + (P[k + 1].y - P[k].y) * (off - P[k].off) / (P[k + 1].off - P[k].off);
    return P[P.length - 1].y;
  }
  /* funde a malha `src` (grupo da família) no grupo `dst` */
  function fundir(dst, src) {
    var n0 = dst.pos.length / 3, i;
    for (i = 0; i < src.pos.length; i++) dst.pos.push(src.pos[i]); for (i = 0; i < src.nor.length; i++) dst.nor.push(src.nor[i]); for (i = 0; i < src.uv.length; i++) dst.uv.push(src.uv[i]);
    for (i = 0; i < src.col.length; i++) dst.col.push(src.col[i]); for (i = 0; i < src.idx.length; i++) dst.idx.push(src.idx[i] + n0);
  }
  /* grupos de malha por material: { id, material, cls, pos: [], nor: [], uv: [], col: [], idx: [], pbr? } entre as seções [s0, s1] (padrão: o corredor inteiro).
     opts: { s0, s1, rebaixos: [{ lado, s, largura, altura, rampa }] (o meio-fio é aberto ali: boca de lobo, rampa), sinalizacao (a da seção-tipo; padrão: a do tipo padrão do corredor),
             meioFioSimples (true = a fita antiga do meio-fio, sem junta) }
     O ASFALTO leva cor por vértice (trilhas de roda, manchas) e a SARJETA, a sujeira na junção com o asfalto; o MEIO-FIO vem da família (js/inffamilias.js): peças de 1,00 m com junta,
     canto boleado e abertura onde há boca de lobo ou rampa; a SINALIZAÇÃO (linha central e de bordo) vira malha fina de 3,5 mm sobre a pista. */
  function malha(R, opts) {
    opts = opts || {};
    var F = FM(), G = {}, E = R.estacoes, s0 = opts.s0 != null ? opts.s0 : -Infinity, s1 = opts.s1 != null ? opts.s1 : Infinity, nQ = 0;
    var tipoR = R.def && R.def.tipos ? R.def.tipos[R.def.tipoPadrao] : null, sin = opts.sinalizacao || (tipoR && tipoR.sinalizacao) || null, kDesg = sin ? (sin.desgaste ? 1 : 0.3) : 1;
    function grupo(cls, material, chave) {
      var k = cls + "|" + material + "|" + (chave || "");
      if (!G[k]) {
        G[k] = { id: k, cls: cls, material: material, pos: [], nor: [], uv: [], col: [], idx: [] };
        if (chave && F && F.MATERIAIS[chave]) { var m = F.MATERIAIS[chave]; G[k].materialKey = chave; G[k].pbr = { slug: m.slug, cor: m.cor, rug: m.rug, metal: m.metal, tom: m.tom || null, soRelevo: !!m.soRelevo }; }
      }
      return G[k];
    }
    function chaveDe(cls, slug, extra) { return F ? F.materialDaClasse(cls, slug, extra) : null; }
    function quad(g, p00, p01, p10, p11, u0, u1, v0, v1, c00, c01, c10, c11) {   /* p0j = seção a, p1j = seção b; c = multiplicador de cor por vértice */
      var n = g.pos.length / 3;
      [p00, p01, p11, p10].forEach(function (p, i) { g.pos.push(p[0], p[1], p[2]); });
      var ux = p01[0] - p00[0], uy = p01[1] - p00[1], uz = p01[2] - p00[2], vx = p10[0] - p00[0], vy = p10[1] - p00[1], vz = p10[2] - p00[2];
      var nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
      nx /= l; ny /= l; nz /= l;
      for (var i = 0; i < 4; i++) g.nor.push(nx, ny, nz);
      var cs = [c00 == null ? 1 : c00, c01 == null ? 1 : c01, c11 == null ? 1 : c11, c10 == null ? 1 : c10]; cs.forEach(function (c) { g.col.push(c, c, c); });
      g.uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
      if (ny >= 0) g.idx.push(n, n + 1, n + 2, n, n + 2, n + 3); else g.idx.push(n, n + 2, n + 1, n, n + 3, n + 2);
      nQ++;
    }
    function P3(st, off, y) { return [st.x + st.nn[0] * off, y, st.z + st.nn[1] * off]; }
    function mix3(p, q, f) { return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]; }
    /* faixa subdividida (nc colunas através, nr linhas ao longo) com cor por vértice colFn(offAbs, s) */
    function faixaSub(g, a, b, ta, tb, nc, nr, colFn) {
      var ia, jb;
      for (ia = 0; ia < nr; ia++) {
        var f0 = ia / nr, f1 = (ia + 1) / nr, sa = a.s + (b.s - a.s) * f0, sb = a.s + (b.s - a.s) * f1;
        for (jb = 0; jb < nc; jb++) {
          var u0 = jb / nc, u1 = (jb + 1) / nc;
          function pt(u, f) { var Pa = P3(a, ta.off0 + (ta.off1 - ta.off0) * u, ta.y0 + (ta.y1 - ta.y0) * u), Pb = P3(b, tb.off0 + (tb.off1 - tb.off0) * u, tb.y0 + (tb.y1 - tb.y0) * u); return mix3(Pa, Pb, f); }
          function of(u, f) { return (ta.off0 + (ta.off1 - ta.off0) * u) * (1 - f) + (tb.off0 + (tb.off1 - tb.off0) * u) * f; }
          quad(g, pt(u0, f0), pt(u1, f0), pt(u0, f1), pt(u1, f1), of(u0, f0), of(u1, f0), sa, sb, colFn(of(u0, f0), sa, u0), colFn(of(u1, f0), sa, u1), colFn(of(u0, f1), sb, u0), colFn(of(u1, f1), sb, u1));
        }
      }
    }
    /* ---- meio-fio por trechos contínuos (peças de 1,00 m) */
    var runs = { "-1": null, "1": null }, usaFamilia = !!F && !opts.meioFioSimples;
    function fecha(L) {
      var r = runs[String(L)]; runs[String(L)] = null; if (!r || r.pts.length < 2) return;
      var Lc = [0], i; for (i = 1; i < r.pts.length; i++) Lc.push(Lc[i - 1] + Math.sqrt(Math.pow(r.pts[i][0] - r.pts[i - 1][0], 2) + Math.pow(r.pts[i][2] - r.pts[i - 1][2], 2)));
      function Ldes(s) { var k = 1; while (k < r.ss.length - 1 && r.ss[k] < s) k++; var f = (s - r.ss[k - 1]) / ((r.ss[k] - r.ss[k - 1]) || 1); return Lc[k - 1] + (Lc[k] - Lc[k - 1]) * Math.max(0, Math.min(1, f)); }
      var rb = []; arr(opts.rebaixos).forEach(function (x) { if (x.lado !== L) return; var h = (x.largura || 1) / 2; if (x.s + h < r.ss[0] || x.s - h > r.ss[r.ss.length - 1]) return; rb.push({ s0: Ldes(Math.max(r.ss[0], x.s - h)), s1: Ldes(Math.min(r.ss[r.ss.length - 1], x.s + h)), altura: x.altura == null ? 0 : x.altura, rampa: x.rampa == null ? 0.05 : x.rampa }); });
      var mf = F.meioFio(r.pts, { lado: L, altura: r.t.altura, topo: r.t.topo, base: r.t.base, raio: r.t.raio, embutido: r.t.embutido, rebaixos: rb });
      var g = grupo("meio_fio", r.t.material || "concreto_liso_claro", chaveDe("meio_fio", r.t.material || "concreto_liso_claro")); mf.grupos.forEach(function (gg) { fundir(g, gg); }); nQ += mf.medidas.nSegmentos;
    }
    for (var i = 1; i < E.length; i++) {
      var a = E[i - 1], b = E[i];
      if (!a.ok || !b.ok || !mesmo(a, b) || b.s - a.s < 1e-9 || b.s < s0 || a.s > s1 || a.perfil.trechos.length !== b.perfil.trechos.length) { fecha(-1); fecha(1); continue; }
      var jan = aberto(R.def, a.s, b.s);   /* abertura de esquina: meio-fio, sarjeta, passeio, parede e talude do lado aberto saem (a interseção os redesenha pelo raio) */
      var feitoMF = { "-1": false, "1": false };
      a.perfil.trechos.forEach(function (ta, j) {
        var aberta = ta.lado < 0 ? jan.E : jan.D;
        if (aberta && (ta.cls === "meio_fio" || ta.cls === "sarjeta" || ta.cls === "calcada")) return;
        var tb = b.perfil.trechos[j];
        if (usaFamilia && ta.cls === "meio_fio" && ta.sinal > 0) {
          var L = ta.lado, offA = L > 0 ? ta.off0 : ta.off1, yA = L > 0 ? ta.y0 : ta.y1, offB = L > 0 ? tb.off0 : tb.off1, yB = L > 0 ? tb.y0 : tb.y1, r = runs[String(L)];
          if (!r || r.ult !== a) { fecha(L); r = runs[String(L)] = { t: ta, pts: [[a.x + a.nn[0] * offA, yA, a.z + a.nn[1] * offA]], ss: [a.s], ult: a }; }
          r.pts.push([b.x + b.nn[0] * offB, yB, b.z + b.nn[1] * offB]); r.ss.push(b.s); r.ult = b; feitoMF[String(L)] = true; return;
        }
        var pa = ptsTrecho(ta), pb = ptsTrecho(tb);
        if (pa.length !== pb.length) return;
        var slug = ta.material || "concreto_liso_claro", g = grupo(ta.cls, slug, chaveDe(ta.cls, slug));
        if (ta.cls === "pista" || ta.cls === "ciclo") {
          var w = ta.off1 - ta.off0, cen = (ta.off0 + ta.off1) / 2, nc = Math.max(2, Math.ceil(w / 0.3)), nr = Math.max(1, Math.ceil((b.s - a.s) / 2.5));
          /* a pista vizinha da sarjeta escurece junto à junção (pó, pneu e selante) */
          var viz = a.perfil.trechos[ta.lado > 0 ? j + 1 : j - 1], junto = viz && viz.cls === "sarjeta" ? (ta.lado > 0 ? 1 : 0) : -1;
          faixaSub(g, a, b, ta, tb, nc, nr, function (off, s, u) {
            var v = F ? F.asfaltoVar(off - cen, s, w) : 1; v = 1 + (v - 1) * kDesg;
            if (junto >= 0) { var d = junto === 1 ? 1 - u : u; v *= 0.84 + 0.16 * suave(d * w / 0.18); }
            return v;
          });
          return;
        }
        if (ta.cls === "sarjeta") {
          var ws = ta.off1 - ta.off0, ncs = Math.max(3, Math.ceil(ws / 0.06)), nrs = Math.max(1, Math.ceil((b.s - a.s) / 2.5)), ladoS = ta.lado;
          faixaSub(g, a, b, ta, tb, ncs, nrs, function (off, s, u) {
            var dP = ladoS > 0 ? u * ws : (1 - u) * ws, dM = ws - dP;   /* distância ao asfalto e ao meio-fio */
            var v = 0.66 + 0.34 * suave(dP / 0.2); v *= 0.9 + 0.1 * suave(dM / 0.05);
            return v * (1 + (hash2(Math.round(s * 2), 7) - 0.5) * 0.08);
          });
          return;
        }
        for (var q = 0; q + 1 < pa.length; q++) {
          if (Math.abs(pa[q + 1][0] - pa[q][0]) < 1e-9 && Math.abs(pa[q + 1][1] - pa[q][1]) < 1e-9) continue;
          quad(g, P3(a, pa[q][0], pa[q][1]), P3(a, pa[q + 1][0], pa[q + 1][1]), P3(b, pb[q][0], pb[q][1]), P3(b, pb[q + 1][0], pb[q + 1][1]), pa[q][0], pa[q + 1][0], a.s, b.s);
        }
      });
      if (usaFamilia) { if (!feitoMF["-1"]) fecha(-1); if (!feitoMF["1"]) fecha(1); }
      /* a parede externa do passeio (do topo à formação) e o talude */
      ["E", "D"].forEach(function (lado) {
        if (jan[lado]) return;
        var ts = lado === "E" ? a.perfil.trechos[0] : a.perfil.trechos[a.perfil.trechos.length - 1], tb2 = lado === "E" ? b.perfil.trechos[0] : b.perfil.trechos[b.perfil.trechos.length - 1];
        var oa = lado === "E" ? ts.off0 : ts.off1, ya = lado === "E" ? ts.y0 : ts.y1, yfa = lado === "E" ? ts.yf0 : ts.yf1, ob = lado === "E" ? tb2.off0 : tb2.off1, yb = lado === "E" ? tb2.y0 : tb2.y1, yfb = lado === "E" ? tb2.yf0 : tb2.yf1;
        quad(grupo("parede", "concreto_liso_claro", chaveDe("parede", "concreto_liso_claro")), P3(a, oa, ya), P3(a, oa, yfa), P3(b, ob, yb), P3(b, ob, yfb), 0, 1, a.s, b.s);
        var ta = a["talude" + lado], tb = b["talude" + lado];
        if (ta && tb && ta.pts.length > 1 && tb.pts.length > 1) {
          var K = 6, ra = resample(ta.pts, K), rb = resample(tb.pts, K), mt = MAT_TALUDE[ta.tipo] || "grama", g = grupo("talude", mt, chaveDe("talude", mt, ta.tipo));
          for (var q = 0; q + 1 < K; q++) quad(g, P3(a, ra[q][0], ra[q][1]), P3(a, ra[q + 1][0], ra[q + 1][1]), P3(b, rb[q][0], rb[q][1]), P3(b, rb[q + 1][0], rb[q + 1][1]), ra[q][0], ra[q + 1][0], a.s, b.s);
        }
      });
    }
    if (usaFamilia) { fecha(-1); fecha(1); }
    /* ---- sinalização horizontal: linha central e de bordo (3,5 mm acima do asfalto, com a lateral para dar o relevo da tinta) */
    if (sin && F) {
      var Gy = null, Gb = null, ESP = 0.0035;
      function faixaTinta(g, a, b, sa, sb, off, w) {   /* trecho [sa, sb] dentro do intervalo de estações a→b; centro no afastamento `off`, largura w */
        var fa = (sa - a.s) / (b.s - a.s), fb = (sb - a.s) / (b.s - a.s), h = w / 2;
        function pt(st, o) { return P3(st, o, yDoPerfil(st, off) + ESP); }
        function base(st, o) { return P3(st, o, yDoPerfil(st, off) + 0.0004); }
        var A0 = mix3(pt(a, off - h), pt(b, off - h), fa), A1 = mix3(pt(a, off + h), pt(b, off + h), fa), B0 = mix3(pt(a, off - h), pt(b, off - h), fb), B1 = mix3(pt(a, off + h), pt(b, off + h), fb);
        var a0 = mix3(base(a, off - h), base(b, off - h), fa), a1 = mix3(base(a, off + h), base(b, off + h), fa), b0 = mix3(base(a, off - h), base(b, off - h), fb), b1 = mix3(base(a, off + h), base(b, off + h), fb);
        quad(g, A0, A1, B0, B1, off - h, off + h, sa, sb, 1.04, 1.04, 1.04, 1.04);
        quad(g, a0, A0, b0, B0, off - h, off - h, sa, sb, 0.8, 0.8, 0.8, 0.8); quad(g, a1, A1, b1, B1, off + h, off + h, sa, sb, 0.8, 0.8, 0.8, 0.8);
      }
      function linhaCont(g, off, w, lado) {
        for (var k = 1; k < E.length; k++) {
          var a = E[k - 1], b = E[k]; if (!a.ok || !b.ok || !mesmo(a, b) || b.s - a.s < 1e-9 || b.s < s0 || a.s > s1) continue;
          if (lado) { var jj = aberto(R.def, a.s, b.s); if (lado < 0 ? jj.E : jj.D) continue; }
          faixaTinta(g, a, b, Math.max(a.s, s0), Math.min(b.s, s1), off, w);
        }
      }
      function linhaTraco(g, off, w, traco, vao) {
        var sIni = E.length ? E[0].s : 0, per = traco + vao;
        for (var k = 1; k < E.length; k++) {
          var a = E[k - 1], b = E[k]; if (!a.ok || !b.ok || !mesmo(a, b) || b.s - a.s < 1e-9 || b.s < s0 || a.s > s1) continue;
          for (var n = Math.floor((a.s - sIni) / per) - 1; sIni + n * per < b.s; n++) {
            var d0 = sIni + n * per + vao / 2, d1 = d0 + traco, sa = Math.max(d0, a.s, s0), sb = Math.min(d1, b.s, s1);
            if (sb - sa > 0.05) faixaTinta(g, a, b, sa, sb, off, w);
          }
        }
      }
      var wl = sin.largura;
      if (sin.central !== "nenhuma") {
        Gy = grupo("marcacao", "faixa_amarela", "faixa_amarela");
        if (sin.central === "dupla") { linhaCont(Gy, -wl, wl, 0); linhaCont(Gy, wl, wl, 0); }
        else if (sin.central === "continua") linhaCont(Gy, 0, wl, 0);
        else linhaTraco(Gy, 0, wl, sin.traco, sin.vao);
      }
      if (sin.bordas) {
        Gb = grupo("marcacao", "faixa_branca", "faixa_branca");
        var o1 = null, o2 = null; E.forEach(function (st) { if (st.ok && o1 == null) { var bd = st.perfil.trechos.filter(function (t) { return t.cls === "pista"; }); if (bd.length) { o1 = Math.max.apply(null, bd.map(function (t) { return t.off1; })); o2 = Math.min.apply(null, bd.map(function (t) { return t.off0; })); } } });
        if (o1 != null) { linhaCont(Gb, o1 - 0.15, wl, 1); linhaCont(Gb, o2 + 0.15, wl, -1); }
      }
    }
    return { grupos: Object.keys(G).map(function (k) { return G[k]; }).filter(function (g) { return g.idx.length; }), nQuads: nQ };
  }
  function ptsTrecho(t) { return t.sub ? t.sub : [[t.off0, t.y0], [t.off1, t.y1]]; }
  function resample(pts, K) {
    var out = [], n = pts.length, tot = 0, c = [0], i; for (i = 1; i < n; i++) { tot += Math.abs(pts[i].off - pts[i - 1].off) + 1e-12; c.push(tot); }
    for (i = 0; i < K; i++) { var u = tot * i / (K - 1), j = 1; while (j < n - 1 && c[j] < u) j++; var f = (u - c[j - 1]) / (c[j] - c[j - 1] || 1); out.push([pts[j - 1].off + (pts[j].off - pts[j - 1].off) * f, pts[j - 1].y + (pts[j].y - pts[j - 1].y) * f]); }
    return out;
  }

  /* ------------------------------------------------------------------ RECORTE DO TERRENO SOB O CORREDOR */
  /* os triângulos do terreno recortados EXATAMENTE na linha do pé do corredor (cada triângulo do terreno menos a pegada, em peças convexas):
     devolve { removidos: {índice: 1} (triângulos do terreno que tocam a pegada), pecas: [[x,y,z, x,y,z, x,y,z], …] (as partes de fora, na cota do próprio plano do terreno) } */
  function area2(a, b, c) { return ((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2; }
  function cortaPor(Q, a, b) {   /* parte de Q (convexo) do lado ESQUERDO da reta a→b (dentro de um triângulo anti-horário) e parte do lado direito */
    var dentro = [], fora = [], n = Q.length, i;
    function lado(p) { return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); }
    for (i = 0; i < n; i++) {
      var p = Q[i], q = Q[(i + 1) % n], sp = lado(p), sq = lado(q);
      if (sp >= 0) dentro.push(p); if (sp <= 0) fora.push(p);
      if ((sp > 0 && sq < 0) || (sp < 0 && sq > 0)) { var t = sp / (sp - sq), x = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; dentro.push(x); fora.push(x); }
    }
    return { dentro: dentro, fora: fora };
  }
  function subtrai(Q, E) {   /* Q convexo menos o triângulo convexo E (anti-horário) → lista de peças convexas de Q fora de E */
    var pecas = [], resto = Q, k;
    for (k = 0; k < 3 && resto.length >= 3; k++) {
      var r = cortaPor(resto, E[k], E[(k + 1) % 3]);
      if (r.fora.length >= 3 && Math.abs(area2n(r.fora)) > 1e-9) pecas.push(r.fora);
      resto = r.dentro;
    }
    return pecas;
  }
  function area2n(P) { var s = 0, n = P.length; for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  /* a face do meio-fio de um lado (o limite do corredor onde o passeio e o talude foram abertos pela interseção) */
  function facePt(st, lado) {
    var t = null; st.perfil.trechos.forEach(function (x) { if (x.cls === "meio_fio" && x.lado === lado && !t) t = x; });
    var off = t ? (lado > 0 ? t.off0 : t.off1) : (lado > 0 ? st.perfil.offD : st.perfil.offE);
    return [st.x + st.nn[0] * off, st.z + st.nn[1] * off];
  }
  /* polígono simples (x, z) → triângulos [[p, q, r]…] (orelhas; qualquer orientação) */
  function triangular(P) {
    var V = P.map(function (p) { return p.slice(); }), out = [], n, guard = 0;
    if (V.length < 3) return out;
    if (area2n(V) < 0) V.reverse();
    function dentroTri(p, a, b, c) { var d1 = area2(p, a, b), d2 = area2(p, b, c), d3 = area2(p, c, a); return !((d1 < -1e-12 || d2 < -1e-12 || d3 < -1e-12) && (d1 > 1e-12 || d2 > 1e-12 || d3 > 1e-12)); }
    while (V.length > 3 && guard++ < 20000) {
      n = V.length; var cortou = false;
      for (var i = 0; i < n; i++) {
        var a = V[(i + n - 1) % n], b = V[i], c = V[(i + 1) % n];
        if (area2(a, b, c) <= 1e-12) continue;
        var livre = true; for (var j = 0; j < n; j++) { if (j === i || j === (i + 1) % n || j === (i + n - 1) % n) continue; var vj = V[j]; if ((vj[0] === a[0] && vj[1] === a[1]) || (vj[0] === b[0] && vj[1] === b[1]) || (vj[0] === c[0] && vj[1] === c[1])) continue; if (dentroTri(vj, a, b, c)) { livre = false; break; } }
        if (!livre) continue;
        out.push([a, b, c]); V.splice(i, 1); cortou = true; break;
      }
      if (!cortou) { out.push([V[0], V[1], V[2]]); V.splice(1, 1); }   /* polígono degenerado: segue sem travar */
    }
    if (V.length === 3 && Math.abs(area2(V[0], V[1], V[2])) > 1e-12) out.push([V[0], V[1], V[2]]);
    return out;
  }
  /* R: um corredor ou uma LISTA de corredores (todos recortam o mesmo terreno de uma vez: sem triângulo cortado duas vezes) */
  function recorteTerreno(S, R, extras) {
    var out = { removidos: {}, pecas: [] }; if (!S || !S.ok) return out;
    var Rl = (Array.isArray(R) ? R : [R]).filter(function (r) { return r && r.estacoes; }), tris = [], i;
    if (!Rl.length && !arr(extras).length) return out;
    Rl.forEach(function (RR) { var E = RR.estacoes;
    for (i = 1; i < E.length; i++) {
      var a = E[i - 1], b = E[i]; if (!a.ok || !b.ok || !a.peE || !b.peE || !mesmo(a, b) || b.s - a.s < 1e-9) continue;
      var jan = aberto(RR.def, a.s, b.s), eA = jan.E ? facePt(a, -1) : [a.peE.x, a.peE.z], eB = jan.E ? facePt(b, -1) : [b.peE.x, b.peE.z], dA = jan.D ? facePt(a, 1) : [a.peD.x, a.peD.z], dB = jan.D ? facePt(b, 1) : [b.peD.x, b.peD.z];
      var q = [eA, eB, dB, dA];
      [[q[0], q[1], q[2]], [q[0], q[2], q[3]]].forEach(function (t) { var ar = area2(t[0], t[1], t[2]); if (Math.abs(ar) < 1e-10) return; tris.push(ar > 0 ? t : [t[0], t[2], t[1]]); });
    }
    });
    arr(extras).forEach(function (P) { triangular(P).forEach(function (t) { var ar = area2(t[0], t[1], t[2]); if (Math.abs(ar) < 1e-10) return; tris.push(ar > 0 ? t : [t[0], t[2], t[1]]); }); });   /* as pegadas da interseção (esquina, boca, calçada de canto) */
    /* grade de busca sobre a pegada */
    var cel = 20, grade = {};
    tris.forEach(function (t, k) {
      var x0 = Math.min(t[0][0], t[1][0], t[2][0]), x1 = Math.max(t[0][0], t[1][0], t[2][0]), z0 = Math.min(t[0][1], t[1][1], t[2][1]), z1 = Math.max(t[0][1], t[1][1], t[2][1]);
      for (var ci = Math.floor(x0 / cel); ci <= Math.floor(x1 / cel); ci++) for (var cj = Math.floor(z0 / cel); cj <= Math.floor(z1 / cel); cj++) (grade[ci + "|" + cj] = grade[ci + "|" + cj] || []).push(k);
    });
    S.T.forEach(function (t, kt) {
      var V = [S.P[t[0]], S.P[t[1]], S.P[t[2]]], x0 = Math.min(V[0][0], V[1][0], V[2][0]), x1 = Math.max(V[0][0], V[1][0], V[2][0]), z0 = Math.min(V[0][1], V[1][1], V[2][1]), z1 = Math.max(V[0][1], V[1][1], V[2][1]);
      var cand = {}, lc = [], ci, cj;
      for (ci = Math.floor(x0 / cel); ci <= Math.floor(x1 / cel); ci++) for (cj = Math.floor(z0 / cel); cj <= Math.floor(z1 / cel); cj++) { var l = grade[ci + "|" + cj]; if (l) l.forEach(function (k) { if (!cand[k]) { cand[k] = 1; lc.push(k); } }); }
      if (!lc.length) return;
      var T2 = [[V[0][0], V[0][1]], [V[1][0], V[1][1]], [V[2][0], V[2][1]]]; if (area2(T2[0], T2[1], T2[2]) < 0) T2 = [T2[0], T2[2], T2[1]];
      var lista = [T2], tocou = false;
      lc.forEach(function (k) {
        var E2 = tris[k], nova = [];
        lista.forEach(function (Q) {
          var bx0 = Math.min(E2[0][0], E2[1][0], E2[2][0]), bx1 = Math.max(E2[0][0], E2[1][0], E2[2][0]), bz0 = Math.min(E2[0][1], E2[1][1], E2[2][1]), bz1 = Math.max(E2[0][1], E2[1][1], E2[2][1]), qx0 = 1e18, qx1 = -1e18, qz0 = 1e18, qz1 = -1e18;
          Q.forEach(function (p) { qx0 = Math.min(qx0, p[0]); qx1 = Math.max(qx1, p[0]); qz0 = Math.min(qz0, p[1]); qz1 = Math.max(qz1, p[1]); });
          if (qx1 < bx0 || qx0 > bx1 || qz1 < bz0 || qz0 > bz1) { nova.push(Q); return; }
          var pc = subtrai(Q, E2); var ar0 = Math.abs(area2n(Q)), ar1 = 0; pc.forEach(function (p) { ar1 += Math.abs(area2n(p)); });
          if (ar1 < ar0 - 1e-9) tocou = true;
          pc.forEach(function (p) { nova.push(p); });
        });
        lista = nova;
      });
      if (!tocou) return;
      out.removidos[kt] = 1;
      /* o plano do terreno neste triângulo: y = a + b x + c z */
      var A = S.P[t[0]], B = S.P[t[1]], C = S.P[t[2]], pl = TP().plano3([A[0], A[1], A[2]], [B[0], B[1], B[2]], [C[0], C[1], C[2]]);
      lista.forEach(function (Q) {
        if (Q.length < 3 || Math.abs(area2n(Q)) < 1e-9) return;
        var y = function (p) { return pl.a + pl.b * p[0] + pl.c * p[1]; };
        for (var m = 1; m + 1 < Q.length; m++) out.pecas.push([Q[0][0], y(Q[0]), Q[0][1], Q[m][0], y(Q[m]), Q[m][1], Q[m + 1][0], y(Q[m + 1]), Q[m + 1][1]]);
      });
    });
    return out;
  }

  /* ------------------------------------------------------------------ MEDIDAS PARA O ORÇAMENTO E TABELA */
  function tabela(R) {
    var L = [];
    R.estacoes.forEach(function (e, i) {
      var iv = i > 0 ? R.intervalos.filter(function (x) { return Math.abs(x.ate - e.s) < 1e-9; })[0] : null;
      L.push({ estaca: e.estaca, s: e.s, cotaEixo: e.cotaEixo, cotaTerreno: e.cotaTerreno, cotaVermelha: e.cotaVermelha, regime: e.regime, larguraTotal: e.perfil.larguraTotal, peE: e.taludeE ? e.taludeE.dist : null, peD: e.taludeD ? e.taludeD.dist : null,
        corte: e.plat ? e.plat.cA : null, aterro: e.plat ? e.plat.aA : null, volCorte: iv && iv.corteP != null ? iv.corteP + iv.corteT : null, volAterro: iv && iv.aterroP != null ? iv.aterroP + iv.aterroT : null });
    });
    return L;
  }

  var InfViaCorredor = { VERSAO: 1, PADROES: PADROES, calcular: calcular, malha: malha, recorteTerreno: recorteTerreno, tabela: tabela, integra: integra, acharPe: acharPe, tipoEm: tipoEm, curvatura: curvatura, desnivel: desnivel, agregar: agregar, triangular: triangular, aberto: aberto, facePt: facePt, mesmo: mesmo };
  global.InfViaCorredor = InfViaCorredor;
  if (typeof module !== "undefined" && module.exports) module.exports = InfViaCorredor;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
