/*RA:1d3a93b3fb7ffc0d5140e2be1a3345bb:fa83651f82501a3878dcc2a1f7d97dda*/
(function (a) {
"use strict";
function b(ka) { return Object.prototype.toString.call(ka) === "[object Array]" ? ka : []; }
function c(ka) { return ka == null ? "" : String(ka); }
function d(ka) { return typeof ka === "number" && isFinite(ka); }
function e(ka, la) {
if (ka == null || ka === "") return la;
if (typeof ka === "number") return isFinite(ka) ? ka : la;
var ma = String(ka).trim().replace(/\s/g, "");
if (ma.indexOf(",") >= 0) ma = ma.replace(/\./g, "").replace(",", ".");
else if (/^-?\d{1,3}(\.\d{3})+$/.test(ma)) ma = ma.replace(/\./g, "");
var na = Number(ma); return isFinite(na) ? na : la;
}
function f(ka, la, ma) { return ka < la ? la : (ka > ma ? ma : ka); }
function g(ka) { return Math.round(ka * 1000) / 1000; }
function h(ka, la) {
if (a[ka]) return a[ka];
if (typeof require === "function") { try { return require(la); } catch (ma) {} }
return null;
}
var i = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "ë": "e", "í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o", "ú": "u", "ù": "u", "û": "u", "ü": "u", "ç": "c", "ñ": "n" };
function j(ka) {
return c(ka).toLowerCase().replace(/[áàâãäéêèëíìîïóòôõöúùûüçñ]/g, function (la) { return i[la] || la; })
.replace(/\s+/g, " ").trim();
}
function k(ka) { return /^#[0-9a-f]{6}$/i.test(c(ka).trim()); }
function l(ka, la) { var ma = c(ka).trim().toLowerCase(); if (/^[0-9a-f]{6}$/.test(ma)) ma = "#" + ma; return k(ma) ? ma : la; }
var m = [
{ id: "concreto", nome: "Concreto" }, { id: "alvenaria", nome: "Alvenaria" }, { id: "argamassa", nome: "Argamassa e revestimento" },
{ id: "ceramica", nome: "Cerâmica" }, { id: "pedra", nome: "Pedra" }, { id: "madeira", nome: "Madeira" }, { id: "metal", nome: "Metal" },
{ id: "vidro", nome: "Vidro" }, { id: "pintura", nome: "Pintura" }, { id: "plastico", nome: "Plástico" }, { id: "tecido", nome: "Tecido" },
{ id: "isolamento", nome: "Isolamento" }, { id: "terra", nome: "Terra e agregados" }, { id: "generico", nome: "Genérico" }
];
var n = {}; m.forEach(function (ka) { n[ka.id] = ka; });
var o = { piso: "ceramica", parede: "pintura", vidro: "vidro", madeira: "madeira", concreto: "concreto", alvenaria: "alvenaria",
pedra: "pedra", metal: "metal", plastico: "plastico", loucas: "ceramica", tecido: "tecido", cobertura: "ceramica", externo: "terra" };
var p = { reboco: "argamassa", gesso: "argamassa", textura_acrilica: "pintura", telha_metalica: "metal", telha_fibrocimento: "generico",
telha_shingle: "generico", agua: "generico", asfalto: "generico", piso_intertravado: "concreto", deck_madeira: "madeira", pvc_amadeirado: "plastico" };
var q = ["vazio", "solido", "cinza", "branco", "concreto", "alvenaria", "bloco", "terra", "areia", "brita", "madeira", "aco", "isolamento", "gesso", "telha", "vidro"];
var r = { concreto: "concreto", alvenaria: "alvenaria", argamassa: "gesso", madeira: "madeira", metal: "aco", vidro: "vidro", isolamento: "isolamento", terra: "terra" };
var s = { apRugosidade: [0, 1], apMetalicidade: [0, 1], apTransmissao: [0, 1], apIor: [1, 2.5], apClearcoat: [0, 1], apClearcoatRug: [0, 1], apRelevo: [0, 1], apEscala: [0.05, 20] };
var t = { apRugosidade: 0.5, apMetalicidade: 0, apTransmissao: 0, apIor: 1.5, apClearcoat: 0, apClearcoatRug: 0, apRelevo: 0, apEscala: 1 };
var u = 25000;
var v = ["id", "obraId", "nome", "descricao", "classe", "fabricante", "modelo", "comentarios", "marca", "codigo",
"cor", "transparencia", "padraoSup", "corSup", "padraoCorte", "corCorte",
"apBase", "apCor", "apRugosidade", "apMetalicidade", "apTransmissao", "apIor", "apClearcoat", "apClearcoatRug", "apRelevo", "apEscala",
"massa", "massaRef", "origem", "criado", "alterado"];
var w = { nome: 80, descricao: 300, fabricante: 80, modelo: 80, comentarios: 300, marca: 24, codigo: 12, massaRef: 200, origem: 40 };
function x(ka) {
ka = ka || {};
var la = {};
la.id = c(ka.id).trim().slice(0, 60);
la.obraId = c(ka.obraId).trim().slice(0, 120);
la.nome = c(ka.nome).replace(/\s+/g, " ").trim().slice(0, w.nome);
["descricao", "fabricante", "modelo", "comentarios", "marca", "massaRef", "origem"].forEach(function (na) { la[na] = c(ka[na]).trim().slice(0, w[na]); });
la.codigo = c(ka.codigo).replace(/\D/g, "").slice(0, w.codigo);
la.classe = n[ka.classe] ? ka.classe : "generico";
la.cor = l(ka.cor, "#bfbfbf");
la.transparencia = Math.round(f(e(ka.transparencia, 0), 0, 100));
la.padraoSup = q.indexOf(ka.padraoSup) >= 0 ? ka.padraoSup : "";
la.padraoCorte = q.indexOf(ka.padraoCorte) >= 0 ? ka.padraoCorte : "";
la.corSup = l(ka.corSup, "#000000"); la.corCorte = l(ka.corCorte, "#000000");
la.apBase = /^[a-z0-9_]+$/.test(c(ka.apBase)) ? c(ka.apBase) : "";
la.apCor = l(ka.apCor, la.cor);
Object.keys(s).forEach(function (na) { la[na] = g(f(e(ka[na], t[na]), s[na][0], s[na][1])); });
var ma = e(ka.massa, null);
la.massa = ma != null && ma > 0 && ma <= u ? Math.round(ma * 10) / 10 : null;
if (la.massa == null) la.massaRef = "";
la.criado = c(ka.criado).slice(0, 40); la.alterado = c(ka.alterado).slice(0, 40);
return la;
}
function y(ka) {
if (!ka || typeof ka !== "object") return false;
return Object.keys(ka).every(function (la) { var ma = ka[la]; return ma === null || typeof ma === "string" || typeof ma === "boolean" || d(ma); });
}
function z(ka, la) { var ma = j(la); if (!ma) return null; return b(ka).filter(function (na) { return na && j(na.nome) === ma; })[0] || null; }
function A(ka, la) { var ma = c(la); if (!ma) return null; return b(ka).filter(function (na) { return na && na.id === ma; })[0] || null; }
function B(ka, la, ma, na) {
var oa = c(la).replace(/\s+/g, " ").trim().slice(0, w.nome - 12) || "Material";
function pa(va) { var wa = z(ka, va); return !wa || (ma && wa.id === ma); }
if (!na) { if (pa(oa)) return oa; for (var qa = 2; qa < 1000; qa++) if (pa(oa + " " + qa)) return oa + " " + qa; }
var ra = na || "cópia", sa = oa + " (" + ra + ")";
if (pa(sa)) return sa;
for (var ta = 2; ta < 1000; ta++) { var ua = oa + " (" + ra + " " + ta + ")"; if (pa(ua)) return ua; }
return oa + " " + Date.now().toString(36);
}
var C = 0;
function D(ka) { C = (C + 1) % 1296; return "mp-" + (ka || Date.now()).toString(36) + "-" + ("0" + C.toString(36)).slice(-2) + Math.floor(Math.random() * 1296).toString(36); }
function E(ka, la) { var ma = (la && la.agora) || new Date().toISOString(); if (!ka.criado) ka.criado = ma; ka.alterado = ma; return ka; }
function F(ka, la, ma) {
ma = ma || {}; la = la || {};
var na = c(la.nome).trim();
if (na && z(ka, na)) return { ok: false, erro: "Já existe um material \"" + na + "\" neste projeto." };
var oa = x(la);
oa.id = ma.id || D(); oa.obraId = c(ma.obraId || la.obraId);
oa.nome = na ? oa.nome : B(ka, "Novo material");
oa.origem = oa.origem || "projeto";
return { ok: true, mat: E(oa, ma) };
}
function G(ka, la, ma) {
ma = ma || {};
if (!la) return { ok: false, erro: "Escolha o material a duplicar." };
var na = x(la);
na.id = ma.id || D(); na.obraId = c(ma.obraId || la.obraId); na.criado = "";
na.nome = B(ka, la.nome, null, "cópia");
na.origem = la.origem && /^ra:/.test(la.origem) ? la.origem : "projeto";
return { ok: true, mat: E(na, ma) };
}
function H(ka, la, ma, na) {
var oa = A(ka, la); if (!oa) return { ok: false, erro: "Material não encontrado." };
var pa = c(ma).replace(/\s+/g, " ").trim();
if (!pa) return { ok: false, erro: "O nome não pode ficar vazio." };
if (pa.length > w.nome) return { ok: false, erro: "O nome tem no máximo " + w.nome + " caracteres." };
var qa = z(ka, pa);
if (qa && qa.id !== la) return { ok: false, erro: "Já existe um material \"" + pa + "\" neste projeto." };
var ra = x(oa); ra.nome = pa;
return { ok: true, mat: E(ra, na) };
}
function I(ka, la, ma, na) {
var oa = A(ka, la); if (!oa) return { ok: false, erro: "Material não encontrado." };
var pa = x(oa), qa = ma || {};
if (qa.nome != null && j(qa.nome) !== j(oa.nome)) { var ra = H(ka, la, qa.nome, na); if (!ra.ok) return ra; pa.nome = ra.mat.nome; }
if (qa.codigo != null) { var sa = P(qa.codigo); if (!sa.ok) return { ok: false, erro: sa.erro }; }
var ta = l(oa.cor, "") === l(oa.apCor, "#");
Object.keys(qa).forEach(function (ua) { if (ua !== "id" && ua !== "obraId" && ua !== "nome" && ua !== "criado" && v.indexOf(ua) >= 0) pa[ua] = qa[ua]; });
if (qa.apCor != null && qa.cor == null && ta) pa.cor = qa.apCor;
if (qa.massa != null && qa.massaRef == null) pa.massaRef = "informado pelo usuário";
pa = x(pa);
return { ok: true, mat: E(pa, na) };
}
function J(ka) { return p[ka.id] || o[ka.categoria] || "generico"; }
function K(ka) {
var la = h("BimPeso", "./bimpeso.js"); if (!la || !la.casarMaterial) return null;
var ma = null; try { ma = la.casarMaterial(ka); } catch (na) { ma = null; }
if (!ma || !(ma.kNm3 > 0)) return null;
return { massa: Math.round(ma.kNm3 * 1000 / la.G * 10) / 10, ref: "ABNT NBR 6120:2019 (" + ma.kNm3 + " kN/m³): " + c(ma.ref).slice(0, 140) };
}
function L(ka, la, ma, na) {
na = na || {};
var oa = ma && ma.material ? ma.material(la) : null;
if (!oa) return { ok: false, erro: "Material da biblioteca RA não encontrado: " + la + "." };
var pa = J(oa), qa = K(oa.nome);
var ra = x({
nome: oa.nome, descricao: "Da biblioteca RA de render", classe: pa, cor: oa.cor,
transparencia: oa.transmissao > 0 ? 70 : 0, padraoCorte: r[pa] || "", padraoSup: "",
apBase: oa.id, apCor: oa.cor, apRugosidade: oa.rugosidade, apMetalicidade: oa.metalicidade, apTransmissao: oa.transmissao, apIor: oa.ior,
apClearcoat: e(oa.clearcoat, 0), apClearcoatRug: e(oa.clearcoat_rugosidade, 0), apRelevo: e(oa.relevo, 0), apEscala: 1,
massa: qa ? qa.massa : null, massaRef: qa ? qa.ref : "", origem: "ra:" + oa.id
});
ra.id = na.id || D(); ra.obraId = c(na.obraId);
ra.nome = na.copia ? B(ka, oa.nome, null, "cópia") : B(ka, oa.nome);
return { ok: true, mat: E(ra, na) };
}
function M(ka, la, ma) {
var na = ma && ma.material ? ma.material(la) : null;
if (!ka || !na) return { ok: false, erro: "Material da biblioteca RA não encontrado." };
var oa = x(ka);
oa.apBase = na.id; oa.apCor = l(na.cor, oa.apCor); oa.apRugosidade = na.rugosidade; oa.apMetalicidade = na.metalicidade; oa.apTransmissao = na.transmissao;
oa.apIor = na.ior; oa.apClearcoat = e(na.clearcoat, 0); oa.apClearcoatRug = e(na.clearcoat_rugosidade, 0); oa.apRelevo = e(na.relevo, 0); oa.apEscala = 1;
return { ok: true, mat: x(oa) };
}
var N = null;
function O() {
var ka = h("SinapiMapa", "./sinapimapa.js"), la = ka && (ka.MAPA || ka.mapa || ka);
if (N && N.de === la) return N.idx;
var ma = {}, na = la && la.porClasse;
if (na) Object.keys(na).forEach(function (oa) { b(na[oa]).forEach(function (pa) { if (!ma[pa]) ma[pa] = oa; }); });
N = { de: la, idx: ma };
return ma;
}
function P(ka, la) {
var ma = c(ka).replace(/\s/g, "");
if (!ma) return { ok: true, pendente: true };
if (!/^\d{4,7}$/.test(ma)) return { ok: false, erro: "Código SINAPI tem só números (4 a 7 dígitos)." };
la = la || O();
if (!Object.keys(la).length) return { ok: false, erro: "O mapa SINAPI (js/sinapimapa.js) não carregou: não dá para conferir o código." };
if (!la[ma]) return { ok: false, erro: "O código " + ma + " não está no mapa SINAPI das classes modeláveis — confira o código; sem ele o material fica pendente." };
return { ok: true, pendente: false, classe: la[ma] };
}
function Q(ka) {
var la = ka || {}, ma = [];
["caixas", "coberturas", "familias", "volumes", "forros", "telhados", "bordas", "fundacoes"].forEach(function (oa) { b(la[oa]).forEach(function (pa) { if (pa && pa.id != null) ma.push(pa); }); });
var na = la.terreno; if (na) ["topos", "subregioes", "plataformas", "componentes"].forEach(function (oa) { b(na[oa]).forEach(function (pa) { if (pa && pa.id != null) ma.push(pa); }); });
return ma;
}
function R(ka) { var la = {}; Q(ka).forEach(function (ma) { if (ma.materialProj) la[String(ma.id)] = String(ma.materialProj); }); return la; }
function S(ka, la) { var ma = c(la); return Q(ka).filter(function (na) { return na.materialProj != null && String(na.materialProj) === ma; }).map(function (na) { return String(na.id); }); }
function T(ka) { var la = {}; Q(ka).forEach(function (ma) { if (ma.materialProj) la[ma.materialProj] = (la[ma.materialProj] || 0) + 1; }); return la; }
function U(ka, la) {
var ma = S(ka, la);
if (ma.length) return { ok: false, n: ma.length, erro: "Este material está em " + ma.length + " peça(s) do modelo. Use \"Substituir em todo o modelo\" antes de apagar." };
return { ok: true, n: 0 };
}
function V(ka, la) { return b(ka).map(function (ma) { return { op: "marcar", id: ma, materialProj: c(la) }; }); }
function W(ka, la, ma, na) {
if (!c(la)) return { ok: false, erro: "Escolha o material a substituir." };
if (c(la) === c(ma)) return { ok: false, erro: "Escolha um material diferente para pôr no lugar." };
if (ma && na && !A(na, ma)) return { ok: false, erro: "O material novo não está no projeto." };
var oa = S(ka, la);
if (!oa.length) return { ok: false, erro: "Nenhuma peça do modelo usa este material." };
return { ok: true, n: oa.length, ops: V(oa, ma || "") };
}
function X(ka) { return parseInt(l(ka, "#808080").slice(1), 16); }
function Y(ka, la, ma) {
if (!ka) return null;
var na = x(ka), oa = null, pa = la && la.biblioteca ? la.biblioteca() : null;
var qa = na.apBase && la && la.material && la.material(na.apBase) ? na.apBase : (pa ? pa.padrao : "");
try { oa = qa && la.parametros ? la.parametros(qa, { cor: null, nome: (ma && ma.nome) || na.nome }) : null; } catch (ua) { oa = null; }
function ra(ua) { return la && la.linear ? la.linear(ua) : Math.pow(ua, 2.2); }
var sa = [parseInt(na.apCor.slice(1, 3), 16) / 255, parseInt(na.apCor.slice(3, 5), 16) / 255, parseInt(na.apCor.slice(5, 7), 16) / 255];
if (!oa) oa = { id: qa || "projeto", espessura: 0, sheen: 0, sheenCor: [1, 1, 1], sheenRugosidade: 0.5, atenuacao: null, textura: null, fontes: null };
oa.cor = [ra(sa[0]), ra(sa[1]), ra(sa[2])]; oa.corSrgb = sa; oa.origemCor = "projeto";
oa.rugosidade = na.apRugosidade; oa.metalicidade = na.apMetalicidade; oa.transmissao = na.apTransmissao; oa.ior = na.apIor;
oa.clearcoat = na.apClearcoat; oa.clearcoatRugosidade = na.apClearcoatRug; oa.relevo = na.apRelevo;
if (oa.transmissao > 0 && !(oa.espessura > 0)) oa.espessura = 0.006;
if (oa.transmissao > 0 && oa.metalicidade > 0) oa.metalicidade = 0;
var ta = oa.textura;
if (ta && ta.tipo === "rejunte" && b(ta.peca).length === 2) ta.peca = [g(ta.peca[0] * na.apEscala), g(ta.peca[1] * na.apEscala)];
else if (ta && ta.tipo === "cc0") ta.escalaProjeto = na.apEscala;
oa.projeto = na.id; oa.nome = na.nome; oa.pintada = false;
return oa;
}
function Z(ka) {
var la = x(ka);
return { color: la.apCor, roughness: la.apRugosidade, metalness: la.apMetalicidade, transmission: la.apTransmissao, ior: la.apIor,
clearcoat: la.apClearcoat, clearcoatRoughness: la.apClearcoatRug, thickness: la.apTransmissao > 0 ? 0.2 : 0 };
}
function _(ka) { var la = x(ka); return { nome: la.nome, cor: X(la.cor), transparencia: Math.round(la.transparencia) / 100 }; }
function $(ka) { var la = { porId: {}, porNome: {} }; b(ka).forEach(function (ma) { if (!ma || !ma.id || !c(ma.nome)) return; var na = _(ma); la.porId[ma.id] = na; la.porNome[na.nome] = na; }); return la; }
function aa(ka) { if (!ka || !ka.padraoCorte) return null; return { id: ka.id, preench: ka.padraoCorte, cor: l(ka.corCorte, "#000000") }; }
function ba(ka) { if (!ka || !ka.padraoSup) return null; return { id: ka.id, preench: ka.padraoSup, cor: l(ka.corSup, "#000000") }; }
function ca(ka) { var la = x(ka); return { cor: la.cor, opacidade: Math.round((1 - la.transparencia / 100) * 1000) / 1000 }; }
function da(ka) {
var la = ka && x(ka); if (!la || !(la.massa > 0)) return null;
var ma = h("BimPeso", "./bimpeso.js"), na = ma && ma.G ? ma.G : 9.80665;
return { kNm3: la.massa * na / 1000, ref: "material do projeto \"" + la.nome + "\": " + la.massa + " kg/m³" + (la.massaRef ? " (" + la.massaRef + ")" : "") };
}
var ea = "<Por categoria>";
function fa(ka) {
return [{ id: "", rotulo: ea }].concat(b(ka).filter(function (la) { return la && la.id; }).slice().sort(function (la, ma) { return j(la.nome) < j(ma.nome) ? -1 : 1; }).map(function (la) { return { id: la.id, rotulo: la.nome }; }));
}
var ga = "orcapro-materiais-projeto";
function ha(ka, la) {
var ma = b(ka).map(function (na) { var oa = x(na); delete oa.id; delete oa.obraId; return oa; });
return JSON.stringify({ formato: ga, versao: 1, gerado: (la && la.agora) || new Date().toISOString(), obra: c(la && la.obra), materiais: ma }, null, 1);
}
function ia(ka, la, ma) {
ma = ma || {};
var na = null;
try { na = typeof ka === "string" ? JSON.parse(ka) : ka; } catch (ta) { return { ok: false, erro: "O arquivo não é um JSON válido." }; }
if (!na || na.formato !== ga || !b(na.materiais).length) return { ok: false, erro: "O arquivo não é uma biblioteca de materiais do OrçaPRO (.json exportado daqui)." };
var oa = [], pa = [], qa = [], ra = {}, sa = b(la).slice();
na.materiais.forEach(function (ta, ua) {
if (!ta || !c(ta.nome).trim()) { qa.push("material " + (ua + 1) + ": sem nome"); return; }
var va = j(ta.nome); if (ra[va]) { qa.push("\"" + ta.nome + "\" repetido no arquivo"); return; } ra[va] = 1;
if (ta.codigo && !P(ta.codigo, ma.idxSinapi).ok) { ta = JSON.parse(JSON.stringify(ta)); ta.codigo = ""; qa.push("\"" + ta.nome + "\": código fora do mapa SINAPI — ficou pendente"); }
var wa = z(sa, ta.nome);
if (wa) { var xa = x(ta); xa.id = wa.id; xa.obraId = wa.obraId; xa.criado = wa.criado; xa.origem = wa.origem || xa.origem; pa.push(E(xa, ma)); }
else { var ya = F(sa, ta, { obraId: ma.obraId, agora: ma.agora }); if (ya.ok) { ya.mat.origem = "importado"; oa.push(ya.mat); sa.push(ya.mat); } else qa.push(ya.erro); }
});
return { ok: true, criar: oa, atualizar: pa, erros: qa };
}
var ja = {
CLASSES: m, PADROES: q, CAMPOS: v, FAIXA: s, AP_PADRAO: t, POR_CATEGORIA: ea, FORMATO: ga, MASSA_MAX: u,
chaveNome: j, normalizar: x, plano: y, porNome: z, porId: A, nomeLivre: B, novoId: D,
novo: F, duplicar: G, renomear: H, alterar: I,
classeDoRA: J, massaPelaTabela: K, doRA: L, usarBase: M,
indiceSinapi: O, validarCodigo: P,
pecas: Q, materialDasPecas: R, usos: S, contagem: T, podeApagar: U, opsAplicar: V, opsSubstituir: W,
parametrosRender: Y, paraThree: Z, ifcEstilo: _, ifcOpts: $, estiloCorte: aa, estiloSuperficie: ba,
sombreamento: ca, densidade: da, opcoesProps: fa, hexInt: X,
exportar: ha, importar: ia
};
a.BimMateriais = ja;
if (typeof module !== "undefined" && module.exports) module.exports = ja;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
