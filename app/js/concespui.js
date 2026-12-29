/* =====================================================================
 * concespui.js — telas das peças especiais de concreto (punção, escada, reservatório, consolo, protendido) e da estabilidade global (γz), sobre a
 * janela única (js/nativcalcui.js). Só fiação: a conta mora nos motores (js/conc*.js).
 *
 *   ConcEspUI.PUNCAO, .ESCADA, .RESERVATORIO, .GAMAZ (ferramentas)   ConcEspUI.cenaPuncao(res), .cenaEscada(res)   ConcEspUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function txtNum(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>"; }
  function linhasHtml(l) { return '<table class="t ficha"><tbody>' + l.map(function (x) { return "<tr><td>" + esc(x[0]) + "</td><td>" + esc(x[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
  var FCK = [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"], ["45", "C45"], ["50", "C50"]];

  function estado() { var E = global.BimEdit, B = global.BIM; if (!B || !B.editarOps || !E) return null; try { return E.aplicar(B.editarOps()); } catch (e) { return null; } }
  function selecionado() { var B = global.BIM, s = B && B.selecao ? B.selecao() : null, u = s && s.uids && s.uids.length === 1 ? String(s.uids[0]) : ""; return u.indexOf("edit:") === 0 ? u.slice(5) : ""; }
  function liberada() { try { var D = global.BimDisciplinas; return !(D && typeof D.trancada === "function" && D.trancada("estrutura")); } catch (e) { return true; } }

  /* ------------------------------------------------------------ PUNÇÃO */
  function CP() { return dep("ConcPuncao", "./concpuncao.js"); }
  function DP() { return dep("ConcPuncaoDesenho", "./concpuncaodesenho.js"); }
  function retang(v) { return v.forma !== "circ"; }
  function usarPilar() {
    var st = estado(), id = selecionado(), P = dep("FundPonte", "./fundponte.js");
    var p = st && id ? P.pilaresDoModelo(st).filter(function (q) { return q.id === id; })[0] : null;
    if (!p) return { erro: "Selecione no 3D um pilar (uma peça só)." };
    return { valores: { forma: "ret", c1: txtNum(p.apCm), c2: txtNum(p.bpCm) }, msg: "Lados do pilar " + p.marca + ". Na borda, o lado 1 é o perpendicular à borda: troque se for o caso." };
  }
  function cenaPuncao(res) {
    var na = dep("NativArmadura", "./nativarmadura.js"), D = DP(), m = D.moldura(res), g = res.geo, h = res.h, a = res.armadura, barras = [];
    var mx = (m.x0 + m.x1) / 2, mz = (m.z0 + m.z1) / 2;
    function P(x, y, z) { return [x - mx, y, z - mz]; }
    function ret(lx, lz, cx, cz) { return na.ret(lx, lz).map(function (v) { return [v[0] + cx - mx, v[1] + cz - mz]; }); }
    var laje = { tipo: "prisma", base: ret(m.x1 - m.x0, m.z1 - m.z0, mx, mz), y0: 0, y1: h, grupo: "concreto" };
    var lx = g.forma === "circ" ? g.D : g.c1, lz = g.forma === "circ" ? g.D : g.c2;
    function fuste(y0, y1) { return g.forma === "circ" ? { tipo: "cilindro", cx: -mx, cz: -mz, r: g.D / 2, y0: y0, y1: y1, grupo: "pilar" } : { tipo: "prisma", base: ret(lx, lz, 0, 0), y0: y0, y1: y1, grupo: "pilar" }; }
    function contorno(r, phi) { barras.push({ pontos: D.caminho(g, r).pontos.map(function (q) { return P(q[0], h + 0.5, q[1]); }), phi: phi, grupo: "pilar" }); }
    contorno(2 * res.d, 8);
    if (a) {
      contorno(a.rUltima + 2 * res.d, 5);
      var y0 = (h - a.comprimento) / 2;
      D.pinos(res).forEach(function (q) { barras.push({ pontos: [P(q[0], y0, q[1]), P(q[0], y0 + a.comprimento, q[1])], phi: a.phi, grupo: "base" }); });
    }
    return { solidos: [laje, fuste(-90, 0), fuste(h, h + 70)], barras: barras, solo: null, pressao: null, cargas: [{ x: -mx, y: h + 70, z: -mz, texto: "N = " + fmt(res.N, 0) + " kN" }], alvoY: h / 2, alturaPeca: h + 90 };
  }
  function geoPuncao(r) {
    var l = [["Pilar", r.forma === "circ" ? "Ø " + fmt(r.geo.D, 0) + " cm" : fmt(r.geo.c1, 0) + " × " + fmt(r.geo.c2, 0) + " cm (" + r.posicao + ")"], ["Laje h / altura útil d", fmt(r.h, 0) + " / " + fmt(r.d, 1) + " cm"], ["τ em C (face) / resistente", fmt(r.C.tau * 10, 2) + " / " + fmt(r.tauRd2, 2) + " MPa"], ["τ em C' (2d) / sem armadura", fmt(r.Cl.tau * 10, 2) + " / " + fmt(r.tauRd1, 2) + " MPa"]];
    if (r.armadura) { var a = r.armadura; l.push(["Armadura de punção", a.linhas + " linhas × " + a.porLinha + " Ø" + fmt(a.phi, a.phi % 1 ? 1 : 0) + " (" + a.tipo + ")"], ["s0 / sr / total de barras", fmt(a.s0, 1) + " / " + fmt(a.sr, 1) + " cm / " + a.total], ["Área por linha", fmt(a.Asw, 2) + " cm²"]); }
    else l.push(["Armadura de punção", r.precisaArmadura ? "a armadura não resolve" : "dispensada"]);
    l.push(["Barras inferiores pelo pilar (colapso progressivo)", fmt(r.AsColapso, 2) + " cm²"]);
    return l;
  }
  function tabelaContornos(r) {
    var l = [["C", r.C], ["C'", r.Cl]].concat(r.Cll ? [["C''", r.Cll]] : []);
    return '<table class="nc-tab"><thead><tr><th>Contorno</th><th>u (cm)</th><th>Wp1 (cm²)</th><th>K1</th><th>e* (cm)</th><th>τSd (MPa)</th></tr></thead><tbody>' +
      l.map(function (q) { var t = q[1].termos[0]; return "<tr><td>" + q[0] + "</td><td>" + fmt(q[1].u, 1) + "</td><td>" + fmt(t.Wp, 0) + "</td><td>" + fmt(t.K, 2) + "</td><td>" + fmt(t.estar, 1) + "</td><td>" + fmt(q[1].tau * 10, 3) + "</td></tr>"; }).join("") + "</tbody></table>";
  }
  var PUNCAO = {
    id: "puncao", titulo: "Punção em laje lisa",
    dados: [
      { k: "posicao", rotulo: "Pilar", tipo: "sel", opcoes: [["interno", "Interno"], ["borda", "De borda"], ["canto", "De canto"]], padrao: "interno", grupo: "Pilar" },
      { k: "forma", rotulo: "Seção", tipo: "sel", opcoes: [["ret", "Retangular"], ["circ", "Circular"]], padrao: "ret", grupo: "Pilar" },
      { k: "c1", rotulo: "Lado 1 (na borda: perpendicular a ela)", un: "cm", tipo: "num", grupo: "Pilar", se: retang }, { k: "c2", rotulo: "Lado 2", un: "cm", tipo: "num", grupo: "Pilar", se: retang },
      { k: "D", rotulo: "Diâmetro", un: "cm", tipo: "num", grupo: "Pilar", se: function (v) { return v.forma === "circ"; } },
      { k: "h", rotulo: "Espessura da laje (ou capitel)", un: "cm", tipo: "num", grupo: "Laje" }, { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "2,5", grupo: "Laje" },
      { k: "d", rotulo: "Altura útil d", un: "cm", tipo: "num", grupo: "Laje", ajuda: "vazio = h − cobrimento − 1,25" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: FCK, padrao: "30", grupo: "Laje" },
      { k: "Asx", rotulo: "Armadura negativa sobre o pilar, direção 1", un: "cm²/m", tipo: "num", grupo: "Armaduras" }, { k: "Asy", rotulo: "Armadura negativa, direção 2", un: "cm²/m", tipo: "num", grupo: "Armaduras" },
      { k: "AsInf", rotulo: "Barras inferiores que atravessam o pilar", un: "cm²", tipo: "num", grupo: "Armaduras", ajuda: "soma das faces (colapso progressivo)" },
      { k: "tipoArm", rotulo: "Armadura de punção, se precisar", tipo: "sel", opcoes: [["conector", "Conectores (studs)"], ["estribo", "Estribos"]], padrao: "conector", grupo: "Armaduras" },
      { k: "furo", rotulo: "Perímetro perdido em C' por furo", un: "cm", tipo: "num", grupo: "Armaduras", ajuda: "vazio = sem furo perto" }
    ],
    cargas: [
      { k: "N", rotulo: "Força que a laje entrega ao pilar (característica)", un: "kN", tipo: "num" },
      { k: "M1", rotulo: "Momento no plano do lado 1", un: "kN·m", tipo: "num", ajuda: "na borda e no canto: positivo = do vão interno; negativo = contrário" }, { k: "M2", rotulo: "Momento no plano do lado 2", un: "kN·m", tipo: "num", ajuda: "no canto, vale o mesmo sinal" }
    ],
    acoesDados: [{ rotulo: "Usar o pilar selecionado no 3D", fn: usarPilar }],
    entrada: function (v) { return { posicao: v.posicao || "interno", forma: v.forma === "circ" ? "circ" : "ret", c1: num(v.c1, 0), c2: num(v.c2, 0), D: num(v.D, 0), N: num(v.N, 0), M1: num(v.M1, 0), M2: num(v.M2, 0), h: num(v.h, 0), cob: num(v.cob, 2.5), d: num(v.d, 0), Asx: num(v.Asx, 0), Asy: num(v.Asy, 0), fck: num(v.fck, 30), furo: num(v.furo, 0), tipoArm: v.tipoArm || "conector", AsInf: num(v.AsInf, 0) }; },
    calcular: function (e) { return CP().calcular(e); },
    resumo: function (r) { return destaques(geoPuncao(r)); },
    detalhe: tabelaContornos,
    figuras: function (r) { return DP().figuras(r); },
    cena: cenaPuncao,
    memorial: function (r) {
      return { titulo: "Punção em laje lisa", tabela: null, secoes: [{ titulo: "Resultados", html: linhasHtml(geoPuncao(r)) }, { titulo: "Contornos críticos", html: tabelaContornos(r) }], figuras: PUNCAO.figuras(r),
        quantitativos: r.armadura ? [["Barras de punção por pilar", String(r.armadura.total)], ["Comprimento de cada uma", fmt(r.armadura.comprimento, 0) + " cm"]] : [],
        fontes: ["ABNT NBR 6118, item 19.5 (como citado nas fontes abaixo).", "Bastos, P. S. S. Sapatas de fundação. UNESP, 2023 (item 1.6.4).", "Exemplo de conferência: monografia de especialização em estruturas, UFMG (repositorio.ufmg.br/bitstream/1843/45313)."] };
    }
  };

  /* ------------------------------------------------------------ ESCADA */
  function CE() { return dep("ConcEscada", "./concescada.js"); }
  function DE() { return dep("ConcEscadaDesenho", "./concescadadesenho.js"); }
  function usarEscada() {
    var st = estado(), id = selecionado(), c = st && id ? (st.caixas || []).filter(function (q) { return String(q.id) === id && q.ativo !== false; })[0] : null;
    if (!c || c.tipo !== "escada" || !c.escada) return { erro: "Selecione no 3D uma escada (uma peça só)." };
    var par = c.escada.par || {}, calc = c.escada.calc || {}, k = c.escada.k || [calc.n];
    var lance = Math.max.apply(null, k);
    return { valores: { tipo: "longitudinal", e: txtNum(calc.e * 100), p: txtNum(calc.p * 100), n: String(lance), largura: txtNum(par.largura * 100), h: txtNum(par.espessura * 100) },
      msg: (k.length > 1 ? "Escada com " + k.length + " lances: usei o maior (" + lance + " espelhos); calcule os outros trocando o número. " : "") + "Informe os patamares até o eixo dos apoios." };
  }
  function cenaEscada(res) {
    var na = dep("NativArmadura", "./nativarmadura.js"), D = DE(), h = res.h, ar = res.armadura, barras = [], solidos = [], i, z;
    var larg = res.tipo === "degraus" || res.tipo === "transversal" ? res.L : res.largura;
    if (res.tipo === "longitudinal") {
      var g = D.geometria(res), W = res.largura, mx = g.L / 2;
      solidos.push({ tipo: "perfil", pontos: g.contorno.map(function (q) { return [q[0] - mx, q[1]]; }), z0: -W / 2, z1: W / 2, grupo: "concreto" });
      [[0, g.baixo[0][1]], [g.L, g.baixo[g.baixo.length - 1][1]]].forEach(function (s) { solidos.push({ tipo: "prisma", base: na.ret(res.apoio || 14, W).map(function (v) { return [v[0] + s[0] - mx, v[1]]; }), y0: s[1] - 35, y1: s[1] + h, grupo: "pilar" }); });
      /* o 3D desenha as MESMAS posições da tabela (mesma quantidade e a mesma dobra) */
      var det = D.detalhar(res), k2 = 0;
      (det ? det.posicoes : []).forEach(function (p) {
        if (p.onde === "distribuicao") { p.pontos.forEach(function (q) { barras.push({ pontos: [[q[0] - mx, q[1], -W / 2 + res.cob], [q[0] - mx, q[1], W / 2 - res.cob]], phi: p.phi, grupo: "pilar" }); }); return; }
        var lado = (k2++ % 2) * 1.5, i3;
        for (i3 = 0; i3 < p.qtd; i3++) { z = -W / 2 + res.cob + i3 * (W - 2 * res.cob) / (p.qtd - 1); barras.push({ pontos: p.forma.map(function (q) { return [q[0] - mx, q[1], z + (i3 === p.qtd - 1 ? -lado : lado)]; }), phi: p.phi, grupo: p.onde === "baixo" ? "base" : "pilar" }); }
      });
      return { solidos: solidos, barras: barras, solo: null, pressao: null, cargas: [{ x: 0, y: D.yBaixo(g, mx) + h / res.cos + res.e / 2, z: 0, texto: "q = " + fmt(res.q, 1) + " kN/m²" }], alvoY: (g.H + h) / 2, alturaPeca: g.H + h + 100 };
    }
    /* transversal e degraus: uma amostra de degraus, na horizontal = largura */
    var n = Math.max(4, Math.min(12, res.n || 8)), L = larg, bal = res.tipo === "degraus";
    for (i = 0; i < n; i++) {
      var y0 = i * res.e, zc = i * res.p - n * res.p / 2;
      if (bal) solidos.push({ tipo: "prisma", base: na.ret(L, res.p).map(function (v) { return [v[0], v[1] + zc + res.p / 2]; }), y0: y0, y1: y0 + h, grupo: "concreto" });
      if (bal && ar) for (var j = 0; j < ar.n; j++) { var zb = zc + res.cob + j * (res.p - 2 * res.cob) / ((ar.n - 1) || 1); barras.push({ pontos: [[-L / 2 - 20, y0 + h - res.cob, zb], [L / 2 - res.cob, y0 + h - res.cob, zb]], phi: ar.phi, grupo: "base" }); }
    }
    if (bal) solidos.push({ tipo: "prisma", base: na.ret(20, n * res.p).map(function (v) { return [v[0] - L / 2 - 10, v[1]]; }), y0: -20, y1: n * res.e + h + 20, grupo: "pilar" });
    else {
      /* laje armada na largura: a rampa como perfil (z é o sentido da subida → gira: o perfil é em x) */
      var rampa = { a: 0, b: 0, p: res.p, e: res.e, n: n + 1, h: h, cos: res.cos }, gr = D.geometria(rampa), mx2 = gr.L / 2;
      solidos.push({ tipo: "perfil", pontos: gr.contorno.map(function (q) { return [q[0] - mx2, q[1]]; }), z0: -L / 2, z1: L / 2, grupo: "concreto" });
      [-L / 2 - 6, L / 2 + 6].forEach(function (zz) { solidos.push({ tipo: "perfil", pontos: [[-mx2, gr.y0 - 30], [mx2, gr.y0 + gr.L1 * gr.tg - 30], [mx2, gr.y0 + gr.L1 * gr.tg], [-mx2, gr.y0]], z0: zz - 6, z1: zz + 6, grupo: "pilar" }); });
      if (ar) { var xx; for (xx = 8; xx < gr.L - 4; xx += ar.s * res.cos) { var yy = D.yBaixo(gr, xx) + (res.cob + ar.phi / 20) / res.cos; barras.push({ pontos: [[xx - mx2, yy, -L / 2 - 8], [xx - mx2, yy, L / 2 + 8]], phi: ar.phi, grupo: "base" }); } }
    }
    var topo = n * res.e + h;
    return { solidos: solidos, barras: barras, solo: null, pressao: null, cargas: [{ x: bal ? L / 2 - 2 : 0, y: bal ? (n - 1) * res.e + h : topo * 0.5 + h, z: bal ? (n - 1) * res.p - n * res.p / 2 + res.p / 2 : 0, texto: bal ? "2,5 kN na ponta" : "q = " + fmt(res.q, 1) + " kN/m²" }], alvoY: topo / 2, alturaPeca: topo + 90 };
  }
  function geoEscada(r) {
    var l = [[r.tipo === "degraus" ? "Balanço" : "Vão de cálculo", fmt(r.L / 100, 2) + " m"], [r.tipo === "degraus" ? "Degrau" : "Laje h / altura útil d", r.tipo === "degraus" ? fmt(r.p, 0) + " × " + fmt(r.h, 0) + " cm" : fmt(r.h, 0) + " / " + fmt(r.d, 1) + " cm"], ["Momento de cálculo", fmt(r.M, 2) + (r.tipo === "degraus" ? " kN·m por degrau" : " kN·m/m")], ["Força cortante", fmt(r.V, 2) + (r.tipo === "degraus" ? " kN" : " kN/m")]];
    var a = r.armadura;
    if (a) l.push(["Armadura principal", r.tipo === "degraus" ? a.n + " Ø" + fmt(a.phi, a.phi % 1 ? 1 : 0) + " em cima, por degrau" : "Ø" + fmt(a.phi, a.phi % 1 ? 1 : 0) + " c/ " + fmt(a.s, 1) + " cm (" + fmt(a.As, 2) + " cm²/m)"]);
    if (r.distribuicao) l.push(["Distribuição", "Ø" + fmt(r.distribuicao.phi, r.distribuicao.phi % 1 ? 1 : 0) + " c/ " + fmt(r.distribuicao.s, 1) + " cm"]);
    if (r.negativa) l.push(["Em cima, nos apoios (mínima)", "Ø" + fmt(r.negativa.phi, r.negativa.phi % 1 ? 1 : 0) + " c/ " + fmt(r.negativa.s, 1) + " cm"]);
    if (r.flecha != null) l.push(["Flecha total / limite", fmt(r.flecha, 2) + " / " + fmt(r.flechaLim, 2) + " cm"]);
    if (r.tipo !== "degraus") l.push(["Reações nos apoios (características)", fmt(r.Ra, 1) + " e " + fmt(r.Rb, 1) + " kN/m"]);
    return l;
  }
  var ehLong = function (v) { return !v.tipo || v.tipo === "longitudinal"; };
  var ESCADA = {
    id: "escada", titulo: "Escada de concreto",
    dados: [
      { k: "tipo", rotulo: "Como a escada se apoia", tipo: "sel", opcoes: [["longitudinal", "Laje armada no comprimento (vigas ou patamares)"], ["transversal", "Armada na largura (vigas ou paredes dos lados)"], ["degraus", "Degraus isolados em balanço"]], padrao: "longitudinal", grupo: "Geometria" },
      { k: "e", rotulo: "Espelho", un: "cm", tipo: "num", padrao: "17", grupo: "Geometria" }, { k: "p", rotulo: "Piso", un: "cm", tipo: "num", padrao: "29", grupo: "Geometria" },
      { k: "n", rotulo: "Espelhos do lance", tipo: "num", grupo: "Geometria", se: ehLong },
      { k: "a", rotulo: "Patamar de baixo, até o eixo do apoio", un: "cm", tipo: "num", grupo: "Geometria", se: ehLong, ajuda: "0 = sem patamar" }, { k: "b", rotulo: "Patamar de cima, até o eixo do apoio", un: "cm", tipo: "num", grupo: "Geometria", se: ehLong },
      { k: "largura", rotulo: "Largura da escada (no balanço: até a face do apoio)", un: "cm", tipo: "num", padrao: "100", grupo: "Geometria" },
      { k: "vao", rotulo: "Vão entre eixos dos apoios", un: "cm", tipo: "num", grupo: "Geometria", se: function (v) { return v.tipo === "transversal"; }, ajuda: "vazio = largura" },
      { k: "apoio", rotulo: "Largura do apoio (viga ou parede)", un: "cm", tipo: "num", padrao: "14", grupo: "Geometria", se: function (v) { return v.tipo !== "degraus"; }, ajuda: "as barras entram nele até o cobrimento" },
      { k: "h", rotulo: "Espessura da laje (ou do degrau)", un: "cm", tipo: "num", grupo: "Seção" }, { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "2,5", grupo: "Seção" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: FCK, padrao: "25", grupo: "Seção" }
    ],
    cargas: [
      { k: "uso", rotulo: "Uso", tipo: "sel", opcoes: [["privativa", "Dentro da unidade (2,5 kN/m²)"], ["comum", "Uso comum (3,0 kN/m²)"]], padrao: "privativa" },
      { k: "rev", rotulo: "Revestimento", un: "kN/m²", tipo: "num", padrao: "1" },
      { k: "mureta", rotulo: "Mureta ou guarda-corpo pesado", un: "kN/m", tipo: "num" }
    ],
    acoesDados: [{ rotulo: "Usar a escada selecionada no 3D", fn: usarEscada }],
    entrada: function (v) { return { tipo: v.tipo || "longitudinal", e: num(v.e, 0), p: num(v.p, 0), n: num(v.n, 0), a: num(v.a, 0), b: num(v.b, 0), largura: num(v.largura, 0), vao: num(v.vao, 0), apoio: num(v.apoio, 0), h: num(v.h, 0), cob: num(v.cob, 2.5), fck: num(v.fck, 25), uso: v.uso || "privativa", rev: num(v.rev, 1), mureta: num(v.mureta, 0) }; },
    calcular: function (e) { return CE().calcular(e); },
    resumo: function (r) { return destaques(geoEscada(r)); },
    detalhe: function (r) {
      var det = DE().detalhar(r); if (!det) return linhasHtml(geoEscada(r));
      return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
        det.posicoes.map(function (p) { return "<tr><td>" + esc(p.id + " — " + p.nome) + "<small>" + esc(p.aco + " · cotas " + p.cotas.join(" + ") + " cm") + "</small></td><td>" + fmt(p.phi, p.phi % 1 ? 1 : 0) + "</td><td>" + p.qtd + "</td><td>" + fmt(p.comprimentoCm, 0) + "</td><td>" + fmt(p.kg, 1) + "</td></tr>"; }).join("") +
        '<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + fmt(det.tabela.totalKg, 1) + "</b></td></tr></tbody></table>" +
        linhasHtml(det.quantitativos) + det.avisos.map(function (a) { return "<p><b>Atenção:</b> " + esc(a) + "</p>"; }).join("") + linhasHtml(geoEscada(r));
    },
    figuras: function (r) { return DE().figuras(r); },
    cena: cenaEscada,
    memorial: function (r) {
      var det = DE().detalhar(r), secoes = [{ titulo: "Resultados", html: linhasHtml(geoEscada(r)) }];
      if (det && det.avisos.length) secoes.push({ titulo: "Atenção na armação", html: det.avisos.map(function (a) { return "<p>" + esc(a) + "</p>"; }).join("") });
      return { titulo: "Escada de concreto armado", tabela: det ? det.tabela : null, secoes: secoes, figuras: ESCADA.figuras(r), quantitativos: det ? det.quantitativos : [],
        fontes: ["Machado, C. P. Escadas. FDTE/EPUSP/IPT, 1983 (wwwp.feb.unesp.br/pbastos/concreto3/).", "ABNT NBR 6120:2019, Tabela 10.", "ABNT NBR 6118: 13.2.4, 17 e 19."] };
    }
  };

  /* ------------------------------------------------------------ RESERVATÓRIO */
  function CR() { return dep("ConcReservatorio", "./concreservatorio.js"); }
  function DR() { return dep("ConcReservatorioDesenho", "./concreservatoriodesenho.js"); }
  function cenaReserv(res) {
    var na = dep("NativArmadura", "./nativarmadura.js"), t = res.t, tf = res.tf, tc = res.tc, a = res.a * 100, b = res.b * 100, H = res.H * 100, hw = res.hw * 100, cob = res.cob, barras = [];
    var La = a + t, Lb = b + t;
    function caixa(lx, lz, cx, cz, y0, y1, g, cor, op) { var s = { tipo: "prisma", base: na.ret(lx, lz).map(function (v) { return [v[0] + cx, v[1] + cz]; }), y0: y0, y1: y1, grupo: g }; if (cor) { s.cor = cor; s.opacidade = op; } return s; }
    var solidos = [caixa(a + 2 * t, b + 2 * t, 0, 0, 0, tf, "concreto"),
      caixa(a + 2 * t, t, 0, -(b + t) / 2, tf, tf + H, "concreto"), caixa(a + 2 * t, t, 0, (b + t) / 2, tf, tf + H, "concreto"),
      caixa(t, b, -(a + t) / 2, 0, tf, tf + H, "concreto"), caixa(t, b, (a + t) / 2, 0, tf, tf + H, "concreto"),
      caixa(a - 1, b - 1, 0, 0, tf + 0.5, tf + hw, "solo", "#4a90d9", 0.22)];
    if (tc) solidos.push(caixa(a + 2 * t, b + 2 * t, 0, 0, tf + H, tf + H + tc, "pilar"));
    if (res.tipo === "elevado" && res.apoio === "continuo") {   /* viga por baixo de todo o contorno */
      solidos.push(caixa(a + 2 * t, t, 0, -(b + t) / 2, -50, 0, "pilar"), caixa(a + 2 * t, t, 0, (b + t) / 2, -50, 0, "pilar"), caixa(t, b, -(a + t) / 2, 0, -50, 0, "pilar"), caixa(t, b, (a + t) / 2, 0, -50, 0, "pilar"));
    } else if (res.tipo === "elevado") [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { solidos.push(caixa(25, 25, q[0] * (La / 2), q[1] * (Lb / 2), -220, 0, "pilar")); });
    var solo = res.tipo === "enterrado" ? { x: a / 2 + t + 120, z: b / 2 + t + 120, y: tf + H + tc + res.terra * 100, prof: tf + H + tc + res.terra * 100 + 60 } : null;
    /* barras das paredes: malha por face, no espaçamento calculado */
    res.elementos.forEach(function (el) {
      if (el.tipo !== "parede") return;
      var comp = el.lado === "a" ? La : Lb, fora = el.lado === "a" ? Lb / 2 : La / 2;
      [-1, 1].forEach(function (s) {
        el.faces.forEach(function (f, i) {
          if (!f.arm) return;
          var dentro = i === 0 || i === 2, horiz = i < 2, d = fora + (dentro ? -1 : 1) * (t / 2 - f.eixo), phi = f.arm.phi, p, q;   /* cada camada na sua profundidade: horizontal por fora, vertical por dentro */
          function P(u, y) { return el.lado === "a" ? [u, y, s * d] : [s * d, y, u]; }
          if (horiz) for (q = tf + cob; q <= tf + H - cob; q += f.arm.s) barras.push({ pontos: [P(-comp / 2 + cob, q), P(comp / 2 - cob, q)], phi: phi, grupo: "base" });
          else for (p = -comp / 2 + cob; p <= comp / 2 - cob; p += f.arm.s) barras.push({ pontos: [P(p, cob), P(p, tf + H - cob)], phi: phi, grupo: "pilar" });
        });
        /* tirante da viga-parede: metade em cada face, no pé, por dentro da malha */
        if (el.vp) for (var i2 = 0; i2 < el.vp.arm.n; i2++) {
          var face2 = i2 % 2 ? 1 : -1, k2 = Math.floor(i2 / 2), nf = el.vp.arm.n / 2, y2 = tf + 4 + k2 * Math.max(5, el.vp.faixa * 100 / nf), d2 = fora + face2 * Math.max(0, t / 2 - cob - 3 - el.vp.arm.phi / 20);
          barras.push({ pontos: (el.lado === "a" ? [[-comp / 2, y2, s * d2], [comp / 2, y2, s * d2]] : [[s * d2, y2, -comp / 2], [s * d2, y2, comp / 2]]), phi: el.vp.arm.phi, grupo: "base" });
        }
      });
    });
    var fundo = res.elementos.filter(function (e) { return e.tipo === "fundo"; })[0];
    if (fundo) fundo.faces.forEach(function (f, i) {
      if (!f.arm) return;
      var cima = i === 0 || i === 2, emX = i < 2, y = cima ? tf - f.eixo : f.eixo, p, ex = emX ? a / 2 + t - cob : b / 2 + t - cob, out = emX ? b / 2 : a / 2;
      for (p = -out; p <= out; p += f.arm.s) barras.push({ pontos: emX ? [[-ex, y, p], [ex, y, p]] : [[p, y, -ex], [p, y, ex]], phi: f.arm.phi, grupo: "base" });
    });
    return { solidos: solidos, barras: barras, solo: solo, pressao: null, cargas: [{ x: 0, y: tf + hw, z: 0, texto: fmt(res.volume * 1000, 0) + " litros" }], alvoY: (tf + H) / 2, alturaPeca: tf + H + tc };
  }
  function geoReserv(r) {
    var l = [["Volume de água", fmt(r.volume * 1000, 0) + " litros"], ["Peso do concreto / da água", fmt(r.peso, 0) + " / " + fmt(r.agua, 0) + " kN"], ["Maior abertura de fissura / limite", fmt(r.wkMax, 3) + " / " + fmt(r.wkLim, 2) + " mm"]];
    if (r.tipo === "elevado") l.push(["Apoio", r.apoio === "continuo" ? "viga ou parede sob todo o contorno" : "pilares nos quatro cantos (" + fmt((r.peso + r.agua) / 4, 0) + " kN cada)"]);
    r.elementos.forEach(function (el) { if (el.vp) l.push(["Tirante no pé: " + el.nome.toLowerCase(), el.vp.arm.n + " Ø" + fmt(el.vp.arm.phi, el.vp.arm.phi % 1 ? 1 : 0) + " (metade em cada face, nos " + fmt(el.vp.faixa * 100, 0) + " cm de baixo)"]); });
    if (r.empuxo != null) l.push(["Subpressão com o reservatório vazio", fmt(r.empuxo, 0) + " kN"]);
    return l;
  }
  function tabelaReserv(r) {
    var l = [];
    r.elementos.forEach(function (el) { el.faces.forEach(function (f) {
      l.push("<tr><td>" + esc(el.nome) + "</td><td>" + esc(f.face) + "</td><td>" + fmt(f.M, 2) + "</td><td>" + fmt(f.N, 1) + "</td><td>" + (f.As == null ? "-" : fmt(f.As, 2)) + "</td><td>" + (f.arm ? "Ø" + fmt(f.arm.phi, f.arm.phi % 1 ? 1 : 0) + " c/ " + fmt(f.arm.s, 1) : "não atende") + "</td><td>" + (f.wk == null ? "-" : fmt(f.wk, 3)) + "</td></tr>");
    }); });
    return '<table class="nc-tab"><thead><tr><th>Peça</th><th>Barras</th><th>M (kN·m/m)</th><th>Tração (kN/m)</th><th>As (cm²/m)</th><th>Adotado (cm)</th><th>wk (mm)</th></tr></thead><tbody>' + l.join("") + "</tbody></table>";
  }
  var enterrado = function (v) { return v.tipo === "enterrado"; }, noChao = function (v) { return v.tipo === "enterrado" || v.tipo === "apoiado"; };
  var RESERVATORIO = {
    id: "reservatorio", titulo: "Reservatório de concreto",
    dados: [
      { k: "tipo", rotulo: "Onde fica", tipo: "sel", opcoes: [["elevado", "Elevado"], ["apoiado", "Apoiado no chão"], ["enterrado", "Enterrado ou semienterrado"]], padrao: "elevado", grupo: "Geometria interna" },
      { k: "apoio", rotulo: "Apoio do elevado", tipo: "sel", opcoes: [["cantos", "Pilares nos quatro cantos"], ["continuo", "Viga ou parede sob todo o contorno"]], padrao: "cantos", grupo: "Geometria interna", se: function (v) { return !v.tipo || v.tipo === "elevado"; } },
      { k: "a", rotulo: "Comprimento", un: "m", tipo: "num", grupo: "Geometria interna" }, { k: "b", rotulo: "Largura", un: "m", tipo: "num", grupo: "Geometria interna" },
      { k: "H", rotulo: "Altura", un: "m", tipo: "num", grupo: "Geometria interna" }, { k: "hw", rotulo: "Lâmina d'água máxima", un: "m", tipo: "num", grupo: "Geometria interna" },
      { k: "t", rotulo: "Espessura das paredes", un: "cm", tipo: "num", padrao: "15", grupo: "Seção" }, { k: "tf", rotulo: "Espessura do fundo", un: "cm", tipo: "num", padrao: "15", grupo: "Seção" },
      { k: "tc", rotulo: "Espessura da tampa", un: "cm", tipo: "num", padrao: "8", grupo: "Seção", ajuda: "0 = sem tampa" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "3", grupo: "Seção" }, { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: FCK, padrao: "30", grupo: "Seção" },
      { k: "wk", rotulo: "Abertura de fissura admitida", un: "mm", tipo: "num", grupo: "Seção", ajuda: "vazio = 0,2" }
    ],
    cargas: [
      { k: "gs", rotulo: "Peso específico do solo", un: "kN/m³", tipo: "num", padrao: "18", se: enterrado }, { k: "phi", rotulo: "Ângulo de atrito do solo", un: "°", tipo: "num", padrao: "30", se: enterrado },
      { k: "qs", rotulo: "Sobrecarga no terreno ou na tampa", un: "kN/m²", tipo: "num", se: enterrado }, { k: "terra", rotulo: "Terra sobre a tampa", un: "m", tipo: "num", se: enterrado },
      { k: "na", rotulo: "Lençol freático: profundidade a partir do terreno", un: "m", tipo: "num", se: noChao, ajuda: "vazio = sem água no terreno" }
    ],
    entrada: function (v) { return { tipo: v.tipo || "elevado", apoio: !v.tipo || v.tipo === "elevado" ? v.apoio || "cantos" : null, a: num(v.a, 0), b: num(v.b, 0), H: num(v.H, 0), hw: num(v.hw, 0), t: num(v.t, 15), tf: num(v.tf, 15), tc: num(v.tc, 8), cob: num(v.cob, 3), fck: num(v.fck, 30), wk: num(v.wk, null), gs: num(v.gs, 18), phi: num(v.phi, 30), qs: num(v.qs, 0), terra: v.tipo === "enterrado" ? num(v.terra, 0) : 0, na: v.tipo === "elevado" || !v.tipo ? null : num(v.na, null) }; },
    calcular: function (e) { return CR().calcular(e); },
    resumo: function (r) { return destaques(geoReserv(r)); },
    detalhe: tabelaReserv,
    figuras: function (r) { return DR().figuras(r); },
    cena: cenaReserv,
    memorial: function (r) {
      return { titulo: "Reservatório de concreto armado", tabela: null, secoes: [{ titulo: "Resultados", html: linhasHtml(geoReserv(r)) }, { titulo: "Armaduras por peça e face", html: tabelaReserv(r) }], figuras: RESERVATORIO.figuras(r), quantitativos: [],
        fontes: ["Placas por elementos finitos (conferidas com Timoshenko, Plates and Shells).", "ABNT NBR 6118: 17.3.3 (fissuração), 19.4.1 e 22.4.", "Empuxo de terra em repouso, K0 = 1 − sen φ (Jaky).", "Viga-parede: braço de alavanca do CEB."] };
    }
  };

  /* ------------------------------------------------------------ ESTABILIDADE GLOBAL (γz) */
  function CG() { return dep("ConcGamaZ", "./concgamaz.js"); }
  function ultimaAnalise() { var U = global.ConcUI, r = U && U.ultimoCalculo ? U.ultimoCalculo() : null; return r && r.motor ? r.motor.an : null; }
  function lerCombos(t) { return String(t || "").split(";").map(function (l) { var c = l.split("|"); return c.length === 3 ? { nome: c[0].trim(), M1: num(c[1], NaN), dM: num(c[2], NaN) } : null; }).filter(function (c) { return c && isFinite(c.M1) && isFinite(c.dM); }); }
  function usarCalculo() {
    var an = ultimaAnalise();
    if (!an || !an.gammaZ || !an.gammaZ.length) return { erro: an ? "O último cálculo não tem γz: informe o vento e calcule a estrutura de novo." : "Calcule a estrutura primeiro (Estrutura → Calcular estrutura)." };
    var niv = an.modelo && an.modelo.niveis ? an.modelo.niveis : [], y0 = an.modelo && an.modelo.ymin != null ? an.modelo.ymin : 0;
    return { valores: { modo: "calculo", andares: String(niv.length || ""), cotas: niv.map(function (n) { return txtNum(n.y - y0); }).join(" "),
      combos: an.gammaZ.map(function (g) { return String(g.nome).replace(/[|;]/g, " ") + "|" + txtNum(g.M1) + "|" + txtNum(g.dM); }).join("; ") }, msg: an.gammaZ.length + " combinação(ões) com vento ou desaprumo trazidas do cálculo." };
  }
  /* pavimentos esquemáticos (cm): quatro pilares e uma laje por nível; em vermelho, a posição deslocada com o
     deslocamento AMPLIADO (o real é de milímetros). Do cálculo não vêm deslocamentos por nível: só os pavimentos. */
  function cenaGz(res) {
    var cotas = res.niveis.length ? res.niveis.map(function (n) { return n.z * 100; }) : (res.cotas.length ? res.cotas.map(function (z) { return z * 100; }) : []), i;
    if (!cotas.length) for (i = 1; i <= (res.andares || 4); i++) cotas.push(i * 300);
    cotas = cotas.filter(function (z) { return z > 0; });
    var L = 600, W = 400, H = cotas[cotas.length - 1], uMax = 0, solidos = [], rot = [];
    res.niveis.forEach(function (n) { uMax = Math.max(uMax, Math.abs(n.u)); });
    var amp = uMax > 0 ? 0.12 * H / uMax : 0;
    function caixa(cx, cz, lx, lz, y0, y1, g) { var x0 = cx - lx / 2, x1 = cx + lx / 2, z0 = cz - lz / 2, z1 = cz + lz / 2; return { tipo: "prisma", base: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0: y0, y1: y1, grupo: g }; }
    var ya = 0, ua = 0;
    cotas.forEach(function (z, k) {
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { solidos.push(caixa(q[0] * (L / 2 - 15), q[1] * (W / 2 - 15), 20, 20, ya, z - 12, "pilar")); });
      solidos.push(caixa(0, 0, L, W, z - 12, z, "concreto"));
      var n = res.niveis[k];
      if (n) {
        var u = n.u * amp;
        [-1, 1].forEach(function (s) { solidos.push({ tipo: "perfil", pontos: [[s * (L / 2 - 15) + ua - 4, ya], [s * (L / 2 - 15) + ua + 4, ya], [s * (L / 2 - 15) + u + 4, z], [s * (L / 2 - 15) + u - 4, z]], z0: W / 2 - 4, z1: W / 2 + 4, grupo: "concreto", cor: "#c0392b" }); });
        rot.push({ x: -L / 2 - 110, y: z, z: W / 2, texto: fmt(n.F, 1) + " kN · " + fmt(n.u, 1) + " mm" });
        ua = u;
      }
      ya = z;
    });
    rot.push({ x: 0, y: H + 90, z: 0, texto: "γz = " + (isFinite(res.gammaZ) ? fmt(res.gammaZ, 3) : "∞") });
    return { solidos: solidos, barras: [], solo: null, pressao: null, cargas: [], rotulos: rot, alvoY: H / 2, alturaPeca: H + 120 };
  }
  function svgGz(res) {
    var l = res.combinacoes, max = Math.max(1.4, Math.min(2, res.gammaZ * 1.05)), X = function (v) { return 190 + (Math.min(v, max) - 1) / (max - 1) * 340; }, h = 30 + l.length * 24 + 30, c = "";
    l.forEach(function (q, i) {
      var y = 24 + i * 24, cor = q.gammaZ <= res.limites.fix ? "#1b4f8a" : q.gammaZ <= res.limites.teto ? "#e67e22" : "#c0392b";
      c += '<text x="10" y="' + (y + 13) + '" font-family="Arial" font-size="11" fill="#1d2733">' + esc(String(q.nome).slice(0, 30)) + '</text><rect x="190" y="' + y + '" width="' + (X(q.gammaZ) - 190).toFixed(1) + '" height="16" fill="' + cor + '"/><text x="' + (X(q.gammaZ) + 5).toFixed(1) + '" y="' + (y + 13) + '" font-family="Arial" font-size="11" fill="#1d2733">' + (isFinite(q.gammaZ) ? fmt(q.gammaZ, 3) : "∞") + "</text>";
    });
    [res.limites.fix, res.limites.teto].forEach(function (v) { c += '<line x1="' + X(v).toFixed(1) + '" y1="16" x2="' + X(v).toFixed(1) + '" y2="' + (h - 24) + '" stroke="#1d2733" stroke-dasharray="4 3"/><text x="' + X(v).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-family="Arial" font-size="11" fill="#1d2733">' + fmt(v, 1) + "</text>"; });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ' + h + '" width="600" height="' + h + '" role="img" aria-label="γz por combinação" style="max-width:100%;height:auto;background:#fff">' + c + "</svg>";
  }
  function geoGz(r) {
    var p = r.pior, l = [["γz (pior combinação)", isFinite(r.gammaZ) ? fmt(r.gammaZ, 3) : "instável"], ["Classificação", r.classe === "fixos" ? "nós fixos" : r.classe === "moveis" ? "nós móveis, processo aproximado" : "nós móveis, fora do processo aproximado"], ["M1 (tombamento das forças horizontais)", fmt(p.M1, 1) + " kN·m"], ["ΔM (acréscimo das cargas verticais)", fmt(p.dM, 1) + " kN·m"]];
    if (r.classe === "moveis") l.push(["Multiplicador dos esforços horizontais (0,95·γz)", fmt(r.multiplicador, 3)]);
    if (r.classe === "moveis" && r.niveis.length) l.push(["Forças horizontais majoradas, de baixo para cima", r.niveis.map(function (n) { return fmt(n.F * r.multiplicador, 1); }).join(" · ") + " kN"]);
    return l;
  }
  var daTabela = function (v) { return v.modo !== "calculo"; }, doCalc = function (v) { return v.modo === "calculo"; };
  var GAMAZ = {
    id: "gamaz", titulo: "Estabilidade global (γz)",
    dados: [
      { k: "modo", rotulo: "De onde vêm os valores", tipo: "sel", opcoes: [["tabela", "Informo por pavimento"], ["calculo", "Do cálculo da estrutura"]], padrao: "tabela", grupo: "Origem" },
      { k: "niveis", rotulo: "Um pavimento por linha, separados por ; — cota (m), força horizontal (kN), carga vertical (kN), deslocamento (mm)", tipo: "txt", grupo: "Pavimentos", se: daTabela, ph: "3 10 800 2,1; 6 12 800 5; 9 14 800 7,8; 12 8 600 10" },
      { k: "combos", rotulo: "Combinações (nome | M1 | ΔM, em kN·m)", tipo: "txt", grupo: "Pavimentos", se: doCalc }, { k: "andares", rotulo: "Andares", tipo: "num", grupo: "Pavimentos", se: doCalc }, { k: "cotas", rotulo: "Cotas dos níveis (m)", tipo: "txt", grupo: "Pavimentos", se: doCalc }
    ],
    cargas: [],
    acoesDados: [{ rotulo: "Puxar do cálculo da estrutura", fn: usarCalculo }],
    entrada: function (v) { return v.modo === "calculo" ? { modo: "calculo", combinacoes: lerCombos(v.combos), andares: num(v.andares, 0), cotas: String(v.cotas || "").split(/\s+/).map(function (x) { return num(x, NaN); }).filter(isFinite) } : { modo: "tabela", niveis: String(v.niveis || "") }; },
    calcular: function (e) { return CG().calcular(e); },
    resumo: function (r) { return destaques(geoGz(r)); },
    detalhe: function (r) { return linhasHtml(geoGz(r)); },
    figuras: function (r) { return [{ titulo: "γz por combinação, com os limites de 1,1 e 1,3", svg: svgGz(r) }]; },
    cena: cenaGz,
    legenda3d: function (r) { return r.niveis.length ? '<p class="nc-vazio">Esquema: em vermelho, a posição deslocada, com o deslocamento bastante ampliado.</p>' : '<p class="nc-vazio">Esquema dos pavimentos. O cálculo não guarda o deslocamento de cada nível.</p>'; },
    memorial: function (r) {
      return { titulo: "Estabilidade global (γz)", tabela: null, secoes: [{ titulo: "Resultados", html: linhasHtml(geoGz(r)) }], figuras: GAMAZ.figuras(r), quantitativos: [], fontes: ["ABNT NBR 6118: 15.5.3, 15.7.2 e 15.7.3."] };
    }
  };

  /* ------------------------------------------------------------ CONSOLO E DENTE GERBER */
  function CC() { return dep("ConcConsolo", "./concconsolo.js"); }
  var soConsolo = function (v) { return v.tipo !== "gerber"; }, soGerber = function (v) { return v.tipo === "gerber"; };
  function usarPilarConsolo() {
    var st = estado(), id = selecionado(), P = dep("FundPonte", "./fundponte.js");
    var p = st && id ? P.pilaresDoModelo(st).filter(function (q) { return q.id === id; })[0] : null;
    if (!p) return { erro: "Selecione no 3D um pilar (uma peça só)." };
    return { valores: { hp: txtNum(p.apCm), b: txtNum(p.bpCm) }, msg: "Pilar " + p.marca + ": lado na direção do consolo " + txtNum(p.apCm) + " cm, largura " + txtNum(p.bpCm) + " cm. Troque se o consolo sai pelo outro lado." };
  }
  function cenaConsolo(res) {
    var na = dep("NativArmadura", "./nativarmadura.js"), g = res.geo, ger = res.tipo === "gerber", solidos = [], barras = [];
    var tras = ger ? Math.max(g.hv, g.lc * 1.5) : 0, mx = ger ? (g.lc - tras) / 2 : (g.lc - g.hp) / 2;
    var tx = function (p) { return [p[0] - mx, p[1], p[2]]; }, W = g.b;
    if (ger) {
      solidos.push({ tipo: "perfil", pontos: [[-tras - mx, 0], [-mx, 0], [-mx, g.yBase], [g.lc - mx, g.yBase], [g.lc - mx, g.hv], [-tras - mx, g.hv]], z0: -W / 2, z1: W / 2, grupo: "concreto" });
      solidos.push({ tipo: "perfil", pontos: [[g.a - g.lp / 2 - mx, g.yBase - 3], [g.a + g.lp / 2 - mx, g.yBase - 3], [g.a + g.lp / 2 - mx, g.yBase], [g.a - g.lp / 2 - mx, g.yBase]], z0: -g.bp / 2, z1: g.bp / 2, grupo: "pilar", cor: "#4a4f57" });
    } else {
      solidos.push({ tipo: "prisma", base: na.ret(g.hp, W).map(function (v) { return [v[0] - g.hp / 2 - mx, v[1]]; }), y0: -50, y1: g.h + 50, grupo: "pilar" });
      solidos.push({ tipo: "perfil", pontos: [[-mx, 0], [g.lc - mx, g.h - g.he], [g.lc - mx, g.h], [-mx, g.h]], z0: -W / 2, z1: W / 2, grupo: "concreto" });
      solidos.push({ tipo: "perfil", pontos: [[g.a - g.lp / 2 - mx, g.h], [g.a + g.lp / 2 - mx, g.h], [g.a + g.lp / 2 - mx, g.h + 2], [g.a - g.lp / 2 - mx, g.h + 2]], z0: -g.bp / 2, z1: g.bp / 2, grupo: "concreto", cor: "#4a4f57" });
    }
    res.detalhe.posicoes.forEach(function (p) {
      var cor = p.id === "N1" ? "base" : "pilar";
      /* ⚠ no consolo inclinado a costura e os estribos mudam de tamanho: a tabela usa o médio, o 3D desenha cada um */
      if (p.id === "N2") { res.costuraLinhas.forEach(function (c) { var q = p.pontos; barras.push({ pontos: [tx([q[0][0], c.y, q[0][2]]), tx([c.xf, c.y, q[1][2]]), tx([c.xf, c.y, q[2][2]]), tx([q[3][0], c.y, q[3][2]])], phi: p.phi, grupo: cor }); }); return; }
      if (p.id === "N3") { res.estribos.linhas.forEach(function (l) { barras.push({ pontos: l.map(tx), phi: p.phi, grupo: cor }); }); return; }
      p.copias.forEach(function (d) { barras.push({ pontos: p.pontos.map(function (q) { return tx([q[0] + d[0], q[1] + d[1], q[2] + d[2]]); }), phi: p.phi, grupo: cor }); });
    });
    var cargas = [{ x: g.a - mx, y: ger ? g.yBase - 3 : g.h + 2, z: 0, texto: "V = " + fmt(res.Vk, 0) + " kN", dir: [0, ger ? 1 : -1, 0] }];
    if (res.Hk > 0) cargas.push({ x: g.a - mx, y: ger ? g.yBase : g.h + 2, z: 0, texto: "H = " + fmt(res.Hk, 0) + " kN", dir: [1, 0, 0] });
    return { solidos: solidos, barras: barras, solo: null, pressao: null, cargas: cargas, alvoY: ger ? g.hv / 2 : g.h / 2, alturaPeca: (ger ? g.hv : g.h) + 80 };
  }
  function geoConsolo(r) {
    var g = r.geo, t = r.tirante, fp = function (p) { return fmt(p, p % 1 ? 1 : 0); };
    var l = [["Peça", r.tipo === "gerber" ? "dente Gerber" : "consolo"], ["a / d (a/d)", fmt(g.aCalc, 1) + " / " + fmt(g.d, 1) + " cm (" + fmt(r.ad, 2) + ")"], ["Vd / Hd (de cálculo)", fmt(r.Vd, 0) + " / " + fmt(r.Hd, 0) + " kN"],
      ["Tirante", t.n + " pernas Ø" + fp(t.phi) + " (" + Math.round(t.n / 2) + " laços) · precisa de " + fmt(t.As, 2) + " cm²"]];
    if (t.As9062 != null) l.push(["Tirante por norma", "NBR 9062: " + fmt(t.As9062, 2) + " cm² · NBR 6118: " + (t.As6118 == null ? "biela não fecha" : fmt(t.As6118, 2) + " cm²")]);
    if (t.sigma != null) l.push(["Biela no nó do apoio", fmt(t.sigma, 2) + " MPa, a " + fmt(t.teta, 0) + "°"]);
    l.push(["Costura", r.costura.n + " U horizontais Ø" + fp(r.costura.phi) + " em " + fmt(r.costura.faixa, 1) + " cm junto ao tirante (" + fmt(r.costura.As, 2) + " cm²)"], ["Estribos verticais", r.estribos.n + " fechados Ø6,3"]);
    if (r.suspensao) l.push(["Suspensão", r.suspensao.n + " estribos Ø" + fp(r.suspensao.phi) + " nos primeiros " + fmt(r.suspensao.zona, 0) + " cm (" + fmt(r.suspensao.As, 2) + " cm²)"]);
    l.push(["Ancoragem reta do tirante (má aderência)", fmt(t.lb, 0) + " cm"]);
    return l;
  }
  var CONSOLO = {
    id: "consolo", titulo: "Consolo e dente Gerber",
    dados: [
      { k: "tipo", rotulo: "Peça", tipo: "sel", opcoes: [["consolo", "Consolo no pilar"], ["gerber", "Dente Gerber na ponta da viga"]], padrao: "consolo", grupo: "Geometria" },
      { k: "a", rotulo: "Da face até o centro do apoio (a)", un: "cm", tipo: "num", grupo: "Geometria" },
      { k: "b", rotulo: "Largura", un: "cm", tipo: "num", grupo: "Geometria" },
      { k: "h", rotulo: "Altura na face (consolo) ou do dente", un: "cm", tipo: "num", grupo: "Geometria" },
      { k: "he", rotulo: "Altura na ponta", un: "cm", tipo: "num", grupo: "Geometria", se: soConsolo, ajuda: "vazio = metade" },
      { k: "hv", rotulo: "Altura da viga", un: "cm", tipo: "num", grupo: "Geometria", se: soGerber },
      { k: "hp", rotulo: "Lado do pilar na direção do consolo", un: "cm", tipo: "num", padrao: "30", grupo: "Geometria", se: soConsolo },
      { k: "lp", rotulo: "Placa de apoio: comprimento", un: "cm", tipo: "num", grupo: "Apoio" }, { k: "bp", rotulo: "Placa de apoio: largura", un: "cm", tipo: "num", grupo: "Apoio", ajuda: "vazio = a largura" },
      { k: "interface", rotulo: "Se muito curto: como é a ligação", tipo: "sel", opcoes: [["monolitico", "Moldado junto"], ["rugosa", "Junta rugosa"], ["lisa", "Junta lisa"]], padrao: "monolitico", grupo: "Apoio", se: soConsolo },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: FCK, padrao: "30", grupo: "Materiais" },
      { k: "phi", rotulo: "Bitola do tirante", un: "mm", tipo: "sel", opcoes: [["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"]], padrao: "12.5", grupo: "Materiais" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "3", grupo: "Materiais" },
      { k: "gn", rotulo: "Coeficiente γn da ligação", tipo: "num", padrao: "1", grupo: "Materiais", ajuda: "a NBR 9062 pode exigir mais que 1 em ligação de pré-moldado (a conferir)" }
    ],
    cargas: [
      { k: "V", rotulo: "Reação vertical no apoio (característica)", un: "kN", tipo: "num" },
      { k: "H", rotulo: "Força horizontal no apoio (característica)", un: "kN", tipo: "num", ajuda: "vazio = 0,16·V (aparelho de elastômero; confira o seu apoio)" }
    ],
    acoesDados: [{ rotulo: "Usar o pilar selecionado no 3D", fn: usarPilarConsolo }],
    entrada: function (v) { return { tipo: v.tipo === "gerber" ? "gerber" : "consolo", V: num(v.V, 0), H: v.H == null || v.H === "" ? null : num(v.H, 0), a: num(v.a, 0), b: num(v.b, 0), h: num(v.h, 0), he: num(v.he, 0), hv: num(v.hv, 0), hp: num(v.hp, 30), lp: num(v.lp, 0), bp: num(v.bp, 0), "interface": v["interface"] || "monolitico", fck: num(v.fck, 30), phi: num(v.phi, 12.5), cob: num(v.cob, 3), gn: num(v.gn, 1) }; },
    calcular: function (e) { return CC().calcular(e); },
    resumo: function (r) { var l = geoConsolo(r); l.push(["Concreto", fmt(r.quantitativos.concretoM3, 3) + " m³"], ["Aço", fmt(r.quantitativos.acoKg, 1) + " kg"]); return destaques(l); },
    detalhe: function (r) {
      var T = r.detalhe.tabela;
      return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
        T.linhas.map(function (l) { return "<tr><td>" + esc(l.id + " — " + l.nome) + "<small>" + esc(l.aco) + "</small></td><td>" + fmt(l.phi, 1) + "</td><td>" + l.qtd + "</td><td>" + fmt(l.comprimentoCm, 0) + "</td><td>" + fmt(l.kg, 1) + "</td></tr>"; }).join("") +
        '<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + fmt(T.totalKg, 1) + "</b></td></tr></tbody></table>";
    },
    figuras: function (r) { return dep("ConcConsoloDesenho", "./concconsolodesenho.js").figuras(r); },
    cena: cenaConsolo,
    memorial: function (r) {
      var titulo = r.tipo === "gerber" ? "Dente Gerber" : "Consolo curto";
      return { titulo: titulo, tabela: r.detalhe.tabela, secoes: [{ titulo: "Resultados", html: linhasHtml(geoConsolo(r)) }], figuras: CONSOLO.figuras(r),
        quantitativos: [["Concreto", fmt(r.quantitativos.concretoM3, 3) + " m³"], ["Aço (sem perdas)", fmt(r.quantitativos.acoKg, 1) + " kg"]],
        fontes: ["ABNT NBR 9062:2017 e NBR 6118, conferidas pela publicação do CBPE 2025 (abpe.org.br, trabalhoscbpe2025, ID_035).", "NBR 9062:2006, atrito-cisalhamento, como reproduzida em monografia da UNESP (repositorio.unesp.br) — a conferir.", "Texto das normas não lido; itens a conferir estão marcados."] };
    }
  };

  /* ------------------------------------------------------------ CONCRETO PROTENDIDO (viga e faixa de laje) */
  function CPR() { return dep("ConcProtendido", "./concprotendido.js"); }
  var soViga = function (v) { return v.tipo !== "laje"; }, temMesa = function (v) { return v.tipo !== "laje" && (v.forma === "T" || v.forma === "I"); }, temBase = function (v) { return v.tipo !== "laje" && v.forma === "I"; };
  var soPre = function (v) { return !v.sistema || v.sistema === "pre"; }, soPos = function (v) { return v.sistema === "pos" || v.sistema === "engraxada"; };
  function cenaProt(res) {
    var S = res.secao, L = res.L * 100, mx = L / 2, solidos = [], barras = [], W = res.tipo === "laje" ? 100 : S.faixas[S.faixas.length - 1].b;
    S.faixas.forEach(function (f) { var y0 = S.h - f.y1, y1 = S.h - f.y0; solidos.push({ tipo: "perfil", pontos: [[-mx, y0], [mx, y0], [mx, y1], [-mx, y1]], z0: -f.b / 2, z1: f.b / 2, grupo: "concreto" }); });
    var onde = global.ConcProtendido.posicoes(res, res.ycg), i, j;
    for (i = 0; i < onde.cordoalhas.length; i++) {
      var c0 = onde.cordoalhas[i], pts = [];
      for (j = 0; j <= 20; j++) { var x = res.L * j / 20, e = res.sistema === "pre" ? res.ep : res.ep * 4 * x * (res.L - x) / (res.L * res.L); pts.push([x * 100 - mx, S.yb - e + (c0.y - res.ycg), c0.z]); }
      barras.push({ pontos: pts, phi: res.cord === "15.2" ? 15.2 : (res.cord === "9.5" ? 9.5 : 12.7), grupo: "base" });
    }
    function retas(b, y, larg) { if (!b) return; var n = b.n || Math.max(2, Math.floor(larg / b.s)), u = larg - 2 * res.cob - 2, q; for (q = 0; q < n; q++) { var z = n === 1 ? 0 : -u / 2 + u * q / (n - 1); barras.push({ pontos: [[-mx + 3, y, z], [mx - 3, y, z]], phi: b.phi, grupo: "pilar" }); } }
    retas(res.barrasInf, res.cob + 1, W); retas(res.barrasSup, S.h - res.cob - 1, res.tipo === "laje" ? 100 : S.faixas[0].b);
    var es = res.cisalhamento.estribo;
    if (es) { var zz = S.bw / 2 - res.cob, passo = Math.max(es.s, L / 150); for (var xe = 5; xe <= L - 5; xe += passo) barras.push({ pontos: [[xe - mx, res.cob, -zz], [xe - mx, S.h - res.cob, -zz], [xe - mx, S.h - res.cob, zz], [xe - mx, res.cob, zz], [xe - mx, res.cob, -zz]], phi: es.phi, grupo: "pilar" }); }
    return { solidos: solidos, barras: barras, solo: null, pressao: null, cargas: [{ x: 0, y: S.h, z: 0, texto: "g + q" }], alvoY: S.h / 2, alturaPeca: S.h + 80 };
  }
  function linhasProt(r) {
    var f = r.forcas, fx = r.flexao, c = r.cisalhamento, sv = r.servico;
    var l = [["Peça", (r.tipo === "laje" ? "faixa de 1 m de laje, h = " + fmt(r.secao.h, 0) : "viga " + (r.forma === "ret" ? "retangular" : r.forma) + ", h = " + fmt(r.secao.h, 0)) + " cm, vão " + fmt(r.L, 2) + " m"],
      ["Cordoalhas", r.n + " CP-190 RB " + fmt(Number(r.cord), 1) + " (" + fmt(r.Ap, 2) + " cm²)" + (r.automatico ? " — a menor quantidade que passa" : "") + ", centro a " + fmt(r.ycg, 1) + " cm da base"],
      ["Força: no macaco / após as imediatas / final", fmt(f.Pi, 0) + " / " + fmt(f.P0, 0) + " / " + fmt(f.Pinf, 0) + " kN"],
      ["Tensão: estiramento / final", fmt(f.spi, 0) + " / " + fmt(f.sigmaInf, 0) + " MPa"],
      ["Perdas no meio do vão", r.perdas.map(function (p) { return p.nome + " " + fmt(p.pct, 1) + " %"; }).join("; ")],
      ["Alongamento previsto no estiramento", fmt(f.alongamento, 0) + " mm"]];
    r.ato.forEach(function (a) { l.push(["Tensões no ato, " + a.onde + " (topo / base; + é tração)", fmt(a.topo, 2) + " / " + fmt(a.base, 2) + " MPa"]); });
    [["qp", "quase permanente"], ["freq", "frequente"], ["rara", "rara"]].forEach(function (k) { l.push(["Serviço, " + k[1] + " (topo / base; + é tração)", fmt(sv[k[0]].t, 2) + " / " + fmt(sv[k[0]].b, 2) + " MPa"]); });
    l.push(["Momento: de cálculo / resistente", fmt(fx.MSd, 0) + " / " + fmt(fx.MRd, 0) + " kN·m (x/d " + fmt(fx.xd, 2) + ")"]);
    l.push(["Cortante: VSd (a d/2 do apoio) / Vc / VRd2", fmt(c.VSd, 0) + " / " + fmt(c.Vc, 0) + " / " + fmt(c.VRd2, 0) + " kN"]);
    l.push(["Estribos", c.estribo ? "Ø" + fmt(c.estribo.phi, c.estribo.phi % 1 ? 1 : 0) + " c/ " + c.estribo.s + " cm, 2 ramos" : "dispensados na laje (conferir a verificação)"]);
    l.push(["Armadura comum", (r.barrasInf ? "embaixo " + r.barrasInf.texto : "embaixo: nenhuma") + " · " + (r.barrasSup ? "em cima " + r.barrasSup.texto : "em cima: nenhuma")]);
    l.push(["Flecha na protensão / final", [r.flecha.inicial, r.flecha.final].map(function (v) { return (v < 0 ? "contraflecha " : "flecha ") + fmt(Math.abs(v), 1) + " cm"; }).join(" / ")]);
    return l;
  }
  /* um ponto por linha: com um ponto por coluna a tabela saía da tela do celular */
  function tabelaCabo(r) {
    return '<table class="nc-tab"><thead><tr><th>x (m)</th><th>Altura do cabo (cm)</th></tr></thead><tbody>' + r.tracado.map(function (p) { return "<tr><td>" + fmt(p.x, 2) + "</td><td>" + fmt(p.y, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
  }
  var PROTENDIDO = {
    id: "protendido", titulo: "Viga e laje protendidas",
    dados: [
      { k: "tipo", rotulo: "Peça", tipo: "sel", opcoes: [["viga", "Viga biapoiada"], ["laje", "Faixa de 1 m de laje biapoiada"]], padrao: "viga", grupo: "Peça", ajuda: "só biapoiada: não faz viga contínua, laje lisa, punção nem fretagem das ancoragens" },
      { k: "sistema", rotulo: "Protensão", tipo: "sel", opcoes: [["pre", "Pré-tração (pista)"], ["pos", "Pós-tração com aderência"], ["engraxada", "Cordoalha engraxada"]], padrao: "pre", grupo: "Peça" },
      { k: "L", rotulo: "Vão", un: "m", tipo: "num", grupo: "Peça" },
      { k: "forma", rotulo: "Seção", tipo: "sel", opcoes: [["ret", "Retangular"], ["T", "T"], ["I", "I"]], padrao: "ret", grupo: "Seção", se: soViga },
      { k: "bw", rotulo: "Largura da alma", un: "cm", tipo: "num", grupo: "Seção", se: soViga },
      { k: "h", rotulo: "Altura total (ou espessura da laje)", un: "cm", tipo: "num", grupo: "Seção" },
      { k: "bf", rotulo: "Largura da mesa de cima", un: "cm", tipo: "num", grupo: "Seção", se: temMesa }, { k: "hf", rotulo: "Espessura da mesa de cima", un: "cm", tipo: "num", grupo: "Seção", se: temMesa },
      { k: "bi", rotulo: "Largura da mesa de baixo", un: "cm", tipo: "num", grupo: "Seção", se: temBase }, { k: "hi", rotulo: "Espessura da mesa de baixo", un: "cm", tipo: "num", grupo: "Seção", se: temBase },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: FCK, padrao: "40", grupo: "Concreto" },
      { k: "fckj", rotulo: "Resistência no dia da protensão (fckj)", un: "MPa", tipo: "num", grupo: "Concreto", ajuda: "vazio = 75 % do fck" },
      { k: "aE", rotulo: "Brita", tipo: "sel", opcoes: [["1.2", "Basalto ou diabásio"], ["1", "Granito ou gnaisse"], ["0.9", "Calcário"], ["0.7", "Arenito"]], padrao: "1", grupo: "Concreto" },
      { k: "caa", rotulo: "Agressividade do ambiente", tipo: "sel", opcoes: [["1", "I (rural)"], ["2", "II (urbano)"], ["3", "III (marinho, industrial)"], ["4", "IV"]], padrao: "2", grupo: "Concreto" },
      { k: "prefab", rotulo: "Peça de fábrica (γc 1,3)", tipo: "sel", opcoes: [["nao", "Não"], ["sim", "Sim"]], padrao: "nao", grupo: "Concreto" },
      { k: "cord", rotulo: "Cordoalha CP-190 RB", tipo: "sel", opcoes: [["9.5", "9,5 mm"], ["12.7", "12,7 mm"], ["15.2", "15,2 mm"]], padrao: "12.7", grupo: "Protensão" },
      { k: "n", rotulo: "Número de cordoalhas", tipo: "num", grupo: "Protensão", ajuda: "vazio = o app acha o menor que passa" },
      { k: "ycg", rotulo: "Centro da armadura à base, no meio", un: "cm", tipo: "num", grupo: "Protensão", ajuda: "vazio = o app escolhe" },
      { k: "ncabos", rotulo: "Número de cabos (bainhas)", tipo: "num", grupo: "Protensão", se: function (v) { return v.sistema === "pos"; }, ajuda: "vazio = 2" },
      { k: "bainha", rotulo: "Diâmetro externo da bainha", un: "cm", tipo: "num", padrao: "7", grupo: "Protensão", se: function (v) { return v.sistema === "pos"; }, ajuda: "pelo catálogo da ancoragem" },
      { k: "ancoras", rotulo: "Estiramento", tipo: "sel", opcoes: [["1", "Por uma ponta"], ["2", "Pelas duas pontas"]], padrao: "1", grupo: "Protensão", se: soPos },
      { k: "escorr", rotulo: "Escorregamento na ancoragem", un: "mm", tipo: "num", padrao: "6", grupo: "Protensão", ajuda: "a fonte dá de 4 a 10 mm" },
      { k: "pista", rotulo: "Comprimento da pista", un: "m", tipo: "num", grupo: "Protensão", se: soPre, ajuda: "vazio = 50 m" },
      { k: "horas", rotulo: "Do estiramento à liberação", un: "h", tipo: "num", padrao: "24", grupo: "Protensão", se: soPre },
      { k: "t0", rotulo: "Idade do concreto na protensão", un: "dias", tipo: "num", grupo: "Ambiente", ajuda: "vazio = 5 (pré) ou 7 (pós)" },
      { k: "umid", rotulo: "Umidade média do ambiente", un: "%", tipo: "num", padrao: "75", grupo: "Ambiente" },
      { k: "As", rotulo: "Armadura comum embaixo", un: "cm²", tipo: "num", grupo: "Armadura comum", ajuda: "vazio = o app calcula" },
      { k: "AsSup", rotulo: "Armadura comum em cima", un: "cm²", tipo: "num", grupo: "Armadura comum", ajuda: "vazio = o app calcula" }
    ],
    cargas: [
      { k: "g2", rotulo: "Permanente além do peso próprio", un: "kN/m (laje: kN/m²)", tipo: "num" },
      { k: "q", rotulo: "Acidental", un: "kN/m (laje: kN/m²)", tipo: "num" },
      { k: "uso", rotulo: "Uso", tipo: "sel", opcoes: [["res", "Residencial"], ["com", "Comercial, escritório, escola"], ["dep", "Biblioteca, depósito, oficina"]], padrao: "res" }
    ],
    entrada: function (v) {
      var e = {}; PROTENDIDO.dados.concat(PROTENDIDO.cargas).forEach(function (c) { e[c.k] = v[c.k] == null ? "" : v[c.k]; });
      /* campo escondido não pode valer: a mesa de um T antigo não entra numa seção retangular */
      PROTENDIDO.dados.forEach(function (c) { if (c.se && !c.se(v)) e[c.k] = ""; });
      return e;
    },
    calcular: function (e) { return CPR().calcular(e); },
    resumo: function (r) { var l = linhasProt(r); l.push(["Concreto", fmt(r.quantitativos.concretoM3, 2) + " m³"], ["Cordoalha", fmt(r.quantitativos.cordoalhaM, 1) + " m (" + fmt(r.quantitativos.cordoalhaKg, 1) + " kg)"]); return linhasHtml(l); },
    detalhe: function (r) { return "<h4>Traçado do cabo (altura do centro, da face de baixo)</h4>" + tabelaCabo(r); },
    figuras: function (r) { return dep("ConcProtendidoDesenho", "./concprotendidodesenho.js").figuras(r); },
    cena: cenaProt,
    memorial: function (r) {
      return { titulo: r.tipo === "laje" ? "Laje protendida" : "Viga protendida", secoes: [{ titulo: "Resultados", html: linhasHtml(linhasProt(r)) }, { titulo: "Traçado do cabo", html: tabelaCabo(r) }], figuras: PROTENDIDO.figuras(r),
        quantitativos: [["Concreto", fmt(r.quantitativos.concretoM3, 2) + " m³"], ["Cordoalha", fmt(r.quantitativos.cordoalhaM, 1) + " m, " + fmt(r.quantitativos.cordoalhaKg, 1) + " kg"]],
        fontes: ["P. S. Bastos, Fundamentos do Concreto Protendido, UNESP Bauru (wwwp.feb.unesp.br/pbastos), que reproduz a ABNT NBR 6118.", "Texto da norma não lido; itens a conferir estão marcados."] };
    }
  };

  function abrir(f) {
    if (!liberada()) { try { global.BimShell.status("A disciplina Estrutura não está liberada nesta licença."); } catch (e) { /* sem barra */ } return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(f) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("estrutura", "Estrutura", "Concreto especial", [
      { id: "conc-puncao", rotulo: "Punção", icone: "calculadora", grande: true, dica: "Punção em laje lisa ou cogumelo: pilar interno, de borda e de canto, com momento, armadura de conectores ou estribos, colapso progressivo, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["conc-puncao"] = function () { abrir(PUNCAO); return true; };
    R.acrescentar("estrutura", "Estrutura", "Concreto especial", [
      { id: "conc-escada", rotulo: "Escada", icone: "niveis", grande: true, dica: "Escada de concreto: laje armada no comprimento (com patamares), na largura ou degraus em balanço. Flexão, cortante, flecha, barras, 3D e memorial. Usa a escada desenhada no 3D." }]);
    reg["conc-escada"] = function () { abrir(ESCADA); return true; };
    R.acrescentar("estrutura", "Estrutura", "Concreto especial", [
      { id: "conc-reservatorio", rotulo: "Reservatório", icone: "calculadora", grande: true, dica: "Reservatório retangular elevado, apoiado ou enterrado: paredes, fundo e tampa por elementos finitos, empuxo de água e terra, flutuação, fissuração, barras por face, 3D e memorial." }]);
    reg["conc-reservatorio"] = function () { abrir(RESERVATORIO); return true; };
    R.acrescentar("estrutura", "Estrutura", "Concreto especial", [
      { id: "conc-gamaz", rotulo: "Gama-Z", icone: "calculadora", grande: true, dica: "Estabilidade global pelo γz: puxa do cálculo da estrutura ou calcula por pavimento, classifica nós fixos ou móveis e dá o multiplicador das forças horizontais." }]);
    reg["conc-gamaz"] = function () { abrir(GAMAZ); return true; };
    R.acrescentar("estrutura", "Estrutura", "Concreto especial", [
      { id: "conc-consolo", rotulo: "Consolo", icone: "calculadora", grande: true, dica: "Consolo curto e dente Gerber: tirante, biela, costura, estribos e suspensão, barras em 3D, elevação, planta e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["conc-consolo"] = function () { abrir(CONSOLO); return true; };
    R.acrescentar("estrutura", "Estrutura", "Concreto especial", [
      { id: "conc-protendido", rotulo: "Protendido", icone: "calculadora", grande: true, dica: "Viga e faixa de laje protendidas, só biapoiadas (pré, pós e cordoalha engraxada): perdas, tensões, momento e cortante, traçado do cabo, 3D e memorial. Não faz viga contínua, laje lisa nem fretagem. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["conc-protendido"] = function () { abrir(PROTENDIDO); return true; };
    if (global.ConcFerrosUI) global.ConcFerrosUI.registrar(reg);
    return true;
  }

  var ConcEspUI = { PROTENDIDO: PROTENDIDO, cenaProt: cenaProt, CONSOLO: CONSOLO, cenaConsolo: cenaConsolo, PUNCAO: PUNCAO, ESCADA: ESCADA, RESERVATORIO: RESERVATORIO, GAMAZ: GAMAZ, cenaGz: cenaGz, cenaReserv: cenaReserv, cenaPuncao: cenaPuncao, cenaEscada: cenaEscada, registrar: registrar, abrir: abrir };
  global.ConcEspUI = ConcEspUI;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcEspUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
