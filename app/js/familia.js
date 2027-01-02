/*RA:5c7fb0dbc79b19567ad6327ba7f5891f:d8860430c73d023cbbac645e0df82bad*/
(function (a) {
"use strict";
var b = {
comprimento: "Comprimento (m)", area: "Área (m²)", volume: "Volume (m³)", angulo: "Ângulo (graus)",
numero: "Número", inteiro: "Inteiro", simnao: "Sim/não", texto: "Texto", material: "Material"
};
var c = {
porta: "Porta", janela: "Janela", pilar: "Pilar", viga: "Viga", mobiliario: "Mobiliário",
equipamento: "Equipamento", loucas: "Louças e metais", estrutural: "Estrutural", generico: "Genérico",
parede: "Parede", laje: "Laje", piso: "Piso",
alvenaria: "Alvenaria estrutural (peças)",
cozinha: "Cozinha", banho: "Banho", lazer: "Lazer e área gourmet", paisagismo: "Paisagismo", guarda_corpo: "Guarda-corpo",
acessorio_tubo: "Acessórios do tubo", dispositivo_eletrico: "Dispositivos elétricos", luminaria: "Luminárias", equipamento_eletrico: "Equipamento elétrico",
conexao_tubo: "Conexões de tubo", conexao_duto: "Conexões de duto", conexao_eletroduto: "Conexões do conduite"
};
var d = { caixa: "Caixa", cilindro: "Cilindro", extrusao: "Extrusão de contorno", revolucao: "Revolução de perfil", gerada: "Forma gerada (louça/equipamento RA)" };
var e = { un: "unidade", m: "metro", m2: "m²", m3: "m³", kg: "kg", h: "hora" };
function f(O) { return O == null ? "" : String(O); }
function g(O) { return Array.isArray(O) ? O : []; }
function h() {
if (a.PartesMoveis) return a.PartesMoveis;
if (typeof require === "function") { try { return require("./partesmoveis.js"); } catch (O) { return null; } }
return null;
}
function i(O) { return /^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(f(O)); }
function j(O) { return f(O).toLowerCase(); }
var k = {
se: { n: 3 }, min: { n: -1 }, max: { n: -1 }, arred: { n: -1 }, raiz: { n: 1 }, abs: { n: 1 },
teto: { n: 1 }, piso: { n: 1 }, sen: { n: 1 }, cos: { n: 1 }, tan: { n: 1 }, pi: { n: 0 }
};
function l(O) {
var P = [], Q = 0, R = f(O);
while (Q < R.length) {
var S = R.charAt(Q);
if (/\s/.test(S)) { Q++; continue; }
if (/[0-9]/.test(S) || ((S === "," || S === ".") && /[0-9]/.test(R.charAt(Q + 1)))) {
var T = Q, U = false;
while (T < R.length && (/[0-9]/.test(R.charAt(T)) || (!U && (R.charAt(T) === "," || R.charAt(T) === ".") && /[0-9]/.test(R.charAt(T + 1))))) {
if (R.charAt(T) === "," || R.charAt(T) === ".") U = true; T++;
}
P.push({ t: "num", v: parseFloat(R.slice(Q, T).replace(",", ".")) }); Q = T; continue;
}
if (/[A-Za-zÀ-ÿ_]/.test(S)) {
var V = Q; while (V < R.length && /[A-Za-zÀ-ÿ0-9_]/.test(R.charAt(V))) V++;
P.push({ t: "id", v: R.slice(Q, V) }); Q = V; continue;
}
var W = R.substr(Q, 2);
if (W === "<=" || W === ">=" || W === "<>") { P.push({ t: "op", v: W }); Q += 2; continue; }
if ("+-*/^()<>=;".indexOf(S) >= 0) { P.push({ t: S === "(" || S === ")" || S === ";" ? S : "op", v: S }); Q++; continue; }
throw new Error("caractere inválido \"" + S + "\" na fórmula");
}
return P;
}
function m(O) {
var P = l(O), Q = 0;
if (!P.length) throw new Error("fórmula vazia");
function R() { return P[Q]; }
function S(aa, ba) { var ca = P[Q]; if (!ca || ca.t !== aa || (ba != null && j(ca.v) !== ba)) throw new Error("esperava " + (ba || aa) + (ca ? " e veio \"" + ca.v + "\"" : " no fim")); Q++; return ca; }
function T() { var aa = U(); while (R() && R().t === "id" && j(R().v) === "ou") { Q++; aa = { k: "ou", a: aa, b: U() }; } return aa; }
function U() { var aa = V(); while (R() && R().t === "id" && j(R().v) === "e") { Q++; aa = { k: "e", a: aa, b: V() }; } return aa; }
function V() {
var aa = W(), ba = R();
if (ba && ba.t === "op" && ["<", ">", "<=", ">=", "=", "<>"].indexOf(ba.v) >= 0) { Q++; return { k: "cmp", op: ba.v, a: aa, b: W() }; }
return aa;
}
function W() { var aa = X(); while (R() && R().t === "op" && (R().v === "+" || R().v === "-")) { var ba = P[Q++].v; aa = { k: "bin", op: ba, a: aa, b: X() }; } return aa; }
function X() { var aa = Y(); while (R() && R().t === "op" && (R().v === "*" || R().v === "/")) { var ba = P[Q++].v; aa = { k: "bin", op: ba, a: aa, b: Y() }; } return aa; }
function Y() { var aa = Z(); if (R() && R().t === "op" && R().v === "^") { Q++; return { k: "bin", op: "^", a: aa, b: Y() }; } return aa; }
function Z() {
var aa = R();
if (aa && aa.t === "op" && aa.v === "-") { Q++; return { k: "neg", a: Z() }; }
if (aa && aa.t === "op" && aa.v === "+") { Q++; return Z(); }
if (aa && aa.t === "id" && j(aa.v) === "nao") { Q++; return { k: "nao", a: Z() }; }
return _();
}
function _() {
var aa = R(); if (!aa) throw new Error("fórmula incompleta");
if (aa.t === "num") { Q++; return { k: "num", v: aa.v }; }
if (aa.t === "(") { Q++; var ba = T(); S(")"); return ba; }
if (aa.t === "id") {
Q++;
var ca = j(aa.v);
if (ca === "sim" || ca === "verdadeiro") return { k: "num", v: 1 };
if (ca === "nao" || ca === "falso") return { k: "num", v: 0 };
if (R() && R().t === "(") {
if (!k[ca]) throw new Error("função desconhecida \"" + aa.v + "\"");
Q++; var da = [];
if (!(R() && R().t === ")")) { da.push(T()); while (R() && R().t === ";") { Q++; da.push(T()); } }
S(")");
var ea = k[ca];
if (ea.n >= 0 && da.length !== ea.n) throw new Error(aa.v + "() precisa de " + ea.n + " argumento(s); veio " + da.length);
if (ea.n < 0 && !da.length) throw new Error(aa.v + "() precisa de argumento");
return { k: "fn", f: ca, args: da };
}
return { k: "ref", nome: aa.v };
}
throw new Error("não esperava \"" + aa.v + "\"");
}
var $ = T();
if (Q < P.length) throw new Error("sobrou \"" + P[Q].v + "\" no fim da fórmula");
return $;
}
function n(O, P) {
P = P || {};
if (!O) return P;
if (O.k === "ref") P[j(O.nome)] = O.nome;
["a", "b"].forEach(function (Q) { if (O[Q]) n(O[Q], P); });
g(O.args).forEach(function (Q) { n(Q, P); });
return P;
}
function o(O, P) {
switch (O.k) {
case "num": return O.v;
case "ref": {
var Q = j(O.nome);
if (!Object.prototype.hasOwnProperty.call(P, Q)) throw new Error("parâmetro \"" + O.nome + "\" não existe");
var R = P[Q]; if (typeof R === "boolean") return R ? 1 : 0;
if (typeof R !== "number") throw new Error("\"" + O.nome + "\" não é número");
return R;
}
case "neg": return -o(O.a, P);
case "nao": return o(O.a, P) ? 0 : 1;
case "e": return (o(O.a, P) && o(O.b, P)) ? 1 : 0;
case "ou": return (o(O.a, P) || o(O.b, P)) ? 1 : 0;
case "cmp": {
var S = o(O.a, P), T = o(O.b, P), U = 1e-9;
switch (O.op) { case "<": return S < T - U ? 1 : 0; case ">": return S > T + U ? 1 : 0; case "<=": return S <= T + U ? 1 : 0;
case ">=": return S >= T - U ? 1 : 0; case "=": return Math.abs(S - T) <= U ? 1 : 0; default: return Math.abs(S - T) > U ? 1 : 0; }
}
case "bin": {
var V = o(O.a, P), W = o(O.b, P);
if (O.op === "+") return V + W; if (O.op === "-") return V - W; if (O.op === "*") return V * W;
if (O.op === "/") { if (W === 0) throw new Error("divisão por zero"); return V / W; }
return Math.pow(V, W);
}
case "fn": {
if (O.f === "se") return o(O.args[0], P) ? o(O.args[1], P) : o(O.args[2], P);
var X = O.args.map(function (_) { return o(_, P); });
switch (O.f) {
case "min": return Math.min.apply(null, X); case "max": return Math.max.apply(null, X);
case "arred": { var Y = X.length > 1 ? Math.round(X[1]) : 0, Z = Math.pow(10, Y); return Math.round(X[0] * Z) / Z; }
case "raiz": if (X[0] < 0) throw new Error("raiz de número negativo"); return Math.sqrt(X[0]);
case "abs": return Math.abs(X[0]); case "teto": return Math.ceil(X[0]); case "piso": return Math.floor(X[0]);
case "sen": return Math.sin(X[0] * Math.PI / 180); case "cos": return Math.cos(X[0] * Math.PI / 180); case "tan": return Math.tan(X[0] * Math.PI / 180);
case "pi": return Math.PI;
}
}
}
throw new Error("expressão inválida");
}
function p(O, P) {
var Q = {}; Object.keys(P || {}).forEach(function (S) { Q[j(S)] = P[S]; });
var R = o(m(O), Q);
if (!isFinite(R)) throw new Error("o resultado não é um número finito");
return R;
}
function q(O, P) {
O = s(O);
var Q = [], R = [];
if (!O || typeof O !== "object") return { ok: false, erros: ["família vazia"], avisos: [] };
if (!f(O.nome).trim()) Q.push("a família precisa de nome");
if (O.categoria && !c[O.categoria]) R.push("categoria \"" + O.categoria + "\" desconhecida — tratada como genérico");
var S = {};
g(O.parametros).forEach(function (X, Y) {
if (!i(X.nome)) Q.push("parâmetro " + (Y + 1) + ": nome \"" + f(X.nome) + "\" inválido (letras, números e _; sem espaço)");
else if (S[j(X.nome)]) Q.push("parâmetro \"" + X.nome + "\" repetido");
else if (k[j(X.nome)] || ["e", "ou", "nao", "sim", "verdadeiro", "falso"].indexOf(j(X.nome)) >= 0) Q.push("\"" + X.nome + "\" é palavra reservada da fórmula");
S[j(X.nome)] = X;
if (X.tipoDado && !b[X.tipoDado]) Q.push("parâmetro \"" + X.nome + "\": tipo de dado \"" + X.tipoDado + "\" desconhecido");
if (X.escopo && X.escopo !== "tipo" && X.escopo !== "instancia") Q.push("parâmetro \"" + X.nome + "\": escopo deve ser tipo ou instância");
if (X.formula) { try { m(X.formula); } catch (Z) { Q.push("fórmula de \"" + X.nome + "\": " + Z.message); } }
});
var T = y(O);
if (T.ciclo) Q.push("as fórmulas dependem umas das outras em círculo: " + T.ciclo.join(" → "));
g(O.parametros).forEach(function (X) {
if (!X.formula) return;
try { Object.keys(n(m(X.formula))).forEach(function (Y) { if (!S[Y]) Q.push("fórmula de \"" + X.nome + "\" usa \"" + Y + "\", que não existe"); }); } catch (Y) {}
});
var U = {};
g(O.tipos).forEach(function (X) {
if (!f(X.nome).trim()) Q.push("um tipo está sem nome");
if (U[X.id]) Q.push("tipo \"" + X.nome + "\" com id repetido"); U[X.id] = 1;
Object.keys(X.valores || {}).forEach(function (Y) {
var Z = S[j(Y)];
if (!Z) Q.push("tipo \"" + X.nome + "\" dá valor a \"" + Y + "\", que não existe");
else if (Z.formula) R.push("tipo \"" + X.nome + "\": \"" + Y + "\" tem fórmula — o valor do tipo é ignorado");
});
});
if (!g(O.tipos).length) R.push("a família não tem tipo — será criado o tipo \"Padrão\"");
g(O.solidos).forEach(function (X, Y) {
if (!d[X.forma]) { Q.push("sólido " + (Y + 1) + ": forma \"" + f(X.forma) + "\" desconhecida"); return; }
x(X).forEach(function (aa) {
if (X[aa] == null || X[aa] === "") return;
try { Object.keys(n(m(String(X[aa])))).forEach(function (ba) { if (!S[ba]) Q.push("sólido \"" + (X.nome || Y + 1) + "\", " + aa + ": usa \"" + ba + "\", que não existe"); }); }
catch (ba) { Q.push("sólido \"" + (X.nome || Y + 1) + "\", " + aa + ": " + ba.message); }
});
if (X.forma === "revolucao") {
var Z = "sólido \"" + (X.nome || Y + 1) + "\"";
if (g(X.perfil).length < 2) Q.push(Z + ": o perfil da revolução precisa de 2 pontos ou mais");
g(X.perfil).forEach(function (aa, ba) {
[0, 1].forEach(function (ca) {
if (!aa || aa[ca] == null || aa[ca] === "") { Q.push(Z + ": ponto " + (ba + 1) + " do perfil incompleto"); return; }
try { Object.keys(n(m(String(aa[ca])))).forEach(function (da) { if (!S[da]) Q.push(Z + ", perfil: usa \"" + da + "\", que não existe"); }); }
catch (da) { Q.push(Z + ", perfil: " + da.message); }
});
});
if (X.segmentos != null && !(X.segmentos >= z && X.segmentos <= A)) Q.push(Z + ": segmentos da revolução entre " + z + " e " + A);
}
if (X.forma === "gerada") {
var _ = "sólido \"" + (X.nome || Y + 1) + "\"";
if (!f(X.gerador)) Q.push(_ + ": falta o nome do gerador da forma");
else { var $ = D(X.gerador); if ($ && !$.existe(X.gerador)) Q.push(_ + ": gerador \"" + X.gerador + "\" desconhecido"); }
Object.keys(X.p || {}).forEach(function (aa) {
if (typeof X.p[aa] === "string" && X.p[aa].charAt(0) === "@") { if (!S[j(X.p[aa].slice(1))]) Q.push(_ + ", " + aa + ": usa \"" + X.p[aa].slice(1) + "\", que não existe"); return; }
try { Object.keys(n(m(String(X.p[aa])))).forEach(function (ba) { if (!S[ba]) Q.push(_ + ", " + aa + ": usa \"" + ba + "\", que não existe"); }); }
catch (ba) { Q.push(_ + ", " + aa + ": " + ba.message); }
});
}
if (X.forma === "extrusao" && g(X.contorno).length < 3) Q.push("sólido \"" + (X.nome || Y + 1) + "\": o contorno precisa de 3 pontos ou mais");
});
v(O, S, Q, R, P);
if (O.hospedagem === "parede" && O.geometria !== "malha" && !(O.abertura && O.abertura.largura && O.abertura.altura)) Q.push("família hospedada em parede precisa dizer a largura e a altura do vão");
var V = O.quantitativo || {};
if (V.unidade && !e[V.unidade]) R.push("quantitativo: unidade \"" + V.unidade + "\" fora da lista (" + Object.keys(e).join(", ") + ")");
var W = {};
g(O.servicos).forEach(function (X, Y) {
var Z = "serviço " + (X && X.id ? "\"" + X.id + "\"" : (Y + 1));
if (!X || !i(X.id)) { Q.push(Z + ": id inválido (letras, números e _)"); return; }
if (W[j(X.id)]) Q.push(Z + " repetido"); W[j(X.id)] = 1;
if (!e[X.unidade]) Q.push(Z + ": unidade \"" + f(X.unidade) + "\" desconhecida");
if (X.quantidade == null || X.quantidade === "") Q.push(Z + ": falta a fórmula da quantidade");
else { try { Object.keys(n(m(String(X.quantidade)))).forEach(function (_) { if (!S[_]) Q.push(Z + ": usa \"" + _ + "\", que não existe"); }); } catch (_) { Q.push(Z + ": " + _.message); } }
});
g(O.tipos).forEach(function (X) {
if (X.codigo != null && typeof X.codigo !== "string" && typeof X.codigo !== "number") Q.push("tipo \"" + X.nome + "\": código precisa ser texto");
Object.keys(X.codigos || {}).forEach(function (Y) { if (!W[j(Y)]) R.push("tipo \"" + X.nome + "\" dá código ao serviço \"" + Y + "\", que não existe"); });
});
return { ok: !Q.length, erros: Q, avisos: R };
}
function r() { return a.EsquadriaReal || (typeof require === "function" ? (function () { try { return require("./esquadriareal.js"); } catch (O) { return null; } })() : null); }
function s(O) {
if (!O || O.geometria) return O;
if (O.categoria !== "porta" && O.categoria !== "janela") return O;
if (g(O.partesMoveis).length) {
var P = r(), Q = P ? P.partesDeHoje(O) : null; if (!Q) return O;
var R = {}; Object.keys(O).forEach(function (aa) { R[aa] = O[aa]; }); R.partesMoveis = Q; return R;
}
var S = a.FamiliasRA || (typeof require === "function" ? (function () { try { return require("./familiasra.js"); } catch (aa) { return null; } })() : null);
var T = S && S.baseDePartes ? S.baseDePartes(O) : null;
if (!T) return O;
var U = {}; Object.keys(O).forEach(function (aa) { U[aa] = O[aa]; });
var V = {}, W = {}, X = [], Y = {};
g(O.parametros).forEach(function (aa) { V[j(aa.nome)] = 1; });
g(T.parametros).forEach(function (aa) { W[j(aa.nome)] = aa; });
function Z(aa) { try { Object.keys(n(m(String(aa)))).forEach(function (ba) { Y[ba] = 1; }); } catch (ba) {} }
T.partesMoveis.forEach(function (aa) { u(aa).forEach(function (ba) { Z(ba[1]); }); });
Y.aberto = 1; Y.abertura = 1;
var _ = true, $ = [];
while (_) {
_ = false;
Object.keys(Y).forEach(function (aa) {
if (V[aa] || !W[aa]) return;
V[aa] = 1; $.push(W[aa]); _ = true;
if (W[aa].formula) Z(W[aa].formula);
});
}
U.parametros = g(O.parametros).concat($);
U.partesMoveis = T.partesMoveis;
U.partesHerdadas = true;
return U;
}
var t = { eixo: ["x", "y", "z"], dir: ["x", "y", "z"], vetor: ["x", "y", "z"] };
function u(O) {
var P = [];
["eixo", "dir", "vetor"].forEach(function (Q) { if (O[Q]) t[Q].forEach(function (R) { if (O[Q][R] != null && O[Q][R] !== "") P.push([Q + "." + R, O[Q][R]]); }); });
if (O.janela) { if (O.janela.ini != null) P.push(["janela.ini", O.janela.ini]); if (O.janela.fim != null) P.push(["janela.fim", O.janela.fim]); }
["angulo", "sentido", "curso"].forEach(function (Q) { if (O[Q] != null && O[Q] !== "") P.push([Q, O[Q]]); });
return P;
}
function v(O, P, Q, R, S) {
var T = g(O.partesMoveis);
if (!T.length) return;
var U = h();
if (!U) { R.push("partes móveis ignoradas: o motor (js/partesmoveis.js) não carregou"); return; }
var V = {}, W = {}, X = Q.length;
g(O.solidos).forEach(function (Z) { if (Z && Z.id != null) W[String(Z.id)] = 1; });
T.forEach(function (Z, _) {
var $ = "parte móvel " + (Z && Z.id ? "\"" + Z.id + "\"" : (_ + 1));
if (!Z || !i(Z.id)) { Q.push($ + ": id inválido (letras, números e _)"); return; }
if (V[j(Z.id)]) Q.push($ + " repetida"); V[j(Z.id)] = 1;
var aa = U.TIPOS[Z.tipo];
if (!aa) { Q.push($ + ": tipo \"" + f(Z.tipo) + "\" desconhecido (" + Object.keys(U.TIPOS).join(", ") + ")"); return; }
if (!O.geometria) {
if (!g(Z.solidos).length) Q.push($ + ": nenhum sólido na parte");
g(Z.solidos).forEach(function (ba) { if (!W[String(ba)]) Q.push($ + ": o sólido \"" + ba + "\" não existe"); });
}
if (aa.mov === "rotacao" || aa.mov === "composto") { if (!Z.eixo) Q.push($ + ": falta o eixo (ponto x, y, z)"); if (Z.angulo == null || Z.angulo === "") Q.push($ + ": falta o ângulo de abertura"); }
if (aa.mov === "composto" || aa.mov === "translacao") { if (!Z.vetor) Q.push($ + ": falta o vetor do movimento"); if (Z.curso == null || Z.curso === "") Q.push($ + ": falta o curso"); }
u(Z).forEach(function (ba) {
try { Object.keys(n(m(String(ba[1])))).forEach(function (ca) { if (!P[ca]) Q.push($ + ", " + ba[0] + ": usa \"" + ca + "\", que não existe"); }); }
catch (ca) { Q.push($ + ", " + ba[0] + ": " + ca.message); }
});
});
if (Q.length === X && !(S && S.semNumerico)) {
var Y = I(O, g(O.tipos).length ? O.tipos[0].id : null, {}, { semNumerico: true });
if (Y && Y.errosPartes) Y.errosPartes.forEach(function (Z) { Q.push(Z); });
}
}
function w(O, P, Q, R, S) {
var T = h(), U = g(O.partesMoveis), V = [], W = {};
if (!U.length || !T) return V;
Q.forEach(function (Y) { W[String(Y.id)] = 1; });
U.forEach(function (Y) {
var Z = T.TIPOS[Y.tipo]; if (!Z) return;
if (g(Y.solidos).length && !Y.solidos.some(function (ba) { return W[String(ba)]; })) return;
function _(ba, ca) { return ba ? [P(ba.x, ca ? ca[0] : 0), P(ba.y, ca ? ca[1] : 0), P(ba.z, ca ? ca[2] : 0)] : null; }
var $ = { id: Y.id, nome: Y.nome, tipo: Y.tipo, solidos: Y.solidos, geoEstado: !!Y.geoEstado, grupo: Y.grupo };
if (Z.mov === "rotacao" || Z.mov === "composto") { $.eixo = _(Y.eixo); $.dir = Y.dir ? _(Y.dir) : null; $.angulo = P(Y.angulo, NaN); $.sentido = P(Y.sentido, 1); }
if (Z.mov === "composto" || Z.mov === "translacao") { $.vetor = _(Y.vetor); $.curso = P(Y.curso, NaN); }
if (Y.janela) $.janela = [P(Y.janela.ini, 0), P(Y.janela.fim, 1)];
var aa = T.normalizar($);
if (!aa.ok) { aa.erros.forEach(function (ba) { S.push(ba); }); return; }
V.push(aa.parte);
});
var X = T.checar(V, R);
X.erros.forEach(function (Y) { S.push(Y); });
return V;
}
function x(O) {
var P = ["x", "y", "z", "rot", "visivel"];
if (O.forma === "caixa") return P.concat(["dx", "dy", "dz"]);
if (O.forma === "cilindro") return P.concat(["raio", "altura"]);
if (O.forma === "revolucao") return P.concat(["ex", "ez"]);
if (O.forma === "gerada") return P;
return P.concat(["altura"]);
}
function y(O) {
var P = {}, Q = {};
g(O.parametros).forEach(function (W) { P[j(W.nome)] = W; });
Object.keys(P).forEach(function (W) {
var X = P[W]; Q[W] = [];
if (X.formula) { try { Q[W] = Object.keys(n(m(X.formula))).filter(function (Y) { return P[Y]; }); } catch (Y) { Q[W] = []; } }
});
var R = [], S = {}, T = [], U = null;
function V(W) {
if (U) return;
if (S[W] === 2) return;
if (S[W] === 1) { var X = T.indexOf(W); U = T.slice(X).concat([W]).map(function (Y) { return P[Y].nome; }); return; }
S[W] = 1; T.push(W);
Q[W].forEach(V);
T.pop(); S[W] = 2; R.push(W);
}
Object.keys(P).forEach(V);
return { ordem: R, ciclo: U };
}
var z = 6, A = 48, B = 24;
function C(O, P, Q) {
var R = "sólido \"" + (O.nome || O.id) + "\"";
var S = g(O.perfil).map(function (Na) { return [P(Na[0], 0), P(Na[1], 0)]; });
var T = O.segmentos != null ? Math.round(O.segmentos) : B, U = P(O.ex, 1), V = P(O.ez, 1), W = 1e-9;
if (!(U > 0) || !(V > 0)) { Q.push(R + ": escala da revolução ≤ 0"); return null; }
var X = -1; S.forEach(function (Na, Oa) { if (X < 0 && !(Na[0] >= 0)) X = Oa; });
if (X >= 0) { Q.push(R + ": o ponto " + (X + 1) + " do perfil está do lado NEGATIVO do eixo (raio " + S[X][0] + "); o raio é a distância ao eixo e não pode ser negativo"); return null; }
var Y = -1; S.forEach(function (Na, Oa) { if (Y < 0 && Oa > 0 && Math.abs(Na[0] - S[Oa - 1][0]) <= W && Math.abs(Na[1] - S[Oa - 1][1]) <= W) Y = Oa; });
if (Y >= 0) { Q.push(R + ": os pontos " + Y + " e " + (Y + 1) + " do perfil são iguais (segmento sem comprimento); apague um deles"); return null; }
if (O.fechar === "perfil") S.push([S[0][0], S[0][1]]);
else {
if (S[0][0] > W) S.unshift([0, S[0][1]]);
if (S[S.length - 1][0] > W) S.push([0, S[S.length - 1][1]]);
}
var Z = S.length - 1, _ = O.fechar === "perfil";
function $(Na, Oa, Pa) { var Qa = (Oa[0] - Na[0]) * (Pa[1] - Na[1]) - (Oa[1] - Na[1]) * (Pa[0] - Na[0]); return Math.abs(Qa) <= W ? 0 : (Qa > 0 ? 1 : -1); }
function aa(Na, Oa, Pa) { return Math.min(Na[0], Oa[0]) - W <= Pa[0] && Pa[0] <= Math.max(Na[0], Oa[0]) + W && Math.min(Na[1], Oa[1]) - W <= Pa[1] && Pa[1] <= Math.max(Na[1], Oa[1]) + W; }
function ba(Na, Oa, Pa, Qa) {
var Ra = $(Na, Oa, Pa), Sa = $(Na, Oa, Qa), Ta = $(Pa, Qa, Na), Ua = $(Pa, Qa, Oa);
if (Ra !== Sa && Ta !== Ua) return true;
return (Ra === 0 && aa(Na, Oa, Pa)) || (Sa === 0 && aa(Na, Oa, Qa)) || (Ta === 0 && aa(Pa, Qa, Na)) || (Ua === 0 && aa(Pa, Qa, Oa));
}
for (var ca = 0; ca < Z; ca++) for (var da = ca + 2; da < Z; da++) {
if (_ && ca === 0 && da === Z - 1) continue;
if (ba(S[ca], S[ca + 1], S[da], S[da + 1])) { Q.push(R + ": o perfil se cruza (trecho " + (ca + 1) + " com o trecho " + (da + 1) + "); o sólido sairia com volume errado"); return null; }
}
var ea = O.eixo === "x" || O.eixo === "z" ? O.eixo : "y", fa = [], ga = [], ha, ia;
function ja(Na, Oa, Pa) {
var Qa = Na * Math.cos(Pa) * U, Ra = Na * Math.sin(Pa) * V;
if (ea === "x") return [Oa, Qa, Ra];
if (ea === "z") return [Qa, Ra, Oa];
return [Qa, Oa, Ra];
}
function ka(Na) { for (var Oa = 0; Oa < T; Oa++) { var Pa = ja(Na[0], Na[1], 2 * Math.PI * Oa / T); fa.push(Pa[0], Pa[1], Pa[2]); } }
for (ha = 0; ha + 1 < S.length; ha++) {
var la = S[ha][0], ma = S[ha + 1][0];
if (la <= W && ma <= W) continue;
var na = fa.length / 3, oa = na + T;
ka(S[ha]); ka(S[ha + 1]);
for (ia = 0; ia < T; ia++) {
var pa = (ia + 1) % T, qa = na + ia, ra = na + pa, sa = oa + ia, ta = oa + pa;
if (la > W && ma > W) ga.push(qa, sa, ta, qa, ta, ra);
else if (la <= W) ga.push(qa, sa, ta);
else ga.push(qa, sa, ra);
}
}
var ua = [];
for (ha = 0; ha + 2 < ga.length; ha += 3) {
var va = ga[ha] * 3, ca = ga[ha + 1] * 3, da = ga[ha + 2] * 3;
var wa = fa[ca] - fa[va], xa = fa[ca + 1] - fa[va + 1], ya = fa[ca + 2] - fa[va + 2], za = fa[da] - fa[va], Aa = fa[da + 1] - fa[va + 1], Ba = fa[da + 2] - fa[va + 2];
var Ca = xa * Ba - ya * Aa, Da = ya * za - wa * Ba, Ea = wa * Aa - xa * za;
if (Ca * Ca + Da * Da + Ea * Ea > 1e-24) ua.push(ga[ha], ga[ha + 1], ga[ha + 2]);
}
ga = ua;
if (!ga.length) { Q.push(R + ": o perfil não gera superfície"); return null; }
var Fa = 0, Ga, va, ca, da;
for (Ga = 0; Ga + 2 < ga.length; Ga += 3) {
va = ga[Ga] * 3; ca = ga[Ga + 1] * 3; da = ga[Ga + 2] * 3;
Fa += fa[va] * (fa[ca + 1] * fa[da + 2] - fa[ca + 2] * fa[da + 1]) - fa[va + 1] * (fa[ca] * fa[da + 2] - fa[ca + 2] * fa[da]) + fa[va + 2] * (fa[ca] * fa[da + 1] - fa[ca + 1] * fa[da]);
}
Fa = Fa / 6;
if (Fa < 0) { for (ha = 0; ha + 2 < ga.length; ha += 3) { var Ha = ga[ha + 1]; ga[ha + 1] = ga[ha + 2]; ga[ha + 2] = Ha; } Fa = -Fa; }
var Ia = P(O.rot, 0) * Math.PI / 180;
if (Ia) { var Ja = Math.cos(Ia), Ka = Math.sin(Ia); for (ha = 0; ha + 2 < fa.length; ha += 3) { var La = fa[ha], Ma = fa[ha + 2]; fa[ha] = La * Ja + Ma * Ka; fa[ha + 2] = -La * Ka + Ma * Ja; } }
for (ha = 0; ha < fa.length; ha++) fa[ha] = Math.round(fa[ha] * 1e6) / 1e6;
return { forma: "malha", origemForma: "revolucao", suave: true, x: P(O.x, 0), y: P(O.y, 0), z: P(O.z, 0), rot: 0, v: fa, f: ga, volume: Fa };
}
function D(O) {
if (N.geradorForcado !== undefined) return N.geradorForcado;
if (/^ele_/.test(String(O || ""))) { if (a.EleFoto) return a.EleFoto; if (typeof require === "function") { try { return require("./elefoto.js"); } catch (P) { return null; } } return null; }
if (a.HidLouca) return a.HidLouca;
if (typeof require === "function") { try { return require("./hidlouca.js"); } catch (P) { return null; } }
return null;
}
function E(O, P, Q, R, S) {
var T = "sólido \"" + (O.nome || O.id) + "\"", U = D(O.gerador), V = {}, W = { x: P(O.x, 0), y: P(O.y, 0), z: P(O.z, 0) };
Object.keys(O.p || {}).forEach(function (ga) { var ha = O.p[ga]; V[ga] = typeof ha === "string" && ha.charAt(0) === "@" ? Q(ha.slice(1)) : P(ha, 0); });
if (!U) {
var X = O.env || null;
if (!X) { R.push(T + ": o gerador de forma (" + (/^ele_/.test(O.gerador) ? "js/elefoto.js" : "js/hidlouca.js") + ") não carregou"); return []; }
return [{ id: O.id, nome: O.nome || "", forma: "caixa", x: W.x + P(X.x, 0), y: W.y + P(X.y, 0), z: W.z + P(X.z, 0), rot: 0, dx: P(X.dx, 0.1), dy: P(X.dy, 0.1), dz: P(X.dz, 0.1), material: Q(O.material), cor: "" }];
}
var Y = [], Z;
for (Z = 0; Z < (U.NIVEIS || 1); Z++) {
var _ = U.gerar(O.gerador, V, { nivel: Z });
if (!_.ok) { R.push(T + ": " + _.erros.join("; ")); return []; }
Y.push(_.partes);
if (Z === 0 && _.interior && S) S.$interior = _.interior;
if (Z === 0 && _.caixaTracado && S && !P(O.rot, 0)) { var $ = _.caixaTracado; S[O.id] = { x0: W.x + $.x0, y0: W.y + $.y0, z0: W.z + $.z0, x1: W.x + $.x1, y1: W.y + $.y1, z1: W.z + $.z1 }; }
}
var aa = P(O.rot, 0) * Math.PI / 180, ba = Math.cos(aa), ca = Math.sin(aa);
function da(ga) {
var ha = {}, ia = [];
ga.forEach(function (ja) {
var ka = ja.material === "@" ? Q(O.material) : ja.material, la = ka + (ja.acessorio ? "|acessorio" : "") + (ja.marca ? "|marca|" + ja.marca.texto + "|" + ja.marca.cor : "") + (/\(interno\)/.test(String(ja.nome || "")) ? "|interno" : "");
if (!ha[la]) { ha[la] = { material: ka, acessorio: !!ja.acessorio, interno: /\(interno\)/.test(String(ja.nome || "")), v: [], f: [], volume: 0, partes: [] }; if (ja.marca) { ha[la].marca = ja.marca; ha[la].uv = []; } ia.push(la); }
var ma = ha[la], na = ma.v.length / 3, oa;
if (ma.uv) ma.uv.push.apply(ma.uv, ja.uv || []);
for (oa = 0; oa + 2 < ja.v.length; oa += 3) {
var pa = ja.v[oa], qa = ja.v[oa + 2];
ma.v.push(aa ? Math.round((pa * ba + qa * ca) * 1e6) / 1e6 : pa, ja.v[oa + 1], aa ? Math.round((-pa * ca + qa * ba) * 1e6) / 1e6 : qa);
}
if (ja.esc) { if (!ma.esc) { ma.esc = []; for (oa = 0; oa < na; oa++) ma.esc.push(0); } ma.esc.push.apply(ma.esc, ja.esc); } else if (ma.esc) for (oa = 0; oa < ja.v.length / 3; oa++) ma.esc.push(0);
for (oa = 0; oa < ja.f.length; oa++) ma.f.push(ja.f[oa] + na);
ma.volume += ja.volume; ma.partes.push(ja.id);
return ma;
});
return { gs: ha, ordem: ia };
}
var ea = da(Y[0]), fa = Y.slice(1).map(da);
return ea.ordem.map(function (ga) {
var ha = ea.gs[ga], ia = { id: O.id + ":" + ga, nome: (O.nome || "") + (ha.acessorio ? " — acessórios" : ""), forma: "malha", origemForma: "gerada", gerador: O.gerador, suave: true,
x: W.x, y: W.y, z: W.z, rot: 0, v: ha.v, f: ha.f, volume: ha.volume, material: ha.material, cor: O.cor || "", partes: ha.partes };
if (ha.acessorio) ia.acessorio = true;
if (ha.interno) ia.interno = true;
if (ha.marca) { ia.marca = ha.marca; ia.uv = ha.uv; }
if (ha.esc) ia.esc = ha.esc;
ia.lod = fa.map(function (ja) { var ka = ja.gs[ga]; return ka ? (ka.esc ? { v: ka.v, f: ka.f, esc: ka.esc } : { v: ka.v, f: ka.f }) : { v: [], f: [] }; });
return ia;
});
}
function F(O) {
var P = 0;
g(O && O.solidos).forEach(function (Q) {
if (Q.forma === "caixa") P += 12;
else if (Q.forma === "cilindro") P += 28 * 4;
else if (Q.forma === "malha") P += Q.f.length / 3;
else { var R = g(Q.contorno).length; P += Math.max(0, 2 * (R - 2)) + 2 * R; }
});
return P;
}
function G(O, P) {
var Q = g(O.tipos);
for (var R = 0; R < Q.length; R++) if (Q[R].id === P) return Q[R];
return Q[0] || { id: "padrao", nome: "Padrão", valores: {} };
}
function H(O, P) {
if (O.tipoDado === "texto" || O.tipoDado === "material") return P == null ? "" : String(P);
if (O.tipoDado === "simnao") return P === true || P === 1 || P === "1" || j(P) === "sim" || j(P) === "true";
var Q = typeof P === "number" ? P : parseFloat(f(P).replace(",", "."));
if (!isFinite(Q)) Q = 0;
return O.tipoDado === "inteiro" ? Math.round(Q) : Q;
}
function I(O, P, Q, R) {
O = s(O);
var S = q(O, { semNumerico: true });
if (!S.ok) return { ok: false, erros: S.erros };
var T = G(O, P), U = Q || {}, V = {}, W = {}, X = [];
var Y = {}; g(O.parametros).forEach(function (Ca) { Y[j(Ca.nome)] = Ca; });
Object.keys(Y).forEach(function (Ca) {
var Da = Y[Ca], Ea = Da.valor;
var Fa = J(T.valores, Da.nome); if (Fa !== undefined) Ea = Fa;
if (Da.escopo !== "instancia" && !Da.formula && U.$tipo) { var Ga = J(U.$tipo, Da.nome); if (Ga !== undefined) Ea = Ga; }
if (Da.escopo === "instancia") { var Ha = J(U, Da.nome); if (Ha !== undefined) Ea = Ha; }
V[Ca] = H(Da, Ea);
});
y(O).ordem.forEach(function (Ca) {
var Da = Y[Ca]; if (!Da.formula) return;
try { var Ea = o(m(Da.formula), V); if (!isFinite(Ea)) throw new Error("resultado não finito"); V[Ca] = Da.tipoDado === "simnao" ? !!Ea : (Da.tipoDado === "inteiro" ? Math.round(Ea) : Ea); }
catch (Fa) { X.push("\"" + Da.nome + "\": " + Fa.message); }
});
Object.keys(Y).forEach(function (Ca) { W[Y[Ca].nome] = V[Ca]; });
function Z(Ca, Da) {
if (Ca == null || Ca === "") return Da;
if (typeof Ca === "number") return Ca;
try { var Ea = o(m(String(Ca)), V); return isFinite(Ea) ? Ea : Da; } catch (Fa) { X.push(Fa.message + " (\"" + Ca + "\")"); return Da; }
}
function _(Ca) {
if (Ca == null || Ca === "") return "";
var Da = Y[j(Ca)]; return Da ? String(V[j(Ca)]) : String(Ca);
}
var $ = [], aa = {};
g(O.solidos).forEach(function (Ca) {
if (!Z(Ca.visivel, 1)) return;
var Da = { id: Ca.id, nome: Ca.nome || "", forma: Ca.forma, x: Z(Ca.x, 0), y: Z(Ca.y, 0), z: Z(Ca.z, 0), rot: Z(Ca.rot, 0), material: _(Ca.material), cor: Ca.cor || "" };
if (Ca.forma === "caixa") { Da.dx = Z(Ca.dx, 0.1); Da.dy = Z(Ca.dy, 0.1); Da.dz = Z(Ca.dz, 0.1); }
else if (Ca.forma === "cilindro") { Da.raio = Z(Ca.raio, 0.05); Da.altura = Z(Ca.altura, 1); Da.eixo = Ca.eixo === "x" || Ca.eixo === "z" ? Ca.eixo : "y"; }
else if (Ca.forma === "revolucao") { var Ea = C(Ca, Z, X); if (!Ea) return; Ea.id = Ca.id; Ea.nome = Ca.nome || ""; Ea.material = _(Ca.material); Ea.cor = Ca.cor || ""; $.push(Ea); return; }
else if (Ca.forma === "gerada") { E(Ca, Z, _, X, aa).forEach(function (Fa) { $.push(Fa); }); return; }
else { Da.altura = Z(Ca.altura, 0.1); Da.contorno = g(Ca.contorno).map(function (Fa) { return [Z(Fa[0], 0), Z(Fa[1], 0)]; }); Da.plano = Ca.plano === "frente" ? "frente" : "planta"; }
if (Ca.naParede) Da.naParede = true;
["dx", "dy", "dz", "raio", "altura"].forEach(function (Fa) { if (Da[Fa] != null && Da[Fa] <= 0) X.push("sólido \"" + (Ca.nome || Ca.id) + "\": " + Fa + " ficou ≤ 0 (" + Da[Fa] + ")"); });
$.push(Da);
});
var ba = g(O.conectores).filter(function (Ca) { return Ca && Ca.sistema && (Ca.visivel == null || Z(Ca.visivel, 1)); }).map(function (Ca, Da) {
var Ea = { id: f(Ca.id) || ("c" + (Da + 1)), nome: f(Ca.nome), sistema: f(Ca.sistema), dn: Z(Ca.dn, 0), x: Z(Ca.x, 0), y: Z(Ca.y, 0), z: Z(Ca.z, 0) };
if (Ca.papel) Ea.papel = f(Ca.papel);
if (Ca.dir && typeof Ca.dir === "object") Ea.dir = { x: Number(Ca.dir.x) || 0, y: Number(Ca.dir.y) || 0, z: Number(Ca.dir.z) || 0 };
if (Ca.dirf && typeof Ca.dirf === "object") Ea.dir = { x: Z(Ca.dirf.x, 0), y: Z(Ca.dirf.y, 0), z: Z(Ca.dirf.z, 0) };
if (Ca.porta) Ea.porta = f(Ca.porta);
if (Ca.opcional === true) Ea.opcional = true;
if (Ca.bidirecional === true || Ca.bidirecional === false) Ea.bidirecional = Ca.bidirecional;
if (Ca.aConferir) Ea.aConferir = f(Ca.aConferir);
if (Ca.rosca) { var Fa = String(Ca.rosca).charAt(0) === "@" ? _(String(Ca.rosca).slice(1)) : f(Ca.rosca); if (Fa) { Ea.rosca = Fa; if (Ca.roscaFemea === true) Ea.roscaFemea = true; } }
if (Ca.solda) { var Ga = String(Ca.solda).charAt(0) === "@" ? _(String(Ca.solda).slice(1)) : f(Ca.solda); if (Ga) Ea.solda = Ga; }
if (Ca.cabe != null) Ea.cabe = Z(Ca.cabe, 1) > 0.5 ? 1 : 0;
if (Ca.origemPos) Ea.origemPos = f(Ca.origemPos);
if (Ca.foraDoCorpo) Ea.foraDoCorpo = f(Ca.foraDoCorpo);
return Ea;
});
var ca = ba.every(function (Ca) { return Ca.cabe !== 0; });
ba.forEach(function (Ca) { if (Ca.cabe != null) Ca.pecaCabe = ca ? 1 : 0; });
var da = null;
if (O.hospedagem === "parede" && O.abertura) {
da = { largura: Z(O.abertura.largura, 0.8), altura: Z(O.abertura.altura, 2.1), peitoril: Z(O.abertura.peitoril, 0) };
if (O.abertura.profundidade != null && O.abertura.profundidade !== "") { var ea = Z(O.abertura.profundidade, 0); if (ea > 0) da.profundidade = ea; }
if (!(da.largura > 0) || !(da.altura > 0)) X.push("o vão ficou sem tamanho");
}
var fa = O.quantitativo || {};
var ga = f(T.codigo).trim(), ha = f(fa.codigo).trim();
var ia = { unidade: fa.unidade || "un", quantidade: Z(fa.quantidade, 1), codigo: ga || ha, codigoOrigem: ga ? "tipo" : (ha ? "familia" : ""),
fonte: f(T.fonte).trim() || f(fa.fonte), descricao: f(fa.descricao) || O.nome };
if (fa.porServicos === true) ia.porServicos = true;
if (g(fa.equivale).length) ia.equivale = fa.equivale.slice();
if (fa.ambientacao === true) ia.ambientacao = true;
var ja = g(O.servicos).filter(function (Ca) { return !Ca.falta || Z(Ca.quantidade, 0) > 0; }).map(function (Ca) {
var Da = T.codigos ? f(J(T.codigos, Ca.id)).trim() : "", Ea = f(Ca.codigo).trim();
var Fa = { id: Ca.id, descricao: f(Ca.descricao) || Ca.id, unidade: Ca.unidade, quantidade: Z(Ca.quantidade, 0), codigo: Da || Ea, codigoOrigem: Da ? "tipo" : (Ea ? "familia" : "") };
if (g(Ca.equivale).length) Fa.equivale = Ca.equivale.slice();
if (Ca.falta) Fa.falta = f(Ca.falta);
if (Ca.alternativa === true) Fa.alternativa = true;
return Fa;
});
var ka = [], la = [], ma = h();
if (g(O.partesMoveis).length && !O.geometria) {
var na = X.length;
ka = w(O, Z, $, K($), X);
la = X.slice(na);
ka.forEach(function (Ca) { $.forEach(function (Da) { if (Ca.solidos.indexOf(String(Da.id)) >= 0) Da.parte = Ca.id; }); });
}
var oa = { ok: !X.length, erros: X, tipo: { id: T.id, nome: T.nome }, valores: W, solidos: $, abertura: da, quantitativo: ia, semQuantitativo: !!O.semQuantitativo, servicos: ja, caixa: K($), conectores: ba,
partesMoveis: ka, errosPartes: la };
if ($.some(function (Ca) { return Ca.naParede; })) { var pa = $.filter(function (Ca) { return !Ca.naParede; }); if (pa.length) oa.caixaObstaculo = K(pa); }
if (aa.$interior) { oa.$interior = aa.$interior; delete aa.$interior; }
if (Object.keys(aa).length) {
var qa = $.filter(function (Ca) { return !Ca.naParede && !aa[String(Ca.id).split(":")[0]]; }), ra = qa.length ? K(qa) : null;
Object.keys(aa).forEach(function (Ca) { var Da = aa[Ca]; ra = ra ? { x0: Math.min(ra.x0, Da.x0), y0: Math.min(ra.y0, Da.y0), z0: Math.min(ra.z0, Da.z0), x1: Math.max(ra.x1, Da.x1), y1: Math.max(ra.y1, Da.y1), z1: Math.max(ra.z1, Da.z1) } : Da; });
oa.caixaObstaculo = ra;
}
if (ma && (ka.length || g(O.partesMoveis).length)) oa.estadoPartes = { fracao: ma.fracaoDe(W, U) };
if (O.categoria === "porta" || O.categoria === "janela") { var sa = r(), ta = sa ? sa.serve(O) : ""; if (ta) oa.esquadria = ta; }
if (O.mep && typeof O.mep === "object" && O.mep.peca) oa.mep = { peca: f(O.mep.peca) };
if (O.cortaPiso === true) oa.cortaPiso = true;
if (typeof O.mob === "string" && O.mob && O.mob !== O.id) oa.famBase = O.mob;
if (O.geometria === "malha") {
var ua = a.FamiliaMalha || (typeof require === "function" ? (function () { try { return require("./familiamalha.js"); } catch (Ca) { return null; } })() : null);
if (ua) ua.completar(O, T, U, oa); else { oa.ok = false; oa.erros.push("o leitor de família importada (js/familiamalha.js) não carregou"); }
}
if (O.geometria === "marcenaria") {
var va = a.Marcenaria || (typeof require === "function" ? (function () { try { return require("./marcenaria.js"); } catch (Ca) { return null; } })() : null);
if (va) va.completar(O, T, U, oa); else { oa.ok = false; oa.erros.push("o motor de marcenaria (js/marcenaria.js) não carregou"); }
}
if (O.geometria === "mob") {
var wa = a.FamiliasMob || (typeof require === "function" ? (function () { try { return require("./familiasmob.js"); } catch (Ca) { return null; } })() : null);
if (wa) wa.completar(O, T, U, oa); else { oa.ok = false; oa.erros.push("o gerador de mobiliário (js/familiasmob.js) não carregou"); }
}
if (O.geometria === "andaime") {
var xa = a.FamiliasAndaime || (typeof require === "function" ? (function () { try { return require("./familiasandaime.js"); } catch (Ca) { return null; } })() : null);
if (xa) xa.completar(O, T, U, oa); else { oa.ok = false; oa.erros.push("o gerador do andaime (js/familiasandaime.js) não carregou"); }
}
if (O.geometria === "piscinageo") {
var ya = a.FamiliasPiscina || (typeof require === "function" ? (function () { try { return require("./familiaspiscina.js"); } catch (Ca) { return null; } })() : null);
if (ya && ya.completar) ya.completar(O, T, U, oa); else { oa.ok = false; oa.erros.push("o gerador da piscina (js/familiaspiscina.js) não carregou"); }
}
if (O.geometria === "marmoraria") {
var za = a.Marmoraria || (typeof require === "function" ? (function () { try { return require("./marmoraria.js"); } catch (Ca) { return null; } })() : null);
if (za) za.completar(O, T, U, oa); else { oa.ok = false; oa.erros.push("o motor de marmoraria (js/marmoraria.js) não carregou"); }
}
if (O.agua || O.padrao) {
var Aa = a.BimAgua || (typeof require === "function" ? (function () { try { return require("./bimagua.js"); } catch (Ca) { return null; } })() : null);
if (Aa) Aa.completar(O, oa, Z, U);
}
delete oa.$interior;
if (O.faceParede != null && O.faceParede !== "") {
oa.faceParede = Z(O.faceParede, 0);
var Ba = oa.caixaObstaculo || oa.caixa;
if (Ba && isFinite(Ba.z0) && Ba.z0 < oa.faceParede) { oa.caixaObstaculo = { x0: Ba.x0, y0: Ba.y0, z0: oa.faceParede, x1: Ba.x1, y1: Ba.y1, z1: Ba.z1 }; }
}
return oa;
}
function J(O, P) {
if (!O) return undefined;
if (Object.prototype.hasOwnProperty.call(O, P)) return O[P];
var Q = j(P), R = Object.keys(O);
for (var S = 0; S < R.length; S++) if (j(R[S]) === Q) return O[R[S]];
return undefined;
}
function K(O) {
var P = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity };
function Q(R, S, T) { if (R < P.x0) P.x0 = R; if (R > P.x1) P.x1 = R; if (S < P.y0) P.y0 = S; if (S > P.y1) P.y1 = S; if (T < P.z0) P.z0 = T; if (T > P.z1) P.z1 = T; }
O.forEach(function (R) {
if (R.forma === "caixa") { Q(R.x - R.dx / 2, R.y, R.z - R.dz / 2); Q(R.x + R.dx / 2, R.y + R.dy, R.z + R.dz / 2); }
else if (R.forma === "cilindro") {
if (R.eixo === "y") { Q(R.x - R.raio, R.y, R.z - R.raio); Q(R.x + R.raio, R.y + R.altura, R.z + R.raio); }
else if (R.eixo === "x") { Q(R.x, R.y - R.raio, R.z - R.raio); Q(R.x + R.altura, R.y + R.raio, R.z + R.raio); }
else { Q(R.x - R.raio, R.y - R.raio, R.z); Q(R.x + R.raio, R.y + R.raio, R.z + R.altura); }
} else if (R.forma === "malha") {
for (var S = 0; S + 2 < R.v.length; S += 3) Q(R.x + R.v[S], R.y + R.v[S + 1], R.z + R.v[S + 2]);
} else {
var T = (R.rot || 0) * Math.PI / 180, U = Math.cos(T), V = Math.sin(T);
var W = function (X, Y, Z) { Q(R.x + X * U + Z * V, R.y + Y, R.z - X * V + Z * U); };
R.contorno.forEach(function (X) {
if (R.plano === "frente") { W(X[0], X[1], 0); W(X[0], X[1], R.altura); }
else { W(X[0], 0, X[1]); W(X[0], R.altura, X[1]); }
});
}
});
return P.x0 === Infinity ? null : P;
}
function L(O, P) {
return {
id: "fam-" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36),
nome: O || "Família nova", categoria: c[P] ? P : "generico", descricao: "", hospedagem: "livre",
parametros: [
{ nome: "Largura", tipoDado: "comprimento", escopo: "tipo", valor: 0.6, grupo: "Dimensões" },
{ nome: "Profundidade", tipoDado: "comprimento", escopo: "tipo", valor: 0.6, grupo: "Dimensões" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "tipo", valor: 0.9, grupo: "Dimensões" },
{ nome: "Material", tipoDado: "material", escopo: "tipo", valor: "Concreto", grupo: "Materiais" }
],
tipos: [{ id: "t1", nome: "Padrão", valores: {} }],
solidos: [{ id: "s1", nome: "Corpo", forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "" }
};
}
function M(O) { return JSON.parse(JSON.stringify(O)); }
var N = {
TIPOS_DADO: b, CATEGORIAS: c, FORMAS: d, UNIDADES_QTO: e,
formula: p, analisar: m, referencias: function (O) { return Object.keys(n(m(O))); },
validar: q, ordemCalculo: y, avaliar: I, nova: L, clonar: M,
camposDoSolido: x, nomeValido: i, triangulos: F,
parametrosEstado: function () { var O = h(); return O ? O.parametrosEstado() : []; }
};
a.Familia = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
