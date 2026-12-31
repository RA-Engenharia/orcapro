/*RA:72f2e3687383002eed6b029520547e1c:b029cda917e39444a96f61f824776923*/
(function (a) {
"use strict";
var b = null;
function c() {
var e = a.Arred;
if (e) return e;
if (typeof require === "function") {
try { e = require("./arredondamento.js"); if (e) { a.Arred = e; return e; } } catch (g) {}
}
if (!b) {
var f = function (g) { var h = Number(g); if (!isFinite(h)) return 0; var i = h < 0 ? -1 : 1; return i * (Math.floor(Math.abs(h) * 100 + 1e-9) / 100); };
b = {
PADRAO: "truncar2", INCIDENCIA_PADRAO: "unitario",
normalizar: function () { return "truncar2"; },
normalizarIncidencia: function (g) { return g === "final" ? "final" : "unitario"; },
valor: f, unitario: f, auxiliar: f,
puExato: function (g, h, i, j) { return this.puComBdi(g, h, i, j); },
puComBdi: function (g, h, i, j) { return j === "final" ? f(g) : f(Number(g || 0) * (1 + Number(h || 0) / 100)); },
totalItem: function (g, h, i, j, k) { return f(Number(g || 0) * this.puComBdi(h, i, j, k)); },
custoItem: function (g, h) { return f(Number(g || 0) * f(h)); }
};
try { console.warn("[OrçaPRO] arredondamento.js ausente — usando padrão do TCU embutido."); } catch (g) {}
}
return b;
}
var d = {
novo: function (e) {
e = e || {};
var f = Bdi.paramsDoModelo("padrao");
return {
id: Util.uid("orc"),
schemaVersao: CONFIG.schemaVersao,
numero: e.numero || ("ORC-" + new Date().getFullYear() + "-" + Math.floor(Math.random() * 9000 + 1000)),
nome: e.nome || "Novo Orçamento",
cliente: { nome: e.cliente || "", doc: "", contato: "" },
obra: { nome: e.obra || "", local: "", regime: "Empreitada" },
competenciaSinapi: Sinapi.competencia || CONFIG.sinapi.competenciaPadrao,
uf: Sinapi.uf || CONFIG.sinapi.ufPadrao,
desonerado: false,
bdi: { modeloId: "padrao", params: f, percentual: Bdi.calcular(f) },
config: this.configPadrao(e),
comercial: this.comercialPadrao(),
cronogramaMeses: 6,
etapas: [],
criadoEm: Util.agoraISO(),
atualizadoEm: Util.agoraISO()
};
},
copiarDe: function (e, f) {
var g = e || {}, h = f || {};
var i = JSON.parse(JSON.stringify(g));
i.id = Util.uid("orc");
i.numero = h.numero || ("ORC-" + new Date().getFullYear() + "-" + Math.floor(Math.random() * 9000 + 1000));
i.nome = h.nome || ("Cópia de " + (g.nome || "orçamento"));
i.criadoEm = Util.agoraISO();
i.atualizadoEm = Util.agoraISO();
i.copiadoDe = g.id || "";
i.copiadoDeNumero = g.numero || "";
if (!h.manterCliente) i.cliente = { nome: h.cliente || "", doc: "", contato: "" };
else if (h.cliente) i.cliente = { nome: h.cliente, doc: (g.cliente || {}).doc || "", contato: (g.cliente || {}).contato || "" };
if (!h.manterObra) i.obra = { nome: h.obra || "", local: "", regime: (g.obra || {}).regime || "Empreitada" };
["aprovado", "aprovadoEm", "aprovadoPor", "aprovacao", "assinatura",
"boletimAprovado", "travado", "status", "estado", "propostaGerada",
"propostaEm", "propostaCanal", "propostaPor", "propostaResposta",
"propostaHistorico", "obraId", "contratoId", "medicoes",
"estadoAprovacao", "historicoAprovacao", "revisaoMotivo", "revisaoPor",
"revisaoEm", "aprovadoPeloProprioAutor", "revisaoDe", "revisaoNumero",
"fechamento"].concat(d.CAMPOS_IA_LOCAIS).forEach(function (j) {
if (i[j] !== undefined) delete i[j];
});
if (h.semQuantidades) {
(i.etapas || []).forEach(function (j) {
(j.itens || []).forEach(function (k) { k.quantidade = 0; });
(j.subetapas || []).forEach(function (k) {
(k.itens || []).forEach(function (l) { l.quantidade = 0; });
});
});
}
return i;
},
CATEGORIAS_OBRA: [
"Calçadas e meio-fio",
"Construção e ampliação de rede de abastecimento de água",
"Creches e escolas — Construção", "Creches e escolas — Reforma",
"Drenagem e esgotamento sanitário",
"Edificação residencial", "Edificação comercial",
"Espaços públicos e praças — Construção", "Espaços públicos e praças — Reforma",
"Galpões",
"Hospitais e unidades de saúde — Construção", "Hospitais e unidades de saúde — Reforma",
"Infraestruturas esportivas — Construção", "Infraestruturas esportivas — Reforma",
"Muros e contenções",
"Passagens molhadas e pontes — Construção", "Passagens molhadas e pontes — Reforma",
"Pavimentação asfáltica", "Pavimentação e drenagem",
"Pavimentação em bloco de concreto intertravado", "Pavimentação em paralelepípedo",
"Prédios públicos — Construção", "Prédios públicos — Reforma",
"Reforma e manutenção predial",
"Terraplenagem", "Outra"
],
configPadrao: function (e) {
e = e || {};
return {
categoria: e.categoria || "",
prazoEntrega: e.prazoEntrega || "",
arredondamento: c().PADRAO,
bdiIncidencia: c().INCIDENCIA_PADRAO,
encargos: { tipo: "desonerado", horista: 0, mensalista: 0 },
permitirZerado: false,
licitacao: { ativo: false, tipo: "", abertura: "", processo: "" },
colunas: this.colunasPadrao()
};
},
colunasPadrao: function () {
return { pubdi: null, cat: null, ref: null, limiteAcimaPct: 5 };
},
garantirColunas: function (e) {
var f = (e.colunas && typeof e.colunas === "object" && !Array.isArray(e.colunas)) ? e.colunas : (e.colunas = this.colunasPadrao());
["pubdi", "cat", "ref"].forEach(function (h) { if (f[h] !== true && f[h] !== false) f[h] = null; });
var g = Number(f.limiteAcimaPct);
if (!isFinite(g) || g < 0 || g > 1000 || f.limiteAcimaPct === null || f.limiteAcimaPct === "") f.limiteAcimaPct = 5;
else f.limiteAcimaPct = g;
return f;
},
garantirConfig: function (e) {
if (!e) return this.configPadrao();
if (!e.config || typeof e.config !== "object") {
e.config = this.configPadrao();
if (Util.arr(e.etapas).length) e.config.migradoTcu = true;
}
var f = this.configPadrao();
for (var g in f) { if (e.config[g] == null) e.config[g] = f[g]; }
if (!e.config.encargos || typeof e.config.encargos !== "object") e.config.encargos = { tipo: "desonerado", horista: 0, mensalista: 0 };
if (!e.config.licitacao || typeof e.config.licitacao !== "object") e.config.licitacao = { ativo: false, tipo: "", abertura: "", processo: "" };
this.garantirColunas(e.config);
e.config.arredondamento = c().normalizar(e.config.arredondamento);
e.config.bdiIncidencia = c().normalizarIncidencia(e.config.bdiIncidencia);
if (typeof e.desonerado === "boolean") e.config.encargos.tipo = e.desonerado ? "desonerado" : "nao_desonerado";
return e.config;
},
comercialPadrao: function () {
return {
apresentacao: "",
condicoesPagamento: "Pagamento por medição mensal dos serviços executados, com vencimento em 5 dias úteis após a aprovação da medição.",
prazoExecucao: "A combinar conforme cronograma físico-financeiro.",
validadeProposta: "15 dias corridos a contar da data de emissão.",
validadeDias: 15,
garantia: "Garantia legal de 5 (cinco) anos para a solidez e segurança da obra, nos termos do art. 618 do Código Civil.",
incluso: "Fornecimento de materiais e mão de obra dos serviços orçados;\nLeis sociais e encargos trabalhistas;\nFerramentas e equipamentos de execução;\nLimpeza periódica e final da obra.",
excluso: "Projetos complementares e taxas de aprovação;\nLigações definitivas de água, energia e esgoto;\nMobiliário, paisagismo e itens de decoração;\nServiços não descritos expressamente nesta proposta.",
linkPlanilha: "",
premissas: "",
metodologia: "",
respContratada: "",
respContratante: ""
};
},
ehCertame: function (e) {
return !!(e && e.config && typeof e.config === "object" && e.config.licitacao && typeof e.config.licitacao === "object" && e.config.licitacao.certamepro);
},
garantirComercial: function (e, f) {
var g = this.ehCertame(e) || !!(f && f.certame);
var h = this.comercialPadrao();
if (!e.comercial || typeof e.comercial !== "object") {
e.comercial = h;
if (g) { e.comercial.validadeDias = null; e.comercial.validadeProposta = null; }
} else {
for (var i in h) {
if (g && (i === "validadeDias" || i === "validadeProposta")) continue;
if (e.comercial[i] == null) e.comercial[i] = h[i];
}
}
this.migrarValidadeCertame(e);
return e.comercial;
},
migrarValidadeCertame: function (e) {
var f = e && e.config && e.config.licitacao;
if (!f || typeof f !== "object" || !Object.prototype.hasOwnProperty.call(f, "validadePadraoAplicada")) return false;
var g = Number(f.validadePadraoAplicada), h = e.comercial, i = false;
if (g > 0 && h && typeof h === "object" && h.validadeDias != null && Number(h.validadeDias) === g) {
h.validadeDias = null;
if (h.validadeProposta === this.comercialPadrao().validadeProposta) h.validadeProposta = null;
i = true;
}
delete f.validadePadraoAplicada;
return i;
},
TEXTOS_PADRAO_PROPOSTA: {
premissas: "Condições normais de trabalho e acesso à obra;\nFornecimento de água e energia pelo contratante durante a execução;\nQuantitativos sujeitos a confirmação em projeto executivo.",
metodologia: "Execução por etapas com medição mensal, controle de qualidade e acompanhamento técnico responsável, seguindo normas técnicas vigentes (ABNT).",
respContratada: "Execução dos serviços conforme escopo e normas técnicas;\nFornecimento de mão de obra e EPIs da equipe;\nResponsável técnico com ART/RRT.",
respContratante: "Liberação da obra e acessos;\nFornecimento de água e energia;\nAprovação de projetos e licenças."
},
textoComercial: function (e, f) {
var g = (e && e.comercial && typeof e.comercial === "object") ? e.comercial : {};
var h = g[f];
if (Util.naoVazio(h)) return String(h).replace(/\r\n/g, "\n");
return Object.prototype.hasOwnProperty.call(d.TEXTOS_PADRAO_PROPOSTA, f) ? d.TEXTOS_PADRAO_PROPOSTA[f] : (h == null ? "" : String(h));
},
normalizarTextoComercial: function (e, f) {
var g = String(f == null ? "" : f).replace(/\r\n/g, "\n").trim();
var h = d.TEXTOS_PADRAO_PROPOSTA[e];
if (h != null && g === String(h).trim()) return "";
return g;
},
CAMPOS_IA_LOCAIS: ["iaEdicao", "iaHistorico", "revisoes"],
addEtapa: function (e, f) {
e.etapas.push({ id: Util.uid("eta"), codigo: "", nome: f || "Nova Etapa", itens: [] });
this._renumerarEtapas(e);
return e;
},
_renumerarEtapas: function (e) {
Util.arr(e && e.etapas).forEach(function (f, g) { f.codigo = String(g + 1) + ".0"; });
return e;
},
itemNumero: function (e, f) { return (e + 1) + "." + (f + 1); },
ehVaga: function (e) { return !!(e && e.vaga === true); },
normalizarVaga: function (e) {
if (!e || e.vaga !== true) return false;
var f = String(e.codigo == null ? "" : e.codigo).trim();
if (!f || f === "—" || !(Util.num(e.quantidade) > 0) || e.qtdPendente) return false;
delete e.vaga; delete e.vagaMotivo; delete e.qtdPendente; delete e.vagaPdf;
return true;
},
preencherVaga: function (e, f, g, h) {
var i = this._etapa(e, f);
if (!i) return false;
var j = null, k = null, l = -1;
Util.arr(i.itens).forEach(function (n, o) { if (n.id === g) j = n; if (n.id === h) { k = n; l = o; } });
if (!j || !k || j === k) return false;
var m = { id: j.id, numeroOrigem: j.numeroOrigem, subEtapaId: j.subEtapaId, vaga: j.vaga, vagaMotivo: j.vagaMotivo, vagaPdf: j.vagaPdf, qtdAntes: j.quantidade, pend: j.qtdPendente };
Object.keys(k).forEach(function (n) { if (n !== "id" && n !== "subEtapaId") j[n] = Util.clone(k[n]); });
j.id = m.id; j.vaga = m.vaga; j.vagaMotivo = m.vagaMotivo; j.vagaPdf = m.vagaPdf;
if (m.numeroOrigem != null) j.numeroOrigem = m.numeroOrigem; else delete j.numeroOrigem;
if (m.subEtapaId != null) j.subEtapaId = m.subEtapaId; else delete j.subEtapaId;
delete j.semPrecoReferencia;
if (Util.num(j.quantidade) > 0) delete j.qtdPendente;
else if (Util.num(m.qtdAntes) > 0 && !m.pend) { j.quantidade = m.qtdAntes; delete j.qtdPendente; }
else j.qtdPendente = true;
i.itens.splice(l, 1);
this.normalizarVaga(j);
return true;
},
subEtapas: function (e) { return Util.arr(e && e.subetapas); },
addSubEtapa: function (e, f, g, h) {
var i = this._etapa(e, f); if (!i) return null;
if (!Array.isArray(i.subetapas)) i.subetapas = [];
var j = { id: Util.uid("sub"), nome: Util.fixEnc(String(g == null ? "" : g).trim()) || "Nova sub etapa" };
i.subetapas.push(j);
if (h) Util.arr(i.itens).forEach(function (k) { if (!k.subEtapaId) k.subEtapaId = j.id; });
this._normalizarEtapa(i);
return j;
},
renomearSubEtapa: function (e, f, g, h) {
var i = this._etapa(e, f); if (!i) return e;
var j = this.subEtapas(i).filter(function (k) { return k.id === g; })[0];
if (j && Util.naoVazio(h)) j.nome = String(h).trim();
return e;
},
removerSubEtapa: function (e, f, g) {
var h = this._etapa(e, f); if (!h) return e;
h.subetapas = this.subEtapas(h).filter(function (i) { return i.id !== g; });
Util.arr(h.itens).forEach(function (i) { if (i.subEtapaId === g) i.subEtapaId = ""; });
this._normalizarEtapa(h);
return e;
},
moverSubEtapa: function (e, f, g, h) {
var i = this._etapa(e, f); if (!i) return e;
var j = this.subEtapas(i), k = -1;
for (var l = 0; l < j.length; l++) { if (j[l].id === g) { k = l; break; } }
if (k < 0) return e;
var m = k + (h < 0 ? -1 : 1);
if (m < 0 || m >= j.length) return e;
var n = j[k]; j[k] = j[m]; j[m] = n;
this._normalizarEtapa(i);
return e;
},
moverItemParaSub: function (e, f, g, h) {
var i = this._etapa(e, f); if (!i) return e;
var j = Util.arr(i.itens).filter(function (l) { return l.id === g; })[0];
if (!j) return e;
var k = this.subEtapas(i).filter(function (l) { return l.id === h; }).length > 0;
j.subEtapaId = (h && k) ? h : "";
this._normalizarEtapa(i);
return e;
},
_normalizarEtapa: function (e) {
if (!e) return e;
var f = this.subEtapas(e);
if (!f.length) {
Util.arr(e.itens).forEach(function (k) { if (k.subEtapaId) k.subEtapaId = ""; });
return e;
}
var g = {}, h = {}, i = [];
f.forEach(function (k) { g[k.id] = true; h[k.id] = []; });
Util.arr(e.itens).forEach(function (k) {
var l = (k.subEtapaId && g[k.subEtapaId]) ? k.subEtapaId : "";
if (!l) { if (k.subEtapaId) k.subEtapaId = ""; i.push(k); }
else h[l].push(k);
});
var j = i.slice();
f.forEach(function (k) { j = j.concat(h[k.id]); });
e.itens = j;
return e;
},
normalizarSubEtapas: function (e) {
var f = this;
Util.arr(e && e.etapas).forEach(function (g) { f._normalizarEtapa(g); });
return e;
},
removerEtapa: function (e, f) {
var g = Util.arr(e && e.etapas).filter(function (h) { return h.id === f; })[0];
if (g && this.travadosNaEtapa(e, g)) {
this._avisoTrava("remover");
return e;
}
e.etapas = Util.arr(e.etapas).filter(function (h) { return h.id !== f; });
this._renumerarEtapas(e);
return e;
},
_travadoOrgao: function (e, f) {
var g = a.Licitacao;
return !!(g && g.itemTravado && g.itemTravado(e, f));
},
travadosNaEtapa: function (e, f) {
var g = this, h = 0;
Util.arr(f && f.itens).forEach(function (i) { if (g._travadoOrgao(e, i)) h++; });
return h;
},
_recadoTrava: function (e) {
var f = a.Licitacao;
return (f && f.recadoTrava) ? f.recadoTrava(e) : "Item da planilha do órgão: travado no modo licitação.";
},
_avisoTrava: function (e) {
try { if (a.UI && a.UI.toast) a.UI.toast(this._recadoTrava(e), "aviso"); } catch (f) {}
},
moverEtapa: function (e, f, g) {
var h = Util.arr(e && e.etapas), i = -1;
for (var j = 0; j < h.length; j++) { if (h[j].id === f) { i = j; break; } }
if (i < 0) return e;
var k = i + (g < 0 ? -1 : 1);
if (k < 0 || k >= h.length) return e;
var l = h[i]; h[i] = h[k]; h[k] = l;
this._renumerarEtapas(e);
return e;
},
moverItem: function (e, f, g, h) {
var i = this._etapa(e, f); if (!i) return e;
var j = Util.arr(i.itens), k = -1;
for (var l = 0; l < j.length; l++) { if (j[l].id === g) { k = l; break; } }
if (k < 0) return e;
var m = k + (h < 0 ? -1 : 1);
if (m < 0 || m >= j.length) return e;
if ((j[k].subEtapaId || "") !== (j[m].subEtapaId || "")) return e;
var n = j[k]; j[k] = j[m]; j[m] = n;
return e;
},
_achaItem: function (e, f) {
var g = this._etapa(e, f.etapaId); if (!g) return null;
var h = Util.arr(g.itens);
for (var i = 0; i < h.length; i++) if (h[i].id === f.itemId) return { etapa: g, idx: i, item: h[i] };
return null;
},
duplicarItem: function (e, f, g) {
var h = this._achaItem(e, { etapaId: f, itemId: g });
if (!h || this._travadoOrgao(e, h.item)) return "";
var i = Util.clone(h.item);
i.id = Util.uid("itm");
h.etapa.itens.splice(h.idx + 1, 0, i);
return i.id;
},
inserirApos: function (e, f, g, h) {
var i = this._etapa(e, f); if (!i) return e;
var j = Util.arr(i.itens), k = -1, l = -1;
for (var m = 0; m < j.length; m++) { if (j[m].id === g) k = m; if (j[m].id === h) l = m; }
if (k < 0 || l < 0 || k === l + 1) return e;
var n = j.splice(k, 1)[0];
if (k < l) l--;
if (j[l].subEtapaId) n.subEtapaId = j[l].subEtapaId; else delete n.subEtapaId;
j.splice(l + 1, 0, n);
return e;
},
moverItens: function (e, f, g) {
var h = this, i = 0, j = {};
Util.arr(f).forEach(function (k) { (j[k.etapaId] = j[k.etapaId] || {})[k.itemId] = true; });
Object.keys(j).forEach(function (k) {
var l = h._etapa(e, k); if (!l) return;
var m = Util.arr(l.itens), n = j[k], o = g < 0 ? -1 : 1;
var p = []; for (var q = 0; q < m.length; q++) p.push(q);
if (o > 0) p.reverse();
p.forEach(function (r) {
var s = m[r]; if (!n[s.id] || h._travadoOrgao(e, s)) return;
var t = r + o; if (t < 0 || t >= m.length) return;
if (n[m[t].id] || (m[r].subEtapaId || "") !== (m[t].subEtapaId || "")) return;
var u = m[r]; m[r] = m[t]; m[t] = u; i++;
});
});
return i;
},
moverItensParaEtapa: function (e, f, g) {
var h = this._etapa(e, g), i = this, j = { movidos: 0, travados: 0, mesma: 0, refs: [] };
if (!h) return j;
Util.arr(f).forEach(function (k) {
var l = i._achaItem(e, k); if (!l) return;
if (l.etapa.id === h.id) { j.mesma++; return; }
if (i._travadoOrgao(e, l.item)) { j.travados++; return; }
l.etapa.itens.splice(l.idx, 1);
delete l.item.subEtapaId;
h.itens.push(l.item); j.movidos++; j.refs.push({ etapaId: h.id, itemId: l.item.id });
});
return j;
},
removerItens: function (e, f) {
var g = this, h = { removidos: 0, travados: 0 };
Util.arr(f).forEach(function (i) {
var j = g._achaItem(e, i); if (!j) return;
if (g._travadoOrgao(e, j.item)) { h.travados++; return; }
j.etapa.itens.splice(j.idx, 1); h.removidos++;
});
return h;
},
definirQuantidadeItens: function (e, f, g) {
var h = this, i = { alterados: 0, travados: 0 }, j = Util.num(g);
if (!(j > 0)) return i;
Util.arr(f).forEach(function (k) {
var l = h._achaItem(e, k); if (!l) return;
if (h._travadoOrgao(e, l.item)) { i.travados++; return; }
l.item.quantidade = j; delete l.item.qtdPendente; i.alterados++;
});
return i;
},
marcarEtapaOpcional: function (e, f, g) {
var h = this._etapa(e, f);
if (!h) return e;
if (g) h.opcional = true; else delete h.opcional;
return e;
},
renomearEtapa: function (e, f, g) {
var h = this._etapa(e, f);
if (h && Util.naoVazio(g)) h.nome = String(g).trim();
return e;
},
repararTexto: function (e) {
if (!e) return 0;
var f = 0;
function g(h, i) { if (h && typeof h[i] === "string") { var j = Util.fixEnc(h[i]); if (j !== h[i]) { h[i] = j; f++; } } }
g(e, "nome");
if (e.cliente) g(e.cliente, "nome");
if (e.obra) { g(e.obra, "nome"); g(e.obra, "local"); }
Util.arr(e.etapas).forEach(function (h) {
g(h, "nome");
Util.arr(h.subetapas).forEach(function (i) { g(i, "nome"); });
Util.arr(h.itens).forEach(function (i) { g(i, "descricao"); g(i, "unidade"); });
});
return f;
},
_codigoSinapi: function (e) { return /^\d{1,8}$/.test(String(e == null ? "" : e).trim()); },
_existeNaSinapi: function (e) {
try {
if (typeof Sinapi !== "undefined" && Sinapi.carregado && Sinapi.obter && Sinapi.obter(e)) return true;
if (typeof Analitico !== "undefined" && Analitico.carregado && Analitico.tem && Analitico.tem(e)) return true;
} catch (f) { }
return false;
},
ehSinapi: function (e) {
var f = String(e || "").toUpperCase();
return f === "SINAPI" || f === "SINAPI_DES";
},
_origemDe: function (e, f) {
if (!e) return "PROPRIO";
if (f && f !== "SINAPI") return f;
if (this._codigoSinapi(e) && (f === "SINAPI" || this._existeNaSinapi(e))) return "SINAPI";
return "OUTRA";
},
repararFontes: function (e) {
if (!e) return 0;
var f = this, g = 0;
var h = (typeof Sinapi !== "undefined" && Sinapi.carregado) || (typeof Analitico !== "undefined" && Analitico.carregado);
Util.arr(e.etapas).forEach(function (i) {
Util.arr(i.itens).forEach(function (j) {
if (j.travadoOrgao) return;
if (!f.ehSinapi(j.origem)) return;
var k = (j.baseFonte && !f.ehSinapi(j.baseFonte)) ? j.baseFonte : null;
if (!f._codigoSinapi(j.codigo)) {
j.origem = k || "OUTRA"; if (!k) j.baseFonte = "OUTRA"; g++;
} else if (k) {
j.origem = k; g++;
}
});
});
return g;
},
basesUsadas: function (e) {
if (!e) return [];
var f = {};
Util.arr(e.etapas).forEach(function (n) {
Util.arr(n.itens).forEach(function (o) {
var p = String(o.origem || o.baseFonte || "").toUpperCase();
if (!p || p === "PROPRIA") p = "PROPRIO";
f[p] = (f[p] || 0) + 1;
});
});
var g = (typeof Bases !== "undefined" && Bases.META) || {};
var h = (e.config && e.config.bases) || [];
var i = (e.config && e.config.basesV2) || null;
function j(n) {
for (var o = 0; o < h.length; o++) { if (String(h[o].fonte).toUpperCase() === n) return h[o]; }
return null;
}
function k(n) {
if (!i || !i.extras) return "";
for (var o = 0; o < i.extras.length; o++) {
if (String(i.extras[o].catId).toUpperCase() !== n) continue;
var p = i.extras[o].sel; if (!p) return "";
var q = (typeof BasesCat !== "undefined") ? BasesCat.get(n) : null;
var r = [];
Object.keys(p).forEach(function (s) {
var t = p[s];
if (q) {
(q.eixos || []).forEach(function (u) {
if (u.id !== s) return;
(u.opcoes || []).forEach(function (v) { if (String(v.v) === String(p[s])) t = v.r; });
});
}
if (t) r.push(t);
});
return r.join(" · ");
}
return "";
}
function l(n) {
return (typeof BasesCat !== "undefined" && BasesCat.fmtVersao) ? BasesCat.fmtVersao(n) : n;
}
var m = Object.keys(f).map(function (n) {
var o = (n === "PROPRIO") ? "Composição própria" : (n === "OUTRA" ? "Outra base" : ((g[n] && g[n].label) || n));
var p = o;
if (n === "SINAPI") p = "SINAPI " + (e.competenciaSinapi || "") + (e.uf ? "/" + e.uf : "");
else if (n === "SINAPI_DES") {
var q = j(n) || {};
p = "SINAPI " + l(q.competencia || e.competenciaSinapi || "") +
((q.uf || e.uf) ? "/" + (q.uf || e.uf) : "") + " (desonerado)";
}
else if (n !== "PROPRIO" && n !== "OUTRA") {
var r = j(n), s = k(n);
if (r && r.competencia) p += " " + l(r.competencia);
if (s) p += " (" + s + ")";
}
var t = (n === "SINAPI") ? (e.competenciaSinapi || "") : ((j(n) || {}).competencia || "");
var u = (typeof BasesCat !== "undefined" && BasesCat.idadeMeses) ? BasesCat.idadeMeses(t) : null;
var v = (typeof BasesCat !== "undefined" && BasesCat.idadeTexto) ? BasesCat.idadeTexto(t) : "";
return { fonte: n, label: o, texto: p, n: f[n],
competencia: t, idadeMeses: u, idadeTexto: v };
});
m.sort(function (n, o) {
if (n.fonte === "SINAPI") return -1; if (o.fonte === "SINAPI") return 1;
if (n.fonte === "SINAPI_DES") return -1; if (o.fonte === "SINAPI_DES") return 1;
if (n.fonte === "PROPRIO") return 1; if (o.fonte === "PROPRIO") return -1;
return String(n.label).localeCompare(String(o.label));
});
return m;
},
basesDesatualizadas: function (e, f) {
var g = typeof f === "number" ? f : 12;
return this.basesUsadas(e).filter(function (h) {
return h.fonte !== "PROPRIO" && h.fonte !== "OUTRA"
&& typeof h.idadeMeses === "number" && h.idadeMeses >= g;
});
},
ressalvaBasesTexto: function (e, f) {
var g = this.basesDesatualizadas(e, f);
if (!g.length) return "";
return "Atenção: " + g.map(function (h) {
return h.label + " " + ((typeof BasesCat !== "undefined" && BasesCat.fmtVersao) ? BasesCat.fmtVersao(h.competencia) : h.competencia)
+ " (" + h.idadeTexto + ")";
}).join(" · ") + ". Preço de referência dessa data — confira com o mercado antes de assinar.";
},
basesUsadasTexto: function (e, f) {
var g = this.basesUsadas(e);
if (!g.length) return "SINAPI " + ((e && e.competenciaSinapi) || "—") + "/" + ((e && e.uf) || "—");
return g.map(function (h) { return h.texto; }).join(f || " · ");
},
mesesSugeridos: function (e) {
if (typeof Cronograma === "undefined" || !Cronograma.estimar) return 0;
try {
var f = Cronograma.estimarFrota ? Cronograma.estimarFrota(e) : Cronograma.estimar(e);
if (!f || !f.totalDias) return 0;
var g = (f.params && f.params.diasUteisSemana) || 5;
return Math.max(1, Math.ceil(f.totalDias / (g * 4.345)));
} catch (h) { return 0; }
},
sincronizarPrazo: function (e) {
if (!e) return false;
if (e.cronogramaMesesManual == null && e.cronogramaMeses && e.cronogramaMeses !== 6) { e.cronogramaMesesManual = true; return false; }
if (e.cronogramaMesesManual) return false;
var f = this.mesesSugeridos(e);
if (f > 0 && f !== e.cronogramaMeses) { e.cronogramaMeses = f; return true; }
return false;
},
addItem: function (e, f, g, h, i) {
var j = this._etapa(e, f);
if (!j) return e;
var k = this._origemDe(g.codigo, g.baseFonte || null);
var l = Util.num(h);
var m = !(l > 0);
var n = {
id: Util.uid("itm"),
origem: k,
baseFonte: g.baseFonte || (k === "PROPRIO" ? null : k),
codigo: g.codigo || "—",
descricao: Util.fixEnc(g.descricao || "Item próprio"),
unidade: Util.fixEnc(g.unidade || "un"),
quantidade: m ? 0 : l,
custoUnitario: Util.num(g.custoUnitario),
custoMO: Util.num(g.custoMO),
custoMAT: Util.num(g.custoMAT),
custoEQ: Util.num(g.custoEQ)
};
if (typeof g.desonerado === "boolean") n.desonerado = g.desonerado;
if (g.modoCusto && g.modoCusto !== "total") n.modoCusto = g.modoCusto;
if (g.custoBase != null) n.custoBase = Util.num(g.custoBase);
if (g.memoriaCalculo) n.memoriaCalculo = String(g.memoriaCalculo);
if (m) n.qtdPendente = true;
if (i && this.subEtapas(j).filter(function (o) { return o.id === i; }).length) n.subEtapaId = i;
j.itens.push(n);
if (this.subEtapas(j).length) this._normalizarEtapa(j);
return e;
},
reprecificarPorCodigo: function (e, f, g) {
var h = this, i = 0, j = false;
if (this.travadoPorAprovacao && this.travadoPorAprovacao(e)) return 0;
var k = (a.Licitacao && a.Licitacao.CAMPOS_TRAVADOS) || ["quantidade", "descricao", "unidade"];
((e && e.etapas) || []).forEach(function (l) {
(l.itens || []).forEach(function (m) {
var n = String(m.baseFonte || m.origem || "").toUpperCase() === "PROPRIA" ||
String(m.origem || "").toUpperCase() === "PROPRIO";
if (!n) return;
if (String(m.codigo) !== String(f) && String(m.codigo) !== String(g.codigo)) return;
var o = { codigo: g.codigo, descricao: Util.fixEnc(g.descricao || m.descricao), unidade: g.unidade || m.unidade };
if (h._travadoOrgao(e, m)) {
k.forEach(function (r) {
if (!(r in o)) return;
if (String(o[r] == null ? "" : o[r]) !== String(m[r] == null ? "" : m[r])) j = true;
delete o[r];
});
}
for (var p in o) { if (Object.prototype.hasOwnProperty.call(o, p)) m[p] = o[p]; }
m.custoMO = Util.num(g.custoMO);
m.custoMAT = Util.num(g.custoMAT);
m.custoEQ = Util.num(g.custoEQ);
if (m.modoCusto === "mo" || m.modoCusto === "matEq") {
m.custoBase = Util.num(g.custoUnitario);
var q = m.modoCusto === "mo" ? Util.num(g.custoMO)
: Util.num(g.custoMAT) + Util.num(g.custoEQ);
if (q > 0) { m.custoUnitario = q; }
else { m.custoUnitario = Util.num(g.custoUnitario); delete m.modoCusto; delete m.custoBase; }
} else {
m.custoUnitario = Util.num(g.custoUnitario);
if (m.custoBase != null) m.custoBase = Util.num(g.custoUnitario);
}
i++;
});
});
if (j) this._avisoTrava("campos");
return i;
},
atualizarItem: function (e, f, g, h) {
var i = this._etapa(e, f);
if (!i) return e;
var j = i.itens.filter(function (p) { return p.id === g; })[0];
if (!j) return e;
if (this._travadoOrgao(e, j)) {
var k = (a.Licitacao && Licitacao.CAMPOS_TRAVADOS) || ["quantidade", "descricao", "unidade"], l = false;
k.forEach(function (p) {
if (h[p] == null) return;
if (p === "quantidade" ? Util.num(h[p]) !== Util.num(j.quantidade) : String(h[p]) !== String(j[p] == null ? "" : j[p])) l = true;
delete h[p];
});
if (l) this._avisoTrava("campos");
}
if (h.quantidade != null) {
var m = Util.num(h.quantidade);
if (m > 0) { j.quantidade = m; delete j.qtdPendente; }
else { try { if (a.UI && a.UI.toast) a.UI.toast("Quantidade deve ser maior que zero — valor anterior mantido.", "erro"); } catch (p) {} }
}
if (h.custoUnitario != null) {
var n = Util.num(h.custoUnitario);
this._registrarAjuste(e, j, "custoUnitario", j.custoUnitario, n);
var o = Util.num(j.custoUnitario);
j.custoUnitario = n;
if (j.cotacao && Math.abs(n - Util.num(j.cotacao.preco)) > 0.004) delete j.cotacao;
this.repartirParcelas(j, n, this.garantirConfig(e).arredondamento, o);
if (j.precoProvisorio && Math.abs(n - o) > 0.004) { j.precoCotadoDe = j.precoProvisorio; delete j.precoProvisorio; }
}
if (h.descricao != null) j.descricao = h.descricao;
this.normalizarVaga(j);
return e;
},
PARCELAS: ["custoMO", "custoMAT", "custoEQ"],
parcelasAtivas: function (e) {
if (e && e.modoCusto === "mo") return ["custoMO"];
if (e && e.modoCusto === "matEq") return ["custoMAT", "custoEQ"];
return this.PARCELAS;
},
repartirCusto: function (e, f) {
if (!e) return null;
var g = this.parcelasAtivas(e), h = 0;
g.forEach(function (k) { h += Util.num(e[k]); });
if (!(h > 0)) return null;
var i = { mo: 0, mat: 0, eq: 0 }, j = Util.num(f);
if (g.indexOf("custoMO") >= 0) i.mo = j * (Util.num(e.custoMO) / h);
if (g.indexOf("custoMAT") >= 0) i.mat = j * (Util.num(e.custoMAT) / h);
if (g.indexOf("custoEQ") >= 0) i.eq = j * (Util.num(e.custoEQ) / h);
return i;
},
repartirParcelas: function (e, f, g, h) {
if (!e) return false;
var i = c(), j = Util.num(f);
var k = this.parcelasAtivas(e), l = 0, m = [];
k.forEach(function (s) { var t = Util.num(e[s]); if (t > 0) { l += t; m.push(s); } });
if (!(l > 0)) return false;
if (!(j > 0)) { m.forEach(function (s) { e[s] = 0; }); return true; }
var n = 0;
m.forEach(function (s) {
var t = i.unitario(j * Util.num(e[s]) / l, g);
e[s] = t; n += t;
});
var o = m[0];
m.forEach(function (s) { if (Util.num(e[s]) > Util.num(e[o])) o = s; });
var p = j - n;
if (Math.abs(p) > 1e-9) {
var q = Util.num(e[o]) + p;
e[o] = q < 0 ? 0 : Math.round(q * 1e6) / 1e6;
}
if (e.custoBase != null) {
var r = Util.num(h);
if (r > 0) e.custoBase = i.unitario(Util.num(e.custoBase) * (j / r), g);
}
return true;
},
_registrarAjuste: function (e, f, g, h, i) {
if (typeof Ajustes === "undefined" || !Ajustes.registrar) return;
try {
Ajustes.registrar(f, g, h, i, {
fonte: f.fonte || f.origem || "",
competencia: (e && e.competenciaSinapi) || "",
uf: (e && e.uf) || "",
por: (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) ? (Auth.usuario().email || "") : ""
});
} catch (j) { }
},
removerItem: function (e, f, g) {
var h = this._etapa(e, f);
if (h) {
var i = h.itens.filter(function (j) { return j.id === g; })[0];
if (i && this._travadoOrgao(e, i)) { this._avisoTrava("remover"); return e; }
}
if (h) h.itens = h.itens.filter(function (j) { return j.id !== g; });
return e;
},
_etapa: function (e, f) {
return Util.arr(e.etapas).filter(function (g) { return g.id === f; })[0] || null;
},
aplicarBdi: function (e, f, g) {
var h = g || Bdi.paramsDoModelo(f || "padrao");
e.bdi = { modeloId: f || "custom", params: h, percentual: Bdi.calcular(h) };
return e;
},
definirBdiDiferenciado: function (e, f, g) {
var h = Util.num(f);
if (!(h > 0)) {
delete e.bdiDiferenciado;
Util.arr(e.etapas).forEach(function (i) { Util.arr(i.itens).forEach(function (j) { delete j.bdiDiferenciado; }); });
return e;
}
if (!(h < 100)) return e;
e.bdiDiferenciado = { percentual: h };
if (g && typeof g === "object") e.bdiDiferenciado.params = g;
return e;
},
marcarBdiDiferenciado: function (e, f, g, h) {
var i = this._etapa(e, f);
var j = i ? i.itens.filter(function (l) { return l.id === g; })[0] : null;
if (!j) return null;
var k = (h === undefined || h === null) ? j.bdiDiferenciado !== true : !!h;
if (k) j.bdiDiferenciado = true; else delete j.bdiDiferenciado;
return k;
},
custoItem: function (e) { return Util.num(e.quantidade) * Util.num(e.custoUnitario); },
calcular: function (e) {
var f = this.garantirConfig(e);
var g = f.arredondamento, h = f.bdiIncidencia, i = c();
var j = (e && e.bdi) ? Util.num(e.bdi.percentual) : 0;
var k = (h !== "final");
var l = (e && e.bdiDiferenciado) ? Util.num(e.bdiDiferenciado.percentual) : 0;
var m = k && l > 0;
var n = false;
var o = [], p = [], q = 0, r = 0, s = 0, t = 0, u = 0, v = 0;
var w = [], x = [];
var y = this;
Util.arr(e && e.etapas).forEach(function (D, E) {
w[E] = 0; x[E] = 0;
var F = y.subEtapas(D), G = {}, H = {}, I = {}, J = {}, K = {};
F.forEach(function (P) { G[P.id] = true; });
var L = 0, M = {};
F.forEach(function (P) { M[P.id] = 0; });
Util.arr(D.itens).forEach(function (P) {
if (P.subEtapaId && G[P.subEtapaId]) M[P.subEtapaId]++;
else L++;
});
var N = L;
F.forEach(function (P, Q) {
var R = !M[P.id];
if (!R) { N++; I[P.id] = (E + 1) + "." + N; }
else I[P.id] = "";
K[P.id] = P.nome || "Sub etapa"; J[P.id] = 0;
var S = { etapaIdx: E, etapaId: D.id, etapaNome: D.nome || "", subIdx: Q,
subEtapaId: P.id, nome: K[P.id], numero: I[P.id], vazia: R,
qtdItens: 0, custoTotal: 0, precoTotal: 0 };
p.push(S); H[P.id] = S;
});
v += F.length;
var O = 0;
Util.arr(D.itens).forEach(function (P, Q) {
var R = (P.subEtapaId && G[P.subEtapaId]) ? P.subEtapaId : "";
var S;
if (!R) { O++; S = (E + 1) + "." + O; }
else { J[R]++; S = I[R] + "." + J[R]; }
var T = Util.num(P.quantidade);
var U = i.unitario(P.custoUnitario, g);
var V = i.valor(T * U, g);
var W = m && P.bdiDiferenciado === true;
if (!k && P.bdiDiferenciado === true && l > 0) n = true;
var X = W ? l : j;
var Y = k ? i.unitario(Util.num(P.custoUnitario) * (1 + X / 100), g) : U;
var Z = i.valor(T * (k && g === "arred2puexato" ? U * (1 + X / 100) : Y), g);
q += V; r += Z;
w[E] += V; x[E] += Z;
if (P.modoCusto !== "matEq") s += T * Util.num(P.custoMO);
if (P.modoCusto !== "mo") { t += T * Util.num(P.custoMAT); u += T * Util.num(P.custoEQ); }
if (R) { var _ = H[R]; _.qtdItens++; _.custoTotal += V; _.precoTotal += Z; }
o.push({
etapaIdx: E, etapaId: D.id, etapaCodigo: D.codigo || "", etapaNome: D.nome || "",
itemIdx: Q, numero: S, item: P, itemId: P.id,
subEtapaId: R, subEtapaNome: R ? K[R] : "", subNumero: R ? I[R] : "",
nivel: R ? 3 : 2,
codigo: P.codigo || "", descricao: P.descricao || "", unidade: P.unidade || "un",
origem: P.origem, baseFonte: P.baseFonte,
quantidade: T, custoUnitario: U, custoTotal: V,
precoUnit: Y, precoTotal: Z,
bdiPct: X, bdiDiferenciado: W,
opcional: !!D.opcional
});
});
});
p.forEach(function (D) { D.custoTotal = i.valor(D.custoTotal, g); D.precoTotal = i.valor(D.precoTotal, g); });
q = i.valor(q, g);
r = i.valor(r, g);
var z = k ? r : i.valor(Bdi.aplicar(q, j), g);
var A = y._resumoEtapas(w, x, q, z, g, k, j);
var B = 0, C = 0;
Util.arr(e && e.etapas).forEach(function (D, E) {
if (!D || !D.opcional || !A[E]) return;
B += A[E].precoVenda; C += A[E].custoDireto;
});
B = i.valor(B, g); C = i.valor(C, g);
return {
cfg: f, modo: g, incidencia: h, bdiNoPU: k, pct: j,
pctDiferenciado: l, bdiDiferenciadoIgnorado: n,
linhas: o,
custoDireto: q,
somaItens: r,
bdiValor: Math.round((z - q) * 100) / 100,
precoVenda: z,
precoOpcional: B,
precoObrigatorio: Math.round((z - B) * 100) / 100,
custoOpcional: C,
porEtapa: A,
mo: i.valor(s, g), mat: i.valor(t, g), eq: i.valor(u, g),
grupos: p,
qtdItens: o.length, qtdEtapas: Util.arr(e && e.etapas).length, qtdSubEtapas: v
};
},
totais: function (e) {
var f = this.calcular(e);
return {
custoDireto: f.custoDireto,
mo: f.mo, mat: f.mat, eq: f.eq,
bdiPercentual: f.pct,
bdiValor: f.bdiValor,
precoVenda: f.precoVenda,
precoOpcional: f.precoOpcional,
precoObrigatorio: f.precoObrigatorio,
qtdItens: f.qtdItens,
qtdEtapas: f.qtdEtapas, qtdSubEtapas: f.qtdSubEtapas,
arredondamento: f.modo, bdiIncidencia: f.incidencia, bdiNoPU: f.bdiNoPU
};
},
linhas: function (e) { return this.calcular(e).linhas; },
itensSemPreco: function (e) {
var f = [];
this.calcular(e).linhas.forEach(function (g) {
if (g.opcional && g.item && g.item.aCompor === true && g.item.identificadoEdital) return;
if (!(g.custoUnitario > 0)) f.push({ numero: g.numero, codigo: g.codigo, descricao: g.descricao, etapa: g.etapaNome });
});
return f;
},
avisoTotalParcial: function (e) {
var f = 0;
this.calcular(e).linhas.forEach(function (g) { if (g.item && g.item.semPrecoBase && !(g.custoUnitario > 0)) f++; });
return f ? "TOTAL PARCIAL: " + f + (f === 1 ? " item sem preço não está no valor" : " itens sem preço não estão no valor") : "";
},
itensPrecoProvisorio: function (e) {
var f = [];
this.calcular(e).linhas.forEach(function (g) {
var h = g.item || null, i = h && h.precoProvisorio;
if (i) f.push({ numero: g.numero, codigo: g.codigo, descricao: g.descricao, etapa: g.etapaNome, motivo: i.motivo || "preço provisório", custoUnitario: g.custoUnitario });
});
return f;
},
itensMediveis: function (e) {
var f = this.calcular(e);
return f.linhas.map(function (g) {
return {
itemId: g.itemId, etapa: g.etapaNome || g.etapaCodigo || "", codigo: g.codigo,
descricao: g.descricao, unidade: g.unidade,
qtdContratada: g.quantidade, precoUnit: g.precoUnit, valorContratado: g.precoTotal,
opcional: !!g.opcional,
bdiNoPU: f.bdiNoPU
};
});
},
medirItens: function (e, f, g) {
var h = this.calcular(e), i = c(), j = h.modo;
var k = [], l = 0, m = [];
h.linhas.forEach(function (p) {
var q = Util.num((f || {})[p.itemId]);
if (q <= 0) return;
var r = Util.num((g || {})[p.itemId]);
if (r + q > 100.0001) m.push((p.codigo || p.descricao.slice(0, 20)) + " passa de 100% (" + Util.fmtNum(r + q, 1) + "% acum.)");
var s = p.quantidade * q / 100;
var t = function (w) {
if (w >= 99.9999) return p.precoTotal;
if (w <= 0.0001) return 0;
return i.valor(p.quantidade * w / 100 * p.precoUnit, j);
};
var u = t(r + q) - t(r);
var v = (j === "nenhum") ? u : Math.round(u * 100) / 100;
l += v;
k.push({
itemId: p.itemId, etapa: p.etapaNome, codigo: p.codigo, descricao: p.descricao, unidade: p.unidade,
qtdContratada: p.quantidade, precoUnit: p.precoUnit,
pctAnterior: i.valor(r, j), pctPeriodo: i.valor(q, j),
qtdMedida: i.valor(s, j), valor: v
});
});
l = i.valor(l, j);
var n, o;
if (h.bdiNoPU) { o = 0; n = l; }
else {
n = i.valor(Bdi.aplicar(l, h.pct), j);
o = Math.round((n - l) * 100) / 100;
}
return {
itens: k, totalItens: l, bdiValor: o, bdiPercentual: h.pct,
bdiNoPU: h.bdiNoPU, total: n,
pctDoOrcamento: h.precoVenda > 0 ? (n / h.precoVenda * 100) : 0,
avisos: m
};
},
regimeDosItens: function (e) {
var f = false, g = false;
Util.arr(e && e.etapas).forEach(function (h) {
Util.arr(h.itens).forEach(function (i) {
if (i.desonerado === true) f = true;
else if (i.desonerado === false) g = true;
});
});
if (f && g) return "misto";
if (f) return true;
if (g) return false;
return null;
},
regimeDe: function (e) {
var f = false, g = false;
Util.arr(e && e.etapas).forEach(function (h) {
Util.arr(h.itens).forEach(function (i) {
if (i.desonerado === true) f = true;
else if (i.desonerado === false) g = true;
});
});
if (f && g) return "misto (desonerado + onerado)";
if (f) return "desonerado";
if (g) return "onerado";
return (e && e.desonerado) ? "desonerado" : "onerado";
},
_resumoEtapas: function (e, f, g, h, i, j, k) {
var l = c(), m = [], n, o;
for (n = 0; n < e.length; n++) {
o = l.valor(e[n], i);
m.push({ custoDireto: o, precoVenda: j ? l.valor(f[n], i) : l.valor(Bdi.aplicar(o, k), i) });
}
var p = 0, q = 0, r = null;
m.forEach(function (v) { p += v.custoDireto; q += v.precoVenda; if (!r || v.precoVenda > r.precoVenda) r = v; });
if (r) {
var s = function (v) { return Math.round(v * 100) / 100; };
var t = s(g - l.valor(p, i));
var u = s(h - l.valor(q, i));
if (t) r.custoDireto = s(r.custoDireto + t);
if (u) r.precoVenda = s(r.precoVenda + u);
}
return m;
},
sintetico: function (e) {
var f = this.calcular(e);
var g = f.precoVenda || 1;
var h = Util.arr(f.porEtapa);
return Util.arr(e && e.etapas).map(function (i, j) {
var k = h[j] || { custoDireto: 0, precoVenda: 0 };
return { codigo: i.codigo, nome: i.nome, qtdItens: Util.arr(i.itens).length,
custoDireto: k.custoDireto, precoVenda: k.precoVenda,
peso: (k.precoVenda / g) * 100, opcional: !!i.opcional };
});
},
valoresEAP: function (e) {
var f = Util.arr(e && e.etapas);
if (!f.length) return { ok: false, motivo: "orçamento sem etapas — não há valor de venda para distribuir no cronograma. Lance ao menos uma etapa com itens." };
var g = this, h = c();
var i = this.calcular(e), j = this.sintetico(e);
if (j.length !== f.length) {
return { ok: false, motivo: "o resumo por etapa tem " + j.length + " linha(s) e o orçamento tem " + f.length + " etapa(s) — o valor de uma etapa iria para outra. Reabra o orçamento; se continuar, avise o suporte." };
}
var k = h.normalizar(i.modo) === "nenhum";
var l = i.bdiNoPU;
var m = function (D) { return k ? D : Math.round(D * 100); };
var n = function (D) { return k ? D : D / 100; };
function o(D, E) {
var F = [], G = [], H = 0, I;
for (I = 0; I < E.length; I++) {
F.push(0);
if (E[I].elegivel) { G.push(I); H += E[I].w; }
}
if (!G.length) return (k ? Math.abs(D) < 0.005 : D === 0) ? F : null;
var J = G[0], K = false, L = false;
for (I = 1; I < G.length; I++) { if (Math.abs(E[G[I]].w) > Math.abs(E[J].w)) J = G[I]; }
for (I = 0; I < G.length; I++) { if (E[G[I]].w > 0) K = true; else if (E[G[I]].w < 0) L = true; }
var M = K && L;
var N = n(D), O = Math.abs(H) < 1e-9, P = 0;
for (I = 0; I < G.length; I++) {
var Q = G[I];
if (Q === J) continue;
var R = M ? (l ? E[Q].w : Bdi.aplicar(E[Q].w, i.pct))
: (O ? N / G.length : N * E[Q].w / H);
var S = k ? R : Math.round(h.valor(R, i.modo) * 100);
F[Q] = S; P += S;
}
F[J] = D - P;
return F;
}
var p = {}, q = {}, r = {}, s = {}, t = [], u = 0, v = 0;
function w(D, E, F, G) {
if (D == null || D === "") { v++; return false; }
if (Object.prototype.hasOwnProperty.call(r, D)) { u++; return false; }
r[D] = E; q[D] = F; t.push(D);
if (G) s[D] = true;
return true;
}
function x(D, E) { p[D] = n(E); }
var y = [];
f.forEach(function () { y.push([]); });
i.linhas.forEach(function (D) { if (y[D.etapaIdx]) y[D.etapaIdx].push(D); });
function z(D) {
var E = !!(D.item && D.item.qtdPendente) || !(D.quantidade > 0);
return { id: D.itemId, w: l ? D.precoTotal : D.custoTotal, elegivel: !E };
}
function A(D, E, F, G, H) {
var I = o(D, E);
if (!I) return H;
E.forEach(function (J, K) { if (w(J.id, "servico", F, G)) x(J.id, I[K]); });
return null;
}
var B = 0, C = null;
f.forEach(function (D, E) {
if (C) return;
var F = !!D.opcional, G = m(j[E].precoVenda);
var H = "etapa " + (E + 1) + (D.nome ? " (" + D.nome + ")" : "");
B += G;
w(D.id, "etapa", null, F); x(D.id, G);
var I = y[E], J = [], K = {};
I.forEach(function (N) {
if (N.subEtapaId) (K[N.subEtapaId] = K[N.subEtapaId] || []).push(N);
else J.push(N);
});
var L = [];
g.subEtapas(D).forEach(function (N) {
if (K[N.id] && K[N.id].length) L.push({ id: N.id, t: "subetapa", linhas: K[N.id] });
});
if (!L.length) {
C = A(G, I.map(z), D.id, F, H);
return;
}
if (J.length) L.unshift({ id: D.id + "~g", t: "soltos", linhas: J });
L.forEach(function (N) {
N.servs = N.linhas.map(z);
N.w = 0; N.elegivel = false;
N.servs.forEach(function (O) { if (O.elegivel) { N.w += O.w; N.elegivel = true; } });
});
var M = o(G, L);
if (!M) { C = H; return; }
L.forEach(function (N, O) {
if (C) return;
if (w(N.id, N.t, D.id, F)) x(N.id, M[O]);
C = A(M[O], N.servs, N.id, F, H);
});
});
if (C) {
return { ok: false, motivo: "a " + C + " tem valor de venda, mas nenhum serviço dela tem quantidade para recebê-lo — informe a quantidade dos itens pendentes (Memória de cálculo) e tente de novo." };
}
if (u || v) {
return { ok: false, motivo: (u ? u + " identificador(es) repetido(s)" : "") + (u && v ? " e " : "") +
(v ? v + " nó(s) sem identificador" : "") + " na estrutura do orçamento — o valor de um nó iria para outro. Avise o suporte antes de usar o cronograma executivo." };
}
return { ok: true, porId: p, pai: q, tipo: r, opcional: s, ordem: t,
total: n(B), modo: i.modo, incidencia: i.incidencia };
},
analitico: function (e) {
return this.calcular(e).linhas.map(function (f) {
return {
etapa: (f.etapaCodigo ? f.etapaCodigo + " " : "") + f.etapaNome,
subEtapa: f.subEtapaNome || "",
numero: f.numero,
origem: f.origem, codigo: f.codigo, descricao: f.descricao,
unidade: Util.unidadeDe(f.unidade, e), unidadeFonte: f.unidade,
quantidade: f.quantidade, custoUnitario: f.custoUnitario,
custoTotal: f.custoTotal, precoUnitario: f.precoUnit, precoVenda: f.precoTotal
};
});
},
exportarCSV: function (e) {
var f = this.calcular(e);
var g = (f.modo === "nenhum") ? 4 : 2;
var h = function (m) { return Util.fmtNum(m, g); };
var i = ["Item", "Etapa", "Sub etapa", "Origem", "Codigo", "Descricao", "Unid", "Qtd", "Custo Unit", "Custo Total", "Preco Unit", "Preco Total"];
var j = [i.join(";")];
var k = function (m) {
var n = String(m == null ? "" : m);
if (/^[=+\-@]/.test(n) && !/^-?\d/.test(n)) n = "'" + n;
return '"' + n.replace(/"/g, '""') + '"';
};
this.analitico(e).forEach(function (m) {
j.push([
m.numero, k(m.etapa), k(m.subEtapa), m.origem, m.codigo, k(m.descricao), m.unidade,
Util.fmtNum(m.quantidade, 2), h(m.custoUnitario), h(m.custoTotal),
h(m.precoUnitario), h(m.precoVenda)
].join(";"));
});
j.push("");
j.push(["CUSTO DIRETO", "", "", "", "", "", "", "", "", h(f.custoDireto), "", ""].join(";"));
if (!f.bdiNoPU) j.push(["BDI " + Util.fmtNum(f.pct, 2) + "%", "", "", "", "", "", "", "", "", "", "", h(f.bdiValor)].join(";"));
var l = this.avisoTotalParcial(e);
if (l) j.push([k(l), "", "", "", "", "", "", "", "", "", "", ""].join(";"));
j.push(["PRECO DE VENDA", "", "", "", "", "", "", "", "", "", "", h(f.precoVenda)].join(";"));
return "﻿" + j.join("\r\n");
},
curvaABC: function (e, f) {
var g = (f || this.calcular(e)).linhas.map(function (k) {
return { itemId: k.itemId, codigo: k.codigo, descricao: k.descricao, unidade: k.unidade,
quantidade: k.quantidade, custoTotal: k.custoTotal, etapa: k.etapaNome };
});
g.sort(function (k, l) { return l.custoTotal - k.custoTotal; });
var h = g.reduce(function (k, l) { return k + l.custoTotal; }, 0) || 1;
var i = 0;
var j = { A: { qtd: 0, valor: 0 }, B: { qtd: 0, valor: 0 }, C: { qtd: 0, valor: 0 } };
g.forEach(function (k) {
k.pct = (k.custoTotal / h) * 100;
i += k.custoTotal;
k.acumPct = (i / h) * 100;
k.classe = k.acumPct <= 80 ? "A" : (k.acumPct <= 95 ? "B" : "C");
j[k.classe].qtd++;
j[k.classe].valor += k.custoTotal;
});
["A", "B", "C"].forEach(function (k) { j[k].pct = (j[k].valor / h) * 100; });
return { linhas: g, total: h, resumo: j };
},
cronograma: function (e, f) {
var g = f != null && f !== "";
f = parseInt(f || e.cronogramaMeses || 6, 10);
if (f < 1) f = 1;
var h = this.sintetico(e);
var i = h.reduce(function (E, F) { return E + F.precoVenda; }, 0) || 1;
var j = [], k = 0, l = "proporcional", m = null, n = 0;
var o = null, p = null;
try {
if (typeof Cronograma !== "undefined" && Cronograma.estimar && Cronograma.periodos && Util.arr(e && e.etapas).length) {
p = Cronograma.estimar(e);
if (p && p.totalDias > 0 && !p.temCiclo && p.etapas.length === h.length) {
var q = {};
p.etapas.forEach(function (E, F) { q[E.id] = h[F].precoVenda; });
o = Cronograma.periodos(p, { valores: q });
}
}
} catch (E) { o = null; }
if (o && o.lista.length) {
l = "gantt";
var r = o.lista.length;
var s = (g || e.cronogramaMesesManual) ? f : r;
f = Math.max(1, s);
n = Math.max(0, r - f);
var t = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var u = o.lista[0];
m = [];
for (var v = 0; v < f; v++) {
var w = o.lista[v], x;
if (w) x = w.rotulo;
else { var y = new Date(u.ano, u.mes + v, 1); x = t[y.getMonth()] + "/" + String(y.getFullYear()).slice(2); }
m.push(v === f - 1 && n ? x + "+" : x);
}
h.forEach(function (E, F) {
var G = (o.porEtapa[p.etapas[F].id] || []).slice();
while (G.length < f) G.push(0);
if (G.length > f) {
var H = 0;
for (var I = f; I < G.length; I++) H += G[I];
G = G.slice(0, f);
G[f - 1] += H;
}
j.push({ codigo: E.codigo, nome: E.nome, total: E.precoVenda, meses: G });
});
} else {
h.forEach(function (E) {
var F = k / i, G = (k + E.precoVenda) / i; k += E.precoVenda;
var H = { codigo: E.codigo, nome: E.nome, total: E.precoVenda, meses: [] };
for (var I = 0; I < f; I++) {
var J = I / f, K = (I + 1) / f;
var L = Math.max(0, Math.min(G, K) - Math.max(F, J));
H.meses.push(L * i);
}
j.push(H);
});
}
var z = [], A = [], B = 0;
for (var C = 0; C < f; C++) {
var D = j.reduce(function (E, F) { return E + (F.meses[C] || 0); }, 0);
B += D; z.push(D); A.push((B / i) * 100);
}
return { meses: f, etapas: j, totaisMes: z, acumPct: A, total: i,
base: l, rotulos: m, estouro: n,
frentes: o ? o.lista.slice(0, f).map(function (E) { return E.frentes; }) : null };
},
prazoDe: function (e, f) {
var g = (e && e.config) || {};
var h = String(g.prazoEntrega || "").slice(0, 10);
if (!g.controlarPrazo || !/^\d{4}-\d{2}-\d{2}$/.test(h)) return { controla: false };
var i = new Date(String(f || "").slice(0, 10) + "T12:00:00");
if (isNaN(i.getTime())) i = new Date();
var j = new Date(h + "T12:00:00");
var k = Math.round((j - new Date(i.getFullYear(), i.getMonth(), i.getDate(), 12)) / 86400000);
var l = k < 0 ? "vencido" : (k === 0 ? "hoje" : (k <= 3 ? "proximo" : "ok"));
return { controla: true, data: h, dias: k, estado: l };
},
tempoElaboracao: function (e) {
var f = new Date(String((e && e.criadoEm) || "")), g = new Date(String((e && e.atualizadoEm) || ""));
var h = Array.isArray(e && e.diasEditados) ? e.diasEditados.length : null;
if (isNaN(f.getTime()) || isNaN(g.getTime())) return { dias: null, diasTrabalhados: h };
var i = Math.max(0, Math.round((g - f) / 86400000));
return { dias: i, horas: Math.max(0, Math.round((g - f) / 3600000)), diasTrabalhados: h };
},
marcarDiaEdicao: function (e, f) {
if (!e) return null;
var g = String(f || "").slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(g)) return null;
if (!Array.isArray(e.diasEditados)) e.diasEditados = [];
if (e.diasEditados.indexOf(g) >= 0) return e.diasEditados.length;
e.diasEditados.push(g);
if (e.diasEditados.length > 400) e.diasEditados = e.diasEditados.slice(-400);
return e.diasEditados.length;
},
FORMAS_MEMORIA: {
retangulo: { rotulo: "Área retangular", unidade: "m2", campos: [
{ id: "comprimento", rotulo: "Comprimento (m)" },
{ id: "altura", rotulo: "Altura / largura (m)" },
{ id: "repeticoes", rotulo: "Repetições", padrao: 1 }
] },
areaDesconto: { rotulo: "Área com descontos", unidade: "m2", campos: [
{ id: "comprimento", rotulo: "Comprimento (m)" },
{ id: "altura", rotulo: "Altura (m)" },
{ id: "repeticoes", rotulo: "Repetições", padrao: 1 },
{ id: "descontos", rotulo: "Descontar vãos (m²)", padrao: 0 }
] },
volume: { rotulo: "Volume", unidade: "m3", campos: [
{ id: "area", rotulo: "Área (m²)" },
{ id: "espessura", rotulo: "Espessura (m)" }
] },
linear: { rotulo: "Comprimento linear", unidade: "m", campos: [
{ id: "comprimento", rotulo: "Comprimento de cada trecho (m)" },
{ id: "repeticoes", rotulo: "Quantos trechos", padrao: 1 }
] },
contagem: { rotulo: "Contagem", unidade: "un", campos: [
{ id: "itens", rotulo: "Quantos" },
{ id: "repeticoes", rotulo: "Por ambiente / pavimento", padrao: 1 }
] },
perimetro: { rotulo: "Perímetro de ambiente", unidade: "m", campos: [
{ id: "comprimento", rotulo: "Comprimento do ambiente (m)" },
{ id: "largura", rotulo: "Largura do ambiente (m)" },
{ id: "repeticoes", rotulo: "Quantos ambientes", padrao: 1 }
] },
paredeVaos: { rotulo: "Parede com vãos (portas/janelas)", unidade: "m2", campos: [
{ id: "comprimento", rotulo: "Comprimento da parede (m)" },
{ id: "altura", rotulo: "Pé-direito (m)" },
{ id: "repeticoes", rotulo: "Quantas paredes iguais", padrao: 1 },
{ id: "portas", rotulo: "Quantas portas", padrao: 0 },
{ id: "portaL", rotulo: "Largura da porta (m)", padrao: 0.8 },
{ id: "portaA", rotulo: "Altura da porta (m)", padrao: 2.1 },
{ id: "janelas", rotulo: "Quantas janelas", padrao: 0 },
{ id: "janelaL", rotulo: "Largura da janela (m)", padrao: 1.2 },
{ id: "janelaA", rotulo: "Altura da janela (m)", padrao: 1.2 }
] },
duasFaces: { rotulo: "Serviço nas duas faces (chapisco/reboco)", unidade: "m2", campos: [
{ id: "area", rotulo: "Área de uma face (m²)" },
{ id: "faces", rotulo: "Quantas faces", padrao: 2 }
] },
pintura: { rotulo: "Pintura por demãos", unidade: "m2", campos: [
{ id: "area", rotulo: "Área a pintar (m²)" },
{ id: "demaos", rotulo: "Quantas demãos", padrao: 2 }
] },
escavacao: { rotulo: "Escavação / vala", unidade: "m3", campos: [
{ id: "comprimento", rotulo: "Comprimento da vala (m)" },
{ id: "largura", rotulo: "Largura (m)" },
{ id: "profundidade", rotulo: "Profundidade (m)" },
{ id: "repeticoes", rotulo: "Quantas valas", padrao: 1 }
] },
telhado: { rotulo: "Telhado (área inclinada)", unidade: "m2", campos: [
{ id: "area", rotulo: "Área em planta (m²)" },
{ id: "inclinacao", rotulo: "Inclinação (%)", padrao: 30 }
] },
perdas: { rotulo: "Área/volume com perdas", unidade: "m2", campos: [
{ id: "area", rotulo: "Quantidade líquida" },
{ id: "perda", rotulo: "Perda (%)", padrao: 10 }
] }
},
calcularMemoria: function (e, f) {
var g = this.FORMAS_MEMORIA[e];
if (!g) return { ok: false, erro: "Forma de cálculo desconhecida." };
f = f || {};
var h = function (W, X) { var Y = Util.num(f[W]); return Y > 0 ? Y : (X != null ? X : 0); };
var i = function (W, X) { return Util.fmtNum(W, X == null ? 2 : X); };
var j = 0, k = "";
var l = h("repeticoes", 1);
if (e === "retangulo" || e === "areaDesconto") {
var m = h("comprimento"), n = h("altura"), o = h("descontos", 0);
if (!(m > 0 && n > 0)) return { ok: false, erro: "Informe comprimento e altura." };
var p = m * n * l;
j = Math.max(0, p - o);
k = i(m) + " m × " + i(n) + " m" + (l > 1 ? " × " + i(l, 0) + " (repetições)" : "") +
" = " + i(p) + " m²" + (o > 0 ? "\nDescontos de vãos: −" + i(o) + " m²\nTotal: " + i(j) + " m²" : "");
} else if (e === "volume") {
var q = h("area"), r = h("espessura");
if (!(q > 0 && r > 0)) return { ok: false, erro: "Informe área e espessura." };
j = q * r;
k = i(q) + " m² × " + i(r, 3) + " m (espessura) = " + i(j, 3) + " m³";
} else if (e === "linear") {
var s = h("comprimento");
if (!(s > 0)) return { ok: false, erro: "Informe o comprimento." };
j = s * l;
k = i(s) + " m" + (l > 1 ? " × " + i(l, 0) + " trecho(s)" : "") + " = " + i(j) + " m";
} else if (e === "perimetro") {
var t = h("comprimento"), u = h("largura");
if (!(t > 0 && u > 0)) return { ok: false, erro: "Informe comprimento e largura do ambiente." };
var v = 2 * (t + u);
j = v * l;
k = "Perímetro = 2 × (" + i(t) + " m + " + i(u) + " m) = " + i(v) + " m" +
(l > 1 ? "\n" + i(v) + " m × " + i(l, 0) + " ambiente(s) = " + i(j) + " m" : "");
} else if (e === "paredeVaos") {
var w = h("comprimento"), x = h("altura");
if (!(w > 0 && x > 0)) return { ok: false, erro: "Informe o comprimento e o pé-direito da parede." };
var y = h("portas", 0), z = h("portaL", 0.8), A = h("portaA", 2.1);
var B = h("janelas", 0), C = h("janelaL", 1.2), D = h("janelaA", 1.2);
var E = w * x * l;
var F = y > 0 ? y * z * A : 0, G = B > 0 ? B * C * D : 0;
j = Math.max(0, E - F - G);
k = "Área bruta: " + i(w) + " m × " + i(x) + " m" +
(l > 1 ? " × " + i(l, 0) + " parede(s)" : "") + " = " + i(E) + " m²";
if (y > 0) k += "\nPortas: " + i(y, 0) + " × (" + i(z) + " × " + i(A) + ") = −" + i(F) + " m²";
if (B > 0) k += "\nJanelas: " + i(B, 0) + " × (" + i(C) + " × " + i(D) + ") = −" + i(G) + " m²";
if (y > 0 || B > 0) k += "\nÁrea líquida: " + i(j) + " m²";
} else if (e === "duasFaces") {
var H = h("area"), I = h("faces", 2);
if (!(H > 0)) return { ok: false, erro: "Informe a área de uma face." };
j = H * I;
k = i(H) + " m² × " + i(I, 0) + " face(s) = " + i(j) + " m²";
} else if (e === "pintura") {
var J = h("area"), K = h("demaos", 2);
if (!(J > 0)) return { ok: false, erro: "Informe a área a pintar." };
j = J;
k = i(J) + " m² (" + i(K, 0) + " demão(s))" +
"\nA quantidade é a ÁREA: o consumo das demãos já está no coeficiente da tinta na composição.";
} else if (e === "escavacao") {
var L = h("comprimento"), M = h("largura"), N = h("profundidade");
if (!(L > 0 && M > 0 && N > 0)) return { ok: false, erro: "Informe comprimento, largura e profundidade." };
var O = L * M * N;
j = O * l;
k = i(L) + " m × " + i(M) + " m × " + i(N) + " m = " + i(O, 3) + " m³" +
(l > 1 ? "\n" + i(O, 3) + " m³ × " + i(l, 0) + " vala(s) = " + i(j, 3) + " m³" : "");
} else if (e === "telhado") {
var P = h("area"), Q = h("inclinacao", 30);
if (!(P > 0)) return { ok: false, erro: "Informe a área em planta." };
var R = Q / 100, S = Math.sqrt(1 + R * R);
j = P * S;
k = "Área em planta: " + i(P) + " m²\nInclinação " + i(Q, 0) + "% → fator √(1 + " +
i(R, 2) + "²) = " + i(S, 4) + "\nÁrea real do telhado: " + i(P) + " × " + i(S, 4) + " = " + i(j) + " m²";
} else if (e === "perdas") {
var T = h("area"), U = h("perda", 10);
if (!(T > 0)) return { ok: false, erro: "Informe a quantidade líquida." };
j = T * (1 + U / 100);
k = "Líquido: " + i(T) + "\nPerda de " + i(U, 1) + "%: +" + i(T * U / 100) +
"\nTotal com perda: " + i(j);
} else {
var V = h("itens");
if (!(V > 0)) return { ok: false, erro: "Informe a quantidade." };
j = V * l;
k = i(V, 0) + (l > 1 ? " × " + i(l, 0) : "") + " = " + i(j, 0) + " un";
}
if (!isFinite(j)) return { ok: false, erro: "A conta saiu da escala — confira as medidas." };
return { ok: true, qtd: Math.round(j * 10000) / 10000, unidade: g.unidade, texto: k };
},
lerDescricaoQuantitativo: function (e) {
var f = String(e == null ? "" : e).toLowerCase();
try { f = f.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (D) {}
if (f.trim().length < 3) return { ok: false, erro: "Descreva o serviço com as medidas." };
var g = [];
f.replace(/(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:[.,]\d+)?)\s*(m2|m²|m3|m³|metros? quadrados?|metros? cubicos?|metros? lineares?|metros?|ml|cm|un|unidades?|pecas?|pontos?)?/g,
function (D, E, F, G) {
var H = E.indexOf(",") >= 0 ? E.replace(/\./g, "").replace(",", ".") : E;
var I = parseFloat(H);
if (!(I > 0)) return D;
var J = String(F || "");
var K = /m2|m²|quadrado/.test(J) ? "area" : (/m3|m³|cubico/.test(J) ? "volume"
: (/cm/.test(J) ? "cm" : (/un|unidade|peca|ponto/.test(J) ? "un" : (J ? "m" : ""))));
g.push({ valor: I, tipo: K, unidade: J, pos: G });
return D;
});
if (!g.length) return { ok: false, erro: "Não encontrei medidas na descrição. Ex.: “alvenaria 100 m por 2,20 de altura”." };
var h = g.filter(function (D) { return D.tipo === "area" || D.tipo === "volume" || D.tipo === "un"; })[0];
var i = g.filter(function (D) { return D.tipo === "m" || D.tipo === ""; });
var j = {};
var k = function (D) {
var E = f.match(D);
if (!E) return 0;
var F = E[0].indexOf(E[1]);
j[E.index + (F < 0 ? 0 : F)] = 1;
return parseInt(E[1], 10);
};
var l = k(/(\d+)\s*(?:x\s*)?(?:paredes?|ambientes?|comodos?|pavimentos?|andares?|trechos?|valas?|pecas?|panos?)/);
var m = k(/(\d+)\s*portas?/);
var n = k(/(\d+)\s*janelas?/);
var o = /(?:duas|2)\s*faces|ambos os lados|frente e verso|dois lados/.test(f);
var p = k(/(\d+)\s*demaos?/) || (/duas demaos?/.test(f) ? 2 : 0);
var q = f.match(/(?:perda|quebra)\D{0,12}(\d+(?:[.,]\d+)?)\s*%/) || f.match(/(\d+(?:[.,]\d+)?)\s*%\s*de\s*(?:perda|quebra)/);
var r = q ? parseFloat(String(q[1]).replace(",", ".")) : 0;
var s = g.filter(function (D) { return D.tipo === "cm"; })[0];
var t = /escavac|vala|vala|trincheira|bota-?fora|aterro/.test(f);
var u = /telhad|cobertura|telha/.test(f) && /inclinac|caimento|%/.test(f);
var v = /rodape|meia-?cana|cordao|guarda-?corpo|testeira|arremate de borda|moldura/.test(f);
var w = function (D) { return !j[D.pos]; };
g = g.filter(w);
h = g.filter(function (D) { return D.tipo === "area" || D.tipo === "volume" || D.tipo === "un"; })[0];
i = g.filter(function (D) { return D.tipo === "m" || D.tipo === ""; });
var x = this, y = null, z = [];
if (v && i.length >= 2) {
y = this.calcularMemoria("perimetro", { comprimento: i[0].valor, largura: i[1].valor, repeticoes: l || 1 });
if (y.ok) { y.forma = "perimetro"; y.confianca = "alta";
z.push("li como serviço de borda: a quantidade é o PERÍMETRO, não a área"); }
}
if (!y && t && i.length >= 3) {
y = this.calcularMemoria("escavacao", { comprimento: i[0].valor, largura: i[1].valor,
profundidade: i[2].valor, repeticoes: l || 1 });
if (y.ok) { y.forma = "escavacao"; y.confianca = "alta"; z.push("li como escavação (volume)"); }
}
if (!y && i.length >= 2 && (m > 0 || n > 0)) {
y = this.calcularMemoria("paredeVaos", { comprimento: i[0].valor, altura: i[1].valor,
repeticoes: l || 1, portas: m, janelas: n });
if (y.ok) { y.forma = "paredeVaos"; y.confianca = "alta";
z.push("descontei " + (m ? m + " porta(s)" : "") +
(m && n ? " e " : "") + (n ? n + " janela(s)" : "") +
" nas medidas padrão — ajuste na calculadora se forem outras"); }
}
if (!y && i.length >= 2) {
y = this.calcularMemoria("retangulo", { comprimento: i[0].valor, altura: i[1].valor, repeticoes: l || 1 });
if (y.ok) { y.forma = "retangulo"; y.confianca = "alta";
if (l > 1) z.push("entendi " + l + " repetições"); }
}
if (!y && h) {
var A = h.tipo === "area" ? "m2" : (h.tipo === "volume" ? "m3" : "un");
y = { ok: true, qtd: h.valor, unidade: A, forma: "direta", confianca: "alta",
texto: Util.fmtNum(h.valor, 2) + " " + (A === "m2" ? "m²" : (A === "m3" ? "m³" : "un")) + " (informado na descrição)" };
}
if (!y && i.length === 1) {
y = this.calcularMemoria("linear", { comprimento: i[0].valor, repeticoes: l || 1 });
if (y.ok) { y.forma = "linear"; y.confianca = l > 1 ? "alta" : "media"; }
}
if (!y || !y.ok) return { ok: false, erro: "Entendi as medidas, mas não a forma do cálculo. Use a calculadora abaixo." };
var B = function (D, E, F) {
var G = x.calcularMemoria(D, E);
if (!G.ok) return;
G.texto = y.texto + "\n\n" + F + "\n" + G.texto;
G.forma = y.forma + "+" + D;
G.confianca = y.confianca;
y = G;
};
if (o && y.unidade === "m2") B("duasFaces", { area: y.qtd, faces: 2 }, "Nas duas faces:");
if (s && y.unidade === "m2") {
B("volume", { area: y.qtd, espessura: s.valor / 100 },
"Espessura de " + Util.fmtNum(s.valor, 0) + " cm (" + Util.fmtNum(s.valor / 100, 3) + " m):");
z.push("converti " + Util.fmtNum(s.valor, 0) + " cm em espessura — o resultado virou m³");
}
if (u && y.unidade === "m2") {
var C = f.match(/(\d+(?:[.,]\d+)?)\s*%/);
if (C) B("telhado", { area: y.qtd, inclinacao: parseFloat(String(C[1]).replace(",", ".")) }, "Correção da inclinação:");
}
if (r > 0) B("perdas", { area: y.qtd, perda: r }, "Perda declarada na descrição:");
if (p > 1 && y.unidade === "m2") {
y.texto += "\n\n" + p + " demãos: a quantidade continua sendo a ÁREA — o consumo das demãos já está no coeficiente da tinta.";
z.push("as demãos NÃO multiplicaram a área (o coeficiente da tinta já as considera)");
}
if (z.length) y.comoLi = z;
return y;
},
aplicarMemoriaQuantidade: function (e, f, g, h) {
if (!h || !h.ok || !(h.qtd > 0) || !isFinite(h.qtd)) return { ok: false, erro: "Não há quantidade calculada para subir." };
var i = this._etapa(e, f);
var j = i && (i.itens || []).filter(function (k) { return k.id === g; })[0];
if (!j) return { ok: false, erro: "Item não encontrado." };
if (this._travadoOrgao(e, j) && (j.qtdPendente || Math.abs(Util.num(h.qtd) - Util.num(j.quantidade)) > 1e-9)) {
return { ok: false, travado: true, erro: this._recadoTrava("quantidade") +
" (A conta deu " + Util.fmtNum(h.qtd, 2) + "; o edital traz " + Util.fmtNum(j.quantidade, 2) + ".)" };
}
if (j.unidade && h.unidade && !this.unidadeCompativel(j.unidade, h.unidade)) {
return { ok: false, erro: "A conta deu " + Util.fmtNum(h.qtd, 2) + " " + Util.unidadeExibir(h.unidade) +
", mas este item é em " + Util.unidadeExibir(j.unidade) + ". Ajuste a descrição ou a unidade do item." };
}
j.quantidade = Util.num(h.qtd);
delete j.qtdPendente;
if (h.texto) j.memoriaCalculo = String(h.texto);
return { ok: true, qtd: j.quantidade };
},
definirMemoriaTexto: function (e, f, g, h) {
var i = this._etapa(e, f);
var j = i && Util.arr(i.itens).filter(function (l) { return l.id === g; })[0];
if (!j) return { ok: false, erro: "Item não encontrado." };
var k = String(h == null ? "" : h);
if (k.trim()) j.memoriaCalculo = k; else delete j.memoriaCalculo;
return { ok: true };
},
restaurarQuantidade: function (e, f, g, h) {
var i = this._etapa(e, f);
var j = i && Util.arr(i.itens).filter(function (k) { return k.id === g; })[0];
if (!j || !h) return { ok: false, erro: "Item não encontrado." };
if (this._travadoOrgao(e, j) && (Util.num(h.q) !== Util.num(j.quantidade) || !!h.p !== !!j.qtdPendente)) {
return { ok: false, travado: true, erro: this._recadoTrava("quantidade") };
}
j.quantidade = Util.num(h.q);
if (h.p) j.qtdPendente = true; else delete j.qtdPendente;
if (h.m != null && String(h.m) !== "") j.memoriaCalculo = String(h.m); else delete j.memoriaCalculo;
return { ok: true };
},
reordenarItens: function (e, f, g) {
var h = this._etapa(e, f); if (!h) return { ok: false, erro: "Etapa não encontrada." };
var i = Util.arr(h.itens), j = {}, k = Util.arr(g);
if (k.length !== i.length) return { ok: false, erro: "A etapa mudou de tamanho." };
i.forEach(function (o) { j[o.id] = o; });
var l = [], m = {};
for (var n = 0; n < k.length; n++) {
if (!Object.prototype.hasOwnProperty.call(j, k[n]) || m[k[n]]) return { ok: false, erro: "A etapa tem outros itens agora." };
m[k[n]] = true; l.push(j[k[n]]);
}
h.itens = l;
this._normalizarEtapa(h);
return { ok: true };
},
restaurarCodigosEtapas: function (e, f) {
var g = Util.arr(e && e.etapas), h = Util.arr(f), i;
if (g.length !== h.length) return { ok: false, erro: "A lista de etapas mudou." };
for (i = 0; i < h.length; i++) if (!h[i] || g[i].id !== h[i].id) return { ok: false, erro: "A ordem das etapas mudou." };
for (i = 0; i < h.length; i++) g[i].codigo = String(h[i].codigo == null ? "" : h[i].codigo);
return { ok: true };
},
itensSemQuantidade: function (e) {
var f = [];
((e && e.etapas) || []).forEach(function (g) {
(g.itens || []).forEach(function (h) {
if (h.qtdPendente || !(Util.num(h.quantidade) > 0)) f.push({ etapa: g, item: h });
});
});
return f;
},
unidadeCompativel: function (e, f) {
var g = function (h) {
return (typeof Util !== "undefined" && Util.unidadeChave) ? Util.unidadeChave(h) : String(h || "").toLowerCase();
};
return g(e) === g(f);
},
MODOS_CUSTO: {
total: { rotulo: "Completa", curto: "", ajuda: "Mão de obra + material + equipamento" },
mo: { rotulo: "Só mão de obra", curto: "só MO", ajuda: "Empreitada de mão de obra: o material fica por conta do contratante" },
matEq: { rotulo: "Só material e ferramental", curto: "só MAT+EQ", ajuda: "Fornecimento: a mão de obra fica por conta do contratante" }
},
parcelasDe: function (e) {
var f = e || {};
var g = Util.num(f.custoMO), h = Util.num(f.custoMAT), i = Util.num(f.custoEQ);
return {
total: Util.num(f.custoBase != null ? f.custoBase : f.custoUnitario),
mo: g, matEq: h + i, temBreakdown: (g + h + i) > 0
};
},
aplicarModoCusto: function (e, f) {
if (!e) return { ok: false, erro: "Item inválido." };
f = this.MODOS_CUSTO[f] ? f : "total";
var g = this.parcelasDe(e);
if (e.custoBase == null) e.custoBase = Util.num(e.custoUnitario);
if (f !== "total" && !g.temBreakdown) {
return { ok: false, erro: "Esta base não publica a separação entre mão de obra e material neste item — não dá para lançar só uma parte sem inventar número." };
}
var h = f === "mo" ? g.mo : (f === "matEq" ? g.matEq : Util.num(e.custoBase));
if (f !== "total" && !(h > 0)) {
return { ok: false, erro: "Neste item a parcela escolhida é zero — lançar assim seria um item de R$ 0,00 sem explicação." };
}
e.modoCusto = f;
e.custoUnitario = h;
return { ok: true, valor: h };
},
indicadoresCarteira: function (e, f, g) {
var h = Array.isArray(e) ? e : [];
var i = Number(g) > 0 ? Number(g) : 15;
var j = new Date(String(f || "").slice(0, 10) + "T12:00:00");
if (isNaN(j.getTime())) j = new Date();
var k = 0, l = 0, m = 0, n = 0, o = 0;
var p = [], q = [];
h.forEach(function (r) {
var s = Util.arr(r && r.historicoAprovacao);
if (s.some(function (B) { return B && B.acao === "enviar"; })) o++;
var t = "rascunho";
try { if (typeof Aprovacao !== "undefined") t = Aprovacao.estadoDe(r); } catch (B) {}
if (t === "aprovado") n++;
var u = String((r && r.propostaEm) || "").slice(0, 10);
var v = (r && r.propostaResposta) || {};
var w = String(v.estado || "");
if (u) {
k++;
if (w === "aceita") l++;
else if (w === "recusada") m++;
else {
var x = new Date(u + "T12:00:00");
if (!isNaN(x.getTime())) {
var y = Math.floor((j - x) / 86400000);
if (y >= i) q.push({ orc: r, dias: y });
}
}
} else if (t !== "aprovado") {
var z = new Date(String((r && r.atualizadoEm) || ""));
if (!isNaN(z.getTime())) {
var A = Math.floor((j - z) / 86400000);
if (A >= i) p.push({ orc: r, dias: A });
}
}
});
p.sort(function (r, s) { return s.dias - r.dias; });
q.sort(function (r, s) { return s.dias - r.dias; });
return {
enviadas: k, aceitas: l, recusadas: m,
conversao: k ? (l / k) * 100 : null,
semResposta: q,
enviados: o, aprovados: n,
parados: p, limiteParado: i
};
},
travadoPorAprovacao: function (e) {
var f = String((e && e.estadoAprovacao) || "").trim();
return f === "aprovado";
},
novaRevisao: function (e, f) {
if (!e) return null;
var g;
try { g = JSON.parse(JSON.stringify(e)); } catch (l) { return null; }
var h = String(e.numero || ""), i = h.match(/^(.*)-R(\d+)$/);
var j = i ? i[1] : h, k = i ? (parseInt(i[2], 10) || 1) + 1 : 1;
g.id = Util.uid("orc");
g.numero = j + "-R" + k;
g.revisaoDe = e.id;
g.revisaoNumero = k;
g.estadoAprovacao = "rascunho";
delete g.aprovadoPor; delete g.aprovadoEm; delete g.aprovadoPeloProprioAutor;
delete g.historicoAprovacao; delete g.revisaoMotivo; delete g.revisaoPor; delete g.revisaoEm;
d.CAMPOS_IA_LOCAIS.forEach(function (l) { delete g[l]; });
g.criadoEm = f || g.criadoEm;
g.atualizadoEm = f || g.atualizadoEm;
g.diasEditados = [];
return g;
},
ORDEM_ESTADO: ["em_aprovacao", "em_revisao", "rascunho", "aprovado", "rejeitado"],
FAIXAS: [
{ id: "ate50", rotulo: "até R$ 50 mil", min: 0, max: 50000 },
{ id: "50a200", rotulo: "R$ 50 mil a 200 mil", min: 50000, max: 200000 },
{ id: "acima200", rotulo: "acima de R$ 200 mil", min: 200000, max: Infinity }
],
filtrarLista: function (e, f, g) {
f = f || {};
var h = this, i = Array.isArray(e) ? e.slice() : [];
var j = function (r) {
r = String(r == null ? "" : r).toLowerCase();
try { r = r.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (s) {}
return r.replace(/\s+/g, " ").trim();
};
var k = i.map(function (r) {
var s; try { s = h.totais(r); } catch (u) { s = { precoVenda: 0, qtdItens: 0, qtdEtapas: 0, bdiPercentual: 0 }; }
var t = "rascunho";
try { if (typeof Aprovacao !== "undefined" && Aprovacao.estadoDe) t = Aprovacao.estadoDe(r); } catch (u) {}
return { orc: r, tot: s, prazo: h.prazoDe(r, g), estado: t };
});
var l = {}, m = {};
k.forEach(function (r) {
var s = String((r.orc.cliente && r.orc.cliente.nome) || "").trim();
if (s) l[s] = (l[s] || 0) + 1;
var t = String((r.orc.config && r.orc.config.categoria) || "").trim();
if (t) m[t] = (m[t] || 0) + 1;
});
var n = j(f.busca);
var o = k.filter(function (r) {
var s = r.orc;
if (n) {
var t = j([s.nome, s.numero, (s.cliente || {}).nome, (s.obra || {}).nome].join(" "));
if (t.indexOf(n) < 0) return false;
}
if (f.cliente && String((s.cliente || {}).nome || "").trim() !== f.cliente) return false;
if (f.tipo && String((s.config || {}).categoria || "").trim() !== f.tipo) return false;
if (f.faixa) {
var u = h.FAIXAS.filter(function (v) { return v.id === f.faixa; })[0];
if (u && !(r.tot.precoVenda >= u.min && r.tot.precoVenda < u.max)) return false;
}
if (f.estado && r.estado !== f.estado) return false;
if (f.prazo === "avencer" && !(r.prazo.controla && r.prazo.estado !== "vencido")) return false;
if (f.prazo === "vencidos" && !(r.prazo.controla && r.prazo.estado === "vencido")) return false;
return true;
});
var p = f.ordem || "atualizado";
o.sort(function (r, s) {
if (p === "valor") return s.tot.precoVenda - r.tot.precoVenda;
if (p === "estado") { var t = h.ORDEM_ESTADO;
var u = t.indexOf(r.estado), v = t.indexOf(s.estado);
if (u !== v) return u - v; }
if (p === "nome") return String(r.orc.nome || "").localeCompare(String(s.orc.nome || ""), "pt-BR");
if (p === "prazo") {
var w = r.prazo.controla ? r.prazo.dias : Infinity;
var x = s.prazo.controla ? s.prazo.dias : Infinity;
if (w !== x) return w - x;
}
return String(s.orc.atualizadoEm || "").localeCompare(String(r.orc.atualizadoEm || ""));
});
var q = o.reduce(function (r, s) { return r + s.tot.precoVenda; }, 0);
return {
lista: o,
total: k.length,
kpis: {
qtd: o.length,
carteira: q,
medio: o.length ? q / o.length : 0,
aVencer: k.filter(function (r) { return r.prazo.controla && r.prazo.estado !== "vencido"; }).length,
vencidos: k.filter(function (r) { return r.prazo.controla && r.prazo.estado === "vencido"; }).length,
comControle: k.filter(function (r) { return r.prazo.controla; }).length,
porEstado: k.reduce(function (r, s) {
var t = r[s.estado] || { qtd: 0, valor: 0 };
t.qtd++; t.valor += s.tot.precoVenda; r[s.estado] = t; return r;
}, {})
},
clientes: Object.keys(l).sort(function (r, s) { return r.localeCompare(s, "pt-BR"); }),
tipos: Object.keys(m).sort(function (r, s) { return r.localeCompare(s, "pt-BR"); })
};
}
};
a.Orcamento = d;
})(window);
