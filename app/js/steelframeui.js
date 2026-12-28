/* =====================================================================
 * steelframeui.js — a PAREDE DE STEEL FRAME na janela única do NATIV (js/nativcalcui.js). Só fiação: campos, 3D,
 * elevação e memorial. A conta está toda no motor puro js/steelframe.js.
 *   SteelFrameUI.abrir() · SteelFrameUI.cena(res) · SteelFrameUI.figuras(res) · SteelFrameUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function SF() { return dep("SteelFrame", "./steelframe.js"); }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function corRazao(z) { return z == null ? "#7d8894" : (z <= 0.7 ? "#1f9d55" : (z <= 0.9 ? "#d4b106" : (z <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }

  function montantes() { var F = SF(), o = []; if (F) for (var k in F.MONTANTES) o.push([k, k + " mm"]); return o; }
  function acos() {
    var M = dep("AcoMateriais", "./acomateriais.js"), o = [];
    if (M) M.ACOS.forEach(function (a) { if (a.tipo === "frio" && /7008/.test(a.id)) o.push([a.id, a.id + " (fy " + a.fy + " MPa)"]); });
    return o;
  }

  var DADOS = [
    { k: "H", rotulo: "Altura da parede", un: "m", tipo: "num", padrao: "2,8", grupo: "Parede" },
    { k: "L", rotulo: "Comprimento da parede", un: "m", tipo: "num", padrao: "4,8", grupo: "Parede" },
    { k: "s", rotulo: "Espaçamento dos montantes", un: "mm", tipo: "sel", opcoes: [["400", "400"], ["600", "600"]], padrao: "600", grupo: "Parede" },
    { k: "montante", rotulo: "Montante (NBR 15253)", tipo: "sel", opcoes: montantes, padrao: "Ue 90 x 40 x 12 x 0,95", grupo: "Parede", ajuda: "Confira a medida na tabela do fabricante." },
    { k: "aco", rotulo: "Aço galvanizado", tipo: "sel", opcoes: acos, padrao: "NBR 7008-3 ZAR230", grupo: "Parede" },
    { k: "trav", rotulo: "Linhas de travamento (bloqueadores)", tipo: "sel", opcoes: [["0", "Nenhuma"], ["1", "1 (no meio)"], ["2", "2 (nos terços)"], ["3", "3"]], padrao: "1", grupo: "Parede" },
    { k: "Lp", rotulo: "Largura do painel com fita em X", un: "m", tipo: "num", padrao: "2,4", grupo: "Contraventamento" },
    { k: "nP", rotulo: "Painéis contraventados na parede", tipo: "num", padrao: "1", grupo: "Contraventamento" },
    { k: "fitaB", rotulo: "Largura da fita", un: "mm", tipo: "num", padrao: "80", grupo: "Contraventamento" },
    { k: "fitaT", rotulo: "Espessura da fita", un: "mm", tipo: "num", padrao: "0,95", grupo: "Contraventamento" },
    { k: "dParaf", rotulo: "Diâmetro do parafuso", un: "mm", tipo: "num", padrao: "4,8", grupo: "Contraventamento" },
    { k: "nFuros", rotulo: "Parafusos por fileira", tipo: "num", padrao: "2", grupo: "Contraventamento" },
    { k: "gParaf", rotulo: "Distância entre parafusos da fileira", un: "mm", tipo: "num", padrao: "40", grupo: "Contraventamento" },
    { k: "nFil", rotulo: "Fileiras na direção da fita", tipo: "num", padrao: "3", grupo: "Contraventamento" },
    { k: "duplo", rotulo: "Montante de extremidade", tipo: "sel", opcoes: [["sim", "Duplo"], ["nao", "Simples"]], padrao: "sim", grupo: "Contraventamento" }
  ];
  var CARGAS = [
    { k: "g", rotulo: "Carga permanente no topo", un: "kN/m", tipo: "num", padrao: "3", grupo: "Cargas na parede (sem majorar)", ajuda: "Peso da laje ou cobertura que descarrega na parede, por metro." },
    { k: "q", rotulo: "Carga acidental no topo", un: "kN/m", tipo: "num", padrao: "2", grupo: "Cargas na parede (sem majorar)" },
    { k: "psi0", rotulo: "ψ0 da acidental", tipo: "sel", opcoes: [["0.5", "0,5 — residência"], ["0.7", "0,7 — comércio, escritório"], ["0.8", "0,8 — depósito"]], padrao: "0.5", grupo: "Cargas na parede (sem majorar)" },
    { k: "p", rotulo: "Vento de frente na parede", un: "kN/m²", tipo: "num", padrao: "0,6", grupo: "Vento (NBR 6123)", ajuda: "Pressão já com os coeficientes de forma. Calcule o S3 pela NBR 6123:2023: com pessoas é 1,00 ou mais." },
    { k: "V", rotulo: "Força horizontal no plano (topo)", un: "kN", tipo: "num", padrao: "3", grupo: "Vento (NBR 6123)", ajuda: "Parcela do vento da edificação que esta parede recebe." },
    { k: "flDiv", rotulo: "Flecha do montante até H/", tipo: "num", padrao: "350", grupo: "Vento (NBR 6123)" }
  ];

  /* posições dos montantes (m) e dos painéis contraventados (início de cada um) */
  function layout(D) {
    var o = D.entrada, s = o.s / 1000, x = [], i, n = Math.ceil(o.L / s - 1e-9);
    for (i = 0; i < n; i++) x.push(i * s); x.push(o.L);
    var pan = [];
    if (o.V > 0) for (i = 0; i < o.nP; i++) pan.push(o.nP === 1 ? 0 : i * (o.L - o.Lp) / (o.nP - 1));
    return { x: x, pan: pan };
  }

  /* ---------------------------------------------------------------- 3D */
  function cena(res) {
    var D = res && res.dados; if (!D) return null;
    var o = D.entrada, lay = layout(D), barras = [], H = o.H * 100, cm = corRazao(D.piorCorrente), ce = corRazao(D.piorExtremidade == null ? D.piorCorrente : D.piorExtremidade);
    /* ⚠ phi do js/nativ3d.js é em milímetros (posições em cm) */
    var phiM = D.dm.bf, lin = function (pts, phi, cor, etapa) { barras.push({ pontos: pts, phi: phi, grupo: "aco", cor: cor, etapa: etapa }); };
    lin([[0, 0, 0], [o.L * 100, 0, 0]], phiM, "#8a949e", 0);
    var ext = {};
    lay.pan.forEach(function (x0) { ext[br(x0, 3)] = 1; ext[br(x0 + o.Lp, 3)] = 1; });
    lay.pan.forEach(function (x0) { [x0, x0 + o.Lp].forEach(function (x) {
      if (!lay.x.some(function (v) { return Math.abs(v - x) < 1e-3; })) lay.x.push(x);
    }); });
    lay.x.sort(function (a, b) { return a - b; });
    lay.x.forEach(function (x, i) {
      var e = ext[br(x, 3)];
      lin([[x * 100, 0, 0], [x * 100, H, 0]], phiM, e ? ce : cm, 1);
      if (e && o.duplo) lin([[x * 100 + 4.5, 0, 0], [x * 100 + 4.5, H, 0]], phiM, ce, 1);
    });
    var k; for (k = 1; k <= o.trav; k++) lin([[0, H * k / (o.trav + 1), 0], [o.L * 100, H * k / (o.trav + 1), 0]], phiM * 0.5, "#8a949e", 2);
    lin([[0, H, 0], [o.L * 100, H, 0]], phiM, "#8a949e", 3);
    if (D.fita) lay.pan.forEach(function (x0) {
      var a = x0 * 100, b = (x0 + o.Lp) * 100, z = D.dm.bw / 20 + 0.5, cf = corRazao(D.fita.T / D.fita.NtRd);
      lin([[a, 0, z], [b, H, z]], 14, cf, 4); lin([[a, H, z], [b, 0, z]], 14, cf, 4);
    });
    /* deformada dos montantes correntes sob o vento (ampliada) */
    var fator = D.delta > 0 ? Math.max(1, Math.round(o.H * 1000 * 0.06 / D.delta)) : 1;
    if (D.delta > 0) lay.x.forEach(function (x) {
      var pts = [], i; for (i = 0; i <= 8; i++) { var t = i / 8; pts.push([x * 100, H * t, -(D.delta / 10) * fator * 16 / 5 * (t - 2 * t * t * t + t * t * t * t)]); }
      barras.push({ pontos: pts, phi: phiM * 0.35, grupo: "deformada", cor: "#2563c9", etapa: 0 });
    });
    var cargas = [], passo = Math.max(1, Math.round(o.L / 1.2)), j;
    for (j = 0; j <= passo; j++) {
      var xc = o.L * 100 * j / passo;
      if (o.g + o.q > 0) cargas.push({ x: xc, y: H + 2, z: 0, texto: j === 0 ? "g " + br(o.g, 2) + " + q " + br(o.q, 2) + " kN/m" : "" });
      if (o.p > 0) cargas.push({ x: xc, y: H * 0.5, z: D.dm.bw / 10 + 20, dir: [0, 0, -1], texto: j === passo ? "vento " + br(o.p, 2) + " kN/m²" : "" });
    }
    if (o.V > 0) cargas.push({ x: -12, y: H, z: 0, dir: [1, 0, 0], texto: "V " + br(o.V, 2) + " kN" });
    var rot = D.delta > 0 ? [{ x: o.L * 50, y: H * 0.6, z: -(D.delta / 10) * fator - 8, texto: "Flecha " + br(D.delta, 1) + " mm (×" + fator + ")", grupo: "deformada" }] : [];
    return { barras: barras, solidos: [], cargas: cargas, rotulos: rot, etapas: 5, deformada: { fator: fator } };
  }

  /* ---------------------------------------------------------------- desenho */
  function elevacao(D) {
    var o = D.entrada, lay = layout(D), W = 720, K = Math.min(600 / o.L, 320 / o.H), x0 = 60, yb = 40 + o.H * K, Ht = yb + 70;
    var X = function (x) { return x0 + x * K; }, Y = function (y) { return yb - y * K; };
    var h = '<svg viewBox="0 0 ' + W + " " + Math.round(Ht) + '" style="max-width:860px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    function linha(x1, y1, x2, y2, cor, w) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + cor + '" stroke-width="' + w + '"/>'; }
    function txt(x, y, t, anc) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="12" fill="#222"' + (anc ? ' text-anchor="' + anc + '"' : "") + ">" + esc(t) + "</text>"; }
    var ext = {}, xs = lay.x.slice();
    lay.pan.forEach(function (p) { [p, p + o.Lp].forEach(function (x) { ext[br(x, 3)] = 1; if (!xs.some(function (v) { return Math.abs(v - x) < 1e-3; })) xs.push(x); }); });
    xs.sort(function (a, b) { return a - b; });
    h += linha(X(0), Y(0), X(o.L), Y(0), "#555", 4) + linha(X(0), Y(o.H), X(o.L), Y(o.H), "#555", 4);
    var k; for (k = 1; k <= o.trav; k++) h += linha(X(0), Y(o.H * k / (o.trav + 1)), X(o.L), Y(o.H * k / (o.trav + 1)), "#888", 1.5);
    xs.forEach(function (x) {
      var e = ext[br(x, 3)], c = corRazao(e && D.piorExtremidade != null ? D.piorExtremidade : D.piorCorrente);
      h += linha(X(x), Y(0), X(x), Y(o.H), c, 3);
      if (e && o.duplo) h += linha(X(x) + 4, Y(0), X(x) + 4, Y(o.H), c, 3);
    });
    if (D.fita) lay.pan.forEach(function (p) {
      var c = corRazao(D.fita.T / D.fita.NtRd);
      h += linha(X(p), Y(0), X(p + o.Lp), Y(o.H), c, 2) + linha(X(p), Y(o.H), X(p + o.Lp), Y(0), c, 2);
    });
    var cy = yb + 22;
    h += linha(X(0), cy, X(o.L), cy, "#222", 1);
    xs.forEach(function (x) { h += linha(X(x), cy - 4, X(x), cy + 4, "#222", 1); });
    h += txt(X(o.L / 2), cy + 20, br(o.L, 2) + " m · montantes a cada " + o.s + " mm", "middle");
    var xc = 36; h += linha(xc, Y(0), xc, Y(o.H), "#222", 1) + linha(xc - 4, Y(0), xc + 4, Y(0), "#222", 1) + linha(xc - 4, Y(o.H), xc + 4, Y(o.H), "#222", 1);
    h += '<text x="' + (xc - 8) + '" y="' + Y(o.H / 2).toFixed(1) + '" font-size="12" fill="#222" text-anchor="middle" transform="rotate(-90 ' + (xc - 8) + " " + Y(o.H / 2).toFixed(1) + ')">' + esc(br(o.H, 2) + " m") + "</text>";
    h += txt(x0, 20, "Montante " + o.montante + " mm · " + o.aco + (D.fita ? " · fita " + br(o.fitaB, 0) + " x " + br(o.fitaT, 2) + " mm" : ""));
    return h + "</svg>";
  }
  function corte(D) {
    var d = D.dm, K = 3, W = 360, cx = 40, h = '<svg viewBox="0 0 ' + W + " " + Math.round(d.bw * K + 70) + '" style="max-width:420px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    var y0 = 20, y1 = 20 + d.bw * K, x1 = cx + d.bf * K, dd = d.D * K;
    h += '<polyline points="' + [[x1, y0 + dd], [x1, y0], [cx, y0], [cx, y1], [x1, y1], [x1, y1 - dd]].map(function (p) { return p[0] + "," + p[1]; }).join(" ") + '" fill="none" stroke="#222" stroke-width="' + Math.max(2, d.t * K) + '"/>';
    function txt(x, y, t) { return '<text x="' + x + '" y="' + y + '" font-size="12" fill="#222">' + esc(t) + "</text>"; }
    h += txt(x1 + 14, y0 + 16, "alma " + d.bw + " mm") + txt(x1 + 14, y0 + 34, "mesa " + d.bf + " mm") + txt(x1 + 14, y0 + 52, "enrijecedor " + d.D + " mm") + txt(x1 + 14, y0 + 70, "espessura " + br(d.t, 2) + " mm");
    h += txt(x1 + 14, y0 + 100, "guia U " + D.guia.bw + " x " + D.guia.bf + " x " + br(D.guia.t, 2));
    return h + "</svg>";
  }
  function figuras(res) {
    var D = res.dados;
    return [{ titulo: "Elevação da parede: cor pelo aproveitamento", svg: elevacao(D) }, { titulo: "Seção do montante (nominal)", svg: corte(D) }];
  }

  function quantidades(D) {
    var Qt = D.quantidades;
    var l = [["Montantes " + D.entrada.montante, Qt.montantes + " un · " + br(Qt.montanteM, 1) + " m · " + br(Qt.montanteKg, 1) + " kg"],
             ["Guias U " + D.guia.bw + " x " + D.guia.bf + " x " + br(D.guia.t, 2), br(Qt.guiaM, 1) + " m · " + br(Qt.guiaKg, 1) + " kg"]];
    if (Qt.travM > 0) l.push(["Travamento (bloqueadores)", br(Qt.travM, 1) + " m · " + br(Qt.travKg, 1) + " kg"]);
    if (Qt.fitaM > 0) l.push(["Fita " + br(D.entrada.fitaB, 0) + " x " + br(D.entrada.fitaT, 2), br(Qt.fitaM, 1) + " m · " + br(Qt.fitaKg, 1) + " kg"]);
    l.push(["Aço da parede (sem perdas e parafusos)", br(Qt.totalKg, 1) + " kg"]);
    return l;
  }
  function tabelaCasos(D) {
    return '<table class="nc-tab"><thead><tr><th>Montante</th><th>Comb.</th><th>N (kN)</th><th>M (kN·m)</th><th>B1</th><th>Uso</th></tr></thead><tbody>' + D.casos.map(function (c) {
      return "<tr><td>" + (c.peca === "corrente" ? "corrente" : "extremidade") + "</td><td>" + c.c + "</td><td>" + br(c.N, 2) + "</td><td>" + br(c.Mamp, 3) + "</td><td>" + br(c.B1, 3) + "</td><td>" + br(c.razao * 100, 0) + " %</td></tr>";
    }).join("") + "</tbody></table>";
  }
  function tabela2(linhas) { return '<table class="nc-tab"><tbody>' + linhas.map(function (l) { return "<tr><td>" + esc(l[0]) + "</td><td>" + esc(l[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
  function detalhe(res) {
    var D = res.dados;
    return "<h4>Esforços de cálculo</h4>" + tabelaCasos(D) + "<h4>Quantidades</h4>" + tabela2(quantidades(D));
  }
  function destaques(res) {
    var D = res.dados;
    var d = [["Montante corrente", br(D.piorCorrente * 100, 0) + " %"]];
    if (D.piorExtremidade != null) d.push(["Extremidade", br(D.piorExtremidade * 100, 0) + " %"]);
    if (D.fita) d.push(["Fita", br(D.fita.T / D.fita.NtRd * 100, 0) + " %"], ["Arrancamento", br(D.arrancamento, 1) + " kN"]);
    d.push(["Aço", br(D.quantidades.totalKg, 0) + " kg"]);
    return '<div class="nc-destaques">' + d.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>";
  }
  function legenda() {
    var itens = [["até 70 %", 0.5], ["70 a 90 %", 0.8], ["90 a 100 %", 0.95], ["não atende", 1.5]];
    return '<div class="nc-legenda">' + itens.map(function (x) { return '<span><i style="width:12px;background:' + corRazao(x[1]) + '"></i> ' + x[0] + "</span>"; }).join("") + '</div><p class="nc-vazio">Guias e bloqueadores em cinza. "Ver a execução" monta: guia inferior, montantes, travamento, guia superior e fitas.</p>';
  }
  function memorial(res) {
    var D = res.dados, o = D.entrada;
    return { titulo: "Parede de steel frame " + br(o.L, 2) + " x " + br(o.H, 2) + " m", figuras: figuras(res), tituloQuantidades: "Peças e quantitativos",
      secoes: [{ titulo: "Esforços de cálculo", html: tabelaCasos(D).replace('class="nc-tab"', 'class="t"') }],
      quantitativos: quantidades(D),
      fontes: ["ABNT NBR 14762:2010 (perfis formados a frio) e NBR 15253 (perfis para steel frame) — o texto oficial não foi conferido pelo sistema.", "Medidas nominais do perfil: conferir a tabela do fabricante."] };
  }

  var PAREDE = {
    id: "parede-steel-frame", titulo: "Parede de steel frame", chave: "raerp:metalica:",
    dados: DADOS, cargas: CARGAS,
    entrada: function (v) { var e = {}; for (var k in v) e[k] = v[k]; return e; },
    calcular: function (e) { return SF().calcular(e); },
    resumo: destaques, detalhe: detalhe,
    cena: cena, legenda3d: legenda,
    opcoes3d: [["cargas", "Cargas", true], ["deformada", "Deformada ampliada", false]],
    figuras: figuras, memorial: memorial,
    docsTexto: "Memorial com premissas, verificações, elevação da parede, seção do montante, esforços e quantidades."
  };

  /* o steel frame é do módulo nativ.paredes (disciplina "civil" na licença) */
  function liberada() { try { var Di = global.BimDisciplinas; return !(Di && typeof Di.trancada === "function" && Di.trancada("civil") && Di.trancada("estrutura")); } catch (e) { return true; } }
  function abrir() {
    if (!liberada()) { try { global.BimShell.status("A disciplina Arquitetura & Civil não está liberada nesta licença."); } catch (e) { /* sem barra */ } return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(PAREDE) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("alvenaria", "Alvenaria", "Steel Frame", [
      { id: "sf-parede", rotulo: "Parede de\nsteel frame", icone: "parede", grande: true, dica: "Parede de perfis leves (NBR 14762): montantes, contraventamento com fita em X, 3D, desenho, quantidades e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["sf-parede"] = function () { abrir(); return true; };
    return true;
  }

  var SteelFrameUI = { PAREDE: PAREDE, abrir: abrir, cena: cena, figuras: figuras, registrar: registrar };
  global.SteelFrameUI = SteelFrameUI;
  if (typeof module !== "undefined" && module.exports) module.exports = SteelFrameUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
