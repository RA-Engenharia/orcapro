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
 *   - o CARIMBO (o da conta quando houver — Prancha.carimboConta —, senão o RA). A tabela de penas é controle interno e não sai na folha.
 * O padrão visual (cores, letras, a tabela única e o quadro montado) está em docs/eletrica/PADRAO-PRANCHA-ELETRICA.md (pedido 244).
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
 *
 * PLANTA EM PRIMITIVAS (18/12/2026, pente fino) — a MESMA planta na prancha e na vista "Planta elétrica" do BIM:
 *   ElePranchaRef.plantaPrimitivas(Z, { pav, escala, estado, camadas: { eletrodutos, fiacao, textos, ambientes, simbolos, arquitetura } })
 *   → { ok, versao: 1, unidade: "m", escala, pav, itens: [...], caixa: { x0, z0, x1, z1 }, contagem: { <camada>: n }, avisos }
 *   Coordenadas do MODELO (metros, x e z da cena; z cresce para baixo no papel), sem folha. Cada item:
 *     { tipo: "linha", camada, cam, pts: [[x, z], ...], fechado, cor, peso, traco }   — reta ou polilinha
 *     { tipo: "arco",  camada, cam, pts: [[x, z], ...], cor, peso, traco }            — ligação em arco (Bézier quadrática amostrada)
 *     { tipo: "circulo", camada, cam, c: [x, z], r, cor, peso, traco, cheio }
 *     { tipo: "poligono", camada, cam, pts: [[x, z], ...], cor }                     — preenchido, sem traço
 *     { tipo: "texto", camada, cam, x, z, texto, altura, rot, al, cor }              — (x, z) na LINHA DE BASE; altura em metros;
 *                                                                                      rot em graus (horário no papel); al E/C/D
 *   peso e traço em mm de PAPEL (a pena não muda com a escala); r e altura em metros do modelo (dependem da escala pedida — o texto
 *   de 2 mm a 1:50 mede 0,10 m). camada: arquitetura | eletrodutos | simbolos | fiacao | ambientes | textos; cam = a camada do
 *   desenho (ELE-*, a mesma do PDF/DXF). camadas.<nome> === false tira a camada; sem `camadas`, todas.
 *   O desenho é o da planta APROVADA (js/elepranchas.js plantaRef): ligação ponto a ponto em arco, chamada horizontal com as marcas
 *   coloridas de cada condutor e o número do circuito, símbolo na face da parede, rótulo com circuito, letra e potência, bloco do
 *   ambiente (área, perímetro, TUGs mínimas, potência de iluminação) e as paredes como na planta de layout da arquitetura.
 *   A prancha (gerar) desenha a planta A PARTIR destas primitivas: vista e prancha são a mesma coisa.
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
  /* ⚠ 28/12/2026: a RomanS da casa é serifada onde está instalada e a folha saía com duas letras (a dela e o Arial do carimbo). Aqui é a
     do carimbo em tudo (a medida de "cabe/não cabe" do js/acopranchas.js vale para as duas). O negrito é só onde a folha pede (peso > 0):
     senão o padrão da RomanS (engrossar tudo) deixava o corpo do texto em negrito no Arial */
  var FONTE = "Arial, Helvetica, sans-serif";
  function letraFolha(D) { var t = D.texto; D.texto = function (x, y, s0, h, o) { var q = {}, k; for (k in o || {}) q[k] = o[k]; if (q.peso == null) q.peso = 0; return t.call(this, x, y, s0, h, q); }; return D; }
  var VERM = "#c00000";

  /* ------------------------------------------------------------ CORES E PENAS (as da referência, um pouco mais fortes: "visibilidade melhor") */
  var COR = { tom: "#1479b8", int: "#14903e", intClaro: "#7fd36b", lumA: "#1d9db3", lumB: "#e0901f", quadro: "#222222", texto: "#111111",
    arq: "#a7a7a7", teto: "#4a4a4a", direta: "#e8735a", alta: "#1f3fe0", media: "#2a9d3c", baixa: "#d9529b", piso: "#c98a2e", calha: "#8a7f1f",
    fio: "#1a1a1a", barra: "#1f2328", qgbt: "#b8bec6", rede: "#1e63c4", pe: "#1f8a3b" };
  var CAM = {
    "REF-ARQ": [0.18, COR.arq], "REF-ARQ-MOV": [0.12, COR.arq], "REF-ARQ-PAR": [0.35, "#4d4d4d"], "REF-ARQ-VAO": [0.13, COR.arq], "REF-EL-TETO": [0.3, COR.teto], "REF-EL-DIRETA": [0.3, COR.direta], "REF-EL-ALTA": [0.3, COR.alta],
    "REF-EL-MEDIA": [0.3, COR.media], "REF-EL-BAIXA": [0.3, COR.baixa], "REF-EL-PISO": [0.3, COR.piso, "2 1.2"], "REF-CALHA": [0.3, COR.calha], "REF-CORDOALHA": [0.3, COR.pe, "1.2 0.8"],
    "REF-TOM": [0.25, COR.tom], "REF-INT": [0.25, COR.int], "REF-LUM": [0.25, COR.lumA], "REF-LUM2": [0.25, COR.lumB], "REF-QD": [0.3, COR.quadro], "REF-FIO": [0.2, COR.fio],
    "REF-TAB": [0.2, "#000"], "REF-TAB-F": [0.35, "#000"], "REF-UNI": [0.25, "#1f2328"], "REF-BARRA": [0.9, COR.barra], "REF-BARRA-N": [0.35, "#1e63c4"], "REF-BARRA-PE": [0.35, "#1f8a3b"], "REF-QGBT": [0.25, COR.qgbt, "3 1.5"], "REF-REDE": [0.35, COR.rede],
    "REF-FIO-F": [0.25, "#c62828"], "REF-FIO-N": [0.25, "#1e63c4"], "REF-FIO-PE": [0.25, "#1f8a3b"],
    "REF-PE": [0.25, COR.pe], "REF-DET": [0.25, "#000"], "REF-DET-F": [0.13, "#555"], "REF-COTA": [0.13, "#1f3fe0"], "REF-HACH": [0.1, "#888"], "REF-DET-MAG": [0.25, "#1e63c4"], "REF-DET-CIANO": [0.25, "#6b7280"]
  };
  /* ⚠ as penas vêm de UMA fonte (ElePranchas.PENAS, js/elepranchas.js): a tabela, a planta e a legenda leem a mesma cor e a mesma pena */
  (function () { arr(EP() && EP().PENAS).forEach(function (q) { if (q.ref && CAM[q.ref]) { CAM[q.ref][0] = q.mm; CAM[q.ref][1] = q.cor; if (q.dash) CAM[q.ref][2] = q.dash; } }); })();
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
  function marca(D, px, py, ux, uy, tipo, h, cam) {
    h = h || 1.6; cam = cam || "REF-FIO"; var nx = uy, ny = -ux; if (ny > 0 || (Math.abs(ny) < 1e-9 && nx < 0)) { nx = -nx; ny = -ny; }   /* "cima" do papel */
    if (tipo === "R" || tipo === "T") L(D, px, py, px + nx * h, py + ny * h, cam);   /* retorno e terra param na linha */
    if (tipo === "R") return;
    if (tipo !== "T") L(D, px - nx * h * 0.75, py - ny * h * 0.75, px + nx * h, py + ny * h, cam);
    if (tipo === "T") L(D, px + nx * h - ux * 0.6, py + ny * h - uy * 0.6, px + nx * h + ux * 0.6, py + ny * h + uy * 0.6, cam);
    if (tipo === "N") L(D, px + nx * h, py + ny * h, px + nx * h - ny * 1.0, py + ny * h + nx * 1.0, cam);   /* pé no alto, virado para a direita (pedido 244) */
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
  /* nota interna de critério entre parênteses ("Geladeira (ponto dedicado — decisão RA)") não vai para a folha; o projeto já gravado traz o nome antigo, por isso a limpeza é na saída */
  function nomeImpresso(n) { return txt(n).replace(/\s*\([^)]*(ponto dedicado|decisão RA)[^)]*\)/gi, ""); }
  function deAnalise(Z, op) {
    op = op || {};
    if (!Z || !Z.ok) return { ok: false, motivo: "sem análise de circuitos" };
    var Tb = TB(), byPt = {}; arr(Z.pontos).forEach(function (p) { byPt[p.id] = p; });
    var cf = {}; try { var EPx = EP(); cf = EPx && EPx._cargaFases ? EPx._cargaFases(Z) : {}; } catch (e) { cf = {}; }
    var vaInt = {}; try { vaInt = EP() && EP().vaInteiro ? EP().vaInteiro(Z) : {}; } catch (e0) { vaInt = {}; }
    var dvAlim = Z.alimentador && fin(Z.alimentador.dv) ? Z.alimentador.dv : null;
    var drDe = {}; arr(Z.drs).forEach(function (g) { arr(g.circuitos).forEach(function (cid) { drDe[cid] = g.id; }); });
    var circs = arr(Z.circuitos).map(function (ci) {
      var d = ci.dim || {}, luz = {}, tom = {}, wTot = 0;
      arr(ci.pontos).forEach(function (pid) {
        var p = byPt[pid]; if (!p) return; var w = fin(p.w) ? Math.round(p.w) : (fin(p.va) ? Math.round(p.va) : 0);
        if (p.kind === "luz") { var vk = vaInt[p.id] != null ? vaInt[p.id] : w; luz[vk] = (luz[vk] || 0) + 1; } else if (p.kind === "tug" || p.kind === "tue") tom[w] = (tom[w] || 0) + 1;
        wTot += fin(p.w) ? p.w : 0;
      });
      var va = fin(d.va) ? d.va : null, fp = va && wTot ? Math.min(1, wTot / va) : null, fa = fasesTxt(ci.fases), V = ci.tensao || d.V;
      var pf = {}, iff = {};
      if (va != null && fa) { var nf = fa.length, wq = (wTot || va) / nf; fa.split("").forEach(function (k) { pf[k] = wq; iff[k] = fin(d.ib) ? d.ib : va / (V || 127); }); }
      var pend = []; if (!d.ok) pend.push("dimensionamento não fechado" + (arr(d.motivos).length ? ": " + d.motivos.join("; ") : ""));
      return { id: txt(ci.id).replace(/^C/, ""), desc: nomeImpresso(ci.nome), esquema: (fa.length > 1 ? fa.length + "F" : "F+N") + "+T", tensao: V, luz: luz, tom: tom, va: va, w: wTot || null,
        fases: fa, potFase: pf, iFase: iff, fp: fp, secao: d.secao, pe: d.pe, disj: d.In, polos: ci.polos || fa.length || 1, curva: "C", icc: null, dv: fin(d.dv) ? d.dv + (dvAlim || 0) : null,
        dvParcial: fin(d.dv) ? d.dv : null, dr: drDe[ci.id] || null, cabo: "Unipolar - PVC (70°C)", tipo: ci.tipo, pend: pend };
    });
    var dm = Z.demanda || {}, ent = dm.entrada || {}, fs = (Z.fases && Z.fases.fases) || ["A", "B", "C"];
    var Q = { nome: "QGBT", ambiente: Z.quadro && Z.quadro.ambNome || "", fases: fs, circuitos: circs,
      geral: { In: Z.geral && Z.geral.In, polos: Z.geral && Z.geral.polos || fs.length, icc: null },
      dps: Z.dps && Z.dps.exigido ? { qtd: Z.dps.quantidade, uc: Z.dps.uc_V, in: Z.dps.in_kA, iimp: Z.dps.iimp_kA, classe: Z.dps.classe } : null,
      drs: arr(Z.drs).map(function (g) { return { id: g.id, In: g.In, mA: g.sensibilidade_mA || 30, polos: g.polos, circuitos: arr(g.circuitos).map(function (c) { return txt(c).replace(/^C/, ""); }) }; }),
      medicao: { disjuntor: ent.disjuntor_A, condutor: ent.condutor_mm2, fios: ent.fios, eletroduto: ent.eletrodutoPVC_mm, pe: ent.pe_mm2, aterramento: ent.aterramento_mm2, hastes: ent.hastes, faixa: ent.faixa, fonte: ent.tabela ? "CEMIG ND-5.1, " + ent.tabela : "" },
      modulos: fin(Z.modulos) ? Z.modulos : null, reserva: fin(Z.reserva) ? Z.reserva : null, espacos: Z.quadroModelo && fin(Z.quadroModelo.espacos) ? Z.quadroModelo.espacos : null,
      alimentador: Z.alimentador ? { secao: Z.alimentador.secao, pe: Z.alimentador.pe, comprimento: Z.alimentador.comprimento, provisorio: !!Z.alimentador.provisorio, dv: Z.alimentador.dv } : null,
      demandaVA: fin(dm.demanda_kVA) ? dm.demanda_kVA * 1000 : null };
    var PQ = { ok: true, origem: "OrçaPRO", quadros: [Q], pavimentos: [], pendencias: arr(Z.pendencias).map(function (p) { return p.texto; }), norma: Tb ? Tb.NORMA : null, _A: Z, _estado: op.estado || null, legendaCompleta: !!op.legendaCompleta };
    /* a planta: paredes (polígonos), vãos, ambientes, eletrodutos do grafo com a fiação por trecho, pontos com a direção da face */
    var LE = Z.leitura || {}, pavs = arr(LE.pavimentos).length ? arr(LE.pavimentos) : [{ nome: "Térreo", cota: 0 }];
    var lc = null; try { lc = EP() && EP()._letrasComando ? EP()._letrasComando(Z, op.estado) : null; } catch (e) { lc = null; }
    var letras = lc ? lc.mapa : {}, circDe = {}; circs.forEach(function (c0, i) { arr(Z.circuitos[i].pontos).forEach(function (pid) { circDe[pid] = c0.id; }); });
    var byCi = {}; arr(Z.circuitos).forEach(function (ci) { byCi[ci.id] = ci; });
    /* ⚠ Só vira folha o pavimento que tem ponto em circuito, e cada eletroduto vai para o pavimento que a análise decidiu (Z.pavTrecho:
     * o do forro/laje é do pavimento de baixo). Antes a folha saía de TODO pavimento lido das paredes e o eletroduto era separado por
     * uma janela de cota: na Casa 487 a platibanda virou "Nível 10"/"Nível 3" e o eletroduto do forro do estar (4,46 m) caía na folha
     * do caixote, com o térreo saindo sem eletroduto. */
    var EC = dep("EleCircuitos", "./elecircuitos.js"), lista = EC && EC.pavimentosComEletrica ? EC.pavimentosComEletrica(Z) : null;
    if (!lista || !lista.length) lista = pavs.map(function (pv, k) { return { k: k, nome: pv.nome, cota: pv.cota }; }).slice(0, lista && !lista.length ? 1 : pavs.length);
    var usaPavTrecho = !!(Z.pavTrecho && Object.keys(Z.pavTrecho).length);
    lista.forEach(function (it) {
      var k = it.k, pv = pavs[k] || { nome: it.nome, cota: it.cota };
      var paredes = Object.keys(LE.porParede || {}).map(function (id) { return LE.porParede[id]; }).filter(function (w) { return (w.pav || 0) === k && arr(w.pts).length >= 3; });
      var ambs = arr(LE.ambientes).filter(function (a) { return (a.pav || 0) === k; });
      /* a planta desenha as paredes da arquitetura (com os muros de divisa, js/esqauto.js paredesPlanta); as faces dos símbolos seguem nas paredes das regras */
      var paredesDes = arr(LE.paredesPlanta).filter(function (w) { return (w.pav || 0) === k && arr(w.pts).length >= 3; });
      var P = { nome: txt(pv.nome) || ("Pavimento " + (k + 1)), k: k, arq: { polis: (paredesDes.length ? paredesDes : paredes).map(function (w) { return { pts: w.pts, cheio: true }; }), linhas: [], vaos: [] }, condutos: [], pontos: [],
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
        var o = { x: x, z: z, alt: h, circ: cid, cmd: letras[p.id] || "", w: fin(p.w) ? Math.round(p.w) : null, va: fin(p.va) ? (vaInt[p.id] != null ? vaInt[p.id] : Math.round(p.va)) : null };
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
        if (usaPavTrecho) { if (Z.pavTrecho[id] !== k) return; } else { var ym = (Number(t.p1.y) + Number(t.p2.y)) / 2; if (ym < cota - 0.6 || (cotaProx != null && ym >= cotaProx - 0.4)) return; }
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
    var mp = String(moda(cmp, "pvc|25")).split("|"), EPm = EP(), secs = [];
    arr(PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { if (fin(c.secao)) secs.push(c.secao); }); });
    PQ.matPadrao = mp[0]; PQ.dnPadrao = Number(mp[1]); PQ.secaoPadrao = EPm && EPm._secaoMaisUsada ? EPm._secaoMaisUsada(secs) : Number(moda(sec, 2.5));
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
    /* ⚠ LIGAÇÕES QUE O ARQUIVO NÃO DIZ (17/12/2026). No projeto real 80 pontos ficavam sem caminho até o quadro. Diagnóstico no grafo:
       (a) eletroduto que TERMINA SOBRE A ELETROCALHA (no meio dela, não na ponta): o QiBuilder não cria nó ali e o grafo não seguia;
       (b) ponta de eletroduto a poucos cm de outra (a mesma caixa, nós diferentes); (c) luminária presa na eletrocalha, sem eletroduto.
       Regras, com tolerância de caixa (nada além disso é "adivinhado"): nó a até TOL_NO de outro nó = mesmo ponto (aresta sem conduto,
       e = -1); nó a até meia largura da calha + TOL_CALHA do EIXO da eletrocalha = ligado a ela (arestas até as duas pontas da calha, com
       o comprimento ao longo dela, e = índice da calha, para a fiação contar na calha). O que fica mais longe é lacuna do desenho: segue
       sem caminho e o aviso diz quantos e por quê. */
    var TOL_NO = 0.15, TOL_CALHA = 0.05, posNo = {}, extra = { tolerancia: 0, calha: 0 };
    arr(M.condutos).forEach(function (t) { if (t.de) posNo[t.de] = t.pontos[0]; if (t.para) posNo[t.para] = t.pontos[t.pontos.length - 1]; });
    arr(M.pontos).forEach(function (p) { if (p.cx != null && !posNo[p.cx] && fin(p.x) && fin(p.y) && fin(p.z)) posNo[p.cx] = { x: p.x, y: p.y, z: p.z }; });
    function liga(a, b, e, L, tipo) { (adj[a] = adj[a] || []).push({ to: b, e: e, L: L }); (adj[b] = adj[b] || []).push({ to: a, e: e, L: L }); extra[tipo]++; }
    var idsNo = Object.keys(posNo);
    for (var na = 0; na < idsNo.length; na++) for (var nb = na + 1; nb < idsNo.length; nb++) {
      var pa = posNo[idsNo[na]], pb = posNo[idsNo[nb]], dd = Math.sqrt(Math.pow(pa.x - pb.x, 2) + Math.pow(pa.y - pb.y, 2) + Math.pow(pa.z - pb.z, 2));
      if (dd > 1e-9 && dd <= TOL_NO && !(adj[idsNo[na]] || []).some(function (x) { return String(x.to) === String(idsNo[nb]); })) { liga(idsNo[na], idsNo[nb], -1, dd, "tolerancia"); }
    }
    arr(M.condutos).forEach(function (t, i) {
      if (t.tipo !== "eletrocalha" || !t.de || !t.para) return;
      var q = t.pontos, cum = [0]; for (var k = 0; k + 1 < q.length; k++) cum.push(cum[k] + Math.sqrt(Math.pow(q[k + 1].x - q[k].x, 2) + Math.pow(q[k + 1].y - q[k].y, 2) + Math.pow(q[k + 1].z - q[k].z, 2)));
      var Ltot = cum[cum.length - 1], lim = (fin(t.larg) ? t.larg / 2000 : 0.05) + TOL_CALHA; if (!(Ltot > 0)) return;
      idsNo.forEach(function (n) {
        if (String(n) === String(t.de) || String(n) === String(t.para)) return; var p = posNo[n], best = null;
        for (var k = 0; k + 1 < q.length; k++) {
          var ax = q[k].x, ay = q[k].y, az = q[k].z, dx = q[k + 1].x - ax, dy = q[k + 1].y - ay, dz = q[k + 1].z - az, l2 = dx * dx + dy * dy + dz * dz; if (!(l2 > 0)) continue;
          var u = Math.max(0, Math.min(1, ((p.x - ax) * dx + (p.y - ay) * dy + (p.z - az) * dz) / l2)), d = Math.sqrt(Math.pow(p.x - ax - u * dx, 2) + Math.pow(p.y - ay - u * dy, 2) + Math.pow(p.z - az - u * dz, 2));
          if (!best || d < best.d) best = { d: d, s: cum[k] + u * Math.sqrt(l2) };
        }
        if (best && best.d <= lim && best.s > 1e-6 && best.s < Ltot - 1e-6) { liga(n, t.de, i, best.s, "calha"); adj[t.para].push({ to: n, e: i, L: Ltot - best.s }); (adj[n]).push({ to: t.para, e: i, L: Ltot - best.s }); }
      });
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
    var fios = {}, semRota = 0, semConduto = 0, semRotaPts = [];   /* fios[eIndex][circ] = { F, N, T, R } */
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
        var rota = caminho(qd.cxQid, p.cx); if (rota == null) { semRota++; if (!adj[p.cx]) semConduto++; semRotaPts.push({ q: txt(c.quadro), c: String(c.numero), pid: pid, cx: p.cx }); return; }
        rota.forEach(function (e) { if (e < 0) return; soma(e, txt(c.quadro), String(c.numero), "F", cd.F); soma(e, txt(c.quadro), String(c.numero), "N", cd.N); soma(e, txt(c.quadro), String(c.numero), "T", cd.T); });
      });
    });
    /* retorno: do interruptor à luminária do mesmo comando */
    var intPorCmd = {}; arr(M.pontos).forEach(function (p) { if (p.kind === "comando" && p.comando) (intPorCmd[p.comando] = intPorCmd[p.comando] || []).push(p); });
    arr(M.pontos).forEach(function (p) {
      if (p.kind !== "luz" || !p.comando || !intPorCmd[p.comando]) return;
      var it = intPorCmd[p.comando][0], rota = caminho(it.cx, p.cx); if (!rota) return;
      rota.forEach(function (e) { if (e >= 0) soma(e, txt(p.quadro), String(p.circuito || "?"), "R", 1, letra(p.comando)); });
    });
    var piso = {}; pavs.forEach(function (pv, i) { piso[pv.id] = 0; void i; });
    var PQ = { ok: true, origem: "QiBuilder", quadros: quadros, pavimentos: [], pendencias: [], dnPadrao: 25, secaoPadrao: 2.5, avisos: semRota ? [semRota + " ponto(s) sem caminho de conduto até o quadro, a fiação deles não aparece na planta: " + semConduto + " com a caixa sem nenhum eletroduto no arquivo e " + (semRota - semConduto) + " em trechos de eletroduto que não chegam ao quadro (lacuna de mais de " + br(TOL_NO * 100, 0) + " cm no desenho)" + (extra.tolerancia || extra.calha ? "; ligações feitas pelo OrçaPRO: " + extra.tolerancia + " por tolerância de caixa (até " + br(TOL_NO * 100, 0) + " cm) e " + extra.calha + " de ponta sobre eletrocalha" : "")] : [] };
    /* semRotaPontos: quem ficou sem caminho, por circuito — o adaptador do memorial (js/qibdocs.js) estima o cabo deles (js/elecaboest.js) */
    PQ.rotas = { semRota: semRota, semConduto: semConduto, ligTolerancia: extra.tolerancia, ligCalha: extra.calha, semRotaPontos: semRotaPts };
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
  var FUNDO_CAB = "#eef1f4", FUNDO_TOT = "#e4e9ee";   /* cabeçalho e total suaves: o quadro tem hierarquia sem peso de tinta */
  function ET() { return dep("EleTabela", "./eletabela.js"); }
  /* "Área (m²)" vira nome em negrito e unidade menor embaixo */
  function colDe(nome, al, w) { var m = /^(.*?)\s*(\([^()]*\))$/.exec(txt(nome)); return { w: w, t: m && m[1] ? m[1] : txt(nome), un: m && m[1] ? m[2] : "", al: al || "E" }; }
  /* tabela simples de um cabeçalho: o desenho é o do js/eletabela.js (o mesmo de todas as folhas) */
  function tabela(D, A0, x, y, ws, cab, linhas, h, o) {
    o = o || {};
    var cols = cab[0].map(function (c, i) { return colDe(c.t, o.al && o.al[i], ws[i]); });
    return ET().desenhar(D, A0, x, y, { titulo: o.titulo, w: ws.reduce(function (s, v) { return s + v; }, 0), h: h && h > TMIN ? h : 2.2, cols: cols, linhas: linhas });
  }
  /* ⚠ QUADRO-RESUMO NO PÉ DA PLANTA (17/12/2026): a planta do QiBuilder a 1:50 deixava ~150 mm de branco embaixo na folha 3.
     Conteúdo do próprio projeto, medido no PQ (nada estimado): quantitativos (eletroduto por material e DN, eletrocalha por largura,
     pontos por tipo) e condutores por circuito (seção, condutores, disjuntor). Só entra o que cabe inteiro: tabela cortada não. */
  var ROT_PONTO = { luz: "Pontos de luz", arandela: "Arandelas", tom: "Tomadas", tomada: "Tomadas", int: "Interruptores / comandos", cp: "Caixas de passagem", quadro: "Quadros" };
  function linhasResumo(PQ) {
    var el = {}, ca = {}, pt = {};
    arr(PQ.pavimentos).forEach(function (P) {
      arr(P.condutos).forEach(function (c) {
        var l = 0, q = arr(c.pts); for (var i = 1; i < q.length; i++) l += Math.sqrt(Math.pow(q[i][0] - q[i - 1][0], 2) + Math.pow(q[i][1] - q[i - 1][1], 2) + Math.pow(q[i][2] - q[i - 1][2], 2));
        if (c.tipo === "calha") { var kc = "Eletrocalha" + (fin(c.larg) ? " " + Math.round(c.larg) + " mm" : ""); ca[kc] = (ca[kc] || 0) + l; return; }
        if (!fin(c.dn)) return; var ke = "Eletroduto " + cotaDn(c); el[ke] = (el[ke] || 0) + l;
      });
      arr(P.pontos).forEach(function (p) { var k = ROT_PONTO[p.tipo] || txt(p.tipo); if (k) pt[k] = (pt[k] || 0) + 1; });
    });
    function lin(o, un, dec) { return Object.keys(o).sort().map(function (k) { return { c: [k, br(o[k], dec) + " " + un] }; }); }
    var q = lin(el, "m", 1).concat(lin(ca, "m", 1)).concat(lin(pt, "un", 0)), cd = [];
    arr(PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { cd.push({ c: [Q.nome, c.id, fin(c.secao) ? br(c.secao, c.secao % 1 ? 1 : 0) : "-", txt(c.esquema) || "-", fin(c.disj) ? c.disj + " A" : "-"] }); }); });
    var rq = arr(PQ.quadros).map(function (Q) { return { c: [Q.nome, txt(Q.alimentadoPor) || "entrada", String(arr(Q.circuitos).length), fin(Q.potInstVA) ? br(Q.potInstVA / 1000, 2) : "-", fin(Q.demandaVA) ? br(Q.demandaVA / 1000, 2) : "não lida",
      Q.geral && fin(Q.geral.In) ? Q.geral.In + " A" : "-", Q.alimentador && fin(Q.alimentador.secao) ? br(Q.alimentador.secao, 0) + " mm²" : "-"] }; });
    return { quant: q, cond: cd, quadros: rq };
  }
  /* ⚠ PRANCHA FUNDIDA (18/12/2026, pedido do Rogério: "juntando os dois vai ficar completo"). O motor antigo (js/elepranchas.js)
     tinha tabelas que esta prancha não tinha; elas entram aqui DESENHADAS PELAS MESMAS FUNÇÕES do antigo (ElePranchas._blocos), sem
     cópia de regra: Lista de Materiais (peças e eletrodutos), Resumo dos Circuitos, Quantitativo de cabos por cor, Quadro de
     Distribuição desenhado, painel de ENTRADA (instalada × demandada), DEMANDA E PADRÃO DE ENTRADA e o quadro de ambientes (área,
     perímetro, TUGs mínimas e iluminação — no antigo eram blocos soltos na planta). Pendências em vermelho. No projeto do QiBuilder
     (sem a análise do OrçaPRO) o que o arquivo traz: quantitativos, quadros, condutores, cabos medidos nos condutos e o quadro de
     distribuição de cada quadro. Cada bloco é medido antes num desenho de rascunho e vai inteiro para o primeiro lugar livre:
     primeiro o branco embaixo da última planta, depois folhas "QUANTITATIVOS E TABELAS". */
  /* o motor antigo escreve rótulos de 1,3 a 1,8 mm (disjuntor no quadro desenhado, painel de entrada): na prancha fundida vale o
     piso de 2,0 mm desta prancha. Desenho "de passagem": mesmas funções ligadas ao desenho real, só o texto com o piso. */
  function comPiso(D) {
    var P0 = {}, k; for (k in D) if (typeof D[k] === "function") P0[k] = D[k].bind(D);
    P0.texto = function (x, y, s, h, o) { return D.texto(x, y, s, Math.max(h, TMIN), o); };
    return P0;
  }
  /* o mesmo Desenho com tudo ampliado k× a partir de (ox, oy): a tabela desenhada "no tamanho de origem" sai maior, com o texto
     maior junto (o piso de 2 mm vale antes da ampliação). Só os primitivos de traço e texto: as tabelas do motor antigo não usam
     outros. O texto devolve a largura na unidade de quem chamou (÷ k). */
  function escalado(D, ox, oy, k) {
    var P0 = comPiso(D);
    function X(x) { return ox + (x - ox) * k; }
    function Y(y) { return oy + (y - oy) * k; }
    function pts(l) { return l.map(function (p) { return [X(p[0]), Y(p[1])]; }); }
    P0.linha = function (x1, y1, x2, y2, c, e) { return D.linha(X(x1), Y(y1), X(x2), Y(y2), c, e); };
    P0.ret = function (x, y, w, h, c, e) { return D.ret(X(x), Y(y), w * k, h * k, c, e); };
    P0.fundo = function (x, y, w, h, cor) { return D.fundo(X(x), Y(y), w * k, h * k, cor); };
    P0.circ = function (x, y, r, c, e) { return D.circ(X(x), Y(y), r * k, c, e); };
    P0.ponto = function (x, y, r, cor) { return D.ponto(X(x), Y(y), r * k, cor); };
    P0.poli = function (l, c, f, e) { return D.poli(pts(l), c, f, e); };
    P0.cheio = function (l, cor, e) { return D.cheio(pts(l), cor, e); };
    P0.traco = function (l, f) { return D.traco(pts(l), f); };
    P0.texto = function (x, y, s0, h, o) { return D.texto(X(x), Y(y), s0, Math.max(h, TMIN) * k, o) / k; };
    return P0;
  }
  /* cabeçalho no tom da cor do condutor (padrão RA: fase vermelho, neutro azul-claro, terra verde, retorno preto — o retorno em cinza médio, que o texto preto ainda lê) */
  var FUNC_QIB = { F: ["Fase", 0, "#ff6666"], N: ["Neutro", 1, "#b8d4ff"], T: ["Terra (PE)", 2, "#00cc44"], R: ["Retorno", 3, "#9a9a9a"] };
  /* ⚠ as cores dos condutores da LEGENDA — as mesmas do 3D (js/elefiacao3d.js COR) e do js/elecircuitos.js CORES (18/12/2026) */
  var COR_COND = { N: "#1e63c4", F: "#c62828", T: "#1f8a3b", R: "#1f2328" };
  /* os textos da demanda (ElePranchas.resumoTextos, os mesmos do memorial) viram pares dado/valor: tabela curta no lugar dos parágrafos */
  function demandaLinhas(rs) {
    return rs.esq.concat(rs.dir).map(function (s0) {
      var m = /^([^:—]+?)\s*(?::|—)\s*([\s\S]*)$/.exec(s0), nome = m ? m[1] : "", val = m ? m[2] : s0, p = nome.indexOf("("), cab = p >= 0 ? nome.slice(0, p) : nome, resto = p >= 0 ? nome.slice(p) : "";
      if (!/^(DR|DPS)/.test(cab)) cab = cab.charAt(0) + cab.slice(1).toLowerCase();
      if (/^DR/.test(cab)) val = val.replace(/ · /g, "\n");
      val = val.replace(/ · /g, ", ").replace(/\s*→\s*/g, "; ").replace(/\bC(\d+)\b/g, "$1");
      return { c: [cab + resto, val] };
    });
  }
  function blocosTabelas(PQ, opcoes, A0) {
    var B = [], K = EP() && EP()._blocos, Z = PQ._A;
    function soma(ws) { return ws.reduce(function (s, v) { return s + v; }, 0); }
    function tb(tit, ws, cab, linhas, al) {
      return { nome: tit, w: soma(ws), des: function (D, x, y) { return tabela(D, A0, x, y, ws, [cab], linhas, 0, { al: al, titulo: tit }); } };
    }
    function partes(tit, ws, cab, linhas, al) {
      var n = 28, k = Math.ceil(linhas.length / n);
      for (var i = 0; i < linhas.length; i += n) { var b = tb(tit + (k > 1 ? " (" + (i / n + 1) + "/" + k + ")" : ""), ws, cab, linhas.slice(i, i + n), al); b.quant = true; B.push(b); }
    }
    var Lr = linhasResumo(PQ);
    if (Z && K) {
      var q = K.qtoDe(opcoes || {});
      B.push({ quant: true, nome: "Lista de Materiais - Peças", w: 170, des: function (D, x, y, pd) { return K.pecas(D, A0, x, y, 170, Z, q, pd); } });
      if (K.luminarias) B.push({ quant: true, nome: "Quadro de Luminárias", w: 170, des: function (D, x, y, pd) { return K.luminarias(D, A0, x, y, 170, Z, pd); } });
      B.push({ quant: true, nome: "Lista de Materiais - Eletrodutos", w: 170, des: function (D, x, y, pd) { return K.eletrodutos(D, A0, x, y, 170, q, pd); } });
      B.push({ quant: true, nome: "Quantitativo de cabos", w: 170, des: function (D, x, y, pd) { return K.cabos(D, A0, x, y, 170, Z, pd); } });
      /* ⚠ o "Quadro Distribuição" do motor antigo saiu (18/12/2026): era um 2º desenho do mesmo quadro, com outra arrumação; o quadro é o
         "Montagem do quadro" (ElePranchasDet.quadroMontado), com a conta de módulos da análise. O "Resumo dos Circuitos" (repetia o quadro
         de cargas) e o "Painel ENTRADA" (repetia o começo do unifilar, agora nele) saíram no pedido 244 */
      var ER = dep("EleRegras", "./eleregras.js"), C0 = ER && ER.criterios ? ER.criterios() : {}, pavN = arr((Z.leitura || {}).pavimentos), vis = {}, porPav = [], grupo = {};
      arr((Z.leitura || {}).ambientes).forEach(function (a) {
        var k0 = txt(a.nome).toUpperCase() + "|" + (fin(a.area) ? a.area.toFixed(1) : "") + "|" + (a.pav || 0); if (vis[k0]) return; vis[k0] = 1;
        var g0 = a.cls && a.cls.grupo || "demais", pv = txt((pavN[a.pav || 0] || {}).nome) || "Pavimento";
        if (!grupo[pv]) porPav.push(grupo[pv] = { nome: pv, l: [] });
        grupo[pv].l.push({ c: [txt(a.nome), fin(a.area) ? br(a.area, 2) : "-", fin(a.perimetro) ? br(a.perimetro, 2) : "-",
          ER && fin(a.area) && fin(a.perimetro) ? String(ER.nTug(g0, a.area, a.perimetro, C0)) : "-", ER && fin(a.area) ? br(ER.vaIluminacao(a.area, C0), 0) : "-"] });
      });
      if (porPav.length) {
        var la = [];
        porPav.forEach(function (g) { if (porPav.length > 1) la.push({ sub: g.nome }); la = la.concat(g.l); });
        partes("Quadro de Ambientes (NBR 5410 9.5.2)", [52, 18, 20, 18, 20], [{ i: 0, t: "Ambiente" }, { i: 1, t: "Área (m²)" }, { i: 2, t: "Perímetro (m)" }, { i: 3, t: "TUGs mín." }, { i: 4, t: "Ilum. mín. (VA)" }], la, ["E", "V", "V", "D", "D"]);
      }
      var dd = demandaLinhas(K.resumoTextos(Z));
      B.push({ nome: "Demanda e Padrão de Entrada", w: 170, des: function (D, x, y) { return ET().desenhar(D, A0, x, y, { titulo: "Demanda e Padrão de Entrada", w: 170, cols: [{ w: 0.27, t: "Dado", al: "E" }, { w: 0.73, t: "Valor", al: "E" }], linhas: dd }); } });
    } else {
      partes("QUADRO-RESUMO DE QUANTITATIVOS", [74, 24], [{ i: 0, t: "Item" }, { i: 1, t: "Quant." }], Lr.quant, ["E", "D"]);
      if (Lr.quadros.length) B.push(tb("RESUMO DOS QUADROS", [14, 26, 16, 24, 24, 16, 20], [{ i: 0, t: "Quadro" }, { i: 1, t: "Alimentado por" }, { i: 2, t: "Circuitos" }, { i: 3, t: "Instalada (kVA)" }, { i: 4, t: "Demanda (kVA)" }, { i: 5, t: "Geral" }, { i: 6, t: "Alimentador" }], Lr.quadros, ["C", "C", "C", "C", "C", "C", "C"]));
      partes("CONDUTORES POR CIRCUITO", [14, 12, 22, 22, 16], [{ i: 0, t: "Quadro" }, { i: 1, t: "Circ." }, { i: 2, t: "Seção (mm²)" }, { i: 3, t: "Condutores" }, { i: 4, t: "Disjuntor" }], Lr.cond, ["C", "C", "C", "C", "C"]);
      var cb = cabosPQ(PQ); if (cb.length) B.push(tb("QUANTITATIVO DE CABOS EM METROS (medido nos condutos)", [34, 22, 22], [{ i: 0, t: "Função" }, { i: 1, t: "Seção (mm²)" }, { i: 2, t: "Metros" }], cb, ["E", "C", "D"]));
      /* um desenho por quadro: o detalhe de montagem (o 1º está na folha 1; os outros, no fluxo das tabelas) — sem o desenho antigo repetido */
      arr(PQ.quadros).slice(1).forEach(function (Q) {
        B.push({ nome: "Detalhe - montagem do " + Q.nome, w: 126, des: function (D, x, y) { return y + detalheQuadro(D, A0, x, y, Q).h; } });
      });
    }
    var pe = [].concat(arr(PQ.pendencias));
    arr(PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { arr(c.pend).forEach(function (t) { if (t) pe.push(Q.nome + " circ. " + c.id + ": " + t); }); }); if (Q.pendQiB) pe.push(Q.nome + ": " + Q.pendQiB); });
    var vistos = {}; pe = pe.filter(function (t) { if (vistos[t]) return false; vistos[t] = 1; return true; });
    function pendencias(tit, l) { return { nome: tit, w: 170, des: function (D, x, y) { return ET().desenhar(D, A0, x, y, { titulo: tit, w: 170, cols: [{ w: 1, al: "E" }], linhas: l.map(function (s0) { return { c: [s0], pend: [true] }; }) }); } }; }
    if (pe.length) for (var i = 0; i < pe.length; i += 25) B.push(pendencias("Pendências" + (pe.length > 25 ? " (" + (i / 25 + 1) + ")" : ""), pe.slice(i, i + 25)));
    return B;
  }
  /* metros por função e seção, somando o comprimento de cada conduto × condutores do circuito que passam nele (sem sobra nas caixas) */
  function cabosPQ(PQ) {
    var sec = {}, pe = {}; arr(PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { sec[Q.nome + "|" + c.id] = c.secao; pe[Q.nome + "|" + c.id] = c.pe; }); });
    var m = {};
    arr(PQ.pavimentos).forEach(function (P) { arr(P.condutos).forEach(function (c) {
      var l = 0, q = arr(c.pts); for (var i = 1; i < q.length; i++) l += Math.sqrt(Math.pow(q[i][0] - q[i - 1][0], 2) + Math.pow(q[i][1] - q[i - 1][1], 2) + Math.pow(q[i][2] - q[i - 1][2], 2));
      arr(c.fio).forEach(function (f) {
        var k0 = (f.q || "") + "|" + f.c; ["F", "N", "T", "R"].forEach(function (fn) {
          if (!(f[fn] > 0)) return; var s = fn === "T" ? pe[k0] : sec[k0], ch = fn + "|" + (fin(s) ? s : "?"), o = m[ch] || (m[ch] = { fn: fn, s: s, m: 0 }); o.m += l * f[fn];
        });
      });
    }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return FUNC_QIB[a.fn][1] - FUNC_QIB[b.fn][1] || (a.s || 0) - (b.s || 0); })
      .map(function (o) { return { c: [FUNC_QIB[o.fn][0], fin(o.s) ? br(o.s, o.s % 1 ? 1 : 0) : "não lida", br(o.m, 1)], pend: fin(o.s) ? null : [false, true, false] }; });
  }
  /* devolve quantas tabelas entraram; o que não coube vai para avisos */
  function resumoPlanta(D, A0, PQ, box, avisos) {
    var Lr = linhasResumo(PQ), rh = TMIN * 1.75, x = box.x, yT = box.y + 4, nMax = Math.floor((box.y + box.h - yT - rh) / rh), n = 0;
    if (nMax < 4) return 0;
    function bloco(tit, ws, cab, linhas, al) {
      var W = ws.reduce(function (s, v) { return s + v; }, 0), nb = Math.ceil(linhas.length / nMax), wTot = nb * W + (nb - 1) * 4;
      if (!linhas.length) return true;
      if (x + wTot > box.x + box.w) { avisos.push("Quadro-resumo \"" + tit + "\" não coube no pé da planta (ver o memorial)."); return false; }
      T(D, x, yT - 1.5, tit, 2.5, { peso: 0.2 });
      for (var b = 0; b < nb; b++) tabela(D, A0, x + b * (W + 4), yT, ws, [cab], linhas.slice(b * nMax, (b + 1) * nMax), TMIN, { al: al });
      x += wTot + 10; n++; return true;
    }
    bloco("QUADRO-RESUMO DE QUANTITATIVOS", [74, 24], [{ i: 0, t: "Item" }, { i: 1, t: "Quant." }], Lr.quant, ["E", "D"]);
    bloco("RESUMO DOS QUADROS", [14, 26, 16, 24, 24, 16, 20], [{ i: 0, t: "Quadro" }, { i: 1, t: "Alimentado por" }, { i: 2, t: "Circuitos" }, { i: 3, t: "Instalada (kVA)" }, { i: 4, t: "Demanda (kVA)" }, { i: 5, t: "Geral" }, { i: 6, t: "Alimentador" }], Lr.quadros, ["C", "C", "C", "C", "C", "C", "C"]);
    bloco("CONDUTORES POR CIRCUITO", [14, 12, 22, 22, 16], [{ i: 0, t: "Quadro" }, { i: 1, t: "Circ." }, { i: 2, t: "Seção (mm²)" }, { i: 3, t: "Condutores" }, { i: 4, t: "Disjuntor" }], Lr.cond, ["C", "C", "C", "C", "C"]);
    return n;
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
  /* QUADRO DE CARGAS: as colunas da referência no desenho único das tabelas. A fase é um ponto no cabeçalho (nada de coluna pintada) */
  var MARCA_FASE = { A: "#c62828", B: "#c62828", C: "#c62828" };
  function quadroCargas(D, A0, x, y, Q) {
    var pc = potCols(Q), fs = Q.fases.slice(0, Math.max(2, Q.fases.length));
    var nL = pc.luz.cols.length + (pc.luz.outras ? 1 : 0), nT = pc.tom.cols.length + (pc.tom.outras ? 1 : 0);
    var cols = [{ w: 13, t: "Circuito", al: "C" }, { w: 78, t: "Descrição", al: "E" }, { w: 13, t: "Esquema", al: "E" }, { w: 12, t: "Tensão", un: "(V)", al: "C" }], grupos = [];
    /* o nome do grupo nunca passa das colunas dele (com 2 fases, "Corrente (A)" encostava em "Por fase (W)") */
    function grupo(i0, titulo) {
      var minG = A0.largTexto(titulo, 2.2) * 1.12 + 3, soma = 0, k;
      for (k = i0; k < cols.length; k++) soma += cols[k].w;
      if (soma < minG) for (k = i0; k < cols.length; k++) cols[k].w += (minG - soma) / (cols.length - i0);
      grupos.push({ de: i0, ate: cols.length - 1, t: titulo });
    }
    function potencias(lst, n0, titulo) {
      var i0 = cols.length;
      lst.cols.forEach(function (w0) { cols.push({ w: 7.5, t: String(w0), al: "D" }); });
      if (lst.outras) cols.push({ w: 7.5, t: "outr.", al: "D" });
      if (!n0) cols.push({ w: 22, t: "-", al: "D" });
      grupo(i0, titulo);
    }
    potencias(pc.luz, nL, "Iluminação (VA)"); potencias(pc.tom, nT, "Tomadas (W)");
    var iP = cols.length;
    cols.push({ w: 13, t: "Total", un: "(VA)", al: "D" }, { w: 13, t: "Total", un: "(W)", al: "D" }, { w: 12, t: "Fases", al: "C" });
    grupos.push({ de: iP, ate: iP + 1, t: "Potência" });
    var iPf = cols.length; fs.forEach(function (f) { cols.push({ w: 11.5, t: f, al: "D", marca: MARCA_FASE[f] }); }); grupo(iPf, "Por fase (W)");
    var iIf = cols.length; fs.forEach(function (f) { cols.push({ w: 9.5, t: f, al: "V", marca: MARCA_FASE[f] }); }); grupo(iIf, "Corrente (A)");
    cols.push({ w: 9, t: "FP", al: "V" }, { w: 11, t: "Seção", un: "(mm²)", al: "V" }, { w: 9, t: "Disj.", un: "(A)", al: "D" }, { w: 11, t: "Queda total", un: "(%)", al: "V" });
    var tot = { luz: {}, tom: {}, va: 0, w: 0, pf: {} }, linhas = [];
    Q.circuitos.forEach(function (c) {
      var cel = [c.id, c.desc, c.esquema, c.tensao ? c.tensao + "" : "-"], pend = [false, false, false, !c.tensao];
      function colsDe(lst, o, chave) {
        var resto = 0; Object.keys(o || {}).forEach(function (w) { if (lst.cols.indexOf(+w) < 0) resto += o[w]; tot[chave][w] = (tot[chave][w] || 0) + o[w]; });
        lst.cols.forEach(function (w) { cel.push(o && o[w] ? String(o[w]) : ""); pend.push(false); }); if (lst.outras) { cel.push(resto ? String(resto) : ""); pend.push(false); }
        if (!lst.cols.length && !lst.outras) { cel.push(""); pend.push(false); }
      }
      colsDe(pc.luz, c.luz, "luz"); colsDe(pc.tom, c.tom, "tom");
      cel.push(fin(c.va) ? br(c.va, 0) : "-", fin(c.w) ? br(c.w, 0) : "-", c.fases ? c.fases.split("").join("+") : "-"); pend.push(!fin(c.va), !fin(c.w), !c.fases);
      fs.forEach(function (f) { var v = c.potFase && c.potFase[f]; cel.push(fin(v) ? br(v, 0) : ""); pend.push(false); if (fin(v)) tot.pf[f] = (tot.pf[f] || 0) + v; });
      fs.forEach(function (f) { var v = c.iFase && c.iFase[f]; cel.push(fin(v) ? br(v, 1) : ""); pend.push(false); });
      cel.push(fin(c.fp) ? br(c.fp, 2) : "-", fin(c.secao) ? br(c.secao, c.secao % 1 ? 1 : 0) : "-", fin(c.disj) ? String(c.disj) : "-", fin(c.dv) ? br(c.dv, 2) : "-");
      pend.push(false, !fin(c.secao), !fin(c.disj), !fin(c.dv));
      if (arr(c.pend).length) pend[1] = true;
      if (fin(c.va)) tot.va += c.va; if (fin(c.w)) tot.w += c.w;
      linhas.push({ c: cel, pend: pend });
    });
    var ct = ["Total", "", "", ""];
    pc.luz.cols.forEach(function (w) { ct.push(tot.luz[w] ? String(tot.luz[w]) : ""); }); if (pc.luz.outras) ct.push(""); if (!nL) ct.push("");
    pc.tom.cols.forEach(function (w) { ct.push(tot.tom[w] ? String(tot.tom[w]) : ""); }); if (pc.tom.outras) ct.push(""); if (!nT) ct.push("");
    ct.push(br(tot.va, 0), br(tot.w, 0), fs.join("+")); fs.forEach(function (f) { ct.push(fin(tot.pf[f]) ? br(tot.pf[f], 0) : ""); }); fs.forEach(function () { ct.push(""); }); ct.push("", "", "", "");
    linhas.push({ c: ct, total: true });
    var Te = ET(), ws = Te.larguras(A0, { cols: cols, linhas: linhas }, 2.2), W = ws.reduce(function (s, v) { return s + v; }, 0);
    var yF = Te.desenhar(D, A0, x, y, { titulo: "Quadro de Cargas (" + Q.nome + ")", cols: cols, grupos: grupos, linhas: linhas });
    /* desequilíbrio das fases (a soma por fase está na linha do total) */
    var vs = fs.map(function (f) { return tot.pf[f] || 0; }).filter(function (v) { return v > 0; });
    if (vs.length > 1) { var mx = Math.max.apply(null, vs), mn = Math.min.apply(null, vs); T(D, x, yF + 3.6, "Desequilíbrio entre fases: " + br((mx - mn) / mx * 100, 1) + " % (maior × menor carga por fase)." + (fin(Q.demandaVA) ? " Demanda: " + br(Q.demandaVA, 0) + " VA." : ""), 2.2); yF += 4.8; }
    return { w: W, y: yF };
  }

  /* UNIFILAR (pedido 244): linha limpa em colunas alinhadas. O barramento de fases é preto e grosso e só liga fases; o neutro e o terra têm
     barras próprias (antes o barramento de fases descia até o símbolo de terra). Cada DR abre o barramento dele, com só os circuitos dele. */
  var COR_UNI = { tinta: "#1f2328", cinza: "#6b7280" };
  function simDisjArco(D, x, y, w) { var pts = []; for (var i = 0; i <= 10; i++) { var t = Math.PI * i / 10; pts.push([x + w / 2 - w / 2 * Math.cos(t), y - 1.6 * Math.sin(t)]); } PL(D, pts, "REF-UNI"); C(D, x, y, 0.35, "REF-UNI"); C(D, x + w, y, 0.35, "REF-UNI"); }
  function terra(D, x, y) { L(D, x, y, x, y + 2, "REF-PE"); L(D, x - 2.2, y + 2, x + 2.2, y + 2, "REF-PE"); L(D, x - 1.4, y + 2.8, x + 1.4, y + 2.8, "REF-PE"); L(D, x - 0.6, y + 3.6, x + 0.6, y + 3.6, "REF-PE"); }
  function balao(D, x, y, nm) { C(D, x, y, 2.2, "REF-UNI"); T(D, x, y, dois(nm), 1.8, { al: "C", meio: true }); }
  /* as marcas na cor do condutor (a convenção das marcas é a de marca(), não muda) */
  var CAM_FIO = { F: "REF-FIO-F", N: "REF-FIO-N", T: "REF-FIO-PE" };
  function marcasCond(D, x, y, lista, h) { lista.forEach(function (k0, j) { marca(D, x + j * 1.3, y, 1, 0, k0, h, CAM_FIO[k0]); }); return lista.length * 1.3; }
  function mm2(v) { return fin(v) ? br(v, v % 1 ? 1 : 0) : "?"; }
  /* "Chuveiro elétrico - Banheiro": o nome em negrito e o ambiente embaixo, cada um quebrando sem cortar */
  function linhasCircuito(A0, c, w) {
    /* o separador do nome é o travessão da análise (no papel sai como hífen): o último separa o ambiente */
    var d = txt(c.desc), m = /^(.*\S)\s+[\u2014\u2013-]\s+(\S.*)$/.exec(d), nome = m ? m[1] : d, amb = m ? m[2] : "", o = [];
    A0.quebrar(nome, 2.2, w / 1.08).forEach(function (s0) { o.push({ s: s0, peso: 0.7 }); });
    if (amb) A0.quebrar(amb, TMIN, w).forEach(function (s0) { o.push({ s: s0, cor: COR_UNI.cinza }); });
    return o;
  }
  /* as fileiras do diagrama: os grupos de DR na ordem do unifilar, cada linha com a altura que o nome pede */
  function arranjoUni(A0, Q, W, lin) {
    var xB = Math.max(134, Math.min(W * 0.38, 156)), xD = xB + 28, wN = W - (xD + 72), y = 0, grupos = [];
    ordemUnifilar(Q).forEach(function (c) {
      var g = grupos[grupos.length - 1];
      if (!g || g.dr !== (c.dr || "")) { if (g) y += 3; grupos.push(g = { dr: c.dr || "", l: [] }); }
      var ls = linhasCircuito(A0, c, Math.max(30, wN)), h = Math.max(lin, ls.length * 2.8 + 2.4);
      g.l.push({ c: c, ls: ls, y: y + h / 2 }); y += h;
    });
    var H = y, y0 = 18, yAl = y0 + Math.max(14, Math.min(H * 0.4, 62));
    return { xB: xB, xD: xD, H: H, y0: y0, yAl: yAl, grupos: grupos, h: Math.max(y0 + H + 4, yAl + 46) };
  }
  function unifilar(D, A0, x, y, W, Q, medir, semLegenda, lin0) {
    var lin = lin0 || 9, U = arranjoUni(A0, Q, W, lin);
    if (medir && semLegenda) return { w: W, h: U.h };
    if (medir) return { w: W, h: U.h + 60 };
    var xB = x + U.xB, xD = x + U.xD, yAl = y + U.yAl, y0 = y + U.y0, g = Q.geral || {};
    var xG = xB - 30, xDps = xB - 14, xRede = x + 5;
    /* título no padrão das tabelas e o nome das colunas */
    T(D, x, y + 3.2, "Diagrama Unifilar (" + Q.nome + ")", 3.0, { peso: 0.7, cor: COR_UNI.tinta });
    L(D, x, y + 4.6, x + W, y + 4.6, "ELE-TAB-FORTE");
    var hy = y + 10.4;
    function cab(xx, s, un, al) {
      T(D, xx, hy, s, 2.2, { al: al, peso: 0.7, cor: COR_UNI.tinta });
      if (un) T(D, xx, hy + 3.0, un, TMIN, { al: al, cor: COR_UNI.cinza });
    }
    cab(xD + 3, "Disjuntor", "polos, A", "C"); cab(xD + 13, "Condutores", "seção, mm²", "E"); cab(xD + 46, "Fases", "", "C"); cab(xD + 67, "Carga", "W", "D"); cab(xD + 72, "Circuito", "", "E");
    L(D, xD - 8, y + 15.6, x + W, y + 15.6, "ELE-TAB-FIO");
    /* limite do quadro */
    D.ret(xG - 5, y + 7, xD + 10 - (xG - 5), U.h - 7, "REF-QGBT", cm("REF-QGBT"));   /* barramentos, DRs e disjuntores dentro; os condutores saem */
    T(D, xG - 3, y + 11, "Quadro " + Q.nome, 2.4, { peso: 0.7, cor: COR_UNI.tinta });
    /* rede, ramal, medição */
    var me = Q.medicao || {}, al = Q.alimentador || {};
    if (Q.medicao || !Q.alimentadoPor) {
      C(D, xRede, yAl, 2.4, "REF-REDE"); C(D, xRede, yAl, 1.0, "REF-REDE"); L(D, xRede, yAl - 2.4, xRede, yAl - 16, "REF-REDE"); L(D, xRede, yAl + 2.4, xRede, yAl + 16, "REF-REDE");
      T(D, xRede - 2.6, yAl - 6, "Rede BT", 2.2, { rot: -90, al: "C", cor: COR_UNI.tinta }); balao(D, xRede + 4.6, yAl + 6, 1);
      var xm0 = x + 38, wm = 32;
      L(D, xRede + 2.4, yAl, xm0 + 3, yAl, "REF-UNI");
      var nF = Math.max(1, Math.min(3, (me.fios || 4) - 1)), ram = []; for (var q = 0; q < nF; q++) ram.push("F"); ram.push("N");
      marcasCond(D, xRede + 13, yAl, ram, 1.5);
      var xr = (xRede + 2.4 + xm0) / 2 + 2;
      T(D, xr, yAl - 6.4, (me.fios || 4) + " × " + (me.condutor || "?") + " mm²", 2.2, { al: "C", cor: me.condutor ? undefined : VERM });
      T(D, xr, yAl - 3.4, "PVC 0,6/1 kV", TMIN, { al: "C", cor: COR_UNI.cinza });
      T(D, xr, yAl + 4.6, "Eletroduto", TMIN, { al: "C", cor: COR_UNI.cinza });
      T(D, xr, yAl + 7.4, "PVC Ø" + (me.eletroduto || "?") + " mm", TMIN, { al: "C", cor: me.eletroduto ? COR_UNI.cinza : VERM });
      D.ret(xm0, yAl - 9, wm, 16, "ELE-QD", cm("ELE-QD"));
      simDisjArco(D, xm0 + 3, yAl, 6); T(D, xm0 + 6, yAl - 3.4, (me.disjuntor || "?") + " A", 2.2, { al: "C", cor: me.disjuntor ? undefined : VERM });
      L(D, xm0 + 9, yAl, xm0 + 16, yAl, "REF-UNI"); R(D, xm0 + 16, yAl - 3, 11, 6, "REF-UNI"); T(D, xm0 + 21.5, yAl, "kW.h", TMIN, { al: "C", meio: true });
      T(D, xm0 + 2, yAl + 4.8, "Medição", 2.4, { peso: 0.7 }); L(D, xm0 + 27, yAl, xG, yAl, "REF-UNI");
      terra(D, xm0 + 20, yAl + 7); balao(D, xm0 + 14, yAl + 14, 2); balao(D, xm0 + 26, yAl + 14, 3);
    } else {
      L(D, x + 4, yAl, xG, yAl, "REF-UNI"); T(D, x + 4, yAl - 2.4, "do " + Q.alimentadoPor, 2.2);
    }
    if (Q.alimentador) {
      var xa = ((Q.medicao || !Q.alimentadoPor ? x + 70 : x + 4) + xG) / 2, aF = []; for (var f = 0; f < (g.polos || 3); f++) aF.push("F"); aF.push("N"); aF.push("T");
      T(D, xa, yAl - 6.4, "Alimentador", TMIN, { al: "C", cor: COR_UNI.cinza });
      marcasCond(D, xa - aF.length * 0.65, yAl, aF, 1.5);
      T(D, xa, yAl + 4.6, mm2(al.secao) + " mm²", 2.2, { al: "C", cor: fin(al.secao) ? undefined : VERM });
      if (fin(al.pe)) T(D, xa, yAl + 7.6, "PE " + mm2(al.pe) + " mm²", TMIN, { al: "C", cor: COR_UNI.cinza });
    }
    /* geral, DPS, barramento de fases */
    simDisjArco(D, xG, yAl, 7); T(D, xG + 3.5, yAl - 3.4, (g.polos ? g.polos + "P " : "") + (g.In || "?") + " A", 2.2, { al: "C", peso: 0.7, cor: g.In ? COR_UNI.tinta : VERM });
    T(D, xG + 3.5, yAl + 4.6, "Geral", TMIN, { al: "C", cor: COR_UNI.cinza });
    if (fin(g.icc)) T(D, xG + 3.5, yAl + 7.4, g.icc + " kA", TMIN, { al: "C", cor: COR_UNI.cinza });
    L(D, xG + 7, yAl, xB, yAl, "REF-UNI"); D.ponto(xDps, yAl, 0.7, COR_UNI.tinta);
    var ys = []; U.grupos.forEach(function (gr) { gr.l.forEach(function (o) { ys.push(y0 + o.y); }); });
    var yTop = Math.min(ys[0], yAl), yBot = Math.max(ys[ys.length - 1], yAl);
    L(D, xB, yTop, xB, yBot, "REF-BARRA");
    /* barras de neutro e de terra: separadas do barramento de fases */
    var yBar = yAl + 30, xN0 = xG - 24, xN1 = xG - 4, xP0 = xDps - 8, xP1 = xDps + 8;
    L(D, xG - 2, yAl, xG - 2, yBar - 8, "REF-BARRA-N"); L(D, xG - 2, yBar - 8, xN1 - 6, yBar - 8, "REF-BARRA-N"); L(D, xN1 - 6, yBar - 8, xN1 - 6, yBar, "REF-BARRA-N");
    D.ponto(xG - 2, yAl, 0.6, "#1e63c4");
    R(D, xN0, yBar, xN1 - xN0, 1.6, "REF-BARRA-N"); D.fundo(xN0, yBar, xN1 - xN0, 1.6, "#1e63c4");
    T(D, (xN0 + xN1) / 2, yBar + 5.2, "Barra N", TMIN, { al: "C", cor: COR_UNI.cinza });
    R(D, xP0, yBar, xP1 - xP0, 1.6, "REF-BARRA-PE"); D.fundo(xP0, yBar, xP1 - xP0, 1.6, "#1f8a3b");
    terra(D, xDps + 5, yBar + 1.6);
    T(D, xDps - 1, yBar + 5.2, "Barra PE", TMIN, { al: "D", cor: COR_UNI.cinza });
    if (Q.dps) {
      L(D, xDps, yAl, xDps, yAl + 8, "REF-UNI"); R(D, xDps - 3.5, yAl + 8, 7, 7, "REF-UNI"); T(D, xDps, yAl + 11.5, "DPS", TMIN, { al: "C", meio: true });
      L(D, xDps, yAl + 15, xDps, yBar, "REF-PE"); balao(D, xDps - 7, yAl + 11.5, 5);
    } else T(D, xDps, yAl + 10, "DPS: conferir", TMIN, { al: "C", cor: VERM });
    /* carga instalada e demanda: o que o antigo painel de entrada dizia */
    var inst = fin(Q.potInstVA) ? Q.potInstVA : sum(Q.circuitos, "va"), yI = yAl + 24;
    T(D, x + 2, yI, "Potência instalada", TMIN, { cor: COR_UNI.cinza }); T(D, x + 2, yI + 3.6, fin(inst) ? br(inst, 0) + " VA" : "não verificada", 2.6, { peso: 0.7, cor: fin(inst) ? COR_UNI.tinta : VERM });
    T(D, x + 2, yI + 9, "Potência demandada", TMIN, { cor: COR_UNI.cinza }); T(D, x + 2, yI + 12.6, fin(Q.demandaVA) ? br(Q.demandaVA, 0) + " VA" : "não verificada", 2.6, { peso: 0.7, cor: fin(Q.demandaVA) ? COR_UNI.tinta : VERM });
    /* DRs: cada um com o seu barramento, só com os circuitos dele */
    var drs = arr(Q.drs);
    U.grupos.forEach(function (gr) {
      var x0 = xB;
      if (gr.dr) {
        var g0 = drs.filter(function (d) { return d.id === gr.dr; })[0] || {}, a = y0 + gr.l[0].y, b = y0 + gr.l[gr.l.length - 1].y, ym = (a + b) / 2, xs = xB + 22;
        L(D, xB, ym, xB + 4, ym, "REF-UNI"); D.ponto(xB, ym, 0.8, COR_UNI.tinta);
        R(D, xB + 4, ym - 3.2, 13, 6.4, "REF-UNI"); T(D, xB + 10.5, ym, "DR" + (drs.length > 1 && g0.id ? drs.indexOf(g0) + 1 : ""), 2.2, { al: "C", meio: true, peso: 0.7 });   /* o mesmo número do painel e da montagem */
        L(D, xB + 17, ym, xs, ym, "REF-UNI");
        T(D, xB + 10.5, ym + 6, (g0.In || "?") + " A, " + (g0.mA || 30) + " mA", TMIN, { al: "C", cor: g0.In ? COR_UNI.cinza : VERM });
        if (b > a) L(D, xs, a, xs, b, "REF-BARRA");
        x0 = xs;
      }
      gr.l.forEach(function (o) {
        var c = o.c, yy = y0 + o.y, pol = c.polos || (/^(\d)F/.exec(txt(c.esquema)) || [0, 1])[1];
        D.ponto(x0, yy, 0.6, COR_UNI.tinta); L(D, x0, yy, xD, yy, "REF-UNI");
        simDisjArco(D, xD, yy, 6); T(D, xD + 3, yy - 2.4, pol + "P " + (c.disj || "?") + " A", 2.2, { al: "C", cor: c.disj ? undefined : VERM }); if (fin(c.icc)) T(D, xD + 3, yy + 3.0, c.icc + " kA", TMIN, { al: "C", cor: COR_UNI.cinza });
        L(D, xD + 6, yy, xD + 36, yy, "REF-UNI");
        var nm = c.esquema ? condMarcas(c.esquema) : ["F", "N", "T"];
        marcasCond(D, xD + 13, yy, nm, 1.4);
        T(D, xD + 13 + nm.length * 1.3 + 1.6, yy - 1.2, nm.length + " × " + mm2(c.secao) + " mm²", 2.2, { cor: fin(c.secao) ? undefined : VERM });
        if (c.cabo && c.cabo !== "Unipolar - PVC (70°C)") T(D, xD + 13 + nm.length * 1.3 + 1.6, yy + 2.8, c.cabo, TMIN, { cor: COR_UNI.cinza });
        T(D, xD + 46, yy + 0.8, c.fases ? c.fases.split("").join("+") : "?", 2.2, { al: "C", cor: c.fases ? undefined : VERM });
        T(D, xD + 67, yy + 0.8, fin(c.w) ? br(c.w, 0) : (fin(c.va) ? br(c.va, 0) : "?"), 2.2, { al: "D" });
        var xN = xD + 72, n0 = o.ls.length;
        T(D, xN, yy + 0.8 - (n0 - 1) * 1.4, c.id, 2.2, { peso: 0.7 });
        o.ls.forEach(function (ln, j) { T(D, xN + 5, yy + 0.8 - (n0 - 1) * 1.4 + j * 2.8, ln.s, ln.peso ? 2.2 : TMIN, { peso: ln.peso, cor: ln.cor || COR_UNI.tinta }); });
      });
    });
    if (semLegenda) return { w: W, h: U.h };
    /* legenda do diagrama e dos balões */
    var yL = y + U.h + 6;
    return { w: W, h: yL + legendaUnifilar(D, A0, x + 2, yL, W * 0.48, Q) - y };
  }
  /* legenda do unifilar separada do diagrama: no arranjo de planta grande ela vai para a coluna dos detalhes */
  function legendaUnifilar(D, A0, xl, y0, wq, Q, medir) {
    var yL = y0, g = Q.geral || {}, me2 = Q.medicao || {};
    var bl = [[1, "REDE DE BAIXA TENSÃO DA CONCESSIONÁRIA"], [2, "CONDUTOR DE ATERRAMENTO " + (me2.aterramento ? me2.aterramento + " mm²" : "(conferir na norma da concessionária)")],
      [3, "HASTE DE ATERRAMENTO" + (me2.hastes ? " (" + me2.hastes + " un.)" : "") + " - " + (me2.fonte || "padrão da concessionária")], [4, "DISJUNTOR GERAL " + (g.In || "?") + " A " + (g.polos === 3 ? "TRIPOLAR" : (g.polos === 2 ? "BIPOLAR" : ""))],
      [5, Q.dps ? "DPS CLASSE " + (Q.dps.classe || "II") + ", Uc " + (Q.dps.uc || "?") + " V, " + (Q.dps.classe === "I" ? "Iimp " + String(Q.dps.iimp).replace(".", ",") : "In " + (Q.dps.in || "?")) + " kA" + (Q.dps.qtd ? " (" + Q.dps.qtd + " un.)" : "") : "DPS - conferir"],
      [6, "DR 30 mA (NBR 5410 5.1.3.2.2) - corrente nominal no diagrama"]];
    var sim = [["disj", "DISJUNTOR TERMOMAGNÉTICO (polos e corrente acima)"], ["dr", "INTERRUPTOR DIFERENCIAL RESIDUAL (DR) 30 mA"], ["barra", "BARRAMENTO DE FASES"],
      ["barraN", "BARRA DE NEUTRO"], ["barraPE", "BARRA DE TERRA (PE)"], ["cond", "CONDUTORES: FASE, NEUTRO E TERRA (PE)"], ["terra", "ATERRAMENTO"]];
    if (medir) { yL += 4 + sim.length * 5 + 1.5; bl.forEach(function (b) { yL += 5.4 + (A0.quebrar(b[1], TMIN, wq).length - 1) * 2.4; }); return yL - y0; }
    T(D, xl, yL, "DIAGRAMA UNIFILAR - SEM ESCALA", 2.0); yL += 4;
    sim.forEach(function (s) {
      if (s[0] === "disj") { simDisjArco(D, xl + 2, yL, 6); L(D, xl - 2, yL, xl + 2, yL, "REF-UNI"); L(D, xl + 8, yL, xl + 12, yL, "REF-UNI"); }
      else if (s[0] === "dr") { R(D, xl + 2, yL - 2, 6, 4, "REF-UNI"); T(D, xl + 5, yL, "DR", TMIN, { al: "C", meio: true }); }
      else if (s[0] === "barra") L(D, xl, yL, xl + 10, yL, "REF-BARRA");
      else if (s[0] === "barraN") D.fundo(xl, yL - 0.8, 10, 1.6, "#1e63c4");
      else if (s[0] === "barraPE") D.fundo(xl, yL - 0.8, 10, 1.6, "#1f8a3b");
      else if (s[0] === "cond") { L(D, xl - 1, yL, xl + 11, yL, "REF-UNI"); marcasCond(D, xl + 3, yL, ["F", "N", "T"], 1.4); }
      else terra(D, xl + 5, yL - 2);
      T(D, xl + 16, yL + 0.6, s[1], 1.7); yL += 5;
    });
    yL += 1.5;
    bl.forEach(function (b) { balao(D, xl + 4, yL, b[0]); var ls = A0.quebrar(b[1], TMIN, wq); ls.forEach(function (s0, j) { T(D, xl + 9, yL + 0.6 + j * 2.4, s0, 1.7, { cor: /conferir|\?/.test(s0) ? VERM : undefined }); }); yL += 5.4 + (ls.length - 1) * 2.4; });
    return yL - y0;
  }
  function ordemUnifilar(Q) { var sem = Q.circuitos.filter(function (c) { return !c.dr; }), com = []; arr(Q.drs).forEach(function (g) { Q.circuitos.forEach(function (c) { if (c.dr === g.id) com.push(c); }); }); Q.circuitos.forEach(function (c) { if (c.dr && com.indexOf(c) < 0) com.push(c); }); return sem.concat(com); }
  function condMarcas(esq) { var m = /^(\d)F/.exec(esq), o = [], nF = m ? +m[1] : 1, i; for (i = 0; i < nF; i++) o.push("F"); if (/N/.test(esq)) o.push("N"); if (/T/.test(esq)) o.push("T"); return o; }
  function sum(lst, k) { var s = 0, any = false; arr(lst).forEach(function (o) { if (fin(o[k])) { s += o[k]; any = true; } }); return any ? s : null; }

  /* algum eletroduto marcado com cabo 0,6/1 kV (o enterrado): as notas não podem dizer só 450/750 V */
  function tem1kv(PQ) { var k = PQ && PQ._A && PQ._A.cabo1kv; return !!(k && Object.keys(k).length); }
  /* NOTAS GERAIS (ao lado do unifilar, como a referência) */
  function notasGerais(PQ) {
    return ["NA MEDIÇÃO E NO QUADRO É OBRIGATÓRIA A IDENTIFICAÇÃO DOS CONDUTORES POR CORES (NBR 5410 6.1.5.3): FASE VERMELHO (A, B E C IDENTIFICADAS POR ANILHA); NEUTRO AZUL-CLARO; TERRA (PE) VERDE; RETORNO PRETO (PADRÃO RA).",
      "OS CONDUTORES DAS DERIVAÇÕES DEVEM SER IDENTIFICADOS NAS CAIXAS DE PASSAGEM, A MONTANTE E A JUSANTE DO DISJUNTOR GERAL.",
      "CONDUTORES DE COBRE, ISOLAÇÃO PVC 70 °C, 450/750 V NOS CIRCUITOS TERMINAIS; 0,6/1 kV NO RAMAL ENTERRADO" + (tem1kv(PQ) ? " E NOS TRECHOS DE ELETRODUTO MARCADOS COM ESSE CABO" : "") + ".",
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
    /* ⚠ UM DESENHO DE QUADRO SÓ (18/12/2026, pente fino): a folha tinha o "Quadro Distribuição" do motor antigo (outra arrumação) e este
       detalhe dizendo "31 módulos DIN" — contava PEÇAS, enquanto o resumo e o memorial contam MÓDULOS (polos: geral, DPS, DR de 2, cada
       disjuntor, mais a reserva da Tabela 59) e diziam 46. Agora o detalhe arruma as peças na ordem do unifilar (geral, DPS, circuitos sem
       DR, cada DR seguido dos seus), desenha a reserva e escreve a MESMA conta da análise (Z.modulos) e os espaços do quadro escolhido. */
    /* ⚠ UMA ORDEM SÓ (28/12/2026): este detalhe punha os circuitos sem DR primeiro e em 3 filas; o painel da mesma folha e o quadro 3D põem
       cada DR com os seus e em 4 fileiras. Quem monta lia duas ordens na mesma prancha. Agora as peças vêm da arrumação do quadro do modelo
       (Q._arranjo); a ordem do unifilar fica só para o projeto trazido de outro programa, que não tem quadro 3D. */
    var mods = Q._arranjo ? Q._arranjo.mods : modulosQuadro(Q);
    var w = 92, wm0 = Q._arranjo ? Math.min(6.7, 81 / Q._arranjo.capFil) : 4.8, lw = 0, filas = 1;
    function quebra(m, ocup) { return Q._arranjo ? m.novaFila : 6 + ocup + m.w * wm0 > w - 5; }
    mods.forEach(function (m) { if (quebra(m, lw)) { filas++; lw = 0; } lw += m.w * wm0; });
    var h = 22 + filas * 18;
    /* ⚠ 34 mm à esquerda para as chamadas (eram 30): com 26 mm de texto o "DISJUNTOR GERAL 80 A" (27,7 mm a 2 mm) quebrava em "80 / A" */
    if (medir) return { w: w + 38, h: h + 18 };
    var x0 = x + 34, y0 = y + 6;
    R(D, x0, y0, w, h, "REF-DET"); D.ret(x0 + 2, y0 + 2, w - 4, h - 4, "ELE-QD", cm("ELE-QD"));
    T(D, x0 + w / 2, y0 + 7, "BARRAMENTO DE NEUTRO", 1.5, { al: "C" }); for (var b = 0; b < 12; b++) C(D, x0 + 14 + b * 3.6, y0 + 10, 0.6, "REF-DET-F"); R(D, x0 + 11, y0 + 8.6, 46, 2.8, "REF-DET-CIANO");
    var mx = x0 + 6, my = y0 + 15, wm = wm0;
    mods.forEach(function (m) {
      if (quebra(m, mx - x0 - 6)) { mx = x0 + 6; my += 18; }
      if (m.reserva) { D.ret(mx, my, m.w * wm, 12, "REF-DET-F", cm("REF-DET-F") + ' stroke-dasharray="1 0.8"'); if (!m.livre) T(D, mx + m.w * wm / 2 + 0.7, my + 11.4, "RES", TMIN, { rot: -90 }); mx += m.w * wm; return; }
      R(D, mx, my, m.w * wm, 12, m.cor); R(D, mx + 0.5, my + 4, m.w * wm - 1, 3.6, "REF-DET-F");
      var deitado = A0.largTexto(String(m.t), TMIN) > m.w * wm - 0.4;   /* não cabe deitado no módulo: em pé */
      if (deitado) T(D, mx + m.w * wm / 2 + 0.7, my + 11.4, m.t, TMIN, { rot: -90 }); else T(D, mx + m.w * wm / 2, my + 10.8, m.t, TMIN, { al: "C" }); mx += m.w * wm;
    });
    T(D, x0 + w / 2, y0 + h - 6.8, "BARRAMENTO DE PROTEÇÃO (PE)", 1.5, { al: "C" }); R(D, x0 + 11, y0 + h - 5.4, 46, 2.8, "REF-DET-MAG");
    /* chamadas */
    var ch = [["DISJUNTOR GERAL " + ((Q.geral && Q.geral.In) || "?") + " A", y0 + 18], ["DPS - PROTEÇÃO CONTRA SURTOS", y0 + 22], ["TRILHO DIN 35 mm", y0 + 28], ["TAMPA INTERNA (ESPELHO) ISOLANTE: NENHUM CONTATO COM BARRAMENTO OU CONEXÃO SOB TENSÃO", y0 + h - 14]];
    /* ⚠ 18/12/2026: com uma fila só (h = 40) a chamada da tampa (h − 14) caía em cima da do trilho (y0 + 28) — as chamadas agora
       descem em sequência, cada uma depois do fim da anterior, quebradas no tamanho em que saem (piso de 2 mm) */
    var yFimCh = -1e9;
    ch.forEach(function (c0) { var yc = Math.max(c0[1], yFimCh + 1.2), ls = A0.quebrar(c0[0].replace(/ (A|mm)\b/g, "\u0001$1"), TMIN, 30).map(function (s1) { return s1.replace(/\u0001/g, " "); });   /* o número não se separa da unidade ("80 A", "35 mm") */ L(D, x0, yc, x0 - 4, yc, "REF-DET-F"); ls.forEach(function (s0, j) { T(D, x0 - 4.5, yc + j * 2.6 + 0.7, s0, TMIN, { al: "D" }); }); yFimCh = yc + (ls.length - 1) * 2.6 + 1.6; });
    T(D, x0, y0 + h + 5, "DETALHE - MONTAGEM DO " + Q.nome, 2.8, { peso: 0.2 }); L(D, x0, y0 + h + 6, x0 + w, y0 + h + 6, "REF-DET");
    var cnt = contaModulos(Q, modulosQuadro(Q));   /* a conta é a da análise (por polo), a mesma do resumo e do memorial */
    var gz = Q._arranjo && mods[0] && mods[0].tipo === "geral" && Q.geral && mods[0].w > (Q.geral.polos || 1) ? " · o geral ocupa " + mods[0].w + " espaços" : "";
    T(D, x0, y0 + h + 9.5, "SEM ESCALA · " + cnt.texto + gz, TMIN, { attr: ' data-modulos="' + cnt.total + '"' });
    return { w: w + 38, h: h + 18 };
  }
  /* a arrumação do quadro do modelo (a do js/elepainel.js, conferida peça a peça com a do 3D): itens na ordem do trilho, com a troca de fileira marcada */
  function arranjoDoModelo(PQ, Q, avaliarFam) {
    var EPN = dep("ElePainel", "./elepainel.js"), r, l, f = 0, rs = fin(Q.reserva) ? Q.reserva : 0; if (!EPN || !PQ || !PQ._A) return null;
    try { r = EPN.deAnalise(PQ._A, { estado: PQ._estado, avaliarFam: avaliarFam }); if (!r.ok) return null; l = EPN.layout(r.dados); } catch (e) { return null; }
    return { capFil: l.capFil, mods: l.itens.map(function (it) {
      var c = it.tipo === "disj" ? r.dados.circ[it.i] : null, o = it.tipo === "geral" ? { t: "DG", cor: "REF-DET" } : it.tipo === "dps" ? { t: "DPS", cor: "REF-DET-MAG" } : it.tipo === "dr" ? { t: "DR" + (r.dados.drs.length > 1 ? it.j + 1 : ""), cor: "REF-DET-MAG" } : c ? { t: c.id, cor: "REF-DET", circ: c.id } : { t: "RES", reserva: true, livre: rs-- <= 0 };
      o.w = it.mod; o.tipo = c ? "disjuntor" : it.tipo; o.novaFila = it.fileira !== f; f = it.fileira; return o;
    }) };
  }
  /* as peças do quadro na ordem do unifilar (ordemUnifilar): geral, DPS, circuitos sem DR, cada DR seguido dos seus; depois a reserva */
  function modulosQuadro(Q) {
    var mods = [], drPor = {};
    mods.push({ t: "DG", w: Q.geral && Q.geral.polos ? Q.geral.polos : 3, cor: "REF-DET", tipo: "geral" });
    if (Q.dps) for (var dp = 0; dp < (Q.dps.qtd || 4); dp++) mods.push({ t: "DPS", w: 1, cor: "REF-DET-MAG", tipo: "dps" });
    arr(Q.drs).forEach(function (g) { drPor[g.id] = g; });
    arr(Q.circuitos).forEach(function (c) { if (!c.dr || !drPor[c.dr]) mods.push({ t: c.id, w: c.polos || 1, cor: "REF-DET", tipo: "disjuntor", circ: c.id }); });
    arr(Q.drs).forEach(function (g) {
      mods.push({ t: "DR", w: 2, cor: "REF-DET-MAG", tipo: "dr", dr: g.id });
      arr(Q.circuitos).forEach(function (c) { if (c.dr === g.id) mods.push({ t: c.id, w: c.polos || 1, cor: "REF-DET", tipo: "disjuntor", circ: c.id }); });
    });
    for (var r = 0; r < (fin(Q.reserva) ? Q.reserva : 0); r++) mods.push({ t: "RES", w: 1, reserva: true, tipo: "reserva" });
    return mods;
  }
  /* a conta de módulos que vai escrita no detalhe: a soma das larguras desenhadas; com a análise, ela TEM de bater com Z.modulos (resumo e memorial) */
  function contaModulos(Q, mods) {
    var oc = 0, rs = 0; mods.forEach(function (m) { if (m.reserva) rs += m.w; else oc += m.w; });
    var tot = oc + rs, txt0 = tot + " módulos DIN (" + oc + " ocupados + " + rs + " de reserva)" + (fin(Q.espacos) ? " · quadro de " + Q.espacos + " espaços" : "");
    if (fin(Q.modulos) && Q.modulos !== tot) txt0 += " · CONFERIR: a análise conta " + Q.modulos;
    return { total: tot, ocupados: oc, reserva: rs, texto: txt0 };
  }
  /* os dois QR do painel do quadro (diagrama da porta e etiquetas), sem redesenhar o quadro: ele já está na folha com as peças */
  function blocoQR(EPN, PQ, o, avisos) {
    if (!PQ || !PQ._A || !EPN.deAnalise) return null;
    var r, qr; try { r = EPN.deAnalise(PQ._A, { estado: PQ._estado, avaliarFam: o.avaliarFam, rev: o.rev, data: o.data }); if (!r.ok) { avisos.push("Painel do quadro: " + r.motivo); return null; } qr = EPN.prepararQR(r.dados, {}); } catch (e) { avisos.push("Painel do quadro: " + (e && e.message ? e.message : e)); return null; }
    arr(qr.avisos).forEach(function (a) { avisos.push(a); });
    var P = arr(qr.partes); if (!P.length) return null;
    var lista = P.length === 1 ? [[P[0].diagrama, "Diagrama do painel"], [P[0].etiquetas, "Etiquetas dos disjuntores"]] : P.slice(0, 2).map(function (p, k) { return [p.diagrama, "Painel, parte " + (k + 1) + " de " + P.length]; });
    var BW = 120;
    return { nome: "QR Codes do painel do quadro", w: BW, des: function (D, x, y) {
      D.texto(x, y + 3.2, "QR Codes do painel " + r.dados.q, 3.0, { peso: 0.7, attr: ' data-cam="ELE-TEXTO"' }); D.linha(x, y + 4.8, x + BW, y + 4.8, "REF-DET", ' data-cam="ELE-TAB-FORTE"');
      var lado = 56, yq = y + 8;
      lista.forEach(function (q, i) {
        var m = q[0], mm = lado / (m.n + 8), xq = x + (i ? BW - lado : 0); D.fundo(xq, yq, lado, lado, "#ffffff");
        for (var lin = 0; lin < m.n; lin++) { var c = 0; while (c < m.n) { if (!m.escuro(lin, c)) { c++; continue; } var c2 = c; while (c2 + 1 < m.n && m.escuro(lin, c2 + 1)) c2++;
          var a = xq + (4 + c) * mm, b = yq + (4 + lin) * mm, w = (c2 - c + 1) * mm; D.cheio([[a, b], [a + w, b], [a + w, b + mm], [a, b + mm]], "#000000", ' data-qr="1"'); c = c2 + 1; } }
        D.texto(xq + lado / 2, yq + lado + 3.5, q[1], 2.4, { al: "C", peso: 0.7, attr: ' data-cam="ELE-TEXTO"' });
      });
      D.texto(x, yq + lado + 9, "Aponte a câmera do celular para o QR, abra o painel e toque em Imprimir.", 2.2, { attr: ' data-cam="ELE-TEXTO"' });
      return yq + lado + 10 - y;
    } };
  }

  /* tensão de fase do projeto = a dos circuitos F+N (a tomada liga fase-neutro). ⚠ Antes era "127 V" fixo: projeto em 220 V
     saía com o detalhe errado. Sem circuito F+N com tensão, a tensão é omitida (não se adivinha). */
  function tensaoFase(PQ) {
    var cont = {}; arr(PQ && PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { var v = Number(c.tensao); if (/^F\+N/.test(txt(c.esquema)) && v > 0) cont[v] = (cont[v] || 0) + 1; }); });
    var m = null, mv = 0; Object.keys(cont).forEach(function (k) { if (cont[k] > mv) { mv = cont[k]; m = Number(k); } }); return m;
  }
  /* os tipos de tomada que o PROJETO usa (módulos e corrente), com a tensão dos circuitos que as alimentam: é o que o detalhe de polarização desenha.
     Sem modelo (orçamento trazido de outro programa), a tomada 4×2 de um módulo na tensão dos circuitos F+N */
  function tiposTomada(PQ) {
    var A = PQ && PQ._A, est = PQ && PQ._estado, volt = {}, por = {}, L = [];
    var vq = {}; arr(PQ && PQ.quadros).forEach(function (Q) { arr(Q.circuitos).forEach(function (c) { vq[c.id] = c.tensao; }); });   /* a tensão é a do quadro de cargas da folha */
    arr(A && A.circuitos).forEach(function (c) { arr(c.pontos).forEach(function (id) { var k0 = txt(c.id).replace(/^C/, ""); volt[id] = Number(vq.hasOwnProperty(k0) ? vq[k0] : c.tensao) || 0; }); });
    var fams = est && est.familias; if (fams && !Array.isArray(fams)) fams = Object.keys(fams).map(function (k) { return fams[k]; });
    arr(fams).forEach(function (f) {
      if (!f || f.famId !== "ra-tomada") return;
      var m = /^t(\d+)(?:x(\d+))?$/.exec(txt(f.tipoId) || "t10") || [], I = +(f.inst && f.inst.Corrente_A || m[1] || 10), n = +(f.inst && f.inst.Modulos || m[2] || 1), k = n + "|" + I;
      var t = por[k]; if (!t) { t = por[k] = { n: n, I: I, V: [], q: 0 }; L.push(t); }
      t.q++; var v = volt[f.id]; if (v > 0 && t.V.indexOf(v) < 0) t.V.push(v);
    });
    L.forEach(function (t) { t.V.sort(function (a, b) { return a - b; }); });
    L.sort(function (a, b) { return b.q - a.q; });
    if (!L.length && !A) {
      var tem = arr(PQ && PQ.quadros).some(function (Q) { return arr(Q.circuitos).some(function (c) { return c.tom && Object.keys(c.tom).length; }); }), V = tensaoFase(PQ);
      if (tem) L.push({ n: 1, I: 10, V: V ? [V] : [], q: null });
    }
    return L;
  }
  /* DETALHE DA CAIXA DE PASSAGEM EM ALVENARIA — corte e planta com cotas (mm). Medidas = padrão adotado pela RA para a caixa de 30x30x40 cm
     da legenda (não há norma ABNT para a caixa em alvenaria; a da concessionária, quando houver, manda).
     ⚠ Acabamento de prancha técnica (19/12/2026, "o detalhe da caixa de passagem ficou muito feio"): o texto da prancha tem letra mínima de 2,0 mm
     (TMIN) e o detalhe antigo, desenhado com letra de 1,4-1,6 mm, tinha o texto da tampa cortado pela cota 300, "CORTE" colado na cota, a nota do
     concreto por cima do eletroduto, a tampa "flutuando" no terreno e a cota 450 em cima do desenho. Agora: textos sempre FORA do desenho, com chamada
     (linha + seta); cotas com linha de chamada, traço oblíquo e o número ACIMA da linha; eletroduto entra pela parede; cabo em curva suave com a pena
     "Fiação" e o eletroduto com a pena "Eletroduto no piso" (a mesma da tabela de penas); tampa assentada na alvenaria com o nível do terreno
     coerente; hachura de parede e brita (pedrisco proporcional); fundo sem laje (dreno). O teste geométrico está em tools/test-ele-prancha-caixa-detalhe.js. */
  function detalheCaixaPassagem(D, A0, x, y, medir) {
    var k = 0.105, kp = 0.07, w = 184, h = 88; if (medir) return { w: w, h: h + 10 };
    var parede = 90, int = 300, prof = 400, brita = 100, tampa = 50, ext = int + 2 * parede, ye = 170, dTub = 15, solo = 230, ponta = 190, H = 2.0;
    var ox = x + 44, oy = y + 14, sx = function (mm) { return ox + mm * k; }, sy = function (mm) { return oy + mm * k; };
    var PRETO = "#000", COTAC = COR.alta;
    function seta(px, py, ux, uy) { var t = 1.8, wd = 0.5, bx = px + ux * t, by = py + uy * t; CH(D, [[px, py], [bx - uy * wd, by + ux * wd], [bx + uy * wd, by - ux * wd]], PRETO, "REF-DET"); }
    /* chamada: linha da nota até o ponto do desenho, com seta na ponta que toca o desenho */
    function chamada(xa, ya, xb, yb) { L(D, xa, ya, xb, yb, "REF-DET-F"); var d = Math.sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya)) || 1; seta(xb, yb, (xa - xb) / d, (ya - yb) / d); }
    /* hachura a 45° dentro de um retângulo (papel), deixando de fora as faixas "vaos" */
    function hachura(x0, y0, x1, y1, passo, cam, vaos) {
      for (var c = x0 - y1; c < x1 - y0; c += passo) {
        var xa = Math.max(x0, y0 + c), xb = Math.min(x1, y1 + c); if (xb - xa < 0.3) continue;
        var pedacos = [[xa, xb]];
        (vaos || []).forEach(function (v) {
          var va = Math.max(v[0], v[1] + c), vb = Math.min(v[2], v[3] + c), nova = [];   /* x onde a reta está dentro da faixa vertical v[1]..v[3] */
          pedacos.forEach(function (p) { if (vb <= p[0] || va >= p[1]) { nova.push(p); return; } if (va > p[0]) nova.push([p[0], va]); if (vb < p[1]) nova.push([vb, p[1]]); });
          pedacos = nova;
        });
        pedacos.forEach(function (p) { if (p[1] - p[0] > 0.3) L(D, p[0], p[0] - c, p[1], p[1] - c, cam); });
      }
    }
    /* grão de brita/pedrisco: polígono irregular de 6 pontos, tamanho 5-11 mm reais (brita nº 1 = 9,5 a 19 mm) */
    var sem = 7; function rnd() { sem = (sem * 1103515245 + 12345) % 2147483648; return sem / 2147483648; }
    function grao(cx, cy, r) { var p = [], a0 = rnd() * 6.28; for (var g = 0; g < 6; g++) { var a = a0 + g * Math.PI / 3, rr = r * (0.7 + 0.5 * rnd()); p.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a) * 0.8]); } PL(D, p, "REF-DET-F", true); }
    /* cotas: linha com traço oblíquo nas pontas, linhas de chamada e o número ACIMA da linha (vertical: à esquerda, lido de baixo para cima) */
    function cH(xa, xb, yd, yo, s) {
      L(D, xa, yd, xb, yd, "REF-COTA"); [xa, xb].forEach(function (xx) { L(D, xx, yo + 0.8, xx, yd + 1.2, "REF-COTA"); L(D, xx - 0.7, yd + 0.7, xx + 0.7, yd - 0.7, "REF-COTA"); });
      T(D, (xa + xb) / 2, yd - 0.9, s, H, { al: "C", cor: COTAC });
    }
    function cV(xd, ya, yb, xo, s) {
      L(D, xd, ya, xd, yb, "REF-COTA"); [ya, yb].forEach(function (yy) { L(D, xo + (xd > xo ? 0.8 : -0.8), yy, xd + (xd > xo ? 1.2 : -1.2), yy, "REF-COTA"); L(D, xd - 0.7, yy + 0.7, xd + 0.7, yy - 0.7, "REF-COTA"); });
      T(D, xd - 0.9, (ya + yb) / 2, s, H, { al: "C", rot: -90, cor: COTAC });
    }
    function titulo(cx, yb, s) { var wt = T(D, cx, yb, s, 2.6, { al: "C", peso: 0.2 }); L(D, cx - wt / 2, yb + 1.3, cx + wt / 2, yb + 1.3, "REF-DET"); }
    var yBase = sy(prof), yDim = yBase + 19, vaoTub = [-1e5, sy(ye - dTub), 1e5, sy(ye + dTub)];
    /* terreno: o nível do terreno é o topo da tampa (tampa faceando o piso); abaixo dele, o solo hachurado só junto ao nível */
    L(D, sx(-solo), sy(-tampa), sx(parede - 40), sy(-tampa), "REF-DET"); L(D, sx(parede + int + 40), sy(-tampa), sx(ext + solo), sy(-tampa), "REF-DET");
    for (var i = -solo + 12; i < ext + solo - 12; i += 40) { if (i > -20 && i < ext + 20) continue; L(D, sx(i), sy(-tampa), sx(i - 28), sy(-tampa + 34), "REF-HACH"); }
    /* paredes de bloco: contorno interrompido onde o eletroduto atravessa + hachura a 45° */
    [[0, parede], [parede + int, ext]].forEach(function (pp) {
      var xa = sx(pp[0]), xb = sx(pp[1]), yt = sy(0), yf = sy(prof), ya = sy(ye - dTub), yb2 = sy(ye + dTub);
      L(D, xa, yt, xb, yt, "REF-DET"); L(D, xa, yf, xb, yf, "REF-DET");
      [xa, xb].forEach(function (xx) { L(D, xx, yt, xx, ya, "REF-DET"); L(D, xx, yb2, xx, yf, "REF-DET"); });
      hachura(xa, yt, xb, yf, 2.2, "REF-HACH", [[xa, ya, xb, yb2]]);
    });
    /* tampa de concreto assentada nas duas paredes (apoio de 40 mm de cada lado), faceando o terreno; alça embutida (traço fino) */
    R(D, sx(parede - 40), sy(-tampa), (int + 80) * k, tampa * k, "REF-DET");
    PL(D, [[sx(ext / 2 - 50), sy(-tampa + 10)], [sx(ext / 2 - 50), sy(-14)], [sx(ext / 2 + 50), sy(-14)], [sx(ext / 2 + 50), sy(-tampa + 10)]], "REF-DET-F");
    /* fundo em brita nº 1 (dreno): contorno + grãos de pedrisco em proporção */
    R(D, sx(parede), sy(prof - brita), int * k, brita * k, "REF-DET-F");
    for (var gy = 0; gy < 5; gy++) for (var gx = 0; gx < 15; gx++) grao(sx(parede + 10 + gx * 20 + rnd() * 8), sy(prof - brita + 12 + gy * 19 + rnd() * 5), (4.5 + rnd() * 4) * k);
    /* eletrodutos (pena "Eletroduto no piso"): entram pela parede a 180 mm do fundo da brita; ponta com marca de interrupção */
    function eletroduto(xa, xb, xbreak) {
      L(D, sx(xa), sy(ye - dTub), sx(xb), sy(ye - dTub), "REF-EL-PISO"); L(D, sx(xa), sy(ye + dTub), sx(xb), sy(ye + dTub), "REF-EL-PISO");
      PL(D, [[sx(xbreak), sy(ye - dTub - 8)], [sx(xbreak) + 0.9, sy(ye - 6)], [sx(xbreak) - 0.9, sy(ye + 6)], [sx(xbreak), sy(ye + dTub + 8)]], "REF-DET-F");
    }
    eletroduto(-ponta, parede + 30, -ponta); eletroduto(parede + int - 30, ext + ponta, ext + ponta);
    /* cabo: curva suave (pena "Fiação"), com folga no vão da caixa */
    var cab = []; for (var a = 0; a <= 44; a++) { var xm = -ponta + 20 + (ext + 2 * ponta - 40) * a / 44, tt = (xm - parede) / int, sag = (tt > 0 && tt < 1) ? 55 * Math.pow(Math.sin(Math.PI * tt), 2) : 0; cab.push([sx(xm), sy(ye + sag)]); }
    PL(D, cab, "REF-FIO");
    /* chamadas (texto FORA do desenho, linha + seta) */
    var wt1 = T(D, x + 0.5, sy(-tampa) - 3.6, "TAMPA DE CONCRETO 50 mm COM ALÇA", H);
    chamada(x + 0.5 + wt1 + 0.8, sy(-tampa) - 4.4, sx(parede + 25), sy(-tampa) + 0.2);
    ["CONCRETAR 50 cm NA ENTRADA", "E NA SAÍDA DOS ELETRODUTOS", "(EVITA FURTO DOS CABOS)"].forEach(function (ln, q) { T(D, x + 0.5, sy(ye + dTub) + 10.5 + q * 2.8, ln, H); });
    chamada(x + 27, sy(ye + dTub) + 8.6, x + 27, sy(ye + dTub) + 0.2);
    var yAlv = sy(ye + dTub) + 10.5 + 2.8 * 3 + 0.4, wt3 = T(D, x + 0.5, yAlv, "ALVENARIA DE BLOCO", H);
    chamada(x + 0.5 + wt3 + 0.8, yAlv - 0.8, sx(0) - 0.1, yAlv - 0.8);
    [60, 150, 240].forEach(function (mm) { var xa = sx(parede + mm); L(D, xa, yBase + 0.8, xa, yBase + 5.2, "REF-DET-F"); seta(xa, yBase + 6.2, 0, -1); });
    T(D, sx(ext / 2), yBase + 10.4, "BRITA Nº 1 - 100 mm", H, { al: "C" }); T(D, sx(ext / 2), yBase + 13.2, "FUNDO SEM LAJE (DRENO)", H, { al: "C" });
    /* cotas do corte: parede | vão | parede embaixo; profundidade útil e brita; altura total (tampa + caixa) */
    cH(sx(0), sx(parede), yDim, yBase, String(parede)); cH(sx(parede), sx(parede + int), yDim, yBase, String(int)); cH(sx(parede + int), sx(ext), yDim, yBase, String(parede));
    cV(sx(ext + 240), sy(0), sy(prof - brita), sx(ext), String(prof - brita)); cV(sx(ext + 240), sy(prof - brita), sy(prof), sx(ext), String(brita));
    cV(sx(ext + 330), sy(-tampa), sy(prof), sx(ext), String(prof + tampa));
    titulo(sx(ext / 2), yDim + 7.6, "CORTE");
    /* planta: parede em hachura, vão interno CENTRADO, eletrodutos entrando/saindo, cabo com folga e fundo de brita */
    var pe = ext * kp, pp = parede * kp, pi = int * kp, py = yDim - 7 - pe, px = sx(ext + 330) + 16, yc = py + pe / 2, td = dTub * kp, st = 70 * kp;
    function sqx(m) { return px + m * kp; } function sqy(m) { return py + m * kp; }
    L(D, px, py, px + pe, py, "REF-DET"); L(D, px, py + pe, px + pe, py + pe, "REF-DET");
    [px, px + pe, px + pp, px + pp + pi].forEach(function (xx) { L(D, xx, py + (xx === px || xx === px + pe ? 0 : pp), xx, yc - td, "REF-DET"); L(D, xx, yc + td, xx, py + pe - (xx === px || xx === px + pe ? 0 : pp), "REF-DET"); });
    L(D, px + pp, py + pp, px + pp + pi, py + pp, "REF-DET"); L(D, px + pp, py + pp + pi, px + pp + pi, py + pp + pi, "REF-DET");
    [[px, py, px + pe, py + pp], [px, py + pe - pp, px + pe, py + pe], [px, py + pp, px + pp, py + pe - pp], [px + pp + pi, py + pp, px + pe, py + pe - pp]].forEach(function (b) { hachura(b[0], b[1], b[2], b[3], 1.8, "REF-HACH", [[-1e5, yc - td, 1e5, yc + td]]); });
    for (var q = 0; q < 26; q++) grao(px + pp + 1.6 + rnd() * (pi - 3.2), py + pp + 1.6 + rnd() * (pi - 3.2), (4.5 + rnd() * 4) * kp);
    [[px - st, px + pp + 30 * kp], [px + pp + pi - 30 * kp, px + pe + st]].forEach(function (s0) { L(D, s0[0], yc - td, s0[1], yc - td, "REF-EL-PISO"); L(D, s0[0], yc + td, s0[1], yc + td, "REF-EL-PISO"); });
    var cabp = []; for (var b2 = 0; b2 <= 36; b2++) { var xm2 = -70 + (ext + 140) * b2 / 36, t2 = (xm2 - parede) / int, off = (t2 > 0 && t2 < 1) ? 75 * Math.pow(Math.sin(Math.PI * t2), 2) : 0; cabp.push([sqx(xm2), yc + off * kp]); }
    PL(D, cabp, "REF-FIO");
    cH(sqx(0), sqx(parede), py + pe + 9, py + pe, String(parede)); cH(sqx(parede), sqx(parede + int), py + pe + 9, py + pe, String(int)); cH(sqx(parede + int), sqx(ext), py + pe + 9, py + pe, String(parede));
    cV(px - 11, py, py + pe, px, String(ext));
    titulo(px + pe / 2, yDim + 7.6, "PLANTA");
    T(D, x, y + h + 2, "DETALHE - CAIXA DE PASSAGEM EM ALVENARIA 30x30x40 cm", 2.8, { peso: 0.2 }); L(D, x, y + h + 3, x + w * 0.55, y + h + 3, "REF-DET");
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
    ["fiacao", "CONDUTORES: FASE VERMELHO, NEUTRO AZUL-CLARO, TERRA VERDE E RETORNO PRETO"], ["cp", "CAIXA DE PASSAGEM EM ALVENARIA 30x30x40 cm"],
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
    if (k === "fiacao") {
      L(D, cx - 9, cy, cx + 9, cy, "REF-EL-TETO");
      /* cada marca com um quadradinho da cor do condutor embaixo: a legenda diz a cor que o eletricista compra e que o 3D mostra */
      [["F", -4.5], ["N", -1.5], ["T", 1.5], ["R", 4.5]].forEach(function (q) { var x0 = cx + q[1]; marca(D, x0, cy, 1, 0, q[0]); CH(D, [[x0 - 0.7, cy + 2.0], [x0 + 0.7, cy + 2.0], [x0 + 0.7, cy + 3.4], [x0 - 0.7, cy + 3.4]], COR_COND[q[0]]); });
      return;
    }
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
      "TODOS OS CIRCUITOS TÊM CONDUTOR DE PROTEÇÃO (PE) LIGADO AO ATERRAMENTO DO QUADRO; A RESISTÊNCIA DE ATERRAMENTO DEVE SER MEDIDA E REGISTRADA (CRITÉRIO RA: ATÉ 10 OHMS).",
      "ELETRODUTOS NÃO COTADOS: " + textoPadrao(PQ) + ". FIOS NÃO COTADOS: " + br(PQ.secaoPadrao || 2.5, 1) + " mm², ISOLAÇÃO PVC 450/750 V ANTICHAMA" + (tem1kv(PQ) ? " (NOS TRECHOS MARCADOS COMO 0,6/1 kV, CABO 0,6/1 kV)" : "") + ".",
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
  /* o: { e: extensão já calculada (a da planta em primitivas), semRot: a planta não gira } */
  function escolheEscala(P, w, h, o) {
    o = o || {};
    var e = o.e || extensao(P); if (!e) return null;
    var dx = e.x1 - e.x0, dz = e.z1 - e.z0, best = null;
    ESCALAS.forEach(function (es) { if (best) return; var k = 1000 / es; (o.semRot ? [false] : [false, true]).forEach(function (rot) { if (best && !(best.rot && !rot)) return; var ww = (rot ? dz : dx) * k, hh = (rot ? dx : dz) * k; if (ww <= w && hh <= h && (!best || best.esc === es)) best = best && !best.rot ? best : { esc: es, rot: rot, w: ww, h: hh }; }); });
    if (best && best.rot) { var k0 = 1000 / best.esc; if (dx * k0 <= w && dz * k0 <= h) best = { esc: best.esc, rot: false, w: dx * k0, h: dz * k0 }; }
    return best;
  }
  var COR_TIPO = { teto: "REF-EL-TETO", direta: "REF-EL-DIRETA", alta: "REF-EL-ALTA", media: "REF-EL-MEDIA", baixa: "REF-EL-BAIXA", piso: "REF-EL-PISO", calha: "REF-CALHA" };
  function polegada(dn, mat) { var pvc = { 20: "1/2\"", 25: "3/4\"", 32: "1\"", 40: "1.1/4\"", 50: "1.1/2\"", 60: "2\"", 75: "2.1/2\"", 85: "3\"", 110: "4\"" }, aco = { 15: "1/2\"", 20: "3/4\"", 25: "1\"", 32: "1.1/4\"", 40: "1.1/2\"", 50: "2\"", 65: "2.1/2\"", 80: "3\"", 100: "4\"" }; return (mat === "aco" ? aco : pvc)[dn] || ""; }
  /* ------------------------------------------------------------ PLANTA EM PRIMITIVAS (a API do topo do arquivo) */
  /* um Desenho que, além do SVG, grava cada traço/texto como primitiva em metros do modelo (inverso de P(x, z) = [ox + (x − x0)·k, oy + (z − z0)·k]) */
  function gravador(A0, E, k, ox, oy, x0, z0) {
    var D = new A0.Desenho(E, []), itens = [], sec = "arquitetura", pr = A0.Desenho.prototype, cxTexto = [], pid = null, donos = {};
    /* 28/12/2026: cada primitiva de símbolo e de rótulo diz de que PEÇA é (o clique na vista acerta a peça pelo desenho que se vê) */
    function push(it) { if (pid != null) it.peca = pid; itens.push(it); return it; }
    function r6(v) { return Math.round(v * 1e6) / 1e6; }
    function M(p) { return [r6(x0 + (p[0] - ox) / k), r6(z0 + (p[1] - oy) / k)]; }
    function camDe(extra, cam) { var m = /data-cam="([^"]+)"/.exec(extra || ""); return m ? m[1] : txt(cam); }
    function est(cam) { var c = E.camadas[cam] || E.camadas["MET-FINA"] || {}; return { cor: c.cor || "#000", peso: fin(c.mm) ? c.mm : 0.18, traco: c.dash ? txt(c.dash).split(/[\s,]+/).map(Number).filter(fin) : null }; }
    function curvo(q) {
      if (q.length <= 2) return false;
      var a = q[0], b = q[q.length - 1], L0 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9;
      return q.some(function (p) { return Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / L0 > 1e-4; });
    }
    function linha(pts, cam, extra, fechado) {
      var s0 = est(cam), q = pts.map(M), c0 = camDe(extra, cam), ult = itens[itens.length - 1];
      /* o arco da ligação chega aqui em pedacinhos (um D.linha por segmento): o pedaço que continua o anterior, na mesma camada e pena, emenda nele.
         A vista do BIM recebe UMA polilinha por ligação (o arco), não 1.900 traços soltos */
      if (!fechado && q.length === 2 && ult && (ult.tipo === "linha" || ult.tipo === "arco") && !ult.fechado && ult.camada === sec && ult.peca === (pid == null ? undefined : pid) && ult.cam === c0 && ult.cor === s0.cor && ult.peso === s0.peso && !ult.traco && !s0.traco) {
        var fim = ult.pts[ult.pts.length - 1];
        if (Math.abs(fim[0] - q[0][0]) < 1e-6 && Math.abs(fim[1] - q[0][1]) < 1e-6) { ult.pts.push(q[1]); ult.tipo = curvo(ult.pts) && /ELETRODUTO/.test(c0) ? "arco" : "linha"; return; }
      }
      var o = { tipo: !fechado && curvo(q) && /ELETRODUTO/.test(c0) ? "arco" : "linha", camada: sec, cam: c0, pts: q, cor: s0.cor, peso: s0.peso, traco: s0.traco };
      if (fechado) o.fechado = true;
      push(o);
    }
    D.linha = function (x1, y1, x2, y2, cam, extra) { pr.linha.apply(this, arguments); linha([[x1, y1], [x2, y2]], cam, extra, false); };
    D.poli = function (lista, cam, fechado, extra) { pr.poli.apply(this, arguments); linha(lista, cam, extra, !!fechado); };
    D.ret = function (x, y, w, h, cam, extra) { pr.ret.apply(this, arguments); linha([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], cam, extra, true); };
    D.circ = function (cx, cy, r, cam, extra) { pr.circ.apply(this, arguments); var s0 = est(cam); push({ tipo: "circulo", camada: sec, cam: camDe(extra, cam), c: M([cx, cy]), r: r6(r / k), cor: s0.cor, peso: s0.peso, traco: s0.traco }); };
    D.cheio = function (lista, cor, extra) { pr.cheio.apply(this, arguments); push({ tipo: "poligono", camada: sec, cam: camDe(extra, ""), pts: lista.map(M), cor: cor || "#000" }); };
    D.fundo = function (x, y, w, h, cor) { pr.fundo.apply(this, arguments); push({ tipo: "poligono", camada: sec, cam: "", pts: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(M), cor: cor || "#fff" }); };
    D.ponto = function (cx, cy, r, cor) { pr.ponto.apply(this, arguments); push({ tipo: "circulo", camada: sec, cam: "", c: M([cx, cy]), r: r6(r / k), cor: cor || "#000", cheio: true }); };
    D.texto = function (x, y, s0, h, o) {
      var w = pr.texto.apply(this, arguments); o = o || {};
      if (w) {
        var p = M([x, o.meio ? y + 0.37 * h : y]), it = { tipo: "texto", camada: sec, cam: camDe(o.attr, "ELE-TEXTO"), x: p[0], z: p[1], texto: txt(s0), altura: r6(h / k), rot: o.rot || 0, al: o.al || "E", cor: o.cor || "#000" }, tb = this.tb && this.tb[this.tb.length - 1];
        if (o.peso > 0) it.peso = o.peso;
        push(it);
        if (tb) { cxTexto.push({ it: it, a: M([tb[0], tb[1]]), b: M([tb[2], tb[3]]) }); if (pid != null) { var ta = M([tb[0], tb[1]]), tc = M([tb[2], tb[3]]); it.caixa = [ta[0], ta[1], tc[0], tc[1]]; } }   /* a caixa do texto inteiro (a primitiva guarda só a âncora) */
      }
      return w;
    };
    return { D: D, itens: itens, textos: cxTexto, secao: function (nome) { sec = nome; }, donos: donos,
      peca: function (id, juntos) { pid = id == null ? null : String(id); if (pid != null) { donos[pid] = pid; (juntos || []).forEach(function (j) { donos[String(j)] = pid; }); } } };
  }
  /* o diâmetro "padrão" (o da nota): o que mais corre em metros; o desenho só cota o que foge dele */
  function dnPadraoZ(Z) {
    var tr = (Z.grafo && Z.grafo.trechos) || {}, m = {}, best = null;
    Object.keys(tr).forEach(function (id) { var t = tr[id]; if (!t || !t.p1 || !t.p2) return; var ed = Z.eletrodutos && Z.eletrodutos[id], dn = (ed && ed.dn) || t.dn || 25, L0 = Math.hypot(t.p2.x - t.p1.x, t.p2.y - t.p1.y, t.p2.z - t.p1.z); m[dn] = (m[dn] || 0) + L0; });
    Object.keys(m).forEach(function (dn) { if (best == null || m[dn] > m[best]) best = dn; });
    return best == null ? 25 : Number(best);
  }
  /* o texto do diâmetro de uma ligação do desenho (nó a nó): o DN que cobre a MAIOR parte do caminho real entre os dois pontos (os eletrodutos que só um
     deles usa até o quadro); null = é o padrão da nota.
     ⚠ 18/12/2026: era o MAIOR DN do caminho, e o desenho é esquemático (a ligação liga a luminária-centro do ambiente ao ponto, não segue a parede):
     um metro de Ø32 perto do quadro punha "Ø32" em 69 das 106 ligações da casa de referência, e a planta voltou a ficar poluída de diâmetro. Pela
     maioria do comprimento, só leva o número a ligação cujo eletroduto É de outro diâmetro (44 na mesma casa). */
  function dnLigacao(Z, padrao) {
    var rot = Z.rotas || {}, tr = (Z.grafo && Z.grafo.trechos) || {};
    function dnT(t) { var ed = Z.eletrodutos && Z.eletrodutos[t], tt = tr[t]; return Number((ed && ed.dn) || (tt && tt.dn) || 0) || 0; }
    function lenT(t) { var x = tr[t]; return x && x.p1 && x.p2 ? Math.hypot(x.p2.x - x.p1.x, x.p2.y - x.p1.y) : 0; }
    return function (a, b) {
      var ra = a === "QD" ? [] : (rot[a] && rot[a].trechos), rb = b === "QD" ? [] : (rot[b] && rot[b].trechos);
      if (!ra || !rb) return null;
      var sa = {}, sb = {}, por = {}, best = 0, bl = -1; ra.forEach(function (t) { sa[t] = 1; }); rb.forEach(function (t) { sb[t] = 1; });
      function soma(t) { var d = dnT(t); if (d) por[d] = (por[d] || 0) + lenT(t); }
      ra.forEach(function (t) { if (!sb[t]) soma(t); }); rb.forEach(function (t) { if (!sa[t]) soma(t); });
      Object.keys(por).forEach(function (d) { var L0 = por[d]; if (L0 > bl + 1e-9 || (Math.abs(L0 - bl) <= 1e-9 && +d > best)) { bl = L0; best = +d; } });
      return best && best !== padrao ? "Ø" + best : null;
    };
  }
  /* RODADA 11 (19/12/2026): a planta elétrica da vista do BIM travava a tela ~1 s de uma vez depois de cada edição (uma tarefa de 816–992 ms na Casa 487).
     Com `op.etapas` = { ceder(fn), vivo(), fim(resultado), ms } ela é calculada em FATIAS: cada laço da planta (blocos dos ambientes, as duas passadas das
     chamadas, os rótulos — js/elepranchas.js `laco`) roda até `ms` (60 por padrão) e CEDE com `ceder` (setTimeout 0) antes de continuar. Entre as
     fatias `vivo()` é perguntado: falso = edição nova, ninguém quer mais esta planta — para em silêncio (não chama `fim`). O resultado sai SEMPRE por
     `fim(resultado)` (também o erro) e é o MESMO da versão sem etapas: as iterações e a ordem são as de antes (prova: tools/e2e-bim-velocidade-r11.js).
     A função devolve undefined nesse modo. Sem `op.etapas` nada muda. */
  /* a pose que o símbolo representa: posição, giro, família, tipo e parâmetros (peça de instalação: a posição e o tipo dela) */
  function poseDe(f) { return { x: Number(f.x) || 0, y: Number(f.y) || 0, z: Number(f.z) || 0, rotY: Number(f.rotY) || 0, famId: txt(f.famId || f.peca), tipoId: txt(f.tipoId), inst: JSON.stringify(f.inst || {}) }; }
  function plantaPrimitivas(Z, op) {
    op = op || {};
    var ET = op.etapas;
    if (!ET) return plantaPrimitivasCorpo(Z, op, null);
    var r0;
    try { r0 = plantaPrimitivasCorpo(Z, op, ET); } catch (e) { r0 = { ok: false, motivo: "a planta elétrica não fechou: " + (e && e.message ? e.message : e), itens: [] }; }
    if (r0 !== undefined) ET.fim(r0);   /* acabou na hora (sem motor, sem paredes, erro na 1ª fatia) */
  }
  function plantaPrimitivasCorpo(Z, op, ET) {
    var EPx = EP(), A0 = AP();
    if (!Z || !Z.ok) return { ok: false, motivo: "sem análise de circuitos", itens: [] };
    if (!EPx || !EPx._plantaRef || !EPx._caixaPlanta || !A0) return { ok: false, motivo: "motor da planta elétrica não carregado (js/elepranchas.js)", itens: [] };
    var pk = fin(op.pav) ? op.pav : 0, esc = fin(op.escala) && op.escala > 0 ? op.escala : 50, k = 1000 / esc, mg = fin(op.margem) ? op.margem : 12;
    var bb = EPx._caixaPlanta(Z, { k: pk }, true); if (!bb) return { ok: false, motivo: "o pavimento não tem paredes nem ambientes", itens: [] };
    var ox = mg + 2, oy = mg + 2, W = (bb.x1 - bb.x0) * k, H = (bb.z1 - bb.z0) * k;
    var G = gravador(A0, estilo(), k, ox, oy, bb.x0, bb.z0), pad = fin(op.dnPadrao) ? op.dnPadrao : dnPadraoZ(Z), r, etp = null;
    if (ET) {
      var orc = ET.ms > 0 ? +ET.ms : 60, agora = function () { return typeof performance !== "undefined" && performance.now ? performance.now() : Date.now(); };
      var falhou = function (e) { ET.fim({ ok: false, motivo: "a planta elétrica não fechou: " + (e && e.message ? e.message : e), itens: [] }); };
      etp = {
        com: function (fn) { return fn(); },   /* o plantaRef (js/elepranchas.js) põe o dele: o piso de texto vale só durante a fatia */
        /* o laço NÃO começa na mesma tarefa em que o anterior acabou (cede antes): senão o fim de um laço e o começo do seguinte somariam numa fatia só */
        laco: function (lista, fn, depois) {
          var i = 0;
          function passo() {
            if (!ET.vivo()) return;
            var t0 = agora();
            try { etp.com(function () { while (i < lista.length) { fn(lista[i], i, lista); i++; if (i < lista.length && agora() - t0 >= orc) break; } }); } catch (e) { falhou(e); return; }
            if (i < lista.length) { ET.ceder(passo); return; }
            try { etp.com(depois); } catch (e2) { falhou(e2); }
          }
          ET.ceder(passo);
        },
        fim: function (rr) { var out; try { out = fecha(rr); } catch (e3) { out = { ok: false, motivo: "a planta elétrica não fechou: " + (e3 && e3.message ? e3.message : e3), itens: [] }; } ET.fim(out); }
      };
    }
    try {
      r = EPx._plantaRef(G.D, Z, { k: pk }, { k: k, x0: bb.x0, z0: bb.z0, ox: ox, oy: oy, areaD: [ox - mg, oy - mg, ox + W + mg, oy + H + mg], estado: op.estado,
        paredesArq: true, rapido: !!op.rapido, tmin: fin(op.tmin) ? op.tmin : TMIN, dnDe: op.semDn ? null : dnLigacao(Z, pad), dnPadrao: pad, secaoPadrao: op.secaoPadrao, marca: G.secao, peca: G.peca, etapas: etp, blocoCurto: !!op.blocoCurto, moveis: op.moveis || null });
    } catch (e) { return { ok: false, motivo: "a planta elétrica não fechou: " + (e && e.message ? e.message : e), itens: [] }; }
    if (ET) return undefined;
    return fecha(r);
    function fecha(r) {
    var cams = op.camadas || {}, itens = G.itens.filter(function (it) { return cams[it.camada] !== false; }), cont = {}, cx = [1e18, 1e18, -1e18, -1e18];
    function ex(p) { if (p[0] < cx[0]) cx[0] = p[0]; if (p[1] < cx[1]) cx[1] = p[1]; if (p[0] > cx[2]) cx[2] = p[0]; if (p[1] > cx[3]) cx[3] = p[1]; }
    itens.forEach(function (it) { cont[it.camada] = (cont[it.camada] || 0) + 1; if (it.pts) it.pts.forEach(ex); else if (it.c) ex(it.c); else ex([it.x, it.z]); });
    /* ⚠ a caixa é a do que foi DESENHADO: o texto conta inteiro (largura e altura), não só a âncora — a prancha confere com ela se a planta cabe */
    G.textos.forEach(function (t) { if (cams[t.it.camada] === false) return; ex(t.a); ex(t.b); });
    var avisos = [];
    if (r.diag && r.diag.semMarca) avisos.push(r.diag.semMarca + " ligação(ões) da planta " + (pk + 1) + " sem lugar para a chamada da fiação (ver o quadro de cargas)");
    if (r.diag && r.diag.esquematica) avisos.push("Planta " + (pk + 1) + ": ligações esquemáticas — o modelo ainda não tem eletroduto para a maioria dos pontos (rode Circuitos e quadro)");
    if (r.diag && arr(r.diag.semEletroduto).length) avisos.push(r.diag.semEletroduto.length + " ponto(s) da planta " + (pk + 1) + " sem eletroduto no modelo: sem linha na planta (rode Circuitos e quadro)");
    var curtosI = r.diag && r.diag.semIdent ? r.diag.semIdent.filter(function (q) { return q.motivo === "curto"; }).length : 0;
    if (curtosI) avisos.push(curtosI + " ligação(ões) da planta " + (pk + 1) + " curta(s) demais (menos de 12 mm no papel) para a chamada do circuito: o circuito está nas ligações vizinhas e no quadro de cargas");
    if (r.diag && r.diag.dnSemLugar) avisos.push(r.diag.dnSemLugar + " diâmetro(s) de eletroduto fora da nota (Ø" + pad + ") sem lugar livre para a cota na planta " + (pk + 1) + " (ver a lista de eletrodutos)");
    if (r.diag && r.diag.lumSemLugar) avisos.push(r.diag.lumSemLugar + " etiqueta(s) de potência/fluxo da luminária da planta " + (pk + 1) + " sem lugar livre (os dados estão no Quadro de Luminárias)");
    if (r.diag && r.diag.altSemLugar) avisos.push(r.diag.altSemLugar + " cota(s) de altura (h=) da planta " + (pk + 1) + " sem lugar livre (a altura de cada ponto está na lista de materiais)");
    if (r.omitidos) avisos.push(r.omitidos + " rótulo(s) da planta " + (pk + 1) + " sem lugar livre");
    /* onde cada peça estava quando a planta foi calculada: a vista compara com o modelo de agora e não deixa símbolo velho no lugar */
    var poses = {}, porId = {};
    ((op.estado && op.estado.familias) || []).concat((op.estado && op.estado.instalacoes && op.estado.instalacoes.pecas) || []).forEach(function (f) { if (f && f.id != null) porId[String(f.id)] = f; });
    Object.keys(G.donos).forEach(function (id) { var f = porId[id]; if (f) poses[id] = poseDe(f); });
    return { ok: true, versao: 1, unidade: "m", escala: esc, pav: pk, dnPadrao: pad, itens: itens, pecas: G.donos, poses: poses, base: { x0: bb.x0, z0: bb.z0, x1: bb.x1, z1: bb.z1 },
      caixa: itens.length ? { x0: cx[0], z0: cx[1], x1: cx[2], z1: cx[3] } : null, contagem: cont, ligacoes: r.nLig, uso: r.legUso, avisos: avisos, diag: op.diag ? r.diag : undefined };
    }
  }
  /* desenha as primitivas na folha: Pp(x, z) → mm de papel, k = mm de papel por metro (o mesmo da escala com que foram feitas) */
  /* segsFundo (mm de papel, opcional): as linhas de móvel. O texto que mesmo assim cair sobre uma delas ganha fundo branco do tamanho dele,
     por baixo do eletroduto e do símbolo (que são desenhados antes) e por cima do móvel */
  function cruzaSegs(bx, segs) {
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i], t0 = 0, t1 = 1, dx = s[2] - s[0], dy = s[3] - s[1], pp = [-dx, dx, -dy, dy], qq = [s[0] - bx[0], bx[2] - s[0], s[1] - bx[1], bx[3] - s[1]], fora = false;
      for (var j = 0; j < 4 && !fora; j++) { if (pp[j] === 0) { if (qq[j] < 0) fora = true; continue; } var r = qq[j] / pp[j]; if (pp[j] < 0) { if (r > t0) t0 = r; } else if (r < t1) t1 = r; }
      if (!fora && t0 <= t1) return true;
    }
    return false;
  }
  function mascaraTexto(D, x, y, s, h, al, rot, segs) {
    var w = AP().largTexto(s, h), x0 = al === "C" ? x - w / 2 : (al === "D" ? x - w : x), pts = [[x0 - 0.2, y - 0.78 * h], [x0 + w + 0.2, y - 0.78 * h], [x0 + w + 0.2, y + 0.22 * h], [x0 - 0.2, y + 0.22 * h]];
    if (rot) { var a = rot * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); pts = pts.map(function (p) { return [x + (p[0] - x) * c - (p[1] - y) * sn, y + (p[0] - x) * sn + (p[1] - y) * c]; }); }
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    if (cruzaSegs([Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)], segs)) D.cheio(pts, "#ffffff", cm("ELE-MASCARA"));
  }
  function desenhaPrimitivas(D, itens, Pp, k, segsFundo) {
    itens.forEach(function (it) {
      var c0 = it.cam || "ELE-TEXTO";
      if (it.tipo === "linha" || it.tipo === "arco") {
        var q = it.pts.map(function (p) { return Pp(p[0], p[1]); });
        if (q.length === 2 && !it.fechado) D.linha(q[0][0], q[0][1], q[1][0], q[1][1], c0, cm(c0)); else D.poli(q, c0, !!it.fechado, cm(c0));
      } else if (it.tipo === "circulo") { var c = Pp(it.c[0], it.c[1]); if (it.cheio) D.ponto(c[0], c[1], it.r * k, it.cor); else D.circ(c[0], c[1], it.r * k, c0, cm(c0)); }
      else if (it.tipo === "poligono") D.cheio(it.pts.map(function (p) { return Pp(p[0], p[1]); }), it.cor, it.cam ? cm(it.cam) : "");
      else if (it.tipo === "texto") { var p = Pp(it.x, it.z); if (segsFundo && segsFundo.length) mascaraTexto(D, p[0], p[1], it.texto, Math.max(it.altura * k, TMIN), it.al, it.rot || 0, segsFundo); D.texto(p[0], p[1], it.texto, it.altura * k, { al: it.al, rot: it.rot || 0, cor: it.cor && it.cor !== "#000" ? it.cor : undefined, peso: it.peso, attr: cm(c0) }); }
    });
  }
  /* ------------------------------------------------------------ FUNDO: a arquitetura completa em meio-tom
   * Pedido (28/12/2026): "a prancha da elétrica está ocultando os móveis ... vai ficar meio tom, mas é bom ter para identificar até onde
   * estão os equipamentos, para ver se as tomadas estão no sentido correto". É o MESMO fundo das pranchas do hidro (js/hidpranchas.js
   * _int.listasArq / fundoArquitetura / linhasLoucas), sem copiar nada e sem mexer nele. Aqui só a pena muda (móvel um pouco mais forte)
   * e o nome do cômodo fica com a planta elétrica. */
  /* parede, móvel e louça saem da tabela de penas (CAM já recebeu ElePranchas.PENAS): a folha não pode dizer uma pena e desenhar outra */
  /* pedido 244: parede cheia em cinza com contorno escuro fino; folha, batente e janela na mesma tinta; móvel e louça por baixo, claros */
  var PAREDE_CHEIO = "#c4c4c4";
  var MEIOTOM = { CONTEXTO: [CAM["REF-ARQ"][1], CAM["REF-ARQ"][0]], MOVEL: [CAM["REF-ARQ-MOV"][1], CAM["REF-ARQ-MOV"][0]], LOUCA: [CAM["REF-ARQ-MOV"][1], CAM["REF-ARQ-MOV"][0]], VAO: [CAM["REF-ARQ"][1], 0.2], BATENTE: [CAM["REF-ARQ"][1], 0.22], ARCO: ["#7b818a", 0.15] };
  var ELE_FAM_RE = /^(ra-tomada|ra-interruptor|ra-luminaria|ra-quadro|ele-)/;   /* o que é elétrico sai pelo SÍMBOLO, não pela caixa do móvel */
  function fundoDaPlanta(PQ, pk) {
    var H = dep("HidPranchas", "./hidpranchas.js"), I = H && H._int, A = PQ._A, est = PQ._estado;
    if (!I || !I.listasArq || !I.fundoArquitetura || !est || !A) return null;
    var pavs = arr(A.leitura && A.leitura.pavimentos); if (!pavs.length) pavs = [{ nome: "Térreo", cota: 0 }];
    var pv = pavs[pk]; if (!pv) return null;
    var c = PQ._cArq || (PQ._cArq = { modelo: { estado: est, avaliarFam: PQ._aval }, pavs: pavs, avisos: [] }), L;
    try { L = I.listasArq(c, pv); } catch (e) { return null; } if (!L) return null;
    var L2 = {}, k0; for (k0 in L) L2[k0] = L[k0];
    L2.ambientes = []; L2.moveis = arr(L.moveis).filter(function (m) { return !ELE_FAM_RE.test(txt(m.famId)); });
    /* louças e metais hidráulicos: o contorno real (o mesmo que a planta do hidro desenha), do pavimento */
    var cota = fin(pv.cota) ? pv.cota : 0, prox = pavs[pk + 1] && fin(pavs[pk + 1].cota) ? pavs[pk + 1].cota : Infinity, loucas = [];
    try { if (I.linhasLoucas && I.APARELHO_RE && PQ._aval) loucas = I.linhasLoucas(est, PQ._aval, [0, 1, 0], function (f) { return I.APARELHO_RE.test(txt(f.famId)) && !/^hid-(caixa-dagua|reservatorio)/.test(txt(f.famId)) && f.y > cota - 0.6 && f.y < prox - 0.4; }); } catch (e1) { loucas = []; }
    var pts = [];
    arr(L2.paredes).concat(arr(L2.pilares), L2.moveis).forEach(function (w) { arr(w.pts).forEach(function (q) { pts.push(q); }); });
    loucas.forEach(function (sg) { pts.push([sg[0][0], sg[0][2]], [sg[1][0], sg[1][2]]); });
    /* o móvel pelo CONTORNO REAL da malha, como as louças: a caixa envolvente virava um retângulo vazio e não dizia se ali era cama,
       sofá ou fogão, que é o que se precisa ler para conferir o lado da tomada. Planta de paisagismo segue no símbolo de copa */
    var comMalha = {}, moveisMalha = [];
    try {
      if (I.linhasLoucas && PQ._aval) {
        var ids = {}; L2.moveis.forEach(function (m) { if (!m.simbolo) ids[m.id] = 1; });
        arr(est.familias).forEach(function (f) { if (!ids[String(f.id)]) return; var li = I.linhasLoucas(est, PQ._aval, [0, 1, 0], function (g) { return g === f; }); if (li.length) { comMalha[String(f.id)] = 1; moveisMalha = moveisMalha.concat(li); } });
      }
    } catch (e3) { comMalha = {}; moveisMalha = []; }
    var nMoveis = L2.moveis.length; L2.moveis = L2.moveis.filter(function (m) { return !comMalha[m.id]; });
    pts = pts.filter(function (q) { return fin(q[0]) && fin(q[1]); }); if (!pts.length) return null;
    var xs = pts.map(function (q) { return q[0]; }), zs = pts.map(function (q) { return q[1]; });
    var cache = {};
    function linhas(k) { return cache[k] || (cache[k] = { moveis: simplificarContorno(moveisMalha, k), loucas: simplificarContorno(loucas, k) }); }
    return { caixa: { x0: Math.min.apply(null, xs), z0: Math.min.apply(null, zs), x1: Math.max.apply(null, xs), z1: Math.max.apply(null, zs) }, moveis: nMoveis, loucas: loucas.length,
      /* as linhas de móvel e louça (metros), as mesmas que são desenhadas: a planta elétrica desvia o texto delas */
      linhas: function (k) { var l = linhas(k); return l.moveis.concat(l.loucas); },
      desenhar: function (D, ox, oz, k) {   /* P(x, z) = [ox + x·k, oz + z·k] */
        var fa; try { fa = I.fundoArquitetura(c, L2, k, ox, oz, [], null, null); } catch (e2) { return false; }
        D.add(meioTom(fa.svg));
        function riscar(lista, pena, cam) { lista.forEach(function (sg) { D.add('<line x1="' + n(ox + sg[0] * k) + '" y1="' + n(oz + sg[1] * k) + '" x2="' + n(ox + sg[2] * k) + '" y2="' + n(oz + sg[3] * k) + '" stroke="' + pena[0] + '" stroke-width="' + pena[1] + '" data-cam="ELE-ARQ-' + cam + '"/>'); }); }
        riscar(linhas(k).moveis, MEIOTOM.MOVEL, "MOVEL"); riscar(linhas(k).loucas, MEIOTOM.LOUCA, "LOUCA");
        return true;
      } };
  }
  /* ⚠ O CONTORNO DA MALHA VIRA MANCHA no papel: puxador, encosto e borda da bancada são linhas a décimos de milímetro umas das outras.
     Sai o detalhe solto menor que 2 mm e, de duas linhas paralelas a menos de 0,8 mm, fica a maior. segs = [[x1,z1],[x2,z2]] em metros; k = mm/m */
  function simplificarContorno(segs, k) {
    var LIM = 2.0 / k, GAP = 0.8 / k, TOL = 0.25 / k;
    var S = arr(segs).map(function (g) { return { a: [g[0][0], g[0][2]], b: [g[1][0], g[1][2]] }; }).filter(function (g) { g.l = Math.hypot(g.b[0] - g.a[0], g.b[1] - g.a[1]); return g.l > TOL; });
    /* cadeias pelos extremos: a peça pequena inteira (puxador, parafuso) sai; o círculo da boca do fogão fica, porque a cadeia dele é grande */
    var pai = S.map(function (x, i) { return i; }), no = {};
    function raiz(i) { while (pai[i] !== i) { pai[i] = pai[pai[i]]; i = pai[i]; } return i; }
    S.forEach(function (g, i) { [g.a, g.b].forEach(function (p) { var kk = Math.round(p[0] / TOL) + "," + Math.round(p[1] / TOL); if (no[kk] != null) pai[raiz(i)] = raiz(no[kk]); else no[kk] = i; }); });
    var cx = {}; S.forEach(function (g, i) { var r = raiz(i), c = cx[r] || (cx[r] = [1e18, 1e18, -1e18, -1e18]); [g.a, g.b].forEach(function (p) { c[0] = Math.min(c[0], p[0]); c[1] = Math.min(c[1], p[1]); c[2] = Math.max(c[2], p[0]); c[3] = Math.max(c[3], p[1]); }); });
    S = S.filter(function (g, i) { var c = cx[raiz(i)]; return Math.hypot(c[2] - c[0], c[3] - c[1]) >= LIM; });
    S.sort(function (p, q) { return q.l - p.l; });
    var fica = [];
    S.forEach(function (g) {
      for (var i = 0; i < fica.length; i++) {
        var f = fica[i], ux = (f.b[0] - f.a[0]) / f.l, uz = (f.b[1] - f.a[1]) / f.l;
        if (Math.abs(ux * (g.b[1] - g.a[1]) - uz * (g.b[0] - g.a[0])) / g.l > 0.06) continue;
        if (Math.abs(ux * (g.a[1] - f.a[1]) - uz * (g.a[0] - f.a[0])) > GAP || Math.abs(ux * (g.b[1] - f.a[1]) - uz * (g.b[0] - f.a[0])) > GAP) continue;
        var ta = (g.a[0] - f.a[0]) * ux + (g.a[1] - f.a[1]) * uz, tb = (g.b[0] - f.a[0]) * ux + (g.b[1] - f.a[1]) * uz;
        if (Math.min(f.l, Math.max(ta, tb)) - Math.max(0, Math.min(ta, tb)) >= 0.6 * g.l) return;
      }
      fica.push(g);
    });
    return fica.map(function (g) { return [g.a[0], g.a[1], g.b[0], g.b[1]]; });
  }
  /* troca a pena por camada e separa a parede em DUAS passadas: primeiro todos os contornos, depois todos os cheios por cima. Sem isso a
     emenda de cada parede aparecia riscada no canto (o mesmo recurso que a planta elétrica já usava) */
  function meioTom(svg) {
    var cheios = [], ultima = -1, partes = svg.match(/<[^>]+>[^<]*/g) || [];
    var out = partes.map(function (el, i) {
      var m = /data-cam="HID-ARQ-([A-Z-]+)"/.exec(el); if (!m) return el;
      var tipo = m[1].replace(/-(EXISTENTE|NOVO)$/, ""), p = MEIOTOM[tipo];
      el = el.replace(/data-cam="HID-ARQ-/, 'data-cam="ELE-ARQ-');
      if (!p) return el;
      if (tipo === "CONTEXTO" && /^<polygon/.test(el)) {
        ultima = i; cheios.push(el.replace(/ fill="[^"]*"/, ' fill="' + PAREDE_CHEIO + '"').replace(/ stroke="[^"]*"/, ' stroke="none"').replace(/ stroke-width="[^"]*"/, ""));
        return el.replace(/ fill="[^"]*"/, ' fill="none"').replace(/ stroke="[^"]*"/, ' stroke="' + p[0] + '"').replace(/ stroke-width="[^"]*"/, ' stroke-width="' + p[1] * 2 + '"');
      }
      return el.replace(/ stroke="(?!none)[^"]*"/, ' stroke="' + p[0] + '"').replace(/ stroke-width="[^"]*"/, ' stroke-width="' + p[1] + '"');
    });
    if (ultima >= 0) out.splice(ultima + 1, 0, cheios.join(""));
    return out.join("");
  }
  /* ⚠ A JANELA DA PLANTA É A CASA, NÃO O LOTE (29/12/2026, casa de exemplo). Roteiro: a faixa media o muro do lote e as árvores; o térreo caía de 1:50 para
     1:75, o andar de cima para 1:100 e meia folha ficava em branco. A janela é ambientes + pontos em circuito + quadro, com FOLGA_JAN em volta; o que é só
     do lote é recortado nela. Sem ambiente no pavimento, ou se o ganho for menor que GANHO_JAN, a planta sai inteira, como antes. */
  var FOLGA_JAN = 1.2, GANHO_JAN = 1.5;   /* metros (critério RA) */
  function janelaCasa(Z, pk, cheia) {
    var LE = (Z && Z.leitura) || {}, j = null, emCirc = {}, cota = (arr(LE.pavimentos)[pk] || {}).cota || 0;
    function ex(x, z) { x = Number(x); z = Number(z); if (!fin(x) || !fin(z)) return; if (!j) { j = { x0: x, x1: x, z0: z, z1: z }; return; } j.x0 = Math.min(j.x0, x); j.x1 = Math.max(j.x1, x); j.z0 = Math.min(j.z0, z); j.z1 = Math.max(j.z1, z); }
    arr(LE.ambientes).forEach(function (a) { if ((a.pav || 0) === pk) arr(a.pts).forEach(function (q) { ex(q[0], q[1]); }); });
    if (!j || !cheia) return null;
    arr(Z.circuitos).forEach(function (ci) { arr(ci.pontos).forEach(function (id) { emCirc[id] = 1; }); });
    arr(Z.pontos).forEach(function (q) { if ((q.pav || 0) === pk && q.caixaP && emCirc[q.id]) ex(q.caixaP[0], q.caixaP[2]); });
    if (Z.quadro && Z.quadro.p && (Z.quadro.y == null || Math.abs(Z.quadro.y - cota) < 1.5)) ex(Z.quadro.p[0], Z.quadro.p[2]);
    j = { x0: Math.max(cheia.x0, j.x0 - FOLGA_JAN), x1: Math.min(cheia.x1, j.x1 + FOLGA_JAN), z0: Math.max(cheia.z0, j.z0 - FOLGA_JAN), z1: Math.min(cheia.z1, j.z1 + FOLGA_JAN) };
    return Math.max(j.x0 - cheia.x0, cheia.x1 - j.x1, j.z0 - cheia.z0, cheia.z1 - j.z1) >= GANHO_JAN ? j : null;
  }
  /* a janela cresce até o último símbolo, rótulo ou chamada: nada da elétrica é cortado (a largura do texto entra pelos dois lados, por cima da conta) */
  function crescePelaEletrica(j, itens) {
    function ex(x, z, f) { if (!fin(x) || !fin(z)) return; j.x0 = Math.min(j.x0, x - f); j.x1 = Math.max(j.x1, x + f); j.z0 = Math.min(j.z0, z - f); j.z1 = Math.max(j.z1, z + f); }
    itens.forEach(function (it) {
      if (it.camada === "arquitetura") return;
      if (it.tipo === "texto") ex(it.x, it.z, it.altura * 0.6 * txt(it.texto).length); else if (it.c) ex(it.c[0], it.c[1], it.r || 0); else arr(it.pts).forEach(function (q) { ex(q[0], q[1], 0); });
    });
  }
  /* recorta uma linha (Liang-Barsky) e um polígono (Sutherland-Hodgman) no retângulo w = [x0, y0, x1, y1]; null = ficou todo fora */
  function linhaNaJanela(a, c, w) {
    var t0 = 0, t1 = 1, dx = c[0] - a[0], dy = c[1] - a[1], P0 = [-dx, dx, -dy, dy], Q = [a[0] - w[0], w[2] - a[0], a[1] - w[1], w[3] - a[1]];
    for (var i = 0; i < 4; i++) {
      if (Math.abs(P0[i]) < 1e-12) { if (Q[i] < 0) return null; continue; }
      var t = Q[i] / P0[i]; if (P0[i] < 0) { if (t > t1) return null; if (t > t0) t0 = t; } else { if (t < t0) return null; if (t < t1) t1 = t; }
    }
    return [[a[0] + t0 * dx, a[1] + t0 * dy], [a[0] + t1 * dx, a[1] + t1 * dy]];
  }
  function poligonoNaJanela(pts, w) {
    [[0, w[0], 1], [0, w[2], -1], [1, w[1], 1], [1, w[3], -1]].forEach(function (e) {
      var antes = pts; pts = [];
      antes.forEach(function (q, i) {
        var o = antes[(i + antes.length - 1) % antes.length], dq = (q[e[0]] - e[1]) * e[2], d0 = (o[e[0]] - e[1]) * e[2];
        if ((dq >= 0) !== (d0 >= 0)) { var t = d0 / (d0 - dq); pts.push([o[0] + t * (q[0] - o[0]), o[1] + t * (q[1] - o[1])]); }
        if (dq >= 0) pts.push(q);
      });
    });
    return pts.length >= 3 ? pts : null;
  }
  /* o fundo chega em SVG pronto. ⚠ recorta elemento por elemento: clipPath some no PDF e no DXF. O que não é linha nem polígono (texto, círculo, path)
     sai inteiro se o centro ou o primeiro ponto cair na janela, e não sai se cair fora */
  function svgNaJanela(svg, w) {
    function at(el, k) { var m = new RegExp("\\s" + k + '="([^"]*)"').exec(el); return m ? m[1] : null; }
    function poe(el, k, v) { return el.replace(new RegExp("\\s" + k + '="[^"]*"'), " " + k + '="' + v + '"'); }
    function dentro(q) { return q[0] >= w[0] && q[0] <= w[2] && q[1] >= w[1] && q[1] <= w[3]; }
    return (txt(svg).match(/<text\b[^>]*>[\s\S]*?<\/text>|<[^>]+>[^<]*/g) || []).map(function (el) {
      if (/^<line\s/.test(el)) {
        var a = [Number(at(el, "x1")), Number(at(el, "y1"))], c = [Number(at(el, "x2")), Number(at(el, "y2"))]; if (dentro(a) && dentro(c)) return el;
        var l = linhaNaJanela(a, c, w); return l ? poe(poe(poe(poe(el, "x1", n(l[0][0])), "y1", n(l[0][1])), "x2", n(l[1][0])), "y2", n(l[1][1])) : "";
      }
      if (/^<poly(gon|line)\s/.test(el)) {
        var ps = txt(at(el, "points")).trim().split(/\s+/).map(function (q) { return q.split(",").map(Number); }); if (ps.every(dentro)) return el;
        if (/^<polygon/.test(el)) { var pg = poligonoNaJanela(ps, w); return pg ? poe(el, "points", pg.map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ")) : ""; }
        var peds = []; for (var i = 0; i + 1 < ps.length; i++) { var s0 = linhaNaJanela(ps[i], ps[i + 1], w); if (s0) peds.push(s0); }
        return peds.map(function (q) { return poe(el, "points", n(q[0][0]) + "," + n(q[0][1]) + " " + n(q[1][0]) + "," + n(q[1][1])); }).join("");
      }
      var px = at(el, "cx") || at(el, "x"), py = at(el, "cy") || at(el, "y"), md = px == null && /\sd="\s*M\s*(-?[\d.]+)[ ,]+(-?[\d.]+)/.exec(el); if (md) { px = md[1]; py = md[2]; }
      return px == null || dentro([Number(px), Number(py)]) ? el : "";
    }).join("");
  }
  /* a planta da prancha a partir das primitivas (projeto do OrçaPRO): mesma escala, mesma moldura de antes (a faixa já reservou MG e o título) */
  function plantaPorPrimitivas(D, A0, P, reg, op, PQ) {
    var es = op.esc, k = 1000 / es, mg = fin(op.mg) ? op.mg : 10, pr, b, jan = null, ww, hh, reesc = false, ampliou = false, FG = 2, tH = op.titulo ? 8 + 14 : 0;
    var fundo = fundoDaPlanta(PQ, P.k);
    /* ⚠ a faixa foi medida com paredes, ambientes, pontos, quadro e eletrodutos do pavimento (ElePranchas._caixaLayout). O que a planta põe além
       disso (rótulo, chamada, arco) só se sabe desenhando: o laço confere a caixa REAL desenhada (paredes ∪ tudo o que foi desenhado, textos
       inteiros) com a região e desce a escala até caber — nunca desenha por cima do que está em volta nem fora da folha. Antes media só as
       paredes (pr.base) e nunca disparava: um ponto de jardim 3 m fora levava o desenho 101 mm além da faixa (2ª revisão, 18/12/2026) */
    for (;;) {
      k = 1000 / es;
      pr = plantaPrimitivas(PQ._A, { pav: P.k, escala: es, estado: PQ._estado, margem: Math.max(4, mg - 2), dnPadrao: PQ.dnPadrao, secaoPadrao: PQ.secaoPadrao, blocoCurto: true, moveis: fundo ? fundo.linhas(k) : null });
      if (!pr.ok || !pr.itens.length) return null;
      var c0 = pr.base, c1 = pr.caixa || c0;
      b = { x0: Math.min(c0.x0, c1.x0), z0: Math.min(c0.z0, c1.z0), x1: Math.max(c0.x1, c1.x1), z1: Math.max(c0.z1, c1.z1) };
      if (fundo) b = { x0: Math.min(b.x0, fundo.caixa.x0), z0: Math.min(b.z0, fundo.caixa.z0), x1: Math.max(b.x1, fundo.caixa.x1), z1: Math.max(b.z1, fundo.caixa.z1) };
      jan = fundo ? janelaCasa(PQ._A, P.k, b) : null;
      if (jan) { crescePelaEletrica(jan, pr.itens); b = { x0: Math.max(b.x0, jan.x0), z0: Math.max(b.z0, jan.z0), x1: Math.min(b.x1, jan.x1), z1: Math.min(b.z1, jan.z1) }; }
      ww = (b.x1 - b.x0) * k; hh = (b.z1 - b.z0) * k;
      /* ⚠ a escala de partida vem da caixa do pavimento, que conta o ramal enterrado até a rua — e a planta não o desenha (ele sai no
         perfil). A casa saía a 1:50 ocupando um quarto da folha. Na folha própria, medida a planta de verdade, amplia uma vez; o laço
         abaixo ainda desce se não couber */
      if (op.ampliar && !ampliou) {
        ampliou = true;
        /* 1:20 (NBR 8196) só na casa de um pavimento, sozinha na folha: ela enche a A1. Com dois pavimentos, ampliar tirava o segundo da mesma folha */
        var cabem = (op.ate20 ? [20].concat(ESCALAS) : ESCALAS).filter(function (e0) { return (b.x1 - b.x0) * 1000 / e0 + 2 * FG <= reg.w && (b.z1 - b.z0) * 1000 / e0 + FG + tH <= reg.h; })[0];
        if (cabem && cabem < es) { es = cabem; if (op.escTxt) op.escTxt = "1 : " + es; continue; }
      }
      var prox = ESCALAS.filter(function (e0) { return e0 > es; })[0];
      if ((ww + 2 * FG <= reg.w + 1e-6 && hh + FG + tH <= reg.h + 1e-6) || !prox) break;
      es = prox; reesc = true;
    }
    if (reesc && op.escTxt) op.escTxt = "1 : " + es;
    /* op.justo (planta que divide a folha): a região dada é o MÁXIMO; medida a planta de verdade, ela encolhe até o que o desenho, o título e o norte ocupam */
    if (op.justo) {
      var wTit = op.titulo ? Math.max(A0.largTexto(op.titulo, 4.2) + 8 + larguraNorteEscala(k), 60) : 0;
      reg = { x: reg.x, y: reg.y, w: Math.min(reg.w, Math.max(ww + 2 * mg, wTit + 4)), h: Math.min(reg.h, hh + mg + tH + 6) };
    }
    /* a caixa desenhada no meio da faixa na largura; no alto, com a margem de sempre (mg) se sobrar altura para ela e para o título */
    var ox = reg.x + (reg.w - ww) / 2, oy = reg.y + (op.centro ? Math.max(FG, (reg.h - hh - tH) / 2) : Math.min(mg, Math.max(FG, reg.h - hh - tH)));
    /* o fundo vai por baixo; dele a primitiva só mantém o contorno da área externa (parede e vão saem pela arquitetura) */
    var wJ = jan ? [ox, oy, ox + ww, oy + hh] : null, comFundo = !!fundo && fundo.desenhar(wJ ? { add: function (s0) { D.add(svgNaJanela(s0, wJ)); } } : D, ox - b.x0 * k, oy - b.z0 * k, k);
    var segsMov = comFundo ? fundo.linhas(k).map(function (g) { return [ox + (g[0] - b.x0) * k, oy + (g[1] - b.z0) * k, ox + (g[2] - b.x0) * k, oy + (g[3] - b.z0) * k]; }) : null;
    desenhaPrimitivas(D, comFundo ? pr.itens.filter(function (it) { return it.camada !== "arquitetura" || (it.cam === "ELE-AREXT" && !(jan && arr(it.pts).some(function (q) { return q[0] < b.x0 || q[0] > b.x1 || q[1] < b.z0 || q[1] > b.z1; }))); }) : pr.itens, function (x, z) { return [ox + (x - b.x0) * k, oy + (z - b.z0) * k]; }, k, segsMov);
    var tit = null;
    if (op.titulo) {
      var yT = Math.min(oy + hh + Math.max(4, mg - 2) + 6, reg.y + reg.h - 7), xT = ox, wT0 = Math.max(A0.largTexto(op.titulo, 4.2), op.escTxt ? A0.largTexto(op.escTxt, 2.4) + 1 : 0);
      if (xT + wT0 > reg.x + reg.w) xT = Math.max(reg.x, reg.x + reg.w - wT0);
      /* ⚠ o desenho fica no MEIO da região: o título começava com ele e, na planta que divide a folha, sobrava menos à direita do que o norte pede — o "N" e o "0" da
         escala caíam em cima do título (28/12/2026, casa de exemplo). Antes de encostar, o título recua para a esquerda até a borda da região */
      xT = Math.max(reg.x, Math.min(xT, reg.x + reg.w - wT0 - 8 - larguraNorteEscala(k)));
      tituloVista(D, xT, yT, op.titulo, op.escTxt); tit = { x: xT, y: yT, w: wT0 };
      /* norte + escala gráfica na mesma linha do título, à direita dele; sem largura na região, vão abaixo do título; sem lugar nenhum, aviso (nunca sai da folha) */
      var xNE = xT + wT0 + 8, wNE = larguraNorteEscala(k), yNE = yT;
      if (xNE + wNE > reg.x + reg.w) xNE = reg.x + reg.w - wNE;
      if (xNE < xT + wT0 + 2 && yT + 5.4 + 9 + 5.4 <= reg.y + reg.h) { xNE = xT; yNE = yT + 5.4 + 9; }   /* embaixo do título e da escala escrita */
      if (xNE >= reg.x) { tit.norteEscala = norteEscala(D, xNE, yNE, k, anguloNorteDe(PQ._estado)); tit.norteEscala.xNE = xNE; if (yNE === yT && xNE < xT + wT0 + 2) { pr.avisos = (pr.avisos || []).concat(["Norte e escala gráfica da planta " + txt(P.nome) + " encostam no título (faixa estreita)."]); } }
      else pr.avisos = (pr.avisos || []).concat(["Norte e escala gráfica da planta " + txt(P.nome) + " sem lugar na faixa."]);
    }
    var nTx = pr.itens.filter(function (it) { return it.tipo === "texto"; }).length, cxP = pr.caixa ? [ox + (pr.caixa.x0 - b.x0) * k, oy + (pr.caixa.z0 - b.z0) * k, ox + (pr.caixa.x1 - b.x0) * k, oy + (pr.caixa.z1 - b.z0) * k] : null;
    return { esc: es, rot: false, w: ww, h: hh, x: ox, y: oy, titulo: tit, avisos: pr.avisos, caixaPapel: cxP, regiao: [reg.x, reg.y, reg.x + reg.w, reg.y + reg.h], reescalada: reesc, simbolos: pr.contagem.simbolos || 0, rotulos: nTx, semFio: 0, agrupadas: 0, semDn: 0, semNome: 0, primitivas: pr.contagem, fundo: comFundo ? { moveis: fundo.moveis, loucas: fundo.loucas } : null };
  }
  function planta(D, A0, P, reg, op, PQ) {
    op = op || {};
    /* projeto do OrçaPRO: a planta é a das primitivas (a mesma da vista do BIM). Girada (op.rot) ou sem análise (QiBuilder), o desenho reto de antes */
    /* PQ._semPrimitivas: o PQ foi mexido à mão (testes do traçado antigo, que segue vivo no QiBuilder) — a planta sai do PQ, não da análise */
    if (PQ && PQ._A && !PQ._semPrimitivas && fin(P.k) && !op.rot && !op.semPrimitivas) { var rpp = plantaPorPrimitivas(D, A0, P, reg, op, PQ); if (rpp) return rpp; }
    var e = extensao(P); if (!e) return { esc: null };
    var es = op.esc, rot = !!op.rot, k = 1000 / es, dx = e.x1 - e.x0, dz = e.z1 - e.z0, ww = (rot ? dz : dx) * k, hh = (rot ? dx : dz) * k;
    /* encostada no alto da região (o título vem logo abaixo): centrada na vertical, sobrava uma faixa branca no miolo da folha */
    var ox = reg.x + (reg.w - ww) / 2, oy = reg.y + (fin(op.mg) ? Math.min(op.mg, Math.max(0, reg.h - hh)) : Math.min(4, Math.max(0, reg.h - hh)));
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
      else if (!v.correr && v.tipo !== "vao") {   /* ⚠ vão livre: sem folha, sem arco (ver elepranchas.js, desenho das portas) */
        var lado = v.abreFora ? 1 : -1, sH = v.maoDireita ? 1 : -1, H0 = Pp(m[0] + u[0] * sH * hw, m[1] + u[1] * sH * hw), tip = Pp(m[0] + u[0] * sH * hw + nn[0] * lado * v.larg, m[1] + u[1] * sH * hw + nn[1] * lado * v.larg), arc = [];
        L(D, H0[0], H0[1], tip[0], tip[1], "REF-ARQ-VAO");
        for (var ia = 0; ia <= 12; ia++) { var ta = ia / 12 * Math.PI / 2, a1 = sH * (hw - v.larg * Math.sin(ta)), b1 = lado * v.larg * Math.cos(ta); arc.push(Pp(m[0] + u[0] * a1 + nn[0] * b1, m[1] + u[1] * a1 + nn[1] * b1)); }
        PL(D, arc, "REF-ARQ-VAO");
      }
    });
    /* ⚠ TÍTULO DA VISTA DENTRO DA PLANTA, reservado ANTES de qualquer rótulo (18/12/2026, Casa 487 real: "6000W", "300W" e "h"
       caíam em cima do "Planta Baixa - Pontos Elétricos - NÍVEL TÉRREO", posto depois, logo abaixo do desenho, sem olhar os rótulos
       que já estavam ali) */
    var tit = null;
    if (op.titulo) {
      var xT = ox, yT = Math.min(oy + hh + 8, reg.y + reg.h - 7), wT0 = Math.max(A0.largTexto(op.titulo, 4.2), op.escTxt ? A0.largTexto(op.escTxt, 2.4) + 1 : 0);
      if (xT + wT0 > reg.x + reg.w) xT = Math.max(reg.x, reg.x + reg.w - wT0);
      tituloVista(D, xT, yT, op.titulo, op.escTxt);
      G.caixa([xT - 1, yT - 4.2, xT + wT0 + 1, yT + (op.escTxt ? 6.5 : 1.8)], 1);
      tit = { x: xT, y: yT, w: wT0 };
    }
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
      else if (p.tipo === "quadro") lin = [p.nome || "QGBT"];
      lin = lin.filter(function (s0) { return s0 !== ""; });
      if (lin.length) rotulos.push({ s: lin, cen: r.cen, rr: r.r, pend: p.tipo !== "quadro" && !p.circ });
    });
    /* ⚠ CHAMADA (18/12/2026): texto que não cabe junto do eletroduto sai por uma linha de chamada até o lugar livre mais perto —
       e SÓ se houver lugar livre (custo < 1000). Antes o diâmetro ia para o "melhor" lugar mesmo ocupado e o nome do ambiente
       e o rótulo do ponto também: 7 pares de textos sobrepostos na folha do projeto do QiBuilder colocado no modelo. */
    function chamada(am, s0, h0, cruza) {
      var wl = A0.largTexto(s0, h0), melhor = null, mc = 1e18;
      for (var rr = 4; rr <= 40 && !(melhor && mc < 1000); rr += 2) for (var ka = 0; ka < 16; ka++) {
        var tt = ka * Math.PI / 8, ex = am[0] + Math.cos(tt) * rr, ey = am[1] + Math.sin(tt) * rr, bx2 = [ex - 0.3, ey - h0 * 0.95, ex + wl + 0.3, ey + 0.6], c2 = G.custo(bx2) + rr * 0.5;
        /* a linha da chamada também não corta texto (o nome do ambiente riscado pela chamada) */
        if (c2 < 1000 && !cruza) for (var sl = 1.5; sl < rr - 0.5 && c2 < 1000; sl += 0.8) { var qx = am[0] + Math.cos(tt) * sl, qy = am[1] + Math.sin(tt) * sl; if (G.custo([qx - 0.15, qy - 0.15, qx + 0.15, qy + 0.15]) >= 1000) c2 += 1000; }
        if (bx2[0] < reg.x || bx2[2] > reg.x + reg.w || bx2[1] < reg.y || bx2[3] > reg.y + reg.h) c2 += 1e6;
        if (c2 < mc) { mc = c2; melhor = { x: ex, y: ey, bx: bx2 }; }
      }
      /* 2ª tentativa: a linha pode cruzar um texto (o texto da chamada continua sem encostar em nenhum) */
      if (!melhor || mc >= 1000) return cruza ? false : chamada(am, s0, h0, true);
      L(D, am[0], am[1], melhor.x, melhor.y + 0.3, "REF-TAB"); T(D, melhor.x, melhor.y, s0, h0); G.caixa(melhor.bx, 1); G.seg(am, [melhor.x, melhor.y + 0.3]);
      return true;
    }
    /* nomes dos ambientes: perto do centro, no lugar livre (cinza, como a referência). ⚠ Reservados ANTES das marcas de fiação e
       dos diâmetros: depois deles o nome caía em cima do "Ø20 (1/2") PVC" e do número do circuito. */
    var semNome = 0;
    ambT.forEach(function (a) {
      var best = null, bc = 1e18, hA = 3.0;
      for (var rad = 0; rad <= 24 && !(best && bc < 1000); rad += 1.5) for (var k2 = 0; k2 < (rad ? 12 : 1); k2++) {
        var t2 = k2 * Math.PI / 6, cx = a.p[0] + Math.cos(t2) * rad, cy = a.p[1] + Math.sin(t2) * rad, bx = [cx - a.w / 2, cy - hA * 0.85, cx + a.w / 2, cy + hA * 0.3], cs = G.custo(bx) + rad * 0.4;
        if (cs < bc) { bc = cs; best = [cx, cy, bx]; }
      }
      if (!best || bc >= 1000) { semNome++; return; }
      T(D, best[0], best[1], a.s, hA, { al: "C", cor: "#8c8c8c" }); G.caixa(best[2], 1);
    });
    if (semNome) avisos.push(semNome + " nome(s) de ambiente sem lugar livre na planta " + P.nome);
    /* fiação nos trechos: as marcas no trecho mais longo de cada eletroduto, no ponto do trecho
       onde menos esbarram em símbolo e texto (⚠ antes eram postas no meio às cegas e o número do
       circuito caía em cima do rótulo da luminária: 16 sobreposições na casa de teste) */
    var semFio = 0, agrup = 0, semDn = 0, dnJobs = [];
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
      /* ⚠ o comprimento que as marcas VÃO ocupar, com a mesma conta do desenhaFios (o nº do circuito mais largo que o grupo
         empurra o grupo seguinte): contando só os traços, a caixa testada era menor que a desenhada e o "12" da última marca
         caía no "1" do eletroduto vizinho (12 circuitos num trecho) */
      var need = 0; fio.forEach(function (f, g0) { var nM = (f.N || 0) + (f.F || 0) + (f.T || 0) + (f.R || 0), wg0 = Math.max(0, nM - 1) * 0.75, th0 = Math.max(TMIN, 1.25 * 0.95), ex0 = Math.abs(ux) * Math.max(A0.largTexto(f.c, th0), f.cmd ? A0.largTexto(f.cmd, th0) : 0) + Math.abs(uy) * th0; if (g0 > 0 && ex0 > wg0) need += (ex0 - wg0) / 2; need += wg0 + 1.3 + Math.max(0, (ex0 - wg0) / 2); });
      var wDn = dnTxt ? A0.largTexto(dnTxt, TMIN) + 1.5 : 0;
      /* ⚠ MARCA AGRUPADA: trecho curto ou sem lugar para as marcas → os números dos circuitos do eletroduto saem juntos numa
         chamada ("1,3,7"); só conta como "sem marca" se nem a chamada couber */
      function agrupada(fs) { var am = [t.a[0] + ux * t.L / 2, t.a[1] + uy * t.L / 2], s1 = fs.map(function (f) { return f.c; }).filter(function (c, i, l) { return c && l.indexOf(c) === i; }).join(","); if (!s1 || !chamada(am, s1, TMIN)) semFio++; else agrup++; }
      if (t.L < 6) { if (fio.length) agrupada(fio); return; }
      var tot = Math.min(t.L - 5, need + wDn), nx = uy, ny = -ux; if (ny > 0 || (Math.abs(ny) < 1e-9 && nx < 0)) { nx = -nx; ny = -ny; }
      function caixaDe(s1, l1) {
        var xs = [], ys = [], o = 4.6;   /* nº do circuito a 2 mm fica até ~4 mm do eixo */ [[s1, o], [s1, -o], [s1 + l1, o], [s1 + l1, -o]].forEach(function (q) { xs.push(t.a[0] + ux * q[0] + nx * q[1]); ys.push(t.a[1] + uy * q[0] + ny * q[1]); });
        return [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
      }
      var s0 = Math.max(2.5, (t.L - tot) / 2), bc = 1e18;
      /* ⚠ a caixa testada é a MESMA que vai ser reservada (1,5 mm antes do 1º grupo): o nº do circuito (2 mm) é mais largo que o
         grupo de 2-3 marcas e começa antes dele — testando só [s0, s0 + tot] o "10" da marca invadia o "QUARTO 01" (Casa 487 real) */
      for (var sc = 2.5; sc <= Math.max(2.5, t.L - tot - 2.5) + 1e-6; sc += 0.5) { var cs = G.custo(caixaDe(sc - 1.5, tot + 3)) + Math.abs(sc - (t.L - tot) / 2) * 0.05; if (cs < bc) { bc = cs; s0 = sc; } }
      /* ⚠ sem lugar livre em nenhum ponto do trecho (eletrodutos paralelos colados): as marcas não entram
         aqui — vão para o aviso "trecho curto" e o quadro de cargas manda. Encavalar número de circuito
         em cima de outro é pior que não marcar (lê-se o circuito errado). */
      var fio0 = fio; if (bc >= 1000 && fio.length) { agrupada(fio); fio = []; }
      var px = t.a[0] + ux * s0, py = t.a[1] + uy * s0;
      var r0 = desenhaFios(D, A0, px, py, ux, uy, fio, t.L - 5, 1.25);
      /* ⚠ as marcas que entraram reservam o lugar ANTES da chamada do resto (senão a chamada "11" caía em cima do "10" da marca) */
      G.caixa(caixaDe(s0 - 1.5, r0.usado + 3), 1);
      if (r0.grupos < fio.length) agrupada(fio.slice(r0.grupos)); void fio0;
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
        if (!chamada([t.a[0] + ux * t.L / 2, t.a[1] + uy * t.L / 2], dnTxt, TMIN)) semDn++;
      });
    });
    /* os diâmetros entram depois de TODAS as marcas: a marca só cabe no próprio trecho, o Ø tem mais lugar */
    dnJobs.forEach(function (fn) { fn(); });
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
      /* ⚠ só no lugar LIVRE (custo < 1000): o "melhor" ocupado encavalava o rótulo em outro texto; sem lugar perto, o rótulo vai
         por chamada; sem nem isso, entra no aviso */
      if (!best || bc >= 1000) { if (!chamada(rl.cen, rl.s.join(" "), TMIN)) semLugar++; return; }
      rl.s.forEach(function (s0, j) { T(D, (best[0] + best[2]) / 2, best[1] + hT * 0.95 + j * hT * 1.2, s0, hT, { al: "C", cor: rl.pend && j === 0 ? VERM : undefined }); });
      G.caixa(best, 1);
    });
    if (semLugar) avisos.push(semLugar + " rótulo(s) sem lugar livre na planta " + P.nome);
    if (semFio) avisos.push(semFio + " trecho(s) sem lugar livre ou curto(s) demais para todas as marcas de fiação na planta " + P.nome + " (ver o quadro de cargas)");
    if (agrup) avisos.push(agrup + " eletroduto(s) com os circuitos numa chamada agrupada (trecho curto ou sem lugar para as marcas) na planta " + P.nome);
    if (semDn) avisos.push(semDn + " diâmetro(s) de eletroduto sem lugar livre na planta " + P.nome + " (estão na lista de materiais)");
    return { esc: es, rot: rot, w: ww, h: hh, x: ox, y: oy, titulo: tit, avisos: avisos, simbolos: simbs.length, rotulos: rotulos.length - semLugar, semFio: semFio, agrupadas: agrup, semDn: semDn, semNome: semNome, fios: trechosFio.length };
  }

  /* tabela de penas de plotagem (a "Cor / Plotar" da referência) */
  /* NORTE e ESCALA GRÁFICA da planta (19/12/2026): a geometria é a do ArqDesenho (norte: círculo + seta cheia + "N"; escala: barra em 5 trechos alternando preto e branco, números acima),
     redesenhada com as penas desta prancha (o ArqDesenho usa a camada ARQ-SIMBOLO, que não existe aqui). O norte é o do MODELO (a planta não gira: o alto da folha). Devolve a largura usada. */
  /* ângulo do norte: o MESMO dado que a arquitetura lê (estado.terreno.implantacao.anguloNorte, js/arqmodelo.js), com a mesma convenção de giro do ArqDesenho.norte.
     Sem o dado (terreno sem implantação) não se afirma norte verdadeiro: a seta vai para cima e a folha diz "norte de projeto". */
  function anguloNorteDe(estado) {
    var imp = estado && estado.terreno && estado.terreno.implantacao;
    return imp && imp.anguloNorte !== "" && imp.anguloNorte != null && isFinite(+imp.anguloNorte) ? +imp.anguloNorte : null;
  }
  /* a escala gráfica: a maior divisão redonda que cabe em 46 mm de papel; e a largura REAL do conjunto norte + escala + folga do último número. ⚠ A conta usava sempre
     50 m x k (46 mm) mesmo com a barra de 2 m (20 mm): numa faixa estreita o conjunto era empurrado para cima do título (25/12/2026, casa de referência, 1:100) */
  function metrosEscala(k) { return [1, 2, 5, 10, 20, 50].filter(function (m) { return m * k <= 46; }).pop() || 1; }
  function larguraNorteEscala(k) { return 2 * 4.4 + 9 + metrosEscala(k) * k + 5; }
  function norteEscala(D, x, y, k, ang) {
    var r0 = 4.4, cx = x + r0 + 0.5, cy = y - 1.2, nx0 = 0.38 * r0, sem = ang == null, a = (sem ? 0 : ang) * Math.PI / 180, ux = -Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux;
    C(D, cx, cy, r0, "REF-DET"); CH(D, [[cx + ux * r0 * 1.35, cy + uy * r0 * 1.35], [cx + nx * nx0, cy + ny * nx0], [cx - nx * nx0, cy - ny * nx0]], "#000", "REF-DET");
    L(D, cx - ux * r0, cy - uy * r0, cx + ux * r0 * 0.2, cy + uy * r0 * 0.2, "REF-DET");
    if (Math.abs(ux) < 0.09 && uy < 0) T(D, cx + r0 + 1.6, cy + 1.0, "N", 3.0, { peso: 0.2 });   /* norte para cima: o "N" fica ao lado do círculo (não invade a linha de cima) */
    else T(D, cx + ux * (r0 * 1.35 + 1.0) + (ux >= 0 ? 0.6 : -0.6) - 0.9, cy + uy * (r0 * 1.35 + 1.0) + (uy < -0.5 ? -0.3 : 2.2), "N", 3.0, { peso: 0.2 });
    var met = metrosEscala(k), nseg = met <= 1 ? 2 : (met <= 5 ? met : 5), seg = met / nseg, xb = x + 2 * r0 + 9, yb = y - 0.2, h0 = 1.6;
    for (var i = 0; i < nseg; i++) {
      var x0 = xb + i * seg * k; R(D, x0, yb, seg * k, h0, "REF-DET"); if (i % 2 === 0) CH(D, [[x0, yb], [x0 + seg * k, yb], [x0 + seg * k, yb + h0], [x0, yb + h0]], "#000", "REF-DET");
      if (seg * k >= 7 || i % 2 === 0) T(D, x0, yb - 0.9, String(Math.round(i * seg * 100) / 100).replace(".", ","), 2.0, { al: "C" });
    }
    var wB = met * k; T(D, xb + wB, yb - 0.9, String(met).replace(".", ",") + " m", 2.0, { al: "C" });
    if (sem) T(D, xb, y + 4.6, "norte de projeto", 2.0);
    return { w: (xb - x) + wB + 4, metros: met, segmentos: nseg, k: k, x: x, y: y, angulo: sem ? null : ang, norteDeProjeto: sem };
  }
  function tituloVista(D, x, y, s, esc) { T(D, x, y, s, 4.2, { peso: 0.25 }); var w = AP().largTexto(s, 4.2); L(D, x, y + 1.4, x + w, y + 1.4, "REF-TAB-F"); if (esc) T(D, x + 1, y + 5.4, esc, 2.4); }

  /* ⚠ MAPA DE LUGAR LIVRE (18/12/2026): as tabelas iam só para a faixa embaixo da última planta e, sem lugar, para uma folha
     nova — a Casa 487 saía com uma folha quase vazia (painel de entrada, ambientes e demanda) e o QiBuilder com uma 4ª folha de
     duas tabelas, enquanto as folhas anteriores tinham metade em branco. O mapa marca, em células de 2 mm da área de desenho,
     todo texto, todo traço e as reservas (o retângulo de cada planta, cujos cômodos vazios não são lugar de tabela); a soma
     acumulada (SAT) diz em O(1) se um retângulo está livre. */
  function MapaLivre(D, ar, reservas) {
    var c = 2, nx = Math.max(1, Math.ceil(ar.w / c)), ny = Math.max(1, Math.ceil(ar.h / c)), occ = new Uint8Array(nx * ny);
    this.c = c; this.nx = nx; this.ny = ny; this.ar = ar; this.occ = occ;
    var self = this;
    arr(D && D.tb).forEach(function (t) { self.marca(t[0], t[1], t[2], t[3]); });
    arr(D && D.sg).forEach(function (s) { var Ls = Math.sqrt(Math.pow(s[2] - s[0], 2) + Math.pow(s[3] - s[1], 2)), nn = Math.max(1, Math.ceil(Ls / c)); for (var k = 0; k <= nn; k++) { var x = s[0] + (s[2] - s[0]) * k / nn, y = s[1] + (s[3] - s[1]) * k / nn; self.marca(x, y, x, y); } });
    arr(reservas).forEach(function (r) { self.marca(r[0], r[1], r[2], r[3]); });
    this.sat();
  }
  MapaLivre.prototype.marca = function (x0, y0, x1, y1) {
    var a = this.ar, c = this.c, i0 = Math.max(0, Math.floor((x0 - a.x) / c)), i1 = Math.min(this.nx - 1, Math.floor((x1 - a.x) / c)), j0 = Math.max(0, Math.floor((y0 - a.y) / c)), j1 = Math.min(this.ny - 1, Math.floor((y1 - a.y) / c));
    for (var j = j0; j <= j1; j++) for (var i = i0; i <= i1; i++) this.occ[j * this.nx + i] = 1;
  };
  MapaLivre.prototype.sat = function () {
    var nx = this.nx, ny = this.ny, S = new Int32Array((nx + 1) * (ny + 1)), o = this.occ;
    for (var j = 0; j < ny; j++) { var lin = 0; for (var i = 0; i < nx; i++) { lin += o[j * nx + i]; S[(j + 1) * (nx + 1) + i + 1] = S[j * (nx + 1) + i + 1] + lin; } }
    this.S = S;
  };
  /* primeiro lugar (de cima para baixo, da esquerda para a direita) onde w × h + folga cabe sem tocar em nada */
  MapaLivre.prototype.acha = function (w, h, folga) {
    var c = this.c, nx = this.nx, ny = this.ny, S = this.S, cw = Math.ceil((w + 2 * folga) / c), chh = Math.ceil((h + 2 * folga) / c);
    if (cw > nx || chh > ny) return null;
    for (var j = 0; j + chh <= ny; j++) for (var i = 0; i + cw <= nx; i++) {
      var s = S[(j + chh) * (nx + 1) + i + cw] - S[j * (nx + 1) + i + cw] - S[(j + chh) * (nx + 1) + i] + S[j * (nx + 1) + i];
      if (!s) return { x: this.ar.x + i * c + folga, y: this.ar.y + j * c + folga };
    }
    return null;
  };

  /* ============================================================ GERAR */
  function gerar(PQ, opcoes) {
    opcoes = opcoes || {};
    var P = PR(), A = AP(), avisos = [].concat(arr(PQ && PQ.avisos));
    /* padrão do modelo menor que o que a demanda pede: quem gera precisa saber na hora, não só na lista de pendências da folha (o tipo não se troca sozinho) */
    arr(PQ && PQ._A && PQ._A.pendencias).forEach(function (p) { if (p.chave === "padrao-menor" && avisos.indexOf(p.texto) < 0) avisos.push(p.texto); });
    if (PQ) { PQ._aval = opcoes.avaliarFam || (global.BIM && global.BIM.familiaAvaliar ? function (f, t, i) { return global.BIM.familiaAvaliar(f, t, i); } : null); PQ._cArq = null; }
    if (!P || !A || !EP()) return { ok: false, folhas: [], avisos: ["Motores de prancha não carregados."] };
    if (!PQ || !PQ.ok || !arr(PQ.quadros).length) return { ok: false, folhas: [], avisos: ["Sem quadro/circuitos para a prancha."] };
    var E = estilo(), formato = P.FORMATOS && P.FORMATOS[opcoes.formato] ? opcoes.formato : "A1", geo = P.geometria(formato, "paisagem", "RA");
    var ar = geo.area, col = geo.coluna, car = geo.carimbo, codigo = txt(opcoes.codigo).trim() || "ELE", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje();
    var feitas = [];
    /* ⚠ o carimbo da CONTA (o do QiBuilder lido do .cad) pode ocupar a coluna inteira (legenda própria, notas e selo): a legenda de
       instalações, as notas diversas e a legenda da fiação não cabem lá ("Legenda da fiação não coube na coluna" 3 vezes e a
       legenda de símbolos sumida). Com a coluna cheia, as três vão para a área de desenho como um bloco do fluxo de tabelas. */
    var colCheia = car.y <= col.y + 1 && car.h >= col.h - 1;
    /* ⚠ a coluna (legenda, notas) é desenhada NO FIM, quando já se sabe por qual caminho cada planta saiu (revisão de 18/12/2026): a planta girada
       voltava ao traçado antigo e a coluna, decidida antes, trazia a legenda nova sem a da fiação, junto com as chamadas agrupadas do antigo */
    function nova(id, titulo) { var D = letraFolha(new A.Desenho(E, [])), f = { id: id, titulo: titulo, D: D, escala: "INDICADA", conteudo: [], reserv: [] }; feitas.push(f); return f; }
    /* projeto do OrçaPRO: a planta sai das primitivas (a mesma da vista do BIM) e NÃO gira — a escala desce em vez de girar, para a planta sair
       sempre no estilo aprovado; a faixa é medida com a mesma caixa das primitivas */
    var usaPrim = !!(PQ._A && !PQ._semPrimitivas && EP() && EP()._plantaRef && EP()._caixaPlanta && EP()._legendaPlanta), nPrim = 0, nAntiga = 0;
    function extLayout(Pv) {
      if (usaPrim && fin(Pv.k)) { var bb = EP()._caixaLayout ? EP()._caixaLayout(PQ._A, { k: Pv.k }) : EP()._caixaPlanta(PQ._A, { k: Pv.k }, true); if (bb) return (fundoDaPlanta(PQ, Pv.k) && janelaCasa(PQ._A, Pv.k, bb)) || { x0: bb.x0, x1: bb.x1, z0: bb.z0, z1: bb.z1 }; }
      return extensao(Pv);
    }
    /* com a planta em primitivas, a legenda é a dos símbolos que ela desenha (a da planta aprovada, com a linha dos condutores); a legenda da
       fiação do desenho reto não vale para ela e sai. Planta no traçado antigo que DESENHOU fiação (marcas nos trechos) traz de volta a legenda
       antiga (documento misto: as duas); a que não desenhou — um pavimento sem paredes com uma luminária solta, só paredes — não decide nada. A coluna de cada folha segue as plantas DAQUELA folha;
       folha sem planta (e a legenda única da coluna cheia), o documento inteiro */
    function legDe(nP, nA) { return nP > 0 ? (nA > 0 ? "ambas" : true) : false; }   /* true: a da planta nova; false: a antiga; "ambas": as duas (documento misto) */
    function legRefAgora() { return legDe(nPrim, nAntiga); }
    function legRefDe(f) { return f && (f.nPrim || f.nAnt) ? legDe(f.nPrim || 0, f.nAnt || 0) : legRefAgora(); }
    /* ⚠ a legenda da planta mostra só os símbolos que a planta DESENHOU (19/12/2026): o uso vem das primitivas de cada pavimento (rápido, 1:50); a legenda
       completa fica atrás de PQ.legendaCompleta / opcoes.legendaCompleta (desligado de fábrica) */
    function usoLegenda() {
      if (PQ._usoLeg !== undefined) return PQ._usoLeg;
      var u = null;
      if (usaPrim) arr(PQ.pavimentos).forEach(function (Pv0) {
        if (!fin(Pv0.k)) return;
        var pr0 = null; try { pr0 = plantaPrimitivas(PQ._A, { pav: Pv0.k, escala: 50, estado: PQ._estado, rapido: true, semDn: true, dnPadrao: PQ.dnPadrao, secaoPadrao: PQ.secaoPadrao }); } catch (eU) { pr0 = null; }
        if (pr0 && pr0.ok && pr0.uso) { u = u || {}; Object.keys(pr0.uso).forEach(function (k0) { u[k0] = 1; }); }
      });
      PQ._usoLeg = u; return u;
    }
    function conteudoColuna(D, x, y, W, yMax, legRef0) {
      var legRef = legRef0 === undefined ? legRefAgora() : legRef0;
      y = (legRef ? EP()._legendaPlanta(D, x, y, W, PQ._A, TMIN, usoLegenda(), !!(PQ.legendaCompleta || (opcoes && opcoes.legendaCompleta)), true) : legendaInstalacoes(D, A, x, y, W)) + 2;
      y = tituloColuna(D, x, y, W, "NOTAS DIVERSAS");
      var y0 = y; notasDiversas(PQ).forEach(function (s0) { A.quebrar(s0, 2.5, W - 7).forEach(function (q, j) { if (!j) T(D, x + 1.5, y + 2.5, "*", 2.5); T(D, x + 5, y + 2.5, q, 2.5); y += 3.7; }); y += 1.0; });
      y += 2;
      var fioAnt = legRef !== true, hF = fioAnt ? legendaFiacao(D, A, x, y, W, PQ, true) : 0;   /* a legenda da fiação do desenho reto: só onde ele desenhou fiação */
      if (!fioAnt) { if (yMax != null && y > yMax) avisos.push("Legenda da planta e notas: não coube na coluna (passou " + Math.round(y - yMax) + " mm do carimbo)."); }   /* a linha dos condutores está na legenda acima */
      else if (yMax == null || y + hF < yMax) { legendaFiacao(D, A, x, y, W, PQ); y += hF; } else avisos.push("Legenda da fiação não coube na coluna.");
      return y;
    }
    /* coluna da direita, pelo assunto da folha (28/12/2026): a legenda dos símbolos só onde há planta; a do unifilar e as notas gerais na folha
       dos quadros; nas demais, as notas. Antes a legenda da planta se repetia nas tabelas, ao lado de uma folha meio vazia */
    function colunaDireita(f) {
      var x = col.x + 2, y = col.y + 2, W = col.w - 4, yMax = car.y - 2;
      if (f.tipo === "planta") { resumoCircuitos(f.D, x, conteudoColuna(f.D, x, y, W, yMax, legRefDe(f)) + 4, W, yMax); return; }
      if (f.tipo === "quadro") {
        [medir(function (Dd, x0, y0) { legendaUnifilar(Dd, A, x0, y0, Math.min(150, W - 2), PQ.quadros[0]); }), medir(function (Dd, x0, y0) { blocoNotas(Dd, A, x0, y0, W - 2, "NOTAS:", notasGerais(PQ), TMIN); })].forEach(function (v) {
          if (!v) return; if (y + v.h > yMax) { avisos.push("Notas do quadro: não couberam na coluna."); return; }
          desenha(f.D, v, x + 1, y); y += v.h + 6;
        });
        return;
      }
      colunaNotas(f.D, x, y, W);
    }
    /* a coluna da planta acaba nos circuitos do quadro: quem lê o número no eletroduto acha ali o que ele alimenta (mesmos valores do quadro de
       cargas, que continua inteiro na folha dele). Só entra inteiro: sem altura até o carimbo, não sai pela metade */
    function resumoCircuitos(D, x, y, W, yMax) {
      var larg = [15, W - 15 - 24 - 22 - 20, 24, 22, 20], cab = ["Circ.", "Descrição", "VA", "Seção (mm²)", "Disj. (A)"], al = ["C", "E", "D", "D", "D"], hl = 5.2, th = 2.5;
      arr(PQ.quadros).forEach(function (Q) {
        var cs = arr(Q.circuitos); if (!cs.length) return;
        var linhas = cs.map(function (c) { return [txt(c.id), txt(c.desc), fin(c.va) ? br(c.va, 0) : "-", fin(c.secao) ? br(c.secao, c.secao % 1 ? 1 : 0) : "-", fin(c.disj) ? String(c.disj) : "-"]; });
        var quebras = linhas.map(function (r) { return A.quebrar(r[1], th, larg[1] - 3); });
        var alt = 7 + hl + quebras.reduce(function (s0, q) { return s0 + hl + (q.length - 1) * 3.3; }, 0);
        if (yMax != null && y + alt > yMax) return;
        y = tituloColuna(D, x, y, W, "CIRCUITOS DO " + txt(Q.nome).toUpperCase()) - 1;
        function fila(cels, q, h, peso) {
          var cx = x; cels.forEach(function (v, i) { var tx = al[i] === "E" ? cx + 1.5 : al[i] === "D" ? cx + larg[i] - 1.5 : cx + larg[i] / 2; (i === 1 && q ? q : [v]).forEach(function (s0, j) { T(D, tx, y + 3.6 + j * 3.3, s0, th, { al: al[i], peso: peso }); }); cx += larg[i]; });
          y += h; L(D, x, y, x + W, y, peso ? "ELE-TAB-FORTE" : "ELE-TAB");
        }
        fila(cab, null, hl, 0.6);
        linhas.forEach(function (r, i) { fila(r, quebras[i], hl + (quebras[i].length - 1) * 3.3); });
        y += 6;
      });
    }
    function tituloColuna(D, x, y, W, s0) { T(D, x, y + 3.4, s0, 3.0, { peso: 0.7 }); L(D, x, y + 5, x + W, y + 5, "ELE-TAB-FORTE"); return y + 7; }
    function colunaNotas(D, x, y, W) {
      y = tituloColuna(D, x, y, W, "NOTAS DIVERSAS");
      var y0 = y; notasDiversas(PQ).forEach(function (s0) { A.quebrar(s0, TMIN, W - 6).forEach(function (q, j) { if (!j) T(D, x + 1.5, y + 2.0, "*", TMIN); T(D, x + 4.5, y + 2.0, q, TMIN); y += 2.9; }); y += 0.7; });
    }
    /* ⚠ A PLANTA É A ESTRELA (28/12/2026, pedido: "deixa mais bonita"; a planta ocupava 1/4 da folha, espremida por quadro de cargas, unifilar
     * e detalhes). Cada folha tem um assunto: 1) a planta baixa, sozinha, na maior escala da série (1:25, 1:50...) que cabe, centrada;
     * 2) quadro de cargas, diagrama unifilar e montagem do quadro, ampliados até encher a folha, com o lugar do bloco do painel (diagrama da
     * porta e etiquetas dos disjuntores); 3) listas, resumos e detalhes. Pavimentos pequenos seguem dividindo a folha da planta. */
    var Q0 = PQ.quadros, Qa = Q0[0], FB = 3;
    /* FOLHAS DE DETALHE COM A PEÇA DO MODELO, PERFIL E VALA da linha enterrada (28/12/2026, js/elepranchasdet.js): entram depois das
       tabelas e antes da lista de folhas; são "fechadas" (nenhuma tabela escorre para dentro) e têm as próprias notas na coluna */
    var extrasFeitos = false;
    function detalhes() { var X = typeof global !== "undefined" && global.ElePranchasDet; if (!X && typeof require === "function") { try { X = require("./elepranchasdet.js"); } catch (eX) { X = null; } } return X || null; }
    function extras() {
      if (extrasFeitos) return; extrasFeitos = true;
      var X = detalhes();
      if (!X) return;
      try { medidas.extras = X.folhas(PQ, { nova: nova, ar: ar, col: col, car: car, avisos: avisos, opcoes: opcoes, escPlanta: medidas.escalaPlanta }); }
      catch (eF) { avisos.push("Detalhes, perfil e vala não gerados: " + (eF && eF.message ? eF.message : eF)); }
    }
    var MG = 10, TIT = 14;   /* margem em volta do desenho da planta (rótulos e chamadas ficam DENTRO da faixa) e altura do título */
    var medidas = { areaUtil: ar.w * ar.h, escalaPlanta: null, areaPlanta: 0, fracPlanta: 0, faixa: null, foraFolha1: [], reservaPainel: null };
    function medir(des) {
      var Dm = letraFolha(new A.Desenho(E, [])), b = [1e9, 1e9, -1e9, -1e9];
      try { des(Dm, 0, 0); } catch (eM) { return null; }
      function ex(x0, y0, x1, y1) { if (x0 < b[0]) b[0] = x0; if (y0 < b[1]) b[1] = y0; if (x1 > b[2]) b[2] = x1; if (y1 > b[3]) b[3] = y1; }
      Dm.tb.forEach(function (t) { ex(t[0], t[1], t[2], t[3]); });
      Dm.sg.forEach(function (s0) { ex(Math.min(s0[0], s0[2]), Math.min(s0[1], s0[3]), Math.max(s0[0], s0[2]), Math.max(s0[1], s0[3])); });
      return b[0] > b[2] ? null : { x0: b[0], y0: b[1], w: b[2] - b[0], h: b[3] - b[1], des: des };
    }
    function desenha(Dd, v, x, y) { v.des(Dd, x - v.x0, y - v.y0); }
    var V = tensaoFase(PQ);
    function plantaNa(fl, Pv, reg, ch, justo, centro) {
      var escTxt = "1 : " + ch.esc + (ch.rot ? " (planta girada 90°: o norte do modelo aponta para a esquerda)" : "");
      var rp = planta(fl.D, A, Pv, reg, { esc: ch.esc, rot: ch.rot, mg: MG, titulo: "Planta Baixa - Pontos Elétricos - " + txt(Pv.nome), escTxt: escTxt, justo: !!justo, centro: !!centro, ampliar: !!ch.ampliar, ate20: !!ch.ate20 }, PQ);
      if (justo && rp.regiao) reg = { x: rp.regiao[0], y: rp.regiao[1], w: rp.regiao[2] - rp.regiao[0], h: rp.regiao[3] - rp.regiao[1] };
      avisos = avisos.concat(arr(rp.avisos));
      if (rp.primitivas) { nPrim++; fl.nPrim = (fl.nPrim || 0) + 1; } else if (rp.esc && rp.fios > 0) { nAntiga++; fl.nAnt = (fl.nAnt || 0) + 1; }
      if (rp.reescalada) avisos.push("Planta " + txt(Pv.nome) + ": não coube na faixa a 1:" + ch.esc + " e saiu a 1:" + rp.esc + ".");
      fl.reserv.push([reg.x, reg.y, reg.x + reg.w, reg.y + reg.h]);
      var esD = "1:" + (rp.esc || ch.esc);
      fl.escala = fl.nPlantas && fl.escala !== esD ? "INDICADA" : esD; fl.nPlantas = (fl.nPlantas || 0) + 1;
      return rp;
    }
    /* ⚠ OS PAVIMENTOS DIVIDEM A FOLHA (25/12/2026, casa de referência). Roteiro: cada pavimento depois do 1º abria uma folha A1 só para ele e reservava a folha inteira — a
       planta de cima (10 x 13 m a 1:50) ocupava um quarto do papel, e a laje da caixa d'água, com UM ponto, ganhava uma A1 própria. Agora, com mais de um pavimento,
       a planta reserva só o que ocupa e o seguinte entra ao lado, na MESMA escala, se couber inteiro. */
    var folhaPl = null, umSo = arr(PQ.pavimentos).length === 1;
    function tamanhoPl(Pv, es) { var e = extLayout(Pv); if (!e) return null; var k = 1000 / es, wT = A.largTexto("Planta Baixa - Pontos Elétricos - " + txt(Pv.nome), 4.2) + 8 + larguraNorteEscala(k) + 4;   /* título + norte + escala numa linha: 110 mm fixos não bastavam e o norte caía no título */ return { w: Math.max((e.x1 - e.x0) * k + 2 * MG + 12, 110, wT), h: (e.z1 - e.z0) * k + MG + 8 + TIT + 14 }; }
    function lugarNaFolha(fl, Pv, es) {
      var t = tamanhoPl(Pv, es); if (!t) return null;
      var M = new MapaLivre(fl.D, ar, fl.reserv), p = M.acha(t.w, t.h, FB); return p ? { x: p.x, y: p.y, w: Math.min(t.w, ar.x + ar.w - p.x), h: Math.min(t.h, ar.y + ar.h - p.y) } : null;
    }
    arr(PQ.pavimentos).forEach(function (Pv, ip) {
      var reg = { x: ar.x, y: ar.y, w: ar.w, h: ar.h }, ch0 = escolheEscala(Pv, reg.w - 2 * MG, reg.h - MG - 8 - TIT, { e: extLayout(Pv), semRot: usaPrim });
      if (usaPrim && ch0 && folhaPl) {
        var esF = Math.max(ch0.esc, folhaPl.es), lug = lugarNaFolha(folhaPl.f, Pv, esF);
        if (lug) { plantaNa(folhaPl.f, Pv, lug, { esc: esF, rot: false }, true); folhaPl.nomes.push(txt(Pv.nome).toUpperCase()); folhaPl.f.titulo = "PLANTA BAIXA - PONTOS ELÉTRICOS - " + folhaPl.nomes.slice(0, -1).join(", ") + " E " + folhaPl.nomes[folhaPl.nomes.length - 1]; return; }
      }
      var fp = nova(ip === 0 ? "projeto-eletrico" : "planta-" + (ip + 1), "PLANTA BAIXA - PONTOS ELÉTRICOS - " + txt(Pv.nome).toUpperCase());
      fp.tipo = "planta"; fp.soPlanta = true;
      if (usaPrim) ch0 = ch0 ? { esc: ch0.esc, rot: ch0.rot, ampliar: true, ate20: umSo } : { esc: 250, rot: false, ampliar: true };
      if (!ch0) { avisos.push("Planta " + Pv.nome + ": não cabe nem a 1:250."); return; }
      var rp = plantaNa(fp, Pv, reg, ch0, usaPrim && (!umSo || colCheia), usaPrim && umSo && !colCheia);
      if (usaPrim) folhaPl = { f: fp, es: rp.esc || ch0.esc, nomes: [txt(Pv.nome).toUpperCase()] };   /* a escala que saiu (depois de ampliar), senão o 2º pavimento entraria menor ao lado */
      if (ip === 0) {
        medidas.escalaPlanta = rp.esc || ch0.esc; medidas.faixa = { x: reg.x, y: reg.y, w: reg.w, h: reg.h }; medidas.areaPlanta = reg.w * reg.h; medidas.fracPlanta = medidas.areaPlanta / medidas.areaUtil;
        medidas.desenho = fin(rp.w) ? { w: rp.w, h: rp.h } : null; medidas.caixaPapel = rp.caixaPapel || null; medidas.girada = !!rp.rot; medidas.primitivas = !!rp.primitivas; medidas.fundo = rp.fundo || null;
      }
    });
    var qrPainel = null;
    /* FOLHA DOS QUADROS: quadro de cargas, unifilar e montagem do quadro, no maior fator (até 1,6×) em que os três cabem com o lugar do painel */
    var BLx = [];
    (function () {
      var fq = nova("quadro-cargas", "QUADRO DE CARGAS E DIAGRAMA UNIFILAR"); fq.tipo = "quadro";
      var PW = 120, PH = 90, res = { x: ar.x + ar.w - PW, y: ar.y + ar.h - PH, w: PW, h: PH }, qrIt = null;
      var wU0 = Math.min(ar.w - 20, 400);
      var qc = medir(function (Dd, x, y) { quadroCargas(Dd, A, x, y, Qa); });
      var uni = [[wU0, 8.6], [340, 8.6], [300, 8.6], [wU0, 7.8], [340, 7.8], [300, 7.8]].filter(function (v, i, l) { return v[0] <= wU0 && !l.slice(0, i).some(function (u) { return u[0] === v[0] && u[1] === v[1]; }); })
        .map(function (v) { return medir(function (Dd, x, y) { unifilar(Dd, A, x, y, v[0], Qa, false, true, v[1]); }); }).filter(Boolean);
      /* ⚠ O QUADRO DO PROJETO É O DESTAQUE DA FOLHA (pedido 244): a família do modelo, grande, à esquerda; cargas e unifilar ao lado. Sem a família
         (projeto trazido de outro programa) fica o esquema de módulos. O desenho do quadro não passa pelo "escalado": ele escolhe o próprio tamanho */
      var XQ = PQ._A ? detalhes() : null, dets = [];
      if (XQ && XQ.quadroMontado) [430, 390, 350, 310].forEach(function (mh) {
        var op = { PQ: PQ, Q: Qa, avaliarFam: PQ._aval, maxH: mh, maxW: 250, conta: contaModulos(Qa, modulosQuadro(Qa)) }, d = XQ.quadroMontado(null, 0, 0, { PQ: PQ, Q: Qa, avaliarFam: PQ._aval, maxH: mh, maxW: 250, conta: op.conta, medir: true });
        if (d && !dets.some(function (u) { return u.k === d.k; })) dets.push({ x0: 0, y0: 0, w: d.w, h: d.h, k: d.k, doCatalogo: d.doCatalogo, fixo: true, des: function (Dd, x, y) { XQ.quadroMontado(Dd, x, y, op); } });
      });
      var det = dets[0];
      medidas.quadroReal = !!det;
      if (det && det.doCatalogo) avisos.push("Montagem do " + Qa.nome + ": a família do quadro do modelo não desenha as peças; a folha usa o quadro de " + det.doCatalogo + " espaços do catálogo. Confira com o quadro que vai ser comprado.");
      if (!det) { Qa._arranjo = arranjoDoModelo(PQ, Qa, opcoes.avaliarFam); det = medir(function (Dd, x, y) { detalheQuadro(Dd, A, x, y, Qa); }); dets = det ? [det] : []; }
      /* ⚠ com o quadro de peças, o painel é só os QR Codes, e eles entram na procura como mais um bloco (debaixo do quadro, em geral). O canto
         reservado de 120 x 90 só vale para o painel desenhado: reservado aqui ele empurrava o quadro para um tamanho menor */
      if (medidas.quadroReal) {
        var EPq = dep("ElePainel", "./elepainel.js"); qrPainel = EPq ? blocoQR(EPq, PQ, { avaliarFam: opcoes.avaliarFam, rev: rev, data: data }, avisos) : null;
        if (qrPainel) qrIt = { x0: 0, y0: 0, w: qrPainel.w, h: 76, fixo: true, des: function (Dd, x, y) { qrPainel.des(Dd, x, y); } };
      }
      if (qrIt) res = null;
      var nomes = ["Quadro de cargas " + Qa.nome, "Diagrama unifilar " + Qa.nome, "Montagem do quadro " + Qa.nome];
      function esc0(v, k) { return v.fixo ? 1 : k; }
      var livre = ar.w * ar.h - (res ? res.w * res.h : 0);
      function tenta(k, itens) {
        /* a conta de área descarta de saída o arranjo que não tem como caber (o mapa de ocupação é caro) */
        var area = 0; if (itens.some(function (v) { if (!v) return true; var k0 = esc0(v, k); area += v.w * k0 * v.h * k0; return v.w * k0 > ar.w || v.h * k0 > ar.h; }) || area > livre) return null;
        var M = new MapaLivre(null, ar, res ? [[res.x - FB, res.y - FB, res.x + res.w, res.y + res.h]] : []), pos = [];
        for (var i = 0; i < itens.length; i++) { var v = itens[i], p = v && M.acha(v.w * esc0(v, k), v.h * esc0(v, k), FB); if (!p) return null; pos.push(p); M.marca(p.x - FB, p.y - FB, p.x + v.w * esc0(v, k) + FB, p.y + v.h * esc0(v, k) + FB); M.sat(); }
        return pos;
      }
      var achou = null;
      var cheios = dets.map(function (d) { return [d, qc, "u"]; }), parciais = dets.map(function (d) { return [d, qc]; }).concat([[qc, "u"], [qc]]);
      function coloca(grupo, k) {
        return (grupo.indexOf("u") < 0 ? [null] : uni).some(function (u) {
          var itens = grupo.map(function (g) { return g === "u" ? u : g; }), pos; if (qrIt && itens.indexOf(qc) >= 0) itens.push(qrIt); pos = tenta(k, itens); if (!pos) return false;
          achou = { k: k, itens: itens, pos: pos }; return true;
        });
      }
      /* ⚠ a ordem da procura: 1) os três juntos (quadro, cargas e unifilar), primeiro a maior letra e dentro dela o maior quadro; 2) os três
         sem ampliar; 3) só então dois deles. Sem o passo 1 antes dos parciais o unifilar ia para uma folha própria quase vazia */
      var GRANDE = [1.5, 1.4, 1.3, 1.25, 1.2, 1.15, 1.1], JUSTO = [1.05, 1];
      var ok = [GRANDE, JUSTO].some(function (ks) { return ks.some(function (k) { return cheios.some(function (g) { return coloca(g, k); }); }); });
      if (!ok) parciais.some(function (g) { return GRANDE.concat(JUSTO).some(function (k) { return coloca(g, k); }); });
      var feito = achou ? achou.itens : [];
      if (achou) achou.itens.forEach(function (v, i) { var p = achou.pos[i], k = esc0(v, achou.k); v.des(k > 1 ? escalado(fq.D, p.x, p.y, k) : fq.D, p.x - v.x0, p.y - v.y0); fq.reserv.push([p.x, p.y, p.x + v.w * k, p.y + v.h * k]); });
      medidas.ampliacaoQuadros = achou ? achou.k : null;
      /* o lugar do bloco do painel: nada escorre para dentro dele */
      var iq = qrIt && achou ? achou.itens.indexOf(qrIt) : -1;
      if (iq >= 0) { medidas.painelNaFolha = fq.id; medidas.reservaPainel = { folha: fq.id, x: achou.pos[iq].x, y: achou.pos[iq].y, w: qrIt.w, h: qrIt.h }; }
      else if (res) { medidas.reservaPainel = { folha: fq.id, x: res.x, y: res.y, w: res.w, h: res.h }; fq.reserv.push([res.x - FB, res.y - FB, res.x + res.w, res.y + res.h]); }
      [[qc, nomes[0]], [uni[0], nomes[1]], [det, nomes[2]]].forEach(function (par, j) {
        if (!par[0] || feito.indexOf(par[0]) >= 0 || (j === 1 && feito.some(function (v) { return uni.indexOf(v) >= 0; })) || (j === 2 && feito.some(function (v) { return dets.indexOf(v) >= 0; }))) return;
        medidas.foraFolha1.push(par[1]); BLx.push({ nome: par[1], w: par[0].w, fixo: !!par[0].fixo, folha: "QUADROS DE CARGAS E DIAGRAMAS", des: function (Dd, x, y) { desenha(Dd, par[0], x, y); return par[0].h; } });
      });
    })();
    /* os outros quadros: quadro de cargas e unifilar (com a legenda) no fluxo */
    Q0.slice(1).forEach(function (Q) {
      [medir(function (Dd, x, y) { quadroCargas(Dd, A, x, y, Q); }), medir(function (Dd, x, y) { unifilar(Dd, A, x, y, Math.min(ar.w - 20, 400), Q); })].forEach(function (v, j) {
        if (!v) return; BLx.push({ nome: (j ? "Diagrama unifilar " : "Quadro de cargas ") + Q.nome, w: v.w, folha: "QUADROS DE CARGAS E DIAGRAMAS", des: function (Dd, x, y) { desenha(Dd, v, x, y); return v.h; } });
      });
    });
    /* detalhes de montagem (a tabela de penas é controle interno e não sai na folha): vão no branco da folha dos quadros ou na das tabelas */
    /* ⚠ a caixa do detalhe é a DO MODELO. Sem caixa enterrada não há o que detalhar, e com folha de perfil ela já sai lá (não se repete).
       O desenho fixo da alvenaria 30×30×40 fica só para o projeto trazido de outro programa, que não tem modelo */
    var detCx = null, XD = detalhes(), tipos = tiposTomada(PQ);
    if (!PQ._A) detCx = function (Dd, x, y) { detalheCaixaPassagem(Dd, A, x, y); };
    else if (PQ._estado) {
      var fx = XD && XD.caixaDoModelo ? XD.caixaDoModelo(PQ._estado, PQ._A, PQ._aval) : null;
      if (fx) {
        detCx = function (Dd, x, y) { XD.detalheCaixa(Dd, x, y, 344, 190, [fx], PQ._aval); };
        if (fx.caixas[0] && !fx.caixas[0].familia) avisos.push("Caixa de passagem: no modelo ela é a peça \"" + fx.caixas[0].nomePeca + "\"; o detalhe usa a caixa de passagem elétrica do catálogo na mesma medida. Troque a peça no modelo pela caixa elétrica.");
      }
    }
    var detTom = tipos.length && XD && XD.polarizacao ? function (Dd, x, y) { XD.polarizacao(Dd, x, y, { tipos: tipos }); } : null;
    [["Detalhe - caixa de passagem", detCx], ["Detalhe - polarização das tomadas", detTom]].forEach(function (par) {
      var v = par[1] && medir(par[1]); if (v) BLx.push({ nome: par[0], w: v.w, quant: true, fixo: true, des: function (Dd, x, y) { desenha(Dd, v, x, y); return v.h; } });
    });
    /* tabelas (as do motor antigo + os quadros-resumo): primeiro o branco embaixo da última planta, depois folhas próprias */
    var BL = BLx.concat(blocosTabelas(PQ, opcoes, A));
    /* PAINEL DO QUADRO (28/12/2026): quadro de porta aberta com o diagrama e os dois QR, num bloco de 120 x 90 mm (js/elepainel.js) - ponto único da prancha. O lugar dele é o reservado na folha dos quadros */
    /* com o quadro de peças na folha, o desenho do quadro não se repete no painel: ficam só os QR Codes */
    var EPN = dep("ElePainel", "./elepainel.js"), bPn = medidas.quadroReal ? (medidas.painelNaFolha ? null : qrPainel) : EPN && EPN.blocoDaPrancha(PQ, { avaliarFam: opcoes.avaliarFam, revisao: rev, data: data }, avisos), rPn = !medidas.quadroReal && medidas.reservaPainel, fPn = rPn && feitas.filter(function (f) { return f.id === rPn.folha; })[0];
    if (bPn && fPn) { bPn.des(comPiso(fPn.D), rPn.x, rPn.y); medidas.painelNaFolha = fPn.id; } else if (bPn) BL.unshift(bPn);
    if (colCheia) BL.unshift({ nome: "Legenda de instalações, notas e fiação", w: 180, naPlanta: true, des: function (D, x, y) { return conteudoColuna(D, x, y, 180, null) - y; } });
    (function fluxo() {
      var FOLGA = 3, resto = [];
      function mapaDe(f) { if (!f.mapa) f.mapa = new MapaLivre(f.D, ar, f.reserv); return f.mapa; }
      function poe(fol, b, h, pos, k) {
        var pd = []; b.des(k > 1 ? escalado(fol.D, pos.x, pos.y, k) : comPiso(fol.D), pos.x, pos.y, pd);
        mapaDe(fol).marca(pos.x - FOLGA, pos.y - FOLGA, pos.x + b.w * k + FOLGA, pos.y + h * k + FOLGA); fol.mapa.sat();
        pd.forEach(function (t) { if (avisos.indexOf(t) < 0) avisos.push(t); });
      }
      BL.forEach(function (b) {
        var h; try { h = b.des(comPiso(letraFolha(new A.Desenho(E, []))), 0, 0, []); } catch (eM) { avisos.push("Tabela \"" + b.nome + "\" não gerada: " + (eM && eM.message ? eM.message : eM)); return; }
        if (!(h > 0) || h > ar.h - 6) { avisos.push("Tabela \"" + b.nome + "\" maior que a folha: não entrou."); return; }
        /* o branco das folhas que já existem primeiro (na ordem delas); folha nova só quando não houver lugar em nenhuma */
        var pos = null, fol = null;
        /* ⚠ cada folha com o seu assunto (pedido 244): a dos quadros leva quadro, unifilar, demanda e pendências; listas e detalhes vão para a das tabelas */
        for (var k = 0; k < feitas.length && !pos; k++) { if (feitas[k].fechada || (feitas[k].soPlanta && !b.naPlanta) || (b.quant && feitas[k].tipo === "quadro")) continue; pos = mapaDe(feitas[k]).acha(b.w, h, FOLGA); if (pos) fol = feitas[k]; }
        if (pos) poe(fol, b, h, pos, 1); else resto.push({ b: b, h: h });
      });
      /* ⚠ FOLHA NOVA BEM PREENCHIDA (18/12/2026): as tabelas que sobram iam para a folha "QUANTITATIVOS E TABELAS" no tamanho de
         origem, encostadas no alto, e a folha saía com a metade de baixo em branco. Agora a folha nova recebe o maior fator
         (até 1,5×: texto de 2 mm vira 3 mm) com que TODAS as que sobraram cabem nela; não cabendo nem em 1×, vai o que couber
         e o resto abre outra folha. */
      /* ⚠ FOLHA DE TABELAS EM COLUNAS (pedido 244): blocos de mesma largura, alinhados no alto e na esquerda (o "primeiro lugar livre"
         deixava cada tabela num canto, cada uma começando numa altura) */
      /* ⚠ os detalhes (largura fixa, maior que a das tabelas) fazem a 1ª coluna; as tabelas enchem as colunas ao lado, com a largura delas. Com
         uma largura só para tudo (a do detalhe) a folha virava UMA coluna e sobravam dois terços de papel em branco */
      function emColunas(lista, k) {
        /* ⚠ o desenho que escreve SVG direto (D.add, o detalhe da caixa) não passa pela ampliação: vai em 1:1, senão metade dele ficava no lugar errado */
        function ke(it) { return it.b.fixo ? 1 : k; }
        var GX = 16, GY = 10, util = ar.h - 2 * FOLGA, fixos = lista.filter(function (it) { return it.b.fixo; }), outros = lista.filter(function (it) { return !it.b.fixo; });
        var cols = [], x = ar.x + FOLGA, fim = ar.x + ar.w - FOLGA, pos = [], fica = [];
        function poeNa(c, it) { pos.push({ it: it, k: ke(it), x: c.x, y: ar.y + FOLGA + c.alt }); c.alt += it.h * ke(it) + GY * k; }
        fixos.forEach(function (it) {
          var w = it.b.w, h = it.h, c = cols.filter(function (c0) { return w <= c0.w + 0.5 && c0.alt + h <= util; })[0];
          if (!c && x + w <= fim + 0.5 && h <= util) { cols.push(c = { x: x, w: w, alt: 0 }); x += w + GX; }
          if (c) poeNa(c, it); else fica.push(it);
        });
        var wc = outros.length ? Math.max.apply(null, outros.map(function (it) { return it.b.w * k; })) : 0;
        while (wc && x + wc <= fim + 0.5) { cols.push({ x: x, w: wc, alt: 0 }); x += wc + GX; }
        if (!cols.length) return null;
        outros.forEach(function (it) {
          var h = it.h * k, c = null; cols.forEach(function (c0) { if (it.b.w * k <= c0.w + 0.5 && c0.alt + h <= util && (!c || c0.alt < c.alt)) c = c0; });
          if (c) poeNa(c, it); else fica.push(it);
        });
        return { pos: pos, fica: fica, cols: cols };
      }
      while (resto.length) {
        var kk = 0, K0 = [1.5, 1.4, 1.3, 1.25, 1.2, 1.15, 1.1, 1.05, 1];
        var arranjo = null;
        for (var ik = 0; ik < K0.length && !arranjo; ik++) { var a1 = emColunas(resto, K0[ik]); if (a1 && !a1.fica.length) { arranjo = a1; kk = K0[ik]; } }
        if (!arranjo) arranjo = emColunas(resto, 1);
        var dg = resto.filter(function (it) { return it.b.folha; }).length;
        var tit0 = !dg ? (resto.some(function (it) { return it.b.fixo; }) ? "DETALHES, QUANTITATIVOS E TABELAS" : "QUANTITATIVOS E TABELAS") : (dg === resto.length ? resto[0].b.folha : "QUADROS DE CARGAS, DIAGRAMAS E TABELAS");
        var fol2 = nova((dg ? "diagramas-" : "tabelas-") + (feitas.length + 1), tit0), antes = resto.length;
        (medidas.ampliacaoTabelas = medidas.ampliacaoTabelas || []).push(kk || 1);
        var fica = arranjo ? arranjo.fica : resto.slice();
        /* bloco mais largo que a coluna comum (o quadro de cargas de outro quadro): o primeiro lugar livre, como antes */
        if (arranjo) { arranjo.pos.forEach(function (q) { poe(fol2, q.it.b, q.it.h, q, q.it.b.fixo ? 1 : kk || 1); }); fol2.colunas = arranjo; fol2.kTab = kk || 1; }
        else { fica = []; resto.forEach(function (it) { var p1 = mapaDe(fol2).acha(it.b.w, it.h, FOLGA); if (p1) poe(fol2, it.b, it.h, p1, 1); else fica.push(it); }); }
        if (fica.length === antes) { fica.forEach(function (it) { avisos.push("Tabela \"" + it.b.nome + "\" maior que a folha: não entrou."); }); break; }
        resto = fica;
      }
      extras();
      /* LISTA DE FOLHAS (19/12/2026): quando todas as folhas existem, a lista (número, título, escala) entra no 1º branco que couber — folha 1 primeiro. Sem lugar: aviso, nunca sobrepõe. */
      (function () {
        var KB = EP() && EP()._blocos, lista = feitas.map(function (fl, i0) { return [dois(i0 + 1) + "/" + dois(feitas.length), codigo + "-" + dois(i0 + 1), fl.titulo, fl.escala]; });
        if (!KB || !KB.folhas) return;
        var bF = { nome: "Lista de folhas", w: 170, des: function (Dd, x, y) { return KB.folhas(Dd, A, x, y, 170, lista); } }, hF, posF = null, folF = null;
        try { hF = bF.des(comPiso(letraFolha(new A.Desenho(E, []))), 0, 0, []); } catch (eF) { avisos.push("Lista de folhas não gerada: " + (eF && eF.message ? eF.message : eF)); return; }
        /* ⚠ na folha de tabelas a lista entra no pé da coluna mais curta, com a MESMA ampliação das outras (senão saía com a letra menor e solta) */
        var kL = 1;
        feitas.some(function (fl) {
          var G = fl.colunas; if (!G) return false;
          var c = null; G.cols.forEach(function (c0) { if (bF.w * fl.kTab <= c0.w + 0.5 && c0.alt + hF * fl.kTab <= ar.h - 2 * FOLGA && (!c || c0.alt < c.alt)) c = c0; });
          if (!c) return false;
          posF = { x: c.x, y: ar.y + FOLGA + c.alt }; folF = fl; kL = fl.kTab; return true;
        });
        for (var kf = 0; kf < feitas.length && !posF; kf++) { if (feitas[kf].fechada || feitas[kf].soPlanta || feitas[kf].tipo === "quadro" && feitas.some(function (f2) { return !f2.fechada && !f2.soPlanta && f2.tipo !== "quadro"; })) continue; posF = mapaDe(feitas[kf]).acha(bF.w, hF, FOLGA); if (posF) folF = feitas[kf]; }
        if (posF) { poe(folF, bF, hF, posF, kL); medidas.listaFolhas = { folha: feitas.indexOf(folF) + 1, n: lista.length }; } else avisos.push("Lista de folhas: sem lugar livre nas folhas (a numeração está no carimbo de cada folha).");
      })();
    })();
    if (!colCheia) feitas.forEach(function (fc) { if (!fc.semColuna) colunaDireita(fc); });   /* a coluna de cada folha, agora que se sabe como as plantas saíram */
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
    return { ok: true, folhas: folhas, avisos: avisos, verificacao: verif, modelo: "referencia", medidas: medidas };
  }

  var ElePranchaRef = { VERSAO: 1, gerar: gerar, deAnalise: deAnalise, plantaPrimitivas: plantaPrimitivas, _desenhaPrimitivas: desenhaPrimitivas, _modulosQuadro: modulosQuadro, _detalheCaixa: detalheCaixaPassagem, _norteEscala: norteEscala, _contorno: simplificarContorno, _anguloNorteDe: anguloNorteDe, _estilo: estilo, _contaModulos: contaModulos, _dnLigacao: dnLigacao, deQiBuilder: deQiBuilder, tipoConduto: tipoConduto, classe: classe, potCols: potCols, ITENS_LEG: ITENS_LEG, CAM: CAM, COR: COR, _escolheEscala: escolheEscala, _Grade: Grade, _alinhamentoArq: alinhamentoArq, _cabe: cabe, _padroes: padroes, _fogePadrao: fogePadrao, _cotaDn: cotaDn, _tensaoFase: tensaoFase, _linhasResumo: linhasResumo };
  ElePranchaRef._janela = { janelaCasa: janelaCasa, svgNaJanela: svgNaJanela };   /* só para o teste */
  global.ElePranchaRef = ElePranchaRef;
  if (typeof module !== "undefined" && module.exports) module.exports = ElePranchaRef;
})(typeof window !== "undefined" ? window : this);
