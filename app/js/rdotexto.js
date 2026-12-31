/*RA:1354514a979b3415bc9b80fcc21387b9:b338d9b08016ae800cbca0ab00da029d*/
(function (a) {
"use strict";
function b(v) { return String(v == null ? "" : v).trim(); }
function c(v) {
return b(v).normalize("NFD").replace(/[̀-ͯ]/g, "")
.toLowerCase().replace(/\s+/g, " ").trim();
}
var d = {
um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6,
sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13,
quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17,
dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50
};
function e(v) {
var w = c(v);
if (/^\d+$/.test(w)) return parseInt(w, 10);
return d[w] !== undefined ? d[w] : null;
}
var f = ["pedreiro", "servente", "ajudante", "carpinteiro", "armador", "pintor",
"eletricista", "encanador", "bombeiro", "azulejista", "gesseiro", "soldador",
"operador", "motorista", "meio oficial", "oficial", "marceneiro", "vidraceiro",
"impermeabilizador", "calceteiro", "ferreiro", "montador"];
var g = ["engenheiro", "arquiteto", "mestre", "encarregado", "tecnico",
"estagiario", "apontador", "almoxarife", "vigia", "porteiro", "tst",
"seguranca", "administrativo", "auxiliar administrativo"];
function h(v) {
var w = [v, v + "s", v.replace(/ao$/, "oes"), v.replace(/l$/, "is")];
return w.filter(function (x, y) { return w.indexOf(x) === y; });
}
function i(v) {
var w = c(v), x = 0, y = 0, z = [];
function A(B, C) {
B.forEach(function (D) {
var E = null;
h(D).some(function (F) {
var G = new RegExp("(?:(\\d+|[a-z]+)\\s+" + F + "\\b)|(?:\\b" + F + "\\s*:?\\s*(\\d+))", "g");
var H;
while ((H = G.exec(w)) !== null) {
var I = e(H[1] || H[2]);
if (I === null || I <= 0 || I > 500) continue;
E = I; return true;
}
return false;
});
if (E !== null) { C(E); z.push({ funcao: D, qtd: E }); }
});
}
A(f, function (B) { x += B; });
A(g, function (B) { y += B; });
return { direto: x, indireto: y, detalhe: z };
}
var j = [
{ re: /\b(chuva|chuvoso|chuvendo|chovendo|choveu|temporal|tempestade)\b/, valor: "Chuvoso" },
{ re: /\b(garoa|garoando|chuvisco|nublado com chuva)\b/, valor: "Garoa" },
{ re: /\b(nublado|encoberto|fechado|cinzento)\b/, valor: "Nublado" },
{ re: /\b(sol|ensolarado|limpo|firme|bom tempo|tempo bom)\b/, valor: "Ensolarado" }
];
function k(v) {
var w = c(v);
for (var x = 0; x < j.length; x++) if (j[x].re.test(w)) return j[x].valor;
return "";
}
var l = /\b(parou|paramos|parada|paralisad|atrasou|atraso|impediu|impedimento|nao (?:deu|foi possivel|teve)|faltou|falta de|sem (?:material|energia|agua|equipamento)|quebrou|aguardando|esperando)\b/;
function m(v) {
var w = b(v).split(/[.;\n]+|,(?=\s*(?:mas|porem|so que)\b)/i);
var x = w.filter(function (y) { return l.test(c(y)); })
.map(function (y) { return b(y).replace(/^[,\s]+/, ""); })
.filter(function (y) { return y.length > 3; });
return x.join(". ");
}
function n(v) {
var w = b(v);
var x = [
/\bna\s+obra\s+(?:d[oa]\s+)?([A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9\s]{2,40}?)(?=[,.;]|\s+(?:concret|fizemo|fiz|hoje|come[cç]|termin|estamos|a\s+equipe|o\s+pessoal)|$)/i,
/\bobra\s+(?:d[oa]\s+)?([A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9\s]{2,40}?)(?=[,.;]|$)/i,
/\bn[oa]\s+([A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\s]{2,30}?)\s+(?:concret|fizemo|fiz|come[cç]|termin)/i
];
for (var y = 0; y < x.length; y++) {
var z = w.match(x[y]);
if (z && z[1]) {
var A = b(z[1]).replace(/\s+(hoje|ontem|a\s+equipe|o\s+pessoal)$/i, "");
if (A.length >= 3) return A;
}
}
return "";
}
function o(v, w) {
var x = c(v), y = /^\d{4}-\d{2}-\d{2}$/.test(b(w)) ? b(w) : "";
var z = x.match(/\b(\d{1,2})[\/\-](\d{1,2})(?:[\/\-](\d{2,4}))?\b/);
if (z) {
var A = parseInt(z[1], 10), B = parseInt(z[2], 10);
var C = z[3] ? parseInt(z[3], 10) : (y ? parseInt(y.slice(0, 4), 10) : 0);
if (C && C < 100) C += 2000;
if (A >= 1 && A <= 31 && B >= 1 && B <= 12 && C) {
return C + "-" + ("0" + B).slice(-2) + "-" + ("0" + A).slice(-2);
}
}
if (!y) return "";
if (/\bontem\b/.test(x)) {
var D = new Date(y + "T12:00:00Z");
D.setUTCDate(D.getUTCDate() - 1);
return D.toISOString().slice(0, 10);
}
return y;
}
var p = /^(bom dia|boa tarde|boa noite|ola|oi|opa|e ai|obrigad\w*|valeu|ok|blz|beleza)[\s,!.]*/i;
function q(v, w) {
var x = b(v).split(/[.;\n!?]+/).map(function (A) { return b(A); }).filter(Boolean);
var y = c(w);
var z = x.map(function (A) {
return b(String(A).replace(p, ""));
}).filter(function (A) {
if (!A) return false;
return !(y && y.indexOf(c(A)) > -1);
});
return z.join(". ");
}
function r(v, w) {
var x = b(v), y = w || {};
if (!x) return { data: "", obraNome: "", efetivoDireto: 0, efetivoIndireto: 0,
atividades: "", impedimentos: "", condicao: "", confianca: 0 };
var z = i(x);
var A = m(x);
var B = {
data: o(x, y.hoje),
obraNome: n(x),
efetivoDireto: z.direto,
efetivoIndireto: z.indireto,
atividades: q(x, A),
impedimentos: A,
condicao: k(x),
efetivoDetalhe: z.detalhe
};
var C = (B.obraNome ? 1 : 0) + ((B.efetivoDireto || B.efetivoIndireto) ? 1 : 0) + (B.atividades ? 1 : 0);
B.confianca = C / 3;
return B;
}
var s = new RegExp("\\b(" + [
"obra", "canteiro", "servico", "servicos", "laje", "lage", "viga", "pilar", "pilares",
"alvenaria", "bloco", "blocos", "tijolo", "reboco", "chapisco", "emboco", "massa",
"concret\\w*", "concretagem", "forma", "formas", "armacao", "ferragem", "escora",
"fundacao", "sapata", "baldrame", "radier", "estaca", "brocas?",
"escavacao", "aterro", "terraplanagem", "compactacao", "nivelamento",
"telhado", "telha", "cobertura", "calha", "forro", "gesso", "drywall",
"piso", "contrapiso", "revestimento", "azulejo", "porcelanato", "rejunte",
"pintura", "pintar", "massa corrida", "selador", "textura",
"hidraulic\\w*", "eletric\\w*", "eletrica", "tubulacao", "conduite", "fiacao",
"esquadria", "janela", "porta", "portas", "vidro", "impermeabiliz\\w*",
"demolicao", "demolir", "limpeza", "entulho", "carga", "descarga",
"muro", "calcada", "meio.?fio", "drenagem", "esgoto", "caixa d.?agua",
"betoneira", "andaime", "guincho", "retroescavadeira", "caminhao",
"medicao", "topografia", "locacao", "gabarito", "prumo", "esquadro"
].join("|") + ")\\b");
function t(v) {
v = v || {};
var w = (Number(v.efetivoDireto) || 0) + (Number(v.efetivoIndireto) || 0) > 0;
var x = !!b(v.obraNome);
var y = b(v.atividades) + " " + b(v.impedimentos);
var z = s.test(c(y));
var A = b(y).split(/[.;\n!?]+/).filter(function (C) { return b(C).length > 3; }).length <= 1;
var B = /^(voce|vc|sera|qual|quais|quando|quanto|quantos|como|onde|porque|por que|pode|poderia|consegue|tem como)\b/.test(c(y));
if (z && !w && !x && B && A) {
return {
ok: false, motivo: "e-pergunta",
aviso: "Isso me pareceu uma pergunta, não o diário do dia, então não registrei. " +
"Se for o diário, me manda quantas pessoas trabalharam e o que foi feito.",
sinais: { efetivo: false, obra: false, vocabulario: true, pergunta: true }
};
}
if (w || x || z) {
return { ok: true, sinais: { efetivo: w, obra: x, vocabulario: z } };
}
return {
ok: false,
motivo: b(v.atividades) ? "sem-sinal-de-obra" : "sem-conteudo",
aviso: b(v.atividades)
? "Não entendi isso como diário de obra, então não registrei nada. " +
"Se for o diário, me manda de novo dizendo quantas pessoas trabalharam e o que foi feito. " +
"Se for outro assunto, fale direto com o responsável — eu só anoto diário."
: "Não veio nada que eu consiga registrar. Me diga a obra, quantas pessoas trabalharam e o que foi feito.",
sinais: { efetivo: false, obra: false, vocabulario: false }
};
}
var u = {
interpretar: r, pareceDiario: t, contarEfetivo: i, acharClima: k,
acharImpedimentos: m, acharObraNome: n,
acharData: o, numDe: e
};
a.RDOTexto = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
