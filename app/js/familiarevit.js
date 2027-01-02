/*RA:41b82655e7dc5d0f64ce891985f69840:cd03eaf81753bc7b034ec6beec5a0121*/
(function (a) {
"use strict";
var b = "RA-Familia-Fonte", c = 1;
var d = {
porta: "OST_Doors", janela: "OST_Windows", pilar: "OST_StructuralColumns", viga: "OST_StructuralFraming",
mobiliario: "OST_Furniture", equipamento: "OST_MechanicalEquipment", loucas: "OST_PlumbingFixtures",
estrutural: "OST_StructuralFraming", generico: "OST_GenericModel", parede: "OST_GenericModel", laje: "OST_GenericModel", piso: "OST_GenericModel",
acessorio_tubo: "OST_PipeAccessory", dispositivo_eletrico: "OST_ElectricalFixtures", luminaria: "OST_LightingFixtures", equipamento_eletrico: "OST_ElectricalEquipment"
};
var e = { OST_Doors: "porta", OST_Windows: "janela", OST_StructuralColumns: "pilar", OST_Columns: "pilar", OST_StructuralFraming: "viga",
OST_Furniture: "mobiliario", OST_MechanicalEquipment: "equipamento", OST_PlumbingEquipment: "equipamento", OST_PlumbingFixtures: "loucas",
OST_StructConnections: "estrutural", OST_GenericModel: "generico",
OST_PipeAccessory: "acessorio_tubo", OST_ElectricalFixtures: "dispositivo_eletrico", OST_LightingFixtures: "luminaria", OST_ElectricalEquipment: "equipamento_eletrico" };
var f = { comprimento: "Length", area: "Area", volume: "Volume", angulo: "Angle", numero: "Number", inteiro: "Integer", simnao: "YesNo", texto: "Text", material: "Material" };
var g = { comprimento: "m", area: "m2", volume: "m3", angulo: "graus" };
var h = { madeira: [184, 138, 90], "alumínio": [201, 206, 214], aluminio: [201, 206, 214], vidro: [159, 211, 240], concreto: [169, 176, 184],
granito: [74, 74, 74], inox: [208, 212, 216], "louça branca": [244, 244, 242], "mdf branco": [241, 241, 239], "polietileno azul": [37, 60, 108],
metal: [138, 143, 150], "aço": [138, 143, 150] };
var i = ["prisma", "cilindro", "anel", "revolucao", "curva"];
function j(R) { return R == null ? "" : String(R); }
function k(R) { return Array.isArray(R) ? R : []; }
function l(R) { return typeof R === "number" && isFinite(R); }
function m(R) { return Math.round(R * 10) / 10; }
function n(R) { return Math.round(R * 1e6) / 1e6; }
function o(R) { return Array.isArray(R) && R.length === 3 && R.every(l); }
function p(R) { return Math.sqrt(R[0] * R[0] + R[1] * R[1] + R[2] * R[2]); }
function q(R) { var S = p(R); return S > 1e-12 ? [R[0] / S, R[1] / S, R[2] / S] : [0, 0, 0]; }
function r(R, S) { return [R[1] * S[2] - R[2] * S[1], R[2] * S[0] - R[0] * S[2], R[0] * S[1] - R[1] * S[0]]; }
function s(R, S, T) { T = T == null ? 1 : T; return [R[0] + S[0] * T, R[1] + S[1] * T, R[2] + S[2] * T]; }
function t(R, S, T) { return Math.abs(R - S) <= (T || 1e-6); }
function u(R) { return j(R).toLowerCase().normalize ? j(R).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) : j(R).toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
function v(R, S, T) { return [m(R * 1000), m(-T * 1000), m(S * 1000)]; }
function w(R) { var S = R * Math.PI / 180; return [n(Math.cos(S)), n(Math.sin(S)), 0]; }
function x(R) { var S = R * Math.PI / 180; return [n(-Math.sin(S)), n(Math.cos(S)), 0]; }
function y(R, S) {
var T = /^#?([0-9a-f]{6})$/i.exec(j(S));
if (T) { var U = parseInt(T[1], 16); return [(U >> 16) & 255, (U >> 8) & 255, U & 255]; }
var V = j(R).toLowerCase().trim();
if (h[V]) return h[V].slice();
for (var W in h) if (h.hasOwnProperty(W) && V.indexOf(W) >= 0) return h[W].slice();
return [200, 204, 210];
}
function z(R) {
var S = j(R).toLowerCase();
if (/inox|alum|a[cç]o|metal|ferro|cobre|lat[aã]o/.test(S)) return "Metal";
if (/vidro/.test(S)) return "Vidro";
if (/madeira|mdf|tatajuba|pinus|eucalipto|osb|compensado/.test(S)) return "Madeira";
if (/concreto|cimento|argamassa/.test(S)) return "Concreto";
if (/lou[cç]a|cer[aâ]mic|porcelanato/.test(S)) return "Cerâmica";
if (/granito|m[aá]rmore|pedra/.test(S)) return "Pedra";
if (/pvc|polietileno|pl[aá]stic|poliamida|epdm|borracha|ppr/.test(S)) return "Plástico";
return "Genérico";
}
function A(R, S) {
var T = j(R.material) || "Genérico", U = { id: j(R.id) || ("s" + (S + 1)), mat: T, grupo: "corpo", nome: j(R.nome) || ("Sólido " + (S + 1)) };
var V = l(R.rot) ? R.rot : 0, W;
if (R.forma === "caixa") {
W = { tipo: "prisma", origem: v(R.x, R.y, R.z), u: w(V), v: x(V),
poly: [[m(-R.dx * 500), m(-R.dz * 500)], [m(R.dx * 500), m(-R.dz * 500)], [m(R.dx * 500), m(R.dz * 500)], [m(-R.dx * 500), m(R.dz * 500)]],
e0: 0, e1: m(R.dy * 1000) };
} else if (R.forma === "malha" && R.origemForma === "revolucao") {
var X = 0, Y = Infinity, Z = -Infinity;
for (var _ = 0; _ + 2 < R.v.length; _ += 3) { X = Math.max(X, Math.sqrt(R.v[_] * R.v[_] + R.v[_ + 2] * R.v[_ + 2])); Y = Math.min(Y, R.v[_ + 1]); Z = Math.max(Z, R.v[_ + 1]); }
W = { tipo: "cilindro", base: v(R.x, R.y + Y, R.z), eixo: [0, 0, 1], raio: m(X * 1000), comp: m((Z - Y) * 1000) };
} else if (R.forma === "malha" && (R.origemForma === "gerada" || R.origemForma === "piscina" || R.origemForma === "agua")) {
var $ = [Infinity, Infinity, Infinity], aa = [-Infinity, -Infinity, -Infinity];
for (var ba = 0; ba + 2 < R.v.length; ba += 3) for (var ca = 0; ca < 3; ca++) { $[ca] = Math.min($[ca], R.v[ba + ca]); aa[ca] = Math.max(aa[ca], R.v[ba + ca]); }
if (aa[1] - $[1] < 0.001) $[1] = aa[1] - 0.001;
var da = R.x + ($[0] + aa[0]) / 2, ea = R.z + ($[2] + aa[2]) / 2, fa = (aa[0] - $[0]) * 500, ga = (aa[2] - $[2]) * 500;
W = { tipo: "prisma", origem: v(da, R.y + $[1], ea), u: w(0), v: x(0), poly: [[m(-fa), m(-ga)], [m(fa), m(-ga)], [m(fa), m(ga)], [m(-fa), m(ga)]], e0: 0, e1: m((aa[1] - $[1]) * 1000) };
} else if (R.forma === "cilindro") {
var ha = R.eixo === "x" ? [1, 0, 0] : (R.eixo === "z" ? [0, -1, 0] : [0, 0, 1]);
W = { tipo: "cilindro", base: v(R.x, R.y, R.z), eixo: ha, raio: m(R.raio * 1000), comp: m(R.altura * 1000) };
} else {
var ia = k(R.contorno);
if (R.plano === "frente") {
W = { tipo: "prisma", origem: v(R.x, R.y, R.z), u: w(V), v: [0, 0, 1], poly: ia.map(function (ja) { return [m(ja[0] * 1000), m(ja[1] * 1000)]; }), e0: 0, e1: m(R.altura * 1000) };
} else {
W = { tipo: "prisma", origem: v(R.x, R.y, R.z), u: w(V), v: x(V), poly: ia.map(function (ja) { return [m(ja[0] * 1000), m(-ja[1] * 1000)]; }), e0: 0, e1: m(R.altura * 1000) };
}
}
Object.keys(W).forEach(function (ja) { U[ja] = W[ja]; });
return U;
}
function B(R, S) {
if (Array.isArray(R)) { if (S === "quadra" || S === "espelha") return R; return R.map(function (U) { return B(U, S); }); }
if (R && typeof R === "object") { if (S === "escala") return R; var T = {}; Object.keys(R).forEach(function (U) { T[U] = B(R[U], U); }); return T; }
return typeof R === "number" && !/^(rot|giroX|giroZ|giro|n|inclina|semente|segmentos|ex|ez|escala|afina|pregas|sentido|abre|pontos|nx|kFrente|kTras)$/.test(S) ? n(R * 1000) : R;
}
function C(R, S) {
var T = R.receita, U = j(R.material) || "Genérico", V = null, W = T.op === "vistas" ? T : B(T, "");
function X(Y) { return [n(Y[0]), n(-Y[2]), n(Y[1])]; }
return k(R.copias).map(function (Y, Z) {
var _ = { id: j(R.id) + (Z ? "_" + (Z + 1) : ""), mat: U, grupo: "corpo", nome: j(R.nome) || j(R.id) }, $ = null, aa = X(Y[1]), ba = X(Y[0]), ca = v(Y[3][0], Y[3][1], Y[3][2]), da = r(aa, ba), ea = X(Y[2]), fa = da[0] * ea[0] + da[1] * ea[1] + da[2] * ea[2];
if (T.op === "extrusao" && !T.borda && !T.bordaBaixo) {
var ga = a.FamiliaForma || (typeof require === "function" ? require("./familiaforma.js") : null);
var ha = function (ya, za, Aa) { return ga.perfil(ya, 0).map(function (Ba) { return [m((Ba[0] + (za || 0)) * 1000), m((Ba[1] + (Aa || 0)) * fa * 1000)]; }); };
$ = { tipo: "prisma", origem: ca, u: ba, v: da, poly: ha(T.perfil), e0: 0, e1: m(T.altura * 1000) };
if (T.abaulado && aa[2] > 0.99999) {
var ia = R.v.length / R.copias.length, ja = Infinity, ka = -Infinity, la;
for (la = ia * Z + 1; la < ia * (Z + 1); la += 3) { ja = Math.min(ja, R.v[la]); ka = Math.max(ka, R.v[la]); }
$.e0 = m((ja - Y[3][1]) * 1000); $.e1 = m((ka - Y[3][1]) * 1000); $.simplificada = true; $.receita = W;
}
if (k(T.furos).length) { $.furos = T.furos.map(function (ya) { return ha(ya, ya.x, ya.z); }); $.receita = W; }
} else if (T.op === "revolucao" && !T.caminho && !T.gomos && !T.trama && Math.abs(aa[2]) > 0.99999 && Math.abs((T.ex == null ? 1 : T.ex) - (T.ez == null ? 1 : T.ez)) < 1e-9 && T.fechar !== "perfil") {
var ma = (T.ex == null ? 1 : T.ex) * 1000, na = T.perfil.map(function (ya) { return [m(ya[0] * ma), m((Y[3][1] + ya[1] * (aa[2] > 0 ? 1 : -1)) * 1000)]; });
if (na[0][0] > 0) na.unshift([0, na[0][1]]); if (na[na.length - 1][0] > 0) na.push([0, na[na.length - 1][1]]);
var oa = 0, pa; for (pa = 0; pa < na.length; pa++) { var qa = na[(pa + 1) % na.length]; oa += na[pa][0] * qa[1] - qa[0] * na[pa][1]; } if (oa < 0) na.reverse();
$ = { tipo: "revolucao", centro: [ca[0], ca[1]], perfil: na };
} else {
var ra = R.v.length / R.copias.length, sa = [Infinity, Infinity, Infinity], ta = [-Infinity, -Infinity, -Infinity], ua, va;
for (ua = ra * Z; ua < ra * (Z + 1); ua += 3) for (va = 0; va < 3; va++) { sa[va] = Math.min(sa[va], R.v[ua + va]); ta[va] = Math.max(ta[va], R.v[ua + va]); }
var wa = (ta[0] - sa[0]) * 500, xa = (ta[2] - sa[2]) * 500;
$ = { tipo: "prisma", origem: v((sa[0] + ta[0]) / 2, sa[1], (sa[2] + ta[2]) / 2), u: [1, 0, 0], v: [0, 1, 0], poly: [[m(-wa), m(-xa)], [m(wa), m(-xa)], [m(wa), m(xa)], [m(-wa), m(xa)]], e0: 0, e1: Math.max(0.1, m((ta[1] - sa[1]) * 1000)), simplificada: true,
receita: W, quadro: { origem: ca, x: ba, cima: aa, fora: ea } };
}
Object.keys($).forEach(function (ya) { _[ya] = $[ya]; }); return _;
});
}
function D(R) {
var S = { x: [Infinity, -Infinity], y: [Infinity, -Infinity], z: [Infinity, -Infinity] };
function T(U) { ["x", "y", "z"].forEach(function (V, W) { if (U[W] < S[V][0]) S[V][0] = U[W]; if (U[W] > S[V][1]) S[V][1] = U[W]; }); }
R.forEach(function (U) {
if (U.tipo === "prisma") {
var V = r(q(U.u), q(U.v));
U.poly.forEach(function ($) {
var aa = s(s(U.origem, q(U.u), $[0]), q(U.v), $[1]);
T(s(aa, V, U.e0)); T(s(aa, V, U.e1));
});
} else if (U.tipo === "revolucao") {
var W = 0; U.perfil.forEach(function ($) { W = Math.max(W, $[0]); }); U.perfil.forEach(function ($) { T([U.centro[0] - W, U.centro[1] - W, $[1]]); T([U.centro[0] + W, U.centro[1] + W, $[1]]); });
} else if (U.tipo === "cilindro" || U.tipo === "anel") {
var X = q(U.eixo), Y = Math.abs(X[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0], Z = q(r(X, Y)), _ = r(X, Z);
[U.base, s(U.base, X, U.comp)].forEach(function ($) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (aa) { T(s(s($, Z, aa[0] * U.raio), _, aa[1] * U.raio)); }); });
}
});
if (S.x[0] === Infinity) return null;
return { x: [m(S.x[0]), m(S.x[1])], y: [m(S.y[0]), m(S.y[1])], z: [m(S.z[0]), m(S.z[1])] };
}
function E(R, S) {
if (R == null || R === "") return { ok: true, texto: "" };
var T;
try { T = S.analisar(String(R)); } catch (Y) { return { ok: false, texto: "", motivo: Y.message }; }
var U = null;
function V(Y) { var Z = String(Math.round(Y * 1e9) / 1e9); return Z; }
function W(Y) {
switch (Y.k) {
case "num": return V(Y.v);
case "ref": return Y.nome;
case "neg": return "-(" + W(Y.a) + ")";
case "nao": return "not(" + W(Y.a) + ")";
case "e": return "and(" + W(Y.a) + ", " + W(Y.b) + ")";
case "ou": return "or(" + W(Y.a) + ", " + W(Y.b) + ")";
case "cmp":
if (Y.op === "<=") return "not(" + W(Y.a) + " > " + W(Y.b) + ")";
if (Y.op === ">=") return "not(" + W(Y.a) + " < " + W(Y.b) + ")";
if (Y.op === "<>") return "not(" + W(Y.a) + " = " + W(Y.b) + ")";
return "(" + W(Y.a) + " " + Y.op + " " + W(Y.b) + ")";
case "bin": return "(" + W(Y.a) + " " + Y.op + " " + W(Y.b) + ")";
case "fn": {
var Z = Y.args.map(W);
switch (Y.f) {
case "se": return "if(" + Z[0] + ", " + Z[1] + ", " + Z[2] + ")";
case "min": return Z.reduce(function (_, $) { return "if(" + _ + " < " + $ + ", " + _ + ", " + $ + ")"; });
case "max": return Z.reduce(function (_, $) { return "if(" + _ + " > " + $ + ", " + _ + ", " + $ + ")"; });
case "arred": return Z.length > 1 ? "(round(" + Z[0] + " * 10 ^ " + Z[1] + ") / 10 ^ " + Z[1] + ")" : "round(" + Z[0] + ")";
case "raiz": return "sqrt(" + Z[0] + ")"; case "abs": return "abs(" + Z[0] + ")";
case "teto": return "roundup(" + Z[0] + ")"; case "piso": return "rounddown(" + Z[0] + ")";
case "pi": return "pi()";
default: U = "função " + Y.f + "() precisa de parâmetro de ângulo no Revit — resolvida por tipo"; return "0";
}
}
}
U = "expressão desconhecida"; return "0";
}
var X = W(T);
return U ? { ok: false, texto: "", motivo: U } : { ok: true, texto: X };
}
function F(R) {
var S = JSON.parse(JSON.stringify(R || {}));
var T = function (U) { if (U && typeof U === "object") ["preco", "custo", "valor", "custoUnitario", "custoMO", "custoMAT", "custoEQ"].forEach(function (V) { delete U[V]; }); };
T(S.quantitativo); k(S.tipos).forEach(T); k(S.servicos).forEach(T);
delete S._origem;
return S;
}
function G(R, S) {
S = S || {};
var T = S.Familia || a.Familia;
if (!T) return { ok: false, erros: ["sem o motor de família (js/familia.js)"] };
var U = T.validar(R);
if (!U.ok) return { ok: false, erros: U.erros };
var V = F(R), W = [], X = [], Y = {}, Z = {}, _ = [], $ = false, aa = false;
var ba = k(R.tipos).length ? k(R.tipos) : [{ id: "padrao", nome: "Padrão", valores: {} }];
ba.forEach(function (fa) {
var ga = T.avaliar(R, fa.id, {});
if (!ga.ok) { W.push("tipo \"" + fa.nome + "\": " + ga.erros.join("; ")); return; }
var ha = [].concat.apply([], ga.solidos.filter(function (ka) { return !ka.derivado; }).map(function (ka, la) { return ka.receita ? C(ka) : [A(ka, la)]; }));
if (ha.some(function (ka) { return ka.simplificada; })) aa = true;
if (ga.solidos.some(function (ka) { return ka.origemForma === "piscina"; })) $ = true;
ha.forEach(function (ka) { if (!Y[ka.mat]) Y[ka.mat] = { rgb: y(ka.mat, null), brilho: /vidro|inox|alum|metal/i.test(ka.mat) ? 70 : 30, classe: z(ka.mat), obs: "material da família OrçaPRO \"" + j(R.nome) + "\"" }; });
Z[fa.nome] = ha;
var ia = {}; Object.keys(ga.valores).forEach(function (ka) { var la = ga.valores[ka]; ia[ka] = typeof la === "number" ? n(la) : la; });
var ja = { nome: fa.nome, id: fa.id, valores: ia, quantidade: n(ga.quantitativo.quantidade), unidade: ga.quantitativo.unidade };
if (ga.abertura) ja.abertura_mm = { largura: m(ga.abertura.largura * 1000), altura: m(ga.abertura.altura * 1000), peitoril: m(ga.abertura.peitoril * 1000) };
if (ga.quantitativo.codigo) ja.codigoOrcamento = ga.quantitativo.codigo;
_.push(ja);
});
if (W.length) return { ok: false, erros: W };
if ($) X.push("no Revit a forma vai simplificada: cada parte vira o bloco que a envolve, nas medidas certas por fora (a cavidade da piscina não vai); a forma completa fica no OrçaPRO");
if (aa) X.push("parte das peças vai ao Revit como bloco nas medidas certas, com a receita da forma guardada no arquivo para o construtor da RA refazer a curva");
var ca = k(R.parametros).map(function (fa) {
var ga = { nome: fa.nome, tipoDado: fa.tipoDado || "numero", revit: f[fa.tipoDado] || "Number", escopo: fa.escopo === "instancia" ? "instancia" : "tipo", grupo: j(fa.grupo) };
if (g[fa.tipoDado]) ga.unidade = g[fa.tipoDado];
if (fa.formula) {
var ha = E(fa.formula, T);
ga.formula = String(fa.formula);
if (ha.ok) ga.formulaRevit = ha.texto; else { ga.formulaRevit = null; X.push("fórmula de \"" + fa.nome + "\" não traduzida para o Revit (" + ha.motivo + ") — o valor vai resolvido por tipo"); }
} else ga.valorPadrao = fa.valor;
return ga;
});
var da = Z[_[0].nome];
var ea = {
formato: b, versao: c,
_leia: "Fonte única da família para o pipeline RA do Revit (contrato do bombup230.json: materiais + primitivas em mm, Z para cima). Gerado pelo OrçaPRO (js/familiarevit.js). Sem preço.",
origem: { app: j(S.app) || "OrçaPRO", familiaId: j(R.id), geradoEm: S.agora || new Date().toISOString(),
sha256Familia: typeof S.sha256 === "function" ? S.sha256(JSON.stringify(V)) : "" },
nome: j(R.nome), categoria: d[R.categoria] || "OST_GenericModel", categoriaOrcaPRO: R.categoria || "generico",
hospedagem: R.hospedagem === "parede" ? "parede" : "livre",
spec: { Nome: j(R.nome), Descricao: j(R.descricao), Quantitativo: j((R.quantitativo || {}).descricao), Unidade: j((R.quantitativo || {}).unidade) || "un",
Fonte: "Família OrçaPRO " + j(R.id) },
tipos: _, parametros: ca, materiais: Y,
primitivas: da, primitivasPorTipo: Z, extremos_mm: D(da),
familiaOrcaPRO: V
};
return { ok: true, fonte: ea, avisos: X.concat(U.avisos || []) };
}
function H(R) {
var S = [];
if (!R || typeof R !== "object") return { ok: false, erros: ["não é um objeto JSON"] };
if (R.formato != null && R.formato !== b) S.push("formato \"" + R.formato + "\" não é " + b);
if (R.versao != null && !(R.versao >= 1 && R.versao <= c)) S.push("versão " + R.versao + " — este OrçaPRO lê até a " + c);
var T = R.materiais;
if (!T || typeof T !== "object" || Array.isArray(T) || !Object.keys(T).length) S.push("materiais: falta o dicionário { nome: { rgb, brilho, classe } }");
else Object.keys(T).forEach(function (W) {
var X = T[W] || {};
if (!(Array.isArray(X.rgb) && X.rgb.length === 3 && X.rgb.every(function (Y) { return l(Y) && Y >= 0 && Y <= 255; }))) S.push("material \"" + W + "\": rgb precisa de 3 números de 0 a 255");
if (!l(X.brilho)) S.push("material \"" + W + "\": brilho precisa ser número");
if (!j(X.classe)) S.push("material \"" + W + "\": falta a classe");
});
var U = R.primitivas, V = {};
if (!Array.isArray(U) || !U.length) { S.push("primitivas: lista vazia"); return { ok: false, erros: S }; }
U.forEach(function (W, X) {
var Y = "primitiva " + (W && W.id ? "\"" + W.id + "\"" : (X + 1));
if (!W || typeof W !== "object") { S.push(Y + ": vazia"); return; }
if (!j(W.id)) S.push(Y + ": falta o id"); else if (V[W.id]) S.push(Y + ": id repetido"); V[W.id] = 1;
if (i.indexOf(W.tipo) < 0) { S.push(Y + ": tipo \"" + j(W.tipo) + "\" fora do contrato (" + i.join(", ") + ")"); return; }
if (!T || !T[W.mat]) S.push(Y + ": material \"" + j(W.mat) + "\" não está em materiais");
if (!j(W.grupo)) S.push(Y + ": falta o grupo (subcategoria)");
if (W.tipo === "prisma") {
if (!o(W.origem) || !o(W.u) || !o(W.v)) S.push(Y + ": origem, u e v precisam de 3 números");
else if (p(W.u) < 1e-9 || p(W.v) < 1e-9 || Math.abs(q(W.u)[0] * q(W.v)[0] + q(W.u)[1] * q(W.v)[1] + q(W.u)[2] * q(W.v)[2]) > 1e-3) S.push(Y + ": u e v precisam ser perpendiculares e não nulos");
if (!Array.isArray(W.poly) || W.poly.length < 3 || !W.poly.every(function (Z) { return Array.isArray(Z) && Z.length === 2 && l(Z[0]) && l(Z[1]); })) S.push(Y + ": poly precisa de 3 pontos [a, b] ou mais");
if (!l(W.e0) || !l(W.e1) || !(W.e1 > W.e0)) S.push(Y + ": extrusão precisa de e0 < e1");
} else if (W.tipo === "cilindro" || W.tipo === "anel") {
if (!o(W.base) || !o(W.eixo) || p(W.eixo) < 1e-9) S.push(Y + ": base e eixo precisam de 3 números (eixo não nulo)");
if (!(l(W.raio) && W.raio > 0)) S.push(Y + ": raio precisa ser > 0");
if (!(l(W.comp) && W.comp !== 0)) S.push(Y + ": comp precisa ser número diferente de 0");
if (W.tipo === "anel" && !(l(W.raio_int) && W.raio_int > 0 && W.raio_int < W.raio)) S.push(Y + ": raio_int precisa ficar entre 0 e o raio");
} else if (W.tipo === "revolucao") {
if (!(Array.isArray(W.centro) && W.centro.length === 2 && W.centro.every(l))) S.push(Y + ": centro precisa de [cx, cy]");
if (!Array.isArray(W.perfil) || W.perfil.length < 3 || !W.perfil.every(function (Z) { return Array.isArray(Z) && Z.length === 2 && l(Z[0]) && Z[0] >= 0 && l(Z[1]); })) S.push(Y + ": perfil precisa de 3 pontos [r ≥ 0, z] ou mais");
} else if (W.tipo === "curva") {
if (!o(W.ini) || !o(W.dir) || !o(W.vira)) S.push(Y + ": ini, dir e vira precisam de 3 números");
if (!(l(W.rc) && W.rc > 0) || !(l(W.raio) && W.raio > 0) || !(l(W.ang) && W.ang > 0 && W.ang <= 180)) S.push(Y + ": rc, raio > 0 e ang de 0 a 180");
}
});
if (R.tipos != null && !(Array.isArray(R.tipos) && R.tipos.every(function (W) { return W && j(W.nome); }))) S.push("tipos: cada tipo precisa de nome");
if (/"(preco|custo)[A-Za-z_$]*"\s*:/i.test(JSON.stringify(R.tipos || [])) || (R.familiaOrcaPRO && /"(preco|custo)[A-Za-z_$]*"\s*:/i.test(JSON.stringify(R.familiaOrcaPRO)))) S.push("a fonte leva preço — família nunca leva preço");
return { ok: !S.length, erros: S };
}
function I(R) { return [R[0] / 1000, R[2] / 1000, -R[1] / 1000]; }
function J(R) { return String(Math.round(R * 10000) / 10000); }
function K(R) {
var S = q(R);
if (Math.abs(Math.abs(S[2]) - 1) < 1e-6) return "y";
if (Math.abs(Math.abs(S[0]) - 1) < 1e-6) return "x";
if (Math.abs(Math.abs(S[1]) - 1) < 1e-6) return "z";
return null;
}
function L(R, S, T, U) {
var V = [S[0] - R[0], S[1] - R[1], S[2] - R[2]], W = p(V), X = K(V);
if (!(W > 0.01) || !X) return null;
var Y = I(R), Z = I(S), _ = X === "x" ? 0 : (X === "y" ? 1 : 2);
var $ = Y[_] <= Z[_] ? Y : Z;
return { id: U.id, nome: U.nome, forma: "cilindro", eixo: X, x: J($[0]), y: J($[1]), z: J($[2]), raio: J(T / 1000), altura: J(W / 1000), material: U.material, cor: U.cor };
}
function M(R, S, T) {
var U = { id: j(R.id), nome: j(R.nome) || j(R.id), material: j(R.mat), cor: S };
var V = [];
if (R.tipo === "cilindro" || R.tipo === "anel") {
var W = L(R.base, s(R.base, q(R.eixo), R.comp), R.raio, U);
if (W) { V.push(W); if (R.tipo === "anel") T.push("\"" + U.nome + "\": anel virou cilindro cheio (o furo interno não tem forma no OrçaPRO)"); }
else T.push("\"" + U.nome + "\": cilindro com eixo inclinado ficou de fora");
} else if (R.tipo === "prisma") {
var X = q(R.u), Y = q(R.v), Z = r(X, Y), _ = R.poly;
var $ = function (Ja) { return Math.abs(Ja[2]) < 1e-6; };
if (Math.abs(Math.abs(Z[2]) - 1) < 1e-6) {
var aa = Math.atan2(X[1], X[0]) * 180 / Math.PI, ba = x(aa), ca = (Y[0] * ba[0] + Y[1] * ba[1]) > 0 ? 1 : -1;
var da = I(R.origem), ea = Z[2] > 0;
V.push({ id: U.id, nome: U.nome, forma: "extrusao", plano: "planta", x: J(da[0]), y: J(da[1] + (ea ? R.e0 : -R.e1) / 1000), z: J(da[2]), rot: J(aa),
altura: J((R.e1 - R.e0) / 1000), contorno: _.map(function (Ja) { return [J(Ja[0] / 1000), J(-ca * Ja[1] / 1000)]; }), material: U.material, cor: S });
} else if ($(Z) && (Math.abs(Math.abs(Y[2]) - 1) < 1e-6 || Math.abs(Math.abs(X[2]) - 1) < 1e-6)) {
var fa = Math.abs(Math.abs(X[2]) - 1) < 1e-6, ga = fa ? Y : X, ha = fa ? X[2] : Y[2];
var ia = Math.atan2(ga[1], ga[0]) * 180 / Math.PI, ja = [Math.sin(ia * Math.PI / 180), -Math.cos(ia * Math.PI / 180), 0];
var ka = (Z[0] * ja[0] + Z[1] * ja[1]) > 0;
var la = s(R.origem, Z, ka ? R.e0 : R.e1), ma = I(la);
V.push({ id: U.id, nome: U.nome, forma: "extrusao", plano: "frente", x: J(ma[0]), y: J(ma[1]), z: J(ma[2]), rot: J(ia), altura: J((R.e1 - R.e0) / 1000),
contorno: _.map(function (Ja) { var Ka = fa ? Ja[1] : Ja[0], La = fa ? Ja[0] : Ja[1]; return [J(Ka / 1000), J(ha * La / 1000)]; }), material: U.material, cor: S });
} else T.push("\"" + U.nome + "\": prisma em plano inclinado ficou de fora");
} else if (R.tipo === "revolucao") {
var na = [], oa = R.centro[0], pa = R.centro[1];
for (var qa = 0; qa + 1 < R.perfil.length; qa++) {
var ra = R.perfil[qa], sa = R.perfil[qa + 1];
if (!(sa[1] - ra[1] > 0.05)) continue;
var ta = Math.max(1, Math.ceil(Math.abs(sa[0] - ra[0]) / 25));
for (var ua = 0; ua < ta; ua++) {
var va = ra[1] + (sa[1] - ra[1]) * ua / ta, wa = ra[1] + (sa[1] - ra[1]) * (ua + 1) / ta;
var xa = ra[0] + (sa[0] - ra[0]) * ua / ta, ya = ra[0] + (sa[0] - ra[0]) * (ua + 1) / ta, za = Math.max(xa, ya);
var Aa = na[na.length - 1];
if (Aa && Math.abs(Aa.r0 - za) <= 2 && Math.abs(Aa.z1 - va) < 0.5) { Aa.z1 = wa; Aa.r = Math.max(Aa.r, za); } else if (za > 0.5) na.push({ r: za, r0: za, z0: va, z1: wa });
}
}
na.forEach(function (Ja, Ka) {
var La = L([oa, pa, Ja.z0], [oa, pa, Ja.z1], Ja.r, { id: U.id + "_" + (Ka + 1), nome: U.nome, material: U.material, cor: S });
if (La) V.push(La);
});
if (V.length) T.push("\"" + U.nome + "\": revolução aproximada por " + V.length + " cilindro(s) pelo contorno externo");
} else if (R.tipo === "curva") {
var Ba = q(R.dir), Ca = q(R.vira), Da = Math.tan(R.ang * Math.PI / 360) * R.rc;
var Ea = function (Ja, Ka) { var La = Math.cos(Ka), Ma = Math.sin(Ka); return [Ja[0] * La + Ca[0] * Ma, Ja[1] * La + Ca[1] * Ma, Ja[2] * La + Ca[2] * Ma]; };
var Fa = s(R.ini, Ba, Da), Ga = s(Fa, q(Ea(Ba, R.ang * Math.PI / 180)), Da);
var Ha = L(R.ini, Fa, R.raio, { id: U.id + "_1", nome: U.nome, material: U.material, cor: S }),
Ia = L(Fa, Ga, R.raio, { id: U.id + "_2", nome: U.nome, material: U.material, cor: S });
if (Ha && Ia) { V.push(Ha, Ia); T.push("\"" + U.nome + "\": curva aproximada por 2 trechos retos"); }
else T.push("\"" + U.nome + "\": curva fora dos eixos ficou de fora");
}
return V;
}
function N(R) { return "#" + R.map(function (S) { var T = Math.max(0, Math.min(255, Math.round(S))).toString(16); return T.length < 2 ? "0" + T : T; }).join(""); }
function O(R, S) {
S = S || {};
var T = S.Familia || a.Familia;
var U = H(R);
if (!U.ok) return { ok: false, erros: U.erros };
if (R.familiaOrcaPRO && typeof R.familiaOrcaPRO === "object") {
var V = JSON.parse(JSON.stringify(R.familiaOrcaPRO));
var W = T ? T.validar(V) : { ok: true, erros: [] };
return W.ok ? { ok: true, familia: V, avisos: [], semPerda: true } : { ok: false, erros: W.erros };
}
var X = [], Y = [], Z = k(S.grupos);
R.primitivas.forEach(function (ca) {
if (Z.length && Z.indexOf(ca.grupo) < 0) return;
var da = R.materiais[ca.mat] || {};
M(ca, N(da.rgb || [200, 204, 210]), X).forEach(function (ea, fa) { ea.id = j(ea.id) || ("s" + fa); Y.push(ea); });
});
var _ = {};
Y.forEach(function (ca, da) { if (_[ca.id]) ca.id = ca.id + "_" + da; _[ca.id] = 1; });
var $ = j(R.nome) || j(R.spec && (R.spec.Produto || R.spec.Modelo)) || "Família do Revit";
var aa = {
id: "fam-revit-" + (u($) || "sem-nome"), nome: $, categoria: e[R.categoria] || "equipamento", hospedagem: "livre",
descricao: "Trazida da fonte RA do Revit (geometria fixa" + (X.length ? ", aproximada — ver avisos" : "") + ").",
parametros: [], tipos: k(R.tipos).map(function (ca, da) { return { id: "t" + (da + 1), nome: j(ca.nome), valores: {} }; }),
solidos: Y, quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: $ }
};
if (!aa.tipos.length) aa.tipos = [{ id: "t1", nome: "Padrão", valores: {} }];
var ba = T ? T.validar(aa) : { ok: true, erros: [] };
if (!ba.ok) return { ok: false, erros: ba.erros };
return { ok: true, familia: aa, avisos: X, semPerda: false };
}
function P(R) {
var S = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity };
function T(V, W, X) { if (V < S.x0) S.x0 = V; if (V > S.x1) S.x1 = V; if (W < S.y0) S.y0 = W; if (W > S.y1) S.y1 = W; if (X < S.z0) S.z0 = X; if (X > S.z1) S.z1 = X; }
function U(V, W, X, Y) { var Z = (V.rot || 0) * Math.PI / 180, _ = Math.cos(Z), $ = Math.sin(Z); T(V.x + W * _ + Y * $, V.y + X, V.z - W * $ + Y * _); }
k(R).forEach(function (V) {
if (V.forma === "caixa") { [-1, 1].forEach(function (Y) { [0, 1].forEach(function (Z) { [-1, 1].forEach(function (_) { U(V, Y * V.dx / 2, Z * V.dy, _ * V.dz / 2); }); }); }); }
else if (V.forma === "cilindro") {
if (V.eixo === "x") { T(V.x, V.y - V.raio, V.z - V.raio); T(V.x + V.altura, V.y + V.raio, V.z + V.raio); }
else if (V.eixo === "z") { T(V.x - V.raio, V.y - V.raio, V.z); T(V.x + V.raio, V.y + V.raio, V.z + V.altura); }
else { T(V.x - V.raio, V.y, V.z - V.raio); T(V.x + V.raio, V.y + V.altura, V.z + V.raio); }
} else if (V.forma === "malha") {
var W = k(V.v); for (var X = 0; X + 2 < W.length; X += 3) U(V, W[X], W[X + 1], W[X + 2]);
} else k(V.contorno).forEach(function (Y) {
if (V.plano === "frente") { U(V, Y[0], Y[1], 0); U(V, Y[0], Y[1], V.altura); }
else { U(V, Y[0], 0, Y[1]); U(V, Y[0], V.altura, Y[1]); }
});
});
return S.x0 === Infinity ? null : S;
}
var Q = {
FORMATO: b, VERSAO: c, CAT_REVIT: d, PRIMITIVAS: i,
paraFonteRevit: G, deFonteRevit: O, conferirFonte: H, formulaRevit: E,
caixaExata: P, _ponto: v, _extremos: D
};
a.FamiliaRevit = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
