/* =====================================================================
 * incendioui.js — AÇO EM INCÊNDIO na janela única do NATIV (js/nativcalcui.js). Só fiação: campos, 3D, gráfico,
 * seção e memorial. A conta está toda no motor puro js/incendio.js.
 *   IncendioUI.abrir() · IncendioUI.cena(res) · IncendioUI.figuras(res) · IncendioUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function AI() { return dep("AcoIncendio", "./incendio.js"); }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function perfis() { var P = dep("PerfisAco", "./perfisaco.js"), o = []; if (P) ["GERDAU", "AM-W"].forEach(function (s) { (P.listar(s) || []).forEach(function (n) { o.push([n, n]); }); }); return o; }
  function acos() {
    var M = dep("AcoMateriais", "./acomateriais.js"), o = [];
    if (M) M.ACOS.forEach(function (a) { if (a.tipo === "perfil") o.push([a.id, a.id + " (fy " + a.fy + " MPa)"]); });
    return o;
  }

  var GR = "Revestimento contra fogo (laudo do fabricante)";
  var DADOS = [
    { k: "tipo", rotulo: "Peça", tipo: "sel", opcoes: [["viga", "Viga"], ["pilar", "Pilar"], ["tirante", "Tirante"]], padrao: "viga", grupo: "Peça" },
    { k: "perfil", rotulo: "Perfil I ou H", tipo: "sel", opcoes: perfis, padrao: "W 310 x 38,7 Gerdau", grupo: "Peça" },
    { k: "aco", rotulo: "Aço", tipo: "sel", opcoes: acos, padrao: "ASTM A572 Gr.50", grupo: "Peça" },
    { k: "faces", rotulo: "Faces expostas ao fogo", tipo: "sel", opcoes: [["4", "4 faces"], ["3", "3 faces (laje sobre a mesa de cima)"]], padrao: "3", grupo: "Incêndio" },
    { k: "trrf", rotulo: "Tempo exigido (TRRF)", un: "min", tipo: "sel", opcoes: [["15", "15"], ["30", "30"], ["60", "60"], ["90", "90"], ["120", "120"], ["180", "180"]], padrao: "30", grupo: "Incêndio", ajuda: "NBR 14432 e a instrução do Corpo de Bombeiros do estado." },
    { k: "prot", rotulo: "Proteção", tipo: "sel", opcoes: [["nao", "Sem proteção"], ["contorno", "Revestimento no contorno"], ["caixa", "Revestimento em caixa"]], padrao: "nao", grupo: "Incêndio" },
    { k: "lambda", rotulo: "Condutividade térmica", un: "W/m·°C", tipo: "num", padrao: "", grupo: GR },
    { k: "rho", rotulo: "Massa específica", un: "kg/m³", tipo: "num", padrao: "", grupo: GR },
    { k: "cp", rotulo: "Calor específico", un: "J/kg·°C", tipo: "num", padrao: "", grupo: GR },
    { k: "esp", rotulo: "Espessura", un: "mm", tipo: "num", padrao: "", grupo: GR }
  ];
  var CARGAS = [
    { k: "M", rotulo: "Momento fletor no incêndio", un: "kN·m", tipo: "num", padrao: "60", grupo: "Esforços na situação de incêndio", ajuda: "Combinação excepcional (NBR 8681)." },
    { k: "V", rotulo: "Força cortante no incêndio", un: "kN", tipo: "num", padrao: "40", grupo: "Esforços na situação de incêndio" },
    { k: "N", rotulo: "Força axial no incêndio (pilar ou tirante)", un: "kN", tipo: "num", padrao: "0", grupo: "Esforços na situação de incêndio" },
    { k: "Lb", rotulo: "Comprimento destravado da mesa (Lb)", un: "m", tipo: "num", padrao: "0", grupo: "Flambagem", ajuda: "0 = mesa comprimida travada (laje de concreto ligada)." },
    { k: "Cb", rotulo: "Cb", tipo: "num", padrao: "1,0", grupo: "Flambagem" },
    { k: "KLx", rotulo: "Comprimento de flambagem em x (pilar)", un: "m", tipo: "num", padrao: "", grupo: "Flambagem" },
    { k: "KLy", rotulo: "Comprimento de flambagem em y (pilar)", un: "m", tipo: "num", padrao: "", grupo: "Flambagem" }
  ];

  /* cor do aço pela temperatura (cinza frio → vermelho → laranja → amarelo) */
  var ESCALA = [[20, [125, 136, 148]], [300, [128, 110, 110]], [500, [140, 55, 45]], [650, [200, 50, 30]], [800, [235, 115, 25]], [950, [250, 190, 50]], [1200, [255, 235, 160]]];
  function corTemp(th) {
    var i = 1; while (i < ESCALA.length - 1 && th > ESCALA[i][0]) i++;
    var a = ESCALA[i - 1], b = ESCALA[i], f = Math.max(0, Math.min(1, (th - a[0]) / (b[0] - a[0]))), h = "#", k;
    for (k = 0; k < 3; k++) { var v = Math.round(a[1][k] + (b[1][k] - a[1][k]) * f); h += (v < 16 ? "0" : "") + v.toString(16); }
    return h;
  }

  /* ---------------------------------------------------------------- 3D: a peça na temperatura do TRRF */
  function cena(res) {
    var D = res && res.dados; if (!D) return null;
    var o = D.entrada, s = D.sec, d = s.d / 10, bf = s.bf / 10, tf = s.tf / 10, tw = s.tw / 10, cor = corTemp(D.temperatura);
    var comp = o.tipo === "pilar" ? o.KLx : (o.Lb > 0 ? o.Lb : 3); comp = Math.max(1.5, Math.min(6, comp)) * 100;
    var solidos = [], cargas = [], rot = [];
    function ret(x0, z0, x1, z1) { return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]; }
    function caixa(x0, y0, z0, x1, y1, z1, c, op, g) { solidos.push({ tipo: "prisma", base: ret(x0, z0, x1, z1), y0: y0, y1: y1, cor: c, opacidade: op, grupo: g || "solo" }); }
    var vertical = o.tipo === "pilar", h = d / 2, w = bf / 2, e = o.prot === "nao" ? 0 : Math.max(0.4, o.esp / 10);
    if (vertical) {
      caixa(-w, 0, -h, w, comp, -h + tf, cor); caixa(-w, 0, h - tf, w, comp, h, cor); caixa(-tw / 2, 0, -h + tf, tw / 2, comp, h - tf, cor);
      if (e) caixa(-w - e, 0, -h - e, w + e, comp, h + e, "#d9d2c3", 0.35, "concreto");
    } else {
      var yb = 0;
      solidos.push({ tipo: "perfil", pontos: [[-w, yb], [w, yb], [w, yb + tf], [tw / 2, yb + tf], [tw / 2, yb + d - tf], [w, yb + d - tf], [w, yb + d], [-w, yb + d], [-w, yb + d - tf], [-tw / 2, yb + d - tf], [-tw / 2, yb + tf], [-w, yb + tf]], z0: -comp / 2, z1: comp / 2, cor: cor, grupo: "solo" });
      if (e) solidos.push({ tipo: "perfil", pontos: [[-w - e, yb - e], [w + e, yb - e], [w + e, yb + d + (o.faces === 3 ? 0 : e)], [-w - e, yb + d + (o.faces === 3 ? 0 : e)]], z0: -comp / 2, z1: comp / 2, cor: "#d9d2c3", opacidade: 0.3, grupo: "concreto" });
      if (o.faces === 3) caixa(-bf * 1.4, d, -comp / 2, bf * 1.4, d + 12, comp / 2, "#9ea3a8", 1, "concreto");
    }
    /* setas do calor nas faces expostas */
    var i, dist = Math.max(w, h) + 12 + e;
    for (i = 0; i < 3; i++) {
      var p = (i + 0.5) / 3;
      if (vertical) {
        var y = comp * p;
        cargas.push({ x: -w - e - 2, y: y, z: 0, dir: [1, 0, 0], texto: "" }, { x: w + e + 2, y: y, z: 0, dir: [-1, 0, 0], texto: "" });
        cargas.push({ x: 0, y: y, z: -h - e - 2, dir: [0, 0, 1], texto: "" }, { x: 0, y: y, z: h + e + 2, dir: [0, 0, -1], texto: "" });
      } else {
        var z = -comp / 2 + comp * p;
        cargas.push({ x: -w - e - 2, y: d / 2, z: z, dir: [1, 0, 0], texto: "" }, { x: w + e + 2, y: d / 2, z: z, dir: [-1, 0, 0], texto: "" }, { x: 0, y: -e - 2, z: z, dir: [0, 1, 0], texto: "" });
      }
    }
    var topo = vertical ? comp + 14 : (o.faces === 3 ? d + 28 : d + 16);
    rot.push({ x: 0, y: topo, z: 0, texto: "Aço " + br(D.temperatura, 0) + " °C aos " + br(o.trrf, 0) + " min", escala: 1 });
    rot.push({ x: vertical ? dist : 0, y: vertical ? comp * 0.5 : -dist, z: vertical ? 0 : comp / 2, texto: "Gases " + br(D.gas, 0) + " °C", escala: 0.8 });
    return { barras: [], solidos: solidos, cargas: cargas, rotulos: rot };
  }

  /* ---------------------------------------------------------------- desenhos */
  function grafico(D) {
    var o = D.entrada, W = 720, H = 380, ml = 54, mb = 46, mt = 30, mr = 20;
    var tMax = Math.max(o.trrf, 30), tetoT = Math.ceil((D.curva[D.curva.length - 1].gas + 50) / 200) * 200;
    var X = function (t) { return ml + t / tMax * (W - ml - mr); }, Y = function (v) { return H - mb - v / tetoT * (H - mt - mb); };
    var h = '<svg viewBox="0 0 ' + W + " " + H + '" style="max-width:860px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    function linha(x1, y1, x2, y2, cor, w, tr) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + cor + '" stroke-width="' + w + '"' + (tr ? ' stroke-dasharray="6 4"' : "") + "/>"; }
    function txt(x, y, t, anc, c) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="12" fill="' + (c || "#222") + '"' + (anc ? ' text-anchor="' + anc + '"' : "") + ">" + esc(t) + "</text>"; }
    var v; for (v = 0; v <= tetoT; v += 200) h += linha(ml, Y(v), W - mr, Y(v), "#e3e6ea", 1) + txt(ml - 6, Y(v) + 4, String(v), "end");
    var t, passo = tMax <= 30 ? 5 : (tMax <= 60 ? 10 : 30); for (t = 0; t <= tMax; t += passo) h += linha(X(t), H - mb, X(t), H - mb + 4, "#444", 1) + txt(X(t), H - mb + 18, String(t), "middle");
    function curva(k, cor) { return '<polyline fill="none" stroke="' + cor + '" stroke-width="2.5" points="' + D.curva.map(function (c) { return X(c.t).toFixed(1) + "," + Y(c[k]).toFixed(1); }).join(" ") + '"/>'; }
    h += curva("gas", "#d93025") + curva("aco", "#2563c9");
    if (D.critica < 1199) h += linha(ml, Y(D.critica), W - mr, Y(D.critica), "#444", 1.2, true) + txt(W - mr - 4, Y(D.critica) - 5, "crítica " + br(D.critica, 0) + " °C", "end");
    h += linha(X(o.trrf), mt, X(o.trrf), H - mb, "#8a949e", 1.2, true) + txt(X(o.trrf) - 4, mt + 10, "TRRF " + br(o.trrf, 0) + " min", "end");
    h += linha(ml, H - mb, W - mr, H - mb, "#444", 1) + linha(ml, mt, ml, H - mb, "#444", 1);
    h += txt(W / 2, H - 8, "tempo (min)", "middle") + txt(14, 16, "°C") + txt(ml + 10, 16, "— gases (ISO 834)", null, "#d93025") + txt(ml + 150, 16, "— aço", null, "#2563c9");
    return h + "</svg>";
  }
  function secao(D) {
    var o = D.entrada, s = D.sec, K = 220 / Math.max(s.d, s.bf), W = 420, cx = 150, cy = 140, d = s.d * K / 2, b = s.bf * K / 2, tf = s.tf * K, tw = Math.max(2, s.tw * K) / 2;
    var h = '<svg viewBox="0 0 ' + W + ' 290" style="max-width:420px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    var pts = [[-b, -d], [b, -d], [b, -d + tf], [tw, -d + tf], [tw, d - tf], [b, d - tf], [b, d], [-b, d], [-b, d - tf], [-tw, d - tf], [-tw, -d + tf], [-b, -d + tf]];
    if (o.faces === 3) h += '<rect x="' + (cx - b - 40) + '" y="' + (cy - d - 22) + '" width="' + (2 * b + 80) + '" height="22" fill="#c9cdd2" stroke="#666"/>';
    if (o.prot !== "nao") { var m = 10, topo = o.faces === 3 ? 0 : m; h += '<rect x="' + (cx - b - m) + '" y="' + (cy - d - topo) + '" width="' + (2 * b + 2 * m) + '" height="' + (2 * d + m + topo) + '" fill="#efe9da" stroke="#8a7f63" stroke-dasharray="4 3"/>'; }
    h += '<polygon points="' + pts.map(function (p) { return (cx + p[0]).toFixed(1) + "," + (cy + p[1]).toFixed(1); }).join(" ") + '" fill="' + corTemp(D.temperatura) + '" stroke="#222"/>';
    function txt(x, y, t) { return '<text x="' + x + '" y="' + y + '" font-size="12" fill="#222">' + esc(t) + "</text>"; }
    var tx = cx + b + 34;
    h += txt(tx, cy - 40, D.perfil) + txt(tx, cy - 20, "u/A = " + br(D.uA, 0) + " m⁻¹") + txt(tx, cy, o.faces + " faces expostas") + txt(tx, cy + 20, o.prot === "nao" ? "sem proteção · ksh " + br(D.ksh, 2) : "revestimento " + br(o.esp, 1) + " mm") + txt(tx, cy + 40, br(D.temperatura, 0) + " °C aos " + br(o.trrf, 0) + " min");
    return h + "</svg>";
  }
  function figuras(res) {
    var D = res.dados;
    return [{ titulo: "Temperatura dos gases e do aço ao longo do incêndio", svg: grafico(D) }, { titulo: "Seção e faces expostas", svg: secao(D) }];
  }

  function fatores(D) {
    var R = D.R, l = [["Temperatura do aço no TRRF", br(D.temperatura, 0) + " °C"], ["ky,θ (resistência)", br(R.ky, 3)], ["kE,θ (módulo)", br(R.kE, 3)], ["Temperatura crítica", D.critica >= 1199 ? "-" : br(D.critica, 0) + " °C"],
      ["Tempo até a temperatura crítica", D.naoAvaliado ? "não avaliado" : D.tempo == null ? "mais de 360 min" : br(D.tempo, 0) + " min"]];
    if (D.entrada.prot !== "nao") l.push(["Espessura mínima deste revestimento", D.espMin == null ? "acima de 150 mm ou não calculável" : br(Math.ceil(D.espMin * 2) / 2, 1) + " mm"]);
    return l;
  }
  function tabela2(linhas) { return '<table class="nc-tab"><tbody>' + linhas.map(function (l) { return "<tr><td>" + esc(l[0]) + "</td><td>" + esc(l[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
  function detalhe(res) { return "<h4>Temperatura e fatores</h4>" + tabela2(fatores(res.dados)); }
  function destaques(res) {
    var D = res.dados;
    var d = [["Aço no TRRF", br(D.temperatura, 0) + " °C"], ["Temperatura crítica", D.naoAvaliado || D.critica >= 1199 ? "-" : br(D.critica, 0) + " °C"], ["Aguenta", D.naoAvaliado ? "não avaliado" : D.tempo == null ? "> 360 min" : br(D.tempo, 0) + " min"], ["Uso", br(D.pior * 100, 0) + " %"]];
    if (D.espMin != null) d.push(["Espessura mínima", br(Math.ceil(D.espMin * 2) / 2, 1) + " mm"]);
    return '<div class="nc-destaques">' + d.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>";
  }
  function legenda() {
    var l = [[20, "frio"], [500, "500 °C"], [650, "650 °C"], [800, "800 °C"], [950, "950 °C"]];
    return '<div class="nc-legenda">' + l.map(function (x) { return '<span><i style="width:12px;background:' + corTemp(x[0]) + '"></i> ' + x[1] + "</span>"; }).join("") + '</div><p class="nc-vazio">Cor do aço pela temperatura no TRRF. Setas: calor nas faces expostas. A caixa clara é o revestimento.</p>';
  }
  function memorial(res) {
    var D = res.dados, o = D.entrada;
    return { titulo: "Aço em situação de incêndio — " + D.perfil + " (TRRF " + br(o.trrf, 0) + " min)", figuras: figuras(res), tituloQuantidades: "Peça",
      secoes: [{ titulo: "Temperatura e fatores de redução", html: tabela2(fatores(D)).replace('class="nc-tab"', 'class="t ficha"') }],
      quantitativos: [["Perfil", D.perfil], ["Aço", o.aco], ["Proteção", o.prot === "nao" ? "nenhuma" : "revestimento " + (o.prot === "caixa" ? "em caixa" : "no contorno") + ", " + br(o.esp, 1) + " mm"]],
      fontes: ["ABNT NBR 14323:2013 (método simplificado) — o texto oficial não foi conferido pelo sistema; fatores de redução conferidos com a NBR 14323:2003 e a EN 1993-1-2, e o método com exemplos publicados pela UFMG.", "ABNT NBR 14432 (tempo requerido de resistência ao fogo)."] };
  }

  var FOGO = {
    id: "aco-incendio", titulo: "Aço em incêndio (TRRF)", chave: "raerp:metalica:",
    dados: DADOS, cargas: CARGAS,
    entrada: function (v) { var e = {}; for (var k in v) e[k] = v[k]; return e; },
    calcular: function (e) { return AI().calcular(e); },
    resumo: destaques, detalhe: detalhe,
    cena: cena, legenda3d: legenda,
    opcoes3d: [["cargas", "Calor", true], ["concreto", "Laje e revestimento", true]],
    figuras: figuras, memorial: memorial,
    docsTexto: "Memorial com premissas, verificações em incêndio, curva de temperatura, seção e fatores de redução."
  };

  function liberada() { try { var Di = global.BimDisciplinas; return !(Di && typeof Di.trancada === "function" && Di.trancada("metalica")); } catch (e) { return true; } }
  function abrir() {
    if (!liberada()) { try { global.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (e) { /* sem barra */ } return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(FOGO) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
      { id: "met-incendio", rotulo: "Aço em incêndio", icone: "calculadora", grande: true, dica: "Perfil I ou H em situação de incêndio (NBR 14323): temperatura, resistência, tempo que aguenta e espessura do revestimento. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["met-incendio"] = function () { abrir(); return true; };
    return true;
  }

  var IncendioUI = { FOGO: FOGO, abrir: abrir, cena: cena, figuras: figuras, corTemp: corTemp, registrar: registrar };
  global.IncendioUI = IncendioUI;
  if (typeof module !== "undefined" && module.exports) module.exports = IncendioUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
