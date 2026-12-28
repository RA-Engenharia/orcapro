/* =====================================================================
 * torreui.js — a TORRE TRELIÇADA na janela única do NATIV (js/nativcalcui.js). Só fiação: campos, 3D, desenhos e
 * memorial. A conta está toda no motor puro js/torre.js.
 *   TorreUI.abrir() · TorreUI.cena(res) · TorreUI.figuras(res) · TorreUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function TR() { return dep("Torre", "./torre.js"); }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function corRazao(z) { return z == null ? "#7d8894" : (z <= 0.7 ? "#1f9d55" : (z <= 0.9 ? "#d4b106" : (z <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }

  function cantoneiras() { var P = dep("PerfisAco", "./perfisaco.js"), o = []; if (P) P.listar("GERDAU-L").forEach(function (n) { o.push([n, n]); }); return o; }
  function acos() {
    var M = dep("AcoMateriais", "./acomateriais.js"), o = [];
    if (M) M.ACOS.forEach(function (a) { if (a.tipo === "perfil") o.push([a.id, a.id + " (fy " + a.fy + " MPa)"]); });
    return o;
  }

  var DADOS = [
    { k: "secao", rotulo: "Seção", tipo: "sel", opcoes: [["quadrada", "Quadrada"], ["triangular", "Triangular"]], padrao: "quadrada", grupo: "Geometria" },
    { k: "H", rotulo: "Altura da torre", un: "m", tipo: "num", padrao: "30", grupo: "Geometria" },
    { k: "bBase", rotulo: "Largura da face na base", un: "m", tipo: "num", padrao: "3", grupo: "Geometria" },
    { k: "bTopo", rotulo: "Largura da face no topo", un: "m", tipo: "num", padrao: "1,2", grupo: "Geometria" },
    { k: "modulos", rotulo: "Número de módulos", tipo: "num", padrao: "10", grupo: "Geometria" },
    { k: "contrav", rotulo: "Contraventamento das faces", tipo: "sel", opcoes: [["x", "Em X (diagonais só de tração)"], ["simples", "Diagonal simples alternada"]], padrao: "x", grupo: "Geometria" },
    { k: "montante", rotulo: "Montantes (cantoneira)", tipo: "sel", opcoes: cantoneiras, padrao: 'L 5" x 3/8" Gerdau', grupo: "Perfis" },
    { k: "diagonal", rotulo: "Diagonais", tipo: "sel", opcoes: cantoneiras, padrao: 'L 2" x 1/4" Gerdau', grupo: "Perfis" },
    { k: "horizontal", rotulo: "Horizontais", tipo: "sel", opcoes: cantoneiras, padrao: 'L 3" x 1/4" Gerdau', grupo: "Perfis" },
    { k: "aco", rotulo: "Aço", tipo: "sel", opcoes: acos, padrao: "ASTM A572 Gr.50", grupo: "Perfis" },
    { k: "ct", rotulo: "Ct da ligação das diagonais", tipo: "num", padrao: "0,6", grupo: "Perfis", ajuda: "0,60 é o mínimo da NBR 8800 (a favor da segurança)." },
    { k: "anAg", rotulo: "Área líquida / área bruta", tipo: "num", padrao: "0,85", grupo: "Perfis", ajuda: "Desconto dos furos: confira pela ligação." },
    { k: "extraPeso", rotulo: "Acréscimo de peso (chapas, parafusos)", un: "%", tipo: "num", padrao: "10", grupo: "Perfis" },
    { k: "dispDiv", rotulo: "Deslocamento do topo até H/", tipo: "num", padrao: "100", grupo: "Limites", ajuda: "Critério do projeto ou da antena." },
    { k: "rotLim", rotulo: "Inclinação máxima do topo (opcional)", un: "°", tipo: "num", padrao: "", grupo: "Limites" }
  ];
  function antena(i, z, a, ca, p) {
    var g = "Antena " + i + " (deixe em branco se não houver)";
    return [{ k: "ant" + i + "z", rotulo: "Altura", un: "m", tipo: "num", padrao: z, grupo: g }, { k: "ant" + i + "a", rotulo: "Área frontal", un: "m²", tipo: "num", padrao: a, grupo: g },
      { k: "ant" + i + "ca", rotulo: "Ca (do fabricante)", tipo: "num", padrao: ca, grupo: g }, { k: "ant" + i + "p", rotulo: "Peso", un: "kg", tipo: "num", padrao: p, grupo: g }];
  }
  var CARGAS = [
    { k: "V0", rotulo: "Velocidade básica V0", un: "m/s", tipo: "num", padrao: "35", grupo: "Vento (NBR 6123)", ajuda: "Leia no mapa de isopletas do local." },
    { k: "s1", rotulo: "S1 (terreno)", tipo: "num", padrao: "1,0", grupo: "Vento (NBR 6123)", ajuda: "1,0 = plano. Em morro ou talude, calcule pela norma." },
    { k: "categoria", rotulo: "Rugosidade do terreno", tipo: "sel", opcoes: [["I", "I — mar, lago"], ["II", "II — campo aberto"], ["III", "III — sítios, cercas, casas baixas"], ["IV", "IV — cidade pequena, industrial"], ["V", "V — centro de grande cidade"]], padrao: "II", grupo: "Vento (NBR 6123)" },
    { k: "grupo", rotulo: "Grupo de ocupação (S3, edição de 2023)", tipo: "sel", opcoes: function (v) { return global.AcoVento && global.AcoVento.opcoesS3 ? global.AcoVento.opcoesS3(v) : [["20231", "1 — socorro, comunicação (1,11)"]]; }, padrao: "20231", grupo: "Vento (NBR 6123)" },
    { k: "ca", rotulo: "Ca da torre (gráfico da NBR 6123)", tipo: "txt", padrao: "", grupo: "Vento (NBR 6123)", ajuda: "Um valor, ou um por módulo (de baixo para cima, separados por ;). Clique em Calcular sem ele para ver o φ de cada módulo." },
    { k: "aExtra", rotulo: "Área extra por metro (escada, cabos)", un: "m²/m", tipo: "num", padrao: "0", grupo: "Vento (NBR 6123)" },
    { k: "caExtra", rotulo: "Ca da área extra", tipo: "num", padrao: "", grupo: "Vento (NBR 6123)" }
  ].concat(antena(1, "", "", "", ""), antena(2, "", "", "", ""), antena(3, "", "", "", ""));

  /* ---------------------------------------------------------------- 3D */
  function cena(res) {
    var D = res && res.dados; if (!D) return null;
    var o = D.entrada, nos = {}; D.nos.forEach(function (n) { nos[n.id] = n; });
    var P = function (n, u, k) { return [(n.x + (u ? u[0] * k : 0)) * 100, (n.y + (u ? u[1] * k : 0)) * 100, (n.z + (u ? u[2] * k : 0)) * 100]; };
    var fator = D.topo.desloc > 0 ? Math.max(1, Math.round(o.H * 0.05 / D.topo.desloc)) : 1;
    /* ⚠ phi do js/nativ3d.js é em MILÍMETROS (posições em cm): traço engrossado para a torre alta não sumir na tela */
    var esc0 = Math.max(60, Math.min(260, o.H * 6)), barras = [], h = o.H / o.n;
    Object.keys(D.membros).forEach(function (id) {
      var m = D.membros[id], a = nos[m.i], b = nos[m.j], fino = m.grupo !== "montante";
      var etapa = Math.min(o.n - 1, Math.floor((Math.min(a.y, b.y) + 1e-6) / h));
      if (m.grupo === "horizontal" || m.grupo === "travamento") etapa = Math.min(o.n - 1, Math.round(a.y / h) - 1);
      barras.push({ pontos: [P(a), P(b)], phi: fino ? esc0 * 0.5 : esc0, grupo: "aco", cor: corRazao(m.grupo === "travamento" && m.Nt < 1e-3 ? null : m.razao), etapa: etapa });
      if (D.deform && D.deform[m.i] && D.deform[m.j] && m.grupo !== "travamento") barras.push({ pontos: [P(a, D.deform[m.i], fator), P(b, D.deform[m.j], fator)], phi: esc0 * 0.35, grupo: "deformada", cor: "#2563c9", etapa: 0 });
    });
    /* setas do vento na direção que mais desloca o topo, no lado de barlavento de cada módulo */
    var r = D.dirPior * Math.PI / 180, v = [Math.cos(r), 0, Math.sin(r)], cargas = [];
    D.modulos.forEach(function (md, i) {
      var b = (md.b0 + md.b1) / 2, ym = (md.z0 + md.z1) / 2, dist = b * 0.75;
      cargas.push({ x: -v[0] * dist * 100, y: ym * 100, z: -v[2] * dist * 100, dir: v, texto: i % Math.max(1, Math.ceil(D.modulos.length / 6)) === 0 ? br(md.F + md.Fextra, 1) + " kN" : "" });
    });
    var solidos = [];
    D.antenas.forEach(function (a) {
      var b = TR().largura(o, a.z), rr = Math.max(0.15, Math.sqrt(a.a / Math.PI)), x = (b / 2 + rr) * 100;
      solidos.push({ tipo: "cilindro", cx: x, cz: 0, r: rr * 100, y0: (a.z - rr) * 100, y1: (a.z + rr) * 100, cor: "#4b5563", grupo: "concreto" });
      cargas.push({ x: x, y: a.z * 100, z: 0, dir: v, texto: "Antena " + br(a.F, 2) + " kN" });
    });
    var rot = [{ x: 0, y: (o.H + o.H * 0.06) * 100, z: 0, texto: "Topo " + br(D.topo.desloc * 1000, 0) + " mm (×" + fator + ")", grupo: "deformada", escala: Math.max(1, o.H / 14) }];
    return { barras: barras, solidos: solidos, cargas: cargas, rotulos: rot, etapas: o.n, deformada: { fator: fator } };
  }

  /* ---------------------------------------------------------------- desenhos */
  function elevacao(D) {
    var o = D.entrada, W = 720, Ht = 520, mg = 40, K = Math.min((Ht - 2 * mg) / o.H, 420 / o.bBase);
    var cx = 250, Y = function (y) { return Ht - mg - y * K; }, X = function (x) { return cx + x * K; };
    var h = '<svg viewBox="0 0 ' + W + " " + Ht + '" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    function linha(x1, y1, x2, y2, cor, w) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + cor + '" stroke-width="' + w + '"/>'; }
    function txt(x, y, t, anc) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="12" fill="#222"' + (anc ? ' text-anchor="' + anc + '"' : "") + ">" + esc(t) + "</text>"; }
    var pior = function (ids) { var z = null; ids.forEach(function (i) { var m = D.membros[i]; if (m && (z == null || m.razao > z)) z = m.razao; }); return z; };
    var nc = o.secao === "quadrada" ? 4 : 3;
    D.modulos.forEach(function (m) {
      var k = m.k, a = m.b0 / 2, b = m.b1 / 2, c;
      var cm = [], ch = [], cd = [];
      for (c = 0; c < nc; c++) { cm.push("M" + c + "_" + k); ch.push("H" + c + "_" + (k + 1)); cd.push("D" + c + "_" + k + "a", "D" + c + "_" + k + "b"); }
      h += linha(X(-a), Y(m.z0), X(-b), Y(m.z1), corRazao(pior(cm)), 3) + linha(X(a), Y(m.z0), X(b), Y(m.z1), corRazao(pior(cm)), 3);
      h += linha(X(-b), Y(m.z1), X(b), Y(m.z1), corRazao(pior(ch)), 1.8);
      if (o.contrav === "x") h += linha(X(-a), Y(m.z0), X(b), Y(m.z1), corRazao(pior(cd)), 1.2) + linha(X(a), Y(m.z0), X(-b), Y(m.z1), corRazao(pior(cd)), 1.2);
      else h += (k % 2 === 0 ? linha(X(-a), Y(m.z0), X(b), Y(m.z1), corRazao(pior(cd)), 1.4) : linha(X(a), Y(m.z0), X(-b), Y(m.z1), corRazao(pior(cd)), 1.4));
      h += txt(X(o.bBase / 2) + 16, Y((m.z0 + m.z1) / 2) + 4, "M" + (k + 1) + " · φ " + br(m.phi, 3) + " · " + br(m.F, 2) + " kN");
    });
    h += linha(X(-o.bBase / 2) - 8, Y(0), X(o.bBase / 2) + 8, Y(0), "#444", 2);
    D.antenas.forEach(function (a) { var b2 = TR().largura(o, a.z) / 2; h += '<circle cx="' + (X(b2) + 7).toFixed(1) + '" cy="' + Y(a.z).toFixed(1) + '" r="6" fill="#4b5563"/>' + txt(X(-b2) - 8, Y(a.z) + 4, "antena em " + br(a.z, 1) + " m", "end"); });
    h += txt(cx, Y(0) + 20, "base " + br(o.bBase, 2) + " m", "middle") + txt(cx, Y(o.H) - 8, "topo " + br(o.bTopo, 2) + " m", "middle");
    var xc = 40; h += linha(xc, Y(0), xc, Y(o.H), "#222", 1) + linha(xc - 4, Y(0), xc + 4, Y(0), "#222", 1) + linha(xc - 4, Y(o.H), xc + 4, Y(o.H), "#222", 1);
    h += '<text x="' + (xc - 8) + '" y="' + Y(o.H / 2).toFixed(1) + '" font-size="12" fill="#222" text-anchor="middle" transform="rotate(-90 ' + (xc - 8) + " " + Y(o.H / 2).toFixed(1) + ')">' + esc(br(o.H, 2) + " m em " + o.n + " módulos") + "</text>";
    h += txt(20, 18, "Montantes " + D.perfis.m + " · diagonais " + D.perfis.d + " · horizontais " + D.perfis.h);
    return h + "</svg>";
  }
  function planta(D) {
    var o = D.entrada, W = 360, K = 240 / o.bBase, cx = 180, cy = 170, h = '<svg viewBox="0 0 ' + W + ' 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    function poli(pts, cor) { return '<polygon points="' + pts.map(function (p) { return (cx + p[0] * K).toFixed(1) + "," + (cy - p[1] * K).toFixed(1); }).join(" ") + '" fill="none" stroke="' + cor + '" stroke-width="1.6"/>'; }
    var base = TR().cantos(o.secao, o.bBase), topo = TR().cantos(o.secao, o.bTopo);
    h += poli(base, "#222") + poli(topo, "#2563c9");
    base.forEach(function (p, i) { h += '<line x1="' + (cx + p[0] * K).toFixed(1) + '" y1="' + (cy - p[1] * K).toFixed(1) + '" x2="' + (cx + topo[i][0] * K).toFixed(1) + '" y2="' + (cy - topo[i][1] * K).toFixed(1) + '" stroke="#888"/><circle cx="' + (cx + p[0] * K).toFixed(1) + '" cy="' + (cy - p[1] * K).toFixed(1) + '" r="5" fill="#444"/>'; });
    h += '<text x="180" y="328" font-size="12" text-anchor="middle" fill="#222">base ' + br(o.bBase, 2) + " m (preto) · topo " + br(o.bTopo, 2) + " m (azul)</text>";
    return h + "</svg>";
  }
  function figuras(res) {
    var D = res.dados;
    return [{ titulo: "Elevação de uma face: cor pelo aproveitamento, φ e força do vento por módulo", svg: elevacao(D) }, { titulo: "Planta: posição dos pés", svg: planta(D) }];
  }

  function tabelaModulos(D) {
    return '<table class="nc-tab"><thead><tr><th>Módulo</th><th>φ</th><th>Ca</th><th>q (N/m²)</th><th>Força (kN)</th></tr></thead><tbody>' + D.modulos.map(function (m) {
      return "<tr><td>" + (m.k + 1) + " (" + br(m.z0, 1) + " a " + br(m.z1, 1) + " m)</td><td>" + br(m.phi, 3) + "</td><td>" + br(m.Ca, 2) + "</td><td>" + br(m.q, 0) + "</td><td>" + br(m.F + m.Fextra, 2) + "</td></tr>";
    }).join("") + "</tbody></table>";
  }
  function linhasFundacao(D) {
    var r = D.reacoes;
    return [["Compressão máxima por pé", br(r.compressao, 1) + " kN"], ["Arrancamento máximo por pé", br(r.arrancamento, 1) + " kN"], ["Força horizontal máxima por pé", br(r.horizontal, 1) + " kN"], ["Força horizontal total", br(r.horizontalTotal, 1) + " kN"]];
  }
  function tabela2(linhas) { return '<table class="nc-tab"><tbody>' + linhas.map(function (l) { return "<tr><td>" + esc(l[0]) + "</td><td>" + esc(l[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
  function detalhe(res) {
    var D = res.dados;
    return "<h4>Vento por módulo</h4>" + tabelaModulos(D) + "<h4>Reações de cálculo para a fundação</h4>" + tabela2(linhasFundacao(D));
  }

  function destaques(res) {
    var D = res.dados, p = D.pior.montante;
    var d = [["Montantes", p ? br(p.razao * 100, 0) + " %" : "-"], ["Topo", br(D.topo.desloc * 1000, 0) + " mm"], ["Arrancamento por pé", br(D.reacoes.arrancamento, 0) + " kN"], ["Vento total", br(D.forcaTotal, 1) + " kN"], ["Aço", br(D.massa, 0) + " kg"]];
    return '<div class="nc-destaques">' + d.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>";
  }
  function legenda() {
    var itens = [["até 70 %", 0.5], ["70 a 90 %", 0.8], ["90 a 100 %", 0.95], ["não atende", 1.5]];
    return '<div class="nc-legenda">' + itens.map(function (x) { return '<span><i style="width:12px;background:' + corRazao(x[1]) + '"></i> ' + x[0] + "</span>"; }).join("") + '</div><p class="nc-vazio">Cor pelo aproveitamento de cada barra. Setas: vento na direção que mais desloca o topo. "Ver a execução" monta módulo a módulo.</p>';
  }
  function memorial(res) {
    var D = res.dados, o = D.entrada;
    return { titulo: "Torre treliçada " + (o.secao === "quadrada" ? "quadrada" : "triangular") + " de " + br(o.H, 1) + " m", figuras: figuras(res), tituloQuantidades: "Perfis e quantitativos",
      secoes: [{ titulo: "Vento por módulo", html: tabelaModulos(D).replace('class="nc-tab"', 'class="t"') }, { titulo: "Reações para a fundação (cálculo)", html: tabela2(linhasFundacao(D)).replace('class="nc-tab"', 'class="t ficha"') }],
      quantitativos: [["Montantes", D.perfis.m], ["Diagonais", D.perfis.d], ["Horizontais e travamento", D.perfis.h], ["Aço (" + br(o.extraPeso, 0) + " % de chapas e parafusos incluídos)", br(D.massa, 0) + " kg"]],
      fontes: ["ABNT NBR 6123 (vento; a edição de cada fator está nas premissas) e NBR 8800 (barras) — o texto oficial não foi conferido pelo sistema.", "O Ca é leitura do gráfico da NBR 6123 feita por quem calcula."] };
  }

  var TORRE = {
    id: "torre-trelicada", titulo: "Torre treliçada", chave: "raerp:metalica:",
    dados: DADOS, cargas: CARGAS,
    entrada: function (v) { var e = {}; for (var k in v) e[k] = v[k]; return e; },
    calcular: function (e) { return TR().calcular(e); },
    resumo: destaques, detalhe: detalhe,
    cena: cena, legenda3d: legenda,
    opcoes3d: [["cargas", "Vento", true], ["deformada", "Deformada ampliada", false], ["concreto", "Antenas", true]],
    figuras: figuras, memorial: memorial,
    docsTexto: "Memorial com premissas, verificações, elevação, planta, vento por módulo, reações para a fundação e quantidades."
  };

  function liberada() { try { var Di = global.BimDisciplinas; return !(Di && typeof Di.trancada === "function" && Di.trancada("metalica")); } catch (e) { return true; } }
  function abrir() {
    if (!liberada()) { try { global.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (e) { /* sem barra */ } return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(TORRE) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
      { id: "met-torre", rotulo: "Torre treliçada", icone: "calculadora", grande: true, dica: "Torre autoportante de cantoneiras: vento (NBR 6123) por módulo, barras pela NBR 8800, 3D, reações para a fundação e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["met-torre"] = function () { abrir(); return true; };
    return true;
  }

  var TorreUI = { TORRE: TORRE, abrir: abrir, cena: cena, figuras: figuras, registrar: registrar };
  global.TorreUI = TorreUI;
  if (typeof module !== "undefined" && module.exports) module.exports = TorreUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
