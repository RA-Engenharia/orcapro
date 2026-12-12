/* =====================================================================
 * infcontsug.js — SUGESTÃO DE SOLUÇÃO QUANDO O FS FICA ABAIXO DO MÍNIMO (INF-10, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *   InfContSug.sugerir(op, opts) -> { ok, pendencias, avisos, base:{FS, fsMin, metodo, status}, talude:{crista, pe, H, n}, opcoes:[ { id, titulo, FS, atende, parametros, perfil, muro, quantitativos, custo, linhas, tentativas, avisos } ], ordem:"custo"|"volume" }
 * O MURO fica com o TARDOZ ENCOSTADO no corte vertical feito na CRISTA do talude (o solo entre a crista e o pé sai: é o corte do quantitativo) e a base na cota do pé; o terreno de projeto devolvido (perfil) tem esse corte e a frente na cota da base.
 * AS OPÇÕES (cada uma com o FS RESULTANTE, recalculado pelo mesmo motor):
 *   · abatimento do talude (o pé fica; a crista recua até a inclinação 1V:nH com n crescendo de 0,25 em 0,25 até atender);
 *   · banqueta (na meia altura do talude principal, larguras tentadas em lista; as inclinações acima e abaixo seguem a do talude atual);
 *   · muro de GRAVIDADE em concreto ciclópico e muro de GABIÃO no pé, retendo a altura toda do talude principal (corte vertical na crista; terrapleno horizontal atrás), base crescente até passar tombamento, deslizamento,
 *     tensão na base e ruptura global.
 * ⚠ PRÉ-DIMENSIONAMENTO: as larguras de banqueta tentadas, o passo do abatimento, a largura do topo do gravidade, a altura e o passo dos degraus do gabião são TENTATIVAS EDITÁVEIS (opts.pre), não valores de norma.
 *   Os FS mínimos, γ do muro, δ da base e σ adm são as premissas do projetista (op.premissas). Faltou algum → a opção é calculada, mas o critério fica PENDENTE (não decide).
 *   CUSTO: quantitativo × preço unitário INFORMADO (op.precos). Sem preço → "pendente". Código SINAPI: sempre pendente (nenhum é escolhido aqui).
 * Teste: tools/test-infcontsug.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function MU() { return dep("InfContMuro", "./infcontmuro.js"); }
  function IC() { return dep("InfCont", "./infcont.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r3(v) { return Math.round(v * 1e3) / 1e3; }
  var PRE = { passoN: 0.25, nMax: 12, largurasBanqueta: [2, 3, 4, 5, 6, 8], tcGravidade: 0.4, razoesBase: [0.30, 0.35, 0.40, 0.45, 0.50, 0.55, 0.60, 0.70, 0.80, 0.90, 1.0], alturaGabiao: 1.0, passoDegrau: 0.5, topoGabiao: [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0] };
  var BUSCA_RAPIDA = { fatias: 24, nRaios: 18, malha: { nx: 16, ny: 12 } };

  /* ---------- o talude principal do perfil ---------- */
  function taludePrincipal(flat) {
    var Es = ES(), P = Es.perfilDe(flat), n = P.n, i, g = [], gm = 0, im = -1;
    for (i = 0; i + 1 < n; i++) { var dx = P.X[i + 1] - P.X[i]; g.push(dx > 1e-6 ? (P.Y[i + 1] - P.Y[i]) / dx : 0); if (Math.abs(g[i]) > gm) { gm = Math.abs(g[i]); im = i; } }
    if (im < 0 || gm < 1e-6) return null;
    var s = g[im] > 0 ? 1 : -1, a = im, b = im;
    while (a - 1 >= 0 && g[a - 1] * s > 0 && Math.abs(g[a - 1]) >= 0.5 * gm) a--;
    while (b + 1 < g.length && g[b + 1] * s > 0 && Math.abs(g[b + 1]) >= 0.5 * gm) b++;
    var p0 = [P.X[a], P.Y[a]], p1 = [P.X[b + 1], P.Y[b + 1]], crista = p0[1] > p1[1] ? p0 : p1, pe = p0[1] > p1[1] ? p1 : p0, H = crista[1] - pe[1];
    return { crista: crista, pe: pe, H: H, n: Math.abs(crista[0] - pe[0]) / H, hdir: crista[0] > pe[0] ? 1 : -1, P: P, ini: a, fim: b + 1 };
  }
  /* pontos do perfil do lado de BAIXO de x0 (inclusive), ordem crescente de X */
  function pontosAte(P, x0, hdir) { var o = [], i; for (i = 0; i < P.n; i++) if ((P.X[i] - x0) * hdir <= 1e-9) o.push([P.X[i], P.Y[i]]); return o; }
  /* a reta que sai de (xa, ya) para cima com 1V:nH encontra o terreno: devolve o ponto, ou null */
  function encontro(P, xa, ya, hdir, n) {
    var Es = ES(), i, idx = [], f = function (x, y) { return ya + (x - xa) * hdir / n - y; };
    for (i = 0; i < P.n; i++) if ((P.X[i] - xa) * hdir > 1e-9) idx.push(i);
    if (hdir < 0) idx.reverse();
    var fx = xa, fy = ya, fprev = f(xa, Es.yEm(P, xa, true)), k;
    for (k = 0; k < idx.length; k++) {
      var x = P.X[idx[k]], y = P.Y[idx[k]], fv = f(x, y);
      if (fv >= 0 && fprev < 0) { var t = (0 - fprev) / (fv - fprev), xi = fx + (x - fx) * t, yi = fy + (y - fy) * t; return [xi, ya + (xi - xa) * hdir / n]; }
      if (fv >= 0 && fprev >= 0 && k === 0) return [x, y];
      fprev = fv; fx = x; fy = y;
    }
    return null;
  }
  function pontosDepois(P, xi, hdir) { var o = [], i; for (i = 0; i < P.n; i++) if ((P.X[i] - xi) * hdir > 1e-9) o.push([P.X[i], P.Y[i]]); return o; }
  function achatar(pts) { var o = []; pts.sort(function (a, b) { return a[0] - b[0]; }); pts.forEach(function (p, i) { if (!i || p[0] - o[o.length - 2] > 1e-6 || Math.abs(p[1] - o[o.length - 1]) > 1e-6) o.push(r3(p[0]), r3(p[1])); }); return o; }

  function perfilAbatido(T, n) {
    var P = T.P, down = pontosAte(P, T.pe[0], T.hdir), enc = encontro(P, T.pe[0], T.pe[1], T.hdir, n); if (!enc) return null;
    return achatar(down.concat([enc]).concat(pontosDepois(P, enc[0], T.hdir)));
  }
  function perfilBanqueta(T, w, nAcima) {
    var P = T.P, Es = ES(), yM = T.pe[1] + T.H / 2, i, M = null, hd = T.hdir;
    /* o ponto do talude original na cota yM (1º cruzamento subindo do pé) */
    var idx = []; for (i = 0; i < P.n; i++) if ((P.X[i] - T.pe[0]) * hd >= -1e-9) idx.push(i); if (hd < 0) idx.reverse();
    for (i = 0; i + 1 < idx.length; i++) { var a = idx[i], b = idx[i + 1]; if (P.Y[a] <= yM + 1e-9 && P.Y[b] >= yM - 1e-9 && P.Y[b] > P.Y[a]) { var t = (yM - P.Y[a]) / (P.Y[b] - P.Y[a]); M = [P.X[a] + (P.X[b] - P.X[a]) * t, yM]; break; } }
    if (!M) return null;
    var M2 = [M[0] + hd * w, yM], enc = encontro(P, M2[0], M2[1], hd, nAcima); if (!enc) return null;
    var down = pontosAte(P, M[0], hd).filter(function (p) { return !((p[0] - T.pe[0]) * hd > 1e-9 && p[1] > yM + 1e-9); });
    return achatar(down.concat([M, M2, enc]).concat(pontosDepois(P, enc[0], hd)));
  }

  /* o terreno de PROJETO de um muro no pé do talude: corte vertical na crista (o tardoz do muro encosta nele), o terreno da frente na cota da base */
  function perfilMuro(T) {
    var P = T.P, hd = T.hdir, xC = T.crista[0], yC = T.crista[1], yB = T.pe[1], i, pts = [];
    for (i = 0; i < P.n; i++) if ((P.X[i] - xC) * hd >= -1e-9) pts.push([P.X[i], P.Y[i]]);
    pts.push([xC, yC], [xC - hd * 0.002, yB], [hd > 0 ? P.xmin : P.xmax, yB]);
    return achatar(pts);
  }
  /* ---------- custo ---------- */
  function custo(qt, precos, comp) {
    var mult = comp || 1, itens = [], falta = [], total = 0, k, map = [["corte", "corteM3", "corte"], ["aterro", "aterroM3", "aterro"], ["concreto", "concretoM3", "concreto"], ["gabiao", "gabiaoM3", "gabiao"]];
    map.forEach(function (m) { var q = (qt[m[1]] || 0) * mult; if (q <= 1e-9) return; var p = precos && fin(precos[m[0]]) ? precos[m[0]] : null; if (p == null) { falta.push(m[0]); itens.push({ item: m[0], quantidade: r3(q), preco: null, custo: null }); } else { itens.push({ item: m[0], quantidade: r3(q), preco: p, custo: r3(q * p) }); total += q * p; } });
    return { total: falta.length ? null : r3(total), itens: itens, pendentes: falta, porMetro: !comp, nota: falta.length ? "pendente: informe o preço unitário de " + falta.join(", ") + " (ou vincule o código SINAPI no orçamento)" : (comp ? "total do trecho de " + comp + " m" : "por metro de seção") };
  }
  function linhasQto(qt, comp) {
    var m = comp || 1, o = [];
    [["Escavação / corte do terreno", "m³", qt.corteM3], ["Aterro / reaterro", "m³", qt.aterroM3], ["Concreto ciclópico do muro", "m³", qt.concretoM3], ["Muro de gabião", "m³", qt.gabiaoM3], ["Fôrma do muro", "m²", qt.formaM2]].forEach(function (l) { if (l[2] > 1e-9) o.push({ item: l[0], unidade: l[1], quantidade: r3(l[2] * m), codigoSinapi: "", status: "pendente" }); });
    return o;
  }

  /* ---------- as opções ---------- */
  function fsDe(op, perfil, rapido) {
    var C = IC(), r = C.analisar(Object.assign({}, op, { perfilProj: perfil }), rapido ? { busca: BUSCA_RAPIDA } : {}); return r;
  }
  function sugerir(op, opts) {
    var C = IC(), Mu = MU(), pre = {}, k; for (k in PRE) pre[k] = PRE[k]; if (opts && opts.pre) for (k in opts.pre) pre[k] = opts.pre[k];
    var pr = op.premissas || {}, fsMin = fin(pr.fsTalude) ? pr.fsTalude : null, base = C.analisar(op);
    if (!base.M || base.M.pendencias.length) return { ok: false, pendencias: base.M ? base.M.pendencias.slice() : ["pendente: modelo"], avisos: [], opcoes: [] };
    if (fsMin == null) return { ok: false, pendencias: ["pendente: FS mínimo do talude (premissa do projetista; a NBR 11682 não está na biblioteca): sem ele não há como dizer que o FS está abaixo."], avisos: [], opcoes: [] };
    if (!base.ok) return { ok: false, pendencias: base.pendencias, avisos: [], opcoes: [] };
    var out = { ok: true, pendencias: [], avisos: [], opcoes: [], base: { FS: base.FS, fsMin: fsMin, metodo: base.metodo, status: base.status, bishop: base.bishop.FS, fellenius: base.fellenius.FS } };
    var T = taludePrincipal(C.perfilAnalise(op)); if (!T) { out.pendencias.push("O perfil não tem um talude identificável."); out.ok = false; return out; }
    out.talude = { crista: T.crista, pe: T.pe, H: r3(T.H), n: r3(T.n), hdir: T.hdir };
    if (base.status === "atende") { out.avisos.push("O FS (" + r3(base.FS) + ") já atende o mínimo informado (" + fsMin + "): não há o que sugerir."); return out; }
    var comp = op.comprimento || null, perfilAtual = C.perfilAnalise(op), metodo = op.metodo || "bishop";
    function quantPerfil(perfilNovo) { var a = C.areasEntre(perfilAtual, perfilNovo); return { corteM3: a.corte, aterroM3: a.aterro, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; }
    function montar(id, titulo, extra) { var o = { id: id, titulo: titulo, avisos: [], tentativas: [] }, kk; for (kk in extra) o[kk] = extra[kk]; return o; }

    /* 1. abatimento */
    var ab = montar("abatimento", "Abatimento do talude (1V:nH mais suave, com o pé mantido)", { parametros: {} }), n = Math.max(T.n, 0.5), okA = null;
    for (var it = 0; it < 80 && n < pre.nMax; it++) {
      n += pre.passoN; var pf = perfilAbatido(T, n); if (!pf) { ab.tentativas.push({ param: "1V:" + r3(n) + "H", FS: null, nota: "a reta não encontra o terreno" }); continue; }
      var r = fsDe(op, pf, true); if (r.ok && r.FS >= fsMin) { r = fsDe(op, pf, false); } /* a busca rápida só filtra: a conferência final é a completa */
      ab.tentativas.push({ param: "1V:" + r3(n) + "H", FS: r.ok ? r.FS : null }); if (r.ok && r.FS >= fsMin) { okA = { n: n, perfil: pf }; break; }
    }
    if (okA) { var rf = fsDe(op, okA.perfil, false); ab.perfil = okA.perfil; ab.FS = rf.FS; ab.atende = rf.FS >= fsMin; ab.parametros = { inclinacao: "1V:" + r3(okA.n) + "H", n: r3(okA.n) }; ab.quantitativos = quantPerfil(okA.perfil); ab.resultado = { bishop: rf.bishop.FS, fellenius: rf.fellenius.FS }; }
    else { ab.atende = false; ab.FS = null; ab.avisos.push("Nenhuma inclinação até 1V:" + pre.nMax + "H atende o FS mínimo (" + fsMin + ")."); ab.quantitativos = { corteM3: 0, aterroM3: 0, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; }
    out.opcoes.push(ab);
    /* 2. banqueta */
    var bq = montar("banqueta", "Banqueta na meia altura (talude acima e abaixo com a inclinação atual)", { parametros: {} }), okB = null, nAc = Math.max(T.n, 0.5);
    pre.largurasBanqueta.forEach(function (w) { if (okB) return; var pf = perfilBanqueta(T, w, nAc); if (!pf) { bq.tentativas.push({ param: "banqueta " + w + " m", FS: null, nota: "não monta" }); return; } var r = fsDe(op, pf, true); if (r.ok && r.FS >= fsMin) r = fsDe(op, pf, false); bq.tentativas.push({ param: "banqueta " + w + " m", FS: r.ok ? r.FS : null }); if (r.ok && r.FS >= fsMin) okB = { w: w, perfil: pf }; });
    if (okB) { var rb = fsDe(op, okB.perfil, false); bq.perfil = okB.perfil; bq.FS = rb.FS; bq.atende = rb.FS >= fsMin; bq.parametros = { largura: okB.w, cota: r3(T.pe[1] + T.H / 2) }; bq.quantitativos = quantPerfil(okB.perfil); bq.resultado = { bishop: rb.bishop.FS, fellenius: rb.fellenius.FS }; }
    else { bq.atende = false; bq.FS = null; bq.avisos.push("Nenhuma largura de banqueta tentada (" + pre.largurasBanqueta.join(", ") + " m) atende o FS mínimo."); bq.quantitativos = { corteM3: 0, aterroM3: 0, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; }
    out.opcoes.push(bq);
    /* 3 e 4. muros no pé, retendo a altura toda */
    var H = T.H, hd = T.hdir, xC = T.crista[0], cotaBase = T.pe[1], corteTri = 0.5 * H * Math.abs(T.crista[0] - T.pe[0]);
    var ctxBase = { cotaBase: cotaBase, camadas: op.camadas, beta: 0, q: op.sobrecarga && op.sobrecarga[0] ? op.sobrecarga[0].q : 0, nivelAgua: op.agua && op.agua.modo === "piezo" ? yPiezo(op, xC) : null, X0: 0, fundoGlobal: op.fundo };
    function yPiezo(o, x) { var Es = ES(), P = Es.perfilDe(o.agua.pts); return P.n ? Es.yEm(P, x, true) : null; }
    /* "atende" exige os TRÊS critérios verdadeiros: critério pendente (FS mínimo ou σ adm sem informar → ok === null) NÃO é aprovação */
    function criterios(m, v) { return !!(v.ok && v.tombamento.ok === true && v.deslizamento.ok === true && v.base.ok === true); }
    function criterioPendente(v) { return !!(v.ok && (v.tombamento.ok == null || v.deslizamento.ok == null || v.base.ok == null)); }
    function tentarMuro(id, titulo, gerar, tent) {
      var o = montar(id, titulo, { parametros: {} }), achou = null, k2, critPend = false;
      if (H > 5 + 1e-9) o.avisos.push("Altura do talude (" + r3(H) + " m) acima de cerca de 5 m: a literatura indica muro de gravidade/gabião para desníveis pequenos ou médios, inferiores a cerca de 5 m (Gerscovich, Danziger & Saramago, 2016, cap. 6).");
      for (k2 = 0; k2 < tent.length && !achou; k2++) {
        var mm = gerar(tent[k2]), me = { tipo: mm.tipo, xPe: 0, sentido: 1, cotaBase: cotaBase, H: mm.H, B: mm.B, tc: mm.tc, ar: 0, degraus: mm.degraus, alinhar: mm.alinhar, D: 0, beta: 0, q: ctxBase.q };
        var m2 = C.muroEfetivo({ muro: me, premissas: pr }), v = Mu.verificar(m2, ctxBase);
        if (!v.ok) { o.avisos = o.avisos.concat(v.pendencias.slice(0, 2)); o.tentativas.push({ param: mm.rotulo, FS: null, nota: "pendente" }); break; }
        var tg = { param: mm.rotulo, tomb: v.tombamento.FS, desl: v.deslizamento.FS, sigPe: v.base.sigMax };
        var gl = Mu.global(m2, ctxBase, { metodo: "bishop" }); tg.global = gl.ok ? gl.FS : null; var fsG = fin(pr.fsGlobal) ? pr.fsGlobal : fsMin; tg.FS = tg.global;
        if (criterioPendente(v)) critPend = true;
        var passa = criterios(m2, v) && gl.ok && gl.FS >= fsG; o.tentativas.push(tg);
        if (passa) achou = { mm: mm, me: me, v: v, gl: gl };
      }
      if (!achou) { o.atende = false; o.FS = null; o.pendente = critPend; o.avisos.push(critPend ? "PENDENTE: faltam critérios do muro (FS mínimo ao tombamento, FS mínimo ao deslizamento e/ou tensão admissível do solo): sem eles a opção não pode ser dada como atendida." : "Nenhuma geometria tentada passa todas as verificações do muro."); o.quantitativos = { corteM3: 0, aterroM3: 0, concretoM3: 0, gabiaoM3: 0, formaM2: 0 }; return o; }
      var G = Mu.geometria(C.muroEfetivo({ muro: achou.me, premissas: pr }), 0);
      o.muro = Object.assign({}, achou.me, { xPe: Math.round((xC - hd * achou.mm.B) * 1000) / 1000, sentido: hd, cotaBase: cotaBase }); o.perfil = perfilMuro(T); o.FS = achou.gl.FS; o.atende = true; o.parametros = { B: r3(achou.mm.B), H: r3(H), rotulo: achou.mm.rotulo };
      o.resultado = { tombamento: achou.v.tombamento.FS, deslizamento: achou.v.deslizamento.FS, sigPe: achou.v.base.sigMax, global: achou.gl.FS };
      o.quantitativos = { corteM3: corteTri, aterroM3: 0, concretoM3: id === "muro-gravidade" ? G.area : 0, gabiaoM3: id === "muro-gabiao" ? G.area : 0, formaM2: id === "muro-gravidade" ? G.forma : 0 };
      o.verificacoes = achou.v; return o;
    }
    out.opcoes.push(tentarMuro("muro-gravidade", "Muro de gravidade em concreto ciclópico no pé (retém a altura toda)", function (r) { return { tipo: "gravidade", H: H, B: r * H, tc: Math.min(pre.tcGravidade, r * H), rotulo: "B = " + r3(r * H) + " m (" + r3(r) + "·H)" }; }, pre.razoesBase));
    out.opcoes.push(tentarMuro("muro-gabiao", "Muro de gabião no pé (camadas de " + pre.alturaGabiao + " m, face em degraus)", function (wt) {
      var nc = Math.max(1, Math.ceil(H / pre.alturaGabiao - 1e-9)), dg = [], i; for (i = 0; i < nc; i++) { var h = i === nc - 1 ? H - pre.alturaGabiao * (nc - 1) : pre.alturaGabiao; dg.push({ w: wt + (nc - 1 - i) * pre.passoDegrau, h: h }); }
      return { tipo: "gabiao", H: H, B: dg[0].w, degraus: dg, alinhar: "tardoz", rotulo: "topo " + r3(wt) + " m, base " + r3(dg[0].w) + " m" };
    }, pre.topoGabiao));
    /* custo e ordem */
    var comAtende = [];
    out.opcoes.forEach(function (o) {
      var qt = o.quantitativos; o.custo = custo(qt, op.precos, comp); o.linhas = linhasQto(qt, comp);
      o.volume = (qt.corteM3 || 0) + (qt.aterroM3 || 0) + (qt.concretoM3 || 0) + (qt.gabiaoM3 || 0); if (o.atende) comAtende.push(o);
    });
    var todosCusto = comAtende.length && comAtende.every(function (o) { return o.custo.total != null; });
    comAtende.sort(function (a, b) { return todosCusto ? a.custo.total - b.custo.total : a.volume - b.volume; });
    out.ordem = todosCusto ? "custo" : "volume"; out.sugerida = comAtende.length ? comAtende[0].id : null;
    if (!comAtende.length) out.avisos.push("Nenhuma das quatro opções atende com os dados atuais: revise as premissas, a geometria ou a investigação do solo.");
    if (!todosCusto) out.avisos.push("Sem preços unitários informados para todos os itens: a ordem das opções é pelo volume total movimentado, não pelo custo.");
    return out;
  }
  /* o def para gravar a opção escolhida na op (perfil de projeto e/ou muro) */
  function aplicar(op, opcao) {
    var d = {}, k; for (k in op) d[k] = op[k];
    if (opcao.perfil) d.perfilProj = opcao.perfil; if (opcao.muro) { d.muro = opcao.muro; } return d;
  }
  var InfContSug = { VERSAO: 1, PRE: PRE, taludePrincipal: taludePrincipal, perfilAbatido: perfilAbatido, perfilBanqueta: perfilBanqueta, perfilMuro: perfilMuro, sugerir: sugerir, aplicar: aplicar, custo: custo };
  global.InfContSug = InfContSug;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContSug;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
