/*RA:881c9ec4dbd90bfde52bba534f93effe:143012bd17b2432a5675d7f6cd3fe17f*/
(function (a) {
"use strict";
function b(la) { return Array.isArray(la) ? la : []; }
function c(la) { return la == null ? "" : String(la); }
function d(la) { return la && typeof la === "object" && !Array.isArray(la) ? la : {}; }
function e(la, ma) {
if (a[la]) return a[la];
if (typeof require === "function") { try { return require(ma); } catch (na) { } }
return null;
}
function f() { return e("BimInst", "./biminst.js"); }
function g() { return e("HidGeo", "./biminstgeo.js"); }
function h() { return e("HidPecas", "./hidpecas.js"); }
function i() { return e("HidFamilias", "./hidfamilias.js"); }
function j() { return e("ClimFamilias", "./climfamilias.js"); }
function k(la) { return c(la).replace(/[&<>"']/g, function (ma) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ma]; }); }
function l(la) { return c(la).normalize ? c(la).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase() : c(la).toLowerCase(); }
function m(la) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(la); } catch (ma) {} }
function n(la, ma) { try { if (a.UI && a.UI.toast) a.UI.toast(la, ma || "info"); } catch (na) {} }
var o = "img/hid-pecas/";
var p = {
tubo: "Tipos de tubos", conexao: "Conexões de tubo", acessorio: "Acessórios de tubo",
aparelho: "Aparelhos sanitários", equipamento: "Equipamento mecânico"
};
var q = ["tubo", "conexao", "acessorio", "aparelho", "equipamento"];
var r = 8;
var s = {
aparelho: {
regras: [["Mictórios", /mictor/], ["Bacias", /bacia|vaso\b|descarga/], ["Lavatórios e cubas", /lavat|cuba\b|lavabo/], ["Pias", /\bpia\b|\bpias\b/],
["Tanques", /tanque/], ["Chuveiros e duchas", /chuveiro|ducha/], ["Banheiras e bidês", /banheira|bide\b|hidromassag/],
["Ralos e caixas", /ralo|caixa|sifon|grelha|inspecao|gordura|areia/], ["Metais e outros", /misturador|torneira|registro|valvula|metal|aquecedor|bebedouro/]],
ordem: ["Bacias", "Lavatórios e cubas", "Pias", "Tanques", "Chuveiros e duchas", "Mictórios", "Banheiras e bidês", "Ralos e caixas", "Metais e outros", "Outros aparelhos"]
}
};
function t() { return e("HidGaleria", "./hidgaleria.js"); }
function u(la, ma) { return { cat: la, material: ma.material || "", tipo: ma.tipoConexao || "", famId: la === "conexao" ? "" : ma.famId || "", sistema: ma.sistema, nome: ma.nome }; }
["tubo", "conexao", "acessorio"].forEach(function (la) { s[la] = { prateleira: true }; });
function v(la, ma) { var na = t(), oa = null; try { oa = na ? na.foto(la) : null; } catch (pa) { oa = null; } return oa ? oa.src : ma; }
function w(la) { var ma = z[la], na = a.RetratoPeca; return ma && ma.galeria && na && na.disponivel && na.disponivel() ? ma.galeria : null; }
function x(la, ma) {
if (z[la] && z[la].galeria) return z[la].galeria.grupo(ma);
var na = s[la]; if (!na) return "";
if (na.prateleira) { var oa = t(); return oa ? (ma._prat = oa.secao(u(la, ma))).nome : p[la]; }
var pa = l(c(ma.familia) + " " + c(ma.nome) + " " + c(ma.famId));
for (var qa = 0; qa < na.regras.length; qa++) if (na.regras[qa][1].test(pa)) return na.regras[qa][0];
return "Outros aparelhos";
}
function y(la, ma, na) { var oa = s[la]; if (oa && oa.prateleira) { var pa = t(); return pa && na && na._prat ? pa.ordemSecao(la, na._prat.id) : 999; } var qa = oa ? oa.ordem.indexOf(ma) : -1; return qa < 0 ? 999 : qa; }
var z = {};
var A = [
{ id: "af-soldavel", nome: "AF_Tubo Marrom Soldável", sistema: "agua_fria", material: "pvc_soldavel" },
{ id: "af-roscavel", nome: "AF_Tubo Branco Roscável", sistema: "agua_fria", material: "pvc_roscavel",
semMaterial: "O tubo de PVC roscável ainda não é material do OrçaPRO (falta a tabela de DN da norma e o mapa SINAPI): por ora, use o soldável." },
{ id: "af-ppr-pn12", nome: "AF_Tubo PPR - PN12", sistema: "agua_fria", material: "ppr", pn: "12" },
{ id: "af-cobre", nome: "AF_Tubo de Cobre", sistema: "agua_fria", material: "cobre" },
{ id: "af-descarga", nome: "AF_Tubo de descida da válvula (branco, joelho azul)", sistema: "agua_fria", material: "pvc_descarga" },
{ id: "aq-cpvc", nome: "AQ_Tubo CPVC", sistema: "agua_quente", material: "cpvc" },
{ id: "aq-ppr-pn12", nome: "AQ_Tubo PPR - PN12", sistema: "agua_quente", material: "ppr", pn: "12" },
{ id: "aq-ppr-pn20", nome: "AQ_Tubo PPR - PN20", sistema: "agua_quente", material: "ppr", pn: "20" },
{ id: "aq-ppr-pn25", nome: "AQ_Tubo PPR - PN25", sistema: "agua_quente", material: "ppr", pn: "25" },
{ id: "aq-cobre", nome: "AQ_Tubo de Cobre", sistema: "agua_quente", material: "cobre" },
{ id: "aco-galvanizado", nome: "AÇO_Tubo Galvanizado", sistema: "incendio", material: "aco_galvanizado" },
{ id: "aco-preto", nome: "AÇO_Tubo Preto", sistema: "incendio", material: "aco_preto" },
{ id: "esg-normal", nome: "ESG_Tubo Série Normal", sistema: "esgoto", material: "pvc_esgoto" },
{ id: "esg-reforcada", nome: "ESG_Tubo Série Reforçada", sistema: "esgoto", material: "pvc_serie_r" },
{ id: "esg-ocre", nome: "ESG_Tubo Ocre enterrado", sistema: "esgoto", material: "pvc_esgoto_enterrado" },
{ id: "vent-normal", nome: "VENT_Tubo Série Normal", sistema: "ventilacao", material: "pvc_esgoto" },
{ id: "pluv-normal", nome: "PLUV_Tubo Série Normal", sistema: "pluvial", material: "pvc_esgoto" },
{ id: "pluv-reforcada", nome: "PLUV_Tubo Série Reforçada", sistema: "pluvial", material: "pvc_serie_r" },
{ id: "pluv-concreto", nome: "PLUV_Tubo de Concreto", sistema: "pluvial", material: "concreto",
semMaterial: "O tubo de concreto ainda não é material do OrçaPRO (falta a tabela de DN da norma e o mapa SINAPI)." },
{ id: "dr-soldavel", nome: "DR_Tubo Soldável (dreno)", sistema: "dreno", material: "pvc_soldavel" },
{ id: "fr-cobre", nome: "FR_Tubo de Cobre isolado (frigorígeno)", sistema: "frigorigeno", material: "cobre_frigorigeno" },
{ id: "ind-aco-carbono", nome: "IND_Tubo Aço Carbono", sistema: "industrial", material: "aco_carbono" },
{ id: "ind-inox", nome: "IND_Tubo Aço Inox", sistema: "industrial", material: "inox" },
{ id: "ind-pead", nome: "IND_Tubo PEAD", sistema: "industrial", material: "pead" }
];
var B = { pvc_soldavel: ["AF_", "Soldável"], ppr: ["AQ_", "PPR"], cpvc: ["AQ_", "CPVC"], cobre: ["AQ_", "Cobre"],
pvc_esgoto: ["ESG_", "Série Normal"], pvc_serie_r: ["ESG_", "Série Reforçada"] };
var C = { joelho90: "Joelho 90°", joelho45: "Joelho 45°", te: "Tê", te_reducao: "Tê de redução", juncao: "Junção", juncao_reducao: "Junção de redução", curva90: "Curva 90° longa", curva45: "Curva 45° longa", luva: "Luva", reducao: "Redução" };
function D(la, ma) { if (/clim/.test(la)) return "CLIM_"; if (/hidrante|extintor|sprinkler/.test(la)) return "INC_"; if (/caixa-sifonada|ralo|gordura|inspecao|areia/.test(la)) return "ESG_"; if (/caixa-dagua|cisterna|reservatorio|bomba|aquecedor/.test(la)) return "AF_"; return ma === "aparelho" ? "LOU_" : "EQ_"; }
var E = { "hid-ralo-linear": "hid-ralo" };
function F(la) { la = E[la] || la; return "fam-" + String(la).replace(/^hid-/, "").replace(/^ra-/, ""); }
var G = {}, H = null, I = 0;
function J(la) { return o + la + "-256.webp"; }
function K(la, ma) {
var na = g(); try { var oa = na && na.aparencia ? na.aparencia(la, ma, "corpo") : null; return oa && oa.cor ? oa.cor : null; } catch (pa) { return null; }
}
function L() {
var la = f(); if (!la) return [];
return A.map(function (ma) {
var na = la.MATERIAIS[ma.material], oa = la.SISTEMAS[ma.sistema];
var pa = P({ id: "tubo:" + ma.id, cat: "tubo", nome: ma.nome, familia: p.tubo, sistema: ma.sistema, material: ma.material, pn: ma.pn || "" }, { id: "hid-tubo-" + ma.id }, "");
if (!na || !oa || oa.materiais.indexOf(ma.material) < 0) { pa.indisponivel = ma.semMaterial || ("material " + ma.material + " não existe no sistema " + ma.sistema); pa.cor = null; pa.icone = null; return pa; }
if (ma.pn && b(na.pns).indexOf(ma.pn) < 0) { pa.indisponivel = "série PN" + ma.pn + " fora das séries do material"; }
pa.cor = K(ma.material, ma.sistema);
pa.icone = v({ cat: "tubo", material: ma.material, tipo: "tubo" }, J("tubo-" + ma.material.replace(/_/g, "-")));
return pa;
});
}
function M() {
var la = h(); if (!la) return [];
try { if (la.reiniciar && !G.pecReini) { la.reiniciar(); G.pecReini = 1; } } catch (oa) {}
var ma = {}, na = [];
b(la.todas()).forEach(function (oa) {
if (oa.classe !== "conexao" || !B[oa.material] || !C[oa.tipo]) return;
var pa = oa.tipo + "|" + oa.material; if (ma[pa]) return; ma[pa] = 1;
na.push(P({ id: "conexao:" + oa.tipo + ":" + oa.material, cat: "conexao", nome: B[oa.material][0] + C[oa.tipo] + " " + B[oa.material][1],
familia: p.conexao, tipoConexao: oa.tipo, material: oa.material, icone: v({ cat: "conexao", material: oa.material, tipo: oa.tipo }, J(oa.icone)), cor: K(oa.material, /esgoto|serie_r/.test(oa.material) ? "esgoto" : "agua_fria") }, { id: "hid-conexao-" + oa.tipo }, ""));
});
return na.sort(function (oa, pa) { return oa.nome < pa.nome ? -1 : 1; });
}
function N(la) {
if (!la || !la.tipo || !B[la.material] || !f() || !f().nomeConexao) return null;
return { id: "", cat: "conexao", nome: B[la.material][0] + f().nomeConexao(la.tipo, la.material) + " " + B[la.material][1], familia: p.conexao, tipoConexao: la.tipo, material: la.material, icone: v({ cat: "conexao", material: la.material, tipo: la.tipo }, "") };
}
function O() { return e("HidBiblioteca", "./biminstbiblioteca.js"); }
function P(la, ma, na) {
var oa = O();
if (oa) { var pa = oa.selos(ma, na, { dominio: true }); la.origemFam = pa.origem.id; la.calculo = pa.calculo; }
else { la.origemFam = "orcapro"; la.calculo = { entra: true, id: "calculo", rotulo: "Cálculo", motivo: "" }; }
return la;
}
function Q(la, ma, na) {
return b(la.tipos).map(function (oa) {
return P({ id: ma + ":" + la.id + ":" + oa.id, cat: ma, nome: D(la.id, ma) + la.nome + " : " + (oa.nome || oa.id), familia: la.nome, famId: la.id, tipoId: oa.id, origem: na, icone: v({ famId: la.id, tipoNome: c(oa.nome), fabricante: c(oa.valores && oa.valores.Fabricante) || "(sem marca)", codigo: c(oa.valores && oa.valores.Codigo) }, la.semMiniatura ? "" : J(F(la.id))) }, la, oa.id);
});
}
var R = {};
function S(la) {
return b(la).map(function (ma) { return ma && ma.importada ? ma.id + ":" + b(ma.tipos).length + ":" + (ma.importada.mapeamento ? ma.importada.mapeamento.motor : "") : ""; }).join("|");
}
function T(la) {
var ma = O(), na = [], oa = ea.fontesEscritorio ? ea.fontesEscritorio() : [];
if (!ma) return na;
var pa = S(oa); if (R[la] && R[la].chave === pa) return R[la].lista;
b(oa).forEach(function (qa) {
if (!qa || !qa.importada || ma.catSeletor(qa) !== la) return;
b(qa.tipos).forEach(function (ra) {
na.push(P({ id: la + ":" + qa.id + ":" + ra.id, cat: la, nome: qa.nome + " : " + (ra.nome || ra.id), familia: qa.nome, famId: qa.id, tipoId: ra.id, origem: "familia",
icone: qa.miniatura || null }, qa, ra.id));
});
});
na.sort(function (qa, ra) { return qa.nome < ra.nome ? -1 : (qa.nome > ra.nome ? 1 : 0); });
R[la] = { chave: pa, lista: na };
return na;
}
function U() {
var la = [], ma = e("FamiliasRA", "./familiasra.js");
["ra-registro-gaveta", "ra-registro-esfera", "ra-registro-pressao", "ra-valvula-retencao"].forEach(function (oa) {
var pa = null; try { pa = ma && ma.obter ? ma.obter(oa, true) : null; } catch (ra) { pa = null; }
var qa = pa ? pa.nome : oa.replace(/^ra-/, "").replace(/-/g, " ");
la.push(P({ id: "acessorio:" + oa, cat: "acessorio", nome: "AF_" + qa.charAt(0).toUpperCase() + qa.slice(1) + " (no eixo do tubo)", familia: p.acessorio, famId: oa, tipoId: "", origem: "eixo",
icone: v({ cat: "acessorio", tipo: oa.replace(/^ra-/, "").replace(/-/g, "_"), variante: ({ "ra-registro-esfera": "soldavel", "ra-valvula-retencao": "bronze" })[oa] || "acabamento" }, J("ac-" + oa.replace(/^ra-/, ""))) }, { id: oa }, ""));
});
var na = i(); if (na) na.todas().forEach(function (oa) { if (oa.categoria === "acessorio_tubo") la = la.concat(Q(oa, "acessorio", "familia")); });
return la;
}
var V = { ralo_sifonado: "pc-ralo-sifonado", ralo_seco: "pc-ralo-seco", caixa_sifonada: "pc-caixa-sifonada" };
var W = { "hid-caixa-sifonada": 1, "hid-ralo": 1, "hid-ralo-linear": 1, "hid-tg-girafacil": 1, "hid-tg-ralo-conico": 1, "hid-tg-ralo-cilindrico": 1, "hid-tg-ralo-quadrado": 1, "hid-tg-ralo-articulado": 1 };
function X() {
var la = f(), ma = [];
Object.keys(V).forEach(function (oa) {
var pa = la && la.PECAS[oa]; if (!pa) return;
ma.push(P({ id: "aparelho:peca:" + oa, cat: "aparelho", nome: "ESG_" + pa.nome + " (peça do traçado)", familia: p.aparelho, peca: oa, sistema: "esgoto", origem: "peca", icone: v({ peca: oa }, J(V[oa])) }, { id: "hid-peca-" + oa }, ""));
});
var na = i(); if (na) na.todas().forEach(function (oa) { if (oa.categoria === "loucas" || oa.categoria === "mobiliario" || W[oa.id]) ma = ma.concat(Q(oa, "aparelho", "familia")); });
return ma;
}
function Y() {
var la = [], ma = i(), na = j();
if (ma) ma.todas().forEach(function (oa) { if (oa.categoria === "equipamento" && !W[oa.id]) la = la.concat(Q(oa, "equipamento", "familia")); });
if (na && na.todas) na.todas().forEach(function (oa) { la = la.concat(Q(oa, "equipamento", "familia")); });
return la;
}
var Z = { PI: "tubo", PF: "conexao", PA: "acessorio", PX: "aparelho", ME: "equipamento", CX: "caixa-sifonada",
DE: "deslocamento", IC: "inclinacao", VV: "visibilidade", TL: "linha-fina", TG: "rotulo",
CM: "componentes" };
var _ = {
tubo: "Tubo", conexao: "Conexão (lista e tipo)", acessorio: "Acessório de tubo", aparelho: "Aparelho sanitário",
equipamento: "Equipamento", "caixa-sifonada": "Caixa sifonada", deslocamento: "Deslocamento (foca o campo da altura)",
inclinacao: "Inclinação (foca o campo)", componentes: "Componentes (painel único de peças)", visibilidade: "Visibilidade/Gráficos", "linha-fina": "Linha fina (liga/desliga)", rotulo: "Rótulo (identificar por categoria)"
};
var $ = { tubo: "tubo", conexao: "conexao", acessorio: "acessorio-tubo", aparelho: "aparelho", componentes: "componentes", visibilidade: "vg-vista", rotulo: "identificar-categoria" };
var aa = [["Alt+1", "Nível de detalhe Baixo"], ["Alt+2", "Nível de detalhe Médio"], ["Alt+3", "Nível de detalhe Alto"]];
function ba() {
try { var la = a.Auth && a.Auth._usuario; if (la) return c(la.uid || la.id || la.email || "local"); } catch (ma) {}
return "local";
}
function ca(la) { try { var ma = a.localStorage ? a.localStorage.getItem(la) : null; return ma ? JSON.parse(ma) : null; } catch (na) { return null; } }
function da(la, ma) { try { if (a.localStorage) a.localStorage.setItem(la, JSON.stringify(ma)); return true; } catch (na) { return false; } }
var ea = {
grupoGaleria: x, GALERIA: s,
CATEGORIAS: p, ORDEM_CAT: q, TUBOS: A, ATALHOS_PADRAO: Z, ACOES: _, FITA: $, NIVEL: aa, MAX_RECENTES: r,
registrarCategoria: function (la, ma) { if (!la || !ma || typeof ma.catalogo !== "function") return false; z[la] = ma; p[la] = ma.rotulo || la; return true; },
categoriaExterna: function (la) { return !!z[la]; },
catalogo: function (la) {
if (z[la]) return z[la].catalogo();
var ma = G[la];
if (!ma) {
ma = la === "tubo" ? L() : la === "conexao" ? M() : la === "acessorio" ? U() : la === "aparelho" ? X() : la === "equipamento" ? Y() : [];
if (ma.length) G[la] = ma;
}
var na = la === "tubo" ? [] : T(la);
return na.length ? ma.concat(na) : ma;
},
fontesEscritorio: function () {
var la = Date.now(); if (H && la - I < 2000) return H;
var ma = []; try { ma = a.FamiliaUI && a.FamiliaUI.biblioteca ? a.FamiliaUI.biblioteca().filter(function (na) { return na && na.importada; }) : []; } catch (na) { ma = []; }
H = ma; I = la; return ma;
},
esquecerFonte: function () { H = null; I = 0; Object.keys(z).forEach(function (la) { try { if (z[la].esquecer) z[la].esquecer(); } catch (ma) {} }); },
limparCache: function () { G = {}; R = {}; H = null; I = 0; },
tipo: function (la) {
var ma = c(la).split(":")[0];
return this.catalogo(ma).filter(function (na) { return na.id === la; })[0] || null;
},
pesquisar: function (la, ma, na) {
var oa = l(ma).trim(), pa = this.catalogo(la), qa = O();
if (na && qa) pa = qa.aplicarFiltro(pa, na);
if (!oa) return pa.slice();
var ra = oa.split(/\s+/);
return pa.filter(function (sa) { var ta = l(sa.nome + " " + (sa.familia || "") + " " + (sa.material || "") + " " + (sa.grupo || "")); return ra.every(function (ua) { return ta.indexOf(ua) >= 0; }); });
},
filtroAtual: function () { var la = O(); if (!la) return { origem: "todas", soCalculo: false }; return la.lerFiltro(null, la.memorialDoProjeto()); },
definirFiltro: function (la) { var ma = O(); if (!ma) return { origem: "todas", soCalculo: false }; return ma.gravarFiltro(null, la, ma.memorialDoProjeto()); },
tipoDoTrecho: function (la) {
if (!la) return null;
var ma = this.catalogo("tubo").filter(function (oa) { return !oa.indisponivel; });
var na = ma.filter(function (oa) { return oa.sistema === la.sistema && oa.material === la.material && (!oa.pn || oa.pn === c(la.pn)); })[0];
return na || ma.filter(function (oa) { return oa.sistema === la.sistema && oa.material === la.material; })[0] || ma.filter(function (oa) { return oa.material === la.material; })[0] || null;
},
opTrocarTubo: function (la, ma) {
var na = f(); if (!na || !la || !ma) return { ok: false, erro: "sem tubo ou sem tipo" };
if (ma.indisponivel) return { ok: false, erro: ma.nome + ": " + ma.indisponivel };
var oa = na.MATERIAIS[ma.material], pa = na.SISTEMAS[la.sistema], qa = [];
var ra = { op: "instAlterar", id: la.id, material: ma.material };
if (ma.pn) ra.pn = ma.pn; else if (oa.pn) ra.pn = oa.pn;
if (!pa || pa.materiais.indexOf(ma.material) < 0) { ra.sistema = ma.sistema; qa.push("o sistema passa de " + (pa ? pa.nome : la.sistema) + " para " + na.SISTEMAS[ma.sistema].nome); }
var sa = b(oa.dns);
if (sa.length && sa.indexOf(Number(la.dn)) < 0) {
var ta = sa.filter(function (ua) { return ua >= Number(la.dn); }).sort(function (ua, va) { return ua - va; })[0];
ra.dn = ta != null ? ta : sa[sa.length - 1];
qa.push("DN " + la.dn + " não existe em " + oa.nome + ": vai para DN " + ra.dn);
}
return { ok: true, op: ra, avisos: qa };
},
chaveRecentes: function () { return "orcapro:bim:tipos-recentes:" + ba(); },
recentes: function (la) {
var ma = d(ca(this.chaveRecentes())), na = this;
return b(ma[la]).map(function (oa) { return na.tipo(oa); }).filter(Boolean);
},
usar: function (la) {
if (!la || !la.id) return false;
var ma = d(ca(this.chaveRecentes())), na = b(ma[la.cat]).filter(function (oa) { return oa !== la.id; });
na.unshift(la.id); ma[la.cat] = na.slice(0, r);
return da(this.chaveRecentes(), ma);
},
chaveAtalhos: function () { return "orcapro:bim:atalhos-inst:" + ba(); },
ocupados: function () {
var la = e("BimPrecisao", "./bimprecisao.js"), ma = {};
if (la) { Object.keys(d(la.ATALHOS)).forEach(function (na) { ma[na] = "editor: " + la.ATALHOS[na]; }); Object.keys(d(la.ATALHOS_CMD)).forEach(function (na) { ma[na] = "editor: " + la.ATALHOS_CMD[na]; }); }
return ma;
},
validarAtalhos: function (la) {
var ma = [], na = this.ocupados(), oa = {};
Object.keys(d(la)).forEach(function (pa) {
var qa = la[pa];
if (!/^[A-Z]{2}$/.test(pa)) ma.push(pa + ": use duas letras (A a Z)");
if (!_[qa]) ma.push(pa + ": ação desconhecida (" + qa + ")");
if (na[pa]) ma.push(pa + " já é atalho do " + na[pa]);
if (oa[qa]) ma.push(_[qa] + " está em " + oa[qa] + " e em " + pa); else oa[qa] = pa;
});
Object.keys(_).forEach(function (pa) { if (!oa[pa]) ma.push(_[pa] + " ficou sem atalho"); });
return { ok: !ma.length, erros: ma };
},
atalhos: function () {
var la = ca(this.chaveAtalhos());
if (la && this.validarAtalhos(la).ok) return la;
if (la && !Object.keys(la).some(function (oa) { return la[oa] === "componentes"; }) && !la.CM && !this.ocupados().CM) {
var ma = {}; Object.keys(la).forEach(function (oa) { ma[oa] = la[oa]; }); ma.CM = "componentes";
if (this.validarAtalhos(ma).ok) return ma;
}
var na = {}; Object.keys(Z).forEach(function (oa) { na[oa] = Z[oa]; }); return na;
},
salvarAtalhos: function (la) { var ma = this.validarAtalhos(la); if (!ma.ok) return ma; da(this.chaveAtalhos(), la); return ma; },
restaurarAtalhos: function () { try { if (a.localStorage) a.localStorage.removeItem(this.chaveAtalhos()); } catch (la) {} return this.atalhos(); },
atalhoDe: function (la) { var ma = this.atalhos(); return Object.keys(ma).filter(function (na) { return ma[na] === la; })[0] || null; },
prefixo: function (la) {
var ma = c(la).toUpperCase(); if (!/^[A-Z]$/.test(ma)) return false;
var na = Object.keys(this.atalhos()).concat(Object.keys(this.ocupados()));
return na.some(function (oa) { return oa.charAt(0) === ma; });
},
ESPERA_MS: 450,
ehAtalho: function (la) { var ma = c(la).toUpperCase(); return ma.length === 2 && !!(this.atalhos()[ma] || this.ocupados()[ma]); },
resolverTecla: function (la, ma) {
var na = c(ma).toUpperCase(); if (!/^[A-Z]$/.test(na)) return { buffer: "", acao: null };
var oa = (c(la) + na).slice(-2), pa = this.atalhos();
if (oa.length === 2 && pa[oa]) return { buffer: "", acao: pa[oa], atalho: oa };
return { buffer: oa, acao: null };
},
secaoAtalhos: function () {
var la = this.atalhos();
return { id: "inst", titulo: "Instalações (duas letras em sequência, com a vista focada)", cab: ["Atalho", "Comando"],
linhas: Object.keys(la).sort().map(function (ma) { return [ma, _[la[ma]]]; }).concat(aa.map(function (ma) { return [ma[0], ma[1]]; })),
nota: "Editáveis em \"Editar atalhos de instalações\" (guardados por usuário). Os do editor (MV, CO, CS…) não se repetem aqui." };
}
};
var fa = ".rv-tsel{display:flex;gap:8px;align-items:center;padding:6px 8px;border-bottom:1px solid var(--rv-linha,#3a4150);cursor:pointer;user-select:none}" +
".rv-tsel:hover,.rv-tsel:focus{background:var(--rv-hover,rgba(127,127,127,.12));outline:none}" +
".rv-tsel-mini{width:64px;height:52px;flex:none;background:#fff;border:1px solid var(--rv-linha,#3a4150);border-radius:3px;display:flex;align-items:center;justify-content:center;overflow:hidden}" +
".rv-tsel-mini img{width:100%;height:100%;object-fit:contain}" +
".rv-tsel-tx{flex:1;min-width:0;font-size:12px;line-height:1.35;color:var(--rv-painel-tx,inherit)}.rv-tsel-tx b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".rv-tsel-seta{flex:none;font-size:10px;opacity:.7}" +
".rv-tsel-foto{flex-wrap:wrap;gap:6px 8px;padding:8px}.rv-tsel-foto .rv-tsel-mini{width:100%;height:auto;border:0;background:transparent;border-radius:0;overflow:visible}" +
".rv-tlist{position:fixed;z-index:9000;background:var(--rv-painel-bg,#2b303b);color:var(--rv-painel-tx,#e6e8ec);border:1px solid var(--rv-linha-forte,#566);box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;flex-direction:column;font-size:12px}" +
".rv-tlist-busca{display:flex;align-items:center;gap:6px;padding:5px 7px;border-bottom:1px solid var(--rv-linha,#3a4150)}.rv-tlist-busca input{flex:1;min-width:0;background:transparent;border:0;color:inherit;font-size:12px;outline:none}" +
".rv-tlist.rv-tlist .rv-tlist-busca.rv-tlist-busca input[type=search]{height:30px;min-height:0;padding:0 10px;font-size:13px;border:1px solid var(--rv-linha-forte,#566);border-radius:6px;background:var(--rv-tela,transparent);color:inherit;box-shadow:none}" +
".rv-tlist.rv-tlist .rv-tlist-busca.rv-tlist-busca input[type=search]:focus{border-color:var(--rv-foco,#4a90d9)}" +
".rv-tlist-abas{display:flex;flex-wrap:wrap;gap:3px;padding:4px 7px;border-bottom:1px solid var(--rv-linha,#3a4150)}.rv-tlist-abas button{background:transparent;color:inherit;border:1px solid var(--rv-linha,#3a4150);border-radius:10px;padding:1px 8px;font-size:11px;cursor:pointer}.rv-tlist-abas button.ativa{background:var(--rv-ativo,rgba(74,144,217,.2));border-color:var(--rv-foco,#4a90d9);font-weight:600}" +
".rv-tlist-fil{padding:2px 7px;border-bottom:1px solid var(--rv-linha,#3a4150)}.rv-tlist-fil .fil-barra{margin:3px 0}" +
".rv-tlist-itens{overflow:auto;flex:1;min-height:80px}" +
".rv-tlist-it{display:flex;align-items:center;gap:8px;padding:3px 7px;cursor:pointer;border:1px solid transparent}.rv-tlist-it:hover,.rv-tlist-it.foco{background:var(--rv-hover,rgba(127,127,127,.14))}" +
".rv-tlist-it.atual{border-color:var(--rv-ativo-borda,#4a90d9);font-weight:600}.rv-tlist-it[aria-disabled=true]{opacity:.45;cursor:not-allowed}" +
".rv-tlist-it img,.rv-tlist-it .sem{width:34px;height:28px;object-fit:contain;background:#fff;border-radius:2px;flex:none}" +
".rv-tlist-grupo{position:sticky;top:0;padding:3px 7px;font-size:11px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;opacity:.75;background:var(--rv-painel-bg,#2b303b);border-bottom:1px solid var(--rv-linha,#3a4150)}" +
".rv-tlist-rec{border-top:1px solid var(--rv-linha-forte,#566);padding:4px 0;max-height:190px;overflow:auto}.rv-tlist-rec h4{margin:2px 7px 3px;font-size:12px}" +
".rv-tlist-rec div{padding:3px 7px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rv-tlist-rec div:hover{background:var(--rv-hover,rgba(127,127,127,.14))}" +
".rv-tlist-gal .rv-tlist-itens{padding:0 8px 8px}" +
".rv-tlist-gal .rv-tlist-grupo{margin:0 -8px;padding:7px 10px 5px;font-size:13px;letter-spacing:0;text-transform:none;opacity:1;background:var(--rv-painel-bg,#2b303b)}.rv-tlist-gal .rv-tlist-grupo .rv-tn{font-weight:400;opacity:.65;margin-left:4px;text-transform:none}" +
".rv-tgrade{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px;padding:6px 0 4px}" +
".rv-tlist .rv-tcard{display:flex;flex-direction:column;align-items:stretch;gap:5px;padding:6px;border:1px solid var(--rv-linha,#3a4150);border-radius:6px;background:var(--rv-painel-bg,transparent)}" +
".rv-tlist .rv-tcard:hover,.rv-tlist .rv-tcard.foco{border-color:var(--rv-ativo-borda,#4a90d9);background:var(--rv-hover,rgba(127,127,127,.14))}" +
".rv-tlist .rv-tcard.atual{border:2px solid var(--rv-ativo-borda,#4a90d9);padding:5px}" +
".rv-tlist .rv-tcard .rv-tcard-img{height:112px;background:#fff;border-radius:4px;display:flex;align-items:center;justify-content:center;overflow:hidden}" +
".rv-tlist .rv-tcard .rv-tcard-img img,.rv-tlist .rv-tcard .rv-tcard-img .sem{width:100%;height:100%;object-fit:contain;background:#fff;border-radius:0;transform:scale(1.18)}" +
".rv-tlist .rv-tcard .rv-tcard-img .sem{transform:none}" +
".rv-tlist-foto .rv-tgrade{grid-template-columns:repeat(auto-fill,minmax(var(--tf-larg,146px),1fr))}.rv-tlist .rv-tcard .rv-tcard-img.rv-tcard-foto{height:auto;aspect-ratio:var(--tf,1.3333);background:#dcdfe1}" +
".rv-tlist .rv-tcard .rv-tcard-foto img{object-fit:cover;transform:none;background:transparent}.rv-tlist .rv-tcard .rv-tcard-foto img:not([src]){visibility:hidden}.rv-tlist .rv-tcard .rv-tcard-foto.so-icone{background:#fff}.rv-tlist .rv-tcard .so-icone img{object-fit:contain}" +
".rv-tcard-nome{font-size:12px;line-height:1.3;font-weight:600;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;min-height:2.6em}" +
".rv-tcard-fam{font-size:11px;line-height:1.25;text-align:center;opacity:.72;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}" +
".rv-tcard-selos{display:flex;flex-wrap:wrap;gap:3px;justify-content:center;font-size:10px}" +
".rv-tlist .rv-tmod{cursor:pointer}.rv-tdica{margin:0;padding:8px 2px 2px;font-size:12px;line-height:1.4;opacity:.8}" +
".rv-ttams{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;padding:2px 0 1px}" +
".rv-tlist .rv-ttam{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:36px;height:24px;padding:0 3px;border:1px solid var(--rv-linha-forte,#566);border-radius:4px;font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap;background:var(--rv-painel-bg,transparent)}" +
".rv-tlist .rv-ttam:hover,.rv-tlist .rv-ttam.foco,.rv-tlist .rv-tmod:hover .rv-ttams:not(:hover) .usual{border-color:var(--rv-ativo-borda,#4a90d9);background:var(--rv-hover,rgba(127,127,127,.14))}" +
".rv-tlist .rv-ttam.atual{border-color:var(--rv-foco,#4a90d9);box-shadow:inset 0 0 0 1px var(--rv-foco,#4a90d9);background:var(--rv-ativo,rgba(74,144,217,.2));color:inherit}" +
".rv-tlist .rv-tlinhas{padding:4px 0}.rv-tlist .rv-tlinha{padding:5px 4px;line-height:1.35}" +
"body.bim-linha-fina .d2-vista-tela svg [stroke]{stroke-width:.6px!important}";
function ga(la) {
if (!la || la.getElementById("rv-tsel-css")) return;
var ma = la.createElement("style"); ma.id = "rv-tsel-css"; ma.textContent = fa + (O() ? O().cssFiltro() : ""); (la.head || la.documentElement).appendChild(ma);
}
function ha() { return a.BimInstUI || null; }
function ia() { return a.BIM || null; }
function ja() { try { var la = ia(), ma = la && la.editarEstado ? la.editarEstado() : null; return ma && ma.estado ? ma.estado : null; } catch (na) { return null; } }
ea.contexto = function (la) {
if (la && la.arqCat && z[la.arqCat]) return z[la.arqCat].contexto ? z[la.arqCat].contexto(la) : null;
var ma = ha(), na = f(); if (!ma || !na) return null;
var oa = la && la.uid, pa = ja(), qa = pa && pa.instalacoes;
if (oa && /^edit:/.test(String(oa)) && qa) {
var ra = String(oa).replace(/^edit:/, "");
var sa = b(qa.trechos).filter(function (za) { return za.id === ra; })[0];
if (sa) { var ta = na.MATERIAIS[sa.material]; if (ta && ta.secao === "retangular") return null; return { cat: "tubo", atual: this.tipoDoTrecho(sa), alvo: { trecho: sa } }; }
var ua = b(qa.pecas).filter(function (za) { return za.id === ra; })[0];
if (ua && V[ua.peca]) return { cat: "aparelho", atual: this.tipo("aparelho:peca:" + ua.peca), alvo: { peca: ua } };
var va = b(qa.acessorios).filter(function (za) { return za.id === ra; })[0];
if (va) return { cat: "acessorio", atual: this.tipo("acessorio:" + va.famId) || null, alvo: { acessorio: va } };
var wa = ma._ultimaRede, xa = wa ? b(wa.conexoes).filter(function (za) { return za.id === ra; })[0] : null;
if (xa) return { cat: "conexao", atual: this.tipo("conexao:" + xa.tipo + ":" + (xa.material || "")) || N(xa), alvo: { conexao: xa } };
return null;
}
var ya = ma.cfg; if (!ya || (la && la.uid)) return null;
if (ya.ferramenta === "tubo") return { cat: "tubo", atual: this.tipoDoTrecho({ sistema: ya.sistema, material: ya.material, pn: ya.pn }), alvo: { ferramenta: ya } };
if (ya.ferramenta === "peca" && ya.sistema !== "eletrica") return { cat: "aparelho", atual: this.tipo("aparelho:peca:" + ya.peca), alvo: { ferramenta: ya } };
if (ya.ferramenta === "acessorio") return { cat: "acessorio", atual: this.tipo("acessorio:" + ya.famId), alvo: { ferramenta: ya } };
return null;
};
ea.decorar = function (la, ma) {
if (!la || !la.querySelector) return false;
var na = this.contexto(ma); if (!na) return false;
var oa = la.querySelector(".rv-props .rv-doca-corpo"); if (!oa) return false;
var pa = oa.ownerDocument; ga(pa);
var qa = pa.createElement("div"), ra = na.atual, sa = this, ta = !!(ra && ra.foto && w(na.cat));
qa.className = "rv-tsel" + (ta ? " rv-tsel-foto" : ""); qa.tabIndex = 0; qa.setAttribute("role", "button"); qa.setAttribute("data-rv-tsel", na.cat);
qa.setAttribute("aria-label", "Seletor de tipo: " + p[na.cat] + (ra ? ", " + ra.nome : ""));
qa.title = "Trocar o tipo (" + p[na.cat] + ")";
qa.innerHTML = '<div class="rv-tsel-mini">' + (ra && ra.icone && !ta ? '<img alt="" src="' + k(ra.icone) + '">' : "") + "</div>" +
'<div class="rv-tsel-tx">' + k(p[na.cat]) + "<b>" + k(ra ? ra.nome : (z[na.cat] ? "Escolha o tipo" : "(tipo sem correspondência no catálogo)")) + "</b></div><span class=\"rv-tsel-seta\">▲</span>";
if (ta) qa.firstChild.appendChild(a.RetratoPeca.quadro(pa, { famId: ra.famId, tipoId: ra.tipoId, categoria: ra.foto, reserva: ra.icone, alt: ra.nome }));
qa.onclick = function () { sa.abrirLista(qa, na); };
qa.onkeydown = function (va) { if (va.key === "Enter" || va.key === " " || va.key === "ArrowDown") { va.preventDefault(); sa.abrirLista(qa, na); } };
var ua = oa.querySelector(".rv-tsel") || oa.querySelector(".rv-tipo");
if (ua && ua.parentNode) ua.parentNode.replaceChild(qa, ua); else oa.insertBefore(qa, oa.firstChild);
this._ctx = na;
return true;
};
ea.fecharLista = function () { var la = this._lista; this._lista = null; if (this._vitrine) { this._vitrine.parar(); this._vitrine = null; } if (la && la.parentNode) la.parentNode.removeChild(la); if (this._fora) { try { document.removeEventListener("mousedown", this._fora, true); } catch (ma) {} this._fora = null; } };
ea.abrirLista = function (la, ma) {
this.fecharLista(); this.esquecerFonte();
ma = ma || this._ctx || { cat: "tubo" };
var na = (la && la.ownerDocument) || document, oa = this; ga(na);
var pa = la && la.getBoundingClientRect ? la.getBoundingClientRect() : { left: 60, bottom: 120, width: 320 };
var qa = !!w(ma.cat), ra = a.RetratoPeca, sa = !!s[ma.cat] || qa;
var ta = qa && typeof w(ma.cat).modelos === "function" ? w(ma.cat) : null, ua = null;
var va = na.createElement("div"); va.className = "rv-tlist" + (sa ? " rv-tlist-gal" : "") + (qa ? " rv-tlist-foto" : ""); va.setAttribute("role", "dialog"); va.setAttribute("aria-label", p[ma.cat]);
var wa = na.documentElement.clientWidth || 1200, xa = na.documentElement.clientHeight || 800;
var ya = sa ? Math.min(ta ? 740 : 660, wa - 16) : Math.max(300, pa.width || 300), za = Math.min(sa ? 700 : 560, xa - pa.bottom - 12);
var Aa = sa ? Math.max(8, Math.min(pa.left, wa - ya - 8)) : pa.left, Ba = pa.bottom;
if (qa) {
var Ca = la && la.closest ? la.closest(".rv-doca") : null, Da = Ca ? Ca.getBoundingClientRect().top : (pa.top || 60);
Ba = Math.max(8, Math.min(Da, xa - 490)); za = Math.min(720, xa - Ba - 10);
Aa = pa.right + 8 + ya <= wa - 8 ? pa.right + 8 : (pa.left - ya - 8 >= 8 ? pa.left - ya - 8 : Math.max(8, wa - ya - 8));
}
if (ma.cat === "porta") va.style.setProperty("--tf-larg", "128px");
va.style.left = Math.round(Aa) + "px"; va.style.top = Math.round(Ba) + "px"; va.style.width = ya + "px"; va.style.height = Math.max(sa ? 360 : 260, za) + "px";
var Ea = z[ma.cat] && b(z[ma.cat].abas).length ? z[ma.cat].abas : null, Fa = "todos";
var Ga = ma.cat === "tubo" || z[ma.cat] ? null : O(), Ha = Ga ? Ga.memorialDoProjeto() : false, Ia = Ga ? oa.filtroAtual() : null;
va.innerHTML = '<div class="rv-tlist-busca"><span aria-hidden="true">⌕</span><input type="search" placeholder="Pesquisar" aria-label="Pesquisar tipo"></div>' + (Ga ? '<div class="rv-tlist-fil"></div>' : "") + (Ea ? '<div class="rv-tlist-abas" role="tablist"></div>' : "") +
'<div class="rv-tlist-itens" role="listbox"></div><div class="rv-tlist-rec"></div>';
var Ja = va.querySelector("input"), Ka = va.querySelector(".rv-tlist-itens"), La = va.querySelector(".rv-tlist-rec"), Ma = va.querySelector(".rv-tlist-fil"), Na = -1, Oa = [];
var Pa = 300;
function Qa() { if (Ma && Ga) Ma.innerHTML = Ga.htmlControles(Ia, Ga.contagens(oa.catalogo(ma.cat), Ia), Ha); }
function Ra() {
Oa = oa.pesquisar(ma.cat, Ja.value, Ia);
if (ma.so) Oa = Oa.filter(ma.so);
if (Ea && Fa !== "todos") Oa = Oa.filter(function (ob) { return ob.grupoId === Fa; });
if (sa) {
var fb = {}, gb = {}, hb = 0; Oa.forEach(function (ob, pb) { fb[ob.id] = pb; ob._gl = x(ma.cat, ob); if (gb[ob._gl] == null) gb[ob._gl] = hb++; });
Oa = Oa.slice().sort(function (ob, pb) { return (qa ? gb[ob._gl] - gb[pb._gl] : y(ma.cat, ob._gl, ob) - y(ma.cat, pb._gl, pb)) || (fb[ob.id] - fb[pb.id]); });
}
if (ta && Oa.length) { Wa(ta.modelos(Oa, ma.atual)); return; }
var ib = {}, jb = Oa.filter(function (ob) { var pb = sa ? ob._gl : (ob.grupo || ob.origemFam || "x"); ib[pb] = (ib[pb] || 0) + 1; return ib[pb] <= Pa; });
var kb = null;
if (sa && jb.length) {
var lb = {}; Oa.forEach(function (ob) { lb[ob._gl] = (lb[ob._gl] || 0) + 1; });
var mb = "", nb = null;
jb.forEach(function (ob, pb) {
if (ob._gl !== nb) { if (nb !== null) mb += "</div>"; mb += Sa(ob._gl, lb[ob._gl]) + '<div class="rv-tgrade">'; nb = ob._gl; }
mb += Va(ob, pb, ob._gl);
});
Ka.innerHTML = mb + "</div>" + (Oa.length > jb.length ? '<div style="padding:8px;opacity:.7">Mostrando ' + jb.length + " de " + Oa.length + ": refine a pesquisa ou escolha a origem.</div>" : "");
Oa = jb; if (qa) Ya(); else _a(); return;
}
Ka.innerHTML = jb.map(function (ob, pb) {
var qb = ob.grupo ? ob.grupo + (ob.sub ? " · " + ob.sub : "") : null, rb = ""; if (qb && qb !== kb) rb = '<div class="rv-tlist-grupo" role="presentation">' + k(qb) + "</div>"; kb = qb;
return rb + '<div class="rv-tlist-it' + (ma.atual && ma.atual.id === ob.id ? " atual" : "") + (pb === Na ? " foco" : "") + '" role="option" data-tid="' + k(ob.id) + '"' +
(ob.indisponivel ? ' aria-disabled="true" title="' + k(ob.indisponivel) + '"' : "") + ">" +
(ob.icone ? '<img alt="" loading="lazy" src="' + k(ob.icone) + '"' + (ob.miniatura ? ' data-mini="' + k(ob.id) + '"' : "") + ">" : '<span class="sem"></span>') + "<span>" + k(ob.nome) + "</span>" + (Ga ? Ga.htmlSelos(ob) : "") + "</div>";
}).join("") + (Oa.length > jb.length ? '<div style="padding:8px;opacity:.7">Mostrando ' + jb.length + " de " + Oa.length + ": refine a pesquisa ou escolha a origem.</div>" : "") ||
'<div style="padding:8px;opacity:.7">Nenhum tipo' + (Ja.value ? ' com "' + k(Ja.value) + '"' : "") + (Ia && (Ia.soCalculo || Ia.origem !== "todas") ? " neste filtro" : "") + ".</div>";
Oa = jb;
_a();
}
function Sa(fb, gb) { return '<div class="rv-tlist-grupo" role="presentation">' + k(fb) + ' <span class="rv-tn">' + gb + "</span></div>"; }
function Ta(fb, gb) { return (ma.atual && ma.atual.id === fb.id ? " atual" : "") + (gb === Na ? " foco" : ""); }
function Ua(fb) {
var gb = qa && fb.foto ? ra.medida("cartao", fb.foto) : null;
return gb ? '<div class="rv-tcard-img rv-tcard-foto" style="--tf:' + (gb.w / gb.h).toFixed(4) + '"><img alt="" data-foto="' + k(fb.id) + '"></div>' :
'<div class="rv-tcard-img">' + (fb.icone ? '<img alt="" loading="lazy" src="' + k(fb.icone) + '"' + (fb.miniatura ? ' data-mini="' + k(fb.id) + '"' : "") + ">" : '<span class="sem"></span>') + "</div>";
}
function Va(fb, gb, hb) {
var ib = c(fb.nome).replace(/^(LOU|ESG|AF|AQ|EQ|INC|CLIM)_/, ""), jb = ib.indexOf(" : "), kb = "";
if (jb > 0) { kb = ib.slice(0, jb); ib = ib.slice(jb + 3).split(" — ")[0]; }
if (kb === hb) kb = "";
return '<div class="rv-tlist-it rv-tcard' + Ta(fb, gb) + '" role="option" data-tid="' + k(fb.id) + '" title="' + k(fb.indisponivel || fb.nome) + '"' + (fb.indisponivel ? ' aria-disabled="true"' : "") + ">" + Ua(fb) +
'<div class="rv-tcard-nome">' + k(ib) + "</div>" + (kb ? '<div class="rv-tcard-fam">' + k(kb) + "</div>" : "") + (Ga ? '<div class="rv-tcard-selos">' + Ga.htmlSelos(fb) + "</div>" : "") + "</div>";
}
function Wa(fb) {
var gb = {}, hb = ta.dica && !Ja.value ? '<p class="rv-tdica">' + k(ta.dica) + "</p>" : "", ib = null, jb = null; Oa = [];
fb.forEach(function (kb) { gb[kb.grupo] = (gb[kb.grupo] || 0) + 1; });
fb.forEach(function (kb) {
var lb = kb.jeito === "linha", mb = kb.usual;
if (kb.grupo !== ib || lb !== jb) {
hb += (ib === null ? "" : "</div>") + (kb.grupo !== ib ? Sa(kb.grupo, gb[kb.grupo]) : "") + (lb ? '<div class="rv-tlinhas">' : '<div class="rv-tgrade">');
ib = kb.grupo; jb = lb;
}
if (kb.jeito === "modelo") {
hb += '<div class="rv-tcard rv-tmod' + (kb.tipos.some(function (nb) { return ma.atual && ma.atual.id === nb.t.id; }) ? " atual" : "") + '" role="group" aria-label="' + k(kb.nome) + '" data-tid="' + k(mb.id) + '" title="' + k(mb.nome) + '">' + Ua(mb) +
'<div class="rv-tcard-nome">' + k(kb.nome) + "</div>" + (kb.sub ? '<div class="rv-tcard-fam">' + k(kb.sub) + "</div>" : "") + '<div class="rv-ttams">' +
kb.tipos.map(function (nb) {
Oa.push(nb.t);
return '<div class="rv-tlist-it rv-ttam' + (nb.t === mb ? " usual" : "") + Ta(nb.t, Oa.length - 1) + '" role="option" data-tid="' + k(nb.t.id) + '" title="' + k(nb.t.nome) + '">' + k(nb.rotulo) + "</div>";
}).join("") + "</div></div>";
return;
}
Oa.push(mb);
hb += lb ? '<div class="rv-tlist-it rv-tlinha' + Ta(mb, Oa.length - 1) + '" role="option" data-tid="' + k(mb.id) + '" title="' + k(mb.nome) + '">' + k(c(mb.nome).indexOf(kb.grupo + " : ") === 0 ? mb.nome.slice(kb.grupo.length + 3) : mb.nome) + "</div>" : Va(mb, Oa.length - 1, kb.grupo);
});
ua = fb[0].usual; Ka.innerHTML = hb + "</div>"; Ya();
}
function Xa(fb) {
var gb = Ka.querySelectorAll(".rv-tlist-it"), hb = Ka.querySelector(".rv-tlist-it.foco"); Na = fb;
if (hb) hb.classList.remove("foco");
if (gb[fb]) { gb[fb].classList.add("foco"); if (gb[fb].scrollIntoView) gb[fb].scrollIntoView({ block: "nearest" }); }
}
function Ya() {
if (oa._vitrine) oa._vitrine.parar();
var fb = {}; Oa.forEach(function (gb) { fb[gb.id] = gb; });
oa._vitrine = ra.vitrine(Ka, { itens: Ka.querySelectorAll("img[data-foto]"),
foto: function (gb, hb) { var ib = fb[gb.getAttribute("data-foto")], jb = ra.medida("cartao", ib.foto); return ra.pedir(ib.famId, ib.tipoId, jb, hb); },
por: function (gb, hb) {
if (hb) { gb.src = hb; return; }
var ib = fb[gb.getAttribute("data-foto")], jb = ""; try { jb = ib.miniatura ? ib.miniatura() : ""; } catch (kb) {}
gb.src = jb || ib.icone || ""; if (gb.parentNode) gb.parentNode.className += " so-icone";
} });
}
var Za = null;
function _a() {
if (Za) { clearTimeout(Za); Za = null; }
var fb = Oa.filter(function (gb) { return gb.miniatura && !gb._miniFeita; });
(function gb() {
if (!oa._lista) return;
fb.splice(0, 4).forEach(function (hb) {
hb._miniFeita = true;
try { var ib = hb.miniatura(); if (ib) { var jb = Ka.querySelector('img[data-mini="' + hb.id.replace(/"/g, "") + '"]'); if (jb) jb.src = ib; } } catch (kb) {}
});
if (fb.length) Za = setTimeout(gb, 16);
})();
}
if (Ma) {
Ma.addEventListener("click", function (fb) {
var gb = fb.target.closest ? fb.target.closest("[data-fil-origem]") : null; if (!gb) return;
Ia = oa.definirFiltro({ origem: gb.getAttribute("data-fil-origem") }); Na = -1; Qa(); Ra();
});
Ma.addEventListener("change", function (fb) {
if (!fb.target || !fb.target.hasAttribute || !fb.target.hasAttribute("data-fil-calc")) return;
Ia = oa.definirFiltro({ soCalculo: !!fb.target.checked }); Na = -1; Qa(); Ra();
});
Qa();
}
var $a = va.querySelector(".rv-tlist-abas");
function ab() {
if (!$a) return;
$a.innerHTML = [{ id: "todos", rotulo: "Todos" }].concat(Ea).map(function (fb) { return '<button type="button" role="tab" data-aba="' + k(fb.id) + '"' + (fb.id === Fa ? ' class="ativa" aria-selected="true"' : "") + ">" + k(fb.rotulo) + "</button>"; }).join("");
}
if ($a) {
$a.addEventListener("click", function (fb) { var gb = fb.target.closest ? fb.target.closest("[data-aba]") : null; if (!gb) return;
fb.stopPropagation();
Fa = gb.getAttribute("data-aba"); Na = -1; ab(); Ra(); });
ab();
}
var bb = this.recentes(ma.cat);
La.innerHTML = "<h4>Tipos mais recentemente utilizados</h4>" + (bb.length ? bb.map(function (fb) { return '<div data-tid="' + k(fb.id) + '">' + k(p[ma.cat]) + " : " + k(fb.nome) + "</div>"; }).join("") : '<div style="opacity:.6;cursor:default">(nenhum ainda)</div>');
if (qa && !bb.length) La.style.display = "none";
function cb(fb) { var gb = oa.tipo(fb); if (!gb) return; if (gb.indisponivel) { m(gb.nome + ": " + gb.indisponivel); n(gb.indisponivel, "aviso"); return; } oa.fecharLista(); if (ma.escolher) { oa.usar(gb); ma.escolher(gb); return; } oa.aplicar(gb, ma); }
va.addEventListener("click", function (fb) { var gb = fb.target.closest ? fb.target.closest("[data-tid]") : null; if (gb) cb(gb.getAttribute("data-tid")); });
Ja.addEventListener("input", function () { Na = -1; Ra(); });
Ja.addEventListener("keydown", function (fb) {
if (fb.key === "Escape") { fb.preventDefault(); oa.fecharLista(); try { la.focus(); } catch (hb) {} return; }
if (fb.key === "ArrowDown" || fb.key === "ArrowUp") { fb.preventDefault(); Xa(Math.max(0, Math.min(Oa.length - 1, Na + (fb.key === "ArrowDown" ? 1 : -1)))); return; }
if (fb.key === "Enter") { fb.preventDefault(); var gb = Na >= 0 ? Oa[Na] : (ta && Oa.length ? ua : Oa[0]); if (gb) cb(gb.id); }
});
Ra();
var db = la && la.closest ? la.closest(".bim-revit") : null;
(db || na.body).appendChild(va); this._lista = va;
this._fora = function (fb) { if (oa._lista && !oa._lista.contains(fb.target) && !(la && la.contains && la.contains(fb.target))) oa.fecharLista(); };
na.addEventListener("mousedown", this._fora, true);
try { Ja.focus(); } catch (fb) {}
var eb = Ka.querySelector(".atual"); if (eb && eb.scrollIntoView) eb.scrollIntoView({ block: "nearest" });
return va;
};
ea.aplicar = function (la, ma) {
if (la && z[la.cat]) { this.usar(la); return !!z[la.cat].aplicar(la, ma || {}); }
var na = ha(), oa = f(), pa = ia(); if (!la || !na || !oa) return false;
ma = ma || {}; var qa = ma.alvo || {};
this.usar(la);
if (la.cat === "tubo") {
if (qa.trecho) {
if (oa.trocarTipo) { try { var ra = oa.trocarTipo(ja(), pa && pa.familiaAvaliar, [qa.trecho.id], { material: la.material, pn: la.pn, sistema: la.sistema }); if (ra && ra.ok && pa.instOp) { ra.ops.forEach(function (va) { pa.instOp(va); }); this._depois(la); return true; } } catch (va) {} }
var sa = this.opTrocarTubo(qa.trecho, la); if (!sa.ok) { n(sa.erro, "aviso"); return false; }
if (pa && pa.instOp) pa.instOp(sa.op);
m("Tipo: " + la.nome + (sa.avisos.length ? " — " + sa.avisos.join("; ") : "") + ". As conexões seguem o material do tubo.");
this._depois(la); return true;
}
if (!na.cfg || na.cfg.ferramenta !== "tubo") na.armar("tubo", { sistema: la.sistema });
if (na.cfg.sistema !== la.sistema) na.mudarCfg("i:sistema", la.sistema);
na.mudarCfg("i:material", la.material); if (la.pn) na.mudarCfg("i:pn", la.pn);
na.pintarProps(); m("Tubo: " + la.nome + " — clique o início e os pontos seguintes."); return true;
}
if (la.cat === "conexao" && la.famId && la.origem === "familia") { na.colocarFamilia(la.famId, la.tipoId); return true; }
if (la.cat === "conexao") {
var ta = qa.conexao, ua = ta ? b(ta.ramos || ta.trechos) : [];
if (ta && ua.length && pa && pa.instOp) {
ua.forEach(function (va) { var wa = ja(), xa = b(wa && wa.instalacoes && wa.instalacoes.trechos).filter(function (za) { return za.id === va; })[0]; if (!xa) return; var ya = oa.SISTEMAS[xa.sistema]; if (ya && ya.materiais.indexOf(la.material) >= 0) pa.instOp({ op: "instAlterar", id: va, material: la.material }); });
m("Conexão: " + la.nome + " — os tubos dela passam para o mesmo material (a conexão segue o tubo)."); this._depois(la); return true;
}
m("As conexões saem sozinhas pela geometria e seguem o MATERIAL do tubo: escolha o tipo do tubo (" + (this.atalhoDe("tubo") || "PI") + ")."); return false;
}
if (la.origem === "peca") {
if (qa.peca && pa && pa.instOp) { pa.instOp({ op: "instAlterar", id: qa.peca.id, peca: la.peca }); this._depois(la); return true; }
na.armar("peca", { sistema: la.sistema, peca: la.peca }); return true;
}
if (la.origem === "eixo") { na.armar("acessorio", { famId: la.famId, tipoId: "" }); return true; }
if (la.famId) { na.colocarFamilia(la.famId, la.tipoId); return true; }
return false;
};
ea._depois = function (la) { var ma = this; try { var na = ha(); setTimeout(function () { try { if (a.BimShell && na && na.props && ma._ctx && ma._ctx.alvo) { var oa = (ma._ctx.alvo.trecho || ma._ctx.alvo.peca || {}).id; if (oa) a.BimShell.pintarProps(na.props("edit:" + oa)); } } catch (pa) {} }, 60); } catch (oa) {} };
ea.executar = function (la) {
var ma = ha(), na = a.BimShell, oa = this;
if (!ma || !ma.ativo || !ma.ativo()) return false;
if (la === "tubo") return ma.armar("tubo");
if (la === "componentes") { var pa = a.HidComponentesUI; return !!(pa && pa.abrir(ma._G)); }
if (la === "conexao") { ma.comando("conexao", null, ma._G); return true; }
if (la === "acessorio") return ma.armar("acessorio", { famId: (ma._p12 && ma._p12.acFam) || "ra-registro-gaveta", tipoId: "" });
if (la === "aparelho") return ma.comando("aparelho", null, ma._G);
if (la === "caixa-sifonada") return ma.armar("peca", { sistema: "esgoto", peca: "caixa_sifonada" });
if (la === "equipamento") {
var qa = document.querySelector(".rv-props .rv-doca-corpo") || document.body;
this.abrirLista(qa, { cat: "equipamento", atual: null, alvo: {} }); return true;
}
if (la === "deslocamento" || la === "inclinacao") {
var ra = document.querySelector('.rv-props [data-rv-p="i:' + (la === "deslocamento" ? "cota" : "inclinacao") + '"]');
if (ra) { ra.focus(); try { ra.select(); } catch (ta) {} return true; }
m((la === "deslocamento" ? "Deslocamento" : "Inclinação") + ": arme o Tubo (" + (oa.atalhoDe("tubo") || "PI") + ") — o campo fica em Propriedades."); return false;
}
if (la === "visibilidade") { if (na && na.executar) { try { if (document.querySelector(".bim-tela[data-ativa=\"1\"] .d2-vista-tela")) return na.executar("vg-vista") !== false; } catch (ta) {} return na.executar("visibilidade") !== false; } return false; }
if (la === "linha-fina") { var sa = document.body.classList.toggle("bim-linha-fina"); ga(document); m(sa ? "Linha fina: todas as penas na espessura mínima." : "Linha fina desligada: penas da vista."); return true; }
if (la === "rotulo") return !!(na && na.executar && na.executar("identificar-categoria") !== false);
return false;
};
ea.instalar = function (la) {
la = la || (typeof document !== "undefined" ? document : null); if (!la || this._instalado) return false;
this._instalado = true; var ma = this, na = "", oa = 0;
la.addEventListener("keydown", function (pa) {
if (pa.ctrlKey || pa.metaKey || pa.altKey || pa.repeat) return;
var qa = pa.target, ra = qa && qa.tagName ? qa.tagName.toLowerCase() : "";
if (ra === "input" || ra === "textarea" || ra === "select" || (qa && qa.isContentEditable)) return;
if (la.getElementById("modal-bg")) return;
var sa = ha(); if (!sa || !sa.ativo || !sa.ativo() || !la.querySelector(".bim-revit")) return;
var ta = Date.now(); if (ta - oa > 1200) na = ""; oa = ta;
var ua = ma.resolverTecla(na, pa.key); na = ua.buffer;
if (ua.acao) { pa.preventDefault(); pa.stopPropagation(); ma.cancelarTeclaUnica(); ma.executar(ua.acao); }
}, true);
return true;
};
ea.cancelarTeclaUnica = function () { try { if (a.__bimTeclaUnica) { clearTimeout(a.__bimTeclaUnica); a.__bimTeclaUnica = null; } } catch (la) {} };
ea.marcarFita = function (la) {
if (!la || !la.querySelectorAll) return 0; var ma = 0, na = this;
Object.keys($).forEach(function (oa) {
var pa = na.atalhoDe(oa); if (!pa) return;
Array.prototype.forEach.call(la.querySelectorAll('[data-rv-cmd="' + $[oa] + '"]'), function (qa) { if (qa.title.indexOf("(atalho ") < 0) { qa.title = (qa.title ? qa.title + " " : "") + "(atalho " + pa + ")"; ma++; } });
});
return ma;
};
ea.abrirAtalhos = function () {
var la = a.UI; if (!la || !la.modal) return false;
var ma = this.atalhos(), na = this, oa = {}; Object.keys(ma).forEach(function (ra) { oa[ma[ra]] = ra; });
var pa = '<p class="muted" style="margin:0 0 8px">Duas letras digitadas em sequência com a vista focada. Guardados para este usuário. Os do editor (MV, CO, CS, SL, RE…) não podem se repetir.</p>' +
'<table class="tbl" style="width:100%"><thead><tr><th>Comando</th><th style="width:90px">Atalho</th></tr></thead><tbody>' +
Object.keys(_).map(function (ra) { return "<tr><td>" + k(_[ra]) + '</td><td><input data-at-acao="' + ra + '" maxlength="2" value="' + k(oa[ra] || "") + '" style="width:60px;text-transform:uppercase"></td></tr>'; }).join("") +
aa.map(function (ra) { return "<tr><td>" + k(ra[1]) + "</td><td>" + ra[0] + "</td></tr>"; }).join("") +
'</tbody></table><p data-at-erro style="color:#c62828;margin:8px 0 0"></p>';
function qa() { try { la.fecharModal(); } catch (ra) {} }
la.modal("Atalhos de instalações", pa, [
{ texto: "Salvar", classe: "primary", onClick: function () {
var ra = {}; Array.prototype.forEach.call(document.querySelectorAll("[data-at-acao]"), function (ua) { var va = String(ua.value || "").toUpperCase().trim(); if (va) ra[va] = ua.getAttribute("data-at-acao"); });
var sa = na.salvarAtalhos(ra); if (!sa.ok) { var ta = document.querySelector("[data-at-erro]"); if (ta) ta.textContent = sa.erros.join(" · "); return false; }
n("Atalhos de instalações salvos.", "ok"); try { if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (ua) {} qa(); return true; } },
{ texto: "Restaurar padrão", classe: "ghost", onClick: function () { na.restaurarAtalhos(); n("Atalhos de instalações restaurados.", "ok"); qa(); } },
{ texto: "Fechar", classe: "ghost", onClick: qa }
]);
return true;
};
function ka() {
var la = a.BimShell, ma = a.BimPropsUI; if (!la || !ma || !ma.render || ma.__tiposLigado) return;
var na = ma.render; ma.__tiposLigado = true;
ma.render = function () { var oa = na.apply(this, arguments); try { if (la._estado && la._estado.props && la._estado.props.bp1) ea.decorar(la._raiz, la._estado.props); } catch (pa) {} return oa; };
}
ea.ligar = function () {
var la = a.BimShell; if (!la || la.__tiposLigado) return !!(la && la.__tiposLigado);
var ma = la.pintarProps, na = la.pintarFita, oa = this;
la.pintarProps = function (pa) { ka(); var qa = ma.apply(this, arguments); try { oa.decorar(this._raiz, this._estado && this._estado.props); } catch (ra) {} return qa; };
if (na) la.pintarFita = function () { var pa = na.apply(this, arguments); try { oa.marcarFita(this._raiz); } catch (qa) {} return pa; };
ka();
la.__tiposLigado = true; this.instalar(); return true;
};
if (typeof module !== "undefined" && module.exports) module.exports = ea;
a.BimInstTipos = ea;
if (typeof window !== "undefined") { try { ea.ligar(); } catch (la) {} }
})(typeof window !== "undefined" ? window : globalThis);
