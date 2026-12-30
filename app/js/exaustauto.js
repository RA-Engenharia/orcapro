/* =====================================================================
 * exaustauto.js — O EXAUSTOR DO BANHEIRO SEM JANELA, LANÇADO PELO PROGRAMA (29/12/2026). Motor PURO, ES5, Node-testável.
 *   ExaustAuto.varrer({ estado, avaliarFam }) → [{ id, nome, pav, temJanela, janelas[], janelaFixa[], exaustor: ids[], falta, sobra, chave }]
 *   ExaustAuto.resolver({ estado, avaliarFam, ambienteId, tipo: "auto"|"parede"|"teto"|"linha"|"luminaria", acionamento: "luz"|"tempo"|"sempre", tensao: 127|220,
 *                         destino: "auto"|"fachada"|"cobertura"|"shaft", entrada: "grelha"|"vao" })
 *     → { ok, motivo, ambiente, exigida, equipamento, caminho, itens[], medidas[], avisos[], conflitos[], ops[], lote|null, desenho }
 *   ExaustAuto.remover({ estado, ambienteId }) → lote que tira só o que o programa lançou naquele banheiro
 *   ExaustAuto.documentos({ estado, avaliarFam, municipio, uso }) → o laudo e a ART que entram na lista da prefeitura
 *
 * A VAZÃO é a de js/ventar.js (VentAr.exaustao, ASHRAE 62.1): 90 m³/h ligando com a luz, 45 m³/h ligado o tempo todo. O modelo é o da ficha com a vazão mais
 * próxima ACIMA da exigida, NA TENSÃO da obra.
 * O CAMINHO: parede externa do próprio cômodo; sem ela, duto pelo forro até a fachada, a cobertura ou o shaft, o mais curto que não atravessa viga nem pilar.
 *
 * ⚠ O DUTO QUE BATE NA VIGA NÃO É DESENHADO. Sem caminho livre, o motor diz em que viga bate e a quanto o forro teria de ficar: duto desenhado por dentro da viga vira
 *   furo em viga na obra.
 * ⚠ JANELA VÁLIDA = abre E dá para fora. Vidro fixo não ventila, e janela para o corredor também não: as duas contam como "sem janela", com o motivo na tela.
 * ⚠ UM LOTE SÓ, ids fixos (exab-<cômodo>-<peça>): um Ctrl+Z desfaz; rodar de novo troca as mesmas peças. Nada que a pessoa colocou é apagado.
 * ⚠ Exaustor que a pessoa já pôs no cômodo (famId exa-* de outro id) conta: o programa não põe o segundo.
 * Teste: node tools/test-exaustor.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IA() { return dep("IncAuto", "./incauto.js"); }
  function EA() { return dep("EsqAuto", "./esqauto.js"); }
  function FE() { return dep("FamiliasExaust", "./familiasexaust.js"); }
  function RA() { return dep("FamiliasRA", "./familiasra.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && typeof v !== "boolean" && isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }

  /* CRITÉRIOS NOSSOS (RA), nenhum é número de norma; a tela diz isso */
  var K = { chuveiro: 0.6, janelaVizinha: 0.6, divisa: 0.25, folgaViga: 0.02, dutoCurto: 3, curva: 1, telhado: 1.5, cd: 0.6, dpEntrada: 5, alturaParede: 2.4 };
  var DUTO = { 100: 109, 125: 131, 150: 161 };   /* bocal da ficha (mm) → DN do duto flexível que existe na SINAPI (4", 5" e 6") */
  var SHAFT = /\b(shaft|duto|dutos|poco|prisma|chamine)\b/, PRE = /^exab-/;

  /* o forro mais baixo que o código de obras aceita no banheiro (compartimento de permanência transitória) */
  function forroMin(o) { var EC = dep("EsqCodigo", "./esqcodigo.js"), M = EC && EC.resolver(o.municipio), q = M && M.peDireito; return q ? { v: q.transitoria, f: q.art && q.art !== "-" ? M.sigla + ", art. " + q.art : "mínimo usual, conferir no código do município" } : { v: 2.4, f: "conferir no código do município" }; }

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function add(a, d, k) { return [a[0] + d[0] * k, a[1] + d[1] * k]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function dist(a, b) { var d = sub(a, b); return Math.sqrt(dot(d, d)); }
  function distSeg(p, a, b) { var e = sub(b, a), l2 = dot(e, e), k = l2 > 0 ? Math.max(0, Math.min(1, dot(sub(p, a), e) / l2)) : 0; return dist(p, [a[0] + e[0] * k, a[1] + e[1] * k]); }
  function distPol(p, P) { var m = Infinity; for (var i = 0; i < P.length; i++) m = Math.min(m, distSeg(p, P[i], P[(i + 1) % P.length])); return m; }
  function idDe(a) { return "exab-" + txt(a.id).replace(/[^A-Za-z0-9_-]/g, "") + "-"; }
  function ehBanho(a) { return a && a.tipo && (a.tipo.id === "banheiro" || a.tipo.id === "lavabo"); }
  function noTrecho(v, tr) { return v.parede === tr.paredeId && v.t >= tr.t0 - 0.02 && v.t <= tr.t1 + 0.02; }

  /* ------------------------------------------------------------ A JANELA */
  function janelas(L, a) {
    var ext = a.trechos.filter(EA().externo), boa = [], fixa = [], dentro = [];
    L.vaos.forEach(function (v) {
      if (v.pav !== a.pav || !(v.tipo === "janela" || v.correr)) return; var tr = a.trechos.filter(function (t) { return noTrecho(v, t); })[0]; if (!tr) return;
      if (ext.indexOf(tr) < 0) { if (v.tipo === "janela") dentro.push(v.id); return; }
      if (v.abre > 0 || v.abreIncerto) boa.push(v.id); else fixa.push(v.id);
    });
    return { boas: boa, fixas: fixa, internas: dentro, ext: ext };
  }
  function leitura(o) { return IA() && EA() && o && o.estado ? IA().leitura(o.estado, o.avaliarFam, o.dados || {}) : null; }
  function noComodo(L, a, f) { var p = [num(f.x, 0), num(f.z, 0)], d = [Math.sin(num(f.rotY, 0)), Math.cos(num(f.rotY, 0))]; return L.pavDe(num(f.y, 0)) === a.pav && (EA().dentro(add(p, d, 0.05), a.pts) || EA().dentro(p, a.pts)); }
  function varrer(o, L0) {
    var L = L0 || leitura(o); if (!L) return [];
    var fams = arr(o.estado.familias);
    return L.ambientes.filter(ehBanho).map(function (a) {
      var J = janelas(L, a), pre = idDe(a), nossos = fams.filter(function (f) { return f && txt(f.id).indexOf(pre) === 0; }).map(function (f) { return String(f.id); });
      var apar = fams.filter(function (f) { return f && /^exa-(parede|teto|linha|luminaria)$/.test(txt(f.famId)) && (txt(f.id).indexOf(pre) === 0 || (!PRE.test(txt(f.id)) && noComodo(L, a, f))); }).map(function (f) { return String(f.id); });
      return { id: String(a.id), nome: a.nome, pav: a.pav, temJanela: J.boas.length > 0, janelas: J.boas, janelaFixa: J.fixas, janelaInterna: J.internas, exaustor: apar, nossos: nossos, falta: !J.boas.length && !apar.length, sobra: J.boas.length > 0 && nossos.length > 0,
        /* a "assinatura" do cômodo: muda quando ele muda de forma ou ganha/perde abertura; é ela que diz se vale tentar de novo */
        chave: a.pts.map(function (q) { return f2(q[0]) + "," + f2(q[1]); }).join(";") + "|" + J.boas.concat(J.fixas).join(",") + "|" + a.trechos.length };
    });
  }

  /* ------------------------------------------------------------ OS OBSTÁCULOS: viga, pilar e perfil, com o retângulo em planta e a faixa de altura */
  function obstaculos(est) {
    return arr(est.caixas).filter(function (c) { return c && /^(viga|pilar|perfil|sapata-topo)$/.test(txt(c.tipo)) && c.status !== "demolido"; }).map(function (c) {
      var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0.2) / 2, w = num(c.espessura, 0.2) / 2, H = num(c.altura, 0);
      return { id: String(c.id), tipo: c.tipo, nome: (c.tipo === "viga" ? "a viga " : c.tipo === "pilar" ? "o pilar " : "o perfil ") + txt(c.marca || c.nome || c.id), base: num(c.cy, 0) - H / 2, topo: num(c.cy, 0) + H / 2, pts: [[-h, -w], [h, -w], [h, w], [-h, w]].map(function (q) { return [num(c.cx, 0) + q[0] * cs + q[1] * sn, num(c.cz, 0) - q[0] * sn + q[1] * cs]; }) };
    });
  }
  function cruza(a, b, c, d) { var r = sub(b, a), s = sub(d, c), k = r[0] * s[1] - r[1] * s[0]; if (Math.abs(k) < 1e-12) return false; var q = sub(c, a), t = (q[0] * s[1] - q[1] * s[0]) / k, u = (q[0] * r[1] - q[1] * r[0]) / k; return t >= 0 && t <= 1 && u >= 0 && u <= 1; }
  /* o duto (eixo a→b, raio r) encosta na peça? (distância do segmento ao polígono, com o segmento dentro contando como zero) */
  function bate(a, b, r, P) {
    if (EA().dentro(a, P) || EA().dentro(b, P)) return true;
    for (var i = 0; i < P.length; i++) { var c = P[i], d = P[(i + 1) % P.length]; if (cruza(a, b, c, d) || distSeg(c, a, b) < r || distSeg(a, c, d) < r || distSeg(b, c, d) < r) return true; }
    return false;
  }
  function batidas(pts, y, r, OB) { var out = []; OB.forEach(function (o) { if (y + r <= o.base + 1e-6 || y - r >= o.topo - 1e-6) return; for (var i = 1; i < pts.length; i++) if (bate(pts[i - 1], pts[i], r, o.pts)) { out.push(o); return; } }); return out; }

  /* ------------------------------------------------------------ O TETO EM CIMA DE UM PONTO */
  function teto(est, a, p) {
    var TR = dep("EleTracado", "./eletracado.js"), T = TR && TR.tetos ? TR.tetos(est) : null, m = T && T.em ? T.em(p[0], p[1], a.base) : null, l = T && T.em ? T.em(p[0], p[1], a.base, function (S) { return S.tipo !== "forro"; }) : null;
    var pe = num(a.base, 0) + (num(a.pe, 0) > 1.5 ? a.pe : 2.8);
    return { forro: m && m.tipo === "forro" ? m.y : null, cima: l ? l.y : pe, tipo: l ? l.tipo : null };
  }

  /* ------------------------------------------------------------ O APARELHO DA FICHA */
  function tipos(famId) { var f = RA() && RA().obter(famId, true), F = dep("Familia", "./familia.js"); return f ? arr(f.tipos).map(function (t) { var av = F.avaliar(f, t.id, {}); return { famId: famId, tipoId: t.id, nome: t.nome, v: av.valores }; }) : []; }
  function escolher(famId, Q, tensao, tempo) {
    var L = tipos(famId).filter(function (t) { return famId === "exa-linha" || famId === "exa-luminaria" || !!t.v.Temporizador === !!tempo; }).map(function (t) { t.q = num(t.v[tensao === 220 ? "Vazao_220" : "Vazao_127"], 0); return t; });
    if (famId === "exa-linha" && tensao === 220) return null;   /* ⚠ a ficha lida só traz a vazão em 127 V: não dá para prometer a de 220 V */
    return L.filter(function (t) { return t.q >= Q - 1e-6; }).sort(function (x, y) { return x.q - y.q || num(x.v.Potencia_W, 0) - num(y.v.Potencia_W, 0); })[0] || null;
  }
  function vazao(a, acion) {
    var V = dep("VentAr", "./ventar.js"), r = V.exaustao({ itens: [{ nome: a.nome, tipo: "banheiro", qtd: 1, area: a.area, altura: num(a.pe, 2.8), regime: acion === "sempre" ? "cont" : "inter" }] }), l = arr(r && r.linhas)[0];
    return { q: l ? num(l.m3h, 0) : 0, fonte: (dep("VentDados", "./ventdados.js").FONTES || {}).ashrae621ex || "ASHRAE 62.1-2022" };
  }

  /* ------------------------------------------------------------ PONTOS POSSÍVEIS */
  function contexto(o, L, a) {
    var est = o.estado, pre = idDe(a), portas = [], chuv = [], pecas = [], luz = [];
    a.trechos.forEach(function (tr) { L.vaos.forEach(function (v) { if (v.tipo === "porta" && noTrecho(v, tr) && !portas.some(function (q) { return q.v.id === v.id; })) portas.push({ v: v, tr: tr, w: L.porParede[v.parede], p: EA().ptParede(L.porParede[v.parede], v.t, 0) }); }); });
    arr(est.familias).forEach(function (f) {
      if (!f || f.host || txt(f.id).indexOf(pre) === 0 || !noComodo(L, a, f)) return; var av = null; try { av = o.avaliarFam(f.famId, f.tipoId, f.inst); } catch (e) { av = null; } var c = av && av.caixa, p = [num(f.x, 0), num(f.z, 0)];
      if (/chuveiro|ducha/i.test(txt(f.famId)) && !/higienica/i.test(txt(f.famId))) chuv.push(add(p, [Math.sin(num(f.rotY, 0)), Math.cos(num(f.rotY, 0))], 0.3));
      if (/^(ele-lum|ra-luminaria|ra-ilum)/.test(txt(f.famId))) luz.push({ id: f.id, p: p, y: num(f.y, 0) + (c ? c.y1 : 2.6) });
      if (c && isFinite(c.x0)) pecas.push({ id: f.id, p: p, r: Math.max(c.x1 - c.x0, c.z1 - c.z0) / 2, y0: num(f.y, 0) + c.y0, y1: num(f.y, 0) + c.y1 });
    });
    arr(est.instalacoes && est.instalacoes.pecas).forEach(function (k) { if (k && k.peca === "caixa_octogonal" && txt(k.id).indexOf(pre) !== 0 && L.pavDe(num(k.y, 0) - 0.4) === a.pav && EA().dentro([k.x, k.z], a.pts)) luz.unshift({ id: k.id, p: [k.x, k.z], y: k.y }); });
    return { pre: pre, portas: portas, chuv: chuv, pecas: pecas, luz: luz, OB: obstaculos(est) };
  }
  function longeDaPorta(C, p) { return C.portas.length ? Math.min.apply(null, C.portas.map(function (q) { return dist(q.p, p); })) : 1; }
  function doChuveiro(C, p) { return C.chuv.length ? Math.min.apply(null, C.chuv.map(function (q) { return dist(q, p); })) : 9; }
  function foraDivisa(L, p) { return !L.divisa || L.divisa.length < 3 || (EA().dentro(p, L.divisa) && distPol(p, L.divisa) >= K.divisa); }
  /* pode sair pela parede w no ponto t, à altura y? (sem abertura no caminho, sem janela de vizinho colada e longe da divisa) */
  function saidaOk(L, w, t, y, meia, lado) {
    if (Math.abs(t) > w.comprimento / 2 - meia - 0.05 || y + meia > num(w.base, 0) + num(w.altura, 2.8) + 0.02) return false;
    if (L.vaos.some(function (v) { if (v.parede !== w.id) return false; var g = Math.abs(v.t - t) - v.largura / 2; return (g < meia + 0.05 && y - meia < v.topo + 0.03 && y + meia > v.peitoril - 0.03) || (v.tipo === "janela" && g < K.janelaVizinha && y - meia < v.topo + K.janelaVizinha && y + meia > v.peitoril); })) return false;
    return foraDivisa(L, EA().ptParede(w, t, -lado * (w.espessura / 2 + 0.02)));
  }

  function naParede(L, a, C, T, est) {
    var melhor = null, F = T.v.Face, r = T.v.Bocal_diametro / 2;
    a.trechos.filter(function (tr) { return EA().externo(tr); }).forEach(function (tr) {
      var w = L.porParede[tr.paredeId]; if (!w) return;
      for (var t = tr.t0 + F / 2 + 0.1; t <= tr.t1 - F / 2 - 0.1 + 1e-9; t += 0.05) {
        var p = EA().ptParede(w, t, tr.lado * w.espessura / 2), H = teto(est, a, add(p, sub(p, EA().ptParede(w, t, 0)), 0.5)), lim = H.forro != null ? H.forro : H.cima, y = Math.min(num(a.base, 0) + K.alturaParede, lim - F / 2 - 0.12);
        if (y - a.base < 2 || !saidaOk(L, w, t, y, F / 2, tr.lado)) continue;
        var q = EA().ptParede(w, t, -tr.lado * w.espessura / 2); if (batidas([p, q], y, r + K.folgaViga, C.OB).length) continue;
        if (doChuveiro(C, p) < K.chuveiro || C.pecas.some(function (k) { return dist(k.p, p) < k.r + F / 2 && k.y1 > y - F / 2 - 0.05 && k.y0 < y + F / 2 + 0.05; })) continue;
        var nota = longeDaPorta(C, p); if (!melhor || nota > melhor.nota + 0.01) melhor = { nota: nota, w: w, t: r4(t), lado: tr.lado, p: p, q: q, y: r4(y) };
      }
    });
    return melhor;
  }
  /* o ponto do forro: longe da porta (o ar atravessa o cômodo), fora do chuveiro e das luminárias */
  function noForro(a, C, F) {
    var b = [Infinity, Infinity, -Infinity, -Infinity], out = []; a.pts.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); });
    for (var x = b[0]; x <= b[2]; x += 0.1) for (var z = b[1]; z <= b[3]; z += 0.1) {
      var p = [r4(x), r4(z)]; if (!EA().dentro(p, a.pts) || distPol(p, a.pts) < F / 2 + 0.15) continue;
      if (doChuveiro(C, p) < K.chuveiro || C.luz.some(function (l) { return dist(l.p, p) < 0.35; })) continue; out.push({ p: p, nota: Math.min(longeDaPorta(C, p), 1.6) });
    }
    return out.sort(function (u, v) { return v.nota - u.nota || u.p[0] - v.p[0] || u.p[1] - v.p[1]; });
  }
  /* PARA ONDE O DUTO PODE SAIR, a partir do ponto p e na altura y: fachada, shaft e cobertura, do mais curto para o mais longo */
  function saidas(o, L, a, p, y, r, D, destino, C) {
    var out = [], usadas = {};
    function rota(F, d, n, nome, tipo, extra) {   /* anda ao longo da parede e depois entra de frente nela */
      var s = dot(sub(F, p), d), q = add(p, d, s), pts = Math.abs(s) > 0.03 && dist(q, F) > 0.03 ? [p, q, F] : [p, F], c = 0; for (var i = 1; i < pts.length; i++) c += dist(pts[i - 1], pts[i]);
      var x = { tipo: tipo, nome: nome, pts: pts, comp: c, curvas: pts.length - 1, y: y }; Object.keys(extra).forEach(function (k) { x[k] = extra[k]; }); x.custo = c + x.curvas * K.curva; out.push(x);
    }
    if (destino === "auto" || destino === "fachada") L.ambientes.forEach(function (b) { if (b.pav !== a.pav) return; b.trechos.forEach(function (tr) {
      if (!EA().externo(tr)) return; var w = L.porParede[tr.paredeId], ch = tr.paredeId + ":" + tr.t0 + ":" + tr.lado; if (!w || usadas[ch]) return; usadas[ch] = 1;
      var n = EA().eixoN(w.rotY), u = EA().eixoU(w.rotY), pe = dot(sub(p, [w.cx, w.cz]), u), T = [pe]; for (var t = tr.t0 + 0.1; t <= tr.t1 - 0.1; t += 0.2) T.push(t);
      T.forEach(function (t) { if (t < tr.t0 + D / 2 + 0.05 || t > tr.t1 - D / 2 - 0.05 || !saidaOk(L, w, t, y, D / 2 + 0.03, tr.lado)) return; rota(EA().ptParede(w, t, -tr.lado * w.espessura / 2), u, n, "pela fachada", "fachada", { w: w, t: t, lado: tr.lado, fora: [-n[0] * tr.lado, -n[1] * tr.lado] }); });
    }); });
    if (destino === "auto" || destino === "shaft") L.ambientes.forEach(function (b) {
      if (b.pav !== a.pav || b.id === a.id || !SHAFT.test(b.norm)) return; var P = b.pts; P.forEach(function (q, i) {
        var e = P[(i + 1) % P.length], c = dist(q, e); if (c < D + 0.04) return; var u = [(e[0] - q[0]) / c, (e[1] - q[1]) / c], n = [-u[1], u[0]]; if (!EA().dentro(add(add(q, u, c / 2), n, 0.03), P)) n = [-n[0], -n[1]]; if (dot(sub(q, p), n) < 0.02) return;   /* a face do lado de cá */
        var pe = dot(sub(p, q), u); [Math.max(D / 2 + 0.02, Math.min(c - D / 2 - 0.02, pe)), c / 2].forEach(function (t) { rota(add(q, u, t), u, n, "pelo shaft \"" + b.nome + "\"", "shaft", { fora: n, shaft: b.id }); });
      });
    });
    if ((destino === "auto" || destino === "cobertura") && !L.ambientes.some(function (b) { return b.pav > a.pav && EA().dentro(p, b.pts); })) {
      var topo = null, BT = dep("BimTelhado", "./bimtelhado.js"); arr(o.estado.telhados).forEach(function (t) { var h = t && t.ok !== false && BT && BT.alturaEm ? BT.alturaEm(t, p[0], p[1]) : null; if (h != null && h > y) topo = Math.max(topo == null ? -1e9 : topo, h + num(t.tipoTelhado && t.tipoTelhado.espessura, 0.1)); });
      arr(o.estado.caixas).forEach(function (c) { if (!c || c.tipo !== "laje" || num(c.cy, 0) < y) return; var P = arr(c.contorno).length > 2 ? c.contorno.map(function (q) { return Array.isArray(q) ? q : [num(q.x, 0), num(q.z, 0)]; }) : null; if (!P) { var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0) / 2, w = num(c.espessura, 0) / 2; P = [[-h, -w], [h, -w], [h, w], [-h, w]].map(function (q) { return [num(c.cx, 0) + q[0] * cs + q[1] * sn, num(c.cz, 0) - q[0] * sn + q[1] * cs]; }); } if (EA().dentro(p, P)) topo = Math.max(topo == null ? -1e9 : topo, num(c.cy, 0) + num(c.altura, 0) / 2); });
      if (topo != null) out.push({ tipo: "cobertura", nome: "pela cobertura", pts: [p, p], comp: topo - y, curvas: 0, y: y, topo: r4(topo), custo: topo - y + K.telhado });
    }
    return out.sort(function (u, v) { return u.custo - v.custo; });
  }
  /* percorre os pontos do forro e as saídas; devolve o melhor livre e, se não houver, no que bateu */
  /* ONDE O APARELHO EM LINHA CABE no caminho do duto (29/12/2026). ⚠ o corpo não pode ficar dentro de uma parede: a primeira versão punha a 0,50 m da curva e, com a boca
     perto da divisória, o exaustor caía no meio da alvenaria. Prefere o forro do próprio banheiro, onde a boca dá acesso para limpar; fora dele, avisa. */
  function lugarLinha(L, a, pts, y, g) {
    var bom = null, hl = g.hl + 0.03, W = arr(L.paredes).filter(function (w) { return num(w.cy, 0) + num(w.altura, 0) / 2 > y - g.meia && num(w.cy, 0) - num(w.altura, 0) / 2 < y + g.meia; });
    for (var i = 1; i < pts.length; i++) {
      var e0 = pts[i - 1], c = dist(e0, pts[i]); if (c < 2 * hl + 0.05) continue; var d = [(pts[i][0] - e0[0]) / c, (pts[i][1] - e0[1]) / c];
      for (var s = hl + 0.05; s <= c - hl + 1e-9; s += 0.05) {
        var livre = true, dentro = true; for (var k = -4; k <= 4 && livre; k++) for (var j = -1; j <= 1 && livre; j++) { var q = [e0[0] + d[0] * (s + hl * k / 4) - d[1] * g.meia * j, e0[1] + d[1] * (s + hl * k / 4) + d[0] * g.meia * j]; livre = !W.some(function (w) { var u = EA().eixoU(w.rotY), n = EA().eixoN(w.rotY), dx = q[0] - w.cx, dz = q[1] - w.cz; return Math.abs(dx * u[0] + dz * u[1]) < w.comprimento / 2 && Math.abs(dx * n[0] + dz * n[1]) < w.espessura / 2; }); dentro = dentro && EA().dentro(q, a.pts); }
        if (livre && (!bom || (dentro && !bom.dentro))) bom = { i: i, c: [e0[0] + d[0] * s, e0[1] + d[1] * s], d: d, dentro: dentro }; if (bom && bom.dentro) return bom;
      }
    }
    return bom;
  }
  function achar(o, L, a, C, est, F, bocal, sobe, D, destino, linha) {
    var r = D / 2 + 0.005, melhor = null, culpa = {}, semSaida = true, pts = noForro(a, C, F), base = num(a.base, 0), baixo = null, FMin = forroMin(o);
    if (!pts.length) return { motivo: "Não achei lugar no teto a " + f2(K.chuveiro) + " m do chuveiro e longe das luminárias." };
    pts.filter(function (q, i) { return i % Math.max(1, Math.floor(pts.length / 60)) === 0; }).forEach(function (q) {
      var H = teto(est, a, q.p), precisa = bocal + D + 0.02 + sobe, yf = H.forro != null ? H.forro : Math.floor((H.cima - precisa) * 100 + 1e-6) / 100, novo = H.forro == null, tent = 0;
      for (;;) {
        if (yf - base < FMin.v - 1e-6 || H.cima - yf < precisa - 1e-6) { baixo = { precisa: precisa, cima: H.cima, forro: H.forro }; return; }
        var y = r4(yf + bocal + D / 2 + 0.01), S = saidas(o, L, a, q.p, y, r, D, destino, C), desce = null; if (S.length) semSaida = false;
        for (var i = 0; i < S.length; i++) {
          var s = S[i], B = s.tipo === "cobertura" ? C.OB.filter(function (k) { return k.topo > y && bate(q.p, q.p, r, k.pts); }) : batidas(s.pts, y, r, C.OB);
          if (B.length) { B.forEach(function (k) { culpa[k.id] = k; if (k.tipo === "viga") desce = Math.min(desce == null ? 1e9 : desce, k.base - K.folgaViga - D - 0.015 - bocal); }); continue; }
          var lug = linha && s.tipo !== "cobertura" ? lugarLinha(L, a, s.pts, y, linha) : null; if (linha && s.tipo !== "cobertura" && !lug) continue;
          var nota = s.custo - q.nota * 0.8 + tent * 0.4 + (lug && !lug.dentro ? 3 : 0); if (!melhor || nota < melhor.nota - 1e-6) melhor = { nota: nota, p: q.p, yf: r4(yf), y: y, novoForro: novo, saida: s, cima: H.cima, lugar: lug }; break;
        }
        /* forro nosso: dá para descer e passar por baixo da viga? (uma vez) */
        if (!novo || desce == null || tent) return; tent = 1; var y2 = Math.floor(desce * 100 + 1e-6) / 100; if (!(y2 < yf)) return; yf = y2;
      }
    });
    if (melhor) return { ok: melhor };
    var cs = Object.keys(culpa).map(function (k) { return culpa[k]; });
    if (cs.length) { var mb = Math.min.apply(null, cs.filter(function (k) { return k.tipo === "viga"; }).map(function (k) { return k.base; }).concat([1e9])); return { conflitos: cs, motivo: "O duto bate " + cs.slice(0, 3).map(function (k) { return k.nome.replace(/^a /, "na ").replace(/^o /, "no "); }).join(", ") + (mb < 1e8 ? ". Para passar por baixo, o forro teria de ficar a " + f2(mb - K.folgaViga - D - 0.015 - bocal - base) + " m do piso" + (mb - K.folgaViga - D - 0.015 - bocal - base < FMin.v ? ", e o mínimo é " + f2(FMin.v) + " m (" + FMin.f + ")" : "") : "") + "." }; }
    if (baixo) return { motivo: "Entre o forro e a laje faltam " + Math.max(1, Math.ceil((baixo.precisa - (baixo.forro != null ? baixo.cima - baixo.forro : baixo.cima - base - FMin.v)) * 100)) + " cm para o aparelho e o duto (precisa de " + f2(baixo.precisa) + " m)." + (baixo.forro != null ? " Baixe o forro." : "") };
    return { motivo: semSaida ? "Não achei fachada, cobertura nem shaft por onde o ar possa sair. Se há um shaft, dê o nome de \"Shaft\" a ele em Ambiente." : "Não achei um caminho livre para o duto." };
  }

  /* ------------------------------------------------------------ A ENTRADA DE AR PELA PORTA: sem ela o exaustor puxa contra a porta fechada e não vence a vazão */
  function entrada(o, L, a, C, Q) {
    var A = Q / 3600 / (K.cd * Math.sqrt(K.dpEntrada * 2 / 1.2)) * 1e4, out = { cm2: A, itens: [], avisos: [] }, q = C.portas[0];
    if (!q) { out.avisos.push("O cômodo não tem porta modelada: preveja " + Math.ceil(A) + " cm² de passagem de ar."); return out; }
    var larg = num(q.v.folha, 0) > 0.3 ? q.v.folha : q.v.largura, vao = Math.ceil(A / (larg * 100) * 10) / 10, nomeP = q.v.id;
    if (o.entrada !== "vao" && !q.v.correr) {
      var T = tipos("exa-grelha-porta").filter(function (t) { return t.v.Area_livre_cm2 >= A - 0.5 && t.v.Largura <= larg - 0.16; }).sort(function (x, y) { return x.v.Area_livre_cm2 - y.v.Area_livre_cm2; })[0];
      if (T) {
        /* a folha fechada fica na face de FORA da parede (Lado_folha da família de porta): 35 mm de folha, a grelha no meio dela */
        var f = EA().ptParede(q.w, q.v.t, -q.tr.lado * (q.w.espessura / 2 - 0.018)), n = EA().eixoN(q.w.rotY);
        out.itens.push({ id: C.pre + "grelha", nome: "Grelha na porta, " + T.nome, fonte: "área livre da ficha TROX; " + Math.ceil(A) + " cm² calculados para " + f1(K.dpEntrada) + " Pa (critério RA)", op: { op: "familia", id: C.pre + "grelha", famId: T.famId, tipoId: T.tipoId, x: r4(f[0]), y: r4(a.base), z: r4(f[1]), rotY: r4(Math.atan2(n[0] * q.tr.lado, n[1] * q.tr.lado)), inst: { Altura_montagem: 0.2, Espessura_porta: 0.035 } } });
        out.texto = "Grelha de " + Math.round(T.v.Largura * 1000) + " × " + Math.round(T.v.Altura * 1000) + " mm na porta (" + T.v.Area_livre_cm2 + " cm² livres)"; return out;
      }
    }
    out.vao = vao; out.texto = "Vão de " + f1(vao) + " cm embaixo da porta " + nomeP; out.avisos.push("Corte " + f1(vao) + " cm embaixo da porta " + nomeP + " para o ar entrar (" + Math.ceil(A) + " cm²)."); return out;
  }

  function mesmo(a, b) {
    if (!a) return false; if (b.op === "familia") return a.famId === b.famId && a.tipoId === b.tipoId && ["x", "y", "z", "rotY"].every(function (k) { return Math.abs(num(a[k], 0) - num(b[k], 0)) < 0.0015; }) && Object.keys(b.inst || {}).every(function (k) { return (a.inst || {})[k] === b.inst[k]; });
    if (b.op === "trecho") return num(a.dn, 0) === num(b.dn, 0) && a.sistema === b.sistema && a.material === b.material && ["p1", "p2"].every(function (k) { return a[k] && ["x", "y", "z"].every(function (e) { return Math.abs(num(a[k][e], 0) - b[k][e]) < 0.0015; }); });
    if (b.op === "peca") return a.peca === b.peca && ["x", "y", "z"].every(function (k) { return Math.abs(num(a[k], 0) - b[k]) < 0.0015; });
    if (b.op === "forro") return Math.abs(num(a.deslocNivel, NaN) - b.deslocNivel) < 0.0015;
    return false;
  }

  function resolver(o) {
    o = o || {}; var L = leitura(o), a = L && L.ambientes.filter(function (x) { return String(x.id) === String(o.ambienteId); })[0], est = o.estado;
    var out = { ok: false, motivo: "", itens: [], medidas: [], avisos: [], conflitos: [], ops: [], lote: null };
    if (!a) { out.motivo = "Cômodo não encontrado."; return out; }
    out.ambiente = { id: String(a.id), nome: a.nome, area: a.area, pts: a.pts };
    /* rodar de novo: o forro e as peças que são NOSSOS não podem contar como "o que já existe", senão a 2ª rodada acharia um forro pronto e mudaria tudo de lugar */
    var pre = idDe(a), limpo = {}; Object.keys(est).forEach(function (k) { limpo[k] = est[k]; }); limpo.forros = arr(est.forros).filter(function (f) { return !f || txt(f.id).indexOf(pre) !== 0; });
    limpo.familias = arr(est.familias).filter(function (f) { return !f || txt(f.id).indexOf(pre) !== 0; });
    var C = contexto(o, L, a), J = janelas(L, a), acion = o.acionamento || "luz", tensao = Number(o.tensao) === 220 ? 220 : 127, Q = vazao(a, acion), tipo = o.tipo || "auto", des = o.destino || "auto", it = [], R = null, T = null, duto = null, i;
    out.exigida = Q.q; out.semJanela = !J.boas.length;
    if (!(Q.q > 0)) { out.motivo = "Não consegui calcular a vazão deste cômodo."; return out; }
    if (J.boas.length) out.avisos.push("Este cômodo tem janela que abre para fora (" + J.boas.join(", ") + "): o exaustor é opcional.");
    else if (J.fixas.length) out.avisos.push("A janela " + J.fixas.join(", ") + " não abre: não conta como ventilação.");
    else if (J.internas.length) out.avisos.push("A janela " + J.internas.join(", ") + " dá para outro cômodo: não conta como ventilação para fora.");
    var ACI = acion === "sempre" ? "sempre ligado" : acion === "tempo" ? "com a luz, desliga depois" : "com a luz do banheiro";
    function inst(alt) { return { Altura_montagem: r4(alt), Tensao_V: String(tensao), Acionamento: ACI, Vazao_exigida: Math.round(Q.q * 10) / 10 }; }
    function fam(id, nome, T0, p, rot, ins, fonte, y) { it.push({ id: pre + id, nome: nome, fonte: fonte || txt(T0.v && T0.v.Medida_fonte), op: { op: "familia", id: pre + id, famId: T0.famId, tipoId: T0.tipoId, x: r4(p[0]), y: r4(y == null ? a.base : y), z: r4(p[1]), rotY: r4(rot || 0), inst: ins || {} } }); }
    function p3(p, y) { return { x: r4(p[0]), y: r4(y), z: r4(p[1]) }; }
    function falta(f) { out.motivo = "Nenhum modelo lido chega a " + f1(Q.q) + " m³/h em " + tensao + " V" + (f === "exa-linha" && tensao === 220 ? " (a ficha do exaustor em linha só traz a vazão em 127 V)" : "") + "."; return out; }
    function ventil(Tp) { return Tp === 125 ? "125" : Tp === 150 ? "itc-150" : "per-100"; }
    function tipoDe(f, id) { return tipos(f).filter(function (t) { return t.tipoId === id; })[0]; }

    /* 1) na parede externa do próprio cômodo: sem duto, é o melhor caminho */
    if ((tipo === "auto" || tipo === "parede") && (des === "auto" || des === "fachada")) {
      T = escolher("exa-parede", Q.q, tensao, acion === "tempo"); if (!T) return falta("exa-parede");
      R = naParede(L, a, C, T, limpo);
      if (R) {
        var n = EA().eixoN(R.w.rotY), rot = Math.atan2(n[0] * R.lado, n[1] * R.lado), Tv = tipoDe("exa-veneziana", ventil(T.v.Duto_mm));
        fam("aparelho", "Exaustor na parede, " + T.nome, T, R.p, rot, inst(R.y - a.base)); fam("veneziana", "Veneziana autofechante do lado de fora, " + Tv.nome, Tv, R.q, rot + Math.PI, { Altura_montagem: r4(R.y - a.base), Luva: r4(Math.max(0.02, R.w.espessura - T.v.Bocal_comprimento)) });
        out.caminho = { tipo: "parede", nome: "direto pela parede externa", comp: R.w.espessura, curvas: 0 }; out.posicao = { p: R.p, y: R.y, parede: R.w.id };
        var uE = EA().eixoU(R.w.rotY), ce = add(R.p, uE, (T.v.Face / 2 + 0.12)); if (!EA().dentro(add(ce, sub(R.p, R.q), 0.5), a.pts)) ce = add(R.p, uE, -(T.v.Face / 2 + 0.12));
        it.push({ id: pre + "ponto", nome: "Ponto elétrico do exaustor", fonte: "caixa 4×2 ao lado do aparelho", op: { op: "peca", id: pre + "ponto", peca: "caixa_4x2", sistema: "eletrica", x: r4(ce[0]), y: r4(R.y), z: r4(ce[1]), rotY: r4(rot), alturaPiso: r4(R.y - a.base) } }); duto = { p: ce, y: R.y };
      } else if (tipo === "parede") { out.motivo = "Não há parede externa livre neste cômodo para o exaustor (fora do chuveiro, das janelas e das vigas)."; return out; }
    }
    /* 2) no forro, com duto */
    if (!R) {
      var ordem = tipo === "luminaria" ? ["exa-luminaria"] : tipo === "teto" ? ["exa-teto"] : tipo === "linha" ? ["exa-linha"] : ["exa-teto", "exa-linha"], rs = null, usa = null;
      for (i = 0; i < ordem.length; i++) {
        var lin = ordem[i] === "exa-linha", T1 = escolher(ordem[i], Q.q, tensao, acion === "tempo" && !lin); if (!T1) { if (ordem.length === 1) return falta(ordem[i]); continue; }
        var D = (DUTO[T1.v.Duto_mm] || 109) / 1000, bo = lin ? 0.047 : T1.v.Bocal_comprimento, A = achar(o, L, a, C, limpo, lin ? 0.137 : T1.v.Face, bo, lin ? Math.max(0, T1.v.Eixo_base - D / 2) : 0, D, des, lin ? { hl: T1.v.Comprimento / 2, meia: 0.11 } : null);
        if (A.ok && (!rs || !rs.ok || ordem.length === 1 || lin)) { rs = A; usa = { T: T1, D: D, bo: bo, lin: lin }; } else if (!rs) rs = A;
        /* duto curto: o aparelho do forro resolve. Comprido: o em linha, se couber */
        if (A.ok && !lin && A.ok.saida.comp <= K.dutoCurto) break;
      }
      if (!rs || !rs.ok) { out.motivo = (rs && rs.motivo) || "Não achei um caminho livre para o duto."; out.conflitos = arr(rs && rs.conflitos).map(function (k) { return { id: k.id, tipo: k.tipo, nome: k.nome, base: k.base }; }); return out; }
      R = rs.ok; T = usa.T; var S = R.saida, dn = DUTO[T.v.Duto_mm] || 109, cor = pre + "duto-", pt0 = R.p, k = 0, yb = R.yf + usa.bo;
      if (R.novoForro) it.push({ id: pre + "forro", nome: "Forro de gesso a " + f2(R.yf - a.base) + " m, para esconder o duto", fonte: "critério RA: o banheiro não tem forro", op: { op: "forro", id: pre + "forro", ponto: { x: r4(a.cx != null && EA().dentro([a.cx, a.cz], a.pts) ? a.cx : R.p[0]), z: r4(a.cz != null && EA().dentro([a.cx, a.cz], a.pts) ? a.cz : R.p[1]) }, base: r4(a.base), deslocNivel: r4(R.yf - a.base), tipoId: "gesso-12_5" } });
      function tr(pa, ya, pb, yb1) { if (dist(pa, pb) + Math.abs(ya - yb1) < 0.02) return; k++; it.push({ id: cor + k, nome: "Duto flexível de " + Math.round(T.v.Duto_mm) + " mm", fonte: "composição SINAPI do duto flexível, DN " + dn, op: { op: "trecho", id: cor + k, sistema: "ar", material: "duto_flex", dn: dn, p1: p3(pa, ya), p2: p3(pb, yb1) } }); }
      if (usa.lin) { fam("boca", "Boca no forro, S&P BOC-100", tipoDe("exa-boca", "boc-100"), R.p, 0, { Altura_montagem: r4(R.yf - a.base) }); if (T.v.Duto_mm !== 100) out.avisos.push("A boca lida é de 100 mm: use redução para o duto de " + T.v.Duto_mm + " mm."); }
      else fam("aparelho", (T.famId === "exa-luminaria" ? "Exaustor com luminária no forro, " : "Exaustor no forro, ") + T.nome, T, R.p, 0, inst(R.yf - a.base));
      var pts = S.tipo === "cobertura" ? null : S.pts, meio = null;
      if (usa.lin && pts) { var dd = R.lugar.d, cc = R.lugar.c, hl = T.v.Comprimento / 2; if (!R.lugar.dentro) out.avisos.push("O exaustor em linha fica fora do banheiro: preveja um alçapão no forro para a manutenção."); meio = { i: R.lugar.i, a: add(cc, dd, -hl), b: add(cc, dd, hl) }; fam("aparelho", "Exaustor em linha dentro do forro, " + T.nome, T, cc, Math.atan2(-dd[1], dd[0]), inst(R.y - a.base)); }
      if (S.tipo === "cobertura") { tr(R.p, yb, R.p, S.topo); if (usa.lin) { out.motivo = "O exaustor em linha precisa de um trecho deitado de 0,75 m: escolha a fachada ou o aparelho no forro."; return out; } fam("terminal", "Terminal com chapéu na cobertura", tipoDe("exa-chapeu", String(T.v.Duto_mm)), R.p, 0, {}, null, S.topo); out.avisos.push("O duto fura a cobertura: vede a gola do terminal (telha ou manta)."); }
      else {
        tr(R.p, yb, R.p, R.y); for (i = 1; i < pts.length; i++) { if (meio && meio.i === i) { tr(pts[i - 1], R.y, meio.a, R.y); tr(meio.b, R.y, pts[i], R.y); } else tr(pts[i - 1], R.y, pts[i], R.y); }
        if (S.tipo === "fachada") { var Tv2 = tipoDe("exa-veneziana", ventil(T.v.Duto_mm)); fam("veneziana", "Veneziana autofechante na fachada, " + Tv2.nome, Tv2, pts[pts.length - 1], Math.atan2(S.fora[0], S.fora[1]), { Altura_montagem: r4(R.y - a.base), Luva: r4(S.w.espessura) }); }
        else { var Tv3 = tipoDe("exa-veneziana", ventil(T.v.Duto_mm)); fam("veneziana", "Veneziana autofechante dentro do shaft, " + Tv3.nome, Tv3, pts[pts.length - 1], Math.atan2(S.fora[0], S.fora[1]), { Altura_montagem: r4(R.y - a.base), Luva: 0 }); out.avisos.push("Confira se o shaft é aberto em cima e se recebe exaustão de outros pavimentos (cada um precisa da veneziana autofechante)."); }
        L.ambientes.forEach(function (b) { if (b.pav !== a.pav || b.id === a.id || b.id === S.shaft) return; var passa = false; for (var q = 1; q < pts.length && !passa; q++) for (var z = 0; z <= 20 && !passa; z++) passa = EA().dentro(add(pts[q - 1], sub(pts[q], pts[q - 1]), z / 20), b.pts); if (passa) { var hb = teto(limpo, b, [b.cx, b.cz]); if (hb.forro == null || hb.forro > R.y - D / 2) out.avisos.push("O duto passa à vista em \"" + b.nome + "\": preveja forro ou sanca."); } });
      }
      out.caminho = { tipo: S.tipo, nome: S.nome, comp: S.comp + (R.y - yb), curvas: S.curvas, pts: S.pts, y: R.y, topo: S.topo }; out.posicao = { p: R.p, y: R.yf, forroNovo: !!R.novoForro };
      var Dm = T.v.Duto_mm / 1000, VD = dep("VentDados", "./ventdados.js"), CR = dep("ClimRede", "./climrede.js"), rug = VD && VD.RUGOSIDADE && VD.RUGOSIDADE.flexivel ? VD.RUGOSIDADE.flexivel.v : 3;
      if (CR) { var v2 = Q.q / 3600 / (Math.PI * Dm * Dm / 4); out.caminho.perdaPa = CR.fisica.perdaUnit(Q.q / 3600, Dm, rug / 1000, 1.2) * out.caminho.comp + 0.6 * v2 * v2 * (0.35 * out.caminho.curvas + 1); out.avisos.push("Perda no duto: cerca de " + f1(out.caminho.perdaPa) + " Pa. A vazão da ficha é com a boca livre: confira na curva do fabricante se o " + T.v.Modelo + " mantém " + f1(Q.q) + " m³/h com essa perda."); }
      var pc = add(R.p, [1, 0], 0.18); if (!EA().dentro(pc, a.pts)) pc = add(R.p, [-1, 0], 0.18);
      it.push({ id: pre + "ponto", nome: "Ponto elétrico do exaustor", fonte: "caixa octogonal sobre o forro, ao lado do aparelho", op: { op: "peca", id: pre + "ponto", peca: "caixa_octogonal", sistema: "eletrica", aplicacao: "forro", x: r4(pc[0]), y: r4(R.yf + 0.06), z: r4(pc[1]), rotY: 0 } }); duto = { p: pc, y: R.yf + 0.06 };
    }
    /* 3) a força: do ponto de luz do cômodo até a caixa do exaustor (é o que faz ele ligar com a luz) */
    var lz = C.luz.slice().sort(function (x, y) { return dist(x.p, duto.p) - dist(y.p, duto.p); })[0];
    if (lz && dist(lz.p, duto.p) > 0.05) { var ys = Math.max(lz.y, duto.y); [[lz.p, lz.y, lz.p, ys], [lz.p, ys, duto.p, ys], [duto.p, ys, duto.p, duto.y]].forEach(function (q, j) { if (dist(q[0], q[2]) + Math.abs(q[1] - q[3]) < 0.02) return; it.push({ id: pre + "forca-" + (j + 1), nome: "Eletroduto do ponto de luz ao exaustor", fonte: "liga " + ACI, op: { op: "trecho", id: pre + "forca-" + (j + 1), sistema: "eletrica", material: "elet_corrugado", dn: 25, p1: p3(q[0], q[1]), p2: p3(q[2], q[3]) } }); }); }
    else if (!lz) out.avisos.push("O banheiro ainda não tem ponto de luz: lance os Pontos elétricos e rode de novo para levar a força até o exaustor.");
    /* 4) por onde o ar entra */
    var E = entrada(o, L, a, C, Q.q); it = it.concat(E.itens); out.avisos = out.avisos.concat(E.avisos); out.entrada = { cm2: E.cm2, texto: E.texto || "", vaoCm: E.vao || null };
    if (acion === "tempo" && !T.v.Temporizador) out.avisos.push("O " + T.v.Modelo + " não tem temporizador: use um interruptor com atraso.");
    if (T.v.Medida_pendente) out.avisos.push("O fundo do " + T.v.Modelo + " não está na ficha lida: conferir antes de comprar.");
    out.equipamento = { famId: T.famId, tipoId: T.tipoId, nome: T.nome, vazao: T.q, tensao: tensao, fabricante: T.v.Fabricante, modelo: T.v.Modelo, link: T.v.Link_ficha, potencia: T.v.Potencia_W, ruido: T.v.Ruido_dBA };
    out.medidas = [{ texto: "Vazão exigida", valor: f1(Q.q) + " m³/h", fonte: txt(Q.fonte.nome || Q.fonte.texto || Q.fonte) + (acion === "sempre" ? ", sempre ligado" : ", ligando com a luz") }, { texto: "Vazão do aparelho em " + tensao + " V", valor: f1(T.q) + " m³/h", fonte: T.v.Fabricante + " " + T.v.Modelo },
      { texto: "Caminho do ar", valor: out.caminho.nome + ", " + f2(out.caminho.comp) + " m", fonte: "modelo" }, { texto: "Entrada de ar", valor: E.texto || "a prever", fonte: Math.ceil(E.cm2) + " cm² (critério RA: até " + K.dpEntrada + " Pa)" }, { texto: "Acionamento", valor: ACI, fonte: "opção escolhida" }];
    out.desenho = { sala: a.pts, p: R.p, D: (T.v.Duto_mm || 100) / 1000, pts: out.caminho.tipo === "parede" ? [R.p, R.q] : out.caminho.tipo === "cobertura" ? [R.p] : out.caminho.pts, tipo: out.caminho.tipo, linha: T.famId === "exa-linha", portas: C.portas.map(function (q) { var u = EA().eixoU(q.w.rotY); return [add(q.p, u, -q.v.largura / 2), add(q.p, u, q.v.largura / 2)]; }) };
    /* o lote: só o que mudou; o que era nosso e não vale mais sai */
    var ja = {}, novos = {}; arr(est.familias).concat(arr(est.forros), arr(est.instalacoes && est.instalacoes.trechos), arr(est.instalacoes && est.instalacoes.pecas)).forEach(function (f) { if (f && txt(f.id).indexOf(pre) === 0) ja[f.id] = f; }); it.forEach(function (x) { novos[x.id] = 1; });
    out.ops = Object.keys(ja).filter(function (id) { return !novos[id]; }).map(function (id) { return { op: "apagar", id: id }; }).concat(it.filter(function (x) { return !mesmo(ja[x.id], x.op); }).map(function (x) { return x.op; }));
    out.itens = it.map(function (x) { return { id: x.id, nome: x.nome, fonte: x.fonte }; }); out.ok = true; out.lote = out.ops.length ? { op: "lote", id: "exaustor-" + txt(a.id), origem: "exaustor-auto", pedido: "Exaustor: " + a.nome, ops: out.ops } : null;
    return out;
  }
  function remover(o) {
    var est = (o && o.estado) || {}, pre = idDe({ id: o.ambienteId }), ids = arr(est.familias).concat(arr(est.forros), arr(est.instalacoes && est.instalacoes.trechos), arr(est.instalacoes && est.instalacoes.pecas)).filter(function (f) { return f && txt(f.id).indexOf(pre) === 0; }).map(function (f) { return f.id; });
    return ids.length ? { op: "lote", id: "exaustor-tirar-" + txt(o.ambienteId), origem: "exaustor-auto", pedido: "Tirar o exaustor", ops: ids.map(function (id) { return { op: "apagar", id: id }; }) } : null;
  }

  /* a planta do arranjo para a tela (SVG simples, em metros): o cômodo, o aparelho, o caminho do ar até o lado de fora e a porta por onde ele entra */
  function svg(r, larg) {
    var d = r && r.desenho; if (!d) return ""; var T = d.sala.concat(d.pts), b = [Infinity, Infinity, -Infinity, -Infinity]; T.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); });
    var m = 0.4, W = b[2] - b[0] + 2 * m, H = b[3] - b[1] + 2 * m, k = Math.min((larg || 260) / W, (larg || 260) / H); function X(q) { return ((q[0] - b[0] + m) * k).toFixed(1); } function Y(q) { return ((q[1] - b[1] + m) * k).toFixed(1); } function P(L) { return L.map(function (q) { return X(q) + "," + Y(q); }).join(" "); }
    var t = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (W * k).toFixed(0) + " " + (H * k).toFixed(0) + '" width="' + (W * k).toFixed(0) + '" height="' + (H * k).toFixed(0) + '" role="img" aria-label="Planta do exaustor e do duto"><polygon points="' + P(d.sala) + '" style="fill:#fff;stroke:#39424e;stroke-width:4"/>';
    d.portas.forEach(function (q) { t += '<polyline points="' + P(q) + '" style="fill:none;stroke:#f2a33a;stroke-width:7"/>'; }); var fim = d.pts[d.pts.length - 1], c = r.posicao.p;
    if (d.portas[0]) { var pm = [(d.portas[0][0][0] + d.portas[0][1][0]) / 2, (d.portas[0][0][1] + d.portas[0][1][1]) / 2]; t += '<polyline points="' + P([pm, c]) + '" style="fill:none;stroke:#1f6fd1;stroke-width:1.6;stroke-dasharray:5 4"/>'; }
    if (d.pts.length > 1) t += '<polyline points="' + P(d.pts) + '" style="fill:none;stroke:#7f95a8;stroke-width:' + Math.max(4, d.D * k).toFixed(1) + ';stroke-linejoin:round"/><circle cx="' + X(fim) + '" cy="' + Y(fim) + '" r="6" style="fill:#d93a2b"/>';
    t += '<rect x="' + (X(c) - 8) + '" y="' + (Y(c) - 8) + '" width="16" height="16" rx="3" style="fill:#fff;stroke:#1f8a4c;stroke-width:2.5"/><circle cx="' + X(c) + '" cy="' + Y(c) + '" r="4" style="fill:' + (d.tipo === "cobertura" ? "#d93a2b" : "#1f8a4c") + '"/>'; return t + "</svg>";
  }

  /* ------------------------------------------------------------ A PREFEITURA: banheiro sem janela pede laudo e ART (Uberlândia, unifamiliar) */
  function documentos(o) {
    var EC = dep("EsqCodigo", "./esqcodigo.js"), M = EC && EC.resolver(o.municipio), S = M && M.sanitario, uso = EC ? EC.usoValido(o.uso) : "", sem = varrer(o).filter(function (b) { return !b.temJanela; }); if (!sem.length || !S || !S.laudoArtificial || uso !== "residencial_unifamiliar") return [];
    var ban = sem.map(function (b) { return b.nome; }).join(", ");
    return [{ id: "laudo-exaustao", letra: "+", texto: "Laudo técnico e ART da ventilação artificial (" + ban + "): em residência unifamiliar, banheiro sem janela para fora só é aceito assim. " + M.sigla + ", art. " + S.artAbertura + ", parágrafo único, VIII.", extra: true, comodos: sem.map(function (b) { return b.id; }) }];
  }

  var api = { varrer: varrer, resolver: resolver, remover: remover, svg: svg, documentos: documentos, CRITERIOS: K, DUTO: DUTO, _int: { obstaculos: obstaculos, batidas: batidas, escolher: escolher, janelas: janelas, leitura: leitura } };
  global.ExaustAuto = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
