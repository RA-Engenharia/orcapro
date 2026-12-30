/* =====================================================================
 * acsrota.js — A CADEIRA DE RODAS PERCORRE A ROTA ACESSÍVEL (motor puro, ES5, sem DOM). Fase 5 das folhas nas normas (29/12/2026)
 *
 *   AcsRota.simular({ L, ip, inicio? }) → { ok, motivo, inicio:{p, tipo, id}, linhas:[{ amb, pts, trechos:[{a, b, bom}] }], destinos:[{ amb, nome, p, giro, d }],
 *                                           estreitos:[{ p, largura, minimo, tipo:"porta"|"passagem", id, texto, fonte }], semCaminho:[{id, nome}] }
 *       L = a leitura de js/incauto.js; ip = o pavimento. Metros, planta (x, z).
 *
 * COMO FUNCIONA
 *   1) o piso vira uma malha de 5 cm: parede (com o vão das portas aberto), pilar e móvel que a cadeira encontra pela frente ficam fechados;
 *   2) cada ponto livre guarda a distância até o obstáculo mais perto (a folga); o caminho sai da entrada e procura o meio da passagem;
 *   3) a passagem apertada NÃO é escondida: o caminho atravessa com custo alto, a largura é MEDIDA nas paredes de verdade (não na malha) e o trecho volta marcado.
 * ⚠ Atravessar o aperto é de propósito: se a malha simplesmente fechasse, a sala sumia da rota e a pessoa não saberia que porta trocar. "Sem caminho" fica só para o que está fechado mesmo.
 * ⚠ A medida é a MENOR corda que passa pelo ponto (todas as direções): a folga da malha erra até 5 cm, e 5 cm é a diferença entre passar e não passar.
 * Teste: tools/test-acsfolhas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } } return null; }
  function EA() { return dep("EsqAuto", "./esqauto.js"); }
  function RG() { return dep("IncRegras", "./incregras.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && typeof v !== "boolean" && isFinite(x) ? x : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function hip(a, b) { var x = a[0] - b[0], y = a[1] - b[1]; return Math.sqrt(x * x + y * y); }
  var ROTA = 0.90, GIRO = 1.50, FONTE = "NBR 9050:2020 6.11.1", FONTE_GIRO = "NBR 9050:2020 4.3.4";
  var DESCONTO = 0.05;   /* vão livre ≈ folha − 5 cm: o mesmo critério RA do auditor (js/acsauditor.js) */
  /* o que está no chão ou no alto e a cadeira não encontra */
  var LIVRE = /ralo|chuveiro|tomada|interruptor|luminaria|registro|lampada|sensor|detector|placa|grelha|exaustor|tapete|piso-tatil|acs-(vaga|rebaixo|resgate|cadeira|alarme|placa|porta)|^inc-(placa|ilum|sirene|acionador|avisador|detector)/i;

  function dentroPol(p, P) { var d = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; return d; }
  /* as portas do pavimento: o retângulo do vão (atravessa a parede inteira) e a largura que a cadeira tem */
  function portas(L, ip) {
    var out = [], E = EA(); L.vaos.forEach(function (v) {
      if (v.pav !== ip || v.tipo === "janela" || num(v.peitoril, 0) > 0.05) return; var w = L.porParede[v.parede]; if (!w) return;
      var c = E.ptParede(w, v.t, 0), c1 = E.ptParede(w, v.t + 1, 0), u = [c1[0] - c[0], c1[1] - c[1]], n = [-u[1], u[0]], m = v.largura / 2, e = num(w.espessura, 0.15) / 2 + 0.06, porta = v.tipo === "porta";
      out.push({ id: v.id, v: v, c: c, u: u, n: n, vl: porta ? (v.correr ? v.largura : num(v.folha, v.largura)) - DESCONTO : v.largura, porta: porta,
        pts: [[-m, -e], [m, -e], [m, e], [-m, e]].map(function (q) { return [c[0] + u[0] * q[0] + n[0] * q[1], c[1] + u[1] * q[0] + n[1] * q[1]]; }) });
    }); return out;
  }
  /* a parede sem o pedaço das portas, em retângulos: é dela que sai a medida exata */
  function pedacos(w, P) {
    var th = num(w.rotY, 0), u = [Math.cos(th), -Math.sin(th)], n = [Math.sin(th), Math.cos(th)], h = w.comprimento / 2, e = num(w.espessura, 0.15) / 2, t = -h, out = [];
    P.map(function (p) { var s = (p.c[0] - w.cx) * u[0] + (p.c[1] - w.cz) * u[1]; return [s - p.v.largura / 2, s + p.v.largura / 2]; }).sort(function (a, b) { return a[0] - b[0]; }).concat([[h, h]]).forEach(function (q) {
      if (q[0] - t > 0.005) out.push([[t, -e], [q[0], -e], [q[0], e], [t, e]].map(function (k) { return [w.cx + u[0] * k[0] + n[0] * k[1], w.cz + u[1] * k[0] + n[1] * k[1]]; })); t = Math.max(t, q[1]);
    }); return out;
  }
  function moveis(L, ip) { return arr(L.moveis).filter(function (m) { var c = num(L.pavs[ip] && L.pavs[ip].cota, 0), pav = L.pavDe ? L.pavDe(num(m.y, c)) : ip; return pav === ip && arr(m.pts).length > 2 && !LIVRE.test(txt(m.famId)) && num(m.h0, 0) - 0 < 2.0 + (num(m.h0, 0) > 2.5 ? c : 0) && num(m.h1, 1) - num(m.h0, 0) > 0.03; }); }

  function malha(L, ip) {
    var P = portas(L, ip), pol = [], b = [1e9, 1e9, -1e9, -1e9], i, k;
    Object.keys(L.porParede).forEach(function (id) { var w = L.porParede[id]; if (w.pav !== ip || w.muro) return; pedacos(w, P.filter(function (p) { return p.v.parede === w.id; })).forEach(function (q) { pol.push(q); }); });
    arr(L.pilaresPlanta).forEach(function (q) { if (q && q.pav === ip && arr(q.pts).length > 2) pol.push(q.pts); });
    moveis(L, ip).forEach(function (m) { pol.push(m.pts); });
    pol.forEach(function (q) { q.forEach(function (p) { b[0] = Math.min(b[0], p[0]); b[1] = Math.min(b[1], p[1]); b[2] = Math.max(b[2], p[0]); b[3] = Math.max(b[3], p[1]); }); }); if (b[0] > b[2]) return null;
    b = [b[0] - 1.2, b[1] - 1.2, b[2] + 1.2, b[3] + 1.2]; var s = 0.05; while ((b[2] - b[0]) * (b[3] - b[1]) / (s * s) > 700000) s *= 1.5;
    var nx = Math.ceil((b[2] - b[0]) / s), nz = Math.ceil((b[3] - b[1]) / s), N = nx * nz, cheio = new Uint8Array(N), seg = [];
    pol.forEach(function (q) {
      var x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; q.forEach(function (p, j) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); var r = q[(j + 1) % q.length]; if (hip(p, r) > 1e-4) seg.push([p[0], p[1], r[0], r[1]]); });
      for (k = Math.max(0, Math.floor((z0 - b[1]) / s)); k <= Math.min(nz - 1, Math.floor((z1 - b[1]) / s)); k++) for (i = Math.max(0, Math.floor((x0 - b[0]) / s)); i <= Math.min(nx - 1, Math.floor((x1 - b[0]) / s)); i++) if (!cheio[k * nx + i] && dentroPol([b[0] + (i + 0.5) * s, b[1] + (k + 0.5) * s], q)) cheio[k * nx + i] = 1;
    });
    var M = { b: b, s: s, nx: nx, nz: nz, cheio: cheio, seg: seg, portas: P, dono: new Int16Array(N), naPorta: new Int16Array(N) }; M.dono.fill(-1); M.naPorta.fill(-1);
    function pinta(alvo, q, val) { var x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; q.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }); for (var kk = Math.max(0, Math.floor((z0 - b[1]) / s)); kk <= Math.min(nz - 1, Math.floor((z1 - b[1]) / s)); kk++) for (var ii = Math.max(0, Math.floor((x0 - b[0]) / s)); ii <= Math.min(nx - 1, Math.floor((x1 - b[0]) / s)); ii++) if (dentroPol([b[0] + (ii + 0.5) * s, b[1] + (kk + 0.5) * s], q)) alvo[kk * nx + ii] = val; }
    M.amb = L.ambientes.filter(function (a) { return a.pav === ip; }); M.amb.forEach(function (a, j) { pinta(M.dono, a.pts, j); }); P.forEach(function (p, j) { pinta(M.naPorta, p.pts, j); });
    M.folga = folgas(M); return M;
  }
  /* distância exata (em metros) de cada célula à célula cheia mais perto: duas passadas de parábolas */
  function folgas(M) {
    var nx = M.nx, nz = M.nz, INF = 1e12, g = new Float64Array(nx * nz), i, k, mx = Math.max(nx, nz), f = new Float64Array(mx), d = new Float64Array(mx), v = new Int32Array(mx), z = new Float64Array(mx + 1);
    function uma(n) { var q, a = 0, s; v[0] = 0; z[0] = -INF; z[1] = INF; for (q = 1; q < n; q++) { s = ((f[q] + q * q) - (f[v[a]] + v[a] * v[a])) / (2 * q - 2 * v[a]); while (s <= z[a]) { a--; s = ((f[q] + q * q) - (f[v[a]] + v[a] * v[a])) / (2 * q - 2 * v[a]); } a++; v[a] = q; z[a] = s; z[a + 1] = INF; } a = 0; for (q = 0; q < n; q++) { while (z[a + 1] < q) a++; d[q] = (q - v[a]) * (q - v[a]) + f[v[a]]; } }
    for (i = 0; i < nx * nz; i++) g[i] = M.cheio[i] ? 0 : 1e9;
    for (i = 0; i < nx; i++) { for (k = 0; k < nz; k++) f[k] = g[k * nx + i]; uma(nz); for (k = 0; k < nz; k++) g[k * nx + i] = d[k]; }
    for (k = 0; k < nz; k++) { for (i = 0; i < nx; i++) f[i] = g[k * nx + i]; uma(nx); for (i = 0; i < nx; i++) g[k * nx + i] = Math.sqrt(d[i]) * M.s; }
    return g;
  }
  function cel(M, p) { var i = Math.floor((p[0] - M.b[0]) / M.s), k = Math.floor((p[1] - M.b[1]) / M.s); return i < 0 || k < 0 || i >= M.nx || k >= M.nz ? -1 : k * M.nx + i; }
  function pt(M, c) { return [M.b[0] + (c % M.nx + 0.5) * M.s, M.b[1] + (Math.floor(c / M.nx) + 0.5) * M.s]; }
  function fila() {
    var h = []; return { n: function () { return h.length; },
      poe: function (c, i) { h.push([c, i]); var j = h.length - 1; while (j > 0) { var p = (j - 1) >> 1; if (h[p][0] <= h[j][0]) break; var t = h[p]; h[p] = h[j]; h[j] = t; j = p; } },
      tira: function () { var r = h[0], u = h.pop(); if (h.length) { h[0] = u; var j = 0; for (;;) { var l = 2 * j + 1, m = j; if (l < h.length && h[l][0] < h[m][0]) m = l; if (l + 1 < h.length && h[l + 1][0] < h[m][0]) m = l + 1; if (m === j) break; var t = h[m]; h[m] = h[j]; h[j] = t; j = m; } } return r; } };
  }
  function andar(M, c0) {
    var N = M.nx * M.nz, d = new Float64Array(N), pai = new Int32Array(N), F = fila(), nx = M.nx, V = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]; d.fill(Infinity); pai.fill(-1); d[c0] = 0; F.poe(0, c0);
    function peso(c) { var g = M.folga[c]; if (g < 0.12) return Infinity; if (g < (M.naPorta[c] >= 0 ? 0.36 : ROTA / 2 - M.s)) return 40; return 1 + 2.2 * Math.max(0, 1 - g / 0.8); }
    while (F.n()) { var q = F.tira(), c = q[1]; if (q[0] > d[c]) continue; var x = c % nx, z = (c - x) / nx; for (var j = 0; j < 8; j++) { var X = x + V[j][0], Z = z + V[j][1]; if (X < 0 || Z < 0 || X >= nx || Z >= M.nz) continue; var e = Z * nx + X; if (M.cheio[e]) continue; var w = peso(e); if (w === Infinity) continue; var nd = q[0] + w * (j < 4 ? 1 : 1.41421356); if (nd < d[e] - 1e-9) { d[e] = nd; pai[e] = c; F.poe(nd, e); } } }
    return { d: d, pai: pai };
  }
  /* o segmento passa com pelo menos `g` de folga? (a porta tem a dela) */
  function passa(M, a, b, g) { var L = hip(a, b), n = Math.max(1, Math.ceil(L / (M.s * 0.8))); for (var i = 0; i <= n; i++) { var c = cel(M, [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); if (c < 0 || M.folga[c] < g) return false; } return true; }
  /* poucas retas: a porta é atravessada pelo eixo dela, e esse ponto não sai */
  function esticar(M, C) {
    var P = C.map(function (c) { return pt(M, c); }), G = C.map(function (c) { return M.folga[c]; }), fixo = [], i, j;
    for (i = 0; i < C.length;) { var k = M.naPorta[C[i]]; if (k < 0) { i++; continue; } j = i; while (j < C.length && M.naPorta[C[j]] === k) j++; if (i > 0 && j < C.length) fixo.push({ i: i, j: j - 1, p: M.portas[k] }); i = j; }
    function reta(a, b) { var T = [P[a]], u = a; while (u < b) { var w = b, mi; for (; w > u + 1; w--) { mi = 1; for (var q = u; q <= w; q++) mi = Math.min(mi, G[q]); if (passa(M, P[u], P[w], Math.min(ROTA / 2, mi) - M.s * 0.6)) break; } T.push(P[w]); u = w; } return T; }
    var out = [], ini = 0; fixo.forEach(function (f) {
      var s = (P[f.i][0] - P[f.j][0]) * f.p.n[0] + (P[f.i][1] - P[f.j][1]) * f.p.n[1] >= 0 ? 1 : -1, e = 0.32, A = [f.p.c[0] + f.p.n[0] * e * s, f.p.c[1] + f.p.n[1] * e * s], B = [f.p.c[0] - f.p.n[0] * e * s, f.p.c[1] - f.p.n[1] * e * s];
      if (f.i > ini) out = out.concat(reta(ini, f.i - 1)); out.push(A, B); ini = Math.min(C.length - 1, f.j + 1); });
    out = out.concat(reta(ini, C.length - 1));
    var lim = [out[0]]; for (i = 1; i < out.length; i++) if (hip(out[i], lim[lim.length - 1]) > 0.12) lim.push(out[i]);
    for (i = 1; i + 1 < lim.length;) { var a = lim[i - 1], b = lim[i], c = lim[i + 1], ar = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / (hip(a, c) || 1); if (ar < 0.05 || (hip(a, b) < 0.35 && passa(M, a, c, ROTA / 2 - M.s))) lim.splice(i, 1); else i++; }
    return lim;
  }
  /* o pé da perpendicular na linha já desenhada: o ramo sai dela em esquadro, e não de um canto qualquer da malha */
  function encosta(Ls, p) { var m = null; Ls.forEach(function (l) { for (var i = 0; i + 1 < l.pts.length; i++) { var a = l.pts[i], b = l.pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], q = dx * dx + dz * dz, t = q > 0 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / q)) : 0, c = [a[0] + dx * t, a[1] + dz * t], d = hip(p, c); if (!m || d < m.d) m = { d: d, p: c }; } }); return m && m.p; }
  /* tira o "quase reto": trecho até 8° fora do esquadro das paredes vai para o esquadro, se a folga continuar a mesma */
  function aprumar(M, P, ramo) {
    var fx = P.map(function (p, i) { var c = cel(M, p); return i === 0 || M.portas.some(function (q) { return Math.abs(hip(p, q.c) - 0.32) < 0.02; }) || c < 0; }); void ramo;
    for (var v = 0; v < 2; v++) for (var i = 0; i + 1 < P.length; i++) { var a = P[i], b = P[i + 1], dx = Math.abs(a[0] - b[0]), dz = Math.abs(a[1] - b[1]), e = dz < dx * 0.14 ? 1 : (dx < dz * 0.14 ? 0 : -1); if (e < 0 || Math.abs(a[e] - b[e]) < 1e-6) continue;
      [[i + 1, i], [i, i + 1]].some(function (q) { if (fx[q[0]]) return false; var n = P[q[0]].slice(); n[e] = P[q[1]][e]; var viz = P[q[0] + (q[0] > q[1] ? 1 : -1)]; if (!passa(M, n, P[q[1]], ROTA / 2 - M.s) || (viz && !passa(M, n, viz, 0.3))) return false; P[q[0]] = n; return true; }); }
  }
  /* a menor corda livre que passa pelo ponto, medida nas paredes e nos móveis */
  function largura(M, p) {
    var m = Infinity, seg = M.seg.filter(function (s) { return Math.min(s[0], s[2]) < p[0] + 1.6 && Math.max(s[0], s[2]) > p[0] - 1.6 && Math.min(s[1], s[3]) < p[1] + 1.6 && Math.max(s[1], s[3]) > p[1] - 1.6; });
    for (var k = 0; k < 24; k++) {
      var t = k * Math.PI / 24, u = [Math.cos(t), Math.sin(t)], a = 1.6, b = 1.6;
      seg.forEach(function (s) { var ex = s[2] - s[0], ez = s[3] - s[1], de = u[0] * ez - u[1] * ex; if (Math.abs(de) < 1e-9) return; var wx = s[0] - p[0], wz = s[1] - p[1], r = (wx * ez - wz * ex) / de, q = (wx * u[1] - wz * u[0]) / de; if (q < -1e-6 || q > 1 + 1e-6) return; if (r >= 0) a = Math.min(a, r); else b = Math.min(b, -r); });
      m = Math.min(m, a + b);
    } return m;
  }
  function centroLivre(M, j, de) {
    var m = null, i; for (i = 0; i < M.dono.length; i++) { if (M.dono[i] !== j || de.d[i] === Infinity) continue; var g = Math.min(M.folga[i], 1.1); if (!m || g > m.g + 1e-6 || (g > m.g - 1e-6 && de.d[i] < m.d)) m = { g: g, i: i, d: de.d[i], f: M.folga[i] }; } return m;
  }
  function inicioDe(L, ip, M) {
    var S = arr(L.saidas && L.saidas[ip]).filter(function (s) { return s.interno && s.centro && !s.escada; }), s = S.filter(function (q) { return q.principal; })[0] || S[0];
    if (s && (ip === num(L.acesso, 0) || s.final)) { var v = [s.centro[0] - s.interno[0], s.centro[1] - s.interno[1]], c = Math.sqrt(v[0] * v[0] + v[1] * v[1]) || 1; return { p: [s.centro[0] + v[0] / c * 0.85, s.centro[1] + v[1] / c * 0.85], tipo: "entrada", id: s.id }; }
    var pl = arr(L.moveis).filter(function (m) { return /plataforma|elevador/i.test(txt(m.famId)); })[0]; if (pl) { var q = [num(pl.x, 0) + Math.sin(num(pl.rotY, 0)) * 1.3, num(pl.z, 0) + Math.cos(num(pl.rotY, 0)) * 1.3], ce = cel(M, q); if (ce >= 0 && !M.cheio[ce]) return { p: q, tipo: "plataforma", id: pl.id || "" }; }
    return null;
  }
  function simular(o) {
    var L = o.L, ip = num(o.ip, 0), M = malha(L, ip), out = { ok: false, motivo: "", inicio: null, linhas: [], destinos: [], estreitos: [], semCaminho: [], porta: ROTA, giro: GIRO }; if (!M) { out.motivo = "Não há parede neste pavimento."; return out; }
    var ini = o.inicio || inicioDe(L, ip, M); if (!ini) { out.motivo = ip === num(L.acesso, 0) ? "Não achei a porta de entrada: sem ela não há onde a rota começa." : "Este pavimento não tem elevador, plataforma ou rampa: a cadeira de rodas não chega até ele."; return out; }
    var c0 = cel(M, ini.p); if (c0 < 0 || M.cheio[c0]) { out.motivo = "A entrada está encoberta por parede ou móvel."; return out; } out.inicio = ini;
    var de = andar(M, c0), marca = new Uint8Array(M.nx * M.nz), al = [], min = 0.8; try { min = RG().ACS.vaoLivre().valor; } catch (e) { min = 0.8; }
    M.amb.forEach(function (a, j) { if (a.tipo && /^(tecnico|poco)$/.test(a.tipo.id)) return; var m = centroLivre(M, j, de); if (!m) { out.semCaminho.push({ id: a.id, nome: a.nome }); return; } al.push({ a: a, m: m }); });
    al.sort(function (p, q) { return q.m.d - p.m.d; }); var ruins = [], passou = {};
    al.forEach(function (q) {
      var C = [], c = q.m.i, junta = false; while (c >= 0) { C.push(c); if (marca[c]) { junta = true; break; } c = de.pai[c]; } C.forEach(function (k) { marca[k] = 1; }); C.reverse();
      out.destinos.push({ amb: q.a.id, nome: q.a.nome, p: pt(M, q.m.i), giro: q.m.f >= GIRO / 2 - M.s * 0.6, folga: q.m.f }); if (C.length < 3 || passou[q.a.id]) return;   /* a rota já atravessa este ambiente: um ramo até o meio dele só sujaria a planta */
      C.forEach(function (k) { if (M.dono[k] >= 0) passou[M.amb[M.dono[k]].id] = true; });
      var P = esticar(M, C); if (!junta) P[0] = ini.p.slice(); else P[0] = encosta(out.linhas, P[1]) || P[0]; aprumar(M, P, junta); out.linhas.push({ amb: q.a.id, nome: q.a.nome, pts: P, ramo: junta, trechos: [] });
    });
    out.linhas.forEach(function (l) {
      for (var i = 0; i + 1 < l.pts.length; i++) {
        var a = l.pts[i], b = l.pts[i + 1], D = hip(a, b), n = Math.max(1, Math.round(D / 0.1)), t0 = 0, est = null;
        for (var k = 0; k <= n; k++) {
          var p = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], ce = cel(M, p), bom = true, np = ce >= 0 ? M.naPorta[ce] : -1;
          if (np >= 0) { var pr = M.portas[np]; if (pr.vl < min - 0.02 - 1e-6) { bom = false; ruins.push({ p: pr.c, largura: pr.vl, minimo: min, tipo: "porta", id: pr.id }); } }
          else if (ce >= 0 && M.folga[ce] < ROTA / 2 + M.s) { var w = largura(M, p); if (w < ROTA - 0.005 && !M.portas.some(function (q) { return hip(q.c, p) < q.v.largura / 2 + 0.25; })) { bom = false; ruins.push({ p: p, largura: w, minimo: ROTA, tipo: "passagem", id: M.dono[ce] >= 0 ? "amb:" + M.amb[M.dono[ce]].id : "" }); } }
          if (est === null) est = bom; if (bom !== est || k === n) { l.trechos.push({ a: [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], b: k === n && bom === est ? b : p, bom: est }); t0 = k / n; est = bom; }
        }
      }
    });
    /* um recado por porta e um por ambiente (o mais estreito): o corredor apertado de ponta a ponta é UM problema, não dez */
    ruins.sort(function (p, q) { return p.largura - q.largura; }).forEach(function (r) { if (out.estreitos.some(function (e) { return e.id && e.id === r.id || (!e.id && !r.id && hip(e.p, r.p) < 1.5); })) return; var na = M.amb.filter(function (a) { return "amb:" + a.id === r.id; })[0]; r.fonte = r.tipo === "porta" ? "NBR 9050:2020 6.11.2.4" : FONTE; r.texto = r.tipo === "porta" ? "Porta " + r.id + ": vão livre de " + f2(r.largura) + " m; a cadeira precisa de " + f2(r.minimo) + " m." : "Passagem de " + f2(r.largura) + " m" + (na ? " em " + na.nome : "") + "; a rota precisa de " + f2(r.minimo) + " m."; out.estreitos.push(r); });
    out.ok = true; return out;
  }
  var api = { VERSAO: 1, simular: simular, ROTA: ROTA, GIRO: GIRO, FONTE: FONTE, FONTE_GIRO: FONTE_GIRO, _int: { malha: malha, largura: largura, portas: portas } };
  global.AcsRota = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
