/*RA:d00dc7f7d433bcc6f8e26f1cf5c6c74e:6c65f0b3b93f02f44a05b28d499d1471*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) {} } return null; }
function c() { return b("IcarGeo", "./icargeo.js"); }
function d(B) { return Array.isArray(B) ? B : []; }
function e(B) { return typeof B === "number" && isFinite(B); }
function f(B) { return String(B == null ? "" : B).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = 'GEOGCS["SIRGAS 2000",DATUM["Sistema_de_Referencia_Geocentrico_para_las_AmericaS_2000",SPHEROID["GRS 1980",6378137,298.257222101]],PRIMEM["Greenwich",0],UNIT["Degree",0.0174532925199433]]';
function h(B) { return !!B && e(+B.lat) && e(+B.lon) && B.lat !== "" && B.lon !== "" && B.lat !== null && B.lon !== null; }
function i(B) {
var C = c(), D = { lat: +B.lat, lon: +B.lon, norte: +B.anguloNorte || 0, x0: 0, y0: 0 };
return function (E, F) { var G = C.deMotor(D, E, -F); return [G.lon, G.lat]; };
}
function j(B, C) { return B.map(function (D) { return C(D[0], D[1]); }); }
function k() { return b("InfLoteRegiao", "./infloteregiao.js"); }
function l(B) { var C = 0, D = B.length, E; for (E = 0; E < D; E++) { var F = B[E], G = B[(E + 1) % D]; C += F[0] * G[1] - G[0] * F[1]; } return C / 2; }
function m(B, C) {
var D = k(), E = d(B).filter(function (H) { return H.p.length >= 3; }), F = E.filter(function (H) { return l(H.p) > 0; }), G = E.filter(function (H) { return l(H.p) < 0; });
return F.map(function (H) {
var I = G.filter(function (M) { return D && D.contem([H], M.p[0][0], M.p[0][1]); }), J = l(H.p) + I.reduce(function (M, N) { return M + l(N.p); }, 0), K = {}, L;
for (L in C) K[L] = C[L]; K.area_m2 = +J.toFixed(2);
return { aneis: [H.p].concat(I.map(function (M) { return M.p; })), props: K };
});
}
function n(B, C, D) {
return B.map(function (E, F) { var G = j(E, C), H = o(G) < 0, I = (F === 0) !== !!D; if (I === H) G = G.slice().reverse(); G.push(G[0]); return G; });
}
function o(B) { var C = 0, D = B.length, E; for (E = 0; E < D; E++) { var F = B[E], G = B[(E + 1) % D]; C += F[0] * G[1] - G[0] * F[1]; } return C / 2; }
function p(B) {
var C = B.quadro, D = [];
D.push({ nome: "gleba", titulo: "Gleba", tipo: "poligono", feicoes: [{ aneis: [B.gleba.anel.p], props: { nome: B.def.nome, area_m2: +B.gleba.area.toFixed(2), perim_m: +B.gleba.perimetro.toFixed(2) } }] });
D.push({ nome: "quadras", titulo: "Quadras", tipo: "poligono", feicoes: B.quadras.map(function (G) { return { aneis: G.regiao.map(function (H) { return H.p; }), props: { id: G.id, nome: G.nome, area_m2: +G.area.toFixed(2), lotes: G.lotes.length } }; }) });
D.push({ nome: "lotes", titulo: "Lotes", tipo: "poligono", feicoes: B.lotes.map(function (G) { return { aneis: [G.anel.p], props: { id: G.id, quadra: G.quadra, lote: G.num, area_m2: +G.area.toFixed(2), frente_m: +G.frente.toFixed(2), esquina: G.esquina ? "sim" : "nao", situacao: G.ok ? "ok" : "abaixo do minimo", motivo: G.motivos.join("; ") } }; }) });
D.push({ nome: "ruas", titulo: "Ruas (eixos)", tipo: "linha", feicoes: B.ruas.map(function (G) { return { pts: G.pts, props: { nome: G.nome, largura_m: +G.largura.toFixed(2), compr_m: +G.comprimento.toFixed(2), secao: G.secao } }; }) });
var E = [];
["leito", "dominio", "app", "faixa", "decl"].forEach(function (G) { m(B.regioes[G], { tipo: G }).forEach(function (H) { E.push(H); }); });
D.push({ nome: "restricoes", titulo: "Restrições (APP, faixa, declividade)", tipo: "poligono", feicoes: E });
var F = [];
d(B.publicas).forEach(function (G) { m(G.regiao, { tipo: G.tipo }).forEach(function (H) { F.push(H); }); });
D.push({ nome: "areas_publicas", titulo: "Áreas públicas desenhadas", tipo: "poligono", feicoes: F });
return D;
}
function q(B, C) {
if (!h(C)) return { ok: false, motivo: "A obra não tem implantação (latitude e longitude do ponto 0,0): ligue o modelo ao mapa em Terreno pelo mapa ou em Implantação antes de exportar." };
var D = i(C), E = [];
p(B).forEach(function (F) {
F.feicoes.forEach(function (G) {
var H = {}, I; for (I in G.props) H[I] = G.props[I]; H.camada = F.nome;
if (F.tipo === "linha") E.push({ type: "Feature", properties: H, geometry: { type: "LineString", coordinates: j(G.pts, D) } });
else {
var J = n(G.aneis, D, false);
E.push({ type: "Feature", properties: H, geometry: { type: "Polygon", coordinates: J } });
}
});
});
return { ok: true, json: JSON.stringify({ type: "FeatureCollection", name: B.def.nome, features: E }), nFeicoes: E.length };
}
var r = { gleba: "ff2f6f3e", quadras: "ff8a8a8a", lotes: "ff3e7d3a", ruas: "ff1f6fd6", restricoes: "ff1c1cd0", areas_publicas: "ff50b050" };
function s(B, C) {
if (!h(C)) return { ok: false, motivo: "A obra não tem implantação (latitude e longitude do ponto 0,0): ligue o modelo ao mapa em Terreno pelo mapa ou em Implantação antes de exportar." };
var D = i(C), E = '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + f(B.def.nome) + "</name>\n";
E += "<description>Gerado pelo NativBIM Infra (INF-5, Loteamento). Coordenadas calculadas da implantação da obra (datum SIRGAS 2000; lido como WGS84, diferença de poucos centímetros).</description>\n";
Object.keys(r).forEach(function (H) { E += '<Style id="s-' + H + '"><LineStyle><color>' + r[H] + '</color><width>' + (H === "lotes" ? 1 : 2) + '</width></LineStyle><PolyStyle><color>' + (H === "restricoes" ? "551c1cd0" : "00ffffff") + '</color><fill>' + (H === "restricoes" || H === "areas_publicas" ? 1 : 0) + "</fill></PolyStyle></Style>\n"; });
function F(H) { return H.map(function (I) { return I[0].toFixed(8) + "," + I[1].toFixed(8) + ",0"; }).join(" "); }
function G(H) { return F(j(H, D)); }
p(B).forEach(function (H) {
E += "<Folder><name>" + f(H.titulo) + "</name>\n";
H.feicoes.forEach(function (I) {
var J = I.props.id || I.props.nome || I.props.tipo || H.titulo, K = Object.keys(I.props).map(function (M) { return M + ": " + I.props[M]; }).join("; ");
E += "<Placemark><name>" + f(J) + "</name><description>" + f(K) + '</description><styleUrl>#s-' + H.nome + "</styleUrl>";
if (H.tipo === "linha") E += "<LineString><tessellate>1</tessellate><coordinates>" + G(I.pts, false) + "</coordinates></LineString>";
else { var L = n(I.aneis, D, false); E += "<Polygon><outerBoundaryIs><LinearRing><coordinates>" + F(L[0]) + "</coordinates></LinearRing></outerBoundaryIs>" + L.slice(1).map(function (M) { return "<innerBoundaryIs><LinearRing><coordinates>" + F(M) + "</coordinates></LinearRing></innerBoundaryIs>"; }).join("") + "</Polygon>"; }
E += "</Placemark>\n";
});
E += "</Folder>\n";
});
return { ok: true, kml: E + "</Document></kml>\n" };
}
function t(B) { var C = [], D; B = String(B == null ? "" : B); for (D = 0; D < B.length; D++) { var E = B.charCodeAt(D); C.push(E < 256 ? E : 63); } return C; }
function u(B, C) {
var D = i(C), E = B.tipo === "poligono", F = B.feicoes, G = [];
F.forEach(function (ma) {
var na = E ? n(ma.aneis, D, true) : [j(ma.pts, D)];
G.push(na);
});
var H = G.length, I = 100, J, K, L, M = [], N = Infinity, O = Infinity, P = -Infinity, Q = -Infinity;
G.forEach(function (ma) {
var na = 0; ma.forEach(function (oa) { na += oa.length; });
M.push(44 + 4 * ma.length + 16 * na); I += 8 + M[M.length - 1];
ma.forEach(function (oa) { oa.forEach(function (pa) { if (pa[0] < N) N = pa[0]; if (pa[0] > P) P = pa[0]; if (pa[1] < O) O = pa[1]; if (pa[1] > Q) Q = pa[1]; }); });
});
if (!H) { N = O = P = Q = 0; }
var R = new Uint8Array(I), S = new DataView(R.buffer), T = new Uint8Array(100 + 8 * H), U = new DataView(T.buffer), V = E ? 5 : 3;
function W(ma, na) { ma.setInt32(0, 9994, false); ma.setInt32(24, na / 2, false); ma.setInt32(28, 1000, true); ma.setInt32(32, H ? V : 0, true); ma.setFloat64(36, N, true); ma.setFloat64(44, O, true); ma.setFloat64(52, P, true); ma.setFloat64(60, Q, true); }
W(S, I); W(U, 100 + 8 * H);
var X = 100;
for (J = 0; J < H; J++) {
var Y = G[J], Z = 0, _ = Infinity, $ = Infinity, aa = -Infinity, ba = -Infinity;
Y.forEach(function (ma) { Z += ma.length; ma.forEach(function (na) { if (na[0] < _) _ = na[0]; if (na[0] > aa) aa = na[0]; if (na[1] < $) $ = na[1]; if (na[1] > ba) ba = na[1]; }); });
U.setInt32(100 + 8 * J, X / 2, false); U.setInt32(104 + 8 * J, M[J] / 2, false);
S.setInt32(X, J + 1, false); S.setInt32(X + 4, M[J] / 2, false);
var ca = X + 8; S.setInt32(ca, V, true); S.setFloat64(ca + 4, _, true); S.setFloat64(ca + 12, $, true); S.setFloat64(ca + 20, aa, true); S.setFloat64(ca + 28, ba, true);
S.setInt32(ca + 36, Y.length, true); S.setInt32(ca + 40, Z, true);
var da = 0; for (K = 0; K < Y.length; K++) { S.setInt32(ca + 44 + 4 * K, da, true); da += Y[K].length; }
var ea = ca + 44 + 4 * Y.length;
Y.forEach(function (ma) { ma.forEach(function (na) { S.setFloat64(ea, na[0], true); S.setFloat64(ea + 8, na[1], true); ea += 16; }); });
X += 8 + M[J];
}
var fa = []; F.forEach(function (ma) { Object.keys(ma.props).forEach(function (na) { if (fa.indexOf(na) < 0) fa.push(na); }); });
var ga = 80, ha = 32 + 32 * fa.length + 1, ia = 1 + fa.length * ga, ja = new Uint8Array(ha + ia * H + 1), ka = new DataView(ja.buffer), la = new Date();
ja[0] = 3; ja[1] = la.getFullYear() - 1900; ja[2] = la.getMonth() + 1; ja[3] = la.getDate(); ka.setInt32(4, H, true); ka.setInt16(8, ha, true); ka.setInt16(10, ia, true); ja[29] = 0x57;
fa.forEach(function (ma, na) {
var oa = t(ma.slice(0, 10)), pa = 32 + 32 * na; for (L = 0; L < oa.length; L++) ja[pa + L] = oa[L]; ja[pa + 11] = 67; ja[pa + 16] = ga;
});
ja[ha - 1] = 13;
F.forEach(function (ma, na) {
var oa = ha + ia * na; ja[oa] = 32;
fa.forEach(function (pa, qa) { var ra = t(ma.props[pa]).slice(0, ga), sa = oa + 1 + qa * ga; for (L = 0; L < ga; L++) ja[sa + L] = L < ra.length ? ra[L] : 32; });
});
ja[ja.length - 1] = 26;
return { shp: R, shx: T, dbf: ja, prj: g, n: H, campos: fa };
}
var v = null;
function w(B) {
if (!v) { v = []; for (var C = 0; C < 256; C++) { var D = C, E; for (E = 0; E < 8; E++) D = D & 1 ? 0xEDB88320 ^ (D >>> 1) : D >>> 1; v[C] = D >>> 0; } }
var F = 0xFFFFFFFF, G; for (G = 0; G < B.length; G++) F = v[(F ^ B[G]) & 255] ^ (F >>> 8);
return (F ^ 0xFFFFFFFF) >>> 0;
}
function x(B) { if (typeof B !== "string") return B; var C = []; var D = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(B) : null; if (D) return D; var E; for (E = 0; E < B.length; E++) C.push(B.charCodeAt(E) & 255); return new Uint8Array(C); }
function y(B) {
var C = [], D = [], E = 0;
B.forEach(function (L) {
var M = x(L.nome), N = x(L.dados), O = w(N), P = new Uint8Array(30 + M.length), Q = new DataView(P.buffer);
Q.setUint32(0, 0x04034b50, true); Q.setUint16(4, 20, true); Q.setUint16(6, 0x0800, true); Q.setUint16(8, 0, true); Q.setUint16(10, 0, true); Q.setUint16(12, 0x21, true);
Q.setUint32(14, O, true); Q.setUint32(18, N.length, true); Q.setUint32(22, N.length, true); Q.setUint16(26, M.length, true); Q.setUint16(28, 0, true);
P.set(M, 30); C.push(P, N);
var R = new Uint8Array(46 + M.length), S = new DataView(R.buffer);
S.setUint32(0, 0x02014b50, true); S.setUint16(4, 20, true); S.setUint16(6, 20, true); S.setUint16(8, 0x0800, true); S.setUint16(10, 0, true); S.setUint16(12, 0, true); S.setUint16(14, 0x21, true);
S.setUint32(16, O, true); S.setUint32(20, N.length, true); S.setUint32(24, N.length, true); S.setUint16(28, M.length, true); S.setUint32(42, E, true);
R.set(M, 46); D.push(R); E += P.length + N.length;
});
var F = 0; D.forEach(function (L) { F += L.length; });
var G = new Uint8Array(22), H = new DataView(G.buffer); H.setUint32(0, 0x06054b50, true); H.setUint16(8, B.length, true); H.setUint16(10, B.length, true); H.setUint32(12, F, true); H.setUint32(16, E, true);
var I = E + F + 22, J = new Uint8Array(I), K = 0;
C.concat(D, [G]).forEach(function (L) { J.set(L, K); K += L.length; });
return J;
}
function z(B, C) {
if (!h(C)) return { ok: false, motivo: "A obra não tem implantação (latitude e longitude do ponto 0,0): ligue o modelo ao mapa antes de exportar." };
var D = [], E = [];
p(B).forEach(function (F) {
if (!F.feicoes.length) return;
var G = u(F, C);
D.push({ nome: F.nome + ".shp", dados: G.shp }, { nome: F.nome + ".shx", dados: G.shx }, { nome: F.nome + ".dbf", dados: G.dbf }, { nome: F.nome + ".prj", dados: G.prj });
E.push({ camada: F.nome, n: G.n });
});
D.push({ nome: "LEIA-ME.txt", dados: "Loteamento " + B.def.nome + " — exportado pelo NativBIM Infra (INF-5).\r\nCoordenadas geográficas (graus) em SIRGAS 2000, calculadas da implantação da obra.\r\nCamadas: " + E.map(function (F) { return F.camada + " (" + F.n + ")"; }).join(", ") + ".\r\nOs atributos do .dbf estão como texto (latin-1); converta para número no SIG se for calcular." });
return { ok: true, zip: y(D), resumo: E };
}
var A = { VERSAO: 1, camadas: p, feicoesDeRegiao: m, areaLL: o, geojson: q, kml: s, shapefile: u, shapefileZip: z, zip: y, crc32: w, geoValida: h, PRJ: g };
a.InfLoteExport = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
