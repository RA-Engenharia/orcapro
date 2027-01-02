/*RA:0b32e04c58bc0ee466f816c3763807c1:b4cff44a9199b9ea6b89e4b65d4826df*/
(function (a) {
"use strict";
function b(oa) { return Array.isArray(oa) ? oa : []; }
function c(oa) { return oa == null ? "" : String(oa); }
function d(oa, pa) {
if (a[oa]) return a[oa];
if (typeof require === "function") { try { return require(pa); } catch (qa) { } }
return null;
}
function e(oa) { oa = c(oa); return (oa.normalize ? oa.normalize("NFD").replace(/[̀-ͯ]/g, "") : oa).toLowerCase(); }
function f() { return d("BimInst", "./biminst.js"); }
function g() { return d("HidPortas", "./biminstportas.js"); }
function h() { return d("HidGeoDados", "./biminstgeodados.js"); }
function i() { return d("BimInstTipos", "./biminsttipos.js"); }
var j = ["Tubos", "Conexões", "Registros e válvulas", "Louças e metais", "Ralos e caixas", "Reservatórios e tanques",
"Equipamentos", "Incêndio", "Climatização", "Piscina", "Escritório", "Templates"];
var k = "img/hid-pecas/";
var l = {
joelho90: ["cotovelo"], joelho45: ["cotovelo"], curva90: ["cotovelo"], curva45: ["cotovelo"],
te: ["tee"], juncao: ["derivacao", "junção simples"], juncao_reducao: ["derivacao"], juncao_dupla: ["derivacao"], juncao_invertida: ["derivacao"],
luva: ["emenda"], luva_correr: ["emenda"], uniao: ["desmontavel"], uniao_mista: ["desmontavel"],
uniao_flangeada: ["flange"], adaptador_caixa: ["flange", "caixa dagua", "reservatorio"], adaptador: ["niple", "soldavel rosca"], luva_bucha: ["azul", "ponto de agua", "rosca femea"],
cap: ["tampao"], plug: ["tampao"], reducao: ["redutor"], bucha: ["redutor"], bucha_longa: ["redutor"], luva_reducao: ["redutor"],
terminal_ventilacao: ["respiro", "chapeu"], te_inspecao: ["visita", "limpeza"], curva_pe_coluna: ["pe de coluna"], cruzeta: ["quatro vias"]
};
function m(oa) {
var pa = e(oa), qa = [];
if (/bucha de lat/.test(pa)) qa.push("azul", "bucha azul", "ponto de agua");
if (/sifon/.test(pa)) qa.push("sifao");
if (/caixa d.?agua|reservatorio|cisterna/.test(pa)) qa.push("boia", "caixa dagua");
if (/flang/.test(pa)) qa.push("flange");
return qa;
}
function n(oa) { var pa = /\d+(\.\d+)?/.exec(c(oa)); return pa ? Number(pa[0]) : 0; }
function o(oa) { return oa.slice().sort(function (pa, qa) { return n(pa) - n(qa) || (pa < qa ? -1 : pa > qa ? 1 : 0); }); }
function p(oa) { return oa.filter(function (pa, qa, ra) { return pa !== "" && ra.indexOf(pa) === qa; }); }
function q(oa) {
var pa = e(oa);
if (/amanco|wavin/.test(pa)) return "Amanco Wavin";
if (/tigre/.test(pa)) return "Tigre";
if (/krona/.test(pa)) return "Krona";
if (/deca/.test(pa)) return "Deca";
return "";
}
function r(oa) {
var pa = f(); if (!pa) return [];
return Object.keys(pa.SISTEMAS).filter(function (qa) { return b(pa.SISTEMAS[qa].materiais).indexOf(oa) >= 0; });
}
function s(oa, pa) {
var qa = d("HidGaleria", "./hidgaleria.js"); pa.nome = pa.nome || oa.nome; pa.grupo = oa.grupo; pa.materialNome = oa.materialNome; oa.galeria = pa; oa.foto = null;
if (!qa) return oa;
var ra = qa.foto(pa); if (ra) { oa.foto = ra; oa.iconeModelo = oa.icone; oa.icone = ra.src; }
oa.curto = qa.nomeCurto(pa); oa.bitolas = qa.bitolas(oa.dns);
return oa;
}
var t = { "Tubos": "tubo", "Conexões": "conexao", "Registros e válvulas": "acessorio", "Louças e metais": "aparelho", "Ralos e caixas": "aparelho", "Reservatórios e tanques": "aparelho", "Equipamentos": "aparelho" };
function u(oa) {
var pa = { id: "", nome: "", grupo: "", sistemas: [], material: "", materialNome: "", dns: [], fabricante: "", fonte: "", portas: [],
selos: [], comCota: false, icone: "", sinonimos: [], acao: null, origem: "RA", descricao: "" };
Object.keys(oa).forEach(function (qa) { pa[qa] = oa[qa]; });
pa.sinonimos = p(b(pa.sinonimos).concat(m(pa.nome)));
return pa;
}
function v() {
var oa = f(), pa = i(), qa = [];
if (!oa || !pa) return qa;
b(pa.TUBOS).forEach(function (ra) {
var sa = oa.MATERIAIS[ra.material], ta = oa.SISTEMAS[ra.sistema], ua = [];
var va = !!(sa && ta && b(ta.materiais).indexOf(ra.material) >= 0);
if (!va) ua.push("indisponível: " + (ra.semMaterial || ("material " + ra.material + " fora do sistema " + ra.sistema)));
if (ra.pn && sa && b(sa.pns).indexOf(ra.pn) < 0) ua.push("a conferir: série PN" + ra.pn + " fora das séries do material");
qa.push(s(u({ id: "tubo:" + ra.id, nome: ra.nome, grupo: "Tubos", sistemas: [ra.sistema], material: ra.material, materialNome: sa ? sa.nome : ra.material,
dns: sa ? b(sa.dns).map(String) : [], fonte: sa && sa.norma ? sa.norma : "", selos: ua, comCota: va,
icone: k + "tubo-" + ra.material.replace(/_/g, "-") + "-256.webp", sinonimos: ["tubulacao", "cano"],
acao: { tipo: "armarTubo", sistema: ra.sistema, material: ra.material, pn: ra.pn || "", tuboId: ra.id, disponivel: va } }), { cat: "tubo", sistema: ra.sistema, sistemaNome: ta ? ta.nome : "", material: ra.material, tipo: "tubo" }));
});
return qa;
}
function w() {
var oa = f(), pa = g(), qa = h(), ra = [];
if (!oa || !pa) return ra;
var sa = ["pvc_soldavel", "pvc_esgoto", "pvc_serie_r"];
if (qa) [qa.conexoes, qa.conexoesBrutas].forEach(function (va) { Object.keys(va || {}).forEach(function (wa) { if (sa.indexOf(wa) < 0) sa.push(wa); }); });
var ta = d("HidPecas", "./hidpecas.js"), ua = {};
try { b(ta && ta.todas ? ta.todas() : []).forEach(function (va) { if (va.classe === "conexao" && va.icone) ua[va.tipo + "|" + va.material] = va.icone; }); } catch (va) {}
pa.tipos().forEach(function (va) {
var wa = false;
sa.forEach(function (xa) {
var ya = qa && qa.conexoes && qa.conexoes[xa] && qa.conexoes[xa][va] ? Object.keys(qa.conexoes[xa][va]) : [];
var za = qa && qa.conexoesBrutas && qa.conexoesBrutas[xa] && qa.conexoesBrutas[xa][va] ? Object.keys(qa.conexoesBrutas[xa][va]) : [];
var Aa = qa ? b(qa.semCota).filter(function (Ia) { return Ia.material === xa && Ia.tipo === va; }) : [];
var Ba = o(p(ya.concat(za, Aa.map(function (Ia) { return c(Ia.dn); }))));
if (!Ba.length) return;
wa = true;
var Ca = ya.length ? qa.conexoes[xa][va][ya[0]] : (za.length ? qa.conexoesBrutas[xa][va][za[0]] : Aa[0]);
var Da = Ca && Ca.f && qa.fontes && qa.fontes[Ca.f] ? qa.fontes[Ca.f] : "", Ea = Ca && Ca.pag ? Ca.pag : null;
var Fa = [];
if (!ya.length) Fa.push("sem cota de catálogo");
if (!ya.length && za.length && qa.conexoesBrutas[xa][va][za[0]].interpretacao) Fa.push("a conferir: letras brutas da ficha");
var Ga = oa.MATERIAIS[xa], Ha = oa.nomeConexao(va, xa) + " — " + (Ga ? Ga.nome : xa);
ra.push(s(u({ id: "conexao:" + va + ":" + xa, nome: Ha, grupo: "Conexões", sistemas: r(xa), material: xa, materialNome: Ga ? Ga.nome : xa,
dns: Ba, fabricante: q(Da), fonte: Da ? Da + (Ea ? ", p. " + Ea : "") : "", portas: pa.portasDe(va, xa, Ba[0]),
selos: Fa, comCota: ya.length > 0, icone: ua[va + "|" + xa] ? k + ua[va + "|" + xa] + "-256.webp" : "",
sinonimos: l[va] || [], descricao: "DN de exemplo das portas: " + Ba[0],
acao: { tipo: "conexaoManual", conexao: va, material: xa } }), { cat: "conexao", material: xa, tipo: va }));
});
if (!wa) {
ra.push(s(u({ id: "conexao:" + va + ":", nome: oa.nomeConexao(va, "") + " — sem catálogo", grupo: "Conexões", portas: pa.portasDe(va, "", ""),
selos: ["sem peça no catálogo dos fabricantes", "sem cota de catálogo"], comCota: false, sinonimos: l[va] || [],
acao: { tipo: "conexaoManual", conexao: va, material: "" } }), { cat: "conexao", material: "", tipo: va }));
}
});
return ra;
}
var x = { registro_gaveta: ["gaveta"], registro_esfera: ["bola"], registro_pressao: ["chuveiro", "pressao"], valvula_retencao: ["retencao", "pe de crivo"] };
function y() {
var oa = f(), pa = [];
if (!oa) return pa;
Object.keys(oa.ACESSORIOS).forEach(function (qa) {
var ra = oa.ACESSORIOS[qa];
Object.keys(ra.variantes).forEach(function (sa) {
var ta = ra.variantes[sa], ua = ta.rosca ? "rosca" : "soldavel";
pa.push(s(u({ id: "acessorio:" + ra.fam + ":" + sa, nome: ra.nome + " — " + ta.rot, grupo: "Registros e válvulas", sistemas: b(ra.sistemas), material: ta.material,
materialNome: ta.material, dns: [], fabricante: "", fonte: "Família RA " + ra.fam + " (entra no eixo do tubo; o DN é o do tubo)", comCota: true,
portas: [{ id: "face1", nome: "Face 1", papel: "entrada", dir: [-1, 0, 0], dn: "= DN do tubo", junta: ua, opcional: false },
{ id: "face2", nome: "Face 2", papel: "saida", dir: [1, 0, 0], dn: "= DN do tubo", junta: ua, opcional: false }],
icone: k + "ac-" + qa.replace(/_/g, "-") + "-256.webp", sinonimos: x[qa] || [],
acao: { tipo: "armarAcessorio", famId: ra.fam, tipoId: sa } }), { cat: "acessorio", tipo: qa, variante: sa }));
});
});
return pa;
}
var z = { ralo_sifonado: "Ralos e caixas", ralo_seco: "Ralos e caixas", caixa_sifonada: "Ralos e caixas", caixa_inspecao: "Ralos e caixas",
terminal_ventilacao: "Ralos e caixas", espera_maquina: "Ralos e caixas", hidrante_abrigo: "Incêndio", extintor: "Incêndio", chuveiro_automatico: "Incêndio", registro_recalque: "Incêndio",
lira_expansao: "Registros e válvulas", purgador: "Registros e válvulas", valvula_bloqueio: "Registros e válvulas", reservatorio_ar: "Equipamentos" };
function A() {
var oa = f(), pa = [];
if (!oa) return pa;
Object.keys(oa.PECAS).forEach(function (qa) {
var ra = oa.PECAS[qa], sa = b(ra.materiais);
pa.push(s(u({ id: "peca:" + qa, nome: ra.nome, grupo: z[qa] || "Equipamentos", sistemas: b(ra.sistemas), material: sa.length ? sa[0] : c(ra.material),
materialNome: sa.length ? sa.join(" / ") : c(ra.material), dns: b(ra.dns).map(String), fonte: "Peça do traçado (BimInst.PECAS)", comCota: true,
icone: k + "pc-" + qa.replace(/_/g, "-") + "-256.webp", sinonimos: qa === "caixa_sifonada" ? ["sifao", "caixa sifonada"] : [],
acao: { tipo: "armarPeca", peca: qa, sistema: b(ra.sistemas)[0] } }), { cat: t[z[qa] || "Equipamentos"] || "", peca: qa }));
});
return pa;
}
function B(oa) {
var pa = c(oa.id), qa = e(oa.nome);
if (/^hid-am-/.test(pa)) return "Ralos e caixas";
if (/^hid-tg-(grelha|tampa-cega|porta-grelha|ralo-|girafacil|antiespuma|anti-infiltracao|luva-fixadores|prolongamento-cs|adaptador-linear)/.test(pa)) return "Ralos e caixas";
if (/^hid-(sn|tg)-/.test(pa)) return "Conexões";
if (/registro|valvula/.test(pa) && !/descarga/.test(pa)) return "Registros e válvulas";
if (/caixa-dagua|cisterna|reservatorio|base-caixa|tanque-ret|tanque-cil|sumidouro|vala/.test(pa) && !/tanque-lavar/.test(pa)) return "Reservatórios e tanques";
if (/hidrante|extintor|sprinkler/.test(pa)) return "Incêndio";
if (/caixa-sifonada|ralo|caixa-gordura|caixa-inspecao|caixa-areia/.test(pa)) return "Ralos e caixas";
if (oa.categoria === "loucas" || /torneira|misturador|chuveiro|ducha|bacia|lavatorio|cuba|pia|tanque-lavar|mictorio|descarga/.test(pa)) return "Louças e metais";
if (/pisc/.test(pa) || /piscina/.test(qa)) return "Piscina";
return "Equipamentos";
}
function C(oa) { return c(oa.junta || ""); }
function D(oa, pa) {
pa = pa || b(oa.tipos)[0]; var qa = pa && pa.valores ? pa.valores : {};
return b(oa.conectores).map(function (ra) {
var sa = ra.dn;
if (typeof sa === "string" && qa[sa] != null) sa = qa[sa];
var ta = ra.dir || {};
return { id: c(ra.id), nome: c(ra.nome), papel: c(ra.papel), sistema: c(ra.sistema), dir: [Number(ta.x) || 0, Number(ta.y) || 0, Number(ta.z) || 0],
dn: sa == null ? "" : sa, junta: C(ra), opcional: !!ra.opcional, aConferir: !!ra.aConferir };
});
}
var E = /DN: o dimensionamento define|DN vindo de regra/i, F = /\((letra [A-Z0-9]+|interpretad[oa] da ficha[^)]*)\)\s*$/i, G = /\(interpretad[oa] da ficha[^)]*\)\s*$/i;
var H = { "hid-caixa-gordura": /^t-tigre-100019323.*-ficha$/, "hid-caixa-inspecao": /^t-tigre-27801056.*-ficha$/ };
var I = { "hid-torneira-boia": /^t-fortlev-/ };
function J(oa) { return b(oa.tipos).filter(function (pa) { return pa && pa.id && !pa.legado && !pa.oculta; }); }
function K(oa) {
var pa = J(oa), qa = H[oa.id], ra;
if (qa) for (ra = 0; ra < pa.length; ra++) if (qa.test(pa[ra].id)) return pa[ra].id;
return pa.length ? pa[0].id : (b(oa.tipos)[0] ? oa.tipos[0].id : "");
}
function L(oa) { var pa = oa.valores || {}; return { id: oa.id, nome: c(oa.nome), fabricante: c(pa.Fabricante), codigo: c(pa.Codigo), aConferir: !!pa.A_conferir }; }
function M(oa, pa, qa, ra) {
var sa = b(oa.tipos), ta = J(oa), ua = K(oa), va;
var wa = ta.filter(function (La) { return La.id === ra; })[0] || sa.filter(function (La) { return La && La.id === ua; })[0] || sa[0] || null;
var xa = wa ? [wa] : [], ya = null;
if (wa && wa.valores && (wa.valores.Fabricante || wa.valores.Cotas_ficha)) ya = wa.valores;
else for (va = 0; va < sa.length; va++) if (sa[va] && sa[va].valores && (sa[va].valores.Fabricante || sa[va].valores.Cotas_ficha)) { ya = sa[va].valores; break; }
var za = ya ? c(ya.Fabricante) : "", Aa = ya ? [c(ya.Fabricante), c(ya.Edicao_ficha), ya.Pagina_ficha ? "p. " + ya.Pagina_ficha : ""].filter(function (La) { return La; }).join(", ") : "";
var Ba = [];
sa.forEach(function (La) { var Ma = La && La.valores; if (!Ma) return; Object.keys(Ma).forEach(function (Na) { if (/^DN_/.test(Na) && typeof Ma[Na] === "number" && Ma[Na] > 0) Ba.push(String(Ma[Na])); }); });
var Ca = D(oa, wa), Da = [];
var Ea = xa.some(function (La) { return La && La.valores && La.valores.Cotas_ficha; });
if (!Ea) Da.push("sem cota de catálogo");
var Fa = false, Ga = false, Ha = xa.some(function (La) {
var Ma = La && La.valores; if (!Ma || !Ma.A_conferir) return false;
var Na = c(Ma.Conferir).split(/;\s*/).filter(function (Oa) { return Oa; });
if (!Na.length) return !Ma.Cotas_ficha;
return Na.some(function (Oa) {
if (E.test(Oa)) { Fa = true; return false; }
if (G.test(Oa) && !/descartad/i.test(Oa)) Ga = true;
return !F.test(Oa) || /descartad/i.test(Oa);
});
});
if (Ha || (!Ea && Ca.some(function (La) { return La.aConferir; }))) Da.push("a conferir: posição de bocas ou cotas");
if (Ga) Da.push("a conferir: posição interpretada");
if (Fa) Da.push("DN: o dimensionamento define");
if (!Ca.length && !/^(Escritório)$/.test(pa)) Da.push("sem ponto de ligação declarado");
var Ia = [];
if (wa && wa.valores && wa.valores.A_conferir) c(wa.valores.Conferir).split(/;\s*/).forEach(function (La) {
if (!La || E.test(La)) return;
var Ma = La.replace(/_/g, " ").trim(); if (Ma && Ia.indexOf(Ma) < 0) Ia.push(Ma);
});
var Ja = wa ? wa.id : "";
var Ka = s(u({ conferirCotas: Ia, tipos: ta.map(L), tipoId: Ja, tipoPadrao: ua, famId: oa.id, id: "familia:" + oa.id, nome: c(oa.nome), grupo: pa, sistemas: b(oa.sistemas), material: "", dns: o(p(Ba)), fabricante: za, fonte: Aa,
portas: Ca, selos: Da, comCota: Ea, icone: oa.semMiniatura ? "" : k + "fam-" + c(oa.id).replace(/^hid-/, "").replace(/^ra-/, "") + "-256.webp",
origem: qa, descricao: c(oa.descricao), sinonimos: [],
acao: { tipo: "colocarFamilia", famId: oa.id, tipoId: Ja } }), { cat: /boia/.test(e(oa.nome)) ? "acessorio" : t[pa] || "", famId: oa.id, tipoNome: wa ? c(wa.nome) : "", fabricante: za, codigo: wa && wa.valores ? c(wa.valores.Codigo) : "" });
if (!Ka.foto && wa && I[oa.id] && I[oa.id].test(wa.id)) Ka.icone = Ka.iconeModelo = k + "fam-" + c(oa.id).replace(/^hid-/, "") + "--" + c(wa.id).replace(/^t-/, "") + "-256.webp";
return Ka;
}
var N = { "hid-caixa-sifonada": "Caixa sifonada", "hid-ralo": "Ralo seco", "hid-caixa-gordura": "Caixa de gordura", "hid-caixa-inspecao": "Caixa de inspeção" };
function O(oa, pa, qa) {
var ra = [];
if (!N[oa.id]) return ra;
J(oa).forEach(function (sa) {
var ta = sa.valores || {}; if (!/Tigre/i.test(c(ta.Fabricante))) return;
var ua = M(oa, pa, qa, sa.id), va = /^nominal ([\d x]+?) \(/.exec(c(ta.Cotas_ficha));
ua.id = "familia:" + oa.id + ":" + sa.id; ua.tipos = []; ua.tipoPadrao = ""; ua.tipoId = sa.id;
ua.nome = (va ? N[oa.id] + " Tigre " + va[1] : c(ta.Descricao_ficha) + " Tigre") + (/Inox/i.test(c(ta.Descricao_ficha)) ? ", grelha inox" : "") + " (cód. " + c(ta.Codigo) + ")";
ua.portas = ua.portas.filter(function (wa) { var xa = /^entrada(\d+)$/.exec(wa.id); return !xa || +xa[1] <= (+ta.Entradas || 1); });
ua.icone = ua.iconeModelo = k + "fam-" + c(oa.id).replace(/^hid-/, "") + "--" + c(sa.id).replace(/^t-/, "") + "-256.webp";
s(ua, { cat: "aparelho", famId: oa.id, tipoNome: c(sa.nome), fabricante: ua.fabricante, codigo: c(ta.Codigo), nome: ua.nome });
ua.sinonimos = p(b(ua.sinonimos).concat(["tigre", c(ta.Codigo), N[oa.id]]));
ua.acao = { tipo: "colocarFamilia", famId: oa.id, tipoId: sa.id };
ra.push(ua);
});
return ra;
}
function P() {
var oa = {}, pa = [];
function qa(za, Aa, Ba) {
b(za).forEach(function (Ca) {
if (!Ca || !Ca.id || oa[Ca.id] || Ca.oculta) return;
var Da = Aa(Ca); if (!Da) return;
oa[Ca.id] = 1; T["familia:" + Ca.id] = [Ca, Da, Ba]; pa.push(M(Ca, Da, Ba));
if (Ba === "HidFamilias") O(Ca, Da, Ba).forEach(function (Ea) { pa.push(Ea); });
});
}
var ra = d("HidFamilias", "./hidfamilias.js"), sa = d("ClimFamilias", "./climfamilias.js"), ta = d("HidTanques", "./hidtanques.js"), ua = d("HidPiscinaFam", "./hidpiscinafam.js"), va = d("FamiliasRA", "./familiasra.js");
var wa = f(), xa = wa ? wa.ACESSORIO_DA_FAM || {} : {};
try { if (ra && ra.todas) qa(ra.todas(), B, "HidFamilias"); } catch (za) {}
try { if (ta && ta.familias) qa(ta.familias(), function () { return "Reservatórios e tanques"; }, "HidTanques"); } catch (za) {}
try { if (ua && ua.todas) qa(ua.todas(), function () { return "Piscina"; }, "HidPiscinaFam"); } catch (za) {}
try { if (sa && sa.todas) qa(sa.todas(), function () { return "Climatização"; }, "ClimFamilias"); } catch (za) {}
try { if (va && va.lista) qa(va.listaMenu ? va.listaMenu() : va.lista(), function (za) { if (xa[za.id]) return null; return /^ra-(bacia|lavatorio|chuveiro|pia|tanque|torneira)/.test(za.id) ? "Louças e metais" : (/^ra-caixa-dagua/.test(za.id) ? "Reservatórios e tanques" : null); }, "FamiliasRA"); } catch (za) {}
var ya = i();
try {
b(ya && ya.fontesEscritorio ? ya.fontesEscritorio() : []).forEach(function (za) {
if (!za || !za.id || oa[za.id]) return;
oa[za.id] = 1; T["familia:" + za.id] = [za, "Escritório", za.origemImportacao || za.fabricante || "Escritório", true];
var Aa = M(za, "Escritório", za.origemImportacao || za.fabricante || "Escritório");
Aa.selos.unshift("do escritório");
pa.push(Aa);
});
} catch (za) {}
return pa;
}
function Q() {
var oa = d("HidTemplates", "./hidtemplates.js"), pa = [];
try {
b(oa && oa.disciplinas ? oa.disciplinas() : []).forEach(function (qa) {
pa.push(u({ id: "template:" + qa.id, nome: "Template RA — " + qa.nome, grupo: "Templates", sistemas: b(qa.sistemas), fonte: "Templates RA (js/hidtemplates.js)",
comCota: true, selos: ["abre a lista de templates; não insere peça"], descricao: c(qa.descricao), sinonimos: ["modelo", "projeto novo"],
acao: { tipo: "abrirTemplate", id: qa.id } }));
});
} catch (qa) {}
return pa;
}
var R = null, S = "", T = {};
function U(oa, pa, qa) {
var ra = qa && qa.id === oa ? qa : Y(oa), sa = T[oa]; if (!ra || !sa || !pa || pa === ra.tipoId) return ra;
var ta = M(sa[0], sa[1], sa[2], pa); if (sa[3]) ta.selos.unshift("do escritório");
return ta;
}
function V() {
var oa = f(), pa = i(), qa = g(), ra = h(), sa = a.HidFamilias, ta = a.ClimFamilias, ua = a.HidTanques, va = a.HidPiscinaFam;
var wa = 0; try { wa = pa && pa.fontesEscritorio ? pa.fontesEscritorio().length : 0; } catch (ya) {}
function xa(ya) { try { return ya ? ya().length : 0; } catch (za) { return -1; } }
return [oa ? Object.keys(oa.PECAS).length : 0, qa ? qa.tipos().length : 0, ra ? 1 : 0, xa(sa && sa.todas ? function () { return sa.todas(); } : null), xa(ta && ta.todas ? function () { return ta.todas(); } : null),
xa(ua && ua.familias ? function () { return ua.familias(); } : null), xa(va && va.todas ? function () { return va.todas(); } : null), wa,
a.HidTemplates ? 1 : 0, a.FamiliasRA && a.FamiliasRA.lista ? (a.FamiliasRA.olharLista || a.FamiliasRA.lista)().length : 0].join("|");
}
function W() {
var oa = V();
if (R && oa === S) return R.slice();
var pa = [].concat(v(), w(), y(), A(), P(), Q());
var qa = {}; pa = pa.filter(function (ra) { if (qa[ra.id]) return false; qa[ra.id] = 1; return true; });
pa.sort(function (ra, sa) { var ta = j.indexOf(ra.grupo), ua = j.indexOf(sa.grupo); if (ta !== ua) return ta - ua; return e(ra.nome) < e(sa.nome) ? -1 : e(ra.nome) > e(sa.nome) ? 1 : 0; });
R = pa; S = oa;
return pa.slice();
}
function X() {
var oa = {}; W().forEach(function (pa) { oa[pa.grupo] = (oa[pa.grupo] || 0) + 1; });
return j.map(function (pa) { return { grupo: pa, n: oa[pa] || 0 }; });
}
function Y(oa) { var pa = W(), qa; for (qa = 0; qa < pa.length; qa++) if (pa[qa].id === oa) return pa[qa]; return null; }
function Z(oa) {
return e([oa.nome, oa.grupo, oa.materialNome, oa.material, oa.fabricante, oa.origem, oa.sistemas.join(" "), oa.sinonimos.join(" "), oa.dns.join(" ")].join(" "));
}
function _(oa, pa) {
var qa = pa || {}, ra = e(oa).split(/\s+/).filter(function (va) { return va; });
var sa = e(qa.fabricante);
var ta = W().filter(function (va) {
if (qa.grupo && va.grupo !== qa.grupo) return false;
if (qa.sistema && va.sistemas.indexOf(qa.sistema) < 0) return false;
if (qa.material && va.material !== qa.material) return false;
if (sa && e(va.fabricante) !== sa) return false;
if (qa.soComCota && !va.comCota) return false;
return true;
});
if (!ra.length) return ta;
var ua = [];
ta.forEach(function (va) {
var wa = Z(va), xa = e(va.nome), ya = 0, za;
for (za = 0; za < ra.length; za++) { if (wa.indexOf(ra[za]) < 0) return; ya += xa.indexOf(ra[za]) >= 0 ? 2 : 1; }
ua.push({ it: va, s: ya });
});
ua.sort(function (va, wa) { return wa.s - va.s; });
return ua.map(function (va) { return va.it; });
}
function $() {
var oa = f(), pa = {}, qa = {}, ra = {};
W().forEach(function (sa) {
sa.sistemas.forEach(function (ta) { pa[ta] = 1; });
if (sa.material) qa[sa.material] = sa.materialNome || sa.material;
if (sa.fabricante) ra[sa.fabricante] = 1;
});
return { sistemas: Object.keys(pa).sort().map(function (sa) { return { id: sa, nome: oa && oa.SISTEMAS[sa] ? oa.SISTEMAS[sa].nome : sa }; }),
materiais: Object.keys(qa).sort().map(function (sa) { return { id: sa, nome: qa[sa] }; }), fabricantes: Object.keys(ra).sort() };
}
var aa = { armarTubo: ["BimInstUI", "armar"], armarPeca: ["BimInstUI", "armar"], armarAcessorio: ["BimInstUI", "armar"], colocarFamilia: ["BimInstUI", "colocarFamilia"],
conexaoManual: ["BimInstUI", "armarConexaoManual"], abrirTemplate: ["HidComponentesUI", "abrirTemplate"] };
var ba = { "Tubos": "tubo", "Conexões": "conexao", "Registros e válvulas": "acessorio", "Louças e metais": "aparelho", "Ralos e caixas": "aparelho",
"Reservatórios e tanques": "aparelho", "Equipamentos": "aparelho" };
function ca(oa) {
if (!oa) return [];
var pa = ba[oa.grupo] || null, qa = e(oa.nome), ra = pa ? [pa] : [];
if (/boia/.test(qa) && ra.indexOf("acessorio") < 0) ra = ["acessorio"];
if (/^conexao:(uniao|adaptador)/.test(oa.id)) ra.push("acessorio");
return ra;
}
function da(oa, pa) { return _(pa || "", {}).filter(function (qa) { return ca(qa).indexOf(oa) >= 0; }); }
function ea(oa) { return oa && aa[oa.tipo] ? aa[oa.tipo].slice() : null; }
var fa = 0.021;
function ga(oa, pa) { var qa = oa.x - pa.x, ra = oa.y - pa.y, sa = oa.z - pa.z; return Math.sqrt(qa * qa + ra * ra + sa * sa); }
function ha(oa, pa, qa) {
var ra = null, sa = qa == null ? 0.25 : qa;
if (!oa || !pa) return null;
b(oa.conexoes).forEach(function (ta) {
var ua = ta.x - pa.x, va = ta.z - pa.z, wa = Math.sqrt(ua * ua + va * va);
if (pa.y != null && isFinite(pa.y)) wa += Math.abs(ta.y - pa.y) * 0.01;
if (wa < sa) { sa = wa; ra = ta; }
});
return ra;
}
function ia(oa, pa) {
var qa = [], ra = b(pa && pa.ramos).map(String);
b(oa && oa.instalacoes && oa.instalacoes.trechos).forEach(function (sa) {
if (ra.indexOf(String(sa.id)) < 0) return;
if (sa.sistema !== pa.sistema) return;
if (ga(sa.p1, pa) <= fa) qa.push({ trecho: sa.id, campo: "pecaIni", valor: sa.pecaIni || "" });
if (ga(sa.p2, pa) <= fa) qa.push({ trecho: sa.id, campo: "pecaFim", valor: sa.pecaFim || "" });
});
return qa;
}
function ja(oa, pa) {
var qa = ia(oa, pa), ra;
for (ra = 0; ra < qa.length; ra++) if (qa[ra].valor) return qa[ra].valor;
return null;
}
function ka(oa) { return oa.length === 1 ? oa[0] : { op: "lote", id: "cm" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "conexao-manual", pedido: "Conexão escolhida no nó", ops: oa }; }
function la(oa, pa, qa) {
var ra = f(), sa = g();
if (!ra || !sa) return { ok: false, motivo: "O motor de conexões ainda não carregou." };
if (!pa) return { ok: false, motivo: "Clique num nó da rede (onde dois ou mais trechos se encontram)." };
if (!sa.info(qa)) return { ok: false, motivo: "Tipo de conexão desconhecido: " + qa + "." };
var ta = (ra.SISTEMAS[pa.sistema] || {}).grupo;
var ua = ra.PECAS_LINHA[qa];
if (ua && ua.indexOf(ta) < 0) return { ok: false, motivo: ra.nomeConexao(qa, pa.material) + " só vale em " + ua.join(", ") + "; este nó é de " + ((ra.SISTEMAS[pa.sistema] || {}).nome || pa.sistema).toLowerCase() + "." };
if (!ua && ["agua", "esgoto", "ventilacao", "pluvial"].indexOf(ta) < 0) return { ok: false, motivo: "A conexão manual vale nos sistemas de água, esgoto, ventilação e pluvial." };
var va = ia(oa, pa);
if (!va.length) return { ok: false, motivo: "Este nó não tem ponta de trecho para guardar a escolha (tubo que passa direto não vale)." };
var wa = va.map(function (xa, ya) { var za = { op: "instAlterar", id: xa.trecho }; za[xa.campo] = ya === 0 ? qa : ""; return za; })
.filter(function (xa, ya) { return ya === 0 || va[ya].valor; });
return { ok: true, op: ka(wa), ponta: va[0].trecho + "/" + va[0].campo };
}
function ma(oa, pa) {
var qa = ia(oa, pa).filter(function (ra) { return ra.valor; }).map(function (ra) { var sa = { op: "instAlterar", id: ra.trecho }; sa[ra.campo] = ""; return sa; });
if (!qa.length) return { ok: false, motivo: "Este nó já está no automático." };
return { ok: true, op: ka(qa) };
}
var na = { GRUPOS: j, todos: W, grupos: X, buscar: _, item: Y, filtrosDisponiveis: $, itemComTipo: U, categoriasFita: ca, daCategoria: da, PADRAO_TELA: H, alvoDaAcao: ea, ALVOS: aa,
noEm: ha, pontasDoNo: ia, escolhaDoNo: ja, opsForcar: la, opsAutomatico: ma,
esquecer: function () { R = null; S = ""; } };
a.HidComponentes = na;
if (typeof module !== "undefined" && module.exports) module.exports = na;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
