/*RA:d9eb64f03079de892c87f37639b9a150:fd4f271975d065b62adf6be541ea97d3*/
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
function j(P) { return P == null ? "" : String(P); }
function k(P) { return Array.isArray(P) ? P : []; }
function l(P) { return typeof P === "number" && isFinite(P); }
function m(P) { return Math.round(P * 10) / 10; }
function n(P) { return Math.round(P * 1e6) / 1e6; }
function o(P) { return Array.isArray(P) && P.length === 3 && P.every(l); }
function p(P) { return Math.sqrt(P[0] * P[0] + P[1] * P[1] + P[2] * P[2]); }
function q(P) { var Q = p(P); return Q > 1e-12 ? [P[0] / Q, P[1] / Q, P[2] / Q] : [0, 0, 0]; }
function r(P, Q) { return [P[1] * Q[2] - P[2] * Q[1], P[2] * Q[0] - P[0] * Q[2], P[0] * Q[1] - P[1] * Q[0]]; }
function s(P, Q, R) { R = R == null ? 1 : R; return [P[0] + Q[0] * R, P[1] + Q[1] * R, P[2] + Q[2] * R]; }
function t(P, Q, R) { return Math.abs(P - Q) <= (R || 1e-6); }
function u(P) { return j(P).toLowerCase().normalize ? j(P).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) : j(P).toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
function v(P, Q, R) { return [m(P * 1000), m(-R * 1000), m(Q * 1000)]; }
function w(P) { var Q = P * Math.PI / 180; return [n(Math.cos(Q)), n(Math.sin(Q)), 0]; }
function x(P) { var Q = P * Math.PI / 180; return [n(-Math.sin(Q)), n(Math.cos(Q)), 0]; }
function y(P, Q) {
var R = /^#?([0-9a-f]{6})$/i.exec(j(Q));
if (R) { var S = parseInt(R[1], 16); return [(S >> 16) & 255, (S >> 8) & 255, S & 255]; }
var T = j(P).toLowerCase().trim();
if (h[T]) return h[T].slice();
for (var U in h) if (h.hasOwnProperty(U) && T.indexOf(U) >= 0) return h[U].slice();
return [200, 204, 210];
}
function z(P) {
var Q = j(P).toLowerCase();
if (/inox|alum|a[cç]o|metal|ferro|cobre|lat[aã]o/.test(Q)) return "Metal";
if (/vidro/.test(Q)) return "Vidro";
if (/madeira|mdf|tatajuba|pinus|eucalipto|osb|compensado/.test(Q)) return "Madeira";
if (/concreto|cimento|argamassa/.test(Q)) return "Concreto";
if (/lou[cç]a|cer[aâ]mic|porcelanato/.test(Q)) return "Cerâmica";
if (/granito|m[aá]rmore|pedra/.test(Q)) return "Pedra";
if (/pvc|polietileno|pl[aá]stic|poliamida|epdm|borracha|ppr/.test(Q)) return "Plástico";
return "Genérico";
}
function A(P, Q) {
var R = j(P.material) || "Genérico", S = { id: j(P.id) || ("s" + (Q + 1)), mat: R, grupo: "corpo", nome: j(P.nome) || ("Sólido " + (Q + 1)) };
var T = l(P.rot) ? P.rot : 0, U;
if (P.forma === "caixa") {
U = { tipo: "prisma", origem: v(P.x, P.y, P.z), u: w(T), v: x(T),
poly: [[m(-P.dx * 500), m(-P.dz * 500)], [m(P.dx * 500), m(-P.dz * 500)], [m(P.dx * 500), m(P.dz * 500)], [m(-P.dx * 500), m(P.dz * 500)]],
e0: 0, e1: m(P.dy * 1000) };
} else if (P.forma === "malha" && P.origemForma === "revolucao") {
var V = 0, W = Infinity, X = -Infinity;
for (var Y = 0; Y + 2 < P.v.length; Y += 3) { V = Math.max(V, Math.sqrt(P.v[Y] * P.v[Y] + P.v[Y + 2] * P.v[Y + 2])); W = Math.min(W, P.v[Y + 1]); X = Math.max(X, P.v[Y + 1]); }
U = { tipo: "cilindro", base: v(P.x, P.y + W, P.z), eixo: [0, 0, 1], raio: m(V * 1000), comp: m((X - W) * 1000) };
} else if (P.forma === "malha" && (P.origemForma === "gerada" || P.origemForma === "piscina" || P.origemForma === "agua")) {
var Z = [Infinity, Infinity, Infinity], _ = [-Infinity, -Infinity, -Infinity];
for (var $ = 0; $ + 2 < P.v.length; $ += 3) for (var aa = 0; aa < 3; aa++) { Z[aa] = Math.min(Z[aa], P.v[$ + aa]); _[aa] = Math.max(_[aa], P.v[$ + aa]); }
if (_[1] - Z[1] < 0.001) Z[1] = _[1] - 0.001;
var ba = P.x + (Z[0] + _[0]) / 2, ca = P.z + (Z[2] + _[2]) / 2, da = (_[0] - Z[0]) * 500, ea = (_[2] - Z[2]) * 500;
U = { tipo: "prisma", origem: v(ba, P.y + Z[1], ca), u: w(0), v: x(0), poly: [[m(-da), m(-ea)], [m(da), m(-ea)], [m(da), m(ea)], [m(-da), m(ea)]], e0: 0, e1: m((_[1] - Z[1]) * 1000) };
} else if (P.forma === "cilindro") {
var fa = P.eixo === "x" ? [1, 0, 0] : (P.eixo === "z" ? [0, -1, 0] : [0, 0, 1]);
U = { tipo: "cilindro", base: v(P.x, P.y, P.z), eixo: fa, raio: m(P.raio * 1000), comp: m(P.altura * 1000) };
} else {
var ga = k(P.contorno);
if (P.plano === "frente") {
U = { tipo: "prisma", origem: v(P.x, P.y, P.z), u: w(T), v: [0, 0, 1], poly: ga.map(function (ha) { return [m(ha[0] * 1000), m(ha[1] * 1000)]; }), e0: 0, e1: m(P.altura * 1000) };
} else {
U = { tipo: "prisma", origem: v(P.x, P.y, P.z), u: w(T), v: x(T), poly: ga.map(function (ha) { return [m(ha[0] * 1000), m(-ha[1] * 1000)]; }), e0: 0, e1: m(P.altura * 1000) };
}
}
Object.keys(U).forEach(function (ha) { S[ha] = U[ha]; });
return S;
}
function B(P) {
var Q = { x: [Infinity, -Infinity], y: [Infinity, -Infinity], z: [Infinity, -Infinity] };
function R(S) { ["x", "y", "z"].forEach(function (T, U) { if (S[U] < Q[T][0]) Q[T][0] = S[U]; if (S[U] > Q[T][1]) Q[T][1] = S[U]; }); }
P.forEach(function (S) {
if (S.tipo === "prisma") {
var T = r(q(S.u), q(S.v));
S.poly.forEach(function (Y) {
var Z = s(s(S.origem, q(S.u), Y[0]), q(S.v), Y[1]);
R(s(Z, T, S.e0)); R(s(Z, T, S.e1));
});
} else if (S.tipo === "cilindro" || S.tipo === "anel") {
var U = q(S.eixo), V = Math.abs(U[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0], W = q(r(U, V)), X = r(U, W);
[S.base, s(S.base, U, S.comp)].forEach(function (Y) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (Z) { R(s(s(Y, W, Z[0] * S.raio), X, Z[1] * S.raio)); }); });
}
});
if (Q.x[0] === Infinity) return null;
return { x: [m(Q.x[0]), m(Q.x[1])], y: [m(Q.y[0]), m(Q.y[1])], z: [m(Q.z[0]), m(Q.z[1])] };
}
function C(P, Q) {
if (P == null || P === "") return { ok: true, texto: "" };
var R;
try { R = Q.analisar(String(P)); } catch (W) { return { ok: false, texto: "", motivo: W.message }; }
var S = null;
function T(W) { var X = String(Math.round(W * 1e9) / 1e9); return X; }
function U(W) {
switch (W.k) {
case "num": return T(W.v);
case "ref": return W.nome;
case "neg": return "-(" + U(W.a) + ")";
case "nao": return "not(" + U(W.a) + ")";
case "e": return "and(" + U(W.a) + ", " + U(W.b) + ")";
case "ou": return "or(" + U(W.a) + ", " + U(W.b) + ")";
case "cmp":
if (W.op === "<=") return "not(" + U(W.a) + " > " + U(W.b) + ")";
if (W.op === ">=") return "not(" + U(W.a) + " < " + U(W.b) + ")";
if (W.op === "<>") return "not(" + U(W.a) + " = " + U(W.b) + ")";
return "(" + U(W.a) + " " + W.op + " " + U(W.b) + ")";
case "bin": return "(" + U(W.a) + " " + W.op + " " + U(W.b) + ")";
case "fn": {
var X = W.args.map(U);
switch (W.f) {
case "se": return "if(" + X[0] + ", " + X[1] + ", " + X[2] + ")";
case "min": return X.reduce(function (Y, Z) { return "if(" + Y + " < " + Z + ", " + Y + ", " + Z + ")"; });
case "max": return X.reduce(function (Y, Z) { return "if(" + Y + " > " + Z + ", " + Y + ", " + Z + ")"; });
case "arred": return X.length > 1 ? "(round(" + X[0] + " * 10 ^ " + X[1] + ") / 10 ^ " + X[1] + ")" : "round(" + X[0] + ")";
case "raiz": return "sqrt(" + X[0] + ")"; case "abs": return "abs(" + X[0] + ")";
case "teto": return "roundup(" + X[0] + ")"; case "piso": return "rounddown(" + X[0] + ")";
case "pi": return "pi()";
default: S = "função " + W.f + "() precisa de parâmetro de ângulo no Revit — resolvida por tipo"; return "0";
}
}
}
S = "expressão desconhecida"; return "0";
}
var V = U(R);
return S ? { ok: false, texto: "", motivo: S } : { ok: true, texto: V };
}
function D(P) {
var Q = JSON.parse(JSON.stringify(P || {}));
var R = function (S) { if (S && typeof S === "object") ["preco", "custo", "valor", "custoUnitario", "custoMO", "custoMAT", "custoEQ"].forEach(function (T) { delete S[T]; }); };
R(Q.quantitativo); k(Q.tipos).forEach(R); k(Q.servicos).forEach(R);
delete Q._origem;
return Q;
}
function E(P, Q) {
Q = Q || {};
var R = Q.Familia || a.Familia;
if (!R) return { ok: false, erros: ["sem o motor de família (js/familia.js)"] };
var S = R.validar(P);
if (!S.ok) return { ok: false, erros: S.erros };
var T = D(P), U = [], V = [], W = {}, X = {}, Y = [], Z = false;
var _ = k(P.tipos).length ? k(P.tipos) : [{ id: "padrao", nome: "Padrão", valores: {} }];
_.forEach(function (ca) {
var da = R.avaliar(P, ca.id, {});
if (!da.ok) { U.push("tipo \"" + ca.nome + "\": " + da.erros.join("; ")); return; }
var ea = da.solidos.map(A);
if (da.solidos.some(function (ha) { return ha.origemForma === "piscina"; })) Z = true;
ea.forEach(function (ha) { if (!W[ha.mat]) W[ha.mat] = { rgb: y(ha.mat, null), brilho: /vidro|inox|alum|metal/i.test(ha.mat) ? 70 : 30, classe: z(ha.mat), obs: "material da família OrçaPRO \"" + j(P.nome) + "\"" }; });
X[ca.nome] = ea;
var fa = {}; Object.keys(da.valores).forEach(function (ha) { var ia = da.valores[ha]; fa[ha] = typeof ia === "number" ? n(ia) : ia; });
var ga = { nome: ca.nome, id: ca.id, valores: fa, quantidade: n(da.quantitativo.quantidade), unidade: da.quantitativo.unidade };
if (da.abertura) ga.abertura_mm = { largura: m(da.abertura.largura * 1000), altura: m(da.abertura.altura * 1000), peitoril: m(da.abertura.peitoril * 1000) };
if (da.quantitativo.codigo) ga.codigoOrcamento = da.quantitativo.codigo;
Y.push(ga);
});
if (U.length) return { ok: false, erros: U };
if (Z) V.push("no Revit a forma vai simplificada: cada parte vira o bloco que a envolve, nas medidas certas por fora (a cavidade da piscina não vai); a forma completa fica no OrçaPRO");
var $ = k(P.parametros).map(function (ca) {
var da = { nome: ca.nome, tipoDado: ca.tipoDado || "numero", revit: f[ca.tipoDado] || "Number", escopo: ca.escopo === "instancia" ? "instancia" : "tipo", grupo: j(ca.grupo) };
if (g[ca.tipoDado]) da.unidade = g[ca.tipoDado];
if (ca.formula) {
var ea = C(ca.formula, R);
da.formula = String(ca.formula);
if (ea.ok) da.formulaRevit = ea.texto; else { da.formulaRevit = null; V.push("fórmula de \"" + ca.nome + "\" não traduzida para o Revit (" + ea.motivo + ") — o valor vai resolvido por tipo"); }
} else da.valorPadrao = ca.valor;
return da;
});
var aa = X[Y[0].nome];
var ba = {
formato: b, versao: c,
_leia: "Fonte única da família para o pipeline RA do Revit (contrato do bombup230.json: materiais + primitivas em mm, Z para cima). Gerado pelo OrçaPRO (js/familiarevit.js). Sem preço.",
origem: { app: j(Q.app) || "OrçaPRO", familiaId: j(P.id), geradoEm: Q.agora || new Date().toISOString(),
sha256Familia: typeof Q.sha256 === "function" ? Q.sha256(JSON.stringify(T)) : "" },
nome: j(P.nome), categoria: d[P.categoria] || "OST_GenericModel", categoriaOrcaPRO: P.categoria || "generico",
hospedagem: P.hospedagem === "parede" ? "parede" : "livre",
spec: { Nome: j(P.nome), Descricao: j(P.descricao), Quantitativo: j((P.quantitativo || {}).descricao), Unidade: j((P.quantitativo || {}).unidade) || "un",
Fonte: "Família OrçaPRO " + j(P.id) },
tipos: Y, parametros: $, materiais: W,
primitivas: aa, primitivasPorTipo: X, extremos_mm: B(aa),
familiaOrcaPRO: T
};
return { ok: true, fonte: ba, avisos: V.concat(S.avisos || []) };
}
function F(P) {
var Q = [];
if (!P || typeof P !== "object") return { ok: false, erros: ["não é um objeto JSON"] };
if (P.formato != null && P.formato !== b) Q.push("formato \"" + P.formato + "\" não é " + b);
if (P.versao != null && !(P.versao >= 1 && P.versao <= c)) Q.push("versão " + P.versao + " — este OrçaPRO lê até a " + c);
var R = P.materiais;
if (!R || typeof R !== "object" || Array.isArray(R) || !Object.keys(R).length) Q.push("materiais: falta o dicionário { nome: { rgb, brilho, classe } }");
else Object.keys(R).forEach(function (U) {
var V = R[U] || {};
if (!(Array.isArray(V.rgb) && V.rgb.length === 3 && V.rgb.every(function (W) { return l(W) && W >= 0 && W <= 255; }))) Q.push("material \"" + U + "\": rgb precisa de 3 números de 0 a 255");
if (!l(V.brilho)) Q.push("material \"" + U + "\": brilho precisa ser número");
if (!j(V.classe)) Q.push("material \"" + U + "\": falta a classe");
});
var S = P.primitivas, T = {};
if (!Array.isArray(S) || !S.length) { Q.push("primitivas: lista vazia"); return { ok: false, erros: Q }; }
S.forEach(function (U, V) {
var W = "primitiva " + (U && U.id ? "\"" + U.id + "\"" : (V + 1));
if (!U || typeof U !== "object") { Q.push(W + ": vazia"); return; }
if (!j(U.id)) Q.push(W + ": falta o id"); else if (T[U.id]) Q.push(W + ": id repetido"); T[U.id] = 1;
if (i.indexOf(U.tipo) < 0) { Q.push(W + ": tipo \"" + j(U.tipo) + "\" fora do contrato (" + i.join(", ") + ")"); return; }
if (!R || !R[U.mat]) Q.push(W + ": material \"" + j(U.mat) + "\" não está em materiais");
if (!j(U.grupo)) Q.push(W + ": falta o grupo (subcategoria)");
if (U.tipo === "prisma") {
if (!o(U.origem) || !o(U.u) || !o(U.v)) Q.push(W + ": origem, u e v precisam de 3 números");
else if (p(U.u) < 1e-9 || p(U.v) < 1e-9 || Math.abs(q(U.u)[0] * q(U.v)[0] + q(U.u)[1] * q(U.v)[1] + q(U.u)[2] * q(U.v)[2]) > 1e-3) Q.push(W + ": u e v precisam ser perpendiculares e não nulos");
if (!Array.isArray(U.poly) || U.poly.length < 3 || !U.poly.every(function (X) { return Array.isArray(X) && X.length === 2 && l(X[0]) && l(X[1]); })) Q.push(W + ": poly precisa de 3 pontos [a, b] ou mais");
if (!l(U.e0) || !l(U.e1) || !(U.e1 > U.e0)) Q.push(W + ": extrusão precisa de e0 < e1");
} else if (U.tipo === "cilindro" || U.tipo === "anel") {
if (!o(U.base) || !o(U.eixo) || p(U.eixo) < 1e-9) Q.push(W + ": base e eixo precisam de 3 números (eixo não nulo)");
if (!(l(U.raio) && U.raio > 0)) Q.push(W + ": raio precisa ser > 0");
if (!(l(U.comp) && U.comp !== 0)) Q.push(W + ": comp precisa ser número diferente de 0");
if (U.tipo === "anel" && !(l(U.raio_int) && U.raio_int > 0 && U.raio_int < U.raio)) Q.push(W + ": raio_int precisa ficar entre 0 e o raio");
} else if (U.tipo === "revolucao") {
if (!(Array.isArray(U.centro) && U.centro.length === 2 && U.centro.every(l))) Q.push(W + ": centro precisa de [cx, cy]");
if (!Array.isArray(U.perfil) || U.perfil.length < 3 || !U.perfil.every(function (X) { return Array.isArray(X) && X.length === 2 && l(X[0]) && X[0] >= 0 && l(X[1]); })) Q.push(W + ": perfil precisa de 3 pontos [r ≥ 0, z] ou mais");
} else if (U.tipo === "curva") {
if (!o(U.ini) || !o(U.dir) || !o(U.vira)) Q.push(W + ": ini, dir e vira precisam de 3 números");
if (!(l(U.rc) && U.rc > 0) || !(l(U.raio) && U.raio > 0) || !(l(U.ang) && U.ang > 0 && U.ang <= 180)) Q.push(W + ": rc, raio > 0 e ang de 0 a 180");
}
});
if (P.tipos != null && !(Array.isArray(P.tipos) && P.tipos.every(function (U) { return U && j(U.nome); }))) Q.push("tipos: cada tipo precisa de nome");
if (/"(preco|custo)[A-Za-z_$]*"\s*:/i.test(JSON.stringify(P.tipos || [])) || (P.familiaOrcaPRO && /"(preco|custo)[A-Za-z_$]*"\s*:/i.test(JSON.stringify(P.familiaOrcaPRO)))) Q.push("a fonte leva preço — família nunca leva preço");
return { ok: !Q.length, erros: Q };
}
function G(P) { return [P[0] / 1000, P[2] / 1000, -P[1] / 1000]; }
function H(P) { return String(Math.round(P * 10000) / 10000); }
function I(P) {
var Q = q(P);
if (Math.abs(Math.abs(Q[2]) - 1) < 1e-6) return "y";
if (Math.abs(Math.abs(Q[0]) - 1) < 1e-6) return "x";
if (Math.abs(Math.abs(Q[1]) - 1) < 1e-6) return "z";
return null;
}
function J(P, Q, R, S) {
var T = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], U = p(T), V = I(T);
if (!(U > 0.01) || !V) return null;
var W = G(P), X = G(Q), Y = V === "x" ? 0 : (V === "y" ? 1 : 2);
var Z = W[Y] <= X[Y] ? W : X;
return { id: S.id, nome: S.nome, forma: "cilindro", eixo: V, x: H(Z[0]), y: H(Z[1]), z: H(Z[2]), raio: H(R / 1000), altura: H(U / 1000), material: S.material, cor: S.cor };
}
function K(P, Q, R) {
var S = { id: j(P.id), nome: j(P.nome) || j(P.id), material: j(P.mat), cor: Q };
var T = [];
if (P.tipo === "cilindro" || P.tipo === "anel") {
var U = J(P.base, s(P.base, q(P.eixo), P.comp), P.raio, S);
if (U) { T.push(U); if (P.tipo === "anel") R.push("\"" + S.nome + "\": anel virou cilindro cheio (o furo interno não tem forma no OrçaPRO)"); }
else R.push("\"" + S.nome + "\": cilindro com eixo inclinado ficou de fora");
} else if (P.tipo === "prisma") {
var V = q(P.u), W = q(P.v), X = r(V, W), Y = P.poly;
var Z = function (Ha) { return Math.abs(Ha[2]) < 1e-6; };
if (Math.abs(Math.abs(X[2]) - 1) < 1e-6) {
var _ = Math.atan2(V[1], V[0]) * 180 / Math.PI, $ = x(_), aa = (W[0] * $[0] + W[1] * $[1]) > 0 ? 1 : -1;
var ba = G(P.origem), ca = X[2] > 0;
T.push({ id: S.id, nome: S.nome, forma: "extrusao", plano: "planta", x: H(ba[0]), y: H(ba[1] + (ca ? P.e0 : -P.e1) / 1000), z: H(ba[2]), rot: H(_),
altura: H((P.e1 - P.e0) / 1000), contorno: Y.map(function (Ha) { return [H(Ha[0] / 1000), H(-aa * Ha[1] / 1000)]; }), material: S.material, cor: Q });
} else if (Z(X) && (Math.abs(Math.abs(W[2]) - 1) < 1e-6 || Math.abs(Math.abs(V[2]) - 1) < 1e-6)) {
var da = Math.abs(Math.abs(V[2]) - 1) < 1e-6, ea = da ? W : V, fa = da ? V[2] : W[2];
var ga = Math.atan2(ea[1], ea[0]) * 180 / Math.PI, ha = [Math.sin(ga * Math.PI / 180), -Math.cos(ga * Math.PI / 180), 0];
var ia = (X[0] * ha[0] + X[1] * ha[1]) > 0;
var ja = s(P.origem, X, ia ? P.e0 : P.e1), ka = G(ja);
T.push({ id: S.id, nome: S.nome, forma: "extrusao", plano: "frente", x: H(ka[0]), y: H(ka[1]), z: H(ka[2]), rot: H(ga), altura: H((P.e1 - P.e0) / 1000),
contorno: Y.map(function (Ha) { var Ia = da ? Ha[1] : Ha[0], Ja = da ? Ha[0] : Ha[1]; return [H(Ia / 1000), H(fa * Ja / 1000)]; }), material: S.material, cor: Q });
} else R.push("\"" + S.nome + "\": prisma em plano inclinado ficou de fora");
} else if (P.tipo === "revolucao") {
var la = [], ma = P.centro[0], na = P.centro[1];
for (var oa = 0; oa + 1 < P.perfil.length; oa++) {
var pa = P.perfil[oa], qa = P.perfil[oa + 1];
if (!(qa[1] - pa[1] > 0.5)) continue;
var ra = Math.max(1, Math.ceil(Math.abs(qa[0] - pa[0]) / 25));
for (var sa = 0; sa < ra; sa++) {
var ta = pa[1] + (qa[1] - pa[1]) * sa / ra, ua = pa[1] + (qa[1] - pa[1]) * (sa + 1) / ra;
var va = pa[0] + (qa[0] - pa[0]) * sa / ra, wa = pa[0] + (qa[0] - pa[0]) * (sa + 1) / ra, xa = Math.max(va, wa);
var ya = la[la.length - 1];
if (ya && Math.abs(ya.r - xa) <= 2 && Math.abs(ya.z1 - ta) < 0.5) ya.z1 = ua; else if (xa > 0.5) la.push({ r: xa, z0: ta, z1: ua });
}
}
la.forEach(function (Ha, Ia) {
var Ja = J([ma, na, Ha.z0], [ma, na, Ha.z1], Ha.r, { id: S.id + "_" + (Ia + 1), nome: S.nome, material: S.material, cor: Q });
if (Ja) T.push(Ja);
});
if (T.length) R.push("\"" + S.nome + "\": revolução aproximada por " + T.length + " cilindro(s) pelo contorno externo");
} else if (P.tipo === "curva") {
var za = q(P.dir), Aa = q(P.vira), Ba = Math.tan(P.ang * Math.PI / 360) * P.rc;
var Ca = function (Ha, Ia) { var Ja = Math.cos(Ia), Ka = Math.sin(Ia); return [Ha[0] * Ja + Aa[0] * Ka, Ha[1] * Ja + Aa[1] * Ka, Ha[2] * Ja + Aa[2] * Ka]; };
var Da = s(P.ini, za, Ba), Ea = s(Da, q(Ca(za, P.ang * Math.PI / 180)), Ba);
var Fa = J(P.ini, Da, P.raio, { id: S.id + "_1", nome: S.nome, material: S.material, cor: Q }),
Ga = J(Da, Ea, P.raio, { id: S.id + "_2", nome: S.nome, material: S.material, cor: Q });
if (Fa && Ga) { T.push(Fa, Ga); R.push("\"" + S.nome + "\": curva aproximada por 2 trechos retos"); }
else R.push("\"" + S.nome + "\": curva fora dos eixos ficou de fora");
}
return T;
}
function L(P) { return "#" + P.map(function (Q) { var R = Math.max(0, Math.min(255, Math.round(Q))).toString(16); return R.length < 2 ? "0" + R : R; }).join(""); }
function M(P, Q) {
Q = Q || {};
var R = Q.Familia || a.Familia;
var S = F(P);
if (!S.ok) return { ok: false, erros: S.erros };
if (P.familiaOrcaPRO && typeof P.familiaOrcaPRO === "object") {
var T = JSON.parse(JSON.stringify(P.familiaOrcaPRO));
var U = R ? R.validar(T) : { ok: true, erros: [] };
return U.ok ? { ok: true, familia: T, avisos: [], semPerda: true } : { ok: false, erros: U.erros };
}
var V = [], W = [], X = k(Q.grupos);
P.primitivas.forEach(function (aa) {
if (X.length && X.indexOf(aa.grupo) < 0) return;
var ba = P.materiais[aa.mat] || {};
K(aa, L(ba.rgb || [200, 204, 210]), V).forEach(function (ca, da) { ca.id = j(ca.id) || ("s" + da); W.push(ca); });
});
var Y = {};
W.forEach(function (aa, ba) { if (Y[aa.id]) aa.id = aa.id + "_" + ba; Y[aa.id] = 1; });
var Z = j(P.nome) || j(P.spec && (P.spec.Produto || P.spec.Modelo)) || "Família do Revit";
var _ = {
id: "fam-revit-" + (u(Z) || "sem-nome"), nome: Z, categoria: e[P.categoria] || "equipamento", hospedagem: "livre",
descricao: "Trazida da fonte RA do Revit (geometria fixa" + (V.length ? ", aproximada — ver avisos" : "") + ").",
parametros: [], tipos: k(P.tipos).map(function (aa, ba) { return { id: "t" + (ba + 1), nome: j(aa.nome), valores: {} }; }),
solidos: W, quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: Z }
};
if (!_.tipos.length) _.tipos = [{ id: "t1", nome: "Padrão", valores: {} }];
var $ = R ? R.validar(_) : { ok: true, erros: [] };
if (!$.ok) return { ok: false, erros: $.erros };
return { ok: true, familia: _, avisos: V, semPerda: false };
}
function N(P) {
var Q = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity };
function R(T, U, V) { if (T < Q.x0) Q.x0 = T; if (T > Q.x1) Q.x1 = T; if (U < Q.y0) Q.y0 = U; if (U > Q.y1) Q.y1 = U; if (V < Q.z0) Q.z0 = V; if (V > Q.z1) Q.z1 = V; }
function S(T, U, V, W) { var X = (T.rot || 0) * Math.PI / 180, Y = Math.cos(X), Z = Math.sin(X); R(T.x + U * Y + W * Z, T.y + V, T.z - U * Z + W * Y); }
k(P).forEach(function (T) {
if (T.forma === "caixa") { [-1, 1].forEach(function (W) { [0, 1].forEach(function (X) { [-1, 1].forEach(function (Y) { S(T, W * T.dx / 2, X * T.dy, Y * T.dz / 2); }); }); }); }
else if (T.forma === "cilindro") {
if (T.eixo === "x") { R(T.x, T.y - T.raio, T.z - T.raio); R(T.x + T.altura, T.y + T.raio, T.z + T.raio); }
else if (T.eixo === "z") { R(T.x - T.raio, T.y - T.raio, T.z); R(T.x + T.raio, T.y + T.raio, T.z + T.altura); }
else { R(T.x - T.raio, T.y, T.z - T.raio); R(T.x + T.raio, T.y + T.altura, T.z + T.raio); }
} else if (T.forma === "malha") {
var U = k(T.v); for (var V = 0; V + 2 < U.length; V += 3) S(T, U[V], U[V + 1], U[V + 2]);
} else k(T.contorno).forEach(function (W) {
if (T.plano === "frente") { S(T, W[0], W[1], 0); S(T, W[0], W[1], T.altura); }
else { S(T, W[0], 0, W[1]); S(T, W[0], T.altura, W[1]); }
});
});
return Q.x0 === Infinity ? null : Q;
}
var O = {
FORMATO: b, VERSAO: c, CAT_REVIT: d, PRIMITIVAS: i,
paraFonteRevit: E, deFonteRevit: M, conferirFonte: F, formulaRevit: C,
caixaExata: N, _ponto: v, _extremos: B
};
a.FamiliaRevit = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
