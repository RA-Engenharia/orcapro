/*RA:070159b17a375e0df1afde9057e6713e:6371192de469058786a5deb1e5d8c903*/
(function (a) {
"use strict";
function b(h) {
if (typeof h === "number") return isFinite(h) ? h : 0;
if (h == null) return 0;
var i = String(h).trim();
if (!i) return 0;
i = i.replace(/[^0-9.,\-]/g, "");
if (!i) return 0;
var j = i.indexOf(",") > -1, k = i.indexOf(".") > -1;
if (j && k) {
if (i.lastIndexOf(",") > i.lastIndexOf(".")) i = i.replace(/\./g, "").replace(",", ".");
else i = i.replace(/,/g, "");
} else if (j) {
i = (i.match(/,/g) || []).length > 1 ? i.replace(/,/g, "") : i.replace(",", ".");
} else if (k && (i.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(i)) i = i.replace(/\./g, "");
else { var l = i.lastIndexOf("."); i = i.slice(0, l).replace(/\./g, "") + "." + i.slice(l + 1); }
} else if (k && /^-?\d{1,3}(\.\d{3})+$/.test(i) && !/^-?0\./.test(i)) {
i = i.replace(/\./g, "");
}
var m = parseFloat(i);
return isFinite(m) ? m : 0;
}
function c(h) { return (typeof Util !== "undefined" && Util.fixEnc) ? Util.fixEnc(String(h == null ? "" : h)) : String(h == null ? "" : h); }
function d(h) { return c(h).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim(); }
function e(h) {
if (typeof Util !== "undefined" && Util.unidadeChave) return Util.unidadeChave(h);
var i = String(h == null ? "" : h).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
.replace(/²/g, "2").replace(/³/g, "3").replace(/[^a-z0-9]/g, ""), j;
do { j = i; i = i.replace(/([a-z0-9])x([a-z0-9])/g, "$1$2"); } while (i !== j);
if (i === "und" || i === "unid" || i === "uni" || i === "u") return "un";
return i;
}
function f(h) { return Math.round(b(h) * 100) / 100; }
var g = {
_deps: { Escopo: null },
_E: function () { return this._deps.Escopo || (typeof a !== "undefined" && a.Escopo) || (typeof Escopo !== "undefined" ? Escopo : null); },
DEFAULTS: {
faces: 2,
receita: "interna_pintura",
incluiAlvenaria: true
},
RECEITAS: {
interna_pintura: {
rotulo: "Parede interna · reboco + pintura",
camadas: [
{ camada: "Alvenaria de vedação", termo: "alvenaria vedacao bloco ceramico", un: "M2", porFace: false, seq: 1, base: true },
{ camada: "Chapisco", termo: "chapisco argamassa parede", un: "M2", porFace: true, seq: 2 },
{ camada: "Massa única (reboco)", termo: "massa unica parede argamassa", un: "M2", porFace: true, seq: 3 },
{ camada: "Massa corrida PVA", termo: "massa corrida pva parede", un: "M2", porFace: true, seq: 4 },
{ camada: "Pintura látex", termo: "pintura latex acrilica parede", un: "M2", porFace: true, seq: 5 }
]
},
externa_pintura: {
rotulo: "Parede externa · emboço + pintura acrílica",
camadas: [
{ camada: "Alvenaria de vedação", termo: "alvenaria vedacao bloco ceramico", un: "M2", porFace: false, seq: 1, base: true },
{ camada: "Chapisco", termo: "chapisco argamassa parede", un: "M2", porFace: true, seq: 2 },
{ camada: "Emboço / massa única", termo: "emboco reboco parede argamassa", un: "M2", porFace: true, seq: 3 },
{ camada: "Pintura acrílica", termo: "pintura acrilica parede", un: "M2", porFace: true, seq: 4 }
]
},
ceramica: {
rotulo: "Área molhada · revestimento cerâmico",
camadas: [
{ camada: "Alvenaria de vedação", termo: "alvenaria vedacao bloco ceramico", un: "M2", porFace: false, seq: 1, base: true },
{ camada: "Chapisco", termo: "chapisco argamassa parede", un: "M2", porFace: true, seq: 2 },
{ camada: "Emboço", termo: "emboco reboco parede argamassa", un: "M2", porFace: true, seq: 3 },
{ camada: "Revestimento cerâmico", termo: "revestimento ceramico parede", un: "M2", porFace: true, seq: 4 }
]
}
},
receitas: function () {
var h = this, i = [];
Object.keys(this.RECEITAS).forEach(function (j) { i.push({ id: j, rotulo: h.RECEITAS[j].rotulo }); });
return i;
},
explodir: function (h, i) {
h = h || {};
var j = {};
var k = (i && i.excluirFontes && i.excluirFontes.length) ? i.excluirFontes : null;
for (var l in this.DEFAULTS) j[l] = this.DEFAULTS[l];
["faces", "receita", "incluiAlvenaria"].forEach(function (A) { if (h[A] != null) j[A] = h[A]; });
if (i) for (l in i) if (i[l] != null) j[l] = i[l];
var m = Math.max(1, Math.round(b(j.faces)) || 2);
var n = b(h.area) > 0 ? b(h.area) : (b(h.comprimento) * b(h.altura));
var o = Math.max(0, f(n - b(h.descontos)));
var p = this._receita(j.receita);
var q = [];
p.camadas.forEach(function (A) {
if (A.base && !j.incluiAlvenaria) return;
if (A.so && d(A.so) !== d(j.receita.indexOf("externa") >= 0 ? "externa" : "interna")) return;
var B = f(o * (A.porFace ? m : 1));
q.push({ c: A, qtd: B, termoOk: !!(A.termo && String(A.termo).trim()) });
});
var r = [];
q.forEach(function (A) { if (A.termoOk) r.push({ etapa: h.nome || "Parede", descricao: A.c.termo, unidade: A.c.un, quantidade: A.qtd }); });
var s = this._E();
var t = (s && s.analisarItensIA) ? s.analisarItensIA(r, k ? { excluirFontes: k } : undefined) : [];
var u = [], v = 0, w = 0, x = 0, y = 0, z = 0;
q.forEach(function (A, B) {
var C = A.termoOk ? (t[z++] || { candidatos: [], escolhido: -1, status: "pendente" }) : { candidatos: [], escolhido: -1, status: "pendente" };
var D = (C.escolhido != null && C.escolhido >= 0) ? C.candidatos[C.escolhido] : null;
var E = C.status || (D ? "ok" : "pendente");
var F = false;
if (D && D.item && e(D.item.unidade) !== e(A.c.un)) { F = true; E = "revisar"; }
var G = !(b(A.qtd) > 0);
if (G) y++; else if (E === "ok") v++; else if (E === "revisar") x++; else w++;
u.push({
camada: A.c.camada, seq: A.c.seq, base: !!A.c.base, porFace: !!A.c.porFace,
descricao: A.c.termo, unidade: A.c.un, quantidade: A.qtd,
status: E, unidadeDivergente: F, qtdZero: G,
candidatos: C.candidatos || [], escolhido: (C.escolhido != null ? C.escolhido : -1),
confianca: D ? b(D.confianca) : 0, fonte: D ? (D.fonte || "SINAPI") : null
});
});
u.sort(function (A, B) { return A.seq - B.seq; });
return {
parede: { nome: h.nome || "Parede", areaBruta: f(n), descontos: f(b(h.descontos)), areaLiquida: o, faces: m },
receita: { id: j.receita, rotulo: p.rotulo }, incluiAlvenaria: !!j.incluiAlvenaria,
camadas: u, nCamadas: u.length, nOk: v, nRevisar: x, nPendentes: w, nZerados: y
};
},
aplicarNoOrcamento: function (h, i, j, k) {
k = k || {};
if (!h || typeof Orcamento === "undefined" || !Orcamento.addItem) return { adicionadas: 0, puladas: (j || []).length };
var l = !!k.incluirRevisar;
var m = 0, n = 0;
(j || []).slice().sort(function (o, p) { return o.seq - p.seq; }).forEach(function (o) {
var p = o.status === "ok" || (l && o.status === "revisar");
var q = (o.escolhido != null && o.escolhido >= 0 && o.candidatos) ? o.candidatos[o.escolhido] : null;
if (!p || !q || !q.item || !(b(o.quantidade) > 0)) { n++; return; }
var r = {};
for (var s in q.item) r[s] = q.item[s];
r.baseFonte = q.fonte || r.baseFonte || "SINAPI";
Orcamento.addItem(h, i, r, o.quantidade);
m++;
});
return { adicionadas: m, puladas: n };
},
camadasAmbiente: function (h, i) {
var j = this.explodir({ nome: "Parede do ambiente", area: 1, faces: 1, receita: h, incluiAlvenaria: false }, i);
var k = [], l = [];
j.camadas.forEach(function (m) {
var n = m.status === "ok" && m.escolhido >= 0 && m.candidatos ? m.candidatos[m.escolhido] : null;
if (n && n.item && n.item.codigo != null) k.push({ codigo: String(n.item.codigo), medida: "areaParede", fator: 1, acab: "parede", rotulo: "Parede — " + m.camada });
else l.push({ camada: m.camada, motivo: m.unidadeDivergente ? "a composição achada não é em m²" : "sem composição SINAPI casada para \"" + m.descricao + "\"" });
});
return { receita: j.receita, servicos: k, pendentes: l };
},
_receita: function (h) {
return this.RECEITAS[h] || this.RECEITAS[this.DEFAULTS.receita];
}
};
a.ParedeCebola = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
