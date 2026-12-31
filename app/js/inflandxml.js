/*RA:4eeb55dc0912ff1c07fcd416cd40c58d:ce0e687131ffcc66782ca09211b76431*/
(function (a) {
"use strict";
function b(s) { return Array.isArray(s) ? s : []; }
function c(s) { return typeof s === "number" && isFinite(s); }
function d() { return a.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null); }
function e(s) {
return String(s).replace(/&(lt|gt|amp|quot|apos);|&#(\d+);|&#x([0-9a-fA-F]+);/g, function (t, u, v, w) {
if (u) return { lt: "<", gt: ">", amp: "&", quot: "\"", apos: "'" }[u];
return String.fromCharCode(v ? parseInt(v, 10) : parseInt(w, 16));
});
}
function f(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(s) {
var t = String(s || ""), u = 0, v = t.length, w = null, x = [];
function y(N) { var O = N.indexOf(":"); return O >= 0 ? N.slice(O + 1) : N; }
function z(N) {
var O = {}, P = /([A-Za-z_][\w:.\-]*)\s*=\s*("([^"]*)"|'([^']*)')/g, Q;
while ((Q = P.exec(N))) { if (Q[1].indexOf("xmlns") === 0) continue; O[y(Q[1])] = e(Q[3] != null ? Q[3] : Q[4]); }
return O;
}
var A = 0;
while (u < v && A++ < 5e7) {
var B = t.indexOf("<", u);
if (B < 0) { if (x.length) x[x.length - 1].text += t.slice(u); break; }
if (B > u && x.length) x[x.length - 1].text += t.slice(u, B);
if (t.substr(B, 4) === "<!--") { var C = t.indexOf("-->", B + 4); if (C < 0) throw new Error("XML: comentário sem fim"); u = C + 3; continue; }
if (t.substr(B, 9) === "<![CDATA[") { var D = t.indexOf("]]>", B + 9); if (D < 0) throw new Error("XML: CDATA sem fim"); if (x.length) x[x.length - 1].text += t.slice(B + 9, D); u = D + 3; continue; }
if (t.charAt(B + 1) === "?" || t.charAt(B + 1) === "!") { var E = t.indexOf(">", B); if (E < 0) throw new Error("XML: declaração sem fim"); u = E + 1; continue; }
var F = t.indexOf(">", B); if (F < 0) throw new Error("XML: tag sem fim");
var G = t.slice(B + 1, F);
if (G.charAt(0) === "/") {
var H = x.pop(); if (!H || H.tag !== y(G.slice(1).trim())) throw new Error("XML: fechamento fora de ordem em </" + G.slice(1).trim() + ">");
u = F + 1; continue;
}
var I = G.charAt(G.length - 1) === "/"; if (I) G = G.slice(0, -1);
var J = G.search(/[\s]/), K = J < 0 ? G : G.slice(0, J), L = { tag: y(K), attrs: J < 0 ? {} : z(G.slice(J)), text: "", filhos: [] };
if (x.length) x[x.length - 1].filhos.push(L); else if (!w) w = L; else throw new Error("XML: mais de uma raiz");
if (!I) x.push(L);
u = F + 1;
}
if (x.length) throw new Error("XML: tag <" + x[x.length - 1].tag + "> não fechada");
if (!w) throw new Error("XML vazio");
function M(N) { N.text = e(N.text); N.filhos.forEach(M); }
M(w);
return w;
}
function h(s, t) { return s ? s.filhos.filter(function (u) { return u.tag === t; }) : []; }
function i(s, t) { return h(s, t)[0] || null; }
function j(s) { var t = String(s || "").trim(); if (!t) return []; return t.split(/\s+/).map(Number); }
var k = { meter: 1, centimeter: 0.01, millimeter: 0.001, kilometer: 1000, foot: 0.3048, USSurveyFoot: 1200 / 3937, inch: 0.0254 };
var l = { crista: "standard", pe: "standard", meiofio: "standard", agua: "standard", diagonal: "standard", outra: "standard" };
function m(s, t) {
t = t || {};
var u = { ok: false, versao: "", unidade: "meter", fator: 1, origem: null, cgpoints: [], superficies: [], avisos: [] };
var v;
try { v = g(s); } catch (N) { u.motivo = "Arquivo XML inválido: " + N.message; return u; }
if (v.tag !== "LandXML") { u.motivo = "Não é um arquivo LandXML (a raiz é <" + v.tag + ">)."; return u; }
u.versao = v.attrs.version || "";
if (u.versao && !/^1\.[0-2]$/.test(u.versao)) u.avisos.push("Versão LandXML " + u.versao + ": o motor foi feito para a 1.2; o que for igual foi lido.");
var w = i(v, "Units"), x = w && (i(w, "Metric") || i(w, "Imperial"));
if (x) {
var y = x.attrs.linearUnit || "meter";
if (k[y] == null) { u.motivo = "Unidade linear \"" + y + "\" desconhecida."; return u; }
u.unidade = y; u.fator = k[y];
if (u.fator !== 1) u.avisos.push("Unidade linear \"" + y + "\": convertida para metros (× " + u.fator + ").");
} else u.avisos.push("O arquivo não declara as unidades: foi tratado como metro.");
var z = u.fator;
var A = [];
function B(N) { var O = j(N); return O.length >= 2 && O.every(c) ? { n: O[0] * z, e: O[1] * z, z: O.length >= 3 ? O[2] * z : NaN } : null; }
var C = [];
h(v, "CgPoints").forEach(function (N) {
(function O(P) {
h(P, "CgPoint").forEach(function (Q) { var R = B(Q.text); if (!R) { u.avisos.push("CgPoint \"" + (Q.attrs.name || "?") + "\" com coordenada ilegível: ignorado."); return; } C.push({ nome: Q.attrs.name || "", codigo: Q.attrs.code || "", desc: Q.attrs.desc || "", p: R }); A.push(R); });
h(P, "CgPoints").forEach(O);
})(N);
});
var D = [];
h(v, "Surfaces").forEach(function (N) {
h(N, "Surface").forEach(function (O) {
var P = { nome: O.attrs.name || "", desc: O.attrs.desc || "", ids: {}, pts: [], faces: [], ocultas: 0, quebras: [] };
var Q = i(O, "Definition");
if (Q) {
if (Q.attrs.surfType && Q.attrs.surfType !== "TIN") u.avisos.push("Superfície \"" + P.nome + "\": tipo \"" + Q.attrs.surfType + "\" (grade) não é lido; só TIN.");
else {
var R = i(Q, "Pnts"), S = i(Q, "Faces");
h(R, "P").forEach(function (T) { var U = B(T.text); if (!U || !c(U.z)) { u.avisos.push("Superfície \"" + P.nome + "\": ponto " + T.attrs.id + " sem cota ou ilegível: faces com ele saem."); return; } P.ids[T.attrs.id] = P.pts.length; P.pts.push(U); A.push(U); });
h(S, "F").forEach(function (T) {
if (T.attrs.i === "1") { P.ocultas++; return; }
var U = String(T.text).trim().split(/\s+/);
if (U.length !== 3) { u.avisos.push("Superfície \"" + P.nome + "\": face com " + U.length + " vértices ignorada."); return; }
var V = U.map(function (W) { return P.ids[W]; });
if (V.some(function (W) { return W === undefined; })) { u.avisos.push("Superfície \"" + P.nome + "\": face que cita ponto inexistente ignorada."); return; }
P.faces.push(V);
});
}
}
h(O, "SourceData").forEach(function (T) {
h(T, "Breaklines").forEach(function (U) {
h(U, "Breakline").forEach(function (V) {
var W = i(V, "PntList3D"), X = i(V, "PntList2D");
if (!W) { u.avisos.push("Linha de quebra \"" + (V.attrs.name || "?") + "\" só em 2D (sem cota): ignorada."); return; }
var Y = j(W.text).map(function ($) { return $ * z; }), Z = [];
for (var _ = 0; _ + 2 < Y.length; _ += 3) Z.push({ n: Y[_], e: Y[_ + 1], z: Y[_ + 2] });
if (Z.length < 2) return;
Z.forEach(function ($) { A.push($); });
P.quebras.push({ tipo: V.attrs.desc && l[V.attrs.desc] ? V.attrs.desc : (V.attrs.brkType === "wall" ? "meiofio" : "outra"), nome: V.attrs.name || "", pts: Z });
});
});
["Contours", "Boundaries", "PointFiles", "DataPoints", "Chain"].forEach(function (U) { if (h(T, U).length) u.avisos.push("Superfície \"" + P.nome + "\": <" + U + "> do SourceData não é lido."); });
});
D.push(P);
});
});
["Alignments", "Parcels", "PipeNetworks", "Roadways", "Survey", "PlanFeatures", "GradeModel", "Monuments"].forEach(function (N) { var O = h(v, N).length; if (O) u.avisos.push("<" + N + "> não é lido por esta versão (ficou de fora)."); });
var E = t.origem;
if (E === "auto" || E == null) {
var F = A.some(function (N) { return Math.abs(N.e) > 1e5 || Math.abs(N.n) > 1e5; });
if (A.length && (E === "auto" || F)) {
var G = Infinity, H = -Infinity, I = Infinity, J = -Infinity;
A.forEach(function (N) { if (N.e < G) G = N.e; if (N.e > H) H = N.e; if (N.n < I) I = N.n; if (N.n > J) J = N.n; });
E = { e: Math.round((G + H) / 2), n: Math.round((I + J) / 2) };
} else E = null;
}
u.origem = E ? { e: Number(E.e), n: Number(E.n) } : null;
var K = u.origem ? u.origem.e : 0, L = u.origem ? u.origem.n : 0;
function M(N) { return { x: N.e - K, z: -(N.n - L), y: N.z }; }
C.forEach(function (N) { var O = M(N.p); u.cgpoints.push({ nome: N.nome, codigo: N.codigo, desc: N.desc, x: O.x, z: O.z, y: O.y }); });
D.forEach(function (N) {
var O = N.pts.map(M), P = N.faces.map(function (Q) {
var R = O[Q[0]], S = O[Q[1]], T = O[Q[2]], U = (S.x - R.x) * (T.z - R.z) - (S.z - R.z) * (T.x - R.x);
return U >= 0 ? Q : [Q[0], Q[2], Q[1]];
});
u.superficies.push({ nome: N.nome, desc: N.desc, pontos: O, faces: P, ocultas: N.ocultas, quebras: N.quebras.map(function (Q) { return { tipo: Q.tipo, nome: Q.nome, pts: Q.pts.map(M) }; }) });
});
if (!u.cgpoints.length && !u.superficies.length) { u.motivo = "O arquivo não tem CgPoints nem Surfaces que o motor leia."; return u; }
u.ok = true;
return u;
}
function n(s) {
var t = d();
if (!s || s.pontos.length < 3 || !s.faces.length) return { ok: false, motivo: "Superfície sem pontos ou sem faces.", P: [], T: [], avisos: [] };
var u = s.pontos.map(function (w) { return [w.x, w.z, w.y]; });
var v = t.montar(u, s.faces.map(function (w) { return w.slice(); }), [], true);
return v;
}
function o(s) {
var t = {}, u = [];
s.pontos.forEach(function (v) { var w = Math.round(v.x * 1000) + "|" + Math.round(v.z * 1000); if (t[w]) return; t[w] = 1; u.push({ x: v.x, z: v.z, y: v.y }); });
return { pontos: u, quebras: s.quebras.map(function (v, w) { return { id: "q" + (w + 1), tipo: v.tipo, pts: v.pts.map(function (x) { return { x: x.x, z: x.z, y: x.y }; }) }; }) };
}
function p(s) { var t = (Math.round(s * 1e6) / 1e6).toFixed(6); t = t.replace(/0+$/, "").replace(/\.$/, ""); return t === "-0" ? "0" : t; }
function q(s, t) {
t = t || {};
var u = t.origem ? Number(t.origem.e) : 0, v = t.origem ? Number(t.origem.n) : 0;
var w = t.data instanceof Date ? t.data : new Date();
function x(E) { return (E < 10 ? "0" : "") + E; }
var y = w.getFullYear() + "-" + x(w.getMonth() + 1) + "-" + x(w.getDate()), z = x(w.getHours()) + ":" + x(w.getMinutes()) + ":" + x(w.getSeconds());
function A(E, F, G) { return p(-F + v) + " " + p(E + u) + (c(G) ? " " + p(G) : ""); }
var B = [];
B.push("<?xml version=\"1.0\" encoding=\"UTF-8\"?>");
B.push("<LandXML xmlns=\"http://www.landxml.org/schema/LandXML-1.2\" version=\"1.2\" date=\"" + y + "\" time=\"" + z + "\" language=\"Portuguese\">");
B.push("  <Units><Metric areaUnit=\"squareMeter\" linearUnit=\"meter\" volumeUnit=\"cubicMeter\" temperatureUnit=\"celsius\" pressureUnit=\"HPA\"/></Units>");
if (t.projeto) B.push("  <Project name=\"" + f(t.projeto) + "\"/>");
B.push("  <Application name=\"" + f(t.aplicacao || "NativBIM Infra") + "\" desc=\"Superficies\"/>");
var C = b(t.cgpoints);
if (C.length) {
B.push("  <CgPoints>");
C.forEach(function (E, F) { B.push("    <CgPoint name=\"" + f(E.nome != null && E.nome !== "" ? E.nome : String(F + 1)) + "\"" + (E.codigo ? " code=\"" + f(E.codigo) + "\"" : "") + (E.desc ? " desc=\"" + f(E.desc) + "\"" : "") + ">" + A(E.x, E.z, E.y) + "</CgPoint>"); });
B.push("  </CgPoints>");
}
var D = b(s).filter(function (E) { return E && E.S && E.S.ok; });
if (D.length) {
B.push("  <Surfaces>");
D.forEach(function (E, F) {
var G = E.S;
B.push("    <Surface name=\"" + f(E.nome || ("Superficie " + (F + 1))) + "\"" + (E.desc ? " desc=\"" + f(E.desc) + "\"" : "") + ">");
var H = b(E.quebras).filter(function (I) { return b(I.pts).length >= 2 && I.tipo !== "diagonal"; });
if (H.length) {
B.push("      <SourceData>");
B.push("        <Breaklines>");
H.forEach(function (I, J) {
B.push("          <Breakline brkType=\"standard\" name=\"" + f(I.nome || I.id || ("quebra " + (J + 1))) + "\" desc=\"" + f(I.tipo || "outra") + "\"><PntList3D>" +
I.pts.map(function (K) { return A(K.x, K.z, K.y); }).join(" ") + "</PntList3D></Breakline>");
});
B.push("        </Breaklines>");
B.push("      </SourceData>");
}
B.push("      <Definition surfType=\"TIN\" area2DSurf=\"" + p(G.areaProjetada) + "\" area3DSurf=\"" + p(G.areaSuperficie) + "\" elevMax=\"" + p(G.zmax) + "\" elevMin=\"" + p(G.zmin) + "\">");
B.push("        <Pnts>");
G.P.forEach(function (I, J) { B.push("          <P id=\"" + (J + 1) + "\">" + A(I[0], I[1], I[2]) + "</P>"); });
B.push("        </Pnts>");
B.push("        <Faces>");
G.T.forEach(function (I) {
B.push("          <F>" + (I[0] + 1) + " " + (I[2] + 1) + " " + (I[1] + 1) + "</F>");
});
B.push("        </Faces>");
B.push("      </Definition>");
B.push("    </Surface>");
});
B.push("  </Surfaces>");
}
B.push("</LandXML>");
return B.join("\n") + "\n";
}
var r = { VERSAO: 1, ler: m, escrever: q, superficieDe: n, paraOp: o, parseXML: g, escapar: f };
a.InfLandXML = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
