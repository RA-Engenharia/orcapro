/* =====================================================================
 * eleprancharef.js — PRANCHA ELÉTRICA NO PADRÃO DA PRANCHA DE REFERÊNCIA (17/12/2026). Motor PURO, ES5, sem DOM.
 *
 * O Rogério mandou uma prancha A1 de residência como o padrão a copiar ("tudo que está na prancha tem de ter; só os nomes das vistas
 * seguem o nosso padrão; daqui para melhor"). Esta folha tem, nos mesmos lugares da referência:
 *   - QUADRO DE CARGAS (circuito, descrição, esquema, tensão, nº de pontos por potência de iluminação e de tomada, VA, W, fases,
 *     potência e corrente por fase, FP, seção, disjuntor, queda de tensão total);
 *   - NOTAS (cores dos condutores, identificação, encordoamento…) e o DIAGRAMA UNIFILAR (rede, ramal, medição, aterramento, disjuntor
 *     geral, DPS, barramento, DR, cada disjuntor com In e Icc, cabo, seção, potência, fase e descrição) com os balões e a legenda;
 *   - DETALHE DE MONTAGEM DO QUADRO, DETALHE DE POLARIZAÇÃO DAS TOMADAS 4x4/4x2 e DETALHE DA CAIXA DE PASSAGEM com cotas;
 *   - coluna da direita: LEGENDA DE INSTALAÇÕES ELÉTRICAS (símbolo + descrição), NOTAS DIVERSAS e LEGENDA DA FIAÇÃO;
 *   - PLANTA BAIXA DE PONTOS ELÉTRICOS: paredes em cinza claro, símbolos na face da parede com a rotação da caixa, a forma do símbolo
 *     pela altura (baixa/média/alta), nº do circuito, letra de comando, potência, eletroduto com a cor da instalação (forro, parede
 *     direta/baixa/média/alta, piso), marcas de fiação (neutro, fase, terra, retorno) e o diâmetro quando não é o padrão;
 *   - TABELA DE PENAS de plotagem e o CARIMBO (o da conta quando houver — Prancha.carimboConta —, senão o RA).
 * Os títulos das vistas seguem o padrão RA (sublinhado, escala embaixo), não o amarelo da referência.
 *
 * ENTRADA NEUTRA (o "modelo da prancha", PQ) — dois adaptadores:
 *   ElePranchaRef.deAnalise(Z, { estado })   ← EleCircuitos.analisar (projeto feito no OrçaPRO)
 *   ElePranchaRef.deQiBuilder(M, qc, { arq }) ← QibEletrica.extrair + quadroDeCargas (projeto importado do QiBuilder)
 *   ElePranchaRef.gerar(PQ, opcoes) → { ok, folhas[{ id, numero, titulo, svg, caixasTexto, escala }], avisos, verificacao } — o mesmo
 *     formato do ElePranchas.gerar (o ElePranchas.exportar faz o PDF/DXF).
 * Regra da casa: o que o cálculo não fechou sai em VERMELHO; nada de número inventado. Não há norma para o desenho das caixas de
 * passagem em alvenaria: o detalhe traz as medidas do padrão adotado (critério RA, escrito na folha).
 * Teste: node tools/test-ele-prancharef.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function EP() { return dep("ElePranchas", "./elepranchas.js"); }
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { if (!fin(v)) return "-"; c = c == null ? 2 : c; var k = Math.pow(10, c); return (Math.round(v * k) / k).toFixed(c).replace(".", ","); }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var d = new Date(); return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear(); }
  var FONTE = "RomanS, ISOCPEUR, Arial, Helvetica, sans-serif";
  var VERM = "#c00000";

  /* ------------------------------------------------------------ CORES E PENAS (as da referência, um pouco mais fortes: "visibilidade melhor") */
  var COR = { tom: "#1479b8", int: "#14903e", intClaro: "#7fd36b", lumA: "#1d9db3", lumB: "#e0901f", quadro: "#222222", texto: "#111111",
    arq: "#a7a7a7", teto: "#4a4a4a", direta: "#e8735a", alta: "#1f3fe0", media: "#2a9d3c", baixa: "#d9529b", piso: "#c98a2e", calha: "#8a7f1f",
    fio: "#1a1a1a", barra: "#c2187a", qgbt: "#1aa3c8", rede: "#1479b8", pe: "#14903e" };
  var CAM = {
    "REF-ARQ": [0.18, COR.arq], "REF-ARQ-PAR": [0.35, "#4d4d4d"], "REF-ARQ-VAO": [0.13, COR.arq], "REF-EL-TETO": [0.3, COR.teto], "REF-EL-DIRETA": [0.3, COR.direta], "REF-EL-ALTA": [0.3, COR.alta],
    "REF-EL-MEDIA": [0.3, COR.media], "REF-EL-BAIXA": [0.3, COR.baixa], "REF-EL-PISO": [0.3, COR.piso, "2 1.2"], "REF-CALHA": [0.3, COR.calha], "REF-CORDOALHA": [0.3, COR.pe, "1.2 0.8"],
    "REF-TOM": [0.25, COR.tom], "REF-INT": [0.25, COR.int], "REF-LUM": [0.25, COR.lumA], "REF-LUM2": [0.25, COR.lumB], "REF-QD": [0.3, COR.quadro], "REF-FIO": [0.2, COR.fio],
    "REF-TAB": [0.2, "#000"], "REF-TAB-F": [0.35, "#000"], "REF-UNI": [0.25, "#000"], "REF-BARRA": [0.5, COR.barra], "REF-QGBT": [0.25, COR.qgbt], "REF-REDE": [0.35, COR.rede],
    "REF-PE": [0.25, COR.pe], "REF-DET": [0.25, "#000"], "REF-DET-F": [0.13, "#555"], "REF-COTA": [0.13, "#1f3fe0"], "REF-HACH": [0.1, "#888"], "REF-DET-MAG": [0.25, "#b0128c"], "REF-DET-CIANO": [0.25, "#0aa59a"]
  };
  function estilo() {
    var E = EP().estilo();
    Object.keys(CAM).forEach(function (k) { E.camadas[k] = { mm: CAM[k][0], cor: CAM[k][1], dash: CAM[k][2] || null }; });
    return E;
  }
  function cm(c) { return ' data-cam="' + c + '"'; }
  function L(D, x1, y1, x2, y2, c) { D.linha(x1, y1, x2, y2, c, cm(c)); }
  function R(D, x, y, w, h, c) { D.ret(x, y, w, h, c, cm(c)); }
  function C(D, x, y, r, c) { D.circ(x, y, r, c, cm(c)); }
  function PL(D, pts, c, fechado) { D.poli(pts, c, !!fechado, cm(c)); }
  function CH(D, pts, cor, c) { D.cheio(pts, cor, cm(c || "REF-TAB")); }
  /* ⚠ letra mínima no papel: 2,0 mm (pedido do Rogério, 17/12: a folha A1 impressa tem que ser lida sem lupa).
     Só o texto marcado { miudo: true } fica abaixo disso (rótulo DENTRO de símbolo, onde não cabe outro). */
  var TMIN = 2.0;
  function T(D, x, y, s, h, o) { o = o || {}; if (!o.miudo && h < TMIN) h = TMIN; o.attr = (o.attr || "") + ' data-cam="' + (o.cor === VERM ? "ELE-PEND" : "ELE-TEXTO") + '"'; return D.texto(x, y, s, h, o); }
  function disco(D, x, y, r, cor, c) { var p = []; for (var i = 0; i < 20; i++) p.push([x + r * Math.cos(i * Math.PI / 10), y + r * Math.sin(i * Math.PI / 10)]); CH(D, p, cor, c); }
  /* transformação local → papel (origem na face da parede, +x para dentro do ambiente) */
  function xf(cx, cy, ang) { var c0 = Math.cos(ang || 0), s0 = Math.sin(ang || 0); return function (x, y) { return [cx + x * c0 - y * s0, cy + x * s0 + y * c0]; }; }

  /* ------------------------------------------------------------ SÍMBOLOS (mm de papel; medidas tiradas da referência renderizada a 1:1) */
  function caixinha(D, f, c) { var q = [[0, -0.75], [1.2, -0.75], [1.2, 0.75], [0, 0.75]].map(function (p) { return f(p[0], p[1]); }); PL(D, q, c, true); var m = f(0.6, 0); C(D, m[0], m[1], 0.3, c); }
  /* tomada: triângulo apontando para dentro do ambiente; baixa = vazado, média = meio cheio, alta = cheio; dupla = dois triângulos */
  function simTomada(D, x, y, ang, classe, dupla) {
    var f = xf(x, y, ang); caixinha(D, f, "REF-TOM");
    var offs = dupla ? [-1.45, 1.45] : [0];
    offs.forEach(function (o0) {
      var a = f(1.2, 0), b = f(1.9, o0); L(D, a[0], a[1], b[0], b[1], "REF-TOM");
      var tri = [[1.9, o0 - 1.35], [4.6, o0], [1.9, o0 + 1.35]].map(function (p) { return f(p[0], p[1]); });
      if (classe === "alta") CH(D, tri, COR.tom, "REF-TOM");
      else if (classe === "media") CH(D, [[1.9, o0], [4.6, o0], [1.9, o0 + 1.35]].map(function (p) { return f(p[0], p[1]); }), COR.tom, "REF-TOM");
      PL(D, tri, "REF-TOM", true);
    });
    return { r: 4.8, cen: f(2.6, 0) };
  }
  /* ponto de força a 2,10 m (chuveiro, ar-condicionado): triângulo cheio maior com a barra de ligação */
  function simForca(D, x, y, ang) {
    var f = xf(x, y, ang); caixinha(D, f, "REF-TOM");
    var a = f(1.2, 0), b = f(1.8, 0); L(D, a[0], a[1], b[0], b[1], "REF-TOM");
    var tri = [[1.8, -1.9], [5.2, 0], [1.8, 1.9]].map(function (p) { return f(p[0], p[1]); }); CH(D, tri, COR.tom, "REF-TOM"); PL(D, tri, "REF-TOM", true);
    var c1 = f(1.8, -2.4), c2 = f(1.8, 2.4); L(D, c1[0], c1[1], c2[0], c2[1], "REF-TOM");
    return { r: 5.4, cen: f(3, 0) };
  }
  /* interruptor: simples = círculo verde-claro; paralelo = verde-escuro; n teclas = n círculos empilhados; com tomada = triângulo junto */
  function simInterruptor(D, x, y, ang, teclas, paralelo, comTomada) {
    var f = xf(x, y, ang), k = Math.max(1, Math.min(3, teclas || 1)); caixinha(D, f, "REF-INT");
    var ys = k === 1 ? [0] : (k === 2 ? [-1.25, 1.25] : [-2.3, 0, 2.3]);
    var a = f(1.2, 0), b = f(2.0, 0); L(D, a[0], a[1], b[0], b[1], "REF-INT");
    if (k > 1) { var t1 = f(2.0, ys[0]), t2 = f(2.0, ys[ys.length - 1]); L(D, t1[0], t1[1], t2[0], t2[1], "REF-INT"); }
    ys.forEach(function (yy, i) {
      var p0 = f(2.0, yy), c0 = f(3.1, yy); L(D, p0[0], p0[1], c0[0] - (c0[0] - p0[0]) * 0.0, c0[1], "REF-INT");
      var pr = paralelo && (paralelo === true || paralelo[i]);
      disco(D, c0[0], c0[1], 1.05, pr ? COR.int : COR.intClaro, "REF-INT"); C(D, c0[0], c0[1], 1.05, "REF-INT");
    });
    if (comTomada) { var tri = [[2.0, 3.3], [4.4, 4.5], [2.0, 5.7]].map(function (p) { return f(p[0], p[1]); }); CH(D, tri, COR.tom, "REF-TOM"); PL(D, tri, "REF-TOM", true); var q1 = f(2.0, ys[ys.length - 1]), q2 = f(2.0, 4.5); L(D, q1[0], q1[1], q2[0], q2[1], "REF-INT"); }
    return { r: 4.4, cen: f(3.1, 0) };
  }
  /* ponto de luz no teto: dois círculos azul-esverdeados (caixa octogonal) com o miolo laranja */
  function simLuz(D, x, y) { C(D, x, y, 3.0, "REF-LUM"); C(D, x, y, 2.5, "REF-LUM"); C(D, x, y, 0.95, "REF-LUM2"); C(D, x, y, 0.5, "REF-LUM2"); return { r: 3.1, cen: [x, y] }; }
  /* luz de parede (arandela a 2,20 m): meia-lua na face da parede */
  function simArandela(D, x, y, ang) {
    var f = xf(x, y, ang); caixinha(D, f, "REF-LUM"); var arc = [];
    for (var i = 0; i <= 12; i++) { var t = -Math.PI / 2 + i * Math.PI / 12; arc.push(f(1.8 + 2.2 * Math.cos(t), 2.2 * Math.sin(t))); }
    PL(D, arc, "REF-LUM", true); var c0 = f(2.4, 0); C(D, c0[0], c0[1], 0.6, "REF-LUM2"); return { r: 4.2, cen: f(2.6, 0) };
  }
  function simQuadro(D, x, y, ang, w) {
    var f = xf(x, y, ang), h = 2.4, hw = (w || 8) / 2, q = [[0, -hw], [h, -hw], [h, hw], [0, hw]].map(function (p) { return f(p[0], p[1]); });
    CH(D, [[0, -hw], [h, hw], [0, hw]].map(function (p) { return f(p[0], p[1]); }), COR.quadro, "REF-QD"); PL(D, q, "REF-QD", true); return { r: hw + 1, cen: f(h / 2, 0) };
  }
  function simCaixaPassagem(D, x, y) { R(D, x - 2.2, y - 2.2, 4.4, 4.4, "REF-QD"); L(D, x - 0.9, y, x + 0.9, y, "REF-QD"); return { r: 3.2, cen: [x, y] }; }
  function simMotor(D, x, y) { C(D, x, y, 2.6, "REF-TOM"); T(D, x, y - 0.4, "M", 1.6, { al: "C", cor: COR.tom }); T(D, x, y + 1.7, "1F", 1.1, { al: "C", cor: COR.tom }); return { r: 3, cen: [x, y] }; }
  function simCampainha(D, x, y, ang) { var f = xf(x, y, ang); caixinha(D, f, "REF-TOM"); var c0 = f(3.2, 0); C(D, c0[0], c0[1], 1.6, "REF-TOM"); var a = f(1.2, 0), b = f(1.6, 0); L(D, a[0], a[1], b[0], b[1], "REF-TOM"); var c1 = f(4.8, -1), c2 = f(4.8, 1); L(D, c1[0], c1[1], c2[0], c2[1], "REF-TOM"); return { r: 5, cen: c0 }; }
  function simInspecao(D, x, y) {
    C(D, x, y, 2.6, "REF-DET"); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 6; L(D, x - 2.6 * Math.cos(a), y - 2.6 * Math.sin(a), x + 2.6 * Math.cos(a), y + 2.6 * Math.sin(a), "REF-DET"); }
    L(D, x + 2.6, y, x + 5, y, "REF-PE"); L(D, x + 5, y - 1.4, x + 5, y + 1.4, "REF-PE"); L(D, x + 5.8, y - 0.9, x + 5.8, y + 0.9, "REF-PE"); L(D, x + 6.6, y - 0.4, x + 6.6, y + 0.4, "REF-PE"); return { r: 3, cen: [x, y] };
  }
  /* marca de condutor cortando o eletroduto (ux, uy = direção do eletroduto; o "para cima" do papel é -n): neutro e fase cruzam a linha;
     terra tem o tê em cima; retorno é só o traço de cima (convenção da legenda da referência) */
  function marca(D, px, py, ux, uy, tipo, h) {
    h = h || 1.6; var nx = uy, ny = -ux; if (ny > 0 || (Math.abs(ny) < 1e-9 && nx < 0)) { nx = -nx; ny = -ny; }   /* "cima" do papel */
    if (tipo === "R") { L(D, px, py, px + nx * h, py + ny * h, "REF-FIO"); return; }
    L(D, px - nx * h * 0.75, py - ny * h * 0.75, px + nx * h, py + ny * h, "REF-FIO");
    if (tipo === "T") L(D, px + nx * h - ux * 0.6, py + ny * h - uy * 0.6, px + nx * h + ux * 0.6, py + ny * h + uy * 0.6, "REF-FIO");
    if (tipo === "N") L(D, px - nx * h * 0.75 - ux * 0.5, py - ny * h * 0.75 - uy * 0.5, px - nx * h * 0.75 + ux * 0.5, py - ny * h * 0.75 + uy * 0.5, "REF-FIO");
  }

  /* ------------------------------------------------------------ GRADE (índice espacial dos traços e textos da planta) */
  function Grade(cel) { this.c = cel || 6; this.m = {}; }
  Grade.prototype.chaves = function (b) { var o = [], c = this.c; for (var i = Math.floor(b[0] / c); i <= Math.floor(b[2] / c); i++) for (var j = Math.floor(b[1] / c); j <= Math.floor(b[3] / c); j++) o.push(i + "," + j); return o; };
  Grade.prototype.seg = function (a, b) { var bx = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])], m = this.m, it = { s: [a, b] }; this.chaves(bx).forEach(function (k) { (m[k] = m[k] || []).push(it); }); };
  Grade.prototype.caixa = function (bx, peso) { var m = this.m, it = { b: bx, p: peso || 1 }; this.chaves(bx).forEach(function (k) { (m[k] = m[k] || []).push(it); }); };
  function segBox(s, b) {
    var x1 = s[0][0], y1 = s[0][1], x2 = s[1][0], y2 = s[1][1];
    if (Math.max(x1, x2) < b[0] || Math.min(x1, x2) > b[2] || Math.max(y1, y2) < b[1] || Math.min(y1, y2) > b[3]) return false;
    if ((x1 >= b[0] && x1 <= b[2] && y1 >= b[1] && y1 <= b[3]) || (x2 >= b[0] && x2 <= b[2] && y2 >= b[1] && y2 <= b[3])) return true;
    var t0 = 0, t1 = 1, dx = x2 - x1, dy = y2 - y1, p = [-dx, dx, -dy, dy], q = [x1 - b[0], b[2] - x1, y1 - b[1], b[3] - y1];
    for (var i = 0; i < 4; i++) { if (p[i] === 0) { if (q[i] < 0) return false; } else { var t = q[i] / p[i]; if (p[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } } }
    return true;
  }
  /* custo de pôr uma caixa: textos = proibido; traços cortados = pena */
  Grade.prototype.custo = function (bx) {
    var vis = {}, cst = 0, self = this;
    var ks = this.chaves(bx);
    for (var a = 0; a < ks.length; a++) {
      var L0 = self.m[ks[a]]; if (!L0) continue;
      for (var i = 0; i < L0.length; i++) {
        var it = L0[i]; if (it.v === vis) continue; it.v = vis;
        if (it.b) { if (it.b[0] < bx[2] && it.b[2] > bx[0] && it.b[1] < bx[3] && it.b[3] > bx[1]) cst += 1000 * it.p; }
        else if (segBox(it.s, bx)) cst += 3;
      }
    }
    return cst;
  };

  /* ============================================================ ADAPTADOR 1: EleCircuitos.analisar (projeto do OrçaPRO) */
  function fasesTxt(f) { return txt(f).replace(/[^ABCRST]/g, ""); }
  function deAnalise(Z, op) {
    op = op || {};
    if (!Z || !Z.ok) return { ok: false, motivo: "sem análise de circuitos" };
    var Tb = TB(), byPt = {}; arr(Z.pontos).forEach(function (p) { byPt[p.id] = p; });
    var cf = {}; try { var EPx = EP(); cf = EPx && EPx._cargaFases ? EPx._cargaFases(Z) : {}; } catch (e) { cf = {}; }
    var dvAlim = Z.alimentador && fin(Z.alimentador.dv) ? Z.alimentador.dv : null;
    var drDe = {}; arr(Z.drs).forEach(function (g) { arr(g.circuitos).forEach(function (cid) { drDe[cid] = g.id; }); });
    var circs = arr(Z.circuitos).map(function (ci) {
      var d = ci.dim || {}, luz = {}, tom = {}, wTot = 0;
      arr(ci.pontos).forEach(function (pid) {
        var p = byPt[pid]; if (!p) return; var w = fin(p.w) ? Math.round(p.w) : (fin(p.va) ? Math.round(p.va) : 0);
        if (p.kind === "luz") luz[p.potLamp || w] = (luz[p.potLamp || w] || 0) + 1; else if (p.kind === "tug" || p.kind === "tue") tom[w] = (tom[w] || 0) + 1;
        wTot += fin(p.w) ? p.w : 0;
      });
      var va = fin(d.va) ? d.va : null, fp = va && wTot ? Math.min(1, wTot / va) : null, fa = fasesTxt(ci.fases), V = ci.tensao || d.V;
      var pf = {}, iff = {};
      if (va != null && fa) { var nf = fa.length, wq = (wTot || va) / nf; fa.split("").forEach(function (k) { pf[k] = wq; iff[k] = fin(d.ib) ? d.ib : va / (V || 127); }); }
      var pend = []; if (!d.ok) pend.push("dimensionamento não fechado" + (arr(d.motivos).length ? ": " + d.motivos.join("; ") : ""));
      return { id: txt(ci.id).replace(/^C/, ""), desc: txt(ci.nome), esquema: (fa.length > 1 ? fa.length + "F" : "F+N") + "+T", tensao: V, luz: luz, tom: tom, va: va, w: wTot || null,
        fases: fa, potFase: pf, iFase: iff, fp: fp, secao: d.secao, pe: d.pe, disj: d.In, polos: ci.polos || fa.length || 1, curva: "C", icc: null, dv: fin(d.dv) ? d.dv + (dvAlim || 0) : null,
        dvParcial: fin(d.dv) ? d.dv : null, dr: drDe[ci.id] || null, cabo: "Unipolar - PVC (70°C)", tipo: ci.tipo, pend: pend };
    });
    var dm = Z.demanda || {}, ent = dm.entrada || {}, fs = (Z.fases && Z.fases.fases) || ["A", "B", "C"];
    var Q = { nome: "QGBT", ambiente: Z.quadro && Z.quadro.ambNome || "", fases: fs, circuitos: circs,
      geral: { In: Z.geral && Z.geral.In, polos: Z.geral && Z.geral.polos || fs.length, icc: null },
      dps: Z.dps && Z.dps.exigido ? { qtd: Z.dps.quantidade, uc: Z.dps.uc_V, in: Z.dps.in_kA, classe: Z.dps.classe } : null,
      drs: arr(Z.drs).map(function (g) { return { id: g.id, In: g.In, mA: g.sensibilidade_mA || 30, polos: g.polos, circuitos: arr(g.circuitos).map(function (c) { return txt(c).replace(/^C/, ""); }) }; }),
      medicao: { disjuntor: ent.disjuntor_A, condutor: ent.condutor_mm2, fios: ent.fios, eletroduto: ent.eletrodutoPVC_mm, pe: ent.pe_mm2, aterramento: ent.aterramento_mm2, hastes: ent.hastes, faixa: ent.faixa, fonte: ent.tabela ? "CEMIG ND-5.1, " + ent.tabela : "" },
      alimentador: Z.alimentador ? { secao: Z.alimentador.secao, pe: Z.alimentador.pe, comprimento: Z.alimentador.comprimento, provisorio: !!Z.alimentador.provisorio, dv: Z.alimentador.dv } : null,
      demandaVA: fin(dm.demanda_kVA) ? dm.demanda_kVA * 1000 : null };
    var PQ = { ok: true, origem: "OrçaPRO", quadros: [Q], pavimentos: [], pendencias: arr(Z.pendencias).map(function (p) { return p.texto; }), norma: Tb ? Tb.NORMA : null };
    /* a planta: paredes (polígonos), vãos, ambientes, eletrodutos do grafo com a fiação por trecho, pontos com a direção da face */
    var LE = Z.leitura || {}, pavs = arr(LE.pavimentos).length ? arr(LE.pavimentos) : [{ nome: "Térreo", cota: 0 }];
    var lc = null; try { lc = EP() && EP()._letrasComando ? EP()._letrasComando(Z, op.estado) : null; } catch (e) { lc = null; }
    var letras = lc ? lc.mapa : {}, circDe = {}; circs.forEach(function (c0, i) { arr(Z.circuitos[i].pontos).forEach(function (pid) { circDe[pid] = c0.id; }); });
    var byCi = {}; arr(Z.circuitos).forEach(function (ci) { byCi[ci.id] = ci; });
    pavs.forEach(function (pv, k) {
      var paredes = Object.keys(LE.porParede || {}).map(function (id) { return LE.porParede[id]; }).filter(function (w) { return (w.pav || 0) === k && arr(w.pts).length >= 3; });
      var ambs = arr(LE.ambientes).filter(function (a) { return (a.pav || 0) === k; });
      var P = { nome: txt(pv.nome) || ("Pavimento " + (k + 1)), arq: { polis: paredes.map(function (w) { return { pts: w.pts, cheio: true }; }), linhas: [], vaos: [] }, condutos: [], pontos: [],
        ambientes: ambs.map(function (a) { return { nome: a.nome, cx: a.cx, cz: a.cz, area: a.area }; }) };
      arr(LE.vaos).forEach(function (v) {
        if ((v.pav || 0) !== k) return; var w = (LE.porParede || {})[v.parede]; if (!w) return;
        var r = Number(w.rotY) || 0, u = [Math.cos(r), -Math.sin(r)], nn = [Math.sin(r), Math.cos(r)], m = [w.cx + u[0] * v.t, w.cz + u[1] * v.t];
        P.arq.vaos.push({ m: m, u: u, nn: nn, larg: v.largura, esp: w.espessura || 0.15, tipo: v.tipo, abreFora: v.abreFora, maoDireita: v.maoDireita, correr: v.correr || /correr/i.test(txt(v.famId)) });
      });
      /* faces das paredes (para a direção do símbolo): cada aresta dos polígonos */
      var faces = []; paredes.forEach(function (w) { var q = w.pts; for (var i = 0; i < q.length; i++) faces.push([q[i], q[(i + 1) % q.length]]); });
      function face(x, z, cx, cz) {
        var best = null, bd = 1e9;
        faces.forEach(function (s) { var a = s[0], b = s[1], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1e-9, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l2)), px = a[0] + t * dx, pz = a[1] + t * dz, d = Math.hypot(x - px, z - pz); if (d < bd) { bd = d; best = { p: [px, pz], u: [dx, dz] }; } });
        if (!best || bd > 0.35) return null;
        var l = Math.hypot(best.u[0], best.u[1]) || 1, nx = -best.u[1] / l, nz = best.u[0] / l;
        if (fin(cx) && ((cx - best.p[0]) * nx + (cz - best.p[1]) * nz) < 0) { nx = -nx; nz = -nz; }
        return { p: best.p, d: [nx, nz] };
      }
      var cota = pv.cota || 0, cotaProx = (pavs[k + 1] || {}).cota;
      arr(Z.pontos).forEach(function (p) {
        if ((p.pav || 0) !== k || !p.caixaP) return;
        var am = ambs.filter(function (a) { return a.id === p.amb; })[0] || {}, x = p.caixaP[0], z = p.caixaP[2], h = fin(p.h) ? p.h : p.caixaP[1];
        var ci = byCi[circDe[p.id] ? "C" + circDe[p.id] : ""] || null, cid = circDe[p.id] || "";
        var o = { x: x, z: z, alt: h, circ: cid, cmd: letras[p.id] || "", w: fin(p.w) ? Math.round(p.w) : null, va: fin(p.va) ? Math.round(p.va) : null };
        if (p.kind === "luz") { o.tipo = h < 2.3 && h > 1.2 ? "arandela" : "luz"; o.w = p.potLamp || o.w; }
        else if (p.kind === "interruptor") { var tt = txt(p.tipoId); o.tipo = "int"; o.teclas = Number(tt.replace(/\D/g, "")) || 1; o.paralelo = /^p/.test(tt) || !!p.paralelo; }
        else if (p.kind === "tue") { o.tipo = h >= 1.8 ? "forca" : "tomada"; o.classe = classe(h); o.tue = true; }
        else { o.tipo = "tomada"; o.classe = classe(h); }
        if (o.tipo !== "luz") { var fc = face(x, z, am.cx, am.cz); if (fc) { o.x = fc.p[0]; o.z = fc.p[1]; o.dir = fc.d; } }
        void ci; P.pontos.push(o);
      });
      if (Z.quadro && Z.quadro.f && k === 0) { var qf = Z.quadro.f, fq = face(qf.x, qf.z, null, null), rq = Number(qf.rotY) || 0; P.pontos.push({ tipo: "quadro", x: fq ? fq.p[0] : qf.x, z: fq ? fq.p[1] : qf.z, dir: [Math.sin(rq), Math.cos(rq)], nome: "QGBT", alt: 1.5 }); }
      var tr = (Z.grafo && Z.grafo.trechos) || {};
      Object.keys(tr).forEach(function (id) {
        var t = tr[id]; if (!t || !t.p1 || !t.p2) return;
        var ym = (Number(t.p1.y) + Number(t.p2.y)) / 2; if (ym < cota - 0.6 || (cotaProx != null && ym >= cotaProx - 0.4)) return;
        var fio = arr(Z.porTrecho && Z.porTrecho[id]).map(function (cid) { var ci = byCi[cid], cd = ci && ci.cond && ci.cond[id] || {}; return { c: txt(cid).replace(/^C/, ""), F: cd.F || 0, N: cd.N || 0, T: cd.PE || 0, R: cd.R || 0 }; });
        var ed = Z.eletrodutos && Z.eletrodutos[id];
        P.condutos.push({ pts: [[t.p1.x, t.p1.y - cota, t.p1.z], [t.p2.x, t.p2.y - cota, t.p2.z]], tipo: tipoConduto(t.p1.y - cota, t.p2.y - cota, t.aplicacao === "piso"), dn: (ed && ed.dn) || t.dn || 25, material: "pvc", fio: fio });
      });
      PQ.pavimentos.push(P);
    });
    padroes(PQ);
    return PQ;
  }
  /* "Eletrodutos e condutores não cotados" = o diâmetro que mais corre (por comprimento) e a seção
     mais usada nos circuitos terminais. ⚠ Com o padrão fixo em 25 mm e a casa toda em Ø20, cada
     trecho ganhava a cota e a planta tinha 30 cotas encavaladas; a referência só cota o que foge da nota. */
  function padroes(PQ) {
    var cmp = {}, sec = {};
    arr(PQ.pavimentos).forEach(function (P) { arr(P.condutos).forEach(function (c) {
      if (c.tipo === "calha" || !fin(c.dn)) return; var l = 0, q = arr(c.pts);
      for (var i = 1; i < q.length; i++) l += Math.sqrt(Math.pow(q[i][0] - q[i - 1][0], 2) + Math.pow(q[i][1] - q[i - 1][1], 2) + Math.pow(q[i][2] - q[i - 1][2], 2));
      var ch = (c.material === "aco" ? "aco" : "pvc") + "|" + c.dn; cmp[ch] = (cmp[ch] || 0) + l; }); });
    arr(PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { if (fin(c.secao)) sec[c.secao] = (sec[c.secao] || 0) + 1; }); });
    function moda(o, def) { var m = def, mv = -1; Object.keys(o).forEach(function (k) { if (o[k] > mv) { mv = o[k]; m = k; } }); return m; }
    /* ⚠ padrão = MATERIAL + DN. Só pelo número, 140 m de aço DN20 (3/4") ficavam sem cota sob a nota "Ø20 (1/2") PVC" */
    var mp = String(moda(cmp, "pvc|25")).split("|");
    PQ.matPadrao = mp[0]; PQ.dnPadrao = Number(mp[1]); PQ.secaoPadrao = Number(moda(sec, 2.5));
    return PQ;
  }
  /* o trecho foge do padrão da nota (outro DN OU outro material): leva cota com material e polegada */
  function fogePadrao(c, PQ) { return !!(c && c.dn) && (c.dn !== (PQ.dnPadrao || 25) || (c.material === "aco" ? "aco" : "pvc") !== (PQ.matPadrao || "pvc")); }
  function nomeMat(m) { return m === "aco" ? "aço" : "PVC"; }
  function cotaDn(c) { var pol = polegada(c.dn, c.material === "aco" ? "aco" : "pvc"); return "Ø" + c.dn + (pol ? " (" + pol + ")" : "") + " " + nomeMat(c.material); }
  function textoPadrao(PQ) { var m = PQ.matPadrao || "pvc", dn = PQ.dnPadrao || 25, pol = polegada(dn, m); return "Ø" + dn + " mm" + (pol ? " (" + pol + ")" : "") + " " + nomeMat(m); }
  function classe(h) { return !fin(h) ? "baixa" : (h < 0.7 ? "baixa" : (h < 1.6 ? "media" : "alta")); }
  /* tipo de instalação do eletroduto pela altura das pontas (a mesma divisão das camadas do QiBuilder: teto, parede direta/baixa/média/alta, piso) */
  function tipoConduto(y1, y2, piso, teto) {
    var tt = teto || 2.5;
    if (piso || (y1 < 0.12 && y2 < 0.12)) return "piso";
    if (y1 >= tt && y2 >= tt) return "teto";
    if (Math.abs(y1 - y2) > 0.05) return "direta";
    var y = (y1 + y2) / 2; return y < 0.7 ? "baixa" : (y < 1.6 ? "media" : "alta");
  }

  /* ============================================================ ADAPTADOR 2: QiBuilder (QibEletrica.extrair + quadroDeCargas) */
  function deQiBuilder(M, qc, op) {
    op = op || {};
    if (!M) return { ok: false, motivo: "sem projeto do QiBuilder" };
    var mapF = { R: "A", S: "B", T: "C" }, porQ = {}, cmdL = {}, nCmd = 0;
    function letra(cmd) { if (!cmd) return ""; if (!cmdL[cmd]) { var L0 = "abcdefghijklmnopqrstuvwxyz", i = nCmd++; cmdL[cmd] = i < 26 ? L0.charAt(i) : L0.charAt(Math.floor(i / 26) - 1) + L0.charAt(i % 26); } return cmdL[cmd]; }
    var pontoPor = {}; arr(M.pontos).forEach(function (p) { pontoPor[p.id] = p; });
    var quadros = arr(qc).map(function (q) {
      var qd = arr(M.quadros).filter(function (x) { return x.nome === q.quadro; })[0] || {}, al = qd.alimentador || {};
      var dvAl = fin(al.quedaParcialPct) ? al.quedaParcialPct : null;
      var circs = q.linhas.map(function (l) {
        var luz = {}, tom = {}, C0 = arr(M.circuitos).filter(function (c) { return c.numero === l.numero && c.quadro === q.quadro; })[0] || {};
        var ehLuz = /ilumina/i.test(txt(C0.utilizacao) + " " + txt(l.descricao));
        Object.keys(l.porPotencia || {}).forEach(function (w) { (ehLuz ? luz : tom)[w] = (ehLuz ? luz : tom)[w] || 0; (ehLuz ? luz : tom)[w] += l.porPotencia[w]; });
        var fa = txt(l.fases).replace(/[^RST]/g, ""), V = l.tensaoV, pf = {}, iff = {};
        fa.split("").forEach(function (k) { if (!k) return; pf[k] = fin(l[k]) ? l[k] : null; iff[k] = fin(l.ib) ? l.ib : null; });
        var pend = arr(l.problemas).filter(function (p) { return p.nivel === "erro" || p.nivel === "pendente"; }).map(function (p) { return p.texto || p.msg || ""; });
        return { id: String(l.numero), desc: l.quadro ? "Alimentação do " + l.quadro : txt(l.descricao) || txt(C0.utilizacao), esquema: txt(l.esquema), tensao: V, luz: luz, tom: tom, va: l.va, w: l.w, fases: fa, potFase: pf, iFase: iff,
          fp: l.va ? Math.round(l.w / l.va * 100) / 100 : null, secao: l.secao, disj: l.disjuntor, polos: fa.length || 1, curva: l.curva || "", icc: l.icc, dv: fin(l.dvParcial) ? l.dvParcial + (dvAl || 0) : null, dvParcial: l.dvParcial,
          dr: null, cabo: "Unipolar - PVC (70°C)", reserva: !!l.reserva, quadroFilho: l.quadro || null, pend: pend };
      });
      porQ[q.quadro] = 1;
      return { nome: q.quadro, ambiente: "", fases: ["R", "S", "T"], circuitos: circs, alimentadoPor: q.alimentadoPor || "",
        geral: { In: al.disjuntor && al.disjuntor.In, polos: al.nFases || 3, icc: al.disjuntor && al.disjuntor.icc_kA, curva: al.disjuntor && al.disjuntor.curva },
        dps: null, drs: [], medicao: null, alimentador: al.secaoMm2 ? { secao: al.secaoMm2, esquema: al.esquema, dv: dvAl } : null,
        demandaVA: q.demanda && fin(q.demanda.demandaKVA) ? q.demanda.demandaKVA * 1000 : null, potInstVA: q.total && q.total.va,
        pendQiB: "DR e DPS não lidos do arquivo do QiBuilder: conferir no quadro" };
    });
    /* a planta: arquitetura (linhas do Arquitetônico.QIB), condutos com a fiação roteada no grafo, pontos com a direção do ponto diretor */
    var pavs = arr(M.pavimentos), cxPos = {};
    arr(M.condutos).forEach(function (t) { var a = t.pontos[0], b = t.pontos[t.pontos.length - 1]; if (t.de) cxPos[t.de] = a; if (t.para) cxPos[t.para] = b; });
    /* grafo dos condutos: nó = conexão do QiBuilder; aresta = conduto (cabo passa também pela eletrocalha) */
    var adj = {};
    arr(M.condutos).forEach(function (t, i) {
      if (!t.de || !t.para) return; var Lt = 0; for (var k = 0; k + 1 < t.pontos.length; k++) Lt += Math.hypot(t.pontos[k].x - t.pontos[k + 1].x, t.pontos[k].y - t.pontos[k + 1].y, t.pontos[k].z - t.pontos[k + 1].z);
      (adj[t.de] = adj[t.de] || []).push({ to: t.para, e: i, L: Lt }); (adj[t.para] = adj[t.para] || []).push({ to: t.de, e: i, L: Lt });
    });
    function caminho(a, b) {
      if (a == null || b == null || a === b) return [];
      var dist = {}, prev = {}, vis = {}, fila = [[0, a]]; dist[a] = 0;
      while (fila.length) {
        fila.sort(function (x, y) { return x[0] - y[0]; }); var cur = fila.shift(), u = cur[1]; if (vis[u]) continue; vis[u] = 1; if (String(u) === String(b)) break;
        arr(adj[u]).forEach(function (e) { var nd = cur[0] + e.L; if (dist[e.to] == null || nd < dist[e.to]) { dist[e.to] = nd; prev[e.to] = { u: u, e: e.e }; fila.push([nd, e.to]); } });
        if (fila.length > 4000) break;
      }
      if (!prev[b]) return null; var out = [], x = b; while (String(x) !== String(a)) { out.push(prev[x].e); x = prev[x].u; } return out;
    }
    var fios = {}, semRota = 0;   /* fios[eIndex][circ] = { F, N, T, R } */
    /* ⚠ chave QUADRO|CIRCUITO: o circuito 1 do QD1 e o 1 do QD2 são cabos diferentes (antes se fundiam e a ocupação contava um só).
       F/N/T do mesmo circuito passam uma vez por trecho (max); RETORNO conta um por COMANDO (dois comandos do mesmo circuito = 2 retornos). */
    function soma(e, q, c, k, nn, cmd) {
      var f = fios[e] = fios[e] || {}, ch = q + "|" + c, o = f[ch] = f[ch] || { c: c, q: q, F: 0, N: 0, T: 0, R: 0 };
      if (k !== "R") { o[k] = Math.max(o[k], nn); return o; }
      o.cmds = o.cmds || {}; o.cmds[cmd || "?"] = 1; var ks = Object.keys(o.cmds); o.R = ks.length; o.cmd = ks.filter(function (x) { return x !== "?"; }).join(","); return o;
    }
    function condDe(esq) { var m = /^(\d)F/.exec(txt(esq)); var nF = m ? +m[1] : 1; return { F: nF, N: /N/.test(txt(esq).replace(/^\dF/, "")) || /^F\+N/.test(esq) ? 1 : 0, T: /T/.test(esq) ? 1 : 0 }; }
    arr(M.circuitos).forEach(function (c) {
      if (c.alimentador) return; var qd = arr(M.quadros).filter(function (x) { return x.nome === c.quadro; })[0]; if (!qd || !qd.cxQid) return;
      var cd = condDe(c.esquema), vistos = {};
      arr(c.pontos).forEach(function (pid) {
        var p = pontoPor[pid]; if (!p || vistos[p.cx]) return; vistos[p.cx] = 1;
        var rota = caminho(qd.cxQid, p.cx); if (rota == null) { semRota++; return; }
        rota.forEach(function (e) { soma(e, txt(c.quadro), String(c.numero), "F", cd.F); soma(e, txt(c.quadro), String(c.numero), "N", cd.N); soma(e, txt(c.quadro), String(c.numero), "T", cd.T); });
      });
    });
    /* retorno: do interruptor à luminária do mesmo comando */
    var intPorCmd = {}; arr(M.pontos).forEach(function (p) { if (p.kind === "comando" && p.comando) (intPorCmd[p.comando] = intPorCmd[p.comando] || []).push(p); });
    arr(M.pontos).forEach(function (p) {
      if (p.kind !== "luz" || !p.comando || !intPorCmd[p.comando]) return;
      var it = intPorCmd[p.comando][0], rota = caminho(it.cx, p.cx); if (!rota) return;
      rota.forEach(function (e) { soma(e, txt(p.quadro), String(p.circuito || "?"), "R", 1, letra(p.comando)); });
    });
    var piso = {}; pavs.forEach(function (pv, i) { piso[pv.id] = 0; void i; });
    var PQ = { ok: true, origem: "QiBuilder", quadros: quadros, pavimentos: [], pendencias: [], dnPadrao: 25, secaoPadrao: 2.5, avisos: semRota ? [semRota + " ponto(s) sem caminho de conduto até o quadro: a fiação deles não aparece na planta"] : [] };
    var arq = op.arq || {};
    pavs.forEach(function (pv) {
      var P = { nome: pv.nome, arq: { linhas: arr((arq.porPavimento || {})[pv.nome]), polis: [], vaos: [] }, condutos: [], pontos: [], ambientes: [] };
      arr(M.condutos).forEach(function (t, i) {
        if (t.pav !== pv.id) return;
        var pts = t.pontos.map(function (p) { return [p.x, p.z, -p.y]; }), a = t.pontos[0], b = t.pontos[t.pontos.length - 1];
        var fio = Object.keys(fios[i] || {}).map(function (k) { return fios[i][k]; }).sort(function (x, y) { return (+x.c || 0) - (+y.c || 0); });
        var tipo = t.tipo === "eletrocalha" ? "calha" : (t.posicaoVertical === 5 ? "piso" : tipoConduto(Math.min(a.z, b.z) === Math.max(a.z, b.z) ? a.z : Math.min(a.z, b.z), Math.max(a.z, b.z), false, 2.5));
        if (t.tipo !== "eletrocalha" && t.pontos.length > 2) {   /* com descida: o trecho horizontal manda na cor */
          var hz = null; for (var k = 0; k + 1 < t.pontos.length; k++) if (Math.abs(t.pontos[k].z - t.pontos[k + 1].z) < 0.02) hz = t.pontos[k].z;
          if (hz != null) tipo = hz >= 2.5 ? "teto" : (hz < 0.12 ? "piso" : tipoConduto(hz, hz));
        }
        P.condutos.push({ pts: pts, tipo: tipo, dn: t.dn || 25, larg: t.larg, material: /a[cç]o|galv|met/i.test(t.material) ? "aco" : "pvc", nome: t.nome, ident: t.ident, fio: fio });
      });
      var cxFeita = {};
      arr(M.pontos).forEach(function (p) {
        if (p.pav !== pv.id) return; var h = p.z, dir = fin(p.rot) && p.rot !== 0 ? [Math.sin(p.rot), Math.cos(p.rot)] : null;
        var o = { x: p.x, z: -p.y, alt: h, circ: p.circuito != null ? String(p.circuito) : "", cmd: letra(p.comando), w: p.w || null, dir: dir };
        if (p.kind === "luz") { if (cxFeita[p.cx + "L"]) return; cxFeita[p.cx + "L"] = 1; o.tipo = h < 2.4 && h > 1.2 ? "arandela" : "luz"; o.w = somaCx(M, p.cx, "luz"); }
        else if (p.kind === "tomada") { var nn = contaCx(M, p.cx, "tomada"); if (cxFeita[p.cx + "T"]) return; cxFeita[p.cx + "T"] = 1; o.tipo = p.w >= 1500 && h >= 1.8 ? "forca" : "tomada"; o.classe = classe(h); o.dupla = nn > 1; o.w = somaCx(M, p.cx, "tomada"); }
        else if (p.kind === "comando") { if (cxFeita[p.cx + "I"]) return; cxFeita[p.cx + "I"] = 1; o.tipo = "int"; o.teclas = contaCx(M, p.cx, "comando"); o.paralelo = /paralel|three/i.test(p.subtipo + " " + p.pecaNome); var cmds = cmdsCx(M, p.cx); o.cmd = cmds.map(letra).join(""); }
        else return;
        P.pontos.push(o);
      });
      arr(M.quadros).forEach(function (q) { if (q.pavimento === pv.id && q.posicao) P.pontos.push({ tipo: "quadro", x: q.posicao.x, z: -q.posicao.y, alt: q.posicao.z, nome: q.nome, dir: null }); });
      arr(M.caixas).forEach(function (k) { if (k.pav === pv.id && k.tipo === "caixa" && k.peca && k.z < 0.2) P.pontos.push({ tipo: "cp", x: k.x, z: -k.y, alt: k.z }); });
      var al = alinhamentoArq(P); P.arqAlinhamento = al;
      if (al != null && al > 0.25) PQ.avisos.push("Arquitetura de " + pv.nome + " fora do lugar: tomadas e interruptores ficam, na mediana, a " + br(al, 2) + " m da parede mais próxima — conferir a escala do croqui no QiBuilder");
      if (P.pontos.length || P.condutos.length) PQ.pavimentos.push(P);
    });
    padroes(PQ); return PQ;
  }
  /* mediana da distância (m) de tomadas e interruptores à linha de parede mais próxima: os dois
     desenhos vêm de arquivos diferentes do QiBuilder e só se encaixam se a escala do croqui foi lida certa */
  function alinhamentoArq(P) {
    var W = arr(P.arq.linhas).filter(function (l) { return /Parede/i.test(txt(l[4])); }), T0 = arr(P.pontos).filter(function (p) { return p.tipo === "tomada" || p.tipo === "int"; });
    if (!W.length || !T0.length) return null;
    var ds = T0.map(function (p) {
      var m = 1e9; W.forEach(function (l) { var dx = l[2] - l[0], dz = l[3] - l[1], L2 = dx * dx + dz * dz, t = L2 ? ((p.x - l[0]) * dx + (p.z - l[1]) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t)); var d = Math.sqrt(Math.pow(p.x - l[0] - t * dx, 2) + Math.pow(p.z - l[1] - t * dz, 2)); if (d < m) m = d; });
      return m;
    }).sort(function (a, b) { return a - b; });
    return ds[ds.length >> 1];
  }
  function contaCx(M, cx, kind) { return arr(M.pontos).filter(function (p) { return p.cx === cx && p.kind === kind; }).length; }
  function somaCx(M, cx, kind) { var s = 0; arr(M.pontos).forEach(function (p) { if (p.cx === cx && p.kind === kind) s += p.w || 0; }); return Math.round(s); }
  function cmdsCx(M, cx) { var o = []; arr(M.pontos).forEach(function (p) { if (p.cx === cx && p.kind === "comando" && p.comando && o.indexOf(p.comando) < 0) o.push(p.comando); }); return o; }

  /* ============================================================ BLOCOS DA FOLHA */
  /* tabela genérica: ws larguras, linhas [{ c: [células], forte, pend: [bool] }]; devolve y final */
  /* ⚠ texto de célula nunca passa da borda: primeiro reduz a letra até 75 %, depois corta com "…".
     Sem isso a descrição longa do circuito invadia a coluna Esquema e o cabeçalho de grupo
     ("Iluminação (W)" sobre uma coluna só) encavalava com "Tensão" — 45 sobreposições na 1ª prancha. */
  function cabe(s, w, h) {
    s = txt(s); var lt = AP().largTexto, hh = Math.max(h, TMIN);
    while (hh > Math.max(TMIN, h * 0.75) && lt(s, hh) > w - 1.0) hh -= h * 0.05;
    if (lt(s, hh) <= w - 1.0) return { s: s, h: hh };
    while (s.length > 2 && lt(s + "…", hh) > w - 1.0) s = s.slice(0, -1);
    return { s: s.replace(/[\s,;-]+$/, "") + "…", h: hh };
  }
  function tabela(D, A0, x, y, ws, cab, linhas, h, o) {
    o = o || {}; var W = ws.reduce(function (s, v) { return s + v; }, 0), xs = [x], rh = h * 1.75;
    for (var i = 0; i < ws.length; i++) xs.push(xs[i] + ws[i]);
    if (o.titulo) { T(D, x + W / 2, y - 1.2, o.titulo, h * 1.15, { al: "C" }); }
    var y0 = y;
    cab.forEach(function (lin) {
      var xi = x; lin.forEach(function (cl) { var w0 = 0; for (var k = 0; k < (cl.span || 1); k++) w0 += ws[cl.i + k]; xi = xs[cl.i]; R(D, xi, y, w0, rh, "REF-TAB"); if (cl.t) { var f0 = cabe(cl.t, w0, h); T(D, xi + w0 / 2, y + rh / 2, f0.s, f0.h, { al: "C", meio: true }); } });
      y += rh;
    });
    linhas.forEach(function (ln) {
      ln.c.forEach(function (s, i) { var a = (o.al && o.al[i]) || "C", xx = a === "E" ? xs[i] + 0.9 : (a === "D" ? xs[i + 1] - 0.9 : xs[i] + ws[i] / 2); if (txt(s)) { var f1 = cabe(s, ws[i], h); s = f1.s; } if (txt(s)) T(D, xx, y + rh / 2, s, f1 ? f1.h : h, { al: a, meio: true, cor: ln.pend && ln.pend[i] ? VERM : undefined, peso: ln.forte ? 0.14 : undefined }); });
      for (var k = 0; k < ws.length; k++) R(D, xs[k], y, ws[k], rh, "REF-TAB");
      y += rh;
    });
    R(D, x, y0, W, y - y0, "REF-TAB-F");
    return y;
  }
  function potCols(Q) {
    var lz = {}, tm = {};
    Q.circuitos.forEach(function (c) { Object.keys(c.luz || {}).forEach(function (w) { lz[w] = 1; }); Object.keys(c.tom || {}).forEach(function (w) { tm[w] = 1; }); });
    function ord(o) { return Object.keys(o).map(Number).sort(function (a, b) { return a - b; }); }
    var a = ord(lz), b = ord(tm), maxC = 18;
    /* muitas potências diferentes: as menos usadas viram a coluna "outras" (o total de cada circuito não muda) */
    function corta(lst, chave, lim) {
      if (lst.length <= lim) return { cols: lst, outras: false };
      var uso = {}; Q.circuitos.forEach(function (c) { Object.keys(c[chave] || {}).forEach(function (w) { uso[w] = (uso[w] || 0) + c[chave][w]; }); });
      var top = lst.slice().sort(function (x, y) { return (uso[y] || 0) - (uso[x] || 0); }).slice(0, lim - 1).sort(function (x, y) { return x - y; });
      return { cols: top, outras: true };
    }
    var la = corta(a, "luz", Math.max(3, Math.min(a.length, Math.floor(maxC / 2)))), lb = corta(b, "tom", Math.max(3, maxC - la.cols.length - (la.outras ? 1 : 0)));
    return { luz: la, tom: lb };
  }
  /* QUADRO DE CARGAS no formato da referência */
  function quadroCargas(D, A0, x, y, Q, medir) {
    var pc = potCols(Q), fs = Q.fases.slice(0, Math.max(2, Q.fases.length)), h = 2.0, wp = 6.6;
    var nL = pc.luz.cols.length + (pc.luz.outras ? 1 : 0), nT = pc.tom.cols.length + (pc.tom.outras ? 1 : 0);
    /* o grupo "Iluminação (W)"/"Tomadas (W)" precisa caber no cabeçalho mesmo com uma coluna só */
    var wL = Math.max(wp, 22 / Math.max(1, nL)), wT = Math.max(wp, 20 / Math.max(1, nT));
    var ws = [11, 66, 14, 13].concat(new Array(Math.max(1, nL)).join(",").split(",").map(function () { return wL; })).concat(new Array(Math.max(1, nT)).join(",").split(",").map(function () { return wT; }))
      .concat([14, 14, 10]).concat(fs.map(function () { return 13; })).concat(fs.map(function () { return 10; })).concat([8, 10, 8, 10]);
    var W = ws.reduce(function (s, v) { return s + v; }, 0);
    if (medir) return { w: W, h: (Q.circuitos.length + 4) * h * 1.75 + 6 };
    var i0 = 4, iT = i0 + Math.max(1, nL), iP = iT + Math.max(1, nT), cab1 = [{ i: 0, t: "Circuito" }, { i: 1, t: "Descrição" }, { i: 2, t: "Esquema" }, { i: 3, t: "Tensão" }, { i: i0, span: Math.max(1, nL), t: "Iluminação (W)" }, { i: iT, span: Math.max(1, nT), t: "Tomadas (W)" },
      { i: iP, t: "Pot. total" }, { i: iP + 1, t: "Pot. total" }, { i: iP + 2, t: "Fases" }];
    var k = iP + 3; fs.forEach(function (f) { cab1.push({ i: k++, t: "Pot. - " + f }); }); fs.forEach(function (f) { cab1.push({ i: k++, t: "In - " + f }); });
    cab1.push({ i: k, t: "FP" }, { i: k + 1, t: "Seção" }, { i: k + 2, t: "Disj" }, { i: k + 3, t: "dV total" });
    var cab2 = [{ i: 0, t: "" }, { i: 1, t: "" }, { i: 2, t: "" }, { i: 3, t: "(V)" }];
    pc.luz.cols.forEach(function (w, j) { cab2.push({ i: i0 + j, t: String(w) }); }); if (pc.luz.outras) cab2.push({ i: i0 + pc.luz.cols.length, t: "outr." }); if (!nL) cab2.push({ i: i0, t: "-" });
    pc.tom.cols.forEach(function (w, j) { cab2.push({ i: iT + j, t: String(w) }); }); if (pc.tom.outras) cab2.push({ i: iT + pc.tom.cols.length, t: "outr." }); if (!nT) cab2.push({ i: iT, t: "-" });
    cab2.push({ i: iP, t: "(VA)" }, { i: iP + 1, t: "(W)" }, { i: iP + 2, t: "" }); k = iP + 3; fs.forEach(function () { cab2.push({ i: k++, t: "(W)" }); }); fs.forEach(function () { cab2.push({ i: k++, t: "(A)" }); });
    cab2.push({ i: k, t: "" }, { i: k + 1, t: "(mm²)" }, { i: k + 2, t: "(A)" }, { i: k + 3, t: "(%)" });
    var tot = { luz: {}, tom: {}, va: 0, w: 0, pf: {} }, linhas = [];
    Q.circuitos.forEach(function (c) {
      var cel = [c.id, c.desc, c.esquema, c.tensao ? c.tensao + " V" : "-"], pend = [false, false, false, !c.tensao];
      function cols(lst, o, chave) {
        var resto = 0; Object.keys(o || {}).forEach(function (w) { if (lst.cols.indexOf(+w) < 0) resto += o[w]; tot[chave][w] = (tot[chave][w] || 0) + o[w]; });
        lst.cols.forEach(function (w) { cel.push(o && o[w] ? String(o[w]) : ""); pend.push(false); }); if (lst.outras) { cel.push(resto ? String(resto) : ""); pend.push(false); }
        if (!lst.cols.length && !lst.outras) { cel.push(""); pend.push(false); }
      }
      cols(pc.luz, c.luz, "luz"); cols(pc.tom, c.tom, "tom");
      cel.push(fin(c.va) ? br(c.va, 0) : "-", fin(c.w) ? br(c.w, 0) : "-", c.fases ? c.fases.split("").join("+") : "-"); pend.push(!fin(c.va), !fin(c.w), !c.fases);
      fs.forEach(function (f) { var v = c.potFase && c.potFase[f]; cel.push(fin(v) ? br(v, 0) : ""); pend.push(false); if (fin(v)) tot.pf[f] = (tot.pf[f] || 0) + v; });
      fs.forEach(function (f) { var v = c.iFase && c.iFase[f]; cel.push(fin(v) ? br(v, 1) : ""); pend.push(false); });
      cel.push(fin(c.fp) ? br(c.fp, 2) : "-", fin(c.secao) ? br(c.secao, c.secao % 1 ? 1 : 0) : "-", fin(c.disj) ? String(c.disj) : "-", fin(c.dv) ? br(c.dv, 2) : "-");
      pend.push(false, !fin(c.secao), !fin(c.disj), !fin(c.dv));
      if (arr(c.pend).length) pend[1] = true;
      if (fin(c.va)) tot.va += c.va; if (fin(c.w)) tot.w += c.w;
      linhas.push({ c: cel, pend: pend });
    });
    var ct = ["TOTAL", "", "", ""];
    pc.luz.cols.forEach(function (w) { ct.push(tot.luz[w] ? String(tot.luz[w]) : ""); }); if (pc.luz.outras) ct.push(""); if (!nL) ct.push("");
    pc.tom.cols.forEach(function (w) { ct.push(tot.tom[w] ? String(tot.tom[w]) : ""); }); if (pc.tom.outras) ct.push(""); if (!nT) ct.push("");
    ct.push(br(tot.va, 0), br(tot.w, 0), fs.join("+")); fs.forEach(function (f) { ct.push(fin(tot.pf[f]) ? br(tot.pf[f], 0) : ""); }); fs.forEach(function () { ct.push(""); }); ct.push("", "", "", "");
    linhas.push({ c: ct, forte: true });
    var al = ws.map(function (w0, i) { return i === 1 ? "E" : "C"; });
    var yF = tabela(D, A0, x, y + 3.5, ws, [cab1, cab2], linhas, h, { titulo: "Quadro de Cargas (" + Q.nome + ")", al: al });
    /* desequilíbrio das fases (a soma por fase está na linha do total) */
    var vs = fs.map(function (f) { return tot.pf[f] || 0; }).filter(function (v) { return v > 0; });
    if (vs.length > 1) { var mx = Math.max.apply(null, vs), mn = Math.min.apply(null, vs); T(D, x, yF + 3.4, "Desequilíbrio entre fases: " + br((mx - mn) / mx * 100, 1) + " % (maior × menor carga por fase)" + (fin(Q.demandaVA) ? " · Demanda: " + br(Q.demandaVA, 0) + " VA" : ""), 1.9); yF += 4.5; }
    return { w: W, y: yF };
  }

  /* UNIFILAR no estilo da referência */
  function simDisjArco(D, x, y, w) { var pts = []; for (var i = 0; i <= 10; i++) { var t = Math.PI * i / 10; pts.push([x + w / 2 - w / 2 * Math.cos(t), y - 1.6 * Math.sin(t)]); } PL(D, pts, "REF-UNI"); C(D, x, y, 0.35, "REF-UNI"); C(D, x + w, y, 0.35, "REF-UNI"); }
  function terra(D, x, y) { L(D, x, y, x, y + 2, "REF-PE"); L(D, x - 2.2, y + 2, x + 2.2, y + 2, "REF-PE"); L(D, x - 1.4, y + 2.8, x + 1.4, y + 2.8, "REF-PE"); L(D, x - 0.6, y + 3.6, x + 0.6, y + 3.6, "REF-PE"); }
  function balao(D, x, y, nm) { C(D, x, y, 2.2, "REF-UNI"); T(D, x, y, dois(nm), 1.8, { al: "C", meio: true }); }
  function unifilar(D, A0, x, y, W, Q, medir, semLegenda) {
    var lin = 8.6, circs = ordemUnifilar(Q), nR = circs.length, Hc = nR * lin + 18;
    if (medir && semLegenda) { var yAm = Math.max(34, 14 + Math.min(nR * lin, 90) * 0.55); return { w: W, h: Math.max(16 + nR * lin - lin / 2 + 8, yAm + 20) }; }
    if (medir) return { w: W, h: Hc + 70 };
    var xRede = x + 6, xBus = x + W * 0.42, xMed = x + W * 0.12, yAl = y + Math.max(34, 14 + Math.min(nR * lin, 90) * 0.55);   /* ⚠ a linha da rede sobe 30 mm: com poucos circuitos ela saía por cima da área */
    var xQ = xBus - 22, yQ = y + 4; /* folga para o DPS não encostar nos DRs ao lado do barramento */
    /* QGBT: retângulo fino ciano com o título e a potência */
    R(D, xQ, yQ + 4, W - (xQ - x) - 2, Hc + 4, "REF-QGBT");
    T(D, xQ, yQ + 1.8, Q.nome, 3.2); T(D, xQ + 0.5, yQ + 7.6, "(" + (fin(sum(Q.circuitos, "w")) ? br(sum(Q.circuitos, "w"), 0) + " W" : "-") + ")", 1.9);
    /* rede, ramal, medição */
    if (Q.medicao || !Q.alimentadoPor) {
      C(D, xRede, yAl, 2.4, "REF-REDE"); C(D, xRede, yAl, 1.0, "REF-REDE"); L(D, xRede, yAl - 2.4, xRede, yAl - 30, "REF-REDE"); L(D, xRede, yAl + 2.4, xRede, yAl + 30, "REF-REDE");
      T(D, xRede - 3.4, yAl - 8, "REDE BT", 2.4, { rot: -90, al: "C" }); balao(D, xRede + 0.5, yAl + 6.5, 1);
      var me = Q.medicao || {}, ramal = (me.fios || 4) + "x" + (me.condutor || "?") + "mm²", xm0 = xMed + 6;
      L(D, xRede + 2.4, yAl, xm0, yAl, "REF-UNI");
      var xRam = (xRede + 2.4 + xm0) / 2 + 2;
      T(D, xRam, yAl - 7.2, ramal, 2.0, { al: "C", cor: me.condutor ? undefined : VERM }); T(D, xRam, yAl - 4.4, "Cabo PVC 70°C 0,6/1 kV", 2.0, { al: "C" });
      T(D, xRam, yAl + 4.2, "Eletroduto PVC Ø" + (me.eletroduto || "?") + " mm", 1.6, { al: "C", cor: me.eletroduto ? undefined : VERM });
      for (var q = 0; q < 4; q++) L(D, xRede + 8 + q * 0.9, yAl - 1.6, xRede + 8 + q * 0.9, yAl + 1.6, "REF-FIO");
      /* caixa de medição tracejada com o disjuntor e o medidor */
      var wm = 34; D.ret(xm0, yAl - 10, wm, 16, "ELE-QD", cm("ELE-QD"));
      simDisjArco(D, xm0 + 4, yAl, 6); T(D, xm0 + 7, yAl - 3.2, (me.disjuntor || "?") + " A", 2.2, { al: "C", cor: me.disjuntor ? undefined : VERM });
      L(D, xm0 + 10, yAl, xm0 + 18, yAl, "REF-UNI"); R(D, xm0 + 18, yAl - 2.8, 9, 5.6, "REF-UNI"); T(D, xm0 + 22.5, yAl, "kW.h", 1.8, { al: "C", meio: true });
      T(D, xm0 + 2, yAl + 4.8, "Medição", 3.4); L(D, xm0 + 27, yAl, xQ + 6, yAl, "REF-UNI");
      terra(D, xm0 + 14, yAl + 7); balao(D, xm0 + 11, yAl + 14, 2); balao(D, xm0 + 17, yAl + 14, 3);
      if (Q.alimentador) { T(D, (xm0 + wm + xQ) / 2 + 2, yAl - 3.2, br(Q.alimentador.secao, 0), 1.8, { al: "C" }); T(D, (xm0 + wm + xQ) / 2 + 2, yAl + 3.6, "Unipolar - PVC (70°C)", 1.6, { al: "C" }); for (var q2 = 0; q2 < 4; q2++) L(D, (xm0 + wm + xQ) / 2 - 2 + q2 * 0.9, yAl - 1.6, (xm0 + wm + xQ) / 2 - 2 + q2 * 0.9, yAl + 1.6, "REF-FIO"); }
    } else {
      L(D, x + 4, yAl, xQ + 6, yAl, "REF-UNI"); T(D, x + 4, yAl - 2.2, "do " + Q.alimentadoPor, 2.0);
      if (Q.alimentador) T(D, x + 4, yAl + 3.6, "#" + br(Q.alimentador.secao, 0) + " mm² " + txt(Q.alimentador.esquema), 1.8);
    }
    /* disjuntor geral, junção do DPS, barramento */
    var g = Q.geral || {}; simDisjArco(D, xQ + 6, yAl, 6); T(D, xQ + 9, yAl - 3.2, (g.In || "?") + " A", 2.2, { al: "C", cor: g.In ? undefined : VERM });
    if (fin(g.icc)) T(D, xQ + 9, yAl + 3.6, g.icc + " kA", 1.6, { al: "C" });
    L(D, xQ + 12, yAl, xBus, yAl, "REF-UNI"); D.ponto(xQ + 15, yAl, 0.7);
    if (Q.dps) {
      L(D, xQ + 15, yAl, xQ + 15, yAl + 6, "REF-UNI"); R(D, xQ + 12.5, yAl + 6, 5, 8, "REF-UNI"); T(D, xQ + 15, yAl + 10, "DPS", 1.5, { al: "C", meio: true });
      L(D, xQ + 15, yAl + 14, xQ + 15, yAl + 17, "REF-PE"); terra(D, xQ + 15, yAl + 17); balao(D, xQ + 9.5, yAl + 10, 5);
    } else T(D, xQ + 15, yAl + 8, "DPS: conferir", 1.6, { al: "C", cor: VERM });
    var yTop = yQ + 12, yBot = yTop + nR * lin - lin / 2;
    L(D, xBus, yTop, xBus, yBot, "REF-BARRA");
    /* DRs: um sub-barramento por DR, ligado ao barramento principal */
    var drY = {}, drX = xBus + 8;
    circs.forEach(function (c, i) { if (c.dr) { (drY[c.dr] = drY[c.dr] || []).push(yTop + i * lin); } });
    Object.keys(drY).forEach(function (id, j) {
      var ys = drY[id], g0 = arr(Q.drs).filter(function (d) { return d.id === id; })[0] || {}, xd = drX + j * 0.0, y0 = ys[0] - lin / 2 + 1;
      L(D, xBus, y0, xd - 2.5, y0, "REF-UNI"); R(D, xd - 2.5, y0 - 2, 5, 4, "REF-UNI"); T(D, xd, y0, "DR", 1.5, { al: "C", meio: true, cor: VERM });
      T(D, xd, y0 - 2.8, (g0.In || "?") + " A / " + (g0.mA || 30) + " mA", 1.5, { al: "C" });
      L(D, xd + 2.5, y0, xd + 5, y0, "REF-UNI"); L(D, xd + 5, y0, xd + 5, ys[ys.length - 1], "REF-BARRA");
    });
    var xDj = xBus + 18, xCab = xDj + 22, xPot = x + W * 0.78;
    circs.forEach(function (c, i) {
      var yy = yTop + i * lin, x0 = c.dr ? drX + 5 : xBus;
      D.ponto(x0, yy, 0.45); L(D, x0, yy, xDj, yy, "REF-UNI");
      simDisjArco(D, xDj, yy, 6); T(D, xDj + 3, yy - 2.6, (c.disj || "?") + " A", 1.7, { al: "C", cor: c.disj ? undefined : VERM }); if (fin(c.icc)) T(D, xDj + 8.5, yy - 0.8, c.icc + " kA", 1.4);
      L(D, xDj + 6, yy, xPot, yy, "REF-UNI");
      var nm = c.esquema ? (condMarcas(c.esquema)) : ["F", "N", "T"]; nm.forEach(function (k0, j) { marca(D, xCab + j * 1.0, yy, 1, 0, k0, 1.3); });
      T(D, xCab + 1, yy + 3.2, fin(c.secao) ? br(c.secao, c.secao % 1 ? 1 : 0) : "?", 1.6, { al: "C", cor: fin(c.secao) ? undefined : VERM });
      T(D, xCab + 6, yy + 2.6, c.cabo || "Unipolar - PVC (70°C)", 1.5);
      T(D, xPot, yy - 0.7, "(" + (fin(c.w) ? br(c.w, 0) : (fin(c.va) ? br(c.va, 0) : "?")) + " W)", 1.6, { al: "D" }); T(D, xPot - 1.4, yy + 2.4, c.fases ? c.fases.split("").join("+") : "?", 1.5, { al: "D", cor: c.fases ? undefined : VERM });
      T(D, xPot + 1, yy + 0.6, c.id + " (" + (c.desc || "") + ")", 1.7);
    });
    terra(D, xBus, yBot + 3); L(D, xBus, yBot, xBus, yBot + 3, "REF-PE");
    if (semLegenda) return { w: W, h: Math.max(yBot + 8, yAl + 20) - y };
    /* legenda do diagrama e dos balões */
    var yL = Math.max(yBot + 12, yAl + 26);
    return { w: W, h: yL + legendaUnifilar(D, A0, x + 2, yL, W * 0.48, Q) - y };
  }
  /* legenda do unifilar separada do diagrama: no arranjo de planta grande ela vai para a coluna dos detalhes */
  function legendaUnifilar(D, A0, xl, y0, wq, Q, medir) {
    var yL = y0, g = Q.geral || {}, me2 = Q.medicao || {};
    var bl = [[1, "REDE DE BAIXA TENSÃO DA CONCESSIONÁRIA"], [2, "CONDUTOR DE ATERRAMENTO " + (me2.aterramento ? me2.aterramento + " mm²" : "(conferir na norma da concessionária)")],
      [3, "HASTE DE ATERRAMENTO" + (me2.hastes ? " (" + me2.hastes + " un.)" : "") + " - " + (me2.fonte || "padrão da concessionária")], [4, "DISJUNTOR GERAL " + (g.In || "?") + " A " + (g.polos === 3 ? "TRIPOLAR" : (g.polos === 2 ? "BIPOLAR" : ""))],
      [5, Q.dps ? "DPS CLASSE " + (Q.dps.classe || "II") + ", Uc " + (Q.dps.uc || "?") + " V, In " + (Q.dps.in || "?") + " kA" + (Q.dps.qtd ? " (" + Q.dps.qtd + " un.)" : "") : "DPS - conferir"],
      [6, "DR 30 mA (NBR 5410 5.1.3.2.2) - corrente nominal no diagrama"]];
    if (medir) { yL += 4 + 5 + 5 + 6; bl.forEach(function (b) { yL += 5.4 + (A0.quebrar(b[1], TMIN, wq).length - 1) * 2.4; }); return yL - y0; }
    T(D, xl, yL, "DIAGRAMA UNIFILAR - SEM ESCALA", 2.0); yL += 4;
    simDisjArco(D, xl + 2, yL, 6); L(D, xl - 2, yL, xl + 2, yL, "REF-UNI"); L(D, xl + 8, yL, xl + 12, yL, "REF-UNI"); T(D, xl + 16, yL + 0.6, "DISJUNTOR TERMOMAGNÉTICO (n° de polos pelas marcas de fase)", 1.7); yL += 5;
    R(D, xl + 2.5, yL - 2, 5, 4, "REF-UNI"); T(D, xl + 5, yL, "DR", 1.4, { al: "C", meio: true }); T(D, xl + 16, yL + 0.6, "INTERRUPTOR DIFERENCIAL RESIDUAL (DR) 30 mA", 1.7); yL += 5;
    terra(D, xl + 5, yL - 2); T(D, xl + 16, yL + 0.6, "ATERRAMENTO", 1.7); yL += 6;
    bl.forEach(function (b) { balao(D, xl + 4, yL, b[0]); var ls = A0.quebrar(b[1], TMIN, wq); ls.forEach(function (s0, j) { T(D, xl + 9, yL + 0.6 + j * 2.4, s0, 1.7, { cor: /conferir|\?/.test(s0) ? VERM : undefined }); }); yL += 5.4 + (ls.length - 1) * 2.4; });
    return yL - y0;
  }
  function ordemUnifilar(Q) { var sem = Q.circuitos.filter(function (c) { return !c.dr; }), com = []; arr(Q.drs).forEach(function (g) { Q.circuitos.forEach(function (c) { if (c.dr === g.id) com.push(c); }); }); Q.circuitos.forEach(function (c) { if (c.dr && com.indexOf(c) < 0) com.push(c); }); return sem.concat(com); }
  function condMarcas(esq) { var m = /^(\d)F/.exec(esq), o = [], nF = m ? +m[1] : 1, i; for (i = 0; i < nF; i++) o.push("F"); if (/N/.test(esq)) o.push("N"); if (/T/.test(esq)) o.push("T"); return o; }
  function sum(lst, k) { var s = 0, any = false; arr(lst).forEach(function (o) { if (fin(o[k])) { s += o[k]; any = true; } }); return any ? s : null; }

  /* NOTAS GERAIS (ao lado do unifilar, como a referência) */
  function notasGerais(PQ) {
    return ["NA MEDIÇÃO E NO QUADRO É OBRIGATÓRIA A IDENTIFICAÇÃO DOS CONDUTORES POR CORES (NBR 5410 6.1.5.3): NEUTRO AZUL-CLARO; PROTEÇÃO (PE) VERDE-AMARELO OU VERDE; FASES PRETA, VERMELHA E BRANCA (CRITÉRIO RA); RETORNO CINZA (CRITÉRIO RA).",
      "OS CONDUTORES DAS DERIVAÇÕES DEVEM SER IDENTIFICADOS NAS CAIXAS DE PASSAGEM, A MONTANTE E A JUSANTE DO DISJUNTOR GERAL.",
      "CONDUTORES DE COBRE, ISOLAÇÃO PVC 70 °C, 450/750 V NOS CIRCUITOS TERMINAIS; 0,6/1 kV NO RAMAL ENTERRADO.",
      "CIRCUITOS COM DR 30 mA ONDE A NBR 5410 5.1.3.2.2 EXIGE (BANHEIRO, ÁREAS MOLHADAS, COZINHA, ÁREA DE SERVIÇO, EXTERNAS E TOMADAS EM ÁREA EXTERNA).",
      "O CONDUTOR DE PROTEÇÃO (PE) ACOMPANHA TODOS OS CIRCUITOS E É ISOLADO NA COR VERDE-AMARELO OU VERDE.",
      "ELETRODUTOS E CONDUTORES NÃO COTADOS: ELETRODUTO " + textoPadrao(PQ) + " E CONDUTOR " + br(PQ.secaoPadrao || 2.5, 1) + " mm².",
      "PADRÃO DE ENTRADA, ATERRAMENTO E MEDIÇÃO CONFORME A NORMA DA CONCESSIONÁRIA LOCAL."];
  }
  function blocoNotas(D, A0, x, y, w, titulo, itens, h, medir) {
    h = h || 1.8; var yy = y + 3;
    if (!medir) T(D, x, yy, titulo, 2.4, { peso: 0.2 }); yy += 4;
    itens.forEach(function (s0, i) { var pre = (i + 1) + " - ", lw = A0.largTexto(pre, h); A0.quebrar(s0, h, w - lw).forEach(function (q, j) { if (!medir) { if (!j) T(D, x, yy, pre, h); T(D, x + lw, yy, q, h, { cor: /conferir|não verificado/i.test(q) ? VERM : undefined }); } yy += h * 1.45; }); yy += 0.8; });
    return yy - y;
  }

  /* DETALHES */
  function detalheQuadro(D, A0, x, y, Q, medir) {
    /* ⚠ as filas saem da arrumação de verdade (largura em polos de cada módulo): contadas por
       quantidade, um QD com muitos bipolares estourava a caixa e o último disjuntor caía no título */
    var w = 92, wm0 = 4.8, lw = 0, filas = 1, lst0 = [Q.geral && Q.geral.polos ? Q.geral.polos : 3];
    if (Q.dps) for (var d0 = 0; d0 < (Q.dps.qtd || 4); d0++) lst0.push(1);
    arr(Q.drs).forEach(function () { lst0.push(2); }); Q.circuitos.forEach(function (c) { lst0.push(c.polos || 1); });
    lst0.forEach(function (pw) { if (6 + lw + pw * wm0 > w - 5) { filas++; lw = 0; } lw += pw * wm0; });
    var h = 22 + filas * 18;
    if (medir) return { w: w + 34, h: h + 18 };
    var x0 = x + 30, y0 = y + 6;
    R(D, x0, y0, w, h, "REF-DET"); D.ret(x0 + 2, y0 + 2, w - 4, h - 4, "ELE-QD", cm("ELE-QD"));
    T(D, x0 + w / 2, y0 + 7, "BARRAMENTO DE NEUTRO", 1.5, { al: "C" }); for (var b = 0; b < 12; b++) C(D, x0 + 14 + b * 3.6, y0 + 10, 0.6, "REF-DET-F"); R(D, x0 + 11, y0 + 8.6, 46, 2.8, "REF-DET-CIANO");
    var mods = [];
    mods.push({ t: "DG", w: Q.geral && Q.geral.polos ? Q.geral.polos : 3, cor: "REF-DET" });
    if (Q.dps) for (var dp = 0; dp < (Q.dps.qtd || 4); dp++) mods.push({ t: "DPS", w: 1, cor: "REF-DET-MAG" });
    arr(Q.drs).forEach(function (g) { mods.push({ t: "DR", w: 2, cor: "REF-DET-MAG" }); void g; });
    Q.circuitos.forEach(function (c) { mods.push({ t: c.id, w: c.polos || 1, cor: "REF-DET" }); });
    var mx = x0 + 6, my = y0 + 15, wm = 4.8;
    mods.forEach(function (m) {
      if (mx + m.w * wm > x0 + w - 5) { mx = x0 + 6; my += 18; }
      R(D, mx, my, m.w * wm, 12, m.cor); R(D, mx + 0.5, my + 4, m.w * wm - 1, 3.6, "REF-DET-F");
      var deitado = A0.largTexto(String(m.t), TMIN) > m.w * wm - 0.4;   /* não cabe deitado no módulo: em pé */
      if (deitado) T(D, mx + m.w * wm / 2 + 0.7, my + 11.4, m.t, TMIN, { rot: -90 }); else T(D, mx + m.w * wm / 2, my + 10.8, m.t, TMIN, { al: "C" }); mx += m.w * wm;
    });
    T(D, x0 + w / 2, y0 + h - 6, "BARRAMENTO DE PROTEÇÃO (PE)", 1.5, { al: "C" }); R(D, x0 + 11, y0 + h - 4.5, 46, 2.8, "REF-DET-MAG");
    /* chamadas */
    var ch = [["DISJUNTOR GERAL " + ((Q.geral && Q.geral.In) || "?") + " A", y0 + 18], ["DPS - PROTEÇÃO CONTRA SURTOS", y0 + 22], ["TRILHO DIN 35 mm", y0 + 28], ["TAMPA INTERNA (ESPELHO) ISOLANTE: NENHUM CONTATO COM BARRAMENTO OU CONEXÃO SOB TENSÃO", y0 + h - 14]];
    ch.forEach(function (c0) { L(D, x0, c0[1], x0 - 4, c0[1], "REF-DET-F"); A0.quebrar(c0[0], 1.5, 26).forEach(function (s0, j) { T(D, x0 - 4.5, c0[1] + j * 2.1 + 0.5, s0, 1.5, { al: "D" }); }); });
    T(D, x0, y0 + h + 5, "DETALHE - MONTAGEM DO " + Q.nome, 2.8, { peso: 0.2 }); L(D, x0, y0 + h + 6, x0 + w, y0 + h + 6, "REF-DET");
    T(D, x0, y0 + h + 9.5, "SEM ESCALA · " + mods.length + " módulos DIN (+ reserva conforme a norma da concessionária e a NBR 5410)", 1.6);
    return { w: w + 34, h: h + 18 };
  }
  function tomadaFrente(D, x, y, w, h) {
    R(D, x, y, w, h, "REF-DET-MAG");
    var cx = x + w / 2, cy = y + h * 0.48, pts = [];
    for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; pts.push([cx + 4.2 * Math.cos(a) * 1.05, cy + 3.0 * Math.sin(a)]); }
    PL(D, pts, "REF-DET-MAG", true); C(D, cx - 1.8, cy + 0.5, 0.55, "REF-DET-MAG"); C(D, cx + 1.8, cy + 0.5, 0.55, "REF-DET-MAG"); C(D, cx, cy - 1.3, 0.55, "REF-DET-MAG");
    return { f: [cx + 1.8, cy + 0.5], n: [cx - 1.8, cy + 0.5], t: [cx, cy - 1.3] };
  }
  /* tensão de fase do projeto = a dos circuitos F+N (a tomada liga fase-neutro). ⚠ Antes era "127 V" fixo: projeto em 220 V
     saía com o detalhe errado. Sem circuito F+N com tensão, a tensão é omitida (não se adivinha). */
  function tensaoFase(PQ) {
    var cont = {}; arr(PQ && PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { var v = Number(c.tensao); if (/^F\+N/.test(txt(c.esquema)) && v > 0) cont[v] = (cont[v] || 0) + 1; }); });
    var m = null, mv = 0; Object.keys(cont).forEach(function (k) { if (cont[k] > mv) { mv = cont[k]; m = Number(k); } }); return m;
  }
  function detalhePolarizacao(D, A0, x, y, medir, V) {
    var w = 92, h = 92; if (medir) return { w: w, h: h + 8 };
    R(D, x, y, w, h, "REF-DET"); L(D, x, y + 9, x + w, y + 9, "REF-DET"); T(D, x + 3, y + 6, "POLARIZAÇÃO DAS TOMADAS 4x4 E 4x2 (NBR 14136)", 2.0, { peso: 0.2 });
    var bal = function (xx, yy, k) { C(D, xx, yy, 1.6, "REF-DET-F"); T(D, xx, yy, dois(k), 1.2, { al: "C", meio: true, cor: "#d0471c" }); };
    T(D, x + 26, y + 15, "TOMADA 4x4", 2.2, { al: "C", cor: "#8a1fa3" }); T(D, x + 70, y + 15, "TOMADA 4x2", 2.2, { al: "C", cor: "#8a1fa3" });
    R(D, x + 6, y + 18, 40, 30, "REF-DET-CIANO"); var a1 = tomadaFrente(D, x + 8, y + 22, 17, 20), a2 = tomadaFrente(D, x + 27, y + 22, 17, 20);
    R(D, x + 58, y + 18, 24, 30, "REF-DET-CIANO"); var a3 = tomadaFrente(D, x + 61.5, y + 22, 17, 20);
    [a1, a2, a3].forEach(function (a) { L(D, a.f[0], a.f[1], a.f[0] + 1, a.f[1] + 8, "REF-DET-F"); bal(a.f[0] + 1.6, a.f[1] + 9.6, 5); L(D, a.n[0], a.n[1], a.n[0] - 1, a.n[1] + 8, "REF-DET-F"); bal(a.n[0] - 1.6, a.n[1] + 9.6, 6); L(D, a.t[0], a.t[1], a.t[0], a.t[1] - 3.6, "REF-DET-F"); bal(a.t[0], a.t[1] - 5.2, 7); });
    R(D, x + 20, y + 44, 12, 3, "REF-DET-MAG"); if (V) T(D, x + 26, y + 46.2, V + " V", 1.4, { al: "C" }); R(D, x + 64, y + 44, 12, 3, "REF-DET-MAG"); if (V) T(D, x + 70, y + 46.2, V + " V", 1.4, { al: "C" });
    bal(x + 4, y + 46, 1); bal(x + 56, y + 46, 1); bal(x + 48, y + 33, 3); bal(x + 84, y + 26, 2);
    var leg = [["01", "Identificação da tensão do circuito (etiqueta)"], ["02", "Caixa 4x4\" ou 4x2\" com placa"], ["03", "Módulo tomada 2P+T padrão NBR 14136"], ["05", "Fase"], ["06", "Neutro"], ["07", "Terra (PE)"]];
    var yy = y + 56; T(D, x + 3, yy - 1, "LEGENDA", 1.6); T(D, x + 18, yy - 1, "DESCRIÇÃO", 1.6); L(D, x, yy, x + w, yy, "REF-DET");
    leg.forEach(function (l0) { bal(x + 8, yy + 2.8, +l0[0]); T(D, x + 18, yy + 3.4, l0[1], 1.6); yy += 5.6; L(D, x, yy, x + w, yy, "REF-DET-F"); });
    T(D, x + 3, y + h + 4, "Polaridade vista de frente: terra no pino central, fase à direita, neutro à esquerda (critério do projeto). Sem escala; cotas em mm.", 1.5);
    return { w: w, h: h + 8 };
  }
  /* DETALHE DA CAIXA DE PASSAGEM EM ALVENARIA — corte e planta com cotas (mm). Medidas = padrão adotado pela RA para a caixa de 30x30x40 cm
     da legenda (não há norma ABNT para a caixa em alvenaria; a da concessionária, quando houver, manda). */
  function detalheCaixaPassagem(D, A0, x, y, medir) {
    var k = 0.13, w = 150, h = 78; if (medir) return { w: w, h: h + 10 };
    var parede = 90, int = 300, prof = 400, brita = 100, tampa = 50, ext = int + 2 * parede;
    var ox = x + 30, oy = y + 14, sx = function (mm) { return ox + mm * k; }, sy = function (mm) { return oy + mm * k; };
    /* solo: linha do piso */
    L(D, sx(-250), sy(0), sx(ext + 250), sy(0), "REF-DET"); for (var i = -240; i < ext + 240; i += 40) { if (i > -10 && i < ext + 10) continue; L(D, sx(i), sy(0), sx(i - 25), sy(30), "REF-HACH"); }
    /* paredes de bloco (hachura) */
    [[0, parede], [parede + int, ext]].forEach(function (pp) { R(D, sx(pp[0]), sy(0), (pp[1] - pp[0]) * k, prof * k, "REF-DET"); for (var j = 20; j < prof; j += 40) L(D, sx(pp[0]), sy(j), sx(pp[1]), sy(j + 30), "REF-HACH"); });
    /* tampa de concreto com folga de 5 mm e alça */
    R(D, sx(parede - 40), sy(-tampa), (int + 80) * k, tampa * k, "REF-DET"); L(D, sx(ext / 2 - 40), sy(-tampa), sx(ext / 2 - 40), sy(-tampa - 25), "REF-DET"); L(D, sx(ext / 2 + 40), sy(-tampa), sx(ext / 2 + 40), sy(-tampa - 25), "REF-DET"); L(D, sx(ext / 2 - 40), sy(-tampa - 25), sx(ext / 2 + 40), sy(-tampa - 25), "REF-DET");
    /* brita no fundo (dreno) */
    R(D, sx(parede), sy(prof - brita), int * k, brita * k, "REF-DET-F"); for (var b = 0; b < 14; b++) C(D, sx(parede + 15 + (b % 7) * 40), sy(prof - brita + 25 + Math.floor(b / 7) * 45), 0.7, "REF-DET-F");
    /* eletrodutos entrando e saindo (a 150 mm do fundo) e a curva dos cabos */
    var ye = prof - brita - 80;
    L(D, sx(-250), sy(ye - 15), sx(parede + 30), sy(ye - 15), "REF-DET"); L(D, sx(-250), sy(ye + 15), sx(parede + 30), sy(ye + 15), "REF-DET");
    L(D, sx(parede + int - 30), sy(ye - 15), sx(ext + 250), sy(ye - 15), "REF-DET"); L(D, sx(parede + int - 30), sy(ye + 15), sx(ext + 250), sy(ye + 15), "REF-DET");
    var arc = []; for (var a = 0; a <= 16; a++) { var t = a / 16; arc.push([sx(parede + 30 + t * (int - 60)), sy(ye - Math.sin(t * Math.PI) * 120)]); } PL(D, arc, "REF-DET-MAG");
    /* cotas (mm) */
    function cotaH(x1, x2, yy, s) { L(D, sx(x1), sy(yy), sx(x2), sy(yy), "REF-COTA"); L(D, sx(x1), sy(yy - 20), sx(x1), sy(yy + 20), "REF-COTA"); L(D, sx(x2), sy(yy - 20), sx(x2), sy(yy + 20), "REF-COTA"); T(D, (sx(x1) + sx(x2)) / 2, sy(yy) - 0.8, s, 1.6, { al: "C", cor: COR.alta }); }
    function cotaV(xx, y1, y2, s) { L(D, sx(xx), sy(y1), sx(xx), sy(y2), "REF-COTA"); L(D, sx(xx - 20), sy(y1), sx(xx + 20), sy(y1), "REF-COTA"); L(D, sx(xx - 20), sy(y2), sx(xx + 20), sy(y2), "REF-COTA"); T(D, sx(xx) - 0.8, (sy(y1) + sy(y2)) / 2, s, 1.6, { al: "C", rot: -90, cor: COR.alta }); }
    cotaH(0, parede, -110, String(parede)); cotaH(parede, parede + int, -110, String(int)); cotaH(parede + int, ext, -110, String(parede));
    cotaV(ext + 120, 0, prof - brita, String(prof - brita)); cotaV(ext + 120, prof - brita, prof, String(brita)); cotaV(ext + 220, -tampa, prof, String(prof + tampa));
    /* chamadas */
    T(D, sx(-250), sy(ye - 60), "CONCRETAR 50 cm NA ENTRADA E NA SAÍDA", 1.4); T(D, sx(-250), sy(ye - 60) + 2, "DOS ELETRODUTOS (EVITA FURTO DOS CABOS)", 1.4);
    T(D, sx(-250), sy(prof - 40), "ALVENARIA DE BLOCO", 1.5); L(D, sx(-60), sy(prof - 50), sx(30), sy(prof - 50), "REF-DET-F");
    T(D, sx(parede + 10), sy(prof + 70), "BRITA Nº 1 (DRENO) - 100 mm", 1.5); T(D, sx(parede - 40), sy(-tampa) - 1.6, "TAMPA DE CONCRETO 50 mm COM ALÇA", 1.5);
    /* planta */
    var px = x + 112, py = y + 10, kp = 0.075;
    R(D, px, py, ext * kp, ext * kp, "REF-DET"); R(D, px + parede * kp, py + parede * kp, int * kp, int * kp, "REF-DET"); L(D, px + ext * kp / 2 - 1.5, py + ext * kp / 2, px + ext * kp / 2 + 1.5, py + ext * kp / 2, "REF-DET");
    L(D, px, py + ext * kp + 3, px + ext * kp, py + ext * kp + 3, "REF-COTA"); T(D, px + ext * kp / 2, py + ext * kp + 2.4, String(ext), 1.5, { al: "C", cor: COR.alta });
    L(D, px + ext * kp + 3, py, px + ext * kp + 3, py + ext * kp, "REF-COTA"); T(D, px + ext * kp + 2.2, py + ext * kp / 2, String(ext), 1.5, { al: "C", rot: -90, cor: COR.alta });
    T(D, px + ext * kp / 2, py - 1.6, "PLANTA", 1.6, { al: "C" }); T(D, sx(ext / 2), sy(-tampa) - 6, "CORTE", 1.6, { al: "C" });
    T(D, x, y + h + 2, "DETALHE - CAIXA DE PASSAGEM EM ALVENARIA 30x30x40 cm", 2.8, { peso: 0.2 }); L(D, x, y + h + 3, x + w * 0.8, y + h + 3, "REF-DET");
    T(D, x, y + h + 6.5, "SEM ESCALA · cotas em mm · medidas do padrão RA (sem norma ABNT para a caixa em alvenaria; a da concessionária, quando houver, prevalece)", 1.5);
    return { w: w, h: h + 10 };
  }

  /* LEGENDA DE INSTALAÇÕES (coluna da direita): duas colunas de símbolo + descrição */
  var ITENS_LEG = [
    ["el-teto", "ELETRODUTO DE PVC INSTALADO SOBRE O FORRO OU NA LAJE"], ["quadro", "QUADRO DE DISTRIBUIÇÃO - INST. A 1,50 m DO PISO - CONFORME DETALHE"],
    ["el-direta", "ELETRODUTO DE PVC NA PAREDE - DIRETA (SOBE/DESCE)"], ["el-media", "ELETRODUTO DE PVC NA PAREDE - MÉDIA"],
    ["el-alta", "ELETRODUTO DE PVC NA PAREDE - ALTA"], ["el-baixa", "ELETRODUTO DE PVC NA PAREDE - BAIXA"],
    ["el-piso", "ELETRODUTO DE PVC RÍGIDO NO PISO"], ["calha", "ELETROCALHA (LARGURA x ALTURA NA PLANTA)"],
    ["tom-baixa", "TOMADA BAIXA EM CX. 4x2 A 0,30 m DO PISO"], ["tom-media", "TOMADA MÉDIA EM CX. 4x2 A 1,10 m DO PISO"],
    ["tom-alta", "TOMADA ALTA EM CX. 4x2 A 1,90 m DO PISO"], ["tom-dupla", "TOMADA DUPLA BAIXA EM CX. 4x4 A 0,30 m DO PISO"],
    ["forca", "PONTO EM CX. 4x2 A 2,10 m PARA CHUVEIRO OU AR-COND. (COM CONECTOR)"], ["int-1", "INTERRUPTOR SIMPLES 1 TECLA EM CX. 4x2 A 1,10 m DO PISO"],
    ["int-p", "INTERRUPTOR PARALELO 1 TECLA EM CX. 4x2 A 1,10 m DO PISO"], ["int-2", "INTERRUPTOR SIMPLES 2 TECLAS EM CX. 4x2 A 1,10 m DO PISO"],
    ["int-3", "INTERRUPTOR 3 TECLAS EM CX. 4x2 A 1,10 m DO PISO"], ["int-tom", "INTERRUPTOR SIMPLES + TOMADA EM CX. 4x2 A 1,10 m DO PISO"],
    ["luz", "PONTO DE LUZ NO TETO - CAIXA OCTOGONAL 3\" x 3\""], ["arandela", "PONTO DE LUZ NA PAREDE (ARANDELA) EM CX. 4x2 A 2,20 m"],
    ["fiacao", "REPRESENTAÇÃO DE NEUTRO, FASE, TERRA E RETORNO"], ["cp", "CAIXA DE PASSAGEM EM ALVENARIA 30x30x40 cm"],
    ["motor", "PONTO PARA MOTOR MONOFÁSICO EM CX. 4x2"], ["campainha", "PONTO PARA CAMPAINHA EM CX. 4x2 A 2,20 m"],
    ["inspecao", "CAIXA DE INSPEÇÃO DE ATERRAMENTO"], ["cordoalha", "CORDOALHA DE COBRE NU - 16 mm²"]];
  function simboloLeg(D, k, cx, cy) {
    var e = { "el-teto": "REF-EL-TETO", "el-direta": "REF-EL-DIRETA", "el-media": "REF-EL-MEDIA", "el-alta": "REF-EL-ALTA", "el-baixa": "REF-EL-BAIXA", "el-piso": "REF-EL-PISO", "cordoalha": "REF-CORDOALHA" }[k];
    if (e) { L(D, cx - 9, cy, cx + 9, cy, e); return; }
    if (k === "calha") { L(D, cx - 9, cy - 1.1, cx + 9, cy - 1.1, "REF-CALHA"); L(D, cx - 9, cy + 1.1, cx + 9, cy + 1.1, "REF-CALHA"); return; }
    if (k === "quadro") return simQuadro(D, cx, cy - 1.2, Math.PI / 2, 9);
    if (/^tom-/.test(k)) return simTomada(D, cx - 3, cy, 0, k === "tom-dupla" ? "baixa" : k.slice(4), k === "tom-dupla");
    if (k === "forca") return simForca(D, cx - 3, cy, 0);
    if (k === "int-1") return simInterruptor(D, cx - 3, cy, 0, 1, false);
    if (k === "int-p") return simInterruptor(D, cx - 3, cy, 0, 1, true);
    if (k === "int-2") return simInterruptor(D, cx - 3, cy, 0, 2, false);
    if (k === "int-3") return simInterruptor(D, cx - 3, cy, 0, 3, false);
    if (k === "int-tom") return simInterruptor(D, cx - 3, cy - 1.5, 0, 1, false, true);
    if (k === "luz") return simLuz(D, cx, cy);
    if (k === "arandela") return simArandela(D, cx - 3, cy, 0);
    if (k === "fiacao") { L(D, cx - 9, cy, cx + 9, cy, "REF-EL-TETO"); marca(D, cx - 4.5, cy, 1, 0, "N"); marca(D, cx - 1.5, cy, 1, 0, "F"); marca(D, cx + 1.5, cy, 1, 0, "T"); marca(D, cx + 4.5, cy, 1, 0, "R"); return; }
    if (k === "cp") return simCaixaPassagem(D, cx, cy);
    if (k === "motor") return simMotor(D, cx, cy);
    if (k === "campainha") return simCampainha(D, cx - 3, cy, 0);
    if (k === "inspecao") return simInspecao(D, cx - 3, cy);
  }
  function legendaInstalacoes(D, A0, x, y, W) {
    var hh = TMIN, colW = W / 2, sw = 22, yy = y;
    CH(D, [[x, yy], [x + W, yy], [x + W, yy + 6], [x, yy + 6]], "#bdbdbd"); R(D, x, yy, W, 6, "REF-TAB-F"); T(D, x + 2, yy + 4.4, "LEGENDA DE INSTALAÇÕES ELÉTRICAS", 2.6, { peso: 0.2 }); yy += 6;
    [0, 1].forEach(function (k) { R(D, x + k * colW, yy, sw, 4, "REF-TAB"); R(D, x + k * colW + sw, yy, colW - sw, 4, "REF-TAB"); T(D, x + k * colW + sw / 2, yy + 2.9, "SÍMBOLO", 1.6, { al: "C" }); T(D, x + k * colW + sw + 1.2, yy + 2.9, "DESCRIÇÃO", 1.6); });
    yy += 4;
    var meio = Math.ceil(ITENS_LEG.length / 2), ys = [yy, yy];
    ITENS_LEG.forEach(function (it, i) {
      var col = i < meio ? 0 : 1, x0 = x + col * colW, ls = A0.quebrar(it[1], hh, colW - sw - 2.4), hR = Math.max(8.2, ls.length * hh * 1.45 + 2.6), y0 = ys[col];
      R(D, x0, y0, sw, hR, "REF-TAB"); R(D, x0 + sw, y0, colW - sw, hR, "REF-TAB");
      simboloLeg(D, it[0], x0 + sw / 2, y0 + hR / 2);
      ls.forEach(function (s0, j) { T(D, x0 + sw + 1.2, y0 + hR / 2 + (j - (ls.length - 1) / 2) * hh * 1.45, s0, hh, { meio: true }); });
      ys[col] += hR;
    });
    var yF = Math.max(ys[0], ys[1]); R(D, x, y, W, yF - y, "REF-TAB-F");
    return yF;
  }
  function notasDiversas(PQ) {
    return ["TUBULAÇÃO COTADA EM mm (DIÂMETRO NOMINAL); ENTRE PARÊNTESES, A BITOLA EM POLEGADAS.",
      "A TUBULAÇÃO EMBUTIDA NO PISO SERÁ INSTALADA A UMA PROFUNDIDADE MÍNIMA DE 0,50 m NAS ÁREAS EXTERNAS (CRITÉRIO RA; CONFERIR A NORMA DA CONCESSIONÁRIA NO RAMAL).",
      "TODOS OS CIRCUITOS TÊM CONDUTOR DE PROTEÇÃO (PE) LIGADO AO ATERRAMENTO DO QUADRO; A RESISTÊNCIA DE ATERRAMENTO DEVE SER MEDIDA E REGISTRADA (CRITÉRIO RA: ATÉ 10 Ω).",
      "ELETRODUTOS NÃO COTADOS: " + textoPadrao(PQ) + ". FIOS NÃO COTADOS: " + br(PQ.secaoPadrao || 2.5, 1) + " mm², ISOLAÇÃO PVC 450/750 V ANTICHAMA.",
      "CABOS DIRETAMENTE NO SOLO OU EM ELETRODUTO ENTERRADO: ISOLAÇÃO 0,6/1 kV (NBR 5410 6.2.11.6). ELETRODUTO ENTERRADO DE PVC RÍGIDO OU PEAD.",
      "ALTURAS DOS PONTOS MEDIDAS DO PISO ACABADO AO CENTRO DA CAIXA."];
  }
  /* LEGENDA DA FIAÇÃO: os trechos com mais circuitos do projeto, desenhados como na planta (exemplos numerados) */
  function legendaFiacao(D, A0, x, y, W, PQ, medir) {
    var ex = [];
    arr(PQ.pavimentos).forEach(function (P) { arr(P.condutos).forEach(function (c) { if (c.tipo !== "calha" && arr(c.fio).length > 1) ex.push(c); }); });
    ex.sort(function (a, b) { return b.fio.length - a.fio.length; }); ex = ex.slice(0, 6);
    var nl = Math.ceil(ex.length / 3) || 1, hR = 17, hT = 6 + nl * hR;
    if (medir) return hT;
    CH(D, [[x, y], [x + W, y], [x + W, y + 6], [x, y + 6]], "#bdbdbd"); R(D, x, y, W, 6, "REF-TAB-F"); T(D, x + 2, y + 4.4, "LEGENDA DA FIAÇÃO", 2.6, { peso: 0.2 });
    var cw = W / 3;
    if (!ex.length) T(D, x + 3, y + 12, "Sem trecho com mais de um circuito.", 1.7);
    ex.forEach(function (c, i) {
      var col = i % 3, row = Math.floor(i / 3), x0 = x + col * cw, y0 = y + 6 + row * hR;
      R(D, x0, y0, cw, hR, "REF-TAB"); balao(D, x0 + 4, y0 + hR / 2 + 2, i + 1);
      var yl = y0 + hR / 2 + 1, xs = x0 + 9; L(D, xs, yl, x0 + cw - 2, yl, "REF-EL-TETO");
      desenhaFios(D, A0, xs + 1, yl, 1, 0, c.fio, cw - 14 - (fogePadrao(c, PQ) ? 9 : 0), 1.2);
      if (fogePadrao(c, PQ)) T(D, x0 + cw - 2, yl - 1, "Ø" + c.dn + (c.material === "aco" ? " aço" : ""), 1.3, { al: "D" });
    });
    R(D, x, y, W, hT, "REF-TAB-F");
    return hT;
  }
  /* grupos de marcas (um grupo por circuito, nº do circuito em cima, letra do comando embaixo) ao longo da direção u a partir de (px,py) */
  function desenhaFios(D, A0, px, py, ux, uy, fio, maxL, h) {
    h = h || 1.3; var s = 0, passo = 0.75, ent = 1.3, nx = uy, ny = -ux; if (ny > 0 || (Math.abs(ny) < 1e-9 && nx < 0)) { nx = -nx; ny = -ny; }
    var caixas = [];
    for (var g = 0; g < fio.length; g++) {
      var f = fio[g], seq = []; var k;
      for (k = 0; k < (f.N || 0); k++) seq.push("N"); for (k = 0; k < (f.F || 0); k++) seq.push("F"); for (k = 0; k < (f.T || 0); k++) seq.push("T"); for (k = 0; k < (f.R || 0); k++) seq.push("R");
      var th0 = Math.max(TMIN, h * 0.95), ext = Math.abs(ux) * Math.max(A0.largTexto(f.c, th0), f.cmd ? A0.largTexto(f.cmd, th0) : 0) + Math.abs(uy) * th0, wg = (seq.length - 1) * passo;
      /* o número do circuito (2 mm) é mais largo que o grupo de marcas: o grupo seguinte só começa depois do número */
      if (g > 0 && ext > wg) s += (ext - wg) / 2;
      if (s + wg > maxL) { break; }
      seq.forEach(function (t, j) { marca(D, px + ux * (s + j * passo), py + uy * (s + j * passo), ux, uy, t, h); });
      var mx = px + ux * (s + wg / 2), my = py + uy * (s + wg / 2), th = th0;
      T(D, mx + nx * (h + th * 0.9), my + ny * (h + th * 0.9), f.c, th, { al: "C", meio: true });
      if (f.cmd) T(D, mx - nx * (h + th * 0.7), my - ny * (h + th * 0.7), f.cmd, th, { al: "C", meio: true });
      caixas.push([mx, my]);
      s += wg + ent + Math.max(0, (ext - wg) / 2);
    }
    return { usado: s, grupos: caixas.length, total: fio.length };
  }

  /* ============================================================ PLANTA */
  function extensao(P) {
    var xs = [], zs = [];
    arr(P.arq.polis).forEach(function (q) { arr(q.pts).forEach(function (p) { xs.push(p[0]); zs.push(p[1]); }); });
    arr(P.arq.linhas).forEach(function (l) { xs.push(l[0], l[2]); zs.push(l[1], l[3]); });
    arr(P.pontos).forEach(function (p) { xs.push(p.x); zs.push(p.z); });
    arr(P.condutos).forEach(function (c) { arr(c.pts).forEach(function (p) { xs.push(p[0]); zs.push(p[2]); }); });
    if (!xs.length) return null;
    return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs) };
  }
  var ESCALAS = [25, 50, 75, 100, 125, 150, 200, 250];
  function escolheEscala(P, w, h) {
    var e = extensao(P); if (!e) return null;
    var dx = e.x1 - e.x0, dz = e.z1 - e.z0, best = null;
    ESCALAS.forEach(function (es) { if (best) return; var k = 1000 / es; [false, true].forEach(function (rot) { if (best && !(best.rot && !rot)) return; var ww = (rot ? dz : dx) * k, hh = (rot ? dx : dz) * k; if (ww <= w && hh <= h && (!best || best.esc === es)) best = best && !best.rot ? best : { esc: es, rot: rot, w: ww, h: hh }; }); });
    if (best && best.rot) { var k0 = 1000 / best.esc; if (dx * k0 <= w && dz * k0 <= h) best = { esc: best.esc, rot: false, w: dx * k0, h: dz * k0 }; }
    return best;
  }
  var COR_TIPO = { teto: "REF-EL-TETO", direta: "REF-EL-DIRETA", alta: "REF-EL-ALTA", media: "REF-EL-MEDIA", baixa: "REF-EL-BAIXA", piso: "REF-EL-PISO", calha: "REF-CALHA" };
  function polegada(dn, mat) { var pvc = { 20: "1/2\"", 25: "3/4\"", 32: "1\"", 40: "1.1/4\"", 50: "1.1/2\"", 60: "2\"", 75: "2.1/2\"", 85: "3\"", 110: "4\"" }, aco = { 15: "1/2\"", 20: "3/4\"", 25: "1\"", 32: "1.1/4\"", 40: "1.1/2\"", 50: "2\"", 65: "2.1/2\"", 80: "3\"", 100: "4\"" }; return (mat === "aco" ? aco : pvc)[dn] || ""; }
  function planta(D, A0, P, reg, op, PQ) {
    op = op || {};
    var e = extensao(P); if (!e) return { esc: null };
    var es = op.esc, rot = !!op.rot, k = 1000 / es, dx = e.x1 - e.x0, dz = e.z1 - e.z0, ww = (rot ? dz : dx) * k, hh = (rot ? dx : dz) * k;
    /* encostada no alto da região (o título vem logo abaixo): centrada na vertical, sobrava uma faixa branca no miolo da folha */
    var ox = reg.x + (reg.w - ww) / 2, oy = reg.y + Math.min(4, Math.max(0, reg.h - hh));
    /* rot: a planta gira 90° (o comprimento maior na horizontal da folha) */
    function Pp(x, z) { return rot ? [ox + (z - e.z0) * k, oy + (e.x1 - x) * k] : [ox + (x - e.x0) * k, oy + (z - e.z0) * k]; }
    function Dv(vx, vz) { return rot ? [vz, -vx] : [vx, vz]; }
    var G = new Grade(6), avisos = [];
    function seg(a, b, c) { L(D, a[0], a[1], b[0], b[1], c); G.seg(a, b); }
    /* arquitetura */
    arr(P.arq.polis).forEach(function (q) { var pts = q.pts.map(function (p) { return Pp(p[0], p[1]); }); if (q.cheio) CH(D, pts, "#dcdcdc", "REF-ARQ"); PL(D, pts, "REF-ARQ", true); for (var i = 0; i < pts.length; i++) G.seg(pts[i], pts[(i + 1) % pts.length]); });
    /* parede e pilar do croqui do QiBuilder em pena mais grossa e escura: em cinza fino a parede sumia
       atrás dos eletrodutos na folha impressa (só portas, janelas e o resto ficam na pena fina) */
    arr(P.arq.linhas).forEach(function (l) { var a = Pp(l[0], l[1]), b = Pp(l[2], l[3]); L(D, a[0], a[1], b[0], b[1], /Parede|Pilar/i.test(txt(l[4])) ? "REF-ARQ-PAR" : "REF-ARQ"); G.seg(a, b); });
    arr(P.arq.vaos).forEach(function (v) {
      var hw = v.larg / 2, he = v.esp / 2 + 0.005, m = v.m, u = v.u, nn = v.nn;
      var q = [[-hw, -he], [hw, -he], [hw, he], [-hw, he]].map(function (c) { return Pp(m[0] + u[0] * c[0] + nn[0] * c[1], m[1] + u[1] * c[0] + nn[1] * c[1]); });
      CH(D, q, "#ffffff", "REF-ARQ-VAO"); L(D, q[0][0], q[0][1], q[3][0], q[3][1], "REF-ARQ"); L(D, q[1][0], q[1][1], q[2][0], q[2][1], "REF-ARQ");
      if (v.tipo === "janela") { var a = Pp(m[0] - u[0] * hw, m[1] - u[1] * hw), b = Pp(m[0] + u[0] * hw, m[1] + u[1] * hw); L(D, a[0], a[1], b[0], b[1], "REF-ARQ"); }
      else if (!v.correr) {
        var lado = v.abreFora ? 1 : -1, sH = v.maoDireita ? 1 : -1, H0 = Pp(m[0] + u[0] * sH * hw, m[1] + u[1] * sH * hw), tip = Pp(m[0] + u[0] * sH * hw + nn[0] * lado * v.larg, m[1] + u[1] * sH * hw + nn[1] * lado * v.larg), arc = [];
        L(D, H0[0], H0[1], tip[0], tip[1], "REF-ARQ-VAO");
        for (var ia = 0; ia <= 12; ia++) { var ta = ia / 12 * Math.PI / 2, a1 = sH * (hw - v.larg * Math.sin(ta)), b1 = lado * v.larg * Math.cos(ta); arc.push(Pp(m[0] + u[0] * a1 + nn[0] * b1, m[1] + u[1] * a1 + nn[1] * b1)); }
        PL(D, arc, "REF-ARQ-VAO");
      }
    });
    /* nomes dos ambientes (cinza, como a referência) — o lugar é reservado antes dos rótulos */
    var ambT = [];
    arr(P.ambientes).forEach(function (a) { if (!fin(a.cx)) return; var p = Pp(a.cx, a.cz), s0 = txt(a.nome); var w0 = A0.largTexto(s0, 3.0); ambT.push({ p: p, s: s0, w: w0 }); });
    /* eletrodutos */
    var trechosFio = [];
    arr(P.condutos).forEach(function (c) {
      var pts = c.pts.map(function (p) { return Pp(p[0], p[2]); }), cam0 = COR_TIPO[c.tipo] || "REF-EL-TETO";
      var simp = [pts[0]]; pts.forEach(function (p) { var u = simp[simp.length - 1]; if (Math.hypot(p[0] - u[0], p[1] - u[1]) > 0.05) simp.push(p); });
      if (simp.length < 2) return;
      if (c.tipo === "calha") {
        var lw = Math.max(1.2, (c.larg || 100) / 1000 * k);
        for (var i = 0; i + 1 < simp.length; i++) { var a = simp[i], b = simp[i + 1], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * lw / 2, ny = (b[0] - a[0]) / d * lw / 2; seg([a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], "REF-CALHA"); seg([a[0] - nx, a[1] - ny], [b[0] - nx, b[1] - ny], "REF-CALHA"); }
        return;
      }
      for (var j = 0; j + 1 < simp.length; j++) seg(simp[j], simp[j + 1], cam0);
      /* o trecho mais longo recebe as marcas de fiação e o diâmetro */
      var best = -1, bl = 0; for (var j2 = 0; j2 + 1 < simp.length; j2++) { var l2 = Math.hypot(simp[j2 + 1][0] - simp[j2][0], simp[j2 + 1][1] - simp[j2][1]); if (l2 > bl) { bl = l2; best = j2; } }
      if (best >= 0) trechosFio.push({ a: simp[best], b: simp[best + 1], L: bl, c: c });
    });
    /* símbolos */
    var simbs = [], rotulos = [];
    arr(P.pontos).forEach(function (p) {
      var q = Pp(p.x, p.z), ang = 0;
      if (p.dir) { var dv = Dv(p.dir[0], p.dir[1]); ang = Math.atan2(dv[1], dv[0]); }
      var r = null;
      if (p.tipo === "luz") r = simLuz(D, q[0], q[1]);
      else if (p.tipo === "arandela") r = simArandela(D, q[0], q[1], ang);
      else if (p.tipo === "tomada") r = simTomada(D, q[0], q[1], ang, p.classe, p.dupla);
      else if (p.tipo === "forca") r = simForca(D, q[0], q[1], ang);
      else if (p.tipo === "int") r = simInterruptor(D, q[0], q[1], ang, p.teclas, p.paralelo);
      else if (p.tipo === "quadro") { r = simQuadro(D, q[0], q[1], p.dir ? ang : 0, 8); }
      else if (p.tipo === "cp") r = simCaixaPassagem(D, q[0], q[1]);
      if (!r) return;
      G.caixa([r.cen[0] - r.r * 0.75, r.cen[1] - r.r * 0.75, r.cen[0] + r.r * 0.75, r.cen[1] + r.r * 0.75], 0.5);
      simbs.push({ p: p, r: r, q: q, ang: ang });
      var lin = [];
      if (p.tipo === "luz" || p.tipo === "arandela") lin = [p.circ || "?", p.cmd || "", fin(p.w) ? p.w + "W" : ""];
      else if (p.tipo === "int") lin = [p.circ ? p.circ : "", p.cmd || ""];
      else if (p.tipo === "forca") lin = [p.circ || "?", fin(p.w) ? p.w + "W" : ""];
      else if (p.tipo === "tomada") lin = [p.circ || "?"].concat(p.tue && fin(p.w) ? [p.w + "W"] : []);
      else if (p.tipo === "quadro") lin = [p.nome || "QD"];
      lin = lin.filter(function (s0) { return s0 !== ""; });
      if (lin.length) rotulos.push({ s: lin, cen: r.cen, rr: r.r, pend: p.tipo !== "quadro" && !p.circ });
    });
    /* fiação nos trechos: as marcas no trecho mais longo de cada eletroduto, no ponto do trecho
       onde menos esbarram em símbolo e texto (⚠ antes eram postas no meio às cegas e o número do
       circuito caía em cima do rótulo da luminária: 16 sobreposições na casa de teste) */
    var semFio = 0, dnJobs = [];
    /* dois condutos no mesmo traçado (o QiBuilder às vezes repete o trecho) = um rótulo só, fiação somada */
    var vistoT = {}; trechosFio = trechosFio.filter(function (t) {
      var r = function (v) { return Math.round(v * 2) / 2; }, k1 = [r(t.a[0]), r(t.a[1]), r(t.b[0]), r(t.b[1])].join(","), k2 = [r(t.b[0]), r(t.b[1]), r(t.a[0]), r(t.a[1])].join(","), o = vistoT[k1] || vistoT[k2];
      if (!o) { vistoT[k1] = t; return true; }
      var tem = {}; arr(o.c.fio).forEach(function (f) { tem[f.q + "|" + f.c] = 1; }); o.c = { dn: Math.max(o.c.dn || 0, t.c.dn || 0) || o.c.dn, material: o.c.material, fio: arr(o.c.fio).concat(arr(t.c.fio).filter(function (f) { return !tem[f.q + "|" + f.c]; })) };
      return false;
    });
    trechosFio.sort(function (x, y) { return arr(y.c.fio).length - arr(x.c.fio).length; });
    trechosFio.forEach(function (t) {
      var fio = arr(t.c.fio); var dnTxt = fogePadrao(t.c, PQ) ? cotaDn(t.c) : "";
      if (!fio.length && !dnTxt) return;
      var ux = (t.b[0] - t.a[0]) / t.L, uy = (t.b[1] - t.a[1]) / t.L;
      if (ux < -1e-6 || (Math.abs(ux) < 1e-6 && uy < 0)) { ux = -ux; uy = -uy; var tmp = t.a; t.a = t.b; t.b = tmp; }
      var need = 0; fio.forEach(function (f) { need += ((f.N || 0) + (f.F || 0) + (f.T || 0) + (f.R || 0) - 1) * 0.75 + 1.3; });
      var wDn = dnTxt ? A0.largTexto(dnTxt, TMIN) + 1.5 : 0;
      if (t.L < 6) { if (fio.length) semFio++; return; }
      var tot = Math.min(t.L - 5, need + wDn), nx = uy, ny = -ux; if (ny > 0 || (Math.abs(ny) < 1e-9 && nx < 0)) { nx = -nx; ny = -ny; }
      function caixaDe(s1, l1) {
        var xs = [], ys = [], o = 4.6;   /* nº do circuito a 2 mm fica até ~4 mm do eixo */ [[s1, o], [s1, -o], [s1 + l1, o], [s1 + l1, -o]].forEach(function (q) { xs.push(t.a[0] + ux * q[0] + nx * q[1]); ys.push(t.a[1] + uy * q[0] + ny * q[1]); });
        return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
      }
      var s0 = Math.max(2.5, (t.L - tot) / 2), bc = 1e18;
      for (var sc = 2.5; sc <= Math.max(2.5, t.L - tot - 2.5) + 1e-6; sc += 0.5) { var cs = G.custo(caixaDe(sc, tot)) + Math.abs(sc - (t.L - tot) / 2) * 0.05; if (cs < bc) { bc = cs; s0 = sc; } }
      /* ⚠ sem lugar livre em nenhum ponto do trecho (eletrodutos paralelos colados): as marcas não entram
         aqui — vão para o aviso "trecho curto" e o quadro de cargas manda. Encavalar número de circuito
         em cima de outro é pior que não marcar (lê-se o circuito errado). */
      if (bc >= 1000 && fio.length) { semFio++; fio = []; }
      var px = t.a[0] + ux * s0, py = t.a[1] + uy * s0;
      var r0 = desenhaFios(D, A0, px, py, ux, uy, fio, t.L - 5, 1.25);
      if (r0.grupos < fio.length) semFio++;
      G.caixa(caixaDe(s0 - 1.5, r0.usado + 3), 1);
      if (dnTxt) dnJobs.push(function () {
        /* o diâmetro vai logo depois das marcas, do lado do eletroduto que estiver livre (o outro lado,
           ou mais adiante no trecho, quando o vizinho paralelo já tem texto ali) */
        var aR = Math.atan2(uy, ux) * 180 / Math.PI, wd = wDn - 1.5, opc = [];
        var sas = [r0.usado + 1.5, r0.usado + 4, 0.5 - wd - 1.5]; for (var sq = 0.5; sq + wd < t.L - 0.5; sq += 1.0) sas.push(sq - s0);
        sas.forEach(function (sa) { [-1, 1].forEach(function (lado) {
          var s1 = s0 + sa; if (s1 < 0.5 || s1 + wd > t.L - 0.5) return;
          var c1 = [t.a[0] + ux * s1 + nx * lado * 1.8, t.a[1] + uy * s1 + ny * lado * 1.8], c2 = [c1[0] + ux * wd, c1[1] + uy * wd];
          var bx = [Math.min(c1[0], c2[0]) - Math.abs(nx) * 1.2 - 0.2, Math.min(c1[1], c2[1]) - Math.abs(ny) * 1.2 - 0.2, Math.max(c1[0], c2[0]) + Math.abs(nx) * 1.2 + 0.2, Math.max(c1[1], c2[1]) + Math.abs(ny) * 1.2 + 0.2];
          opc.push({ c: c1, bx: bx, cs: G.custo(bx) + Math.abs(sa) * 0.02 });
        }); });
        opc.sort(function (p1, p2) { return p1.cs - p2.cs; });
        if (opc.length && opc[0].cs < 1000) { T(D, opc[0].c[0], opc[0].c[1], dnTxt, TMIN, { rot: aR, meio: true }); G.caixa(opc[0].bx, 1); return; }
        /* trecho apertado: o diâmetro sai por uma chamada até o lugar livre mais perto */
        var am = [t.a[0] + ux * t.L / 2, t.a[1] + uy * t.L / 2], wl = A0.largTexto(dnTxt, TMIN), melhor = null, mc = 1e18;
        for (var rr = 4; rr <= 22 && !(melhor && mc < 1000); rr += 2) for (var ka = 0; ka < 16; ka++) {
          var tt = ka * Math.PI / 8, ex = am[0] + Math.cos(tt) * rr, ey = am[1] + Math.sin(tt) * rr, bx2 = [ex - 0.3, ey - 2.0, ex + wl + 0.3, ey + 0.6], c2 = G.custo(bx2) + rr * 0.5;
          if (c2 < mc) { mc = c2; melhor = { x: ex, y: ey, bx: bx2 }; }
        }
        if (melhor) { L(D, am[0], am[1], melhor.x, melhor.y + 0.3, "REF-TAB"); T(D, melhor.x, melhor.y, dnTxt, TMIN); G.caixa(melhor.bx, 1); }
      });
    });
    /* os diâmetros entram depois de TODAS as marcas: a marca só cabe no próprio trecho, o Ø tem mais lugar */
    dnJobs.forEach(function (fn) { fn(); });
    /* nomes dos ambientes: perto do centro, no lugar livre (cinza, como a referência) */
    ambT.forEach(function (a) {
      var best = null, bc = 1e18, hA = 3.0;
      for (var rad = 0; rad <= 14; rad += 1.5) for (var k2 = 0; k2 < (rad ? 12 : 1); k2++) {
        var t2 = k2 * Math.PI / 6, cx = a.p[0] + Math.cos(t2) * rad, cy = a.p[1] + Math.sin(t2) * rad, bx = [cx - a.w / 2, cy - hA * 0.85, cx + a.w / 2, cy + hA * 0.3], cs = G.custo(bx) + rad * 0.4;
        if (cs < bc) { bc = cs; best = [cx, cy, bx]; }
      }
      T(D, best[0], best[1], a.s, hA, { al: "C", cor: "#8c8c8c" }); G.caixa(best[2], 1);
    });
    /* rótulos: o lugar livre mais perto (sem cobrir texto; o mínimo de traço cortado) */
    var semLugar = 0;
    rotulos.forEach(function (rl) {
      var hT = TMIN, wT = Math.max.apply(null, rl.s.map(function (s0) { return A0.largTexto(s0, hT); })), hB = rl.s.length * hT * 1.2, best = null, bc = 1e18;
      for (var rad = rl.rr + 1.0; rad <= rl.rr + 16; rad += 1.2) {
        for (var a = 0; a < 16; a++) {
          var t = a * Math.PI / 8, cx = rl.cen[0] + Math.cos(t) * (rad + wT / 2 * Math.abs(Math.cos(t))), cy = rl.cen[1] + Math.sin(t) * (rad + hB / 2 * Math.abs(Math.sin(t)));
          var bx = [cx - wT / 2, cy - hB / 2, cx + wT / 2, cy + hB / 2], cst = G.custo(bx) + rad * 0.6;
          if (bx[0] < reg.x || bx[2] > reg.x + reg.w || bx[1] < reg.y || bx[3] > reg.y + reg.h) cst += 1e6;
          if (cst < bc) { bc = cst; best = bx; }
        }
        if (bc < 1000 && best) break;
      }
      if (!best || bc >= 1e6) { semLugar++; return; }
      rl.s.forEach(function (s0, j) { T(D, (best[0] + best[2]) / 2, best[1] + hT * 0.95 + j * hT * 1.2, s0, hT, { al: "C", cor: rl.pend && j === 0 ? VERM : undefined }); });
      G.caixa(best, 1);
    });
    if (semLugar) avisos.push(semLugar + " rótulo(s) sem lugar livre na planta " + P.nome);
    if (semFio) avisos.push(semFio + " trecho(s) sem lugar livre ou curto(s) demais para todas as marcas de fiação na planta " + P.nome + " (ver o quadro de cargas)");
    return { esc: es, rot: rot, w: ww, h: hh, x: ox, y: oy, avisos: avisos, simbolos: simbs.length, rotulos: rotulos.length - semLugar };
  }

  /* tabela de penas de plotagem (a "Cor / Plotar" da referência) */
  function tabelaPenas(D, A0, x, y, medir) {
    var lin = [["Paredes (arquitetura)", "REF-ARQ"], ["Eletroduto no forro/laje", "REF-EL-TETO"], ["Eletroduto na parede", "REF-EL-DIRETA"], ["Eletroduto no piso", "REF-EL-PISO"], ["Tomadas / força", "REF-TOM"], ["Interruptores", "REF-INT"], ["Pontos de luz", "REF-LUM"], ["Fiação", "REF-FIO"], ["Barramento (unifilar)", "REF-BARRA"]];
    var wP = 82, rP = 4.4;
    if (medir) return { w: wP, h: 7 + (lin.length + 1) * rP + 2 };
    T(D, x, y + 3, "PENAS DE PLOTAGEM", 2.5, { peso: 0.2 }); var yy = y + 5;
    R(D, x, yy, wP, rP, "REF-TAB"); T(D, x + 1, yy + 3.1, "Elemento", TMIN); T(D, x + 52, yy + 3.1, "Cor", TMIN); T(D, x + 64, yy + 3.1, "Pena (mm)", TMIN); yy += rP;
    lin.forEach(function (l0) { var c = CAM[l0[1]]; R(D, x, yy, wP, rP, "REF-TAB"); T(D, x + 1, yy + 3.1, l0[0], TMIN); CH(D, [[x + 52, yy + 1], [x + 60, yy + 1], [x + 60, yy + 3.4], [x + 52, yy + 3.4]], c[1]); T(D, x + 66, yy + 3.1, br(c[0], 2), TMIN); yy += rP; });
    return { w: wP, h: yy - y };
  }
  function tituloVista(D, x, y, s, esc) { T(D, x, y, s, 4.2, { peso: 0.25 }); var w = AP().largTexto(s, 4.2); L(D, x, y + 1.4, x + w, y + 1.4, "REF-TAB-F"); if (esc) T(D, x + 1, y + 5.4, esc, 2.4); }

  /* ============================================================ GERAR */
  function gerar(PQ, opcoes) {
    opcoes = opcoes || {};
    var P = PR(), A = AP(), avisos = [].concat(arr(PQ && PQ.avisos));
    if (!P || !A || !EP()) return { ok: false, folhas: [], avisos: ["Motores de prancha não carregados."] };
    if (!PQ || !PQ.ok || !arr(PQ.quadros).length) return { ok: false, folhas: [], avisos: ["Sem quadro/circuitos para a prancha."] };
    var E = estilo(), formato = P.FORMATOS && P.FORMATOS[opcoes.formato] ? opcoes.formato : "A1", geo = P.geometria(formato, "paisagem", "RA");
    var ar = geo.area, col = geo.coluna, car = geo.carimbo, codigo = txt(opcoes.codigo).trim() || "ELE", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje();
    var feitas = [];
    function nova(id, titulo) { var D = new A.Desenho(E, []), f = { id: id, titulo: titulo, D: D, escala: "INDICADA", conteudo: [] }; feitas.push(f); colunaDireita(f); return f; }
    /* coluna da direita: legenda de instalações, notas diversas, legenda da fiação (em toda folha, como a referência) */
    function colunaDireita(f) {
      var D = f.D, x = col.x + 2, W = col.w - 4, y = legendaInstalacoes(D, A, x, col.y + 2, W) + 2;
      CH(D, [[x, y], [x + W, y], [x + W, y + 6], [x, y + 6]], "#bdbdbd"); R(D, x, y, W, 6, "REF-TAB-F"); T(D, x + 2, y + 4.4, "NOTAS DIVERSAS", 2.6, { peso: 0.2 }); y += 7;
      var y0 = y; notasDiversas(PQ).forEach(function (s0) { A.quebrar(s0, TMIN, W - 6).forEach(function (q, j) { if (!j) T(D, x + 1.5, y + 2.0, "*", TMIN); T(D, x + 4.5, y + 2.0, q, TMIN); y += 2.9; }); y += 0.7; });
      R(D, x, y0 - 1, W, y - y0 + 1, "REF-TAB-F"); y += 2;
      var hF = legendaFiacao(D, A, x, y, W, PQ, true);
      if (y + hF < car.y - 2) legendaFiacao(D, A, x, y, W, PQ); else avisos.push("Legenda da fiação não coube na coluna.");
    }
    /* folha 1: quadros de cargas, notas + unifilar, detalhes; planta onde couber; o que não couber vai para as folhas seguintes */
    var yEsq1 = 0, yTab0 = 0, Q0 = PQ.quadros, f = nova("projeto-eletrico", "PROJETO ELÉTRICO"), y = ar.y + 3, D = f.D;
    var dQ = detalheQuadro(D, A, 0, 0, Q0[0], true), xDet = ar.x + ar.w - dQ.w - 2;
    /* quadro de cargas largo demais (QD com muitas potências): o detalhe do quadro desce para a coluna dos detalhes */
    var detTopo = quadroCargas(null, A, 0, 0, Q0[0], true).w <= xDet - ar.x - 40;   /* 40: os rótulos do detalhe saem à esquerda da caixa */
    var cursor = { f: f, y: y };
    function garante(h) { if (cursor.y + h > ar.y + ar.h - 3) { cursor.f = nova("diagramas-" + (feitas.length + 1), "QUADROS DE CARGAS E DIAGRAMAS"); cursor.y = ar.y + 3; } return cursor.f.D; }
    /* ⚠ ARRANJO DE PLANTA GRANDE (correção de 17/12/2026): no arranjo comum a planta fica com a faixa que sobra embaixo do unifilar
     * e, numa casa pequena, sai a 1:50 ocupando ~1/4 da folha, com branco dos dois lados. Aqui a coluna da esquerda fica só com o
     * quadro de cargas, o unifilar (sem a legenda) e a planta; notas, legenda do unifilar, detalhes e penas descem na coluna da
     * direita. Só é usado quando dá ESCALA MAIOR que o arranjo comum e tudo cabe na coluna; senão segue o arranjo comum. */
    var Pv0 = arr(PQ.pavimentos)[0], usouB = null;
    if (Q0.length === 1 && arr(PQ.pavimentos).length === 1 && detTopo && Pv0) (function () {
      var Qb = Q0[0], mqB = quadroCargas(null, A, 0, 0, Qb, true), wUB = Math.min(ar.w - 70 - 160, 400), xR = ar.x + ar.w - 152, wR = 150;
      if (ar.x + 2 + wUB > xDet - 42) return;
      var hUB = unifilar(null, A, 0, 0, wUB, Qb, true, true).h, yUB = ar.y + 3 + mqB.h + 6, yPB = yUB + hUB + 4;
      var regB = { x: ar.x + 2, y: yPB, w: xR - ar.x - 8, h: ar.y + ar.h - 4 - yPB - 12 }, chB = regB.h > 60 ? escolheEscala(Pv0, regB.w - 6, regB.h - 4) : null;
      var hNs = blocoNotas(null, A, 0, 0, 60, "NOTAS:", notasGerais(PQ), TMIN, true), yS = yUB + Math.max(hNs, unifilar(null, A, 0, 0, wUB, Qb, true).h) + 6;
      var regS = { w: ar.w - 92, h: ar.y + ar.h - 4 - yS - 12 }, chS = regS.h > 60 ? escolheEscala(Pv0, regS.w - 6, regS.h - 4) : null;
      if (!chB || chB.esc > 100 || (chS && chB.esc >= chS.esc)) return;
      var dp = detalhePolarizacao(null, A, 0, 0, true), dc = detalheCaixaPassagem(null, A, 0, 0, true), tp = tabelaPenas(null, A, 0, 0, true);
      var hN = blocoNotas(null, A, 0, 0, wR - 2, "NOTAS:", notasGerais(PQ), TMIN, true), hL = legendaUnifilar(null, A, 0, 0, wR - 14, Qb, true);
      var y0 = ar.y + 2 + dQ.h + 4;
      if (y0 + dp.h + 6 + dc.h + 6 + hN + 4 + hL + 6 + tp.h > ar.y + ar.h - 2) return;
      var Dd = f.D, r1 = quadroCargas(Dd, A, ar.x + 2, ar.y + 3, Qb);
      detalheQuadro(Dd, A, xDet, ar.y + 2, Qb);
      unifilar(Dd, A, ar.x + 2, yUB, wUB, Qb, false, true);
      var yy = y0; detalhePolarizacao(Dd, A, xR + 30, yy, false, tensaoFase(PQ)); yy += dp.h + 6;
      detalheCaixaPassagem(Dd, A, xR, yy); yy += dc.h + 6;
      yy += blocoNotas(Dd, A, xR + 1, yy, wR - 2, "NOTAS:", notasGerais(PQ), TMIN) + 4;
      yy += legendaUnifilar(Dd, A, xR + 3, yy + 2, wR - 14, Qb) + 6;
      tabelaPenas(Dd, A, xR + 1, Math.max(yy, ar.y + ar.h - tp.h - 2));
      usouB = { reg: regB, ch: chB, padrao: chS ? chS.esc : null }; cursor.y = ar.y + ar.h;
      if (r1 && r1.y > yUB) avisos.push("Arranjo de planta grande: quadro de cargas maior que o previsto.");
    })();
    if (!usouB) Q0.forEach(function (Q, iq) {
      var mq = quadroCargas(null, A, 0, 0, Q, true), wMax = (iq === 0 ? xDet - ar.x - 6 : ar.w - 6);
      if (mq.w > wMax) avisos.push("Quadro de cargas do " + Q.nome + " mais largo que o espaço (" + Math.round(mq.w) + " mm): colunas de potência agrupadas.");
      var D1 = garante(mq.h), r1 = quadroCargas(D1, A, ar.x + 2, cursor.y, Q);
      if (iq === 0 && detTopo) { detalheQuadro(cursor.f.D, A, xDet, ar.y + 2, Q); }
      if (iq === 0) yTab0 = r1.y;
      cursor.y = r1.y + 6;
      var wU = Math.min(ar.w - 70 - 160, 400), mu = unifilar(null, A, 0, 0, wU, Q, true), D2 = garante(mu.h), xU = ar.x + 66;
      var hN = blocoNotas(D2, A, ar.x + 2, cursor.y, 60, "NOTAS:", notasGerais(PQ), TMIN);
      var ru = unifilar(D2, A, xU, cursor.y, wU, Q);
      cursor.y += Math.max(hN, ru.h) + 6;
      if (cursor.f === feitas[0]) yEsq1 = cursor.y;
    });
    /* detalhes de polarização e caixa de passagem (à direita do unifilar na 1ª folha, como a referência) */
    var fd = feitas[0];
    if (!usouB) (function () {
    var yD = detTopo ? ar.y + 2 + dQ.h + 4 : yTab0 + 10, xD = ar.x + ar.w - 152, hQd = detTopo ? 0 : dQ.h + 6;
    var dp = detalhePolarizacao(null, A, 0, 0, true), dc = detalheCaixaPassagem(null, A, 0, 0, true);
    if (yD + hQd + dp.h + dc.h + 8 < ar.y + ar.h - 4 && xD > ar.x + 66 + 200 && (detTopo || feitas.length === 1)) {
      if (!detTopo) detalheQuadro(fd.D, A, ar.x + ar.w - dQ.w - 2, yD, Q0[0]);
      detalhePolarizacao(fd.D, A, xD + 30, yD + hQd, false, tensaoFase(PQ)); detalheCaixaPassagem(fd.D, A, xD, yD + hQd + dp.h + 6);
    } else {
      var D3 = garante(Math.max(dc.h, dQ.h) + dp.h + 14), y3 = cursor.y;
      if (!detTopo) { detalheQuadro(D3, A, ar.x + 4, y3, Q0[0]); }
      var x3 = detTopo ? ar.x + 4 : ar.x + dQ.w + 14;
      detalhePolarizacao(D3, A, x3, y3, false, tensaoFase(PQ)); detalheCaixaPassagem(D3, A, x3 + 100, y3); cursor.y += Math.max(dp.h, dc.h, detTopo ? 0 : dQ.h) + 8;
    }
    /* tabela de penas (canto inferior esquerdo da 1ª folha) */
    /* tabela de penas no canto inferior esquerdo da 1ª folha, se o canto estiver livre; senão vai para onde houver lugar */
    var tp = tabelaPenas(null, A, 0, 0, true), penasF1 = yEsq1 + 4 < ar.y + ar.h - tp.h - 2;
    if (penasF1) tabelaPenas(fd.D, A, ar.x + 2, ar.y + ar.h - tp.h - 2);
    else { var Dp = garante(tp.h + 4); tabelaPenas(Dp, A, ar.x + 2, cursor.y); cursor.y += tp.h + 4; }
    })();
    /* plantas: na faixa que sobra da folha atual quando cabem; senão, uma folha por pavimento */
    arr(PQ.pavimentos).forEach(function (Pv, ip) {
      var livreH = ar.y + ar.h - 4 - cursor.y - 12, reg = { x: ar.x + 88, y: cursor.y + 2, w: ar.w - 92, h: livreH }, ch0 = livreH > 60 ? escolheEscala(Pv, reg.w - 6, reg.h - 4) : null;
      if (usouB && ip === 0) { reg = usouB.reg; ch0 = usouB.ch; cursor = { f: feitas[0], y: reg.y }; }
      else if (!ch0 || ch0.esc > 100) {
        var fp = nova("planta-" + (ip + 1), "PLANTA BAIXA - PONTOS ELÉTRICOS - " + txt(Pv.nome).toUpperCase()); cursor = { f: fp, y: ar.y + 3 };
        reg = { x: ar.x + 4, y: ar.y + 4, w: ar.w - 8, h: ar.h - 22 }; ch0 = escolheEscala(Pv, reg.w - 6, reg.h - 4);
        if (!ch0) { avisos.push("Planta " + Pv.nome + ": não cabe nem a 1:250."); return; }
      }
      var rp = planta(cursor.f.D, A, Pv, reg, { esc: ch0.esc, rot: ch0.rot }, PQ);
      avisos = avisos.concat(arr(rp.avisos));
      /* título logo abaixo do desenho (e não no pé da região, longe da planta centralizada) */
      tituloVista(cursor.f.D, fin(rp.x) ? rp.x : reg.x + 2, fin(rp.y) ? Math.min(rp.y + rp.h + 8, reg.y + reg.h + 4) : reg.y + reg.h + 4, "Planta Baixa - Pontos Elétricos - " + txt(Pv.nome), "1 : " + ch0.esc + (ch0.rot ? " (planta girada 90°: o norte do modelo aponta para a esquerda)" : ""));
      cursor.f.escala = "1:" + ch0.esc; cursor.y = reg.y + reg.h + 12;
      /* a folha diz o que tem: a planta que entrou numa folha de diagramas muda o título dela */
      if (/^QUADROS DE CARGAS E DIAGRAMAS$/.test(cursor.f.titulo)) cursor.f.titulo = "QUADROS, DIAGRAMAS E PLANTA BAIXA - " + txt(Pv.nome).toUpperCase();
    });
    /* carimbo e moldura */
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, revNum = rev.replace(/^R/i, "") || "00";
    var pr = P.normalizar({ id: "eleprancharef", nome: "Projeto elétrico", formato: formato, orientacao: "paisagem", origem: "ele",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional),
        obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario), contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data,
        revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", data]] },
      folhas: feitas.map(function (fl, i) { return { id: fl.id, n: i + 1, conteudo: fl.titulo, escala: fl.escala, numero: codigo + " " + rev }; }) });
    var verif = { folhas: [], sobreposicoes: 0 }, nP = feitas.length;
    var folhas = feitas.map(function (fl, i) {
      var Dd = fl.D, prf = pr.folhas[i], W = geo.papel.w, Hp = geo.papel.h, M = geo.moldura, Fd = new A.Desenho(E, null);
      R(Fd, M.x, M.y, M.w, M.h, "ELE-MOLDURA"); L(Fd, col.x, col.y, col.x, car.y, "ELE-MOLDURA");
      A.carimbo(Fd, pr, prf, geo, empObj, opcoes.logo || null, dois(i + 1) + "/" + dois(nP));
      var numero = codigo + "-" + dois(i + 1);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(Hp) + 'mm" viewBox="0 0 ' + n(W) + " " + n(Hp) + '" font-family="' + FONTE + '" data-folha="' + esc(fl.id) + '" data-numero="' + esc(numero) + '" data-modelo="referencia">' +
        "<title>" + esc(numero + " - " + fl.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(Hp) + '" fill="#fff"/>' +
        '<g data-corpo="1">' + Dd.svg() + '</g><g data-folha-moldura="1">' + Fd.svg() + "</g></svg>";
      var cx = Dd.caixas || [], pares = A.sobreposicoes(cx);
      verif.folhas.push({ numero: numero, textos: cx.length, sobreposicoes: pares.length, pares: pares }); verif.sobreposicoes += pares.length;
      if (pares.length) avisos.push("Folha " + numero + ": " + pares.length + " par(es) de textos sobrepostos (ex.: " + pares.slice(0, 3).map(function (q) { return q[0] + " x " + q[1]; }).join("; ") + ").");
      if (/NaN|undefined/.test(svg)) avisos.push("Folha " + numero + ": há valor inválido (NaN/undefined) no desenho.");
      return { id: fl.id, rotulo: dois(i + 1), numero: numero, titulo: fl.titulo, formato: formato, escala: fl.escala, svg: svg, caixasTexto: cx };
    });
    return { ok: true, folhas: folhas, avisos: avisos, verificacao: verif, modelo: "referencia" };
  }

  var ElePranchaRef = { VERSAO: 1, gerar: gerar, deAnalise: deAnalise, deQiBuilder: deQiBuilder, tipoConduto: tipoConduto, classe: classe, potCols: potCols, ITENS_LEG: ITENS_LEG, CAM: CAM, COR: COR, _escolheEscala: escolheEscala, _Grade: Grade, _alinhamentoArq: alinhamentoArq, _cabe: cabe, _padroes: padroes, _fogePadrao: fogePadrao, _cotaDn: cotaDn, _tensaoFase: tensaoFase };
  global.ElePranchaRef = ElePranchaRef;
  if (typeof module !== "undefined" && module.exports) module.exports = ElePranchaRef;
})(typeof window !== "undefined" ? window : this);
