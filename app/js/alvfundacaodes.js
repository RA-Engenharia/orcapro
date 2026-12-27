/* =====================================================================
 * alvfundacaodes.js — o desenho da fundação calculada em js/alvfundacao.js: planta em cores para a tela e o memorial, corte típico e a folha do
 * caderno de montagem. Só desenha: número nenhum nasce aqui. 27/12/2026.
 *   AlvFundacaoDes.modos(R)            → [{ id, nome }] o que a planta sabe mostrar
 *   AlvFundacaoDes.planta(R, op)       → { svg, min, max, un, casas, titulo }   op = { modo, w, h, sel }
 *   AlvFundacaoDes.corte(R, i)         → svg do corte da peça i (com ferro e cotas em cm)
 *   AlvFundacaoDes.folha(c, H)         → a folha do caderno (js/alvcaderno.js); c.fund = R
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function cm(m) { return String(Math.round(m * 1000) / 10).replace(".", ","); }
  function n2(v) { return Math.round(v * 100) / 100; }
  function AF() { return dep("AlvFundacao", "./alvfundacao.js"); }
  function MP() { return dep("AlvMapa", "./alvmapa.js"); }
  var FERRO = "#c0392b", CONC = "#cfd4da";
  /* casa girada: o sentido é o de uma parede, não o da folha */
  function nomeRad(R, m) { return R.sentidos && /^[is][xz]$/.test(m[0]) ? m[1].replace(/, .*/, ", ") + R.sentidos[m[0].charAt(1)] : m[1]; }
  var M_RAD = [["w", "Afundamento", "mm", 1, 1000], ["p", "Pressão no solo", "kPa", 0, 1], ["ix", "Momento embaixo, horizontal", "kN·m/m", 1, 1], ["iz", "Momento embaixo, vertical", "kN·m/m", 1, 1], ["sx", "Momento em cima, horizontal", "kN·m/m", 1, 1], ["sz", "Momento em cima, vertical", "kN·m/m", 1, 1]];
  function modos(R) {
    if (R.tipo === "radier") return M_RAD.map(function (m) { return { id: m[0], nome: nomeRad(R, m) }; });
    return R.tipo === "corrida" ? [{ id: "tensao", nome: "Pressão no solo" }, { id: "uso", nome: "Quanto do limite usa" }] : [{ id: "carga", nome: "Carga por estaca" }, { id: "mom", nome: "Momento nas vigas" }];
  }
  /* o retângulo de uma peça corrida, em metros */
  function faixa(p) { var e = AF().eixo(p), b = (p.A || p.b) / 2, L = Math.sqrt(Math.pow(e.b[0] - e.a[0], 2) + Math.pow(e.b[1] - e.a[1], 2)) || 1, nx = -(e.b[1] - e.a[1]) / L * b, nz = (e.b[0] - e.a[0]) / L * b; return [[e.a[0] + nx, e.a[1] + nz], [e.b[0] + nx, e.b[1] + nz], [e.b[0] - nx, e.b[1] - nz], [e.a[0] - nx, e.a[1] - nz]]; }
  function parede(w) { var b = w.t / 2, u = w.dir, q = [w.o[0] + u[0] * w.L, w.o[1] + u[1] * w.L]; return [[w.o[0] - u[1] * b, w.o[1] + u[0] * b], [q[0] - u[1] * b, q[1] + u[0] * b], [q[0] + u[1] * b, q[1] - u[0] * b], [w.o[0] + u[1] * b, w.o[1] - u[0] * b]]; }
  function bloco(b) { var u = b.dir, a = b.A / 2, c = b.B / 2; return [[-a, -c], [a, -c], [a, c], [-a, c]].map(function (q) { return [b.p[0] + q[0] * u[0] - q[1] * u[1], b.p[1] + q[0] * u[1] + q[1] * u[0]]; }); }
  function estacas(b) { var u = b.dir; return b.estacas === 1 ? [b.p] : [[b.p[0] - u[0] * b.e / 2, b.p[1] - u[1] * b.e / 2], [b.p[0] + u[0] * b.e / 2, b.p[1] + u[1] * b.e / 2]]; }
  function limites(R) { var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; function p(q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); } if (R.tipo === "radier") arr(R.contorno).forEach(p); else arr(R.pecas).forEach(function (q) { faixa(q).forEach(p); }); arr(R.blocos).forEach(function (b) { bloco(b).forEach(p); }); arr(R.paredes).forEach(function (w) { parede(w).forEach(p); }); return { x0: x0, x1: x1, z0: z0, z1: z1 }; }

  function planta(R, op) {
    op = op || {}; var md = modos(R).filter(function (m) { return m.id === op.modo; })[0] || modos(R)[0], W = op.w || 620, H = op.h || 420, l = limites(R), k = Math.min((W - 50) / (l.x1 - l.x0), (H - 50) / (l.z1 - l.z0)), ox = (W - (l.x1 - l.x0) * k) / 2, oy = (H - (l.z1 - l.z0) * k) / 2, h = [], v = [], un = "", casas = 0, mapa;
    function T(q) { return n2(ox + (q[0] - l.x0) * k) + "," + n2(oy + (q[1] - l.z0) * k); }
    function pol(P, fill, extra) { return '<polygon points="' + P.map(T).join(" ") + '" fill="' + fill + '"' + (extra || "") + "/>"; }
    function txt(q, t, cor, dy) { var p = T(q).split(","); return '<text x="' + p[0] + '" y="' + n2(+p[1] + (dy || 0)) + '" font-size="11" font-weight="600" text-anchor="middle" dominant-baseline="middle" fill="' + (cor || "#14233B") + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + esc(t) + "</text>"; }
    if (R.tipo === "radier") {
      var m = M_RAD.filter(function (q) { return q[0] === md.id; })[0], c = R.campo, g = c[md.id]; un = m[2]; casas = m[3];
      var el = c.con.map(function (q) { return Math.max(0, (g[q[0]] + g[q[1]] + g[q[2]] + g[q[3]]) / 4 * m[4]); }); v = el;
    } else if (R.tipo === "corrida") { v = R.pecas.map(function (p) { return md.id === "tensao" ? p.tensao : p.uso * 100; }); un = md.id === "tensao" ? "kPa" : "%"; }
    else { v = md.id === "carga" ? R.blocos.map(function (b) { return b.porEstaca; }) : R.pecas.map(function (p) { return Math.max(p.Mi, p.Ms); }); un = md.id === "carga" ? "kN" : "kN·m"; casas = md.id === "carga" ? 0 : 1; }
    var mx = Math.max.apply(null, v.concat([0])), mn = Math.min.apply(null, v.concat([mx])); if (mx - mn < Math.max(1e-9, mx * 0.02)) mn = 0; if (!(mx > 0)) mx = 1;
    /* na sapata e na estaca a cor vai de zero ao limite: vermelho só perto do limite, e não na peça que por acaso é a maior */
    var lim = md.id === "tensao" ? R.op.sigAdm : md.id === "uso" ? 100 : md.id === "carga" ? R.estaca.carga : 0; if (lim > 0) { mn = 0; mx = Math.max(lim, mx); } mapa = { modo: md.id === "uso" ? "uso" : md.id, min: mn, max: mx, casas: casas }; function cor(x) { return MP() ? MP().cor(x, mapa) : "#9db7dd"; }
    if (R.tipo === "radier") {
      R.campo.con.forEach(function (q, i) { var P = q.map(function (n) { var o = R.campo.nos[n]; return [R.campo.x0 + o.x, R.campo.z0 + o.z]; }), f = cor(v[i]); h.push(pol(P, f, ' stroke="' + f + '" stroke-width=".7"')); });
      h.push(pol(R.contorno, "none", ' stroke="#14233B" stroke-width="1.6"'));
    } else {
      R.pecas.forEach(function (p, i) { h.push(pol(faixa(p), md.id === "carga" ? CONC : cor(v[i]), ' stroke="#14233B" stroke-width="' + (op.sel === p.id ? 2.6 : 0.9) + '" data-fund-peca="' + esc(p.id) + '"')); });
      arr(R.blocos).forEach(function (b, i) { h.push(pol(bloco(b), md.id === "carga" ? cor(v[i]) : "#eef1f5", ' stroke="#14233B" stroke-width="1.2" data-fund-bloco="' + i + '"')); estacas(b).forEach(function (q) { var p = T(q).split(","); h.push('<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + n2(R.estaca.d / 2 * k) + '" fill="none" stroke="#14233B" stroke-width="1" stroke-dasharray="4 2.5"/>'); }); });
    }
    arr(R.paredes).forEach(function (w) { h.push(pol(parede(w), R.tipo === "radier" ? "none" : "#ffffff", ' fill-opacity=".45" stroke="#14233B" stroke-width=".7" stroke-dasharray="5 3"')); });
    if (R.tipo !== "radier") R.pecas.forEach(function (p, i) { var e = AF().eixo(p), k4 = R.tipo === "baldrame" ? 0.25 / Math.max(1, p.apoios.length - 1) * 2 : 0.5, q = [e.a[0] + (e.b[0] - e.a[0]) * k4, e.a[1] + (e.b[1] - e.a[1]) * k4]; if (md.id === "carga") { h.push(txt(q, p.nome)); return; } h.push(txt(q, p.nome + ": " + br(v[i], casas))); });
    if (md.id === "carga" && R.tipo === "baldrame") R.blocos.forEach(function (b, i) { h.push(txt(b.p, br(v[i], 0))); });
    if (R.tipo === "radier") arr(R.paredes).forEach(function (w) { h.push(txt([w.o[0] + w.dir[0] * w.L / 2, w.o[1] + w.dir[1] * w.L / 2], w.nome)); });
    return { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="' + esc("Planta da fundação: " + md.nome) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + h.join("") + "</svg>", min: mn, max: mx, un: un, casas: casas, limite: lim > 0 ? lim : null, titulo: md.nome, modo: md.id, mapa: mapa };
  }

  /* o que vai no corte: tudo em metros, y para cima, 0 no topo da peça */
  function dadosCorte(R, i) {
    if (R.tipo === "radier") return { b: 0.9, h: R.h, t: arr(R.paredes)[0].t, borda: true, linhas: ["ix", "iz", "sx", "sz"].map(function (k) { return R.ferro[k] ? R.ferro[k].nome + ": " + R.ferro[k].texto : ""; }).filter(Boolean), titulo: "Radier, corte na borda" };
    var p = R.pecas[i || 0]; if (!p) return null;
    if (R.tipo === "corrida") return { b: p.A, h: p.h, t: p.t, prof: R.prof, sup: p.longo.sup, inf: p.longo.inf, trans: p.principal, linhas: ["Atravessado, embaixo: " + p.principal.texto, "Corrido, embaixo: " + p.longo.inf.texto, "Corrido, em cima: " + p.longo.sup.texto], titulo: "Sapata da parede " + p.nome };
    return { b: p.b, h: p.h, t: p.t, prof: R.prof, sup: p.sup, inf: p.inf, estribo: p.estribo, linhas: ["Em cima: " + (p.sup ? p.sup.texto : "não cabe"), "Embaixo: " + (p.inf ? p.inf.texto : "não cabe"), "Estribo: " + (p.estribo ? p.estribo.texto : "não passa")], titulo: "Viga da parede " + p.nome };
  }
  /* desenha o corte por funções da caneta (tela ou folha): G = { ret(x,y,w,h,fill,pena), lin(x1,y1,x2,y2,cor,pena), bola(x,y,r), cota(x1,y1,x2,y2,off,t) } em metros */
  function pintaCorte(G, c, cob) {
    var b = c.b, h = c.h, x0 = c.borda ? 0 : -b / 2, pr = Math.max(0, c.prof || 0), sobe = pr + 0.3, xp = c.borda ? 0.3 : -c.t / 2;
    G.ret(x0 - (c.borda ? 0.05 : 0.05), -h - 0.05, b + (c.borda ? 0.05 : 0.1), 0.05, "#e9e4d8", 0.18); G.ret(x0, -h, b, h, CONC, 0.5); G.ret(xp, 0, c.t, sobe, "#d9d6cf", 0.35);
    if (pr) { G.lin(x0 - 0.12, pr, xp, pr, "#7a5a2f", 0.35); G.lin(xp + c.t, pr, x0 + b + 0.12, pr, "#7a5a2f", 0.35); }
    /* o que não cabe lado a lado (2 cm livres) vai para a segunda camada, 2 cm mais para dentro */
    function fila(f, y) { if (!f || !f.n) return; var L = b - 2 * cob - 0.02, d = f.phi / 1000, m = Math.max(2, Math.floor((L + 0.02) / (d + 0.02) + 0.05)), i, r = f.n, s = 0, q; while (r > 0) { q = Math.min(r, m); for (i = 0; i < q; i++) G.bola(x0 + cob + 0.01 + (q > 1 ? L * i / (q - 1) : 0), y + s * (y < -h / 2 ? 1 : -1) * (d + 0.02), Math.max(0.005, d / 2)); r -= q; s++; } }
    if (c.borda) { [-h + cob, -cob].forEach(function (y, q) { G.lin(x0 + cob, y, x0 + b, y, FERRO, 0.5); for (var x = x0 + cob + 0.03; x < x0 + b - 0.02; x += 0.15) G.bola(x, y + (q ? -0.009 : 0.009), 0.006); }); G.lin(x0 + cob, -h + cob, x0 + cob, -cob, FERRO, 0.5); }
    else if (c.trans) { G.lin(x0 + cob, -h + cob, x0 + b - cob, -h + cob, FERRO, 0.5); G.lin(x0 + cob, -h + cob, x0 + cob, -h + cob + Math.min(0.1, h - 2 * cob), FERRO, 0.5); G.lin(x0 + b - cob, -h + cob, x0 + b - cob, -h + cob + Math.min(0.1, h - 2 * cob), FERRO, 0.5); fila(c.inf, -h + cob + 0.012); fila(c.sup, -cob - 0.005); }
    else { [[x0 + cob, -cob, x0 + b - cob, -cob], [x0 + b - cob, -cob, x0 + b - cob, -h + cob], [x0 + b - cob, -h + cob, x0 + cob, -h + cob], [x0 + cob, -h + cob, x0 + cob, -cob]].forEach(function (l) { G.lin(l[0], l[1], l[2], l[3], FERRO, 0.35); }); fila(c.inf, -h + cob + 0.012); fila(c.sup, -cob - 0.012); }
    if (!c.borda) G.cota(x0, -h - 0.05, x0 + b, -h - 0.05, 1, cm(b)); G.cota(x0 + b, -h, x0 + b, 0, 1, cm(h)); if (pr) G.cota(x0 + b, 0, x0 + b, pr, 1, cm(pr));
    return { x0: x0 - 0.12, x1: x0 + b + 0.12, y0: -h - 0.05, y1: sobe };
  }
  function corte(R, i) {
    var c = dadosCorte(R, i); if (!c) return ""; var W = 330, H = 230, sobe = (c.prof || 0) + 0.3, k = Math.min((W - 110) / (c.b + 0.24), (H - 60) / (c.h + 0.05 + sobe)), ox = c.borda ? 40 : W / 2 - 14, oy = 16 + sobe * k, h = [];
    function X(x) { return n2(ox + x * k); } function Y(y) { return n2(oy - y * k); }
    pintaCorte({ ret: function (x, y, w, a, f, p) { h.push('<rect x="' + X(x) + '" y="' + Y(y + a) + '" width="' + n2(w * k) + '" height="' + n2(a * k) + '" fill="' + f + '" stroke="#14233B" stroke-width="' + p * 2.4 + '"/>'); }, lin: function (a, b, c2, d, cor, p) { h.push('<line x1="' + X(a) + '" y1="' + Y(b) + '" x2="' + X(c2) + '" y2="' + Y(d) + '" stroke="' + cor + '" stroke-width="' + p * 4 + '" stroke-linecap="round"/>'); }, bola: function (x, y, r) { h.push('<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="' + Math.max(2.2, n2(r * k)) + '" fill="' + FERRO + '"/>'); },
      cota: function (x1, y1, x2, y2, s, t) { var hor = Math.abs(y1 - y2) < 1e-6, d = 16; if (hor) h.push('<path d="M' + X(x1) + " " + (Y(y1) + d) + "H" + X(x2) + "M" + X(x1) + " " + (Y(y1) + d - 4) + "v8M" + X(x2) + " " + (Y(y1) + d - 4) + 'v8" stroke="#14233B" fill="none"/><text x="' + n2((X(x1) + X(x2)) / 2) + '" y="' + (Y(y1) + d + 13) + '" font-size="11" text-anchor="middle" fill="#14233B">' + t + "</text>"); else { var xx = X(x1) + d + 8, m = n2((Y(y1) + Y(y2)) / 2); h.push('<path d="M' + xx + " " + Y(y1) + "V" + Y(y2) + "M" + (xx - 4) + " " + Y(y1) + "h8M" + (xx - 4) + " " + Y(y2) + 'h8" stroke="#14233B" fill="none"/><text x="' + (xx + 7) + '" y="' + m + '" font-size="11" dominant-baseline="middle" fill="#14233B">' + t + "</text>"); } } }, c, 0.04);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="' + esc(c.titulo + ". " + c.linhas.join(". ")) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + h.join("") + "</svg>";
  }

  /* ---------------------------------------------------------------- a folha do caderno */
  var ESC = [20, 25, 50, 75, 100, 125, 150, 200, 250];
  function folha(c, H) {
    var R = c.fund, D = c.D, A = dep("AcoPranchas", "./acopranchas.js"), T = D.E.T, ar = c.geo.area, wQ = Math.max(250, ar.w * 0.4), wP = ar.w - wQ - 8, l = limites(R), w = l.x1 - l.x0, h = l.z1 - l.z0, mg = 26, W = wP - 2 * mg, Hh = ar.h - 2 * mg - 18, es = ESC.filter(function (e) { return w * 1000 / e <= W && h * 1000 / e <= Hh; })[0] || 250, k = 1000 / es, ox = ar.x + mg + (W - w * k) / 2, oy = ar.y + 16 + mg + Math.min(30, (Hh - h * k) / 2), xq = ar.x + wP + 6, y = ar.y + 2;
    function P(q) { return [ox + (q[0] - l.x0) * k, oy + (q[1] - l.z0) * k]; }
    A.tituloVista(D, ar.x + 4, ar.y + 2, "PLANTA DA FUNDAÇÃO: " + R.nome.toUpperCase(), "ESCALA 1:" + es);
    if (R.tipo === "radier") H.poli(D, R.contorno.map(P), CONC, 0.55, 0.5);
    R.pecas.forEach(function (p) { H.poli(D, faixa(p).map(P), CONC, 0.7, 0.5); });
    arr(R.blocos).forEach(function (b) { H.poli(D, bloco(b).map(P), "#b9c0c9", 0.9, 0.5); estacas(b).forEach(function (q) { var p = P(q); D.circ(p[0], p[1], R.estaca.d / 2 * k, "MET-OCULTA"); }); });
    arr(R.paredes).forEach(function (q) { D.poli(parede(q).map(P), "MET-OCULTA", true); });
    /* a parede da beirada direita leva o nome para dentro: por fora passa a cota */
    var cx = ox + w * k / 2, cy = oy + h * k / 2, ar4 = [ar.x + 2, ar.y + 16, ar.x + wP - 2, ar.y + ar.h - 4];
    arr(R.paredes).forEach(function (q) {
      var pc = R.pecas.filter(function (p) { return p.id === q.id; })[0], a = P(q.o), b = P([q.o[0] + q.dir[0] * q.L, q.o[1] + q.dir[1] * q.L]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], hor = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]), lg = pc ? (pc.A || pc.b) : q.t, s = q.nome + (pc ? " (" + cm(lg) + "x" + cm(pc.h) + ")" : ""), of = lg / 2 * k + 3.4;
      H.livreTx(D, hor ? [m[0], m[1] + (m[1] >= cy ? of : -of)] : [m[0] + (m[0] >= cx && m[0] < ox + w * k - 12 ? 1 : -1) * (lg / 2 * k + A.largTexto(s, 3) / 2 + 2), m[1]], s, 3, ar4, { passo: 1, cor: "#0F4FA3" });
    });
    arr(R.blocos).forEach(function (b) { var p = P(b.p), dx = p[0] >= cx ? 1 : -1, dy = p[1] >= cy ? 1 : -1; H.livreTx(D, [p[0] + dx * (b.A / 2 * k + 6), p[1] + dy * (b.B / 2 * k + 3.5)], b.nome, 3, ar4, { passo: 1 }); });
    /* a cadeia de eixos dos blocos, para locar as estacas; quando os eixos ficam perto demais para o número caber, a cadeia sai da folha e fica o quadro */
    var LX = locacao(R), cx1 = LX ? eixos(LX.est, 0) : [], cz1 = LX ? eixos(LX.est, 1) : [], temX = cabe(cx1, k), temZ = cabe(cz1, k);
    if (temX) cx1.forEach(function (v, i) { if (i) D.cota(ox + (cx1[i - 1] - l.x0) * k, oy + h * k, ox + (v - l.x0) * k, oy + h * k, -12, cm(v - cx1[i - 1])); });
    if (temZ) cz1.forEach(function (v, i) { if (i) D.cota(ox + w * k, oy + (cz1[i - 1] - l.z0) * k, ox + w * k, oy + (v - l.z0) * k, 14, cm(v - cz1[i - 1])); });
    D.cota(ox, oy + h * k, ox + w * k, oy + h * k, temX ? -19 : -16, cm(w)); D.cota(ox + w * k, oy, ox + w * k, oy + h * k, temZ ? 21 : 18, cm(h));

    /* à direita: os cortes e os quadros */
    A.tituloVista(D, xq, y, "ARMAÇÃO", "MEDIDAS EM CENTÍMETROS"); y += 16;
    function tab(tit, cols, ls) { D.texto(xq, y + 3, tit, T.marca, { peso: 0.2 }); y += 6; y += D.tabela(xq, y, cols, ls).h + 6; }
    /* um corte por seção diferente, até 3 */
    var vis = {}, idx = []; if (R.tipo === "radier") idx = [0]; else R.pecas.forEach(function (p, i) { var ch = JSON.stringify(dadosCorte(R, i).linhas) + (p.A || p.b) + "x" + p.h; if (!vis[ch]) { vis[ch] = []; idx.push(i); vis[ch].i = i; } vis[ch].push(p.nome); });
    var grupos = Object.keys(vis).map(function (ch) { return vis[ch]; }), n = Math.min(3, idx.length), cw = wQ / n, altM = 0; idx.slice(0, n).forEach(function (i) { var q = dadosCorte(R, i); altM = Math.max(altM, q.h + 0.35 + (q.prof || 0)); });
    var maxB = Math.max.apply(null, idx.slice(0, n).map(function (i) { return dadosCorte(R, i).b; })), ed = [10, 20, 25, 50].filter(function (e) { return (maxB + 0.3) * 1000 / e <= cw - 26 && altM * 1000 / e <= 90; })[0] || 50, kd = 1000 / ed;
    idx.slice(0, n).forEach(function (i, q) {
      var dc = dadosCorte(R, i), gx = xq + cw * q + (dc.borda ? 12 : (cw - 16) / 2), gy = y + 6 + ((dc.prof || 0) + 0.3) * kd, gp = grupos.filter(function (g) { return g.i === i; })[0], tt = dc.borda ? "RADIER, CORTE NA BORDA" : (R.tipo === "corrida" ? "SAPATA " : "VIGA ") + gp.slice(0, 5).join(", ") + (gp.length > 5 ? " E OUTRAS" : "");
      D.texto(xq + cw * q + 2, y, tt, 2.5, { peso: 0.2 });
      pintaCorte({ ret: function (x, y1, w1, a, f, p) { H.caixa(D, gx + x * kd, gy - (y1 + a) * kd, w1 * kd, a * kd, f, 1, p); }, lin: function (a, b, c2, d2, cor, p) { if (cor === FERRO) H.ferro(D, gx + a * kd, gy - b * kd, gx + c2 * kd, gy - d2 * kd, p); else D.linha(gx + a * kd, gy - b * kd, gx + c2 * kd, gy - d2 * kd, "MET-FINA"); }, bola: function (x, y1, r) { H.bola(D, gx + x * kd, gy - y1 * kd, Math.max(0.55, r * kd)); }, cota: function (x1, y1, x2, y2, s, t) { D.cota(gx + x1 * kd, gy - y1 * kd, gx + x2 * kd, gy - y2 * kd, Math.abs(y1 - y2) < 1e-6 ? -6 : -7, t); } }, dc, 0.04);
      var yy = y + 6 + altM * kd + 14; dc.linhas.forEach(function (t) { yy += D.textos(xq + cw * q + 2, yy, [t], 2.5, { wmax: cw - 6 }) + 0.8; });
    });
    y += 6 + altM * kd + 14 + (R.tipo === "radier" ? 20 : 18) + (n > 2 ? 8 : 0); D.texto(xq, y, "CORTES EM ESCALA 1:" + ed + ". LASTRO DE 5 CM EM TODA A BASE.", 2.3, {}); y += 7;
    var ds = function (v) { return v ? v.texto.replace(/ a cada /g, " c/").replace(" cm", "").toUpperCase().replace(/C\//g, "c/") : "-"; };
    if (R.tipo === "corrida") tab("SAPATAS CORRIDAS", [{ t: "PAREDE", w: 24 }, { t: "LARG. x ALT.", w: 34 }, { t: "ATRAVESSADO", w: 46 }, { t: "CORRIDO EMBAIXO", w: 48 }, { t: "CORRIDO EM CIMA", w: 48 }, { t: "SOLO kPa", w: 28 }], R.pecas.map(function (p) { return [p.nome, cm(p.A) + " x " + cm(p.h), ds(p.principal), ds(p.longo.inf), ds(p.longo.sup), br(Math.max(p.tensao, p.tensaoVento || 0), 0)]; }));
    if (R.tipo === "baldrame") {
      tab("VIGAS BALDRAMES", [{ t: "PAREDE", w: 24 }, { t: "SEÇÃO", w: 30 }, { t: "EMBAIXO", w: 38 }, { t: "EM CIMA", w: 38 }, { t: "ESTRIBO", w: 40 }, { t: "VÃO MAIOR", w: 30 }], R.pecas.map(function (p) { return [p.nome, cm(p.b) + " x " + cm(p.h), ds(p.inf), ds(p.sup), ds(p.estribo), cm(p.vao)]; }));
      var g = {}, o = []; R.blocos.forEach(function (b) { var ch = [b.A, b.B, b.h, b.estacas, b.ferro].join("|"); if (!g[ch]) { g[ch] = { b: b, n: [], r: 0 }; o.push(g[ch]); } g[ch].n.push(b.nome); g[ch].r = Math.max(g[ch].r, b.porEstaca); });
      tab("BLOCOS", [{ t: "BLOCOS", w: 60 }, { t: "MEDIDAS", w: 40 }, { t: "ESTACAS", w: 40 }, { t: "CARGA POR ESTACA (kN)", w: 54 }], o.map(function (q) { return [q.n.length > 5 ? q.n.length + " iguais ao " + q.n[0] : q.n.join(", "), cm(q.b.A) + " x " + cm(q.b.B) + " x " + cm(q.b.h), q.b.estacas + " Ø" + cm(R.estaca.d) + (q.b.e ? " a cada " + cm(q.b.e) : ""), br(q.r, 0)]; }));
      o.forEach(function (q) { y += D.textos(xq, y, [q.n.join(", ") + ": " + q.b.ferro + "."], 2.5, { wmax: wQ - 4 }) + 1; }); y += 4;
    }
    if (R.tipo === "radier") tab("RADIER", [{ t: "CAMADA", w: 70 }, { t: "FERRO", w: 50 }, { t: "MOMENTO (kN·m/m)", w: 46 }], ["ix", "iz", "sx", "sz"].map(function (q) { var f = R.ferro[q]; return f ? [f.nome.toUpperCase(), ds(f), br(f.M, 1)] : ["-", "-", "-"]; }));
    var Q = R.quant; tab("MATERIAIS DA FUNDAÇÃO", [{ t: "ITEM", w: 90 }, { t: "UN", w: 16 }, { t: "QUANTIDADE", w: 34 }], [["CONCRETO fck " + br(R.op.fck || 25, 0) + " MPa", "m³", br(Q.concreto, 2)], ["LASTRO DE CONCRETO MAGRO", "m³", br(Q.lastro, 2)], ["FÔRMA", "m²", br(Q.forma, 1)], c.acoLista ? ["AÇO DA LISTA DE FERROS, COM 10% DE PERDA", "kg", br(c.acoLista * 1.1, 0)] : ["AÇO CA-50 (COM 10% DE EMENDAS)", "kg", br(Q.aco, 0)]].concat(Q.estacas ? [["ESTACAS Ø" + cm(R.estaca.d), "UN", String(Q.estacas)]] : []));
    y += D.textos(xq, y, notas(R), 2.5, { wmax: wQ - 4 }) + 8;
    /* LOCAÇÃO DAS ESTACAS: medida do eixo de cada estaca até a origem, em colunas lado a lado quando são muitas */
    if (LX) {
      var o0 = [ox + (LX.o[0] - l.x0) * k, oy + (LX.o[1] - l.z0) * k], linhas = LX.est.map(function (e) { return [e.nome, cm(e.x), cm(e.y)]; }), cols = [{ t: "ESTACA", w: 24 }, { t: "X", w: 22 }, { t: "Y", w: 22 }], altL = 4.6, livre = Math.max(6, Math.floor((ar.y + ar.h - y - 22) / altL)), nc = Math.max(1, Math.min(3, Math.floor((wQ + 4) / 72))), porC = Math.max(Math.min(livre, 14), Math.ceil(linhas.length / nc)), i0;
      if (linhas.length <= livre * nc) {
        D.linha(o0[0] - 7, o0[1], o0[0] + 7, o0[1], "MET-FINA"); D.linha(o0[0], o0[1] - 7, o0[0], o0[1] + 7, "MET-FINA");
        D.texto(xq, y + 3, "LOCAÇÃO DAS ESTACAS", T.marca, { peso: 0.2 }); D.textos(xq, y + 6, ["Eixo da estaca, em centímetros. X para a direita e Y para baixo na folha, a partir do eixo da estaca " + LX.nomeO + "."], 2.5, { wmax: wQ - 4 });
        for (i0 = 0; i0 * porC < linhas.length; i0++) D.tabela(xq + i0 * 72, y + 13, cols, linhas.slice(i0 * porC, (i0 + 1) * porC));
      } else D.textos(xq, y, ["Locação das estacas: " + linhas.length + " eixos, pelas cotas da planta."], 2.5, { wmax: wQ - 4 });
    }
    return { escala: "1:" + es };
  }
  /* os eixos das estacas medidos a partir da estaca do canto de cima à esquerda (a mais perto dele) */
  function locacao(R) {
    if (!arr(R.blocos).length) return null; var es = [], m = 1e9, o = null;
    R.blocos.forEach(function (b) { estacas(b).forEach(function (q, i) { es.push({ nome: b.estacas > 1 ? b.nome + (i ? "b" : "a") : b.nome, p: q, x: 0, y: 0 }); }); });
    var l = limites(R); es.forEach(function (e) { var d = e.p[0] - l.x0 + e.p[1] - l.z0; if (d < m - 1e-6) { m = d; o = e; } });
    es.forEach(function (e) { e.x = Math.round((e.p[0] - o.p[0]) * 1000) / 1000 + 0; e.y = Math.round((e.p[1] - o.p[1]) * 1000) / 1000 + 0; });
    return { o: o.p, nomeO: o.nome, est: es };
  }
  function eixos(es, c) { var v = es.map(function (e) { return e.p[c]; }).sort(function (a, b) { return a - b; }), r = []; v.forEach(function (x) { if (!r.length || x - r[r.length - 1] > 0.02) r.push(x); }); return r; }
  function cabe(v, k) { return v.length > 2 && v.every(function (x, i) { return !i || (x - v[i - 1]) * k >= 8; }); }
  function notas(R) {
    var o = R.op || {}, l = []; if (R.tipo !== "baldrame") l.push("Tensão admissível do solo: " + br(o.sigAdm, 0) + " kPa" + (R.origemSolo ? " (" + R.origemSolo + ")" : "") + ". O engenheiro confere o solo no fundo da vala antes de concretar."); else l.push("Carga admissível da estaca: " + br(o.estaca.carga, 0) + " kN" + (R.origemEstaca ? " (" + R.origemEstaca + ")" : "") + "." + (o.estaca.L ? " Comprimento previsto: " + br(o.estaca.L, 2) + " m." : ""));
    if (R.tipo === "corrida") l.push("Nos cantos, encontros e emendas de parede, dobrar ou emendar o ferro corrido 45 diâmetros para dentro da outra sapata: elas trabalham juntas."); l.push("Cobrimento de " + br(o.cob == null ? 4 : o.cob, 0) + " cm. Emenda dos ferros corridos fora dos vãos de porta."); l.push("Deixar as esperas dos furos com graute no lugar marcado na 1ª fiada."); return l;
  }
  var X = { modos: modos, planta: planta, corte: corte, dadosCorte: dadosCorte, folha: folha, notas: notas, faixa: faixa, limites: limites, locacao: locacao };
  global.AlvFundacaoDes = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
