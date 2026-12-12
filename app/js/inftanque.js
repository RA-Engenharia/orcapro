/* =====================================================================
 * inftanque.js - TANQUE ESCAVADO / LAGO (piscicultura) (NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.                     global InfTanque
 *
 * REAPROVEITA (nao cria motor novo de terreno, terraplenagem ou agua):
 *   - BimTerreno (cota, plano do triangulo, cortarSemiplano, momentos, curvas): a mesma triangulacao e o MESMO principio de volume exato da INF-2
 *     (js/infterraplenagem.js): d = plano do terreno - plano do projeto e LINEAR no triangulo, entao  integral d dA = area x d(centroide)  e exata; sem grade.
 *   - InfTerraplenagem.PADROES.fh e a mesma regra de compensacao  corte - Fh x aterro  (Fh entra como dado informado; sem ele, pendencia).
 *   - InfDrenDet (vertedor retangular HEC-22 eq. 10.32 e orificio eq. 10.23) para o extravasor; InfDren.vazaoDaBacia (racional ou SCS) para o pico da bacia.
 *   - InfAgua (INF-H1, aguas rasas) para a chuva sobre a superficie JA ESCAVADA: o tanque vira uma depressao do terreno, com o extravasor como sumidouro qfn(h).
 *
 * GEOMETRIA (decisao do programa, declarada no memorial):
 *   O CONTORNO desenhado e a BASE DO TALUDE INTERNO (o contorno do FUNDO). Precisa ser CONVEXO (retangulo girado ou poligono convexo).
 *   FUNDO = plano inclinado: cota do ponto mais fundo (dreno/monge) e declividade para o dreno na direcao informada. zf(p) = cotaFundo + decl x (s0 - p.u).
 *   TALUDE INTERNO por aresta i: plano y_i = zf + d_i / mi  (d_i = distancia horizontal para fora da aresta i). A CUBA e B(x,z) = max(zf, y_1..y_n): convexa;
 *   os cantos sao a interseccao dos planos (quina), nao cones. Com fundo plano e retangulo, B e exatamente o tronco de piramide.
 *   CRISTA em Zc = NA operacional + borda livre. Poligono interno da crista C = { y_i <= Zc }; poligono externo Cout = C deslocado de `crista` (largura).
 *   TALUDE EXTERNO por aresta j de Cout: D'(p) = Zc - max(0, d'_j) / me (tambem em planos; cantos em quina).
 *   SUPERFICIE DE PROJETO = min( B, max(T, D') ):  dentro da cuba vale B (corte onde T > B, aterro onde T < B); fora, o dique so existe onde D' > T e o terreno
 *   que passa acima do talude da cuba e cortado por ele (o talude interno continua subindo ate o terreno).
 *   CORTE = integral max(0, T - B);  ATERRO = integral max(0, min(B, D') - T). Cada celula de plano e recortada por semiplanos (exato, sem amostragem).
 *   AGUA: no nivel h a lamina e {B <= h}: poligono por semiplanos; V(h) = integral (h - B) por celulas. Curva cota x area x volume exata.
 *
 * CRITERIOS (talude, crista, borda livre, declividade do fundo...) NAO tem valor padrao: sem o campo, o motor devolve "pendente: informe o criterio e a fonte".
 * As FAIXAS lidas dos manuais da Embrapa ficam em CRITERIOS_EMBRAPA (so a tela as oferece, quando o usuario clica; documento e pagina impressa em cada uma).
 * Coordenadas: planta (x, z), cota y (a mesma convencao de BimTerreno). Sentido da direcao do fundo: graus a partir de +x para +z.
 * Teste: node tools/test-inftanque.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function ITP() { return dep("InfTerraplenagem", "./infterraplenagem.js"); }
  function DET() { return dep("InfDrenDet", "./infdrendet.js"); }
  function DREN() { return dep("InfDren", "./infdren.js"); }
  function TAB() { return dep("InfDrenTabelas", "./infdrentabelas.js"); }
  function AGUA() { return dep("InfAgua", "./infagua.js"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  var EPS = 1e-9, G = 9.80665;

  /* ---------------------------------------------------------------- FONTES (lidas no original; pagina IMPRESSA)
   * [EMB-2015] Lima, A.F. et al., "Manual de piscicultura familiar em viveiros escavados", Embrapa Pesca e Aquicultura, Brasilia, DF, 2015, cap. 1, p. 17-22.
   *            https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1038462/1/manual-piscicultura-familiar-viveiros-escavados-2015.pdf  (lido em 05/12/2026)
   * [EMB-2013] Rezende, F.P. e Bergamin, G.T., cap. 4 "Implantacao de piscicultura em viveiros escavados e tanques-rede", in "Piscicultura de agua doce - Multiplicando conhecimentos", Embrapa, p. 112-131.
   *            https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1083511/1/cap.4.pdf  (lido em 05/12/2026; conferido de novo no mesmo dia no texto extraido do PDF e a Tabela 3 tambem no render da pagina 124; ela e "adaptado de Proenca e Bittencourt (1994)"; trechos literais e links no memorial, secao 3)
   * O QUE NAO TEM NUMERO EM NENHUMA DAS DUAS: borda livre fora da Tabela 3 (o manual de 2015 so a DEFINE, p. 22), dimensionamento do extravasor (o cap. 4 diz so que, em viveiros ou acudes de grande
   * porte, deve haver vertedouro capaz de escoar o excedente das chuvas, p. 129), tempo de esvaziamento, evaporacao e permeabilidade. Esses ficam PENDENTES. */
  var DOC_2015 = "Embrapa, Manual de piscicultura familiar em viveiros escavados (Lima et al., 2015)";
  var DOC_2013 = "Embrapa, Piscicultura de agua doce - Multiplicando conhecimentos, cap. 4 (Rezende e Bergamin, 2013)";
  var CRITERIOS_EMBRAPA = {
    declFundo2015: { min: 0.005, max: 0.02, un: "m/m", doc: DOC_2015, pagina: "17", nota: "Figura 3: declividade D de 0,5 % a 2 %; fundo com caimento para o dreno (entrada para a saida) e dos taludes para o centro" },
    declFundo2013: { min: 0.005, max: 0.03, un: "m/m", doc: DOC_2013, pagina: "123", nota: "\"leve inclinacao (0,5 a 3 %) entre o lado onde ocorre o abastecimento e o lado onde se encontra o sistema de escoamento\"" },
    talude2015: { interno: 3, externo: 2, doc: DOC_2015, pagina: "17", nota: "\"proporcao de 3:1 na borda interna ... na borda externa, 2:1\" (H:V)" },
    crista2015: { semVeiculo: [2, 3], comVeiculo: 5, doc: DOC_2015, pagina: "17", nota: "crista de 2 m a 3 m sem passagem de veiculos; 5 m para circulacao de veiculos" },
    crista2013Veiculo: { minimo: 3, doc: DOC_2013, pagina: "123", nota: "\"com transito de veiculos, a crista devera ter largura superior a 3,0 m\"" },
    profundidade2015: { rasa: [0.8, 1.4], funda: [1.3, 1.8], doc: DOC_2015, pagina: "17", nota: "profundidade minima 0,8 a 1,4 m e maxima 1,3 a 1,8 m (Figura 3); media ~1,20 m na parte rasa e 1,5 a 1,7 m na funda" },
    profundidade2013: { rasa: [1.0, 1.3], funda: [1.5, 1.7], doc: DOC_2013, pagina: "118" },
    /* Tabela 3 (p. 124 do cap. 4, 2013): por faixa de profundidade do viveiro; talude por tipo de solo */
    tabela3: {
      doc: DOC_2013, pagina: "124", tabela: "3",
      faixas: [
        { prof: [1.0, 1.5], crista: [1.8, 2.0], bordaLivre: [0.3, 0.4] },
        { prof: [1.5, 1.7], crista: [2.0, 2.5], bordaLivre: [0.4, 0.5] },
        { prof: [1.7, 2.0], crista: [2.5, 3.0], bordaLivre: [0.5, 0.6] },
        { prof: [2.0, 2.5], crista: [3.0, 5.0], bordaLivre: [0.5, 0.6] }
      ],
      solos: {
        "areno-argiloso": { rotulo: "Areno-argiloso", interno: [2.5, 3], externo: [1.5, 2] },
        "silto-argiloso": { rotulo: "Silto-argiloso", interno: [2, 2.5], externo: [1, 1.5] },
        "argiloso": { rotulo: "Argiloso", interno: [1, 2], externo: [1, 1] }
      }
    },
    monge: { doc: DOC_2013, pagina: "129", nota: "monge com altura equivalente a crista do talude, na porcao mais funda do viveiro, base da tubulacao ~10 cm abaixo do fundo; cachimbo ate 2.000 m2 (p. 129 e 132)" },
    extravasor: { doc: DOC_2013, pagina: "129", nota: "vertedouro capaz de escoar o excedente das aguas das chuvas sem comprometer o dique (qualitativo; o manual NAO da dimensionamento)" },
    pendentes: ["Borda livre fora da Tabela 3 (o manual de 2015 so a define, p. 22)", "Dimensionamento do extravasor (Tr, vazao de pico)", "Tempo maximo de esvaziamento", "Evaporacao e permeabilidade do local"]
  };
  /* faixa da Tabela 3 pela profundidade maxima (limite inferior inclusivo; acima de 2,5 m = sem faixa na tabela) */
  function faixaTabela3(prof) {
    var F = CRITERIOS_EMBRAPA.tabela3.faixas, i;
    for (i = 0; i < F.length; i++) if (prof >= F[i].prof[0] - 1e-9 && (prof < F[i].prof[1] - 1e-9 || (i === F.length - 1 && prof <= F[i].prof[1] + 1e-9))) return F[i];
    return null;
  }

  var CAMPOS_CRITERIO = [["taludeInt", "talude interno (H:V)"], ["taludeExt", "talude externo (H:V)"], ["crista", "largura da crista do dique (m)"], ["bordaLivre", "borda livre (m)"], ["declFundo", "declividade do fundo (m/m; 0 = plano)"]];
  function pendente(rot) { return "pendente: informe o criterio e a fonte (" + rot + ")"; }

  /* ---------------------------------------------------------------- geometria basica */
  function areaSinal(P) { var s = 0, i, n = P.length; for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  function dedupe(P, tol) { var o = []; P.forEach(function (q) { if (!o.length || Math.hypot(q[0] - o[o.length - 1][0], q[1] - o[o.length - 1][1]) > tol) o.push(q); }); if (o.length > 1 && Math.hypot(o[0][0] - o[o.length - 1][0], o[0][1] - o[o.length - 1][1]) <= tol) o.pop(); return o; }
  function areaAbs(P) { return P.length < 3 ? 0 : Math.abs(areaSinal(P)); }
  function centro(P) { var m = BT().momentos(P); return [m.cx, m.cz]; }
  function pontoNaPlano(pl, x, z) { return pl.a + pl.b * x + pl.c * z; }
  function cortar(P, f) { return P.length < 3 ? [] : BT().cortarSemiplano(P, f); }
  function convexo(P) { var n = P.length, i; for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], c = P[(i + 2) % n]; if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < -1e-9 * Math.max(1, Math.hypot(b[0] - a[0], b[1] - a[1]))) return false; } return true; }
  /* contorno SIMPLES: a soma dos angulos externos e 2 pi (uma volta so; a estrela de 5 pontas da 4 pi e passa no teste de "so curva a esquerda") e nenhum par de arestas nao vizinhas se cruza */
  function somaAngulosExternos(P) { var n = P.length, s = 0, i; for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], c = P[(i + 2) % n], ux = b[0] - a[0], uz = b[1] - a[1], vx = c[0] - b[0], vz = c[1] - b[1]; s += Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz); } return s; }
  function arestasSeCruzam(P) {
    var n = P.length, i, j;
    function o(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
      if (j === i + 1 || (i === 0 && j === n - 1)) continue;
      var a = P[i], b = P[(i + 1) % n], c = P[j], d = P[(j + 1) % n];
      if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) return true;
    }
    return false;
  }
  function dentroConvexo(P, x, z) { var n = P.length, i; for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; if ((b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]) < -1e-9) return false; } return true; }
  /* poligono convexo CCW deslocado para fora de d (cada aresta anda d); vertice = interseccao das retas vizinhas */
  function deslocar(P, d) {
    var n = P.length, L = [], i, out = [];
    for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = dz / l, nz = -dx / l; L.push({ nx: nx, nz: nz, c: nx * a[0] + nz * a[1] + d }); }
    for (i = 0; i < n; i++) {
      var p = L[(i + n - 1) % n], q = L[i], det = p.nx * q.nz - p.nz * q.nx;
      if (Math.abs(det) < 1e-12) { out.push([P[i][0] + q.nx * d, P[i][1] + q.nz * d]); continue; }
      out.push([(p.c * q.nz - q.c * p.nz) / det, (p.nx * q.c - q.nx * p.c) / det]);
    }
    return out;
  }
  function retanguloPontos(c) {
    var g = num(c.giro, 0) * Math.PI / 180, u1 = [Math.cos(g), Math.sin(g)], u2 = [-Math.sin(g), Math.cos(g)], L = num(c.comp, NaN) / 2, W = num(c.larg, NaN) / 2, cx = num(c.cx, NaN), cz = num(c.cz, NaN);
    if (!(L > 0) || !(W > 0) || !fin(cx) || !fin(cz)) return null;
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (s) { return [cx + s[0] * L * u1[0] + s[1] * W * u2[0], cz + s[0] * L * u1[1] + s[1] * W * u2[1]]; });
  }

  /* ---------------------------------------------------------------- montagem da geometria de projeto */
  function montar(par) {
    par = par || {};
    var pend = [], avisos = [], F, c = par.contorno || {};
    if (c.tipo === "retangulo") F = retanguloPontos(c); else F = arr(c.pts).map(function (q) { return [Number(q[0]), Number(q[1])]; });
    if (!F || F.length < 3 || F.some(function (q) { return !fin(q[0]) || !fin(q[1]); })) return { ok: false, motivo: "Contorno do tanque ausente ou invalido (retangulo: centro, comprimento, largura; poligono: 3 pontos ou mais).", pendencias: ["contorno do tanque"], avisos: avisos };
    if (areaSinal(F) < 0) F = F.slice().reverse();
    F = dedupe(F, 1e-9);
    if (F.length < 3 || !(areaAbs(F) > 1e-6)) return { ok: false, motivo: "O contorno do tanque tem area nula.", pendencias: [], avisos: avisos };
    if (Math.abs(somaAngulosExternos(F) - 2 * Math.PI) > 1e-6 || arestasSeCruzam(F)) return { ok: false, motivo: "O contorno do tanque se CRUZA (aresta sobre aresta, ou o poligono da mais de uma volta, como uma estrela): desenhe um poligono simples, convexo.", pendencias: [], avisos: avisos };
    if (!convexo(F)) return { ok: false, motivo: "O contorno do tanque precisa ser CONVEXO (retangulo ou poligono sem reentrancias): a cuba e a intersecao dos planos dos taludes.", pendencias: [], avisos: avisos };
    var mi = num(par.taludeInt, NaN), me = num(par.taludeExt, NaN), cr = num(par.crista, NaN), bl = num(par.bordaLivre, NaN), decl = num(par.declFundo, NaN), cf = num(par.cotaFundo, NaN);
    var NA = num(par.cotaNA, NaN); if (!fin(NA) && fin(num(par.profMax, NaN)) && fin(cf)) NA = cf + num(par.profMax, NaN);
    CAMPOS_CRITERIO.forEach(function (k) { var v = num(par[k[0]], NaN); if (!fin(v) || (k[0] !== "declFundo" && !(v > 0)) || (k[0] === "declFundo" && v < 0) || (k[0] === "bordaLivre" && !(v > 0))) pend.push(pendente(k[1])); });
    if (!fin(cf)) pend.push("pendente: informe a cota do fundo no ponto do dreno (m)");
    if (!fin(NA)) pend.push("pendente: informe o nivel d'agua operacional (cota, ou profundidade maxima)");
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend, avisos: avisos };
    var Zc = NA + bl;
    var dirG = num(par.dirFundo, NaN) * Math.PI / 180; if (decl > 0 && !fin(dirG)) return { ok: false, motivo: "pendente: informe a direcao do fundo para o dreno (graus)", pendencias: ["pendente: informe a direcao do fundo para o dreno (graus)"], avisos: avisos };
    if (!fin(dirG)) dirG = 0;
    if (decl * mi >= 1 - 1e-9) return { ok: false, motivo: "A declividade do fundo (" + decl + ") nao pode ser igual ou maior que 1/talude interno: o plano do talude deixaria de subir para fora.", pendencias: [], avisos: avisos };
    var u = [Math.cos(dirG), Math.sin(dirG)], s0 = -Infinity, smin = Infinity;
    F.forEach(function (q) { var s = q[0] * u[0] + q[1] * u[1]; if (s > s0) s0 = s; if (s < smin) smin = s; });
    var pf = { a: cf + decl * s0, b: -decl * u[0], c: -decl * u[1] };
    var fundoAlto = cf + decl * (s0 - smin);
    if (fundoAlto >= NA - 1e-6) return { ok: false, motivo: "O ponto mais raso do fundo (cota " + fundoAlto.toFixed(3) + " m) fica na cota do nivel d'agua ou acima dela: nao ha lamina nesse trecho. Reduza a declividade ou o comprimento, ou suba o NA.", pendencias: [], avisos: avisos };
    var P = [pf], n = F.length, i;
    for (i = 0; i < n; i++) {
      var a = F[i], b = F[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = dz / l, nz = -dx / l, k = nx * a[0] + nz * a[1];
      P.push({ a: pf.a - k / mi, b: pf.b + nx / mi, c: pf.c + nz / mi, aresta: i });
    }
    var ext = (Zc - cf + 1) * mi / Math.max(0.05, 1 - decl * mi) * 1.6 + cr + 5, bb = [Infinity, Infinity, -Infinity, -Infinity];
    F.forEach(function (q) { bb[0] = Math.min(bb[0], q[0]); bb[1] = Math.min(bb[1], q[1]); bb[2] = Math.max(bb[2], q[0]); bb[3] = Math.max(bb[3], q[1]); });
    var box = [[bb[0] - ext, bb[1] - ext], [bb[2] + ext, bb[1] - ext], [bb[2] + ext, bb[3] + ext], [bb[0] - ext, bb[3] + ext]];
    var g = { F: F, planosB: P, mi: mi, me: me, crista: cr, bordaLivre: bl, NA: NA, Zc: Zc, cotaFundo: cf, declFundo: decl, dirFundo: par.dirFundo || 0, u: u, s0: s0, smin: smin, pf: pf, fundoAlto: fundoAlto, box: box, avisos: avisos, par: par };
    g.C = regiaoNivel(g, Zc);
    if (g.C.length < 3) return { ok: false, motivo: "A crista nao fecha (verifique talude, borda livre e NA).", pendencias: [], avisos: avisos };
    g.C = dedupe(g.C, 1e-7); g.Cout = deslocar(g.C, cr);
    var PD = [{ a: Zc, b: 0, c: 0 }], m = g.Cout.length, j;
    for (j = 0; j < m; j++) {
      var q0 = g.Cout[j], q1 = g.Cout[(j + 1) % m], ex = q1[0] - q0[0], ez = q1[1] - q0[1], ll = Math.hypot(ex, ez) || 1, mx = ez / ll, mz = -ex / ll, kk = mx * q0[0] + mz * q0[1];
      PD.push({ a: Zc + kk / me, b: -mx / me, c: -mz / me, aresta: j });
    }
    g.planosD = PD;
    return { ok: true, g: g, pendencias: [], avisos: avisos };
  }

  /* B(x,z) = max dos planos da cuba ; D'(x,z) = min dos planos do dique */
  function Bz(g, x, z) { var m = -Infinity, i; for (i = 0; i < g.planosB.length; i++) { var p = g.planosB[i], y = p.a + p.b * x + p.c * z; if (y > m) m = y; } return m; }
  function Dz(g, x, z) { var m = Infinity, i; for (i = 0; i < g.planosD.length; i++) { var p = g.planosD[i], y = p.a + p.b * x + p.c * z; if (y < m) m = y; } return m; }
  function projetoZ(g, x, z, T) { if (T == null) return null; return Math.min(Bz(g, x, z), Math.max(T, Dz(g, x, z))); }
  /* regiao {B <= h} */
  function regiaoNivel(g, h) {
    var P = g.box.slice(), i;
    for (i = 0; i < g.planosB.length && P.length >= 3; i++) { (function (pl) { P = cortar(P, function (q) { return h - (pl.a + pl.b * q[0] + pl.c * q[1]); }); })(g.planosB[i]); }
    return P;
  }
  /* celulas de um conjunto de planos: modo "max" (cada celula = onde o plano k e o maior) ou "min" */
  function celulas(poly, planos, modo) {
    var out = [], k, j;
    for (k = 0; k < planos.length; k++) {
      var P = poly, pk = planos[k];
      for (j = 0; j < planos.length && P.length >= 3; j++) {
        if (j === k) continue;
        (function (pj) { P = cortar(P, modo === "max" ? function (q) { return (pk.a - pj.a) + (pk.b - pj.b) * q[0] + (pk.c - pj.c) * q[1]; } : function (q) { return (pj.a - pk.a) + (pj.b - pk.b) * q[0] + (pj.c - pk.c) * q[1]; }); })(planos[j]);
      }
      if (P.length >= 3 && areaAbs(P) > 1e-12) out.push({ k: k, poly: P });
    }
    return out;
  }
  /* area do espelho e volume d'agua na cota h (exatos) */
  function nivel(g, h) {
    var R = regiaoNivel(g, h); if (R.length < 3) return { h: h, A: 0, V: 0, poly: [] };
    var cs = celulas(R, g.planosB, "max"), V = 0;
    cs.forEach(function (cl) { var pl = g.planosB[cl.k], m = BT().momentos(cl.poly), a = Math.abs(m.a); V += a * Math.max(0, h - pontoNaPlano(pl, m.cx, m.cz)); });
    return { h: h, A: areaAbs(R), V: V, poly: R };
  }
  function curva(g, passos) {
    var n = Math.max(4, passos || 24), pts = [], k, h;
    for (k = 0; k <= n; k++) { h = g.cotaFundo + (g.Zc - g.cotaFundo) * k / n; var r = nivel(g, h); pts.push({ h: h, A: r.A, V: r.V, S: r.V }); }
    return pts;
  }
  /* perimetro 3D das areas do tanque (revestimento): fundo, talude molhado (ate NA), talude da borda livre (NA a crista) - dentro de C */
  function areasSuperficie(g) {
    function area3(poly, pl) { return areaAbs(poly) * Math.sqrt(1 + pl.b * pl.b + pl.c * pl.c); }
    var out = { fundo: 0, taludeMolhado: 0, taludeBordaLivre: 0 }, RN = nivel(g, g.NA).poly, RC = g.C;
    celulas(RN, g.planosB, "max").forEach(function (cl) { var a = area3(cl.poly, g.planosB[cl.k]); if (cl.k === 0) out.fundo += a; else out.taludeMolhado += a; });
    celulas(RC, g.planosB, "max").forEach(function (cl) { if (cl.k !== 0) out.taludeBordaLivre += area3(cl.poly, g.planosB[cl.k]); });
    out.taludeBordaLivre = Math.max(0, out.taludeBordaLivre - out.taludeMolhado);
    out.crista = Math.abs(areaSinal(g.Cout)) - Math.abs(areaSinal(g.C));
    return out;
  }

  /* ---------------------------------------------------------------- integracao sobre o terreno (corte e aterro exatos) */
  function integrar(S, g, opc) {
    opc = opc || {}; var B = BT(), r = { corte: 0, aterro: 0, vegCorte: 0, areaCorte: 0, areaAterro: 0, areaDentro: 0, corteMax: 0, aterroMax: 0, pecas: [] }, ev = Math.max(0, num(opc.ev, 0)), zmin = S.zmin, zmax = S.zmax;
    var Eb = regiaoNivel(g, Math.max(zmax, g.Zc) + 1e-6), bx = [Infinity, Infinity, -Infinity, -Infinity];
    function amplia(P) { P.forEach(function (q) { bx[0] = Math.min(bx[0], q[0]); bx[1] = Math.min(bx[1], q[1]); bx[2] = Math.max(bx[2], q[0]); bx[3] = Math.max(bx[3], q[1]); }); }
    amplia(Eb); amplia(deslocar(g.Cout, Math.max(0, g.Zc - zmin) * g.me + 1e-6));
    S.T.forEach(function (t, kt) {
      var a = S.P[t[0]], b = S.P[t[1]], c = S.P[t[2]];
      if (Math.max(a[0], b[0], c[0]) < bx[0] || Math.min(a[0], b[0], c[0]) > bx[2] || Math.max(a[1], b[1], c[1]) < bx[1] || Math.min(a[1], b[1], c[1]) > bx[3]) return;
      var T2 = [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]]; if (areaSinal(T2) < 0) T2.reverse();
      var pt = B.plano(S, kt);
      var dCout = cortarConvexoLocal(T2, g.Cout); if (dCout.length >= 3) r.areaDentro += areaAbs(dCout);
      celulas(T2, g.planosB, "max").forEach(function (cb) {
        var yk = g.planosB[cb.k];
        /* corte: T - B >= 0 */
        var Pc = cortar(cb.poly, function (q) { return (pt.a - yk.a) + (pt.b - yk.b) * q[0] + (pt.c - yk.c) * q[1]; });
        if (Pc.length >= 3 && ev > 0) {   /* parte do corte que e a camada vegetal: integral de min(d, ev), d = T - B (linear no pedaco): onde d >= ev vale ev x area; onde d < ev vale area x d(centroide) */
          var fd = function (q) { return (pt.a - yk.a) + (pt.b - yk.b) * q[0] + (pt.c - yk.c) * q[1]; }, Pd = cortar(Pc, function (q) { return fd(q) - ev; }), Pl = cortar(Pc, function (q) { return ev - fd(q); });
          if (Pd.length >= 3) r.vegCorte += ev * areaAbs(Pd);
          if (Pl.length >= 3) { var ml = B.momentos(Pl); r.vegCorte += Math.abs(ml.a) * Math.max(0, Math.min(ev, fd([ml.cx, ml.cz]))); }
        }
        if (Pc.length >= 3) { Pc.forEach(function (q) { var dq = (pt.a - yk.a) + (pt.b - yk.b) * q[0] + (pt.c - yk.c) * q[1]; if (dq > r.corteMax) r.corteMax = dq; }); }   /* INF-NBR: profundidade maxima do corte (d e linear em cada pedaco: o maximo esta num vertice) */
        if (Pc.length >= 3) { var mc = B.momentos(Pc), ac = Math.abs(mc.a); if (ac > 1e-12) { var dc = Math.max(0, pontoNaPlano(pt, mc.cx, mc.cz) - pontoNaPlano(yk, mc.cx, mc.cz)); r.corte += ac * dc; r.areaCorte += ac; if (opc.pecas) r.pecas.push({ poly: Pc, pl: yk, tipo: "corte", k: cb.k }); } }
        /* aterro: min(B, D') - T >= 0 */
        celulas(cb.poly, g.planosD, "min").forEach(function (cd) {
          var yl = g.planosD[cd.k];
          [[cd.poly, yk, 0], [cd.poly, yl, 1]].forEach(function (pa) {
            var Q = pa[0], pl = pa[1];
            if (pa[2] === 0) Q = cortar(Q, function (q) { return (yl.a - yk.a) + (yl.b - yk.b) * q[0] + (yl.c - yk.c) * q[1]; });   /* B <= D' : projeto = B */
            else Q = cortar(Q, function (q) { return (yk.a - yl.a) + (yk.b - yl.b) * q[0] + (yk.c - yl.c) * q[1]; });                  /* B >= D' : projeto = D' */
            if (Q.length < 3) return;
            Q = cortar(Q, function (q) { return (pl.a - pt.a) + (pl.b - pt.b) * q[0] + (pl.c - pt.c) * q[1]; });
            if (Q.length < 3) return;
            var m = B.momentos(Q), aq = Math.abs(m.a); if (!(aq > 1e-12)) return;
            Q.forEach(function (q) { var da = (pl.a - pt.a) + (pl.b - pt.b) * q[0] + (pl.c - pt.c) * q[1]; if (da > r.aterroMax) r.aterroMax = da; });   /* INF-NBR: altura maxima do aterro (dique) sobre o terreno */
            r.aterro += aq * Math.max(0, pontoNaPlano(pl, m.cx, m.cz) - pontoNaPlano(pt, m.cx, m.cz)); r.areaAterro += aq;
            if (opc.pecas) r.pecas.push({ poly: Q, pl: pl, tipo: "aterro", k: cb.k, l: cd.k });
          });
        });
      });
    });
    return r;
  }
  function cortarConvexoLocal(sub, clip) { return BT().cortarConvexo(sub, areaSinal(clip) < 0 ? clip.slice().reverse() : clip); }

  /* ---------------------------------------------------------------- calculo completo */
  function calcular(S, par, opc) {
    opc = opc || {};
    var res = { ok: false, avisos: [], pendencias: [] };
    if (!S || !S.ok) { res.motivo = "Sem terreno medido (superficie)."; res.pendencias.push("terreno medido"); return res; }
    var M = montar(par); res.pendencias = M.pendencias.slice(); res.avisos = M.avisos.slice();
    if (!M.ok) { res.motivo = M.motivo; return res; }
    var g = M.g; res.g = g;
    var ev0 = num(par.espessuraVegetal, 0), I = integrar(S, g, { pecas: opc.pecas !== false, ev: ev0 });
    var fhIn = num(par.fh, NaN), fh = fin(fhIn) && fhIn > 0 ? fhIn : ((ITP() && ITP().PADROES && ITP().PADROES.fh) || 1);
    if (!(fin(fhIn) && fhIn > 0)) res.pendencias.push("Fh (fator de homogeneizacao) nao informado - informe com fonte (ensaio ou referencia); calculado com Fh = " + fh);
    var terr = { zmin: S.zmin, zmax: S.zmax };
    var NA = nivel(g, g.NA), CAP = nivel(g, g.Zc), curv = curva(g, opc.passosCurva || 24);
    var prof = g.NA - g.cotaFundo, pprofRasa = g.NA - g.fundoAlto;
    var as = areasSuperficie(g), ev = num(par.espessuraVegetal, 0), es = num(par.revestimento && par.revestimento.espessura, NaN);
    var abr = par.revestimento && par.revestimento.abrangencia, area3dRev = 0;
    if (par.revestimento && par.revestimento.tipo) {
      if (abr === "fundo-talude-molhado") area3dRev = as.fundo + as.taludeMolhado; else if (abr === "talude") area3dRev = as.taludeMolhado + as.taludeBordaLivre; else area3dRev = as.fundo + as.taludeMolhado + as.taludeBordaLivre;
    }
    var areaIntervencao = I.areaCorte + I.areaAterro;
    res.ok = true;
    res.volumes = { corte: I.corte, aterro: I.aterro, fh: fh, aterroEquivalenteCorte: fh * I.aterro, saldo: (I.corte - I.vegCorte) - fh * I.aterro, escavacao: I.corte - I.vegCorte, vegetalNoCorte: I.vegCorte, areaCorte: I.areaCorte, areaAterro: I.areaAterro, areaIntervencao: areaIntervencao, vegetal: ev > 0 ? { espessura: ev, volume: areaIntervencao * ev, descontadoDoCorte: I.vegCorte } : null };
    res.volumes.situacao = res.volumes.saldo >= 0 ? "sobra " + res.volumes.saldo.toFixed(1) + " m3 de corte (bota-fora)" : "faltam " + (-res.volumes.saldo).toFixed(1) + " m3 (emprestimo)";
    res.agua = { NA: g.NA, cotaFundo: g.cotaFundo, Zc: g.Zc, bordaLivre: g.bordaLivre, espelho: NA.A, volume: NA.V, volumeAteCrista: CAP.V, profMax: prof, profMin: pprofRasa, profMedia: NA.A > 0 ? NA.V / NA.A : 0, poligonoNA: NA.poly };
    res.curva = curv;
    res.superficies = as;
    res.revestimento = par.revestimento && par.revestimento.tipo ? { tipo: par.revestimento.tipo, abrangencia: abr || "fundo-talude-total", area: area3dRev, espessura: fin(es) ? es : null, volume: fin(es) ? area3dRev * es : null } : null;
    res.quantitativos = [
      { chave: "escavacao", descricao: "Escavacao do tanque (corte medido no terreno natural" + (ev > 0 ? ", SEM a camada vegetal, que entra na decapagem" : "") + ")", un: "m3", qtd: I.corte - I.vegCorte },
      { chave: "aterro-dique", descricao: "Aterro compactado do dique (volume medido no aterro)", un: "m3", qtd: I.aterro },
      { chave: "limpeza", descricao: "Limpeza e decapagem da area de intervencao (corte + aterro)", un: "m2", qtd: areaIntervencao },
      { chave: "talude-protecao", descricao: "Protecao vegetal do talude interno (borda livre) e da crista", un: "m2", qtd: as.taludeBordaLivre + as.crista }
    ];
    if (ev > 0) res.quantitativos.push({ chave: "decapagem-vegetal", descricao: "Decapagem e estoque da camada vegetal (" + ev + " m sobre a area de intervencao)", un: "m3", qtd: areaIntervencao * ev });
    if (res.revestimento) res.quantitativos.push({ chave: "revestimento", descricao: "Revestimento do tanque (" + res.revestimento.tipo + ")", un: "m2", qtd: area3dRev });
    /* INF-NBR: especificacao do aterro/dique (NBR 5681:2015) e escavacao acima de 5,00 m sem berma (NBR 9061:1985 7.3.4); o tanque tem um so talude interno (sem berma) */
    var NBS = global.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (e) { return null; } })() : null);
    res.alturas = { corteMax: I.corteMax, aterroMax: I.aterroMax };
    if (NBS) {
      res.especAterro = NBS.especAterro(I.aterro, I.aterroMax);
      if (res.especAterro && res.especAterro.aviso) res.avisos.push("Dique/aterro: " + res.especAterro.aviso);
      var ac9061 = NBS.avisoCorte(I.corteMax, false); if (ac9061) res.avisos.push("Tanque: " + ac9061);
    }
    res.pendencias.push("Estabilidade dos taludes e percolacao pelo dique NAO verificadas - verificar com a geotecnia (taludes e crista sao os informados como criterio).");
    var fora = areaAbs(g.Cout) - I.areaDentro; if (fora > 1e-6 * Math.max(1, areaAbs(g.Cout))) res.avisos.push("Parte do dique (" + fora.toFixed(1) + " m2 da crista externa) fica fora do terreno medido: volumes nessa parte nao entram.");
    if (!(I.corte > 0) && !(I.aterro > 0)) res.avisos.push("A cuba e o dique nao tocam o terreno medido: confira a posicao do contorno.");
    if (g.Zc < S.zmin) res.avisos.push("A crista fica abaixo de todo o terreno medido.");
    res.terreno = terr; res.contorno = g.F;
    Object.defineProperty(res, "pecas", { value: I.pecas, enumerable: false, configurable: true });   /* a geometria grande fica fora do JSON */
    return res;
  }

  /* ---------------------------------------------------------------- perfil (corte) ao longo de uma reta */
  function perfil(S, g, p0, p1, n) {
    var B = BT(), out = [], k, L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); n = Math.max(2, n || 120);
    for (k = 0; k <= n; k++) {
      var t = k / n, x = p0[0] + (p1[0] - p0[0]) * t, z = p0[1] + (p1[1] - p0[1]) * t, T = B.cota(S, x, z);
      out.push({ s: L * t, x: x, z: z, terreno: T == null ? null : T, projeto: T == null ? null : projetoZ(g, x, z, T), cuba: Bz(g, x, z) });
    }
    return out;
  }
  /* as duas retas dos cortes padrao: ao longo da direcao do fundo (corte longitudinal) e a perpendicular, ambas pelo centro do contorno e do dique a dique */
  function retasDeCorte(g) {
    var c = centro(g.F), u = g.u, v = [-u[1], u[0]], R = 0;
    g.Cout.forEach(function (q) { R = Math.max(R, Math.hypot(q[0] - c[0], q[1] - c[1])); });
    R = (R + (g.Zc - g.cotaFundo) * g.me + 2);
    return { longitudinal: [[c[0] - u[0] * R, c[1] - u[1] * R], [c[0] + u[0] * R, c[1] + u[1] * R]], transversal: [[c[0] - v[0] * R, c[1] - v[1] * R], [c[0] + v[0] * R, c[1] + v[1] * R]], centro: c };
  }

  /* ---------------------------------------------------------------- malha para o 3D / contornos para a planta (pedacos planos da superficie de projeto) */
  function triangulos(poly, pl) {
    var out = [], i;
    for (i = 1; i + 1 < poly.length; i++) out.push([[poly[0][0], pontoNaPlano(pl, poly[0][0], poly[0][1]), poly[0][1]], [poly[i][0], pontoNaPlano(pl, poly[i][0], poly[i][1]), poly[i][1]], [poly[i + 1][0], pontoNaPlano(pl, poly[i + 1][0], poly[i + 1][1]), poly[i + 1][1]]]);
    return out;
  }
  /* curvas de nivel da superficie de projeto: segmentos de cada pedaco plano em cada cota do passo */
  function curvasProjeto(pecas, passo) {
    var segs = [];
    arr(pecas).forEach(function (pc) {
      var ys = pc.poly.map(function (q) { return pontoNaPlano(pc.pl, q[0], q[1]); }), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), k;
      for (k = Math.ceil(y0 / passo - 1e-9); k * passo <= y1 + 1e-9; k++) {
        var h = k * passo, pts = [], n = pc.poly.length, i;
        for (i = 0; i < n; i++) { var a = pc.poly[i], b = pc.poly[(i + 1) % n], fa = ys[i] - h, fb = ys[(i + 1) % n] - h; if ((fa >= 0) !== (fb >= 0) && fa !== fb) { var t = fa / (fa - fb); pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }
        if (pts.length === 2 && Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]) > 1e-6) segs.push({ h: h, a: pts[0], b: pts[1], tipo: pc.tipo });
      }
    });
    return segs;
  }

  /* ---------------------------------------------------------------- TESTE (a): encher */
  /* Q em L/s; perdas (evaporacao + infiltracao) em mm/dia, opcionais. dV/dt = Q - perdas x A(h). Sem perdas informadas, o tempo e o MINIMO. */
  function encher(res, Qlps, perdasMmDia) {
    var Q = num(Qlps, NaN) / 1000;
    if (!(Q > 0)) return { ok: false, motivo: "pendente: informe a vazao de abastecimento (L/s)" };
    if (!res || !res.ok) return { ok: false, motivo: "Calcule o tanque antes." };
    var loss = num(perdasMmDia, NaN), temPerda = fin(loss) && loss > 0, lm = temPerda ? loss / 1000 / 86400 : 0, pts = res.curva, ns = [], t = 0, i, impossivel = null;
    var NAv = res.agua.NA, pn = pts.filter(function (p) { return p.h < NAv - 1e-9; }); pn.push({ h: NAv, A: res.agua.espelho, V: res.agua.volume });
    ns.push({ h: pn[0].h, t: 0, V: pn[0].V });
    /* dt = integral dV / q(V), q = Q - perda x A(h). Cada faixa da curva e dividida em NSUB sub-faixas (A linear em h dentro da faixa) e em cada sub-faixa usa-se a MEDIA DE 1/q (trapezio em 1/q, nao 1/media de q:
       1/q e convexo e, perto do limite em que a perda quase iguala a vazao, 1/(q medio) subestima o tempo). A soma dos dV das sub-faixas e reescalada para o dV exato da curva. */
    var NSUB = 8;
    for (i = 1; i < pn.length; i++) {
      var a = pn[i - 1], b = pn[i], dV = b.V - a.V, j, hs = [], As = [], soma = 0, dts = 0, dVs = [];
      for (j = 0; j <= NSUB; j++) { hs.push(a.h + (b.h - a.h) * j / NSUB); As.push(a.A + (b.A - a.A) * j / NSUB); }
      for (j = 0; j < NSUB; j++) { dVs.push((As[j] + As[j + 1]) / 2 * (hs[j + 1] - hs[j])); soma += dVs[j]; }
      var esc = soma > 0 ? dV / soma : 0, falha = false;
      for (j = 0; j < NSUB; j++) {
        var q0 = Q - lm * As[j], q1 = Q - lm * As[j + 1];
        if (!(q0 > 0) || !(q1 > 0)) { falha = true; break; }
        dts += dVs[j] * esc * (1 / q0 + 1 / q1) / 2;
      }
      if (falha) { impossivel = "A vazao de abastecimento (" + (Q * 1000).toFixed(2) + " L/s) nao vence as perdas informadas (" + loss + " mm/dia) a partir da cota " + a.h.toFixed(2) + " m: o tanque nao enche ate o NA."; break; }
      t += dts; ns.push({ h: b.h, t: t, V: b.V });
    }
    if (impossivel) return { ok: true, enche: false, aviso: impossivel, serie: ns };
    return { ok: true, enche: true, segundos: t, horas: t / 3600, dias: t / 86400, volume: res.agua.volume, Q: Q * 1000, perdasMmDia: temPerda ? loss : null, serie: ns,
      aviso: temPerda ? null : "Sem perdas informadas: o tempo e o MINIMO (so a vazao de abastecimento). Informe evaporacao + infiltracao (mm/dia) com fonte para o tempo real." };
  }

  /* ---------------------------------------------------------------- TESTE (c): extravasor */
  function extravasor(res, e) {
    e = e || {};
    if (!res || !res.ok) return { ok: false, motivo: "Calcule o tanque antes." };
    var D = DET(), g = res.g, av = [], pend = [], Q = num(e.Q, NaN), origem = "informada";
    var bacia = e.bacia && e.bacia.areaHa > 0 ? e.bacia : null, out = { ok: true, avisos: av, pendencias: pend };
    if (!(Q > 0) && bacia) {
      var Dn = DREN(); if (!Dn) return { ok: false, motivo: "O motor de hidrologia nao carregou." };
      var ctx = { idf: e.idf, Tr: num(e.Tr, NaN), metodo: e.metodo || "auto", tcMin: num(e.tcMin, NaN), chuva: e.chuva || null };
      var b = { id: "bacia-tanque", areaHa: bacia.areaHa, C: bacia.C, CN: bacia.CN, tc: bacia.tc };
      var v = Dn.vazaoDaBacia(b, ctx);
      if (!v || !v.ok) return { ok: false, motivo: (v && v.motivo) || "Vazao de pico nao calculada.", pendencias: arr(v && v.pendencias), avisos: arr(v && v.avisos) };
      Q = v.Q; origem = v.escolha || v.metodo; out.hidrologia = { Q: Q, escolha: v.escolha, metodo: v.metodo, i: v.i, tc: v.tc, areaHa: bacia.areaHa };
      arr(v.avisos).forEach(function (a) { av.push(a); });
    }
    if (!(Q > 0)) return { ok: false, motivo: "pendente: informe a vazao de pico (m3/s) ou a bacia (area, C ou CN, tc) com a IDF, o Tr e a fonte" , pendencias: ["pendente: vazao de pico da bacia (IDF e Tr informados com fonte)"], avisos: av };
    out.Q = Q; out.origemQ = origem;
    var Cw = num(e.Cw, NaN); var cwUsado = fin(Cw) ? Cw : null;
    var cwT = TAB() && TAB().dados && TAB().dados.coefHidraulicos ? TAB().dados.coefHidraulicos.cwVertedor : null, Hmax = num(e.cargaMax, NaN), folga = g.bordaLivre;
    if (!(Hmax > 0)) pend.push("pendente: informe a carga maxima admitida sobre o vertedor (m), menor que a borda livre (" + folga.toFixed(2) + " m), para dimensionar a largura");
    var NAv = g.NA, cotaS = fin(num(e.cotaSoleira, NaN)) ? Number(e.cotaSoleira) : NAv;
    out.cotaSoleira = cotaS;
    /* o nivel de projeto sobre a soleira e cotaS + carga: a borda livre CONSUMIDA e (cotaS + carga) - NA; passou da crista = reprovado (nao basta comparar a carga com a borda livre: a soleira pode estar acima do NA) */
    if (Hmax > 0) {
      out.nivelProjeto = cotaS + Hmax; out.bordaLivreConsumida = cotaS + Hmax - NAv; out.bordaLivreRestante = g.Zc - (cotaS + Hmax);
      if (cotaS + Hmax >= g.Zc - 1e-9) { out.reprovado = true; av.push("REPROVADO: soleira (" + cotaS.toFixed(2) + " m) + carga maxima (" + Hmax.toFixed(2) + " m) = " + (cotaS + Hmax).toFixed(2) + " m chega a crista do dique (" + g.Zc.toFixed(2) + " m); a borda livre consumida seria " + (cotaS + Hmax - NAv).toFixed(2) + " m de " + folga.toFixed(2) + " m. Baixe a soleira ou reduza a carga."); }
    }
    if (cotaS < NAv - 1e-6) av.push("A soleira do vertedor (" + cotaS.toFixed(2) + " m) esta abaixo do NA operacional: o tanque nao reteria o NA.");
    var Lv = num(e.L, NaN);
    function cargaDe(L, Qq) { var lo = 0, hi = 50, k, m; for (k = 0; k < 80; k++) { m = (lo + hi) / 2; if (D.vazaoVertedor({ cota: 0, L: L, Cw: cwUsado }, m) < Qq) lo = m; else hi = m; } return (lo + hi) / 2; }
    if (Hmax > 0 && Q > 0) {
      var Lmin = Q / (D.vazaoVertedor({ cota: 0, L: 1, Cw: cwUsado }, Hmax) || 1e-9);
      out.vertedorDimensionado = { L: Lmin, cargaMax: Hmax, Cw: D.vazaoVertedor({ cota: 0, L: 1, Cw: cwUsado }, 1) / Math.sqrt(2 * G), fonteCw: cwUsado == null ? (cwT ? cwT.doc + ", eq. " + cwT.eq + ", p. " + cwT.pagina + " (Cw = " + String(cwT.valor).replace(".", ",") + "; " + cwT.nota + ")" : "tabela do motor nao carregada") : "informado" };
      out.vertedorDimensionado.verificacao = D.vazaoVertedor({ cota: 0, L: Lmin, Cw: cwUsado }, Hmax);
    }
    if (Lv > 0) {
      var Hv = cargaDe(Lv, Q); out.vertedorInformado = { L: Lv, carga: Hv, cotaNivelMax: cotaS + Hv, folgaAteCrista: g.Zc - (cotaS + Hv), passa: cotaS + Hv <= g.Zc - 1e-9 };
      if (!out.vertedorInformado.passa) av.push("Com o vertedor de " + Lv.toFixed(2) + " m a agua sobe a " + (cotaS + Hv).toFixed(2) + " m e passa da crista (" + g.Zc.toFixed(2) + " m): TRANSBORDA.");
    }
    var cotaTubo = num(e.cotaTubo, NaN);
    if (fin(cotaTubo)) {
      var coT = TAB() && TAB().dados && TAB().dados.coefHidraulicos ? TAB().dados.coefHidraulicos.coOrificio : null;   /* o Co usado e o MESMO da tabela do motor de detencao (InfDrenDet le dela) */
      var hAlvo = Hmax > 0 ? cotaS + Hmax : g.Zc, lo2 = 0.02, hi2 = 3, k2, Dm;
      for (k2 = 0; k2 < 60; k2++) { Dm = (lo2 + hi2) / 2; if (D.vazaoOrificio({ cota: cotaTubo, diam: Dm }, hAlvo) < Q) lo2 = Dm; else hi2 = Dm; }
      out.tubo = { diam: Math.round((lo2 + hi2) / 2 * 1000) / 1000, cota: cotaTubo, nivelUsado: hAlvo, Co: coT ? coT.valor : null, fonte: coT ? coT.doc + ", eq. " + coT.eq + ", p. " + coT.pagina + " (Co = " + String(coT.valor).replace(".", ",") + ": " + coT.nota + "); saida livre, sem influencia de jusante (pendencia)" : "valor de Co da tabela do motor da drenagem nao carregada" };
      if (hAlvo - cotaTubo <= 0) av.push("A cota do tubo fica acima do nivel considerado: o tubo nao funciona.");
      pend.push("Tubo dimensionado como orificio afogado, sem influencia de jusante e sem perda de carga na tubulacao; confirmar o diametro comercial interno com o fabricante.");
    } else pend.push("Tubo/orificio: informe a cota da geratriz inferior para dimensionar (opcional).");
    pend.push("Amortecimento da chuva pelo volume da borda livre NAO considerado: o vertedor e dimensionado para a vazao de pico inteira (conservador).");
    return out;
  }

  /* ---------------------------------------------------------------- bacia que contribui (D8 sobre a superficie ja escavada) */
  function bacia(grade, mascara) {
    var nx = grade.nx, nz = grade.nz, zb = grade.zb, at = grade.ativo, N = nx * nz, est = new Uint8Array(N), nxt = new Int32Array(N).fill(-1), c, i, j, di, dj;
    var dI = [-1, 0, 1, -1, 1, -1, 0, 1], dJ = [-1, -1, -1, 0, 0, 1, 1, 1];
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; if (!at[c]) continue;
      if (mascara[c]) { est[c] = 1; continue; }
      var best = 0, bk = -1;
      for (var k = 0; k < 8; k++) { di = i + dI[k]; dj = j + dJ[k]; if (di < 0 || dj < 0 || di >= nx || dj >= nz) continue; var c2 = dj * nx + di; if (!at[c2]) continue; var s = (zb[c] - zb[c2]) / ((dI[k] && dJ[k]) ? 1.41421356 : 1); if (s > best + 1e-12) { best = s; bk = c2; } }
      nxt[c] = bk;
    }
    var n = 0, tot = 0;
    for (c = 0; c < N; c++) {
      if (!at[c] || est[c]) continue;
      var path = [], p = c, guard = 0;
      while (p >= 0 && !est[p] && guard++ < N) { path.push(p); est[p] = 3; p = nxt[p]; }
      var ok = p >= 0 && est[p] === 1 ? 1 : 2; if (p >= 0 && est[p] === 2) ok = 2;
      path.forEach(function (q) { est[q] = ok; });
    }
    var dentro = 0;
    for (c = 0; c < N; c++) { if (at[c] && !mascara[c]) { tot++; if (est[c] === 1) n++; } else if (at[c] && mascara[c]) dentro++; }
    var dx = grade.dx;
    /* a chuva cai tambem sobre o espelho e sobre os taludes internos: a bacia que contribui para o tanque = D8 de FORA + a area DENTRO da crista (celulas da mascara) */
    return { celulas: n, celulasDentro: dentro, areaForaM2: n * dx * dx, areaDentroM2: dentro * dx * dx, areaM2: (n + dentro) * dx * dx, areaForaHa: n * dx * dx / 1e4, areaDentroHa: dentro * dx * dx / 1e4, areaHa: (n + dentro) * dx * dx / 1e4, areaTotalHa: tot * dx * dx / 1e4, marca: est };
  }

  /* ---------------------------------------------------------------- TESTE (b): chuva sobre a superficie ja escavada */
  /* par.chuva = { idf:{K,a,b,c}, Tr, duracaoMin, passoMin, mmh (opcional: chuva constante) }, par.material = { n, cn }, par.dx, par.caixa, par.tFimMin, par.extravasor = { L, cotaSoleira, Cw } */
  function chuva(S, res, p) {
    p = p || {};
    var A = AGUA(), B = BT(); if (!A) return { ok: false, motivo: "O motor da agua (INF-H1) nao carregou." };
    if (!res || !res.ok) return { ok: false, motivo: "Calcule o tanque antes." };
    var pend = [], g = res.g, ch = p.chuva || {}, mat = p.material || {};
    var h;
    if (!String(ch.fonte || (ch.idf && ch.idf.fonte) || "").trim()) pend.push("pendente: informe a fonte da chuva (equacao IDF da cidade ou estudo local) e do tempo de retorno");
    if (fin(num(ch.mmh, NaN)) && num(ch.mmh, NaN) > 0 && num(ch.duracaoMin, NaN) > 0) h = A.chuvaConstante(num(ch.mmh, NaN), num(ch.duracaoMin, NaN));
    else {
      var ii = ch.idf || {};
      if (!(num(ii.K, NaN) > 0) || !fin(num(ii.a, NaN)) || !fin(num(ii.b, NaN)) || !(num(ii.c, NaN) > 0) || !(num(ch.Tr, NaN) > 0) || !(num(ch.duracaoMin, NaN) > 0) || !(num(ch.passoMin, NaN) > 0)) pend.push("pendente: informe a chuva - IDF (K, a, b, c) com a fonte, Tr, duracao e passo (ou a intensidade constante em mm/h e a duracao)");
      else { h = A.hietogramaBlocos({ K: Number(ii.K), a: Number(ii.a), b: Number(ii.b), c: Number(ii.c) }, Number(ch.Tr), Number(ch.duracaoMin), Number(ch.passoMin), 0.5); if (!h.ok) return { ok: false, motivo: h.motivo, pendencias: [] }; }
    }
    if (!(num(mat.n, NaN) > 0)) pend.push("pendente: informe o n de Manning do terreno com a fonte");
    if (!(num(mat.cn, NaN) > 0 && num(mat.cn, NaN) <= 100)) pend.push("pendente: informe o CN do terreno (SCS) com a fonte");
    if (pend.length || !h) return { ok: false, motivo: pend[0], pendencias: pend };
    var cx0 = S.P.reduce(function (m, q) { return Math.min(m, q[0]); }, Infinity), cz0 = S.P.reduce(function (m, q) { return Math.min(m, q[1]); }, Infinity), cx1 = S.P.reduce(function (m, q) { return Math.max(m, q[0]); }, -Infinity), cz1 = S.P.reduce(function (m, q) { return Math.max(m, q[1]); }, -Infinity);
    var caixa = p.caixa || [cx0, cz0, cx1, cz1], dx = num(p.dx, 1);
    var NAv = g.NA, Zc = g.Zc;
    var cotaFn = function (x, z) { var T = B.cota(S, x, z); return T == null ? null : projetoZ(g, x, z, T); };
    var matFn = function (x, z) { return (dentroConvexo(g.C, x, z) && Bz(g, x, z) < NAv - 1e-9) ? 1 : 0; };
    var gr = A.montarGrade(cotaFn, matFn, caixa, dx, { maxCelulas: num(p.maxCelulas, 250000) });
    if (!gr.ok) return { ok: false, motivo: gr.motivo, pendencias: [] };
    var nMat = Number(mat.n), cnMat = Number(mat.cn);
    var cfg = { nx: gr.nx, nz: gr.nz, dx: gr.dx, x0: gr.x0, z0: gr.z0, zb: gr.zb, ativo: gr.ativo, mat: gr.mat, avisos: gr.avisos.slice(),
      materiais: [{ nome: "terreno", n: nMat, metodo: "scs", cn: cnMat }, { nome: "espelho d'agua (sem infiltracao)", n: nMat, metodo: "scs", cn: 100 }],
      chuva: { mmh: h.mmh, passoS: h.passoS }, bordas: { "x-": "livre", "x+": "livre", "z-": "livre", "z+": "livre" }, tFim: Math.max(h.passoS * h.mmh.length, num(p.tFimMin, h.passoS * h.mmh.length / 60 * 2) * 60), passoSaidaS: 60, sumidouros: [] };
    /* celulas do tanque: dentro de C e com cuba abaixo da crista */
    var mask = new Uint8Array(gr.nx * gr.nz), agua0 = 0, nEsp = 0, i, j, cc;
    var ex = p.extravasor || {}, Lv = num(ex.L, NaN), cotaS = fin(num(ex.cotaSoleira, NaN)) ? Number(ex.cotaSoleira) : NAv, Cw = num(ex.Cw, NaN);
    for (j = 0; j < gr.nz; j++) for (i = 0; i < gr.nx; i++) {
      cc = j * gr.nx + i; if (!gr.ativo[cc]) continue;
      var x = gr.x0 + (i + 0.5) * gr.dx, z = gr.z0 + (j + 0.5) * gr.dx;
      if (dentroConvexo(g.C, x, z)) { mask[cc] = 1; if (gr.zb[cc] < NAv) { agua0 += (NAv - gr.zb[cc]) * gr.dx * gr.dx; nEsp++; } }
    }
    if (!nEsp) return { ok: false, motivo: "O tanque nao cobre nenhuma celula da grade (resolucao " + gr.dx.toFixed(2) + " m grossa demais para o tanque).", pendencias: [] };
    var sim = A.criar(cfg); if (!sim.ok) return { ok: false, motivo: sim.motivo, pendencias: sim.pendencias || [] };
    /* EXTRAVASOR: o motor de aguas rasas (INF-H1) e inercial e fica INSTAVEL com um sumidouro puntual dentro de um tanque fundo (visto: lamina de 1,2 m oscilando de 0,3 a 2,7 m
       com um sorvedouro de 0,2 m3/s na celula central). Por isso o vertedor NAO entra como sumidouro do motor: a cada trecho de tempo curto o programa mede o NIVEL MEDIO do tanque,
       calcula a vazao do vertedor retangular (InfDrenDet, HEC-22 eq. 10.32) e retira esse volume baixando de modo uniforme o que esta acima da soleira. O volume retirado entra no balanco. */
    var hIni = 0; for (cc = 0; cc < mask.length; cc++) if (mask[cc] && gr.zb[cc] < NAv) { sim.h[cc] = NAv - gr.zb[cc]; if (sim.h[cc] > hIni) hIni = sim.h[cc]; }
    sim.st.hmaxPasso = hIni;   /* o passo de Courant do 1o instante usa a lamina maxima: sem isso o motor parte de h = 0 e o 1o passo e grande demais para um tanque cheio */
    var tanque = []; for (cc = 0; cc < mask.length; cc++) if (mask[cc]) tanque.push(cc);
    function nivelMedio() { var s1 = 0, s0 = 0, k; for (k = 0; k < tanque.length; k++) { var q = tanque[k]; if (sim.h[q] > 0.02) { s1 += gr.zb[q] + sim.h[q]; s0++; } } return s0 ? s1 / s0 : NAv; }
    function retirar(vol) {
      var tot = 0, k, q, e; for (k = 0; k < tanque.length; k++) { q = tanque[k]; e = gr.zb[q] + sim.h[q] - cotaS; if (sim.h[q] > 0 && e > 0) tot += Math.min(e, sim.h[q]) * gr.dx * gr.dx; }
      if (!(tot > 0)) return 0; var f = Math.min(1, vol / tot);
      for (k = 0; k < tanque.length; k++) { q = tanque[k]; e = gr.zb[q] + sim.h[q] - cotaS; if (sim.h[q] > 0 && e > 0) sim.h[q] -= Math.min(e, sim.h[q]) * f; }
      return tot * f;
    }
    var serie = [], passoS = 60, trecho = 4, t = 0, nivMax = nivelMedio(), vSpill = 0, tFim = cfg.tFim, tAmostra = 0, vAmostra = 0;
    while (!sim.fim && t < tFim) {
      t = Math.min(tFim, t + trecho); sim.avancar(t, 5e6);
      if (Lv > 0) { var Hs = nivelMedio() - cotaS; if (Hs > 0) { var Qv = DET().vazaoVertedor({ cota: cotaS, L: Lv, Cw: fin(Cw) ? Cw : undefined }, cotaS + Hs); vSpill += retirar(Qv * trecho); } }
      var nv = nivelMedio(); if (nv > nivMax) nivMax = nv;
      if (t - tAmostra >= passoS - 1e-9 || t >= tFim) { serie.push({ t: t, nivel: nv, qExtravasor: (vSpill - vAmostra) / Math.max(1e-9, t - tAmostra) }); tAmostra = t; vAmostra = vSpill; }
    }
    var arm = 0; for (cc = 0; cc < mask.length; cc++) if (mask[cc]) arm += sim.h[cc] * gr.dx * gr.dx;
    var arm0 = agua0, bal = sim.balanco(), chuvaDireta = h.totalMm / 1000 * nEsp * gr.dx * gr.dx;
    var delta = arm - arm0, entradaTotal = delta + vSpill, daBacia = entradaTotal - chuvaDireta, bc = bacia(gr, mask);
    bal.armazenadoInicial = arm0; bal.extravasor = vSpill; bal.erroRel = Math.abs(bal.entrou + arm0 - (bal.infiltrado + bal.saida + bal.sumidouros + vSpill + bal.armazenado)) / Math.max(1e-9, bal.entrou + arm0);
    var qPicoSp = serie.reduce(function (m, s) { return Math.max(m, s.qExtravasor); }, 0);
    var r = { ok: true, avisos: sim.avisos.slice(), pendencias: [], dx: gr.dx, celulas: gr.nAtivas, chuvaMm: h.totalMm, picoMmh: h.picoMmh, duracaoMin: h.mmh.length * h.passoS / 60,
      areaEspelhoGrade: nEsp * gr.dx * gr.dx, volumeInicialGrade: arm0, volumeInicialExato: res.agua.volume, volumeFinal: arm, variacao: delta, extravasado: vSpill, chuvaDiretaNoEspelho: chuvaDireta, vindoDaBacia: daBacia,
      bacia: { areaHa: (bc.areaForaM2 + areaAbs(g.C)) / 1e4, areaForaHa: bc.areaForaHa, areaDentroHa: areaAbs(g.C) / 1e4, areaDentroGradeHa: bc.areaDentroHa, areaDentroExataM2: areaAbs(g.C), celulas: bc.celulas, areaTotalSimuladaHa: bc.areaTotalHa }, nivelMax: nivMax, cotaExtravasor: cotaS, cotaCrista: Zc, passaDoExtravasor: nivMax > cotaS + 1e-3, passaDaCrista: nivMax > Zc + 1e-6, qPicoExtravasor: qPicoSp,
      balanco: bal, serie: serie, tempoSimuladoMin: t / 60, extravasor: Lv > 0 ? { L: Lv, cotaSoleira: cotaS } : null };
    if (!(Lv > 0)) r.avisos.push("Sem extravasor informado: o nivel sobe livre ate a crista; use a aba Extravasor para dimensionar e informe a largura (L).");
    if (r.passaDaCrista) r.avisos.push("TRANSBORDA: o nivel chegou a " + nivMax.toFixed(2) + " m, acima da crista (" + Zc.toFixed(2) + " m).");
    if (Math.abs(arm0 - res.agua.volume) / Math.max(1, res.agua.volume) > 0.05) r.avisos.push("O volume inicial na grade (" + arm0.toFixed(0) + " m3) difere do exato (" + res.agua.volume.toFixed(0) + " m3) em mais de 5 %: use grade mais fina (resolucao " + gr.dx.toFixed(2) + " m).");
    if (bal.erroRel > 0.005) r.avisos.push("Balanco de massa do motor com erro de " + (bal.erroRel * 100).toFixed(2) + " %.");
    r.avisos.push("Espelho d'agua simulado sem infiltracao nem evaporacao (CN 100, n do terreno); o n e o CN do terreno sao dados informados; cantos do tanque em quina.");
    return r;
  }

  /* ---------------------------------------------------------------- TESTE (d): balanco hidrico mensal (so com dado informado) */
  var DIAS_MES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  function balancoMensal(res, d) {
    d = d || {};
    if (!res || !res.ok) return { ok: false, motivo: "Calcule o tanque antes." };
    var ev = arr(d.evapMm).map(function (v) { return num(v, NaN); }), ch = arr(d.chuvaMm).map(function (v) { return num(v, NaN); }), inf = num(d.infiltMmDia, NaN), Q = num(d.abastLps, NaN), pend = [];
    if (ev.length !== 12 || ev.some(function (v) { return !fin(v) || v < 0; })) pend.push("pendente: informe a evaporacao do local, mm/mes, nos 12 meses, com a fonte (dado de estacao ou estudo local)");
    if (!fin(inf) || inf < 0) pend.push("pendente: informe a infiltracao (permeabilidade do fundo e dos taludes), mm/dia, com a fonte (ensaio no local)");
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend };
    var A = res.agua.espelho, out = [], tot = { perdas: 0, ganho: 0, falta: 0 };
    for (var m = 0; m < 12; m++) {
      var dias = DIAS_MES[m], perdas = (ev[m] + inf * dias) / 1000 * A, chuvaD = fin(ch[m]) ? ch[m] / 1000 * A : 0, falta = Math.max(0, perdas - chuvaD), seg = dias * 86400;
      var oferta = fin(Q) ? Q / 1000 * seg : null;
      out.push({ mes: MESES[m], dias: dias, evap: ev[m], chuva: fin(ch[m]) ? ch[m] : null, perdasM3: perdas, chuvaM3: chuvaD, faltaM3: falta, vazaoNecessariaLps: falta / seg * 1000, ofertaM3: oferta, saldoM3: oferta == null ? null : oferta - falta });
      tot.perdas += perdas; tot.ganho += chuvaD; tot.falta += falta;
    }
    var av = []; if (!ch.some(fin)) av.push("Sem chuva mensal informada: o balanco e o pior caso (so perdas); a chuva sobre a bacia tambem nao entra.");
    if (out.some(function (o) { return o.saldoM3 != null && o.saldoM3 < 0; })) av.push("Ha mes em que o abastecimento informado nao cobre as perdas: o NA operacional nao se mantem.");
    return { ok: true, meses: out, totais: tot, areaEspelho: A, avisos: av, pendencias: ["A area do espelho foi tomada constante no NA operacional; chuva sobre a bacia e escoamento de entrada nao entram."] };
  }

  var InfTanque = { VERSAO: 1, CRITERIOS_EMBRAPA: CRITERIOS_EMBRAPA, CAMPOS_CRITERIO: CAMPOS_CRITERIO, faixaTabela3: faixaTabela3, montar: montar, calcular: calcular, nivel: nivel, curva: curva, integrar: integrar,
    perfil: perfil, retasDeCorte: retasDeCorte, projetoZ: projetoZ, Bz: Bz, Dz: Dz, triangulos: triangulos, curvasProjeto: curvasProjeto, encher: encher, extravasor: extravasor, chuva: chuva, bacia: bacia, balancoMensal: balancoMensal,
    retanguloPontos: retanguloPontos, deslocar: deslocar, regiaoNivel: regiaoNivel, celulas: celulas };
  global.InfTanque = InfTanque;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTanque;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
