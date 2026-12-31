/*RA:1a85fb03426cabc78ba05a60ce2804f4:12dd723779afc9efe6027300d56ad032*/
(function (a) {
"use strict";
var b = {
feixe: true,
tolLinha_m: 0.5
};
var c = "começar pelo vão contraventado e fechar módulo a módulo (prática de montagem; estabilidade provisória a cargo do montador — AISC 303-16, 7.10)";
function d(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function e(u) { return Array.isArray(u) ? u : []; }
function f(u) { return u == null ? "" : String(u); }
function g(u) { u = f(u).toLowerCase(); return u.normalize ? u.normalize("NFD").replace(/[̀-ͯ]/g, "") : u; }
function h(u, v) { v = v == null ? 0 : v; var w = (Math.round(d(u, 0) * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v), x = w.charAt(0) === "-"; if (x) w = w.slice(1); var y = w.split("."); return (x ? "-" : "") + y[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (y[1] ? "," + y[1] : ""); }
function i(u) { var v = {}, w; for (w in b) v[w] = b[w]; if (u) for (w in u) if (u[w] != null && u[w] !== "") v[w] = u[w]; return v; }
function j(u) {
var v = g(u);
if (/chumbador/.test(v)) return "chumbador";
if (/^(parafuso|porca|arruela|chapa|gusset|clip|tala|cobrejunta|enrijecedor|calco|cantoneira de liga|placa)/.test(v)) return "acessorio";
if (/tapamento|oitao|empena/.test(v) && /coluna|pilar|montante/.test(v)) return "outro";
if (/pilar|coluna|montante de portico/.test(v)) return "pilar";
if (/mao.francesa|escora/.test(v)) return "maofrancesa";
if (/contravent|diagonal/.test(v)) return "contravento";
if (/terca|travessa|tirante|corrente|longarina de fechamento|cantoneira de travamento|frechal/.test(v)) return "leve";
if (/viga|tesoura|trelica|banzo|caibro|cumeeira|consolo/.test(v)) return "viga";
return "outro";
}
var k = { pilar: 0, viga: 1, contravento: 2, leve: 3, maofrancesa: 4, outro: 5 };
function l(u) { return u ? { x: d(u.x, 0), y: d(u.y, 0), z: d(u.z, 0) } : null; }
function m(u) { return u && u.min && u.max && isFinite(+u.min.x) && isFinite(+u.max.z); }
function n(u) {
var v = null, w = 0, x = 0, y = 0, z = 0;
u.forEach(function (A) {
var B = A.geo; if (!m(B)) return;
if (!v) v = { min: l(B.min), max: l(B.max) };
["x", "y", "z"].forEach(function (E) { v.min[E] = Math.min(v.min[E], +B.min[E]); v.max[E] = Math.max(v.max[E], +B.max[E]); });
var C = B.cg ? l(B.cg) : { x: (+B.min.x + +B.max.x) / 2, y: (+B.min.y + +B.max.y) / 2, z: (+B.min.z + +B.max.z) / 2 }, D = Math.max(d(A.kg, 0), 1e-6);
x += C.x * D; y += C.y * D; z += C.z * D; w += D;
});
if (v) v.cg = { x: x / w, y: y / w, z: z / w };
return v;
}
function o(u, v) {
var w = 0;
["x", "y", "z"].forEach(function (x) { var y = Math.max(0, +u.min[x] - +v.max[x], +v.min[x] - +u.max[x]); w += y * y; });
return Math.sqrt(w);
}
function p(u, v) {
var w = u.slice().sort(function (y, z) { return y - z; }), x = [];
w.forEach(function (y) { var z = x[x.length - 1]; if (z && y - z.max <= v) { z.max = y; z.s += y; z.n++; } else x.push({ min: y, max: y, s: y, n: 1 }); });
return x.map(function (y) { return Math.round(y.s / y.n * 1000) / 1000; });
}
function q(u, v) {
var w = i(v), x = { ok: false, eixo: null, linhas: [], vaoContraventado: null, icamentos: [], etapas: [], fora: [], avisos: [], premissas: w, regraOrdem: c };
var y = e(u && u.unidades).filter(function (ja) { return ja && e(ja.uids).length; });
if (!y.length) { x.avisos.push("Nenhuma peça de aço no modelo: desenhe a estrutura (ou gere o galpão) antes do plano de montagem."); return x; }
var z = [], A = [];
y.forEach(function (ja) {
var ka = j(ja.papel);
if (ja.foraMotivo) { x.fora.push({ uids: ja.uids.slice(), nome: ja.nome || ja.papel, motivo: ja.foraMotivo }); return; }
if (ka === "chumbador") { x.fora.push({ uids: ja.uids.slice(), nome: ja.nome || ja.papel, motivo: "chumbador: concretado com a fundação, antes da montagem — não é içado" }); return; }
if (!(d(ja.kg, 0) > 0)) { x.fora.push({ uids: ja.uids.slice(), nome: ja.nome || ja.papel, motivo: "sem peso — informe o peso da peça (peso desconhecido não se iça, NR-18 18.10.1.29)" }); return; }
if (!m(ja.geo)) { x.fora.push({ uids: ja.uids.slice(), nome: ja.nome || ja.papel, motivo: "a peça não está no 3D aberto (sem posição para o gancho)" }); return; }
var la = { u: ja, c: ka, kg: d(ja.kg, 0), anexos: [] };
(ka === "acessorio" ? A : z).push(la);
});
if (!z.length) {
z = A.map(function (ja) { ja.c = "outro"; return ja; }); A = [];
}
A.forEach(function (ja) {
var ka = null, la = Infinity;
z.forEach(function (ma) {
var na = o(ja.u.geo, ma.u.geo);
if (na < la - 1e-9 || (Math.abs(na - la) <= 1e-9 && ka && ma.kg > ka.kg)) { la = na; ka = ma; }
});
ka.anexos.push(ja);
});
var B = z.filter(function (ja) { return ja.c === "pilar"; });
var C = function (ja) { var ka = ja.u.geo; return ka.cg ? l(ka.cg) : { x: (ka.min.x + ka.max.x) / 2, y: (ka.min.y + ka.max.y) / 2, z: (ka.min.z + ka.max.z) / 2 }; };
var D = null, E = [];
if (B.length >= 2) {
var F = p(B.map(function (ja) { return C(ja).x; }), w.tolLinha_m), G = p(B.map(function (ja) { return C(ja).y; }), w.tolLinha_m);
var H = F[F.length - 1] - F[0], I = G[G.length - 1] - G[0];
D = F.length > G.length ? "x" : G.length > F.length ? "y" : (I > H + 1e-6 ? "y" : "x");
E = D === "x" ? F : G;
}
var J = D === "x" ? "y" : "x";
x.eixo = D; x.linhas = E;
if (!D) x.avisos.push(B.length ? "Um pilar só: sem linhas de montagem — a ordem é pilar, vigas, contraventos, peças leves." : "Sem pilar na estrutura: a ordem é vigas, contraventos e peças leves, de baixo para cima.");
function K(ja) {
if (!E.length) return { linha: null, vao: 0 };
var ka = C(ja)[D];
for (var la = 0; la < E.length; la++) if (Math.abs(ka - E[la]) <= w.tolLinha_m) return { linha: la, vao: null };
if (E.length < 2) return { linha: 0, vao: null };
if (ka < E[0]) return { linha: null, vao: 0 };
for (var ma = 0; ma < E.length - 1; ma++) if (ka > E[ma] && ka < E[ma + 1]) return { linha: null, vao: ma };
return { linha: null, vao: E.length - 2 };
}
z.forEach(function (ja) {
var ka = K(ja); ja.linha = ka.linha; ja.vao = ka.vao;
if (ja.linha != null && (ja.c === "contravento" || ja.c === "leve" || ja.c === "maofrancesa") && E.length >= 2) {
ja.vao = Math.min(ja.linha, E.length - 2); ja.linha = null;
}
});
var L = Math.max(1, E.length - 1);
var M = []; for (var N = 0; N < L; N++) M.push(0);
var O = function (ja) { var ka = ja.u.geo, la = ka.max.z - ka.min.z, ma = Math.max(ka.max.x - ka.min.x, ka.max.y - ka.min.y); return ja.c === "contravento" && (/parede|fachada|vertical|lateral/.test(g(ja.u.papel)) || la > 0.5 * ma); };
var P = z.some(O);
z.forEach(function (ja) { if (ja.c === "contravento" && ja.vao != null && (!P || O(ja))) M[ja.vao]++; });
var Q = 0; for (var R = 1; R < L; R++) if (M[R] > M[Q]) Q = R;
x.vaoContraventado = E.length >= 2 ? Q : null;
if (!z.some(function (ja) { return ja.c === "contravento"; }) && E.length >= 2)
x.avisos.push("A estrutura não tem contravento desenhado: o 1º módulo (linhas 1 e 2) precisa de contraventamento PROVISÓRIO (cabos ou escoras) antes de soltar o gancho — a estabilidade durante a montagem é do montador.");
else if (E.length >= 2 && M[Q] > 0)
x.avisos.push("Começa pelo vão contraventado (entre as linhas " + (Q + 1) + " e " + (Q + 2) + ", " + String(D).toUpperCase() + " = " + h(E[Q], 2) + " a " + h(E[Q + 1], 2) + " m): a estrutura fica estável no 1º módulo e as próximas linhas se apoiam nele.");
var S = [];
if (E.length >= 2) {
S.push({ linha: Q, vao: null }); S.push({ linha: Q + 1, vao: Q });
var T = (E.length - 1 - (Q + 1)) >= Q ? [1, -1] : [-1, 1];
T.forEach(function (ja) {
if (ja > 0) for (var ka = Q + 2; ka < E.length; ka++) S.push({ linha: ka, vao: ka - 1 });
else for (var la = Q - 1; la >= 0; la--) S.push({ linha: la, vao: la });
});
} else S.push({ linha: E.length ? 0 : null, vao: 0 });
function U(ja) {
return ja.sort(function (ka, la) {
var ma = C(ka), na = C(la);
return (k[ka.c] - k[la.c]) || (ka.u.geo.min.z - la.u.geo.min.z) || ((J ? ma[J] - na[J] : 0)) || ((D ? ma[D] - na[D] : 0)) || (f(ka.u.id) < f(la.u.id) ? -1 : 1);
});
}
function V(ja) {
if (!J) return 0;
var ka = Infinity, la = -Infinity;
z.forEach(function (oa) { var pa = C(oa)[J]; if (pa < ka) ka = pa; if (pa > la) la = pa; });
var ma = (ka + la) / 2, na = C(ja)[J];
return Math.abs(na - ma) < 1e-6 ? 0 : (na < ma ? -1 : 1);
}
function W(ja) {
var ka = [], la = {};
U(ja).forEach(function (ma) {
if (w.feixe && (ma.c === "leve" || ma.c === "contravento")) {
var na = ma.c + "|" + g(ma.u.papel) + "|" + V(ma);
if (!la[na]) { la[na] = { tipo: ma.c, membros: [], papel: ma.u.papel, lado: V(ma) }; ka.push(la[na]); }
la[na].membros.push(ma);
} else ka.push({ tipo: ma.c, membros: [ma], papel: ma.u.papel });
});
return ka;
}
var X = 0, Y = 0, Z = {};
function _(ja, ka) {
if (!ja.length) return;
X++;
var la = { n: X, nome: ka, icamentos: [] };
W(ja).forEach(function (ma) {
var na = [], oa = [], pa = 0, qa = [], ra = [];
ma.membros.forEach(function (va) {
Z[va.u.id] = 1;
[va].concat(va.anexos).forEach(function (wa) {
wa.u.uids.forEach(function (xa) { if (na.indexOf(xa) < 0) na.push(xa); });
pa += wa.kg; ra.push({ geo: wa.u.geo, kg: wa.kg });
if (qa.indexOf(wa.u.papel) < 0) qa.push(wa.u.papel);
});
oa.push(va.u.nome || va.u.papel);
});
Y++;
var sa = ma.membros.length === 1 ? (ma.membros[0].u.nome || ma.membros[0].u.papel)
: (ma.tipo === "leve" ? "Feixe de " + g(ma.papel).replace(/^\w/, function (va) { return va.toUpperCase(); }) + "s" : "Contraventos — " + f(ma.papel)) + " (" + ma.membros.length + ")";
var ta = "montagem:" + na.slice().sort()[0] + ":" + na.length;
var ua = { chave: ta, ordem: Y, etapa: X, etapaNome: ka, nome: Y + ". " + sa, tipo: ma.tipo, uids: na, kg: Math.round(pa * 100) / 100, papeis: qa, pecas: oa, n: ma.membros.length, geo: n(ra) };
la.icamentos.push(ua); x.icamentos.push(ua);
});
x.etapas.push(la);
}
var $ = O;
function aa(ja) { return z.filter(function (ka) { return ka.vao === ja && ka.linha == null && !Z[ka.u.id]; }); }
var ba = function (ja) { return String(D || "").toUpperCase() + " = " + h(E[ja], 2) + " m"; };
var ca = function (ja) { return (ja + 1) + " (" + ba(ja) + ")"; };
var da = function (ja) { return "vão entre as linhas " + ca(ja) + " e " + ca(ja + 1); };
if (E.length >= 2) {
var ea = S[0].linha, fa = S[1].linha;
_(z.filter(function (ja) { return (ja.linha === ea || ja.linha === fa) && ja.c === "pilar"; }), "Módulo inicial — pilares das linhas " + ca(ea) + " e " + ca(fa));
_(aa(Q).filter($), "Módulo inicial — contraventos verticais do " + da(Q));
_(z.filter(function (ja) { return (ja.linha === ea || ja.linha === fa) && !Z[ja.u.id]; }), "Módulo inicial — vigas das linhas " + ca(ea) + " e " + ca(fa));
_(aa(Q), "Módulo inicial — " + da(Q) + " (vigas do vão, contraventos da cobertura e peças leves)");
S.slice(2).forEach(function (ja) {
_(z.filter(function (ka) { return ka.linha === ja.linha && ka.c === "pilar" && !Z[ka.u.id]; }), "pilares da linha " + ca(ja.linha));
_(aa(ja.vao).filter($), "contraventos verticais do " + da(ja.vao));
_(z.filter(function (ka) { return ka.linha === ja.linha && !Z[ka.u.id]; }), "vigas da linha " + ca(ja.linha));
_(aa(ja.vao), da(ja.vao) + " (vigas do vão, contraventos e peças leves)");
});
}
var ga = z.filter(function (ja) { return !Z[ja.u.id]; });
if (ga.length) {
var ha = {}; ga.forEach(function (ja) { (ha[ja.c] = ha[ja.c] || []).push(ja); });
["pilar", "viga", "contravento", "leve", "maofrancesa", "outro"].forEach(function (ja) { if (ha[ja]) _(ha[ja], { pilar: "pilares", viga: "vigas", contravento: "contraventos", leve: "peças leves", maofrancesa: "mãos-francesas e escoras", outro: "demais peças" }[ja]); });
}
var ia = 0; x.icamentos.forEach(function (ja) { ia += ja.kg; });
x.kg = Math.round(ia * 100) / 100;
x.ok = x.icamentos.length > 0;
if (x.fora.length) x.avisos.push(x.fora.length + " peça(s) fora do plano (" + x.fora.map(function (ja) { return ja.motivo.split(":")[0]; }).filter(function (ja, ka, la) { return la.indexOf(ja) === ka; }).join("; ") + ").");
return x;
}
function r(u, v, w, x) {
var y = {}; e(u && u.caixas).forEach(function (H) { if (H && H.id != null) y[String(H.id)] = H; });
var z = v && v.numerar ? v.numerar(u) : null, A = [];
if (!z) return A;
var B = function (H) { var I = y[String(H)]; if (!I) return 0; return x ? d(x(I), 0) : d(I.massa, 0); };
var C = function (H) { var I = y[String(H)]; return I ? (I.metal ? f(I.metal.papel) : (I.tipo === "pilar" ? "Pilar" : I.tipo === "viga" ? "Viga" : f(I.tipo))) : ""; };
var D = function (H) { var I = y[String(H)]; return I ? (I.metal && I.metal.nome) || C(H) + " " + H : String(H); };
var E = [];
e(z.conjuntos).forEach(function (H) {
e(H.conjuntos).forEach(function (I) {
var J = e(I.ids).map(String), K = 0, L = 0; J.forEach(function (M) { var N = B(M); K += N; if (!(N > 0)) L++; });
if (L) K = 0;
A.push({ id: String(I.principal), uids: J.map(function (M) { return "edit:" + M; }), nome: D(I.principal) + (J.length > 1 ? " + " + (J.length - 1) + " soldada(s)" : ""), papel: C(I.principal), kg: K, marca: H.marca });
J.forEach(function (M) { E.push("edit:" + M); });
});
});
e(z.parafusos).forEach(function (H) {
A.push({ id: String(H.id), uids: ["edit:" + H.id], nome: D(H.id), papel: f(H.papel) || "Parafuso", kg: B(H.id) });
E.push("edit:" + H.id);
});
var F = {}; E.forEach(function (H) { F[H] = 1; });
e(u && u.caixas).forEach(function (H) {
if (!H || H.tipo !== "metal" || F["edit:" + H.id]) return;
if (H.andaime) return;
var I = /telha|rufo|cumeeira|calha|fechamento|tapamento|cobertura de/.test(g(C(H.id))) && !/viga|terca|travessa|pilar/.test(g(C(H.id)));
A.push({ id: String(H.id), uids: ["edit:" + H.id], nome: D(H.id), papel: C(H.id), kg: B(H.id),
foraMotivo: I ? "fechamento (telha, rufo, cumeeira): não é peça da estrutura — sobe com a montagem do fechamento, à parte" : "a fabricação não reconhece esta peça (fora da numeração e do orçamento por peso) — confira o perfil" });
});
var G = w ? (w(E) || {}) : {};
A.forEach(function (H) {
var I = H.uids.map(function (J) { var K = J.replace(/^edit:/, ""); return { geo: G[J], kg: Math.max(B(K), 1e-6) }; }).filter(function (J) { return m(J.geo); });
H.geo = I.length ? n(I) : null;
});
return A;
}
function s(u) {
if (!u || !u.ok) return u && u.avisos && u.avisos[0] ? u.avisos[0] : "Sem plano de montagem.";
return u.icamentos.length + " içamento(s) em " + u.etapas.length + " etapa(s), " + h(u.kg, 0) + " kg" + (u.linhas.length >= 2 ? " — " + u.linhas.length + " linhas de montagem ao longo de " + u.eixo.toUpperCase() : "");
}
var t = { VERSAO: 1, PREMISSAS: b, FONTE_ORDEM: c, classe: j, planejar: q, unidadesDoEstado: r, resumo: s, _filas: p, _distCaixas: o };
a.MetalMontagem = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
