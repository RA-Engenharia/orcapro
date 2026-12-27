/* =====================================================================
 * ligavulsaui.js — a LIGAÇÃO PARAFUSADA AVULSA na janela única do NATIV (js/nativcalcui.js). Só fiação: campos, 3D,
 * vistas, detalhe das chapas e memorial. A conta e as peças vêm do js/ligavulsa.js (motores da casa).
 *   LigAvulsaUI.abrir() · LigAvulsaUI.cena(res) · LigAvulsaUI.figuras(res) · LigAvulsaUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function LA() { return dep("LigAvulsa", "./ligavulsa.js"); }
  function BM() { return dep("BimMetal", "./metalpeca.js"); }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function perfis() { var P = dep("PerfisAco", "./perfisaco.js"), o = []; if (P) ["W", "GERDAU"].forEach(function (s) { (P.listar(s) || []).forEach(function (n) { if (/^W|^HP/.test(n)) o.push([n, n]); }); }); return o; }
  function acos() {
    var M = dep("AcoMateriais", "./acomateriais.js"), o = [];
    if (M) M.ACOS.forEach(function (a) { if (a.tipo === "perfil") o.push([a.id, a.id + " (fy " + a.fy + " MPa)"]); });
    return o;
  }
  function tipos() { var o = [["auto", "Automática (a 1ª sugerida)"]]; var L = LA(); if (L) o = o.concat(L.tipologias()); return o; }

  var DADOS = [
    { k: "sit", rotulo: "Encontro", tipo: "sel", opcoes: [["vp-mesa", "Viga na mesa do pilar"], ["vp-alma", "Viga na alma do pilar"], ["vv", "Viga apoiada em viga"], ["emenda", "Emenda de viga"]], padrao: "vp-mesa", grupo: "Ligação" },
    { k: "viga", rotulo: "Perfil da viga", tipo: "sel", opcoes: perfis, padrao: "W310X38.7", grupo: "Ligação" },
    { k: "apoio", rotulo: "Perfil do apoio (pilar ou viga)", tipo: "sel", opcoes: perfis, padrao: "W200X35.9", grupo: "Ligação", ajuda: "Na emenda, não é usado." },
    { k: "aco", rotulo: "Aço dos perfis", tipo: "sel", opcoes: acos, padrao: "ASTM A572 Gr.50", grupo: "Ligação" },
    { k: "rigido", rotulo: "Nó", tipo: "sel", opcoes: [["nao", "Rotulado (só força)"], ["sim", "Rígido (passa momento)"]], padrao: "nao", grupo: "Ligação" },
    { k: "tipologia", rotulo: "Tipo de ligação", tipo: "sel", opcoes: tipos, padrao: "auto", grupo: "Ligação" },
    { k: "campo", rotulo: "Na obra", tipo: "sel", opcoes: [["sim", "Só parafusada (solda só na fábrica)"], ["nao", "Aceita solda na obra"]], padrao: "sim", grupo: "Ligação" },
    { k: "topo", rotulo: "Pilar", tipo: "sel", opcoes: [["continua", "Continua acima da viga"], ["termina", "Termina na viga"]], padrao: "continua", grupo: "Geometria" },
    { k: "topos", rotulo: "Viga em viga: topos", tipo: "sel", opcoes: [["alinhados", "Alinhados (com recorte)"], ["baixa", "Secundária mais baixa"]], padrao: "alinhados", grupo: "Geometria" },
    { k: "desnivel", rotulo: "Desnível da secundária", un: "mm", tipo: "num", padrao: "100", grupo: "Geometria" }
  ];
  var CARGAS = [
    { k: "V", rotulo: "Força cortante de cálculo", un: "kN", tipo: "num", padrao: "80", grupo: "Esforços na ligação (combinação última)" },
    { k: "M", rotulo: "Momento de cálculo", un: "kN·m", tipo: "num", padrao: "0", grupo: "Esforços na ligação (combinação última)" },
    { k: "N", rotulo: "Força axial de cálculo (tração +)", un: "kN", tipo: "num", padrao: "0", grupo: "Esforços na ligação (combinação última)" }
  ];

  /* ---------------------------------------------------------------- sólidos das peças (os mesmos do BIM) */
  function solidosDe(D) {
    var M = BM(), out = [];
    function junta(c, classe) { M.solidos(c).forEach(function (s) { if (s.poli && s.poli.length >= 3) out.push({ s: s, classe: classe }); }); }
    (D.membros || []).forEach(function (c) { junta(c, "membro"); });
    if (D.geo) { (D.geo.pecas || []).forEach(function (c) { junta(c, "ligacao"); }); (D.geo.parafusos || []).forEach(function (c) { junta(c, "parafuso"); }); }
    return out;
  }
  /* centro do desenho: a média dos parafusos (o nó) */
  function centro(D) {
    var p = (D.geo && D.geo.parafusos) || [], c = [0, 0, 0];
    if (!p.length) return [1.2, 4, 0];
    p.forEach(function (b) { c[0] += b.cx; c[1] += b.cy; c[2] += b.cz; });
    return [c[0] / p.length, c[1] / p.length, c[2] / p.length];
  }
  var COR = { membro: "#8a949e", ligacao: "#d97a1e", parafuso: "#27303a" };
  function cena(res) {
    var D = res && res.dados; if (!D) return null;
    var c0 = centro(D), solidos = solidosDe(D).map(function (x) {
      return { tipo: "malha3", poli: x.s.poli, furos: x.s.furos, z0: x.s.z0, z1: x.s.z1, ponto: x.s.ponto, off: c0, cor: x.s.detalhe ? "#4a545f" : COR[x.classe], grupo: "solo" };
    });
    var o = D.entrada, cargas = [], rot = [];
    if (o.V > 0) cargas.push({ x: 35, y: 30, z: 0, dir: [0, -1, 0], texto: "V = " + br(o.V, 0) + " kN" });
    /* tração: a seta sai da ponta da viga; compressão: empurra a ponta para o nó */
    if (o.N) cargas.push({ x: o.N > 0 ? 165 : 122, y: 0, z: 0, dir: [o.N > 0 ? 1 : -1, 0, 0], texto: "N = " + br(o.N, 0) + " kN" });
    if (o.M > 0) rot.push({ x: 45, y: -35, z: 0, texto: "M = " + br(o.M, 0) + " kN·m" });
    return { barras: [], solidos: solidos, cargas: cargas, rotulos: rot };
  }

  /* ---------------------------------------------------------------- vistas em arame (mm) */
  function vista(D, eixos, titulo) {
    var lista = solidosDe(D), c0 = centro(D), i = eixos[0], j = eixos[1], sj = eixos[2] || 1, segs = [], mn = [1e9, 1e9], mx = [-1e9, -1e9];
    function P(s, a, b, z) { var w = s.ponto(a, b, z), u = (w[i] - c0[i]) * 1000, v = (w[j] - c0[j]) * 1000 * sj; return [u, v]; }
    function seg(p, q, cls, h) { segs.push([p, q, cls, h]); }
    function laco(s, pts, z, cls) { for (var k = 0; k < pts.length; k++) seg(P(s, pts[k][0], pts[k][1], z), P(s, pts[(k + 1) % pts.length][0], pts[(k + 1) % pts.length][1], z), cls); }
    function canto(pts, k) {
      var a = pts[(k + pts.length - 1) % pts.length], b = pts[k], c = pts[(k + 1) % pts.length];
      var x = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]); x = Math.abs(Math.atan2(Math.sin(x), Math.cos(x))); return x > 0.45;
    }
    lista.forEach(function (x) {
      var s = x.s; if (s.detalhe) return;
      laco(s, s.poli, s.z0, x.classe); laco(s, s.poli, s.z1, x.classe);
      s.poli.forEach(function (p, k) { if (canto(s.poli, k)) seg(P(s, p[0], p[1], s.z0), P(s, p[0], p[1], s.z1), x.classe); });
      if (x.classe === "ligacao") (s.furos || []).forEach(function (f) { laco(s, f, s.z0, "furo"); });
    });
    segs.forEach(function (g) { [g[0], g[1]].forEach(function (p) { if (g[2] !== "membro") { mn[0] = Math.min(mn[0], p[0]); mn[1] = Math.min(mn[1], p[1]); mx[0] = Math.max(mx[0], p[0]); mx[1] = Math.max(mx[1], p[1]); } }); });
    if (mn[0] > mx[0]) { mn = [-300, -300]; mx = [300, 300]; }
    /* janela em volta do nó: as peças longas são cortadas */
    var folga = 0.9 * Math.max(mx[0] - mn[0], mx[1] - mn[1], 200);
    mn = [mn[0] - folga, mn[1] - folga]; mx = [mx[0] + folga, mx[1] + folga];
    var W = mx[0] - mn[0], H = mx[1] - mn[1], esc2 = 560 / Math.max(W, H * 1.25), w = W * esc2, h = H * esc2;
    var X = function (u) { return ((u - mn[0]) * esc2).toFixed(1); }, Y = function (v) { return ((mx[1] - v) * esc2 + 24).toFixed(1); };
    var est = { membro: ["#4b5563", 1], ligacao: ["#b45309", 1.6], parafuso: ["#111827", 1], furo: ["#111827", 0.8] };
    var id = "c" + titulo.length + Math.round(w);
    var svg = '<svg viewBox="0 0 ' + Math.round(w) + " " + Math.round(h + 30) + '" style="max-width:560px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    svg += '<defs><clipPath id="' + id + '"><rect x="0" y="24" width="' + Math.round(w) + '" height="' + Math.round(h) + '"/></clipPath></defs><g clip-path="url(#' + id + ')" fill="none">';
    ["membro", "ligacao", "parafuso", "furo"].forEach(function (cls) {
      var d = "";
      segs.forEach(function (g) { if (g[2] === cls) d += "M" + X(g[0][0]) + " " + Y(g[0][1]) + "L" + X(g[1][0]) + " " + Y(g[1][1]); });
      if (d) svg += '<path d="' + d + '" stroke="' + est[cls][0] + '" stroke-width="' + est[cls][1] + '"/>';
    });
    return svg + '</g><text x="4" y="14" font-size="12" fill="#222">' + esc(titulo) + "</text></svg>";
  }

  /* detalhe de cada chapa: contorno, furos e cotas (mm) */
  function chapaSvg(c, n) {
    var m = c.metal, pts = m.contorno.map(function (p) { return Array.isArray(p) ? p : [p.u, p.v]; });
    var us = pts.map(function (p) { return p[0] * 1000; }), vs = pts.map(function (p) { return p[1] * 1000; });
    var u0 = Math.min.apply(null, us), u1 = Math.max.apply(null, us), v0 = Math.min.apply(null, vs), v1 = Math.max.apply(null, vs);
    var L = u1 - u0, B = v1 - v0, k = Math.min(260 / L, 300 / B), W = 420, mx = 90, my = 40, H = B * k + my + 70;
    var X = function (u) { return (mx + (u - u0) * k).toFixed(1); }, Y = function (v) { return (my + (v1 - v) * k).toFixed(1); };
    var h = '<svg viewBox="0 0 ' + W + " " + Math.round(H) + '" style="max-width:420px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
    h += '<polygon points="' + pts.map(function (p) { return X(p[0] * 1000) + "," + Y(p[1] * 1000); }).join(" ") + '" fill="#f6e7d4" stroke="#222"/>';
    function txt(x, y, t, anc, gira) { return '<text x="' + x + '" y="' + y + '" font-size="11" fill="#222"' + (anc ? ' text-anchor="' + anc + '"' : "") + (gira ? ' transform="rotate(-90 ' + x + " " + y + ')"' : "") + ">" + esc(t) + "</text>"; }
    function linha(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#555" stroke-width="0.8"/>'; }
    var fu = {}, fv = {}, d = null;
    (m.furos || []).forEach(function (f) {
      var u = f.u * 1000, v = f.v * 1000; d = f.d; fu[Math.round(u)] = u; fv[Math.round(v)] = v;
      h += '<circle cx="' + X(u) + '" cy="' + Y(v) + '" r="' + Math.max(2, f.d / 2 * k).toFixed(1) + '" fill="#fff" stroke="#222"/>';
    });
    function cadeia(vals, ini, fim) { var l = [ini].concat(Object.keys(vals).map(function (x) { return vals[x]; }).sort(function (a, b) { return a - b; })); l.push(fim); return l; }
    /* cota em cadeia: horizontal embaixo, vertical à esquerda */
    var cu = cadeia(fu, u0, u1), cv = cadeia(fv, v0, v1), yb = my + B * k + 14, xl = mx - 14, i;
    h += linha(X(u0), yb, X(u1), yb) + linha(xl, Y(v0), xl, Y(v1));
    for (i = 0; i < cu.length; i++) h += linha(X(cu[i]), yb - 4, X(cu[i]), yb + 4);
    for (i = 0; i < cv.length; i++) h += linha(xl - 4, Y(cv[i]), xl + 4, Y(cv[i]));
    for (i = 1; i < cu.length; i++) h += txt(((+X(cu[i]) + +X(cu[i - 1])) / 2).toFixed(1), yb + 14, br(cu[i] - cu[i - 1], 0), "middle");
    for (i = 1; i < cv.length; i++) h += txt(xl - 6, ((+Y(cv[i]) + +Y(cv[i - 1])) / 2).toFixed(1), br(cv[i] - cv[i - 1], 0), "middle", true);
    h += txt((mx + L * k / 2).toFixed(1), yb + 30, "total " + br(L, 0), "middle") + txt(20, (my + B * k / 2).toFixed(1), "total " + br(B, 0), "middle", true);
    h += txt(4, 14, "Chapa " + n + " — " + (m.papel || "chapa") + " · t = " + br(m.t * 1000, 1) + " mm · " + m.aco);
    h += txt(4, 28, ((m.furos || []).length ? m.furos.length + " furos Ø " + br(d || 0, 1) + " mm (cotas em mm)" : "sem furos (cotas em mm)"));
    return h + "</svg>";
  }
  function chapas(D) { return ((D.geo && D.geo.pecas) || []).filter(function (p) { return p.metal.kind === "chapa" && p.metal.contorno; }); }
  function figuras(res) {
    var D = res.dados, f = [];
    if (!D.geo) return f;
    f.push({ titulo: "Elevação da ligação", svg: vista(D, [0, 1], "Elevação") });
    f.push({ titulo: "Vista lateral", svg: vista(D, [2, 1], "Vista lateral") });
    f.push({ titulo: "Planta", svg: vista(D, [0, 2, -1], "Planta") });
    chapas(D).forEach(function (c, i) { f.push({ titulo: "Detalhe da chapa " + (i + 1), svg: chapaSvg(c, i + 1) }); });
    return f;
  }

  function parafusos(D) {
    var por = {};
    ((D.geo && D.geo.parafusos) || []).forEach(function (b) { var m = b.metal, k = m.id + " · " + (m.classe || "") + " · " + br(m.Lmm, 0) + " mm"; por[k] = (por[k] || 0) + 1; });
    return Object.keys(por).map(function (k) { return ["Parafuso " + k, por[k] + " un (com porca e arruela)"]; });
  }
  function quantidades(D) {
    var l = parafusos(D), massa = 0;
    ((D.geo && D.geo.pecas) || []).forEach(function (p) {
      var m = p.metal; massa += p.massa || 0;
      if (m.kind === "chapa") l.push([(m.papel || "Chapa") + " t = " + br(m.t * 1000, 1) + " mm (" + m.aco + ")", br(p.massa, 2) + " kg"]);
      else l.push([(m.papel || "Peça") + " " + ((m.perfil && m.perfil.cat) || "") + " · " + br(m.L * 1000, 0) + " mm", br(p.massa, 2) + " kg"]);
    });
    if (l.length) l.push(["Aço das chapas e cantoneiras", br(massa, 1) + " kg"]);
    return l;
  }
  function tabela2(linhas) { return '<table class="nc-tab"><tbody>' + linhas.map(function (l) { return "<tr><td>" + esc(l[0]) + "</td><td>" + esc(l[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
  function tabelaOpcoes(D) {
    return '<table class="nc-tab"><thead><tr><th>Tipo de ligação</th><th>Resultado</th><th>Uso</th></tr></thead><tbody>' + D.opcoes.map(function (o) {
      return "<tr><td>" + (o.escolhida ? "<b>" : "") + esc(o.nome) + (o.escolhida ? " (mostrada)</b>" : "") + "</td><td>" + (o.semAxial ? "sem conta com força axial" : o.passa ? "passa" : "não passa") + "</td><td>" + (o.razao != null && isFinite(o.razao) ? br(o.razao * 100, 0) + " %" : "-") + "</td></tr>";
    }).join("") + "</tbody></table>";
  }
  function detalhe(res) {
    var D = res.dados;
    var h = "<h4>Parafusos, chapas e cantoneiras</h4>" + tabela2(quantidades(D)) + "<h4>Outras tipologias para este encontro</h4>" + tabelaOpcoes(D);
    if (D.conferencia.length) h += "<h4>Avisos de distância (NBR 8800)</h4><ul>" + D.conferencia.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
    return h;
  }
  function destaques(res) {
    var D = res.dados, n = D.geo ? D.geo.parafusos.length : 0;
    var d = [["Tipo", D.nome], ["Uso", D.razao != null && isFinite(D.razao) ? br(D.razao * 100, 0) + " %" : "-"], ["Parafusos", String(n)]];
    return '<div class="nc-destaques">' + d.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>";
  }
  function legenda() {
    return '<div class="nc-legenda"><span><i style="width:12px;background:' + COR.membro + '"></i> perfis</span><span><i style="width:12px;background:' + COR.ligacao + '"></i> chapas e cantoneiras da ligação</span><span><i style="width:12px;background:' + COR.parafuso + ';box-shadow:0 0 0 1px #8a949e"></i> parafusos</span></div><p class="nc-vazio">As mesmas peças que o Aplicar coloca no modelo, com furos, porcas e arruelas.</p>';
  }
  function memorial(res) {
    var D = res.dados, o = D.entrada;
    return { titulo: "Ligação parafusada — " + D.nome, figuras: figuras(res), tituloQuantidades: "Parafusos, chapas e cantoneiras",
      secoes: [{ titulo: "Tipologias avaliadas", html: tabelaOpcoes(D).replace('class="nc-tab"', 'class="t"') }],
      quantitativos: quantidades(D),
      fontes: ["ABNT NBR 8800:2008 (parafusos, chapas, distâncias) e prática corrente onde indicado em cada verificação.", "Os itens sem verificação aparecem como pendência."] };
  }

  var LIG = {
    id: "lig-avulsa", titulo: "Ligação parafusada", chave: "raerp:metalica:",
    dados: DADOS, cargas: CARGAS,
    entrada: function (v) { var e = {}; for (var k in v) e[k] = v[k]; return e; },
    calcular: function (e) { return LA().calcular(e); },
    resumo: destaques, detalhe: detalhe,
    cena: cena, legenda3d: legenda,
    opcoes3d: [["cargas", "Esforços", true]],
    figuras: figuras, memorial: memorial,
    docsTexto: "Memorial com verificações, vistas, detalhe cotado de cada chapa, parafusos e tipologias avaliadas."
  };

  function liberada() { try { var Di = global.BimDisciplinas; return !(Di && typeof Di.trancada === "function" && Di.trancada("metalica")); } catch (e) { return true; } }
  function abrir() {
    if (!liberada()) { try { global.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (e) { /* sem barra */ } return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(LIG) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
      { id: "met-lig-avulsa", rotulo: "Ligação parafusada", icone: "link", grande: true, dica: "Dimensiona e detalha uma ligação parafusada sem precisar do modelo: escolha os perfis e os esforços. 3D, vistas, chapas cotadas e memorial." }]);
    reg["met-lig-avulsa"] = function () { abrir(); return true; };
    return true;
  }

  var LigAvulsaUI = { LIG: LIG, abrir: abrir, cena: cena, figuras: figuras, chapaSvg: chapaSvg, registrar: registrar };
  global.LigAvulsaUI = LigAvulsaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = LigAvulsaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
