/*RA:55b0e443e010b28f0213e32698f23200:1936a9cc77d0ed6ec3b1feeede750582*/
(function (a) {
"use strict";
var b = 1200;
var c = {
"6116": { familia: "epi", cat: "maos", rotulo: "luvas" },
"6216": { familia: "epi", cat: "maos", rotulo: "luvas de tecido" },
"9004": { familia: "epi", cat: "visao", rotulo: "óculos de proteção" },
"6506": { familia: "epi", cat: "cabeca", rotulo: "capacete" },
"6403": { familia: "epi", cat: "pes", rotulo: "calçado de segurança" },
"6401": { familia: "epi", cat: "pes", rotulo: "bota impermeável" },
"6402": { familia: "epi", cat: "pes", rotulo: "calçado" },
"9020": { familia: "epi", cat: "respiratoria", rotulo: "respirador" },
"6307": { familia: "epi", cat: "corpo", rotulo: "vestuário de segurança" },
"8467": { familia: "ferramenta_motor", cat: "equipamento", rotulo: "ferramenta com motor" },
"8508": { familia: "ferramenta_motor", cat: "equipamento", rotulo: "ferramenta elétrica" },
"8430": { familia: "ferramenta_motor", cat: "equipamento", rotulo: "máquina de obra" },
"8425": { familia: "ferramenta_motor", cat: "equipamento", rotulo: "guincho/talha" },
"8201": { familia: "ferramenta_manual", cat: "outros", rotulo: "ferramenta manual" },
"8203": { familia: "ferramenta_manual", cat: "outros", rotulo: "ferramenta de corte" },
"8204": { familia: "ferramenta_manual", cat: "outros", rotulo: "chave/ferramenta" },
"8205": { familia: "ferramenta_manual", cat: "outros", rotulo: "ferramenta manual" },
"2523": { familia: "material", cat: "cimento", rotulo: "cimento" },
"7214": { familia: "material", cat: "aco", rotulo: "aço/vergalhão" },
"7213": { familia: "material", cat: "aco", rotulo: "aço" },
"6810": { familia: "material", cat: "outros", rotulo: "artefato de concreto" },
"6904": { familia: "material", cat: "outros", rotulo: "bloco cerâmico" },
"3917": { familia: "material", cat: "hidraulica", rotulo: "tubo plástico" },
"8544": { familia: "material", cat: "eletrica", rotulo: "cabo elétrico" },
"4407": { familia: "material", cat: "madeira", rotulo: "madeira" },
"2710": { familia: "consumivel", cat: "outros", rotulo: "combustível/óleo" }
};
var d = [
{ re: /\bLUVA/i, cat: "maos" },
{ re: /\bOCULOS|\bÓCULOS/i, cat: "visao" },
{ re: /PROTETOR FACIAL|VISEIRA|MASCARA DE SOLDA|MÁSCARA DE SOLDA/i, cat: "visao" },
{ re: /\bCAPACETE|JUGULAR|TOUCA ARABE|BALACLAVA/i, cat: "cabeca" },
{ re: /PROTETOR AURICULAR|ABAFADOR|\bPLUG\b|CONCHA/i, cat: "auditiva" },
{ re: /RESPIRADOR|\bPFF[123]?\b|MASCARA DESCARTAVEL|MÁSCARA DESCARTÁVEL/i, cat: "respiratoria" },
{ re: /\bBOTINA|\bBOTA\b|PERNEIRA/i, cat: "pes" },
{ re: /CINTURAO|CINTURÃO|TALABARTE|TRAVA-QUEDAS|TRAVA QUEDAS/i, cat: "alturas" },
{ re: /AVENTAL|MANGOTE/i, cat: "tronco" },
{ re: /COLETE REFLETIVO|CAPA DE CHUVA|UNIFORME/i, cat: "corpo" },
{ re: /PROTETOR SOLAR|CREME PROTETOR/i, cat: "pele" }
];
var e = /GASOLINA|\bMOTOR\b|\b\d+(\.\d+)?\s?CC\b|\b2T\b|\b4T\b|ELETRIC|ELÉTRIC|A BATERIA|\bV\b\s?BATERIA/i;
var f = /\bCA\s*[:\-.]?\s*(\d{3,6})\b/i;
function g(k) {
k = String(k == null ? "" : k);
return k.normalize ? k.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase() : k.toUpperCase();
}
function h(k) {
if (typeof k === "number") return isFinite(k) ? k : 0;
if (k == null) return 0;
var l = String(k).trim();
if (!l) return 0;
l = l.replace(/[^0-9.,\-]/g, "");
if (!l) return 0;
var m = l.indexOf(",") > -1, n = l.indexOf(".") > -1;
if (m && n) {
if (l.lastIndexOf(",") > l.lastIndexOf(".")) l = l.replace(/\./g, "").replace(",", ".");
else l = l.replace(/,/g, "");
} else if (m) {
l = (l.match(/,/g) || []).length > 1 ? l.replace(/,/g, "") : l.replace(",", ".");
} else if (n && (l.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(l)) l = l.replace(/\./g, "");
else { var o = l.lastIndexOf("."); l = l.slice(0, o).replace(/\./g, "") + "." + l.slice(o + 1); }
} else if (n && /^-?\d{1,3}(\.\d{3})+$/.test(l) && !/^-?0\./.test(l)) {
l = l.replace(/\./g, "");
}
var p = parseFloat(l);
return isFinite(p) ? p : 0;
}
function i(k) { return Math.round(h(k) * 100) / 100; }
var j = {
LIMITE_BEM_PADRAO: b,
caDaDescricao: function (k) {
var l = f.exec(String(k == null ? "" : k));
return l ? l[1] : "";
},
sugerir: function (k, l) {
k = k || {};
l = l || {};
var m = h(l.limiteBem) > 0 ? h(l.limiteBem) : b;
var n = String(k.descricao || "");
var o = String(k.ncm || "").replace(/\D/g, "");
var p = o.slice(0, 4);
var q = c[p] || null;
var r = h(k.quantidade) || 1;
var s = h(k.valorUnitario) > 0 ? h(k.valorUnitario)
: (h(k.valor) > 0 ? h(k.valor) / r : 0);
var t = this.caDaDescricao(n);
var u = null;
for (var v = 0; v < d.length; v++) {
if (d[v].re.test(n)) { u = d[v]; break; }
}
var w = !!(q && q.familia !== "epi");
var x = s >= m;
if ((q && q.familia === "epi") || (u && !w && !x)) {
var y = (q && q.familia === "epi") ? q.cat : u.cat;
var z = !!(q && q.familia === "epi") && !!u;
return {
destino: "epi",
categoria: y,
ca: t,
confianca: z ? "alta" : (q && q.familia === "epi" ? "alta" : "media"),
motivo: z ? ("NCM " + p + " (" + q.rotulo + ") e a descrição dizem EPI")
: (q && q.familia === "epi" ? ("NCM " + p + " = " + q.rotulo)
: (p ? "a descrição indica EPI (o NCM " + p + " não está na minha tabela)"
: "a descrição indica EPI (a nota não trouxe NCM)"))
};
}
if (q && (q.familia === "ferramenta_motor" || q.familia === "ferramenta_manual")) {
var A = q.familia === "ferramenta_motor" || e.test(n);
if (s >= m) {
return {
destino: "patrimonio", categoria: "equipamento", ca: "",
confianca: "alta",
motivo: "NCM " + p + " (" + q.rotulo + ") e valor unitário " + s.toFixed(2) +
" ≥ limite de imobilização " + m.toFixed(2)
};
}
return {
destino: "estoque",
categoria: A ? "outros" : "outros", ca: "",
confianca: "baixa",
motivo: "NCM " + p + " (" + q.rotulo + ") é durável, mas " + s.toFixed(2) +
" < limite " + m.toFixed(2) + " — confirme se vira bem ou fica no almoxarifado"
};
}
if (q && (q.familia === "material" || q.familia === "consumivel")) {
return {
destino: "estoque", categoria: q.cat, ca: "",
confianca: "alta",
motivo: "NCM " + p + " = " + q.rotulo
};
}
if (s >= m) {
return {
destino: "patrimonio", categoria: "equipamento", ca: "",
confianca: "baixa",
motivo: (p ? "NCM " + p + " não está na minha tabela" : "a nota não trouxe NCM") +
", mas " + s.toFixed(2) + " ≥ limite de imobilização " + m.toFixed(2) + " — confirme"
};
}
return {
destino: "estoque", categoria: "outros", ca: "",
confianca: "baixa",
motivo: (p ? "NCM " + p + " não está na minha tabela" : "a nota não trouxe NCM") + " — confira o destino"
};
},
sugerirNota: function (k, l) {
var m = this;
return (k || []).map(function (n, o) {
var p = m.sugerir(n, l);
return {
idx: o,
numero: n.numero || (o + 1),
codigo: n.codigo || "",
descricao: n.descricao || "",
ncm: n.ncm || "",
cfop: n.cfop || "",
unidade: n.unidade || "un",
quantidade: h(n.quantidade) || 0,
valorUnitario: h(n.valorUnitario) > 0 ? h(n.valorUnitario)
: (h(n.quantidade) > 0 ? h(n.valor) / h(n.quantidade) : h(n.valor)),
valor: h(n.valor),
sugestao: p,
destino: p.destino,
categoria: p.categoria,
ca: p.ca,
obraId: "",
responsavelId: "",
st: "pendente"
};
});
},
travado: function (k) { return k === "lancado" || k === "pedido"; },
resolvido: function (k) { return k === "lancado" || k === "pedido" || k === "ignorado"; },
resumo: function (k, l) {
var m = {}, n = 0, o = 0, p = 0, q = 0;
(k || []).forEach(function (s) {
m[s.destino] = (m[s.destino] || 0) + 1;
n += h(s.valor);
if (s.st === "pedido") q++;
else if (s.st === "lancado") p++;
else if (s.st !== "ignorado") o++;
});
n = i(n);
var r = i(l);
return {
total: (k || []).length,
porDestino: m,
somaItens: n,
valorNota: r,
diferenca: i(n - r),
bate: Math.abs(n - r) < 0.01,
pendentes: o,
lancados: p,
doPedido: q
};
},
parcelas: function (k, l) {
k = k || {}; l = l || {};
var m = i(k.valorTotal);
var n = (k.duplicatas || []).filter(function (w) { return w && h(w.valor) > 0; });
var o = [];
if (n.length) {
o = n.map(function (w, x) {
return { num: x + 1, vencimento: w.vencimento || "", valor: i(w.valor), fonte: "duplicata" };
});
} else {
var p = Math.max(1, Math.round(h(l.parcelas) || 1));
var q = Math.floor((m / p) * 100) / 100;
var r = 0;
for (var s = 0; s < p; s++) {
var t = (s === p - 1) ? i(m - r) : q;
r = i(r + t);
o.push({ num: s + 1, vencimento: (l.vencimentos && l.vencimentos[s]) || k.vencimento || "", valor: t, fonte: "dividido" });
}
}
var u = 0; o.forEach(function (w) { u = i(u + w.valor); });
var v = i(m - u);
if (o.length && Math.abs(v) >= 0.01) {
o[o.length - 1].valor = i(o[o.length - 1].valor + v);
o[o.length - 1].ajustado = v;
}
return { parcelas: o, total: m, ajuste: v };
},
ratear: function (k, l) {
var m = {}, n = 0;
(l || []).forEach(function (r) {
var s = r.obraId || "";
m[s] = i((m[s] || 0) + h(r.valor));
n = i(n + h(r.valor));
});
var o = Object.keys(m);
if (!n || o.length <= 1) {
var p = o.length ? o[0] : "";
return (k || []).map(function (r) {
var s = {}; for (var t in r) if (Object.prototype.hasOwnProperty.call(r, t)) s[t] = r[t];
s.obraId = p; return s;
});
}
var q = [];
(k || []).forEach(function (r) {
var s = [], t = 0, u = 0, v = -1;
o.forEach(function (x, y) {
var z = Math.floor((h(r.valor) * (m[x] / n)) * 100) / 100;
t = i(t + z);
if (m[x] > v) { v = m[x]; u = y; }
s.push({ num: r.num, vencimento: r.vencimento, valor: z, obraId: x, fonte: r.fonte, rateado: true });
});
var w = i(h(r.valor) - t);
if (Math.abs(w) >= 0.01) s[u].valor = i(s[u].valor + w);
s.forEach(function (x) { if (x.valor > 0) q.push(x); });
});
return q;
},
categoriaFinanceira: function (k) {
var l = {};
(k || []).forEach(function (p) {
var q = p.destino === "patrimonio" ? "equipamento"
: (p.destino === "epi" ? "material"
: (p.destino === "consumo" ? "obra" : "material"));
l[q] = i((l[q] || 0) + h(p.valor));
});
var m = "material", n = -1;
for (var o in l) if (Object.prototype.hasOwnProperty.call(l, o)) {
if (l[o] > n) { n = l[o]; m = o; }
}
return m;
}
};
if (a) a.NFItens = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
