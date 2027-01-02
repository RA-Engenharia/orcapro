/*RA:37981f14d3236dbcebeaf4175d175ea3:125bfc28a59a36eec00d0d5393d68919*/
(function (a) {
"use strict";
function b(pa) { return Object.prototype.toString.call(pa) === "[object Array]" ? pa : []; }
function c(pa) { return pa == null ? "" : String(pa); }
function d(pa) { return typeof pa === "number" && isFinite(pa); }
function e(pa, qa) {
if (pa == null || pa === "") return qa;
if (typeof pa === "number") return isFinite(pa) ? pa : qa;
var ra = String(pa).trim().replace(/\s/g, "");
if (ra.indexOf(",") >= 0) ra = ra.replace(/\./g, "").replace(",", ".");
else if (/^-?\d{1,3}(\.\d{3})+$/.test(ra)) ra = ra.replace(/\./g, "");
var sa = Number(ra); return isFinite(sa) ? sa : qa;
}
function f(pa, qa, ra) { return pa < qa ? qa : (pa > ra ? ra : pa); }
function g(pa) { return Math.round(pa * 1000) / 1000; }
function h(pa, qa) {
if (a[pa]) return a[pa];
if (typeof require === "function") { try { return require(qa); } catch (ra) {} }
return null;
}
var i = { "á": "a", "à": "a", "â": "a", "ã": "a", "ä": "a", "é": "e", "ê": "e", "è": "e", "ë": "e", "í": "i", "ì": "i", "î": "i", "ï": "i",
"ó": "o", "ò": "o", "ô": "o", "õ": "o", "ö": "o", "ú": "u", "ù": "u", "û": "u", "ü": "u", "ç": "c", "ñ": "n" };
function j(pa) {
return c(pa).toLowerCase().replace(/[áàâãäéêèëíìîïóòôõöúùûüçñ]/g, function (qa) { return i[qa] || qa; })
.replace(/\s+/g, " ").trim();
}
function k(pa) { return /^#[0-9a-f]{6}$/i.test(c(pa).trim()); }
function l(pa, qa) { var ra = c(pa).trim().toLowerCase(); if (/^[0-9a-f]{6}$/.test(ra)) ra = "#" + ra; return k(ra) ? ra : qa; }
var m = [
{ id: "concreto", nome: "Concreto" }, { id: "alvenaria", nome: "Alvenaria" }, { id: "argamassa", nome: "Argamassa e revestimento" },
{ id: "ceramica", nome: "Cerâmica" }, { id: "pedra", nome: "Pedra" }, { id: "madeira", nome: "Madeira" }, { id: "metal", nome: "Metal" },
{ id: "vidro", nome: "Vidro" }, { id: "pintura", nome: "Pintura" }, { id: "plastico", nome: "Plástico" }, { id: "tecido", nome: "Tecido" },
{ id: "isolamento", nome: "Isolamento" }, { id: "terra", nome: "Terra e agregados" }, { id: "generico", nome: "Genérico" }
];
var n = {}; m.forEach(function (pa) { n[pa.id] = pa; });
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
function x(pa) {
pa = pa || {};
var qa = {};
qa.id = c(pa.id).trim().slice(0, 60);
qa.obraId = c(pa.obraId).trim().slice(0, 120);
qa.nome = c(pa.nome).replace(/\s+/g, " ").trim().slice(0, w.nome);
["descricao", "fabricante", "modelo", "comentarios", "marca", "massaRef", "origem"].forEach(function (sa) { qa[sa] = c(pa[sa]).trim().slice(0, w[sa]); });
qa.codigo = c(pa.codigo).replace(/\D/g, "").slice(0, w.codigo);
qa.classe = n[pa.classe] ? pa.classe : "generico";
qa.cor = l(pa.cor, "#bfbfbf");
qa.transparencia = Math.round(f(e(pa.transparencia, 0), 0, 100));
qa.padraoSup = q.indexOf(pa.padraoSup) >= 0 ? pa.padraoSup : "";
qa.padraoCorte = q.indexOf(pa.padraoCorte) >= 0 ? pa.padraoCorte : "";
qa.corSup = l(pa.corSup, "#000000"); qa.corCorte = l(pa.corCorte, "#000000");
qa.apBase = /^[a-z0-9_]+$/.test(c(pa.apBase)) ? c(pa.apBase) : "";
qa.apCor = l(pa.apCor, qa.cor);
Object.keys(s).forEach(function (sa) { qa[sa] = g(f(e(pa[sa], t[sa]), s[sa][0], s[sa][1])); });
var ra = e(pa.massa, null);
qa.massa = ra != null && ra > 0 && ra <= u ? Math.round(ra * 10) / 10 : null;
if (qa.massa == null) qa.massaRef = "";
qa.criado = c(pa.criado).slice(0, 40); qa.alterado = c(pa.alterado).slice(0, 40);
return qa;
}
function y(pa) {
if (!pa || typeof pa !== "object") return false;
return Object.keys(pa).every(function (qa) { var ra = pa[qa]; return ra === null || typeof ra === "string" || typeof ra === "boolean" || d(ra); });
}
function z(pa, qa) { var ra = j(qa); if (!ra) return null; return b(pa).filter(function (sa) { return sa && j(sa.nome) === ra; })[0] || null; }
function A(pa, qa) { var ra = c(qa); if (!ra) return null; return b(pa).filter(function (sa) { return sa && sa.id === ra; })[0] || null; }
function B(pa, qa, ra, sa) {
var ta = c(qa).replace(/\s+/g, " ").trim().slice(0, w.nome - 12) || "Material";
function ua(Aa) { var Ba = z(pa, Aa); return !Ba || (ra && Ba.id === ra); }
if (!sa) { if (ua(ta)) return ta; for (var va = 2; va < 1000; va++) if (ua(ta + " " + va)) return ta + " " + va; }
var wa = sa || "cópia", xa = ta + " (" + wa + ")";
if (ua(xa)) return xa;
for (var ya = 2; ya < 1000; ya++) { var za = ta + " (" + wa + " " + ya + ")"; if (ua(za)) return za; }
return ta + " " + Date.now().toString(36);
}
var C = 0;
function D(pa) { C = (C + 1) % 1296; return "mp-" + (pa || Date.now()).toString(36) + "-" + ("0" + C.toString(36)).slice(-2) + Math.floor(Math.random() * 1296).toString(36); }
function E(pa, qa) { var ra = (qa && qa.agora) || new Date().toISOString(); if (!pa.criado) pa.criado = ra; pa.alterado = ra; return pa; }
function F(pa, qa, ra) {
ra = ra || {}; qa = qa || {};
var sa = c(qa.nome).trim();
if (sa && z(pa, sa)) return { ok: false, erro: "Já existe um material \"" + sa + "\" neste projeto." };
var ta = x(qa);
ta.id = ra.id || D(); ta.obraId = c(ra.obraId || qa.obraId);
ta.nome = sa ? ta.nome : B(pa, "Novo material");
ta.origem = ta.origem || "projeto";
return { ok: true, mat: E(ta, ra) };
}
function G(pa, qa, ra) {
ra = ra || {};
if (!qa) return { ok: false, erro: "Escolha o material a duplicar." };
var sa = x(qa);
sa.id = ra.id || D(); sa.obraId = c(ra.obraId || qa.obraId); sa.criado = "";
sa.nome = B(pa, qa.nome, null, "cópia");
sa.origem = qa.origem && /^ra:/.test(qa.origem) ? qa.origem : "projeto";
return { ok: true, mat: E(sa, ra) };
}
function H(pa, qa, ra, sa) {
var ta = A(pa, qa); if (!ta) return { ok: false, erro: "Material não encontrado." };
var ua = c(ra).replace(/\s+/g, " ").trim();
if (!ua) return { ok: false, erro: "O nome não pode ficar vazio." };
if (ua.length > w.nome) return { ok: false, erro: "O nome tem no máximo " + w.nome + " caracteres." };
var va = z(pa, ua);
if (va && va.id !== qa) return { ok: false, erro: "Já existe um material \"" + ua + "\" neste projeto." };
var wa = x(ta); wa.nome = ua; if (O(wa) && j(wa.nome) !== j(ta.nome)) wa.origem = "projeto";
return { ok: true, mat: E(wa, sa) };
}
function I(pa, qa, ra, sa) {
var ta = A(pa, qa); if (!ta) return { ok: false, erro: "Material não encontrado." };
var ua = x(ta), va = ra || {};
if (va.nome != null && j(va.nome) !== j(ta.nome)) { var wa = H(pa, qa, va.nome, sa); if (!wa.ok) return wa; ua.nome = wa.mat.nome; ua.origem = wa.mat.origem; }
if (va.codigo != null) { var xa = U(va.codigo); if (!xa.ok) return { ok: false, erro: xa.erro }; }
var ya = l(ta.cor, "") === l(ta.apCor, "#");
Object.keys(va).forEach(function (za) { if (za !== "id" && za !== "obraId" && za !== "nome" && za !== "criado" && v.indexOf(za) >= 0) ua[za] = va[za]; });
if (va.apCor != null && va.cor == null && ya) ua.cor = va.apCor;
if (va.massa != null && va.massaRef == null) ua.massaRef = "informado pelo usuário";
ua = x(ua);
return { ok: true, mat: E(ua, sa) };
}
function J(pa) { return p[pa.id] || o[pa.categoria] || "generico"; }
function K(pa) {
var qa = h("BimPeso", "./bimpeso.js"); if (!qa || !qa.casarMaterial) return null;
var ra = null; try { ra = qa.casarMaterial(pa); } catch (sa) { ra = null; }
if (!ra || !(ra.kNm3 > 0)) return null;
return { massa: Math.round(ra.kNm3 * 1000 / qa.G * 10) / 10, ref: "ABNT NBR 6120:2019 (" + ra.kNm3 + " kN/m³): " + c(ra.ref).slice(0, 140) };
}
function L(pa, qa, ra, sa) {
sa = sa || {};
var ta = ra && ra.material ? ra.material(qa) : null;
if (!ta) return { ok: false, erro: "Material da biblioteca RA não encontrado: " + qa + "." };
var ua = J(ta), va = K(ta.nome);
var wa = x({
nome: ta.nome, descricao: "Da biblioteca RA de render", classe: ua, cor: ta.cor,
transparencia: ta.transmissao > 0 ? 70 : 0, padraoCorte: r[ua] || "", padraoSup: "",
apBase: ta.id, apCor: ta.cor, apRugosidade: ta.rugosidade, apMetalicidade: ta.metalicidade, apTransmissao: ta.transmissao, apIor: ta.ior,
apClearcoat: e(ta.clearcoat, 0), apClearcoatRug: e(ta.clearcoat_rugosidade, 0), apRelevo: e(ta.relevo, 0), apEscala: 1,
massa: va ? va.massa : null, massaRef: va ? va.ref : "", origem: "ra:" + ta.id
});
wa.id = sa.id || D(); wa.obraId = c(sa.obraId);
wa.nome = sa.copia ? B(pa, ta.nome, null, "cópia") : B(pa, ta.nome);
return { ok: true, mat: E(wa, sa) };
}
function M(pa, qa) {
var ra = qa && qa.casar ? qa.casar(pa) : null, sa = null, ta = ra && qa.material ? qa.material(ra.id) : null; if (!ta) return null;
try { sa = qa.parametros(ta.id, { nome: pa }); } catch (va) { sa = null; } if (!sa) return null;
var ua = "#" + b(sa.corSrgb).map(function (va) { return ("0" + Math.round(f(va, 0, 1) * 255).toString(16)).slice(-2); }).join("");
return x({ classe: J(ta), cor: ua, transparencia: sa.transmissao > 0 ? 70 : 0, apBase: ta.id, apCor: ua, apRugosidade: sa.rugosidade, apMetalicidade: sa.metalicidade, apTransmissao: sa.transmissao,
apIor: sa.ior, apClearcoat: sa.clearcoat, apClearcoatRug: sa.clearcoatRugosidade, apRelevo: sa.relevo, apEscala: 1 });
}
var N = ["cor", "transparencia", "apBase", "apCor"].concat(Object.keys(s));
function O(pa) { return /^familia:/.test(c(pa && pa.origem)); }
function P(pa, qa) {
if (!O(pa)) return false;
var ra = M(pa.nome, qa) || x({}), sa = x(pa); return N.every(function (ta) { return sa[ta] === ra[ta]; });
}
function Q(pa, qa, ra, sa, ta) {
ta = ta || {}; var ua = c(qa && qa.nome).replace(/\s+/g, " ").trim(); if (!ua) return { ok: false, erro: "Material sem nome na família." };
var va = z(pa, ua), wa = qa.densidade > 0 ? { massa: qa.densidade, massaRef: c(qa.fonte) } : null, xa;
if (va) { if (!wa || va.massa > 0) return { ok: true, mat: va, ja: true, mudou: false }; xa = x(va); xa.massa = wa.massa; xa.massaRef = wa.massaRef; return { ok: true, mat: E(x(xa), ta), ja: true, mudou: true }; }
xa = M(ua, sa) || x({});
xa.nome = ua; xa.padraoCorte = r[xa.classe] || ""; xa.descricao = (qa.uso || b(qa.pecas).join(", ")) + (ra && ra.nome ? " (" + ra.nome + ")" : "");
if (wa) { xa.massa = wa.massa; xa.massaRef = wa.massaRef; }
xa.comentarios = [qa.gramatura > 0 ? "Gramatura " + qa.gramatura + " g/m² (" + c(qa.fonte) + ")" : "", b(qa.atacadoPor).length ? "Não usar com: " + qa.atacadoPor.join(", ") + " (" + c(qa.fonteQuimica) + ")" : ""].filter(Boolean).join(". ");
xa.origem = "familia:" + c(ra && ra.id).slice(0, 32);
return F(pa, xa, ta);
}
function R(pa, qa, ra) {
var sa = ra && ra.material ? ra.material(qa) : null;
if (!pa || !sa) return { ok: false, erro: "Material da biblioteca RA não encontrado." };
var ta = x(pa);
ta.apBase = sa.id; ta.apCor = l(sa.cor, ta.apCor); ta.apRugosidade = sa.rugosidade; ta.apMetalicidade = sa.metalicidade; ta.apTransmissao = sa.transmissao;
ta.apIor = sa.ior; ta.apClearcoat = e(sa.clearcoat, 0); ta.apClearcoatRug = e(sa.clearcoat_rugosidade, 0); ta.apRelevo = e(sa.relevo, 0); ta.apEscala = 1;
return { ok: true, mat: x(ta) };
}
var S = null;
function T() {
var pa = h("SinapiMapa", "./sinapimapa.js"), qa = pa && (pa.MAPA || pa.mapa || pa);
if (S && S.de === qa) return S.idx;
var ra = {}, sa = qa && qa.porClasse;
if (sa) Object.keys(sa).forEach(function (ta) { b(sa[ta]).forEach(function (ua) { if (!ra[ua]) ra[ua] = ta; }); });
S = { de: qa, idx: ra };
return ra;
}
function U(pa, qa) {
var ra = c(pa).replace(/\s/g, "");
if (!ra) return { ok: true, pendente: true };
if (!/^\d{4,7}$/.test(ra)) return { ok: false, erro: "Código SINAPI tem só números (4 a 7 dígitos)." };
qa = qa || T();
if (!Object.keys(qa).length) return { ok: false, erro: "O mapa SINAPI (js/sinapimapa.js) não carregou: não dá para conferir o código." };
if (!qa[ra]) return { ok: false, erro: "O código " + ra + " não está no mapa SINAPI das classes modeláveis — confira o código; sem ele o material fica pendente." };
return { ok: true, pendente: false, classe: qa[ra] };
}
function V(pa) {
var qa = pa || {}, ra = [];
["caixas", "coberturas", "familias", "volumes", "forros", "telhados", "bordas", "fundacoes"].forEach(function (ta) { b(qa[ta]).forEach(function (ua) { if (ua && ua.id != null) ra.push(ua); }); });
var sa = qa.terreno; if (sa) ["topos", "subregioes", "plataformas", "componentes"].forEach(function (ta) { b(sa[ta]).forEach(function (ua) { if (ua && ua.id != null) ra.push(ua); }); });
return ra;
}
function W(pa) { var qa = {}; V(pa).forEach(function (ra) { if (ra.materialProj) qa[String(ra.id)] = String(ra.materialProj); }); return qa; }
function X(pa, qa) { var ra = c(qa); return V(pa).filter(function (sa) { return sa.materialProj != null && String(sa.materialProj) === ra; }).map(function (sa) { return String(sa.id); }); }
function Y(pa) { var qa = {}; V(pa).forEach(function (ra) { if (ra.materialProj) qa[ra.materialProj] = (qa[ra.materialProj] || 0) + 1; }); return qa; }
function Z(pa, qa) {
var ra = X(pa, qa);
if (ra.length) return { ok: false, n: ra.length, erro: "Este material está em " + ra.length + " peça(s) do modelo. Use \"Substituir em todo o modelo\" antes de apagar." };
return { ok: true, n: 0 };
}
function _(pa, qa) { return b(pa).map(function (ra) { return { op: "marcar", id: ra, materialProj: c(qa) }; }); }
function $(pa, qa, ra, sa) {
if (!c(qa)) return { ok: false, erro: "Escolha o material a substituir." };
if (c(qa) === c(ra)) return { ok: false, erro: "Escolha um material diferente para pôr no lugar." };
if (ra && sa && !A(sa, ra)) return { ok: false, erro: "O material novo não está no projeto." };
var ta = X(pa, qa);
if (!ta.length) return { ok: false, erro: "Nenhuma peça do modelo usa este material." };
return { ok: true, n: ta.length, ops: _(ta, ra || "") };
}
function aa(pa) { return parseInt(l(pa, "#808080").slice(1), 16); }
function ba(pa, qa, ra) {
if (!pa) return null;
var sa = x(pa), ta = null, ua = qa && qa.biblioteca ? qa.biblioteca() : null;
var va = sa.apBase && qa && qa.material && qa.material(sa.apBase) ? sa.apBase : (ua ? ua.padrao : "");
try { ta = va && qa.parametros ? qa.parametros(va, { cor: null, nome: (ra && ra.nome) || sa.nome }) : null; } catch (za) { ta = null; }
function wa(za) { return qa && qa.linear ? qa.linear(za) : Math.pow(za, 2.2); }
var xa = [parseInt(sa.apCor.slice(1, 3), 16) / 255, parseInt(sa.apCor.slice(3, 5), 16) / 255, parseInt(sa.apCor.slice(5, 7), 16) / 255];
if (!ta) ta = { id: va || "projeto", espessura: 0, sheen: 0, sheenCor: [1, 1, 1], sheenRugosidade: 0.5, atenuacao: null, textura: null, fontes: null };
ta.cor = [wa(xa[0]), wa(xa[1]), wa(xa[2])]; ta.corSrgb = xa; ta.origemCor = "projeto";
ta.rugosidade = sa.apRugosidade; ta.metalicidade = sa.apMetalicidade; ta.transmissao = sa.apTransmissao; ta.ior = sa.apIor;
ta.clearcoat = sa.apClearcoat; ta.clearcoatRugosidade = sa.apClearcoatRug; ta.relevo = sa.apRelevo;
if (ta.transmissao > 0 && !(ta.espessura > 0)) ta.espessura = 0.006;
if (ta.transmissao > 0 && ta.metalicidade > 0) ta.metalicidade = 0;
var ya = ta.textura;
if (ya && ya.tipo === "rejunte" && b(ya.peca).length === 2) ya.peca = [g(ya.peca[0] * sa.apEscala), g(ya.peca[1] * sa.apEscala)];
else if (ya && ya.tipo === "cc0") ya.escalaProjeto = sa.apEscala;
ta.projeto = sa.id; ta.nome = sa.nome; ta.pintada = false;
return ta;
}
function ca(pa) {
var qa = x(pa);
return { color: qa.apCor, roughness: qa.apRugosidade, metalness: qa.apMetalicidade, transmission: qa.apTransmissao, ior: qa.apIor,
clearcoat: qa.apClearcoat, clearcoatRoughness: qa.apClearcoatRug, thickness: qa.apTransmissao > 0 ? 0.2 : 0 };
}
function da(pa) { var qa = x(pa); return { nome: qa.nome, cor: aa(qa.cor), transparencia: Math.round(qa.transparencia) / 100 }; }
function ea(pa) { var qa = { porId: {}, porNome: {} }; b(pa).forEach(function (ra) { if (!ra || !ra.id || !c(ra.nome)) return; var sa = da(ra); qa.porId[ra.id] = sa; qa.porNome[sa.nome] = sa; }); return qa; }
function fa(pa) { if (!pa || !pa.padraoCorte) return null; return { id: pa.id, preench: pa.padraoCorte, cor: l(pa.corCorte, "#000000") }; }
function ga(pa) { if (!pa || !pa.padraoSup) return null; return { id: pa.id, preench: pa.padraoSup, cor: l(pa.corSup, "#000000") }; }
function ha(pa) { var qa = x(pa); return { cor: qa.cor, opacidade: Math.round((1 - qa.transparencia / 100) * 1000) / 1000 }; }
function ia(pa) {
var qa = pa && x(pa); if (!qa || !(qa.massa > 0)) return null;
var ra = h("BimPeso", "./bimpeso.js"), sa = ra && ra.G ? ra.G : 9.80665;
return { kNm3: qa.massa * sa / 1000, ref: "material do projeto \"" + qa.nome + "\": " + qa.massa + " kg/m³" + (qa.massaRef ? " (" + qa.massaRef + ")" : "") };
}
var ja = "<Por categoria>";
function ka(pa) {
return [{ id: "", rotulo: ja }].concat(b(pa).filter(function (qa) { return qa && qa.id; }).slice().sort(function (qa, ra) { return j(qa.nome) < j(ra.nome) ? -1 : 1; }).map(function (qa) { return { id: qa.id, rotulo: qa.nome }; }));
}
var la = "orcapro-materiais-projeto";
function ma(pa, qa) {
var ra = b(pa).map(function (sa) { var ta = x(sa); delete ta.id; delete ta.obraId; return ta; });
return JSON.stringify({ formato: la, versao: 1, gerado: (qa && qa.agora) || new Date().toISOString(), obra: c(qa && qa.obra), materiais: ra }, null, 1);
}
function na(pa, qa, ra) {
ra = ra || {};
var sa = null;
try { sa = typeof pa === "string" ? JSON.parse(pa) : pa; } catch (ya) { return { ok: false, erro: "O arquivo não é um JSON válido." }; }
if (!sa || sa.formato !== la || !b(sa.materiais).length) return { ok: false, erro: "O arquivo não é uma biblioteca de materiais do OrçaPRO (.json exportado daqui)." };
var ta = [], ua = [], va = [], wa = {}, xa = b(qa).slice();
sa.materiais.forEach(function (ya, za) {
if (!ya || !c(ya.nome).trim()) { va.push("material " + (za + 1) + ": sem nome"); return; }
var Aa = j(ya.nome); if (wa[Aa]) { va.push("\"" + ya.nome + "\" repetido no arquivo"); return; } wa[Aa] = 1;
if (ya.codigo && !U(ya.codigo, ra.idxSinapi).ok) { ya = JSON.parse(JSON.stringify(ya)); ya.codigo = ""; va.push("\"" + ya.nome + "\": código fora do mapa SINAPI — ficou pendente"); }
var Ba = z(xa, ya.nome);
if (Ba) { var Ca = x(ya); Ca.id = Ba.id; Ca.obraId = Ba.obraId; Ca.criado = Ba.criado; Ca.origem = Ba.origem || Ca.origem; ua.push(E(Ca, ra)); }
else { var Da = F(xa, ya, { obraId: ra.obraId, agora: ra.agora }); if (Da.ok) { Da.mat.origem = "importado"; ta.push(Da.mat); xa.push(Da.mat); } else va.push(Da.erro); }
});
return { ok: true, criar: ta, atualizar: ua, erros: va };
}
var oa = {
CLASSES: m, PADROES: q, CAMPOS: v, FAIXA: s, AP_PADRAO: t, POR_CATEGORIA: ja, FORMATO: la, MASSA_MAX: u,
chaveNome: j, normalizar: x, plano: y, porNome: z, porId: A, nomeLivre: B, novoId: D,
novo: F, duplicar: G, renomear: H, alterar: I,
classeDoRA: J, massaPelaTabela: K, doRA: L, daFamilia: Q, daFamiliaOrigem: O, intocado: P, usarBase: R,
indiceSinapi: T, validarCodigo: U,
pecas: V, materialDasPecas: W, usos: X, contagem: Y, podeApagar: Z, opsAplicar: _, opsSubstituir: $,
parametrosRender: ba, paraThree: ca, ifcEstilo: da, ifcOpts: ea, estiloCorte: fa, estiloSuperficie: ga,
sombreamento: ha, densidade: ia, opcoesProps: ka, hexInt: aa,
exportar: ma, importar: na
};
a.BimMateriais = oa;
if (typeof module !== "undefined" && module.exports) module.exports = oa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
