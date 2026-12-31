/*RA:4614e4a84107c6d3260ff1ffcfcbb14b:3f59d106ce38126a58090ce2418e00b9*/
(function (a) {
"use strict";
var b = {
atualizado: "2026-07",
categorias: [
["cabeca", "Proteção da cabeça"], ["visao", "Olhos e face"], ["auditiva", "Auditiva"],
["respiratoria", "Respiratória"], ["maos", "Mãos e braços"], ["pes", "Pés e pernas"],
["tronco", "Tronco"], ["alturas", "Proteção contra quedas"], ["corpo", "Vestimenta / sinalização"],
["pele", "Proteção da pele"]
],
itens: [
{ id: "epi-cap-aba", categoria: "cabeca", nome: "Capacete de segurança aba frontal", descricao: "Capacete classe B, com suspensão e jugular, para construção civil", unidade: "un", valorRef: 22.90, vidaUtilDias: 1825, ca: "" },
{ id: "epi-cap-abatot", categoria: "cabeca", nome: "Capacete aba total", descricao: "Capacete aba total classe B, proteção contra sol e impacto", unidade: "un", valorRef: 29.90, vidaUtilDias: 1825, ca: "" },
{ id: "epi-jugular", categoria: "cabeca", nome: "Jugular / carneira para capacete", descricao: "Jugular de reposição com fixação no capacete", unidade: "un", valorRef: 6.50, vidaUtilDias: 365, ca: "" },
{ id: "epi-touca", categoria: "cabeca", nome: "Touca árabe / balaclava", descricao: "Proteção da nuca e pescoço contra sol", unidade: "un", valorRef: 12.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-oculos-inc", categoria: "visao", nome: "Óculos de proteção incolor", descricao: "Óculos de segurança lente incolor antirrisco/antiembaçante", unidade: "un", valorRef: 8.90, vidaUtilDias: 365, ca: "" },
{ id: "epi-oculos-esc", categoria: "visao", nome: "Óculos de proteção fumê (solar)", descricao: "Óculos de segurança lente escura, proteção UV", unidade: "un", valorRef: 9.90, vidaUtilDias: 365, ca: "" },
{ id: "epi-oculos-ampla", categoria: "visao", nome: "Óculos ampla visão (sobrepor)", descricao: "Óculos ampla visão, uso sobre óculos de grau, respingos", unidade: "un", valorRef: 18.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-protetor-facial", categoria: "visao", nome: "Protetor facial (viseira)", descricao: "Protetor facial incolor com coroa, esmerilhadeira/respingos", unidade: "un", valorRef: 24.00, vidaUtilDias: 730, ca: "" },
{ id: "epi-mascara-solda", categoria: "visao", nome: "Máscara de solda", descricao: "Máscara de solda com visor, escurecimento fixo ou automático", unidade: "un", valorRef: 45.00, vidaUtilDias: 1095, ca: "" },
{ id: "epi-plug", categoria: "auditiva", nome: "Protetor auditivo tipo plug", descricao: "Protetor auricular de inserção (plug) silicone, com cordão", unidade: "par", valorRef: 3.50, vidaUtilDias: 180, ca: "" },
{ id: "epi-concha", categoria: "auditiva", nome: "Protetor auditivo tipo concha", descricao: "Abafador de ruído tipo concha, arco ajustável", unidade: "un", valorRef: 32.00, vidaUtilDias: 1095, ca: "" },
{ id: "epi-pff1", categoria: "respiratoria", nome: "Máscara descartável PFF1", descricao: "Respirador descartável PFF1 (poeiras e névoas)", unidade: "un", valorRef: 2.80, vidaUtilDias: 30, ca: "" },
{ id: "epi-pff2", categoria: "respiratoria", nome: "Máscara descartável PFF2", descricao: "Respirador descartável PFF2 (poeiras finas, sílica)", unidade: "un", valorRef: 4.20, vidaUtilDias: 30, ca: "" },
{ id: "epi-semifacial", categoria: "respiratoria", nome: "Respirador semifacial", descricao: "Peça semifacial reutilizável para filtros (químico/mecânico)", unidade: "un", valorRef: 55.00, vidaUtilDias: 1095, ca: "" },
{ id: "epi-filtro-quimico", categoria: "respiratoria", nome: "Filtro químico (par)", descricao: "Cartucho/filtro para respirador (vapores orgânicos)", unidade: "par", valorRef: 38.00, vidaUtilDias: 90, ca: "" },
{ id: "epi-luva-raspa", categoria: "maos", nome: "Luva de raspa (couro)", descricao: "Luva de raspa cano curto, uso geral em obra", unidade: "par", valorRef: 9.90, vidaUtilDias: 60, ca: "" },
{ id: "epi-luva-vaqueta", categoria: "maos", nome: "Luva de vaqueta", descricao: "Luva de vaqueta, melhor tato para manuseio", unidade: "par", valorRef: 14.00, vidaUtilDias: 90, ca: "" },
{ id: "epi-luva-nitrilica", categoria: "maos", nome: "Luva nitrílica", descricao: "Luva revestida em nitrílica, boa aderência", unidade: "par", valorRef: 6.50, vidaUtilDias: 30, ca: "" },
{ id: "epi-luva-latex", categoria: "maos", nome: "Luva de látex", descricao: "Luva de látex natural para concreto/argamassa", unidade: "par", valorRef: 4.50, vidaUtilDias: 30, ca: "" },
{ id: "epi-luva-pigmentada", categoria: "maos", nome: "Luva tricotada pigmentada", descricao: "Luva de algodão tricotada com pigmento antiderrapante", unidade: "par", valorRef: 3.20, vidaUtilDias: 30, ca: "" },
{ id: "epi-luva-pvc", categoria: "maos", nome: "Luva de PVC", descricao: "Luva de PVC cano longo, produtos químicos/umidade", unidade: "par", valorRef: 8.00, vidaUtilDias: 90, ca: "" },
{ id: "epi-luva-anticorte", categoria: "maos", nome: "Luva anticorte", descricao: "Luva resistente ao corte (nível conforme necessidade)", unidade: "par", valorRef: 16.00, vidaUtilDias: 90, ca: "" },
{ id: "epi-mangote", categoria: "maos", nome: "Mangote de raspa", descricao: "Mangote/manga de raspa para proteção do antebraço", unidade: "par", valorRef: 15.00, vidaUtilDias: 180, ca: "" },
{ id: "epi-botina-pvc", categoria: "pes", nome: "Botina de couro bico PVC", descricao: "Botina de segurança couro, biqueira de PVC, elástico", unidade: "par", valorRef: 69.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-botina-aco", categoria: "pes", nome: "Botina de couro bico de aço", descricao: "Botina de segurança couro, biqueira de aço", unidade: "par", valorRef: 89.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-bota-pvc", categoria: "pes", nome: "Bota de PVC / borracha", descricao: "Bota impermeável cano longo para concreto/água", unidade: "par", valorRef: 39.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-perneira", categoria: "pes", nome: "Perneira", descricao: "Perneira de segurança (proteção da canela)", unidade: "par", valorRef: 28.00, vidaUtilDias: 730, ca: "" },
{ id: "epi-avental-raspa", categoria: "tronco", nome: "Avental de raspa", descricao: "Avental de raspa para solda/esmerilhamento", unidade: "un", valorRef: 26.00, vidaUtilDias: 730, ca: "" },
{ id: "epi-avental-pvc", categoria: "tronco", nome: "Avental de PVC", descricao: "Avental impermeável de PVC", unidade: "un", valorRef: 14.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-colete", categoria: "corpo", nome: "Colete refletivo", descricao: "Colete de sinalização com faixas refletivas", unidade: "un", valorRef: 15.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-capa-chuva", categoria: "corpo", nome: "Capa de chuva", descricao: "Capa de chuva PVC com capuz", unidade: "un", valorRef: 22.00, vidaUtilDias: 365, ca: "" },
{ id: "epi-uniforme", categoria: "corpo", nome: "Uniforme (calça + camisa)", descricao: "Conjunto de uniforme de obra (controle de entrega)", unidade: "conj", valorRef: 65.00, vidaUtilDias: 180, ca: "" },
{ id: "epi-cinturao", categoria: "alturas", nome: "Cinturão paraquedista", descricao: "Cinturão de segurança tipo paraquedista, trabalho em altura", unidade: "un", valorRef: 95.00, vidaUtilDias: 1825, ca: "" },
{ id: "epi-talabarte-y", categoria: "alturas", nome: "Talabarte em Y com absorvedor", descricao: "Talabarte duplo (Y) com absorvedor de energia e ganchos", unidade: "un", valorRef: 120.00, vidaUtilDias: 1825, ca: "" },
{ id: "epi-talabarte-simples", categoria: "alturas", nome: "Talabarte simples", descricao: "Talabarte de posicionamento regulável", unidade: "un", valorRef: 65.00, vidaUtilDias: 1825, ca: "" },
{ id: "epi-trava-quedas", categoria: "alturas", nome: "Trava-quedas", descricao: "Trava-quedas deslizante para corda/cabo", unidade: "un", valorRef: 85.00, vidaUtilDias: 1825, ca: "" },
{ id: "epi-protetor-solar", categoria: "pele", nome: "Protetor solar FPS 30+", descricao: "Creme protetor de segurança contra radiação solar, trabalho a céu aberto (NR-6, Anexo I, grupo G) — informe o valor da sua compra", unidade: "un", valorRef: 0, vidaUtilDias: 90, ca: "" }
]
};
function c(e) {
e = String(e == null ? "" : e).toLowerCase();
return e.normalize ? e.normalize("NFD").replace(/[̀-ͯ]/g, "") : e;
}
var d = {
carregado: false,
carregando: false,
_itens: [],
_cats: [],
carregarDe: function (e) {
this._itens = (e && e.itens) || [];
this._cats = (e && e.categorias) || [];
this.carregado = this._itens.length > 0;
this.carregando = false;
return this._itens.length;
},
carregar: function () {
if (this.carregado) return Promise.resolve(this._itens.length);
return Promise.resolve(this.carregarDe(b));
},
categorias: function () { return this._cats.slice(); },
rotuloCategoria: function (e) { for (var f = 0; f < this._cats.length; f++) { if (this._cats[f][0] === e) return this._cats[f][1]; } return e || ""; },
itens: function () { return this._itens.slice(); },
item: function (e) { for (var f = 0; f < this._itens.length; f++) { if (this._itens[f].id === e) return this._itens[f]; } return null; },
buscar: function (e, f) {
if (!this.carregado) this.carregarDe(b);
f = f || {};
var g = f.categoria || null, h = f.max || 100;
var i = c(e).split(" ").filter(Boolean), j = [];
for (var k = 0; k < this._itens.length && j.length < h; k++) {
var l = this._itens[k];
if (g && l.categoria !== g) continue;
if (i.length) {
var m = c(l.nome + " " + (l.descricao || "") + " " + this.rotuloCategoria(l.categoria)), n = true;
for (var o = 0; o < i.length; o++) { if (m.indexOf(i[o]) === -1) { n = false; break; } }
if (!n) continue;
}
j.push(l);
}
return j;
},
consultaCaUrl: function (e) { var f = String(e || "").replace(/\D/g, ""); return f ? "https://consultaca.com/" + f : "https://consultaca.com/"; },
NAO_SE_APLICA: "N/A",
caNaoSeAplica: function (e) {
var f = String(e == null ? "" : e).trim().toUpperCase();
if (!f) return false;
if (f.normalize) f = f.normalize("NFD").replace(/[̀-ͯ]/g, "");
f = f.replace(/[.\s]/g, "");
return f === "N/A" || f === "NA" || f === "-" || f === "--" || f === "—"
|| f === "NAOSEAPLICA" || f === "NAOAPLICA" || f === "NAOSEAPLICAVEL" || f === "SEMCA";
},
caNormalizado: function (e) {
return this.caNaoSeAplica(e) ? this.NAO_SE_APLICA : String(e == null ? "" : e).trim();
},
caPendente: function (e) {
if (this.caNaoSeAplica(e)) return false;
return !String(e == null ? "" : e).replace(/\D/g, "");
},
caTemNumero: function (e) {
if (this.caNaoSeAplica(e)) return false;
return !!String(e == null ? "" : e).replace(/\D/g, "");
},
normNome: function (e) {
var f = String(e == null ? "" : e);
if (f.normalize) f = f.normalize("NFD").replace(/[̀-ͯ]/g, "");
return f.toUpperCase().replace(/[^A-Z0-9]+/g, " ").trim();
},
_VAZIAS: { DE: 1, DA: 1, DO: 1, DAS: 1, DOS: 1, COM: 1, PARA: 1, EM: 1, E: 1, A: 1, O: 1, TIPO: 1, UNID: 1, UN: 1, PAR: 1, PARES: 1, CX: 1, PCT: 1 },
palavras: function (e) {
var f = this;
return this.normNome(e).split(" ").filter(function (g) {
return g.length >= 3 && !f._VAZIAS[g] && !/^\d+$/.test(g);
});
},
caDeCompras: function (e, f, g) {
var h = this, i = this.normNome(e), j = null;
if (!i) return null;
(f || []).forEach(function (k) {
if (j) return;
if (!h.caTemNumero(k && k.ca)) return;
if (g && k.epiId && String(k.epiId) === String(g)) { j = k; return; }
var l = h.normNome(k.nome || k.descricao || "");
if (!l) return;
if (l === i) { j = k; return; }
var m = h.palavras(e), n = h.palavras(k.nome || k.descricao || "");
if (!m.length || !n.length) return;
var o = m.length <= n.length ? m : n, p = m.length <= n.length ? n : m;
var q = (o.length >= 2) || (o.length === 1 && o[0].length >= 6);
if (!q) return;
var r = o.every(function (s) { return p.indexOf(s) > -1; });
if (r) j = k;
});
if (!j) return null;
return { ca: String(j.ca).replace(/\D/g, ""), de: j.nome || j.descricao || "", nota: j.notaNumero || j.nf || "" };
},
duplicarEntrega: function (e, f, g) {
var h = e || {}, i = f || {}, j = g || {};
var k = (h.itens || []).map(function (l) {
var m = {};
for (var n in l) if (l.hasOwnProperty(n)) m[n] = l[n];
return m;
});
return {
numero: j.numero || "",
data: j.data || h.data || "",
obraId: j.obraId != null ? j.obraId : h.obraId,
colaboradorId: i.id || "",
colaboradorNome: i.nome || "",
colaboradorFuncao: i.funcao || "",
colaboradorCpf: i.cpf || "",
itens: k,
valorTotal: this.valorTotal ? this.valorTotal(k) : k.reduce(function (l, m) {
return l + (Number(m.quantidade) || 0) * (Number(m.valorUnit) || 0);
}, 0),
observacoes: h.observacoes || "",
duplicadaDe: h.id || ""
};
},
_propEmpresa: null,
usarProprios: function (e, f) {
var g = this, h = [], i = [];
var j = {};
b.itens.forEach(function (m) { j[m.id] = 1; });
var k = {};
var l = {};
b.categorias.forEach(function (m) { l[m[0]] = 1; });
(e || []).forEach(function (m) {
if (!m) return;
var n = String(m.nome == null ? "" : m.nome).trim();
if (n.length < 3) { i.push({ id: m && m.id, motivo: "Nome muito curto." }); return; }
var o = String(m.id == null ? "" : m.id).trim();
if (!o || j[o]) { i.push({ id: o, motivo: "Código reservado do catálogo de fábrica." }); return; }
if (k[o]) { i.push({ id: o, motivo: "Código repetido." }); return; }
k[o] = 1;
h.push({
id: o, categoria: l[m.categoria] ? m.categoria : "corpo", nome: n,
descricao: String(m.descricao == null ? "" : m.descricao),
unidade: String(m.unidade == null ? "" : m.unidade).trim() || "un",
valorRef: Number(m.valorRef) > 0 ? Number(m.valorRef) : 0,
vidaUtilDias: Number(m.vidaUtilDias) > 0 ? Math.round(Number(m.vidaUtilDias)) : 0,
ca: "",
proprio: true
});
});
this._itens = b.itens.concat(h);
this._cats = b.categorias;
this.carregado = this._itens.length > 0;
this._propEmpresa = f || null;
return { ok: true, aplicados: h.length, recusados: i, empresaId: f || null };
},
totalFabrica: function () { return b.itens.length; },
resumo: function () {
if (!this.carregado) this.carregarDe(b);
var e = {}; this._itens.forEach(function (f) { e[f.categoria] = (e[f.categoria] || 0) + 1; });
return { carregado: this.carregado, total: this._itens.length, categorias: this._cats.length, porCategoria: e };
}
};
if (a) a.Epi = d;
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
