/*RA:395e04bcd941b5d87908f578148f7583:a920dc21270dc940bcbb192cb7b7e473*/
(function (a) {
"use strict";
function b(eb, fb) { if (a[eb]) return a[eb]; if (typeof require === "function") { try { return require(fb); } catch (gb) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimEdit", "./bimedit.js"); }
function e() { return b("HidRota", "./hidrota.js"); }
function f(eb, fb, gb) {
if (!fb || j(eb).length < 2 || !e() || !e().GEO) return fb;
var hb = e().GEO, ib = eb.slice().sort(function (nb, ob) { return J(ob, fb) - J(nb, fb); })[0], jb = J(ib, fb);
if (!(jb > s)) return fb;
var kb = { x: (fb.x - ib.x) / jb, z: (fb.z - ib.z) / jb };
var lb = eb.slice().sort(function (nb, ob) { return ((nb.x - ib.x) * kb.x + (nb.z - ib.z) * kb.z) - ((ob.x - ib.x) * kb.x + (ob.z - ib.z) * kb.z); }).pop();
var mb = 2 * (k(gb && gb.chanfro, hb.chanfro) + 2 * k(gb && gb.margemNo, hb.margemNo));
return { x: o(lb.x + kb.x * mb), y: lb.y, z: o(lb.z + kb.z * mb), dn: lb.dn, alemDaPonta: true };
}
function g() { return b("HidKit", "./hidkit.js"); }
function h() { return b("HidImplantacao", "./hidimplantacao.js"); }
function i() { return b("HidNormas", "./hidnormas.js"); }
function j(eb) { return Array.isArray(eb) ? eb : []; }
function k(eb, fb) { if (eb === null || eb === undefined || eb === "") return fb; var gb = Number(eb); return isFinite(gb) ? gb : fb; }
function l(eb) { return eb == null ? "" : String(eb); }
function m(eb) { return eb == null ? eb : JSON.parse(JSON.stringify(eb)); }
var n = 10000;
function o(eb) { return Math.round(eb * n) / n; }
function p(eb) { return Math.floor(eb * n + 1e-6) / n; }
function q(eb) { return Math.ceil(eb * n - 1e-6) / n; }
function r(eb) { return (Math.round(eb * 100) / 100).toFixed(2).replace(".", ","); }
var s = 1e-6;
var t = 0.0375, u = 0.05, v = 0.005;
var w = 40;
var x = 3;
var y = 0.005, z = 1.5;
var A = 40;
var B = 5000;
var C = 100, D = 30;
var E = 0.5;
var F = 0.001, G = 0.003, H = 95;
var I = Infinity;
function J(eb, fb) { var gb = eb.x - fb.x, hb = eb.z - fb.z; return Math.sqrt(gb * gb + hb * hb); }
function K(eb) { return eb / 1000 / 2; }
function L(eb, fb) { var gb = eb.x - fb.x, hb = eb.y - fb.y, ib = eb.z - fb.z; return Math.sqrt(gb * gb + hb * hb + ib * ib); }
var M = {
raioAmbiente: 4.0,
frenteAparelho: 0.15,
passoCaixa: 0.05,
saidaAlemDoRamal: 0.45,
afastParede: 0.10,
raioPorta: 0.60,
pesoBacia: 0.5,
lateralEntradaAF: 0.20,
recuoEspera: 0.30,
folgaTampaCaixa: 0.10,
afastQuedaCaixa: 0.30,
degrauMinimoCaixa: 0.02,
folgaCosta: 0.03,
paredeAtrasMax: 0.60,
corredorDesconector: 0.60,
margemVent: 0.10,
caixasAvaliadas: 12,
caixasRefeitas: 3,
distCandidatos: 0.25,
passoParede: 0.05,
deslizeParede: 0.60,
pesoCurva: 0.30,
raioDuplicado: 0.10,
raioCaixaGordura: 15.0,
esperaGordura: 0.30,
alturaSaidaVentilacao: 3.50
};
var N = { "hid-caixa-sifonada": "caixa_sifonada", "hid-ralo": "ralo_seco", "hid-ralo-linear": "ralo_seco", "hid-caixa-gordura": "caixa_gordura", "hid-caixa-inspecao": "caixa_inspecao",
"hid-tg-girafacil": "caixa_sifonada", "hid-tg-ralo-conico": "ralo_seco", "hid-tg-ralo-cilindrico": "ralo_seco", "hid-tg-ralo-quadrado": "ralo_seco", "hid-tg-ralo-articulado": "ralo_seco" };
var O = { caixa_sifonada: 1, ralo_sifonado: 1, ralo_seco: 1, caixa_gordura: 1, caixa_inspecao: 1 };
function P(eb) {
if (!eb) return null;
if (N[eb.famId]) {
if (eb.famId === "hid-ralo" || eb.famId === "hid-ralo-linear") { var fb = b("HidFamilias", "./hidfamilias.js"), gb = fb && fb.porId ? fb.porId(eb.famId) : null, hb = gb ? j(gb.tipos).filter(function (kb) { return kb.id === eb.tipoId; })[0] : null; return hb && /sifon/i.test(l(hb.nome)) ? "ralo_sifonado" : "ralo_seco"; }
return N[eb.famId];
}
var ib = b("HidBiblioteca", "./biminstbiblioteca.js"), jb = null;
try { jb = ib && ib.motorDe ? ib.motorDe(eb.famId, eb.tipoId) : null; } catch (kb) { jb = null; }
return jb && O[jb] ? jb : null;
}
function Q(eb) { return j(eb && eb.hidRedes).filter(function (fb) { return !/^rede-auto/.test(String(fb && fb.id)); }); }
function R(eb) {
return j(eb && eb.familias).map(function (fb) { var gb = P(fb); return gb ? { id: String(fb.id), tipo: gb, f: fb } : null; }).filter(Boolean);
}
function S(eb, fb) {
if (fb !== "caixa_sifonada") return c().PECAS[fb] ? c().PECAS[fb].dn : null;
var gb = b("HidFamilias", "./hidfamilias.js"), hb = b("HidBiblioteca", "./biminstbiblioteca.js"), ib = "";
var jb = gb && gb.porId ? gb.porId(eb.famId) : null, kb = jb ? j(jb.tipos).filter(function (ob) { return ob.id === eb.tipoId; })[0] : null;
if (kb) ib = l(kb.nome);
var lb = null; try { lb = hb && hb.dim ? hb.dim(eb.famId, eb.tipoId) : null; } catch (ob) { lb = null; }
var mb = /(\d{2,3})\s*x\s*(\d{2,3})/i.exec(ib), nb = lb && lb.corpo ? lb.corpo : (mb ? k(mb[1], 0) : 0);
return Ga(nb || null).dn;
}
function T(eb) {
var fb = g(), gb = [];
eb.forEach(function (hb, ib) {
var jb = fb.tipoDaFamilia(hb.famId, hb.tipoId); if (!jb) return;
var kb = eb.slice(0, ib).filter(function (lb) { return fb.tipoDaFamilia(lb.famId, lb.tipoId) === jb && J(lb, hb) <= M.raioDuplicado && Math.abs(k(lb.y, 0) - k(hb.y, 0)) <= M.raioDuplicado && !gb.some(function (mb) { return mb.id === String(lb.id); }); })[0];
if (kb) gb.push({ id: String(hb.id), de: String(kb.id), tipo: jb });
});
return gb;
}
var U = 1e9, V = 1e-9;
function W(eb) { return String(Math.round(eb * 100)); }
function X(eb, fb) {
if (eb && eb[fb] != null && isFinite(Number(eb[fb]))) return Number(eb[fb]);
if (M[fb] != null) return M[fb];
var gb = (e() && e().GEO) || {};
return gb[fb];
}
function Y(eb, fb, gb) {
if (fb == null || !eb) return eb;
var hb = X(gb, "peDireito"), ib = fb + hb / 2, jb = {};
Object.keys(eb).forEach(function (kb) { jb[kb] = eb[kb]; });
jb.paredes = j(eb.paredes).filter(function (kb) { var lb = k(kb.base, -I), mb = lb + k(kb.altura, I); return lb <= ib + s && mb >= ib - s; });
jb.aberturas = j(eb.aberturas).filter(function (kb) { return k(kb.y0, fb) >= fb - hb / 2 && k(kb.y0, fb) < fb + hb - s; });
jb.pilares = j(eb.pilares).filter(function (kb) { var lb = k(kb.base, -I), mb = lb + k(kb.altura, I); return lb <= ib + s && mb >= ib - s; });
jb.vigas = j(eb.vigas).filter(function (kb) { var lb = k(kb.topo, fb), mb = lb - k(kb.altura, 0); return lb > fb - hb / 2 && mb < fb + hb + s; });
jb.familias = j(eb.familias).filter(function (kb) { return k(kb.y1, I) > fb - hb / 2 && k(kb.y0, -I) < fb + hb - s; });
return jb;
}
var Z = { valvula: 1, torneira: 1 };
function _(eb, fb, gb) {
var hb = {}; Object.keys(fb).forEach(function (jb) { hb[jb] = fb[jb]; }); hb.reservaVentilacao = gb; hb._reservaEncaixe = true;
var ib = {}; Object.keys(eb).forEach(function (jb) { ib[jb] = eb[jb]; }); ib.parametros = hb;
return ib;
}
function $(eb) { return j(eb && eb.pendencias).filter(function (fb) { return /^amb\.ventilacao/.test(String(fb.chave || "")) && fb.chave !== "amb.ventilacao_encaixe"; }).length; }
function aa(eb) { return j(eb && eb.pendencias).filter(function (fb) { return fb.chave === "amb.ventilacao_encaixe"; })[0] || null; }
function ba(eb) { return j(eb && eb.avisos).filter(function (fb) { return /ventila[çc][ãa]o.*passa perto de outro tubo/.test(String(fb && fb.texto || "")); }).length; }
function ca(eb, fb, gb) {
var hb = j(fb && fb.pendencias).filter(function (tb) { return tb.chave === "amb.ventilacao_encaixe" && tb.acao && k(tb.acao.falta0Mm, 0) > F * 1000 && tb.acao.yTomada != null; })[0];
if (!hb) return null;
var ib = hb.acao, jb = k(ib.falta0Mm, 0) / 1000 + G;
var kb = o(Math.max(k(ib.reserva, 0), k(ib.piso, 0) - k(ib.cobrimento, 0) - (k(ib.yTomada, 0) - jb + K(k(ib.dnEs, 0)))));
if (!(kb > k(ib.reserva, 0) + s)) return { pe: hb, reserva: kb, base: k(ib.reserva, 0), r2: null, ok: false };
var lb = fb && fb.ventilacao && fb.ventilacao.tomada ? { x: fb.ventilacao.tomada.x, z: fb.ventilacao.tomada.z, trecho: fb.ventilacao.tomada.trecho, ramais: {} } : null;
if (lb) j(fb.ventilacao.ramais).forEach(function (tb) { if (tb.tomada) lb.ramais[tb.desconector] = tb.tomada; });
var mb = null, nb = false;
function ob(tb) { var ub = _(eb, gb, kb); if (tb) ub.parametros._tomadaPrev = tb; try { mb = Xa(ub); } catch (vb) { mb = null; } nb = !!(mb && mb.ok && mb.reservaEncaixe > s && !aa(mb) && $(mb) <= $(fb)); }
ob(lb); if (!nb && lb) ob(null);
var pb = !nb && mb && mb.ok && $(mb) <= $(fb) ? aa(mb) : null, qb = pb && pb.acao;
if (qb && k(qb.falta0Mm, 0) > F * 1000 && qb.yTomada != null) {
var rb = o(Math.max(kb, k(qb.piso, 0) - k(qb.cobrimento, 0) - (k(qb.yTomada, 0) - (k(qb.falta0Mm, 0) / 1000 + G) + K(k(qb.dnEs, 0)))));
if (rb > kb + s) { var sb = mb; kb = rb; ob(null); if (!nb) mb = mb || sb; }
}
return { pe: hb, reserva: kb, base: k(ib.reserva, 0), r2: mb, ok: nb };
}
function da(eb) {
var fb = ra(eb), gb = (eb && eb.parametros) || {};
var hb = gb._semEncaixe || (typeof process !== "undefined" && process.env && process.env.HID_SEM_ENCAIXE === "1");
if (!fb || !fb.ok || !j(fb.ops).length || hb || gb._reservaEncaixe) return fb;
var ib = b("HidEncaixe", "./hidencaixe.js"), jb = c(), kb = d(), lb = b("HidGeo", "./biminstgeo.js");
if (!ib || !jb || !kb || !lb) return fb;
try {
var mb = [], nb = {}; (function wb(xb) { j(xb).forEach(function (yb) { if (!yb) return; if (yb.op === "lote") wb(yb.ops); else { mb.push(yb); if (yb.op === "trecho") nb[String(yb.id)] = 1; } }); })(fb.ops);
var ob = kb.aplicar(j(eb.ops).concat([{ op: "lote", id: "amb-encaixe", ops: fb.ops }])), pb = ob.instalacoes || {};
var qb = j(pb.trechos).filter(function (wb) { return !nb[String(wb.id)]; }).map(function (wb) { var xb = {}; Object.keys(wb).forEach(function (yb) { xb[yb] = wb[yb]; }); xb.op = "trecho"; return xb; });
var rb = j(jb.rede(ob, eb.avaliarFam).conectores).map(function (wb) { return { x: wb.x, y: wb.y, z: wb.z }; });
var sb = ib.radial(mb, j(pb.pecas), { fixos: qb, pontos: rb });
if (j(sb.apagar).length) { var tb = {}; sb.apagar.forEach(function (wb) { tb[wb] = 1; }); mb = mb.filter(function (wb) { return !(wb.op === "trecho" && tb[String(wb.id)]); }); (function wb(xb) { for (var yb = xb.length - 1; yb >= 0; yb--) { var zb = xb[yb]; if (!zb) continue; if (zb.op === "lote") wb(zb.ops); else if (zb.op === "trecho" && tb[String(zb.id)]) xb.splice(yb, 1); } })(fb.ops); }
var ub = ib.folgar(mb, { fixos: qb, pontos: rb, pecas: j(pb.pecas), familias: j(ob.familias), avaliarFam: eb.avaliarFam, BimInst: jb, HidGeo: lb });
j(ub.novos).forEach(function (wb) { fb.ops.push(wb); });
if (ub.apagar.length) { var vb = {}; ub.apagar.forEach(function (wb) { vb[wb] = 1; }); (function wb(xb) { for (var yb = xb.length - 1; yb >= 0; yb--) { var zb = xb[yb]; if (!zb) continue; if (zb.op === "lote") wb(zb.ops); else if (zb.op === "trecho" && vb[String(zb.id)]) xb.splice(yb, 1); } })(fb.ops); }
if (sb.ajustes.length || ub.ajustes.length) fb.encaixe = { radial: sb.ajustes, folgas: ub.ajustes };
j(ub.pendentes).forEach(function (wb) {
var xb = wb.texto ? wb.texto : "Encaixe: o trecho " + wb.trecho + " (" + wb.sistema + ", DN " + wb.dn + ") não comporta as duas conexões — faltam " + wb.mm + " mm. Afaste o tubo de queda (ou a peça) dessa distância e trace de novo; nunca um joelho de 90° no horizontal do esgoto (NBR 8160)";
(fb.pendencias = fb.pendencias || []).push({ chave: "amb.encaixe", motivo: xb, texto: xb, elementos: [wb.trecho].concat(wb.outro ? [wb.outro] : []), acao: { tipo: "ajustar", ids: [wb.trecho].concat(wb.outro ? [wb.outro] : []) } });
});
} catch (wb) {
fb.encaixeErro = String(wb && wb.message || wb);
(fb.pendencias = fb.pendencias || []).push({ chave: "amb.encaixe", motivo: "Ajuste de encaixe não rodou (" + fb.encaixeErro + "): o traçado ficou sem o ajuste das peças — confira o encaixe no 3D", texto: "Ajuste de encaixe não rodou (" + fb.encaixeErro + "): o traçado ficou sem o ajuste das peças — confira o encaixe no 3D", elementos: j(fb.ops).filter(function (xb) { return xb && xb.op === "trecho"; }).map(function (xb) { return String(xb.id); }) });
}
return fb;
}
function ea(eb) {
if (eb && !(eb.parametros && eb.parametros._csMemo)) { var fb = {}, gb = {}; Object.keys(eb).forEach(function (kb) { fb[kb] = eb[kb]; }); Object.keys(eb.parametros || {}).forEach(function (kb) { gb[kb] = eb.parametros[kb]; }); gb._csMemo = {}; fb.parametros = gb; eb = fb; }
var hb = fa(eb), ib = eb && eb.parametros && eb.parametros.manter, jb = ib ? b("HidManter", "./hidmanter.js") : null;
if (hb && hb.ok && jb && jb.desencontrar) hb.idsNovos = jb.desencontrar(hb, ib, eb.ops);
return hb;
}
function fa(eb) {
var fb = ha(eb);
if (!fb || !fb.ok || !Array.isArray(fb.ops) || !eb) return fb;
var gb = typeof a !== "undefined" && a.HidVentPrimario ? a.HidVentPrimario : (typeof require === "function" ? (function () { try { return require("./hidventprimario.js"); } catch (ib) { return null; } })() : null);
if (!gb || !gb.refazer) return fb;
var hb = null; try { hb = gb.refazer({ ops: eb.ops, novas: fb.ops, avaliarFam: eb.avaliarFam, parametros: eb.parametros }); } catch (ib) { hb = { ops: [], pendencia: "ventilador primário: não consegui refazer depois do religar (" + (ib && ib.message ? ib.message : ib) + ")" }; }
if (hb.ops.length) fb.ops = fb.ops.concat(hb.ops);
if (hb.texto || hb.pendencia) { fb.avisos = Array.isArray(fb.avisos) ? fb.avisos : []; fb.avisos.push({ texto: hb.pendencia || hb.texto, chave: hb.pendencia ? "vent.primario" : "vent.primario.refeito" }); }
return fb;
}
function ga(eb) {
var fb = typeof a !== "undefined" && a.HidTracoInv ? a.HidTracoInv : (typeof require === "function" ? (function () { try { return require("./hidtracoinv.js"); } catch (ub) { return null; } })() : null);
var gb = typeof a !== "undefined" && a.BimEdit ? a.BimEdit : null, hb = g();
if (!fb || !fb.validar || !gb || !hb || !eb || !eb.estado) return { ok: true, falhas: [], texto: null };
var ib = j(eb.aparelhos).map(String);
var jb = {}; hb.achatar(j(eb.novas)).forEach(function (ub) { if (ub && ub.op === "trecho" && ub.id != null) { jb[String(ub.id)] = 1; jb[String(ub.id) + "b"] = 1; } });
function kb(ub) { return ub.chave + "|" + ub.texto; }
var lb = {}, mb = null, nb = null, ob = {}, pb = {}, qb = j(eb.estado.instalacoes && eb.estado.instalacoes.trechos).some(function (ub) { return ub.sistema === "ventilacao" && +ub.dn >= 100; }) || !!(fb.ventiladorTerreo && fb.ventiladorTerreo(eb.estado));
j(eb.estado.familias).forEach(function (ub) { pb[String(ub.id)] = 1; });
try { fb.validar({ estado: eb.estado, avaliarFam: eb.avaliarFam, ambientes: [], aparelhos: ib }).falhas.forEach(function (ub) { lb[kb(ub)] = 1; if (ub.chave === "inv.af_sem_caixa" || ub.chave === "inv.af_ponto_sem_tubo") j(ub.elementos).forEach(function (vb) { ob[vb] = 1; }); }); } catch (ub) { lb = {}; }
function rb(ub) {
if (lb[kb(ub)]) return false;
if (ub.chave === "inv.af_sem_caixa") return j(ub.elementos).some(function (vb) { return pb[vb] && !ob[vb]; });
if (ub.chave === "inv.ventilador_primario") return qb;
return true;
}
try { mb = fb.validar({ estado: gb.aplicar(j(eb.ops).concat([{ op: "lote", id: "previa-religar-inv", ops: j(eb.novas) }])), avaliarFam: eb.avaliarFam, ambientes: j(eb.ambientes), aparelhos: ib, novos: jb }); } catch (ub) { nb = ub && ub.message ? ub.message : String(ub); }
if (!mb) return { ok: false, falhas: [{ chave: "inv.erro", texto: "a conferência do traçado falhou (" + (nb || "sem resultado") + ")", elementos: ib }], texto: "Religar recusado: não consegui conferir o traçado (" + (nb || "sem resultado") + "). O modelo ficou como estava — use Traçar no cômodo." };
var sb = j(mb.falhas).filter(rb);
var tb = j(mb.falhas).filter(function (ub) { return !rb(ub) && (ub.chave === "inv.af_sem_caixa" || ub.chave === "inv.ventilador_primario"); });
if (sb.length && typeof process !== "undefined" && process.env && process.env.HID_INV_LOG) console.error("RELIGAR-RECUSA: " + sb.map(function (ub) { return ub.chave + " " + ub.texto; }).join(" | "));
if (!sb.length) return { ok: true, falhas: [], faltam: tb, texto: null };
return { ok: false, falhas: sb, faltam: tb, texto: "Religar recusado (o cômodo ficaria incompleto): " + sb.slice(0, 3).map(function (ub) { return ub.texto; }).join(" · ") + (sb.length > 3 ? " · e mais " + (sb.length - 3) : "") + ". O modelo ficou como estava — corrija e religue." };
}
function ha(eb) {
var fb = (eb && eb.parametros) || {}, gb = j(fb.aguaNos);
if (!gb.length) return oa(eb);
function hb(lb) { var mb = {}; Object.keys(fb).forEach(function (ob) { mb[ob] = fb[ob]; }); mb.aguaNos = null; mb._aguaDe = lb; var nb = {}; Object.keys(eb).forEach(function (ob) { nb[ob] = eb[ob]; }); nb.parametros = mb; return oa(nb); }
function ib(lb) { return !lb || !lb.ok || j(lb.pendencias).some(function (mb) { return /agua_fria/.test(l(mb.chave)); }); }
var jb = null; try { jb = hb(gb); } catch (lb) { jb = null; }
if (!ib(jb)) return jb;
var kb = hb(null);
return ib(kb) && jb && jb.ok && !(kb && kb.ok) ? jb : kb;
}
function ia(eb) { return ba(eb) + j(eb && eb.avisos).filter(function (fb) { return /ventila[çc][ãa]o.*ficou em DN .*com a redu[çc][ãa]o/.test(String(fb && fb.texto || "")); }).length; }
function ja(eb, fb) {
var gb = (fb && fb.parametros) || {}; if (!eb || !eb.ok || !eb.esperaNaPonta || gb._esperaPerto || !ia(eb)) return eb;
if (typeof process !== "undefined" && process.env && process.env.HID_SEM_ESPERA_PERTO === "1") return eb;
var hb = null;
[eb.esperaNaPonta, -eb.esperaNaPonta].forEach(function (ib) {
if (hb && !ia(hb)) return;
var jb = {}; Object.keys(gb).forEach(function (mb) { jb[mb] = gb[mb]; }); jb._esperaPerto = ib;
var kb = {}; Object.keys(fb).forEach(function (mb) { kb[mb] = fb[mb]; }); kb.parametros = jb;
var lb = null; try { lb = da(kb); } catch (mb) { lb = null; }
if (!lb || !lb.ok || ia(lb) >= ia(hb || eb) || ba(lb) > ba(eb) || j(lb.pendencias).length > j(eb.pendencias).length) return;
hb = lb;
});
if (!hb) return eb;
(hb.decisoes = hb.decisoes || []).push({ id: "amb.espera_perto", texto: "Espera de água do ambiente mais perto dos aparelhos: na distância de sempre, a coluna que desce nela ficaria colada na ventilação ou não deixaria lugar para o DN dela." });
return hb;
}
function ka(eb, fb) {
var gb = (fb && fb.parametros) || {}, hb = 4;
function ib(ob) { return j(ob && ob.pendencias).some(function (pb) { return pb.chave === "amb.ventilacao"; }); }
if (!eb || !eb.ok || gb.rapido || !ib(eb) || !eb.caixaSifonada || !(eb.caixaSifonada.avaliadas > 1)) return eb;
var jb = j(gb._csFora).slice(), kb = eb;
for (var lb = 0; lb < hb; lb++) {
if (!kb || !kb.caixaSifonada) return eb;
jb = jb.concat([{ x: kb.caixaSifonada.x, z: kb.caixaSifonada.z }]);
var mb = {}; Object.keys(gb).forEach(function (ob) { mb[ob] = gb[ob]; }); mb._csFora = jb;
var nb = {}; Object.keys(fb).forEach(function (ob) { nb[ob] = fb[ob]; }); nb.parametros = mb;
try { kb = da(nb); } catch (ob) { kb = null; }
if (kb && kb.ok && !ib(kb) && j(kb.pendencias).length < j(eb.pendencias).length) return kb;
}
return eb;
}
function la(eb) {
var fb = eb && eb.caixaSifonada, gb = j(eb && eb.ops).filter(function (sb) { return sb.op === "trecho" && sb.sistema === "esgoto" && J(sb.p1, sb.p2) > 0.02; }), hb = eb && eb.tqAuto, ib = 0, jb = 0;
gb.forEach(function (sb) { ib += J(sb.p1, sb.p2); });
if (!fb || fb.x == null || !hb || hb.x == null) return { giro: -1, L: ib };
var kb = { x: fb.x, z: fb.z }, lb = null, mb = {}, nb = 0;
for (var ob = 0; ob < gb.length && J(kb, hb) > 0.03; ob++) {
var pb = gb.filter(function (sb) { return !mb[sb.id] && k(sb.dn, 0) >= nb && J(sb.p2, kb) > 0.02 && ((!ob && k(sb.dn, 0) >= 50 && J(sb.p1, kb) < 0.12 && J(sb.p2, kb) > J(sb.p1, kb)) || J(sb.p1, kb) + J(kb, sb.p2) - J(sb.p1, sb.p2) < 0.002); }).sort(function (sb, tb) { return k(tb.dn, 0) - k(sb.dn, 0); })[0]; if (!pb) return { giro: -1, L: ib };
mb[pb.id] = 1; nb = k(pb.dn, 0); var qb = J(pb.p1, pb.p2), rb = { x: (pb.p2.x - pb.p1.x) / qb, z: (pb.p2.z - pb.p1.z) / qb };
if (lb) jb += Math.acos(Math.max(-1, Math.min(1, lb.x * rb.x + lb.z * rb.z))) * 180 / Math.PI;
lb = rb; kb = { x: pb.p2.x, z: pb.p2.z };
}
return { giro: jb, L: ib };
}
function ma(eb, fb) {
var gb = (fb && fb.parametros) || {}, hb = 100, ib = 6;
if (!eb || !eb.ok || gb.rapido || gb._semVoltaTq || !eb.tqAuto || !(eb.tqAuto.lugares > 1)) return eb;
var jb = la(eb), kb = eb, lb = jb; if (!(jb.giro > hb)) return eb;
for (var mb = 0, nb = 0; mb < eb.tqAuto.lugares && nb < ib; mb++) {
if (mb === k(eb.tqAuto.lugar, 0)) continue; nb++;
var ob = {}; Object.keys(gb).forEach(function (sb) { ob[sb] = gb[sb]; }); ob._tqLugar = mb; ob._semVoltaTq = true;
var pb = {}; Object.keys(fb).forEach(function (sb) { pb[sb] = fb[sb]; }); pb.parametros = ob;
var qb = null; try { qb = da(pb); } catch (sb) { qb = null; }
if (!qb || !qb.ok || j(qb.pendencias).length > j(eb.pendencias).length) continue;
var rb = la(qb); if (rb.giro >= 0 && rb.giro < lb.giro - 1 && rb.L < jb.L * 1.25 + 0.3) { kb = qb; lb = rb; }
}
if (kb !== eb) (kb.decisoes = kb.decisoes || []).push({ id: "amb.tq_sem_volta", texto: "Tubo de queda noutro lugar do shaft: no primeiro, o esgoto da caixa sifonada dava " + Math.round(jb.giro) + "° de curvas até ele; aqui dá " + Math.round(lb.giro) + "°." });
return kb;
}
function na(eb, fb) {
var gb = {}, hb = {}; Object.keys((eb && eb.parametros) || {}).forEach(function (ib) { gb[ib] = eb.parametros[ib]; }); gb._tqLugar = fb;
Object.keys(eb).forEach(function (ib) { hb[ib] = eb[ib]; }); hb.parametros = gb;
try { return oa(hb); } catch (ib) { return null; }
}
function oa(eb) {
var fb = da(eb), gb = (eb && eb.parametros) || {};
if (fb && !fb.ok && fb.tqAuto && gb._tqLugar == null) {
for (var hb = 1, ib = fb.tqAuto.lugares, jb; hb < ib; hb++) {
jb = Date.now(); var kb = na(eb, hb);
if (kb && kb.ok) { fb = kb; break; }
if (hb === 1 && ib > 3 && a.HidNucleos) { var lb = a.HidNucleos.lugares(eb, 2, ib, Date.now() - jb); if (lb === -1) break; if (lb > 2) hb = lb - 1; }
}
if (!fb.ok) return fb;
}
if (fb && fb.ok && fb.tqAuto && fb.tqAuto.x != null && !gb._csRef && j(fb.pendencias).some(function (Db) { return Db.chave === "amb.ventilacao"; })) {
var mb = {}; Object.keys(gb).forEach(function (Db) { mb[Db] = gb[Db]; }); mb._csRef = { x: fb.tqAuto.x, z: fb.tqAuto.z, cv: fb.tqAuto.cv }; mb._tqLugar = fb.tqAuto.lugar;
var nb = {}; Object.keys(eb).forEach(function (Db) { nb[Db] = eb[Db]; }); nb.parametros = mb;
var ob = null; try { ob = oa(nb); } catch (Db) { ob = null; }
var pb = function (Db) { var Eb = d(); if (!Eb || !Db) return 0; var Fb = null; try { Fb = ab(Eb.aplicar(j(eb.ops).concat([{ op: "lote", id: "prova-arvore", origem: "hidkit", ops: j(Db.ops) }])), eb.avaliarFam); } catch (Gb) { Fb = null; } return Fb ? Fb.divide.length + Fb.nRestam : 0; };
if (ob && ob.ok && pb(ob) > pb(fb)) ob = null;
if (ob && ob.ok && !j(ob.pendencias).some(function (Db) { return Db.chave === "amb.ventilacao"; })) { (ob.decisoes = ob.decisoes || []).push({ id: "amb.caixa_perto_tq", texto: "Caixa sifonada puxada para o tubo de queda " + (ob.tqAuto ? "do shaft" : "") + ": perto da bacia a ventilação dela não tinha parede livre para subir (as paredes levam a água fria); perto do shaft ela sobe no lugar da coluna, ao lado do TQ." }); fb = ob; }
}
fb = ma(fb, eb);
fb = ka(fb, eb);
fb = ja(fb, eb);
var qb = fb && fb.ok ? fb.medidaLavatorio : null;
if (!qb || j(gb._lavDireto).length || gb._reservaEncaixe) return fb;
var rb = [];
qb.lavs.forEach(function (Db) {
var Eb = Ua(fb.ops, Db, qb.Pd, qb.caixa, true), Fb = Eb + J(qb.Pd, qb.q), Gb = J(Db, qb.q);
if (Eb > 0 && Fb > 1.8 * Gb && Fb - Gb > 1.3) rb.push({ id: Db.id, ate: o(Fb), reta: o(Gb) });
});
if (!rb.length) return fb;
var sb = []; rb.forEach(function (Db) { if (sb.indexOf(Db.id) < 0) sb.push(Db.id); });
var tb = rb.map(function (Db) { return Db.id + ": " + r(Db.ate) + " m contra " + r(Db.reta) + " m em linha reta"; }).join("; ");
var ub = function (Db) { (fb.avisos = fb.avisos || []).push({ texto: "lavatório " + sb.join(", ") + ": o esgoto vai até a caixa sifonada e volta (" + tb + "). Tentei ligar direto ao ramal e não fechou: " + Db, elementos: sb.slice(), acao: { tipo: "ajustar", ids: sb.slice() } }); return fb; };
var vb = qb.caixaUsuario && qb.recept.every(function (Db) { return sb.indexOf(String(Db)) >= 0; }) ? qb.caixaUsuario : null;
var wb = {}; Object.keys(gb).forEach(function (Db) { wb[Db] = gb[Db]; }); wb._lavDireto = sb;
var xb = {}; Object.keys(eb).forEach(function (Db) { xb[Db] = eb[Db]; }); xb.parametros = wb;
var yb = null; try { yb = ja(da(xb), xb); } catch (Db) { yb = null; }
if (!yb || !yb.ok) return ub("sem caminho para o ramal" + (yb && j(yb.pendencias)[0] ? " (" + String(yb.pendencias[0].motivo || yb.pendencias[0].texto).slice(0, 120) + ")" : ""));
if (ta(fb, yb)) return ub("ligado direto, ganharia pendência nova (" + String((j(yb.pendencias).filter(function (Db) { return !j(fb.pendencias).some(function (Eb) { return Eb.chave === Db.chave; }); })[0] || j(yb.pendencias)[0] || {}).motivo || "").slice(0, 120) + ")");
var zb = qb.lavs.some(function (Db) { if (sb.indexOf(Db.id) < 0) return false; var Eb = Ua(yb.ops, Db, qb.Pd, null, true), Fb = Eb + J(qb.Pd, qb.q), Gb = J(Db, qb.q); return Eb > 0 && Fb > 2 * Gb && Fb - Gb > 1.5; });
if (zb) return ub("ligado direto, o caminho ainda dá a volta");
var Ab = !yb.caixaSifonada && !j(yb.ops).some(function Db(Eb) { return Eb && (Eb.op === "lote" ? j(Eb.ops).some(Db) : (Eb.op === "peca" && /^(caixa_sifonada|ralo_)/.test(String(Eb.peca)))); });
if (Ab && gb.exigirCaixaSifonada !== false && (fb.caixaSifonada || qb.caixa)) return ub("ligado direto, o cômodo ficaria sem caixa sifonada — regra do projeto: área molhada sempre com caixa sifonada");
var Bb = qb.lavs.filter(function (Db) { if (sb.indexOf(Db.id) < 0) return false; var Eb = {}; Ua(yb.ops, Db, qb.Pd, null, true, Eb); return Eb.giro > va; }).map(function (Db) { return Db.id; });
if (Bb.length) return ub("a descida do lavatório fica perto demais do fim do ramal para a junção de 45° a favor do fluxo; ligado direto, o esgoto andaria para trás e entraria contra o fluxo. Afaste o lavatório do fim do ramal e trace de novo");
yb.avisos.push({ texto: "lavatório " + sb.join(", ") + " ligado direto ao ramal: o esgoto dele ia até a caixa sifonada e voltava (" + tb + ") — o lavatório tem sifão próprio (NBR 8160) e entra no ramal por junção de 45°" + (Ab ? ". O ambiente ficou sem caixa sifonada e, com ela, sem ponto de lavagem de piso (grelha): se o piso precisa de ralo, ponha-o e trace de novo" : ""), elementos: sb.slice(), acao: null });
yb.decisoes.push({ id: "amb.lavatorio_direto", texto: "Lavatório " + sb.join(", ") + " direto ao ramal (o esgoto ia até a caixa sifonada e voltava: " + tb + ")." });
if (vb) {
var Cb = j(yb.ops).some(function Db(Eb) { return Eb && (Eb.op === "lote" ? j(Eb.ops).some(Db) : (Eb.op === "trecho" && Eb.sistema === "esgoto" && [Eb.p1, Eb.p2].some(function (Fb) { return Fb && Math.hypot(Fb.x - qb.caixa.x, Fb.z - qb.caixa.z) < 0.2; }))); });
if (!Cb) return ub("a caixa sifonada " + vb + ", posta no modelo como ralo do lavabo, ficaria sem ligação ao ramal");
yb.avisos.push({ texto: "lavabo com ralo: a caixa sifonada " + vb + " fica como ponto de lavagem do piso, ligada ao ramal; o lavatório " + sb.join(", ") + " vai direto (sifão próprio). O fecho hídrico dela é mantido pela lavagem do piso", elementos: [vb], acao: null });
yb.decisoes.push({ id: "amb.lavabo_ralo", texto: "Lavabo com ralo: caixa sifonada " + vb + " mantida como ponto de lavagem do piso; lavatório " + sb.join(", ") + " direto ao ramal." });
}
return yb;
}
function pa(eb) {
var fb = c(), gb = false; if (!fb || !fb.abaixoDaMinima) return false;
(function hb(ib) { j(ib).forEach(function (jb) {
if (!jb) return;
if (jb.op === "lote") { hb(jb.ops); return; }
if (jb.op !== "trecho" || jb.sistema !== "esgoto" || !jb.p1 || !jb.p2) return;
var kb = Math.sqrt(Math.pow(jb.p2.x - jb.p1.x, 2) + Math.pow(jb.p2.z - jb.p1.z, 2)); if (!(kb > 0.05) || Math.abs(jb.p2.y - jb.p1.y) > kb) return;
if (fb.abaixoDaMinima("esgoto", k(jb.dn, 0), 100 * (jb.p1.y - jb.p2.y) / kb)) { gb = true; }
}); })(eb && eb.ops);
return gb;
}
function qa(eb, fb) {
var gb = e(), hb = b("BimInstGeo", "./biminstgeo.js"), ib = false, jb = [], kb = [], lb = {}, mb = gb && gb.GEO ? k(gb.GEO.folga, 0) : 0;
if (!gb || !gb._int || !gb._int.segSeg3) return false;
function nb(pb) { var qb = null; try { qb = hb && hb.cotasTubo ? hb.cotasTubo(pb.material, pb.dn) : null; } catch (rb) { qb = null; } return (qb && qb.de > 0 ? qb.de / 1000 : k(pb.dn, 0) / 1000) / 2; }
function ob(pb, qb) { j(pb).forEach(function (rb) { if (!rb) return; if (rb.op === "lote") { ob(rb.ops, qb); return; } if (rb.op === "trecho" && rb.p1 && rb.p2) qb(rb); }); }
ob(eb && eb.ops, function (pb) { lb[String(pb.id)] = 1; if (pb.sistema === "ventilacao") kb.push(pb); else if (pb.sistema === "agua_fria" || pb.sistema === "agua_quente") jb.push(pb); });
j(fb && fb.estado && fb.estado.instalacoes && fb.estado.instalacoes.trechos).forEach(function (pb) { if (pb && pb.p1 && pb.p2 && !lb[String(pb.id)] && (pb.sistema === "agua_fria" || pb.sistema === "agua_quente")) jb.push(pb); });
kb.forEach(function (pb) { jb.forEach(function (qb) { if (!ib && gb._int.segSeg3(pb.p1, pb.p2, qb.p1, qb.p2) - nb(pb) - nb(qb) < mb - 1e-3) ib = true; }); });
return ib;
}
function ra(eb) {
var fb = sa(eb);
if (fb && fb.ok && fb.semTomadaQueCabe) { fb.avisos = j(fb.avisos); fb.avisos.push({ texto: "ventilação de " + String(fb.ambiente && fb.ambiente.id || "") + ": nenhum ponto do ramal de esgoto comporta o tê entre as conexões e o refeito com a rota reservada não coube — a tomada ficou pelo ponto mais próximo; confira o encaixe (conexão sobre conexão) no 3D e no Verificar", elementos: [], acao: null }); }
return fb;
}
function sa(eb) {
var fb = Xa(eb), gb = (eb && eb.parametros) || {};
if (gb._reservaEncaixe) return fb;
if (fb && fb.ok && fb.semTomadaQueCabe && gb.reservaTe !== true) {
var hb = {}; Object.keys(gb).forEach(function (rb) { hb[rb] = gb[rb]; }); hb.reservaTe = true;
var ib = {}; Object.keys(eb).forEach(function (rb) { ib[rb] = eb[rb]; }); ib.parametros = hb;
var jb = null; try { jb = Xa(ib); } catch (rb) { jb = null; }
if (jb && jb.ok && !jb.semTomadaQueCabe && j(jb.pendencias).length <= j(fb.pendencias).length && !pa(jb) && !qa(jb, ib)) { fb = jb; eb = ib; gb = hb; }
}
var kb = ca(eb, fb, gb);
if (kb && kb.ok && !ba(kb.r2)) return kb.r2;
var lb = kb && kb.ok ? kb.r2 : fb;
if (lb && lb.ok && ba(lb)) {
var mb = k(gb.reservaVentilacao, 0);
for (var nb = 1; nb <= ya; nb++) {
var ob = _(eb, gb, o(mb + nb * xa)), pb = null; try { pb = Xa(ob); } catch (rb) { pb = null; }
if (!pb || !pb.ok || ba(pb)) continue;
if (!aa(pb)) return pb;
var qb = ca(ob, pb, ob.parametros);
if (qb && qb.ok && !ba(qb.r2)) return qb.r2;
}
}
if (kb && kb.ok) return kb.r2;
if (kb && kb.pe) kb.pe.motivo = kb.pe.texto = kb.pe.texto + " — o esgoto não pôde descer " + W(kb.reserva - kb.base) + " cm no enchimento (" + (kb.r2 && kb.r2.reservaEncaixe > s ? "ainda não encaixa" : "o rebaixo/a laje não deixa") + ")";
return fb;
}
function ta(eb, fb) {
var gb = j(fb.pendencias).filter(function (hb) { var ib = /faltam (\d+) mm/.exec(String(hb.motivo || hb.texto || "")); return !(ib && Number(ib[1]) <= wa); }).length;
return gb > j(eb.pendencias).length;
}
var ua = 0.50;
var va = 140;
var wa = 0;
var xa = 0.03, ya = 3;
function za(eb, fb, gb, hb, ib) {
var jb = g(), kb = j(eb.familias), lb = {}, mb = {};
kb.forEach(function (Ab) { lb[String(Ab.id)] = Ab; });
jb.achatar(gb).forEach(function (Ab) { if (Ab.op === "familia" && Ab.kit != null && Z[Ab.kitParte]) mb[String(Ab.id)] = 1; });
var nb = kb.filter(function (Ab) { return !mb[String(Ab.id)] && jb.tipoDaFamilia(Ab.famId, Ab.tipoId); });
var ob = lb[String(hb)]; if (!ob) return null;
var pb = jb._int.ambienteDe(eb, ob), qb = jb._int.pisoDe(eb, fb, ob, null);
var rb = e(), sb = rb ? Y(rb.obstaculosDoBim(eb, null), qb.ok ? qb.y : null, ib).paredes.map(function (Ab) { return rb._int.retSeg(Ab.p1, Ab.p2, k(Ab.espessura, 0)); }).filter(Boolean) : [];
var tb = function (Ab) { if (Ab.famId == null) return { x: k(Ab.x, 0), z: k(Ab.z, 0) }; var Bb = Math.cos(k(Ab.rotY, 0)), Cb = Math.sin(k(Ab.rotY, 0)), Db = X(ib, "frenteAparelho"); return { x: k(Ab.x, 0) + Db * Cb, z: k(Ab.z, 0) + Db * Bb }; };
var ub = function (Ab, Bb) { var Cb = tb(Ab), Db = tb(Bb); return !sb.some(function (Eb) { return rb._int.corta(Eb, Cb, Db, 0); }); };
var vb;
if (pb) vb = nb.filter(function (Ab) { return jb._int.ambienteDe(eb, Ab) === pb; });
else {
vb = [ob]; var wb = true, xb = X(ib, "raioAmbiente");
while (wb) {
wb = false;
nb.forEach(function (Ab) {
if (vb.indexOf(Ab) >= 0) return;
var Bb = jb._int.pisoDe(eb, fb, Ab, null);
if (qb.ok && Bb.ok && Math.abs(Bb.y - qb.y) > X(ib, "margemNo")) return;
if (vb.some(function (Cb) { return J(Cb, Ab) <= xb && ub(Cb, Ab); })) { vb.push(Ab); wb = true; }
});
}
}
vb.sort(function (Ab, Bb) { return kb.indexOf(Ab) - kb.indexOf(Bb); });
var yb = T(vb), zb = {}; yb.forEach(function (Ab) { zb[Ab.id] = 1; });
if (yb.length && !zb[String(ob.id)]) vb = vb.filter(function (Ab) { return !zb[String(Ab.id)]; });
return { id: pb ? "amb" + pb.id : "amb" + vb[0].id, bim: pb, fams: vb, piso: qb, enxerga: ub, duplicados: yb };
}
function Aa(eb, fb) { return g().achatar(eb).filter(function (gb) { return gb.amb === fb && gb.op !== "apagar" && gb.op !== "desanotar"; }); }
function Ba(eb) { var fb = {}; g().achatar(eb).forEach(function (gb, hb) { if ((gb.op === "apagar" || gb.op === "desanotar") && gb.id != null) fb[gb.id] = hb; }); return fb; }
function Ca(eb, fb, gb) {
var hb = g().achatar(eb), ib = Ba(eb), jb = {}, kb = { acessorio: 0, trecho: 1, peca: 2, familia: 3, anotar: 4, criar: 5 }, lb = [];
hb.forEach(function (ob, pb) {
if (ob.op === "apagar" || ob.op === "desanotar" || ob.id == null) return;
var qb = (ob.amb === gb && ob.ambParte !== "reaproveitada") || (ob.kit != null && fb.indexOf(String(ob.kit)) >= 0 && ob.kitParte === "espera");
if (!qb || kb[ob.op] == null) return;
if (ib[ob.id] > pb) return;
jb[ob.id] = ob.op;
});
var mb = {}, nb = {};
hb.forEach(function (ob, pb) {
if (ob.op !== "acessorio" || ob.id == null || ob.trecho == null || ib[ob.id] > pb) return;
if (!jb[ob.id] && (jb[String(ob.trecho)] === "trecho" || mb[String(ob.trecho)])) jb[ob.id] = "acessorio";
if (jb[ob.id]) { nb[ob.id] = pb; if (ob.novoId != null) mb[String(ob.novoId)] = 1; }
});
Object.keys(jb).sort(function (ob, pb) { return kb[jb[ob]] - kb[jb[pb]] || (nb[pb] || 0) - (nb[ob] || 0); }).forEach(function (ob) { lb.push({ op: jb[ob] === "anotar" ? "desanotar" : "apagar", id: ob, amb: gb, ambParte: "limpar" }); });
return lb;
}
function Da(eb) {
var fb = g().achatar(eb), gb = {};
fb.forEach(function (hb, ib) { if (hb && hb.op === "apagar" && hb.id != null) gb[hb.id] = ib; });
return fb.filter(function (hb, ib) { return hb && hb.op !== "apagar" && !(hb.id != null && gb[hb.id] > ib); });
}
function Ea(eb) {
var fb = c(), gb = g().achatar(eb), hb = {};
gb.forEach(function (ib, jb) { if (ib && ib.op === "apagar" && ib.id != null) hb[ib.id] = jb; });
return gb.filter(function (ib, jb) {
if (!ib || !fb.ehOp(ib.op)) return false;
var kb = ib.op === "instAlterar" || ib.op === "instSistema" ? ib.id : ib.id;
return !(hb[kb] > jb) && !(ib.op === "instAlterar" && ib.trecho != null && hb[ib.trecho] > jb) && !(ib.op === "acessorio" && ib.trecho != null && (hb[ib.trecho] > jb || (ib.novoId != null && hb[ib.novoId] > jb)));
});
}
function Fa(eb) {
return {
distVent: function (fb, gb) { var hb = eb.consulta("es.ventilacao.distancia_maxima", { dn_ramal: fb }, "distancia_m", gb); return hb.ok ? { v: k(hb.valor, null), fonte: hb.fonte } : null; },
uhc: function (fb, gb) {
if (fb === "ralo_seco") { var hb = eb.consulta("es.uhc_por_dn", { dn: k(String(c().PECAS.ralo_seco.dn).split("x").pop(), 0) }, "uhc", gb); return hb.ok ? k(hb.valor, 0) : null; }
if (fb === "ducha_higienica") return 0;
var ib = eb.consulta("es.aparelhos", { aparelho: fb }, "uhc", gb); return ib.ok ? k(ib.valor, 0) : null; },
uhcDn: function (fb, gb) { var hb = eb.consulta("es.uhc_por_dn", { dn: fb }, "uhc", gb); return hb.ok ? k(hb.valor, 0) : null; },
corpoCaixa: function (fb, gb) {
var hb = eb.linhas("es.caixa_sifonada.dn", null, gb); if (!hb) return null;
var ib = hb.filter(function (jb) { return k(jb.uhc_max, -1) >= fb - s; }).sort(function (jb, kb) { return k(jb.uhc_max, 0) - k(kb.uhc_max, 0); })[0];
return ib ? k(ib.dn_caixa, null) : null;
},
regraVent: function (fb, gb) { var hb = eb.consulta("es8160.ventilacao_regras", { parametro: fb }, "valor", gb); return hb.ok ? k(hb.valor, null) : null; },
terminal: function (fb, gb) { var hb = eb.consulta("es8160.terminal_ventilacao", { parametro: fb }, "valor", gb); return hb.ok ? k(hb.valor, null) : null; },
dnVentRamal: function (fb, gb, hb) {
var ib = eb.linhas("es.ventilacao.ramal", null, hb); if (!ib) return null;
var jb = ib.filter(function (kb) { return k(kb.com_bacia, -1) === fb && k(kb.uhc_max, -1) >= gb - s; }).sort(function (kb, lb) { return k(kb.dn, 0) - k(lb.dn, 0); })[0];
return jb ? k(jb.dn, null) : null;
}
};
}
function Ga(eb) {
var fb = c().PECAS.caixa_sifonada, gb = j(fb.dns).map(function (hb) { var ib = String(hb).split("x"); return { dn: hb, corpo: k(ib[0], 0), saida: k(ib[ib.length - 1], 0) }; })
.sort(function (hb, ib) { return hb.corpo - ib.corpo; });
return gb.filter(function (hb) { return eb == null || hb.corpo >= eb - s; })[0] || gb[gb.length - 1];
}
var Ha = 0.35;
function Ia(eb) {
var fb = eb.par, gb = X(fb, "passoCaixa"), hb = X(fb, "afastParede") + eb.rCaixa, ib = X(fb, "folga");
var jb = eb.area, kb = null, lb = 0, mb = [];
function nb(Ab, Bb, Cb) {
var Db = []; for (var Eb = Bb; Eb <= Cb + s; Eb += gb) Db.push(o(Eb));
eb.receptores.forEach(function (Fb) { var Gb = o(k(Fb[Ab], NaN)); if (Gb >= Bb && Gb <= Cb && !Db.some(function (Hb) { return Math.abs(Hb - Gb) < s; })) Db.push(Gb); });
return Db;
}
var ob = nb("x", jb.x0, jb.x1), pb = nb("z", jb.z0, jb.z1);
for (var qb = 0; qb < ob.length; qb++) for (var rb = 0; rb < pb.length; rb++) {
var sb = { x: ob[qb], z: pb[rb] };
if (eb.poligono && !g()._int.ambienteDe({ ambientes: [{ calc: { contorno: eb.poligono } }] }, sb)) continue;
if (eb.dentro && !eb.dentro(sb)) continue;
if (eb.paredes.some(function (Ab) { return Ma(sb, Ab.p1, Ab.p2) - k(Ab.espessura, 0) / 2 < hb - s; })) continue;
if (eb.volumes.some(function (Ab) { return Na(Ab, sb, eb.rCaixa + ib); })) continue;
if (eb.aberturas.some(function (Ab) { return Ab.tipo === "porta" && Ma(sb, Ab.p1, Ab.p2) < X(fb, "raioPorta"); })) continue;
if (eb.ralos.some(function (Ab) { return J(sb, Ab) < eb.rCaixa + Ab.r + ib * 2; })) continue;
lb++;
var tb = 0; eb.receptores.forEach(function (Ab) { tb += Ab.peso * J(sb, Ab); var Bb = Math.min(Math.abs(sb.x - Ab.x), Math.abs(sb.z - Ab.z)); if (Bb > 0.002 && Bb < 0.10) tb += 0.15; });
var ub = eb.bacia && eb.saida ? Ja(sb, eb.bacia, eb.saida) : eb.bacia, vb = ub ? Math.abs(sb.x - ub.x) + Math.abs(sb.z - ub.z) : 0;
tb += X(fb, "pesoBacia") * vb;
if (eb.saida && ub) { var wb = Math.max(0, Ha - J(sb, ub)); eb.receptores.forEach(function (Ab) { wb += Math.max(0, Ha - J(sb, Ab)); }); tb += wb * 10; }
if (!eb.bacia && eb.puxa) tb += X(fb, "pesoBacia") * (Math.abs(sb.x - eb.puxa.x) + Math.abs(sb.z - eb.puxa.z));
var xb = eb.limite != null && vb > eb.limite ? 1 : 0;
var yb = { x: sb.x, z: sb.z, custo: o(tb), fora: xb, dBacia: o(vb) };
mb.push(yb);
if (!kb || xb < kb.fora || (xb === kb.fora && tb < kb.custo - s)) kb = yb;
}
if (kb) {
kb.candidatos = lb;
mb.sort(function (Ab, Bb) { return Ab.fora - Bb.fora || Ab.custo - Bb.custo; });
var zb = [];
mb.forEach(function (Ab) { if (zb.length < X(fb, "caixasAvaliadas") && !zb.some(function (Bb) { return J(Bb, Ab) < X(fb, "distCandidatos"); })) zb.push(Ab); });
kb.alternativas = zb.slice(1);
}
return kb;
}
function Ja(eb, fb, gb) { var hb = gb.x - fb.x, ib = gb.z - fb.z, jb = hb * hb + ib * ib, kb = jb > 0 ? Math.max(0, Math.min(1, ((eb.x - fb.x) * hb + (eb.z - fb.z) * ib) / jb)) : 0; return { x: fb.x + hb * kb, z: fb.z + ib * kb }; }
function Ka(eb, fb, gb, hb) {
function ib(jb, kb, lb) { return (kb.x - jb.x) * (lb.z - jb.z) - (kb.z - jb.z) * (lb.x - jb.x); }
if (ib(eb, fb, gb) * ib(eb, fb, hb) < 0 && ib(gb, hb, eb) * ib(gb, hb, fb) < 0) return 0;
return Math.min(Ma(eb, gb, hb), Ma(fb, gb, hb), Ma(gb, eb, fb), Ma(hb, eb, fb));
}
function La(eb, fb, gb, hb, ib) {
var jb = {}, kb = {}, lb = eb[eb.length - 1];
for (var mb = 1; mb < eb.length; mb++) {
j(fb).forEach(function (nb, ob) { if (Ka(eb[mb - 1], eb[mb], nb.p1, nb.p2) < k(nb.esp, 0) / 2 + hb - s) jb[nb.id != null ? nb.id : ob] = 1; });
j(gb).forEach(function (nb, ob) {
if (J(nb.p1, lb) <= k(nb.capturaFim, 0) + s || J(nb.p2, lb) <= k(nb.capturaFim, 0) + s) return;
if (Ka(eb[mb - 1], eb[mb], nb.p1, nb.p2) < hb + k(nb.r, 0) + k(ib, 0) - s) kb[nb.id != null ? nb.id : ob] = 1;
});
}
return { paredes: Object.keys(jb), tubos: Object.keys(kb) };
}
function Ma(eb, fb, gb) { var hb = gb.x - fb.x, ib = gb.z - fb.z, jb = hb * hb + ib * ib, kb = jb > 0 ? ((eb.x - fb.x) * hb + (eb.z - fb.z) * ib) / jb : 0; kb = Math.max(0, Math.min(1, kb)); var lb = fb.x + hb * kb, mb = fb.z + ib * kb; return Math.sqrt((eb.x - lb) * (eb.x - lb) + (eb.z - mb) * (eb.z - mb)); }
function Na(eb, fb, gb) { var hb = fb.x - eb.cx, ib = fb.z - eb.cz, jb = hb * eb.ux + ib * eb.uz, kb = -hb * eb.uz + ib * eb.ux; return Math.abs(jb) <= eb.hl + gb && Math.abs(kb) <= eb.hw + gb; }
var Oa = /^bar-.+-(tomada|ventilacao|extravasor|limpeza|alimentacao|saida)-\d+b?$/;
function Pa(eb, fb, gb) {
return j(eb.instalacoes && eb.instalacoes.trechos).filter(function (hb) { return hb.sistema === fb && hb.vertical && !Oa.test(String(hb.id)) && !(gb && gb[String(hb.id).replace(/b$/, "")]) && !(gb && gb[hb.id]); })
.map(function (hb) { return { id: hb.id, x: hb.p1.x, z: hb.p1.z, yBase: Math.min(hb.p1.y, hb.p2.y), yTopo: Math.max(hb.p1.y, hb.p2.y) }; })
.sort(function (hb, ib) { return hb.yBase - ib.yBase; })
.reduce(function (hb, ib) {
var jb = hb.filter(function (kb) { return Math.abs(kb.x - ib.x) < 1e-3 && Math.abs(kb.z - ib.z) < 1e-3 && ib.yBase <= kb.yTopo + Qa; })[0];
if (jb) { jb.yTopo = Math.max(jb.yTopo, ib.yTopo); } else hb.push(ib);
return hb;
}, []);
}
var Qa = 0.10;
function Ra(eb, fb, gb, hb, ib, jb) {
if (!eb.length) return null;
var kb = h(), lb = b("HidRede", "./hidrede.js");
var mb = lb && lb._int ? j(hb).filter(function (Vb) { return Vb && Vb.lateral && j(Vb.pontos).length >= 2; }) : [];
if (mb.length) {
var nb = c(), ob = k(nb && nb.PECAS && nb.PECAS.caixa_inspecao ? nb.PECAS.caixa_inspecao.r : 0, 0), pb = kb && kb.GEO_IMP ? kb.GEO_IMP.folgaParede : 0;
var qb = function (Vb) { return !eb.some(function (Wb) { return Ma(Vb, Wb.p1, Wb.p2) < k(Wb.espessura, 0) / 2 + ob + pb - s; }); };
var rb = null;
var sb = jb && isFinite(jb.x) && isFinite(jb.z) ? jb : fb;
mb.forEach(function (Vb) { var Wb = lb._int.linha(Vb.pontos), Xb = lb._int.projetar(Wb, sb); if (Xb && (!rb || Xb.d < rb.q.d - s)) rb = { q: Xb, Lh: Wb }; });
if (rb) {
var tb = rb.q, ub = qb(tb) ? tb : null;
for (var vb = 1; !ub && vb <= 30; vb++) {
[1, -1].some(function (Vb) { var Wb = tb.s + Vb * 0.05 * vb; if (Wb < 0 || Wb > rb.Lh.L) return false; var Xb = lb._int.noPonto(rb.Lh, Wb); if (qb(Xb)) { Xb.s = Wb; ub = Xb; return true; } return false; });
}
var wb = ub || tb;
var xb = ob + pb;
if (wb.s != null && wb.s < xb - s) { var yb = lb._int.noPonto(rb.Lh, Math.min(xb, rb.Lh.L)); wb = { x: yb.x, z: yb.z, s: Math.min(xb, rb.Lh.L) }; }
return { x: o(wb.x), z: o(wb.z), lateral: true };
}
}
if (kb && lb && ib && j(hb).length) {
var zb = kb.posicaoExterna(ib, fb, { afast: X(gb, "recuoEspera"), parametros: gb, todos: true }) || [], Ab = null;
zb.forEach(function (Vb) {
var Wb = Math.abs(fb.x - Vb.pe.x) + Math.abs(fb.z - Vb.pe.z), Xb = Infinity;
hb.forEach(function (Zb) { var _b = lb._int.linha(Zb.pontos), $b = lb._int.projetar(_b, Vb, function (ac, bc) { return !kb._int.cruzaDentro(ib, ac, bc, {}); }); if ($b && !kb._int.cruzaDentro(ib, Vb, $b, {})) Xb = Math.min(Xb, $b.d); });
var Yb = Wb * 3 + Xb;
if (Xb < Infinity && (!Ab || Yb < Ab.nota - s)) Ab = { x: Vb.x, z: Vb.z, nota: Yb };
});
if (Ab) return { x: o(Ab.x), z: o(Ab.z) };
}
var Bb = kb && kb.lote ? kb.lote(ib) : null;
if (kb && Bb) {
var Cb = c(), Db = k(Cb && Cb.PECAS && Cb.PECAS.caixa_inspecao ? Cb.PECAS.caixa_inspecao.r : 0, 0);
var Eb = kb.posicaoExterna(ib, fb, { afast: X(gb, "recuoEspera"), raio: Db, parametros: gb, todos: true }) || [];
var Fb = Eb.slice().sort(function (Vb, Wb) { return (Math.abs(fb.x - Vb.pe.x) + Math.abs(fb.z - Vb.pe.z)) - (Math.abs(fb.x - Wb.pe.x) + Math.abs(fb.z - Wb.pe.z)); })[0];
if (Fb) return { x: o(Fb.x), z: o(Fb.z) };
}
var Gb = [], Hb = [];
eb.forEach(function (Vb) { [Vb.p1, Vb.p2].forEach(function (Wb) { Gb.push(Wb.x); Hb.push(Wb.z); }); });
var Ib = Math.min.apply(null, Gb), Jb = Math.max.apply(null, Gb), Kb = Math.min.apply(null, Hb), Lb = Math.max.apply(null, Hb), Mb = Math.max.apply(null, eb.map(function (Vb) { return k(Vb.espessura, 0); })) / 2, Nb = X(gb, "recuoEspera") + Mb;
var Ob = [{ x: Ib - Nb, z: fb.z, d: fb.x - Ib }, { x: Jb + Nb, z: fb.z, d: Jb - fb.x }, { x: fb.x, z: Kb - Nb, d: fb.z - Kb }, { x: fb.x, z: Lb + Nb, d: Lb - fb.z }];
var Pb = b("HidRede", "./hidrede.js");
if (Pb && j(hb).length) Ob.forEach(function (Vb) { Vb.dRede = Math.min.apply(null, hb.map(function (Wb) { var Xb = Pb._int.projetar(Pb._int.linha(Wb.pontos), Vb); return Xb ? Xb.d : Infinity; })); });
Ob.sort(function (Vb, Wb) { return Vb.dRede != null && Math.abs(Vb.dRede - Wb.dRede) > 0.05 ? Vb.dRede - Wb.dRede : Vb.d - Wb.d; });
if (Bb) {
var Qb = Bb.contorno.map(function (Vb) { return Vb.x; }), Rb = Bb.contorno.map(function (Vb) { return Vb.z; }), Sb = X(gb, "recuoEspera");
var Tb = Math.max(Math.min.apply(null, Qb) + Sb, Math.min(Math.max.apply(null, Qb) - Sb, Ob[0].x)), Ub = Math.max(Math.min.apply(null, Rb) + Sb, Math.min(Math.max.apply(null, Rb) - Sb, Ob[0].z));
return { x: o(Tb), z: o(Ub) };
}
return { x: o(Ob[0].x), z: o(Ob[0].z) };
}
function Sa(eb, fb, gb, hb, ib, jb, kb) {
var lb = h(); if (!eb || !j(fb).length || !lb || !lb.dentro) return null;
var mb = k(e() && e().GEO && e().GEO.folga, 0);
var nb = null, ob = Infinity; j(gb).forEach(function (yb) { var zb = Ma(eb, yb.p1, yb.p2); if (zb < ob) { ob = zb; nb = yb; } }); if (!nb) return null;
var pb = nb.p2.x - nb.p1.x, qb = nb.p2.z - nb.p1.z, rb = Math.sqrt(pb * pb + qb * qb); if (!(rb > s)) return null; pb /= rb; qb /= rb;
function sb(yb) { return !fb.some(function (zb) { var Ab = yb.x - zb.cx, Bb = yb.z - zb.cz; return Math.abs(Ab * zb.ux + Bb * zb.uz) < zb.hl + jb + mb && Math.abs(-Ab * zb.uz + Bb * zb.ux) < zb.hw + jb + mb; }); }
if (sb(eb)) return null;
var tb = lb.lote ? lb.lote(hb) : null, ub = 0; j(kb).forEach(function (yb) { ub += (eb.x - yb.x) * pb + (eb.z - yb.z) * qb; });
function vb(yb) {
for (var zb = 1; zb <= 30; zb++) {
var Ab = { x: o(eb.x + pb * yb * 0.05 * zb), z: o(eb.z + qb * yb * 0.05 * zb), k: zb };
if (sb(Ab) && !lb.dentro(hb, Ab, { parametros: ib }).dentro && !lb._int.cruzaDentro(hb, eb, Ab, {}) && (!tb || lb._int.dentroPoli(Ab, tb.contorno))) return Ab;
}
return null;
}
var wb = vb(ub >= 0 ? 1 : -1), xb = vb(ub >= 0 ? -1 : 1);
return wb && (!xb || wb.k <= 2 * xb.k + 2) ? wb : xb;
}
function Ta(eb, fb, gb, hb, ib, jb, kb, lb) {
var mb = h(), nb = b("HidRede", "./hidrede.js"), ob = e() && e().GEO;
if (!mb || !mb._int || !nb || !nb._int || !ob || !j(gb).length || !j(hb).length) return null;
var pb = null;
j(hb).forEach(function (Mb) {
if (!Mb || j(Mb.pontos).length < 2) return;
var Nb = nb._int.projetar(nb._int.linha(Mb.pontos), eb, function (Ob, Pb) { return !mb._int.cruzaDentro(kb, Ob, Pb, {}); });
if (Nb && (!pb || Nb.d < pb.d - s)) pb = Nb;
});
var qb = pb ? J(pb, eb) : 0, rb = J(eb, fb);
if (!(qb > s) || !(rb > s)) return null;
var sb = { x: (pb.x - eb.x) / qb, z: (pb.z - eb.z) / qb }, tb = { x: (eb.x - fb.x) / rb, z: (eb.z - fb.z) / rb };
var ub = sb.x * tb.x + sb.z * tb.z, vb = sb.x - ub * tb.x, wb = sb.z - ub * tb.z, xb = Math.sqrt(vb * vb + wb * wb);
if (xb < 0.5) {
var yb = j(lb); if (!yb.length) return null;
var zb = 0, Ab = 0; yb.forEach(function (Mb) { zb += Mb.x / yb.length; Ab += Mb.z / yb.length; });
vb = -tb.z; wb = tb.x; var Bb = (eb.x - zb) * vb + (eb.z - Ab) * wb;
if (Math.abs(Bb) < 0.3) return null;
if (Bb < 0) { vb = -vb; wb = -wb; } xb = 1;
}
vb /= xb; wb /= xb;
var Cb = k(jb && jb.chanfro, ob.chanfro) + 2 * k(jb && jb.margemNo, ob.margemNo), Db = 0;
j(gb).forEach(function (Mb) { Db = Math.max(Db, (Mb.x - eb.x) * vb + (Mb.z - eb.z) * wb + Cb); });
if (!(Db > s)) return null;
if (Db > 2 * Cb + s) return null;
var Eb = { x: o(eb.x + vb * Db), z: o(eb.z + wb * Db) };
if (mb.dentro(kb, Eb, { parametros: jb }).dentro) return null;
if (mb._int.cruzaDentro(kb, eb, Eb, {})) return null;
var Fb = null;
j(hb).forEach(function (Mb) {
if (!Mb || j(Mb.pontos).length < 2) return;
var Nb = nb._int.projetar(nb._int.linha(Mb.pontos), Eb, function (Ob, Pb) { return !mb._int.cruzaDentro(kb, Ob, Pb, {}); });
if (Nb && (!Fb || Nb.d < Fb.d - s)) Fb = Nb;
});
if (!Fb || mb._int.cruzaDentro(kb, Eb, Fb, {})) return null;
var Gb = k(c() && c().PECAS && c().PECAS.caixa_inspecao ? c().PECAS.caixa_inspecao.r : 0, 0), Hb = mb.GEO_IMP ? k(mb.GEO_IMP.folgaParede, 0) : 0;
if (ib.some(function (Mb) { return Ma(Eb, Mb.p1, Mb.p2) < k(Mb.espessura, 0) / 2 + Math.min(Gb, 0.15) + Hb - s; })) return null;
var Ib = mb.lote ? mb.lote(kb) : null;
if (Ib) {
var Jb = Ib.contorno, Kb = Infinity;
for (var Lb = 0; Lb < Jb.length; Lb++) Kb = Math.min(Kb, Ma(Eb, Jb[Lb], Jb[(Lb + 1) % Jb.length]));
if (!mb._int.dentroPoli(Eb, Jb) || Kb < Hb - s) return null;
}
return Eb;
}
function Ua(eb, fb, gb, hb, ib, jb) {
var kb = Da(eb).filter(function (Ab) { return Ab.op === "trecho" && Ab.sistema === "esgoto" && Ab.p1 && Ab.p2; }), lb = 0, mb = { x: fb.x, z: fb.z }, nb = 0, ob = {};
var pb = function (Ab, Bb, Cb) { return Math.hypot(Ab.x - Bb.x, Ab.z - Bb.z) <= Cb; };
var qb = false, rb = null, sb = function () { if (!hb || qb) return true; if (rb == null) rb = lb; return false; };
var tb = null, ub = 0, vb = 0, wb = function (Ab, Bb) { var Cb = Math.hypot(Bb.x - Ab.x, Bb.z - Ab.z); if (Cb < 0.01 || (tb == null && jb && jb.semToco && Cb < 0.08)) return; var Db = Math.atan2(Bb.z - Ab.z, Bb.x - Ab.x); if (tb != null) { var Eb = Db - tb; while (Eb > Math.PI) Eb -= 2 * Math.PI; while (Eb < -Math.PI) Eb += 2 * Math.PI; ub += Eb; vb = Math.max(vb, Math.abs(ub)); } tb = Db; };
while (nb++ < 200) {
var xb = kb.filter(function (Ab) { return !ob[Ab.id] && pb(Ab.p1, mb, 0.15); }).sort(function (Ab, Bb) { return ib ? J(Ab.p1, mb) - J(Bb.p1, mb) : 0; })[0];
if (!xb) break; ob[xb.id] = 1; lb += Math.hypot(xb.p2.x - xb.p1.x, xb.p2.z - xb.p1.z); wb(xb.p1, xb.p2); mb = { x: xb.p2.x, z: xb.p2.z };
var yb = hb && pb(mb, hb, 0.15);
if (pb(mb, gb, 0.35) && !yb && sb()) break;
if (yb) { if (jb && jb.giroCx == null) jb.giroCx = vb * 180 / Math.PI; qb = true; mb = { x: hb.x, z: hb.z }; continue; }
var zb = kb.filter(function (Ab) { if (ob[Ab.id]) return false; var Bb = Ab.p2.x - Ab.p1.x, Cb = Ab.p2.z - Ab.p1.z, Db = Bb * Bb + Cb * Cb; if (!(Db > 0)) return false; var Eb = ((mb.x - Ab.p1.x) * Bb + (mb.z - Ab.p1.z) * Cb) / Db; return Eb > 0 && Eb < 1 && Math.hypot(Ab.p1.x + Bb * Eb - mb.x, Ab.p1.z + Cb * Eb - mb.z) <= 0.02; })[0];
if (zb) { ob[zb.id] = 1; lb += Math.hypot(zb.p2.x - mb.x, zb.p2.z - mb.z); wb(mb, zb.p2); mb = { x: zb.p2.x, z: zb.p2.z }; if (pb(mb, gb, 0.35) && sb()) break; }
}
if (jb) jb.giro = vb * 180 / Math.PI;
return hb && !qb && rb != null ? rb : lb;
}
function Va(eb, fb) {
var gb = h(), hb = b("HidRede", "./hidrede.js"), ib = null;
if (!hb || !hb._int) return null;
j(eb && eb.hidRedes).forEach(function (jb) {
if (!jb || j(jb.pontos).length < 2) return;
var kb = gb && gb._int && !jb.lateral ? function (mb, nb) { return !gb._int.cruzaDentro(eb, mb, nb, {}); } : null;
var lb = hb._int.projetar(hb._int.linha(jb.pontos), fb, kb);
if (lb && (!ib || lb.d < ib.d - s)) ib = lb;
});
return ib ? { x: ib.x, z: ib.z } : null;
}
function Wa(eb) {
var fb = [], gb = c().TOL;
function hb(nb) { for (var ob = 0; ob < fb.length; ob++) if (L(fb[ob], nb) <= gb) return ob; fb.push({ x: nb.x, y: nb.y, z: nb.z, sai: [], entra: [] }); return fb.length - 1; }
var ib = eb.map(function (nb, ob) { var pb = hb(nb.p1), qb = hb(nb.p2); fb[pb].sai.push(ob); fb[qb].entra.push(ob); return { t: nb, a: pb, b: qb, L: L(nb.p1, nb.p2) }; });
function jb(nb) { var ob = [], pb = nb, qb = 0, rb = 0; while (fb[pb].sai.length && rb++ < ib.length + 1) { var sb = fb[pb].sai[0], tb = ib[sb]; ob.push({ e: tb, s0: qb }); qb += tb.L; pb = tb.b; } return ob; }
function kb(nb, ob) { var pb = null, qb = I; fb.forEach(function (rb, sb) { var tb = L(rb, nb); if (tb < qb) { qb = tb; pb = sb; } }); return qb <= ob ? pb : null; }
function lb(nb, ob, pb) { var qb = null, rb = I; fb.forEach(function (sb, tb) { var ub = J(sb, nb); if (sb.y <= pb + s && ub < rb - s) { rb = ub; qb = tb; } }); return rb <= ob ? qb : null; }
function mb(nb, ob, pb) { var qb = null, rb = I; fb.forEach(function (sb, tb) { var ub = J(sb, nb); if (sb.sai.length && sb.y <= pb + s && ub <= ob + s && ub < rb - s) { rb = ub; qb = tb; } }); return qb; }
return { nos: fb, E: ib, jusante: jb, noPerto: kb, noEmPlanta: lb, noSaidaEm: mb };
}
function Xa(eb) {
eb = eb || {};
var fb = eb.estado || {}, gb = eb.avaliarFam, hb = j(eb.ops), ib = eb.parametros || {}, jb = g(), kb = c(), lb = e();
var mb = { ok: false, ambiente: null, ops: [], avisos: [], pendencias: [], decisoes: [], rota: null, caixaSifonada: null, ventilacao: null, normas: [], descartadas: [] };
function nb(bh, ch, dh, eh) { mb.pendencias.push({ chave: bh, motivo: ch, texto: ch, elementos: j(dh), acao: eh || null }); }
function ob(bh, ch, dh) { mb.avisos.push({ texto: bh, elementos: j(ch), acao: dh || null }); }
function pb(bh, ch) {
var dh = mb.decisoes.filter(function (fh) { return fh.id === bh; })[0];
if (dh) { if (ch) dh.texto += " " + ch; return; }
var eh = b("HidKitDados", "./hidkitdados.js");
mb.decisoes.push({ id: bh, texto: (((eh && eh.decisoes && eh.decisoes[bh]) || "") + (ch ? " " + ch : "")).replace(/^\s+/, "") });
}
if (!jb || !kb || !lb || !d()) { nb("amb.motores", "motores do traçado não carregados (HidKit, BimInst, HidRota, BimEdit)"); return mb; }
var qb = za(fb, gb, hb, eb.famInst, ib);
if (!qb || !qb.fams.length) { nb("amb.aparelho", "aparelho " + eb.famInst + " não está no modelo ou não é aparelho sanitário"); return mb; }
if (!qb.piso.ok) { nb("amb.piso", qb.piso.motivo); return mb; }
var rb = qb.fams.map(function (bh) { return String(bh.id); }), sb = qb.id, tb = qb.piso.y;
mb.ambiente = { id: sb, aparelhos: rb, piso: tb, origemPiso: qb.piso.origem, bim: qb.bim ? qb.bim.id : null };
qb.duplicados.forEach(function (bh) { ob("aparelho DUPLICADO: " + bh.id + " está em cima de " + bh.de + " (o mesmo " + bh.tipo.replace(/_/g, " ") + " posto duas vezes) — ficou fora do traçado; remova a duplicada", [bh.id, bh.de], { tipo: "remover", ids: [bh.id], texto: "Remover a duplicada (" + bh.id + ")" }); });
var ub = Ca(hb, rb, sb).filter(function (bh) { return !(ib.manter && ib.manter[String(bh.id)]); });
var vb = jb.achatar(hb), wb = null, xb = {};
if (vb.some(function (bh) { return bh && bh.kitVirado && /-ch-sobe$/.test(l(bh.id)); })) rb.forEach(function (bh) {
wb = wb || d().aplicar(hb.concat(ub));
var ch = function (ph, qh) { return ph && ph.op === "trecho" && String(ph.kit) === String(bh) && ph.p1 && ph.p2 && qh.test(l(ph.id)); }, dh = vb;
var eh = dh.filter(function (ph) { return ch(ph, /-ch-sobe$/); }), fh = eh[eh.length - 1]; if (!fh || !fh.kitVirado || (ib.manter && ib.manter[String(fh.id)])) return;
var gh = eh.filter(function (ph) { return !ph.kitVirado; }).pop(), hh = dh.filter(function (ph) { return ch(ph, /-ch-espera$/) && !ph.kitVirado; }).pop(); if (!gh || !hh) return;
var ih = j(wb.instalacoes && wb.instalacoes.trechos), jh = ih.filter(function (ph) { return String(ph.id) === String(fh.id); })[0];
if (!jh || ih.some(function (ph) { return String(ph.id) === String(hh.id); })) return;
var kh = jh.p1.y <= jh.p2.y ? jh.p1 : jh.p2, lh = gh.p1.y <= gh.p2.y ? gh.p1 : gh.p2, mh = kh === jh.p1 ? jh.p2 : jh.p1;
if (J(kh, lh) > 0.002 || mh.y - lh.y < 0.02) return;
if (ih.some(function (ph) { return ph.sistema === "agua_fria" && String(ph.id).indexOf("k" + bh + "-") !== 0 && [ph.p1, ph.p2].some(function (qh) { return J(qh, kh) <= kb.TOL && Math.abs(qh.y - kh.y) <= kb.TOL; }); })) return;
var nh = m(gh), oh = m(hh); nh.p1 = m(lh); nh.p2 = { x: mh.x, y: mh.y, z: mh.z }; nh.dn = jh.dn; oh.dn = jh.dn;
ub.push(nh, oh); xb[String(nh.id)] = 1;
});
var yb = qb.bim && qb.bim.calc ? qb.bim.calc.contorno : null, zb = [];
var Ab = ib.esgotoLigado || null, Bb = (Ab && Ab.aparelhos) || {}, Cb = (Ab && Ab.pecas) || {}, Db = null, Eb = null, Fb = null, Gb = [];
R(fb).forEach(function (bh) {
if (bh.tipo !== "caixa_sifonada" && bh.tipo !== "ralo_sifonado" && bh.tipo !== "ralo_seco") return;
var ch = bh.f, dh = yb ? jb._int.ambienteDe({ ambientes: [{ calc: { contorno: yb } }] }, ch) : qb.fams.some(function (fh) { return J(fh, ch) <= X(ib, "raioAmbiente") && qb.enxerga(fh, ch); });
if (!dh || Math.abs(k(ch.y, 0) - tb) > X(ib, "margemNo") * 2) return;
var eh = b("HidLigar", "./hidligar.js");
if (bh.tipo === "ralo_seco" && (ch.famId === "hid-ralo" || ch.famId === "hid-tg-ralo-quadrado") && eh && eh.tocoLateral && eh.tocoLateral(fb, gb, bh.id, null, "x")) {
if (!Cb[bh.id] && !Bb[bh.id]) Gb.push({ id: String(bh.id), f: ch });
return;
}
if (Cb[bh.id]) {
if (bh.tipo !== "ralo_seco" && !Db) Db = { id: bh.id, peca: bh.tipo, sistema: "esgoto", dn: S(ch, bh.tipo), x: o(k(ch.x, 0)), y: o(k(ch.y, 0)), z: o(k(ch.z, 0)), f: ch };
return;
}
if (bh.tipo === "ralo_sifonado" && ch.famId === "hid-ralo" && eh && eh.tocoLateral && eh.tocoLateral(fb, gb, bh.id, null, "x")) pb("amb.ralo_sifonado_lateral." + bh.id, "Ralo sifonado " + bh.id + " de saída lateral: no automático vira a peça padrão, com saída no centro (direto no ramal pediria ventilação; pela caixa sifonada, fecho duplo). Para sair pelo bocal de lado, ligue à mão.");
ub.push({ op: "apagar", id: bh.id, amb: sb, ambParte: "reaproveitada" });
if (ib.moverCaixaSifonada && bh.tipo === "caixa_sifonada" && !Fb) { Fb = { id: bh.id, x: o(k(ch.x, 0)), z: o(k(ch.z, 0)) }; return; }
ub.push({ op: "peca", id: bh.id, peca: bh.tipo, sistema: "esgoto", dn: S(ch, bh.tipo), x: o(k(ch.x, 0)), y: o(k(ch.y, 0)), z: o(k(ch.z, 0)), amb: sb, ambParte: "reaproveitada", deFamilia: { famId: ch.famId, tipoId: ch.tipoId } });
zb.push({ id: bh.id, tipo: bh.tipo });
});
if (zb.length) pb("amb.reaproveitada", "Aproveitou o que já estava no cômodo: " + zb.map(function (bh) { return bh.tipo.replace(/_/g, " ") + " " + bh.id; }).join(", ") + " (a família virou a peça do traçado no mesmo lugar, com o mesmo id).");
mb.reaproveitadas = zb;
var Hb = hb.concat(ub), Ib = d().aplicar(Hb);
var Jb = i().contexto(), Kb = Fa(Jb), Lb = [];
var Mb = lb.obstaculosDoBim(Ib, gb), Nb = Y(Mb, tb, ib), Ob = Nb.paredes;
var Pb = {}; Da(Hb).forEach(function (bh) { if (bh.op === "familia" && bh.kitParte === "torneira") Pb[String(bh.kit)] = 1; });
qb.duplicados.forEach(function (bh) { Pb[bh.id] = 1; });
R(Ib).forEach(function (bh) { Pb[bh.id] = 1; });
Nb.familias = j(Nb.familias).filter(function (bh) { return !Pb[String(bh.id)]; });
j(ib.reservasBarrilete).forEach(function (bh, ch) {
if (!bh || !bh.Q || !bh.E || !(k(bh.y1, 0) > k(bh.y0, 0))) return;
var dh = k(bh.r, 0) + k(bh.folga, 0), eh = bh.E.x - bh.Q.x, fh = bh.E.z - bh.Q.z, gh = Math.sqrt(eh * eh + fh * fh), hh = "reserva-bar-" + (bh.espera || ch);
if (!(dh > 0)) return;
Nb.familias.push({ id: hh, famId: "reserva-barrilete", cx: bh.Q.x, cz: bh.Q.z, ux: 1, uz: 0, hl: dh, hw: dh, y0: bh.y0 - dh, y1: bh.y1 });
if (gh > s) Nb.familias.push({ id: hh + "-h", famId: "reserva-barrilete", cx: (bh.Q.x + bh.E.x) / 2, cz: (bh.Q.z + bh.E.z) / 2, ux: eh / gh, uz: fh / gh, hl: gh / 2 + dh, hw: dh, y0: bh.y0 - dh, y1: bh.y0 + dh });
});
if (j(ib.desviarTubos).length) {
var Qb = {}; ib.desviarTubos.forEach(function (bh) { Qb[String(bh)] = 1; });
j(Ib.instalacoes && Ib.instalacoes.trechos).forEach(function (bh) {
if (!bh || !Qb[String(bh.id)] || !bh.p1 || !bh.p2 || String(bh.id).indexOf(sb + "-") === 0) return;
var ch = K(k(bh.dn, 0)), dh = bh.p2.x - bh.p1.x, eh = bh.p2.y - bh.p1.y, fh = bh.p2.z - bh.p1.z, gh = Math.sqrt(dh * dh + fh * fh), hh = Math.max(1, Math.ceil(gh / E));
for (var ih = 0; ih < hh; ih++) {
var jh = ih / hh, kh = (ih + 1) / hh, lh = bh.p1.y + eh * jh, mh = bh.p1.y + eh * kh;
Nb.familias.push({ id: String(bh.id) + "~" + ih, famId: "tubo-existente", cx: bh.p1.x + dh * (jh + kh) / 2, cz: bh.p1.z + fh * (jh + kh) / 2, ux: gh > s ? dh / gh : 1, uz: gh > s ? fh / gh : 0, hl: gh / hh / 2 + ch, hw: ch, y0: Math.min(lh, mh) - ch, y1: Math.max(lh, mh) + ch });
}
});
}
(function () {
var bh = {}, ch = b("HidKit", "./hidkit.js"); qb.fams.concat(qb.duplicados, R(Ib)).forEach(function (eh) { bh[String(eh.id)] = 1; }); if (!ch || !ch._int) return;
var dh = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (eh) { return eh.sistema === "esgoto" && eh.p1 && eh.p2; });
j(Ib.familias).forEach(function (eh) {
if (bh[String(eh.id)] || Math.abs(k(eh.y, 0) - tb) > 1) return;
var fh = []; try { fh = ch._int.conectores(gb, eh); } catch (hh) { return; }
var gh = { x: -Math.sin(k(eh.rotY, 0)), z: -Math.cos(k(eh.rotY, 0)) };
fh.forEach(function (hh) {
if (hh.sistema !== "esgoto" || !(hh.y > tb + 0.15)) return;
if (dh.some(function (kh) { return String(kh.id).indexOf("k" + eh.id + "-") !== 0 && Math.min(kh.p1.y, kh.p2.y) < tb - 0.12 && J(kh.p1, kh.p2) < 0.02 && J(kh.p1, hh) < 0.1; })) return;
var ih = K(k(hh.dn, 0) > 0 ? hh.dn : 50), jh = 0.05;
Nb.familias.push({ id: String(eh.id) + "~descida", famId: "descida-vizinho", cx: hh.x + gh.x * jh / 2, cz: hh.z + gh.z * jh / 2, ux: gh.x, uz: gh.z, hl: jh / 2 + ih + 0.03, hw: ih + 0.03, y0: tb - 0.5, y1: hh.y });
});
});
})();
var Rb = b("HidRede", "./hidrede.js"), Sb = {};
if (Rb) Rb.baldrames(Ib, ib).lista.forEach(function (bh) { Sb[bh.id] = 1; });
Nb.vigas = j(Nb.vigas).filter(function (bh) { return !Sb[bh.id]; });
var Tb = Mb.paredes.map(function (bh) { return k(bh.base, 0); }), Ub = Tb.length ? Math.min.apply(null, Tb) : tb;
var Vb = ib.terreo != null ? !!ib.terreo : (tb - Ub) < X(ib, "peDireito") / 2;
mb.ambiente.terreo = Vb;
var Wb = Da(Hb).filter(function (bh) { return bh.kit != null && rb.indexOf(String(bh.kit)) >= 0; });
var Xb = [], Yb = {}, Zb = null, _b = [], $b = {}, ac = [];
var bc = {}; j(ib._lavDireto).forEach(function (bh) { bc[String(bh)] = 1; });
function cc(bh, ch) { return !!bc[String(bh)] && !!lb.SIFAO_PROPRIO && !!lb.SIFAO_PROPRIO[ch] && ch === "lavatorio"; }
function dc(bh, ch) {
var dh = bh.parede, eh = k(dh.x, 0), fh = k(dh.z, 0), gh = Math.sqrt(eh * eh + fh * fh); if (!(gh > V)) return null;
eh /= gh; fh /= gh;
var hh = Math.max(0, k(dh.d, 0)), ih = null;
j(Ob).forEach(function (lh) {
var mh = lh.p2.x - lh.p1.x, nh = lh.p2.z - lh.p1.z, oh = Math.sqrt(mh * mh + nh * nh); if (!(oh > V)) return;
var ph = k(lh.base, -U), qh = ph + k(lh.altura, U); if (bh.y < ph - kb.TOL || bh.y > qh + kb.TOL) return;
var rh = eh * (-nh) + fh * mh; if (Math.abs(rh) < V) return;
var sh = lh.p1.x - bh.x, th = lh.p1.z - bh.z, uh = (sh * (-nh) + th * mh) / rh, vh = (eh * th - fh * sh) / rh;
if (vh < -V || vh > 1 + V || uh < -kb.TOL) return;
var wh = Math.max(0, uh - k(lh.espessura, 0) / 2 / (Math.abs(rh) / oh));
if (ih == null || wh < ih) ih = wh;
});
var jh = ih == null ? null : ih - hh, kh = bh.sistema === "esgoto" ? "esgoto" : "água";
if (jh != null && jh <= kb.FACE_TOL) return null;
if (jh != null && jh <= X(ib, "paredeAtrasMax")) {
pb("amb.ponto_longe", "O ponto de " + kh + " de " + ch.id + " está a " + W(jh) + " cm da face da parede: o " + (bh.sistema === "esgoto" ? "ramal de descarga sai do sifão por um toco horizontal, na altura do ponto, e desce EMBUTIDO na parede" : "ramal desce EMBUTIDO na parede até a projeção do ponto e sai por um toco horizontal, na altura do ponto, até ele") + ".");
return { x: dh.x, z: dh.z, d: o(ih) };
}
ob("o ponto de " + kh + " de " + ch.id + " não encosta em parede: o " + (bh.sistema === "esgoto" ? "esgoto desceria aparente atrás da louça" : "ramal sai da parede e chega aparente atrás/por cima da louça") + " — encoste o aparelho na parede (ou embuta o ponto à mão) e trace de novo", [String(ch.id)], { tipo: "mover", ids: [String(ch.id)] });
return null;
}
var ec = b("HidEmbutido", "./biminstembutido.js");
function fc(bh, ch) { var dh = jb.kits()[jb.tipoDaFamilia(bh.famId, bh.tipoId)] || jb.kits()[ch]; return !!(dh && dh.esgoto && dh.esgoto.tipo === "saida_parede"); }
function gc(bh, ch) {
if (!ec || !ec.paredeAtras) return null;
var dh = k(ch.rotY, 0), eh = { x: -Math.sin(dh), z: -Math.cos(dh) }, fh = ec.paredeAtras(Ib, bh, eh, { alcance: X(ib, "paredeAtrasMax") });
var gh = bh.sistema === "esgoto";
if (!fh) { ob("o " + (gh ? "esgoto" : "ponto de água") + " de " + ch.id + (gh ? " sai do sifão" : " fica") + " longe de parede (nenhuma a até " + W(X(ib, "paredeAtrasMax")) + " cm atrás): " + (gh ? "desceria" : "o ramal chegaria") + " aparente — encoste o aparelho na parede, faça um shaft ou marque Instalação aparente", [String(ch.id)], { tipo: "mover", ids: [String(ch.id)] }); return null; }
if (gh) pb("amb.esgoto_parede", "O esgoto de " + ch.id + " sai do sifão a " + r(bh.y - tb) + " m do piso (ponto da ficha da louça) e entra na parede " + fh.w.id + " a " + W(fh.face) + " cm atrás; desce EMBUTIDO até o ramal sob o piso.");
else pb("amb.agua_parede", "O ponto de água de " + ch.id + " (a " + r(bh.y - tb) + " m do piso) fica a " + W(fh.face) + " cm da parede " + fh.w.id + ": o ramal desce EMBUTIDO nela e sai por um toco horizontal, na altura do ponto (o engate da louça).");
return { x: fh.n.x, z: fh.n.z, d: fh.face };
}
function hc(bh, ch) {
if (k(bh.dn, 0) > 0) return k(bh.dn, 0);
var dh = b("HidNormas", "./hidnormas.js"), eh = dh && dh.contexto ? dh.contexto() : null, fh = null;
try { fh = eh ? (bh.sistema === "esgoto" ? eh.consulta("es.aparelhos", { aparelho: ch }, "dn_min", "embutido: " + ch) : eh.consulta("af.aparelhos.dn_min", { aparelho: ch }, "dn_min", "embutido: " + ch)) : null; } catch (gh) { fh = null; }
return fh && fh.ok ? k(fh.valor, 0) : 0;
}
function ic(bh, ch, dh, eh, fh) {
var gh = X(ib, "folgaCosta"), hh = ec.encaixe(dh.esp, eh).cobrimento, ih = { x: -dh.n.z, z: dh.n.x }, jh = j(Ib && Ib.familias).some(function (kh) {
if (!kh || String(kh.id) === String(ch.id) || Math.abs(k(kh.x, 0) - bh.x) > 2 || Math.abs(k(kh.z, 0) - bh.z) > 2) return false;
var lh = []; try { lh = jb._int.conectores(gb, kh) || []; } catch (mh) { lh = []; }
return lh.some(function (mh) {
if (mh.sistema !== "esgoto" || !fc(kh, jb.tipoDaFamilia(kh.famId, kh.tipoId))) return false; var nh = mh.x - bh.x, oh = mh.z - bh.z, ph = nh * dh.n.x + oh * dh.n.z;
return ph > dh.face + dh.esp - 1e-3 && ph < dh.face + dh.esp + X(ib, "paredeAtrasMax") && Math.abs(nh * ih.x + oh * ih.z) < eh + gh && Math.abs(mh.y - bh.y) < 1.5;
});
});
return jh && dh.esp - 2 * fh - eh < gh - 1e-6 ? Math.max(Math.min(fh, (dh.esp - eh - gh) / 2), hh + eh / 2) : fh;
}
var jc = {};
function kc(bh, ch, dh, eh) {
if (!ec || !ch) return ch;
var fh = ec.paredeAtras(Ib, bh, ch, { alcance: k(ch.d, 0) + X(ib, "paredeAtrasMax") }); if (!fh) return ch;
var gh = b("HidGeo", "./biminstgeo.js"), hh = null; try { hh = gh && gh.cotasTubo ? gh.cotasTubo(bh.sistema === "esgoto" ? "pvc_esgoto" : "pvc_soldavel", hc(bh, eh)) : null; } catch (vh) { hh = null; }
var ih = hh && hh.de > 0 ? hh.de / 1000 : hc(bh, eh) / 1000, jh = ec.encaixe(fh.esp, ih), kh = X(ib, "embutir");
var lh = { x: ch.x, z: ch.z, d: ch.d };
if (jh.cabe && bh.sistema === "esgoto") { var mh = ic(bh, dh, fh, ih, jh.profundidade); if (mh < jh.profundidade) jh = { cabe: true, profundidade: mh, precisa: jh.precisa, cobrimento: jh.cobrimento }; }
if (Math.abs(jh.profundidade - kh) > V * 10) lh.prof = o(fh.face + jh.profundidade);
if (!jh.cabe && !jc[dh.id + "|" + fh.w.id]) {
jc[dh.id + "|" + fh.w.id] = 1;
jb._int.conectores(gb, dh).forEach(function (vh) { if (vh.sistema !== "esgoto" && vh.sistema !== "agua_fria") return; var wh = null; try { wh = gh && gh.cotasTubo ? gh.cotasTubo(vh.sistema === "esgoto" ? "pvc_esgoto" : "pvc_soldavel", hc(vh, eh)) : null; } catch (yh) { wh = null; } var xh = wh && wh.de > 0 ? wh.de / 1000 : hc(vh, eh) / 1000; if (xh > ih) ih = xh; });
jh = ec.encaixe(fh.esp, ih);
var nh = ec.enchimento({ id: fh.w.id, esp: fh.esp }, ih), oh = gb(dh.famId, dh.tipoId, dh.inst), ph = oh && oh.caixa, qh = ph ? k(ph.x1, 0) - k(ph.x0, 0) : 0.5;
var rh = { x: -fh.n.z, z: fh.n.x }, sh = { x: bh.x + fh.n.x * fh.face, z: bh.z + fh.n.z * fh.face }, th = qh / 2 + ec.GEO.folgaEnchimento;
var uh = ec.opsEnchimento("ench-" + dh.id + "-" + bh.cid, fh.w, { x: sh.x - rh.x * th, z: sh.z - rh.z * th }, { x: sh.x + rh.x * th, z: sh.z + rh.z * th }, fh.n, tb, o(Math.max(bh.y, tb) + ec.GEO.folgaEnchimento), nh);
uh.push({ op: "mover", id: String(dh.id), cx: o(k(dh.x, 0) - fh.n.x * nh.espessura), cz: o(k(dh.z, 0) - fh.n.z * nh.espessura) });
ob("o tubo de " + (bh.sistema === "esgoto" ? "esgoto" : "água") + " de " + dh.id + " (DE " + Math.round(ih * 1000) + " mm) não cabe na parede " + fh.w.id + " de " + W(fh.esp) + " cm (pede " + W(jh.precisa) + " cm: o DE + " + Math.round(jh.cobrimento * 1000) + " mm de argamassa de cada lado) — " +
(nh.solucao === "shaft" ? "shaft de drywall de " + W(nh.espessura) + " cm" : "enchimento de " + W(nh.falta) + " cm (feito com o bloco cerâmico de " + W(nh.espessura) + " cm)") + " na face da parede, orçado (SINAPI " + nh.sinapi.codigo + "); a louça avança " + W(nh.espessura) + " cm. Corrigir lança e Traçar de novo embute.",
[String(dh.id), fh.w.id], { tipo: "ops", ops: uh, texto: "Lançar o " + (nh.solucao === "shaft" ? "shaft" : "enchimento") + " de " + W(nh.espessura) + " cm (SINAPI " + nh.sinapi.codigo + ") e avançar o aparelho" });
}
return lh;
}
var lc = {};
Wb.forEach(function (bh) { if (bh.kitParte === "chuveiro" && /-ch-espera$/.test(l(bh.id))) { $b[bh.kit] = bh.continua === "p2" ? bh.p2 : bh.p1; if (bh.esperaEra) lc[bh.kit] = bh.esperaEra; else delete lc[bh.kit]; } });
Wb.forEach(function (bh) { if (bh.kitParte === "chuveiro" && !$b[bh.kit] && bh.p1 && bh.p2 && /-ch-sobe$/.test(l(bh.id))) $b[bh.kit] = bh.p1.y <= bh.p2.y ? bh.p1 : bh.p2; });
qb.fams.forEach(function (bh) {
var ch = jb.tipoDaFamilia(bh.famId, bh.tipoId); if (jb.aparelhoDoElemento) { var dh = jb.aparelhoDoElemento(bh, ch, qb.bim && qb.bim.nome); ch = dh.aparelho; if (dh.origem !== "kit" && dh.origem !== "manual") ob("Uso do aparelho " + bh.id + ": TANQUE (" + dh.origem + ") — não vai à caixa de gordura (NBR 8160: só pia de cozinha); o campo Uso do aparelho troca", [String(bh.id)]); } else if (jb.aparelhoNorma) ch = jb.aparelhoNorma(ch); Yb[bh.id] = ch;
var eh = jb._int.conectores(gb, bh).filter(function (ih) { return ih.sistema === "esgoto" || ih.sistema === "agua_fria"; });
if (Bb[bh.id]) {
if (/^bacia_/.test(ch) && !Eb) { var fh = eh.filter(function (ih) { return ih.sistema === "esgoto"; })[0]; if (fh) Eb = { x: fh.x, y: fh.y, z: fh.z, id: bh.id }; }
eh = eh.filter(function (ih) { return ih.sistema !== "esgoto"; });
} else if (Db && ch === "lavatorio" && lb.SIFAO_PROPRIO && lb.SIFAO_PROPRIO[ch]) bc[String(bh.id)] = 1;
if (ib.aguaLigada && ib.aguaLigada[String(bh.id)]) eh = eh.filter(function (ih) { return ih.sistema !== "agua_fria"; });
var gh = [], hh = ec && ec.aparente ? ec.aparente(bh) : false;
if (hh) pb("amb.aparente", "O " + bh.id + " está com Instalação aparente (área técnica/reforma): os tubos dele não se embutem e não entram no achado \"tubo aparente sem motivo\".");
eh.forEach(function (ih) {
if (ih.sistema === "agua_fria" && ch === "bacia_valvula") return;
if (ih.sistema === "agua_fria" && ch === "chuveiro" && $b[bh.id]) { var jh = $b[bh.id]; gh.push({ id: "af", sistema: "agua_fria", dn: ih.dn, x: jh.x, y: jh.y, z: jh.z }); return; }
var kh = ih.parede || null;
if (hh) { var lh = b("HidGeo", "./biminstgeo.js"), mh = null; try { mh = lh && lh.cotasTubo ? lh.cotasTubo(ih.sistema === "esgoto" ? "pvc_esgoto" : "pvc_soldavel", ih.dn) : null; } catch (nh) { mh = null; }
kh = ih.parede ? { x: ih.parede.x, z: ih.parede.z, d: 0, prof: -o((mh && mh.de > 0 ? mh.de / 2000 : k(ih.dn, 0) / 2000) + 0.01) } : null; }
else if (ih.parede && (ih.sistema === "agua_fria" || ih.sistema === "esgoto")) kh = dc(ih, bh) || ih.parede;
else if (!ih.parede && (ih.sistema === "esgoto" || ih.sistema === "agua_fria") && fc(bh, ch)) kh = gc(ih, bh);
if (kh && !hh) kh = kc(ih, kh, bh, ch);
if (hh) ac.push({ x: ih.x, y: ih.y, z: ih.z });
gh.push({ id: ih.cid || ih.sistema, sistema: ih.sistema, dn: ih.dn, x: ih.x, y: ih.y, z: ih.z, parede: kh });
if (ih.sistema === "esgoto" && (ch === "bacia_valvula" || ch === "bacia_caixa_acoplada") && !Zb) Zb = { x: ih.x, y: ih.y, z: ih.z, id: bh.id };
if (ih.sistema === "esgoto" && lb.PARA_CAIXA[ch] && !cc(bh.id, ch)) _b.push({ x: ih.x, z: ih.z, peso: 1, ref: bh.id, aparelho: ch });
});
Wb.forEach(function (ih) {
if (String(ih.kit) !== String(bh.id) || ih.op !== "familia" || ih.kitParte !== "torneira") return;
var jh = j(Ib.familias).filter(function (lh) { return String(lh.id) === String(ih.id); })[0];
var kh = jh ? jb._int.conectores(gb, jh).filter(function (lh) { return lh.sistema === "agua_fria"; }).map(function (lh) { return { id: "af", sistema: "agua_fria", dn: lh.dn, x: lh.x, y: lh.y, z: lh.z, parede: lh.parede || null }; }) : [];
if (ib.aguaLigada && jh && ib.aguaLigada[String(jh.id)]) kh = [];
if (kh.length) Xb.push({ id: String(jh.id), aparelho: ch, grupo: "1", conectores: kh });
});
if (gh.length) Xb.push({ id: String(bh.id), aparelho: ch === "maquina_lavar_roupa" ? "maquina_lavar_roupa" : ch, aparelhoEs: jb.aparelhoEsDe ? jb.aparelhoEsDe(ch, bh.inst) : null, saidaEsgoto: lb.saidaEsgoto ? lb.saidaEsgoto(bh.inst) : "curva", grupo: "1", direto: cc(bh.id, ch), conectores: gh });
});
var mc = qb.bim && qb.bim.calc ? qb.bim.calc.contorno : null;
var nc = {}; Wb.forEach(function (bh) { if (bh.op === "peca") nc[bh.id] = 1; });
var oc = function (bh) { return mc ? jb._int.ambienteDe({ ambientes: [{ calc: { contorno: mc } }] }, bh) : qb.fams.some(function (ch) { return J(ch, bh) <= X(ib, "raioAmbiente") && qb.enxerga(ch, bh); }); };
var pc = {}; Da(Hb).forEach(function (bh) { if (bh.op === "peca" && bh.kit != null && rb.indexOf(String(bh.kit)) < 0) pc[bh.id] = 1; });
var qc = j(Ib.instalacoes && Ib.instalacoes.pecas).filter(function (bh) { return bh.sistema === "esgoto" && bh.peca !== "caixa_inspecao" && (nc[bh.id] || (!pc[bh.id] && oc(bh))) && (Math.abs(bh.y - tb) <= X(ib, "margemNo") || (bh.peca === "espera_maquina" && Math.abs(bh.y - (tb - X(ib, "alturaEnchimento") / 2)) <= X(ib, "margemNo"))); });
qc = qc.filter(function (bh) { if (!Cb[String(bh.id)]) return true; if (bh.peca !== "ralo_seco" && !Db) Db = { id: bh.id, peca: bh.peca, sistema: "esgoto", dn: bh.dn, x: bh.x, y: bh.y, z: bh.z, f: null }; return false; });
qc.forEach(function (bh) { if (bh.peca === "ralo_seco") _b.push({ x: bh.x, z: bh.z, peso: 1, ref: bh.id, aparelho: "ralo_seco" }); else if (bh.peca === "espera_maquina") _b.push({ x: bh.x, z: bh.z, peso: 1, ref: bh.id, aparelho: "maquina_lavar_roupa" }); });
var rc = qc.filter(function (bh) { return bh.peca === "caixa_sifonada" || bh.peca === "ralo_sifonado"; })[0] || null;
Gb.forEach(function (bh) { _b.push({ x: k(bh.f.x, 0), z: k(bh.f.z, 0), peso: 1, ref: bh.id, aparelho: "ralo_seco" }); });
var sc = null;
if (!Zb && !rc && !Db && ib.tanqueNoRamal !== true && qc.some(function (bh) { return bh.peca === "espera_maquina"; })) {
var tc = Xb.filter(function (bh) { return bh.aparelho === "tanque" && bh.conectores.some(function (ch) { return ch.sistema === "esgoto"; }); });
if (tc.length === 1) {
sc = tc[0]; sc.naCaixa = true;
sc.conectores.forEach(function (bh) { if (bh.sistema === "esgoto") _b.push({ x: bh.x, z: bh.z, peso: 1, ref: sc.id, aparelho: "tanque" }); });
pb("amb.tanque_caixa", "O tanque e a máquina de lavar descarregam na mesma caixa sifonada (NBR 8160 4.2.2.3; até 6 UHC no corpo de DN 100): um ramal só para fora e uma ventilação só.");
}
}
if (!rc && _b.length && !Db) {
var uc = 0; _b.forEach(function (bh) { var ch = bh.aparelho === "ralo_seco" ? Kb.uhcDn(k(String(kb.PECAS.ralo_seco.dn).split("x").pop(), 0), "caixa sifonada") : Kb.uhc(bh.aparelho, "caixa sifonada"); uc += ch == null ? 0 : ch; });
var vc = Kb.corpoCaixa(uc, "caixa sifonada"), wc = Ga(vc), xc = kb.PECAS.caixa_sifonada.r;
var yc = Kb.distVent(wc.saida, "caixa sifonada: distância ao ponto ventilado");
var zc = (kb.volumesFamilias(Ib, gb) || []).filter(function (bh) { return bh.y0 < tb + X(ib, "peDireito") && bh.y1 > tb; });
var Ac = [], Bc = []; Xb.forEach(function (bh) { bh.conectores.forEach(function (ch) { var dh = ch.sistema === "agua_fria" && lc[bh.id] || ch; Ac.push(dh.x); Bc.push(dh.z); }); }); _b.forEach(function (bh) { Ac.push(bh.x); Bc.push(bh.z); });
var Cc = mc ? { x0: Math.min.apply(null, mc.map(function (bh) { return bh.x; })), x1: Math.max.apply(null, mc.map(function (bh) { return bh.x; })), z0: Math.min.apply(null, mc.map(function (bh) { return bh.z; })), z1: Math.max.apply(null, mc.map(function (bh) { return bh.z; })) }
: { x0: Math.min.apply(null, Ac) - X(ib, "margem"), x1: Math.max.apply(null, Ac) + X(ib, "margem"), z0: Math.min.apply(null, Bc) - X(ib, "margem"), z1: Math.max.apply(null, Bc) + X(ib, "margem") };
var Dc = qc.filter(function (bh) { return bh.peca !== "caixa_sifonada"; }).map(function (bh) { return { x: bh.x, z: bh.z, r: (kb.PECAS[bh.peca] || {}).r || 0 }; });
if (ib._csRef && isFinite(ib._csRef.x)) { var Ec = b("HidPredio", "./hidpredio.js"), Fc = Ec && Ec.GEO_PREDIO ? k(Ec.GEO_PREDIO.recuoShaft, 0) : 0; [ib._csRef, ib._csRef.cv].forEach(function (bh) { if (bh && isFinite(bh.x)) Dc.push({ x: bh.x, z: bh.z, r: Fc }); }); }
var Gc = null; if (!Zb && !sc) Xb.forEach(function (bh) { if (bh.aparelho !== "tanque" || Gc) return; bh.conectores.forEach(function (ch) { if (ch.sistema === "esgoto") Gc = { x: ch.x, z: ch.z }; }); });
var Hc = null; if (Zb && Vb && !(ib._csRef && isFinite(ib._csRef.x))) { try { Hc = Ra(Ob, Zb, ib, Ib.hidRedes, Ib, null); } catch (bh) { Hc = null; } }
var Ic = Ia({ saida: Hc, puxa: Gc, receptores: _b, bacia: ib._csRef && isFinite(ib._csRef.x) ? ib._csRef : Zb, paredes: Ob, aberturas: Nb.aberturas, volumes: zc, ralos: Dc, area: Cc, poligono: mc, dentro: oc, rCaixa: xc, limite: yc ? yc.v - X(ib, "margemVent") : null, par: ib });
if (!Ic) nb("amb.caixa_sifonada", "nenhum ponto livre no piso do ambiente para a caixa sifonada (paredes, louças, porta e ralo ocupam tudo)", rb, { tipo: "inserirPeca", peca: "caixa_sifonada" });
else {
var Jc = b("HidNivel", "./hidnivel.js"), Kc = Jc ? Jc.em(Ib, Ic, tb, ib).y : o(tb);
var Lc = { op: "peca", id: Fb ? Fb.id : sb + "-cs", peca: "caixa_sifonada", sistema: "esgoto", dn: wc.dn, x: Ic.x, y: Kc, z: Ic.z, amb: sb, ambParte: Fb ? "reaproveitada" : "caixa_sifonada" };
Lb.push(Lc); rc = kb.normPeca(Lc);
mb.caixaSifonada = { id: Lc.id, x: Ic.x, z: Ic.z, dn: wc.dn, corpo: vc, uhc: uc, dBacia: Ic.dBacia, limite: yc ? yc.v : null, candidatos: Ic.candidatos, receptores: _b.map(function (bh) { return bh.ref; }) };
if (Fb) ob("caixa sifonada " + Lc.id + " movida " + r(J(Fb, Ic)) + " m para o traçado fechar — confira o lugar no piso", [Lc.id], null);
if (Ic.fora) ob("caixa sifonada " + Lc.id + " a " + r(Ic.dBacia) + " m da bacia: mais que a distância máxima ao ponto ventilado (" + r(yc.v) + " m, DN " + wc.saida + ") — a ventilação precisará de ramal próprio", [Lc.id], { tipo: "ajustar", ids: [Lc.id] });
pb("amb.caixa_sifonada", "Caixa " + wc.dn + " em (" + r(Ic.x) + "; " + r(Ic.z) + "), " + r(Ic.dBacia) + " m da saída da bacia" + (yc ? " (máximo ao ponto ventilado " + r(yc.v) + " m, DN " + wc.saida + ")" : "") + "; recebe " + _b.map(function (bh) { return bh.ref; }).join(", ") + " (" + uc + " UHC, corpo ≥ " + (vc == null ? "pendente" : vc) + ").");
}
}
if (Fb && !(rc && String(rc.id) === Fb.id)) {
var Mc = {}, Nc = {}; Object.keys(eb).forEach(function (bh) { Mc[bh] = eb[bh]; }); Object.keys(ib).forEach(function (bh) { Nc[bh] = ib[bh]; }); Nc.moverCaixaSifonada = false; Mc.parametros = Nc;
return Xa(Mc);
}
if (!rc && Db) mb.caixaSifonada = { id: Db.id, x: Db.x, z: Db.z, dn: Db.dn, existente: true, doUsuario: true };
var Oc = Gb.length ? b("HidLigar", "./hidligar.js") : null;
Gb.forEach(function (bh) {
var ch = Oc.tocoLateral(Ib, gb, bh.id, rc || Db || Zb, sb + "-" + bh.id + "-");
if (!ch) return;
ch.ops.forEach(function (dh) { dh.amb = sb; dh.ambParte = "esgoto"; Lb.push(dh); });
Xb.push({ id: bh.id, aparelho: "ralo_seco", aparelhoEs: null, saidaEsgoto: "curva", grupo: "1", direto: false,
conectores: [{ id: "saida", sistema: "esgoto", dn: ch.dn, x: ch.fim.x, y: ch.fim.y, z: ch.fim.z, parede: null }] });
pb("amb.ralo_lateral." + bh.id, "Ralo " + bh.id + " de saída lateral: o tubo sai na direção do bocal e vai à caixa sifonada. Gire o ralo para mudar o lado da saída.");
});
function Pc(bh) { return bh.ambParte === "caixa_sifonada" || !!(Fb && bh.op === "peca" && String(bh.id) === Fb.id); }
var Qc = qc.length > 0 || Lb.some(Pc) || Xb.some(function (bh) { return bh.conectores.some(function (ch) { return ch.sistema === "esgoto"; }); });
if (rc) mb.caixaSifonada = mb.caixaSifonada || { id: rc.id, x: rc.x, z: rc.z, dn: rc.dn, existente: true };
var Rc = jb._int.tetoDe(Ib, Zb || qb.fams[0], tb);
var Sc = {}, Tc = Zb || (Xb[0] && Xb[0].conectores[0]) || qb.fams[0];
if (!Zb) { var Uc = []; Xb.forEach(function (bh) { if (bh.aparelho !== "tanque") return; bh.conectores.forEach(function (ch) { if (ch.sistema === "esgoto") Uc.push(ch); }); });
if (Uc.length > 1) Tc = f(Uc, Uc[0], ib);
else if (sc && rc) { Tc = m(Tc); Tc.x = rc.x; Tc.z = rc.z; } }
var Vc = {}; Da(Hb).forEach(function (bh) { if (bh && bh.id != null && (bh.kit != null || bh.amb != null) && bh.op !== "apagar") Vc[bh.id] = 1; });
var Wc = false;
var Xc = (Ab && Ab.descidas) || {};
var Yc = Pa(Ib, "esgoto", Vc).filter(function (bh) {
if (Xc[String(bh.id)]) return false;
if (!(J(bh, Tc) <= X(ib, "raioAmbiente") && bh.yBase < tb - s && bh.yTopo > tb + s)) return false;
if (Vb && bh.yTopo > Rc.y + X(ib, "margemVent")) { Wc = true; return false; }
return true;
}).sort(function (bh, ch) { return J(bh, Tc) - J(ch, Tc); });
if (Wc) pb("amb.terreo_espera", "Térreo: o esgoto sai pela espera própria até a rede, não pelo pé do tubo de queda dos andares de cima (zona de sobrepressão na base do TQ — critério do projetista).");
var Zc = null, _c = null, $c = null, ad = [], bd = {};
function cd(bh, ch) {
var dh = [];
j(bh.instalacoes && bh.instalacoes.pecas).forEach(function (eh) { if (/^caixa_|^ralo_/.test(eh.peca) && String(eh.id) !== String(ch)) dh.push({ x: eh.x, z: eh.z, r: k((kb.PECAS[eh.peca] || {}).r, 0) }); });
R(bh).forEach(function (eh) { if (String(eh.id) !== String(ch)) dh.push({ x: k(eh.f.x, 0), z: k(eh.f.z, 0), r: k((kb.PECAS[eh.tipo] || {}).r, 0.15) }); });
return dh;
}
function dd(bh, ch, dh) {
var eh = b("HidCI", "./hidcigeo.js"), fh = eh && eh.escolher ? eh.escolher(ch || "alvenaria", 0, dh || "concreto") : null;
var gh = o(k(bh, 0) - k((fh && fh.desenho ? fh.desenho : {}).tampa_m, 0) - X(ib, "folgaTampaCaixa"));
var hh = {}; kb.MATERIAIS.pvc_esgoto.dns.forEach(function (ih) { hh[ih] = o(gh - K(ih)); });
return hh;
}
function ed(bh, ch) {
var dh = b("HidRede", "./hidrede.js"), eh = b("HidNivel", "./hidnivel.js"), fh = {}, gh = null, hh = Infinity;
if (!dh || !dh.yMaxEntrada) return null;
if (dh._int) j(Ib.hidRedes).forEach(function (mh) { var nh = dh._int.projetar(dh._int.linha(j(mh.pontos)), bh); if (nh && nh.d < hh) { hh = nh.d; gh = mh; } });
var ih = m(ib); if (gh && gh.cotaTerreno != null) ih.cotaTerreno = gh.cotaTerreno;
var jh = dh.terrenoDe ? dh.terrenoDe(Ib, ih) : null, kh = ch;
if (jh && eh && eh.em) { var lh = eh.em(Ib, bh, jh.y, ib); if (lh && isFinite(lh.y)) kh = lh.y; }
kb.MATERIAIS.pvc_esgoto.dns.forEach(function (mh) { var nh = dh.yMaxEntrada(ib, mh, kh, gh || {}); if (isFinite(nh)) fh[mh] = o(nh); });
return Object.keys(fh).length ? fh : null;
}
function fd() {
var bh = Sc.esgoto && Sc.esgoto.entradaMax; if (!Vb || !bh) return null;
var ch = k(bh[kb.MATERIAIS.pvc_esgoto.dn], NaN), dh = {}; if (!isFinite(ch)) return null;
kb.MATERIAIS.pvc_esgoto.dns.forEach(function (eh) { dh[eh] = ch; });
return dh;
}
function gd(bh, ch) {
var dh = kb.PECAS.caixa_inspecao, eh = X(ib, "raioCaixaGordura"), fh = [];
j(bh.instalacoes && bh.instalacoes.pecas).forEach(function (nh) { if (nh.peca === "caixa_inspecao" && J(nh, ch) <= eh) fh.push({ id: String(nh.id), x: nh.x, y: nh.y, z: nh.z, prof: k(nh.prof, dh.prof), peca: nh }); });
R(bh).forEach(function (nh) {
if (nh.tipo !== "caixa_inspecao" || J(nh.f, ch) > eh) return;
var oh = { id: nh.id, x: o(k(nh.f.x, 0)), y: o(k(nh.f.y, 0)), z: o(k(nh.f.z, 0)), prof: dh.prof };
oh.converter = [{ op: "apagar", id: nh.id, amb: sb, ambParte: "reaproveitada" }, { op: "peca", id: nh.id, peca: "caixa_inspecao", sistema: "esgoto", dn: dh.dn, tipoCaixa: /^t-tigre-27801056/.test(String(nh.f.tipoId)) ? "tigre" : "alvenaria", x: oh.x, y: oh.y, z: oh.z, prof: oh.prof, amb: sb, ambParte: "reaproveitada", deFamilia: { famId: nh.f.famId, tipoId: nh.f.tipoId } }];
fh.push(oh);
});
fh.sort(function (nh, oh) { return J(nh, ch) - J(oh, ch); });
var gh = fh[0] || null, hh = h();
if (gh && bd[gh.id]) { gh.x = bd[gh.id].x; gh.z = bd[gh.id].z; gh.movida = bd[gh.id]; if (gh.converter) { gh.converter[1].x = gh.x; gh.converter[1].z = gh.z; } return gh; }
if (gh && hh && !ib.caixaInspecaoDentroOk && !Cb[gh.id]) {
var ih = hh.dentro(bh, gh, { parametros: ib });
if (ih.dentro) {
var jh = cd(bh, gh.id), kh = null;
Xb.forEach(function (nh) { if (nh.aparelho === "pia_cozinha" && !kh) kh = nh.conectores.filter(function (oh) { return oh.sistema === "esgoto"; })[0] || null; });
var lh = kh ? hh.posicaoExterna(bh, kh, { raio: 0.15, afast: k(ib.afastamentoCaixaGordura, hh.GEO_IMP.afastamentoCaixaGordura), parametros: ib, evitar: jh }) : null;
if (lh) jh.push({ x: lh.x, z: lh.z, r: 0.15 });
var mh = hh.posicaoExterna(bh, ch, { raio: k(dh.r, 0), parametros: ib, evitar: jh });
if (!mh) { nb("amb.caixa_inspecao.dentro", "a caixa de inspeção " + gh.id + " está dentro de ambiente (" + ih.motivo + ") e não achei lugar do lado de fora: mova-a para a área externa", [gh.id], { tipo: "ajustar", ids: [gh.id] }); return gh; }
if (gh.converter) gh.converter[1].x = mh.x, gh.converter[1].z = mh.z;
else ad.push({ op: "mover", id: gh.id, cx: mh.x, cz: mh.z, amb: sb, ambParte: "reaproveitada" });
ob("caixa de inspeção " + gh.id + " estava DENTRO de ambiente (" + ih.motivo + "): movida para fora, " + mh.motivo + " — caixas de inspeção ficam na área externa (padrão; NBR 8160 4.2.6)", [gh.id], { tipo: "ajustar", ids: [gh.id], texto: "Mover para fora" });
pb("amb.caixa_inspecao", "A caixa de inspeção " + gh.id + " estava dentro de ambiente: foi para fora, " + mh.motivo + ".");
gh.x = mh.x; gh.z = mh.z; gh.movida = mh; bd[gh.id] = mh;
}
}
return gh;
}
var hd = null;
function id() { var bh = j(kb.PECAS.terminal_ventilacao && kb.PECAS.terminal_ventilacao.dns).map(Number).sort(function (ch, dh) { return ch - dh; }); return bh[0] || kb.MATERIAIS.pvc_esgoto.dn; }
if (!Yc.length && !Vb && ib.tqAutomatico !== false) { var jd = kd(); if (jd) Yc = [jd]; }
function kd() {
var bh = b("HidPredio", "./hidpredio.js"); if (!bh || !bh._int || !bh._int.shaftCandidatos) return null;
var ch = bh._int.shaftCandidatos(Ib, gb, qb.fams, ib), dh = ch ? j(ch.lista) : [], eh = [];
if (dh.length) [1, -1].forEach(function (Bh) { var Ch = {}; Object.keys(ib).forEach(function (Eh) { Ch[Eh] = ib[Eh]; }); Ch._ladoShaft = Bh; var Dh = bh._int.shaftCandidatos(Ib, gb, qb.fams, Ch);
j(Dh && Dh.lista).forEach(function (Eh) { if (!dh.concat(eh).some(function (Fh) { return J(Fh.tq, Eh.tq) < 0.05; })) eh.push(Eh); }); });
var fh = (kb.volumesFamilias(Ib, gb) || []).filter(function (Bh) { return Bh.y0 < tb + X(ib, "peDireito") && Bh.y1 > tb; }), gh = k(bh.GEO_PREDIO.recuoShaft, 0) + X(ib, "folga");
var hh = function (Bh) { return ![Bh.tq, Bh.cv].some(function (Ch) { return Ch && fh.some(function (Dh) { return Na(Dh, Ch, gh); }); }); };
dh = dh.filter(hh); eh = eh.filter(hh);
var ih = dh.concat(eh);
var jh = j(ib.tqPontos).filter(function (Bh) { return Bh && isFinite(k(Bh.x, NaN)) && isFinite(k(Bh.z, NaN)) && (Bh.y == null || Math.abs(k(Bh.y, 0) - tb) < 1.5) && J(Bh, Tc) <= X(ib, "raioAmbiente"); })
.sort(function (Bh, Ch) { return J(Bh, Tc) - J(Ch, Tc); })[0];
if (jh) { var kh = ih.filter(function (Bh) { return J(Bh.tq, jh) <= 0.25; }).sort(function (Bh, Ch) { return J(Bh.tq, jh) - J(Ch.tq, jh); })[0];
ih = [kh || { tq: { x: k(jh.x, 0), z: k(jh.z, 0) }, cv: null, atras: null, onde: "no ponto que você marcou" }]; }
var lh = Math.max(0, Math.floor(k(ib._tqLugar, 0))), mh = ih[lh] || null;
mb.tqAuto = { lugares: ih.length, lugar: lh, x: mh ? mh.tq.x : null, z: mh ? mh.tq.z : null, cv: mh && mh.cv ? { x: mh.cv.x, z: mh.cv.z } : null };
if (!mh) { ob("tubo de queda automático não posto: " + ((ch && ch.erro) || "sem lugar para o shaft"), rb); return null; }
var nh = 0, oh = 0;
qb.fams.forEach(function (Bh) {
var Ch = jb.tipoDaFamilia(Bh.famId, Bh.tipoId), Dh = Jb.consulta("es.aparelhos", { aparelho: Ch }, "uhc", "tubo de queda: UHC de " + Ch); if (Dh && Dh.ok) nh += k(Dh.valor, 0);
jb._int.conectores(gb, Bh).forEach(function (Eh) { if (Eh.sistema === "esgoto") oh = Math.max(oh, k(Eh.dn, 0)); });
});
var ph = j(Jb.linhas("es.tubo_queda", null, "tubo de queda")), qh = function (Bh) { return Bh.pavimentos_max !== "*" && k(Bh.pavimentos_max, -1) >= 1; };
var rh = ph.filter(function (Bh) { return qh(Bh) && k(Bh.uhc_max, -1) >= nh && k(Bh.dn, 0) >= oh; }).sort(function (Bh, Ch) { return Bh.dn - Ch.dn; })[0];
if (!rh) { nb("es.tubo_queda", "DN do tubo de queda automático sem linha na Tabela 6 (NBR 8160) para " + nh + " UHC: ponha o TQ no shaft", rb, { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" }); return null; }
var sh = (kb.MATERIAIS.pvc_esgoto.dns || []).filter(function (Bh) { return Bh >= rh.dn; })[0] || rh.dn, th = mh.tq;
var uh = o(Ub - bh.GEO_PREDIO.peQueda), vh = o(tb + bh.GEO_PREDIO.acimaUltimoPiso);
var wh = Ra(Y(Mb, Ub, ib).paredes, th, ib, Ib.hidRedes, Ib);
if (!wh) { nb("amb.tubo_queda", "tubo de queda automático: sem paredes no térreo para achar o lado de fora da obra (o pé do TQ não tem para onde sair) — ponha o TQ no shaft", rb, { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" }); return null; }
var xh = kb.declMinDn("esgoto", sh) / 100, yh = J(th, wh), zh = sb + "-tq";
Lb.push({ op: "trecho", id: zh, sistema: "esgoto", material: "pvc_esgoto", dn: sh, p1: { x: o(th.x), y: vh, z: o(th.z) }, p2: { x: o(th.x), y: uh, z: o(th.z) }, vertical: true, amb: sb, ambParte: "tq" });
Lb.push({ op: "trecho", id: zh + "-pe", sistema: "esgoto", material: "pvc_esgoto", dn: sh, p1: { x: o(th.x), y: uh, z: o(th.z) }, p2: { x: o(wh.x), y: o(uh - yh * xh), z: o(wh.z) }, continua: "p2", amb: sb, ambParte: "tq" });
var Ah = bh._int.fechamentoShaft ? bh._int.fechamentoShaft(Ib, { S: th, atras: mh.atras, pavs: [Ub, tb], par: ib, pid: zh, rotulo: "Shaft do tubo de queda " + zh, pts: [{ p: th, mat: "pvc_esgoto", dn: sh }].concat(mh.cv ? [{ p: mh.cv, mat: "pvc_esgoto", dn: id() }] : []),
marca: function (Bh) { Bh.amb = sb; Bh.ambParte = "tq"; return Bh; } }) : null;
if (Ah) Ah.ops.forEach(function (Bh) { Lb.push(Bh); });
if (Ah && Ah.ops.length && mh.cv && mh.atras) hd = { cv: mh.cv, atras: mh.atras };
pb("amb.tq_auto", "Tubo de queda " + zh + " DN " + sh + " posto pelo traçado no shaft (" + mh.onde + "): " + nh + " UHC, Tabela 6 da NBR 8160; desce até " + r(uh) + " m e o pé sai a " + r(xh * 100) + " % até a espera fora da obra, onde a rede põe a caixa de inspeção." + (Ah && Ah.ops.length ? " Shaft fechado em drywall de face simples (SINAPI " + Ah.sinapi[0] + ") em " + (Ah.ops.length / 2) + " pavimento(s): o tubo não fica aparente." : ""));
return { id: zh, x: o(th.x), z: o(th.z), yBase: uh, yTopo: vh, auto: true };
}
var ld = null;
if (Qc && Db && !Zb && !qc.length) {
var md = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (bh) { return bh.sistema === "esgoto"; });
var nd = Db.f ? [] : j(Ab.trechos).filter(function (bh) { return J(bh.p2, Db) <= kb.PECAS[Db.peca].captura && Math.abs(bh.p2.y - Db.y) <= X(ib, "peDireito") / 2 && J(bh.p1, Db) > J(bh.p2, Db); });
if (!Db.f && !nd.length) nd = j(Ab.trechos).filter(function (bh) { return J(bh.p1, Db) <= kb.PECAS[Db.peca].captura && Math.abs(bh.p1.y - Db.y) <= X(ib, "peDireito") / 2; }).map(function (bh) { return { p2: bh.p1, dn: 40 }; });
ld = !Db.f ? (nd.length ? { x: nd[0].p2.x, y: nd[0].p2.y, z: nd[0].p2.z, dn: nd[0].dn } : null) : jb._int.conectores(gb, Db.f).filter(function (bh) { return bh.sistema === "esgoto" && !/^saida/.test(String(bh.cid)) && !md.some(function (ch) { return L(ch.p1, bh) <= kb.TOL_CONECTOR || L(ch.p2, bh) <= kb.TOL_CONECTOR; }); })
.sort(function (bh, ch) { return J(bh, Tc) - J(ch, Tc); })[0] || null;
}
if (!Qc) {
if (Object.keys(Bb).length) pb("amb.esgoto_ligado", "O esgoto dos aparelhos deste cômodo é o que você desenhou: ficou como está.");
} else if (ld) {
Sc.esgoto = { tipo: "ponto", id: Db.id, conector: { x: ld.x, y: ld.y, z: ld.z, dn: k(ld.dn, 40) } };
pb("amb.boca_livre", "O esgoto que faltava vai à boca livre da caixa sifonada " + Db.id + ".");
} else if (Yc.length) {
Sc.esgoto = { tipo: "tubo_queda", id: Yc[0].id, x: Yc[0].x, z: Yc[0].z, yBase: Yc[0].yBase, yTopo: Yc[0].yTopo, existente: true,
ventilado: Pa(Ib, "ventilacao", Vc).some(function (bh) { return J(bh, Yc[0]) <= kb.TOL && bh.yBase <= Yc[0].yTopo + kb.TOL; }) };
if (!Sc.esgoto.ventilado && ib.ventilacaoPrimariaTQ !== false) (function () {
var bh = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (fh) { return String(fh.id) === String(Yc[0].id); })[0], ch = bh ? k(bh.dn, 100) : 100;
var dh = cb(Ib, tb, Rc, Kb), eh = sb + "-tq-vp";
if (!(dh && isFinite(dh.y) && dh.y > Yc[0].yTopo + kb.TOL)) { nb("amb.tq_vp", "o tubo de queda " + Yc[0].id + " não tem ventilação primária no topo e o terminal acima da cobertura não coube (topo a " + r(Yc[0].yTopo) + " m): prolongue até acima da cobertura (NBR 8160 4.3.6)", [Yc[0].id]); return; }
Lb.forEach(function (fh) { if (fh.op === "trecho" && String(fh.id) === String(Yc[0].id) && !fh.continua) fh.continua = "p1"; });
Lb.push({ op: "trecho", id: eh, sistema: "ventilacao", material: "pvc_esgoto", dn: ch, p1: { x: o(Yc[0].x), y: o(Yc[0].yTopo), z: o(Yc[0].z) }, p2: { x: o(Yc[0].x), y: o(dh.y), z: o(Yc[0].z) }, vertical: true, tomada: Yc[0].id, continua: "p1", amb: sb, ambParte: "ventilacao" });
if (Yc[0].auto) { Lb[Lb.length - 1].partidoIni = true; Lb.forEach(function (fh) { if (fh.op === "trecho" && String(fh.id) === String(Yc[0].id)) fh.partidoIni = true; }); }
if (kb.PECAS.terminal_ventilacao && j(kb.PECAS.terminal_ventilacao.dns).indexOf(String(ch)) >= 0) Lb.push({ op: "peca", id: eh + "-terminal", peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(ch), x: o(Yc[0].x), y: o(dh.y), z: o(Yc[0].z), amb: sb, ambParte: "ventilacao" });
else { Lb[Lb.length - 1].continua = "ambos"; nb("amb.ventilacao.terminal", "terminal de ventilação DN " + ch + " sem peça no catálogo: a ponta do prolongamento do TQ " + Yc[0].id + " ficou aberta", [eh]); }
ob("tubo de queda " + Yc[0].id + " sem ventilação primária no topo: acrescentado o prolongamento DN " + ch + " até " + r(dh.y) + " m (" + dh.origem + ") com o terminal — o tubo de queda do projeto não foi alterado", [Yc[0].id, eh], null);
if (dh.pend) nb(dh.pend.chave, dh.pend.motivo, [eh]);
})();
} else if (Vb && !Q(Ib).length && ($c = gd(Ib, Tc))) {
if ($c.converter) { $c.converter.forEach(function (bh) { Lb.push(bh); }); }
ad.forEach(function (bh) { Lb.push(bh); }); ad = [];
Nb.familias = j(Nb.familias).filter(function (bh) { return String(bh.id) !== $c.id; });
j(Ib.instalacoes && Ib.instalacoes.trechos).forEach(function (bh) {
if (!bh || bh.sistema !== "esgoto" || !bh.p1 || !bh.p2) return; var ch = bh.p1, dh = bh.p2, eh = k(kb.PECAS.caixa_inspecao.captura, 0);
if (k(dh.y, 0) > k(ch.y, 0)) { ch = bh.p2; dh = bh.p1; }
var fh = J(ch, dh); if (J(ch, $c) > eh || J(dh, $c) <= eh || fh < s) return;
var gh = eh, hh = Math.min(fh, eh + 0.5), ih = { x: (dh.x - ch.x) / fh, z: (dh.z - ch.z) / fh }; if (hh - gh < 0.05) return;
Nb.familias.push({ id: $c.id + "~saida", famId: "saida-da-caixa", cx: o(ch.x + ih.x * (gh + hh) / 2), cz: o(ch.z + ih.z * (gh + hh) / 2), ux: ih.x, uz: ih.z, hl: o((hh - gh) / 2), hw: K(k(bh.dn, kb.MATERIAIS.pvc_esgoto.dn)), y0: o(tb - 2), y1: o(tb) });
});
Sc.esgoto = { tipo: "ponto", id: $c.id, conector: { x: $c.x, y: tb, z: $c.z, dn: kb.MATERIAIS.pvc_esgoto.dn }, cotaLivre: true, entradaMax: dd($c.y, $c.tipoCaixa, $c.tampa),
topo: $c.y, fundo: isFinite(k($c.prof, NaN)) ? o(k($c.y, 0) - k($c.prof, 0)) : null };
pb("amb.caixa_inspecao", "O ramal do ambiente vai até a caixa de inspeção " + $c.id + " que já está no modelo.");
mb.caixaInspecaoUsuario = $c.id;
} else if (Vb) {
var od = Ra(Ob, Tc, ib, Ib.hidRedes, Ib, rc && !Zb ? { x: rc.x, z: rc.z } : null);
if (od && !od.lateral && sc && rc && J(od, rc) < 0.6) {
var pd = b("HidRede", "./hidrede.js"), qd = null;
if (pd && pd._int) j(Ib.hidRedes).forEach(function (bh) { if (!bh || j(bh.pontos).length < 2) return; var ch = pd._int.projetar(pd._int.linha(bh.pontos), rc); if (ch && (!qd || ch.d < qd.d)) qd = ch; });
if (qd && qd.d >= 0.6) {
od = { x: o(qd.x), z: o(qd.z), lateral: true };
_c = function (bh) {
var ch = null; j(Ib.hidRedes).forEach(function (fh) { if (!fh || j(fh.pontos).length < 2) return; var gh = pd._int.projetar(pd._int.linha(fh.pontos), bh); if (gh && (!ch || gh.d < ch.d)) ch = gh; });
if (!ch || ch.d < 0.59) return null;
var dh = {}; Object.keys(Sc).forEach(function (fh) { dh[fh] = Sc[fh]; });
var eh = {}; Object.keys(Sc.esgoto).forEach(function (fh) { eh[fh] = Sc.esgoto[fh]; });
eh.conector = { x: o(ch.x), y: tb, z: o(ch.z), dn: Sc.esgoto.conector.dn }; eh.entradaMax = ed(eh.conector, tb); dh.esgoto = eh; return dh;
};
}
}
if (od && !od.lateral && sc && rc && !_c) _c = function (bh) {
var ch = Ra(Ob, bh, ib, Ib.hidRedes, Ib, { x: bh.x, z: bh.z });
if (!ch || ch.lateral || (Math.abs(ch.x - Zc.x) > 0.01 && Math.abs(ch.z - Zc.z) > 0.01) || J(ch, bh) < 0.59) return null;
var dh = {}; Object.keys(Sc).forEach(function (fh) { dh[fh] = Sc[fh]; });
var eh = {}; Object.keys(Sc.esgoto).forEach(function (fh) { eh[fh] = Sc.esgoto[fh]; });
eh.conector = { x: o(ch.x), y: tb, z: o(ch.z), dn: Sc.esgoto.conector.dn }; eh.entradaMax = ed(eh.conector, tb); dh.esgoto = eh; return dh;
};
if (od && !od.lateral && !Zb && !sc) {
var rd = [], sd = []; Xb.forEach(function (bh) { bh.conectores.forEach(function (ch) { if (ch.sistema === "esgoto") (bh.aparelho === "tanque" ? rd : sd).push(ch); }); });
if (!sd.length && rc) sd.push({ x: rc.x, z: rc.z });
var td = rd.length ? Ta(od, Tc, rd, Ib.hidRedes, Ob, ib, Ib, sd) : null;
if (td) { pb("amb.espera_depois", "A espera do esgoto andou " + r(J(od, td)) + " m ao longo da parede, até uma folga depois do tanque no sentido da rede: a junção de 45° do ramal do tanque no tronco precisa dessa folga a favor do fluxo."); od = td; }
}
var ud = j(ib.desviarTubos).length ? Sa(od, Nb.familias.filter(function (bh) { return bh.famId === "tubo-existente"; }), Ob, Ib, ib, K(kb.MATERIAIS.pvc_esgoto.dn), (function () { var bh = []; Xb.forEach(function (ch) { ch.conectores.forEach(function (dh) { if (dh.sistema === "esgoto") bh.push(dh); }); }); return bh; })()) : null;
if (ud) { pb("amb.espera_desvio", "A saída do esgoto andou " + r(J(od, ud)) + " m ao longo da parede para não atravessar o tubo que já está ali."); od = ud; }
if (!od) { nb("amb.espera_esgoto", "sem paredes no modelo para achar o lado de fora do ambiente: informe o destino do esgoto", rb, { tipo: "destino", sistema: "esgoto" }); }
else { Zc = { x: od.x, y: tb, z: od.z }; Sc.esgoto = { tipo: "ponto", id: sb + "-esp-es", conector: { x: od.x, y: tb, z: od.z, dn: kb.MATERIAIS.pvc_esgoto.dn }, cotaLivre: true,
entradaMax: ed(od, tb) }; }
} else nb("amb.tubo_queda", "ambiente fora do térreo sem tubo de queda perto: ponha o TQ no shaft (ou use Replicar unidade, que alinha as prumadas)", rb, { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" });
var vd = Pa(Ib, "esgoto", Vc);
var wd = Pa(Ib, "ventilacao", Vc).filter(function (bh) { return J(bh, Tc) <= X(ib, "raioAmbiente") && bh.yBase < Rc.y && bh.yTopo > Rc.y && !vd.some(function (ch) { return J(ch, bh) <= kb.TOL; }); }).sort(function (bh, ch) { return J(bh, Tc) - J(ch, Tc); });
if (wd.length && (Yc.length || Wc)) Sc.ventilacao = wd[0];
var xd = Pa(Ib, "agua_fria", Vc).filter(function (bh) { return J(bh, Tc) <= X(ib, "raioAmbiente"); }).sort(function (bh, ch) { return J(bh, Tc) - J(ch, Tc); });
function yd(bh) { return { tipo: "ponto", id: sb + "-esp-af", x: bh.x, y: bh.y, z: bh.z, conector: { x: bh.x, y: bh.y, z: bh.z, dn: kb.MATERIAIS.pvc_soldavel.dn } }; }
var zd = null;
var Ad = (function () {
var bh = b("HidFamilias", "./hidfamilias.js");
if (!bh || !bh.porId) return 0;
return j(Ib.familias).some(function (ch) { var dh = bh.porId(ch.famId); return !!dh && dh.categoria === "equipamento" && j(dh.sistemas).indexOf("agua_quente") >= 0; }) ? X(ib, "passo") : 0;
})();
function Bd(bh, ch) {
var dh = K(kb.MATERIAIS.pvc_soldavel.dn), eh = ch;
j(Nb.vigas).forEach(function (fh) {
if (!fh || fh.cinta || !fh.p1 || !fh.p2) return;
var gh = k(fh.topo, 0) - k(fh.altura, 0);
if (gh < eh && k(fh.topo, 0) > tb + X(ib, "peDireito") / 2 && gh - X(ib, "folga") - dh > tb + 1.9 && Ma(bh, fh.p1, fh.p2) <= k(fh.largura, 0) / 2 + dh + s) eh = o(gh - X(ib, "folga") - dh);
});
return eh;
}
function Cd() {
var bh = []; Xb.forEach(function (ch) { ch.conectores.forEach(function (dh) { if (dh.sistema === "agua_fria") bh.push(dh); }); });
return j(ib._aguaDe).filter(function (ch) { return String(ch.amb) === String(sb) && ch.y > tb - X(ib, "alturaEnchimento") && ch.y < Rc.y + X(ib, "margemNo"); }).map(function (ch) {
return { n: ch, d: Math.min.apply(null, bh.map(function (dh) { return Math.abs(dh.x - ch.x) + Math.abs(k(dh.y, 0) - ch.y) + Math.abs(dh.z - ch.z); })) }; })
.filter(function (ch) { return ch.d <= X(ib, "raioAmbiente"); }).sort(function (ch, dh) { return ch.d - dh.d; }).map(function (ch) { return ch.n; })[0] || null;
}
var Dd = null, Ed = Xb.some(function (bh) { return bh.conectores.some(function (ch) { return ch.sistema === "agua_fria"; }); }), Fd = jb.altura("RG"), Gd = null;
if (Ed) {
var Hd = Wb.filter(function (bh) { return /-vd-ramal$/.test(l(bh.id)); })[0];
var Id = Cd();
if (Id) {
Sc.agua_fria = { tipo: "ponto", id: Id.id, conector: { x: Id.x, y: Id.y, z: Id.z, dn: Id.dn }, existente: true, doRamal: true, semRegistro: Id.registro };
pb("amb.agua", "O ramal novo deriva do tubo " + Id.id + ", que ficou como você deixou.");
}
else if (xd.length && !(Hd && xd[0].id === Hd.id)) Sc.agua_fria = { tipo: "coluna", id: xd[0].id, x: xd[0].x, z: xd[0].z, yBase: xd[0].yBase, yTopo: xd[0].yTopo, existente: true };
else {
var Jd = Hd ? { x: Hd.p1.x, z: Hd.p1.z } : null, Kd = null, Ld = null;
if (!Jd) { var Md = Xb.filter(function (bh) { return bh.conectores.some(function (ch) { return ch.sistema === "agua_fria" && ch.parede; }); }), Nd = Md[0];
if (ib.trocarParedeAgua && Nd) { var Od = Nd.conectores.filter(function (bh) { return bh.sistema === "agua_fria" && bh.parede; })[0].parede; Nd = Md.filter(function (bh) { var ch = bh.conectores.filter(function (dh) { return dh.sistema === "agua_fria" && dh.parede; })[0].parede; return Math.abs(ch.x - Od.x) + Math.abs(ch.z - Od.z) > 0.5; })[0] || Nd; }
var Pd = Nd ? Nd.conectores.filter(function (bh) { return bh.sistema === "agua_fria" && bh.parede; })[0] : null; if (Pd) { Kd = Pd.parede; var Qd = X(ib, "embutir") + Ad + Math.max(0, k(Pd.parede.d, 0)); Jd = { x: o(Pd.x + Pd.parede.x * Qd), z: o(Pd.z + Pd.parede.z * Qd) };
var Rd = Math.max(0, k(Pd.parede.d, 0)), Sd = jb._int.paredeDe(Ib, { x: Pd.x + Pd.parede.x * Rd, z: Pd.z + Pd.parede.z * Rd }, null);
if (Sd) { var Td = Rd + Sd.esp / 2; Ld = { x: o(Pd.x + Pd.parede.x * Td), z: o(Pd.z + Pd.parede.z * Td) }; } } }
else { var Ud = jb._int.conectores(gb, qb.fams.filter(function (bh) { return String(bh.id) === String(Hd.kit); })[0] || qb.fams[0]).filter(function (bh) { return bh.parede; })[0]; Kd = Ud ? Ud.parede : null; }
if (Jd && Kd) {
var Vd = { x: -Kd.z, z: Kd.x }, Wd = [], Xd = Hd ? 0 : null;
Xb.forEach(function (bh) { bh.conectores.forEach(function (ch) { if (ch.sistema === "agua_fria") Wd.push((ch.x - Jd.x) * Vd.x + (ch.z - Jd.z) * Vd.z); }); });
var Yd = X(ib, "distanciaRegistro") + kb.ACESSORIO_PADRAO / 2 + X(ib, "margemNo") * 2 + X(ib, "passo"), Zd = X(ib, "lateralEntradaAF");
if (!Hd) Zd = Math.max(Zd, 0.31);
var _d = Wd.length ? Math.min.apply(null, Wd) : 0, $d = Wd.length ? Math.max.apply(null, Wd) : 0;
var ae = ib._esperaPerto ? Math.min(Yd, Math.max(Zd, 0.31)) : Yd;
var be = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (bh) {
return bh.sistema === "agua_fria" && bh.continua && bh.p1 && bh.p2 && !bh.kit && !/-af-v$/.test(String(bh.id)) && String(bh.id).indexOf(sb + "-") !== 0 && Math.abs(bh.p1.x - bh.p2.x) + Math.abs(bh.p1.z - bh.p2.z) < 1e-3 && Math.max(bh.p1.y, bh.p2.y) > tb + 1.5 && Math.max(bh.p1.y, bh.p2.y) < tb + X(ib, "peDireito") + 1;
});
function juntoDeViz(bh) { var ch = Jd.x + Vd.x * bh, dh = Jd.z + Vd.z * bh; return be.some(function (eh) { return Math.hypot(eh.p1.x - ch, eh.p1.z - dh) < 0.15 - s; }); }
function noVao(bh) { return j(Nb.aberturas).some(function (ch) { return ch && ch.p1 && ch.p2 && Ma(bh, ch.p1, ch.p2) < k(ch.espessura, 0) / 2 + X(ib, "afastParede") + X(ib, "embutir"); }); }
var ce = [{ t: _d - ae, lado: -1 }, { t: $d + ae, lado: 1 }];
if (be.length && ce.some(function (bh) { return juntoDeViz(bh.t); })) ce = ce.concat(ce.map(function (bh) { return { t: bh.t + bh.lado * 0.30, lado: bh.lado }; })).filter(function (bh) { return !juntoDeViz(bh.t); });
ce = ce.filter(function (bh) {
if (ib._esperaPerto && bh.lado !== ib._esperaPerto) return false;
var ch = { x: Jd.x + Vd.x * bh.t, z: Jd.z + Vd.z * bh.t }, dh = { x: ch.x - Kd.x * X(ib, "embutir"), z: ch.z - Kd.z * X(ib, "embutir") }, eh = jb._int.paredeDe(Ib, dh, null);
if (!eh) return false;
var fh = { x: eh.p2.x - eh.p1.x, z: eh.p2.z - eh.p1.z }, gh = Math.sqrt(fh.x * fh.x + fh.z * fh.z), hh = ((dh.x - eh.p1.x) * fh.x + (dh.z - eh.p1.z) * fh.z) / gh;
if (Math.abs(fh.x * Vd.x + fh.z * Vd.z) / gh < 0.99) return false;
var ih = X(ib, "afastParede") + eh.esp / 2 + (Hd ? Zd : 0);
if (hh < ih || hh > gh - ih) return false;
if (noVao(ch)) return false;
if (Xd != null && Math.abs(bh.t - Xd) < X(ib, "afastamento") * 2) return false;
return true;
}).sort(function (bh, ch) { return Xd != null ? Math.abs(bh.t - Xd) - Math.abs(ch.t - Xd) : Math.abs(bh.t) - Math.abs(ch.t); });
var de, ee = null;
if (ce.length) { de = ce[0].t; if (Yd > Zd + s) Object.defineProperty(mb, "esperaNaPonta", { value: ce[0].lado, configurable: true }); }
else {
var fe = Wd.length ? Wd.reduce(function (bh, ch) { return bh + ch; }, 0) / Wd.length : 0;
if (fe < 0) Vd = { x: -Vd.x, z: -Vd.z };
de = Zd;
var ge = !Hd && Pd && Wd.length > 1 && (Math.abs(_d) < 1e-3 || Math.abs($d) < 1e-3) && Fd.ok && k(Pd.y, 0) < tb + Fd.valor - X(ib, "margemNo");
if (ge) de = 0;
if (!Hd && noVao({ x: Jd.x + Vd.x * de, z: Jd.z + Vd.z * de })) {
var he = Wd.map(function (bh) { return fe < 0 ? -bh : bh; }), ie = null;
for (var je = 1; je * X(ib, "chanfro") <= 4 && ie == null; je++) [1, -1].forEach(function (bh) {
if (ie != null) return; var ch = o(bh * je * X(ib, "chanfro")), dh = { x: Jd.x + Vd.x * ch, z: Jd.z + Vd.z * ch };
if (noVao(dh) || he.some(function (jh) { return Math.abs(jh - ch) < Zd - s; })) return;
var eh = jb._int.paredeDe(Ib, { x: dh.x - Kd.x * X(ib, "embutir"), z: dh.z - Kd.z * X(ib, "embutir") }, null); if (!eh) return;
var fh = { x: eh.p2.x - eh.p1.x, z: eh.p2.z - eh.p1.z }, gh = Math.sqrt(fh.x * fh.x + fh.z * fh.z), hh = ((dh.x - eh.p1.x) * fh.x + (dh.z - eh.p1.z) * fh.z) / gh, ih = X(ib, "afastParede") + eh.esp / 2;
if (hh >= ih && hh <= gh - ih) ie = ch;
});
if (ie != null) { de = ie; ge = true; }
}
var ke = Yd + X(ib, "passo") + X(ib, "margemNo"), le = { x: Jd.x + Vd.x * ke - Kd.x * X(ib, "embutir"), z: Jd.z + Vd.z * ke - Kd.z * X(ib, "embutir") }, me = Hd ? null : jb._int.paredeDe(Ib, le, null);
if (me) {
var ne = { x: me.p2.x - me.p1.x, z: me.p2.z - me.p1.z }, oe = Math.sqrt(ne.x * ne.x + ne.z * ne.z), pe = ((le.x - me.p1.x) * ne.x + (le.z - me.p1.z) * ne.z) / oe, qe = X(ib, "afastParede") + me.esp / 2;
if (pe >= qe && pe <= oe - qe) ee = ke;
}
if (!ge) ob("a espera de água do ambiente não coube na ponta da fileira de pontos: ficou ao lado da referência — confira o traçado", rb, { tipo: "destino", sistema: "agua_fria" });
}
if (!Hd && de !== 0) {
var re = b("HidBarrilete", "./hidbarrilete.js"), se = re && re.tocoCurto ? re.tocoCurto() : 0, te = de;
var ue = (re && re.tomadas ? re.tomadas(Ib, gb) : []).map(function (bh) { return (bh.x - Jd.x) * Vd.x + (bh.z - Jd.z) * Vd.z; }).filter(function (bh) { return Math.abs(bh - de) > 0.002 && Math.abs(bh - de) < se - s; })[0];
if (ue != null) {
var ve = []; Xb.forEach(function (bh) { bh.conectores.forEach(function (ch) { if (ch.sistema === "agua_fria") ve.push((ch.x - Jd.x) * Vd.x + (ch.z - Jd.z) * Vd.z); }); });
var we = [ue, ue + se, ue - se].filter(function (bh) {
var ch = { x: Jd.x + Vd.x * bh, z: Jd.z + Vd.z * bh }, dh = jb._int.paredeDe(Ib, { x: ch.x - Kd.x * X(ib, "embutir"), z: ch.z - Kd.z * X(ib, "embutir") }, null); if (!dh || noVao(ch) || juntoDeViz(bh)) return false;
if (ve.some(function (ih) { return Math.abs(ih - bh) < 0.31 - s || (ih - de) * (ih - bh) < 0; })) return false;
var eh = { x: dh.p2.x - dh.p1.x, z: dh.p2.z - dh.p1.z }, fh = Math.sqrt(eh.x * eh.x + eh.z * eh.z), gh = ((ch.x - dh.p1.x) * eh.x + (ch.z - dh.p1.z) * eh.z) / fh, hh = X(ib, "afastParede") + dh.esp / 2;
return Math.abs(eh.x * Vd.x + eh.z * Vd.z) / fh > 0.99 && gh >= hh && gh <= fh - hh;
}).sort(function (bh, ch) { return (bh === ue ? 0 : 1) - (ch === ue ? 0 : 1) || Math.abs(bh - de) - Math.abs(ch - de); })[0];
if (we != null) te = o(we);
}
if (te !== de) { pb("amb.agua.linha_caixa", "A descida de água do cômodo andou " + W(Math.abs(te - de)) + " cm na parede para ficar " + (te === o(ue) ? "na linha" : "afastada") + " da saída da caixa d'água, sem trecho curto entre conexões."); de = te; }
}
var xe = j(ib.desviarTubos).length ? Nb.familias.filter(function (bh) { return bh.famId === "tubo-existente" && bh.y1 > tb + (Fd.ok ? Fd.valor : 0); }) : [];
if (!Hd && xe.length) {
var ye = K(50) + k(e() && e().GEO && e().GEO.folga, 0) + 0.01;
var ze = function (bh) { var ch = { x: Jd.x + Vd.x * bh, z: Jd.z + Vd.z * bh }; return !xe.some(function (dh) { var eh = ch.x - dh.cx, fh = ch.z - dh.cz; return Math.abs(eh * dh.ux + fh * dh.uz) < dh.hl + ye && Math.abs(-eh * dh.uz + fh * dh.ux) < dh.hw + ye; }); };
if (!ze(de)) {
var Ae = []; Xb.forEach(function (bh) { bh.conectores.forEach(function (ch) { if (ch.sistema === "agua_fria") Ae.push((ch.x - Jd.x) * Vd.x + (ch.z - Jd.z) * Vd.z); }); });
var Be = null, Ce = function (bh) {
var ch = { x: Jd.x + Vd.x * bh, z: Jd.z + Vd.z * bh }, dh = jb._int.paredeDe(Ib, { x: ch.x - Kd.x * X(ib, "embutir"), z: ch.z - Kd.z * X(ib, "embutir") }, null); if (!dh || !ze(bh) || noVao(ch) || juntoDeViz(bh)) return false;
if (Ae.some(function (ih) { return Math.abs(ih - bh) < 0.31 - s; })) return false;
var eh = { x: dh.p2.x - dh.p1.x, z: dh.p2.z - dh.p1.z }, fh = Math.sqrt(eh.x * eh.x + eh.z * eh.z), gh = ((ch.x - dh.p1.x) * eh.x + (ch.z - dh.p1.z) * eh.z) / fh, hh = X(ib, "afastParede") + dh.esp / 2;
return Math.abs(eh.x * Vd.x + eh.z * Vd.z) / fh > 0.99 && gh >= hh && gh <= fh - hh;
};
for (var De = 1; De <= 80 && Be == null; De++) [1, -1].forEach(function (bh) { var ch = o(de + bh * De * 0.05); if (Be == null && Ce(ch)) Be = ch; });
if (Be != null) { pb("amb.agua.desvio", "A descida de água do cômodo andou " + W(Math.abs(Be - de)) + " cm na parede para não encostar no tubo que já estava ali."); de = Be; if (ee != null && !ze(ee)) ee = null; }
}
}
var Ee = Hd ? Ad : 0;
var Fe = { x: o(Jd.x + Vd.x * de + Kd.x * Ee), z: o(Jd.z + Vd.z * de + Kd.z * Ee) }, Ge = jb._int.tetoDe(Ib, { x: o(Fe.x - Kd.x * X(ib, "embutir")), z: o(Fe.z - Kd.z * X(ib, "embutir")) }, tb);
Gd = { x: Fe.x, y: Hd ? o(Math.max(Hd.p1.y, Hd.p2.y)) : Bd(Fe, o(Ge.y - X(ib, "folga"))), z: Fe.z };
if (Hd) Dd = { de: { x: Hd.p1.x, y: Gd.y, z: Hd.p1.z }, tg: Vd, dn: Math.max(k(Hd.dn, 0), kb.MATERIAIS.pvc_soldavel.dn) };
Rc = Ge;
Sc.agua_fria = yd(Gd);
if (ee != null) {
var He = Ld || Jd, Ie = { x: o(He.x + Vd.x * ee), z: o(He.z + Vd.z * ee) }, Je = jb._int.tetoDe(Ib, { x: o(Ie.x - Kd.x * X(ib, "embutir")), z: o(Ie.z - Kd.z * X(ib, "embutir")) }, tb);
if (Math.abs(Je.y - Ge.y) < s) zd = { x: Ie.x, y: Gd.y, z: Ie.z };
}
pb("amb.agua", "Espera do ambiente em " + r(Gd.y) + " m (" + Rc.origem + "), ramal a " + (Fd.ok ? r(Fd.valor) : "?") + " m do piso.");
} else nb("amb.agua", "sem parede atrás dos pontos de água para embutir a entrada do ramal: indique a coluna de água fria", rb, { tipo: "destino", sistema: "agua_fria" });
}
}
var Ke = { terreo: Vb, prefixo: sb + "-", peDireito: o(Rc.y - tb), estrategias: Vb ? ["parede", "piso"] : ["parede", "piso", "forro"] };
if (Fd.ok) Ke.alturaRamalAF = Fd.valor;
if (Ad > 0) Ke.embutirExtraAF = Ad;
var Le = [];
(function () {
var bh = b("HidFamilias", "./hidfamilias.js"), ch = X(ib, "embutir");
if (!bh || !bh.porId || !j(Ib.familias).some(function (dh) { var eh = bh.porId(dh.famId); return !!eh && eh.categoria === "equipamento" && j(eh.sistemas).indexOf("agua_quente") >= 0; })) return;
qb.fams.forEach(function (dh) { jb._int.conectores(gb, dh).forEach(function (eh) {
if (eh.sistema !== "agua_quente" || !eh.parede) return;
var fh = k(eh.parede.x, 0), gh = k(eh.parede.z, 0), hh = Math.sqrt(fh * fh + gh * gh); if (!(hh > s)) return;
var ih = ch + Math.max(0, k(eh.parede.d, 0));
Le.push({ x: o(eh.x + fh / hh * ih), y: eh.y, z: o(eh.z + gh / hh * ih), dn: eh.dn });
}); });
})();
Object.keys(ib).forEach(function (bh) { if (e().GEO[bh] != null && ib[bh] != null) Ke[bh] = ib[bh]; });
if (ib.rapido) Ke.rapido = true;
if (ib.reservaTe === true) Ke.reservaTe = true;
var Me = {};
function Ne(bh, ch, dh) {
var eh = Ea(Hb).filter(function (ih) { return !(ih.kitVirado && xb[String(ih.id)]); }).map(function (ih) { return ih.op === "trecho" && Me[ih.id] || ih; }).concat(Lb.filter(function (ih) { return ih.op === "peca" && ih.ambParte !== "caixa_sifonada"; })).concat(bh && bh._op ? [bh._op] : []);
var fh = qc.map(function (ih) { return { id: ih.id, peca: ih.peca, sistema: "esgoto", dn: ih.dn, x: ih.x, y: ih.y, z: ih.z, grupo: "1" }; });
if (bh && !qc.some(function (ih) { return ih.id === bh.id; })) fh.push({ id: bh.id, peca: bh.peca, sistema: "esgoto", dn: bh.dn, x: bh.x, y: bh.y, z: bh.z, grupo: "1" });
var gh = { aparelhos: Xb, pecas: fh, caixasGordura: bf, entradaMaxCG: fd(), obstaculos: Nb, destinos: ch, grupos: [{ id: "1", piso: tb }], piso: tb, parametros: Ke, opsModelo: eh, reservaAQ: Le };
if (dh) {
var hh = {}; Object.keys(Ke).forEach(function (ih) { hh[ih] = Ke[ih]; }); hh.estrategias = [dh]; gh.parametros = hh; gh.reservaAQ = [];
gh.aparelhos = Xb.map(function (ih) { var jh = {}; Object.keys(ih).forEach(function (kh) { jh[kh] = ih[kh]; }); jh.conectores = j(ih.conectores).filter(function (kh) { return kh.sistema === "esgoto"; }); return jh; }).filter(function (ih) { return ih.conectores.length; });
try { return lb.propor(gh); } catch (ih) { return null; }
}
try { return lb.propor(gh); } catch (ih) { nb("amb.rota", "o traçado falhou: " + (ih && ih.message ? ih.message : ih), rb); return null; }
}
function Oe(bh) {
var ch = j(bh).filter(function (th) { return th.op === "trecho" && th.sistema === "agua_fria" && th.p1 && th.p2 && Math.abs(th.p1.y - th.p2.y) < s; });
for (var dh = 0; dh < ch.length; dh++) for (var eh = dh + 1; eh < ch.length; eh++) {
var fh = ch[dh], gh = ch[eh], hh = K(fh.dn) + K(gh.dn); if (Math.abs(fh.p1.y - gh.p1.y) >= hh) continue;
var ih = fh.p2.x - fh.p1.x, jh = fh.p2.z - fh.p1.z, kh = gh.p2.x - gh.p1.x, lh = gh.p2.z - gh.p1.z, mh = ih * lh - jh * kh, nh = Math.sqrt(ih * ih + jh * jh), oh = Math.sqrt(kh * kh + lh * lh);
if (Math.abs(mh) < s || !(nh > kb.TOL) || !(oh > kb.TOL)) continue;
var ph = gh.p1.x - fh.p1.x, qh = gh.p1.z - fh.p1.z, rh = (ph * lh - qh * kh) / mh, sh = (ph * jh - qh * ih) / mh;
if (rh * nh > kb.TOL && (1 - rh) * nh > kb.TOL && sh * oh > kb.TOL && (1 - sh) * oh > kb.TOL) return true;
}
return false;
}
function Pe(bh) {
var ch = b("HidCriterios", "./hidcriterios.js"); if (!ch || !ch.auditar) return [];
var dh = { esgoto: 1, pluvial: 1, dreno: 1 }, eh = { agua_fria: 1, agua_quente: 1 };
var fh = j(bh).filter(function (kh) { return kh.op === "trecho" && (dh[kh.sistema] || eh[kh.sistema]); });
var gh = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (kh) { return (dh[kh.sistema] || eh[kh.sistema]) && String(kh.id).indexOf(sb + "-") !== 0; });
if (!fh.length || !gh.length) return [];
var hh = fh.some(function (kh) { return eh[kh.sistema]; }) || gh.some(function (kh) { return eh[kh.sistema]; });
if (!hh) return [];
function ih(kh) { return { id: String(kh.id), sistema: kh.sistema, dn: kh.dn, material: kh.material, p1: kh.p1, p2: kh.p2 }; }
var jh = null;
try { jh = ch.auditar({ trechos: fh.map(ih).concat(gh.map(ih)), escopo: fh.map(function (kh) { return String(kh.id); }), piso: tb, obstaculos: { lajes: j(Mb && Mb.lajes) } }); } catch (kh) { return []; }
return j(jh && jh.apontamentos).filter(function (kh) { return kh.regra === "interferencia.aguaSobEsgoto"; });
}
function Qe(bh) {
var ch = { agua_fria: 1, agua_quente: 1 }, dh = [];
var eh = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (gh) { return ch[gh.sistema] && String(gh.id).indexOf(sb + "-") !== 0; });
function fh(gh, hh) { return [gh.p1, gh.p2].some(function (ih) { return lb._int.segSeg3(ih, ih, hh.p1, hh.p2) <= kb.TOL; }) || [hh.p1, hh.p2].some(function (ih) { return lb._int.segSeg3(ih, ih, gh.p1, gh.p2) <= kb.TOL; }); }
j(bh).forEach(function (gh) {
if (gh.op !== "trecho" || !ch[gh.sistema] || !gh.p1 || !gh.p2) return;
eh.forEach(function (hh) { if (hh.sistema === gh.sistema && !fh(gh, hh) && lb._int.segSeg3(gh.p1, gh.p2, hh.p1, hh.p2) - K(k(gh.dn, 0)) - K(k(hh.dn, 0)) < -s) dh.push([String(gh.id), String(hh.id)]); });
});
return dh;
}
function Re(bh) {
var ch = 0, dh = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (fh) { return fh.sistema === "esgoto" && String(fh.id).indexOf(sb + "-") !== 0; });
function eh(fh, gh) { return [fh.p1, fh.p2].some(function (hh) { return lb._int.segSeg3(hh, hh, gh.p1, gh.p2) <= kb.TOL; }) || [gh.p1, gh.p2].some(function (hh) { return lb._int.segSeg3(hh, hh, fh.p1, fh.p2) <= kb.TOL; }); }
j(bh).forEach(function (fh) {
if (fh.op !== "trecho" || fh.sistema !== "esgoto" || !fh.p1 || !fh.p2) return;
dh.forEach(function (gh) { if (!eh(fh, gh) && lb._int.segSeg3(fh.p1, fh.p2, gh.p1, gh.p2) - K(k(fh.dn, 0)) - K(k(gh.dn, 0)) < -s) ch++; });
});
return ch;
}
function Se(bh, ch) {
var dh = false;
j(bh).forEach(function (eh) {
if (dh || eh.op !== "trecho" || eh.sistema !== "agua_fria" || !eh.p1 || !eh.p2 || Math.abs(eh.p1.y - eh.p2.y) > V || eh.p1.y < ch.y - 0.05) return;
var fh = eh.p2.x - eh.p1.x, gh = eh.p2.z - eh.p1.z, hh = Math.sqrt(fh * fh + gh * gh); if (!(hh > V)) return;
var ih = ((ch.x - eh.p1.x) * fh + (ch.z - eh.p1.z) * gh) / hh;
if (ih <= 0.02 || hh - ih <= 0.02) return;
if (Math.sqrt(Math.pow(ch.x - (eh.p1.x + fh / hh * ih), 2) + Math.pow(ch.z - (eh.p1.z + gh / hh * ih), 2)) <= 0.075) dh = true;
});
return dh;
}
function Te() {
var bh = b("HidCaimento", "./hidcaimento.js"), ch = c(), dh = b("HidRede", "./hidrede.js"), eh = b("HidCI", "./hidcigeo.js"), fh = lb.GEO; if (!bh) return null;
var gh = function (yh) { return ib[yh] != null && isFinite(Number(ib[yh])) ? Number(ib[yh]) : k(fh[yh], 0); }, hh = Sc.esgoto, ih = hh ? hh.conector || hh : null, jh = [], kh = 0;
var lh = { bacia_caixa_acoplada: "bacia", bacia_valvula: "bacia", chuveiro: "ralo do box", chuveiro_eletrico: "ralo do box", ralo_seco: "ralo do box", ralo_sifonado: "ralo", espera_maquina: "máquina de lavar", lavatorio: "lavatório", pia_cozinha: "pia da cozinha", mictorio: "mictório", bide: "bidê", maquina_lavar_roupa: "máquina de lavar", maquina_lavar_louca: "lava-louças", bidet: "bidê" };
function mh(yh, zh, Ah, Bh, Ch, Dh) {
kh = Math.max(kh, Bh); jh.push({ ref: yh, ap: Dh, nome: lh[zh] || String(zh || "ponto").replace(/_/g, " "), x: k(Ah.x, 0), y: Ah.y, z: k(Ah.z, 0), dn: Bh, naCaixa: !!(rc && (lb.PARA_CAIXA[zh] || (sc && Dh === String(sc.id))) && !(Ch && lb.SIFAO_PROPRIO[zh])) });
}
Xb.forEach(function (yh) { yh.conectores.forEach(function (zh) {
if (zh.sistema !== "esgoto") return; var Ah = i().consulta("es.aparelhos", { aparelho: yh.aparelhoEs || yh.aparelho }, "dn_min"), Bh = Ah && Ah.ok ? k(Ah.valor, 0) : 0;
mh(yh.id + ":" + zh.id, yh.aparelho, zh, Bh > 0 ? Bh : k(zh.dn, ch.MATERIAIS.pvc_esgoto.dn), !!yh.direto, String(yh.id)); }); });
qc.forEach(function (yh) { if (rc && yh.id === rc.id) return; var zh = String(yh.dn || ch.PECAS[yh.peca].dn).split("x"); mh(String(yh.id), yh.peca, { x: yh.x, y: yh.y, z: yh.z }, k(zh[zh.length - 1], 0) || ch.MATERIAIS.pvc_esgoto.dn, false, String(yh.id)); });
var nh = rc ? { id: String(rc.id), x: k(rc.x, 0), z: k(rc.z, 0), dn: (function () { var yh = String(rc.dn || ch.PECAS.caixa_sifonada.dn).split("x"); return k(yh[yh.length - 1], 0); })() } : null;
if (nh) kh = Math.max(kh, nh.dn);
var oh = [], ph = ib.baldrameModo || (j(Ib.hidRedes)[0] || {}).baldrame || "por_baixo", qh = dh ? k(ib.folgaBaldrame, dh.GEO_REDE.folgaBaldrame) : 0;
if (Vb && dh && ph === "por_baixo") oh = dh.baldrames(Ib, ib).lista;
function rh(yh, zh, Ah, Bh) { return dh.cruzamentos({ x: yh.x, y: 0, z: yh.z }, { x: zh.x, y: 0, z: zh.z }, K(Ah), Bh).filter(function (Ch) { return Ch.atravessa; }); }
var sh = Vb ? [] : j(Mb.vigas).map(function (yh) { var zh = lb._int.retSeg(yh.p1, yh.p2, k(yh.largura, 0)); if (zh) { zh.id = yh.id; zh.y1 = k(yh.topo, 0); zh.y0 = zh.y1 - k(yh.altura, 0); } return zh; }).filter(Boolean);
var th = Vb ? [] : j(Mb.lajes).filter(function (yh) { return k(yh.espessura, 0) > lb._int.LAJE_MIN && yh.topo <= tb + s && yh.topo > tb - gh("alturaEnchimento") - s && jh.some(function (zh) { return zh.x >= Math.min(yh.x0, yh.x1) - s && zh.x <= Math.max(yh.x0, yh.x1) + s && zh.z >= Math.min(yh.z0, yh.z1) - s && zh.z <= Math.max(yh.z0, yh.z1) + s; }); }).sort(function (yh, zh) { return yh.topo - zh.topo; });
var uh = hh && Zc && String(hh.id) === sb + "-esp-es", vh = !hh ? null : hh.tipo === "tubo_queda" ? "o tubo de queda " + hh.id : uh ? "a saída para a rede" : $c && String(hh.id) === String($c.id) ? "a caixa de inspeção " + hh.id : "a caixa " + hh.id;
var wh = jh.map(function (yh) { return yh.nome; }).filter(function (yh, zh, Ah) { return Ah.indexOf(yh) === zh; }).slice(0, 3).join(", ");
var xh = bh.conferir({ amb: sb, nome: qb.bim && qb.bim.nome ? qb.bim.nome : wh ? "Ambiente com " + wh : "Ambiente " + sb, terreo: Vb, piso: tb, pontos: jh, caixa: nh, dnTronco: kh,
destino: ih && isFinite(k(ih.x, NaN)) ? { id: uh ? null : String(hh.id), nome: vh, x: k(ih.x, 0), z: k(ih.z, 0), yBase: hh.tipo === "tubo_queda" ? hh.yBase : null, fundo: hh.fundo != null ? hh.fundo : null, topo: hh.topo != null ? hh.topo : null } : null,
viga: oh.length ? function (yh, zh, Ah) { var Bh = rh(yh, zh, Ah, oh).sort(function (Ch, Dh) { return Ch.b.yBase - Dh.b.yBase; })[0]; return Bh ? { id: Bh.b.id, yMax: Bh.b.yBase - qh - K(Ah), t: Bh.faixa[0] } : null; } : null,
cruzaViga: sh.length && dh ? function (yh, zh, Ah, Bh) { return rh(yh, zh, Ah, sh.filter(function (Ch) { return Ch.y0 < Bh + K(Ah) && Ch.y1 > Bh - K(Ah); })).map(function (Ch) { return String(Ch.b.id); }); } : null,
laje: th[0] ? { id: String(th[0].id), topo: k(th[0].topo, 0) } : null, decl: function (yh) { return Math.max(ch.declMinDn("esgoto", yh), k(ib.declividade, 0)); }, raio: K, dns: ch.MATERIAIS.pvc_esgoto.dns,
cobrimento: gh("cobrimento"), quedaMin: gh("quedaMin"), alturaEnchimento: gh("alturaEnchimento"), margem: gh("margemNo"), profMax: eh && eh.normaPV ? eh.normaPV().profMax : null });
xh.piso = tb; xh.aparelhos = rb; return xh;
}
function Ue(bh, ch) {
var dh = j(Mb && Mb.lajes).filter(function (fh) { var gh = k(fh.topo, NaN); return k(fh.espessura, 0) > lb._int.LAJE_MIN && gh <= tb + s && gh > tb - X(ib, "alturaEnchimento") - s; }), eh = [];
if (!dh.length) return eh;
j(bh).forEach(function (fh) {
if (fh.op !== "trecho" || fh.sistema !== "esgoto" || !fh.p1 || !fh.p2) return;
var gh = J(fh.p1, fh.p2); if (!(gh > s) || Math.abs(fh.p1.y - fh.p2.y) >= gh) return;
var hh = Ve(fh) / 2, ih = 0, jh = [];
[fh.p1, fh.p2, { x: (fh.p1.x + fh.p2.x) / 2, y: (fh.p1.y + fh.p2.y) / 2, z: (fh.p1.z + fh.p2.z) / 2 }].forEach(function (kh) {
dh.forEach(function (lh) {
if (!(kh.x >= Math.min(lh.x0, lh.x1) - s && kh.x <= Math.max(lh.x0, lh.x1) + s && kh.z >= Math.min(lh.z0, lh.z1) - s && kh.z <= Math.max(lh.z0, lh.z1) + s)) return;
if (!ch && kh.y + hh <= k(lh.topo, 0) - k(lh.espessura, 0) + s) return;
var mh = k(lh.topo, 0) - (kh.y - hh); if (mh > s && jh.indexOf(String(lh.id)) < 0) jh.push(String(lh.id)); ih = Math.max(ih, mh);
});
});
if (ih > s) eh.push({ id: String(fh.id), cm: o(ih * 100), lajes: jh });
});
return eh;
}
function Ve(bh) { var ch = b("BimInstGeo", "./biminstgeo.js"); try { var dh = ch && ch.cotasTubo ? ch.cotasTubo(bh.material, bh.dn) : null; if (dh && dh.de > 0) return dh.de / 1000; } catch (eh) {} return k(bh.dn, 0) / 1000; }
function We() {
if (mb.decisoes.some(function (dh) { return dh.id === "amb.desvio_atras"; })) return;
var bh = X(ib, "folga"), ch = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (dh) { return dh.sistema === "agua_fria" && String(dh.id).indexOf(sb + "-") !== 0 && J(dh.p1, dh.p2) <= s; });
Lb.some(function (dh) {
if (dh.op !== "trecho" || dh.sistema !== "agua_fria" || dh.amb !== sb || Math.abs(dh.p1.y - dh.p2.y) > s) return false;
var eh = ch.filter(function (gh) { var hh = Math.min(gh.p1.y, gh.p2.y), ih = Math.max(gh.p1.y, gh.p2.y); if (dh.p1.y < hh - kb.ACESSORIO_PADRAO || dh.p1.y > ih + kb.ACESSORIO_PADRAO) return false; var jh = Ma(gh.p1, dh.p1, dh.p2) - Ve(gh) / 2 - Ve(dh) / 2; return jh >= bh - s && jh < bh + 0.02; })[0];
if (!eh) return false;
var fh = Ob.filter(function (gh) { return Ma(dh.p1, gh.p1, gh.p2) <= k(gh.espessura, 0) / 2 + s && Ma(eh.p1, gh.p1, gh.p2) <= k(gh.espessura, 0) / 2 + s; })[0];
if (!fh) return false;
pb("amb.desvio_atras", "O ramal " + dh.id + " passa mais fundo na parede " + (fh.id || "") + " no cruzamento com " + eh.id + ", a " + W(bh) + " cm dele entre geratrizes (folga entre tubos, critério de projeto), com o cobrimento até a outra face (o traçado contorna o tubo que já está na parede).");
return true;
});
}
function Xe() {
var bh = Math.min(X(ib, "folga"), k(lb._int.FOLGA_CRUZA, X(ib, "folga"))), ch = X(ib, "cobrimento"), dh = X(ib, "margemNo");
var eh = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (Dh) { return Dh.sistema === "agua_fria" && String(Dh.id).indexOf(sb + "-") !== 0 && J(Dh.p1, Dh.p2) <= s; });
if (!eh.length) return;
var fh = {}; Lb.forEach(function (Dh) { if (Dh.op === "acessorio" && Dh.trecho != null) fh[String(Dh.trecho)] = 1; });
for (var gh = 0; gh < Lb.length; gh++) {
var hh = Lb[gh];
if (hh.op !== "trecho" || hh.sistema !== "agua_fria" || hh.amb !== sb || fh[String(hh.id)] || Math.abs(hh.p1.y - hh.p2.y) > s) continue;
var ih = J(hh.p1, hh.p2); if (!(ih > s)) continue;
var jh = { x: (hh.p2.x - hh.p1.x) / ih, z: (hh.p2.z - hh.p1.z) / ih }, kh = { x: -jh.z, z: jh.x };
var lh = eh.filter(function (Dh) {
if ([hh.p1, hh.p2].some(function (Gh) { return J(Gh, Dh.p1) <= kb.TOL; })) return false;
var Eh = (Dh.p1.x - hh.p1.x) * jh.x + (Dh.p1.z - hh.p1.z) * jh.z; if (Eh <= dh || Eh >= ih - dh) return false;
var Fh = lb._int.segSeg3(hh.p1, hh.p2, Dh.p1, Dh.p2) - Ve(Dh) / 2 - Ve(hh) / 2;
return Fh < bh - s;
})[0];
if (!lh) continue;
var mh = (lh.p1.x - hh.p1.x) * jh.x + (lh.p1.z - hh.p1.z) * jh.z, nh = (lh.p1.x - hh.p1.x) * kh.x + (lh.p1.z - hh.p1.z) * kh.z;
var oh = Ve(lh) / 2 + Ve(hh) / 2 + bh, ph = o(oh - Math.abs(nh)), qh = nh >= 0 ? -1 : 1;
var rh = Ob.filter(function (Dh) { return Ma(hh.p1, Dh.p1, Dh.p2) <= k(Dh.espessura, 0) / 2 + s && Ma(hh.p2, Dh.p1, Dh.p2) <= k(Dh.espessura, 0) / 2 + s; })[0];
if (!rh) continue;
var sh = { x: hh.p1.x + kh.x * qh * ph, z: hh.p1.z + kh.z * qh * ph };
if (Ma(sh, rh.p1, rh.p2) + Ve(hh) / 2 + ch > k(rh.espessura, 0) / 2 + s) { ob("o ramal " + hh.id + " cruza " + lh.id + " a menos da folga e não cabe mais fundo na parede " + (rh.id || "") + ": ajuste à mão", [hh.id, lh.id], { tipo: "ajustar", ids: [hh.id, lh.id] }); continue; }
var th = mh - oh - ph, uh = mh + oh + ph;
if (!(ph > s)) continue;
if (th <= dh || uh >= ih - dh) continue;
var vh = function (Dh, Eh) { return { x: o(hh.p1.x + jh.x * Dh + kh.x * qh * Eh), y: hh.p1.y, z: o(hh.p1.z + jh.z * Dh + kh.z * qh * Eh) }; };
var wh = vh(th, 0), xh = vh(th + ph, ph), yh = vh(uh - ph, ph), zh = vh(uh, 0), Ah = hh.p2;
var Bh = m(hh); delete Bh.continua;
var Ch = [[hh.p1, wh, ""], [wh, xh, "-d1"], [xh, yh, "-d"], [yh, zh, "-d2"], [zh, Ah, "-dc"]].map(function (Dh) { var Eh = m(Bh); Eh.id = hh.id + Dh[2]; Eh.p1 = { x: Dh[0].x, y: Dh[0].y, z: Dh[0].z }; Eh.p2 = { x: Dh[1].x, y: Dh[1].y, z: Dh[1].z }; return Eh; });
if (hh.continua === "p1") Ch[0].continua = "p1"; else if (hh.continua === "p2") Ch[Ch.length - 1].continua = "p2"; else if (hh.continua === "ambos") { Ch[0].continua = "p1"; Ch[Ch.length - 1].continua = "p2"; }
Lb.splice.apply(Lb, [gh, 1].concat(Ch)); gh += Ch.length - 1;
pb("amb.desvio_atras", "O ramal " + hh.id + " passa " + W(ph) + " cm mais fundo na parede " + (rh.id || "") + " no cruzamento com " + lh.id + " (quatro curvas de 45°: duas para entrar, duas para voltar), para ficar a " + W(bh) + " cm dele entre geratrizes (folga entre tubos, critério de projeto), com o cobrimento até a outra face.");
}
}
function Ye(bh, ch) {
var dh = []; (function qh(rh) { j(rh).forEach(function (sh) { if (!sh) return; if (sh.op === "lote") qh(sh.ops); else if (sh.op === "trecho" && sh.sistema === "agua_fria" && sh.p1 && sh.p2) dh.push(sh); }); })(bh);
var eh = ch, fh = dh.length + 1;
function gh(qh, rh) { return J(qh, rh) <= s && Math.abs(k(qh.y, 0) - k(rh.y, 0)) <= X(ib, "margemNo"); }
var hh = null, ih = ch.y;
for (var jh = 0; jh < fh; jh++) {
var kh = dh.filter(function (qh) { return [qh.p1, qh.p2].some(function (rh) { return gh(rh, { x: eh.x, y: ih, z: eh.z }); }) && J(qh.p1, qh.p2) <= s; })[0];
if (!kh) break;
var lh = gh(kh.p1, { x: eh.x, y: ih, z: eh.z }) ? kh.p1 : kh.p2, mh = lh === kh.p1 ? kh.p2 : kh.p1;
if (!(k(mh.y, 0) < k(lh.y, 0))) break;
ih = k(mh.y, 0); hh = mh; dh.splice(dh.indexOf(kh), 1);
}
if (!hh) return null;
var nh = dh.filter(function (qh) { return J(qh.p1, qh.p2) > s && J(qh.p1, qh.p2) <= X(ib, "embutir") * 2 + s && [qh.p1, qh.p2].some(function (rh) { return gh(rh, hh); }); })[0];
if (!nh) return null;
var oh = gh(nh.p1, hh) ? nh.p2 : nh.p1;
var ph = dh.filter(function (qh) { return qh !== nh && [qh.p1, qh.p2].some(function (rh) { return gh(rh, oh); }); })[0];
if (!ph) return null;
return { x: o(oh.x), z: o(oh.z) };
}
function Ze(bh, ch) {
var dh = j(bh).filter(function (kh) { return kh.op === "trecho" && kh.sistema === "agua_fria" && kh.p1 && kh.p2; }), eh = X(ib, "margemNo");
function fh(kh, lh) { return J(kh, lh) <= s && Math.abs(k(kh.y, 0) - k(lh.y, 0)) <= eh; }
var gh = dh.filter(function (kh) { return J(kh.p1, kh.p2) <= s && (fh(kh.p1, ch) || fh(kh.p2, ch)); })[0]; if (!gh) return null;
var hh = fh(gh.p1, ch) ? gh.p2 : gh.p1, ih = dh.filter(function (kh) { return J(kh.p1, kh.p2) > s && J(kh.p1, kh.p2) <= X(ib, "embutir") * 2 + s && (fh(kh.p1, hh) || fh(kh.p2, hh)); });
if (ih.length !== 1 || dh.some(function (kh) { return kh !== gh && kh !== ih[0] && (fh(kh.p1, hh) || fh(kh.p2, hh)); })) return null;
var jh = fh(ih[0].p1, hh) ? ih[0].p2 : ih[0].p1;
return dh.some(function (kh) { return kh !== ih[0] && (fh(kh.p1, jh) || fh(kh.p2, jh)); }) ? { x: o(jh.x), z: o(jh.z) } : null;
}
function _e(bh) { return !bh || !bh.opcoes.length ? 2 : (Oe(bh.opcoes[0].ops) ? 1 : 0); }
var $e = Lb.filter(Pc)[0] || null;
if (rc && $e) rc._op = $e;
var af = Xb.filter(function (bh) { return bh.aparelho === "pia_cozinha"; }), bf = [], cf = {};
if (af.length) {
var od = null; af.forEach(function (bh) { bh.conectores.forEach(function (ch) { if (ch.sistema === "esgoto" && !od) od = ch; }); });
var df = {}; Da(Hb).forEach(function (bh) { if (bh && bh.op === "familia" && bh.id != null && bh.amb != null) df[String(bh.id)] = String(bh.amb); });
if (od) R(Ib).filter(function (bh) { return bh.tipo === "caixa_gordura" && J(bh.f, od) <= X(ib, "raioCaixaGordura") && !(df[String(bh.id)] && df[String(bh.id)] !== String(sb)); })
.sort(function (bh, ch) { return J(bh.f, od) - J(ch.f, od); }).slice(0, 1).forEach(function (bh) {
var ch = h(), dh = ch ? ch.dentro(Ib, bh.f, { parametros: ib }) : { dentro: false };
if (dh.dentro) {
var eh = c().volumesFamilias({ familias: [bh.f] }, gb)[0], fh = eh ? Math.max(eh.hl, eh.hw) : 0.15;
var gh = cd(Ib, bh.id); Object.keys(bd).forEach(function (uh) { gh.push({ x: bd[uh].x, z: bd[uh].z, r: k(kb.PECAS.caixa_inspecao.r, 0) }); });
var hh = ch.posicaoExterna(Ib, od, { raio: fh, afast: Math.max(fh + 0.1, k(ib.afastamentoCaixaGordura, ch.GEO_IMP.afastamentoCaixaGordura)), parametros: ib, evitar: gh });
if (!hh) { nb("amb.caixa_gordura.dentro", "a caixa de gordura " + bh.id + " está dentro de ambiente (" + dh.motivo + ") e não achei lugar do lado de fora da parede da cozinha: mova-a", [bh.id], { tipo: "ajustar", ids: [bh.id] }); return; }
var ih = m(bh.f); ih.x = hh.x; ih.z = hh.z;
var jh = null;
[0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach(function (uh) { ih.rotY = uh; var vh = jb._int.conectores(gb, ih).filter(function (wh) { return wh.sistema === "esgoto" && wh.cid === "entrada"; })[0]; if (vh && (!jh || J(vh, hh.pe) < jh.d - s)) jh = { rt: uh, d: J(vh, hh.pe) }; });
ih.rotY = o(jh ? jh.rt : k(bh.f.rotY, 0));
Lb.push({ op: "mover", id: bh.id, cx: hh.x, cz: hh.z, amb: sb, ambParte: "reaproveitada" });
if (Math.abs(ih.rotY - k(bh.f.rotY, 0)) > s) Lb.push({ op: "instancia", id: bh.id, rotY: ih.rotY, amb: sb, ambParte: "reaproveitada" });
Nb.familias = j(Nb.familias).filter(function (uh) { return String(uh.id) !== String(bh.id); });
ob("caixa de gordura " + bh.id + " estava DENTRO de ambiente (" + dh.motivo + "): movida para fora da parede da cozinha, " + hh.motivo + ", com a entrada virada para a pia e a saída do lado oposto (padrão; NBR 8160 5.1.5)", [bh.id], { tipo: "ajustar", ids: [bh.id], texto: "Mover para fora" });
bh.f = ih;
} else {
var kh = jb._int.conectores(gb, bh.f).filter(function (uh) { return uh.sistema === "esgoto"; }), lh = kh.filter(function (uh) { return uh.cid === "entrada"; })[0];
var mh = c().volumesFamilias({ familias: [bh.f] }, gb)[0], nh = mh ? Math.max(mh.hl, mh.hw) : kh.reduce(function (uh, vh) { return Math.max(uh, J(vh, bh.f)); }, 0.15) + 0.05;
var oh = j(Ib.instalacoes && Ib.instalacoes.trechos).some(function (uh) { return uh.amb == null && uh.sistema === "esgoto" && kh.some(function (vh) { return [uh.p1, uh.p2].some(function (wh) { return J(wh, vh) <= 0.05 && Math.abs(wh.y - vh.y) <= 0.05; }); }); });
if (lh && !oh && J(bh.f, od) >= nh + 0.25) {
var ph = m(bh.f), qh = null;
[1, 2, 3].forEach(function (uh) { ph.rotY = k(bh.f.rotY, 0) + uh * Math.PI / 2; var vh = jb._int.conectores(gb, ph).filter(function (xh) { return xh.sistema === "esgoto" && xh.cid === "entrada"; })[0], wh = vh ? J(vh, od) : Infinity; if (wh < (qh ? qh.d : J(lh, od)) - 0.05) qh = { d: wh, rt: ph.rotY }; });
if (qh) {
ph.rotY = o(Math.atan2(Math.sin(qh.rt), Math.cos(qh.rt)));
Lb.push({ op: "instancia", id: bh.id, rotY: ph.rotY, amb: sb, ambParte: "reaproveitada" });
ob("caixa de gordura " + bh.id + " estava de lado para a pia: girada no lugar, com a entrada virada para a pia e a saída do lado oposto (Ctrl+Z desfaz)", [bh.id]);
bh.f = ph;
}
}
}
var rh = jb._int.conectores(gb, bh.f).filter(function (uh) { return uh.sistema === "esgoto"; });
var sh = rh.filter(function (uh) { return uh.cid === "entrada"; })[0] || rh.slice().sort(function (uh, vh) { return J(uh, od) - J(vh, od); })[0];
if (!sh) { ob("a caixa de gordura " + bh.id + " não tem ponto de entrada de esgoto na família: a pia não liga nela", [bh.id], { tipo: "ajustar", ids: [bh.id] }); return; }
var th = j(Ib.instalacoes && Ib.instalacoes.trechos).some(function (uh) { return uh.amb == null && uh.kit == null && uh.rede == null && uh.sistema === "esgoto" && rh.some(function (vh) { return [uh.p1, uh.p2].some(function (wh) { return J(wh, vh) <= 0.05 && Math.abs(wh.y - vh.y) <= 0.05; }); }); });
bf.push({ id: bh.id, grupo: "1", cotaLivre: !th, conectores: [{ id: "entrada", sistema: "esgoto", dn: sh.dn, x: sh.x, y: sh.y, z: sh.z }] });
cf[bh.id] = { f: bh.f, entrada: sh, cs: rh };
pb("amb.caixa_gordura", "A pia liga na caixa de gordura " + bh.id + " que já está no modelo" + (mc && !jb._int.ambienteDe({ ambientes: [{ calc: { contorno: mc } }] }, bh.f) ? " (fora do cômodo, como deve ser)" : "") + ".");
});
}
if (af.length && !bf.length && h() && !(ib.areaTecnica)) {
var ef = null; af.forEach(function (bh) { bh.conectores.forEach(function (ch) { if (ch.sistema === "esgoto" && !ef) ef = ch; }); });
var ff = []; af.forEach(function (bh) { bh.conectores.forEach(function (ch) { if (ch.sistema === "esgoto") ff.push(ch); }); });
ef = f(ff, ef, ib);
var gf = ef ? h().posicaoExterna(Ib, ef, { raio: 0.15, afast: k(ib.afastamentoCaixaGordura, h().GEO_IMP.afastamentoCaixaGordura), parametros: ib }) : null;
if (gf) { Ke.areaTecnica = { x: gf.x, z: gf.z, auto: true }; pb("amb.caixa_gordura", "Caixa de gordura proposta do lado de fora da parede da cozinha, " + gf.motivo + "."); }
} else if (af.length && !bf.length && ib.areaTecnica && isFinite(k(ib.areaTecnica.x, NaN)) && isFinite(k(ib.areaTecnica.z, NaN))) {
Ke.areaTecnica = { x: k(ib.areaTecnica.x, 0), z: k(ib.areaTecnica.z, 0) }; pb("amb.caixa_gordura", "Caixa de gordura no ponto indicado pelo projetista (parametros.areaTecnica).");
}
var hf = null, jf = false;
var kf = 0;
if (ib._reservaEncaixe && k(Ke.reservaVentilacao, 0) > 0) kf = Ke.reservaVentilacao;
if (!Vb && Sc.ventilacao && Sc.esgoto && Ke.reservaVentilacao == null) {
var lf = 0; Xb.forEach(function (bh) { var ch = Kb.uhc(bh.aparelho, "ventilação"); lf += ch == null ? 0 : ch; });
if (mb.caixaSifonada && mb.caixaSifonada.uhc) lf = Math.max(lf, mb.caixaSifonada.uhc);
var mf = Kb.dnVentRamal(Zb ? 1 : 0, lf, "ventilação: ramal " + (Zb ? "com" : "sem") + " bacia (Tabela 8)");
if (mf != null) { kf = o(2 * K(Za("ventilacao", mf)) + X(ib, "folga") + X(ib, "cobrimento")); Ke.reservaVentilacao = kf; }
}
try { mb.caimento = Te(); } catch (bh) { mb.caimento = null; ob("Não consegui conferir o caimento deste cômodo antes do traçado (" + (bh && bh.message ? bh.message : bh) + ").", rb, null); }
if (ib.soCaimento) return mb;
function nf(bh) {
var ch = null, dh = Infinity; Ob.forEach(function (lh) { var mh = Ma(Zc, lh.p1, lh.p2); if (mh < dh) { dh = mh; ch = lh; } }); if (!ch) return null;
var eh = J(ch.p1, ch.p2); if (!(eh > 0)) return null;
var fh = -(ch.p2.z - ch.p1.z) / eh, gh = (ch.p2.x - ch.p1.x) / eh, hh = (Zc.x - ch.p1.x) * fh + (Zc.z - ch.p1.z) * gh; if (hh < 0) { fh = -fh; gh = -gh; hh = -hh; }
if (!(hh > k(ch.espessura, 0) / 2)) return null;
if (typeof bh === "function") { bh = bh(ch, fh, gh, hh); if (!(bh > 0)) return null; }
var ih = { x: o(Zc.x + fh * bh), y: Zc.y, z: o(Zc.z + gh * bh) };
if (Ob.some(function (lh) { return Ma(ih, lh.p1, lh.p2) < k(lh.espessura, 0) / 2 + dh - k(ch.espessura, 0) / 2 - s; })) return null;
var jh = h() && h().lote ? h().lote(Ib) : null;
if (jh && !jb._int.ambienteDe({ ambientes: [{ calc: { contorno: jh.contorno } }] }, ih)) return null;
var kh = m(Sc); kh.esgoto = m(Sc.esgoto); kh.esgoto.conector = m(Sc.esgoto.conector);
kh.esgoto.conector.x = ih.x; kh.esgoto.conector.z = ih.z; kh.esgoto.entradaMax = ed(ih, tb);
return { destinos: kh, espera: ih, anda: bh };
}
var pf = null;
if (Sc.esgoto || Sc.agua_fria) {
hf = Ne(rc, Sc);
if (!(hf && hf.opcoes && hf.opcoes.length) && Nb.familias.some(function (bh) { return bh.famId === "descida-vizinho"; })) { Nb.familias = Nb.familias.filter(function (bh) { return bh.famId !== "descida-vizinho"; }); hf = Ne(rc, Sc); }
if (kf && !(hf && hf.opcoes && hf.opcoes.length)) { delete Ke.reservaVentilacao; kf = 0; hf = Ne(rc, Sc); }
(function () {
var bh = Sc.esgoto; if (!rc || !bh || !(hf && hf.opcoes && hf.opcoes.length)) return;
var ch = bh.conector || bh; if (!isFinite(k(ch.x, NaN))) return;
function dh(lh, mh) { return Ua(lh, mh, ch, rc); }
var eh = function (lh) { return qc.filter(function (mh) { if (mh.peca !== "ralo_seco" || !nc[mh.id]) return false; var nh = J(mh, ch), oh = dh(lh.opcoes[0].ops, mh); return oh > 2 * nh && oh - nh > 1.5; }); };
var fh = eh(hf); if (!fh.length) return;
var gh = fh.map(function (lh) { return dh(hf.opcoes[0].ops, lh); });
var hh = qc.slice();
qc = qc.map(function (lh) { if (fh.indexOf(lh) < 0) return lh; var mh = {}; Object.keys(lh).forEach(function (nh) { mh[nh] = lh[nh]; }); mh.peca = "ralo_sifonado"; mh.dn = kb.PECAS.ralo_sifonado.dn; return mh; });
var ih = Ne(rc, Sc);
var jh = !!(ih && ih.opcoes && ih.opcoes.length);
if (!jh && Zc && !Zc.lateral && Vb && String(bh.id) === sb + "-esp-es") [0.35, 0.7].some(function (lh) {
var mh = nf(lh); if (!mh) return false;
var nh = Ne(rc, mh.destinos); if (!(nh && nh.opcoes && nh.opcoes.length)) return false;
ih = nh; jh = true; Sc = mh.destinos; Zc = mh.espera;
pb("amb.espera_alem_do_ramal", "A saída do esgoto andou " + r(lh) + " m para fora: a caixa sifonada e o ralo do box entram no tronco, cada um na sua junção de 45°.");
return true;
});
pf = { antes: hh, depois: qc, ids: fh.map(function (lh) { return String(lh.id); }) };
var kh = hf.opcoes[0].custo; if (jh) hf = ih; else qc = hh;
fh.forEach(function (lh, mh) {
var nh = Wb.filter(function (ph) { return ph.op === "peca" && String(ph.id) === String(lh.id); })[0]; if (!nh) return;
var oh = {}; Object.keys(nh).forEach(function (ph) { oh[ph] = nh[ph]; }); oh.peca = "ralo_sifonado"; oh.dn = kb.PECAS.ralo_sifonado.dn; Lb.push(oh);
ob("ralo seco do box " + lh.id + " trocado por RALO SIFONADO: evita o caminho de " + r(gh[mh]) + " m até a caixa sifonada e de volta ao destino (a " + r(J(lh, ch)) + " m) — o ralo sifonado tem fecho hídrico próprio (NBR 8160) e entra direto no ramal", [lh.id], null);
});
pb("amb.ralo_sifonado", "Ralo " + fh.map(function (lh) { return lh.id; }).join(", ") + " vira RALO SIFONADO e vai direto ao ramal (o esgoto ia até a caixa sifonada e voltava: " + fh.map(function (lh, mh) { return r(gh[mh]) + " m contra " + r(J(lh, ch)) + " m em linha reta"; }).join("; ") + ")" + (jh ? "; custo do traçado " + r(ih.opcoes[0].custo) + " contra " + r(kh) + " m equivalentes." : "."));
})();
var qf = [];
if (kf && hf && hf.opcoes && hf.opcoes.length) hf.opcoes = hf.opcoes.filter(function (bh) { var ch = Ue(bh.ops, true); if (ch.length && !qf.length) qf = ch; return !ch.length; });
if (kf && hf && hf.opcoes && !hf.opcoes.length && qf.length) {
delete Ke.reservaVentilacao; kf = 0; hf = Ne(rc, Sc);
ob("rebaixo raso: o esgoto descido para a ventilação passar por cima do ramal da bacia entraria na laje (" + qf.map(function (bh) { return bh.id + " " + W(bh.cm / 100) + " cm"; }).join(", ") + ") — ficou o traçado sem a faixa da ventilação; aumente o rebaixo da laje do banheiro ou leve a ventilação pela parede", qf.map(function (bh) { return bh.id; }), { tipo: "ajustar", ids: qf.map(function (bh) { return bh.id; }) });
}
if (!Vb && hf && hf.opcoes && hf.opcoes.length) (function () {
var bh = Ue(hf.opcoes[0].ops); if (!bh.length) return;
var ch = -Infinity; j(Mb.lajes).forEach(function (jh) { if (bh.some(function (kh) { return kh.lajes.indexOf(String(jh.id)) >= 0; })) ch = Math.max(ch, k(jh.topo, 0)); });
var dh = Ke.alturaEnchimento, eh = Ke.reservaVentilacao; Ke.alturaEnchimento = Math.max(kb.TOL, o(tb - ch));
var fh = Ne(rc, Sc), gh = function (jh) { return !!(jh && jh.opcoes && jh.opcoes.length && !Ue(jh.opcoes[0].ops).length); };
if (!gh(fh) && eh != null) { delete Ke.reservaVentilacao; fh = Ne(rc, Sc); }
if (gh(fh)) {
var hh = fh.opcoes[0].estrategia === "forro"; hf = fh; if (Ke.reservaVentilacao == null) kf = 0;
pb("amb.laje", "A laje " + bh[0].lajes[0] + " está " + r(tb - ch) + " m abaixo do piso: o esgoto " + (hh ? "não cabe com caimento em cima dela e passa por baixo, no forro do andar de baixo." : "foi traçado dentro dessa altura."));
return;
}
if (dh == null) delete Ke.alturaEnchimento; else Ke.alturaEnchimento = dh; if (eh != null) Ke.reservaVentilacao = eh;
var ih = bh.reduce(function (jh, kh) { return kh.cm > jh.cm ? kh : jh; }, bh[0]);
nb("amb.laje", "o esgoto entra " + W(ih.cm / 100) + " cm na laje " + ih.lajes[0] + " (o rebaixo é de " + W(tb - ch) + " cm) e não achei caminho por baixo dela: aumente o rebaixo, aproxime o tubo de queda ou libere o forro do andar de baixo", bh.map(function (jh) { return jh.id; }).concat(ih.lajes));
})();
if (hf && hf.opcoes && hf.opcoes.length) {
var rf = [], sf = Qe(hf.opcoes[0].ops);
qb.fams.forEach(function (bh) {
if (Yb[bh.id] !== "chuveiro" || !$b[bh.id]) return;
var ch = Wb.filter(function (lh) { return lh.op === "trecho" && String(lh.kit) === String(bh.id) && /-ch-espera$/.test(l(lh.id)); })[0];
if (!ch) return;
var dh = l(ch.id).replace(/-espera$/, "-");
var eh = ch.continua === "p2" ? "p2" : "p1", fh = eh === "p1" ? ch.p2 : ch.p1, gh = ch[eh];
if (!sf.some(function (lh) { return String(lh[1]).indexOf(dh) === 0; }) && !Se(hf.opcoes[0].ops, fh)) return;
var hh = { x: o(2 * fh.x - gh.x), y: gh.y, z: o(2 * fh.z - gh.z) };
var ih = Xb.filter(function (lh) { return String(lh.id) === String(bh.id); })[0], jh = ih ? ih.conectores.filter(function (lh) { return lh.sistema === "agua_fria"; })[0] : null;
if (!jh) return;
var kh = { x: jh.x, z: jh.z };
jh.x = hh.x; jh.z = hh.z;
rf.push({ f: bh, opE: ch, aberta: eh, E1: hh, cAF: jh, guarda: kh, pe: fh });
});
if (rf.length) {
var tf = Ne(rc, Sc);
if (tf && tf.opcoes && tf.opcoes.length && !Qe(tf.opcoes[0].ops).length && !rf.some(function (bh) { return Se(tf.opcoes[0].ops, bh.pe); })) {
hf = tf;
rf.forEach(function (bh) {
var ch = m(bh.opE); ch[bh.aberta] = { x: bh.E1.x, y: bh.E1.y, z: bh.E1.z }; delete ch.amb; delete ch.ambParte; ch.kitVirado = true; ch.esperaEra = bh.opE.esperaEra || bh.guarda;
Lb.push(ch); $b[bh.f.id] = bh.E1;
pb("amb.espera_chuveiro", "A espera do kit do chuveiro " + bh.f.id + " virou para o lado de onde vem a água: o ramal chega ao registro pela parede sem atravessar a subida dele.");
});
} else rf.forEach(function (bh) { bh.cAF.x = bh.guarda.x; bh.cAF.z = bh.guarda.z; });
}
}
mb.reservaEncaixe = ib._reservaEncaixe ? kf : 0;
if (kf && ib._reservaEncaixe) ob("o esgoto do ambiente desceu " + W(kf) + " cm no enchimento para o tê do ramal + o joelho da ventilação encaixarem: a rede e a caixa de inspeção ficam mais fundas. Levar a subida da ventilação para outra parede pode evitar", rb, { tipo: "ajustar", ids: rb });
if (kf && ib._reservaEncaixe) pb("amb.ventilacao.encaixe_ramal", "O esgoto do ambiente corre " + W(kf) + " cm abaixo do topo do enchimento para o tê do ramal + o joelho da ventilação encaixarem (as peças medidas), com a mesma declividade; o corpo da caixa sifonada desce com o prolongador até a cota do tubo.");
else if (kf) pb("amb.reserva_ventilacao", "Andar com rebaixo: o esgoto do ambiente corre " + W(kf) + " cm mais baixo no enchimento (o diâmetro do ramal de ventilação + a folga entre tubos + o cobrimento), para a ventilação passar POR CIMA do ramal da bacia, sempre subindo, sem atravessá-lo.");
if (zd && _e(hf) > 0) {
var uf = m(Sc); uf.agua_fria = yd(zd);
var vf = Ne(rc, uf);
if (_e(vf) < _e(hf)) { hf = vf; Sc = uf; Gd = zd; pb("amb.agua", "Espera afastada da referência, em (" + r(zd.x) + "; " + r(zd.z) + "), para o registro caber antes do 1º ponto (ao lado dela o ramal cruzava o próprio tronco)."); }
}
if (hf && hf.opcoes && hf.opcoes.length && Gd && Sc.agua_fria && !Dd) {
var wf = Ye(hf.opcoes[0].ops, Gd);
if (wf) {
var xf = m(Sc), yf = { x: wf.x, y: Gd.y, z: wf.z }; xf.agua_fria = yd(yf);
var zf = Ne(rc, xf);
if (zf && zf.opcoes && zf.opcoes.length && _e(zf) <= _e(hf) && !Ye(zf.opcoes[0].ops, yf)) { hf = zf; Sc = xf; Gd = yf; pb("amb.agua_plano", "A espera do ambiente desceu para o plano embutido do ramal (" + r(yf.x) + "; " + r(yf.z) + "): sem o toco de desvio de plano entre a espera e o ramal."); }
}
}
if (Zc && Sc.esgoto && String(Sc.esgoto.id) === sb + "-esp-es" && hf && hf.opcoes && hf.opcoes.length) (function () {
var bh = nf(function (gh, hh, ih, jh) {
var kh = 0; j(hf.opcoes[0].ops).forEach(function (lh) {
if (!lh || lh.op !== "trecho" || lh.sistema !== "esgoto" || !lh.p1 || !lh.p2 || J(lh.p1, lh.p2) < 0.05) return;
var mh = (lh.p1.x - gh.p1.x) * hh + (lh.p1.z - gh.p1.z) * ih, nh = (lh.p2.x - gh.p1.x) * hh + (lh.p2.z - gh.p1.z) * ih;
if (mh > k(gh.espessura, 0) / 2 && mh - nh > 0.05) kh = Math.max(kh, mh);
});
return kh ? o(kh + X(ib, "saidaAlemDoRamal") - jh) : 0;
}); if (!bh) return;
var ch = bh.anda, dh = bh.espera, eh = bh.destinos;
var fh = Ne(rc, eh);
if (fh && fh.opcoes && fh.opcoes.length && fh.opcoes[0].custo < hf.opcoes[0].custo - s && j(fh.opcoes[0].pendencias).length <= j(hf.opcoes[0].pendencias).length) {
hf = fh; Sc = eh; Zc = dh;
pb("amb.espera_alem_do_ramal", "A saída do esgoto andou " + r(ch) + " m para fora: o ramal que corre por fora da parede entra nela reto, por uma junção de 45°, sem voltar em S.");
}
})();
function subirReto(bh) {
if (!hf || !hf.opcoes) return;
var ch = [], dh = !hf.opcoes.length, eh = null;
if (dh) Xb.forEach(function (hh) { if (hh.aparelho !== "chuveiro") j(hh.conectores).forEach(function (ih) { if (ih.sistema === "agua_fria" && ih.parede && ih.y > tb + 0.4 && (eh == null || ih.y < eh)) eh = ih.y; }); });
qb.fams.forEach(function (hh) {
if (Yb[hh.id] !== "chuveiro" || !$b[hh.id]) return;
var ih = Wb.concat(Lb).filter(function (rh) { return rh.op === "trecho" && String(rh.kit) === String(hh.id) && /-ch-espera$/.test(l(rh.id)); }).pop(); if (!ih) return;
var jh = ih.continua === "p2" ? "p2" : "p1", kh = jh === "p1" ? ih.p2 : ih.p1, lh = ih[jh]; if (J(lh, kh) < 0.02 && !(bh && ih.kitVirado)) return;
var mh = dh && eh != null && eh < lh.y - 0.15 ? eh : null; if (!dh) hf.opcoes[0].ops.forEach(function (rh) {
if (!rh || rh.op !== "trecho" || rh.sistema !== "agua_fria" || !rh.p1 || !rh.p2 || J(rh.p1, rh.p2) > 0.005) return;
var sh = J(rh.p1, lh) <= kb.TOL && Math.abs(rh.p1.y - lh.y) <= kb.TOL ? rh.p2 : (J(rh.p2, lh) <= kb.TOL && Math.abs(rh.p2.y - lh.y) <= kb.TOL ? rh.p1 : null);
if (sh && sh.y < (bh && ih.kitVirado ? kh.y : lh.y) - 0.15) mh = sh.y;
});
if (mh == null) return;
var nh = Xb.filter(function (rh) { return String(rh.id) === String(hh.id); })[0], oh = nh ? nh.conectores.filter(function (rh) { return rh.sistema === "agua_fria"; })[0] : null; if (!oh) return;
var ph = m(ih); ph[jh] = { x: kh.x, y: o(mh), z: kh.z }; delete ph.amb; delete ph.ambParte; ph.kitVirado = true; ph.esperaEra = ih.esperaEra || { x: lh.x, z: lh.z };
var qh = Wb.concat(Lb).filter(function (rh) { return rh.op === "trecho" && String(rh.kit) === String(hh.id) && /-ch-sobe$/.test(l(rh.id)); }).pop();
ch.push({ f: hh, nv: ph, sobe: qh && !Lb.some(function (rh) { return rh.id === qh.id; }) ? qh : null, E1: ph[jh], cAF: oh, guarda: { x: oh.x, y: oh.y, z: oh.z } });
});
if (!ch.length) return;
ch.forEach(function (hh) { hh.cAF.x = hh.E1.x; hh.cAF.y = hh.E1.y; hh.cAF.z = hh.E1.z; Me[hh.nv.id] = hh.nv; });
var fh = Ne(rc, Sc), gh = fh && fh.opcoes && fh.opcoes.length && !Qe(fh.opcoes[0].ops).length && (dh || (_e(fh) <= _e(hf) && fh.opcoes[0].custo < hf.opcoes[0].custo - s));
if (!gh) { ch.forEach(function (hh) { hh.cAF.x = hh.guarda.x; hh.cAF.y = hh.guarda.y; hh.cAF.z = hh.guarda.z; delete Me[hh.nv.id]; }); return; }
hf = fh;
ch.forEach(function (hh) {
Lb = Lb.filter(function (kh) { return kh.id !== hh.nv.id; }); Lb.push(hh.nv); $b[hh.f.id] = hh.E1;
if (hh.sobe) { var ih = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (kh) { return String(kh.id) === String(hh.sobe.id); })[0], jh = m(hh.sobe); if (ih) { jh.p1 = m(ih.p1); jh.p2 = m(ih.p2); jh.kitVirado = true; Lb.push(jh); } }
pb("amb.espera_chuveiro", "O chuveiro " + hh.f.id + " sobe reto do ramal pelo registro, sem os dois joelhos da espera lateral.");
});
}
subirReto(false);
if (hf && hf.opcoes && hf.opcoes.length) (function () {
var bh = [], ch = b("HidEncaixe", "./hidencaixe.js"), dh = b("HidGeo", "./biminstgeo.js");
qb.fams.forEach(function (gh) {
if (Yb[gh.id] !== "chuveiro" || !$b[gh.id]) return;
var hh = Wb.concat(Lb).filter(function (zh) { return zh.op === "trecho" && String(zh.kit) === String(gh.id); }), ih = hh.filter(function (zh) { return /-ch-espera$/.test(l(zh.id)); }).pop(); if (!ih) return;
var jh = ih.continua === "p2" ? "p2" : "p1", kh = jh === "p1" ? ih.p2 : ih.p1, lh = ih[jh], mh = Ze(hf.opcoes[0].ops, lh); if (!mh) return;
var nh = mh.x - lh.x, oh = mh.z - lh.z, ph = lh.x - kh.x, qh = lh.z - kh.z, rh = J(lh, kh), sh = J(mh, lh);
if (!(rh > s) || Math.abs(nh * ph + oh * qh) > 0.02 * rh * sh) return;
var th = Xb.filter(function (zh) { return String(zh.id) === String(gh.id); })[0], uh = th ? th.conectores.filter(function (zh) { return zh.sistema === "agua_fria"; })[0] : null; if (!uh) return;
var vh = m(ih); vh[jh] = { x: o(kh.x + nh), y: lh.y, z: o(kh.z + oh) }; delete vh.amb; delete vh.ambParte; vh.kitVirado = true; vh.esperaEra = ih.esperaEra || { x: lh.x, z: lh.z };
var wh = hh.filter(function (zh) { return /-ch-sobe$/.test(l(zh.id)); }).pop(), xh = vh[jh], yh = null;
try { yh = ch && wh ? ch.deficits([vh, wh, { op: "trecho", id: "desce", sistema: "agua_fria", material: vh.material, dn: vh.dn, p1: { x: xh.x, y: xh.y + 1, z: xh.z }, p2: xh }], { BimInst: kb, HidGeo: dh }) : null; } catch (zh) { yh = null; }
if (!yh || yh[vh.id] > 0) return;
bh.push({ f: gh, nv: vh, E1: xh, cAF: uh, guarda: { x: uh.x, z: uh.z } });
});
if (!bh.length) return;
bh.forEach(function (gh) { gh.cAF.x = gh.E1.x; gh.cAF.z = gh.E1.z; Me[gh.nv.id] = gh.nv; });
var eh = Ne(rc, Sc), fh = eh && eh.opcoes && eh.opcoes.length && !Qe(eh.opcoes[0].ops).length && _e(eh) <= _e(hf) && !bh.some(function (gh) { return Ze(eh.opcoes[0].ops, gh.E1); });
if (!fh) { bh.forEach(function (gh) { gh.cAF.x = gh.guarda.x; gh.cAF.z = gh.guarda.z; delete Me[gh.nv.id]; }); return; }
hf = eh;
bh.forEach(function (gh) {
Lb = Lb.filter(function (hh) { return hh.id !== gh.nv.id; }); Lb.push(gh.nv); $b[gh.f.id] = gh.E1;
pb("amb.espera_chuveiro", "A espera do kit do chuveiro " + gh.f.id + " sai para trás, até o plano em que o ramal corre na parede: a descida nasce direto do ramal, sem toco para trocar de camada.");
});
})();
var Af = $e && hf && typeof Ic !== "undefined" && Ic && Ic.alternativas ? Ic.alternativas : [];
var Bf = mb.caixaSifonada && mb.caixaSifonada.limite != null ? mb.caixaSifonada.limite - X(ib, "margemVent") : null;
function alcance(bh, ch) {
if (!Zb || Bf == null || !bh || !bh.opcoes.length) return 0;
var dh = bh.opcoes[0].ops.filter(function (kh) { return kh.op === "trecho" && kh.sistema === "esgoto"; }), eh = Wa(dh);
var fh = eh.noEmPlanta(Zb, kb.TOL_CONECTOR, Zb.y), gh = eh.noSaidaEm(ch, kb.PECAS[ch.peca].captura, ch.y); if (fh == null || gh == null) return 1;
var hh = {}; eh.jusante(fh).forEach(function (kh) { hh[kh.e.a] = 1; hh[kh.e.b] = 1; });
var ih = 0, jh = false; eh.jusante(gh).some(function (kh) { if (hh[kh.e.a]) { jh = true; return true; } ih += kh.e.L; return false; });
return jh && ih <= Bf + s ? 0 : 1;
}
function custoCs(bh, ch) {
if (!bh || !bh.opcoes.length) return Infinity;
var dh = k((kb.PECAS[ch.peca] || {}).captura, 0) + 0.05, eh = 0;
bh.opcoes[0].ops.forEach(function (fh) {
if (fh.op !== "trecho" || fh.sistema !== "esgoto") return; var gh = J(fh.p1, ch) <= 0.01, hh = J(fh.p2, ch) <= 0.01; if (gh === hh) return;
var ih = J(fh.p1, fh.p2); if (ih > s && ih < dh) eh++;
});
return bh.opcoes[0].custo + (eh + voltasEs(bh, ch)) * 3;
}
function voltasEs(bh, ch) {
var dh = Sc.esgoto, eh = dh && (dh.conector || dh); if (!eh || !isFinite(k(eh.x, NaN))) return 0;
var fh = qc.filter(function (hh) { return hh.peca === "ralo_seco"; });
Xb.forEach(function (hh) { if (hh.aparelho === "lavatorio" || hh === sc) j(hh.conectores).forEach(function (ih) { if (ih.sistema === "esgoto") fh.push(ih); }); });
var gh = {}; Ua(bh.opcoes[0].ops, ch, eh, null, true, gh);
return (k(gh.giro, 0) > 140 ? 1 : 0) +
fh.filter(function (hh) { var ih = J(hh, eh), jh = Ua(bh.opcoes[0].ops, hh, eh, ch, true); return jh > 1.8 * ih && jh - ih > 1.3; }).length;
}
function medirCs(bh, ch, dh) {
if (!pf) return { R: Ne(bh, ch, dh), seco: false };
var eh = qc;
qc = pf.depois; var fh = Ne(bh, ch, dh), gh = custoCs(fh, bh), hh = alcance(fh, bh);
qc = pf.antes; var ih = Ne(bh, ch, dh), jh = custoCs(ih, bh), kh = alcance(ih, bh); qc = eh;
if (!ih || !ih.opcoes.length) return { R: fh, seco: false, custo: gh };
if (!fh || !fh.opcoes.length) return { R: ih, seco: true, custo: jh };
return kh < hh || (kh === hh && jh < gh - s) ? { R: ih, seco: true, custo: jh } : { R: fh, seco: false, custo: gh };
}
var Cf = j(ib._csFora); function jaFalhou(bh) { return Cf.some(function (ch) { return J(ch, bh) < kb.TOL; }); }
var Df = alcance(hf, rc) + (jaFalhou(rc) ? 9 : 0);
var Ef = ib._csMemo || null, Ff = (ib._csRef ? "tq" : "b") + "|" + (ib._tqLugar || 0), Gf = [];
if (Af.length && ib.rapido) Af = Af.slice(0, X(ib, "caixasRefeitas"));
else if (Af.length) {
if (!Ef || !Ef[Ff]) {
var Hf = hf.opcoes.length ? hf.opcoes[0].estrategia : (Vb ? "piso" : "forro");
Gf = Af.map(function (bh) {
var ch = m($e); ch.x = bh.x; ch.z = bh.z; var dh = kb.normPeca(ch); dh._op = ch; var eh = medirCs(dh, _c && _c(dh) || Sc, Hf), fh = eh.R;
return { x: bh.x, z: bh.z, dBacia: bh.dBacia, fora: fh && fh.opcoes.length ? alcance(fh, dh) : 2, custo: eh.custo != null ? eh.custo : custoCs(fh, dh) };
}).sort(function (bh, ch) { return bh.fora - ch.fora || bh.custo - ch.custo; });
if (Ef) Ef[Ff] = Gf;
Af = Gf.filter(function (bh) { return !jaFalhou(bh); }).slice(0, X(ib, "caixasRefeitas"));
} else { var If = Ef[Ff]; Af = If.filter(function (bh) { return Af.some(function (ch) { return J(bh, ch) < kb.TOL; }); }).concat(Af).filter(function (bh, ch, dh) { if (jaFalhou(bh)) return false; for (var eh = 0; eh < ch; eh++) if (J(dh[eh], bh) < kb.TOL) return false; return true; }).slice(0, X(ib, "caixasRefeitas")); }
}
var Jf = rc ? custoCs(hf, rc) : Infinity, Kf = false;
Af.forEach(function (bh) {
var ch = m($e); ch.x = bh.x; ch.z = bh.z; if (Jc) ch.y = Jc.em(Ib, bh, tb, ib).y;
var dh = kb.normPeca(ch); dh._op = ch;
var eh = _c && _c(dh) || Sc, fh = medirCs(dh, eh), gh = fh.R, hh = fh.custo != null ? fh.custo : custoCs(gh, dh), ih = alcance(gh, dh) + (jaFalhou(dh) ? 9 : 0);
if (gh && gh.opcoes.length && (!hf.opcoes.length || ih < Df || (ih === Df && hh < Jf - s))) {
Df = ih; Jf = hh; Kf = true;
if (pf) qc = fh.seco ? pf.antes : pf.depois;
hf = gh; rc = dh; $e.x = bh.x; $e.z = bh.z;
if (eh !== Sc) { Sc.esgoto = eh.esgoto; Zc = { x: eh.esgoto.conector.x, y: tb, z: eh.esgoto.conector.z }; }
mb.caixaSifonada.x = bh.x; mb.caixaSifonada.z = bh.z; mb.caixaSifonada.dBacia = bh.dBacia;
mb.decisoes.forEach(function (jh) { if (jh.id === "amb.caixa_sifonada") jh.texto = jh.texto.replace(/em \([^)]*\), [0-9,]+ m da saída/, "em (" + r(bh.x) + "; " + r(bh.z) + "), " + r(bh.dBacia) + " m da saída"); });
}
});
if ($e) mb.caixaSifonada.avaliadas = 1 + Af.length;
if (Kf) subirReto(true);
if (pf && qc === pf.antes) {
Lb = Lb.filter(function (bh) { return !(bh.op === "peca" && bh.peca === "ralo_sifonado" && pf.ids.indexOf(String(bh.id)) >= 0); });
mb.decisoes = mb.decisoes.filter(function (bh) { return bh.id !== "amb.ralo_sifonado"; });
mb.avisos = mb.avisos.filter(function (bh) { return !/trocado por RALO SIFONADO/.test(String(bh.texto || bh)); });
}
(function () {
var bh = Sc.esgoto; if (!rc || !bh || !(hf && hf.opcoes && hf.opcoes.length)) return;
var ch = bh.conector || bh; if (!isFinite(k(ch.x, NaN))) return;
function dh(nh, oh) { return qc.filter(function (ph) { if (ph.peca !== "ralo_seco" || !nc[ph.id]) return false; var qh = {}; Ua(nh.opcoes[0].ops, ph, ch, oh, false, qh); return k(qh.giroCx, 0) > 140; }); }
function eh(nh, oh) {
var ph = qc.filter(function (qh) { return qh.peca === "espera_maquina"; });
Xb.forEach(function (qh) { if (qh.aparelho === "lavatorio") j(qh.conectores).forEach(function (rh) { if (rh.sistema === "esgoto") ph.push(rh); }); });
return ph.some(function (qh) { var rh = { semToco: true }; Ua(nh.opcoes[0].ops, qh, ch, oh, true, rh); return k(rh.giroCx, 0) > 140; });
}
var fh = dh(hf, rc); if (fh.length !== 1) return;
var gh = fh[0], hh = Xb.filter(function (nh) { return nh.aparelho === "lavatorio"; }).map(function (nh) { return String(nh.id); }), ih = qc.filter(function (nh) { return nh.peca === "espera_maquina"; }).map(function (nh) { return String(nh.id); });
var jh = [hh.map(function (nh) { return [nh]; }), ih.map(function (nh) { return [nh]; }), hh.length === 1 && ih.length === 1 ? [[hh[0], ih[0]]] : []];
var kh = [{ cx: rc, k: null }], lh = alcance(hf, rc), mh = null;
Af.forEach(function (nh) { if (J(nh, rc) <= s) return; var oh = m($e); oh.x = nh.x; oh.z = nh.z; if (Jc) oh.y = Jc.em(Ib, nh, tb, ib).y; var ph = kb.normPeca(oh); ph._op = oh; kh.push({ cx: ph, k: nh }); });
jh.forEach(function (nh) {
nh.forEach(function (oh) {
kh.forEach(function (ph) {
Ke.unirNaCaixa = [String(gh.id)].concat(oh);
var qh = Ne(ph.cx, Sc); delete Ke.unirNaCaixa;
if (!(qh && qh.opcoes && qh.opcoes.length) || dh(qh, ph.cx).length || eh(qh, ph.cx) || alcance(qh, ph.cx) > lh) return;
var rh = Re(qh.opcoes[0].ops);
if (!mh || rh < mh.nA || (rh === mh.nA && qh.opcoes[0].custo < mh.R.opcoes[0].custo - s)) mh = { R: qh, lg: ph, idV: oh, nA: rh };
});
});
});
if (!mh) return;
hf = mh.R; Ke.unirNaCaixa = [String(gh.id)].concat(mh.idV);
if (mh.lg.k) { rc = mh.lg.cx; $e.x = mh.lg.k.x; $e.z = mh.lg.k.z; mb.caixaSifonada.x = $e.x; mb.caixaSifonada.z = $e.z; mb.caixaSifonada.dBacia = mh.lg.k.dBacia; }
pb("amb.ralo_unido", "O ralo do box " + gh.id + " e " + mh.idV.join(" e ") + " chegam à caixa sifonada num ramal só, por junção de 45°: sozinho, o ralo dava a volta na caixa para entrar por trás.");
})();
var Lf = b("HidRede", "./hidrede.js"), Mf = ib.baldrameModo || (j(Ib.hidRedes)[0] || {}).baldrame || "por_baixo";
if (Lf && hf && hf.opcoes.length && Zc) {
var Nf = Lf.baldrames(Ib, ib), Of = [];
hf.opcoes[0].ops.forEach(function (bh) { if (bh.op === "trecho" && bh.sistema === "esgoto") Lf.cruzamentos(bh.p1, bh.p2, K(bh.dn), Nf.lista).forEach(function (ch) { ch.trecho = bh; Of.push(ch); }); });
var Pf = Of.filter(function (bh) { return !bh.atravessa && Math.min(bh.trecho.p1.y, bh.trecho.p2.y) - K(bh.trecho.dn) < bh.b.yTopo - s; });
Of = Of.filter(function (bh) { return bh.atravessa; });
if (Pf.length) ob("tubo de esgoto dentro da faixa da viga baldrame " + Ya(Pf) + " (" + Pf.map(function (bh) { return bh.trecho.id; }).filter(function (bh, ch, dh) { return dh.indexOf(bh) === ch; }).length + " trecho(s): descida embutida ou trecho sob a parede abaixo do topo da viga) — verificar com o projeto estrutural", Pf.map(function (bh) { return bh.b.id; }), { tipo: "ajustar" });
mb.baldrame = { origem: Nf.origem, modo: Mf, cruzamentos: Of.length, dentroDaFaixa: Pf.length };
if (Of.length && Mf === "por_baixo") {
var Qf = Lf.GEO_REDE.folgaBaldrame, Rf = Math.max.apply(null, Of.map(function (bh) { return bh.y + K(bh.trecho.dn) + Qf - bh.b.yBase; }));
if (Rf > s) {
var Sf = null; hf.opcoes[0].ops.forEach(function (bh) { if (bh.op === "trecho" && bh.sistema === "esgoto") ["p1", "p2"].forEach(function (ch) { if (J(bh[ch], Zc) <= kb.TOL) Sf = bh[ch].y; }); });
if (Sf != null) {
var Tf = m(Sc); Tf.esgoto = { tipo: "ponto", id: Sc.esgoto.id, conector: { x: Zc.x, y: p(Sf - Rf), z: Zc.z, dn: Sc.esgoto.conector.dn } };
var Uf = Ne(rc, Tf);
if (Uf && Uf.opcoes.length) { hf = Uf; Sc = Tf; pb("amb.baldrame", "O ramal que sai do ambiente cruza a viga baldrame " + Ya(Of) + ": o traçado desceu " + r(Rf) + " m para passar POR BAIXO com " + r(Qf) + " m de folga (padrão)."); }
else nb("amb.baldrame", "o ramal cruza a viga baldrame " + Ya(Of) + " e não coube descer " + r(Rf) + " m — use 'atravessar com tubo-camisa' ou mova a espera", rb, { tipo: "parametro", campo: "baldrameModo", valor: "atravessar" });
}
}
} else if (Of.length && Mf === "atravessar") {
var Vf = 0;
Of.forEach(function (bh) {
Lb.push({ op: "anotar", id: sb + "-furo" + (++Vf), x: bh.ponto.x, y: o(bh.b.yTopo + Lf.GEO_REDE.folgaBaldrame), z: bh.ponto.z, texto: "Furo em viga baldrame " + bh.b.id + ": tubo DN " + bh.trecho.dn + " com tubo-camisa — verificar com o projeto estrutural", amb: sb, ambParte: "furo" });
ob("furo em viga: verificar com o projeto estrutural — o ramal DN " + bh.trecho.dn + " atravessa a viga " + bh.b.id + " com tubo-camisa", [bh.b.id], { tipo: "parametro", campo: "baldrameModo", valor: "por_baixo" });
});
pb("amb.baldrame", "O ramal ATRAVESSA a viga baldrame " + Ya(Of) + " com tubo-camisa; furo marcado para o projeto estrutural.");
}
}
}
if (hf && !hf.opcoes.length && Vb) {
Ke.tracadoParcial = true; var Wf = Ne(rc, Sc); delete Ke.tracadoParcial;
if (Wf && Wf.opcoes.length) { hf = Wf; ob("traçado PARCIAL do ambiente: " + j(Wf.pendencias).filter(function (bh) { return /^rota\.parcial\./.test(bh.chave); }).map(function (bh) { return bh.motivo; }).join(" · "), rb, null); }
}
function Xf(bh) {
if (!Db || bh.chave !== "rota.caixa_sifonada") return false;
if (!ld) Yf(j(bh.elementos));
return true;
}
function Yf(bh) {
nb("amb.caixa_sifonada", "o esgoto de " + (bh.join(", ") || "um aparelho") + " foi direto ao ramal da bacia, e não à sua caixa sifonada " + Db.id + ". Ligue esse aparelho à caixa com o Tubo de esgoto e trace de novo", bh.concat([Db.id]), null);
}
if (hf) {
if (hf.opcoes.length && Db && !ld && Object.keys(bc).length) Yf(Object.keys(bc));
mb.normas = hf.normas || [];
mb.descartadas = hf.descartadas || [];
if (!hf.opcoes.length) {
hf.descartadas.forEach(function (bh) { nb("amb.rota." + bh.estrategia, bh.nome + ": " + bh.motivo, bh.elementos, bh.acao); });
if (!hf.descartadas.length) hf.pendencias.forEach(function (bh) { if (!Xf(bh)) nb(bh.chave, bh.motivo || bh.texto, bh.elementos, bh.acao); });
} else {
var Zf = Math.max(0, Math.min(hf.opcoes.length - 1, Math.floor(k(ib.opcaoRota, 0)))), _f = hf.opcoes[Zf];
var $f = function (bh) { return Pe(bh.ops); };
var ag = $f(_f);
if (ag.length && ib.opcaoRota == null) {
for (var bg = 0; bg < hf.opcoes.length; bg++) if (bg !== Zf && !$f(hf.opcoes[bg]).length) { pb("amb.cruzamento", "A opção " + _f.nome + " passava a água por baixo do esgoto que já está no modelo (" + ag.length + " cruzamento(s)): ficou a " + hf.opcoes[bg].nome + "."); Zf = bg; _f = hf.opcoes[bg]; ag = []; break; }
}
if (!j(ib._lavDireto).length && rc && Sc.esgoto) {
var cg = Sc.esgoto, dg = cg.conector || cg, eg = [];
var fg = !isFinite(k(dg.x, NaN)) ? null : ((Zc && Va(Ib, dg)) || { x: dg.x, z: dg.z });
if (fg) Xb.forEach(function (bh) { if (bh.aparelho === "lavatorio") bh.conectores.filter(function (ch) { return ch.sistema === "esgoto"; }).forEach(function (ch) { eg.push({ id: String(bh.id), x: ch.x, z: ch.z }); }); });
var gg = qc.some(function (bh) { return String(bh.id) === String(rc.id) && !nc[bh.id]; });
if (eg.length) Object.defineProperty(mb, "medidaLavatorio", { value: { lavs: eg, Pd: { x: dg.x, z: dg.z }, caixa: { x: rc.x, z: rc.z }, q: fg, caixaUsuario: gg ? rc.id : null, recept: _b.map(function (bh) { return bh.ref; }) }, enumerable: false, configurable: true });
}
var sf = Qe(_f.ops);
sf.forEach(function (bh) { ob("a água do traçado atravessa o tubo " + bh[1] + " (" + bh[0] + "): passe o ramal por trás do registro (mais fundo na parede), vire a espera do kit para o lado da água ou use a opção pelo piso", bh.slice(), { tipo: "ajustar", ids: bh.slice() }); });
ag.forEach(function (bh) { ob("água por baixo do esgoto existente: " + bh.texto + " Nenhuma opção do traçado evita — passe a água por cima (parede ou forro) ou aprofunde o esgoto", bh.ids, { tipo: "ajustar", ids: bh.ids.slice() }); });
mb.rota = { estrategia: _f.estrategia, nome: _f.nome, comprimento: _f.comprimento, conexoes: _f.conexoes, justificativa: _f.justificativa, custo: _f.custo, opcoes: hf.opcoes.length, indice: Zf, nomes: hf.opcoes.map(function (bh) { return bh.nome; }) };
var hg = j(Ib.instalacoes && Ib.instalacoes.pecas).map(function (bh) { return bh.hub; }).filter(Boolean);
_f.ops.concat(Lb).forEach(function (bh) { if (bh.op === "peca") { var ch = kb.normPeca(bh); if (ch && ch.hub) hg.push(ch.hub); } });
var ig = function (bh, ch) { return J(bh, ch) <= ch.r + s && bh.y <= ch.yTop + s && bh.y >= ch.yBot - s; };
var jg = function (bh) { return bh.op === "trecho" && bh.sistema === "esgoto" && hg.some(function (ch) { return ig(bh.p1, ch) && ig(bh.p2, ch); }); };
_f.ops.forEach(function (bh) { if (jg(bh)) return; var ch = m(bh); ch.amb = sb; ch.ambParte = "rota"; Lb.push(ch); });
if (ac.length) {
var kg = 0.02, lg = [], mg = function (bh, ch) { return Math.abs(bh.x - ch.x) <= kg && Math.abs(bh.y - ch.y) <= kg && Math.abs(bh.z - ch.z) <= kg; };
var ng = Lb.filter(function (bh) { return bh.op === "trecho" && bh.ambParte === "rota"; }), og = true;
ng.forEach(function (bh) { if (ac.some(function (ch) { return mg(bh.p1, ch) || mg(bh.p2, ch); })) { bh.aparente = true; lg.push(bh); } });
while (og) { og = false; ng.forEach(function (bh) { if (bh.aparente || Math.max(bh.p1.y, bh.p2.y) < tb - s || !(Math.abs(bh.p2.y - bh.p1.y) >= 0.95 * Math.sqrt(Math.pow(bh.p2.x - bh.p1.x, 2) + Math.pow(bh.p2.y - bh.p1.y, 2) + Math.pow(bh.p2.z - bh.p1.z, 2)) || Math.sqrt(Math.pow(bh.p2.x - bh.p1.x, 2) + Math.pow(bh.p2.y - bh.p1.y, 2) + Math.pow(bh.p2.z - bh.p1.z, 2)) <= 0.30)) return; if (lg.some(function (ch) { return ch.sistema === bh.sistema && (mg(ch.p1, bh.p1) || mg(ch.p1, bh.p2) || mg(ch.p2, bh.p1) || mg(ch.p2, bh.p2)); })) { bh.aparente = true; lg.push(bh); og = true; } }); }
}
Xe();
We();
Object.keys(cf).forEach(function (bh) {
var ch = cf[bh], dh = null;
_f.ops.forEach(function (jh) { if (jh.op === "trecho" && jh.sistema === "esgoto") ["p1", "p2"].forEach(function (kh) { if (J(jh[kh], ch.entrada) <= kb.TOL && (dh == null || jh[kh].y < dh)) dh = jh[kh].y; }); });
if (dh == null) return;
var eh = o(dh - ch.entrada.y);
if (Math.abs(eh) > s) {
var fh = m(ch.f), gh = o(k((ch.f.inst || {}).Prolongador, 0) - eh); fh.inst = m(ch.f.inst || {}); fh.inst.Prolongador = gh;
var hh = gh >= 0 ? jb._int.conectores(gb, fh).filter(function (jh) { return jh.cid === ch.entrada.cid; })[0] : null, ih = !!hh && Math.abs(hh.y - dh) <= 0.001;
if (ih) Lb.push({ op: "instancia", id: bh, inst: { Prolongador: gh }, amb: sb, ambParte: "reaproveitada" });
else Lb.push({ op: "instancia", id: bh, y: o(k(ch.f.y, 0) + eh), amb: sb, ambParte: "reaproveitada" });
ch.cs = ch.cs.map(function (jh) { var kh = m(jh); kh.y = o(jh.y + eh); return kh; }); ch.entrada = { x: ch.entrada.x, y: o(ch.entrada.y + eh), z: ch.entrada.z, cid: ch.entrada.cid, dn: ch.entrada.dn };
pb("amb.caixa_gordura", "A caixa " + bh + (ih ? " ficou com prolongador de " + r(gh) + " m" : " foi enterrada " + r(-eh) + " m") + " para a entrada ficar na cota do ramal da pia.");
}
});
var pg = Object.keys(cf).map(function (bh) { return cf[bh]; });
_f.ops.forEach(function (bh) { if (bh.op === "familia" && bh.famId === "hid-caixa-gordura") pg.push({ f: bh, cs: jb._int.conectores(gb, bh).filter(function (ch) { return ch.sistema === "esgoto"; }) }); });
pg.forEach(function (bh, ch) {
var dh = bh.cs.filter(function (Oh) { return Oh.cid === "saida"; })[0] || bh.cs.filter(function (Oh) { return !(bh.entrada && Oh.cid === bh.entrada.cid); }).sort(function (Oh, Ph) { return k(Ph.dn, 0) - k(Oh.dn, 0) || Oh.y - Ph.y; })[0];
if (!dh) return;
var eh = dh.x - k(bh.f.x, 0), fh = dh.z - k(bh.f.z, 0), gh = Math.sqrt(eh * eh + fh * fh) || 1, hh = X(ib, "esperaGordura"), ih = k(dh.dn, 0) || 100;
var jh = h(), kh = jh ? jh._int.paredes(Ib) : [];
while (jh && hh > X(ib, "margemNo") && kh.some(function (Oh) { var Ph = { x: dh.x + eh / gh * hh, z: dh.z + fh / gh * hh }; return Ma(Ph, Oh.p1, Oh.p2) < Oh.esp / 2 + K(ih) + X(ib, "folga") - s; })) hh = o(hh - 0.05);
var lh = b("HidRede", "./hidrede.js");
if (lh && j(Ib.hidRedes).length) {
var mh = Infinity; j(Ib.hidRedes).forEach(function (Oh) { var Ph = lh._int.projetar(lh._int.linha(Oh.pontos), dh); if (Ph) mh = Math.min(mh, Ph.d); });
var nh = b("HidCI", "./hidcigeo.js"), oh = nh && nh.escolher ? nh.escolher(ib.tipoCaixa || "alvenaria", 0, ib.tampa || "concreto") : null;
var ph = oh ? (oh.forma === "prismatica" ? Math.max(oh.lado, oh.lado2 || oh.lado) / 2 : oh.diam / 2) + k((oh.desenho || {}).parede_m, 0) : k(kb.PECAS.caixa_inspecao.r, 0);
if (mh < Infinity) hh = o(Math.max(X(ib, "margemNo"), Math.min(hh, mh - ph - X(ib, "folga"))));
}
var qh = kb.declMinDn("esgoto", ih) / 100, rh = { x: o(dh.x + eh / gh * hh), y: p(dh.y - hh * qh), z: o(dh.z + fh / gh * hh) };
var sh = !Q(Ib).length ? gd(Ib, dh) : null;
if (sh) {
if (sh.converter && !Lb.some(function (Oh) { return Oh.op === "peca" && Oh.id === sh.id; })) sh.converter.forEach(function (Oh) { Lb.push(Oh); });
var th = { x: o(dh.x), y: o(dh.y), z: o(dh.z) };
var uh = []; _f.ops.concat(Lb).concat(j(Ib.instalacoes && Ib.instalacoes.trechos).map(function (Oh) { return { op: "trecho", sistema: Oh.sistema, p1: Oh.p1, p2: Oh.p2 }; })).forEach(function (Oh) { if (Oh.op === "trecho" && Oh.sistema === "esgoto" && J(Oh.p2, sh) <= kb.PECAS.caixa_inspecao.captura + s) { var Ph = Oh.p2.x - Oh.p1.x, Qh = Oh.p2.z - Oh.p1.z, Rh = Math.sqrt(Ph * Ph + Qh * Qh); if (Rh > s) uh.push({ x: Ph / Rh, z: Qh / Rh }); } });
var vh = h() ? h().caminhoExterno(Ib, th, sh, { parametros: ib, ocupadas: uh }) : null;
if (!vh) { var wh = sh.x - th.x, xh = sh.z - th.z; vh = [th, Math.abs(wh) >= Math.abs(xh) ? { x: sh.x, z: th.z } : { x: th.x, z: sh.z }, sh]; }
var yh = bh.entrada || bh.cs.filter(function (Oh) { return Oh !== dh; })[0] || null;
var zh = function (Oh) { if (!yh) return false; for (var Ph = 1; Ph < Oh.length; Ph++) { var Qh = Oh[Ph - 1], Rh = Oh[Ph], Sh = Rh.x - Qh.x, Th = Rh.z - Qh.z, Uh = Sh * Sh + Th * Th; if (!(Uh > 0)) continue; var Vh = ((yh.x - Qh.x) * Sh + (yh.z - Qh.z) * Th) / Uh; if (Vh > 0 && Vh < 1 && Math.hypot(yh.x - Qh.x - Sh * Vh, yh.z - Qh.z - Th * Vh) < K(ih) + K(k(yh.dn, ih)) + X(ib, "folga")) return true; } return false; };
if (zh(vh)) {
var Ah = eh / gh, Bh = fh / gh, Ch = Math.max(X(ib, "margemNo") * 2, K(ih) * 4), Dh = Math.hypot(dh.x - k(bh.f.x, 0), dh.z - k(bh.f.z, 0)) + K(ih) + X(ib, "folga");
Dh = Math.max(Dh, ua); Ch = Math.max(Ch, ua / 2);
var Eh = _f.ops.concat(Lb).filter(function (Oh) { return Oh.op === "trecho" && Oh.sistema === "esgoto" && Oh.p1 && Oh.p2; });
var Fh = Eh.concat(j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (Oh) { return Oh.sistema !== "eletrica" && Oh.p1 && Oh.p2; })).filter(function (Oh) {
var Ph = K(k(Oh.dn, ih)) + K(ih) + X(ib, "folga"), Qh = Math.min(Oh.p1.y, Oh.p2.y), Rh = Math.max(Oh.p1.y, Oh.p2.y);
return Rh > th.y - Ph && Qh < th.y + Ph && !(yh && [Oh.p1, Oh.p2].some(function (Sh) { return J(Sh, yh) <= kb.TOL; })) && ![Oh.p1, Oh.p2].some(function (Sh) { return J(Sh, dh) <= kb.TOL; });
}).map(function (Oh) { return { id: Oh.id, p1: Oh.p1, p2: Oh.p2, r: K(k(Oh.dn, ih)), capturaFim: kb.PECAS.caixa_inspecao.captura }; });
var Gh = []; [0, 1, 2, 3, 4].forEach(function (Oh) { [1, -1].forEach(function (Ph) { Gh.push({ sg: Ph, d: o(Dh + Oh * 0.15) }); }); });
var Hh = Gh.map(function (Oh) {
var Ph = Oh.sg, Qh = Oh.d;
var Rh = { x: o(th.x + Ah * Ch), z: o(th.z + Bh * Ch) }, Sh = { x: o(Rh.x - Bh * Ph * Qh), z: o(Rh.z + Ah * Ph * Qh) };
var Th = Math.abs(Ah) > Math.abs(Bh) ? { x: o(sh.x), z: Sh.z } : { x: Sh.x, z: o(sh.z) };
var Uh = [th, Rh, Sh, Th, sh], Vh = Eh.filter(function (Xh) { return [Xh.p1, Xh.p2].some(function (Yh) { return (Yh.x - th.x) * (-Bh * Ph) + (Yh.z - th.z) * (Ah * Ph) > s && Math.hypot(Yh.x - th.x, Yh.z - th.z) < Qh * 3; }); }).length;
var Wh = La(Uh, kh, Fh, K(ih), X(ib, "folga"));
return { P: Uh, ruim: zh(Uh) ? 1 : 0, bat: Wh, nb: Wh.paredes.length + Wh.tubos.length, perto: Vh, d: Qh };
}).sort(function (Oh, Ph) { return Oh.ruim - Ph.ruim || Oh.nb - Ph.nb || Oh.d - Ph.d || Oh.perto - Ph.perto; });
if (!Hh[0].ruim) { vh = Hh[0].P.filter(function (Oh, Ph, Qh) { return Ph === 0 || J(Oh, Qh[Ph - 1]) > 0.01; }); pb("amb.caixa_gordura", "A saída da caixa de gordura " + (bh.f.id || "") + " contorna a própria caixa (a caixa de inspeção fica do lado da entrada): sai reta, desvia " + r(Hh[0].d) + " m e segue para a caixa " + sh.id + ".");
if (Hh[0].nb) ob("a saída da caixa de gordura " + (bh.f.id || "") + " não tem caminho livre até a caixa " + sh.id + ": passa por " + [Hh[0].bat.paredes.length ? "parede " + Hh[0].bat.paredes.join(", ") : "", Hh[0].bat.tubos.length ? "tubo " + Hh[0].bat.tubos.join(", ") : ""].filter(Boolean).join(" e ") + ". Mova uma das caixas ou vire a caixa de gordura", [bh.f.id, sh.id].concat(Hh[0].bat.tubos), { tipo: "ajustar", ids: [bh.f.id] });
}
}
var Ih = th.y, Jh = th, Kh = 0;
for (var Lh = 1; Lh < vh.length; Lh++) {
var Mh = J(Jh, vh[Lh]); if (!(Mh > X(ib, "margemNo"))) continue;
Ih = p(Ih - Mh * qh);
var Nh = { x: o(vh[Lh].x), y: Ih, z: o(vh[Lh].z) };
Lb.push({ op: "trecho", id: sb + "-cgs" + (ch + 1) + (Kh ? String.fromCharCode(97 + Kh) : ""), sistema: "esgoto", material: "pvc_esgoto", dn: ih, p1: { x: o(Jh.x), y: o(Jh.y != null ? Jh.y : Ih), z: o(Jh.z) }, p2: Nh, amb: sb, ambParte: "gordura_saida" });
Jh = Nh; Kh++;
}
pb("amb.caixa_gordura", "Saída da caixa de gordura até a caixa de inspeção " + sh.id + " (DN " + ih + ").");
} else {
Lb.push({ op: "trecho", id: sb + "-cgs" + (ch + 1), sistema: "esgoto", material: "pvc_esgoto", dn: ih, p1: { x: o(dh.x), y: o(dh.y), z: o(dh.z) }, p2: rh, continua: "p2", amb: sb, ambParte: "gordura_saida" });
pb("amb.caixa_gordura", "Saída da caixa de gordura em espera DN " + ih + " para a linha da rede.");
jf = true;
}
});
[Zc ? { p: Sc.esgoto.conector, s: "esgoto" } : null, Gd ? { p: Gd, s: "agua_fria" } : null].forEach(function (bh) {
if (!bh) return;
Lb.forEach(function (ch) { if (ch.op !== "trecho" || ch.sistema !== bh.s) return; ["p1", "p2"].forEach(function (dh) { if (J(ch[dh], bh.p) <= kb.TOL && (bh.s !== "agua_fria" || Math.abs(ch[dh].y - bh.p.y) <= kb.TOL)) ch.continua = ch.continua && ch.continua !== dh ? "ambos" : dh; }); });
});
_f.pendencias.forEach(function (bh) { if (Xf(bh)) return; if (bh.chave !== "rota.coluna_ventilacao") nb(bh.chave, bh.motivo || bh.texto, bh.elementos, bh.acao); });
j(_f.problemas).forEach(function (bh) { if (bh && bh.chave === "rota.cota_fluxo") ob(bh.texto, bh.elementos, bh.acao); });
if (Dd && Gd) {
var qg = (Gd.x - Dd.de.x) * Dd.tg.x + (Gd.z - Dd.de.z) * Dd.tg.z, rg = Math.abs(qg) || 1, sg = { x: Dd.tg.x * (qg < 0 ? -1 : 1), z: Dd.tg.z * (qg < 0 ? -1 : 1) };
var tg = Lb.filter(function (bh) { return bh.op === "trecho" && bh.sistema === "agua_fria" && bh.continua && ["p1", "p2"].some(function (ch) { return L(bh[ch], Gd) <= kb.TOL; }); })[0];
if (tg) {
["p1", "p2"].forEach(function (bh) { if (L(tg[bh], Gd) <= kb.TOL) { tg.continua = tg.continua === "ambos" ? (bh === "p1" ? "p2" : "p1") : (tg.continua === bh ? "" : tg.continua); if (!tg.continua) delete tg.continua; } });
var ug = { x: o(Gd.x + sg.x * X(ib, "lateralEntradaAF")), y: Gd.y, z: o(Gd.z + sg.z * X(ib, "lateralEntradaAF")) };
Lb.push({ op: "trecho", id: sb + "-afc", sistema: "agua_fria", material: tg.material, dn: tg.dn, p1: ug, p2: { x: Gd.x, y: Gd.y, z: Gd.z }, continua: "p1", amb: sb, ambParte: "espera_agua" });
}
var vg = tg ? ug : Gd;
var wg = Math.min(X(ib, "lateralEntradaAF") / 2, rg / 2);
var xg = k(kb.PERTO_ESPERA, 0), yg = 1;
if (xg > 0 && rg - wg < xg + X(ib, "margemNo") / 2) { wg = o(rg - xg - X(ib, "margemNo") / 2); if (wg < X(ib, "margemNo") / 2) { wg = o(X(ib, "lateralEntradaAF") / 2); yg = -1; } }
var zg = b("HidGeo", "./biminstgeo.js"), Ag = null; try { Ag = zg && zg.cotasConexao ? zg.cotasConexao("pvc_soldavel", "joelho90", Dd.dn) : null; } catch (bh) { Ag = null; }
var Bg = Ag && Ag.z > 0 ? o((2 * Ag.z + k(Ag.pb, 0)) / 1000 + 0.005) : 0;
if (wg < Bg) { wg = Bg; if (yg === 1 && xg > 0 && rg - wg < xg + X(ib, "margemNo") / 2) yg = -1; }
var Cg = { x: o(Dd.de.x + yg * sg.x * wg), y: Gd.y, z: o(Dd.de.z + yg * sg.z * wg) };
Lb.push({ op: "trecho", id: sb + "-afb", sistema: "agua_fria", material: "pvc_soldavel", dn: Dd.dn, p1: Cg, p2: Dd.de, continua: "p1", valvula: true, amb: sb, ambParte: "espera_agua" });
pb("amb.agua", "Duas esperas de água fria sob a laje: a do consumo em (" + r(vg.x) + "; " + r(vg.z) + ") e a EXCLUSIVA da válvula de descarga em (" + r(Cg.x) + "; " + r(Cg.z) + ") — cada uma com o seu ramal até a caixa.");
}
var Dg = {}; Lb.concat(_f.ops).forEach(function (bh) { if (bh.op === "peca" && bh.peca === "caixa_inspecao" && bh.ambParte === "reaproveitada") Dg[bh.id] = bh; });
if ($c && $c.peca && !Dg[$c.id]) Dg[$c.id] = { op: "peca", id: $c.id, peca: "caixa_inspecao", sistema: "esgoto", dn: $c.peca.dn, tipoCaixa: $c.peca.tipoCaixa, tampa: $c.peca.tampa, nome: $c.peca.nome, x: $c.x, y: $c.y, z: $c.z, prof: $c.prof, existente: true };
Object.keys(Dg).forEach(function (bh) {
var ch = Dg[bh], dh = null;
var eh = b("HidCI", "./hidcigeo.js"), fh = eh && eh.escolher ? eh.escolher(ch.tipoCaixa || "alvenaria", 0, ch.tampa || "concreto") : null, gh = fh && fh.desenho ? fh.desenho : {};
var hh = k(gh.tampa_m, 0), ih = fh ? (fh.forma === "prismatica" ? Math.max(fh.lado, fh.lado2 || fh.lado) / 2 : fh.diam / 2) + k(gh.parede_m, 0) : k(kb.PECAS.caixa_inspecao.r, 0);
Lb.slice().forEach(function (mh) {
if (mh.op !== "trecho" || mh.sistema !== "esgoto" || J(mh.p2, ch) > kb.PECAS.caixa_inspecao.captura) return;
var nh = K(k(mh.dn, 0)), oh = o(k(ch.y, 0) - hh - X(ib, "folgaTampaCaixa") - nh), ph = J(mh.p1, mh.p2);
if (mh.p2.y <= oh + X(ib, "degrauMinimoCaixa") || !(ph > s) || Math.abs(mh.p2.y - mh.p1.y) > ph) return;
var qh = { x: (mh.p2.x - mh.p1.x) / ph, z: (mh.p2.z - mh.p1.z) / ph }, rh = Math.min(ph, ih + X(ib, "afastQuedaCaixa")), sh = kb.declMinDn("esgoto", k(mh.dn, 0)) / 100;
var th = { x: o(mh.p2.x - qh.x * rh), z: o(mh.p2.z - qh.z * rh) }, uh = o(mh.p1.y + (mh.p2.y - mh.p1.y) * (ph - rh) / ph), vh = p(Math.min(uh, oh + sh * rh)), wh = { x: mh.p2.x, y: p(vh - sh * rh), z: mh.p2.z }, xh = mh.continua;
if (rh < ph - X(ib, "margemNo")) { mh.p2 = { x: th.x, y: uh, z: th.z }; delete mh.continua; Lb.push({ op: "trecho", id: mh.id + "-q", sistema: "esgoto", material: mh.material, dn: mh.dn, p1: { x: th.x, y: uh, z: th.z }, p2: { x: th.x, y: vh, z: th.z }, amb: sb, ambParte: mh.ambParte }); }
else { th = { x: mh.p1.x, z: mh.p1.z }; vh = p(Math.min(mh.p1.y, oh + sh * ph)); wh.y = p(vh - sh * ph); mh.op = "nada"; Lb.push({ op: "trecho", id: mh.id + "-q", sistema: "esgoto", material: mh.material, dn: mh.dn, p1: { x: mh.p1.x, y: mh.p1.y, z: mh.p1.z }, p2: { x: th.x, y: vh, z: th.z }, amb: sb, ambParte: mh.ambParte }); }
var yh = { op: "trecho", id: mh.id + "-e", sistema: "esgoto", material: mh.material, dn: mh.dn, p1: { x: th.x, y: vh, z: th.z }, p2: wh, amb: sb, ambParte: mh.ambParte }; if (xh) yh.continua = xh; Lb.push(yh);
pb("amb.caixa_inspecao", "O ramal " + mh.id + " desce " + r(uh - vh) + " m antes da caixa " + bh + " e entra pela parede dela, abaixo da tampa.");
});
for (var jh = Lb.length - 1; jh >= 0; jh--) if (Lb[jh].op === "nada") Lb.splice(jh, 1);
Lb.concat(_f.ops).forEach(function (mh) { if (mh.op === "trecho" && mh.sistema === "esgoto") ["p1", "p2"].forEach(function (nh) { if (J(mh[nh], ch) <= kb.PECAS.caixa_inspecao.captura && (dh == null || mh[nh].y < dh)) dh = mh[nh].y; }); });
if (dh == null) return;
var kh = q(Math.max(k(ch.prof, kb.PECAS.caixa_inspecao.prof), ch.y - dh + X(ib, "folga") * 2));
if (Math.abs(kh - k(ch.prof, 0)) <= s) return;
if (ch.existente) { Lb.push({ op: "apagar", id: bh, amb: sb, ambParte: "reaproveitada" }); var lh = m(ch); delete lh.existente; lh.prof = kh; lh.amb = sb; lh.ambParte = "reaproveitada"; Lb.push(lh); }
else ch.prof = kh;
pb("amb.caixa_inspecao", "Caixa de inspeção " + bh + " com " + r(kh) + " m de profundidade (o tubo mais fundo que chega nela).");
});
if (Zc) pb("amb.espera_esgoto", "Espera em (" + r(Zc.x) + "; " + r(Zc.z) + ").");
else if (jf) pb("amb.espera_esgoto", "Espera na saída da caixa de gordura.");
var Eg = Math.max.apply(null, [0].concat(_f.ops.filter(function (bh) { return bh.op === "trecho" && bh.sistema === "esgoto"; }).map(function (bh) { return bh.dn; })));
pb("amb.ramal_esgoto", "Traçado: " + _f.nome + " (" + hf.opcoes.length + " opção(ões) avaliadas); ramal de esgoto até DN " + Eg + ".");
var Fg = null;
if (hd) { var Gg = b("HidPredio", "./hidpredio.js"), Hg = Gg && Gg.GEO_PREDIO ? k(Gg.GEO_PREDIO.afastPrumadas, 0) : 0, Ig = Gg && Gg.GEO_PREDIO ? k(Gg.GEO_PREDIO.recuoShaft, 0) : 0, Jg = hd.cv, Kg = hd.atras, Lg = Math.sqrt(Kg.x * Kg.x + Kg.z * Kg.z) || 1;
if (Hg > 0 && Ig > 0) { var Mg = Ig + X(ib, "afastParede"); Fg = { id: sb + "-tq-shaft", p1: { x: o(Jg.x + Kg.x / Lg * Mg), z: o(Jg.z + Kg.z / Lg * Mg) }, p2: { x: o(Jg.x - Kg.x / Lg * Mg), z: o(Jg.z - Kg.z / Lg * Mg) }, espessura: Hg, base: tb, altura: X(ib, "peDireito"), shaft: true, shaftCv: { x: Jg.x, z: Jg.z } }; Ob.push(Fg); } }
var Ng = !!(ib._csRef && Yc.length && Yc[0].auto && Lb.some(function (bh) { return bh.op === "trecho" && bh.sistema === "ventilacao" && bh.tomada === Yc[0].id; }));
if (Ng) pb("amb.ventilacao_tq", "Desconectores ventilados pelo prolongamento do tubo de queda " + Yc[0].id + " (ventilação primária, NBR 8160): a caixa sifonada fica perto do TQ, dentro da distância máxima da tabela, e as paredes do cômodo levam a água fria (sem lugar para a subida de um ramal de ventilação próprio).");
else if (!(Sc.esgoto && Sc.esgoto.ventilado) || Sc.ventilacao) {
var Og = function () { return { n: Lb.slice(), p: mb.pendencias.slice(), a: mb.avisos.slice(), d: mb.decisoes.map(m), v: mb.ventilacao }; };
var Pg = function (bh) { Lb.length = 0; bh.n.forEach(function (ch) { Lb.push(ch); }); mb.pendencias = bh.p; mb.avisos = bh.a; mb.decisoes = bh.d; mb.ventilacao = bh.v; };
var Qg = Og(); ah();
var Rg = Vb && !hd && !Sc.ventilacao && _g(Lb) ? $g() : [];
if (Rg.length) {
var Sg = Og(), Tg = mb.pendencias.length, If = Ob.slice();
Pg({ n: Qg.n.map(m), p: Qg.p.slice(), a: Qg.a.slice(), d: Qg.d.map(m), v: Qg.v });
Ob.length = 0; Rg.forEach(function (bh) { Ob.push(bh); });
try { ah(); } finally { Ob.length = 0; If.forEach(function (bh) { Ob.push(bh); }); }
var Ug = Lb.some(function (bh) { return bh.op === "trecho" && bh.sistema === "ventilacao" && bh.ambParte === "ventilacao"; });
if (!Ug || _g(Lb) || mb.pendencias.length > Tg) Pg(Sg);
else {
Lb.forEach(function (bh) { if (bh.op === "trecho" && bh.sistema === "ventilacao" && bh.ambParte === "ventilacao" && Math.max(bh.p1.y, bh.p2.y) > tb) bh.aparente = true; });
pb("amb.ventilacao_fachada", "A ventilação sobe por fora, encostada na fachada: por dentro ela atravessaria a viga (ou o baldrame) da parede na vertical.");
ob("ventilação do cômodo pela fachada (tubo aparente, com braçadeiras): por dentro da parede ela furaria a viga ou o baldrame de cima a baixo", rb, null);
}
}
}
if (Fg) { var Vg = Ob.indexOf(Fg); if (Vg >= 0) Ob.splice(Vg, 1); }
}
} else if (!Xb.length && (Db || Eb)) ah();
Jb.pendencias().forEach(function (bh) { nb(bh.chave, bh.motivo, rb); });
Jb.normas().forEach(function (bh) { if (!mb.normas.some(function (ch) { return ch.chave === bh.chave; })) mb.normas.push(bh); });
if (Lb.length) { try { var Wg = bb(hb.concat(ub), Lb, gb); Wg.avisos.forEach(function (bh) { ob(bh, rb, null); }); } catch (bh) { ob("garantia de árvore do esgoto falhou: " + (bh && bh.message ? bh.message : bh), rb, null); } }
mb.ops = ub.concat(Lb);
if (Lb.length) {
try {
var Xg = {}, Yg = kb.verificar(fb, gb), Zg = kb.verificar(d().aplicar(hb.concat(mb.ops)), gb);
Yg.itens.forEach(function (bh) { Xg[bh.texto] = (Xg[bh.texto] || 0) + 1; });
Zg.itens.forEach(function (bh) { if (Xg[bh.texto]) { Xg[bh.texto]--; return; } ob("[" + bh.rotuloTipo + "] " + bh.texto, j(bh.ids), j(bh.ids).length ? { tipo: "ajustar", ids: j(bh.ids).slice() } : null); });
mb.verificacao = { antes: Yg.itens.length, depois: Zg.itens.length };
} catch (bh) { ob("verificação do modelo depois do lote falhou: " + (bh && bh.message ? bh.message : bh), rb, null); }
}
mb.nadaFalta = !Lb.length && !Xb.length && !mb.pendencias.length && !!(ib.manter || ib.aguaLigada || Object.keys(Bb).length);
mb.ok = (!!Lb.length || mb.nadaFalta) && !mb.pendencias.some(function (bh) { return /^amb\.rota/.test(bh.chave); });
return mb;
function _g(bh) {
return j(bh).some(function (ch) {
if (ch.op !== "trecho" || ch.sistema !== "ventilacao" || !(Math.abs(ch.p1.y - ch.p2.y) > J(ch.p1, ch.p2))) return false;
return j(Mb.vigas).some(function (dh) { return dh && !dh.cinta && dh.p1 && dh.p2 && Math.min(ch.p1.y, ch.p2.y) < k(dh.topo, 0) - s && Math.max(ch.p1.y, ch.p2.y) > k(dh.topo, 0) - k(dh.altura, 0) + s && Ma(ch.p1, dh.p1, dh.p2) < k(dh.largura, 0) / 2 + K(k(ch.dn, 0)); });
});
}
function $g() {
var bh = h(), ch = [], dh = K(50), eh = dh + 0.02;
if (!bh || !bh.dentro) return ch;
var fh = Lb.filter(function (gh) { return gh.op === "trecho" && gh.sistema === "esgoto"; }).concat(Db || Eb ? j(Ab.trechos) : []);
Ob.forEach(function (gh) {
var hh = gh.p2.x - gh.p1.x, ih = gh.p2.z - gh.p1.z, jh = Math.sqrt(hh * hh + ih * ih); if (!(jh > s)) return;
var kh = { x: hh / jh, z: ih / jh };
[1, -1].forEach(function (lh) {
var mh = { x: -kh.z * lh, z: kh.x * lh }, nh = k(gh.espessura, 0) / 2 + eh;
fh.forEach(function (oh) {
var ph = (oh.p1.x - gh.p1.x) * mh.x + (oh.p1.z - gh.p1.z) * mh.z, qh = (oh.p2.x - gh.p1.x) * mh.x + (oh.p2.z - gh.p1.z) * mh.z; if (Math.abs(qh - ph) < s || Math.abs(oh.p1.y - oh.p2.y) > J(oh.p1, oh.p2)) return;
var rh = (nh - ph) / (qh - ph); if (rh <= 0 || rh >= 1) return;
var sh = { x: o(oh.p1.x + (oh.p2.x - oh.p1.x) * rh), y: tb, z: o(oh.p1.z + (oh.p2.z - oh.p1.z) * rh) }, th = (sh.x - gh.p1.x) * kh.x + (sh.z - gh.p1.z) * kh.z;
if (th < 0 || th > jh || bh.dentro(Ib, sh, { parametros: ib }).dentro) return;
if (j(Mb.aberturas).some(function (vh) {
if (!vh || !vh.p1 || !vh.p2 || k(vh.y1, tb + 1) <= tb || Math.abs((vh.p1.x - gh.p1.x) * mh.x + (vh.p1.z - gh.p1.z) * mh.z) > k(gh.espessura, 0)) return false;
var wh = (vh.p1.x - gh.p1.x) * kh.x + (vh.p1.z - gh.p1.z) * kh.z, xh = (vh.p2.x - gh.p1.x) * kh.x + (vh.p2.z - gh.p1.z) * kh.z;
return th > Math.min(wh, xh) - eh && th < Math.max(wh, xh) + eh;
})) return;
var uh = X(ib, "afastParede") * 2;
ch.push({ id: sb + "-fachada" + ch.length, p1: { x: o(sh.x - kh.x * uh), z: o(sh.z - kh.z * uh) }, p2: { x: o(sh.x + kh.x * uh), z: o(sh.z + kh.z * uh) }, espessura: o(2 * eh), base: gh.base, altura: gh.altura, shaftCv: { x: sh.x, z: sh.z } });
});
});
});
return ch;
}
function ah() {
if (ib.ventMantida && ib.ventMantida[sb]) {
mb.ventMantida = ib.ventMantida[sb]; pb("amb.ventilacao.mantida", "A ventilação deste ambiente foi ajustada à mão e ficou como estava.");
var bh = Lb.filter(function (ck) { return ck.op === "trecho" && ck.sistema === "esgoto"; }).map(function (ck) { return ck.id; });
if (bh.length) nb("amb.ventilacao", "a ventilação que você ajustou à mão ficou como estava e o esgoto novo não foi ligado nela. Confira se ela atende também o aparelho novo", bh.slice(0, 1));
return;
}
var ch = {}, dh = Lb.filter(function (ck) { return ck.op === "trecho" && ck.sistema === "esgoto"; });
if (Db || Eb) { j(Ab.trechos).forEach(function (ck) { ch[String(ck.id)] = 1; dh.push(ck); }); rc = rc || Db; Zb = Zb || Eb; }
if (!dh.length) return;
var eh = Wa(dh), fh = [], gh = null, hh = null;
if (rc) { var ih = eh.noSaidaEm(rc, kb.PECAS[rc.peca].captura, rc.y);
if (ih == null && rc === Db && Db.f) { var jh = jb._int.conectores(gb, Db.f).filter(function (ck) { return /^saida/.test(String(ck.cid)); })[0]; if (jh) ih = eh.noPerto(jh, kb.TOL_CONECTOR); }
if (ih != null) gh = { ref: rc.id, no: ih, dn: null, saida: k(String(rc.dn).split("x").pop(), null), caixa: true }; }
if (Zb) { var kh = eh.noEmPlanta(Zb, kb.TOL_CONECTOR, Zb.y); if (kh != null) hh = { ref: Zb.id, no: kh, dn: null, bacia: true }; else nb("amb.ventilacao", "o ramal da bacia não foi achado no traçado (ventilação não posta)", [Zb.id]); }
if (gh) fh.push(gh);
if (hh) fh.push(hh);
var lh = { pia_cozinha: 1, tanque: 1, mictorio: 1 };
Xb.forEach(function (ck) {
if (ck.naCaixa) return;
if (!lh[ck.aparelho] && !(ck.direto && ck.aparelho === "lavatorio")) return;
var dk = ck.conectores.filter(function (ek) { return ek.sistema === "esgoto"; });
dk.forEach(function (ek) { var fk = eh.noPerto({ x: ek.x, y: ek.y, z: ek.z }, kb.TOL_CONECTOR); if (fk != null) fh.push({ ref: dk.length > 1 ? ck.id + ":" + ek.id : ck.id, el: ck.id, no: fk, dn: null, pt: { x: ek.x, z: ek.z }, direto: !!ck.direto }); });
});
if (!fh.length) return;
if (!gh && hh && j(ib._lavDireto).length) { var mh = -1; fh.forEach(function (ck, dk) { if (mh < 0 && ck !== hh && !ck.direto) mh = dk; }); if (mh > 0) { var nh = fh.splice(mh, 1)[0]; fh.unshift(nh); } }
fh.forEach(function (ck) {
var dk = eh.jusante(ck.no); ck.cam = dk; ck.dn = dk.length ? dk[0].e.t.dn : null; if (ck.saida) ck.dn = ck.dn ? Math.min(ck.dn, ck.saida) : ck.saida;
ck.sNo = {}; dk.forEach(function (fk) { ck.sNo[fk.e.a] = fk.s0; }); if (dk.length) ck.sNo[dk[dk.length - 1].e.b] = dk[dk.length - 1].s0 + dk[dk.length - 1].e.L;
var ek = ck.dn ? Kb.distVent(ck.dn, "ventilação de " + ck.ref) : null; ck.limite = ek ? ek.v : null; ck.fonte = ek ? ek.fonte : null;
if (ck.limite == null) nb("es.ventilacao.distancia_maxima", "distância máxima de " + ck.ref + " ao ponto ventilado sem tabela (DN " + ck.dn + ")", [ck.ref]);
});
var oh = Kb.regraVent("desconector_dist_min_fator_dn", "ventilação: distância mínima da ligação ao desconector (4.3.16 b 4)");
if (oh == null) nb("es8160.ventilacao_regras", "distância mínima da ligação da ventilação ao desconector (2 × DN, 4.3.16 b 4) sem tabela: não verificada", rb);
var ph = X(ib, "margemVent"), qh = X(ib, "passo"), rh = qc.concat(rc ? [rc] : []);
var sh = b("HidGeo", "./biminstgeo.js"), th = {};
function uh(ck, dk) {
var ek = Math.round(ck) + dk; if (th[ek] !== undefined) return th[ek];
var fk = null;
try {
var gk = Math.round(ck), hk = sh.faceProduto("pvc_esgoto", "te", gk, "bolsa"), ik = sh.cotasConexao("pvc_esgoto", "luva", gk), jk = k(ik && (ik.pb2 || ik.pb), 0) / 1000, kk = null;
if (dk === "no") [Math.min(100, gk * 2), gk].forEach(function (lk) { var mk = sh.faceProduto("pvc_esgoto", "juncao", lk, "derivacao"); if (mk > 0 && (kk == null || mk > kk)) kk = mk; });
else if (dk === "fim") kk = 0.0001;
else kk = sh.faceProduto("pvc_esgoto", "joelho45", gk, dk === "saida" ? "luva" : "bolsa", 45);
if (hk > 0 && kk > 0 && jk > 0) fk = o(hk + kk + 2 * jk - 0.002);
} catch (lk) { fk = null; }
return (th[ek] = fk);
}
var vh = {};
function wh(ck, dk) {
if (!sh || !sh.faceProduto) return null;
var ek = ck.id + "|" + ck.p1.x + "," + ck.p1.y + "," + ck.p1.z + "|" + ck.p2.x + "," + ck.p2.y + "," + ck.p2.z + "|" + dh.length + "|" + (dk ? 1 : 0); if (vh[ek] !== undefined) return vh[ek];
return (vh[ek] = xh(ck, dk));
}
function xh(ck, dk) {
function ek(ik) { var jk = 0; dh.forEach(function (kk) { if (kk !== ck && kk.sistema === "esgoto" && kk.p1 && kk.p2 && (L(kk.p1, ik) <= kb.TOL || L(kk.p2, ik) <= kb.TOL)) jk++; }); return jk; }
var fk = k(ck.dn, 0), gk = uh(fk, ek(ck.p1) >= 2 ? "no" : "saida"), hk = uh(fk, dk ? "fim" : (ek(ck.p2) >= 2 ? "no" : "chega"));
return gk == null || hk == null ? null : [gk, hk];
}
function yh(ck, dk, ek) { var fk = wh(ck, ek); return !fk || (L(dk, ck.p1) >= fk[0] - s && L(dk, ck.p2) >= fk[1] - s); }
function zh(ck, dk, ek) {
var fk = [], gk = {}; ek = ek || {};
if (ck.caixa && hh && !ek.comum) hh.cam.forEach(function (ik) { gk[ik.e.a + ">" + ik.e.b] = 1; });
var hk = oh != null && ck.dn ? oh * ck.dn / 1000 : 0;
ck.cam.forEach(function (ik, jk) {
var kk = ik.e.t, lk = J(kk.p1, kk.p2); if (!(lk > qh * 2) || Math.abs(kk.p1.y - kk.p2.y) > lk) return;
if (gk[ik.e.a + ">" + ik.e.b]) return;
var mk = [], nk = 40;
for (var ok = qh; ok < ik.e.L - qh + s; ok += qh) mk.push(ok);
if (dk && !j(Le).length) Ob.forEach(function (rk) {
var sk = rk.p2.x - rk.p1.x, tk = rk.p2.z - rk.p1.z, uk = Math.sqrt(sk * sk + tk * tk); if (!(uk > s)) return;
var vk = -tk / uk, wk = sk / uk, xk = (kk.p1.x - rk.p1.x) * vk + (kk.p1.z - rk.p1.z) * wk, yk = (kk.p2.x - rk.p1.x) * vk + (kk.p2.z - rk.p1.z) * wk; if (Math.abs(xk - yk) < s) return;
var zk = k(rk.espessura, 0) / 2 - K(nk) - v;
[0, t, -t, u, -u].forEach(function (Ak) {
if (Math.abs(Ak) > zk + s) return;
var Bk = (Ak - xk) / (yk - xk); if (Bk <= 0 || Bk >= 1) return;
var Ck = o(Bk * ik.e.L), Dk = kk.p1.x + (kk.p2.x - kk.p1.x) * Bk, Ek = kk.p1.z + (kk.p2.z - kk.p1.z) * Bk, Fk = (Dk - rk.p1.x) * sk / uk + (Ek - rk.p1.z) * tk / uk;
if (Fk < 0 || Fk > uk || Ck < qh - s || Ck > ik.e.L - qh + s) return;
if (mk.every(function (Gk) { return Math.abs(Gk - Ck) > 0.005; })) mk.push(Ck);
});
});
if (ek.te) { var pk = wh(kk, jk === ck.cam.length - 1); if (pk && ik.e.L - pk[0] - pk[1] >= -s) { var qk = o(pk[0] + (ik.e.L - pk[0] - pk[1]) / 2); if (!mk.some(function (rk) { return rk >= pk[0] - s && ik.e.L - rk >= pk[1] - s; })) mk.push(qk); } }
mk.sort(function (rk, sk) { return rk - sk; });
mk.forEach(function (rk) {
if (ik.s0 + rk < hk - s) return;
var sk = rk / ik.e.L, tk = { x: o(kk.p1.x + (kk.p2.x - kk.p1.x) * sk), y: o(kk.p1.y + (kk.p2.y - kk.p1.y) * sk), z: o(kk.p1.z + (kk.p2.z - kk.p1.z) * sk) }, uk = 0, vk = [];
if (rh.some(function (zk) { return J(tk, zk) <= k((kb.PECAS[zk.peca] || {}).captura, 0) + K(k(kk.dn, 0)) + X(ib, "folga"); })) return;
if (ek.te && !yh(kk, tk, jk === ck.cam.length - 1)) return;
if (L(tk, kk.p1) < 0.02 || L(tk, kk.p2) < 0.02) return;
var wk = ik.s0 + rk;
if (dh.some(function (zk) {
if (zk === kk) return false;
var Ak = L(zk.p1, kk.p1) <= kb.TOL || L(zk.p1, kk.p2) <= kb.TOL || L(zk.p2, kk.p1) <= kb.TOL || L(zk.p2, kk.p2) <= kb.TOL;
return lb._int.segSeg3(tk, tk, zk.p1, zk.p2) < K(k(zk.dn, 0)) + K(k(kk.dn, 0)) + (Ak ? 0 : X(ib, "folga")) - s;
})) return;
fh.forEach(function (zk) {
var Ak = null; zk.cam.forEach(function (Ek) { if (Ek.e === ik.e) Ak = Ek.s0 + rk; });
if (Ak == null) for (var Bk = jk; Bk < ck.cam.length; Bk++) { var Ck = ck.cam[Bk].e.b; if (zk.sNo[Ck] != null) { Ak = zk.sNo[Ck] + (ck.cam[Bk].s0 + ck.cam[Bk].e.L - wk); break; } }
var Dk = Ak != null && (zk.limite == null || Ak <= zk.limite - ph + s);
if (!Dk) uk++;
vk.push({ ref: zk.ref, el: zk.el || zk.ref, L: Ak == null ? null : o(Ak), limite: zk.limite, dn: zk.dn, ok: Dk });
});
var xk = vk.filter(function (zk) { return zk.ref === ck.ref; })[0];
var yk = J(kk.p1, kk.p2) || 1;
if (xk && xk.ok) fk.push({ P: tk, viol: uk, dists: vk, s: wk, dnEs: k(kk.dn, 0), trecho: kk.id, ref: ck.ref, fluxo: { x: (kk.p2.x - kk.p1.x) / yk, z: (kk.p2.z - kk.p1.z) / yk } });
});
});
return fk;
}
var Ah = zh(fh[0], true, Vb ? { te: true } : null);
if (Vb && !Ah.length && fh[0].caixa && hh) Ah = zh(fh[0], true, { te: true, comum: true });
if (!Ah.length) { Ah = zh(fh[0], true); if (Ah.length && Vb) mb.semTomadaQueCabe = true; }
if (Vb && Ah.length && fh[0].cam.length) {
var Bh = fh[0].cam[fh[0].cam.length - 1].e.t.p2, Ch = k(kb.PECAS.caixa_inspecao.r, 0) + X(ib, "folga");
var Dh = Ah.filter(function (ck) { return J(ck.P, Bh) >= Ch + K(ck.dnEs) - s; });
if (Dh.length) Ah = Dh;
}
if (ib._tomadaPrev && Ah.length) { var Eh = Ah.filter(function (ck) { return String(ck.trecho) === String(ib._tomadaPrev.trecho) && Math.abs(ck.P.x - ib._tomadaPrev.x) <= 0.02 && Math.abs(ck.P.z - ib._tomadaPrev.z) <= 0.02; }); if (Eh.length) Ah = Eh; }
var Fh = !Ah.length;
if (Fh && (fh[0].caixa || fh[0].bacia || !fh[0].pt)) { nb("amb.ventilacao", "nenhum ponto horizontal do ramal de " + fh[0].ref + (fh[0].caixa && hh ? " (antes da junção com o ramal da bacia)" : "") + " dentro da distância máxima da NBR 8160 (e a pelo menos 2 × DN do desconector) para ligar a ventilação", [fh[0].el || fh[0].ref]); return; }
var Gh = !!hh, Hh = 0;
Xb.forEach(function (ck) { var dk = Kb.uhc(ck.aparelho, "ventilação"); Hh += dk == null ? 0 : dk; });
if (mb.caixaSifonada && mb.caixaSifonada.uhc) Hh = Math.max(Hh, mb.caixaSifonada.uhc);
var Ih = Kb.dnVentRamal(Gh ? 1 : 0, Hh, "ventilação: ramal " + (Gh ? "com" : "sem") + " bacia (Tabela 8)");
if (Ih == null) { nb("es.ventilacao.ramal", "DN do ramal de ventilação sem linha na Tabela 8 (" + (Gh ? "com" : "sem") + " bacia, " + Hh + " UHC)", rb); return; }
Ih = Za("ventilacao", Ih);
var Jh = Kb.regraVent("aclive_min_pct", "ventilação: aclive");
if (Jh == null) nb("es8160.ventilacao_regras", "aclive mínimo da ventilação horizontal sem tabela: o trecho deitado saiu sem aclive", rb);
var Kh = Jh == null ? 0 : Jh / 100;
var Lh = Kb.regraVent("aclive_inicial_angulo_menor_pct", "ventilação: aclive do trecho inicial ligado em ângulo menor (4.3.16 b 2)");
if (Lh == null) nb("es8160.ventilacao_regras", "aclive do trecho inicial da ventilação ligada em ângulo menor (4.3.16 b 2) sem tabela: o trecho inicial saiu com o aclive mínimo", rb);
var Mh = Lh == null ? Kh : Math.max(Kh, Lh / 100), Nh = false;
var Oh = Lb.filter(function (ck) { return ck.op === "trecho" && ck.sistema !== "esgoto"; }).concat(j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (ck) { return ck.sistema !== "esgoto"; }));
var Ph = {}; Oh.forEach(function (ck) { if (ck.op === "trecho" && ck.ambParte === "espera_agua" && ck.p1 && ck.p2) { var dk = ck.continua === "p1" ? ck.p2 : ck.p1; Ph[o(dk.x) + "|" + o(dk.y) + "|" + o(dk.z)] = 1; } });
Oh = Oh.concat(Oh.filter(function (ck) {
if (ck.sistema !== "agua_fria" || !ck.p1 || !ck.p2 || Math.abs(ck.p1.x - ck.p2.x) + Math.abs(ck.p1.z - ck.p2.z) >= 1e-3) return false;
var dk = ck.p1.y >= ck.p2.y ? ck.p1 : ck.p2; return !!ck.continua || !!Ph[o(dk.x) + "|" + o(dk.y) + "|" + o(dk.z)];
}).map(function (ck) {
var dk = ck.p1.y >= ck.p2.y ? ck.p1 : ck.p2, ek = tb + Math.max(X(ib, "peDireito"), X(ib, "alturaSaidaVentilacao"));
var fk = b("HidBarrilete", "./hidbarrilete.js"), gk = Math.max(k(ck.dn, 0), k(fk && fk.GEO_BAR && fk.GEO_BAR.dnMinColuna, 0));
return { op: "trecho", id: String(ck.id) + ":prumada-coluna", sistema: "agua_fria", dn: gk, p1: { x: dk.x, y: dk.y, z: dk.z }, p2: { x: dk.x, y: ek, z: dk.z }, virtual: true };
}).filter(function (ck) { return ck.p2.y > ck.p1.y + s; }));
try {
var Qh = b("HidBarrilete", "./hidbarrilete.js"), Rh = k(Qh.GEO_BAR.dnMinColuna, 50);
var Sh = b("HidTracoInv", "./hidtracoinv.js"), Th = Sh && Sh.pisos ? j(Sh.pisos(Ib)) : [];
var Uh = function (ck) { return Th.filter(function (dk) { return dk < ck - X(ib, "peDireito") / 2; }).reduce(function (dk, ek) { return Math.max(dk, ek); }, tb); };
var Vh = j(Ib.instalacoes && Ib.instalacoes.trechos).reduce(function (ck, dk) {
return dk.sistema === "agua_fria" && dk.p1 && dk.p2 && String(dk.id).indexOf(sb + "-") !== 0 && J(dk.p1, dk.p2) <= 0.01 && Math.abs(dk.p1.y - dk.p2.y) > X(ib, "peDireito") ? Math.max(ck, dk.p1.y, dk.p2.y) : ck;
}, tb);
Qh.caixas(Ib, eb.avaliarFam).forEach(function (ck) {
[ck.S, ck.E].forEach(function (dk, ek) {
if (!dk) return; var fk = dk.x - ck.c.x, gk = dk.z - ck.c.z, hk = Math.sqrt(fk * fk + gk * gk); if (hk < s) return;
var ik = { x: o(dk.x + fk / hk * Qh.GEO_BAR.tocoSaida), y: dk.y, z: o(dk.z + gk / hk * Qh.GEO_BAR.tocoSaida) };
Oh.push({ op: "trecho", id: ck.id + ":reserva-" + ek, sistema: "agua_fria", dn: Rh, virtual: true, p1: { x: dk.x, y: dk.y, z: dk.z }, p2: ik });
Oh.push({ op: "trecho", id: ck.id + ":reserva-v" + ek, sistema: "agua_fria", dn: Rh, virtual: true, p1: { x: ik.x, y: Math.min(dk.y - s, o(Math.max(Uh(dk.y) + X(ib, "peDireito"), Vh))), z: ik.z }, p2: { x: ik.x, y: o(Math.max(dk.y, k(ck.yt, dk.y)) + Qh.GEO_BAR.ventAcima), z: ik.z } });
});
});
} catch (ck) { }
var Wh = "pvc_esgoto", Xh = sb + "-ve-", Yh = 0;
var Zh = X(ib, "alturaSaidaVentilacao"), _h = o(tb + Zh);
if (Vb && !Sc.ventilacao) { var $h = b("HidTracoInv", "./hidtracoinv.js"), ai = cb(Ib, tb, Rc, Kb); if (!ai.pend && ai.y > _h + s && $h && $h.pisos && $h.pisos(Ib).length <= 1) { _h = o(ai.y); Zh = o(_h - tb); } }
var bi = [];
if (Vb && !Sc.ventilacao) { var ci = b("HidTracoInv", "./hidtracoinv.js"), di = cb(Ib, tb, Rc, Kb); if (ci && ci.pisos && !di.continua && di.y > _h + s) { bi = ci.pisos(Ib).filter(function (ck) { return ck > tb + X(ib, "peDireito") / 2; }).map(function (ck) { return { y: ck, paredes: Y(Mb, ck, ib).paredes }; }); if (bi.length) { _h = o(di.y); Zh = o(_h - tb); } } }
var ei = j(kb.volumesFamilias(Ib, gb)).filter(function (ck) { return /caixa-dagua|reservatorio/.test(String(ck.famId)) && ck.y1 > tb + X(ib, "peDireito") / 2; });
function fi(ck, dk) { return ei.some(function (ek) { return ck.some(function (fk) { return J(fk.a, fk.b) <= Ri && Math.max(fk.a.y, fk.b.y) > ek.y0 && Math.min(fk.a.y, fk.b.y) < ek.y1 && Na(ek, fk.a, dk + 0.03); }); }); }
var gi = {}, hi = null;
function ii(ck, dk) {
var ek = ck.x + "," + ck.z + "," + dk; if (ek in gi) return gi[ek];
hi = hi || bi.map(function (fk) {
var gk = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
fk.paredes.forEach(function (hk) { var ik = k(hk.espessura, 0) / 2; [hk.p1, hk.p2].forEach(function (jk) { gk.x0 = Math.min(gk.x0, jk.x - ik); gk.x1 = Math.max(gk.x1, jk.x + ik); gk.z0 = Math.min(gk.z0, jk.z - ik); gk.z1 = Math.max(gk.z1, jk.z + ik); }); });
return gk;
});
return (gi[ek] = bi.some(function (fk, gk) {
var hk = hi[gk]; if (!fk.paredes.length || fk.paredes.some(function (ik) { return Ma(ck, ik.p1, ik.p2) + dk <= k(ik.espessura, 0) / 2 + s; })) return false;
return ck.x > hk.x0 - dk && ck.x < hk.x1 + dk && ck.z > hk.z0 - dk && ck.z < hk.z1 + dk;
}));
}
var ji = j(Ib.instalacoes && Ib.instalacoes.trechos).filter(function (ck) { return ck.sistema === "esgoto" && String(ck.id).indexOf(sb + "-") !== 0 && !ch[String(ck.id)]; });
var ki = { n: -1, v: null };
function li(ck, dk) {
for (var ek = 0; ek < ck.length; ek++) for (var fk = ek + 2; fk < ck.length; fk++) if (lb._int.segSeg3(ck[ek].a, ck[ek].b, ck[fk].a, ck[fk].b) - 2 * dk < X(ib, "folga") - s) return true;
var gk = ki.n === Lb.length && ki.v ? ki.v : (ki.n = Lb.length, ki.v = Lb.filter(function (hk) { return hk.op === "peca" && /^(caixa_sifonada|ralo_)/.test(String(hk.peca)); }).concat(j(Ib.instalacoes && Ib.instalacoes.pecas).filter(function (hk) { return /^(caixa_sifonada|ralo_)/.test(String(hk.peca)); })));
return gk.some(function (hk) { var ik = kb.PECAS[hk.peca] || {}, jk = k(ik.captura, 0) + dk, kk = k(hk.y, 0) - k(ik.prof, 0), lk = k(hk.y, 0); return ck.some(function (mk) { return lb._int.segSeg3(mk.a, mk.b, { x: hk.x, y: Math.min(Math.max(mk.a.y, kk), lk), z: hk.z }, { x: hk.x, y: Math.min(Math.max(mk.b.y, kk), lk), z: hk.z }) < jk && Math.min(mk.a.y, mk.b.y) <= lk && Math.max(mk.a.y, mk.b.y) >= kk; }); });
}
function mi(ck) {
return ck.reduce(function (dk, ek) {
var fk = J(ek.a, ek.b); if (!(fk > s) || Math.min(ek.a.y, ek.b.y) <= tb + s) return dk;
var gk = 0; [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (hk) { var ik = { x: ek.a.x + (ek.b.x - ek.a.x) * hk, z: ek.a.z + (ek.b.z - ek.a.z) * hk }; if (!Ob.some(function (jk) { return Ma(ik, jk.p1, jk.p2) <= k(jk.espessura, 0) / 2 + s; })) gk++; });
return dk + fk * gk / 5;
}, 0);
}
function ni(ck, dk, ek) {
var fk = fh.filter(function (ik) { return ik.pt && ek && ik.ref !== ek.ref && j(ek.dists).some(function (jk) { return jk.ref === ik.ref && !jk.ok; }); });
if (!fk.length) return false;
var gk = X(ib, "corredorDesconector"), hk = X(ib, "folga");
return ck.some(function (ik) {
var jk = J(ik.a, ik.b); if (!(jk > s) || Math.abs(ik.a.y - ik.b.y) > jk) return false;
var kk = (ik.b.x - ik.a.x) / jk, lk = (ik.b.z - ik.a.z) / jk;
return fk.some(function (mk) {
var nk = mk.pt.x - ik.a.x, ok = mk.pt.z - ik.a.z, pk = nk * kk + ok * lk, qk = Math.abs(-nk * lk + ok * kk), rk = dk * 2 + hk;
return pk > -rk && pk < jk + rk && qk <= gk;
});
});
}
function oi(ck, dk) {
var ek = b("HidCriterios", "./hidcriterios.js"); if (!ek || !ek.caixasAbertura) return false;
return j(Nb.aberturas).some(function (fk) { return ek.caixasAbertura(fk, ib).some(function (gk) { return ck.some(function (hk) { return !!ek._int.recorte(gk.caixa, hk.a, hk.b, dk, dk); }); }); });
}
function pi(ck, dk) { return Oh.some(function (ek) { if (ek.sistema === "ventilacao" || ek.sistema === "esgoto" || !ek.p1 || !ek.p2) return false; return ck.some(function (fk) { return lb._int.segSeg3(fk.a, fk.b, ek.p1, ek.p2) < dk + K(k(ek.dn, 0)) - s; }); }); }
function qi(ck, dk, ek, fk) { var gk = ib.afastamento; ib.afastamento = X(ib, "folga"); try { return Fi(ck, dk, ek, fk); } finally { if (gk === undefined) delete ib.afastamento; else ib.afastamento = gk; } }
function ri(ck, dk, ek, fk, gk) {
return (Math.min(ck.x, dk.x) - Math.max(ek.x, fk.x) > gk) || (Math.min(ek.x, fk.x) - Math.max(ck.x, dk.x) > gk) ||
(Math.min(ck.z, dk.z) - Math.max(ek.z, fk.z) > gk) || (Math.min(ek.z, fk.z) - Math.max(ck.z, dk.z) > gk) ||
(Math.min(ck.y, dk.y) - Math.max(ek.y, fk.y) > gk) || (Math.min(ek.y, fk.y) - Math.max(ck.y, dk.y) > gk);
}
var si = {}, ti = 0, ui = null, vi = "";
function wi(ck, dk, ek, fk, gk, hk, ik, jk) {
var kk = (gk || dk > 0 ? 1 : 0) + "#" + ck.a.x + "," + ck.a.y + "," + ck.a.z + "," + ck.b.x + "," + ck.b.y + "," + ck.b.z;
var lk = hk[kk]; if (lk !== undefined) return lk;
var mk = Math.min(ck.a.x, ck.b.x), nk = Math.max(ck.a.x, ck.b.x), ok = Math.min(ck.a.y, ck.b.y), pk = Math.max(ck.a.y, ck.b.y), qk = Math.min(ck.a.z, ck.b.z), rk = Math.max(ck.a.z, ck.b.z);
function sk(Rk, Sk) { var Tk = Rk.p1, Uk = Rk.p2; return (mk - Math.max(Tk.x, Uk.x) > Sk) || (Math.min(Tk.x, Uk.x) - nk > Sk) || (qk - Math.max(Tk.z, Uk.z) > Sk) || (Math.min(Tk.z, Uk.z) - rk > Sk) || (ok - Math.max(Tk.y, Uk.y) > Sk) || (Math.min(Tk.y, Uk.y) - pk > Sk); }
var tk = false, uk, vk = Ei(), wk = Math.max(ik, jk) + ek + 0.3, xk = wk <= xi ? Ai(1, vk) : null, yk = wk <= xi ? Ai(2, dh) : null;
var zk = xk ? Bi(xk, mk - wk, nk + wk, qk - wk, rk + wk) : null, Ak = yk ? Bi(yk, mk - wk, nk + wk, qk - wk, rk + wk) : null;
for (var Bk = 0, Ck = zk ? zk.length : vk.length; Bk < Ck && !tk; Bk++) {
uk = zk ? zk[Bk] : Bk;
var Dk = vk[uk], Ek = K(k(Dk.dn, 0)), Fk = (Dk.sistema === "agua_fria" ? ik : jk) - s, Gk = Fk + ek + Ek + 1e-9;
if (sk(Dk, Gk)) continue;
var Hk = fk && fk.some(function (Rk) { return Rk === Dk || (Rk && Rk.id != null && Rk.id === Dk.id); });
if (Hk && J(ck.b, Dk.p1) <= kb.TOL && J(ck.a, Dk.p1) > Ek + ek - s) continue;
if (Hk && (L(ck.b, Dk.p1) <= kb.TOL || L(ck.b, Dk.p2) <= kb.TOL) && ck.b.y <= Math.min(Dk.p1.y, Dk.p2.y) + Ek + 0.2 + s) continue;
if (lb._int.segSeg3(ck.a, ck.b, Dk.p1, Dk.p2) - ek - Ek < Fk) tk = true;
}
for (var Ik = 0, Jk = Ak ? Ak.length : dh.length; Ik < Jk && !tk; Ik++) {
uk = Ak ? Ak[Ik] : Ik;
var Kk = dh[uk];
if (gk && (Kk.id === gk.trecho || (gk.col && gk.col[Kk.id]))) continue;
if (!gk && dk === 0) continue;
var Lk = K(k(Kk.dn, 0)), Mk = jk - s, Nk = Mk + ek + Lk + 1e-9;
if (sk(Kk, Nk)) continue;
var Ok = ck.a;
if (gk && J(ck.a, gk.P) <= s) { var Pk = L(ck.a, ck.b); if (Pk <= gk.zona + s) continue; var Qk = gk.zona / Pk; Ok = { x: ck.a.x + (ck.b.x - ck.a.x) * Qk, y: ck.a.y + (ck.b.y - ck.a.y) * Qk, z: ck.a.z + (ck.b.z - ck.a.z) * Qk }; }
if (lb._int.segSeg3(Ok, ck.b, Kk.p1, Kk.p2) - ek - Lk < Mk) tk = true;
}
if (++ti > 400000) { si = {}; ti = 0; }
hk[kk] = tk; return tk;
}
var xi = 0.45, yi = 0.5, zi = {};
function Ai(ck, dk) {
var ek = zi[ck], fk = dk.length;
if (ek && ek.n === fk && ek.lista === dk) return ek;
ek = { n: fk, lista: dk, cel: {}, sel: {}, carimbo: 0, marca: new Array(fk) };
for (var gk = 0; gk < fk; gk++) {
var hk = dk[gk], ik = hk.p1, jk = hk.p2; if (!ik || !jk) { (ek.cel.solto = ek.cel.solto || []).push(gk); continue; }
var kk = Math.floor((Math.min(ik.x, jk.x) - xi) / yi), lk = Math.floor((Math.max(ik.x, jk.x) + xi) / yi), mk = Math.floor((Math.min(ik.z, jk.z) - xi) / yi), nk = Math.floor((Math.max(ik.z, jk.z) + xi) / yi);
for (var ok = kk; ok <= lk; ok++) for (var pk = mk; pk <= nk; pk++) { var qk = ok + "," + pk; (ek.cel[qk] = ek.cel[qk] || []).push(gk); }
}
zi[ck] = ek; return ek;
}
function Bi(ck, dk, ek, fk, gk) {
var hk = [], ik = ++ck.carimbo, jk = Math.floor(dk / yi), kk = Math.floor(ek / yi), lk = Math.floor(fk / yi), mk = Math.floor(gk / yi), nk, ok;
if (ck.cel.solto) for (nk = 0; nk < ck.cel.solto.length; nk++) { hk.push(ck.cel.solto[nk]); ck.marca[ck.cel.solto[nk]] = ik; }
for (var pk = jk; pk <= kk; pk++) for (var qk = lk; qk <= mk; qk++) { ok = ck.cel[pk + "," + qk]; if (ok) for (nk = 0; nk < ok.length; nk++) if (ck.marca[ok[nk]] !== ik) { ck.marca[ok[nk]] = ik; hk.push(ok[nk]); } }
return hk;
}
var Ci = null, Di = -1;
function Ei() { var ck = Lb.length; if (!Ci || Di !== ck) { Ci = Oh.concat(ji).concat(Lb.filter(function (dk) { return dk.op === "trecho" && dk.sistema === "ventilacao"; })); Di = ck; } return Ci; }
function Fi(ck, dk, ek, fk) {
var gk = X(ib, "afastamento"), hk = X(ib, "folga"), ik, jk = ui;
if (jk && jk.r === dk && jk.exceto === ek && jk.tomada === fk && jk.a === gk && jk.f === hk && jk.nv === Lb.length && jk.tr === dh.length && jk.ou === Oh.length && jk.es === ji.length && jk.exLen === (ek ? ek.length : 0) && jk.cz === vi && jk.m === si[jk.k]) {
for (ik = 0; ik < ck.length; ik++) if (wi(ck[ik], ik, dk, ek, fk, jk.m, gk, hk)) return true;
return false;
}
var kk = "";
if (ek) { for (ik = 0; ik < ek.length; ik++) { var lk = ek[ik]; if (!lk || lk.id == null) { kk = null; break; } kk += lk.id + ","; } }
var mk = "";
if (fk) mk = fk.trecho + "|" + fk.P.x + "," + fk.P.y + "," + fk.P.z + "|" + fk.zona + "|" + (fk.col ? Object.keys(fk.col).join(",") : "");
if (kk === null) {
var nk = si; si = {}; ti = 0;
try { var ok = {}; for (ik = 0; ik < ck.length; ik++) if (wi(ck[ik], ik, dk, ek, fk, ok, gk, hk)) return true; return false; } finally { si = nk; }
}
var pk = dk + "|" + gk + "|" + hk + "|" + kk + "|" + mk + "|" + Lb.length + "|" + dh.length + "|" + Oh.length + "|" + ji.length + vi;
var qk = si[pk] || (si[pk] = {});
ui = { r: dk, exceto: ek, tomada: fk, a: gk, f: hk, nv: Lb.length, tr: dh.length, ou: Oh.length, es: ji.length, exLen: ek ? ek.length : 0, cz: vi, k: pk, m: qk };
for (ik = 0; ik < ck.length; ik++) if (wi(ck[ik], ik, dk, ek, fk, qk, gk, hk)) return true;
return false;
}
var Gi = {};
function Hi(ck, dk) {
var ek = ck + "|" + (dk || 0); if (Gi.hasOwnProperty(ek)) return Gi[ek];
return (Gi[ek] = Ii(ck, dk));
}
function Ii(ck, dk) {
var ek = b("HidGeo", "./biminstgeo.js"); if (!ek || !ek.facesNo) return null;
var fk = Math.round(ck * 2000), gk = dk ? Math.max(fk, Math.round(dk * 2000)) : fk;
var hk = ek.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: fk }, [{ d: [0, -1, 0], chega: true, dn: fk }, { d: [1, 0, 0], chega: false, dn: fk }])[1], ik = ek.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: gk }, [{ d: [-1, 0, 0], chega: true, dn: gk }, { d: [0, 1, 0], chega: false, dn: gk }])[0];
if (hk == null || ik == null) return null;
var jk = null; try { jk = ek.cotasConexao("pvc_esgoto", "luva", fk); } catch (kk) { jk = null; }
return hk + ik + 2 * (jk ? (jk.pb2 || jk.pb || 0) / 1000 : 0);
}
function Ji(ck, dk, ek, fk, gk) {
var hk = null, ik = null, jk = null, kk = X(ib, "passoParede"), lk = Math.round(X(ib, "deslizeParede") / kk), mk = lk * 2;
var nk = K(ck.dnEs) + dk + X(ib, "folga"), ok = K(ck.dnEs);
var pk = b("HidGeo", "./biminstgeo.js"), qk = dk * 2 * 1000;
var rk = c(), sk = k(ck.dnEs, 0) > qk + 0.5 && !!(rk && rk.conexaoNoCatalogo && rk.conexaoNoCatalogo("pvc_esgoto", "juncao_reducao", String(k(ck.dnEs, 0)) + "x" + String(Math.round(qk))));
var tk = pk && pk.facesNo ? (function () { var Gk = pk.facesNo({ tipo: sk ? "juncao" : "te", material: "pvc_esgoto", dn: ck.dnEs }, [{ d: [1, 0, 0], passante: true, dn: ck.dnEs }, { d: [0, 1, 0], chega: false, dn: qk }])[1], Hk = pk.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: qk }, [{ d: [0, -1, 0], chega: true, dn: qk }, { d: [1, 0, 0], chega: false, dn: qk }])[0]; return Gk != null && Hk != null ? Gk + Hk : null; })() : null;
var uk = {}, vk = { i: 0 }, wk = Za("ventilacao", qk + 1);
var xk = pk && pk.facesNo && wk ? (function () { var Gk = pk.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: qk }, [{ d: [0, -1, 0], chega: true, dn: qk }, { d: [1, 0, 0], chega: false, dn: qk }])[1], Hk = pk.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: wk }, [{ d: [-1, 0, 0], chega: true, dn: wk }, { d: [0, 1, 0], chega: false, dn: wk }])[0]; return Gk != null && Hk != null ? Gk + Hk + G : null; })() : null;
var yk = pk && pk.facesNo ? (function () { var Gk = pk.facesNo({ tipo: "joelho45", material: "pvc_esgoto", dn: qk }, [{ d: [Math.SQRT1_2, -Math.SQRT1_2, 0], chega: true, dn: qk }, { d: [-1, 0, 0], chega: false, dn: qk }])[1], Hk = pk.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: qk }, [{ d: [1, 0, 0], chega: true, dn: qk }, { d: [0, 0, 1], chega: false, dn: qk }])[0]; return Gk != null && Hk != null ? Gk + Hk + G : null; })() : null;
var zk = pk && pk.facesNo ? (function () { var Gk = Math.SQRT1_2, Hk = pk.facesNo({ tipo: "juncao", material: "pvc_esgoto", dn: ck.dnEs }, [{ d: [1, 0, 0], passante: true, dn: ck.dnEs }, { d: [-Gk, Gk, 0], chega: false, dn: qk }])[1], Ik = pk.facesNo({ tipo: "joelho45", material: "pvc_esgoto", dn: qk }, [{ d: [Gk, -Gk, 0], chega: true, dn: qk }, { d: [-1, 0, 0], chega: false, dn: qk }])[0]; return Hk != null && Ik != null ? (Hk + Ik) * Gk + G : null; })() : null;
var Ak = pk && pk.facesNo ? (function () { var Gk = pk.facesNo({ tipo: "joelho90", material: "pvc_esgoto", dn: qk }, [{ d: [0, -1, 0], chega: true, dn: qk }, { d: [1, 0, 0], chega: false, dn: qk }]); return Gk[0] != null && Gk[1] != null ? Gk[0] + Gk[1] + G : null; })() : null;
function Bk(Gk, Hk) { var Ik = JSON.stringify([Gk, Hk.map(function (Jk) { return [Math.round(Jk.d[0] * 1e3), Math.round(Jk.d[1] * 1e3), Math.round(Jk.d[2] * 1e3), Jk.chega, Jk.passante, Jk.dn]; })]); if (!uk[Ik]) uk[Ik] = pk.facesNo(Gk, Hk); return uk[Ik]; }
function Ck(Gk, Hk, Ik) {
if (!pk || !pk.facesNo) return 0;
var Jk = [], Kk = [];
Gk.forEach(function (_k) { var $k = _k.b.x - _k.a.x, al = _k.b.y - _k.a.y, bl = _k.b.z - _k.a.z, cl = Math.sqrt($k * $k + al * al + bl * bl); if (cl > s) { Jk.push(cl); Kk.push([$k / cl, al / cl, bl / cl]); } });
if (!Jk.length) return 0;
function Lk(_k) { var $k = Kk[_k], al = Kk[_k + 1], bl = Math.max(-1, Math.min(1, $k[0] * al[0] + $k[1] * al[1] + $k[2] * al[2])); return Math.acos(bl) * 180 / Math.PI; }
var Mk = 1, Nk = 67.5, Ok = [], Pk = [];
var Qk = ck.fluxo ? [ck.fluxo.x, 0, ck.fluxo.z] : [1, 0, 0];
Ok[0] = Bk({ tipo: Hk || sk ? "juncao" : "te", material: "pvc_esgoto", dn: ck.dnEs }, [{ d: Qk, passante: true, dn: ck.dnEs }, { d: Kk[0], chega: false, dn: qk }])[1];
for (var Rk = 0; Rk + 1 < Jk.length; Rk++) {
var Sk = Lk(Rk); if (Sk <= Mk) { Pk[Rk] = 0; Ok[Rk + 1] = 0; continue; }
var Tk = !Ik && Rk + 1 === Jk.length - 1 && wk ? wk : qk, Uk = Tk !== qk ? Bk({ tipo: Sk <= Nk ? "joelho45" : "joelho90", material: "pvc_esgoto", dn: Tk }, [{ d: [-Kk[Rk][0], -Kk[Rk][1], -Kk[Rk][2]], chega: true, dn: Tk }, { d: Kk[Rk + 1], chega: false, dn: Tk }]) : null;
var Vk = Bk({ tipo: Sk <= Nk ? "joelho45" : "joelho90", material: "pvc_esgoto", dn: qk }, [{ d: [-Kk[Rk][0], -Kk[Rk][1], -Kk[Rk][2]], chega: true, dn: qk }, { d: Kk[Rk + 1], chega: false, dn: qk }]);
if (Uk) Vk = [Math.max(k(Vk[0], 0), k(Uk[0], 0)), Math.max(k(Vk[1], 0), k(Uk[1], 0))];
Pk[Rk] = Vk[0]; Ok[Rk + 1] = Vk[1];
}
var Wk = Jk.length - 1;
Pk[Wk] = Ik ? Bk({ tipo: "te", material: "pvc_esgoto", dn: Ik }, [{ d: [0, 1, 0], passante: true, dn: Ik }, { d: [-Kk[Wk][0], -Kk[Wk][1], -Kk[Wk][2]], chega: true, dn: qk }])[1] : 0;
var Xk = 0; vk.i = 0; vk.f0 = 0;
for (var Yk = 0; Yk < Jk.length; Yk++) { var Zk = k(Ok[Yk], 0) + k(Pk[Yk], 0) - Jk[Yk]; if (Yk === 0) vk.f0 = Zk; if (Zk > Xk) { Xk = Zk; vk.i = Yk; } }
return Xk;
}
function Dk() { Ob.forEach(function (Gk) {
if (k(Gk.espessura, 0) < 2 * dk + s) return;
var Hk = Gk.shaftCv ? { x: Gk.shaftCv.x, z: Gk.shaftCv.z } : _a(ck.P, Gk, k(Gk.espessura, 0) / 2); if (!Hk) return;
var Ik = j(Le).length ? J(ck.P, Hk) < X(ib, "margemNo") : J(ck.P, Hk) + Math.max(dk, k(gk, 0)) + (!Oi && dk >= K(50) - s ? Ki : 0) <= k(Gk.espessura, 0) / 2 + s;
if (Ik) Hk = { x: ck.P.x, z: ck.P.z };
var Jk = Gk.p2.x - Gk.p1.x, Kk = Gk.p2.z - Gk.p1.z, Lk = Math.sqrt(Jk * Jk + Kk * Kk), Mk = { x: Jk / Lk, z: Kk / Lk };
var Nk = !Gk.shaftCv && fk && fk.col ? ((fk.col.p1.x - Hk.x) * Mk.x + (fk.col.p1.z - Hk.z) * Mk.z) / kk : NaN;
for (var Ok = -lk; Ok <= lk + 1; Ok++) {
if (Ok > lk && !(Math.abs(Nk) <= lk)) continue;
if (Gk.shaftCv && Ok !== 0 && !(Gk.emL && Math.abs(Ok) === 1)) continue;
var Pk = Gk.shaftCv ? 0 : Ok > lk ? Nk : Ok, Qk = { x: o(Hk.x + Mk.x * Pk * kk), z: o(Hk.z + Mk.z * Pk * kk) }, Rk = (Qk.x - Gk.p1.x) * Mk.x + (Qk.z - Gk.p1.z) * Mk.z;
if (Rk < X(ib, "afastParede") || Rk > Lk - X(ib, "afastParede")) continue;
for (var Sk = 0; Sk < 2; Sk++) {
var Tk = Ok === 0 || Ik ? null : Gk.shaftCv ? (Ok > 0 ? { x: ck.P.x, z: Qk.z } : { x: Qk.x, z: ck.P.z }) : { x: o(ck.P.x + (Qk.x - Hk.x)), z: o(ck.P.z + (Qk.z - Hk.z)) };
var Uk = Tk ? J(ck.P, Tk) : 0, Vk = J(Tk || ck.P, Qk), Wk = Uk + Vk;
if (Tk && Ak != null && (Uk < Ak || Vk < Ak)) continue;
var Xk = tb - X(ib, "cobrimento") - dk - Wk * Kh - ck.P.y;
if (Sk === 1 && (Vb || !(Wk > s && Xk > nk + s))) continue;
var Yk = Wk <= s ? nk : (Sk === 1 ? Xk : Math.min(nk, Xk)), Zk = Kh;
if (Wk > s && tk != null && Yk >= nk - s && Yk < tk + G && tk + G <= Xk + s) Yk = tk + G;
var _k = false;
if (Wk > s && Yk < nk - s) {
var $k = Math.min(nk, tb - X(ib, "cobrimento") - dk - Wk * Mh - ck.P.y);
if ($k >= ok - s) { Zk = Mh; Yk = $k; } else _k = Mh > Kh + s;
}
if (Yk < ok - s) continue;
var al = { x: ck.P.x, y: p(ck.P.y + Yk), z: ck.P.z }, bl = false, cl = null;
var dl = 0;
var el = (!Vb && Wk > s && tk != null && zk != null && tk + G > Xk + s && Yk >= nk - s);
if (Wk > s && (Yk < nk - s || el) && ck.fluxo) {
var fl = el ? Math.max(nk, zk) : nk;
dl = yk != null ? yk : 0;
for (var gl = 0; gl < 2; gl++) {
var hl = { x: ck.P.x - ck.fluxo.x * (Yk + dl), z: ck.P.z - ck.fluxo.z * (Yk + dl) }, il = (Qk.x - hl.x) * Mk.x + (Qk.z - hl.z) * Mk.z;
var jl = { x: o(hl.x + Mk.x * il), z: o(hl.z + Mk.z * il) }, kl = J(hl, jl), ll = J(jl, Qk);
var ml = Math.min(fl, tb - X(ib, "cobrimento") - dk - (dl + kl + ll) * Zk - ck.P.y);
if (ml < ok - s) { Yk = -1; break; }
Yk = ml; Tk = kl > s && ll > s ? jl : null; Uk = Tk ? kl : 0; Vk = Tk ? ll : kl + ll; Wk = kl + ll;
}
if (Yk < ok - s) continue;
al = { x: o(ck.P.x - ck.fluxo.x * Yk), y: p(ck.P.y + Yk), z: o(ck.P.z - ck.fluxo.z * Yk) }; bl = true;
if (dl > s) cl = { x: o(al.x - ck.fluxo.x * dl), y: q(al.y + dl * Zk), z: o(al.z - ck.fluxo.z * dl) };
if (Tk && Ak != null && (Uk < Ak || Vk < Ak)) continue;
}
var nl = cl || al;
var ol = Tk ? q(nl.y + Uk * Zk) : nl.y, pl = Wk > X(ib, "margemNo") ? q(nl.y + Wk * Zk) : nl.y;
if (Wk > s && pl > tb - X(ib, "cobrimento") - dk + s) continue;
if (Nb.aberturas.some(function (Ql) { return Ql.tipo === "porta" && Ma(Qk, Ql.p1, Ql.p2) < X(ib, "raioPorta"); })) continue;
if (Wk > s && !Tk && Hi(dk, gk) != null && J(nl, Qk) < Hi(dk, gk) - s) continue;
if (Wk > s && ((Ik && Ok !== 0) || fk || gk) && dh.some(function (Ql) { return Ql.id !== ck.trecho && lb._int.segSeg3(nl, Tk ? { x: Tk.x, y: ol, z: Tk.z } : { x: Qk.x, y: pl, z: Qk.z }, Ql.p1, Ql.p2) - dk - K(k(Ql.dn, 0)) < X(ib, "folga") - s; })) continue;
var ql = { x: Qk.x, y: ek(Qk), z: Qk.z }, rl = [{ a: ck.P, b: al }];
if (cl) rl.push({ a: al, b: cl });
if (Wk <= s) { rl = [{ a: ck.P, b: ql }]; pl = ck.P.y; }
else {
if (Tk) rl.push({ a: nl, b: { x: Tk.x, y: ol, z: Tk.z } });
if (J(Tk || nl, Qk) > s) rl.push({ a: Tk ? { x: Tk.x, y: ol, z: Tk.z } : nl, b: { x: Qk.x, y: pl, z: Qk.z } });
rl.push({ a: { x: Qk.x, y: Tk && J(Tk, Qk) <= s ? ol : pl, z: Qk.z }, b: ql });
}
if (rl.some(function (Ql) { return [Ql.a, Ql.b].some(function (Rl) { return rh.some(function (Sl) { return J(Rl, Sl) <= k((kb.PECAS[Sl.peca] || {}).captura, 0) + dk + X(ib, "folga"); }); }); })) continue;
var sl = fk ? fk(ql) : null; if (fk && !sl) continue;
if (sl && sl.L > s && fk.col) {
var tl = Hi(dk, K(k(fk.col.dn, dk * 2000))); if (tl != null && sl.segs.some(function (Ql) { return J(Ql.a, Ql.b) < tl - s; })) continue;
if (rl.some(function (Ql) { return lb._int.segSeg3(Ql.a, Ql.b, fk.col.p1, fk.col.p2) < dk + K(k(fk.col.dn, dk * 2000)) + X(ib, "folga") - s; })) continue;
}
if (hk && ck.viol * 1000 + Wk + (Tk ? X(ib, "pesoCurva") : 0) + (sl ? sl.L : 0) + ck.s * 0.01 + (_k ? 100 : 0) - 1e-9 >= hk.nota - s) continue;
if (oi(rl.concat(sl ? sl.segs : []), dk)) continue;
var ul = { trecho: ck.trecho, P: ck.P, zona: K(ck.dnEs) + 2 * dk + X(ib, "folga") };
var vl = rl.concat(sl ? sl.segs : []), wl = Fi(vl, dk, sl ? sl.exceto : null, ul) || li(vl, dk) || (!!gk && Fi(rl.slice(-1), gk, null, ul)), xl = 0;
if (wl) {
var yl = rl[rl.length - 1], zl = [], Al = jk || X(ib, "passoParede"), Bl = jk ? Math.round(X(ib, "deslizeParede") * 2 / jk) : Math.ceil(Lk / Al);
Oh.forEach(function (Ql) {
var Rl = Ql.sistema === "agua_fria" ? X(ib, "afastamento") : X(ib, "folga");
if (Ma(Ql.p1, Gk.p1, Gk.p2) > k(Gk.espessura, 0) + Rl && Ma(Ql.p2, Gk.p1, Gk.p2) > k(Gk.espessura, 0) + Rl) return;
var Sl = p(Math.min(Ql.p1.y, Ql.p2.y) - dk - K(k(Ql.dn, 0)) - Rl - Bl * Al * Kh);
if (Sl > yl.a.y + X(ib, "margemNo") * 2 && Sl < yl.b.y && zl.indexOf(Sl) < 0) zl.push(Sl);
});
zl.sort(function (Ql, Rl) { return Rl - Ql; });
var Cl = null;
var Dl = rl.slice(0, -1), El = {}, Fl = function (Ql) { return !Ql || Ql.every(function (Rl) { return Rl && Rl.id != null; }); };
var Gl = function (Ql, Rl, Sl) { if (!Fl(Sl)) return Fi(Rl, dk, Sl, ul); var Tl = Ql + "|" + (Sl ? Sl.map(function (Ul) { return Ul.id; }).join(",") : ""); return Tl in El ? El[Tl] : (El[Tl] = Fi(Rl, dk, Sl, ul)); };
if (!(!fk && Gl("fixo", Dl, null))) zl.some(function (Ql) {
if (!fk && Gl(Ql, [{ a: yl.a, b: { x: Qk.x, y: Ql, z: Qk.z } }], null)) return false;
for (var Rl = 1; Rl <= Bl && !Cl; Rl++) for (var Sl = -1; Sl <= 1 && !Cl; Sl += 2) {
if (xk != null && Rl * Al < xk) continue;
var Tl = Sl * Rl * Al, Ul = { x: o(Qk.x + Mk.x * Tl), z: o(Qk.z + Mk.z * Tl) }, Vl = (Ul.x - Gk.p1.x) * Mk.x + (Ul.z - Gk.p1.z) * Mk.z;
if (Vl < X(ib, "afastParede") || Vl > Lk - X(ib, "afastParede")) continue;
if (bi.length && ii(Ul, dk)) continue;
var Wl = q(Ql + Math.abs(Tl) * Kh), Xl = { x: Qk.x, y: Ql, z: Qk.z }, Yl = { x: Ul.x, y: Wl, z: Ul.z };
var Zl = { x: Ul.x, y: ek(Ul), z: Ul.z }, _l = rl.slice(0, -1).concat([{ a: yl.a, b: Xl }, { a: Xl, b: Yl }, { a: Yl, b: Zl }]);
var $l = fk ? fk(Zl) : null; if (fk && !$l) continue;
var am = $l ? $l.exceto : null;
if (Zl.y > Wl + X(ib, "margemNo") && !Gl("fixo", Dl, am) && !Gl(Ql, [_l[_l.length - 3]], am) && !Fi(_l.slice(-2).concat($l ? $l.segs : []), dk, am, ul) && !(gk && Fi(_l.slice(-1), gk, null, ul)) && !oi(_l.concat($l ? $l.segs : []), dk) && !ni(_l.concat($l ? $l.segs : []), dk, ck)) Cl = { segs: _l, L: Math.abs(Tl), top: Zl, extra: $l };
}
return !!Cl;
});
if (Cl) { rl = Cl.segs; ql = Cl.top; sl = Cl.extra; wl = false; xl = Cl.L; }
}
var Hl = xl ? rl.concat(sl ? sl.segs : []) : vl;
var Il = wl && qi(Hl, dk, sl ? sl.exceto : null, ul);
if (ik && (wl || Gk !== ik)) continue;
var Jl = ni(Hl, dk, ck), Kl = bi.length > 0 && ii(ql, dk), Ll = ei.length > 0 && fi(Hl, dk);
var Ml = (Ll ? B / 2 : 0) + (Kl ? B : 0) + ck.viol * 1000 + (Il ? C : 0) + (wl || (xl && li(Hl, dk)) || Jl ? ((wl && !Il) || (ik && !(xl && li(Hl, dk))) ? D : 100) : 0) + Wk + (Tk ? X(ib, "pesoCurva") : 0) + (xl ? xl + X(ib, "pesoCurva") * 2 : 0) + (sl ? sl.L : 0) + ck.s * 0.01 + (_k ? 100 : 0) + (!Oi && mi(Hl) > X(ib, "margemNo") ? A : 0) + (!Oi && Ma(Qk, Gk.p1, Gk.p2) + dk > k(Gk.espessura, 0) / 2 + y ? z : 0);
var Nl = hk && Ml >= hk.nota - s ? 0 : Ck(Hl, bl, fk ? (sl && sl.dn > 0 ? sl.dn : (Oi ? k(Oi.dn, qk) : qk)) : null) + G;
var Ol = vk.i, Pl = vk.f0;
if (Nl > F) Ml += H;
if (Pl > F) Ml += w;
if (!hk || Ml < hk.nota - s) hk = { c: ck, q: Qk, canto: Tk, yC: ol, yW: pl, Lh: Wk, top: ql, bate: wl, nota: Ml, extra: sl, segs: rl, w: Gk, semCima: Kl, hTe: o(al.y - ck.P.y), soAgua: wl && !Il && Jl, desvio: xl, angMenor: bl, faltaEncaixe: Nl, faltaOnde: Ol, falta0: Pl, aclive: Zk, semIni: _k, porCima: Sk === 1 };
}
}
}); }
Dk();
if (hk && hk.desvio && !ib.rapido) { var Ek = lk; lk = Math.max(lk, Math.round(x / kk)); Dk(); lk = Ek; }
if ((!hk || hk.bate) && lk < mk && !ib.rapido) { lk = mk; Dk(); }
if (hk && !Oi && !ib.rapido && dk >= K(50) - s && (hk.bate || hk.faltaEncaixe - G > F)) {
jk = ib.rapido ? 0.05 : 0.01; lk = mk; Dk();
}
if (hk && hk.soAgua) {
var Fk = hk; hk = null; ik = Fk.w; Dk(); ik = null;
if (!hk || hk.nota >= Fk.nota + D) hk = Fk;
}
return hk;
}
var Ki = 0.003;
function Li(ck, dk) {
if (!ck || ck.bate || k(ck.c && ck.c.dnEs, 0) < dk - s || !Mi(ck)) return false;
var ek = Hi(K(dk)); if (ek == null) return true;
ek += (typeof process !== "undefined" && process.env && Number(process.env.HID_PERNA50_EXTRA)) || 0;
var fk = ck.segs.concat(ck.extra && ck.extra.segs ? ck.extra.segs : []);
return fk.every(function (gk, hk) { return hk === fk.length - 1 || L(gk.a, gk.b) >= ek - s; });
}
function Mi(ck) {
if (!ck || !ck.segs || ck.bate || ck.semIni || ck.semCima) return false;
if (ck.faltaEncaixe - G > F) return false;
var dk = ck.segs.concat(ck.extra && ck.extra.segs ? ck.extra.segs : []);
return !pi(dk, K(50)) && !li(dk, K(50));
}
var Ni = null, Oi = Sc.ventilacao || null, Pi = null;
var Qi = {}, Ri = 0.01, Si = t, Ti = 0.13;
var Ui = [0]; for (var Vi = 1; Vi <= (ib.rapido ? 5 : 15); Vi++) { Ui.push(Vi / 10); Ui.push(-Vi / 10); }
var Wi = b("HidGeo", "./biminstgeo.js"), Xi = null, Yi = 60;
function Zi(ck) {
if (!ck.segs.length) return false;
var dk = ck.segs[ck.segs.length - 1], ek = o(Rc.y); if (!(ek > dk.a.y + X(ib, "margemNo") && ek < dk.b.y - X(ib, "margemNo"))) return false;
ck.segs.pop(); var fk = { x: dk.a.x, y: ek, z: dk.a.z }; ck.segs.push({ a: dk.a, b: fk }); ck.segs.push({ a: fk, b: dk.b });
return true;
}
function _i() { nb("amb.ventilacao", "nenhum ponto horizontal do ramal de " + fh[0].ref + " dentro da distância máxima da NBR 8160 (e a pelo menos 2 × DN do desconector) para ligar a ventilação, e na descida do aparelho ela também não tem por onde subir dentro da parede", [fh[0].el || fh[0].ref]); }
function $i(ck, dk, ek) {
var fk = null;
fh.some(function (gk) {
if (gk.caixa || gk.bacia || !gk.pt) return false;
var hk = j(kb.PECAS.terminal_ventilacao && kb.PECAS.terminal_ventilacao.dns).map(Number).sort(function (jk, kk) { return jk - kk; }).filter(function (jk) { return jk >= Ih - s; })[0];
var ik = _j(gk, Ih, ck ? dk : _h, ck, ck ? null : hk);
if (!ik) return false;
fh.forEach(function (jk) { if (!ik.c.dists.some(function (kk) { return kk.ref === jk.ref; })) ik.c.dists.push({ ref: jk.ref, el: jk.el || jk.ref, L: null, limite: jk.limite, dn: jk.dn, ok: false }); });
ik.reserva = gk.ref; fk = ik; return true;
});
if (fk && !ek) pb("amb.ventilacao.na_descida", "Ventilação de " + fk.reserva + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a): o ramal não tem por onde subir dentro de uma parede.");
return fk;
}
function aj(ck) {
var dk = function (ek) {
if (J(ek, ck.p1) <= kb.TOL && Math.abs(ek.y - ck.p1.y) <= kb.TOL) return { segs: [], L: 0, fim: { x: ck.p1.x, y: ck.p1.y, z: ck.p1.z }, exceto: [ck].concat(bj(ck)), dn: null };
var fk = cj(ck, ek, true); if (!fk || !pi(fk.segs, K(Ih))) return fk;
var gk = cj(ck, ek, false); return gk && !pi(gk.segs, K(Ih)) ? gk : fk;
};
dk.col = ck; return dk;
}
function bj(ck) { return Oh.filter(function (dk) { return dk.sistema === "ventilacao" && dk.p1 && dk.p2 && [dk.p1, dk.p2].some(function (ek) { return L(ek, ck.p1) <= kb.TOL; }); }); }
function cj(ck, dk, ek) {
var fk = { x: ck.p1.x, z: ck.p1.z }, gk = Math.abs(ek ? fk.x - dk.x : fk.z - dk.z), hk = Math.abs(ek ? fk.z - dk.z : fk.x - dk.x);
var ik = { x: ek ? fk.x : dk.x, y: q(dk.y + gk * Kh), z: ek ? dk.z : fk.z }, jk = { x: fk.x, y: q(ik.y + hk * Kh), z: fk.z };
if (jk.y > ck.p2.y - X(ib, "margemNo") || jk.y < ck.p1.y + X(ib, "margemNo")) return null;
var kk = []; if (gk > s) kk.push({ a: dk, b: ik }); if (hk > s) kk.push({ a: gk > s ? ik : dk, b: jk });
return { segs: kk, L: gk + hk, fim: jk, exceto: [ck], dn: ck.dn != null ? k(ck.dn, 0) : null };
}
var dj = null, ej = null;
function fj(ck) {
if (!(ck && ck.faltaEncaixe - G > F)) return;
var dk = Math.round((ck.faltaEncaixe - G) * 1000), ek = !ck.faltaOnde;
nb("amb.ventilacao_encaixe", "a ventilação de " + fh[0].ref + " (ambiente " + sb + "): faltam " + dk + " mm entre as conexões — " + (ek ? "sem altura sob o piso para o tê/junção do ramal + o joelho da ventilação" : "sem comprimento entre os joelhos do caminho até a coluna e o tê da coluna") + " (as peças se sobrepõem no 3D): " + (ek ? "aprofunde o ramal/rebaixo ou suba a ventilação direto na parede" : "afaste a subida da coluna (ou ligue direto nela) à mão"), rb, { tipo: "ajustar", ids: rb, ambiente: sb, faltaMm: dk, noRamal: ek, falta0Mm: Math.round(k(ck.falta0, 0) * 1000), yTomada: ck.c && ck.c.P ? ck.c.P.y : null, dnEs: ck.c ? ck.c.dnEs : null, piso: tb, cobrimento: X(ib, "cobrimento"), reserva: k(Ke.reservaVentilacao, 0) });
}
function gj(ck) { if (ck && ck.desvio > s) pb("amb.ventilacao.desvio", "A subida da ventilação de " + fh[0].ref + " anda " + W(ck.desvio) + " cm ao lado na parede para passar fora do tubo que cruza o eixo dela (sem atravessá-lo)."); }
if (Oi) {
Pi = { id: Oi.id, p1: { x: Oi.x, y: Oi.yBase, z: Oi.z }, p2: { x: Oi.x, y: Oi.yTopo, z: Oi.z } };
var hj = o(Rc.y - X(ib, "margemNo") * 2 - K(Ih));
var ij = null;
if (Vb && Oi.yBase > tb + X(ib, "margemNo") && !Ob.some(function (ck) { return ck.shaftCv; })) {
var jj = X(ib, "afastParede") + X(ib, "margemNo"); ij = { id: sb + "-pe-cv", p1: { x: o(Oi.x - jj), z: Oi.z }, p2: { x: o(Oi.x + jj), z: Oi.z }, espessura: 2 * K(Ih) + 2 * X(ib, "folga"), base: tb, altura: X(ib, "peDireito"), shaft: true, shaftCv: { x: Oi.x, z: Oi.z }, emL: true };
Ob.push(ij);
}
Ah.forEach(function (ck) { var dk = Ji(ck, K(Ih), function (ek) { return ij && J(ek, Oi) <= kb.TOL ? Oi.yBase : p(hj - (Math.abs(ek.x - Oi.x) + Math.abs(ek.z - Oi.z)) * Kh); }, aj(Pi)); if (dk && (!Ni || dk.nota < Ni.nota - s)) Ni = dk; });
if (ij) Ob.splice(Ob.indexOf(ij), 1);
if (!Ni) Ni = $i(Pi, hj);
if (!Ni && Fh) { _i(); return; }
if (!Ni) { nb("amb.ventilacao", "sem caminho livre do ramal de " + fh[0].ref + " até a coluna de ventilação " + Oi.id + " — ponha à mão", rb, { tipo: "ajustar", ids: [Oi.id] }); return; }
dj = Ni.extra.fim.y;
fj(Ni); gj(Ni);
} else {
var kj = j(kb.PECAS.terminal_ventilacao && kb.PECAS.terminal_ventilacao.dns).map(Number).sort(function (ck, dk) { return ck - dk; }), lj = kj.filter(function (ck) { return ck >= Ih - s; })[0], mj = Ih;
var nj = null;
if (lj != null && lj > Ih + s) Ah.forEach(function (ck) {
if (k(ck.dnEs, 0) < lj - s) return;
var dk = Ji(ck, K(lj), function () { return _h; }); if (Mi(dk) && (!nj || dk.nota < nj.nota - s)) nj = dk;
});
if (!nj && lj != null && lj > Ih + s) fh.some(function (ck) {
if (ck.caixa || ck.bacia || !ck.pt) return false;
if (!j(ck.cam).some(function (fk) { return k(fk.e.t.dn, 0) >= lj - s; })) return false;
var dk = Ih; Ih = lj; var ek = null; try { ek = _j(ck, lj, _h, null, lj); } finally { Ih = dk; }
if (!Li(ek, lj)) return false;
fh.forEach(function (fk) { if (!ek.c.dists.some(function (gk) { return gk.ref === fk.ref; })) ek.c.dists.push({ ref: fk.ref, el: fk.el || fk.ref, L: null, limite: fk.limite, dn: fk.dn, ok: false }); });
ek.reserva = ck.ref; nj = ek; return true;
});
if (nj && nj.reserva) pb("amb.ventilacao.na_descida", "Ventilação de " + nj.reserva + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), em DN " + lj + " inteiro: do ramal a subida DN " + lj + " não tem posição livre (3 cm do esgoto, 10 cm da água) nesta parede.");
if (nj) { Ni = nj; Ih = lj; pb("amb.ventilacao.dn_terminal", "Ventilação de " + (nj.reserva || fh[0].ref) + " em DN " + lj + " da tomada ao terminal (decisão de projeto 13/11/2026: depois da caixa sifonada a ventilação é DN " + lj + " sempre; a Tabela 8 dava o mínimo DN " + mj + "): caminho escolhido já com o tubo e as conexões DN " + lj + ", sem redução no teto."); }
else Ah.forEach(function (ck) { var dk = Ji(ck, K(Ih), function () { return _h; }); if (dk && (!Ni || dk.nota < Ni.nota - s)) Ni = dk; });
var oj = function (ck) {
if (!ck || !ck.segs || !ck.segs.length) return false;
var dk = Oh.filter(function (mk) { return /^agua/.test(String(mk.sistema)) && mk.p1 && mk.p2; });
var ek = function (mk) { var nk = Infinity; ck.segs.forEach(function (ok) { dk.forEach(function (pk) { nk = Math.min(nk, lb._int.segSeg3(ok.a, ok.b, pk.p1, pk.p2) - mk - K(k(pk.dn, 0))); }); }); return nk; };
var fk = 0.10, gk = 0.03, hk = ek(K(Ih)), ik = ek(K(lj));
var jk = ck.segs.every(function (mk, nk) { return nk === ck.segs.length - 1 || L(mk.a, mk.b) >= 0.20 - s; });
var kk = Lb.filter(function (mk) { return mk.op === "trecho" && mk.sistema === "esgoto" && String(mk.id) !== String(ck.c && ck.c.trecho); }).concat(ji);
var lk = Infinity; ck.segs.forEach(function (mk, nk) { kk.forEach(function (ok) { if (!ok.p1 || !ok.p2) return; if (nk === 0 && (L(mk.a, ok.p1) < 0.01 || L(mk.a, ok.p2) < 0.01)) return; lk = Math.min(lk, lb._int.segSeg3(mk.a, mk.b, ok.p1, ok.p2) - K(lj) - K(k(ok.dn, 0))); }); });
return jk && lk >= gk - s && !ck.bate && (ik >= fk - s || (hk < fk - s && ik >= hk - (K(lj) - K(Ih)) - s && ik > 2 * s));
};
if (Ni && lj != null && lj > Ih + s) {
var pj = oj(Ni) ? Ni : null;
if (!pj) Ah.forEach(function (ck) { var dk = Ji(ck, K(lj), function () { return _h; }); if (dk && oj(dk) && (!pj || dk.nota < pj.nota - s)) pj = dk; });
if (!pj) ob("a ventilação de " + fh[0].ref + " ficou em DN " + mj + " na parede, com a redução " + lj + " × " + mj + " acima do teto: o DN " + lj + " (o do terminal e o que o dimensionamento pede) não cabe nessa parede com 10 cm livres da água, 3 cm de outro esgoto e as pernas das conexões. Para DN " + lj + " inteiro, afaste a descida da água/esgoto ou engrosse a parede", rb, { tipo: "ajustar", ids: rb });
if (pj) { Ni = pj; Ih = lj; pb("amb.ventilacao.dn_terminal", "Ventilação de " + fh[0].ref + " em DN " + lj + " da tomada ao terminal (o terminal começa no DN " + lj + "; a Tabela 8 dava DN " + mj + "): sem a redução " + lj + " × " + mj + " no teto."); }
}
if (!Ni) Ni = $i(null);
else if (k(Ni.Lh, 0) > 1.5) {
var qj = $i(null, null, true);
if (qj && !(qj.semCima && !Ni.semCima) && !(qj.bate && pi(qj.segs, K(Ih)))) { pb("amb.ventilacao.na_descida", "Ventilação de " + qj.reserva + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a): pelo ramal ela correria " + r(Ni.Lh) + " m sob o piso até outra parede."); Ni = qj; }
}
if (!Ni && Fh) { _i(); return; }
if (!Ni) { nb("amb.ventilacao", "a ventilação de " + fh[0].ref + " não achou subida: nenhuma parede comporta o tubo inteiro na espessura (a parede fina ou a água correndo nela) nem pelo ramal nem pela descida do aparelho — suba à mão, num shaft ou numa parede mais grossa", rb); return; }
dj = Ni.top.y;
fj(Ni); gj(Ni);
}
if (j(Le).length && Ni && Ni.w && Ni.q && Ma(Ni.q, Ni.w.p1, Ni.w.p2) + K(Ih) > k(Ni.w.espessura, 0) / 2 + 0.005) ob("a subida da ventilação fica na face da parede " + Ni.w.id + ", com parte do tubo para fora: com aquecedor no modelo a camada funda da parede é da água quente. Engrosse a parede ou leve a ventilação para um shaft", rb, { tipo: "ajustar", ids: [Ni.w.id] });
var rj = Jb.consulta("es.declividades_minimas", { regra: "Ramal de ventilação liga-se à coluna acima do nível de transbordamento dos aparelhos" }, "valor", "ventilação: ligação à coluna acima do transbordamento");
var sj = { bacia_valvula: 1, bacia_caixa_acoplada: 1, lavatorio: 1, pia_cozinha: 1, tanque: 1, mictorio: 1, bebedouro: 1 }, tj = {};
qb.fams.forEach(function (ck) { if (sj[Yb[ck.id]]) tj[String(ck.id)] = 1; });
var uj = null; j(kb.volumesFamilias(Ib, gb)).forEach(function (ck) { if (tj[String(ck.id)] && (uj == null || ck.y1 > uj)) uj = ck.y1; });
if (!rj.ok) nb("es.declividades_minimas", "altura mínima da ligação do ramal de ventilação acima do transbordamento sem tabela", rb);
else if (uj != null) { ej = o(uj + k(rj.valor, 0)); if (dj < ej - s) nb("amb.ventilacao.transbordamento", (Oi ? "a ligação na coluna de ventilação" : "o topo da ventilação (sem coluna, até o terminal)") + " ficou a " + r(dj) + " m, abaixo do topo do aparelho mais alto + " + r(k(rj.valor, 0)) + " m (" + r(ej) + " m)", rb, Oi ? { tipo: "ajustar", ids: [Oi.id] } : { tipo: "parametro", campo: "alturaSaidaVentilacao", sugerido: o(ej - tb) }); }
function vj(ck, dk, ek, fk) {
var gk = null, hk = null;
ck.segs.forEach(function (ik, jk) {
var kk = hk || ik.a;
if (jk > 0 && L(kk, ik.b) <= X(ib, "margemNo") / 2 && jk < ck.segs.length - 1) { hk = kk; return; }
hk = null;
gk = { op: "trecho", id: Xh + (++Yh), sistema: "ventilacao", material: Wh, dn: jk === ck.segs.length - 1 && fk ? fk : dk, p1: { x: o(kk.x), y: o(kk.y), z: o(kk.z) }, p2: { x: o(ik.b.x), y: o(ik.b.y), z: o(ik.b.z) }, amb: sb, ambParte: ek };
if (jk === 0) { gk.continua = "p1"; if (ck.c && ck.c.trecho != null) gk.tomada = String(ck.c.trecho); }
Lb.push(gk);
});
return gk;
}
function wj(ck, dk) {
var ek = [], fk = ck.q, gk = Math.min(ck.yW, ck.top.y), hk = Math.max(ck.yW, ck.top.y);
j(Mb.vigas).filter(function (ik) { return !Sb[ik.id]; }).forEach(function (ik) {
var jk = k(ik.topo, NaN), kk = jk - k(ik.altura, 0); if (!isFinite(jk)) return;
if (jk < gk + s || kk > hk - s) return;
if (ik.cinta && e() && e().cintaPassa && e().cintaPassa(dk, ib)) return;
if (Ma(fk, ik.p1, ik.p2) > k(ik.largura, 0) / 2 + K(dk) + s) return;
var lk = ek.length + 1, mk = Xh + "rasgo" + lk;
Lb.push({ op: "anotar", id: mk, x: o(fk.x), y: o((jk + kk) / 2), z: o(fk.z), texto: "Escarificar/rasgo na viga " + ik.id + " para o DN " + dk + " da ventilação — verificar com o projeto estrutural", amb: sb, ambParte: "ventilacao" });
ek.push({ viga: ik.id, id: mk, y: o((jk + kk) / 2) });
});
return ek;
}
var xj = 0, yj = Ih, zj = null, Aj = 0, Bj = [], Cj = false;
if (Oi) {
var Dj = vj(Ni, Ih, "ventilacao"), Ej = null;
Ni.extra.segs.forEach(function (ck) { Ej = { op: "trecho", id: Xh + (++Yh), sistema: "ventilacao", material: Wh, dn: Ih, p1: { x: o(ck.a.x), y: o(ck.a.y), z: o(ck.a.z) }, p2: { x: o(ck.b.x), y: o(ck.b.y), z: o(ck.b.z) }, amb: sb, ambParte: "ventilacao" }; Lb.push(Ej); });
(Ej || Dj).continua = (Ej || Dj).continua === "p1" ? "ambos" : "p2";
if (Ni.bate) ob("a ventilação do ambiente até a coluna " + Oi.id + " passa perto de outro tubo: confira", [Dj.id], { tipo: "ajustar", ids: [Dj.id] });
Bj = wj(Ni, Ih);
mb.ventilacao = { dn: Ih, dnRamal: Ih, dnColuna: Ih, contato: Ni.c.P, tomada: { x: Ni.c.P.x, y: Ni.c.P.y, z: Ni.c.P.z, trecho: Ni.c.trecho, s: o(Ni.c.s), ligacao: Ni.angMenor ? "juncao45" : "te90", acliveInicialPct: o(Ni.aclive * 100) }, coluna: Oi.id, colunaExistente: true, juncao: o(dj), minTransbordamento: ej, topo: o(dj), topoOrigem: "coluna de ventilação " + Oi.id, desconectores: Ni.c.dists, ramais: [], rasgos: Bj };
} else {
Ni.segs.forEach(function (ck) { xj += L(ck.a, ck.b); });
Aj = Math.max(k(Ni.c.dnEs, 0), hh ? k(hh.dn, 0) : 0);
var Fj = Jb.linhas("es.coluna_ventilacao", null, "ventilação: coluna (Tabela 2)");
var Gj = function (ck) {
var dk = j(Fj).filter(function (ek) { return k(ek.dn_tubo_queda_ou_ramal_esgoto_mm, 0) === ck && k(ek.uhc, -1) >= Hh; }).sort(function (ek, fk) { return ek.uhc - fk.uhc; })[0];
if (dk) [40, 50, 75, 100, 150, 200, 250, 300].some(function (ek) { var fk = dk["ventilador_dn" + ek + "_m"]; if (fk != null && k(fk, -1) >= xj) { zj = { dn: ek, Lmax: k(fk, 0), uhc: k(dk.uhc, 0) }; return true; } return false; });
};
Gj(Aj);
if (!zj) { var Hj = 0; fh.forEach(function (ck) { j(ck.cam).forEach(function (dk) { Hj = Math.max(Hj, k(dk.e.t.dn, 0)); }); }); if (Hj > Aj) { Aj = Hj; Gj(Aj); } }
if (!zj) nb("es.coluna_ventilacao", "DN da coluna de ventilação sem linha na Tabela 2 (ramal de esgoto DN " + Aj + ", " + Hh + " UHC, " + r(xj) + " m): ficou o DN do ramal de ventilação", rb);
else yj = Za("ventilacao", Math.max(Ih, zj.dn));
var Ij = j(kb.PECAS.terminal_ventilacao && kb.PECAS.terminal_ventilacao.dns).map(Number).sort(function (ck, dk) { return ck - dk; }), Jj = Ij.filter(function (ck) { return ck >= yj - s; })[0];
if (Jj != null && Jj > yj + s) { yj = Jj; Cj = true; }
var Kj = Cj && Zi(Ni);
var Lj = vj(Ni, Ih, "ventilacao", yj), Mj = null;
if (Kj) Lb.forEach(function (ck) { if (ck.op === "trecho" && ck.sistema === "ventilacao" && ck.ambParte === "ventilacao" && L(ck.p2, Lj.p1) <= kb.TOL) Mj = ck; });
Pi = Kj && Mj ? { id: Mj.id, dn: Mj.dn, op: "trecho", p1: Mj.p1, p2: Lj.p2 } : Lj;
if (Ni.semCima) ob("a ventilação " + Pi.id + " sobe até o telhado e atravessa um cômodo do andar de cima fora de parede: nenhuma parede daqui continua em cima. Preveja um shaft ou mude a parede da subida", [Pi.id], { tipo: "ajustar", ids: [Pi.id] });
if (Ni.bate) ob("a subida da ventilação " + Pi.id + " passa perto de outro tubo: confira", [Pi.id], { tipo: "ajustar", ids: [Pi.id] });
Bj = wj(Ni, yj);
if (Bj.length) ob("a ventilação " + Pi.id + " sobe embutida e atravessa a(s) viga(s) " + Bj.map(function (ck) { return ck.viga; }).join(", ") + ": escarificar/rasgo para o DN " + yj + " — verificar com o projeto estrutural", [Pi.id].concat(Bj.map(function (ck) { return ck.id; })), { tipo: "ajustar", ids: [Pi.id] });
var Nj = Xh + "terminal";
if (kb.PECAS.terminal_ventilacao && j(kb.PECAS.terminal_ventilacao.dns).indexOf(String(yj)) >= 0) Lb.push({ op: "peca", id: Nj, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(yj), x: o(Pi.p2.x), y: o(Pi.p2.y), z: o(Pi.p2.z), amb: sb, ambParte: "ventilacao" });
else { Nj = null; Pi.continua = Pi.continua ? "ambos" : "p2"; nb("amb.ventilacao.terminal", "terminal de ventilação DN " + yj + " sem peça no catálogo: a ponta ficou aberta", [Pi.id]); }
var Oj = Kb.terminal("acima_cobertura_min", "ventilação: terminal acima do telhado (4.3.6)"), Pj = Kb.terminal("acima_laje_uso_min", "ventilação: terminal acima de laje utilizada (4.3.6)"), Qj = Kb.terminal("afastamento_janela_min", "ventilação: afastamento de janelas (4.3.5)"), Rj = Kb.terminal("acima_verga_alternativa", "ventilação: acima da verga (4.3.5)");
if (Oj == null || Pj == null || Qj == null) nb("es8160.terminal_ventilacao", "alturas do terminal acima da cobertura (NBR 8160 4.3.5/4.3.6) sem tabela", [Pi.id]);
else nb("amb.ventilacao.terminal", "Terminal da ventilação a " + r(Zh) + " m do piso (altura de saída do projeto, editável): prolongar acima da cobertura conforme NBR 8160 4.3.5/4.3.6 — " + r(Oj) + " m acima do telhado, " + r(Pj) + " m acima de laje utilizada, " + r(Qj) + " m de janelas e portas" + (Rj != null ? " (ou " + r(Rj) + " m acima da verga)" : "") + " — o RT confere na obra", [Pi.id].concat(Nj ? [Nj] : []), { tipo: "parametro", campo: "alturaSaidaVentilacao" });
var Sj = cb(Ib, tb, Rc, Kb);
if (!Sj.pend && Sj.y > Pi.p2.y + s) ob("a cobertura do modelo pede o terminal a " + r(Sj.y) + " m (" + Sj.origem + "): a altura de saída da ventilação (" + r(Zh) + " m do piso) fica abaixo — aumente-a", [Pi.id], { tipo: "parametro", campo: "alturaSaidaVentilacao" });
var Tj = Kb.regraVent("ventilador_predio_terreo_dn", "ventilação: ventilador primário da edificação (4.3.12 e prática RA)");
var Uj = Tj != null && Lb.concat(j(Ib.instalacoes && Ib.instalacoes.trechos)).some(function (ck) { return (ck.op == null || ck.op === "trecho") && ck.sistema === "ventilacao" && k(ck.dn, 0) >= Tj; });
if (Tj != null && !Uj && !Vb) ob("ventilador da edificação: a NBR 8160 (4.3.11) pede pelo menos um tubo ventilador, sem fixar o diâmetro; a prática da RA é um primário DN " + Tj + " (ligado ao ramal de uma bacia, à caixa de inspeção ou ao coletor, e prolongado acima da cobertura). A coluna de ventilação deste ambiente (DN " + yj + ", Tabela 8/2) já sobe até o terminal acima da cobertura; confirme com o RT se ela atende como primário ou se entra um DN " + Tj + " à parte", rb);
mb.ventilacao = { dn: Ih, dnRamal: Ih, dnColuna: yj, tabela2: zj, comprimento: o(xj), minTransbordamento: ej, contato: Ni.c.P, tomada: { x: Ni.c.P.x, y: Ni.c.P.y, z: Ni.c.P.z, trecho: Ni.c.trecho, s: o(Ni.c.s), ligacao: Ni.angMenor ? "juncao45" : "te90", acliveInicialPct: o(Ni.aclive * 100), sMin: oh != null && fh[0].dn ? o(oh * fh[0].dn / 1000) : null, limite: fh[0].limite, desconector: fh[0].ref },
coluna: Pi.id, parede: Ni.w ? Ni.w.id : null, topo: o(Pi.p2.y), alturaSaida: Zh, topoOrigem: "altura de saída da ventilação (" + r(Zh) + " m do piso, parâmetro)", terminal: Nj, desconectores: Ni.c.dists, ramais: [], rasgos: Bj };
}
function Vj(ck, dk, ek) {
var fk = Math.SQRT1_2, gk = Wi && Wi.facesNo ? Wi.facesNo({ tipo: "juncao", material: "pvc_esgoto", dn: ck }, [{ d: [0, 1, 0], passante: true, dn: ck }, { d: [ek.x * fk, fk, ek.z * fk], chega: false, dn: dk }])[1] : null, hk = Wi && Wi.facesNo ? Wi.facesNo({ tipo: "joelho45", material: "pvc_esgoto", dn: dk }, [{ d: [-ek.x * fk, -fk, -ek.z * fk], chega: true, dn: dk }, { d: [0, 1, 0], chega: false, dn: dk }])[0] : null;
return gk != null && hk != null ? q((gk + hk + G) * fk) : null;
}
function Wj(ck, dk) {
if (!Xi) Xi = j(Mb.vigas).filter(function (fk) { return !Sb[fk.id] && isFinite(k(fk.topo, NaN)) && !(fk.cinta && e() && e().cintaPassa && e().cintaPassa(Math.round(dk * 2000), ib)); });
var ek = 0; Xi.forEach(function (fk) {
var gk = k(fk.topo, 0), hk = gk - k(fk.altura, 0);
if (ck.some(function (ik) { return J(ik.a, ik.b) <= Ri && Math.max(ik.a.y, ik.b.y) > hk + s && Math.min(ik.a.y, ik.b.y) < gk - s && Ma(ik.a, fk.p1, fk.p2) <= k(fk.largura, 0) / 2 + dk + s; })) ek++;
});
return ek;
}
function Xj(ck, dk) {
var ek = Ni.w; if (!ek || !Pi) return null;
var fk = J(ek.p1, ek.p2), gk = { x: -(ek.p2.z - ek.p1.z) / fk, z: (ek.p2.x - ek.p1.x) / fk }, hk = { x: Pi.p1.x, z: Pi.p1.z }, ik = (hk.x - ek.p1.x) * gk.x + (hk.z - ek.p1.z) * gk.z;
var jk = [], kk = true, lk = [];
Lb.forEach(function (qk) {
if (qk.op === "peca") { if (J(qk, hk) <= kb.TOL && qk.peca === "terminal_ventilacao") jk.push(qk); return; }
if (qk.op !== "trecho" || qk.sistema !== "ventilacao") return;
var rk = J(qk.p1, hk) <= kb.TOL, sk = J(qk.p2, hk) <= kb.TOL; if (!rk && !sk) return;
lk.push(qk);
if (rk) jk.push(qk.p1); if (sk) jk.push(qk.p2);
if (rk !== sk) { var tk = J(qk.p1, qk.p2), uk = Math.abs((qk.p2.x - qk.p1.x) * gk.x + (qk.p2.z - qk.p1.z) * gk.z); if (tk < s || uk < tk - kb.TOL) kk = false; }
});
if (!kk || !jk.length) return null;
function mk(qk) { jk.forEach(function (rk) { rk.x = o(rk.x + gk.x * qk); rk.z = o(rk.z + gk.z * qk); }); }
function nk(qk, rk) {
var sk = lb._int.segSeg3(qk.p1, qk.p2, rk.p1, rk.p2) - K(k(qk.dn, 0)) - K(k(rk.dn, 0));
if (sk < X(ib, "folga") - s) return true;
if (!/^agua/.test(String(rk.sistema || "")) || Yj({ a: qk.p1, b: qk.p2 }, rk, sk)) return false;
return sk < X(ib, "afastamento") - s;
}
var ok = null;
var pk = o(k(ek.espessura, 0) / 2 - K(Ih) - v);
[pk, -pk, t, -t].some(function (qk) {
if (pk < t - s) return false;
var rk = jk.map(function (wk) { return { x: wk.x, z: wk.z }; });
mk(qk - ik);
var sk = Hi(K(Ih)), tk = sk != null && lk.some(function (wk) { var xk = J(wk.p1, wk.p2); return xk > Ri && xk < sk - s; });
var uk = tk || Oh.some(function (wk) { return wk.p1 && wk.p2 && wk.sistema !== "ventilacao" && lk.some(function (xk) { return xk.id !== Pi.id && J(xk.p1, xk.p2) > Ri ? false : nk(xk, wk); }); });
si = {}; ti = 0; ui = null;
var vk = uk ? null : ck();
if (dk(vk)) { ok = vk; return true; }
jk.forEach(function (wk, xk) { wk.x = rk[xk].x; wk.z = rk[xk].z; });
si = {}; ti = 0; ui = null;
return false;
});
return ok;
}
function Yj(ck, dk, ek) {
var fk = L(ck.a, ck.b), gk = L(dk.p1, dk.p2); if (fk < s || gk < s) return false;
return ek >= 0.03 - s && Math.abs((ck.b.x - ck.a.x) * (dk.p2.x - dk.p1.x) + (ck.b.y - ck.a.y) * (dk.p2.y - dk.p1.y) + (ck.b.z - ck.a.z) * (dk.p2.z - dk.p1.z)) / (fk * gk) < Math.SQRT1_2;
}
function Zj(ck, dk, ek, fk) {
var gk = {}, hk = 0;
Oh.forEach(function (jk) {
if (jk.sistema !== "agua_fria" || !jk.p1 || !jk.p2 || jk.id == null) return;
var kk = false; if (L(jk.p1, jk.p2) < s) return;
var lk = ck.every(function (mk) {
var nk = lb._int.segSeg3(mk.a, mk.b, jk.p1, jk.p2) - dk - K(k(jk.dn, 0)); if (nk >= X(ib, "afastamento") - s) return true;
if (L(mk.a, mk.b) < s) return true;
kk = true;
return Yj(mk, jk, nk);
});
if (kk && lk) { gk[jk.id] = 1; hk++; }
});
if (!hk) return true;
var ik = Oh; Oh = Oh.filter(function (jk) { return !gk[jk.id]; }); vi = "|x" + Object.keys(gk).sort().join(",");
try { return Fi(ck, dk, ek, fk); } finally { Oh = ik; vi = ""; }
}
function _j(ck, dk, ek, fk, gk) {
var hk = null;
(ib.rapido ? ck.cam.slice().sort(function (ik, jk) { return ik.s0 - jk.s0; }).slice(0, 3) : ck.cam).forEach(function (ik) {
var jk = ik.e.t, kk = J(jk.p1, jk.p2); if (kk > Ri || !(jk.p1.y > jk.p2.y)) return;
var lk = Ob.filter(function (yk) { return Ma(jk.p1, yk.p1, yk.p2) + K(dk) <= k(yk.espessura, 0) / 2 + s && k(yk.espessura, 0) >= 2 * K(dk); })[0]; if (!lk) return;
var mk = J(lk.p1, lk.p2), nk = { x: (lk.p2.x - lk.p1.x) / mk, z: (lk.p2.z - lk.p1.z) / mk }, ok = jk.p2.y + X(ib, "chanfro");
var pk = {}; dh.forEach(function (yk) { if (J(yk.p1, yk.p2) <= Ri && J(yk.p1, jk.p1) <= Ri) pk[yk.id] = 1; });
var qk = { x: -nk.z, z: nk.x }, rk = (jk.p1.x - lk.p1.x) * qk.x + (jk.p1.z - lk.p1.z) * qk.z, sk = k(lk.espessura, 0) / 2 - K(dk) - v, tk = [0];
[Si, -Si, u, -u].forEach(function (yk) { if (Math.abs(yk) <= sk + s) tk.push(yk); });
var uk = rk > s ? 1 : (rk < -s ? -1 : 0), vk = !!uk && j(Ib.familias).some(function (yk) {
if (!yk || rb.indexOf(String(yk.id)) >= 0 || String(yk.famId).indexOf("hid-") !== 0 || Math.abs(k(yk.y, 0) - tb) > 2) return false;
var zk = ((yk.x - lk.p1.x) * qk.x + (yk.z - lk.p1.z) * qk.z) * uk, Ak = (yk.x - lk.p1.x) * nk.x + (yk.z - lk.p1.z) * nk.z;
return zk < 0 && -zk <= k(lk.espessura, 0) / 2 + 0.6 && Ak > 0 && Ak < mk;
});
if (vk && Math.abs(rk) <= sk + s && tk.indexOf(o(rk)) < 0) tk.push(o(rk));
if (fk) { var wk = o((fk.p1.x - lk.p1.x) * qk.x + (fk.p1.z - lk.p1.z) * qk.z); if (Math.abs(wk) <= sk + s && !tk.some(function (yk) { return Math.abs(yk - wk) < s; })) tk.push(wk); }
for (var xk = p(jk.p1.y - qh); xk >= ok - s; xk = p(xk - qh)) [1, -1].forEach(function (yk) { tk.forEach(function (zk) { (ib.rapido ? [0, 0.06] : [0, 0.03, 0.06, 0.09]).forEach(function (Ak) {
var Bk = ik.s0 + (jk.p1.y - xk), Ck = ck.limite == null ? null : ck.limite - ph, Dk = oh != null && ck.dn ? oh * ck.dn / 1000 : 0;
if (Ck != null && Bk > Ck + s) return;
if (Bk < Dk - s) return;
var Ek = Vj(k(jk.dn, 0), Math.round(dk), { x: nk.x * yk, z: nk.z * yk }); if (Ek == null || xk + Ek >= _h) return;
Ek = o(Ek + Ak);
var Fk = zk - rk; if (Math.abs(Fk) >= Ek) return;
var Gk = yk * Math.sqrt(Ek * Ek - Fk * Fk), Hk = { x: (nk.x * Gk + qk.x * Fk) / Ek, z: (nk.z * Gk + qk.z * Fk) / Ek };
var Ik = { x: jk.p1.x, y: xk, z: jk.p1.z }, Jk = { x: o(Ik.x + Hk.x * Ek), y: q(xk + Ek), z: o(Ik.z + Hk.z * Ek) }, Kk = (Jk.x - lk.p1.x) * nk.x + (Jk.z - lk.p1.z) * nk.z;
if (Kk < X(ib, "afastParede") || Kk > mk - X(ib, "afastParede")) return;
var Lk = [], Mk = ej != null ? ej : ek;
if (fk) for (var Nk = Mk; Nk < ek - s; Nk = o(Nk + X(ib, "chanfro"))) Lk.push(Nk);
Lk.push(ek);
Lk.forEach(function (Ok) { Ui.forEach(function (Pk) {
if (Pk && Hi(K(dk)) != null && Math.abs(Pk) < Hi(K(dk)) - s) return;
var Qk = { x: o(Jk.x + nk.x * Pk), z: o(Jk.z + nk.z * Pk) };
if (Pk) { var Rk = (Qk.x - lk.p1.x) * nk.x + (Qk.z - lk.p1.z) * nk.z; if (Rk < X(ib, "afastParede") || Rk > mk - X(ib, "afastParede")) return; }
var Sk = Pk ? q(Jk.y + (!Oi && dk > 40 + s ? Math.max(Ti, Hi(K(dk)) || 0) : Ti)) : Jk.y, Tk = Pk ? q(Sk + Math.abs(Pk) * Kh) : Jk.y;
var Uk = { x: Qk.x, y: q(Ok), z: Qk.z }; if (Uk.y <= Tk + X(ib, "margemNo")) return;
var Vk = fk ? aj(fk)(Uk) : { segs: [], L: 0, exceto: [] }; if (!Vk) return;
var Wk = fk ? Hi(K(dk), K(k(fk.dn, dk))) : null;
if (Wk != null && Vk.segs.some(function (jl) { return J(jl.a, jl.b) < Wk - s; })) return;
var Xk = Pk ? [{ a: Ik, b: Jk }, { a: Jk, b: { x: Jk.x, y: Sk, z: Jk.z } }, { a: { x: Jk.x, y: Sk, z: Jk.z }, b: { x: Qk.x, y: Tk, z: Qk.z } }, { a: { x: Qk.x, y: Tk, z: Qk.z }, b: Uk }] : [{ a: Ik, b: Jk }, { a: Jk, b: Uk }];
if (!fk && gk > dk + s && Rc.y > Xk[Xk.length - 1].a.y + X(ib, "margemNo") && Rc.y < Uk.y - X(ib, "margemNo")) { var Yk = Xk.pop(), Zk = o(Rc.y); Xk.push({ a: Yk.a, b: { x: Yk.a.x, y: Zk, z: Yk.a.z } }); Xk.push({ a: { x: Yk.a.x, y: Zk, z: Yk.a.z }, b: Yk.b }); }
if (hk) { var _k = 0; fh.forEach(function (jl) { var kl = jl.cam.filter(function (ml) { return ml.e === ik.e; })[0]; if (!kl) return; var ll = kl.s0 + (jk.p1.y - xk); if (jl.limite == null || ll <= jl.limite + s) _k++; });
if (-_k * 100 + Vk.L + Math.abs(Pk) + (Pk ? X(ib, "pesoCurva") * 2 : 0) + (Uk.y - Jk.y) * 0.01 + Bk * 0.01 - 1e-9 >= hk.nota - s) return; }
var $k = Xk.concat(Vk.segs), al = { trecho: jk.id, col: pk, P: Ik, zona: K(k(jk.dn, 0)) + 2 * K(dk) + X(ib, "folga") };
if (oi($k, K(dk))) return;
if (li($k, K(dk)) || qi($k, K(dk), Vk.exceto, al)) return;
var bl = Fi($k, K(dk), Vk.exceto, al);
if (bl && fk) bl = Zj($k, K(dk), Vk.exceto, al);
var cl = bl || (!fk && gk > 0 && Fi(Xk.slice(-1), K(gk), null, al));
var dl = [], el = 0;
fh.forEach(function (jl) { var kl = jl.cam.filter(function (nl) { return nl.e === ik.e; })[0]; if (!kl) return; var ll = kl.s0 + (jk.p1.y - xk), ml = jl.limite == null || ll <= jl.limite + s; if (ml) el++; dl.push({ ref: jl.ref, el: jl.el || jl.ref, L: o(ll), limite: jl.limite, dn: jl.dn, ok: ml }); });
var fl = !cl ? 0 : Oh.reduce(function (jl, kl) { if (kl.sistema !== "agua_fria") return jl; return $k.reduce(function (ll, ml) { var nl = lb._int.segSeg3(ml.a, ml.b, kl.p1, kl.p2) - K(dk) - K(k(kl.dn, 0)); return Yj(ml, kl, nl) ? ll : Math.min(ll, nl); }, jl); }, X(ib, "afastamento"));
var gl = bi.length > 0 && !fk && ii(Uk, K(dk)), hl = ei.length > 0 && fi($k, K(dk));
var il = (hl ? B / 2 : 0) + (gl ? B : 0) + (vk ? Math.max(0, 0.02 - zk * uk) * 100 : 0) + Wj(Xk, K(dk)) * Yi - el * 100 + (cl ? D + (X(ib, "afastamento") - fl) * 100 : 0) + Vk.L + Math.abs(Pk) + (Pk ? X(ib, "pesoCurva") * 2 : 0) + (Uk.y - Jk.y) * 0.01 + Bk * 0.01;
if (!hk || il < hk.nota - s) hk = { c: { P: Ik, trecho: jk.id, dnEs: k(jk.dn, 0), ref: ck.ref, dists: dl, s: Bk }, q: { x: Qk.x, z: Qk.z }, canto: null, yC: Jk.y, yW: Jk.y, Lh: 0, top: Uk, bate: cl, livreAgua: fl, nota: il, extra: Vk, segs: Xk, w: lk, semCima: gl, hTe: o(Jk.y - xk), desvio: Math.abs(Pk), angMenor: true, faltaEncaixe: 0, faltaOnde: 0, falta0: 0, aclive: Kh };
}); });
}); }); });
});
return hk;
}
function $j(ck, dk, ek) {
if (!ck || ck.caixa || ck.bacia || !ck.pt || ek == null) return false;
function fk(ok) { return !!ok && mi(ok.segs.concat(ok.extra ? ok.extra.segs : [])) <= X(ib, "margemNo") && !(ok.bate && pi(ok.segs.concat(ok.extra ? ok.extra.segs : []), K(ek))); }
var gk = Pi ? _j(ck, ek, o(Math.min(Rc.y, Pi.p2.y) - X(ib, "margemNo") * 2 - K(yj)), Pi) : null, hk = null, ik = null;
if (!fk(gk) || gk.bate) {
ik = Oi ? null : j(kb.PECAS.terminal_ventilacao && kb.PECAS.terminal_ventilacao.dns).map(Number).sort(function (ok, pk) { return ok - pk; }).filter(function (ok) { return ok >= ek - s; })[0];
var jk = ik != null ? _j(ck, ek, _h, null, ik) : null;
if (fk(jk) && (!fk(gk) || !jk.bate)) { gk = jk; hk = Xh + "terminal" + (mb.ventilacao.ramais.length + 2); } else if (!fk(gk)) return false;
}
var kk = vj(gk, ek, "ventilacao_ramal", hk ? ik : null), lk = kk.p2;
if (hk) Lb.push({ op: "peca", id: hk, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(ik), x: o(lk.x), y: o(lk.y), z: o(lk.z), amb: sb, ambParte: "ventilacao_ramal" });
else gk.extra.segs.forEach(function (ok) { Lb.push({ op: "trecho", id: Xh + (++Yh), sistema: "ventilacao", material: Wh, dn: ek, p1: { x: o(ok.a.x), y: o(ok.a.y), z: o(ok.a.z) }, p2: { x: o(ok.b.x), y: o(ok.b.y), z: o(ok.b.z) }, amb: sb, ambParte: "ventilacao_ramal" }); lk = ok.b; });
var mk = gk.c.dists.filter(function (ok) { return ok.ref === dk.ref; })[0], nk = { desconector: dk.ref, dn: ek, L: mk.L, limite: mk.limite, naDescida: true };
if (hk) { nk.dnTerminal = ik; nk.terminal = hk; nk.individual = true; } else { nk.juncao = { x: o(lk.x), y: o(lk.y), z: o(lk.z) }; nk.tomada = { x: gk.c.P.x, z: gk.c.P.z, trecho: gk.c.trecho }; }
mb.ventilacao.ramais.push(nk); dk.ramal = { dn: ek, L: mk.L, individual: !!hk };
if (gk.bate) ob("a ventilação de " + dk.ref + " passa perto de outro tubo: confira", [dk.el || dk.ref], { tipo: "ajustar", ids: [dk.el || dk.ref] });
pb("amb.ventilacao.na_descida", "Ventilação de " + dk.ref + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), a " + r(mk.L) + " m do sifão (máximo " + r(mk.limite) + " m, DN " + mk.dn + "): sob o piso não havia caminho livre; sobe embutida na parede " + (hk ? "até " + r(Zh) + " m do piso, com o terminal próprio." : "até a coluna."));
return true;
}
Ni.c.dists.filter(function (ck) { return !ck.ok; }).forEach(function (ck) {
if (Qi[ck.ref]) { ck.ramal = Qi[ck.ref]; return; }
var dk = fh.filter(function (Rk) { return Rk.ref === ck.ref; })[0], ek = dk ? zh(dk, true) : [];
if (ib._tomadaPrev && ib._tomadaPrev.ramais && ib._tomadaPrev.ramais[ck.ref]) { var fk = ib._tomadaPrev.ramais[ck.ref], gk = ek.filter(function (Rk) { return String(Rk.trecho) === String(fk.trecho) && Math.abs(Rk.P.x - fk.x) <= 0.02 && Math.abs(Rk.P.z - fk.z) <= 0.02; }); if (gk.length) ek = gk; }
if (dk && dk.direto) {
var hk = Kb.dnVentRamal(0, 0, "ventilação: ramal de " + ck.ref); hk = hk == null ? null : Za("ventilacao", hk);
if (hk != null && !Oi && k(Ih, 0) >= 50 && yj > hk + s && Pi && j(dk.cam).some(function (Rk) { return k(Rk.e.t.dn, 0) >= yj - s; })) {
var ik = o(Math.min(Rc.y, Pi.p2.y) - X(ib, "margemNo") * 2 - K(yj)), jk = _j(dk, yj, ik, Pi);
if (!Li(jk, yj)) { jk = _j(dk, yj, _h, null, yj); if (Li(jk, yj)) jk.individual50 = true; else jk = null; }
if (jk) hk = yj;
}
var kk = jk && !jk.individual50 ? jk : (hk != null && Pi && !(jk && jk.individual50) ? _j(dk, hk, o(Math.min(Rc.y, Pi.p2.y) - X(ib, "margemNo") * 2 - K(yj)), Pi) : null);
var lk = j(kb.PECAS.terminal_ventilacao && kb.PECAS.terminal_ventilacao.dns).map(Number).sort(function (Rk, Sk) { return Rk - Sk; }), mk = hk == null ? null : lk.filter(function (Rk) { return Rk >= hk - s; })[0];
var nk = function (Rk) { return !!Rk && (!Rk.bate || k(Rk.livreAgua, 0) >= 0.03 - s); };
if (!jk && !nk(kk) && hk != null && Pi && !Oi) {
var ok = Xj(function () { return _j(dk, hk, o(Math.min(Rc.y, Pi.p2.y) - X(ib, "margemNo") * 2 - K(yj)), Pi); }, nk);
if (ok) kk = ok;
}
var pk = !!kk && !!kk.bate && nk(kk);
if ((!kk || (kk.bate && !pk)) && hk != null && mk != null && !Oi) {
var qk = jk && jk.individual50 ? jk : _j(dk, hk, _h, null, mk);
if (qk && (!kk || !qk.bate)) {
var rk = vj(qk, hk, "ventilacao_ramal", mk), sk = Xh + "terminal" + (mb.ventilacao.ramais.length + 2);
Lb.push({ op: "peca", id: sk, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(mk), x: o(rk.p2.x), y: o(rk.p2.y), z: o(rk.p2.z), amb: sb, ambParte: "ventilacao_ramal" });
var tk = qk.c.dists.filter(function (Rk) { return Rk.ref === ck.ref; })[0];
mb.ventilacao.ramais.push({ desconector: ck.ref, dn: hk, dnTerminal: mk, L: tk.L, limite: tk.limite, terminal: sk, individual: true, naDescida: true });
ck.ramal = { dn: hk, L: tk.L, individual: true };
qk.c.dists.forEach(function (Rk) { if (Rk.ok && Rk.ref !== ck.ref) Qi[Rk.ref] = { dn: hk, L: Rk.L, individual: true }; });
if (qk.bate) ob("a ventilação individual de " + ck.ref + " passa perto de outro tubo: confira", [ck.el || ck.ref], { tipo: "ajustar", ids: [ck.el || ck.ref] });
pb("amb.ventilacao.individual", "Ventilação individual de " + qk.c.dists.filter(function (Rk) { return Rk.ok; }).map(function (Rk) { return Rk.ref; }).join(", ") + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), a " + r(tk.L) + " m do sifão (máximo " + r(tk.limite) + " m, DN " + tk.dn + "): o ramal até a coluna não cabe na parede; sobe embutido até " + r(Zh) + " m do piso, com o terminal próprio.");
return;
}
}
if (kk) {
var uk = vj(kk, hk, "ventilacao_ramal"), vk = uk.p2; kk.extra.segs.forEach(function (Rk) { Lb.push({ op: "trecho", id: Xh + (++Yh), sistema: "ventilacao", material: Wh, dn: hk, p1: { x: o(Rk.a.x), y: o(Rk.a.y), z: o(Rk.a.z) }, p2: { x: o(Rk.b.x), y: o(Rk.b.y), z: o(Rk.b.z) }, amb: sb, ambParte: "ventilacao_ramal" }); vk = Rk.b; });
var wk = kk.c.dists.filter(function (Rk) { return Rk.ref === ck.ref; })[0];
mb.ventilacao.ramais.push({ desconector: ck.ref, dn: hk, L: wk.L, limite: wk.limite, naDescida: true, juncao: { x: o(vk.x), y: o(vk.y), z: o(vk.z) }, tomada: { x: kk.c.P.x, z: kk.c.P.z, trecho: kk.c.trecho } });
ck.ramal = { dn: hk, L: wk.L };
kk.c.dists.forEach(function (Rk) { if (Rk.ok && Rk.ref !== ck.ref) Qi[Rk.ref] = { dn: hk, L: Rk.L }; });
if (kk.bate && !pk) ob("o ramal de ventilação de " + ck.ref + " passa perto de outro tubo: confira", [ck.el || ck.ref], { tipo: "ajustar", ids: [ck.el || ck.ref] });
pb("amb.ventilacao.na_descida", "Ventilação de " + kk.c.dists.filter(function (Rk) { return Rk.ok; }).map(function (Rk) { return Rk.ref; }).join(", ") + " na descida do aparelho, por junção de 45° (NBR 8160 4.3.16 a), a " + r(wk.L) + " m do sifão (máximo " + r(wk.limite) + " m, DN " + wk.dn + "), embutida na parede até a coluna.");
return;
}
}
var xk = mb.caixaSifonada && mb.caixaSifonada.id === ck.ref ? k(mb.caixaSifonada.uhc, 0) : 0, yk = Kb.dnVentRamal(0, xk, "ventilação: ramal de " + ck.ref);
if (yk != null && !ek.length && $j(dk, ck, Za("ventilacao", yk))) return;
if (yk == null || !ek.length) { nb("amb.ventilacao." + ck.ref, ck.ref + (ck.L == null ? " não passa pelo ponto da ventilação" : " a " + r(ck.L) + " m do ponto ventilado (máximo " + r(ck.limite) + " m, DN " + ck.dn + ")") + " e não coube um ramal de ventilação próprio: ponha à mão", [ck.el || ck.ref], { tipo: "ajustar", ids: [ck.el || ck.ref] }); return; }
yk = Za("ventilacao", yk);
var zk = o(Math.min(Rc.y, Pi.p2.y) - X(ib, "margemNo") * 2 - K(yj)), Ak = null;
if (!Oi && k(Ih, 0) >= 50 && yj > yk + s) {
var Bk = null, Ck = null, Dk = ek.filter(function (Rk) { return k(Rk.dnEs, 0) >= yj - s; });
Dk.forEach(function (Rk) { var Sk = Ji(Rk, K(yj), function (Tk) { return p(zk - (Math.abs(Tk.x - Pi.p1.x) + Math.abs(Tk.z - Pi.p1.z)) * Kh); }, aj(Pi)); if (Mi(Sk) && mi(Sk.segs.concat(Sk.extra ? Sk.extra.segs : [])) <= X(ib, "margemNo") && (!Bk || Sk.nota < Bk.nota - s)) Bk = Sk; });
if (!Bk) Dk.forEach(function (Rk) { var Sk = Ji(Rk, K(yj), function () { return _h; }, null, K(yj)); if (Mi(Sk) && (!Ck || Sk.nota < Ck.nota - s)) Ck = Sk; });
if (!Bk && !Ck && dk && dk.pt && !dk.caixa && !dk.bacia && j(dk.cam).some(function (Rk) { return k(Rk.e.t.dn, 0) >= yj - s; })) {
var Ek = _j(dk, yj, zk, Pi);
if (Li(Ek, yj)) Bk = Ek;
else { Ek = _j(dk, yj, _h, null, yj); if (Li(Ek, yj)) Ck = Ek; }
}
if (Bk) { Ak = Bk; yk = yj; }
else if (Ck) {
var Fk = vj(Ck, yj, "ventilacao_ramal", yj), Gk = Xh + "terminal" + (mb.ventilacao.ramais.length + 2);
Lb.push({ op: "peca", id: Gk, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(yj), x: o(Fk.p2.x), y: o(Fk.p2.y), z: o(Fk.p2.z), amb: sb, ambParte: "ventilacao_ramal" });
var Hk = Ck.c.dists.filter(function (Rk) { return Rk.ref === ck.ref; })[0];
mb.ventilacao.ramais.push({ desconector: ck.ref, dn: yj, dnTerminal: yj, L: Hk.L, limite: Hk.limite, terminal: Gk, individual: true });
ck.ramal = { dn: yj, L: Hk.L, individual: true };
pb("amb.ventilacao.individual", "Ventilação individual de " + ck.ref + " em DN " + yj + " inteira até o terminal (decisão de projeto 13/11/2026: depois da caixa, DN " + yj + "; sem redução no teto): o ramal até a coluna não tem caminho limpo; sobe embutido até " + r(Zh) + " m do piso (NBR 8160, desconector ventilado a " + r(Hk.L) + " m).");
return;
}
}
if (!Ak) ek.forEach(function (Rk) {
var Sk = Ji(Rk, K(yk), function (Tk) { return p(zk - (Math.abs(Tk.x - Pi.p1.x) + Math.abs(Tk.z - Pi.p1.z)) * Kh); }, aj(Pi));
if (Sk && (!Ak || Sk.nota < Ak.nota - s)) Ak = Sk;
});
if ((!Ak || Ak.bate || mi(Ak.segs.concat(Ak.extra ? Ak.extra.segs : [])) > X(ib, "margemNo")) && !Oi) {
var Ik = null;
var Jk = j(kb.PECAS.terminal_ventilacao && kb.PECAS.terminal_ventilacao.dns).map(Number).sort(function (Rk, Sk) { return Rk - Sk; }), Kk = Jk.filter(function (Rk) { return Rk >= yk - s; })[0];
ek.forEach(function (Rk) { var Sk = Ji(Rk, K(yk), function () { return _h; }, null, Kk != null ? K(Kk) : null); if (Sk && !Sk.bate && (!Ik || Sk.nota < Ik.nota - s)) Ik = Sk; });
if (Ik && Kk != null) {
if (Kk > yk + s) Zi(Ik);
var Lk = vj(Ik, yk, "ventilacao_ramal", Kk), Mk = Xh + "terminal" + (mb.ventilacao.ramais.length + 2); fj(Ik);
Lb.push({ op: "peca", id: Mk, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(Kk), x: o(Lk.p2.x), y: o(Lk.p2.y), z: o(Lk.p2.z), amb: sb, ambParte: "ventilacao_ramal" });
var Nk = Ik.c.dists.filter(function (Rk) { return Rk.ref === ck.ref; })[0];
mb.ventilacao.ramais.push({ desconector: ck.ref, dn: yk, dnTerminal: Kk, L: Nk.L, limite: Nk.limite, terminal: Mk, individual: true });
ck.ramal = { dn: yk, L: Nk.L, individual: true };
pb("amb.ventilacao.individual", "Ventilação individual de " + ck.ref + " (DN " + yk + ", terminal DN " + Kk + "): o ramal até a coluna atravessaria a água fria da parede; sobe embutido até " + r(Zh) + " m do piso com o terminal de ventilação próprio (NBR 8160, desconector ventilado a " + r(Nk.L) + " m).");
return;
}
}
if (Ak && Ak.bate && pi(Ak.segs.concat(Ak.extra ? Ak.extra.segs : []), K(yk))) Ak = null;
if (!Ak && $j(dk, ck, yk)) return;
if (!Ak) { nb("amb.ventilacao." + ck.ref, "ramal de ventilação de " + ck.ref + ": sem caminho livre até a coluna — ponha à mão", [ck.el || ck.ref], { tipo: "ajustar", ids: [ck.el || ck.ref] }); return; }
var Ok = vj(Ak, yk, "ventilacao_ramal"), Pk = Ok.p2; fj(Ak);
Ak.extra.segs.forEach(function (Rk) { Lb.push({ op: "trecho", id: Xh + (++Yh), sistema: "ventilacao", material: Wh, dn: yk, p1: { x: o(Rk.a.x), y: o(Rk.a.y), z: o(Rk.a.z) }, p2: { x: o(Rk.b.x), y: o(Rk.b.y), z: o(Rk.b.z) }, amb: sb, ambParte: "ventilacao_ramal" }); Pk = Rk.b; });
var Qk = Ak.c.dists.filter(function (Rk) { return Rk.ref === ck.ref; })[0];
mb.ventilacao.ramais.push({ desconector: ck.ref, dn: yk, L: Qk.L, limite: Qk.limite, juncao: { x: o(Pk.x), y: o(Pk.y), z: o(Pk.z) }, tomada: { x: Ak.c.P.x, z: Ak.c.P.z, trecho: Ak.c.trecho } });
ck.ramal = { dn: yk, L: Qk.L };
if (Ak.bate) ob("o ramal de ventilação de " + ck.ref + " passa perto de outro tubo: confira", [ck.el || ck.ref], { tipo: "ajustar", ids: [ck.el || ck.ref] });
});
if (Ni.semIni) ob("ventilação ligada em ângulo menor (junção 45°) com o trecho inicial no aclive mínimo de " + r(Kh * 100) + " %: o enchimento sob o piso não deixa o aclive de " + r(Mh * 100) + " % da NBR 8160 4.3.16 b 2 — aumente o rebaixo/enchimento ou leve a tomada para perto da parede", rb, { tipo: "parametro", campo: "alturaEnchimento" });
var ak = Ni.c, bk = oh != null && fh[0].dn ? oh * fh[0].dn / 1000 : null;
pb("amb.ventilacao", "Ventilação DN " + Ih + " pela Tabela 8 da NBR 8160 (ramal de ventilação, grupo " + (Gh ? "com" : "sem") + " bacia, " + Hh + " UHC)" +
(Oi ? "" : "; coluna DN " + yj + (zj ? " pela Tabela 2 (ramal de esgoto DN " + Aj + ", " + Hh + " UHC ≤ " + zj.uhc + ", " + r(xj) + " m ≤ " + r(zj.Lmax) + " m para DN " + zj.dn + ")" : " (Tabela 2 sem linha: pendente)") + (Cj ? ", no menor DN que tem terminal de ventilação no catálogo" : "")) +
". Tomada no ramal de " + fh[0].ref + (fh[0].caixa && hh ? " (caixa sifonada), antes da junção com o ramal da bacia," : "") + " a " + r(ak.s) + " m do desconector" + (bk != null ? " (mínimo 2 × DN = " + r(bk) + " m, 4.3.16 b 4" : " (") + (fh[0].limite != null ? "; máximo " + r(fh[0].limite) + " m pela Tabela 1, DN " + fh[0].dn + ")" : ")") +
(Ni.angMenor ? ", por junção 45° (sem espaço vertical sob o piso para a derivação a 90° com o tubo acima do ramal: ângulo menor, 4.3.16 b 2) e trecho inicial em aclive de " + r(Ni.aclive * 100) + " %" + (Lh == null ? " (o da 4.3.16 b 2 pendente)" : (Ni.semIni ? " (o de " + r(Mh * 100) + " % da 4.3.16 b 2 não coube no enchimento: aviso)" : "")) + ", o restante a " + (Jh == null ? "— (pendente)" : r(Jh) + " %")
: ", por tê 90° acima do eixo e trecho inicial em aclive de " + (Jh == null ? "— (pendente)" : r(Jh) + " %")) +
(Oi ? ", subindo embutida no eixo da parede e correndo sob o teto até a coluna de ventilação " + Oi.id + " (junção a " + r(dj) + " m" + (ej != null ? "; mínimo " + r(ej) + " m = topo do aparelho mais alto + a altura da tabela, fonte secundária" : "") + ")"
: ", subindo embutida no eixo da parede até " + r(Zh) + " m do piso (altura de saída do projeto) com o terminal de ventilação DN " + yj + (Bj.length ? "; rasgo na(s) viga(s) " + Bj.map(function (ck) { return ck.viga; }).join(", ") + " a verificar com o projeto estrutural" : "")) + "; " +
Ni.c.dists.map(function (ck) { return ck.ok ? ck.ref + " a " + r(ck.L) + " m do ponto ventilado (máx. " + r(ck.limite) + " m, DN " + ck.dn + ")" : ck.ref + (ck.ramal ? " com ramal de ventilação DN " + ck.ramal.dn + " a " + r(ck.ramal.L) + " m dele" : " SEM ventilação (pendente)"); }).join("; ") + ".");
}
}
function Ya(eb) { var fb = []; eb.forEach(function (gb) { if (fb.indexOf(gb.b.id) < 0) fb.push(gb.b.id); }); return fb.join(", "); }
function Za(eb, fb) { var gb = (c().MATERIAIS[c().SISTEMAS[eb].material] || {}).dns || []; var hb = gb.filter(function (ib) { return ib >= fb - s; }); return hb.length ? hb[0] : fb; }
function _a(eb, fb, gb) {
var hb = fb.p1, ib = fb.p2, jb = ib.x - hb.x, kb = ib.z - hb.z, lb = Math.sqrt(jb * jb + kb * kb); if (!(lb > s)) return null;
var mb = jb / lb, nb = kb / lb, ob = (eb.x - hb.x) * mb + (eb.z - hb.z) * nb; if (ob < 0 || ob > lb) return null;
var pb = -nb, qb = mb, rb = (eb.x - hb.x) * pb + (eb.z - hb.z) * qb, sb = rb >= 0 ? 1 : -1, tb = k(fb.espessura, 0) / 2 - gb;
if (Math.abs(rb) < k(fb.espessura, 0) / 2 && gb < k(fb.espessura, 0) / 2 - s) return null;
return { x: o(hb.x + mb * ob + pb * sb * tb), z: o(hb.z + nb * ob + qb * sb * tb) };
}
function $a(eb, fb, gb) {
gb = gb || {};
if (fb == null) { var hb = i(); try { var ib = hb && hb.contexto ? hb.contexto().consulta("es8160.ventilacao_regras", { parametro: "aclive_min_pct" }, "valor", "ventilação: aclive mínimo (garantia no fim do traçado)") : null; fb = ib && ib.ok ? k(ib.valor, null) : null; } catch (ub) { fb = null; } }
if (fb == null || !isFinite(Number(fb))) return 0;
var jb = Number(fb) / 100, kb = 0, lb = 1e-4, mb = j(eb), nb = j(gb.estado && gb.estado.instalacoes && gb.estado.instalacoes.trechos), ob = j(gb.pendencias) === gb.pendencias ? gb.pendencias : [], pb = {};
function qb(ub, vb) { return Math.abs(ub.x - vb.x) < lb && Math.abs(ub.z - vb.z) < lb && Math.abs(ub.y - vb.y) < lb; }
function rb(ub, vb) {
var wb = { vent: [], estranho: [] };
mb.forEach(function (xb) {
if (!xb || xb === ub) return;
if (xb.op === "trecho" && xb.p1 && xb.p2) { var yb = qb(xb.p1, vb), zb = qb(xb.p2, vb); if (yb || zb) (xb.sistema === "ventilacao" ? wb.vent : wb.estranho).push({ q: xb, p1: yb, p2: zb }); }
if (xb.op === "peca" && qb(xb, vb)) (xb.sistema === "ventilacao" ? wb.vent : wb.estranho).push({ q: xb, peca: true });
});
nb.forEach(function (xb) { if (xb && xb.p1 && xb.p2 && (qb(xb.p1, vb) || qb(xb.p2, vb)) && xb.sistema) wb.estranho.push({ q: xb, modelo: true }); });
return wb;
}
for (var sb = 0, tb = true; tb && sb < 10; sb++) {
tb = false;
mb.forEach(function (ub) {
if (!(ub && ub.op === "trecho" && ub.sistema === "ventilacao" && ub.p1 && ub.p2) || pb[ub.id]) return;
var vb = ub.p2.x - ub.p1.x, wb = ub.p2.z - ub.p1.z, xb = Math.sqrt(vb * vb + wb * wb);
if (xb < 0.05 || ub.p2.y - ub.p1.y <= lb) return;
var yb = q(ub.p1.y + xb * jb + 1e-9);
if (ub.p2.y >= yb - 1e-9) return;
var zb = { x: ub.p2.x, y: ub.p2.y, z: ub.p2.z }, Ab = rb(ub, zb);
if (Ab.estranho.length) { pb[ub.id] = 1; ob.push({ chave: "ta.aclive_ventilacao", texto: "a ventilação " + ub.id + " ficou com aclive abaixo do mínimo da NBR 8160 (4.3.9), mas a ponta toca " + Ab.estranho.map(function (Bb) { return String(Bb.q.id) + (Bb.modelo ? " (do modelo)" : ""); }).join(", ") + ": não mexi — suba a ponta à mão", elementos: [ub.id] }); return; }
ub.p2.y = yb; kb++; tb = true;
Ab.vent.forEach(function (Bb) { if (Bb.peca) Bb.q.y = yb; else { if (Bb.p1) Bb.q.p1.y = yb; if (Bb.p2) Bb.q.p2.y = yb; } });
});
}
return kb;
}
function ab(eb, fb) {
var gb = c(), hb = b("HidGrafo", "./hidgrafo.js"); if (!gb || !hb) return null;
var ib = hb.montar(gb.rede(eb, fb), eb, ["esgoto"]), jb = {}, kb = {}, lb = {}, mb = {};
ib.ordemN.forEach(function (sb) { jb[sb] = []; kb[sb] = []; });
ib.ordemA.forEach(function (sb) {
var tb = ib.arestas[sb], ub = tb.a, vb = tb.b;
if (tb.vertical) { if (ib.nos[tb.a].y < ib.nos[tb.b].y) { ub = tb.b; vb = tb.a; } }
lb[sb] = ub; mb[sb] = vb; jb[ub].push(sb); kb[vb].push(sb);
});
var nb = {}, ob = [], pb = 0;
ib.ordemN.forEach(function (sb) { nb[sb] = kb[sb].length; if (!nb[sb]) ob.push(sb); });
while (ob.length) { var qb = ob.shift(); pb++; jb[qb].forEach(function (sb) { if (--nb[mb[sb]] === 0) ob.push(mb[sb]); }); }
var rb = {}; ib.ordemN.forEach(function (sb) { if (nb[sb] > 0) rb[sb] = 1; });
return { G: ib, sai: jb, de: lb, para: mb, divide: ib.ordemN.filter(function (sb) { return jb[sb].length > 1; }), restam: rb, nRestam: ib.ordemN.length - pb, ok: ib.ordemN.length === pb && !ib.ordemN.some(function (sb) { return jb[sb].length > 1; }) };
}
function bb(eb, fb, gb) {
var hb = { avisos: [], invertidos: [], removidos: [] }, ib = c(), jb = d(); if (!ib || !jb) return hb;
var kb = function (ub) { return ub && ub.op === "trecho" && ub.sistema === "esgoto" && ub.ambParte === "rota"; };
for (var lb = 0; lb < 6; lb++) {
var mb; try { mb = ab(jb.aplicar(eb.concat(fb)), gb); } catch (ub) { mb = null; }
if (!mb || mb.ok) break;
var nb = {}; fb.forEach(function (ub) { if (kb(ub)) nb[String(ub.id)] = ub; });
var ob = false;
mb.divide.forEach(function (ub) {
if (ob) return;
mb.sai[ub].forEach(function (vb) {
if (ob) return;
var wb = mb.G.arestas[vb], xb = nb[String(wb.trecho).replace(/b$/, "")];
if (!xb || wb.vertical || !(xb.p2.y > xb.p1.y + 1e-4)) return;
var yb = xb.p1; xb.p1 = xb.p2; xb.p2 = yb; if (xb.continua === "p1") xb.continua = "p2"; else if (xb.continua === "p2") xb.continua = "p1";
hb.invertidos.push(String(xb.id)); hb.avisos.push("esgoto: o nó " + ub + " tinha duas saídas; o trecho " + xb.id + " (do traçado) estava desenhado ao contrário e foi invertido — agora entra como afluente"); ob = true;
});
});
if (ob) continue;
if (mb.nRestam > 0) {
var pb = null;
for (var qb = fb.length - 1; qb >= 0 && !pb; qb--) {
var rb = fb[qb]; if (!kb(rb)) continue;
var sb = mb.G.ordemA.filter(function (ub) { return String(mb.G.arestas[ub].trecho).replace(/b$/, "") === String(rb.id); });
if (sb.length && sb.some(function (ub) { return mb.restam[mb.de[ub]] && mb.restam[mb.para[ub]]; })) pb = qb;
}
if (pb != null) { var tb = fb.splice(pb, 1)[0]; hb.removidos.push(String(tb.id)); hb.avisos.push("esgoto: o trecho " + tb.id + " (do traçado) fechava um ANEL na rede (o esgoto tem de ser árvore) e foi retirado — confira a ligação desse ponto"); continue; }
}
break;
}
return hb;
}
function cb(eb, fb, gb, hb) {
var ib = j(eb.coberturas), jb = j(eb.telhados), kb = null, lb = "";
ib.forEach(function (qb) { j(qb.planos).forEach(function (rb) { var sb = k(rb.cy, NaN) + k(rb.espessura, 0) / 2; if (isFinite(sb) && (kb == null || sb > kb)) { kb = sb; lb = "cobertura " + qb.id; } }); });
jb.forEach(function (qb) { var rb = k(qb.cumeeira, k(qb.topo, NaN)); if (isFinite(rb) && (kb == null || rb > kb)) { kb = rb; lb = "telhado " + qb.id; } });
if (kb != null && kb > fb) {
var mb = hb.terminal("acima_cobertura_min", "ventilação: terminal acima da cobertura");
if (mb == null) return { y: kb, origem: lb + " (terminal pendente)", pend: { chave: "es8160.terminal_ventilacao", motivo: "altura do terminal acima da cobertura sem tabela" } };
return { y: kb + mb, origem: lb + " + " + r(mb) + " m (NBR 8160, 4.3.6)" };
}
var nb = j(eb.caixas).filter(function (qb) { return qb && (qb.tipo === "parede" || qb.tipo === "laje"); }).map(function (qb) { return qb.cy + k(qb.altura, 0) / 2; });
var ob = hb.terminal("acima_cobertura_min", "ventilação: terminal acima da cobertura");
if (nb.length && ob != null) {
var pb = Math.max.apply(null, nb);
return { y: o(pb + ob), origem: "topo da parede/laje mais alta (" + r(pb) + " m) + " + r(ob) + " m (NBR 8160, 4.3.6)", pend: { chave: "amb.cobertura", motivo: "o modelo não tem cobertura/telhado: o terminal da ventilação ficou " + r(ob) + " m acima do topo da parede/laje mais alta (" + r(pb) + " m) — confira com o telhado real (NBR 8160, 4.3.6)" } };
}
return { y: gb.y, origem: gb.origem, continua: true, pend: { chave: "amb.cobertura", motivo: "o modelo não tem cobertura/telhado sobre o ambiente: o ventilador parou no teto (" + r(gb.y) + " m) — prolongue até acima da cobertura (NBR 8160, 4.3.6)" } };
}
var db = { VERSAO: 1, GEO_AMB: M, garantirAcliveVent: $a, ligar: ea, _noLugar: na, caimento: function (eb) { var fb = {}, gb = {}; Object.keys((eb && eb.parametros) || {}).forEach(function (hb) { fb[hb] = eb.parametros[hb]; }); fb.soCaimento = true; Object.keys(eb || {}).forEach(function (hb) { gb[hb] = eb[hb]; }); gb.parametros = fb; return Xa(gb).caimento || null; }, conferirLote: ga, membros: za, duplicados: T, tipoDisp: P, dispositivosFamilia: R, _int: { batidasDoCaminho: La, arvoreEsgoto: ab, garantirArvore: bb, pendenciaBarraDireto: ta, vivas: Da, localCaixa: Ia, pecaCaixa: Ga, esperaFora: Ra, esperaDepoisDosAparelhos: Ta, grafoEs: Wa, projParede: _a, limpeza: Ca, noPavimento: Y, topoVentilacao: cb, verticais: Pa } };
a.HidAmbiente = db;
if (typeof module !== "undefined" && module.exports) module.exports = db;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
