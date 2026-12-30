/* =====================================================================
 * escfolhas.js — AS FOLHAS DE DETALHE DE ESCADA E RAMPA (motor puro, ES5, sem DOM, Node-testável). Fase 6 das folhas nas normas (29/12/2026)
 *
 *   EscFolhas.gerar(modelo, opcoes) → { ok, folhas[], formato, escadas: { conjuntos[], quadro[], conferencia[], campos }, avisos[], verificacao }
 *       o MESMO formato de ArqPranchas.gerar: PDF, SVG, DXF e DWG saem pelo caminho de sempre. ArqPranchas.gerar chama daqui quando opcoes.jogo = "escadas".
 *       opcoes.escadas = { escala (20, 25 ou 50; vazio = a maior que cabe), ids (só estas; vazio = todas), local, bairro, municipio, uf, proprietario, rt, registro, art, data, nota }
 *
 * O QUE SAI, para cada escada: planta de baixo (cortada, SOBE) e de cima (inteira, DESCE), corte longitudinal com os degraus numerados e a altura livre, corte transversal,
 *   vista do guarda-corpo, corte do corrimão, detalhe do degrau, perspectiva, quadro exigido x projeto e quantitativo. Para cada rampa: planta, perfil com cada segmento, corte transversal,
 *   guarda-corpo, corrimão, quadro e quantitativo.
 * O QUE VEM DE ONDE: o corte é a MESMA malha do 3D cortada por um plano (js/hidpecareal.js), com a laje, o vão e as paredes do modelo; as cotas são lidas da peça (js/bimarq.js); o quadro é de
 *   js/escauto.js (EscadaAuto.quadro). Aqui só se desenha: nenhuma medida é digitada.
 * ⚠ Escadas IGUAIS (mesma forma, medidas e desnível) saem uma vez só, com o nome de todas: repetir a folha faz a obra procurar diferença onde não há.
 * ⚠ O que não atende vai para a janela, com o que fazer; na folha o quadro mostra o número do projeto como ele é.
 * Teste: tools/test-escfolhas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } } return null; }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function DG() { return dep("ArqDiagrama", "./arqdiagrama.js"); }
  function LM() { return dep("LegalMun", "./legalmun.js"); }
  function PS() { return dep("Pscip", "./pscip.js"); }
  function AS() { return dep("ArqEstilo", "./arqestilo.js"); }
  function AF() { return dep("AcsFolhas", "./acsfolhas.js"); }
  function EA() { return dep("EscadaAuto", "./escauto.js"); }
  function EP() { return dep("EscadaPlanta", "./escadaplanta.js"); }
  function PR() { return dep("HidPecaReal", "./hidpecareal.js"); }
  function RD() { return dep("BimRender", "./bimrender.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(typeof v === "string" ? v.replace(",", ".") : v); return v != null && v !== "" && typeof v !== "boolean" && isFinite(x) ? x : d; }
  function n(v) { return String(Math.round(v * 1000) / 1000); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function cm(v) { return br(v * 100, Math.abs(v * 100 - Math.round(v * 100)) < 0.05 ? 0 : 1); }
  function cp(v) { return cm(v).replace(",", "."); }   /* dentro da cota: ponto, como as outras cotas da folha */
  function mm(v) { return br(v * 1000, 0); }
  function dois(k) { return ("0" + k).slice(-2); }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function hip(x, y) { return Math.sqrt(x * x + y * y); }
  var ESCALAS = [20, 25, 50], N9 = "NBR 9050:2020 ", COR = { concreto: "#eef0f3", aco: "#d3dae1", madeira: "#ead6b8", guarda: "#a9b3bd", parede: "#f3f4f6" }, CORTE = { concreto: "#b4bcc5", aco: "#59636f", madeira: "#c9a877", parede: "#d5d9de" };

  /* ------------------------------------------------------------ CONFIGURAÇÃO */
  var CAMPOS = ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro", "data", "art", "nota"];
  function normalizar(o) {
    o = o && typeof o === "object" ? o : {}; var r = { escala: num(o.escala, null), ids: arr(o.ids).map(String) }; if (ESCALAS.indexOf(r.escala) < 0) r.escala = null;
    CAMPOS.forEach(function (k) { r[k] = txt(o[k]).trim().slice(0, 300); }); return r;
  }
  function estilo(padrao) {
    var E = LM().estilo(padrao); function cam(nome, mmP, dash, cor) { E.camadas[nome] = { mm: mmP, dash: dash || null, cor: cor }; }
    cam("ESC-FORTE", 0.35, null, "#000"); cam("ESC-LINHA", 0.18, null, "#000"); cam("ESC-FINA", 0.1, null, "#5b6470"); cam("ESC-OCULTA", 0.13, "1.6 0.9", "#5b6470"); cam("ESC-CORRIMAO", 0.18, null, "#1a5fb4"); cam("ESC-CORRIMAO-ALTO", 0.13, "1.6 0.9", "#1a5fb4"); cam("ESC-CHAMA", 0.09, "1.2 0.8", "#8a93a0");
    cam("ACS-FINA", 0.1, null, "#5b6470"); cam("INC-QUADRO", 0.35, null, "#000"); return E;
  }

  /* ------------------------------------------------------------ AS PEÇAS DO MODELO EM MALHA (as mesmas do 3D, js/bim.js) */
  /* um contorno (com furos) levado de um lado ao outro. P(a, b, w) → [x, y, z]; w0 e w1 = as duas faces */
  function giro(R, s) { var a = 0, i; for (i = 0; i < R.length; i++) { var p = R[i], q = R[(i + 1) % R.length]; a += p[0] * q[1] - q[0] * p[1]; } return a * s < 0 ? R.slice().reverse() : R; }
  function extrudar(C, furos, w0, w1, P) {
    C = giro(C, 1); furos = arr(furos).map(function (f) { return giro(f, -1); });   /* ⚠ o corte (HidPecaReal) soma as voltas do contorno: face de lado e tampa em sentidos trocados deixam a laje furada sem miolo */
    var T = RD()._triangular(C, furos || []), pos = [], idx = []; if (!T) return null; function v(p, w) { var q = P(p[0], p[1], w); pos.push(q[0], q[1], q[2]); return pos.length / 3 - 1; }
    [w0, w1].forEach(function (w, s) { var b = pos.length / 3; T.pts.forEach(function (p) { v(p, w); }); for (var i = 0; i < T.idx.length; i += 3) idx.push(b + T.idx[i], b + T.idx[i + (s ? 2 : 1)], b + T.idx[i + (s ? 1 : 2)]); });
    [C].concat(furos || []).forEach(function (R) { var b = pos.length / 3, m = R.length; R.forEach(function (p) { v(p, w0); }); R.forEach(function (p) { v(p, w1); }); for (var i = 0; i < m; i++) { var j = (i + 1) % m; idx.push(b + i, b + j, b + m + j, b + i, b + m + j, b + m + i); } });
    return { pos: pos, idx: idx };
  }
  function lance(l) { var d = [Math.cos(l.ang), Math.sin(l.ang)], r = [-d[1], d[0]]; return extrudar(l.perfil.map(function (q) { return [q.u, q.y]; }), null, -l.largura / 2, l.largura / 2, function (u, y, w) { return [l.x + u * d[0] + w * r[0], l.y + y, l.z + u * d[1] + w * r[1]]; }); }
  function prisma(pts, furos, y0, y1) { return extrudar(pts, furos, y0, y1, function (x, z, y) { return [x, y, z]; }); }
  function barra(a, b, s) {   /* barra quadrada entre dois pontos */
    var d = [b.x - a.x, b.y - a.y, b.z - a.z], L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]); if (L < 1e-4) return null; d = d.map(function (v) { return v / L; }); var r = Math.abs(d[1]) > 0.98 ? [1, 0, 0] : [-d[2] / hip(d[0], d[2]), 0, d[0] / hip(d[0], d[2])], q = [d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0]], h = s / 2;
    return extrudar([[-h, -h], [h, -h], [h, h], [-h, h]], null, 0, L, function (u, v, w) { return [a.x + d[0] * w + r[0] * u + q[0] * v, a.y + d[1] * w + r[1] * u + q[1] * v, a.z + d[2] * w + r[2] * u + q[2] * v]; });
  }
  function com(m, o) { if (!m) return null; for (var k in o) m[k] = o[k]; return m; }
  function malhasDaPeca(c) {
    var I = c.escada || c.rampa, mat = I.par.material === "aco" || I.par.material === "madeira" ? I.par.material : "concreto", o = { cor: COR[mat], corCorte: CORTE[mat], material: mat, contraste: 0.3 }, L = [];
    arr(I.prismas).forEach(function (q) { L.push(com(prisma(q.pts.map(function (p) { return [p.x, p.z]; }), null, q.y0, q.y1), o)); });
    (I.pecas || arr(I.lances)).forEach(function (l) { if (l.malha) { var pos = [], idx = []; l.malha.forEach(function (t) { t.forEach(function (q) { idx.push(pos.length / 3); pos.push(q[0], q[1], q[2]); }); }); L.push(com({ pos: pos, idx: idx }, o)); } else L.push(com(lance(l), o)); });
    arr(I.patamares).concat(I.patamar ? [I.patamar] : []).forEach(function (q) { L.push(com(prisma(q.pts.map(function (p) { return [p.x, p.z]; }), null, q.y0, q.y1), o)); }); return L.filter(Boolean);
  }
  /* a guarda. so(p) = quais pedaços entram (os que ficam na frente do corte não aparecem). Vai INTEIRA: tubo e balaústre não se cortam ao meio */
  function malhasDaGuarda(g, so) {
    var G = g.guarda, p = G.par, L = [], o = { cor: COR.guarda, inteiro: true, contraste: 0.4 }; so = so || function () { return true; };
    function meio(q) { return [(q.a.x + q.b.x) / 2, (q.a.z + q.b.z) / 2, (q.a.y + q.b.y) / 2]; } function tb(lista, s) { arr(lista).forEach(function (q) { if (so(meio(q), q)) L.push(com(barra(q.a, q.b, s), o)); }); }
    function pe(q, y, h, s) { if (so([q.x, q.z, y])) L.push(com(barra({ x: q.x, y: y, z: q.z }, { x: q.x, y: y + h, z: q.z }, s), o)); }
    arr(G.montantes).forEach(function (q) { pe(q, q.y, p.altura, p.secMontante || 0.04); }); arr(G.balaustres).forEach(function (q) { pe(q, q.y, p.altura - 0.10, 0.0127); });
    tb(G.corrimao, p.secCorrimao || 0.05); tb(G.corrimaos, 0.04); tb(G.travessas, 0.03); tb(G.guias, p.guia || 0.05); tb(G.suportes, 0.014); return L.filter(Boolean);
  }
  /* a obra em volta: lajes com os vãos e paredes com as aberturas, recortadas na janela R = [x0, z0, x1, z1] */
  function aparar(P, R) {   /* polígono dentro do retângulo (Sutherland-Hodgman) */
    [[0, R[0], 1], [0, R[2], -1], [1, R[1], 1], [1, R[3], -1]].forEach(function (e) { var O = [], i; for (i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], da = (a[e[0]] - e[1]) * e[2], db = (b[e[0]] - e[1]) * e[2]; if (da >= 0) O.push(a); if ((da >= 0) !== (db >= 0)) { var t = da / (da - db); O.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } P = O; });
    return P.filter(function (p, i) { var q = P[(i + 1) % P.length]; return hip(p[0] - q[0], p[1] - q[1]) > 1e-5; });
  }
  function ret(c) { var a = num(c.rotY, 0), co = Math.cos(a), si = Math.sin(a), u = num(c.comprimento, 0) / 2, w = num(c.espessura, 0) / 2; return [[-u, -w], [u, -w], [u, w], [-u, w]].map(function (q) { return [c.cx + q[0] * co + q[1] * si, c.cz - q[0] * si + q[1] * co]; }); }
  function y0(c) { return num(c.cy, 0) - num(c.altura, 0) / 2; } function y1(c) { return num(c.cy, 0) + num(c.altura, 0) / 2; }
  function emVolta(X, R, ya, yb) {
    var L = [], Ri = [R[0] + 0.001, R[1] + 0.001, R[2] - 0.001, R[3] - 0.001];
    arr(X.estado.caixas).forEach(function (c) {
      if (!c || (c.tipo !== "laje" && c.tipo !== "viga") || y1(c) < ya || y0(c) > yb) return; var P = aparar(c.contorno ? c.contorno.map(function (q) { return [q.x, q.z]; }) : ret(c), R); if (P.length < 3) return;
      var F = arr(c.furos).map(function (f) { return aparar(arr(f.pts || f).map(function (q) { return [q.x, q.z]; }), Ri); }).filter(function (f) { return f.length > 2; }); L.push(com(prisma(P, F, Math.max(y0(c), ya), Math.min(y1(c), yb)), { cor: "#f6f7f8", corCorte: CORTE.concreto, contraste: 0.2, soCorte: c.tipo === "viga" }));
    });
    pedacos(X, R).forEach(function (q) { if (q.y1 <= ya || q.y0 >= yb) return; L.push(com(prisma(q.pts, null, Math.max(q.y0, ya), Math.min(q.y1, yb)), { cor: COR.parede, corCorte: CORTE.parede, soCorte: true })); }); return L.filter(Boolean);
  }
  /* as paredes sem as portas e janelas: cada vão tira um pedaço, e sobram a verga e o peitoril */
  function pedacos(X, R) {
    var out = [];
    arr(X.L.paredes).forEach(function (w) {
      if (w.muro) return; var co = Math.cos(num(w.rotY, 0)), si = Math.sin(num(w.rotY, 0)), C = w.comprimento / 2, e = w.espessura / 2, V = X.L.vaos.filter(function (v) { return v.parede === w.id; }).sort(function (a, b) { return a.t - b.t; }), u = -C;
      function p(a, b, ya, yb, vao) { if (b - a < 0.005 || yb - ya < 0.005) return; var P = aparar([[a, -e], [b, -e], [b, e], [a, e]].map(function (q) { return [w.cx + q[0] * co + q[1] * si, w.cz - q[0] * si + q[1] * co]; }), R); if (P.length > 2) out.push({ pts: P, y0: ya, y1: yb, vao: vao || null, parede: w.id, pav: w.pav }); }
      V.forEach(function (v) { var a = Math.max(-C, v.t - v.largura / 2), b = Math.min(C, v.t + v.largura / 2); p(u, a, w.base, w.topo); p(a, b, w.base, w.base + num(v.peitoril, 0), v); p(a, b, w.base + num(v.topo, num(v.peitoril, 0) + v.altura), w.topo, v); u = Math.max(u, b); }); p(u, C, w.base, w.topo);
    });
    return out;
  }

  /* ------------------------------------------------------------ O CONJUNTO: uma escada ou rampa com tudo que é dela */
  function conjunto(X, c) {
    var I = c.escada || c.rampa, par = I.par, id = String(c.id), d = [Math.cos(num(par.ang, 0)), Math.sin(num(par.ang, 0))], gs = arr(X.estado.caixas).filter(function (g) { return g && g.tipo === "guarda" && g.guarda && g.guarda.host && String(g.guarda.host.id) === id; });
    var S = { c: c, I: I, par: par, K: I.calc || {}, id: id, rampa: !!c.rampa, d: d, r: [-d[1], d[0]], g: par.giro === "esquerda" ? -1 : 1, base: num(par.base, 0), topo: num(par.base, 0) + num(par.desnivel, 0), modelo: EA().modelo(par.modelo) };
    S.mat = /^(aco|madeira)$/.test(txt(par.material)) ? par.material : "";   /* a curva e a pré-moldada gravam "concreto"; as outras deixam vazio */
    S.guardas = gs.filter(function (g) { return !/^vao/.test(g.guarda.host.lado); }); S.doVao = gs.filter(function (g) { return /^vao/.test(g.guarda.host.lado); }); S.tatil = arr(X.estado.familias).filter(function (f) { return f && (f.segue && String(f.segue.id) === id || String(f.id).indexOf(id + "-") === 0); });
    S.altG = gs.reduce(function (m, g) { return Math.max(m, num(g.guarda.par.altura, 0)); }, 0); S.pegada = EA().pegada(c); var b = [Infinity, Infinity, -Infinity, -Infinity]; S.pegada.forEach(function (P) { P.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); }); }); S.bb = b;
    S.nome = (S.modelo ? S.modelo.nome : S.rampa ? "Rampa" : "Escada") + ""; S.titulo = (S.rampa ? (/^rampa/i.test(S.nome) ? S.nome : "Rampa " + S.nome) : (/^escada/i.test(S.nome) ? S.nome : "Escada " + S.nome.charAt(0).toLowerCase() + S.nome.slice(1)));
    S.quadro = EA().quadro(c, X.estado); S.chave = JSON.stringify([S.rampa, par.forma, par.modelo, par.largura, par.desnivel, S.K.n, S.K.e, S.K.p, S.K.inclinacao, S.K.segmentos, par.material, par.giro, par.vao, S.guardas.length]); return S;
  }
  function alinhado(a, b) { return Math.abs(dot(a, b)) > 0.995; }
  function dirDe(l) { return [Math.cos(l.ang), Math.sin(l.ang)]; }

  /* ------------------------------------------------------------ PLANTA (baixo = cortada; cima = inteira) */
  function planta(c, X, S, cima) {
    var D = c.D, d = DS(), k = 1000 / S.escala, mg = 0.75, R = [S.bb[0] - mg, S.bb[1] - mg, S.bb[2] + mg, S.bb[3] + mg], M = d.mapa(R, 0, 0, k), cota = cima ? S.topo : S.base, corte = cota + 1.2, i; M.den = S.escala; d.escalaCota(D, S.escala);
    function P(p) { return M.P(p.x, p.z); } function poli(Q, cor) { D.add('<polygon points="' + Q.map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="' + cor + '" stroke="none"/>'); }
    /* paredes cortadas; o traço da borda da janela não sai, para ninguém ler parede onde o desenho só terminou */
    pedacos(X, R).forEach(function (q) { if (q.vao || q.y0 > corte - 0.3 || q.y1 < corte - 0.2) return; var A = q.pts.map(M.Pp); poli(A, CORTE.parede); for (i = 0; i < q.pts.length; i++) { var a = q.pts[i], b = q.pts[(i + 1) % q.pts.length]; if (naBorda(a, b, R)) continue; D.linha(M.Pp(a)[0], M.Pp(a)[1], M.Pp(b)[0], M.Pp(b)[1], "ESC-FORTE"); } });
    var W = {}, vs = PS()._int.listasDoPav(c, X.L.pavDe(cota + 0.05)); vs.paredes.forEach(function (w) { W[w.id] = w; }); d.vaosPlanta(D, M, vs.vaos.filter(function (v) { return v.x > R[0] + 0.1 && v.x < R[2] - 0.1 && v.z > R[1] + 0.1 && v.z < R[3] - 0.1; }), W, "layout");
    if (cima && S.I.vao) D.poli(S.I.vao.map(P), "ESC-LINHA", true);
    S.tatil.forEach(function (f) { if (Math.abs(num(f.y, 0) - cota) > 0.2 && !(S.rampa && Math.abs(num(f.y, 0) - S.topo) < 0.2)) return; var av = null; try { av = X.aval(f.famId, f.tipoId, f.inst); } catch (e) { av = null; } var ms = av ? AF()._int.malhas(av, f) : [], J; if (!ms.length || !/piso-tatil/.test(f.famId)) return; J = PR().janelaDe(ms, { eixo: "cima" }, 0.005); var p = M.P(J.u0, J.v0); AF()._int.real(D, ms, { eixo: "cima", k: k, janela: J }, p[0], p[1]); moldar(D, p[0], p[1], (J.u1 - J.u0) * k, (J.v1 - J.v0) * k); });
    var r = S.rampa ? EP().rampa(D, M, S.c, { cota: cota }) : EP().escada(D, M, S.c, { cota: cota, numeroEm: 0.45, numerosTodos: true });
    S.guardas.concat(cima ? S.doVao : []).forEach(function (g) {
      var G = g.guarda, pr = G.par, s = (pr.secMontante || 0.04) / 2, topoG = /^vao/.test(G.host.lado);
      function linha(q, cam, alto) { var ya = q.a.y, yb = q.b.y, a = P(q.a), b = P(q.b), lim = corte; if (cima || Math.max(ya, yb) <= lim) { D.linha(a[0], a[1], b[0], b[1], cam); return; } if (Math.min(ya, yb) >= lim) { D.linha(a[0], a[1], b[0], b[1], alto); return; } var t = (lim - ya) / (yb - ya), m = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; D.linha(a[0], a[1], m[0], m[1], ya < yb ? cam : alto); D.linha(m[0], m[1], b[0], b[1], ya < yb ? alto : cam); }
      arr(G.corrimao).forEach(function (q) { linha(q, "ESC-LINHA", "ESC-OCULTA"); }); arr(G.corrimaos).forEach(function (q) { if (q.n !== 2) linha(q, "ESC-CORRIMAO", "ESC-CORRIMAO-ALTO"); });
      arr(G.montantes).forEach(function (q) { if (!cima && q.y > corte && !topoG) return; var m = P(q); D.fundo(m[0] - s * k, m[1] - s * k, 2 * s * k, 2 * s * k, "#000"); });
    });
    function fora(q) { var cx = (S.bb[0] + S.bb[2]) / 2, cz = (S.bb[1] + S.bb[3]) / 2; return hip(q.x - q.dz * wl - cx, q.z + q.dx * wl - cz) >= hip(q.x + q.dz * wl - cx, q.z - q.dx * wl - cz) - 1e-6 ? wl : -wl; }   /* o lado de fora: na escada em U o de dentro é o outro lance */
    cotasPlanta(D, M, S, R); if (!S.semCorte) S.cortes.forEach(function (q) { var a = M.Pp(q.a), b = M.Pp(q.b), L = hip(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, olha = nx * -q.olho[0] + ny * -q.olho[1] > 0 ? 1 : -1; d.marcaCorte(D, a, b, q.letra, olha); });
    var ch = EF().pontas(S.c), pt = cima ? ch.fim : ch.ini, sg = cima ? 0.45 : -0.45, wl = num(S.par.largura, 1) / 2 + 0.22, wn = fora(pt), no = M.P(pt.x + pt.dx * sg - pt.dz * wn, pt.z + pt.dz * sg + pt.dx * wn);   /* ao lado do piso tátil, nunca em cima dele */ nivelPlanta(D, no, d.nivelTxt(cota)); if (S.rampa) { pt = ch.fim; wn = fora(pt); nivelPlanta(D, M.P(pt.x + pt.dx * 0.45 - pt.dz * wn, pt.z + pt.dz * 0.45 + pt.dx * wn), d.nivelTxt(S.topo)); } return r;
  }
  function EF() { return dep("EscadaFormas", "./escadaformas.js"); }
  function naBorda(a, b, R) { var e = 1e-4; return Math.abs(a[0] - b[0]) < e && (Math.abs(a[0] - R[0]) < e || Math.abs(a[0] - R[2]) < e) || Math.abs(a[1] - b[1]) < e && (Math.abs(a[1] - R[1]) < e || Math.abs(a[1] - R[3]) < e); }
  function nivelPlanta(D, p, t) {
    var h = 2.4, w = DS().largTexto(t, h) + 5.4, q = D.procura(p, w, 4.6, [p[0] - 40, p[1] - 40, p[0] + 40, p[1] + 40], { passo: 1, folga: 0.4 }) || p, x = q[0] - w / 2 + 1.8, y = q[1]; D.circ(x, y, 1.5, "ESC-FINA"); D.cheio([[x, y], [x + 1.5, y], [x, y - 1.5]], "#000"); D.cheio([[x, y], [x - 1.5, y], [x, y + 1.5]], "#000"); D.texto(x + 2.6, y + 0.9, t, h);
  }
  /* cadeias nos dois sentidos: o começo e o fim de cada lance e patamar. Peça curva leva só a medida total */
  function cotasPlanta(D, M, S, R) {
    var d = DS(), curva = /^(caracol|helicoidal|leque|curva)$/.test(txt(S.par.forma)); [S.d, S.r].forEach(function (e, iE) {
      var f = iE ? S.d : S.r, V = [], lo = Infinity, hi = -Infinity, fmin = Infinity, fmax = -Infinity; S.pegada.forEach(function (Q) { var a = Infinity, b = -Infinity; Q.forEach(function (p) { var t = dot(p, e), w = dot(p, f); a = Math.min(a, t); b = Math.max(b, t); fmin = Math.min(fmin, w); fmax = Math.max(fmax, w); }); lo = Math.min(lo, a); hi = Math.max(hi, b); if (!curva) V.push(a, b); });
      V.sort(function (a, b) { return a - b; }); V = V.filter(function (v, i) { return !i || v - V[i - 1] > 0.015; }); var ce = S.I.geo && S.I.geo.centro && /^(caracol|helicoidal)$/.test(S.par.forma) ? dot([S.I.geo.centro.x, S.I.geo.centro.z], e) : null; if (!V.length) V = ce != null && ce > lo && ce < hi ? [lo, ce, hi] : [lo, hi];
      /* o lado da folha: embaixo para a cadeia deitada, à esquerda para a em pé */
      var mp = [M.Pp([e[0], e[1]]), M.Pp([0, 0])], u = [mp[0][0] - mp[1][0], mp[0][1] - mp[1][1]], L = hip(u[0], u[1]), deitada = Math.abs(u[0]) >= Math.abs(u[1]), alvo = deitada ? [0, 1] : [-1, 0], lado = (f[0] * alvo[0] + f[1] * alvo[1]) >= 0 ? fmax : fmin, of = deitada ? 13 : 13, s0;
      function P(t) { return M.Pp([e[0] * t + f[0] * lado, e[1] * t + f[1] * lado]); } u = [u[0] / L, u[1] / L]; s0 = (u[1] * alvo[0] - u[0] * alvo[1]) > 0 ? 1 : -1; var fora = 0.75 * M.k;
      if (V.length > 2) D.cadeia(V.map(P), s0 * (fora + 4), V.slice(1).map(function (v, i) { return d.cotaTxt(v - V[i]); }), { desde: V.map(function () { return fora - 4; }) });
      if (ce == null || deitada) D.cadeia([P(lo), P(hi)], s0 * (fora + (V.length > 2 ? 10.5 : 4)), [d.cotaTxt(hi - lo)], { desde: [fora - 4, fora - 4] }); void of;
    }); void R;
  }

  /* ------------------------------------------------------------ OS PLANOS DE CORTE: AA ao longo do 1º lance, BB atravessado (ou ao longo do 2º lance, quando ele é perpendicular) */
  function planos(S) {
    var I = S.I, c = S.c, L = arr(I.lances), l0 = L[0], out = [], bb = S.bb, m = 0.75;
    function um(letra, p, e, olho) { var t = [], f = [-e[1], e[0]]; void f; [[bb[0] - m, bb[1] - m], [bb[2] + m, bb[1] - m], [bb[2] + m, bb[3] + m], [bb[0] - m, bb[3] + m]].forEach(function (q) { t.push(dot([q[0] - p[0], q[1] - p[1]], e)); }); var a = Math.min.apply(null, t), b = Math.max.apply(null, t); out.push({ letra: letra, p: p, e: e, olho: olho, a: [p[0] + e[0] * a, p[1] + e[1] * a], b: [p[0] + e[0] * b, p[1] + e[1] * b] }); }
    if (/^(caracol|helicoidal)$/.test(txt(S.par.forma))) { var C = I.geo.centro; um("A", [C.x, C.z], S.d, [S.r[0] * -S.g, S.r[1] * -S.g]); return out; }
    if (S.rampa) { var u = num(S.K.comprimentoSegmento, 1) * 0.35;   /* fora do meio, onde ficam a cota e a inclinação */ if (l0.curvo) { var Cc = S.K.centro, am = l0.a0 + l0.da * 0.35, vx = [Math.cos(am) * S.K.ex[0] + Math.sin(am) * S.K.ey[0], Math.cos(am) * S.K.ex[1] + Math.sin(am) * S.K.ey[1]], sg = l0.da < 0 ? -1 : 1, tg = [sg * (-Math.sin(am) * S.K.ex[0] + Math.cos(am) * S.K.ey[0]), sg * (-Math.sin(am) * S.K.ex[1] + Math.cos(am) * S.K.ey[1])], rm = S.K.raio + l0.largura / 2; um("A", [Cc.x + vx[0] * rm, Cc.z + vx[1] * rm], vx, [-tg[0], -tg[1]]); return out; } um("B", [l0.x + S.d[0] * u, l0.z + S.d[1] * u], S.r, [-S.d[0], -S.d[1]]); out[0].letra = "A"; return out; }
    var p = num(S.K.p, 0.28), so = L.length < 2 || L.every(function (l) { return Math.abs(dot([l.x - l0.x, l.z - l0.z], S.r)) < 0.05; }), k = so ? -1 : S.g, ea = [S.r[0] * -k, S.r[1] * -k]; um("A", [l0.x + S.r[0] * -0.25 * l0.largura, l0.z + S.r[1] * -0.25 * l0.largura], S.d, ea);
    var lp = L.filter(function (l) { return !alinhado(dirDe(l), S.d); })[0]; if (lp) { var d2 = dirDe(lp); um("B", [lp.x + S.d[0] * 0.25 * lp.largura, lp.z + S.d[1] * 0.25 * lp.largura], d2, S.d); } else { var j = Math.max(1, Math.floor((l0.k - 1) / 2)) - 0.42; um("B", [l0.x + S.d[0] * j * p, l0.z + S.d[1] * j * p], S.r, [-S.d[0], -S.d[1]]); }
    return out;
  }
  function baseDo(q) { return { u: [q.olho[1], 0, -q.olho[0]], v: [0, -1, 0], d: [q.olho[0], 0, q.olho[1]] }; }
  function janelaDoCorte(S, q) { var B = baseDo(q), us = [q.a, q.b].map(function (p) { return p[0] * B.u[0] + p[1] * B.u[2]; }); return { B: B, u0: Math.min(us[0], us[1]), u1: Math.max(us[0], us[1]), D: dot(q.p, q.olho), R: [S.bb[0] - 0.75, S.bb[1] - 0.75, S.bb[2] + 0.75, S.bb[3] + 0.75] }; }

  /* a vista entra na folha como caminho pronto, que a conta de lugar não enxerga: os quatro cantos dela contam como desenho, senão o bloco vizinho cai por cima */
  function moldar(D, x, y, w, h) { [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].forEach(function (p) { D.traco([[p[0] - 0.01, p[1]], [p[0] + 0.01, p[1]]], false); }); }
  /* a vista cortada: malha do 3D, seção cheia e o contorno do corte */
  function vistaCortada(D, ms, o, x, y) {
    var v = AF()._int.real(D, ms, o, x, y); if (!v) return null; var W = v.w, H = v.h;
    function anda(d) { var i = 0; return d.replace(/-?\d+(?:\.\d+)?/g, function (t) { return n(+t + (i++ % 2 ? y : x)); }); }
    function dentroDaJanela(d) { return d.split("M").slice(1).map(function (q) { var t = (q.match(/-?\d+(?:\.\d+)?/g) || []).map(Number), P = [], i; for (i = 0; i + 1 < t.length; i += 2) P.push([t[i], t[i + 1]]); P = aparar(P, [0, 0, W, H]); return P.length > 2 ? "M" + P.map(function (z) { return n(z[0]) + " " + n(z[1]); }).join("L") + "Z" : ""; }).join(""); }
    function trecho(b) { var t0 = 0, t1 = 1, dx = b[2] - b[0], dy = b[3] - b[1], ok = [[-dx, b[0]], [dx, W - b[0]], [-dy, b[1]], [dy, H - b[1]]].every(function (z) { if (Math.abs(z[0]) < 1e-9) return z[1] >= -1e-6; var r = z[1] / z[0]; if (z[0] < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r); return t0 <= t1; }); return ok ? [b[0] + dx * t0, b[1] + dy * t0, b[0] + dx * t1, b[1] + dy * t1] : null; }
    /* ⚠ a seção sai do motor com a peça inteira, também o que passa da janela: sem recortar, a laje da rampa atravessa o desenho do lado */
    v.cortes.forEach(function (c) { c.d = dentroDaJanela(c.d); c.bordas = c.bordas.map(trecho).filter(Boolean); });
    v.cortes.forEach(function (c) { if (c.d) D.add('<path d="' + anda(c.d) + '" fill="' + c.cor + '" fill-rule="evenodd" stroke="none"/>'); }); var L = [];
    v.cortes.forEach(function (c) { c.bordas.forEach(function (b) { var na = [[0, 0], [0, W], [1, 0], [1, H]].some(function (t) { return Math.abs(b[t[0]] - t[1]) < 0.06 && Math.abs(b[t[0] + 2] - t[1]) < 0.06; }); if (!na) L.push(b); }); });
    moldar(D, x, y, W, H); if (L.length) D.add('<path d="' + L.map(function (b) { return "M" + n(b[0] + x) + " " + n(b[1] + y) + "L" + n(b[2] + x) + " " + n(b[3] + y); }).join("") + '" fill="none" stroke="#000" stroke-width="0.35" stroke-linecap="round" data-cam="ESC-FORTE"/>'); return v;
  }
  function corte(c, X, S, q) {
    var D = c.D, d = DS(), k = 1000 / S.escala, J = janelaDoCorte(S, q), ya = S.base - 0.32, yb = S.topo + Math.max(1.25, S.altG + 0.15), B = J.B, I = S.I, p = num(S.K.p, 0.28), e = num(S.K.e, 0.17); d.escalaCota(D, S.escala);
    function U(pt) { return (pt[0] * B.u[0] + pt[1] * B.u[2] - J.u0) * k; } function Y(y) { return (yb - y) * k; }
    var ms = malhasDaPeca(S.c).concat(emVolta(X, J.R, ya, yb)); S.guardas.concat(S.doVao).forEach(function (g) { if (S.guardaDoCorte && S.guardaDoCorte(g, q)) return; ms = ms.concat(malhasDaGuarda(g, function (m) { return dot(m, q.olho) <= J.D + 0.01; })); });
    vistaCortada(D, ms, { base: B, k: k, corteD: J.D, janela: { u0: J.u0, u1: J.u1, v0: ya, v1: yb } }, 0, 0);
    var W = (J.u1 - J.u0) * k, nv = [{ y: S.base }, { y: S.topo }], vert = [], hz = [], ac = 0;
    if (!S.rampa) arr(I.lances).forEach(function (l) {
      var dl = dirDe(l), at = alinhado(dl, q.e), of = Math.abs(dot([l.x - q.p[0], l.z - q.p[1]], q.olho)), cort = at && of < l.largura / 2 - 0.01, j, n0 = numeroDe(S, l, e); ac++;
      if (!at) return; for (j = 1; j < l.k; j++) { var u = (j - 0.5) * p, pt = [l.x + u * dl[0], l.z + u * dl[1]], h = Math.min(2.2, e * k * 0.38); D.texto(U(pt), Y(l.y + j * e) + (S.mat ? -0.8 : h + 0.9), String(n0 + j), h, { al: "C", semCaixa: true, peso: cort ? 0.08 : 0 }); }
      vert.push({ y0: l.y, y1: l.y + l.k * e, k: l.k, x: U([l.x, l.z]) }); if (cort) hz.push([U([l.x, l.z]), U([l.x + (l.k - 1) * p * dl[0], l.z + (l.k - 1) * p * dl[1]]), l.k - 1]); nv.push({ y: l.y });
    });
    arr(I.prismas).forEach(function (z) { if (z.papel === "patamar") nv.push({ y: z.y1 }); if (z.papel !== "degrau") return; var m = [0, 0]; z.pts.forEach(function (v) { m[0] += v.x / z.pts.length; m[1] += v.z / z.pts.length; }); var xc = cruza(z.pts.map(function (v) { return [v.x, v.z]; }), q); if (xc.length > 1) { D.texto((U(xc[0]) + U(xc[1])) / 2, Y(z.y1) + (z.y1 - z.y0 > 0.1 ? 2.8 : -0.7), String(z.n), 2, { al: "C", semCaixa: true, peso: 0.08 }); return; } if (dot(m, q.olho) > J.D - 0.12 || /leque/.test(S.par.forma) || I.geo && I.geo.centro && Math.abs(dot([m[0] - I.geo.centro.x, m[1] - I.geo.centro.z], q.e)) < I.geo.ri + 0.08) return; D.texto(U(m), Y(z.y1) - 0.7, String(z.n), 1.8, { al: "C", semCaixa: true }); });
    arr(I.patamares).concat(I.patamar ? [I.patamar] : []).forEach(function (z) { nv.push({ y: z.y1 }); });
    /* alturas à esquerda: cada lance com a conta, e o total; níveis à direita */
    if (!S.rampa) {
      vert.sort(function (a, b) { return a.y0 - b.y0; }); var ys = [S.base], tx = []; vert.forEach(function (v) { if (Math.abs(v.y0 - ys[ys.length - 1]) > 0.02) { tx.push(d.cotaTxt(v.y0 - ys[ys.length - 1])); ys.push(v.y0); } ys.push(v.y1); tx.push(v.k + " x " + cp(e) + " = " + d.cotaTxt(v.y1 - v.y0)); }); if (S.topo - ys[ys.length - 1] > 0.02) { tx.push(d.cotaTxt(S.topo - ys[ys.length - 1])); ys.push(S.topo); }
      if (vert.length) { D.cadeia(ys.map(function (y) { return [0, Y(y)]; }), 6, tx, { desde: ys.map(function () { return 1; }) }); D.cadeia([[0, Y(S.base)], [0, Y(S.topo)]], 13, [d.cotaTxt(S.topo - S.base)], { desde: [7, 7] }); } else D.cadeia([[0, Y(S.base)], [0, Y(S.topo)]], 6, [(num(S.K.n, 0)) + " x " + cp(e) + " = " + d.cotaTxt(S.topo - S.base)], { desde: [1, 1] });
      if (hz.length) { var pat = extremos(S, q, U), P = [], tz = []; hz.forEach(function (h) { P.push(h[0], h[1]); }); pat.forEach(function (h) { P.push(h[0], h[1]); }); P = P.sort(function (a, b) { return a - b; }).filter(function (v, i, A) { return !i || v - A[i - 1] > 0.6; }); for (var i = 0; i + 1 < P.length; i++) { var ig = hz.filter(function (h) { return Math.abs(Math.min(h[0], h[1]) - P[i]) < 0.7 && Math.abs(Math.max(h[0], h[1]) - P[i + 1]) < 0.7; })[0]; tz.push(ig ? ig[2] + " x " + cp(p) + " = " + d.cotaTxt((P[i + 1] - P[i]) / k) : d.cotaTxt((P[i + 1] - P[i]) / k)); } D.cadeia(P.map(function (x) { return [x, Y(ya)]; }), -5.5, tz, {}); }
      else { var T = extremos(S, q, U); T = [Math.min.apply(null, T.map(function (h) { return h[0]; })), Math.max.apply(null, T.map(function (h) { return h[1]; }))]; if (isFinite(T[0]) && isFinite(T[1])) D.cadeia([[T[0], Y(ya)], [T[1], Y(ya)]], -5.5, [d.cotaTxt((T[1] - T[0]) / k)], {}); }
      var hl = livreNoCorte(X, S, q); if (hl) { var xh = U(hl.p); D.cadeia([[xh, Y(hl.y0)], [xh, Y(hl.y1)]], 0, [""], {}); var th = "livre " + d.cotaTxt(hl.y1 - hl.y0), wh = d.largTexto(th, 2.2) + 1.4, yh = Y(hl.y0 + (hl.y1 - hl.y0) * 0.62); D.fundo(xh - wh / 2, yh - 2.6, wh, 3.6, "#fff"); D.texto(xh, yh, th, 2.2, { al: "C", semCaixa: true }); }
    } else larguras(D, S, q, U, Y, ya, k);
    if (!S.rampa && !hz.length && !arr(I.prismas).some(function (z) { return z.papel === "degrau"; })) larguras(D, S, q, U, Y, ya, k);
    nv = nv.sort(function (a, b) { return a.y - b.y; }).filter(function (v, i, A) { return !i || v.y - A[i - 1].y > 0.05; }); nv.forEach(function (v) { D.linha(W, Y(v.y), W + 4, Y(v.y), "ESC-FINA"); D.nivel(W + 5.5, Y(v.y), d.nivelTxt(v.y), 1); });
  }
  function numeroDe(S, l, e) { return Math.round((l.y - S.base) / e); }
  /* a extensão, no corte, do que o plano pega (patamar e prisma) */
  function cruza(P, q) { var t = [], i; for (i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], da = dot([a[0] - q.p[0], a[1] - q.p[1]], q.olho), db = dot([b[0] - q.p[0], b[1] - q.p[1]], q.olho); if ((da > 0) !== (db > 0)) { var f = da / (da - db); t.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); } } return t; }
  function extremos(S, q, U) { var out = [], I = S.I; function um(pts) { var t = cruza(pts.map(function (v) { return [v.x, v.z]; }), q); if (t.length > 1) { var u = t.map(U); out.push([Math.min.apply(null, u), Math.max.apply(null, u)]); } } arr(I.prismas).forEach(function (z) { if (z.papel === "patamar" || z.papel === "degrau") um(z.pts); }); arr(I.patamares).concat(I.patamar ? [I.patamar] : []).forEach(function (z) { um(z.pts); }); return out; }
  /* corte atravessado: a largura de cada lance e o espaço entre eles */
  function larguras(D, S, q, U, Y, ya, k) {
    var d = DS(), P = []; S.pegada.forEach(function (F) { var t = cruza(F, q); if (t.length > 1) t.forEach(function (z) { P.push(U(z)); }); }); P = P.sort(function (a, b) { return a - b; }).filter(function (v, i, A) { return !i || v - A[i - 1] > 0.4; }); if (P.length < 2) return;
    D.cadeia(P.map(function (x) { return [x, Y(ya)]; }), -5.5, P.slice(1).map(function (x, i) { var v = (x - P[i]) / k, W = num(S.par.largura, 0); return d.cotaTxt(Math.abs(v - W) < 0.02 ? W : v); }), {});   /* na curva o contorno é feito de cordas e perde 1 cm: vale a largura da peça */
  }
  /* o ponto mais baixo por cima dos degraus, na linha do corte */
  function livreNoCorte(X, S, q) {
    var m = null, p = num(S.K.p, 0.28), e = num(S.K.e, 0.17), lajes = arr(X.estado.caixas).filter(function (l) { return l && l.tipo === "laje" && y0(l) > S.base + 1 && y0(l) < S.topo + 0.01; }), dentro = EA()._int.dentro;
    arr(S.I.lances).forEach(function (l) { var dl = dirDe(l); if (!alinhado(dl, q.e) || Math.abs(dot([l.x - q.p[0], l.z - q.p[1]], q.olho)) > l.largura / 2 - 0.01) return; for (var j = 1; j < l.k; j++) { var u = (j - 0.5) * p, w = [l.x + u * dl[0], l.z + u * dl[1]], y = l.y + j * e; lajes.forEach(function (L) { var P = L.contorno ? L.contorno.map(function (v) { return [v.x, v.z]; }) : ret(L); if (!dentro(w, P) || arr(L.furos).some(function (f) { return dentro(w, arr(f.pts || f).map(function (v) { return [v.x, v.z]; })); })) return; var h = y0(L); if (h > y && (!m || h - y < m.y1 - m.y0)) m = { p: w, y0: y, y1: h }; }); } });
    return m;
  }

  /* ------------------------------------------------------------ RAMPA: o perfil desenvolvido, segmento por segmento (serve para a reta, a em L, a em U e a curva) */
  function perfilRampa(c, X, S) {
    var D = c.D, d = DS(), k = 1000 / S.escala, I = S.I, Ls = num(S.K.comprimentoSegmento, 0), h = num(S.K.h, 0), s = 0, B = [], X0 = 0.8, T = [], pa = arr(I.patamares), yb = S.topo + 1.35, ya = S.base - 0.3, tx = [], esp = num(S.par.espessura, 0.12); d.escalaCota(D, S.escala); function U(v) { return (v + X0) * k; } function Y(y) { return (yb - y) * k; }
    function cheio(P) { D.add('<polygon points="' + P.map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="' + CORTE[S.par.material === "aco" ? "aco" : "concreto"] + '" stroke="none"/>'); }
    arr(I.lances).forEach(function (l, i) {
      var y = num(l.y, S.base + i * h), pf = l.perfil && !l.curvo ? l.perfil.map(function (q) { return [U(s + q.u), Y(y + q.y)]; }) : [[U(s), Y(y)], [U(s + Ls), Y(y + h)], [U(s + Ls), Y(y + h - esp)]].concat(y - esp < S.base && h > 0 ? [[U(s + Ls * Math.max(0, Math.min(1, (esp - (y - S.base)) / h))), Y(S.base)], [U(s), Y(S.base)]] : [[U(s), Y(y - esp)]]); cheio(pf); D.poli(pf, "ESC-FORTE", true); B.push({ s: s, y: y, l: l }); T.push(s, s + Ls); tx.push(d.cotaTxt(Ls));
      var yi = Y(y + h / 2) + esp * k + 5.4; if (Math.abs(yi - 1 - Y(S.base)) < 3) yi = Y(S.base) + 4;   /* fora do tracejado do piso de baixo */ D.texto(U(s + Ls / 2), yi, "i = " + br(num(S.K.inclinacao, 0), 2) + "%", 2.5, { al: "C", peso: 0.1 }); s += Ls;
      var q = pa[i]; if (i < I.lances.length - 1) { var dl = l.curvo ? null : dirDe(l), cp = num(S.par.patamar, 1.2); if (q && dl) { var t = q.pts.map(function (v) { return dot([v.x, v.z], dl); }); cp = Math.max.apply(null, t) - Math.min.apply(null, t); } var y2 = y + h, P2 = [[U(s), Y(y2)], [U(s + cp), Y(y2)], [U(s + cp), Y(y2 - esp)], [U(s), Y(y2 - esp)]]; cheio(P2); D.poli(P2, "ESC-FORTE", true); tx.push(d.cotaTxt(cp)); s += cp; }
    });
    var fim = s; T.push(fim); D.linha(U(-X0), Y(S.base), U(0), Y(S.base), "ESC-FORTE"); D.linha(U(fim), Y(S.topo), U(fim + X0), Y(S.topo), "ESC-FORTE"); D.linha(U(0), Y(S.base), U(fim + X0), Y(S.base), "ESC-OCULTA");
    /* a guarda do modelo, montante por montante, levada para o comprimento desenvolvido */
    function onde(p) { var r = null; B.forEach(function (b) { if (b.l.curvo || r != null) return; var dl = dirDe(b.l), v = [p.x - b.l.x, p.z - b.l.z], t = dot(v, dl), w = Math.abs(dot(v, [-dl[1], dl[0]])); if (t > -0.35 && t < Ls + 0.35 && w < b.l.largura / 2 + 0.2) r = { s: b.s + t, i: B.indexOf(b) }; }); return r; }
    var g0 = S.guardas.filter(function (g) { return !g.guarda.par.soCorrimao; })[0] || S.guardas[0], pr = g0 ? g0.guarda.par : null;
    if (pr) { B.forEach(function (b, i) { var y = b.y, ult = i === B.length - 1; [[pr.soCorrimao ? 0 : pr.altura, "ESC-LINHA"], [num(pr.c1Altura, 0), "ESC-CORRIMAO"], [num(pr.c2Altura, 0), "ESC-CORRIMAO"]].forEach(function (a) { if (!(a[0] > 0)) return; var e0 = a[1] === "ESC-CORRIMAO" && !i ? num(pr.cProlonga, 0) : 0, e1 = a[1] === "ESC-CORRIMAO" && ult ? num(pr.cProlonga, 0) : 0; if (e0) D.linha(U(b.s - e0), Y(y + a[0]), U(b.s), Y(y + a[0]), a[1]); D.linha(U(b.s), Y(y + a[0]), U(b.s + Ls), Y(y + h + a[0]), a[1]); if (e1) D.linha(U(b.s + Ls), Y(y + h + a[0]), U(b.s + Ls + e1), Y(y + h + a[0]), a[1]); if (!ult) D.linha(U(b.s + Ls), Y(y + h + a[0]), U(B[i + 1].s), Y(y + h + a[0]), a[1]); }); });
      var ja = []; S.guardas.forEach(function (g) { if (pr.soCorrimao) return; arr(g.guarda.montantes).forEach(function (m) { var o = onde(m); if (!o || o.s < -0.02 || o.s > fim + 0.02 || ja.some(function (z) { return Math.abs(z - o.s) < 0.25; })) return; ja.push(o.s); D.linha(U(o.s), Y(m.y), U(o.s), Y(m.y + pr.altura), "ESC-FINA"); }); }); }
    var P = T.filter(function (v, i) { return !i || v - T[i - 1] > 0.01; }); D.cadeia(P.map(function (v) { return [U(v), Y(ya)]; }), -5.5, tx, {}); if (P.length > 2) D.cadeia([[U(0), Y(ya)], [U(fim), Y(ya)]], -12, [d.cotaTxt(tx.reduce(function (a, v) { return a + num(/^\./.test(v) ? "0" + v : v, 0); }, 0))], { desde: [6.5, 6.5] });
    var ys = B.map(function (b) { return b.y; }).concat([S.topo]); D.cadeia(ys.map(function (y) { return [0, Y(y)]; }), 6, ys.slice(1).map(function (y, i) { return d.cotaTxt(y - ys[i]); }), {}); if (ys.length > 2) D.cadeia([[0, Y(S.base)], [0, Y(S.topo)]], 12.5, [d.cotaTxt(S.topo - S.base)], { desde: [7, 7] });
    var ult = null; ys.slice().sort(function (a, b) { return a - b; }).forEach(function (y) { var py = Y(y); if (ult != null && ult - py < 5.5) return; ult = py; D.linha(U(fim + X0), py, U(fim + X0) + 4, py, "ESC-FINA"); D.nivel(U(fim + X0) + 5.5, py, d.nivelTxt(y), 1); });
  }

  /* ------------------------------------------------------------ GUARDA-CORPO DE FRENTE: o começo dela no modelo, com o corrimão e o prolongamento */
  function guardaDe(S) { return S.guardas.filter(function (g) { return !g.guarda.par.soCorrimao && arr(g.guarda.balaustres).length; })[0] || S.guardas[0] || null; }
  function trechoDe(g) { var P = g.guarda.pts, i; for (i = 0; i + 1 < P.length; i++) { var L = hip(P[i + 1].x - P[i].x, P[i + 1].z - P[i].z); if (L > 0.4) return { a: P[i], b: P[i + 1], L: L, e: [(P[i + 1].x - P[i].x) / L, (P[i + 1].z - P[i].z) / L] }; } var a = P[0], b = P[P.length - 1], M = hip(b.x - a.x, b.z - a.z) || 1; return { a: a, b: P[1], L: hip(P[1].x - a.x, P[1].z - a.z) || 0.3, e: [(P[1].x - a.x) / (hip(P[1].x - a.x, P[1].z - a.z) || 1), (P[1].z - a.z) / (hip(P[1].x - a.x, P[1].z - a.z) || 1)], M: M }; }
  function ladoDoCorrimao(g, t) { var f = [-t.e[1], t.e[0]], q = arr(g.guarda.corrimaos).filter(function (z) { return hip(z.b.x - z.a.x, z.b.z - z.a.z) > 0.2; })[0]; if (!q) return f; var s = dot([(q.a.x + q.b.x) / 2 - t.a.x, (q.a.z + q.b.z) / 2 - t.a.z], f); return s < 0 ? [-f[0], -f[1]] : f; }
  function vistaGuarda(c, X, S) {
    var D = c.D, d = DS(), g = guardaDe(S), G = g.guarda, p = G.par, t = trechoDe(g), olho = ladoDoCorrimao(g, t), k = 1000 / 20, B = { u: [olho[1], 0, -olho[0]], v: [0, -1, 0], d: [olho[0], 0, olho[1]] }, sg = t.e[0] * B.u[0] + t.e[1] * B.u[2] > 0 ? 1 : -1; d.escalaCota(D, 20);
    var pr = num(p.cProlonga, 0), Lv = Math.min(t.L + 0.15, Math.max(1.35, num(p.espac, 1.2) + 0.15)), incl = (t.b.y - t.a.y) / t.L, uA = t.a.x * B.u[0] + t.a.z * B.u[2], U0 = sg > 0 ? uA - pr - 0.12 : uA - Lv, U1 = sg > 0 ? uA + Lv : uA + pr + 0.12, ya = t.a.y - num(S.K.e, 0.05) - 0.12, yb = t.a.y + Math.max(0, incl) * Lv + num(p.altura, 1) + 0.10;
    function U(s) { return (uA + sg * s - U0) * k; } function Y(y) { return (yb - y) * k; } function nele(x, z) { var v = [x - t.a.x, z - t.a.z], s = dot(v, t.e); return s > -pr - 0.1 && s < t.L + 0.03 && Math.abs(dot(v, [-t.e[1], t.e[0]])) < 0.14 ? s : null; }
    var ms = malhasDaPeca(S.c).concat(malhasDaGuarda(g, function (m, q) { return nele(m[0], m[1]) != null && (!q || nele(q.a.x, q.a.z) != null && nele(q.b.x, q.b.z) != null); })), corteD = dot([t.a.x, t.a.z], olho) + Math.min(0.05, num(S.par.largura, 1) / 4);
    vistaCortada(D, ms, { base: B, k: k, corteD: corteD, janela: { u0: U0, u1: U1, v0: ya, v1: yb } }, 0, 0);
    /* alturas contadas do bocel, no começo da guarda; o prolongamento em cima */
    var xi = sg > 0 ? 0 : (U1 - U0) * k, s0 = sg > 0 ? 1 : -1, H = []; if (p.c2Altura) H.push(p.c2Altura); if (p.c1Altura) H.push(p.c1Altura); if (!p.soCorrimao) H.push(p.altura); H.sort(function (a, b) { return a - b; });
    H.forEach(function (h, i) { D.linha(xi, Y(t.a.y + h), xi - s0 * (6 + i * 6), Y(t.a.y + h), "ESC-CHAMA"); D.cadeia([[xi, Y(t.a.y)], [xi, Y(t.a.y + h)]], s0 * -(5 + i * 6) * -1, [d.cotaTxt(h)], { semExt: true }); }); D.linha(xi, Y(t.a.y), xi - s0 * (6 + (H.length - 1) * 6), Y(t.a.y), "ESC-CHAMA");
    if (pr) { var a = U(-pr), b = U(0), yt = Y(t.a.y + num(p.c1Altura, 0.92)); D.cadeia([[Math.min(a, b), yt], [Math.max(a, b), yt]], 5, [d.cotaTxt(pr)], {}); }
    var ms2 = arr(G.montantes).map(function (m) { return nele(m.x, m.z); }).filter(function (s) { return s != null && s > -0.01 && s <= Math.min(t.L, Lv) + 0.01; }).sort(function (x, y) { return x - y; }); if (ms2.length > 1) D.cadeia([ms2[0], ms2[1]].map(U).sort(function (x, y) { return x - y; }).map(function (x) { return [x, Y(ya)]; }), -5.5, [d.cotaTxt(ms2[1] - ms2[0])], {});
    var bl = arr(G.balaustres).map(function (m) { return nele(m.x, m.z); }).filter(function (s) { return s != null && s > 0 && s < t.L; }).sort(function (x, y) { return x - y; }), li = [];
    if (!p.soCorrimao) li.push("Montante de " + mm(p.secMontante) + " x " + mm(p.secMontante) + " mm a cada " + br(num(ms2.length > 1 ? ms2[1] - ms2[0] : p.espac, 1.2), 2) + " m"); if (bl.length > 1) li.push("Balaústre de 12,7 mm, vão livre de " + cm(Math.max(bl[1] - bl[0] - 0.0127, 0)) + " cm (no máximo " + cm(p.balaustre) + " cm, NBR 14718)"); if (p.c1Altura) li.push("Corrimão duplo de 40 mm, contínuo, com " + cm(pr) + " cm além do primeiro e do último degrau (" + N9 + "6.9.3.2)"); if (p.guia) li.push("Guia de balizamento de " + cm(p.guia) + " cm (" + N9 + "6.6.3)");
    var yy = (yb - ya) * k + 13; li.forEach(function (s) { AS().quebrar(s, 2.2, Math.max(78, (U1 - U0) * k)).forEach(function (z) { D.texto(0, yy, z, 2.2, {}); yy += 3.2; }); });
  }
  /* ------------------------------------------------------------ CORRIMÃO EM CORTE: o tubo, a folga e as alturas, lidos da guarda */
  function corteCorrimao(c, X, S) {
    var D = c.D, d = DS(), g = guardaDe(S), p = g.guarda.par, k = 100, H = Math.max(num(p.soCorrimao ? 0 : p.altura, 0), num(p.c1Altura, 0)) + 0.08, sm = num(p.secMontante, 0.04), st = num(p.secCorrimao, 0.05), ds = Math.abs(num(p.c1Desloc, 0.08)), so = !!p.soCorrimao, eixo = so ? num(null, 0.10) : ds, x0 = 0.30, r = 0.02; d.escalaCota(D, 10);
    function PX(x) { return (x0 + x) * k; } function Y(y) { return (H - y) * k; } function chapa(a, b, ya, yb, cor, cam) { D.fundo(PX(a), Y(yb), (b - a) * k, (yb - ya) * k, cor); D.ret(PX(a), Y(yb), (b - a) * k, (yb - ya) * k, cam || "ESC-LINHA"); }
    chapa(-0.12, 0.42, -0.10, 0, CORTE[S.par.material === "aco" ? "aco" : S.par.material === "madeira" ? "madeira" : "concreto"], "ESC-FORTE");
    if (so) { chapa(-0.15, 0, 0, H - 0.02, CORTE.parede, "ESC-FORTE"); } else { chapa(-sm / 2, sm / 2, 0, p.altura - st / 2, "#e4e8ec"); chapa(-st / 2, st / 2, p.altura - st / 2, p.altura + st / 2, "#aab4bf", "ESC-FORTE"); }
    if (p.guia) chapa(-p.guia / 2, p.guia / 2, 0, p.guia, CORTE.concreto, "ESC-FORTE");
    var face = so ? 0 : sm / 2, alt = [p.c1Altura, p.c2Altura].filter(function (v) { return v > 0; });
    alt.forEach(function (h) { D.poli([[PX(face), Y(h - 0.05)], [PX(eixo), Y(h - 0.05)], [PX(eixo), Y(h - r)]], "ESC-FORTE", false); D.add('<circle cx="' + n(PX(eixo)) + '" cy="' + n(Y(h)) + '" r="' + n(r * k) + '" fill="#aab4bf"/>'); D.circ(PX(eixo), Y(h), r * k, "ESC-FORTE"); });
    var xd = PX(0.42); alt.slice().reverse().concat(so ? [] : [p.altura]).forEach(function (h, i) { D.linha(PX(h === p.altura ? st / 2 : eixo + r), Y(h), xd + 6 + i * 6.5, Y(h), "ESC-CHAMA"); D.cadeia([[xd, Y(0)], [xd, Y(h)]], -(5 + i * 6.5), [d.cotaTxt(h)], { semExt: true }); });
    if (alt.length) { var h1 = alt[0], yq = Y(h1); D.cadeia([[PX(face), yq], [PX(eixo - r), yq], [PX(eixo + r), yq]], 9 + (H - h1) * k, [mm(eixo - r - face), mm(2 * r)], {}); }
    var li = ["Tubo de " + mm(2 * r) + " mm, com " + mm(eixo - r - face) + " mm livres até " + (so ? "a parede" : "o guarda-corpo") + " (" + N9 + "4.6.5)", "Suporte por baixo do tubo: a mão corre sem interrupção", "Medidas do tubo e da folga em mm"], yy = Y(-0.10) + 6; li.forEach(function (s) { AS().quebrar(s, 2.2, 74).forEach(function (z) { D.texto(0, yy, z, 2.2, {}); yy += 3.2; }); });
  }

  /* ------------------------------------------------------------ DEGRAU 1:10: dois degraus do próprio perfil */
  function degrau(c, X, S) {
    var D = c.D, d = DS(), K = S.K, e = num(K.e, 0.17), p = num(K.p, 0.28), k = 100, t = num(S.par.espessura, 0.12), aco = S.par.material === "aco", mad = S.par.material === "madeira", rp = num(S.par.revPiso, 0), re = num(S.par.revEspelho, 0), H = 2 * e + 0.02, i; d.escalaCota(D, 10); function PX(x) { return x * k; } function Y(y) { return (H - y) * k; }
    var leve = aco || mad, abre = S.par.forma === "caracol";
    if (!leve) {   /* maciça: a face de baixo é paralela à linha dos bocéis, com a espessura medida na perpendicular, como na peça do modelo */
      var c0 = Math.sqrt(e * e + p * p), dv = t * c0 / p, P = [[0, 0], [0, e], [p, e], [p, 2 * e], [2 * p, 2 * e], [2 * p, 2 * e - e - dv + e], [0, -dv]]; P[5] = [2 * p, e * 2 - e - dv + 0]; P[5][1] = e * 2 - dv - 0; P[6] = [0, -dv]; P[5][1] = -dv + 2 * e; var Q = P.map(function (q) { return [PX(q[0]), Y(q[1])]; });
      D.add('<polygon points="' + Q.map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="' + CORTE.concreto + '" stroke="none"/>'); D.poli(Q.slice(0, 5), "ESC-FORTE", false); D.linha(Q[5][0], Q[5][1], Q[6][0], Q[6][1], "ESC-FORTE");
      [[Q[4], Q[5]], [Q[6], Q[0]]].forEach(function (s) { D.linha(s[0][0], s[0][1], s[1][0], s[1][1], "ESC-OCULTA"); });
      var nx = e / c0, ny = -p / c0, m = [p * 0.62, e * 0.62 - 0], a = [m[0], m[1]], b = [m[0] + nx * t, m[1] + ny * t]; void a; var a1 = [p, e], b1 = [p + nx * t, e + ny * t]; D.cadeia([[PX(a1[0]), Y(a1[1])], [PX(b1[0]), Y(b1[1])]], 0, [cm(t)], {}); void b;
    } else for (i = 0; i < 2; i++) { var ch = 0.0063, mdl = mad ? 0.04 : ch, x0 = i * p, y = (i + 1) * e; D.fundo(PX(x0 - (mad ? 0.02 : 0)), Y(y), (p + 0.02) * k, Math.max(0.5, mdl * k), CORTE[aco ? "aco" : "madeira"]); D.ret(PX(x0 - (mad ? 0.02 : 0)), Y(y), (p + 0.02) * k, Math.max(0.5, mdl * k), "ESC-LINHA"); if (!abre) { D.fundo(PX(x0), Y(y - mdl), Math.max(0.5, mdl * k), (e - mdl) * k, CORTE[aco ? "aco" : "madeira"]); D.ret(PX(x0), Y(y - mdl), Math.max(0.5, mdl * k), (e - mdl) * k, "ESC-LINHA"); } }
    if (rp) for (i = 0; i < 2; i++) { D.fundo(PX(i * p), Y((i + 1) * e + rp), p * k, rp * k, "#efe6d6"); D.ret(PX(i * p), Y((i + 1) * e + rp), p * k, rp * k, "ESC-LINHA"); } if (re) for (i = 0; i < 2; i++) { D.fundo(PX(i * p - re), Y((i + 1) * e), re * k, e * k, "#efe6d6"); D.ret(PX(i * p - re), Y((i + 1) * e), re * k, e * k, "ESC-LINHA"); }
    for (i = 0; i < 2; i++) D.fundo(PX(i * p), Y((i + 1) * e + rp) - 0.9, 3, 0.9, "#111");   /* a faixa antiderrapante e contrastante na borda */
    var yt = Y(2 * e) - 6; D.cadeia([[PX(0), Y(2 * e)], [PX(p), Y(2 * e)], [PX(2 * p), Y(2 * e)]], 7, [cm(p), cm(p)], { desde: [1, 1, 1] }); void yt; D.cadeia([[0, Y(0)], [0, Y(e)], [0, Y(2 * e)]], 7, [cm(e), cm(e)], {});
    var li = ["2 espelhos + 1 piso = " + br((2 * e + p) * 100, 1) + " cm", "Faixa antiderrapante e contrastante na borda de cada degrau"]; if (!leve) li.push("Espessura da laje da escada: " + cm(t) + " cm"); if (aco) li.push("Piso em chapa dobrada" + (abre ? ", sem espelho" : ", com espelho fechado")); if (rp) li.push("Revestimento do piso: " + cm(rp) + " cm" + (S.par.matPiso ? ", " + S.par.matPiso : "")); li.push("Medidas em cm"); var yy = Y(leve ? -0.02 : -t * Math.sqrt(e * e + p * p) / p) + 6; li.forEach(function (s) { D.texto(0, yy, s, 2.2, {}); yy += 3.2; });
  }

  /* ------------------------------------------------------------ PERSPECTIVA: a peça do modelo com a guarda */
  function perspectiva(c, X, S) {
    var D = c.D, az = Math.atan2(-S.d[0] * 0.75 - S.r[0] * S.g * 0.8, -S.d[1] * 0.75 - S.r[1] * S.g * 0.8), B = PR().axono(az, 0.5), ms = malhasDaPeca(S.c); S.guardas.forEach(function (g) { ms = ms.concat(malhasDaGuarda(g)); }); var J = PR().janelaDe(ms, { base: B }, 0.03), k = Math.min(115 / (J.u1 - J.u0), 115 / (J.v1 - J.v0), 40); AF()._int.real(D, ms, { base: B, k: k, janela: J, px: 7 }, 0, 0); moldar(D, 0, 0, (J.u1 - J.u0) * k, (J.v1 - J.v0) * k);
  }

  /* ------------------------------------------------------------ TABELAS E NOTAS */
  function quantitativo(X, S) {
    var L = [], m = S.c.medidas || {}, q = S.nomes.length, I = S.I; function li(t, u, v, c0) { if (!(v > 0)) return; L.push([t, u, br(v * q, c0 == null ? 2 : c0)]); } var mat = S.mat;
    if (S.rampa) { li("Concreto da rampa", "m³", mat === "aco" ? 0 : num(m.volume, 0)); li("Piso da rampa e dos patamares", "m²", num(m.area, 0)); } else { li("Espelhos", "un", num(m.espelhos, S.K.n), 0); if (!mat) { li("Concreto da escada", "m³", num(m.volume, 0)); li("Forma", "m²", num(m.areaForma, 0)); } li("Piso dos degraus e patamares", "m²", num(m.area, 0)); if (S.par.forma !== "caracol") li("Espelhos, área", "m²", num(m.areaEspelho, 0)); }
    if (mat === "aco" && num(m.massa, num(I.massa, 0))) li("Aço do corpo", "kg", num(m.massa, num(I.massa, 0)), 0);
    var gu = 0, co = 0, gv = 0; S.guardas.forEach(function (g) { var L0 = num(g.medidas && g.medidas.comprimento, 0); if (!g.guarda.par.soCorrimao) gu += L0; arr(g.guarda.corrimaos).forEach(function (z) { co += Math.sqrt(Math.pow(z.b.x - z.a.x, 2) + Math.pow(z.b.y - z.a.y, 2) + Math.pow(z.b.z - z.a.z, 2)); }); }); S.doVao.forEach(function (g) { gv += num(g.medidas && g.medidas.comprimento, 0); });
    li("Guarda-corpo ao longo da subida", "m", gu); li("Guarda-corpo em volta do vão", "m", gv); li("Corrimão, tubo de 40 mm", "m", co); if (I.vao) { var A = 0, V = I.vao; for (var i = 0; i < V.length; i++) { var a = V[i], b = V[(i + 1) % V.length]; A += a.x * b.z - b.x * a.z; } li("Vão aberto na laje", "m²", Math.abs(A / 2)); } var tt = S.tatil.filter(function (f) { return /piso-tatil/.test(f.famId); }).length; if (tt) li("Faixa de piso tátil de alerta", "un", tt, 0);
    return L;
  }
  function textosNotas(X) {
    var L = ["Medidas em metros, salvo indicação. Níveis e alturas contados do piso acabado."], es = X.S.filter(function (s) { return !s.rampa; }), rp = X.S.filter(function (s) { return s.rampa; });
    if (es.length) L.push("Todos os espelhos e pisos da mesma escada têm a mesma medida. Conferir o desnível acabado na obra antes da forma.");
    L.push("Corrimão duplo a 0,92 m e 0,70 m do piso, dos dois lados, contínuo e com 30 cm além das pontas (" + N9 + "6.9.3.2)."); if (X.S.some(function (s) { return s.guardas.some(function (g) { return !g.guarda.par.soCorrimao; }); })) L.push("Guarda-corpo com vão livre entre elementos de no máximo 11 cm (NBR 14718). O fabricante apresenta o cálculo e o ensaio da peça.");
    if (X.S.some(function (s) { return s.tatil.length; })) L.push("Piso tátil de alerta no começo e no fim, em cor contrastante (NBR 16537:2024)."); if (rp.length) L.push("Piso da rampa firme, regular e antiderrapante, com inclinação transversal de no máximo 2% (3% fora do prédio) (" + N9 + "6.6.2.3).");
    if (X.S.some(function (s) { return s.par.material === "aco"; })) L.push("Estrutura de aço: seção do perfil definida no projeto estrutural."); if (X.S.some(function (s) { return !s.mat; })) L.push("Armadura e apoios conforme o projeto estrutural."); return L;
  }
  function conferir(X) {
    var out = [], v = X.campos; function p(nivel, texto, fonte, ids) { out.push({ nivel: nivel, texto: texto, fonte: fonte || "", ids: ids || [] }); }
    X.todas.forEach(function (S) { S.quadro.forEach(function (q) { if (q.ok === false) p("erro", S.titulo + " (" + S.id + "): " + q.item.charAt(0).toLowerCase() + q.item.slice(1) + " de " + q.projeto + ", exigido " + q.exigido + ".", q.fonte, [S.id]); }); if (S.modelo && S.modelo.rota === false) p("aviso", S.titulo + " (" + S.id + "): não serve como rota acessível. " + txt(S.modelo.saida), "", [S.id]); if (!S.guardas.length && num(S.par.desnivel, 0) > 0.19) p("erro", S.titulo + " (" + S.id + "): está sem corrimão. Refaça pela tela Escadas e rampas.", N9 + "6.9", [S.id]); EA().exigencias(S.modelo).forEach(function (q) { if (q[3] == null) p("conferir", S.titulo + " (" + S.id + "): " + q[0].charAt(0).toLowerCase() + q[0].slice(1) + ", exigido " + q[1] + ": " + q[2] + ".", q[4], [S.id]); }); if (S.par.material === "aco") p("conferir", S.titulo + " (" + S.id + "): a bitola do aço é de partida. Peça o cálculo da estrutura.", "", [S.id]); });
    if (X.todas.some(function (S) { return !S.rampa; })) p("conferir", "Altura livre de 2,10 m sobre os degraus: critério da casa. Confira o código de obras do município.");
    p("conferir", "Faixa contrastante na borda do degrau: a largura da NBR 9050, 5.4.4, precisa ser conferida na norma."); [["proprietario", "o proprietário"], ["rt", "o responsável técnico"], ["local", "o endereço"], ["municipio", "o município"]].forEach(function (q) { if (!v[q[0]]) p("falta", "Preencha " + q[1] + ": o campo saiu em branco no carimbo."); }); return out;
  }

  /* ------------------------------------------------------------ GERAR */
  var FMT = [{ id: "A1", w: 841, h: 594 }, { id: "A0", w: 1189, h: 841 }], MG = { e: 25, o: 10 };
  function falha(t) { return { ok: false, folhas: [], avisos: [t], motivo: t }; }
  function gerar(modelo, opcoes) {
    var op = opcoes || {}, B = normalizar(op.escadas), Aq = dep("ArqPranchas", "./arqpranchas.js"); if (!Aq || !Aq._cad || !DS() || !DG() || !LM() || !PS() || !AF() || !EA() || !EP() || !PR() || !RD() || !EF()) return falha("Os motores das folhas de escada não carregaram. Feche e abra o programa de novo.");
    var tem = arr(modelo && modelo.estado && modelo.estado.caixas).filter(function (c) { return c && ((c.tipo === "escada" && c.escada && c.escada.calc) || (c.tipo === "rampa" && c.rampa && c.rampa.calc)) && (!B.ids.length || B.ids.indexOf(String(c.id)) >= 0); }); if (!tem.length) return falha("Não há escada nem rampa no modelo. Coloque uma pela tela Escadas e rampas.");
    var feitas = null, r = Aq._cad(modelo, op, { area: { x: 0, y: 0, w: 1140, h: 800 } }, function (c) { feitas = montar(c, modelo, op, B, tem); return feitas; }); if (!feitas) return { ok: false, folhas: [], avisos: arr(r && r.avisos), motivo: arr(r && r.avisos)[0] || "" };
    feitas.avisos = arr(r.avisos).filter(function (a) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao|taxa de ocupa|divisa do lote|as taxas e os recuos/i.test(a); }).filter(function (a, i, T) { return T.indexOf(a) === i; });
    feitas.imagensPorChave = r.imagensPorChave || {}; feitas.jogo = "escadas"; feitas.tituloPdf = "Detalhe de escadas e rampas"; feitas.cliente = txt(op.proprietario || op.contratante); return feitas;
  }
  function escalaDe(S, B) {   /* a maior em que a planta e o corte cabem lado a lado na A1 */
    if (B.escala) return B.escala; var w = Math.max(S.bb[2] - S.bb[0], S.bb[3] - S.bb[1]) + 1.5; if (S.rampa) w = Math.max(w, arr(S.I.lances).length * (num(S.K.comprimentoSegmento, 0) + num(S.par.patamar, 0)) + 1.6); return ESCALAS.filter(function (e) { return e !== 20 && w * 1000 / e <= (S.rampa ? 330 : 300); })[0] || [75, 100].filter(function (e) { return w * 1000 / e <= 760; })[0] || 100;
  }
  function montar(c, modelo, op, B, tem) {
    var g = DG(), P = PS()._int, E = estilo(op.padrao), blocos = [], sW = P.CAR.w + 2, sH = P.CAR.h + 2, X = { estado: modelo.estado, aval: modelo.avaliarFam, B: B, L: dep("IncAuto", "./incauto.js").leitura(modelo.estado, modelo.avaliarFam, {}) }; c.E = E;
    var v = X.campos = { obra: txt(op.obra), ocupacao: "", local: B.local || txt(op.local), bairro: B.bairro, municipio: B.municipio, uf: B.uf, proprietario: B.proprietario || txt(op.proprietario), rt: B.rt || txt(op.responsavel), registro: B.registro || txt(op.registro), art: B.art, data: B.data || txt(op.data) || P.dataHoje() };
    X.todas = tem.map(function (q) { return conjunto(X, q); }); X.S = []; X.todas.forEach(function (S) { var ig = X.S.filter(function (z) { return z.chave === S.chave; })[0]; if (ig) { ig.nomes.push(S.id); return; } S.nomes = [S.id]; X.S.push(S); }); X.conferencia = conferir(X);
    function bloco(id, k, titulo, fn) { var D = DS().novo(E, true), b; c.D = D; c.def = { id: id, pav: 0, numero: "" }; try { b = g.capturar(D, fn); } catch (e) { c.avisos.push(titulo + ": " + (e && e.message ? e.message : String(e))); if (op.depurar) throw e; return; } if (b.box) blocos.push({ id: id, g: "s" + k, titulo: titulo, w: b.box[2] - b.box[0], h: b.box[3] - b.box[1], bloco: b, esc: "", ord: k * 1000 + blocos.length }); }
    function comTitulo(nome, escala, fn) { var D = c.D, m0 = g.marca(D), sub = fn(); var rec = g.recorte(D, m0, g.marca(D)); if (rec.box) { var x = rec.box[0], y = rec.box[3] + 5; D.texto(x, y + 4, nome, 4, { peso: 0.12 }); D.texto(x, y + 8.4, (escala ? "ESCALA: 1/" + escala : "SEM ESCALA"), 2.5); if (typeof sub === "string" && sub) D.texto(x, y + 12.6, sub, 2.5); } }
    function esc1(e) { if (blocos.length) blocos[blocos.length - 1].esc = e ? "1:" + e : "SEM ESCALA"; }
    X.S.forEach(function (S, k) {
      S.escala = escalaDe(S, B); S.cortes = planos(S); S.k = k; var rot = S.titulo + (X.S.length > 1 || S.nomes.length > 1 ? " (" + S.nomes.join(", ") + ")" : ""), T = rot.toUpperCase(), z = S.id;
      function pl(cima) { bloco("planta-" + (cima ? "cima-" : "baixo-") + z, k, T, function () { comTitulo((S.rampa && !S.dupla ? "Planta" : cima ? "Planta do piso de cima" : "Planta do piso de baixo"), S.escala, function () { var r = planta(c, X, S, cima); return r && r.texto ? r.texto.join(" · ") : ""; }); }); esc1(S.escala); }
      pl(false); if (!S.rampa) pl(true);
      if (S.rampa) { bloco("perfil-" + z, k, T, function () { comTitulo("Perfil da rampa" + (S.I.lances.length > 1 || S.par.forma === "curva" ? " (desenvolvido)" : ""), S.escala, function () { perfilRampa(c, X, S); }); }); esc1(S.escala); }
      S.cortes.forEach(function (q) { var e0 = S.escala; if (S.rampa) S.escala = 25; bloco("corte-" + q.letra.toLowerCase() + "-" + z, k, T, function () { comTitulo("Corte " + q.letra + q.letra, S.escala, function () { corte(c, X, S, q); }); }); esc1(S.escala); S.escala = e0; });
      if (guardaDe(S)) { if (trechoDe(guardaDe(S)).L > 0.6) { bloco("guarda-" + z, k, T, function () { comTitulo(guardaDe(S).guarda.par.soCorrimao ? "Corrimão: vista" : "Guarda-corpo e corrimão: vista", 20, function () { vistaGuarda(c, X, S); }); }); esc1(20); } bloco("corrimao-" + z, k, T, function () { comTitulo("Corrimão: corte", 10, function () { corteCorrimao(c, X, S); }); }); esc1(10); }
      if (!S.rampa) { bloco("degrau-" + z, k, T, function () { comTitulo("Degrau", 10, function () { degrau(c, X, S); }); }); esc1(10); }
      bloco("perspectiva-" + z, k, T, function () { comTitulo("Perspectiva", null, function () { perspectiva(c, X, S); }); }); esc1(null);
      bloco("quadro-" + z, k, T, function () { PS().tabela(c.D, 0, 0, [46, 36, 38, 62], [{ cels: ["ITEM", "EXIGIDO", "PROJETO", "NORMA"], cab: true }].concat(S.quadro.filter(function (q) { return q.exigido || q.projeto !== "serve"; }).map(function (q) { return [q.item, q.exigido || "", q.projeto, q.fonte]; })), { titulo: "EXIGIDO E PROJETO: " + T, h: 2.2, al: ["E", "C", "C", "E"] }); });
      S.quant = quantitativo(X, S); bloco("quantitativo-" + z, k, T, function () { PS().tabela(c.D, 0, 0, [74, 14, 22], [{ cels: ["ITEM", "UN", "QTD"], cab: true }].concat(S.quant), { titulo: "QUANTITATIVO" + (S.nomes.length > 1 ? " (" + S.nomes.length + " iguais)" : ""), h: 2.2, al: ["E", "C", "D"] }); });
    });
    bloco("notas", X.S.length - 1, "NOTAS", function () { P.notas(c.D, 0, 0, 150, "NOTAS GERAIS", textosNotas(X)); });

    var pede = [Math.max.apply(null, blocos.map(function (b) { return b.w; })), Math.max.apply(null, blocos.map(function (b) { return b.h; }))], fmt = null; FMT.some(function (f) { if (pede[0] <= f.w - MG.e - MG.o - 8 && pede[1] <= f.h - 2 * MG.o - 8) { fmt = f; return true; } return false; });
    if (!fmt) { fmt = { id: "ESPECIAL", w: Math.ceil(Math.max(1189, pede[0] + MG.e + MG.o + 12)), h: Math.ceil(Math.max(841, pede[1] + 2 * MG.o + 12)) }; c.avisos.push("O desenho é maior que a A0: a folha saiu com " + fmt.w + " x " + fmt.h + " mm."); }
    var W = fmt.w - MG.e - MG.o - 8, H = fmt.h - 2 * MG.o - 8, lista = P.arrumar(blocos, W, H, sW, sH), tampa = []; lista.forEach(function (f) { tampa = tampa.concat(LM()._int.cobertos(f, W, H, sW, sH)); }); if (tampa.length) X.conferencia.push({ nivel: "erro", texto: "Desenho encoberto na folha: " + tampa.join(", ") + ".", fonte: "", ids: [] });
    var verif = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: tampa.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] }, X0 = MG.e + 4, Y0 = MG.o + 4, prefixo = "ESC";
    var folhas = lista.map(function (f, k) {
      var D = DS().novo(E, true), rot = dois(k + 1), num0 = prefixo + "-" + rot, mapaB = {}, es = {}; f.forEach(function (q) { mapaB[q.b.id] = q.b.bloco; es[q.b.id] = q.b.esc || "SEM ESCALA"; }); g.compor(D, { itens: f.map(function (q) { return { id: q.b.id, x: q.x, y: q.y, w: q.b.w, h: q.b.h }; }) }, mapaB, { x: X0, y: Y0 }, { escalas: es, numerar: false });
      var cf = DS().conferir(D, [MG.e, MG.o, fmt.w - MG.o, fmt.h - MG.o]); verif.textoTexto += cf.textoTexto.length; verif.textoLinha += cf.textoLinha.length; verif.foraJanela += cf.foraJanela.length; verif.total += cf.total; verif.porFolha.push({ numero: num0, textoTexto: cf.textoTexto, textoLinha: cf.textoLinha, foraJanela: cf.foraJanela });
      var F = DS().novo(E, false), z = {}, tit = f.map(function (q) { return q.b.titulo; }).filter(function (t, q, A) { return A.indexOf(t) === q && t !== "NOTAS"; }); Object.keys(v).forEach(function (q) { z[q] = v[q]; }); if (!tit.length) tit = ["NOTAS"];
      F.ret(MG.e, MG.o, fmt.w - MG.e - MG.o, fmt.h - 2 * MG.o, "INC-QUADRO"); z.conteudo = tit.join(", ") + ": PLANTAS, CORTES E DETALHES"; z.escala = "INDICADA"; z.folha = rot + "/" + dois(lista.length); P.carimbo(F, fmt.w - MG.o - P.CAR.w, fmt.h - MG.o - P.CAR.h, z, { tituloProjeto: "DETALHE DE ESCADAS E RAMPAS" }); if (B.nota) F.texto(MG.e + 4, fmt.h - MG.o - 3, B.nota, 2.5);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(fmt.w) + 'mm" height="' + n(fmt.h) + 'mm" viewBox="0 0 ' + n(fmt.w) + " " + n(fmt.h) + '" font-family="' + esc(AS().FONTE.css) + '" data-folha="escadas-' + rot + '" data-numero="' + num0 + '"><title>' + esc(num0 + " - " + tit.slice(0, 3).join(", ")) + '</title><rect x="0" y="0" width="' + n(fmt.w) + '" height="' + n(fmt.h) + '" fill="#fff"/><g data-corpo="1">' + D.svg() + '</g><g data-folha-moldura="1">' + F.svg() + "</g></svg>"; if (/NaN|undefined/.test(svg)) c.avisos.push("Folha " + num0 + ": há valor inválido no desenho.");
      return { id: "escadas-" + rot, tipo: "escadas", tipos: ["escadas"], rotulo: rot, numero: num0, titulo: tit.slice(0, 3).join(", "), formato: fmt.id, escala: "INDICADA", svg: svg, blocos: f.map(function (q) { return q.b.id; }) };
    });
    var qd = []; X.S.forEach(function (S) { S.quadro.forEach(function (q) { qd.push([S.nomes.join(", ") + ": " + q.item, q.exigido, q.projeto, q.fonte]); }); });
    return { ok: folhas.length > 0, folhas: folhas, formato: fmt.id, indices: c.idx, lista: folhas.map(function (f) { return { numero: f.numero, titulo: f.titulo, formato: f.formato, escala: f.escala }; }), verificacao: verif, prefixo: prefixo, revisao: txt(op.revisao) || "R00",
      escadas: { conjuntos: X.S.map(function (S) { return { id: S.id, nomes: S.nomes, titulo: S.titulo, rampa: S.rampa, escala: S.escala, quantitativo: S.quant, cortes: S.cortes.length }; }), quadro: qd, conferencia: X.conferencia, campos: v } };
  }

  var api = { VERSAO: 1, gerar: gerar, normalizar: normalizar, ESCALAS: ESCALAS, CAMPOS: CAMPOS, _int: { conjunto: conjunto, planos: planos, malhasDaPeca: malhasDaPeca, malhasDaGuarda: malhasDaGuarda, pedacos: pedacos, aparar: aparar, emVolta: emVolta } };
  global.EscFolhas = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
