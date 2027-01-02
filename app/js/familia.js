/*RA:e114e90d4c41f5f7dbf6cc9140e6caff:0cde42441e31dc92ea270786b648a9ef*/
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
ferragem: "Ferragens e fechaduras",
alvenaria: "Alvenaria estrutural (peças)",
cozinha: "Cozinha", banho: "Banho", lazer: "Lazer e área gourmet", paisagismo: "Paisagismo", guarda_corpo: "Guarda-corpo",
acessorio_tubo: "Acessórios do tubo", dispositivo_eletrico: "Dispositivos elétricos", luminaria: "Luminárias", equipamento_eletrico: "Equipamento elétrico",
conexao_tubo: "Conexões de tubo", conexao_duto: "Conexões de duto", conexao_eletroduto: "Conexões do conduite"
};
var d = { caixa: "Caixa", cilindro: "Cilindro", extrusao: "Extrusão de contorno", revolucao: "Revolução de perfil", gerada: "Forma gerada (louça/equipamento RA)", receita: "Receita de forma (motor de famílias)" };
var e = { un: "unidade", m: "metro", m2: "m²", m3: "m³", kg: "kg", h: "hora" };
function f(U) { return U == null ? "" : String(U); }
function g(U) { return Array.isArray(U) ? U : []; }
function h() {
if (a.PartesMoveis) return a.PartesMoveis;
if (typeof require === "function") { try { return require("./partesmoveis.js"); } catch (U) { return null; } }
return null;
}
function i() {
if (a.FamiliaForma) return a.FamiliaForma;
if (typeof require === "function") { try { return require("./familiaforma.js"); } catch (U) { return null; } }
return null;
}
function j(U) { return /^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(f(U)); }
function k(U) { return f(U).toLowerCase(); }
var l = {
se: { n: 3 }, min: { n: -1 }, max: { n: -1 }, arred: { n: -1 }, raiz: { n: 1 }, abs: { n: 1 },
teto: { n: 1 }, piso: { n: 1 }, sen: { n: 1 }, cos: { n: 1 }, tan: { n: 1 }, asen: { n: 1 }, acos: { n: 1 }, atan: { n: 1 }, pi: { n: 0 }
};
function m(U) {
var V = [], W = 0, X = f(U);
while (W < X.length) {
var Y = X.charAt(W);
if (/\s/.test(Y)) { W++; continue; }
if (/[0-9]/.test(Y) || ((Y === "," || Y === ".") && /[0-9]/.test(X.charAt(W + 1)))) {
var Z = W, _ = false;
while (Z < X.length && (/[0-9]/.test(X.charAt(Z)) || (!_ && (X.charAt(Z) === "," || X.charAt(Z) === ".") && /[0-9]/.test(X.charAt(Z + 1))))) {
if (X.charAt(Z) === "," || X.charAt(Z) === ".") _ = true; Z++;
}
V.push({ t: "num", v: parseFloat(X.slice(W, Z).replace(",", ".")) }); W = Z; continue;
}
if (/[A-Za-zÀ-ÿ_]/.test(Y)) {
var $ = W; while ($ < X.length && /[A-Za-zÀ-ÿ0-9_]/.test(X.charAt($))) $++;
V.push({ t: "id", v: X.slice(W, $) }); W = $; continue;
}
if (Y === "\"") { var aa = X.indexOf("\"", W + 1); if (aa < 0) throw new Error("texto sem as aspas de fechar na fórmula"); V.push({ t: "txt", v: X.slice(W + 1, aa) }); W = aa + 1; continue; }
var ba = X.substr(W, 2);
if (ba === "<=" || ba === ">=" || ba === "<>") { V.push({ t: "op", v: ba }); W += 2; continue; }
if ("+-*/^()<>=;".indexOf(Y) >= 0) { V.push({ t: Y === "(" || Y === ")" || Y === ";" ? Y : "op", v: Y }); W++; continue; }
throw new Error("caractere inválido \"" + Y + "\" na fórmula");
}
return V;
}
var n = Object.create(null), o = 0;
function p(U) {
var V = f(U), W = n[V]; if (W) return W;
W = q(V); if (o >= 20000) { n = Object.create(null); o = 0; }
n[V] = W; o++; return W;
}
function q(U) {
var V = m(U), W = 0;
if (!V.length) throw new Error("fórmula vazia");
function X() { return V[W]; }
function Y(ga, ha) { var ia = V[W]; if (!ia || ia.t !== ga || (ha != null && k(ia.v) !== ha)) throw new Error("esperava " + (ha || ga) + (ia ? " e veio \"" + ia.v + "\"" : " no fim")); W++; return ia; }
function Z() { var ga = _(); while (X() && X().t === "id" && k(X().v) === "ou") { W++; ga = { k: "ou", a: ga, b: _() }; } return ga; }
function _() { var ga = $(); while (X() && X().t === "id" && k(X().v) === "e") { W++; ga = { k: "e", a: ga, b: $() }; } return ga; }
function $() {
var ga = aa(), ha = X();
if (ha && ha.t === "op" && ["<", ">", "<=", ">=", "=", "<>"].indexOf(ha.v) >= 0) { W++; return { k: "cmp", op: ha.v, a: ga, b: aa() }; }
return ga;
}
function aa() { var ga = ba(); while (X() && X().t === "op" && (X().v === "+" || X().v === "-")) { var ha = V[W++].v; ga = { k: "bin", op: ha, a: ga, b: ba() }; } return ga; }
function ba() { var ga = ca(); while (X() && X().t === "op" && (X().v === "*" || X().v === "/")) { var ha = V[W++].v; ga = { k: "bin", op: ha, a: ga, b: ca() }; } return ga; }
function ca() { var ga = da(); if (X() && X().t === "op" && X().v === "^") { W++; return { k: "bin", op: "^", a: ga, b: ca() }; } return ga; }
function da() {
var ga = X();
if (ga && ga.t === "op" && ga.v === "-") { W++; return { k: "neg", a: da() }; }
if (ga && ga.t === "op" && ga.v === "+") { W++; return da(); }
if (ga && ga.t === "id" && k(ga.v) === "nao") { W++; return { k: "nao", a: da() }; }
return ea();
}
function ea() {
var ga = X(); if (!ga) throw new Error("fórmula incompleta");
if (ga.t === "num") { W++; return { k: "num", v: ga.v }; }
if (ga.t === "txt") { W++; return { k: "txt", v: ga.v }; }
if (ga.t === "(") { W++; var ha = Z(); Y(")"); return ha; }
if (ga.t === "id") {
W++;
var ia = k(ga.v);
if (ia === "sim" || ia === "verdadeiro") return { k: "num", v: 1 };
if (ia === "nao" || ia === "falso") return { k: "num", v: 0 };
if (X() && X().t === "(") {
if (!l[ia]) throw new Error("função desconhecida \"" + ga.v + "\"");
W++; var ja = [];
if (!(X() && X().t === ")")) { ja.push(Z()); while (X() && X().t === ";") { W++; ja.push(Z()); } }
Y(")");
var ka = l[ia];
if (ka.n >= 0 && ja.length !== ka.n) throw new Error(ga.v + "() precisa de " + ka.n + " argumento(s); veio " + ja.length);
if (ka.n < 0 && !ja.length) throw new Error(ga.v + "() precisa de argumento");
return { k: "fn", f: ia, args: ja };
}
return { k: "ref", nome: ga.v };
}
throw new Error("não esperava \"" + ga.v + "\"");
}
var fa = Z();
if (W < V.length) throw new Error("sobrou \"" + V[W].v + "\" no fim da fórmula");
return fa;
}
function r(U, V) {
V = V || {};
if (!U) return V;
if (U.k === "ref") V[k(U.nome)] = U.nome;
["a", "b"].forEach(function (W) { if (U[W]) r(U[W], V); });
g(U.args).forEach(function (W) { r(W, V); });
return V;
}
function s(U, V) {
if (U.k === "txt") return k(U.v.trim());
if (U.k !== "ref") throw new Error("texto só compara com um parâmetro");
var W = k(U.nome); if (!Object.prototype.hasOwnProperty.call(V, W)) throw new Error("parâmetro de texto \"" + U.nome + "\" não existe");
return k(f(V[W]).trim());
}
function t(U, V) {
switch (U.k) {
case "num": return U.v;
case "txt": throw new Error("texto \"" + U.v + "\" só entra em comparação (= ou <>)");
case "ref": {
var W = k(U.nome);
if (!Object.prototype.hasOwnProperty.call(V, W)) throw new Error("parâmetro \"" + U.nome + "\" não existe");
var X = V[W]; if (typeof X === "boolean") return X ? 1 : 0;
if (typeof X !== "number") throw new Error("\"" + U.nome + "\" não é número");
return X;
}
case "neg": return -t(U.a, V);
case "nao": return t(U.a, V) ? 0 : 1;
case "e": return (t(U.a, V) && t(U.b, V)) ? 1 : 0;
case "ou": return (t(U.a, V) || t(U.b, V)) ? 1 : 0;
case "cmp": {
if (U.a.k === "txt" || U.b.k === "txt") {
if (U.op !== "=" && U.op !== "<>") throw new Error("texto só compara com = ou <>");
var Y = s(U.a, V) === s(U.b, V); return (U.op === "=" ? Y : !Y) ? 1 : 0;
}
var Z = t(U.a, V), _ = t(U.b, V), $ = 1e-9;
switch (U.op) { case "<": return Z < _ - $ ? 1 : 0; case ">": return Z > _ + $ ? 1 : 0; case "<=": return Z <= _ + $ ? 1 : 0;
case ">=": return Z >= _ - $ ? 1 : 0; case "=": return Math.abs(Z - _) <= $ ? 1 : 0; default: return Math.abs(Z - _) > $ ? 1 : 0; }
}
case "bin": {
var aa = t(U.a, V), ba = t(U.b, V);
if (U.op === "+") return aa + ba; if (U.op === "-") return aa - ba; if (U.op === "*") return aa * ba;
if (U.op === "/") { if (ba === 0) throw new Error("divisão por zero"); return aa / ba; }
return Math.pow(aa, ba);
}
case "fn": {
if (U.f === "se") return t(U.args[0], V) ? t(U.args[1], V) : t(U.args[2], V);
var ca = U.args.map(function (fa) { return t(fa, V); });
switch (U.f) {
case "min": return Math.min.apply(null, ca); case "max": return Math.max.apply(null, ca);
case "arred": { var da = ca.length > 1 ? Math.round(ca[1]) : 0, ea = Math.pow(10, da); return Math.round(ca[0] * ea) / ea; }
case "raiz": if (ca[0] < 0) throw new Error("raiz de número negativo"); return Math.sqrt(ca[0]);
case "abs": return Math.abs(ca[0]); case "teto": return Math.ceil(ca[0]); case "piso": return Math.floor(ca[0]);
case "asen": case "acos": if (!(ca[0] >= -1 && ca[0] <= 1)) throw new Error(U.f + " de " + ca[0] + ": só vale entre -1 e 1"); return (U.f === "asen" ? Math.asin : Math.acos)(ca[0]) * 180 / Math.PI; case "atan": return Math.atan(ca[0]) * 180 / Math.PI;
case "sen": return Math.sin(ca[0] * Math.PI / 180); case "cos": return Math.cos(ca[0] * Math.PI / 180); case "tan": return Math.tan(ca[0] * Math.PI / 180);
case "pi": return Math.PI;
}
}
}
throw new Error("expressão inválida");
}
function u(U, V) {
var W = {}; Object.keys(V || {}).forEach(function (Y) { W[k(Y)] = V[Y]; });
var X = t(p(U), W);
if (!isFinite(X)) throw new Error("o resultado não é um número finito");
return X;
}
function v(U, V) {
U = x(U);
var W = [], X = [];
if (!U || typeof U !== "object") return { ok: false, erros: ["família vazia"], avisos: [] };
if (!f(U.nome).trim()) W.push("a família precisa de nome");
if (U.categoria && !c[U.categoria]) X.push("categoria \"" + U.categoria + "\" desconhecida — tratada como genérico");
var Y = {};
g(U.parametros).forEach(function (ba, ca) {
if (!j(ba.nome)) W.push("parâmetro " + (ca + 1) + ": nome \"" + f(ba.nome) + "\" inválido (letras, números e _; sem espaço)");
else if (Y[k(ba.nome)]) W.push("parâmetro \"" + ba.nome + "\" repetido");
else if (l[k(ba.nome)] || ["e", "ou", "nao", "sim", "verdadeiro", "falso"].indexOf(k(ba.nome)) >= 0) W.push("\"" + ba.nome + "\" é palavra reservada da fórmula");
Y[k(ba.nome)] = ba;
if (ba.tipoDado && !b[ba.tipoDado]) W.push("parâmetro \"" + ba.nome + "\": tipo de dado \"" + ba.tipoDado + "\" desconhecido");
if (ba.escopo && ba.escopo !== "tipo" && ba.escopo !== "instancia") W.push("parâmetro \"" + ba.nome + "\": escopo deve ser tipo ou instância");
if (ba.formula) { try { p(ba.formula); } catch (da) { W.push("fórmula de \"" + ba.nome + "\": " + da.message); } }
});
var Z = D(U);
if (Z.ciclo) W.push("as fórmulas dependem umas das outras em círculo: " + Z.ciclo.join(" → "));
g(U.parametros).forEach(function (ba) {
if (!ba.formula) return;
try { Object.keys(r(p(ba.formula))).forEach(function (ca) { if (!Y[ca]) W.push("fórmula de \"" + ba.nome + "\" usa \"" + ca + "\", que não existe"); }); } catch (ca) {}
});
var _ = {};
g(U.tipos).forEach(function (ba) {
if (!f(ba.nome).trim()) W.push("um tipo está sem nome");
if (_[ba.id]) W.push("tipo \"" + ba.nome + "\" com id repetido"); _[ba.id] = 1;
Object.keys(ba.valores || {}).forEach(function (ca) {
var da = Y[k(ca)];
if (!da) W.push("tipo \"" + ba.nome + "\" dá valor a \"" + ca + "\", que não existe");
else if (da.formula) X.push("tipo \"" + ba.nome + "\": \"" + ca + "\" tem fórmula — o valor do tipo é ignorado");
});
});
if (!g(U.tipos).length) X.push("a família não tem tipo — será criado o tipo \"Padrão\"");
g(U.solidos).forEach(function (ba, ca) {
if (!d[ba.forma]) { W.push("sólido " + (ca + 1) + ": forma \"" + f(ba.forma) + "\" desconhecida"); return; }
C(ba).forEach(function (ia) {
if (ba[ia] == null || ba[ia] === "") return;
try { Object.keys(r(p(String(ba[ia])))).forEach(function (ja) { if (!Y[ja]) W.push("sólido \"" + (ba.nome || ca + 1) + "\", " + ia + ": usa \"" + ja + "\", que não existe"); }); }
catch (ja) { W.push("sólido \"" + (ba.nome || ca + 1) + "\", " + ia + ": " + ja.message); }
});
if (ba.forma === "revolucao") {
var da = "sólido \"" + (ba.nome || ca + 1) + "\"";
if (g(ba.perfil).length < 2) W.push(da + ": o perfil da revolução precisa de 2 pontos ou mais");
g(ba.perfil).forEach(function (ia, ja) {
[0, 1].forEach(function (ka) {
if (!ia || ia[ka] == null || ia[ka] === "") { W.push(da + ": ponto " + (ja + 1) + " do perfil incompleto"); return; }
try { Object.keys(r(p(String(ia[ka])))).forEach(function (la) { if (!Y[la]) W.push(da + ", perfil: usa \"" + la + "\", que não existe"); }); }
catch (la) { W.push(da + ", perfil: " + la.message); }
});
});
if (ba.segmentos != null && !(ba.segmentos >= E && ba.segmentos <= F)) W.push(da + ": segmentos da revolução entre " + E + " e " + F);
}
if (ba.forma === "gerada") {
var ea = "sólido \"" + (ba.nome || ca + 1) + "\"";
if (!f(ba.gerador)) W.push(ea + ": falta o nome do gerador da forma");
else { var fa = I(ba.gerador); if (fa && !fa.existe(ba.gerador)) W.push(ea + ": gerador \"" + ba.gerador + "\" desconhecido"); }
Object.keys(ba.p || {}).forEach(function (ia) {
if (typeof ba.p[ia] === "string" && ba.p[ia].charAt(0) === "@") { if (!Y[k(ba.p[ia].slice(1))]) W.push(ea + ", " + ia + ": usa \"" + ba.p[ia].slice(1) + "\", que não existe"); return; }
try { Object.keys(r(p(String(ba.p[ia])))).forEach(function (ja) { if (!Y[ja]) W.push(ea + ", " + ia + ": usa \"" + ja + "\", que não existe"); }); }
catch (ja) { W.push(ea + ", " + ia + ": " + ja.message); }
});
}
if (ba.forma === "receita") {
var ga = i(), ha = "sólido \"" + (ba.nome || ca + 1) + "\"";
if (!ga) X.push(ha + ": o motor de forma (js/familiaforma.js) não carregou");
else ga.validar(ba, function (ia) {
try { var ja = Object.keys(r(p(String(ia)))).filter(function (ka) { return !Y[ka]; }); return ja.length ? "usa \"" + ja[0] + "\", que não existe" : ""; } catch (ka) { return ka.message; }
}).forEach(function (ia) { W.push(ha + ": " + ia); });
}
if (ba.forma === "extrusao" && g(ba.contorno).length < 3) W.push("sólido \"" + (ba.nome || ca + 1) + "\": o contorno precisa de 3 pontos ou mais");
});
A(U, Y, W, X, V);
if (U.hospedagem === "parede" && U.geometria !== "malha" && !(U.abertura && U.abertura.largura && U.abertura.altura)) W.push("família hospedada em parede precisa dizer a largura e a altura do vão");
var $ = U.quantitativo || {};
if ($.unidade && !e[$.unidade]) X.push("quantitativo: unidade \"" + $.unidade + "\" fora da lista (" + Object.keys(e).join(", ") + ")");
var aa = {};
g(U.servicos).forEach(function (ba, ca) {
var da = "serviço " + (ba && ba.id ? "\"" + ba.id + "\"" : (ca + 1));
if (!ba || !j(ba.id)) { W.push(da + ": id inválido (letras, números e _)"); return; }
if (aa[k(ba.id)]) W.push(da + " repetido"); aa[k(ba.id)] = 1;
if (!e[ba.unidade]) W.push(da + ": unidade \"" + f(ba.unidade) + "\" desconhecida");
if (ba.quantidade == null || ba.quantidade === "") W.push(da + ": falta a fórmula da quantidade");
else { try { Object.keys(r(p(String(ba.quantidade)))).forEach(function (ea) { if (!Y[ea]) W.push(da + ": usa \"" + ea + "\", que não existe"); }); } catch (ea) { W.push(da + ": " + ea.message); } }
});
g(U.tipos).forEach(function (ba) {
if (ba.codigo != null && typeof ba.codigo !== "string" && typeof ba.codigo !== "number") W.push("tipo \"" + ba.nome + "\": código precisa ser texto");
Object.keys(ba.codigos || {}).forEach(function (ca) { if (!aa[k(ca)]) X.push("tipo \"" + ba.nome + "\" dá código ao serviço \"" + ca + "\", que não existe"); });
});
return { ok: !W.length, erros: W, avisos: X };
}
function w() { return a.EsquadriaReal || (typeof require === "function" ? (function () { try { return require("./esquadriareal.js"); } catch (U) { return null; } })() : null); }
function x(U) {
if (!U || U.geometria) return U;
if (U.categoria !== "porta" && U.categoria !== "janela") return U;
if (g(U.partesMoveis).length) {
var V = w(), W = V ? V.partesDeHoje(U) : null; if (!W) return U;
var X = {}; Object.keys(U).forEach(function (ga) { X[ga] = U[ga]; }); X.partesMoveis = W; return X;
}
var Y = a.FamiliasRA || (typeof require === "function" ? (function () { try { return require("./familiasra.js"); } catch (ga) { return null; } })() : null);
var Z = Y && Y.baseDePartes ? Y.baseDePartes(U) : null;
if (!Z) return U;
var _ = {}; Object.keys(U).forEach(function (ga) { _[ga] = U[ga]; });
var $ = {}, aa = {}, ba = [], ca = {};
g(U.parametros).forEach(function (ga) { $[k(ga.nome)] = 1; });
g(Z.parametros).forEach(function (ga) { aa[k(ga.nome)] = ga; });
function da(ga) { try { Object.keys(r(p(String(ga)))).forEach(function (ha) { ca[ha] = 1; }); } catch (ha) {} }
Z.partesMoveis.forEach(function (ga) { z(ga).forEach(function (ha) { da(ha[1]); }); });
ca.aberto = 1; ca.abertura = 1;
var ea = true, fa = [];
while (ea) {
ea = false;
Object.keys(ca).forEach(function (ga) {
if ($[ga] || !aa[ga]) return;
$[ga] = 1; fa.push(aa[ga]); ea = true;
if (aa[ga].formula) da(aa[ga].formula);
});
}
_.parametros = g(U.parametros).concat(fa);
_.partesMoveis = Z.partesMoveis;
_.partesHerdadas = true;
return _;
}
var y = { eixo: ["x", "y", "z"], dir: ["x", "y", "z"], vetor: ["x", "y", "z"] };
function z(U) {
var V = [];
["eixo", "dir", "vetor"].forEach(function (W) { if (U[W]) y[W].forEach(function (X) { if (U[W][X] != null && U[W][X] !== "") V.push([W + "." + X, U[W][X]]); }); });
["minimo", "engrossa"].forEach(function (W) { if (U[W] != null && U[W] !== "") V.push([W, U[W]]); });
if (U.janela) { if (U.janela.ini != null) V.push(["janela.ini", U.janela.ini]); if (U.janela.fim != null) V.push(["janela.fim", U.janela.fim]); }
["angulo", "sentido", "curso", "visivel"].forEach(function (W) { if (U[W] != null && U[W] !== "") V.push([W, U[W]]); });
return V;
}
function A(U, V, W, X, Y) {
var Z = g(U.partesMoveis);
if (!Z.length) return;
var _ = h();
if (!_) { X.push("partes móveis ignoradas: o motor (js/partesmoveis.js) não carregou"); return; }
var $ = {}, aa = {}, ba = W.length;
g(U.solidos).forEach(function (da) { if (da && da.id != null) aa[String(da.id)] = 1; });
Z.forEach(function (da, ea) {
var fa = "parte móvel " + (da && da.id ? "\"" + da.id + "\"" : (ea + 1));
if (!da || !j(da.id)) { W.push(fa + ": id inválido (letras, números e _)"); return; }
if ($[k(da.id)]) W.push(fa + " repetida"); $[k(da.id)] = 1;
var ga = _.TIPOS[da.tipo];
if (!ga) { W.push(fa + ": tipo \"" + f(da.tipo) + "\" desconhecido (" + Object.keys(_.TIPOS).join(", ") + ")"); return; }
if (!U.geometria) {
if (!g(da.solidos).length) W.push(fa + ": nenhum sólido na parte");
g(da.solidos).forEach(function (ha) { if (!aa[String(ha)]) W.push(fa + ": o sólido \"" + ha + "\" não existe"); });
}
if (ga.mov === "rotacao" || ga.mov === "composto") { if (!da.eixo) W.push(fa + ": falta o eixo (ponto x, y, z)"); if (da.angulo == null || da.angulo === "") W.push(fa + ": falta o ângulo de abertura"); }
if (ga.mov === "composto" || ga.mov === "translacao") { if (!da.vetor) W.push(fa + ": falta o vetor do movimento"); if (da.curso == null || da.curso === "") W.push(fa + ": falta o curso"); }
z(da).forEach(function (ha) {
try { Object.keys(r(p(String(ha[1])))).forEach(function (ia) { if (!V[ia]) W.push(fa + ", " + ha[0] + ": usa \"" + ia + "\", que não existe"); }); }
catch (ia) { W.push(fa + ", " + ha[0] + ": " + ia.message); }
});
});
if (W.length === ba && !(Y && Y.semNumerico)) {
var ca = O(U, g(U.tipos).length ? U.tipos[0].id : null, {}, { semNumerico: true });
if (ca && ca.errosPartes) ca.errosPartes.forEach(function (da) { W.push(da); });
}
}
function B(U, V, W, X, Y, Z, _) {
var $ = h(), aa = g(U.partesMoveis), ba = [], ca = {};
if (!aa.length || !$) return ba;
W.forEach(function (ea) { ca[String(ea.id)] = 1; });
aa.forEach(function (ea) {
var fa = $.TIPOS[ea.tipo]; if (!fa) return;
if (g(ea.solidos).length && !ea.solidos.some(function (pa) { return ca[String(pa)]; })) return;
if (ea.visivel != null && ea.visivel !== "" && !V(ea.visivel, 1)) return;
function ga(pa, qa) { return pa ? [V(pa.x, qa ? qa[0] : 0), V(pa.y, qa ? qa[1] : 0), V(pa.z, qa ? qa[2] : 0)] : null; }
var ha = { id: ea.id, nome: ea.nome, tipo: ea.tipo, solidos: ea.solidos, geoEstado: !!ea.geoEstado, desenhadaAberta: !!ea.desenhadaAberta, grupo: ea.grupo };
if (fa.mov === "rotacao" || fa.mov === "composto") { ha.eixo = ga(ea.eixo); ha.dir = ea.dir ? ga(ea.dir) : null; ha.angulo = V(ea.angulo, NaN); ha.sentido = V(ea.sentido, 1); }
if (fa.mov === "composto" || fa.mov === "translacao") { ha.vetor = ga(ea.vetor); ha.curso = V(ea.curso, NaN); }
if (fa.mov === "franzir" || fa.mov === "enrolar") { ha.eixo = ga(ea.eixo); if (ea.minimo != null) ha.minimo = V(ea.minimo, NaN); if (ea.engrossa != null) ha.engrossa = V(ea.engrossa, NaN); }
if (ea.janela) ha.janela = [V(ea.janela.ini, 0), V(ea.janela.fim, 1)];
if (fa.mov === "franzir" && ea.engrossa == null && i()) {
var ia = W.filter(function (pa) { return pa.receita && pa.receita.op === "tecido" && g(ea.solidos).indexOf(String(pa.id)) >= 0; })[0];
if (ia && ha.minimo > 0 && ha.minimo < 1) { var ja = $.fracaoDe(Z || {}, _ || {}), ka = ia.receita, la = Math.round(ka.pregas), ma = ka.largura / (1 - ja * (1 - ha.minimo)) / la, na = i().amplitude(ma, ka.pano / la); if (na > 0) ha.engrossa = i().amplitude(ma * ha.minimo, ka.pano / la) / na; }
}
var oa = $.normalizar(ha);
if (!oa.ok) { oa.erros.forEach(function (pa) { Y.push(pa); }); return; }
ba.push(oa.parte);
});
var da = $.checar(ba, X);
da.erros.forEach(function (ea) { Y.push(ea); });
return ba;
}
function C(U) {
var V = ["x", "y", "z", "rot", "visivel"];
if (U.forma === "caixa") return V.concat(["dx", "dy", "dz"]);
if (U.forma === "cilindro") return V.concat(["raio", "altura"]);
if (U.forma === "revolucao") return V.concat(["ex", "ez"]);
if (U.forma === "gerada" || U.forma === "receita") return V;
return V.concat(["altura"]);
}
function D(U) {
var V = {}, W = {};
g(U.parametros).forEach(function (aa) { V[k(aa.nome)] = aa; });
Object.keys(V).forEach(function (aa) {
var ba = V[aa]; W[aa] = [];
if (ba.formula) { try { W[aa] = Object.keys(r(p(ba.formula))).filter(function (ca) { return V[ca]; }); } catch (ca) { W[aa] = []; } }
});
var X = [], Y = {}, Z = [], _ = null;
function $(aa) {
if (_) return;
if (Y[aa] === 2) return;
if (Y[aa] === 1) { var ba = Z.indexOf(aa); _ = Z.slice(ba).concat([aa]).map(function (ca) { return V[ca].nome; }); return; }
Y[aa] = 1; Z.push(aa);
W[aa].forEach($);
Z.pop(); Y[aa] = 2; X.push(aa);
}
Object.keys(V).forEach($);
return { ordem: X, ciclo: _ };
}
var E = 6, F = 48, G = 24;
function H(U, V, W) {
var X = "sólido \"" + (U.nome || U.id) + "\"";
var Y = g(U.perfil).map(function (Ta) { return [V(Ta[0], 0), V(Ta[1], 0)]; });
var Z = U.segmentos != null ? Math.round(U.segmentos) : G, _ = V(U.ex, 1), $ = V(U.ez, 1), aa = 1e-9;
if (!(_ > 0) || !($ > 0)) { W.push(X + ": escala da revolução ≤ 0"); return null; }
var ba = -1; Y.forEach(function (Ta, Ua) { if (ba < 0 && !(Ta[0] >= 0)) ba = Ua; });
if (ba >= 0) { W.push(X + ": o ponto " + (ba + 1) + " do perfil está do lado NEGATIVO do eixo (raio " + Y[ba][0] + "); o raio é a distância ao eixo e não pode ser negativo"); return null; }
var ca = -1; Y.forEach(function (Ta, Ua) { if (ca < 0 && Ua > 0 && Math.abs(Ta[0] - Y[Ua - 1][0]) <= aa && Math.abs(Ta[1] - Y[Ua - 1][1]) <= aa) ca = Ua; });
if (ca >= 0) { W.push(X + ": os pontos " + ca + " e " + (ca + 1) + " do perfil são iguais (segmento sem comprimento); apague um deles"); return null; }
if (U.fechar === "perfil") Y.push([Y[0][0], Y[0][1]]);
else {
if (Y[0][0] > aa) Y.unshift([0, Y[0][1]]);
if (Y[Y.length - 1][0] > aa) Y.push([0, Y[Y.length - 1][1]]);
}
var da = Y.length - 1, ea = U.fechar === "perfil";
function fa(Ta, Ua, Va) { var Wa = (Ua[0] - Ta[0]) * (Va[1] - Ta[1]) - (Ua[1] - Ta[1]) * (Va[0] - Ta[0]); return Math.abs(Wa) <= aa ? 0 : (Wa > 0 ? 1 : -1); }
function ga(Ta, Ua, Va) { return Math.min(Ta[0], Ua[0]) - aa <= Va[0] && Va[0] <= Math.max(Ta[0], Ua[0]) + aa && Math.min(Ta[1], Ua[1]) - aa <= Va[1] && Va[1] <= Math.max(Ta[1], Ua[1]) + aa; }
function ha(Ta, Ua, Va, Wa) {
var Xa = fa(Ta, Ua, Va), Ya = fa(Ta, Ua, Wa), Za = fa(Va, Wa, Ta), _a = fa(Va, Wa, Ua);
if (Xa !== Ya && Za !== _a) return true;
return (Xa === 0 && ga(Ta, Ua, Va)) || (Ya === 0 && ga(Ta, Ua, Wa)) || (Za === 0 && ga(Va, Wa, Ta)) || (_a === 0 && ga(Va, Wa, Ua));
}
for (var ia = 0; ia < da; ia++) for (var ja = ia + 2; ja < da; ja++) {
if (ea && ia === 0 && ja === da - 1) continue;
if (ha(Y[ia], Y[ia + 1], Y[ja], Y[ja + 1])) { W.push(X + ": o perfil se cruza (trecho " + (ia + 1) + " com o trecho " + (ja + 1) + "); o sólido sairia com volume errado"); return null; }
}
var ka = U.eixo === "x" || U.eixo === "z" ? U.eixo : "y", la = [], ma = [], na, oa;
function pa(Ta, Ua, Va) {
var Wa = Ta * Math.cos(Va) * _, Xa = Ta * Math.sin(Va) * $;
if (ka === "x") return [Ua, Wa, Xa];
if (ka === "z") return [Wa, Xa, Ua];
return [Wa, Ua, Xa];
}
function qa(Ta) { for (var Ua = 0; Ua < Z; Ua++) { var Va = pa(Ta[0], Ta[1], 2 * Math.PI * Ua / Z); la.push(Va[0], Va[1], Va[2]); } }
for (na = 0; na + 1 < Y.length; na++) {
var ra = Y[na][0], sa = Y[na + 1][0];
if (ra <= aa && sa <= aa) continue;
var ta = la.length / 3, ua = ta + Z;
qa(Y[na]); qa(Y[na + 1]);
for (oa = 0; oa < Z; oa++) {
var va = (oa + 1) % Z, wa = ta + oa, xa = ta + va, ya = ua + oa, za = ua + va;
if (ra > aa && sa > aa) ma.push(wa, ya, za, wa, za, xa);
else if (ra <= aa) ma.push(wa, ya, za);
else ma.push(wa, ya, xa);
}
}
var Aa = [];
for (na = 0; na + 2 < ma.length; na += 3) {
var Ba = ma[na] * 3, ia = ma[na + 1] * 3, ja = ma[na + 2] * 3;
var Ca = la[ia] - la[Ba], Da = la[ia + 1] - la[Ba + 1], Ea = la[ia + 2] - la[Ba + 2], Fa = la[ja] - la[Ba], Ga = la[ja + 1] - la[Ba + 1], Ha = la[ja + 2] - la[Ba + 2];
var Ia = Da * Ha - Ea * Ga, Ja = Ea * Fa - Ca * Ha, Ka = Ca * Ga - Da * Fa;
if (Ia * Ia + Ja * Ja + Ka * Ka > 1e-24) Aa.push(ma[na], ma[na + 1], ma[na + 2]);
}
ma = Aa;
if (!ma.length) { W.push(X + ": o perfil não gera superfície"); return null; }
var La = 0, Ma, Ba, ia, ja;
for (Ma = 0; Ma + 2 < ma.length; Ma += 3) {
Ba = ma[Ma] * 3; ia = ma[Ma + 1] * 3; ja = ma[Ma + 2] * 3;
La += la[Ba] * (la[ia + 1] * la[ja + 2] - la[ia + 2] * la[ja + 1]) - la[Ba + 1] * (la[ia] * la[ja + 2] - la[ia + 2] * la[ja]) + la[Ba + 2] * (la[ia] * la[ja + 1] - la[ia + 1] * la[ja]);
}
La = La / 6;
if (La < 0) { for (na = 0; na + 2 < ma.length; na += 3) { var Na = ma[na + 1]; ma[na + 1] = ma[na + 2]; ma[na + 2] = Na; } La = -La; }
var Oa = V(U.rot, 0) * Math.PI / 180;
if (Oa) { var Pa = Math.cos(Oa), Qa = Math.sin(Oa); for (na = 0; na + 2 < la.length; na += 3) { var Ra = la[na], Sa = la[na + 2]; la[na] = Ra * Pa + Sa * Qa; la[na + 2] = -Ra * Qa + Sa * Pa; } }
for (na = 0; na < la.length; na++) la[na] = Math.round(la[na] * 1e6) / 1e6;
return { forma: "malha", origemForma: "revolucao", suave: true, x: V(U.x, 0), y: V(U.y, 0), z: V(U.z, 0), rot: 0, v: la, f: ma, volume: La };
}
function I(U) {
if (T.geradorForcado !== undefined) return T.geradorForcado;
if (/^ele_/.test(String(U || ""))) { if (a.EleFoto) return a.EleFoto; if (typeof require === "function") { try { return require("./elefoto.js"); } catch (V) { return null; } } return null; }
if (a.HidLouca) return a.HidLouca;
if (typeof require === "function") { try { return require("./hidlouca.js"); } catch (V) { return null; } }
return null;
}
function J(U, V, W, X, Y) {
var Z = "sólido \"" + (U.nome || U.id) + "\"", _ = I(U.gerador), $ = {}, aa = { x: V(U.x, 0), y: V(U.y, 0), z: V(U.z, 0) };
Object.keys(U.p || {}).forEach(function (ma) { var na = U.p[ma]; $[ma] = typeof na === "string" && na.charAt(0) === "@" ? W(na.slice(1)) : V(na, 0); });
if (!_) {
var ba = U.env || null;
if (!ba) { X.push(Z + ": o gerador de forma (" + (/^ele_/.test(U.gerador) ? "js/elefoto.js" : "js/hidlouca.js") + ") não carregou"); return []; }
return [{ id: U.id, nome: U.nome || "", forma: "caixa", x: aa.x + V(ba.x, 0), y: aa.y + V(ba.y, 0), z: aa.z + V(ba.z, 0), rot: 0, dx: V(ba.dx, 0.1), dy: V(ba.dy, 0.1), dz: V(ba.dz, 0.1), material: W(U.material), cor: "" }];
}
var ca = [], da;
for (da = 0; da < (_.NIVEIS || 1); da++) {
var ea = _.gerar(U.gerador, $, { nivel: da });
if (!ea.ok) { X.push(Z + ": " + ea.erros.join("; ")); return []; }
ca.push(ea.partes);
if (da === 0 && ea.interior && Y) Y.$interior = ea.interior;
if (da === 0 && ea.caixaTracado && Y && !V(U.rot, 0)) { var fa = ea.caixaTracado; Y[U.id] = { x0: aa.x + fa.x0, y0: aa.y + fa.y0, z0: aa.z + fa.z0, x1: aa.x + fa.x1, y1: aa.y + fa.y1, z1: aa.z + fa.z1 }; }
}
var ga = V(U.rot, 0) * Math.PI / 180, ha = Math.cos(ga), ia = Math.sin(ga);
function ja(ma) {
var na = {}, oa = [];
ma.forEach(function (pa) {
var qa = pa.material === "@" ? W(U.material) : pa.material, ra = qa + (pa.acessorio ? "|acessorio" : "") + (pa.marca ? "|marca|" + pa.marca.texto + "|" + pa.marca.cor : "") + (/\(interno\)/.test(String(pa.nome || "")) ? "|interno" : "");
if (!na[ra]) { na[ra] = { material: qa, acessorio: !!pa.acessorio, interno: /\(interno\)/.test(String(pa.nome || "")), v: [], f: [], volume: 0, partes: [] }; if (pa.marca) { na[ra].marca = pa.marca; na[ra].uv = []; } oa.push(ra); }
var sa = na[ra], ta = sa.v.length / 3, ua;
if (sa.uv) sa.uv.push.apply(sa.uv, pa.uv || []);
for (ua = 0; ua + 2 < pa.v.length; ua += 3) {
var va = pa.v[ua], wa = pa.v[ua + 2];
sa.v.push(ga ? Math.round((va * ha + wa * ia) * 1e6) / 1e6 : va, pa.v[ua + 1], ga ? Math.round((-va * ia + wa * ha) * 1e6) / 1e6 : wa);
}
if (pa.esc) { if (!sa.esc) { sa.esc = []; for (ua = 0; ua < ta; ua++) sa.esc.push(0); } sa.esc.push.apply(sa.esc, pa.esc); } else if (sa.esc) for (ua = 0; ua < pa.v.length / 3; ua++) sa.esc.push(0);
for (ua = 0; ua < pa.f.length; ua++) sa.f.push(pa.f[ua] + ta);
sa.volume += pa.volume; sa.partes.push(pa.id);
return sa;
});
return { gs: na, ordem: oa };
}
var ka = ja(ca[0]), la = ca.slice(1).map(ja);
return ka.ordem.map(function (ma) {
var na = ka.gs[ma], oa = { id: U.id + ":" + ma, nome: (U.nome || "") + (na.acessorio ? " — acessórios" : ""), forma: "malha", origemForma: "gerada", gerador: U.gerador, suave: true,
x: aa.x, y: aa.y, z: aa.z, rot: 0, v: na.v, f: na.f, volume: na.volume, material: na.material, cor: U.cor || "", partes: na.partes };
if (na.acessorio) oa.acessorio = true;
if (na.interno) oa.interno = true;
if (na.marca) { oa.marca = na.marca; oa.uv = na.uv; }
if (na.esc) oa.esc = na.esc;
oa.lod = la.map(function (pa) { var qa = pa.gs[ma]; return qa ? (qa.esc ? { v: qa.v, f: qa.f, esc: qa.esc } : { v: qa.v, f: qa.f }) : { v: [], f: [] }; });
return oa;
});
}
function K(U, V, W, X) {
var Y = i(); if (!Y) { X.push("sólido \"" + (U.nome || U.id) + "\": o motor de forma (js/familiaforma.js) não carregou"); return []; }
var Z = X.length, _ = Y.construir(U, V, W), $ = W(U.material); if (!_.ok) { _.erros.forEach(function (aa) { X.push(aa); }); return []; }
if (X.length > Z) return [];
return _.malhas.map(function (aa, ba) {
var ca = { id: U.id + aa.sufixo, nome: U.nome || "", forma: "malha", origemForma: "receita", suave: true, x: 0, y: 0, z: 0, rot: 0, v: aa.v, f: aa.f, volume: aa.volume, material: ba ? aa.material : $, cor: ba ? "" : (U.cor || ""), lod: aa.lod };
if (U.sombra === "propria") ca.sombraPropria = true;
if (aa.n) ca.n = aa.n; if (aa.luz) ca.luz = aa.luz; if (aa.liso) ca.liso = true;
if (aa.planta) ca.planta = aa.planta; if (aa.esc) ca.esc = aa.esc; if (aa.uvm) ca.uvm = aa.uvm;
if (ba) ca.derivado = U.id; else { ca.receita = _.receita; ca.receita.material = $; ca.copias = _.copias; }
if (U.corTecnica) ca.corTecnica = U.corTecnica; if (U.naParede) ca.naParede = true;
return ca;
});
}
function L(U) {
var V = 0;
g(U && U.solidos).forEach(function (W) {
if (W.forma === "caixa") V += 12;
else if (W.forma === "cilindro") V += 28 * 4;
else if (W.forma === "malha") V += W.f.length / 3;
else { var X = g(W.contorno).length; V += Math.max(0, 2 * (X - 2)) + 2 * X; }
});
return V;
}
function M(U, V) {
var W = g(U.tipos);
for (var X = 0; X < W.length; X++) if (W[X].id === V) return W[X];
return W[0] || { id: "padrao", nome: "Padrão", valores: {} };
}
function N(U, V) {
if (U.tipoDado === "texto" || U.tipoDado === "material") return V == null ? "" : String(V);
if (U.tipoDado === "simnao") return V === true || V === 1 || V === "1" || k(V) === "sim" || k(V) === "true";
var W = typeof V === "number" ? V : parseFloat(f(V).replace(",", "."));
if (!isFinite(W)) W = 0;
return U.tipoDado === "inteiro" ? Math.round(W) : W;
}
function O(U, V, W, X) {
U = x(U);
var Y = v(U, { semNumerico: true });
if (!Y.ok) return { ok: false, erros: Y.erros };
var Z = M(U, V), _ = W || {}, $ = {}, aa = {}, ba = [];
var ca = {}; g(U.parametros).forEach(function (Ka) { ca[k(Ka.nome)] = Ka; });
Object.keys(ca).forEach(function (Ka) {
var La = ca[Ka], Ma = La.valor;
var Na = P(Z.valores, La.nome); if (Na !== undefined) Ma = Na;
if (_.Cor_anterior && Z.corAntes && Z.corAntes[La.nome]) Ma = Z.corAntes[La.nome][1];
if (La.escopo !== "instancia" && !La.formula && _.$tipo) { var Oa = P(_.$tipo, La.nome); if (Oa !== undefined) Ma = Oa; }
if (La.escopo === "instancia") { var Pa = P(_, La.nome); if (Pa !== undefined) Ma = Pa; }
$[Ka] = N(La, Ma);
});
D(U).ordem.forEach(function (Ka) {
var La = ca[Ka]; if (!La.formula) return;
try { var Ma = t(p(La.formula), $); if (!isFinite(Ma)) throw new Error("resultado não finito"); $[Ka] = La.tipoDado === "simnao" ? !!Ma : (La.tipoDado === "inteiro" ? Math.round(Ma) : Ma); }
catch (Na) { ba.push("\"" + La.nome + "\": " + Na.message); }
});
Object.keys(ca).forEach(function (Ka) { aa[ca[Ka].nome] = $[Ka]; });
function da(Ka, La) {
if (Ka == null || Ka === "") return La;
if (typeof Ka === "number") return Ka;
try { var Ma = t(p(String(Ka)), $); return isFinite(Ma) ? Ma : La; } catch (Na) { ba.push(Na.message + " (\"" + Ka + "\")"); return La; }
}
function ea(Ka) {
if (Ka == null || Ka === "") return "";
var La = ca[k(Ka)]; return La ? String($[k(Ka)]) : String(Ka);
}
var fa = [], ga = {};
g(U.solidos).forEach(function (Ka) {
if (!da(Ka.visivel, 1)) return;
var La = { id: Ka.id, nome: Ka.nome || "", forma: Ka.forma, x: da(Ka.x, 0), y: da(Ka.y, 0), z: da(Ka.z, 0), rot: da(Ka.rot, 0), material: ea(Ka.material), cor: Ka.cor || "" };
if (Ka.forma === "caixa") { La.dx = da(Ka.dx, 0.1); La.dy = da(Ka.dy, 0.1); La.dz = da(Ka.dz, 0.1); }
else if (Ka.forma === "cilindro") { La.raio = da(Ka.raio, 0.05); La.altura = da(Ka.altura, 1); La.eixo = Ka.eixo === "x" || Ka.eixo === "z" ? Ka.eixo : "y"; }
else if (Ka.forma === "revolucao") { var Ma = H(Ka, da, ba); if (!Ma) return; Ma.id = Ka.id; Ma.nome = Ka.nome || ""; Ma.material = ea(Ka.material); Ma.cor = Ka.cor || ""; fa.push(Ma); return; }
else if (Ka.forma === "gerada") { J(Ka, da, ea, ba, ga).forEach(function (Na) { fa.push(Na); }); return; }
else if (Ka.forma === "receita") { K(Ka, da, ea, ba).forEach(function (Na) { fa.push(Na); }); return; }
else { La.altura = da(Ka.altura, 0.1); La.contorno = g(Ka.contorno).map(function (Na) { return [da(Na[0], 0), da(Na[1], 0)]; }); La.plano = Ka.plano === "frente" ? "frente" : "planta"; }
if (Ka.naParede) La.naParede = true;
["dx", "dy", "dz", "raio", "altura"].forEach(function (Na) { if (La[Na] != null && La[Na] <= 0) ba.push("sólido \"" + (Ka.nome || Ka.id) + "\": " + Na + " ficou ≤ 0 (" + La[Na] + ")"); });
fa.push(La);
});
var ha = g(U.conectores).filter(function (Ka) { return Ka && Ka.sistema && (Ka.visivel == null || da(Ka.visivel, 1)); }).map(function (Ka, La) {
var Ma = { id: f(Ka.id) || ("c" + (La + 1)), nome: f(Ka.nome), sistema: f(Ka.sistema), dn: da(Ka.dn, 0), x: da(Ka.x, 0), y: da(Ka.y, 0), z: da(Ka.z, 0) };
if (Ka.papel) Ma.papel = f(Ka.papel);
if (Ka.dir && typeof Ka.dir === "object") Ma.dir = { x: Number(Ka.dir.x) || 0, y: Number(Ka.dir.y) || 0, z: Number(Ka.dir.z) || 0 };
if (Ka.dirf && typeof Ka.dirf === "object") Ma.dir = { x: da(Ka.dirf.x, 0), y: da(Ka.dirf.y, 0), z: da(Ka.dirf.z, 0) };
if (Ka.porta) Ma.porta = f(Ka.porta);
if (Ka.opcional === true) Ma.opcional = true;
if (Ka.bidirecional === true || Ka.bidirecional === false) Ma.bidirecional = Ka.bidirecional;
if (Ka.aConferir) Ma.aConferir = f(Ka.aConferir);
if (Ka.rosca) { var Na = String(Ka.rosca).charAt(0) === "@" ? ea(String(Ka.rosca).slice(1)) : f(Ka.rosca); if (Na) { Ma.rosca = Na; if (Ka.roscaFemea === true) Ma.roscaFemea = true; } }
if (Ka.solda) { var Oa = String(Ka.solda).charAt(0) === "@" ? ea(String(Ka.solda).slice(1)) : f(Ka.solda); if (Oa) Ma.solda = Oa; }
if (Ka.cabe != null) Ma.cabe = da(Ka.cabe, 1) > 0.5 ? 1 : 0;
if (Ka.origemPos) Ma.origemPos = f(Ka.origemPos);
if (Ka.foraDoCorpo) Ma.foraDoCorpo = f(Ka.foraDoCorpo);
return Ma;
});
var ia = ha.every(function (Ka) { return Ka.cabe !== 0; });
ha.forEach(function (Ka) { if (Ka.cabe != null) Ka.pecaCabe = ia ? 1 : 0; });
var ja = null;
if (U.hospedagem === "parede" && U.abertura) {
ja = { largura: da(U.abertura.largura, 0.8), altura: da(U.abertura.altura, 2.1), peitoril: da(U.abertura.peitoril, 0) };
if (U.abertura.profundidade != null && U.abertura.profundidade !== "") { var ka = da(U.abertura.profundidade, 0); if (ka > 0) ja.profundidade = ka; }
if (!(ja.largura > 0) || !(ja.altura > 0)) ba.push("o vão ficou sem tamanho");
}
var la = U.quantitativo || {};
var ma = f(Z.codigo).trim(), na = f(la.codigo).trim();
var oa = { unidade: la.unidade || "un", quantidade: da(la.quantidade, 1), codigo: ma || na, codigoOrigem: ma ? "tipo" : (na ? "familia" : ""),
fonte: f(Z.fonte).trim() || f(la.fonte), descricao: f(la.descricao) || U.nome };
if (la.porServicos === true) oa.porServicos = true;
if (g(la.equivale).length) oa.equivale = la.equivale.slice();
if (la.ambientacao === true) oa.ambientacao = true;
var pa = g(U.servicos).filter(function (Ka) { return !Ka.falta || da(Ka.quantidade, 0) > 0; }).map(function (Ka) {
var La = Z.codigos ? f(P(Z.codigos, Ka.id)).trim() : "", Ma = f(Ka.codigo).trim();
var Na = { id: Ka.id, descricao: f(Ka.descricao) || Ka.id, unidade: Ka.unidade, quantidade: da(Ka.quantidade, 0), codigo: La || Ma, codigoOrigem: La ? "tipo" : (Ma ? "familia" : "") };
if (g(Ka.equivale).length) Na.equivale = Ka.equivale.slice();
if (Ka.falta) Na.falta = f(Ka.falta);
if (Ka.alternativa === true) Na.alternativa = true;
return Na;
});
var qa = [], ra = [], sa = h();
if (g(U.partesMoveis).length && !U.geometria) {
var ta = ba.length;
qa = B(U, da, fa, Q(fa), ba, aa, _);
ra = ba.slice(ta);
qa.forEach(function (Ka) { fa.forEach(function (La) { if (Ka.solidos.indexOf(String(La.derivado || La.id)) >= 0) La.parte = Ka.id; }); });
}
var ua = { ok: !ba.length, erros: ba, famId: U.id, tipo: { id: Z.id, nome: Z.nome }, valores: aa, solidos: fa, abertura: ja, quantitativo: oa, semQuantitativo: !!U.semQuantitativo, servicos: pa, caixa: Q(fa), conectores: ha,
partesMoveis: qa, errosPartes: ra };
if (fa.some(function (Ka) { return Ka.naParede; })) { var va = fa.filter(function (Ka) { return !Ka.naParede; }); if (va.length) ua.caixaObstaculo = Q(va); }
if (ga.$interior) { ua.$interior = ga.$interior; delete ga.$interior; }
if (Object.keys(ga).length) {
var wa = fa.filter(function (Ka) { return !Ka.naParede && !ga[String(Ka.id).split(":")[0]]; }), xa = wa.length ? Q(wa) : null;
Object.keys(ga).forEach(function (Ka) { var La = ga[Ka]; xa = xa ? { x0: Math.min(xa.x0, La.x0), y0: Math.min(xa.y0, La.y0), z0: Math.min(xa.z0, La.z0), x1: Math.max(xa.x1, La.x1), y1: Math.max(xa.y1, La.y1), z1: Math.max(xa.z1, La.z1) } : La; });
ua.caixaObstaculo = xa;
}
if (sa && (qa.length || g(U.partesMoveis).length)) ua.estadoPartes = { fracao: sa.fracaoDe(aa, _) };
if (U.categoria === "porta" || U.categoria === "janela") { var ya = w(), za = ya ? ya.serve(U) : ""; if (za) ua.esquadria = za; }
if (U.mep && typeof U.mep === "object" && U.mep.peca) ua.mep = { peca: f(U.mep.peca) };
if (U.cortaPiso === true) ua.cortaPiso = true;
if (typeof U.mob === "string" && U.mob && U.mob !== U.id) ua.famBase = U.mob;
if (U.geometria === "malha") {
var Aa = a.FamiliaMalha || (typeof require === "function" ? (function () { try { return require("./familiamalha.js"); } catch (Ka) { return null; } })() : null);
if (Aa) Aa.completar(U, Z, _, ua); else { ua.ok = false; ua.erros.push("o leitor de família importada (js/familiamalha.js) não carregou"); }
}
if (U.geometria === "marcenaria") {
var Ba = a.Marcenaria || (typeof require === "function" ? (function () { try { return require("./marcenaria.js"); } catch (Ka) { return null; } })() : null);
if (Ba) Ba.completar(U, Z, _, ua); else { ua.ok = false; ua.erros.push("o motor de marcenaria (js/marcenaria.js) não carregou"); }
}
if (U.geometria === "mob") {
var Ca = a.FamiliasMob || (typeof require === "function" ? (function () { try { return require("./familiasmob.js"); } catch (Ka) { return null; } })() : null);
if (Ca) Ca.completar(U, Z, _, ua); else { ua.ok = false; ua.erros.push("o gerador de mobiliário (js/familiasmob.js) não carregou"); }
}
if (!U.geometria && U.mob && a.FamiliasMob && a.FamiliasMob.simboloDe) { var Da = a.FamiliasMob.simboloDe(U, aa); if (Da) ua.simboloPlanta = Da; ua.mob = { triangulos: ua.solidos.reduce(function (Ka, La) { return Ka + La.f.length / 3; }, 0), pecas: ua.solidos.length }; }
if (U.copaPlanta) ua.simboloPlanta = { copa: [{ x: 0, z: 0, r: Math.max(0.05, da(U.copaPlanta.raio, 0.5)), estilo: U.copaPlanta.estilo }] };
if (U.faixaPlanta) ua.simboloPlanta = { faixa: { x: 0, z: 0, larg: da(U.faixaPlanta.larg, 1), prof: da(U.faixaPlanta.prof, 1), trama: true } };
if (U.geometria === "andaime") {
var Ea = a.FamiliasAndaime || (typeof require === "function" ? (function () { try { return require("./familiasandaime.js"); } catch (Ka) { return null; } })() : null);
if (Ea) Ea.completar(U, Z, _, ua); else { ua.ok = false; ua.erros.push("o gerador do andaime (js/familiasandaime.js) não carregou"); }
}
if (U.geometria === "piscinageo") {
var Fa = a.FamiliasPiscina || (typeof require === "function" ? (function () { try { return require("./familiaspiscina.js"); } catch (Ka) { return null; } })() : null);
if (Fa && Fa.completar) Fa.completar(U, Z, _, ua); else { ua.ok = false; ua.erros.push("o gerador da piscina (js/familiaspiscina.js) não carregou"); }
}
if (U.geometria === "marmoraria") {
var Ga = a.Marmoraria || (typeof require === "function" ? (function () { try { return require("./marmoraria.js"); } catch (Ka) { return null; } })() : null);
if (Ga) Ga.completar(U, Z, _, ua); else { ua.ok = false; ua.erros.push("o motor de marmoraria (js/marmoraria.js) não carregou"); }
}
if (U.agua || U.padrao) {
var Ha = a.BimAgua || (typeof require === "function" ? (function () { try { return require("./bimagua.js"); } catch (Ka) { return null; } })() : null);
if (Ha) Ha.completar(U, ua, da, _);
}
delete ua.$interior;
if (_.Pintura_peca) {
var Ia = a.BimPinturaPeca || (typeof require === "function" ? (function () { try { return require("./bimpinturapeca.js"); } catch (Ka) { return null; } })() : null);
if (Ia) { ua.solidos = Ia.aplicar(ua.solidos, _.Pintura_peca); ua.pintura = String(_.Pintura_peca); }
}
if (U.faceParede != null && U.faceParede !== "") {
ua.faceParede = da(U.faceParede, 0);
var Ja = ua.caixaObstaculo || ua.caixa;
if (Ja && isFinite(Ja.z0) && Ja.z0 < ua.faceParede) { ua.caixaObstaculo = { x0: Ja.x0, y0: Ja.y0, z0: ua.faceParede, x1: Ja.x1, y1: Ja.y1, z1: Ja.z1 }; }
}
return ua;
}
function P(U, V) {
if (!U) return undefined;
if (Object.prototype.hasOwnProperty.call(U, V)) return U[V];
var W = k(V), X = Object.keys(U);
for (var Y = 0; Y < X.length; Y++) if (k(X[Y]) === W) return U[X[Y]];
return undefined;
}
function Q(U) {
var V = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity };
function W(X, Y, Z) { if (X < V.x0) V.x0 = X; if (X > V.x1) V.x1 = X; if (Y < V.y0) V.y0 = Y; if (Y > V.y1) V.y1 = Y; if (Z < V.z0) V.z0 = Z; if (Z > V.z1) V.z1 = Z; }
U.forEach(function (X) {
if (X.forma === "caixa") { W(X.x - X.dx / 2, X.y, X.z - X.dz / 2); W(X.x + X.dx / 2, X.y + X.dy, X.z + X.dz / 2); }
else if (X.forma === "cilindro") {
if (X.eixo === "y") { W(X.x - X.raio, X.y, X.z - X.raio); W(X.x + X.raio, X.y + X.altura, X.z + X.raio); }
else if (X.eixo === "x") { W(X.x, X.y - X.raio, X.z - X.raio); W(X.x + X.altura, X.y + X.raio, X.z + X.raio); }
else { W(X.x - X.raio, X.y - X.raio, X.z); W(X.x + X.raio, X.y + X.raio, X.z + X.altura); }
} else if (X.forma === "malha") {
for (var Y = 0; Y + 2 < X.v.length; Y += 3) W(X.x + X.v[Y], X.y + X.v[Y + 1], X.z + X.v[Y + 2]);
} else {
var Z = (X.rot || 0) * Math.PI / 180, _ = Math.cos(Z), $ = Math.sin(Z);
var aa = function (ba, ca, da) { W(X.x + ba * _ + da * $, X.y + ca, X.z - ba * $ + da * _); };
X.contorno.forEach(function (ba) {
if (X.plano === "frente") { aa(ba[0], ba[1], 0); aa(ba[0], ba[1], X.altura); }
else { aa(ba[0], 0, ba[1]); aa(ba[0], X.altura, ba[1]); }
});
}
});
return V.x0 === Infinity ? null : V;
}
function R(U, V) {
return {
id: "fam-" + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36),
nome: U || "Família nova", categoria: c[V] ? V : "generico", descricao: "", hospedagem: "livre",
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
function S(U) { return JSON.parse(JSON.stringify(U)); }
var T = {
TIPOS_DADO: b, CATEGORIAS: c, FORMAS: d, UNIDADES_QTO: e,
formula: u, analisar: p, referencias: function (U) { return Object.keys(r(p(U))); },
validar: v, ordemCalculo: D, avaliar: O, nova: R, clonar: S,
camposDoSolido: C, nomeValido: j, triangulos: L,
parametrosEstado: function () { var U = h(); return U ? U.parametrosEstado() : []; }
};
a.Familia = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
