/*RA:4174f7d19281009f297913a2ca2c2c8f:b8ee5901f73bc6ab9beb9354c1a81909*/
(function (a) {
"use strict";
var b = function (Za, _a) { return Za != null && Object.prototype.hasOwnProperty.call(Za, _a); };
var c = function (Za) { return JSON.stringify(Za); };
function d(Za) { return Za === undefined ? undefined : JSON.parse(JSON.stringify(Za)); }
function e(Za) { return Array.isArray(Za) ? Za : []; }
function f(Za) { return Za == null ? "" : String(Za).trim(); }
function g() { return a.Orcamento; }
function h() { return a.Cronograma; }
function i() { return a.Proposta; }
function j(Za) {
var _a = a.Util;
if (_a && _a.num) return _a.num(Za);
var $a = Number(Za); return isFinite($a) ? $a : 0;
}
function k(Za) {
Za = String(Za == null ? "" : Za).toLowerCase();
try { Za = Za.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (_a) {}
return Za.replace(/\s+/g, " ").trim();
}
function l() { try { return a.Util.agoraISO(); } catch (Za) { return new Date().toISOString(); } }
function m(Za, _a) {
try { return a.Util.fmtNum(Za, _a == null ? 2 : _a); } catch ($a) { return String(Za); }
}
function n(Za) {
try { return a.Util.unidadeExibir(Za); } catch (_a) { return String(Za == null ? "" : Za); }
}
function o(Za) { return Math.ceil(Za / 1024); }
function p(Za) {
try { return unescape(encodeURIComponent(String(Za))).length; } catch (_a) { return String(Za).length * 3; }
}
var q = /[\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0]/g;
var r = /[^\t\n\x20-\x7e\u00a0-\u00ff\u2010-\u2015\u2018-\u201f\u2022\u2026\u2030\u2032\u2033\u2044\u20ac\u2122\u2190-\u2193\u2212\u2248\u2264\u2265]/g;
var s = /<\s*[A-Za-z\/!?]/;
function t(Za) { return String(Za).replace(/</g, "\u2039").replace(/>/g, "\u203a"); }
function u(Za) {
Za = String(Za == null ? "" : Za).replace(q, "").replace(/([A-Za-z\u00c0-\u00ff])[\u00b2\u00b3\u00b9]/g, "$1");
try { Za = Za.normalize("NFKC"); } catch (_a) {}
return Za;
}
function v(Za) { var _a = Za.charCodeAt(0).toString(16).toUpperCase(); while (_a.length < 4) _a = "0" + _a; return "U+" + _a; }
function w(Za, _a) {
var $a = {}, ab = [], bb;
e(_a).forEach(function (eb) { eb = String(eb == null ? "" : eb); for (var fb = 0; fb < eb.length; fb++) $a[eb.charAt(fb)] = 1; });
var cb = String(Za == null ? "" : Za).match(r) || [];
for (bb = 0; bb < cb.length; bb++) { var db = v(cb[bb]); if (!b($a, cb[bb]) && ab.indexOf(db) < 0) ab.push(db); }
return ab;
}
function x(Za, _a, $a) {
if (s.test(Za)) return "traz marcação HTML (<…>) — não entra em texto que vai ao cliente";
var ab = w(Za, [_a, $a]);
if (ab.length) return "caractere fora do alfabeto (" + ab.slice(0, 3).join(", ") + ") — letra de outro alfabeto ou dígito que imita número não entra; peça de novo";
return "";
}
function y(Za, _a) {
Za = String(Za == null ? "" : Za).replace(q, "").replace(/\r\n?/g, "\n");
Za = Za.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
if (!_a) Za = Za.replace(/\s+/g, " ");
else Za = Za.replace(/[ \t]+\n/g, "\n");
return Za.trim();
}
function z(Za, _a) {
Za = String(Za == null ? "" : Za).replace(/\s+/g, " ").trim();
return Za.length > _a ? Za.slice(0, _a - 1) + "…" : Za;
}
var A = {
contextoCaracteres: 20000,
corpoBytes: 64 * 1024,
pedidoCaracteres: 1500,
opsPorResposta: 30,
memoriaContexto: 1500,
textoContexto: 6000,
desfazerBytes: 20000,
historico: 10,
pedidoHistorico: 300,
descricaoContexto: 100,
nome: 120,
texto: 4000,
memoria: 3000,
motivo: 200,
diasMin: 1, diasMax: 999,
equipesMin: 1, equipesMax: 50,
lagMax: 120,
predsMax: 20,
medidaMax: 100000,
quantidadeMax: 1000000,
fatorQuantidade: 3
};
var B = "O pedido e os textos selecionados vão ao provedor de IA. Custos, BDI e dados do cliente não vão.";
var C = "Refine a duração de cada etapa pelo porte dos serviços. Não mexa no que eu defini.";
var D = ["apresentacao", "incluso", "excluso", "garantia", "premissas", "metodologia", "respContratada", "respContratante"];
var E = {
apresentacao: "Apresentação", incluso: "Está incluso", excluso: "Não está incluso", garantia: "Garantia",
premissas: "Premissas", metodologia: "Metodologia",
respContratada: "Responsabilidades da contratada", respContratante: "Responsabilidades do contratante"
};
var F = {
condicoesPagamento: "condições de pagamento são dinheiro — ficam com você, no modal Dados",
prazoExecucao: "prazo de execução é promessa ao cliente — fica com você (o cronograma dá o número)",
validadeProposta: "validade da proposta fica com você, no modal Dados",
validadeDias: "validade da proposta fica com você, no modal Dados",
linkPlanilha: "o link da planilha fica com você, no modal Dados"
};
var G = [
{ op: "alterar_quantidade", grupo: "planilha", campos: ["itemId", "forma", "dados", "motivo"],
regra: "a quantidade sai da FORMA e das MEDIDAS (lista de formas); nunca um número pronto" },
{ op: "criar_etapa", grupo: "planilha", campos: ["ref", "nome", "motivo"],
regra: "ref = \"novo:1\", \"novo:2\"… declarado ANTES de ser usado por outra mudança" },
{ op: "renomear_etapa", grupo: "planilha", campos: ["etapaId", "para", "motivo"] },
{ op: "criar_subetapa", grupo: "planilha", campos: ["ref", "etapaId", "nome", "motivo"],
regra: "etapaId pode ser o ref de uma etapa criada antes nesta resposta" },
{ op: "renomear_subetapa", grupo: "planilha", campos: ["subEtapaId", "para", "motivo"] },
{ op: "mover_item_para_subetapa", grupo: "planilha", campos: ["itemId", "subEtapaId", "motivo"],
regra: "só dentro da MESMA etapa; subEtapaId pode ser o ref de uma subetapa criada antes" },
{ op: "definir_duracao", grupo: "cronograma", campos: ["alvoId", "dias", "motivo"],
regra: "dias inteiro de 1 a 999; subetapa só no cronograma executivo" },
{ op: "definir_dependencia", grupo: "cronograma", campos: ["alvoId", "preds", "lags", "tipos", "motivo"],
regra: "preds = lista de ids ([] = sem dependência); subetapa só depende de subetapa da MESMA etapa; tipos {predId:\"II\"} só entre subetapas" },
{ op: "marcar_marco", grupo: "cronograma", campos: ["alvoId", "motivo"] },
{ op: "definir_equipes", grupo: "cronograma", campos: ["folhaId", "n", "motivo"], regra: "n inteiro de 1 a 50" },
{ op: "alterar_texto", grupo: "documentos", campos: ["campo", "para", "motivo"],
regra: "campo ∈ " + D.join(", ") + "; nenhum número, %, R$ ou data que não esteja no texto atual ou no pedido; use [preencher: …] no que faltar" },
{ op: "alterar_memoria_calculo", grupo: "documentos", campos: ["itemId", "para", "motivo"],
regra: "só a redação; nenhum número que não esteja na memória atual ou no pedido" }
];
var H = {};
G.forEach(function (Za) { H[Za.op] = Za; });
var I = {
remover_item: "remover serviço fica com você, na planilha — fora desta entrega da IA",
marcar_opcional: "marcar etapa como opcional muda o total da proposta — fica com você, na planilha",
adicionar_servico: "serviço novo entra pela busca da base (código e preço vêm da base) — fora desta entrega da IA",
alterar_pagina_modelo: "modelo de proposta se edita no módulo Modelos de Proposta — fora desta entrega da IA",
definir_parametro: "início, dias por semana, feriados e paralelismo ficam com você, na aba Parâmetros",
mover_etapa: "reordenar etapas muda as datas da obra — fica com você, na planilha",
trocar_por_candidato: "trocar a composição é pela busca da base — fora desta entrega da IA",
alterar_descricao: "a descrição do serviço vem da base — fora desta entrega da IA",
alterar_texto_comercial: "use alterar_texto (condições de pagamento, prazo e validade ficam com você)"
};
var J = ["custo", "preco", "bdi", "cliente", "codigo", "competencia", "coeficiente", "encargo", "valor", "quantidade", "qtd", "total", "parcela"];
var K = { basefonte: 1, origem: 1, desonerado: 1, modocusto: 1, ajustes: 1, estadoaprovacao: 1, historicoaprovacao: 1, fechamento: 1, uf: 1 };
function L(Za) { return k(Za).replace(/[^a-z0-9]/g, ""); }
function M(Za) {
var _a = L(Za);
if (b(K, _a)) return true;
for (var $a = 0; $a < J.length; $a++) if (_a.indexOf(J[$a]) === 0) return true;
return false;
}
function N(Za, _a, $a) {
if (!Za || typeof Za !== "object" || (_a || 0) > 5) return "";
var ab = Object.keys(Za);
for (var bb = 0; bb < ab.length; bb++) {
var cb = ab[bb];
if (!$a && M(cb)) return L(cb) || "?";
var db = N(Za[cb], (_a || 0) + 1, !(_a || 0) && (cb === "lags" || cb === "tipos"));
if (db) return db;
}
return "";
}
function O(Za) {
if (typeof Za === "number") return isFinite(Za) ? Za : null;
if (typeof Za === "string") {
var _a = Za.trim();
if (/^-?\d+$/.test(_a)) return parseInt(_a, 10);
if (/^-?\d+,\d+$/.test(_a)) return parseFloat(_a.replace(",", "."));
}
return null;
}
function P(Za, _a, $a) { return Za !== null && Math.floor(Za) === Za && Za >= _a && Za <= $a; }
var Q = {
dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12,
treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19,
vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90,
cem: 100, cento: 100, duzentos: 200, duzentas: 200, trezentos: 300, trezentas: 300, quatrocentos: 400,
quatrocentas: 400, quinhentos: 500, quinhentas: 500, seiscentos: 600, seiscentas: 600, setecentos: 700,
setecentas: 700, oitocentos: 800, oitocentas: 800, novecentos: 900, novecentas: 900, mil: 1000,
milhao: 1000000, milhoes: 1000000, bilhao: 1000000000, bilhoes: 1000000000, dezena: 10, dezenas: 10,
duzia: 12, duzias: 12, centena: 100, centenas: 100, dobro: 2, triplo: 3, metade: 0.5
};
var R = Q;
function S(Za) {
var _a = u(Za), $a = {};
_a.replace(/\d+(?:[.,:\/\-]\d+)*/g, function (ab) { $a[ab] = 1; return ab; });
k(_a).replace(/[a-z]+/g, function (ab) { if (b(R, ab)) $a["#" + ab] = 1; return ab; });
return $a;
}
function T(Za, _a, $a) {
var ab = S(Za), bb = S(_a), cb = S($a), db = [];
Object.keys(ab).forEach(function (eb) { if (!b(bb, eb) && !b(cb, eb)) db.push(eb.charAt(0) === "#" ? eb.slice(1) : eb); });
return db;
}
function U(Za) { return String(Math.round(Number(Za) * 1e6) / 1e6); }
function V(Za) {
if (/^\d+$/.test(Za)) return [U(Za)];
if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(Za)) return [U(Za.replace(/\./g, "").replace(",", "."))];
if (/^\d+,\d+$/.test(Za)) return [U(Za.replace(",", "."))];
if (/^\d+\.\d+$/.test(Za)) return [U(Za)];
return Za.split(/[.,:\/\-]/).filter(function (_a) { return _a; }).map(U);
}
function W(Za) {
var _a = u(Za), $a = {};
function ab(bb) { $a[bb] = (b($a, bb) ? $a[bb] : 0) + 1; }
(_a.match(/\d+(?:[.,:\/\-]\d+)*/g) || []).forEach(function (bb) { V(bb).forEach(ab); });
(k(_a).match(/[a-z]+/g) || []).forEach(function (bb) { if (b(Q, bb)) ab(U(Q[bb])); });
return $a;
}
function X(Za, _a, $a) {
var ab = {}, bb = {}, cb = [], db = [];
e($a).forEach(function (fb) { var gb = W(fb); for (var hb in gb) if (b(gb, hb)) ab[hb] = (b(ab, hb) ? ab[hb] : 0) + gb[hb]; });
e(_a && _a.campos).forEach(function (fb) { if (fb && fb.padrao != null) bb[fb.id] = fb.padrao; });
function eb(fb) { if (b(ab, fb) && ab[fb] > 0) { ab[fb]--; return true; } return false; }
Object.keys(Za).forEach(function (fb) {
var gb = Za[fb];
if (gb === 0 || gb === 1 || (b(bb, fb) && U(bb[fb]) === U(gb))) return;
if (!eb(U(gb))) cb.push(fb);
});
cb.forEach(function (fb) { var gb = Za[fb]; if (!eb(U(gb * 100)) && !eb(U(gb * 1000))) db.push(fb + " = " + String(gb).replace(".", ",")); });
return db;
}
function Y(Za) { return t(z(String(Za == null ? "" : Za).replace(q, ""), A.motivo)); }
function Z(Za, _a, $a) {
if (!Za) return "nome vazio";
if (Za.length > A.nome) return "nome longo demais (" + Za.length + " caracteres; o teto é " + A.nome + ")";
var ab = x(Za, _a, $a);
if (ab) return ab;
var bb = T(Za, _a, $a);
if (bb.length) return "número novo que você não escreveu (" + bb.slice(0, 4).join(", ") + ") — número só entra se estiver no nome atual ou no seu pedido";
return "";
}
function _(Za, _a) {
var $a = e(Za && Za.etapas);
for (var ab = 0; ab < $a.length; ab++) if ($a[ab] && $a[ab].id === _a) return { etapa: $a[ab], ei: ab };
return null;
}
function $(Za, _a) {
var $a = e(Za && Za.etapas);
for (var ab = 0; ab < $a.length; ab++) {
var bb = e($a[ab] && $a[ab].itens);
for (var cb = 0; cb < bb.length; cb++) if (bb[cb] && bb[cb].id === _a) return { etapa: $a[ab], it: bb[cb], ei: ab, ii: cb };
}
return null;
}
function aa(Za, _a) {
var $a = e(Za && Za.etapas);
for (var ab = 0; ab < $a.length; ab++) {
var bb = e($a[ab] && $a[ab].subetapas);
for (var cb = 0; cb < bb.length; cb++) if (bb[cb] && bb[cb].id === _a) return { etapa: $a[ab], sub: bb[cb], ei: ab };
}
return null;
}
function ba(Za) {
var _a = Za && Za.it && Za.it.subEtapaId ? String(Za.it.subEtapaId) : "";
if (!_a) return "";
return e(Za.etapa.subetapas).some(function ($a) { return $a && $a.id === _a; }) ? _a : "";
}
function ca(Za, _a) { return (Za && Za[_a] && typeof Za[_a] === "object" && !Array.isArray(Za[_a])) ? Za[_a] : {}; }
function da(Za, _a) { if (!Za[_a] || typeof Za[_a] !== "object" || Array.isArray(Za[_a])) Za[_a] = {}; return Za[_a]; }
function ea(Za, _a) { return b(Za, _a) ? { v: d(Za[_a]) } : {}; }
function fa(Za, _a, $a) { if ($a && b($a, "v")) Za[_a] = d($a.v); else delete Za[_a]; }
function ga(Za) {
var _a = {};
if (!Za || typeof Za !== "object") return _a;
Object.keys(Za).sort().forEach(function ($a) { _a[$a] = Za[$a]; });
return _a;
}
function ha(Za) { return !!(Za && Za.exec && Za.exec.rede === true); }
function ia(Za, _a) {
if (!_a || (Za && Za.cronograma === _a)) return Za;
var $a = {};
for (var ab in Za) if (b(Za, ab)) $a[ab] = Za[ab];
$a.cronograma = _a;
return $a;
}
function ja(Za, _a) {
var $a = h();
if (!_a || !$a || typeof $a.prepararEdicao !== "function" || typeof $a._temSombra !== "function" || !$a._temSombra({ cronograma: _a })) return _a;
var ab = d(_a);
try { $a.prepararEdicao(ab, { orc: Za }); } catch (bb) {}
return ab;
}
function ka(Za, _a, $a, ab) {
var bb = h();
return (bb && typeof bb.travaGravador === "function") ? bb.travaGravador(Za, _a, $a, ab) : null;
}
function la(Za, _a) {
if (_(Za, _a)) return "etapa";
if (aa(Za, _a)) return "folha";
if (/~g$/.test(_a) && _(Za, _a.slice(0, -2))) return "folha";
return null;
}
function ma(Za, _a) {
var $a = ca(Za, "predecessoras"), ab = ca(Za, "lags"), bb = ca(Za, "tipos"), cb = {};
var db = b($a, _a) && Array.isArray($a[_a]) ? $a[_a].slice() : null;
var eb = b(bb, _a) ? bb[_a] : null;
if (eb && typeof eb === "object") Object.keys(eb).forEach(function (fb) { if (String(eb[fb]).toUpperCase() === "II") cb[fb] = "II"; });
return { preds: db, lags: ga(b(ab, _a) ? ab[_a] : null), tipos: ga(cb) };
}
function na(Za) {
if (!Za) return "";
return c({ p: Za.preds === null || Za.preds === undefined ? null : Za.preds.slice().sort(), l: ga(Za.lags), t: ga(Za.tipos) });
}
var oa = 60;
var pa = "motivo não guardado (limite do plano)";
function qa(Za) {
var _a = 0;
function $a(bb) { if (bb && typeof bb === "object" && !Array.isArray(bb)) Object.keys(bb).forEach(function (cb) { if (typeof bb[cb] === "string" && bb[cb].trim()) _a++; }); }
$a(ca(Za, "iaMotivos"));
$a(ca(ca(Za, "sub"), "iaMotivos"));
var ab = ca(ca(Za, "exec"), "anterior");
Object.keys(ab).forEach(function (bb) { if (ab[bb] && typeof ab[bb].ia === "string" && ab[bb].ia.trim()) _a++; });
return _a;
}
function ra(Za, _a, $a) {
var ab = _a === "etapa" ? ca(Za, "iaMotivos") : ca(ca(Za, "sub"), "iaMotivos");
return b(ab, $a) && typeof ab[$a] === "string" && !!ab[$a].trim();
}
function sa(Za, _a, $a) {
var ab = $a.indexOf(":"), bb = $a.slice(0, ab), cb = $a.slice(ab + 1), db;
if (bb === "q") { db = $(Za, cb); return db ? { q: j(db.it.quantidade), p: !!db.it.qtdPendente, m: String(db.it.memoriaCalculo || "") } : undefined; }
if (bb === "m") { db = $(Za, cb); return db ? String(db.it.memoriaCalculo || "") : undefined; }
if (bb === "si") { db = $(Za, cb); return db ? ba(db) : undefined; }
if (bb === "en") { db = _(Za, cb); return db ? String(db.etapa.nome || "") : undefined; }
if (bb === "sn") { db = aa(Za, cb); return db ? String(db.sub.nome || "") : undefined; }
if (bb === "t") return g().textoComercial(Za, cb);
var eb = la(Za, cb);
if (!eb) return undefined;
var fb = _a || {}, gb = eb === "etapa" ? fb : ca(fb, "sub");
if (bb === "d") {
var hb = ca(gb, "duracoes"), ib = ca(gb, eb === "etapa" ? "duracoesAgente" : "agente");
return { v: b(hb, cb) && j(hb[cb]) > 0 ? j(hb[cb]) : null, ag: b(ib, cb) && ib[cb] ? String(ib[cb]) : null };
}
if (bb === "p") return ma(gb, cb);
if (bb === "mk") { var jb = ca(gb, "marcos"); return b(jb, cb) && jb[cb] === true; }
if (bb === "eq") { var kb = ca(ca(fb, "sub"), "equipes"); return b(kb, cb) && j(kb[cb]) >= 1 ? j(kb[cb]) : null; }
return undefined;
}
function ta(Za, _a) {
var $a = d(Za), ab = null, bb = [], cb = {}, db = {}, eb = null;
try { ab = g().calcular($a); } catch (fb) { ab = null; }
if (_a && h() && h().estimar) {
try { eb = h().estimar(d(Za), null, { eap: true, calc: ab }); bb = e(eb.atividades); } catch (fb) { eb = null; bb = []; }
}
if (!bb.length && h() && h().eap) { try { bb = h().eap($a, ab) || []; } catch (fb) { bb = []; } }
bb.forEach(function (fb) { if (!b(cb, fb.id)) cb[fb.id] = fb; db[fb.id] = fb.numero; });
e(Za && Za.etapas).forEach(function (fb, gb) { if (fb) db[fb.id] = String(gb + 1); });
return { nos: bb, porId: cb, num: db, calc: ab, r: eb };
}
function ua(Za, _a) {
var $a = Za.porId[_a];
if (!$a) return null;
if ($a.tipo === "etapa") return "etapa";
if ($a.tipo === "subetapa" || $a.tipo === "soltos") return "folha";
return null;
}
function va(Za, _a) {
var $a = Za.porId[_a], ab = 0;
if (!$a) return 0;
Za.nos.forEach(function (bb) {
if (bb.tipo !== "servico" || bb.semBase) return;
if ($a.tipo === "etapa" ? bb.etapaId === _a : bb.paiId === _a) ab++;
});
return ab;
}
function wa(Za, _a) { var $a = Za.porId[_a]; return $a ? String($a.nome || "") : ""; }
function xa(Za) { return { ok: false, erro: Za }; }
function ya(Za, _a) { return za(_a) ? (b(Za.refs, _a) ? Za.refs[_a] : null) : _a; }
function za(Za) { return /^novo:\d{1,3}$/.test(String(Za == null ? "" : Za)); }
function Aa(Za, _a) {
var $a = { etapas: 0, folhas: {} };
try {
var ab = d(ia(Za, _a)), bb = null;
try { bb = g().calcular(d(ab)); } catch (db) { bb = null; }
var cb = h().estimar(ab, null, { eap: true, calc: bb });
e(cb.etapas).forEach(function (db) { if (db.cicloDep) $a.etapas++; });
e(cb.exec && cb.exec.avisos).forEach(function (db) { if (db && db.tipo === "ciclo") $a.folhas[db.etapaId] = e(db.folhas).length; });
} catch (db) { $a.erro = String((db && db.message) || db); }
return $a;
}
function Ba(Za, _a, $a, ab) {
var bb = g(), cb, db, eb, fb, gb, hb = ha(_a);
function ib(Kb) { if (ab.registrar) ab.registrar(Kb); }
switch ($a.op) {
case "alterar_quantidade":
cb = $(Za, $a.itemId);
if (!cb) return xa("o serviço não existe mais no orçamento");
var jb = bb.calcularMemoria($a.forma, $a.dados);
if (!jb || !jb.ok) return xa((jb && jb.erro) || "a conta não fechou");
if (!(jb.qtd > 0)) return xa("a conta deu zero — quantidade zero não entra");
if (cb.it.unidade && jb.unidade && !bb.unidadeCompativel(cb.it.unidade, jb.unidade)) {
return xa("a conta dá " + n(jb.unidade) + " e o serviço é em " + n(cb.it.unidade) + " — unidade incompatível");
}
ib({ t: "qtd", etapaId: cb.etapa.id, itemId: cb.it.id,
antes: { q: j(cb.it.quantidade), p: !!cb.it.qtdPendente, m: b(cb.it, "memoriaCalculo") ? String(cb.it.memoriaCalculo) : null },
para: { q: jb.qtd, m: String(jb.texto || "") } });
var kb = bb.aplicarMemoriaQuantidade(Za, cb.etapa.id, cb.it.id, jb);
return kb && kb.ok ? { ok: true } : xa((kb && kb.erro) || "não consegui subir a quantidade");
case "criar_etapa":
var lb = null;
if (!ab.codigosFeitos) {
ab.codigosFeitos = true;
var mb = e(Za.etapas).map(function (Kb) { return { id: Kb.id, codigo: Kb.codigo }; });
if (!mb.every(function (Kb, Lb) { return String(Kb.codigo) === String(Lb + 1) + ".0"; })) lb = mb;
}
bb.addEtapa(Za, $a.nome);
var nb = Za.etapas[Za.etapas.length - 1];
ab.refs[$a.ref] = nb.id;
var ob = { t: "criarEtapa", etapaId: nb.id, nome: nb.nome };
if (lb) ob.codigos = lb;
ib(ob);
return { ok: true, id: nb.id };
case "criar_subetapa":
eb = ya(ab, $a.etapaId);
if (!eb || !_(Za, eb)) return xa("a etapa da subetapa não existe");
var pb = bb.addSubEtapa(Za, eb, $a.nome, false);
if (!pb) return xa("não consegui criar a subetapa");
ab.refs[$a.ref] = pb.id;
ib({ t: "criarSub", etapaId: eb, subId: pb.id, nome: pb.nome });
return { ok: true, id: pb.id };
case "renomear_etapa":
cb = _(Za, $a.etapaId);
if (!cb) return xa("a etapa não existe mais");
ib({ t: "nomeEtapa", etapaId: $a.etapaId, antes: String(cb.etapa.nome || ""), para: $a.para });
bb.renomearEtapa(Za, $a.etapaId, $a.para);
return cb.etapa.nome === $a.para ? { ok: true } : xa("não consegui renomear a etapa");
case "renomear_subetapa":
db = aa(Za, $a.subEtapaId);
if (!db) return xa("a subetapa não existe mais");
ib({ t: "nomeSub", etapaId: db.etapa.id, subId: $a.subEtapaId, antes: String(db.sub.nome || ""), para: $a.para });
bb.renomearSubEtapa(Za, db.etapa.id, $a.subEtapaId, $a.para);
return db.sub.nome === $a.para ? { ok: true } : xa("não consegui renomear a subetapa");
case "mover_item_para_subetapa":
cb = $(Za, $a.itemId);
if (!cb) return xa("o serviço não existe mais no orçamento");
eb = ya(ab, $a.subEtapaId);
db = eb ? aa(Za, eb) : null;
if (!db) return xa("a subetapa de destino não existe");
if (db.etapa.id !== cb.etapa.id) return xa("só dentro da mesma etapa — a subetapa é de outra etapa");
if (!b(ab.ordemFeita, cb.etapa.id)) {
ab.ordemFeita[cb.etapa.id] = true;
var qb = {};
e(cb.etapa.itens).forEach(function (Kb) { if (Kb.subEtapaId) qb[Kb.id] = String(Kb.subEtapaId); });
ib({ t: "ordem", etapaId: cb.etapa.id, ids: e(cb.etapa.itens).map(function (Kb) { return Kb.id; }), subs: qb });
}
ib({ t: "mover", etapaId: cb.etapa.id, itemId: cb.it.id, de: ba(cb), para: eb });
bb.moverItemParaSub(Za, cb.etapa.id, cb.it.id, eb);
return String(cb.it.subEtapaId || "") === eb ? { ok: true } : xa("não consegui mover o serviço");
case "definir_duracao":
eb = $a.alvoId; fb = la(Za, eb);
if (!fb) return xa("a etapa/subetapa não existe mais");
if (fb === "folha" && !hb) return xa("subetapa só tem duração própria no cronograma executivo");
gb = fb === "etapa" ? _a : da(_a, "sub");
var rb = da(gb, "duracoes"), sb = da(gb, fb === "etapa" ? "duracoesAgente" : "agente"), tb = da(gb, "iaMotivos");
ib({ t: "dur", nivel: fb, id: eb, antes: { v: ea(rb, eb), ag: ea(sb, eb), m: ea(tb, eb) }, para: $a.dias });
rb[eb] = $a.dias; sb[eb] = "ia";
var ub = !ab.plano || ra(_a, fb, eb) || qa(_a) < oa;
if ($a.motivo && ub) tb[eb] = $a.motivo;
else if ($a.motivo && fb === "etapa") tb[eb] = pa;
else delete tb[eb];
return { ok: true };
case "definir_dependencia":
eb = $a.alvoId; fb = la(Za, eb);
if (!fb) return xa("a etapa/subetapa não existe mais");
if (fb === "folha" && !hb) return xa("dependência entre subetapas só vale no cronograma executivo");
gb = fb === "etapa" ? _a : da(_a, "sub");
var vb = da(gb, "predecessoras"), wb = da(gb, "lags"), xb = da(gb, "iaProv");
var yb = fb === "folha" ? da(gb, "tipos") : null;
if (!ab.cic) ab.cic = Aa(Za, _a);
var zb = ab.cic, Ab = fb === "etapa" ? eb : (aa(Za, eb) ? aa(Za, eb).etapa.id : eb.slice(0, -2));
var Bb = { t: "dep", nivel: fb, id: eb, antes: { p: ea(vb, eb), l: ea(wb, eb), t: yb ? ea(yb, eb) : {}, prov: ea(xb, "p:" + eb) },
para: na({ preds: $a.preds, lags: $a.lags, tipos: $a.tipos }) };
ib(Bb);
vb[eb] = $a.preds.slice();
if (Object.keys($a.lags || {}).length) wb[eb] = d($a.lags); else delete wb[eb];
if (yb) { if (Object.keys($a.tipos || {}).length) yb[eb] = d($a.tipos); else delete yb[eb]; }
xb["p:" + eb] = ab.plano ? { v: Bb.para } : { v: Bb.para, m: $a.motivo || "" };
var Cb = Aa(Za, _a);
var Db = fb === "etapa" ? Cb.etapas > zb.etapas : (Cb.folhas[Ab] || 0) > (zb.folhas[Ab] || 0);
if (Db) {
fa(vb, eb, Bb.antes.p); fa(wb, eb, Bb.antes.l); if (yb) fa(yb, eb, Bb.antes.t); fa(xb, "p:" + eb, Bb.antes.prov);
return xa("cria dependência circular — o cronograma desenharia ignorando um elo");
}
ab.cic = Cb;
return { ok: true };
case "marcar_marco":
eb = $a.alvoId; fb = la(Za, eb);
if (!fb) return xa("a etapa/subetapa não existe mais");
if (fb === "folha" && !hb) return xa("marco de subetapa só vale no cronograma executivo");
gb = fb === "etapa" ? _a : da(_a, "sub");
var Eb = da(gb, "marcos");
ib({ t: "marco", nivel: fb, id: eb, antes: ea(Eb, eb) });
Eb[eb] = true;
return { ok: true };
case "definir_equipes":
eb = $a.folhaId;
if (la(Za, eb) !== "folha") return xa("equipes são por subetapa");
if (!hb) return xa("equipes por subetapa só valem no cronograma executivo");
var Fb = da(_a, "sub"), Gb = da(Fb, "equipes"), Hb = da(Fb, "iaProv");
ib({ t: "eq", id: eb, antes: { v: ea(Gb, eb), prov: ea(Hb, "eq:" + eb) }, para: $a.n });
Gb[eb] = $a.n; Hb["eq:" + eb] = ab.plano ? { v: $a.n } : { v: $a.n, m: $a.motivo || "" };
return { ok: true };
case "alterar_texto":
var Ib = bb.garantirComercial(Za);
ib({ t: "texto", campo: $a.campo, antes: ea(Ib, $a.campo), para: $a.para });
Ib[$a.campo] = $a.para;
return { ok: true };
case "alterar_memoria_calculo":
cb = $(Za, $a.itemId);
if (!cb) return xa("o serviço não existe mais no orçamento");
if (!String(cb.it.memoriaCalculo || "").trim()) return xa("o serviço não tem memória de cálculo");
ib({ t: "mem", etapaId: cb.etapa.id, itemId: cb.it.id, antes: ea(cb.it, "memoriaCalculo"), para: $a.para });
var Jb = bb.definirMemoriaTexto(Za, cb.etapa.id, cb.it.id, $a.para);
return Jb && Jb.ok ? { ok: true } : xa("não consegui gravar a memória");
}
return xa("operação desconhecida");
}
var Ca = { planilha: "a planilha", cronograma: "o cronograma", documentos: "os textos da proposta" };
var Da = { usuario: "você", ia: "IA", exec: "produtividade SINAPI", subetapas: "subetapas", estimado: "estimado", marco: "marco", semBase: "sem serviço" };
function Ea(Za, _a, $a) {
if (!Za || Za.preds === null || Za.preds === undefined) return "a anterior (padrão)";
if (!Za.preds.length) return "nenhuma (começa no início " + ($a === "folha" ? "da etapa" : "da obra") + ")";
return Za.preds.map(function (ab) {
var bb = _a.num[ab] || z(wa(_a, ab), 20) || "?";
if (Za.tipos && Za.tipos[ab] === "II") bb += "II";
if (Za.lags && b(Za.lags, ab)) { var cb = j(Za.lags[ab]); bb += (cb >= 0 ? "+" : "") + cb; }
return bb;
}).join(", ");
}
function Fa(Za) {
var _a = Za && Za.opts ? Za.opts.iaResumo : null;
return !!(Za && Za.opts && Za.opts.cronAlvo && _a && typeof _a === "object" && _a.origem === 1);
}
function Ga(Za, _a, $a, ab) {
var bb = ab.S, cb = ab.info, db = ab.pedido;
function eb(vc) { return { recusa: vc }; }
if (!_a || typeof _a !== "object" || Array.isArray(_a)) return eb("mudança em formato inválido");
var fb = String(_a.op == null ? "" : _a.op);
if (b(I, fb)) return eb(I[fb]);
var gb = b(H, fb) ? H[fb] : null;
if (!gb) return eb("operação fora do catálogo desta entrega (" + z(fb, 40) + ")");
if (gb.grupo !== bb.alvo) return eb("fora do que foi pedido — o pedido era sobre " + (Ca[bb.alvo] || bb.alvo));
if (fb === "alterar_memoria_calculo" && !bb.memoria) return eb("a memória de cálculo não foi enviada neste pedido");
var hb = N(_a, 0);
if (hb) return eb("a mudança traz o campo \"" + z(hb, 40) + "\" — a IA não mexe em preço, custo, código, BDI, quantidade digitada nem dados do cliente; recusada inteira");
var ib = Y(_a.motivo);
var jb = { idx: $a, op: null, rotulo: "", grupo: gb.grupo, chave: null, de: null, para: null, deTexto: "", paraTexto: "",
marcadaPorPadrao: true, motivo: ib, dependeDe: [] };
var kb = null, lb = [], mb = [];
if (_a.dependeDe !== undefined && _a.dependeDe !== null) {
var nb = _a.dependeDe;
if (!Array.isArray(nb)) return eb("\"dependeDe\" tem de ser uma lista de posições desta mesma resposta ([] = nenhuma)");
if (nb.length > A.opsPorResposta) return eb("\"dependeDe\" traz " + nb.length + " posições — o teto é " + A.opsPorResposta + ", o tamanho máximo da resposta");
var ob = {}, pb, qb;
for (pb = 0; pb < nb.length; pb++) {
qb = nb[pb];
if (typeof qb !== "number" || !isFinite(qb) || Math.floor(qb) !== qb) {
return eb("\"dependeDe\" só aceita a posição da mudança na lista (número inteiro, contando de 0) — veio \"" + z(String(qb), 30) + "\"");
}
if (qb < 0) return eb("\"dependeDe\" traz a posição " + qb + " — posição na lista de mudanças começa em 0");
if (qb >= $a) return eb("\"dependeDe\" aponta para a posição " + qb + ", que não vem antes desta (posição " + $a + ") — a lista é aplicada em ordem, e depender do que vem depois não existe");
if (b(ob, qb)) return eb("\"dependeDe\" repete a posição " + qb);
ob[qb] = true;
}
for (pb = 0; pb < nb.length; pb++) {
if (b(ab.aceitasIdx, nb[pb])) lb.push(nb[pb]);
else mb.push(nb[pb]);
}
}
function rb(vc) {
if (!b(bb.v, vc)) return "fora do contexto enviado à IA — ela citou algo que não recebeu";
if (b(ab.usadas, vc)) return "a resposta mexe duas vezes no mesmo ponto — ficou só a primeira";
if (c(sa(ab.orc, ab.cron0, vc)) !== c(bb.v[vc])) return "mudou depois do pedido (alguém editou enquanto a IA respondia) — peça de novo";
return "";
}
var sb, tb, ub, vb, wb, xb, yb, zb, Ab = ha(ab.cron0), Bb, Cb;
switch (fb) {
case "alterar_quantidade":
sb = f(_a.itemId);
if (!b(bb.ids.itens, sb)) return eb("serviço fora do contexto enviado à IA");
tb = $(Za, sb);
if (!tb) return eb("o serviço não existe mais no orçamento");
if (g()._travadoOrgao && g()._travadoOrgao(Za, tb.it)) {
return eb("item da planilha do órgão — a quantidade está travada no modo licitação (se o edital permitir alterar, use 'Liberar edição' no painel Licitação)");
}
var Db = g().FORMAS_MEMORIA || {}, Eb = f(_a.forma);
if (!b(Db, Eb)) return eb("forma de cálculo fora da lista (" + z(Eb, 30) + ")");
if (!_a.dados || typeof _a.dados !== "object" || Array.isArray(_a.dados)) return eb("veio sem as medidas (dados)");
var Fb = e(Db[Eb].campos).map(function (vc) { return vc.id; }), Gb = {}, Hb = [];
for (var Ib in _a.dados) {
if (!b(_a.dados, Ib)) continue;
if (Fb.indexOf(Ib) < 0) { Hb.push(Ib); continue; }
var Jb = O(_a.dados[Ib]);
if (Jb === null) return eb("a medida \"" + z(Ib, 30) + "\" não veio como número literal — conta ou texto não entram");
if (Jb < 0) return eb("a medida \"" + z(Ib, 30) + "\" veio negativa");
if (!(Jb <= A.medidaMax)) return eb("a medida \"" + z(Ib, 30) + "\" veio grande demais (" + String(Jb) + "; o teto é " + m(A.medidaMax, 0) + ") — confira");
Gb[Ib] = Jb;
}
var Kb = X(Gb, Db[Eb], [db]);
if (Kb.length) return eb("número novo que você não escreveu (" + Kb.slice(0, 3).join("; ") + ") — cada medida tem de estar escrita no seu pedido, e um número escrito vale para UMA medida");
vb = rb("q:" + sb); if (vb) return eb(vb);
var Lb = g().calcularMemoria(Eb, Gb);
if (!Lb || !Lb.ok) return eb((Lb && Lb.erro) || "a conta não fechou");
if (!isFinite(Lb.qtd)) return eb("a conta saiu da escala — confira as medidas");
wb = bb.v["q:" + sb];
if (!wb.p && j(wb.q) === Lb.qtd && wb.m === String(Lb.texto || "")) return eb("já está assim — nada a mudar");
if (Lb.qtd > A.quantidadeMax && Lb.qtd > j(wb.q)) {
return eb("a conta dá " + m(Lb.qtd) + " " + n(tb.it.unidade) + " — acima de " + m(A.quantidadeMax, 0) + " a IA não sobe quantidade; se for isso mesmo, digite à mão, conferido");
}
jb.op = { op: fb, itemId: sb, forma: Eb, dados: Gb, motivo: ib };
jb.chave = "q:" + sb; jb.de = wb; jb.para = { q: Lb.qtd, m: String(Lb.texto || "") };
jb.rotulo = "Quantidade · " + (cb.num[sb] || "") + " " + z(tb.it.descricao, 60);
jb.deTexto = wb.p ? "pendente (sem quantidade)" : m(wb.q) + " " + n(tb.it.unidade);
jb.paraTexto = m(Lb.qtd) + " " + n(tb.it.unidade) + " — " + Db[Eb].rotulo;
jb.memoria = String(Lb.texto || "");
if (Hb.length) jb.nota = "medida(s) que não são desta forma foram ignoradas: " + Hb.slice(0, 5).join(", ");
var Mb = j(wb.q);
if (wb.p || !(Mb > 0)) {
jb.marcadaPorPadrao = false;
jb.motivoDesmarcada = "o serviço estava sem quantidade — confira as medidas antes de marcar";
} else if (Lb.qtd > Mb * A.fatorQuantidade || Lb.qtd * A.fatorQuantidade < Mb) {
var Nb = Lb.qtd >= Mb;
jb.marcadaPorPadrao = false;
jb.motivoDesmarcada = "a IA muda a quantidade de " + m(Mb) + " para " + m(Lb.qtd) + " " + n(tb.it.unidade) +
" (" + (Nb ? "×" : "÷") + m(Nb ? Lb.qtd / Mb : Mb / Lb.qtd, 1) + ") — confira as medidas antes de marcar";
}
break;
case "criar_etapa":
case "criar_subetapa":
Bb = f(_a.ref);
if (!za(Bb)) return eb("ref inválido — use \"novo:1\", \"novo:2\"…");
if (b(ab.refMeta, Bb)) return eb("o ref " + Bb + " foi declarado duas vezes");
var Ob = y(_a.nome, false);
Cb = Z(Ob, "", db); if (Cb) return eb(Cb);
if (fb === "criar_etapa") {
jb.op = { op: fb, ref: Bb, nome: Ob, motivo: ib };
jb.rotulo = "Nova etapa · " + z(Ob, 60);
kb = { ref: Bb, tipo: "etapa", nome: Ob };
} else {
var Pb = f(_a.etapaId), Qb, Rb;
if (za(Pb)) {
if (!b(ab.refMeta, Pb) || ab.refMeta[Pb].tipo !== "etapa") return eb("a etapa " + Pb + " não foi criada ANTES nesta resposta");
Qb = ab.refs[Pb]; jb.dependeDe.push(ab.refMeta[Pb].idx); Rb = "a nova etapa " + z(ab.refMeta[Pb].nome, 40);
} else {
if (!b(bb.ids.etapas, Pb)) return eb("etapa fora do contexto enviado à IA");
if (!_(Za, Pb)) return eb("a etapa não existe mais");
Qb = Pb; Rb = "a etapa " + (cb.num[Pb] || "") + " " + z(Ha(ab.orc, Pb), 40);
}
jb.op = { op: fb, ref: Bb, etapaId: Pb, nome: Ob, motivo: ib };
jb.rotulo = "Nova subetapa em " + Rb + " · " + z(Ob, 50);
kb = { ref: Bb, tipo: "subetapa", nome: Ob, etapaW: Qb };
}
jb.para = Ob; jb.deTexto = "—"; jb.paraTexto = Ob;
break;
case "renomear_etapa":
case "renomear_subetapa":
var Sb = fb === "renomear_etapa";
sb = f(Sb ? _a.etapaId : _a.subEtapaId);
if (za(sb)) return eb("renomear vale só para o que já existe");
if (!b(Sb ? bb.ids.etapas : bb.ids.subs, sb)) return eb((Sb ? "etapa" : "subetapa") + " fora do contexto enviado à IA");
if (Sb ? !_(Za, sb) : !aa(Za, sb)) return eb("a " + (Sb ? "etapa" : "subetapa") + " não existe mais");
vb = rb((Sb ? "en:" : "sn:") + sb); if (vb) return eb(vb);
wb = bb.v[(Sb ? "en:" : "sn:") + sb]; xb = y(_a.para, false);
Cb = Z(xb, wb, db); if (Cb) return eb(Cb);
if (xb === wb) return eb("já está assim — nada a mudar");
jb.op = Sb ? { op: fb, etapaId: sb, para: xb, motivo: ib } : { op: fb, subEtapaId: sb, para: xb, motivo: ib };
jb.chave = (Sb ? "en:" : "sn:") + sb; jb.de = wb; jb.para = xb; jb.deTexto = wb; jb.paraTexto = xb;
jb.rotulo = (Sb ? "Nome da etapa " : "Nome da subetapa ") + (cb.num[sb] || "");
if (Sb && ab.opts.obraComDiario) jb.nota = "o Portal do cliente ainda casa esta etapa pelo nome antigo até a próxima publicação";
break;
case "mover_item_para_subetapa":
sb = f(_a.itemId);
if (!b(bb.ids.itens, sb)) return eb("serviço fora do contexto enviado à IA");
tb = $(Za, sb);
if (!tb) return eb("o serviço não existe mais no orçamento");
var Tb = f(_a.subEtapaId), Ub, Vb;
if (za(Tb)) {
if (!b(ab.refMeta, Tb) || ab.refMeta[Tb].tipo !== "subetapa") return eb("a subetapa " + Tb + " não foi criada ANTES nesta resposta");
Ub = ab.refs[Tb]; jb.dependeDe.push(ab.refMeta[Tb].idx); Vb = "a nova subetapa " + z(ab.refMeta[Tb].nome, 40);
} else {
if (!b(bb.ids.subs, Tb)) return eb("subetapa fora do contexto enviado à IA");
Ub = Tb; Vb = z(Ia(ab.orc, Tb), 40);
}
ub = aa(Za, Ub);
if (!ub) return eb("a subetapa de destino não existe");
if (ub.etapa.id !== tb.etapa.id) return eb("só dentro da mesma etapa — o serviço é da etapa " + (cb.num[tb.etapa.id] || "") + " e a subetapa é de outra");
vb = rb("si:" + sb); if (vb) return eb(vb);
wb = bb.v["si:" + sb];
if (!za(Tb) && wb === Tb) return eb("o serviço já está nessa subetapa");
jb.op = { op: fb, itemId: sb, subEtapaId: Tb, motivo: ib };
jb.chave = "si:" + sb; jb.de = wb; jb.para = Tb;
jb.rotulo = "Mover " + (cb.num[sb] || "") + " " + z(tb.it.descricao, 50);
jb.deTexto = wb ? "em " + z(Ia(ab.orc, wb), 40) : "solto na etapa";
jb.paraTexto = "para " + Vb;
break;
case "definir_duracao":
case "definir_dependencia":
case "marcar_marco":
case "definir_equipes":
sb = f(fb === "definir_equipes" ? _a.folhaId : _a.alvoId);
if (!b(bb.ids.etapas, sb) && !b(bb.ids.folhas, sb)) return eb("fora do contexto enviado à IA");
yb = ua(cb, sb); zb = cb.porId[sb];
if (!yb) return eb("não existe no cronograma (subetapa sem serviços não tem prazo próprio)");
var Wb = ka(ab.cron0, sb, yb, ab.orc);
if (Wb) return eb(Wb);
if (fb === "definir_equipes" && yb !== "folha") return eb("equipes são por subetapa (a da obra fica nos Parâmetros)");
if (yb === "folha" && !Ab) return eb("subetapa só se edita no cronograma executivo — ligue \"Detalhar o prazo pelas subetapas\" e peça de novo");
var Xb = (cb.num[sb] || "") + " " + z(zb.nome, 50);
if (fb === "definir_duracao") {
var Yb = O(_a.dias);
if (Yb === null) return eb("dias não veio como número literal");
if (!P(Yb, A.diasMin, A.diasMax)) return eb("dias fora da faixa (inteiro de " + A.diasMin + " a " + A.diasMax + ")");
if (yb === "etapa" && Ab && zb.papel === "resumo") return eb("no cronograma executivo a duração desta etapa vem das subetapas — peça a mudança nas subetapas");
if (bb.v["mk:" + sb] === true) return eb("é marco (duração zero) — tire a marca antes de dar duração");
vb = rb("d:" + sb); if (vb) return eb(vb);
wb = bb.v["d:" + sb];
if (wb.v === Yb && wb.ag === "ia") return eb("já está assim — nada a mudar");
if (wb.v != null && !wb.ag) { jb.marcadaPorPadrao = false; jb.motivoDesmarcada = "você definiu " + wb.v + " dia(s) — a IA não passa por cima sem você marcar"; }
else if (wb.v != null && wb.ag === "exec") { jb.marcadaPorPadrao = false; jb.motivoDesmarcada = "a duração veio da produtividade SINAPI (aba Execução): " + wb.v + " dia(s)"; }
var Zb = (yb === "folha" && zb.duracaoRede != null) ? zb.duracaoRede : zb.duracao;
if (wb.v == null && Zb != null && Number(Zb) === Yb) return eb("já está assim — a estimativa já dá " + Yb + " dia(s); gravar igual só fixaria a duração, que hoje acompanha as quantidades");
if (ab.opts.cronAlvo && ib && !ra(ab.cron0, yb, sb) && qa(ab.cron0) >= oa)
jb.nota = "o motivo desta mudança não fica guardado no plano: limite de " + oa + " textos (a marca de que a IA definiu a duração fica)";
jb.op = { op: fb, alvoId: sb, dias: Yb, motivo: ib };
jb.chave = "d:" + sb; jb.de = wb; jb.para = Yb;
jb.rotulo = "Duração · " + Xb;
jb.deTexto = wb.v != null ? wb.v + " d (" + (Da[wb.ag || "usuario"] || wb.ag) + ")" : (Zb != null ? Zb + " d (estimado)" : "estimado");
jb.paraTexto = Yb + " d";
} else if (fb === "definir_dependencia") {
if (!Array.isArray(_a.preds)) return eb("preds tem de ser uma lista de ids ([] = sem dependência)");
if (_a.preds.length > A.predsMax) return eb("dependências demais numa mudança só");
var _b = [], $b = {};
for (var ac = 0; ac < _a.preds.length; ac++) {
var bc = f(_a.preds[ac]);
if (b($b, bc)) continue;
$b[bc] = true;
if (bc === sb) return eb("dependência de si mesma");
var cc = cb.porId[bc];
if (yb === "etapa") {
if (!b(bb.ids.etapas, bc) || !cc || cc.tipo !== "etapa") return eb("predecessora fora do contexto ou que não é etapa (" + z(bc, 30) + ")");
} else if (!b(bb.ids.folhas, bc) || !cc || ua(cb, bc) !== "folha" || cc.etapaId !== zb.etapaId) {
return eb("subetapa só depende de subetapa da MESMA etapa (" + z(bc, 30) + ")");
}
_b.push(bc);
}
var dc = {}, ec = {};
if (_a.lags != null) {
if (typeof _a.lags !== "object" || Array.isArray(_a.lags)) return eb("lags em formato inválido");
for (var fc in _a.lags) {
if (!b(_a.lags, fc)) continue;
if (_b.indexOf(fc) < 0) return eb("espera (lag) para quem não é predecessora");
var gc = O(_a.lags[fc]);
if (gc === null) return eb("espera (lag) não veio como número literal");
if (!P(gc, -A.lagMax, A.lagMax)) return eb("espera fora da faixa (inteiro de −" + A.lagMax + " a " + A.lagMax + " dias)");
dc[fc] = gc;
}
}
if (_a.tipos != null) {
if (typeof _a.tipos !== "object" || Array.isArray(_a.tipos)) return eb("tipos em formato inválido");
for (var hc in _a.tipos) {
if (!b(_a.tipos, hc)) continue;
if (_b.indexOf(hc) < 0) return eb("tipo de elo para quem não é predecessora");
var ic = String(_a.tipos[hc] == null ? "" : _a.tipos[hc]).toUpperCase();
if (ic !== "II" && ic !== "TI") return eb("tipo de elo desconhecido (só \"TI\" ou \"II\")");
if (ic === "II") { if (yb === "etapa") return eb("início-início (II) só entre subetapas"); ec[hc] = "II"; }
}
}
vb = rb("p:" + sb); if (vb) return eb(vb);
wb = bb.v["p:" + sb];
xb = { preds: _b, lags: ga(dc), tipos: ga(ec) };
if (na(wb) === na(xb)) return eb("já está assim — nada a mudar");
if (wb.preds !== null) {
var jc = yb === "etapa" ? ca(ab.cron0, "iaProv") : ca(ca(ab.cron0, "sub"), "iaProv");
var kc = b(jc, "p:" + sb) ? jc["p:" + sb] : null;
if (!kc || kc.v !== na(wb)) { jb.marcadaPorPadrao = false; jb.motivoDesmarcada = "você definiu o \"Depende de\" (" + Ea(wb, cb, yb) + ") — a IA não passa por cima sem você marcar"; }
if (!kc && jb.marcadaPorPadrao === false && Fa(ab)) jb.motivoDesmarcada = "a origem desta ligação não ficou guardada no plano (pode ter sido a IA) — a IA não passa por cima sem você marcar";
}
if (ab.opts.cronAlvo && ib) jb.nota = "no plano fica só a marca de que a IA definiu esta ligação — a justificativa acima não é guardada";
jb.op = { op: fb, alvoId: sb, preds: _b, lags: xb.lags, tipos: yb === "folha" ? xb.tipos : {}, motivo: ib };
jb.chave = "p:" + sb; jb.de = wb; jb.para = xb;
jb.rotulo = "Depende de · " + Xb;
jb.deTexto = Ea(wb, cb, yb); jb.paraTexto = Ea(xb, cb, yb);
} else if (fb === "marcar_marco") {
if (yb === "etapa" && Ab && zb.papel === "resumo") return eb("no cronograma executivo a etapa com subetapas não vira marco — a duração dela vem das subetapas");
vb = rb("mk:" + sb); if (vb) return eb(vb);
if (bb.v["mk:" + sb] === true) return eb("já é marco");
var lc = va(cb, sb);
if (lc > 0) { jb.marcadaPorPadrao = false; jb.motivoDesmarcada = (yb === "etapa" ? "a etapa" : "a subetapa") + " tem " + lc + " serviço(s) — virar marco zera a duração dela"; }
jb.op = { op: fb, alvoId: sb, motivo: ib };
jb.chave = "mk:" + sb; jb.de = false; jb.para = true;
jb.rotulo = "Marco · " + Xb; jb.deTexto = "não"; jb.paraTexto = "sim (duração zero)";
} else {
var mc = O(_a.n);
if (mc === null) return eb("equipes não veio como número literal");
if (!P(mc, A.equipesMin, A.equipesMax)) return eb("equipes fora da faixa (inteiro de " + A.equipesMin + " a " + A.equipesMax + ")");
vb = rb("eq:" + sb); if (vb) return eb(vb);
wb = bb.v["eq:" + sb];
if (wb === mc) return eb("já está assim — nada a mudar");
if (wb != null) {
var nc = ca(ca(ab.cron0, "sub"), "iaProv"), oc = b(nc, "eq:" + sb) ? nc["eq:" + sb] : null;
if (!oc || oc.v !== wb) { jb.marcadaPorPadrao = false; jb.motivoDesmarcada = "você definiu " + wb + " equipe(s) — a IA não passa por cima sem você marcar"; }
if (!oc && jb.marcadaPorPadrao === false && Fa(ab)) jb.motivoDesmarcada = "a origem destas equipes não ficou guardada no plano (pode ter sido a IA) — a IA não passa por cima sem você marcar";
}
if (bb.v["d:" + sb] && bb.v["d:" + sb].v != null) jb.nota = "a duração digitada desta subetapa manda — mudar equipes não muda o prazo dela";
if (ab.opts.cronAlvo && ib && !jb.nota) jb.nota = "no plano fica só a marca de que a IA definiu as equipes — a justificativa acima não é guardada";
jb.op = { op: fb, folhaId: sb, n: mc, motivo: ib };
jb.chave = "eq:" + sb; jb.de = wb; jb.para = mc;
jb.rotulo = "Equipes · " + Xb; jb.deTexto = wb != null ? wb + " (você/IA)" : "da obra"; jb.paraTexto = String(mc);
}
break;
case "alterar_texto":
var pc = f(_a.campo);
if (b(F, pc)) return eb(F[pc]);
if (D.indexOf(pc) < 0) return eb("campo de texto fora da lista (" + z(pc, 30) + ")");
vb = rb("t:" + pc); if (vb) return eb(vb);
xb = y(_a.para, true); wb = bb.v["t:" + pc];
if (!xb) return eb("texto vazio — para voltar ao padrão, apague o campo à mão");
if (xb.length > A.texto) return eb("texto longo demais (" + xb.length + " caracteres; o teto é " + A.texto + ")");
var qc = x(xb, wb, db);
if (qc) return eb(qc);
var rc = T(xb, wb, db);
if (rc.length) return eb("número novo que você não escreveu (" + rc.slice(0, 4).join(", ") + ") — números, %, R$ e datas só entram se estiverem no texto atual ou no seu pedido");
if (xb === wb) return eb("já está assim — nada a mudar");
jb.op = { op: fb, campo: pc, para: xb, motivo: ib };
jb.chave = "t:" + pc; jb.de = wb; jb.para = xb; jb.deTexto = wb; jb.paraTexto = xb;
jb.rotulo = "Texto da proposta · " + E[pc];
if (/\[preencher:/i.test(xb)) jb.nota = "tem marcador [preencher: …] — complete antes de enviar a proposta";
break;
case "alterar_memoria_calculo":
sb = f(_a.itemId);
if (!b(bb.ids.itens, sb)) return eb("serviço fora do contexto enviado à IA");
tb = $(Za, sb);
if (!tb) return eb("o serviço não existe mais no orçamento");
vb = rb("m:" + sb); if (vb) return eb(vb);
wb = bb.v["m:" + sb];
if (!String(wb).trim()) return eb("o serviço não tem memória de cálculo — a memória nasce da conta (forma e medidas), não de texto livre");
xb = y(_a.para, true);
if (!xb) return eb("memória vazia");
if (xb.length > A.memoria) return eb("memória longa demais (" + xb.length + " caracteres; o teto é " + A.memoria + ")");
var sc = x(xb, wb, db);
if (sc) return eb(sc);
var tc = T(xb, wb, db);
if (tc.length) return eb("número novo que você não escreveu (" + tc.slice(0, 4).join(", ") + ") — a memória só pode mudar a redação; a conta muda por alterar_quantidade");
if (xb === wb) return eb("já está assim — nada a mudar");
jb.op = { op: fb, itemId: sb, para: xb, motivo: ib };
jb.chave = "m:" + sb; jb.de = wb; jb.para = xb; jb.deTexto = wb; jb.paraTexto = xb;
jb.rotulo = "Memória de cálculo · " + (cb.num[sb] || "") + " " + z(tb.it.descricao, 50);
break;
}
var uc;
try { uc = Ba(Za, Za.cronograma, jb.op, ab.exec); } catch (vc) { uc = xa("falhou ao simular: " + String((vc && vc.message) || vc)); }
if (!uc.ok) return eb(uc.erro);
lb.forEach(function (vc) { if (jb.dependeDe.indexOf(vc) < 0) jb.dependeDe.push(vc); });
jb.dependeDe.sort(function (vc, wc) { return vc - wc; });
if (mb.length) {
jb.nota = (jb.nota ? jb.nota + " · " : "") + mb.length + " mudança(s) de que esta dependia não entraram no diff (foram recusadas) — esta foi conferida SOZINHA, e sozinha ela vale";
}
if (jb.chave) ab.usadas[jb.chave] = true;
if (kb) ab.refMeta[kb.ref] = { idx: $a, tipo: kb.tipo, nome: kb.nome };
return { aceita: jb };
}
function Ha(Za, _a) { var $a = _(Za, _a); return $a ? String($a.etapa.nome || "") : ""; }
function Ia(Za, _a) { var $a = aa(Za, _a); return $a ? String($a.sub.nome || "") : ""; }
function Ja(Za) {
if (!Za || typeof Za !== "object") return { op: "" };
var _a = { op: z(Za.op, 40) };
["itemId", "etapaId", "subEtapaId", "alvoId", "folhaId", "campo", "ref"].forEach(function ($a) { if (Za[$a] != null) _a[$a] = z(Za[$a], 60); });
return _a;
}
function Ka(Za, _a) {
var $a = {}, ab = {}, bb = true, cb = [];
e(_a).forEach(function (db) { $a[db] = true; });
e(Za).forEach(function (db) { ab[db.idx] = db; });
while (bb) {
bb = false;
Object.keys($a).forEach(function (db) {
var eb = ab[db];
if (!eb) { delete $a[db]; bb = true; return; }
if (e(eb.dependeDe).some(function (fb) { return !$a[fb]; })) { delete $a[db]; cb.push(Number(db)); bb = true; }
});
}
return { marcados: Object.keys($a).map(Number).sort(function (db, eb) { return db - eb; }), desmarcadosPorPai: cb };
}
function La(Za) {
var _a = e(Za), $a = Ka(_a, _a.map(function (bb) { return bb.idx; })), ab = {};
$a.marcados.forEach(function (bb) { ab[bb] = true; });
return {
aplicar: _a.filter(function (bb) { return ab[bb.idx]; }).sort(function (bb, cb) { return bb.idx - cb.idx; }),
removidas: _a.filter(function (bb) { return !ab[bb.idx]; })
};
}
function Ma(Za) {
var _a = [];
if (Za && Za.op === "criar_subetapa" && za(Za.etapaId)) _a.push(Za.etapaId);
if (Za && Za.op === "mover_item_para_subetapa" && za(Za.subEtapaId)) _a.push(Za.subEtapaId);
return _a;
}
function Na(Za, _a, $a, ab) {
var bb = { refs: {}, ordemFeita: {}, cic: null, registrar: null, rotulo: "", plano: !!ab.cronAlvo };
var cb = 0, db = [];
bb.registrar = function (eb) { if (ab.ed) { eb.r = bb.rotulo; ab.ed.inversos.push(eb); } };
$a.forEach(function (eb) {
var fb = eb.op, gb = z(eb.rotulo, 90);
function hb(mb) { db.push({ idx: eb.idx, rotulo: gb, motivo: mb }); }
if (!fb) return hb("mudança sem conteúdo");
if (ab.travado && eb.grupo !== "cronograma") return hb("orçamento aprovado — a planilha e os textos só mudam numa revisão");
if (ab.travado && eb.grupo === "cronograma" && !ab.cronAlvo) return hb("orçamento aprovado — o cronograma dele só muda no plano da obra ou numa revisão");
var ib = Ma(fb).filter(function (mb) { return !b(bb.refs, mb); });
if (ib.length) return hb("depende de " + ib.join(", ") + ", que não foi aplicada");
if (ab.conferirDe && eb.chave) {
var jb = sa(Za, _a, eb.chave);
if (c(jb) !== c(eb.de)) return hb("mudou depois do pedido (alguém editou enquanto você conferia) — peça de novo");
}
bb.rotulo = gb;
var kb = ab.ed ? ab.ed.inversos.length : 0, lb;
try { lb = Ba(Za, _a, fb, bb); } catch (mb) { lb = xa("falhou: " + String((mb && mb.message) || mb)); }
if (!lb.ok) { if (ab.ed) ab.ed.inversos.length = kb; return hb(lb.erro); }
cb++;
});
return { n: cb, naoAplicadas: db, refs: bb.refs };
}
function Oa(Za) {
var _a = { totalProposta: null, totalOpcional: null, totalComOpcionais: null, prazoDiasUteis: null, termino: null };
try {
var $a = d(Za);
if (i() && i().blocosParaModelo) {
var ab = i().blocosParaModelo($a);
_a.totalProposta = ab.total;
_a.totalOpcional = ab.totalOpcional;
_a.totalComOpcionais = ab.totalComOpcionais;
} else {
var bb = g().totais($a);
_a.totalProposta = bb.precoObrigatorio != null ? bb.precoObrigatorio : bb.precoVenda;
_a.totalOpcional = j(bb.precoOpcional);
_a.totalComOpcionais = bb.precoVenda;
}
} catch (db) { _a.totalProposta = null; }
try {
var cb = h().estimar(d(Za));
_a.prazoDiasUteis = cb.totalDias;
_a.termino = h()._ch ? h()._ch(cb.dataFim) : null;
} catch (db) { _a.prazoDiasUteis = null; }
return _a;
}
function Pa(Za) { return { ok: false, motivo: Za }; }
function Qa(Za, _a, $a) {
var ab = ca(Za, "duracoes"), bb = ca(Za, $a === "etapa" ? "duracoesAgente" : "agente"), cb = ca(Za, "predecessoras");
if (b(ab, _a) && bb[_a] !== "exec" && bb[_a] !== "subetapas") return "duração";
if (ca(Za, "marcos")[_a] === true) return "marco";
if (b(cb, _a) || b(ca(Za, "lags"), _a) || b(ca(Za, "tipos"), _a)) return "\"Depende de\"";
if ($a === "folha" && b(ca(Za, "equipes"), _a)) return "equipes";
for (var db in cb) {
if (b(cb, db) && Array.isArray(cb[db]) && cb[db].indexOf(_a) >= 0) return ($a === "etapa" ? "etapa" : "subetapa") + " que depende dela";
}
return "";
}
function Ra(Za, _a, $a, ab) {
var bb = g(), cb, db, eb, fb;
ab = ab || {};
switch ($a.t) {
case "qtd":
cb = $(Za, $a.itemId);
if (!cb) return Pa("o serviço foi removido depois");
var gb = { q: j(cb.it.quantidade), p: !!cb.it.qtdPendente, m: String(cb.it.memoriaCalculo || "") };
if (gb.q === j($a.antes.q) && gb.p === !!$a.antes.p && gb.m === String($a.antes.m || "")) return { ok: true, silencioso: true };
if (gb.q !== j($a.para.q) || gb.m !== String($a.para.m || "")) return Pa("a quantidade foi mudada depois (agora " + m(gb.q) + ")");
fb = bb.restaurarQuantidade(Za, cb.etapa.id, cb.it.id, $a.antes);
return fb && fb.ok ? { ok: true } : Pa((fb && fb.travado && fb.erro) ? "a quantidade está travada de novo (item da planilha do órgão, modo licitação) — ficou " + m(j(cb.it.quantidade)) : "não consegui voltar a quantidade");
case "criarEtapa":
cb = _(Za, $a.etapaId);
if (!cb) return { ok: true, silencioso: true };
if (String(cb.etapa.nome || "") !== String($a.nome || "")) return Pa("a etapa criada foi renomeada depois");
if (e(cb.etapa.itens).length) return Pa("a etapa criada tem " + e(cb.etapa.itens).length + " serviço(s) agora");
if (e(cb.etapa.subetapas).length) return Pa("a etapa criada tem subetapa(s) agora");
var hb = Qa(_a, $a.etapaId, "etapa");
if (hb) return Pa("a etapa criada tem " + hb + " no cronograma, definido depois — apague a etapa à mão se quiser");
bb.removerEtapa(Za, $a.etapaId);
if ($a.codigos) {
var ib = bb.restaurarCodigosEtapas(Za, $a.codigos);
if (!ib || !ib.ok) return Pa("a etapa criada foi removida, mas os códigos das outras etapas ficaram renumerados (1.0, 2.0…) — a lista de etapas mudou depois");
}
return { ok: true };
case "criarSub":
db = aa(Za, $a.subId);
if (!db) return { ok: true, silencioso: true };
if (String(db.sub.nome || "") !== String($a.nome || "")) return Pa("a subetapa criada foi renomeada depois");
var jb = e(db.etapa.itens).filter(function (Cb) { return Cb.subEtapaId === $a.subId; }).length;
if (jb) return Pa("a subetapa criada tem " + jb + " serviço(s) agora");
var kb = Qa(ca(_a, "sub"), $a.subId, "folha");
if (kb) return Pa("a subetapa criada tem " + kb + " no cronograma, definido depois — apague a subetapa à mão se quiser");
bb.removerSubEtapa(Za, db.etapa.id, $a.subId);
return { ok: true };
case "nomeEtapa":
case "nomeSub":
var lb = $a.t === "nomeEtapa";
if (lb) { cb = _(Za, $a.etapaId); if (!cb) return Pa("a etapa foi removida depois"); fb = cb.etapa; }
else { db = aa(Za, $a.subId); if (!db) return Pa("a subetapa foi removida depois"); fb = db.sub; }
if (String(fb.nome || "") === String($a.antes)) return { ok: true, silencioso: true };
if (String(fb.nome || "") !== String($a.para)) return Pa("o nome foi mudado depois (agora \"" + z(fb.nome, 40) + "\")");
if (lb) bb.renomearEtapa(Za, $a.etapaId, $a.antes); else bb.renomearSubEtapa(Za, db.etapa.id, $a.subId, $a.antes);
return String(fb.nome || "") === String($a.antes) ? { ok: true } : Pa("não consegui voltar o nome");
case "mover":
cb = $(Za, $a.itemId);
if (!cb) return Pa("o serviço foi removido depois");
var mb = ba(cb);
if (mb === $a.de) return { ok: true, silencioso: true };
if (mb !== $a.para) return Pa("o serviço foi movido de novo depois");
if ($a.de && !aa(Za, $a.de)) return Pa("a subetapa de origem não existe mais");
bb.moverItemParaSub(Za, cb.etapa.id, cb.it.id, $a.de);
return ba(cb) === $a.de ? { ok: true } : Pa("não consegui devolver o serviço");
case "ordem":
cb = _(Za, $a.etapaId);
if (!cb) return { ok: true, silencioso: true };
var nb = e(cb.etapa.itens), ob = nb.length === e($a.ids).length;
if (ob && nb.map(function (Cb) { return Cb.id; }).join("|") === e($a.ids).join("|")) return { ok: true, silencioso: true };
if (ab.ordemMudou) return Pa("a ordem dos serviços da etapa foi mudada depois — ficou como você deixou");
var pb = ob && nb.every(function (Cb) { return String(Cb.subEtapaId || "") === String(b($a.subs, Cb.id) ? $a.subs[Cb.id] : ""); });
if (!pb) return Pa("a ordem dos serviços da etapa não foi restaurada (a etapa mudou depois)");
fb = bb.reordenarItens(Za, $a.etapaId, $a.ids);
if (!fb || !fb.ok) return Pa("a ordem dos serviços da etapa não foi restaurada (" + ((fb && fb.erro) || "") + ")");
if (e(cb.etapa.itens).map(function (Cb) { return Cb.id; }).join("|") !== e($a.ids).join("|")) {
return Pa("a etapa estava fora da ordem padrão (serviço solto entre as subetapas) — a posição dos serviços não voltou exatamente; confira a ordem");
}
return { ok: true, silencioso: true };
case "texto":
var qb = (Za.comercial && typeof Za.comercial === "object") ? Za.comercial : null;
var rb = qb && b(qb, $a.campo) ? qb[$a.campo] : undefined;
if (b($a.antes, "v") ? rb === $a.antes.v : rb === undefined) return { ok: true, silencioso: true };
if (String(rb == null ? "" : rb) !== String($a.para)) return Pa("o texto foi editado depois");
fa(qb, $a.campo, $a.antes);
return { ok: true };
case "mem":
cb = $(Za, $a.itemId);
if (!cb) return Pa("o serviço foi removido depois");
var sb = String(cb.it.memoriaCalculo || "");
if (sb === String(b($a.antes, "v") ? $a.antes.v : "")) return { ok: true, silencioso: true };
if (sb !== String($a.para)) return Pa("a memória foi editada depois");
bb.definirMemoriaTexto(Za, cb.etapa.id, cb.it.id, b($a.antes, "v") ? $a.antes.v : "");
return { ok: true };
case "dur":
eb = $a.nivel === "etapa" ? _a : ca(_a, "sub");
var tb = ca(eb, "duracoes"), ub = ca(eb, $a.nivel === "etapa" ? "duracoesAgente" : "agente");
if (!(j(tb[$a.id]) === j($a.para) && ub[$a.id] === "ia")) {
var vb = b($a.antes.v, "v") ? (b(tb, $a.id) && c(tb[$a.id]) === c($a.antes.v.v)) : !b(tb, $a.id);
return vb ? { ok: true, silencioso: true } : Pa("a duração foi mudada depois");
}
var wb = $a.nivel === "etapa" ? _a : da(_a, "sub");
fa(da(wb, "duracoes"), $a.id, $a.antes.v);
fa(da(wb, $a.nivel === "etapa" ? "duracoesAgente" : "agente"), $a.id, $a.antes.ag);
fa(da(wb, "iaMotivos"), $a.id, $a.antes.m);
return { ok: true };
case "dep":
eb = $a.nivel === "etapa" ? _a : ca(_a, "sub");
if (na(ma(eb, $a.id)) !== $a.para) return Pa("o \"Depende de\" foi mudado depois");
var xb = $a.nivel === "etapa" ? _a : da(_a, "sub");
fa(da(xb, "predecessoras"), $a.id, $a.antes.p);
fa(da(xb, "lags"), $a.id, $a.antes.l);
if ($a.nivel === "folha") fa(da(xb, "tipos"), $a.id, $a.antes.t);
fa(da(xb, "iaProv"), "p:" + $a.id, $a.antes.prov);
return { ok: true };
case "marco":
eb = $a.nivel === "etapa" ? _a : ca(_a, "sub");
var yb = ca(eb, "marcos");
if (yb[$a.id] !== true) return { ok: true, silencioso: true };
fa(da($a.nivel === "etapa" ? _a : da(_a, "sub"), "marcos"), $a.id, $a.antes);
return { ok: true };
case "eq":
var zb = ca(ca(_a, "sub"), "equipes");
if (j(zb[$a.id]) !== j($a.para)) {
var Ab = b($a.antes.v, "v") ? (b(zb, $a.id) && c(zb[$a.id]) === c($a.antes.v.v)) : !b(zb, $a.id);
return Ab ? { ok: true, silencioso: true } : Pa("as equipes foram mudadas depois");
}
var Bb = da(_a, "sub");
fa(da(Bb, "equipes"), $a.id, $a.antes.v);
fa(da(Bb, "iaProv"), "eq:" + $a.id, $a.antes.prov);
return { ok: true };
}
return Pa("mudança que este app não sabe desfazer");
}
var Sa = { qtd: "planilha", criarEtapa: "planilha", criarSub: "planilha", nomeEtapa: "planilha", nomeSub: "planilha",
mover: "planilha", ordem: "planilha", texto: "documentos", mem: "documentos",
dur: "cronograma", dep: "cronograma", marco: "cronograma", eq: "cronograma" };
function Ta(Za, _a) {
Za.iaHistorico = e(Za.iaHistorico).concat([_a]).slice(-A.historico);
}
var Ua = {};
("servico servicos etapa etapas subetapa subetapas todos todas prazo prazos duracao duracoes quantidade quantidades " +
"alterar altere mudar mude trocar troque colocar coloque ajustar ajuste semana semanas texto textos proposta " +
"planilha cronograma depois antes dentro junto sobre entre geral gerais itens renomear renomeie memoria calculo " +
"execucao executar fazer favor criar crie separar separe dividir divida mover coloca deixar deixe nomes aumentar " +
"diminuir reduzir incluir inclua cada outra outro outras outros").split(" ").forEach(function (Za) { Ua[Za] = 1; });
function Va(Za) { return Za.length > 5 && Za.charAt(Za.length - 1) === "s" ? Za.slice(0, -1) : Za; }
function Wa(Za) {
return k(Za).split(/[^a-z0-9]+/).filter(function (_a) { return _a.length >= 5 && !b(Ua, _a); }).map(Va);
}
function Xa(Za, _a) {
var $a = k(_a), ab = e(Za && Za.etapas), bb = {};
function cb(fb) { if (fb >= 0 && fb < ab.length) bb[fb] = true; }
$a.replace(/\betapas?\s+((?:\d+\s*(?:,|e|a|ate)?\s*)+)/g, function (fb, gb) {
gb = gb.replace(/(\d+)\s*(?:a|ate)\s*(\d+)/g, function (hb, ib, jb) {
var kb = parseInt(ib, 10), lb = parseInt(jb, 10);
if (lb >= kb && lb - kb <= 200) for (var mb = kb; mb <= lb; mb++) cb(mb - 1);
return " ";
});
gb.replace(/\d+/g, function (hb) { cb(parseInt(hb, 10) - 1); return hb; });
return fb;
});
$a.replace(/(^|[^\d.,])(\d+)\.(\d+|g)(?![\d,])/g, function (fb, gb, hb) { cb(parseInt(hb, 10) - 1); return fb; });
var db = {};
Wa(_a).forEach(function (fb) { db[fb] = true; });
ab.forEach(function (fb, gb) {
if (bb[gb] || !fb) return;
var hb = k(fb.nome);
if (hb.length >= 4 && $a.indexOf(hb) >= 0) { bb[gb] = true; return; }
var ib = [fb.nome];
e(fb.subetapas).forEach(function (kb) { if (kb) ib.push(kb.nome); });
e(fb.itens).forEach(function (kb) { if (kb) ib.push(kb.descricao); });
for (var jb = 0; jb < ib.length; jb++) {
if (Wa(ib[jb]).some(function (kb) { return b(db, kb); })) { bb[gb] = true; return; }
}
});
var eb = [];
ab.forEach(function (fb, gb) { if (bb[gb] && fb) eb.push(fb.id); });
return eb.length ? eb : null;
}
var Ya = {
TETOS: A,
CATALOGO: G,
CAMPOS_TEXTO: D,
ROTULO_CAMPO: E,
FORA: I,
AVISO_PRIVACIDADE: B,
PEDIDO_REFINAR: C,
contexto: function (Za, _a, $a, ab) {
ab = ab || {};
var bb = !!ab.memoria;
if (_a === "memoria") { _a = "documentos"; bb = true; }
if (!b(Ca, _a)) return { ok: false, erro: "alvo desconhecido (" + z(_a, 30) + ")" };
if (!Za || !Array.isArray(Za.etapas)) return { ok: false, erro: "orçamento inválido" };
var cb = y($a, true);
if (!cb) return { ok: false, erro: "escreva o que você quer mudar" };
if (cb.length > A.pedidoCaracteres) return { ok: false, erro: "pedido longo demais (" + cb.length + " caracteres; o teto é " + A.pedidoCaracteres + ") — divida em pedidos menores" };
var db = ja(Za, ab.cronAlvo || Za.cronograma || {});
var eb = ia(Za, db === Za.cronograma ? null : db);
var fb = ta(eb, _a === "cronograma");
var gb = null, hb = "todas";
if (Array.isArray(ab.etapaIds) && ab.etapaIds.length) { gb = ab.etapaIds.slice(); hb = "escolhidas"; }
else { gb = Xa(Za, cb); if (gb) hb = "citadas no pedido"; }
var ib = {};
e(gb).forEach(function (ub) { ib[ub] = true; });
function jb(ub) { return !gb || b(ib, ub); }
var kb = { v: {}, ids: { etapas: {}, subs: {}, itens: {}, folhas: {} }, alvo: _a, memoria: bb, pedido: cb,
orcId: Za.id || null, atualizadoEm: Za.atualizadoEm || null, reqId: ab.reqId || null, cronAlvo: !!ab.cronAlvo };
function lb(ub) { kb.v[ub] = sa(Za, db, ub); }
var mb = {}, nb = null;
if (_a === "planilha") {
mb.etapas = e(Za.etapas).map(function (ub, vb) {
kb.ids.etapas[ub.id] = 1; lb("en:" + ub.id);
var wb = { id: ub.id, num: String(vb + 1), nome: z(ub.nome, A.nome) };
if (!jb(ub.id)) return wb;
var xb = e(ub.subetapas).filter(function (yb) { return yb && yb.id != null; });
if (xb.length) wb.subetapas = xb.map(function (yb) {
kb.ids.subs[yb.id] = 1; lb("sn:" + yb.id);
return { id: yb.id, num: fb.num[yb.id] || "", nome: z(yb.nome, A.nome) };
});
wb.itens = e(ub.itens).filter(function (yb) { return yb && yb.id != null; }).map(function (yb) {
kb.ids.itens[yb.id] = 1; lb("q:" + yb.id); lb("si:" + yb.id);
var zb = { id: yb.id, num: fb.num[yb.id] || "", descricao: z(yb.descricao, A.descricaoContexto), unidade: String(yb.unidade || ""), quantidade: j(yb.quantidade) };
var Ab = ba({ etapa: ub, it: yb });
if (Ab) zb.subEtapaId = Ab;
return zb;
});
return wb;
});
var ob = g().FORMAS_MEMORIA || {};
nb = Object.keys(ob).map(function (ub) {
return { forma: ub, unidade: ob[ub].unidade, campos: e(ob[ub].campos).map(function (vb) { return vb.padrao != null ? { id: vb.id, padrao: vb.padrao } : { id: vb.id }; }) };
});
} else if (_a === "cronograma") {
var pb = ha(db);
mb.rede = [];
fb.nos.forEach(function (ub) {
var vb = ub.tipo === "subetapa" || ub.tipo === "soltos";
if (ub.tipo !== "etapa" && !(vb && pb && jb(ub.etapaId))) return;
(vb ? kb.ids.folhas : kb.ids.etapas)[ub.id] = 1;
(vb ? ["d:", "p:", "mk:", "eq:"] : ["d:", "p:", "mk:"]).forEach(function (zb) { lb(zb + ub.id); });
var wb = { id: ub.id, num: ub.numero, nome: z(ub.nome, A.nome), tipo: vb ? "folha" : "etapa" };
if (vb) wb.etapaId = ub.etapaId;
var xb = vb && ub.duracaoRede != null ? ub.duracaoRede : ub.duracao;
if (xb != null) wb.duracao = xb;
wb.preds = e(ub.preds).slice();
if (ub.marco) wb.marco = true;
var yb = kb.v["d:" + ub.id] && kb.v["d:" + ub.id].ag;
if (yb === "ia" || yb === "exec") wb.agente = yb;
if (vb && ub.equipes != null) wb.equipes = ub.equipes;
mb.rede.push(wb);
});
} else {
mb.textos = {};
D.forEach(function (ub) {
if (g().textoComercial(Za, ub).length > A.textoContexto) return;
lb("t:" + ub); mb.textos[ub] = kb.v["t:" + ub];
});
if (bb) {
mb.etapas = [];
e(Za.etapas).forEach(function (ub, vb) {
if (!jb(ub.id)) return;
var wb = e(ub.itens).filter(function (xb) {
var yb = String((xb && xb.memoriaCalculo) || "");
return xb && xb.id != null && yb.trim() && yb.length <= A.memoriaContexto;
});
if (!wb.length) return;
mb.etapas.push({ id: ub.id, num: String(vb + 1), nome: z(ub.nome, A.nome), itens: wb.map(function (xb) {
kb.ids.itens[xb.id] = 1; lb("m:" + xb.id);
return { id: xb.id, num: fb.num[xb.id] || "", descricao: z(xb.descricao, A.descricaoContexto),
unidade: String(xb.unidade || ""), quantidade: j(xb.quantidade), memoria: String(xb.memoriaCalculo) };
}) });
});
}
}
var qb = G.filter(function (ub) {
return ub.grupo === _a && (ub.op !== "alterar_memoria_calculo" || bb);
}).map(function (ub) { return { op: ub.op, campos: ub.campos.slice(), regra: ub.regra || "" }; });
var rb = { pedido: cb, alvo: _a, catalogo: qb.map(function (ub) { return ub.op; }), contexto: mb };
if (nb) rb.formas = nb;
if (typeof ab.reqId === "string" && /^[\w.:\-]{1,64}$/.test(ab.reqId)) rb.reqId = ab.reqId;
var sb = c(mb).length, tb = p(c(rb));
if (sb > A.contextoCaracteres || tb > A.corpoBytes) {
return { ok: false, erro: "pedido grande demais — escolha as etapas (o contexto tem " + sb + " caracteres; o teto é " + A.contextoCaracteres + ")",
tamanho: sb, bytes: tb, teto: A.contextoCaracteres, filtro: { etapaIds: gb, porque: hb } };
}
return { ok: true, alvo: _a, corpo: rb, contexto: mb, snapshot: kb, catalogo: qb, formas: nb,
tamanho: sb, bytes: tb, filtro: { etapaIds: gb, porque: hb }, aviso: B };
},
validar: function (Za, _a, $a, ab) {
ab = ab || {};
var bb = { aceitas: [], recusadas: [], efeito: null, avisos: [], dependencias: {}, travado: false };
var cb = Array.isArray(_a) ? _a : [];
function db(ib) {
cb.forEach(function (jb, kb) { bb.recusadas.push({ idx: kb, op: Ja(jb), motivo: ib }); });
return bb;
}
if (!Za || !Array.isArray(Za.etapas)) { bb.erro = "orçamento inválido"; return db("orçamento inválido"); }
var eb = $a;
if (!eb || typeof eb !== "object" || !eb.v || !eb.ids) return db("sem o retrato do pedido — a resposta não tem com o que ser comparada; peça de novo");
if (eb.orcId && Za.id && eb.orcId !== Za.id) return db("a resposta é de outro orçamento");
if (!!eb.cronAlvo !== !!ab.cronAlvo) return db("o pedido foi feito sobre " + (eb.cronAlvo ? "o plano da obra" : "o orçamento") + " e a resposta chegou para o outro — peça de novo");
var fb = ja(Za, ab.cronAlvo || Za.cronograma || {});
var gb = d(Za);
gb.cronograma = d(fb);
var hb = { S: eb, orc: Za, cron0: fb, opts: ab, pedido: String(eb.pedido || ""), usadas: {}, refs: {}, refMeta: {}, aceitasIdx: {},
info: ta(ia(Za, fb === Za.cronograma ? null : fb), eb.alvo === "cronograma") };
hb.exec = { refs: hb.refs, ordemFeita: {}, cic: null, registrar: null };
cb.forEach(function (ib, jb) {
if (jb >= A.opsPorResposta) { bb.recusadas.push({ idx: jb, op: Ja(ib), motivo: "a resposta passou de " + A.opsPorResposta + " mudanças — peça menos coisa por vez" }); return; }
var kb;
try { kb = Ga(gb, ib, jb, hb); } catch (lb) { kb = { recusa: "não consegui conferir esta mudança (" + String((lb && lb.message) || lb) + ")" }; }
if (kb.recusa) { bb.recusadas.push({ idx: jb, op: Ja(ib), motivo: kb.recusa }); return; }
bb.aceitas.push(kb.aceita);
hb.aceitasIdx[jb] = true;
if (kb.aceita.dependeDe.length) bb.dependencias[jb] = kb.aceita.dependeDe.slice();
});
bb.travado = !!(g().travadoPorAprovacao && g().travadoPorAprovacao(Za));
if (bb.travado && !ab.cronAlvo) bb.avisos.push("Orçamento aprovado: nada disto grava nele — use [Criar revisão e aplicar nela].");
if (ab.cronAlvo) bb.avisos.push("As mudanças vão para o PLANO DE EXECUÇÃO da obra — a proposta aprovada não muda.");
if (bb.aceitas.some(function (ib) { return ib.op.op === "mover_item_para_subetapa"; })) {
bb.avisos.push("Mover serviço para subetapa renumera a planilha (ex.: 2.3 passa a 2.1.1) — confira documentos já enviados com a numeração antiga.");
}
bb.efeito = this.efeito(Za, bb.aceitas.filter(function (ib) { return ib.marcadaPorPadrao; }), ab);
return bb;
},
efeito: function (Za, _a, $a) {
$a = $a || {};
var ab = Oa(ia(Za, $a.cronAlvo || null));
var bb = d(Za);
bb.cronograma = d(ja(Za, $a.cronAlvo || Za.cronograma || {}));
var cb = La(_a), db = { inversos: [] };
var eb = Na(bb, bb.cronograma, cb.aplicar, { ed: db, conferirDe: false, travado: false, cronAlvo: !!$a.cronAlvo });
return { antes: ab, depois: Oa(bb), n: eb.n, naoAplicadas: eb.naoAplicadas, desfazerBytes: c(db).length + 400,
tetoDesfazer: A.desfazerBytes };
},
aplicar: function (Za, _a, $a, ab) {
ab = ab || {}; $a = $a || {};
var bb = { n: 0, naoAplicadas: [], iaEdicao: null, semDesfazer: null, ids: {}, bytes: 0 };
if (!Za || !Array.isArray(Za.etapas)) { bb.erro = "orçamento inválido"; return bb; }
if (ab.cronAlvo && !ab.destinoDesfazer) {
bb.erro = "a edição no plano da obra precisa do registro do plano para guardar o desfazer — nada foi aplicado";
return bb;
}
var cb = !!(g().travadoPorAprovacao && g().travadoPorAprovacao(Za));
var db = La(_a);
db.removidas.forEach(function (jb) { bb.naoAplicadas.push({ idx: jb.idx, rotulo: z(jb.rotulo, 90), motivo: "ficou de fora junto com a mudança de que ela depende (essa está desmarcada) — marque aquela de volta para esta entrar" }); });
if (cb && !ab.cronAlvo) {
db.aplicar.forEach(function (jb) {
bb.naoAplicadas.push({ idx: jb.idx, rotulo: z(jb.rotulo, 90), motivo: jb.grupo === "cronograma" ?
"orçamento aprovado — o cronograma dele só muda no plano da obra ou numa revisão" : "orçamento aprovado — a planilha e os textos só mudam numa revisão" });
});
return bb;
}
var eb = ab.cronAlvo || null;
if (!eb) {
if (db.aplicar.some(function (jb) { return jb.grupo === "cronograma"; }) && (!Za.cronograma || typeof Za.cronograma !== "object")) Za.cronograma = {};
eb = Za.cronograma || {};
}
var fb = ab.destinoDesfazer || Za, gb = fb.iaEdicao;
var hb = { v: 1, em: $a.em || l(), por: z($a.por, 120), pedido: z($a.pedido, A.pedidoHistorico),
alvo: String($a.alvo || ""), destino: ab.cronAlvo ? "plano" : "orcamento", inversos: [] };
fb.iaEdicao = hb;
if (db.aplicar.some(function (jb) { return jb.grupo === "cronograma"; }) && h() && typeof h().prepararEdicao === "function") h().prepararEdicao(eb, { orc: Za });
var ib = Na(Za, eb, db.aplicar, { ed: hb, conferirDe: true, travado: cb, cronAlvo: !!ab.cronAlvo });
hb.inversos.forEach(function (jb) {
if (jb.t !== "ordem") return;
var kb = _(Za, jb.etapaId);
jb.depois = kb ? e(kb.etapa.itens).map(function (lb) { return lb.id; }) : null;
});
bb.n = ib.n; bb.naoAplicadas = bb.naoAplicadas.concat(ib.naoAplicadas); bb.ids = ib.refs;
bb.bytes = c(hb).length;
if (!ib.n) {
if (gb) fb.iaEdicao = gb; else delete fb.iaEdicao;
return bb;
}
if (bb.bytes > A.desfazerBytes) {
delete fb.iaEdicao;
bb.semDesfazer = "esta edição passa do teto do desfazer (" + o(bb.bytes) + " KB; o teto é " + o(A.desfazerBytes) + " KB) — foi aplicada SEM o botão Desfazer.";
} else bb.iaEdicao = hb;
Ta(fb, { em: hb.em, por: hb.por, pedido: hb.pedido, alvo: hb.alvo, acao: "aplicar", n: ib.n,
naoAplicadas: bb.naoAplicadas.length, desfazer: !bb.semDesfazer });
return bb;
},
desfazer: function (Za, _a) {
_a = _a || {};
var $a = { revertidas: 0, naoRevertidas: [] };
if (_a.cronAlvo && !_a.destinoDesfazer) { $a.erro = "o desfazer do plano da obra precisa do registro do plano — nada foi desfeito"; return $a; }
var ab = _a.destinoDesfazer || Za, bb = ab && ab.iaEdicao;
if (!bb || !Array.isArray(bb.inversos)) { $a.erro = "não há edição da IA para desfazer"; return $a; }
if (bb.destino === "plano" && !_a.cronAlvo) { $a.erro = "esta edição foi no plano de execução da obra — abra o cronograma da obra para desfazer"; return $a; }
if (bb.destino !== "plano" && g().travadoPorAprovacao && g().travadoPorAprovacao(Za)) {
$a.erro = "o orçamento foi aprovado depois da edição da IA — o aprovado não se desfaz; crie uma revisão";
return $a;
}
var cb = _a.cronAlvo || Za.cronograma || {};
var db = {};
bb.inversos.forEach(function (hb, ib) {
if (hb.t !== "ordem" || !Array.isArray(hb.depois)) return;
var jb = _(Za, hb.etapaId);
if (jb && e(jb.etapa.itens).map(function (kb) { return kb.id; }).join("|") !== hb.depois.join("|")) db[ib] = true;
});
for (var eb = bb.inversos.length - 1; eb >= 0; eb--) {
var fb = bb.inversos[eb], gb;
if (bb.destino === "plano" && Sa[fb.t] !== "cronograma") { $a.naoRevertidas.push({ rotulo: fb.r || "", motivo: "fora do plano da obra" }); continue; }
try { gb = Ra(Za, cb, fb, { ordemMudou: !!db[eb] }); } catch (hb) { gb = Pa("falhou: " + String((hb && hb.message) || hb)); }
if (gb.ok) { if (!gb.silencioso) $a.revertidas++; }
else $a.naoRevertidas.push({ rotulo: fb.r || "", motivo: gb.motivo });
}
delete ab.iaEdicao;
Ta(ab, { em: l(), por: z(_a.por, 120), pedido: bb.pedido, alvo: bb.alvo, acao: "desfazer",
n: $a.revertidas, naoRevertidas: $a.naoRevertidas.length });
return $a;
},
limparDesfazer: function (Za) {
if (Za && Za.iaEdicao) { delete Za.iaEdicao; return true; }
return false;
},
fechoDesmarcar: Ka,
deCronogramaAntigo: function (Za, _a) {
var $a = _a || {}, ab = e($a.etapaIds), bb = e(Za && Za.etapas);
var cb = { ops: [], descartadas: [], snapshot: $a.snapshot || null };
if (Za && Za.ok === false) { cb.erro = String(Za.error || Za.erro || "a IA não respondeu"); return cb; }
var db = {};
bb.forEach(function (eb) { if (eb && typeof eb.i === "number") db[eb.i] = (db[eb.i] || 0) + 1; });
bb.forEach(function (eb, fb) {
var gb = eb ? eb.i : undefined;
if (typeof gb !== "number" || !isFinite(gb) || Math.floor(gb) !== gb || gb < 0 || gb >= ab.length) {
cb.descartadas.push({ posicao: fb, motivo: "índice fora da lista de etapas enviada" }); return;
}
if (db[gb] > 1) { cb.descartadas.push({ posicao: fb, motivo: "a etapa " + (gb + 1) + " veio repetida na resposta — as duas foram descartadas" }); return; }
cb.ops.push({ op: "definir_duracao", alvoId: ab[gb], dias: eb.dias, motivo: z(eb.motivo, A.motivo) });
});
return cb;
},
numerosNovos: T,
chaveProibida: function (Za) { return N(Za, 0); },
numLiteral: O,
_etapasCitadas: Xa,
_valor: sa
};
a.IAEdit = Ya;
if (typeof module !== "undefined" && module.exports) module.exports = Ya;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
