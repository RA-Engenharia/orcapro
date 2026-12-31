/*RA:57d2fb26888e6ee2de738a8c50d87933:6cfa03eab1c81d9d118c5d36371d3d28*/
(function (a) {
"use strict";
function b(q) { return Array.isArray(q) ? q : []; }
function c(q, r) { var s = Number(q); return isFinite(s) ? s : r; }
function d(q) { return Math.round(q * 1e6) / 1e6; }
function e(q, r) { return [q[0] - r[0], q[1] - r[1], q[2] - r[2]]; }
function f(q, r) { return q[0] * r[0] + q[1] * r[1] + q[2] * r[2]; }
function g(q, r) { return [q[1] * r[2] - q[2] * r[1], q[2] * r[0] - q[0] * r[2], q[0] * r[1] - q[1] * r[0]]; }
function h(q) { var r = Math.sqrt(f(q, q)); return r > 1e-12 ? [q[0] / r, q[1] / r, q[2] / r] : [0, 0, 1]; }
function i(q) {
if (q.modo === "extrusao") return b(q.aguasCalc).length === 2 ? "GABLE_ROOF" : (b(q.aguasCalc).length === 1 ? "SHED_ROOF" : "FREEFORM");
var r = b(q.arestasCalc), s = r.filter(function (u) { return u.define; }).length, t = b(q.aguasCalc).length;
if (!s) return "FLAT_ROOF";
if (t === 1) return "SHED_ROOF";
if (s === r.length && r.length === 4) return "HIP_ROOF";
if (t === 2 && s === 2) return "GABLE_ROOF";
return "FREEFORM";
}
var j = {
terca: ["IFCMEMBER", "PURLIN", "Terça"], caibro: ["IFCMEMBER", "RAFTER", "Caibro"], ripa: ["IFCMEMBER", "MEMBER", "Ripa"], testeira: ["IFCMEMBER", "MEMBER", "Testeira"],
linha: ["IFCMEMBER", "CHORD", "Linha (tirante)"], perna: ["IFCMEMBER", "CHORD", "Perna"], banzo: ["IFCMEMBER", "CHORD", "Banzo superior"], "banzo-inferior": ["IFCMEMBER", "CHORD", "Banzo inferior"],
pendural: ["IFCMEMBER", "POST", "Pendural"], "pendural-aco": ["IFCMEMBER", "POST", "Montante central"], montante: ["IFCMEMBER", "POST", "Montante (sarrafo)"], "montante-aco": ["IFCMEMBER", "POST", "Montante"],
escora: ["IFCMEMBER", "STRUT", "Escora"], diag: ["IFCMEMBER", "STRUT", "Diagonal"],
espigao: ["IFCBEAM", "BEAM", "Espigão"], rincao: ["IFCBEAM", "BEAM", "Rincão"], "viga-aco": ["IFCBEAM", "BEAM", "Viga principal"], viga: ["IFCBEAM", "BEAM", "Viga principal (madeira)"], vigadist: ["IFCBEAM", "BEAM", "Viga de distribuição (madeira, sobre coxins)"], coxim: ["IFCMEMBER", "MEMBER", "Coxim de apoio da viga de distribuição"], frechal: ["IFCBEAM", "BEAM", "Frechal"], pilar: ["IFCCOLUMN", "COLUMN", "Pilar (madeira)"], cumeeira: ["IFCBEAM", "BEAM", "Cumeeira"], contravento: ["IFCMEMBER", "BRACE", "Contraventamento"], maofrancesa: ["IFCMEMBER", "BRACE", "Mão-francesa"],
pontalete: ["IFCCOLUMN", "COLUMN", "Pontalete"], "pilar-aco": ["IFCCOLUMN", "COLUMN", "Pilar da cumeeira"],
contravento: ["IFCMEMBER", "BRACE", "Contraventamento em X"], corrente: ["IFCMEMBER", "BRACE", "Corrente"], calco: ["IFCMEMBER", "MEMBER", "Calço metálico"]
};
var k = { IFCMEMBER: "membroTelhado", IFCBEAM: "vigaTelhado", IFCCOLUMN: "pilarTelhado" };
function l(q) {
var r = q.w, s = q.h;
if (q.forma === "ue" && q.dims) {
var t = q.dims.t, u = q.dims.D, v = -r / 2, w = r / 2;
return [[v, 0], [w, 0], [w, u], [w - t, u], [w - t, t], [v + t, t], [v + t, s - t], [w - t, s - t], [w - t, s - u], [w, s - u], [w, s], [v, s]];
}
if (q.forma === "w" && q.dims) {
var x = q.dims.tf, y = q.dims.tw;
return [[-r / 2, 0], [r / 2, 0], [r / 2, x], [y / 2, x], [y / 2, s - x], [r / 2, s - x], [r / 2, s], [-r / 2, s], [-r / 2, s - x], [-y / 2, s - x], [-y / 2, x], [-r / 2, x]];
}
if (q.forma === "barra") { var z = r / 2, A = []; for (var B = 0; B < 12; B++) A.push([Math.round(z * Math.cos(B * Math.PI / 6) * 1e6) / 1e6, Math.round(z * Math.sin(B * Math.PI / 6) * 1e6) / 1e6]); return A; }
return [[-r / 2, 0], [r / 2, 0], [r / 2, s], [-r / 2, s]];
}
function m(q) { var r = 0; for (var s = 0; s < q.length; s++) { var t = q[s], u = q[(s + 1) % q.length]; r += t[0] * u[1] - u[0] * t[1]; } return Math.abs(r / 2); }
function n(q) { return String(Math.round(q * 1000) / 10).replace(".", ","); }
function o(q, r, s, t, u, v) {
var w = [], x = 0, y = { membros: 0, porEntidade: {}, telhas: 0, placas: 0 };
var z = function (M) { return [M[0], -M[2], M[1] - t.elevacao]; }, A = function (M) { return [M[0], -M[2], M[1]]; };
var B = q.placement(u, [0, 0, 0]), C = {}, D = {};
var E = q.dep ? q.dep("BimTelhado", "./bimtelhado.js") : null, F = E && E.telha ? E.telha(r.tipoId) : null;
b(s.pecas).forEach(function (M) {
var N = j[M.p] || ["IFCMEMBER", "MEMBER", String(M.p)], O = N[0];
var P = h(e(M.b, M.a)), Q = M.up || [0, 1, 0], R = Math.sqrt(f(e(M.b, M.a), e(M.b, M.a)));
if (!(R > 1e-4)) { q.avisos.push("telhado " + r.id + ": peça " + M.p + " de comprimento nulo — ficou de fora do IFC"); return; }
if (Math.abs(f(P, Q)) > 0.999) Q = Math.abs(P[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
var S = h(g(P, Q));
var T = M.mat === "aco", U = M.perfil ? String(M.perfil) : n(M.w) + "×" + n(M.h) + " cm";
var V = [M.forma, M.w, M.h, M.dims ? JSON.stringify(M.dims) : "", U].join("|"), W = l(M);
if (!C[V]) C[V] = q.perfilPoli(W.map(function (la) { return [la[0], -la[1]]; }), null, U, "telhado " + r.id + ", seção " + U);
var X = q.extrudado(C[V], q.pos3(z(M.a), A(P), A(S)), R), Y = T ? "Aço" : "Madeira serrada";
var Z = "SweptSolid";
if (M.malha && M.malha.length >= 36) {
var _ = [], $ = M.malha, aa;
for (aa = 0; aa + 8 < $.length; aa += 9) _.push([z([$[aa], $[aa + 1], $[aa + 2]]), z([$[aa + 6], $[aa + 7], $[aa + 8]]), z([$[aa + 3], $[aa + 4], $[aa + 5]])]);
var ba = q.brepFaces ? q.brepFaces(_) : null; if (ba) { X = ba; Z = "Brep"; }
}
q.pintar(X, Y);
var ca = (D[M.p] = (D[M.p] || 0) + 1), da = r.id + ":" + M.p + ca, ea = N[2] + " " + ca + " do telhado " + r.id;
var fa = q.peca(da, O, ea, N[2] + " " + U, B, q.forma([X], Z), [q.E(N[1])], Math.min(M.a[1], M.b[1]), t, { parte: r.id, mapa: k[O] });
q.ligarMaterial(fa, Y);
var ga = m(W), ha = ga * R, ia = [["Length", "L", R], ["CrossSectionArea", "A", ga], ["NetVolume", "V", ha]];
if (T) { var ja = q.dep ? q.dep("PerfisAco", "./perfisaco.js") : null, ka = ja && ja.obter && M.perfil ? ja.obter(M.perfil) : null; if (ka && isFinite(ka.massa)) ia.push(["NetWeight", "W", ka.massa * R]); else if (M.p === "contravento" || M.p === "corrente" || M.p === "calco") ia.push(["NetWeight", "W", (M.forma === "barra" ? Math.PI * M.w * M.w / 4 : M.w * M.h) * R * 7850]); }
q.qto(fa, O === "IFCBEAM" ? "Qto_BeamBaseQuantities" : (O === "IFCCOLUMN" ? "Qto_ColumnBaseQuantities" : "Qto_MemberBaseQuantities"), ia);
q.pset(fa, "OrcaPRO_PecaTelhado", [["Papel", "IFCLABEL", N[2]], ["Secao", "IFCLABEL", U], ["Telhado", "IFCIDENTIFIER", String(r.id)], ["Modelo", "IFCLABEL", String(s.rotulo || r.modelo)],
["Tesoura", "IFCIDENTIFIER", M.tesoura ? String(M.tesoura) : ""], ["Agua", "IFCINTEGER", M.agua != null ? M.agua + 1 : null]]);
fa.volume = d(ha); fa.comprimento = d(R); x += ha; w.push(fa.ent);
y.membros++; y.porEntidade[O] = (y.porEntidade[O] || 0) + 1;
});
var G = b(r.aguasCalc).filter(function (M) { var N = M.plano || {}; return Math.abs(N.bx || 0) + Math.abs(N.bz || 0) > 1e-9; });
var H = function (M) { return b(s.camadasAgua)[M] || s.camadas || {}; };
var I = String((F && F.produto) || (r.tipoTelhado && r.tipoTelhado.rotulo) || "Telha"), J = c(s.telhaEsp, 0.02);
function K(M, N, O, P, Q, R, S, T, U, V, W) {
var X = M.plano, Y = h([-X.bx, X.bz, 1]), Z = h(g(Y, g([0, 0, 1], Y))), _ = g(Y, Z), $ = [0, 0, X.a - t.elevacao + P];
var aa = O.map(function (fa) { var ga = [fa[0], -fa[1], X.a + X.bx * fa[0] + X.bz * fa[1] - t.elevacao + P], ha = e(ga, $); return [f(ha, Z), f(ha, _)]; });
var ba = Q;
var ca = q.extrudado(q.perfilPoli(aa, null, null, "telhado " + r.id + ", " + R), q.pos3([0, 0, 0]), ba);
q.pintar(ca, U);
var da = q.peca(r.id + ":" + R, S, V + " — água " + (N + 1) + " do telhado " + r.id, V, q.placement(u, $, Y, Z), q.forma([ca], "SweptSolid"), [q.E(T)], c(r.cotaApoio, 0), t, { parte: r.id, mapa: W });
q.ligarMaterial(da, U);
var ea = m(aa);
da.volume = d(ea * ba); da.area = ea; x += ea * ba; w.push(da.ent);
return da;
}
G.forEach(function (M, N) {
b(M.pecas).forEach(function (O, P) {
var Q = O.pts.map(function (T) { return [T.x, T.z]; }); if (Q.length < 3) return;
var R = "telha" + (N + 1) + (M.pecas.length > 1 ? "-" + (P + 1) : "");
var S = K(M, N, Q, c(H(N).telha, 0), J, R, "IFCCOVERING", "ROOFING", I, "Telhas " + I, "telhaTelhado");
q.qto(S, "Qto_CoveringBaseQuantities", [["Width", "L", J], ["NetArea", "A", S.area]]);
q.pset(S, "OrcaPRO_TelhaTelhado", [["Telha", "IFCLABEL", I], ["Inclinacao", "IFCREAL", M.inclinacao], ["Telhado", "IFCIDENTIFIER", String(r.id)]]);
y.telhas++;
});
});
b(s.placas).forEach(function (M, N) {
var O = G[M.agua]; if (!O || b(M.pts).length < 3) return;
var P = K(O, M.agua, M.pts, c(M.base, 0), c(M.e, 0.0111), "osb" + (N + 1), "IFCPLATE", "SHEET", "OSB", "Base de OSB e = " + String(Math.round(c(M.e, 0.0111) * 10000) / 10).replace(".", ",") + " mm", "placaTelhado");
q.qto(P, "Qto_PlateBaseQuantities", [["Width", "L", c(M.e, 0.0111)], ["NetArea", "A", P.area], ["NetVolume", "V", P.volume]]);
y.placas++;
});
var L = 0; b(s.quantitativo).forEach(function (M) { if (M.grupo === "Telhas" && M.un === "un") L += c(M.qtd, 0); });
v.membros = (v.membros || 0) + y.membros; v.telhasIfc = (v.telhasIfc || 0) + y.telhas;
y.telhasUn = L;
return { partes: w, volume: x, resumo: y, nTelhas: L };
}
var p = {
PAPEL_IFC: j, secaoPts: l,
tipoTelhado: i,
escrever: function (q, r) {
var s = q, t = { telhados: 0, aguas: 0, bordas: 0, fundacoes: 0, estacas: 0, platibandas: 0 };
b(r.telhados).forEach(function (w) {
if (!w || w.id == null) return;
if (!w.ok) { s.avisos.push("telhado " + w.id + ": " + (b(w.avisos)[0] || "não fechou") + " — ficou de fora do IFC"); return; }
var x = s.nivelDaPeca(w, c(w.cotaApoio, 0)), y = s.placement(x.pl, [0, 0, 0]);
var z = w.tipoTelhado || {}, A = c(w.espessuraTipo != null ? w.espessuraTipo : w.espessura, 0), B = b(z.camadas), C = String((B[0] && (B[0].material || B[0].rotulo)) || "Telha cerâmica");
var D = String(z.rotulo || "Telhado");
var E = s.peca(w.id, "IFCROOF", "Telhado " + w.id, D, y, null, [s.E(i(w))], c(w.cotaApoio, 0), x, { mapa: "telhado" });
s.ligarMaterial(E, C);
var F = [], G = 0;
var H = w.modelo && w.pacote && w.pacote.ok && b(w.pacote.pecas).length ? w.pacote : null;
if (H) {
var I = o(s, w, H, x, y, t); F = I.partes; G = I.volume; E.pacote = I.resumo;
s.pset(E, "OrcaPRO_PacoteTelhado", [["Modelo", "IFCLABEL", String(H.rotulo || w.modelo)], ["Pecas", "IFCINTEGER", I.resumo.membros], ["TelhasUn", "IFCINTEGER", I.nTelhas || null]]);
}
else b(w.aguasCalc).forEach(function (J, K) {
var L = J.plano;
J.pecas.forEach(function (M, N) {
var O = h([-L.bx, L.bz, 1]), P = Math.abs(L.bx) + Math.abs(L.bz) < 1e-12 ? [1, 0, 0] : h(g(O, g([0, 0, 1], O)));
var Q = g(O, P), R = [0, 0, L.a - x.elevacao];
var S = M.pts.map(function (Y) { var Z = [Y.x, -Y.z, Y.y - x.elevacao], _ = e(Z, R); return [f(_, P), f(_, Q)]; });
var T = w.id + ":agua" + (K + 1) + (J.pecas.length > 1 ? "-" + (N + 1) : "");
var U = s.extrudado(s.perfilPoli(S, null, null, "telhado " + w.id + ", água " + (K + 1)), s.pos3([0, 0, 0]), A);
s.pintar(U, C);
var V = s.placement(y, R, O, P);
var W = s.peca(T, "IFCSLAB", "Água " + (K + 1) + " do telhado " + w.id, "Água " + String(J.inclinacao).replace(".", ",") + " %", V, s.forma([U], "SweptSolid"), [s.E("ROOF")], c(w.cotaApoio, 0), x, { parte: w.id, mapa: "aguaTelhado" });
s.ligarMaterial(W, C);
var X = Math.abs((function (Y) { var Z = 0; for (var _ = 0; _ < Y.length; _++) { var $ = Y[_], aa = Y[(_ + 1) % Y.length]; Z += $[0] * aa[1] - aa[0] * $[1]; } return Z / 2; })(S));
s.qto(W, "Qto_SlabBaseQuantities", [["Width", "L", A], ["NetArea", "A", X], ["NetVolume", "V", X * A]]);
s.pset(W, "Pset_SlabCommon", [["Reference", "IFCIDENTIFIER", "Água " + (K + 1)]]);
s.pset(W, "OrcaPRO_AguaTelhado", [["Inclinacao", "IFCREAL", J.inclinacao], ["Telhado", "IFCIDENTIFIER", String(w.id)]]);
s.origemPset(W, [["Telhado", "IFCIDENTIFIER", String(w.id)]]);
W.volume = d(X * A); W.area = X; G += X * A; F.push(W.ent); t.aguas++;
});
});
s.w("IFCRELAGGREGATES", [s.G("rel:telhado:" + w.id), s.OH, "$", "$", s.ref(E.ent), s.L(F.map(s.ref))]);
s.pset(E, "Pset_RoofCommon", [["Reference", "IFCIDENTIFIER", D]]);
s.ligarCodigos(E, b(w.servicos).map(function (J) { return J.codigo; })); s.origemPset(E, [["Modelador", "IFCLABEL", "P3"]]);
E.volume = d(G); E.partes = F.length; E.semGeometriaPropria = true; t.telhados++;
});
var u = s.dep ? s.dep("BimTelhado", "./bimtelhado.js") : null;
b(r.bordas).forEach(function (w) {
if (!w || w.id == null) return;
if (!w.ok) { s.avisos.push("borda " + w.id + ": " + (b(w.avisos)[0] || "sem comprimento") + " — ficou de fora do IFC"); return; }
var x = s.nivelDaPeca({ nivelId: w.telhadoNivelId }, 0), y = s.placement(x.pl, [0, 0, 0]), z = [];
var A = u && u.BORDAS[w.tipoBorda] ? u.BORDAS[w.tipoBorda] : { rotulo: "Borda", ifc: w.ifc, pre: w.ifcPre };
var B = w.tipoBorda === "intradorso" ? "Forro do beiral" : "Chapa metálica";
var C = c(w.larguraEf, 0.1), D = c(w.alturaEf, 0.1);
if (w.tipoBorda === "intradorso") {
b(w.placas).forEach(function (H) {
var I = H.pts.map(function (K) { return [K.x, -K.z]; });
var J = s.extrudado(s.perfilPoli(I, null, null, "intradorso " + w.id), s.pos3([0, 0, c(H.y, 0) - x.elevacao - C]), C);
s.pintar(J, B); z.push(J);
});
} else {
b(w.segs).forEach(function (H) {
var I = [H.a.x, -H.a.z, H.a.y - x.elevacao], J = [H.b.x, -H.b.z, H.b.y - x.elevacao], K = e(J, I), L = Math.sqrt(f(K, K));
if (!(L > 1e-6)) return;
var M = h(K), N = h(g([0, 0, 1], M)); if (Math.abs(M[2]) > 0.999) N = [1, 0, 0];
var O = [I[0], I[1], I[2] - D / 2];
var P = s.extrudado(s.retangulo(C, D), s.pos3(O, M, N), L);
s.pintar(P, B); z.push(P);
});
}
if (!z.length) { s.avisos.push("borda " + w.id + ": sem trecho para desenhar — ficou de fora do IFC"); return; }
var E = w.tipoBorda === "calha" ? "calha" : (w.tipoBorda === "intradorso" ? "intradorso" : "bordaTelhado");
var F = A.rotulo + " " + Math.round(C * 100) + " × " + Math.round(D * 100) + " cm";
var G = s.peca(w.id, A.ifc, A.rotulo + " " + w.id, F, y, s.forma(z, "SweptSolid"), [s.E(A.pre)], 0, x, { mapa: E });
s.ligarMaterial(G, B);
if (A.ifc === "IFCPIPESEGMENT") s.qto(G, "Qto_PipeSegmentBaseQuantities", [["Length", "L", w.comprimento]]);
else s.qto(G, "Qto_CoveringBaseQuantities", [["Width", "L", C], ["NetArea", "A", w.area]]);
s.pset(G, "OrcaPRO_Borda", [["Tipo", "IFCLABEL", A.rotulo], ["Telhado", "IFCIDENTIFIER", String(w.telhado)]]);
s.ligarCodigos(G, b(w.servicos).map(function (H) { return H.codigo; })); s.origemPset(G, [["Modelador", "IFCLABEL", "P3"]]);
G.comprimento = w.comprimento; t.bordas++;
});
b(r.platibandas).forEach(function (w) {
if (!w || w.id == null || !w.ok) return;
var x = s.nivelDaPeca({ nivelId: w.telhadoNivelId }, c(w.base, 0)), y = s.placement(x.pl, [0, 0, 0]), z = [], A = c(w.topo, 0) - c(w.base, 0);
var B = b(w.camadas).length ? String((b(w.camadas).filter(function (D) { return D && D.face === "nucleo"; })[0] || w.camadas[0]).material || "Alvenaria") : "Alvenaria";
if (!(A > 1e-6)) { s.avisos.push("platibanda " + w.id + ": sem altura — ficou de fora do IFC"); return; }
b(w.segs).forEach(function (D) {
if (!D || !D.quad || D.quad.length < 3) return;
var E = D.quad.map(function (G) { return [G.x, -G.z]; });
var F = s.extrudado(s.perfilPoli(E, null, null, "platibanda " + w.id), s.pos3([0, 0, c(w.base, 0) - x.elevacao]), A);
s.pintar(F, B); z.push(F);
});
if (!z.length) { s.avisos.push("platibanda " + w.id + ": sem trecho para desenhar — ficou de fora do IFC"); return; }
var C = s.peca(w.id, "IFCWALL", "Platibanda " + w.id, "Platibanda " + Math.round(c(w.espessuraEf, 0.15) * 100) + " cm", y, s.forma(z, "SweptSolid"), [s.E("PARAPET")], 0, x, { mapa: "platibanda" });
s.ligarMaterial(C, B);
s.qto(C, "Qto_WallBaseQuantities", [["Length", "L", w.comprimento], ["Width", "L", w.espessuraEf], ["Height", "L", A], ["NetSideArea", "A", w.area], ["NetVolume", "V", w.volume]]);
s.pset(C, "OrcaPRO_Platibanda", [["Telhado", "IFCIDENTIFIER", String(w.telhado)], ["FaseCriada", "IFCLABEL", String(w.faseCriada || "Construção nova")]]);
s.origemPset(C, [["Modelador", "IFCLABEL", "P3"]]);
C.comprimento = w.comprimento; t.platibandas++;
});
var v = { sapata: "sapata", corrida: "corrida", bloco: "bloco", estaca: "estaca", baldrame: "baldrame", radier: "radier", tubulao: "estaca" };
b(r.fundacoes).forEach(function (w) {
if (!w || w.id == null) return;
if (!w.ok) { s.avisos.push("fundação " + w.id + ": " + (b(w.avisos)[0] || "medidas inválidas") + " — ficou de fora do IFC"); return; }
var x = s.nivelDaPeca(w, c(w.cotaTopo, 0)), y = s.placement(x.pl, [0, 0, 0]), z = "Concreto armado", A = [], B = "SweptSolid";
var C = c(w.cotaFundo, 0) - x.elevacao, D = c(w.cotaTopo, 0) - c(w.cotaFundo, 0);
var E = b(w.planta).map(function (za) { return [za.x, -za.z]; });
if (w.tipoFundacao === "estaca") {
var F = s.extrudado(s.circulo(c(w.diametroEf, 0) / 2), s.pos3([c(w.x, 0), -c(w.z, 0), C]), D);
s.pintar(F, z); A.push(F);
} else if (w.tipoFundacao === "sapata" && w.chanfrada) {
var G = c(w.giro, 0) * Math.PI / 180, H = Math.cos(G), I = Math.sin(G), J = c(w.x, 0), K = c(w.z, 0);
var L = c(w.largura, 0) / 2, M = c(w.comprimento, 0) / 2, N = c(w.larguraTopoEf, 0) / 2, O = c(w.comprimentoTopoEf, 0) / 2, P = C + c(w.alturaBaseEf, 0), Q = C + D;
var R = function (za, Aa, Ba) { var Ca = J + za * H - Aa * I, Da = K + za * I + Aa * H; return [Ca, -Da, Ba]; };
var S = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
var T = S.map(function (za) { return R(za[0] * L, za[1] * M, C); }), U = S.map(function (za) { return R(za[0] * L, za[1] * M, P); }), V = S.map(function (za) { return R(za[0] * N, za[1] * O, Q); });
var W = 0; for (var X = 0; X < 4; X++) { var Y = T[X], Z = T[(X + 1) % 4]; W += Y[0] * Z[1] - Z[0] * Y[1]; }
if (W < 0) { T.reverse(); U.reverse(); V.reverse(); }
var _ = [T.slice().reverse(), V.slice()];
for (var $ = 0; $ < 4; $++) { var aa = ($ + 1) % 4; _.push([T[$], T[aa], U[aa], U[$]]); _.push([U[$], U[aa], V[aa], V[$]]); }
var ba = s.brepFaces(_);
if (ba) { s.pintar(ba, z); A.push(ba); B = "Brep"; }
} else if (w.tipoFundacao === "tubulao" && w.aneisTubulao) {
var ca = c(w.alturaBaseEf, 0), da = s.extrudado(s.circulo(c(w.diametroEf, 0) / 2), s.pos3([c(w.x, 0), -c(w.z, 0), C + ca]), D - ca);
s.pintar(da, z); A.push(da);
if (ca > 0) {
var ea = function (za, Aa) { return za.map(function (Ba) { return [Ba.x, -Ba.z, Aa]; }); };
var fa = ea(w.aneisTubulao.base, C), ga = ea(w.aneisTubulao.base, C + c(w.rodapeEf, 0)), ha = ea(w.aneisTubulao.fuste, C + ca);
var ia = 0; for (var ja = 0; ja < fa.length; ja++) { var ka = fa[ja], la = fa[(ja + 1) % fa.length]; ia += ka[0] * la[1] - la[0] * ka[1]; }
if (ia < 0) { fa.reverse(); ga.reverse(); ha.reverse(); }
var ma = [fa.slice().reverse(), ha.slice()];
for (var na = 0; na < fa.length; na++) { var oa = (na + 1) % fa.length; ma.push([fa[na], fa[oa], ga[oa], ga[na]]); ma.push([ga[na], ga[oa], ha[oa], ha[na]]); }
var pa = s.brepFaces(ma);
if (pa) { s.pintar(pa, z); A.push(pa); B = "Brep"; }
}
} else if (E.length >= 3) {
var qa = s.extrudado(s.perfilPoli(E, null, null, "fundação " + w.id), s.pos3([0, 0, C]), D);
s.pintar(qa, z); A.push(qa);
}
if (!A.length) { s.avisos.push("fundação " + w.id + ": sem geometria — ficou de fora do IFC"); return; }
var ra = w.tipoFundacao, sa = w.ifc, ta = String(w.rotuloTipo || "Fundação");
var ua = sa === "IFCPILE" ? [s.E(w.ifcPre), "$"] : [s.E(w.ifcPre)];
var va = s.peca(w.id, sa, ta + " " + w.id, ta, y, s.forma(A, B), ua, c(w.cotaTopo, 0), x, { mapa: v[ra] });
s.ligarMaterial(va, z);
if (sa === "IFCPILE") s.qto(va, "Qto_PileBaseQuantities", [["Length", "L", D], ["CrossSectionArea", "A", w.areaBase], ["NetVolume", "V", w.volume]]);
else if (sa === "IFCSLAB") s.qto(va, "Qto_SlabBaseQuantities", [["Width", "L", D], ["NetArea", "A", w.areaBase], ["Perimeter", "L", w.perimetro], ["NetVolume", "V", w.volume]]);
else s.qto(va, "Qto_FootingBaseQuantities", [["Length", "L", ra === "baldrame" || ra === "corrida" ? w.comprimentoPeca : c(w.comprimento, 0)], ["Width", "L", c(w.largura, 0)], ["Height", "L", D], ["NetVolume", "V", w.volume], ["GrossVolume", "V", w.volume]]);
s.pset(va, sa === "IFCPILE" ? "Pset_PileCommon" : (sa === "IFCSLAB" ? "Pset_SlabCommon" : "Pset_FootingCommon"), [["Reference", "IFCIDENTIFIER", ta], ["LoadBearing", "IFCBOOLEAN", true]]);
s.ligarCodigos(va, b(w.servicos).map(function (za) { return za.codigo; })); s.origemPset(va, [["Modelador", "IFCLABEL", "P3"]]);
va.volume = d(w.volume); t.fundacoes++;
if (ra === "bloco") {
var wa = c(w.comprimentoEstacaEf, 0), xa = c(w.cotaPontaEstacas, 0) - x.elevacao, ya = c(w.diametroEf, 0) / 2;
b(w.estacas).forEach(function (za, Aa) {
var Ba = s.extrudado(s.circulo(ya), s.pos3([za.x, -za.z, xa]), wa);
s.pintar(Ba, z);
var Ca = w.id + ":estaca" + (Aa + 1);
var Da = s.peca(Ca, "IFCPILE", "Estaca " + (Aa + 1) + " do bloco " + w.id, "Estaca Ø " + Math.round(ya * 200) + " cm", s.placement(x.pl, [0, 0, 0]), s.forma([Ba], "SweptSolid"), [s.E("BORED"), "$"], c(w.cotaFundo, 0), x, { mapa: "estaca" });
s.ligarMaterial(Da, z);
var Ea = Math.PI * ya * ya;
s.qto(Da, "Qto_PileBaseQuantities", [["Length", "L", wa], ["CrossSectionArea", "A", Ea], ["NetVolume", "V", Ea * wa]]);
s.pset(Da, "Pset_PileCommon", [["Reference", "IFCIDENTIFIER", "Estaca do bloco " + w.id], ["LoadBearing", "IFCBOOLEAN", true]]);
s.origemPset(Da, [["Bloco", "IFCIDENTIFIER", String(w.id)]]);
Da.volume = d(Ea * wa); t.estacas++;
});
}
});
return t;
}
};
a.IfcP3 = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
