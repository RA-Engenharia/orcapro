/*RA:fe2509d9903d35f4434003e490513668:39ec16d85de324c3bae599606b279b96*/
(function (a) {
"use strict";
function b(O, P) { if (a[O]) return a[O]; if (typeof require === "function") { try { return require(P); } catch (Q) {} } return null; }
function c(O) { return JSON.parse(JSON.stringify(O)); }
var d = "https://api.aecweb.com.br/cls/catalogos/docol/catalogo_geral_de_produtos.pdf";
var e = "hid-misturador-embutir", f = "Catálogo", g = "Latão", h = "Metal cromado", i = "Polietileno verde", j = "Vermelho", k = "Branco";
var l = "Docol, Catálogo Geral";
var m = "01257906", n = "89354";
var o = { DOIS_CIMA: 1, DOIS_FRENTE: 2, PPR: 3, MONO: 4, ALTA: 5, DESVIADOR: 6, DUCHA: 7 };
var p = [
{ id: "dbc-12", codigo: "00394200", nome: "DBC para chuveiro 1/2\" (dois registros)", cenario: "chuveiro", forma: 1, pag: 202, A: 190, B: 248, C: 103.6, D: 88.5, E0: 37, E1: 47, I: 49.5, G: 91, rosca: "1/2", roscaSaida: "1/2", dn: 20, vazao: 13.23, vazaoP: 20, pmax: 1400, tmax: 70 },
{ id: "dbc-34", codigo: "00393900", nome: "DBC para chuveiro 3/4\" (dois registros)", cenario: "chuveiro", forma: 1, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 53.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 13.23, vazaoP: 20, pmax: 1400, tmax: 70 },
{ id: "docolbase-34", codigo: "00169300", nome: "DocolBase para chuveiro ou banheira 3/4\" (dois registros)", cenario: "chuveiro", forma: 1, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 53.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 15.93, vazaoP: 20, pmax: 1400, tmax: 70 },
{ id: "ppr-20", codigo: "00557700", nome: "baseTec PPR para chuveiro 20 mm (corpo único, termofusão)", cenario: "chuveiro", forma: 3, pag: 233, A: 190, B: 266, D: 95, E0: 41, E1: 51, sobe: 32, alto: 56, Dm: 51, solda: "ppr", dn: 20, pmin: 20, pmax: 600, tmax: 80 },
{ id: "ppr-25", codigo: "00557800", nome: "baseTec PPR para chuveiro 25 mm (corpo único, termofusão)", cenario: "chuveiro", forma: 3, pag: 233, A: 190, B: 266, D: 94.8, E0: 41, E1: 51, sobe: 38, alto: 61.7, Dm: 51, solda: "ppr", dn: 25, pmin: 20, pmax: 600, tmax: 80 },
{ id: "mono-34", codigo: "00545800", nome: "Monocomando para chuveiro ou banheira 1/2\" e 3/4\"", cenario: "chuveiro", forma: 4, pag: 80, A: 0, B: 74, sobe: 43, desce: 37, D: 88, E0: 34, E1: 50, rosca: "3/4", roscaSaida: "3/4", dn: 25, pmin: 40, vazao: 13, vazaoP: 40, tmax: 70, sinapi: "89354", acab: "00635706",
conferir: ["a ponta da haste do comando não é cotada no desenho da pág. 80 (usada a proporção do desenho, 88 mm do eixo)", "o adaptador de 1/2\" que vem com a base aumenta a distância entre as faces e o desenho não cota quanto"] },
{ id: "alta-34", codigo: "00330406", nome: "Monocomando para chuveiro AP/BP alta vazão 3/4\"", cenario: "chuveiro", forma: 5, pag: 80, A: 0, B: 90, sobe: 54.5, desce: 24.2, Yc: 5.5, Dm: 58.4, D: 91.6, E0: 28.5, E1: 44.5, rosca: "3/4", roscaSaida: "3/4", dn: 25, pmin: 20, vazao: 14, vazaoP: 20, tmax: 70, sinapi: "89354", acab: "00636706" },
{ id: "desviador-12", codigo: "00237300", nome: "Monocomando para banheira e chuveiro 1/2\" (com desviador)", cenario: "chuveiro_ducha", forma: 6, pag: 81, A: 0, B: 56, sobe: 89.8, desce: 54.2, Yc: 4.9, Yd: 51.4, Dm: 45, D: 91.8, E0: 23.9, E1: 45.5, rosca: "1/2", roscaSaida: "1/2", dn: 20, pmin: 50, vazao: 9, vazaoP: 50, tmax: 70, acab: "00635906" },
{ id: "dbc-ducha-12", codigo: "00416800", nome: "DBC para banheira ou ducha higiênica 1/2\" (dois registros)", cenario: "ducha_higienica", forma: 2, pag: 202, A: 190, B: 248, C: 103.6, D: 88.5, E0: 37, E1: 47, I: 49.5, G: 91, rosca: "1/2", roscaSaida: "1/2", dn: 20, vazao: 7, vazaoP: 20, pmax: 1400, tmax: 70 },
{ id: "dbc-ducha-34", codigo: "00416700", nome: "DBC para banheira ou ducha higiênica 3/4\" (dois registros)", cenario: "ducha_higienica", forma: 2, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 55.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 7, vazaoP: 20, pmax: 1400, tmax: 70 },
{ id: "docolbase-ducha-34", codigo: "00132300", nome: "DocolBase para ducha higiênica ou banheira 3/4\" (dois registros)", cenario: "ducha_higienica", forma: 2, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 55.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 12.09, vazaoP: 20, pmax: 1400, tmax: 70 },
{ id: "mono-ducha", codigo: "00545900", nome: "Monocomando para ducha higiênica AP/BP 1/2\" e 3/4\"", cenario: "ducha_higienica", forma: 7, pag: 81, A: 0, B: 115, sobe: 56, desce: 110, D: 99, E0: 36, E1: 52, rosca: "3/4", roscaSaida: "1/2", dn: 25, pmin: 20, vazao: 8, vazaoP: 20, tmax: 70, acab: "00635706", Hf: 45, fundo: 19,
conferir: ["o quanto o joelho da saída avança para a frente não é cotado no desenho da pág. 81 (usada a proporção do desenho, 45 mm do eixo)"] }
];
var q = { canoplaD: 58, canoplaH: 40, volanteD: 57, volanteH: 25, pagDois: 44, placa: 160, placaE: 8, pagMono: 71, desviador: 46 };
function r(O) {
var P = { A: O.A || 0, B: O.B, D: O.D, E0: O.E0, E1: O.E1, Yc: O.Yc || 0, Yd: O.Yd || 0, R: 0, Ha: 0, Hb: 0, Hf: 0, Rb: 0, conta: [] };
if (O.forma === 1 || O.forma === 2) {
P.R = O.C - O.D; P.conta.push("raio do corpo = C − D = " + s(O.C) + " − " + s(O.D) + " = " + s(P.R) + " mm");
if (O.forma === 1) { P.Ha = O.I - P.R; P.conta.push("do eixo à boca da saída = I − raio = " + s(O.I) + " − " + s(P.R) + " = " + s(P.Ha) + " mm"); }
else { P.Hf = O.I - P.R; P.Ha = P.R; P.conta.push("do eixo à boca da saída frontal = I − raio = " + s(O.I) + " − " + s(P.R) + " = " + s(P.Hf) + " mm"); }
P.Hb = P.R;
} else {
P.Ha = O.sobe; P.Hb = O.forma === 3 ? O.alto - O.sobe : O.desce;
P.R = O.forma === 3 ? O.alto - O.sobe : (O.rosca === "3/4" ? 16.5 : 13.5); P.Rb = (O.Dm || 58) / 2;
if (O.forma === 3) P.conta.push("raio do corpo = altura − saída = " + s(O.alto) + " − " + s(O.sobe) + " = " + s(P.R) + " mm");
}
P.Emb = (O.E0 + O.E1) / 2;
return P;
}
function s(O) { return String(Math.round(O * 10) / 10).replace(".", ","); }
function t() { var O = b("HidLouca", "./hidlouca.js"); return O ? O._f : null; }
function u(O, P, Q, R, S) { return { id: P, nome: Q, material: R, acessorio: !!S, m: O.Malha() }; }
function v(O, P, Q, R, S, T) {
var U = [R[0] - Q[0], R[1] - Q[1], R[2] - Q[2]], V = Math.sqrt(U[0] * U[0] + U[1] * U[1] + U[2] * U[2]), W = Math.min(S * 0.2, V * 0.2);
O.torno(P, [[0, 0], [S - W, 0, 1], [S, W, 1], [S, V - W, 1], [S - W, V, 1], [0, V]], T, { c: Q, eixo: U });
}
function w(O, P, Q, R, S, T, U, V, W) {
var X = [R[0] - Q[0], R[1] - Q[1], R[2] - Q[2]], Y = Math.sqrt(X[0] * X[0] + X[1] * X[1] + X[2] * X[2]), Z = Math.min(U, Y * 0.95);
O.torno(P, [[0, 0], [S * 0.9, 0, 1], [S, Y * 0.12, 1], [S, Y - 0.001, 1], [S - 0.001, Y, 1], [T, Y, 1], [T, Y - Z, 1], [0, Y - Z]], W ? 6 : V, { c: Q, eixo: X });
}
function x(O, P, Q, R, S, T, U, V) {
O.torno(P, [[0, 0], [U, 0, 1], [U, 0.012, 1], [U * 0.84, 0.0125, 1], [U * 0.84, T * 0.42, 1], [U * 0.5, T * 0.43, 1], [U * 0.5, T * 0.70, 1], [U * 0.3, T * 0.71, 1], [U * 0.3, T - 0.0008], [U * 0.24, T, 1], [0, T]], V, { c: [Q, R, S], eixo: [0, 0, 1] });
}
function y(O, P) {
var Q = t(), R = P.N >= 32 ? 20 : (P.N >= 20 ? 12 : 8), S = Math.round(O.forma), T, U = [];
var V = O.A, W = O.B, X = O.R, Y = O.Ha, Z = O.Hb, _ = O.D, $ = u(Q, "corpo", S === 3 ? "Corpo PPR" : "Corpo bruto", S === 3 ? i : g), aa = $.m;
var ba = O.ri; U.push($);
if (S === 1 || S === 2) {
var ca = u(Q, "castelos", "Castelos dos registros", g); U.push(ca);
for (T = -1; T <= 1; T += 2) {
v(Q, aa, [T * (V / 2 - 0.021), 0, 0], [T * (V / 2 + 0.021), 0, 0], X * 0.93, R);
w(Q, aa, [T * (V / 2 + 0.008), 0, 0], [T * W / 2, 0, 0], X, ba, 0.014, R, true);
w(Q, aa, [T * (V / 2 - 0.018), 0, 0], [T * (V / 2 - 0.045), 0, 0], X * 0.95, X * 0.62, 0.004, R);
x(Q, ca.m, T * V / 2, 0, X * 0.55, _ - X * 0.55, X * 0.86, R);
}
if (S === 1) {
Q.tubo(aa, [[-V / 2 + 0.042, 0, 0], [-0.034, 0, 0], [0, X * 0.42, 0], [0.034, 0, 0], [V / 2 - 0.042, 0, 0]], X * 0.66, R, { rc: 0.03, arco: P.arco, up: [0, 0, 1] });
w(Q, aa, [0, X * 0.2, 0], [0, Y, 0], X * 0.86, ba * 0.82, 0.014, R);
} else {
Q.tubo(aa, [[-V / 2 + 0.042, 0, 0], [-0.034, 0, 0], [0, 0, X * 0.42], [0.034, 0, 0], [V / 2 - 0.042, 0, 0]], X * 0.66, R, { rc: 0.03, arco: P.arco, up: [0, 1, 0] });
w(Q, aa, [0, 0, X * 0.2], [0, 0, O.Hf], X * 0.86, ba * 0.82, 0.014, R);
}
} else if (S === 3) {
var da = u(Q, "protetores", "Protetores da obra", j), ea = u(Q, "castelos", "Castelos dos registros", g), fa = X * 0.72; U.push(da, ea);
v(Q, aa, [-V / 2, 0, 0], [V / 2, 0, 0], fa, R);
for (T = -1; T <= 1; T += 2) {
Q.torno(aa, [[0, -X], [X * 0.96, -X, 1], [X, -X * 0.5], [O.Rb * 0.92, X * 0.7], [O.Rb * 0.92, O.Zr, 1], [0, O.Zr]], R, { c: [T * V / 2, 0, 0], eixo: [0, 0, 1] });
w(Q, aa, [T * (V / 2 + X * 0.6), 0, 0], [T * W / 2, 0, 0], X * 0.82, ba, 0.0145, R);
Q.torno(da.m, [[0, 0], [O.Rb, 0, 1], [O.Rb, 0.010, 1], [O.Rb * 0.8, 0.0105, 1], [O.Rb * 0.7, 0.026, 1], [0, 0.026]], R, { c: [T * V / 2, 0, O.Zr], eixo: [0, 0, 1] });
x(Q, ea.m, T * V / 2, 0, O.Zr + 0.024, _ - O.Zr - 0.024, 0.011, R);
}
w(Q, aa, [0, 0, 0], [0, Y, 0], X * 0.82, ba, 0.0145, R);
} else {
var ga = u(Q, "comando", "Haste do cartucho", k), ha = S === 7 ? -0.012 : Y; U.push(ga);
Q.torno(aa, [[0, 0], [O.Rb * 0.93, 0, 1], [O.Rb, 0.003], [O.Rb, _ * 0.55, 1], [O.Rb * 0.88, _ * 0.6], [O.Rb * 0.62, _ * 0.72, 1], [0, _ * 0.72]], P.N, { c: [0, O.Yc, X * 0.35], eixo: [0, 0, 1] });
Q.torno(ga.m, [[0, 0], [0.0062, 0, 1], [0.0062, _ * 0.28 - X * 0.35, 1], [0, _ * 0.28 - X * 0.35]], 8, { c: [0, O.Yc, _ * 0.72 + X * 0.35], eixo: [0, 0, 1] });
v(Q, aa, [-W / 2 + 0.016, 0, 0], [W / 2 - 0.016, 0, 0], X * 0.9, R);
for (T = -1; T <= 1; T += 2) w(Q, aa, [T * (W / 2 - 0.018), 0, 0], [T * W / 2, 0, 0], X, ba, 0.013, R, S === 4 || S === 7);
if (S === 7) {
Q.tubo(aa, [[0, 0, 0], [0, -Z, 0], [0, -Z, O.Hf]], X * 0.55, R, { rc: 0.022, arco: P.arco, up: [1, 0, 0] });
w(Q, aa, [0, -Z, O.Hf - 0.018], [0, -Z, O.Hf], X * 0.86, ba * 0.8, 0.012, R);
v(Q, aa, [0, 0, 0], [0, Y, 0], X * 0.8, R);
} else {
w(Q, aa, [0, 0, 0], [0, ha, 0], X, O.ris, 0.013, R);
if (S === 6) {
w(Q, aa, [0, 0, 0], [0, -Z, 0], X, O.ris, 0.013, R);
Q.torno(aa, [[0, 0], [0.017, 0, 1], [0.017, 0.026, 1], [0.010, 0.027, 1], [0, 0.027]], R, { c: [0, O.Yd, X * 0.4], eixo: [0, 0, 1] });
Q.torno(ga.m, [[0, 0], [0.0035, 0, 1], [0.0035, 0.034, 1], [0, 0.034]], 8, { c: [0, O.Yd, X * 0.4 + 0.026], eixo: [0, 0, 1] });
} else v(Q, aa, [0, 0, 0], [0, -Z, 0], S === 4 ? X : X * 0.98, S === 4 ? 6 : R);
}
}
return U;
}
function z(O, P) {
var Q = t(), R = P.N, S = u(Q, "acabamento", "Acabamento cromado", h), T = S.m, U, V;
if (Math.round(O.acab) === 1) {
for (U = -1; U <= 1; U += 2) {
var W = [U * O.A / 2, 0, 0], X = O.cD / 2, Y = O.vD / 2, Z = O.cH, _ = O.vH;
Q.torno(T, [[0, 0], [X * 0.97, 0, 1], [X, 0.0016], [X * 0.985, 0.005, 1], [X * 0.72, Z * 0.34], [X * 0.52, Z * 0.7], [X * 0.5, Z, 1], [0, Z]], R, { c: W, eixo: [0, 0, 1] });
Q.torno(T, [[0, 0], [Y * 0.55, 0, 1], [Y * 0.94, _ * 0.14], [Y, _ * 0.45], [Y * 0.97, _ * 0.82], [Y * 0.82, _, 1], [0, _]], R, { c: [W[0], 0, Z], eixo: [0, 0, 1] });
if (P.N >= 20) for (V = 0; V < 6; V++) { var $ = Math.PI * 2 * V / 6 + 0.26; v(Q, T, [W[0] + Y * 0.965 * Math.cos($), Y * 0.965 * Math.sin($), Z + _ * 0.2], [W[0] + Y * 0.965 * Math.cos($), Y * 0.965 * Math.sin($), Z + _ * 0.8], 0.0024, 5); }
}
} else {
Q.caixaR(T, { x0: -O.L / 2, x1: O.L / 2, y0: O.Yp - O.L / 2, y1: O.Yp + O.L / 2, z0: 0, z1: O.esp, r: 0.0015, rad: 0.009 }, { k: 4, kv: 1 });
var aa = Math.max(O.esp + 0.012, O.Zb + 0.002), ba = Math.max(aa + 0.014, O.Zh + 0.004), ca = O.Rb + 0.003;
Q.torno(T, [[0, 0], [ca, 0, 1], [ca, aa - O.esp - 0.002], [ca - 0.002, aa - O.esp, 1], [0, aa - O.esp]], R, { c: [0, O.Yc, O.esp], eixo: [0, 0, 1] });
Q.torno(T, [[0, 0], [0.024, 0, 1], [0.0235, ba - aa - 0.004], [0.020, ba - aa, 1], [0, ba - aa]], R, { c: [0, O.Yc, aa], eixo: [0, 0, 1] });
Q.tubo(T, [[0, O.Yc + 0.010, ba - 0.009], [0, O.Yc - 0.030, ba - 0.003], [0, O.Yc - 0.090, ba + 0.018]], 0.0095, 10, { rc: 0.03, arco: P.arco, up: [1, 0, 0] });
if (O.Yd > 0) Q.torno(T, [[0, 0], [0.006, 0, 1], [0.006, 0.014], [0.009, 0.018], [0.009, 0.026], [0.006, 0.030, 1], [0, 0.030]], R, { c: [0, O.Yd, O.esp], eixo: [0, 0, 1] });
if (P.N >= 20) {
var da = u(Q, "marca-quente", "Marca de água quente", j, true), ea = u(Q, "marca-fria", "Marca de água fria", "Azul", true);
for (V = 0; V < 3; V++) {
Q.caixaR(da.m, { x0: -0.046, x1: -0.034 - V * 0.0025, y0: O.Yc - 0.012 - V * 0.006, y1: O.Yc - 0.009 - V * 0.006, z0: O.esp - 0.0004, z1: O.esp + 0.0005, r: 0.0001, rad: 0.0002 }, { k: 1, kv: 1 });
Q.caixaR(ea.m, { x0: 0.034 + V * 0.0025, x1: 0.046, y0: O.Yc - 0.012 - V * 0.006, y1: O.Yc - 0.009 - V * 0.006, z0: O.esp - 0.0004, z1: O.esp + 0.0005, r: 0.0001, rad: 0.0002 }, { k: 1, kv: 1 });
}
return [S, da, ea];
}
}
return [S];
}
function A() {
var O = b("HidLouca", "./hidlouca.js"); if (!O || !O.acrescentar) return false;
O.acrescentar("misturador_bruto", y, 4200); O.acrescentar("misturador_acabamento", z, 3200);
return true;
}
function B(O, P, Q, R, S, T) { return { nome: O, tipoDado: P, escopo: T || "tipo", valor: Q, grupo: R || f, descricao: S }; }
function C() {
var O = "Medidas do catálogo", P = "Instalação", Q = "Uso e desempenho";
return [
B("Fabricante", "texto", "Docol", f, "Fabricante"), B("Linha", "texto", "", f, "Linha"), B("Codigo", "texto", "", f, "Código do bruto no catálogo do fabricante (não é código SINAPI)"),
B("Codigo_acabamento", "texto", "", f, "Código do acabamento no catálogo do fabricante (vazio = a linha de acabamento é escolha do projeto)"),
B("Ref_mercado", "texto", "", f, "Referência de mercado do bruto, quando não há composição SINAPI (vazio = o preço é o da composição)"),
B("Ref_acab", "texto", "", f, "Referência de mercado do acabamento que entra no preço"),
B("Ref_acab_qtd", "inteiro", 0, f, "Quantos acabamentos entram no preço (2 nos corpos de dois registros)"),
B("Mo_composicao", "texto", "", f, "Composição SINAPI de que sai só a mão de obra quando o material é a referência de mercado"),
B("Descricao_ficha", "texto", "", f, "Descrição como no catálogo"), B("Link_ficha", "texto", "", f, "Endereço da ficha"), B("Edicao_ficha", "texto", l, f, "Edição da ficha"),
B("Pagina_ficha", "inteiro", 0, f, "Página da ficha"), B("Pagina_cotas", "inteiro", 0, f, "Página do desenho cotado"), B("Cotas_ficha", "texto", "", f, "Cotas do desenho e as contas feitas com elas"),
B("A_conferir", "simnao", false, f, "Sim = há cota que o catálogo não dá"), B("Conferir", "texto", "", f, "O que conferir neste modelo"), B("Sistemas_RA", "texto", "agua_fria, agua_quente", f, "Sistemas dos conectores"),
B("Forma", "inteiro", 1, O, "Forma do bruto: 1 dois registros (saída para cima), 2 dois registros (saída para a frente), 3 corpo único PPR, 4 monocomando, 5 monocomando alta vazão, 6 monocomando com desviador, 7 monocomando da ducha higiênica"),
B("Entre_registros", "comprimento", 0.19, O, "Entre os eixos dos dois registros (m; 0 = monocomando)"), B("Face_a_face", "comprimento", 0.248, O, "De face a face das duas entradas (m)"),
B("Saida_acima", "comprimento", 0.0344, O, "Do eixo das entradas à boca da saída de cima (m)"), B("Fundo_abaixo", "comprimento", 0.0151, O, "Do eixo das entradas ao fundo do corpo ou à saída de baixo (m)"),
B("Saida_frontal", "comprimento", 0, O, "Do eixo das entradas à boca da saída frontal (m; 0 = não tem)"), B("Raio_corpo", "comprimento", 0.0151, O, "Raio do corpo nas entradas (m)"), B("Raio_barril", "comprimento", 0, O, "Raio do barril do comando (m)"),
B("Ponta_haste", "comprimento", 0.0885, O, "Do eixo à ponta da haste do comando (m)"), B("Comando_acima", "comprimento", 0, O, "Comando acima do eixo das entradas (m)"), B("Desviador_acima", "comprimento", 0, O, "Desviador acima do eixo das entradas (m; 0 = não tem)"),
B("Furo_entrada", "comprimento", 0.0095, O, "Raio do furo da entrada, para o desenho (m)"), B("Furo_saida", "comprimento", 0.0078, O, "Raio do furo da saída, para o desenho (m)"),
B("Embutimento_minimo", "comprimento", 0.037, O, "Menor distância do eixo à face acabada (m)"), B("Embutimento_maximo", "comprimento", 0.047, O, "Maior distância do eixo à face acabada (m)"),
B("DN_agua", "numero", 20, O, "DN do tubo soldável que liga nas entradas (mm)"), B("DN_saida", "numero", 20, O, "DN do tubo da água misturada (mm)"),
B("Rosca_entrada", "texto", "1/2", O, "Rosca fêmea das entradas (vazio = solda por termofusão)"), B("Rosca_saida", "texto", "1/2", O, "Rosca fêmea da saída (vazio = solda por termofusão)"), B("Solda", "texto", "", O, "Material que solda direto no corpo (ppr) — vazio nas peças de rosca"),
B("Pressao_min_kPa", "numero", 0, Q, "Pressão mínima de funcionamento publicada (kPa; 0 = o catálogo não diz)"), B("Pressao_max_kPa", "numero", 0, Q, "Pressão máxima publicada (kPa; 0 = o catálogo não diz)"),
B("Vazao_L_min", "numero", 0, Q, "Vazão publicada (L/min) na pressão ao lado"), B("Vazao_pressao_kPa", "numero", 0, Q, "Pressão da vazão publicada (kPa)"), B("Temperatura_max_C", "numero", 70, Q, "Temperatura máxima da água (°C)"),
B("Embutimento", "comprimento", 0.042, P, "Do eixo do misturador à face acabada da parede (m): dentro do campo do catálogo", "instancia"),
B("Com_acabamento", "simnao", true, P, "Mostra o acabamento (volantes ou placa); desligado = só o bruto, como na fase de obra", "instancia"),
B("Ponto", "texto", "", P, "Aparelho que este misturador serve (o programa preenche)", "instancia"),
B("Uso", "texto", "chuveiro", P, "Uso do ponto: chuveiro, ducha_higienica ou banheira", "instancia"),
B("Nome", "texto", "", P, "Identificação na prancha (ex.: MIST-01)", "instancia"),
B("Placa_lado", "comprimento", q.placa / 1000, O, "Lado da placa do acabamento monocomando (pág. 71)"), B("Placa_espessura", "comprimento", q.placaE / 1000, O, "Espessura da placa do acabamento monocomando (pág. 71)"),
B("Canopla_diametro", "comprimento", q.canoplaD / 1000, O, "Diâmetro da canopla (DocolBase, pág. 44)"), B("Canopla_altura", "comprimento", q.canoplaH / 1000, O, "Altura da canopla (DocolBase, pág. 44)"),
B("Volante_diametro", "comprimento", q.volanteD / 1000, O, "Diâmetro do volante (DocolBase, pág. 44)"), B("Volante_altura", "comprimento", q.volanteH / 1000, O, "Altura do volante (DocolBase, pág. 44)")
];
}
function D(O) { return Math.round(O * 10) / 10000; }
function E() {
return p.map(function (O) {
var P = r(O), Q = (O.conferir || []).slice(), R = O.forma <= 3;
if (!O.solda) Q.push("a liga do corpo não é informada na página do misturador (desenhado na cor do latão)");
if (!(O.pmin > 0)) Q.push("o catálogo não publica a pressão mínima deste modelo; publica a vazão de " + s(O.vazao) + " L/min a " + s(O.vazaoP) + " kPa");
if (O.forma >= 4 && !O.Dm) Q.push("o diâmetro do barril do cartucho não é cotado na pág. " + O.pag + " (usado Ø 58 mm, o do modelo de alta vazão da pág. 80)");
if (O.forma === 4 || O.forma === 5 || O.forma === 6 || O.forma === 7) Q.push("o diâmetro externo das bocas de rosca não é cotado (desenho pela rosca " + O.rosca + "\")");
var S = "B " + s(O.B) + "; " + (O.A ? "A " + s(O.A) + "; " : "") + (O.C ? "C " + s(O.C) + "; " : "") + "D " + s(O.D) + "; parede de " + s(O.E0) + " a " + s(O.E1) + " mm" + (O.I ? "; I " + s(O.I) : "") + (P.conta.length ? ". " + P.conta.join("; ") : "");
return {
id: O.id, nome: O.nome, fonte: l + ", pág. " + O.pag + ", código " + O.codigo, avisos: [], conferir: Q, codigo: O.sinapi || "",
valores: {
Fabricante: "Docol", Linha: O.forma === 3 ? "baseTec PPR" : (O.forma >= 4 ? "Base monocomando" : (/^docolbase/.test(O.id) ? "DocolBase" : "DBC")), Codigo: O.codigo, Codigo_acabamento: O.acab || "", Descricao_ficha: O.nome, Link_ficha: d,
Ref_mercado: O.sinapi ? "" : "misturador_embutir|" + O.codigo, Ref_acab: O.sinapi ? "" : "misturador_embutir_acab|" + (O.acab || m),
Ref_acab_qtd: O.sinapi ? 0 : (O.acab ? 1 : 2), Mo_composicao: O.sinapi ? "" : n,
Edicao_ficha: l, Pagina_ficha: O.pag, Pagina_cotas: O.pag, Cotas_ficha: S, A_conferir: Q.length > 0, Conferir: Q.join("; "),
Forma: O.forma, Entre_registros: D(P.A), Face_a_face: D(P.B), Saida_acima: D(P.Ha), Fundo_abaixo: D(P.Hb), Saida_frontal: D(O.Hf || P.Hf), Raio_corpo: D(P.R), Raio_barril: D(P.Rb),
Ponta_haste: D(P.D), Comando_acima: D(P.Yc), Desviador_acima: D(P.Yd), Furo_entrada: O.solda ? D(O.dn / 2 - 0.25) : (O.rosca === "3/4" ? 0.0125 : 0.0098), Furo_saida: O.solda ? D(O.dn / 2 - 0.25) : (O.roscaSaida === "3/4" ? 0.0125 : 0.0098),
Embutimento_minimo: D(O.E0), Embutimento_maximo: D(O.E1), Embutimento: D(P.Emb), DN_agua: O.dn, DN_saida: O.solda || O.roscaSaida === "3/4" ? O.dn : 20,
Rosca_entrada: O.solda ? "" : O.rosca, Rosca_saida: O.solda ? "" : O.roscaSaida, Solda: O.solda || "",
Pressao_min_kPa: O.pmin || 0, Pressao_max_kPa: O.pmax || 0, Vazao_L_min: O.vazao || 0, Vazao_pressao_kPa: O.vazaoP || 0, Temperatura_max_C: O.tmax, Uso: O.cenario === "ducha_higienica" ? "ducha_higienica" : "chuveiro"
}
};
});
}
function F() {
var O = { forma: "Forma", A: "Entre_registros", B: "Face_a_face", R: "Raio_corpo", Ha: "Saida_acima", Hb: "Fundo_abaixo", Hf: "Saida_frontal", D: "Ponta_haste", ri: "Furo_entrada", ris: "Furo_saida", Rb: "Raio_barril", Yc: "Comando_acima", Yd: "Desviador_acima", Zr: "Embutimento_minimo - 0.008" };
return [
{ id: "bruto", nome: "Misturador bruto (embutido)", forma: "gerada", gerador: "misturador_bruto", p: O, x: "0", y: "0", z: "-Embutimento", rot: "0", material: g,
env: { x: "-Face_a_face/2", y: "-Fundo_abaixo", z: "-Raio_corpo", dx: "Face_a_face", dy: "Fundo_abaixo + Saida_acima", dz: "Raio_corpo + Ponta_haste" } },
{ id: "acabamento-dois", nome: "Acabamento dos dois registros (aparente)", forma: "gerada", gerador: "misturador_acabamento", visivel: "se(Com_acabamento; se(Forma <= 3; 1; 0); 0)", material: h, x: "0", y: "0", z: "0", rot: "0",
p: { acab: "1", A: "Entre_registros", cD: "Canopla_diametro", cH: "Canopla_altura", vD: "Volante_diametro", vH: "Volante_altura" },
env: { x: "-Entre_registros/2 - Canopla_diametro/2", y: "-Canopla_diametro/2", z: "0", dx: "Entre_registros + Canopla_diametro", dy: "Canopla_diametro", dz: "Canopla_altura + Volante_altura" } },
{ id: "acabamento-mono", nome: "Acabamento monocomando (aparente)", forma: "gerada", gerador: "misturador_acabamento", visivel: "se(Com_acabamento; se(Forma >= 4; 1; 0); 0)", material: h, x: "0", y: "0", z: "0", rot: "0",
p: { acab: "2", L: "Placa_lado", esp: "Placa_espessura", Yc: "Comando_acima", Yp: "se(Desviador_acima > 0; Comando_acima + 0.0112; Comando_acima)", Yd: "Desviador_acima", Rb: "Raio_barril", Zb: "Ponta_haste*0.72 + Raio_corpo*0.35 - Embutimento", Zh: "Ponta_haste + Raio_corpo*0.35 - Embutimento" },
env: { x: "-Placa_lado/2", y: "Comando_acima - Placa_lado/2", z: "0", dx: "Placa_lado", dy: "Placa_lado", dz: "Ponta_haste - Embutimento + 0.03" } }
];
}
function G() {
var O = function (P) { return { x: P, y: 0, z: 0 }; };
return [
{ id: "af", nome: "Água fria (direita de quem olha)", sistema: "agua_fria", dn: "DN_agua", x: "Face_a_face/2", y: "0", z: "-Embutimento", papel: "entrada", dir: O(1), rosca: "@Rosca_entrada", roscaFemea: true, solda: "@Solda", origemPos: "ficha" },
{ id: "aq", nome: "Água quente (esquerda de quem olha)", sistema: "agua_quente", dn: "DN_agua", x: "-Face_a_face/2", y: "0", z: "-Embutimento", papel: "entrada", dir: O(-1), rosca: "@Rosca_entrada", roscaFemea: true, solda: "@Solda", origemPos: "ficha" },
{ id: "mist", nome: "Água misturada (saída para o chuveiro)", sistema: "agua_quente", dn: "DN_saida", x: "0", y: "Saida_acima", z: "-Embutimento", visivel: "se(Forma = 2; 0; se(Forma = 7; 0; 1))", papel: "saida", dir: { x: 0, y: 1, z: 0 }, rosca: "@Rosca_saida", roscaFemea: true, solda: "@Solda", origemPos: "ficha" },
{ id: "mist2", nome: "Água misturada (saída para a banheira ou a ducha manual)", sistema: "agua_quente", dn: "DN_saida", x: "0", y: "-Fundo_abaixo", z: "-Embutimento", visivel: "se(Forma = 6; 1; 0)", papel: "saida", dir: { x: 0, y: -1, z: 0 }, rosca: "@Rosca_saida", roscaFemea: true, solda: "@Solda", opcional: true, origemPos: "ficha" }
];
}
var H = null;
function I() {
if (H) return c(H);
A();
H = {
id: e, nome: "Misturador de embutir (água fria + quente)", categoria: "loucas", hospedagem: "livre", pset: "RA_Hidro", origem: "HidMistFam", aparelhoPrograma: null, faceParede: 0, embutido: true,
descricao: "Misturador de embutir para chuveiro, banheira e ducha higiênica: o bruto dentro da parede (duas entradas e a saída misturada) e o acabamento aparente. Água quente à esquerda e água fria à direita de quem olha a parede. " +
"Origem no eixo das entradas, na face acabada. O programa coloca e liga sozinho em todo ponto que recebe as duas águas. [Gerada por HidMistFam — não editar à mão.]",
avisos: ["Cotas do Catálogo Geral Docol, páginas 71, 80, 81, 202 e 233. O que o desenho não cota está no Conferir de cada tipo."],
sistemas: ["agua_fria", "agua_quente"], parametros: C(), tipos: E(), solidos: F(), conectores: G(),
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Misturador de embutir para água fria e quente, bruto e acabamento" }
};
return c(H);
}
function J() { return c(p); }
function K(O) { var P; for (P = 0; P < p.length; P++) if (p[P].id === O) { var Q = c(p[P]); Q.cotas = r(p[P]); return Q; } return null; }
function L(O) {
O = O || {}; var P = O.cenario || "chuveiro", Q = Number(O.dn) || 0, R = O.forma || "dois", S = Q > 20 ? 25 : 20, T;
var U = { dois: { 1: 1, 2: 1 }, ppr: { 3: 1 }, mono: { 4: 1, 5: 1, 6: 1, 7: 1 } }[R] || { 1: 1, 2: 1 };
T = p.filter(function (X) { return X.cenario === P && U[X.forma]; });
if (!T.length) T = p.filter(function (X) { return X.cenario === P; });
var V = T.filter(function (X) { return X.dn === S; });
var W = (V.length ? V : T)[0]; return W ? K(W.id) : null;
}
function M(O) { return O === e; }
var N = { VERSAO: 1, FAM_ID: e, FORMA: o, familia: I, modelos: J, modelo: K, escolher: L, ehMisturador: M, registrar: A };
a.HidMistFam = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
