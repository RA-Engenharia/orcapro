/*RA:dc1d2c6365afecc993b45f31956abc90:bce4784e71683e3e5a82b4e15cf9d0ae*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) {} } return null; }
function c() { return b("ElePadraoDados", "./elepadraodados.js") || { mobiliario: {} }; }
function d(o) { return Array.isArray(o) ? o : []; }
function e(o, p) { var q = Number(o); return o != null && o !== "" && isFinite(q) ? q : p; }
function f(o, p) { var q = o[0] - p[0], r = o[1] - p[1]; return Math.sqrt(q * q + r * r); }
function g(o, p, q) { var r = q[0] - p[0], s = q[1] - p[1], t = r * r + s * s, u = t > 0 ? Math.max(0, Math.min(1, ((o[0] - p[0]) * r + (o[1] - p[1]) * s) / t)) : 0; return f(o, [p[0] + r * u, p[1] + s * u]); }
function h(o, p) { var q = Infinity; for (var r = 0; r < p.length; r++) q = Math.min(q, g(o, p[r], p[(r + 1) % p.length])); return q; }
function i(o, p) { return o && o[p] && typeof o[p] === "object" ? e(o[p].valor, null) : null; }
function j(o) {
var p = e(o.rotY, 0), q = Math.cos(p), r = Math.sin(p), s = [e(o.x, 0), e(o.z, 0)];
return { O: s, lx: [q, -r], lz: [r, q], pt: function (t, u) { return [s[0] + q * t + r * u, s[1] - r * t + q * u]; } };
}
function k(o, p, q) {
var r = (p.x0 + p.x1) / 2, s = null;
[p.z0, p.z1].forEach(function (t, u) {
var v = o.pt(r, t), w = h(v, q), x = u === 0 ? -1 : 1;
if (!s || w < s.d) s = { zl: t, d: w, dir: [o.lz[0] * x, o.lz[1] * x] };
});
return s;
}
function l(o, p) { return [o[0] + p.dir[0] * p.d, o[1] + p.dir[1] * p.d]; }
function m(o) {
var p = { pedidos: [], pendencias: [], avisos: [] }, q = c().mobiliario || {}, r = o.a, s = o.L, t = o.dentro, u = o.aval;
var v = d(o.estado && o.estado.familias);
function w(E) { var F = r.tipo && r.tipo.id; return d(E.ambientes).indexOf(F) >= 0 || (!r.cls || !r.cls.casou ? d(E.ambientes).indexOf("generico") >= 0 : false); }
function x(E) {
return v.filter(function (F) { return F && F.famId && d(E.quando && E.quando.fam).indexOf(String(F.famId)) >= 0 && F.host == null && t([e(F.x, 0), e(F.z, 0)], r.pts) && s.pavDe(e(F.y, 0)) === r.pav; });
}
function y(E) {
var F = null; try { F = typeof u === "function" ? u(E.famId, E.tipoId, E.inst || {}) : null; } catch (G) { F = null; }
return F && F.caixa && isFinite(F.caixa.x0) && isFinite(F.caixa.z0) ? { cx: F.caixa, v: F.valores || {} } : null;
}
function z(E, F, G, H, I, J, K, L) {
p.pedidos.push({ regra: E, movel: String(F.id), origem: G + " (" + F.id + ")", ancoras: H, h: I, alcance: J, nivel: K, texto: G + ": " + L });
}
var A = q.cama;
if (A && w(A)) x(A).forEach(function (E) {
var F = y(E); if (!F) return;
var G = j(E), H = F.cx, I = k(G, H, r.pts), J = (H.x0 + H.x1) / 2, K = (H.x1 - H.x0) / 2;
var L = e(F.v.Largura_colchao, K * 2), M = L >= i(A, "casalMinimo_m") - 1e-9, N = i(A, "recuoLateral_m"), O = i(A, "altura_m"), P = i(A, "alcance_m");
if (I.d > P + 0.2) { p.avisos.push("\"" + r.nome + "\": a cama " + E.id + " não encosta numa parede (cabeceira a " + I.d.toFixed(2).replace(".", ",") + " m): as tomadas da cabeceira não foram lançadas."); return; }
function Q(V) {
var W = G.pt(J + V * (K + N), I.zl), X = v.filter(function (Z) { return Z && Z.famId === "ra-mob-criado" && f([e(Z.x, 0), e(Z.z, 0)], W) <= 0.5; })[0];
var Y = X ? [e(X.x, 0), e(X.z, 0)] : W;
return { s: V, P: l(Y, { dir: I.dir, d: h(Y, r.pts) }), borda: h(G.pt(J + V * K, (H.z0 + H.z1) / 2), r.pts), criado: !!X };
}
var R = Q(-1), S = Q(1), T = (i(A, "altura_m") != null ? "altura " + O.toFixed(2).replace(".", ",") + " m (" + A.altura_m.fonte + ")" : "");
if (M) {
z("cama", E, A.origem + " (lado 1)", [R.P], O, P, A.altura_m.nivel, "casal: uma tomada de cada lado — " + T);
z("cama", E, A.origem + " (lado 2)", [S.P], O, P, A.altura_m.nivel, "casal: uma tomada de cada lado — " + T);
} else {
var U = R.borda >= S.borda ? [R, S] : [S, R];
z("cama", E, A.origem, [U[0].P, U[1].P], O, P, A.altura_m.nivel, "solteiro: uma tomada, do lado livre — " + T);
}
});
var B = q.rack;
if (B && w(B)) x(B).forEach(function (E) {
var F = y(E); if (!F) return;
var G = j(E), H = F.cx, I = k(G, H, r.pts), J = (H.x0 + H.x1) / 2, K = i(B, "alcance_m");
if (I.d > K + 0.2) { p.avisos.push("\"" + r.nome + "\": o rack " + E.id + " não encosta numa parede: as tomadas do rack não foram lançadas."); return; }
d(B.pontos).forEach(function (L) {
z("rack", E, L.origem, [l(G.pt(J + L.lateral_m, I.zl), I)], L.altura_m, K, B.nivel, "altura " + L.altura_m.toFixed(2).replace(".", ",") + " m atrás do painel/rack (" + B.fonte + ")");
});
p.pendencias.push({ ambiente: r.id, texto: "\"" + r.nome + "\": ponto de TV/dados do rack " + E.id + " — o modelo não tem família de ponto de dados: lance à mão." });
});
var C = q.sofa;
if (C && w(C)) x(C).forEach(function (E) {
var F = y(E); if (!F) return;
var G = j(E), H = F.cx, I = k(G, H, r.pts), J = i(C, "alcance_m"), K = i(C, "recuoLateral_m");
if (I.d > J) return;
var L = [l(G.pt(H.x1 + K, I.zl), I), l(G.pt(H.x0 - K, I.zl), I)];
z("sofa", E, C.origem, L, i(C, "altura_m"), 0.6, C.altura_m.nivel, "altura " + i(C, "altura_m").toFixed(2).replace(".", ",") + " m, " + C.recuoLateral_m.fonte);
});
var D = q.escrivaninha;
if (D && w(D)) x(D).forEach(function (E) {
var F = y(E); if (!F) return;
var G = j(E), H = F.cx, I = k(G, H, r.pts), J = (H.x0 + H.x1) / 2, K = i(D, "alcance_m");
if (I.d > K + 0.2) { p.avisos.push("\"" + r.nome + "\": a escrivaninha " + E.id + " não encosta numa parede: a tomada dela não foi lançada."); return; }
z("escrivaninha", E, D.origem, [l(G.pt(J, I.zl), I), l(G.pt(H.x1 + 0.3, I.zl), I), l(G.pt(H.x0 - 0.3, I.zl), I)], i(D, "altura_m"), K, D.altura_m.nivel, "altura " + i(D, "altura_m").toFixed(2).replace(".", ",") + " m (" + D.altura_m.fonte + ")");
});
return p;
}
var n = { pedidos: m, quadro: j, encosto: k };
a.EleMobiliario = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
