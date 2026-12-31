/*RA:cc8a4cb0bd28b311aba92c4efe6f39ee:e3551c94dbbaf3645c9d99540f72fa77*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d($a, ab) { if (a.InfJanela) a.InfJanela.ouvir("inf-dren", $a, ab); else a.addEventListener($a, ab); }
function e() { return a.InfDrenGaleria || null; }
function f() { return a.InfDrenViz || null; }
function g() { return a.BIM || null; }
function h() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch ($a) { return false; } }
function i($a) { return Array.isArray($a) ? $a : []; }
function j($a) { return $a == null ? "" : String($a); }
function k($a) { return j($a).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l($a) { return typeof $a === "number" && isFinite($a); }
function m($a, ab) { var bb = Number($a); return $a != null && $a !== "" && isFinite(bb) ? bb.toFixed(ab == null ? 2 : ab).replace(".", ",") : "—"; }
function n($a) { var ab = Number(String($a == null ? "" : $a).replace(",", ".")); return isFinite(ab) && String($a).trim() !== "" ? ab : NaN; }
function o($a) { return c().getElementById($a); }
function p($a, ab) { try { if (a.UI && a.UI.toast) a.UI.toast($a, ab || "ok"); } catch (bb) {} }
function q() { var $a = g(), ab = $a && $a.editarEstado ? $a.editarEstado() : null; return ab ? ab.estado : null; }
function r($a) { return JSON.parse(JSON.stringify($a)); }
var s = ["velMax", "velMin", "yDmin", "yDmax", "diamMin", "recobMin", "tcMin"];
var t = ["perdaPV", "margemTerreno", "espParede"];
var u = ["Sx", "W", "a", "n", "h", "largContrib", "C", "tEntrada"];
var v = ["x0", "z0", "x1", "z1", "hMin", "hMax", "passos", "h0", "cotaTransbordo", "orifCota", "orifDiam", "vertCota", "vertL", "chuva", "passoMin", "bacia"];
var w = {
aberto: false, id: "dren1", nome: "Drenagem pluvial", m: null, res: null, modo: "lamina", ferr: "sel", de: null, sel: { no: null, trecho: null, bacia: null }, aba: "planta",
idf: { K: "", a: "", b: "", c: "", fonte: "" }, Tr: "", fonteTr: "", Tadm: "", bocaTipo: "guia", bocaL: "", passo: "0,5",
crit: { velMax: "", velMin: "", yDmin: "", yDmax: "", diamMin: "", recobMin: "", tcMin: "", fonte: "" }, op: { perdaPV: "", margemTerreno: "", espParede: "", concordancia: "" },
calhaP: { Sx: "", W: "", a: "", n: "", h: "", largContrib: "", C: "", tEntrada: "" },
det: { x0: "", z0: "", x1: "", z1: "", hMin: "", hMax: "", passos: "20", h0: "", cotaTransbordo: "", orifCota: "", orifDiam: "", vertCota: "", vertL: "", chuva: "", passoMin: "", bacia: "" },
material: "concreto", dn: "400", nManning: "", folga: "0,8", berco: "", escoramentoAPartir: "", espParede: "",
bacias: [], calhas: [], sarj: [], bocas: [], poli: [], dim: null, qto: null, detRes: null, msg: [], cena: null, sujo: false, coletor: 0
};
function x() { var $a = q(), ab = a.BimTerreno; try { var bb = $a && $a.terreno; if (bb && i(bb.topos).length && ab && ab.superficieDe) { var cb = ab.superficieDe($a, bb.topos[0].id); return cb && cb.ok ? cb : null; } } catch (db) {} return null; }
function y() { var $a = x(), ab = a.BimTerreno; if ($a && ab && ab.cota) return function (bb, cb) { var db = ab.cota($a, bb, cb); return db == null || !isFinite(db) ? null : db; }; return null; }
function z() { var $a = x(), ab = Infinity, bb = -Infinity, cb = Infinity, db = -Infinity; if (!$a) return null; i($a.P).forEach(function (eb) { if (eb[0] < ab) ab = eb[0]; if (eb[0] > bb) bb = eb[0]; if (eb[1] < cb) cb = eb[1]; if (eb[1] > db) db = eb[1]; }); return isFinite(ab) ? [ab, cb, bb, db] : null; }
function A() {
var $a = [], ab = a.InfEixoUI, bb = a.InfEixo;
try { if (ab && ab.lista && bb && bb.polilinha) ab.lista().forEach(function (cb) { if (cb.A && cb.A.ok) $a.push(bb.polilinha(cb.A, 5).map(function (db) { return { x: db.x, z: db.z }; })); }); } catch (cb) {}
return $a;
}
function B($a, ab) { var bb = y(); var cb = bb ? bb($a, ab) : null; return cb == null ? 0 : Math.round(cb * 100) / 100; }
function C($a, ab) { var bb = g(), cb = []; try { cb = bb && bb.editarOps ? bb.editarOps() : []; } catch (fb) {} var db = {}, eb = {}; i(cb).forEach(function (fb) { if (fb.op === $a && fb.id != null) db[fb.id] = fb; else if (fb.op === ab && fb.alvo != null) eb[fb.alvo] = 1; }); return Object.keys(db).filter(function (fb) { return !eb[fb]; }).map(function (fb) { return db[fb]; }); }
function D() { return { nome: w.nome, nos: [], trechos: [], opcoes: {}, criterio: {} }; }
function E($a, ab) { var bb = ab.length + 1; function cb(db) { return ab.some(function (eb) { return eb.id === db; }); } while (cb($a + bb)) bb++; return $a + bb; }
function F($a) { return i(w.m.nos).filter(function (ab) { return ab.id === $a; })[0] || null; }
function G($a) { return i(w.m.trechos).filter(function (ab) { return ab.id === $a; })[0] || null; }
function H($a) { return w.bacias.filter(function (ab) { return ab.id === $a; })[0] || null; }
function I($a, ab) { var bb = ab.x - $a.x, cb = ab.z - $a.z; return Math.sqrt(bb * bb + cb * cb); }
function J($a) { var ab = 0, bb, cb; for (bb = 0, cb = $a.length - 1; bb < $a.length; cb = bb++) ab += $a[cb][0] * $a[bb][1] - $a[bb][0] * $a[cb][1]; return Math.abs(ab) / 2; }
function K($a, ab, bb) { var cb = false, db, eb; for (db = 0, eb = $a.length - 1; db < $a.length; eb = db++) if ((($a[db][1] > bb) !== ($a[eb][1] > bb)) && (ab < ($a[eb][0] - $a[db][0]) * (bb - $a[db][1]) / ($a[eb][1] - $a[db][1]) + $a[db][0])) cb = !cb; return cb; }
function L($a, ab, bb) {
var cb = { id: E(bb === "exutorio" ? "EX" : "PV", w.m.nos), tipo: bb, x: Math.round($a * 100) / 100, z: Math.round(ab * 100) / 100, cota: B($a, ab) };
w.m.nos.push(cb); return cb;
}
function M($a, ab) {
if ($a.id === ab.id || i(w.m.trechos).some(function (fb) { return (fb.de === $a.id && fb.para === ab.id) || (fb.de === ab.id && fb.para === $a.id); })) return null;
if (i(w.m.trechos).some(function (fb) { return fb.de === $a.id; })) { Aa("O PV " + $a.id + " já tem um trecho de saída: a galeria é ramificada (um só trecho sai de cada PV)."); return null; }
var bb = Math.round(I($a, ab) * 100) / 100, cb = bb > 0 ? ($a.cota - ab.cota) / bb : 0;
var db = { id: E("T", w.m.trechos), de: $a.id, para: ab.id, comp: bb, forma: "circular", diam: n(w.dn) || 400, material: w.material, decl: Math.max(0.005, Math.round(cb * 1e5) / 1e5) };
var eb = n(w.nManning); if (l(eb) && eb > 0) db.n = eb;
w.m.trechos.push(db); return db;
}
function N($a) { i(w.m.trechos).forEach(function (ab) { if (ab.de === $a || ab.para === $a) { var bb = F(ab.de), cb = F(ab.para); if (bb && cb) ab.comp = Math.round(I(bb, cb) * 100) / 100; } }); }
function O() {
if (w.sel.trecho) w.m.trechos = w.m.trechos.filter(function (ab) { return ab.id !== w.sel.trecho; });
else if (w.sel.bacia) w.bacias = w.bacias.filter(function (ab) { return ab.id !== w.sel.bacia; });
else if (w.sel.no) { var $a = w.sel.no; w.m.nos = w.m.nos.filter(function (ab) { return ab.id !== $a; }); w.m.trechos = w.m.trechos.filter(function (ab) { return ab.de !== $a && ab.para !== $a; }); w.bacias.forEach(function (ab) { if (ab.no === $a) ab.no = ""; }); }
w.sel = { no: null, trecho: null, bacia: null }; P();
}
function P() { w.res = null; w.dim = null; w.qto = null; w.detRes = null; w.sujo = true; if (w.cena) Wa(true); }
function Q($a, ab) { var bb = {}; ab.forEach(function (cb) { var db = n($a[cb]); if (l(db)) bb[cb] = db; }); return bb; }
function R() { var $a = Q(w.crit, s); $a.fonte = w.crit.fonte; return $a; }
function S() { var $a = Q(w.op, t); var ab = n(w.crit.tcMin); if (l(ab)) $a.tcMin = ab; if (w.op.concordancia) $a.concordancia = w.op.concordancia; return $a; }
function T() { var $a = Q(w.idf, ["K", "a", "b", "c"]); $a.fonte = w.idf.fonte; return $a; }
function U() { w.m.opcoes = S(); w.m.criterio = R(); w.m.idf = T(); w.m.Tr = n(w.Tr); w.m.fonteTr = w.fonteTr; }
function V() { return { idf: T(), Tr: n(w.Tr), tcMin: n(w.crit.tcMin), metodo: "auto" }; }
function W() { var $a = j(w.det.chuva).split(/[;\s]+/).map(n).filter(l), ab = n(w.det.passoMin); return $a.length && l(ab) && ab > 0 ? { mmh: $a, passoS: ab * 60 } : null; }
function X($a) {
var ab = a.InfDren; if (!ab) return { ok: false, motivo: "O motor de hidrologia não carregou." };
var bb = V(); var cb = W(); if (cb) bb.chuva = cb;
return ab.vazaoDaBacia({ id: $a.id, areaHa: $a.areaHa, C: $a.C, CN: $a.CN, tc: $a.tc }, bb);
}
function Y() {
var $a = a.InfDren, ab = {}, bb = []; if (!$a) return bb;
w.bacias.forEach(function (cb) { if (cb.no && F(cb.no)) (ab[cb.no] = ab[cb.no] || []).push(cb); });
Object.keys(ab).forEach(function (cb) {
var db = F(cb), eb = ab[cb], fb = $a.ponderar(eb.map(function (hb) { return { id: hb.id, area: hb.areaHa, C: hb.C }; })), gb = eb.map(function (hb) { return hb.tc; }).filter(l);
db.areaHa = Math.round(eb.reduce(function (hb, ib) { return hb + (l(ib.areaHa) ? ib.areaHa : 0); }, 0) * 1e4) / 1e4;
if (fb.C != null) db.C = fb.C; else { delete db.C; bb.push("PV " + cb + ": faltam C em " + fb.faltaC.join(", ") + "."); }
if (gb.length) db.tEntrada = Math.max.apply(null, gb); else { delete db.tEntrada; bb.push("PV " + cb + ": falta o tc das bacias."); }
});
return bb;
}
function Z() {
var $a = D(), ab = y(), bb;
function cb(fb, gb) { return ab ? B(fb, gb) : Math.round((100 - 0.015 * fb + 0.012 * Math.abs(gb - 150)) * 100) / 100; }
function db(fb, gb, hb, ib) { $a.nos.push({ id: fb, tipo: ib || "pv", x: gb, z: hb, cota: cb(gb, hb) }); }
function eb(fb, gb, hb) { var ib = $a.nos.filter(function (kb) { return kb.id === gb; })[0], jb = $a.nos.filter(function (kb) { return kb.id === hb; })[0]; $a.trechos.push({ id: fb, de: gb, para: hb, comp: Math.round(I(ib, jb) * 100) / 100, forma: "circular", diam: 400, decl: 0.01, n: n(w.nManning) || 0.013, material: "concreto" }); }
for (bb = 0; bb <= 8; bb++) db("A" + bb, bb * 50, 150); db("EX", 450, 150, "exutorio");
for (bb = 0; bb < 8; bb++) eb("TA" + (bb + 1), "A" + bb, "A" + (bb + 1)); eb("TA9", "A8", "EX");
for (bb = 0; bb <= 3; bb++) db("B" + bb, 200, bb * 37.5);
for (bb = 0; bb < 3; bb++) eb("TB" + (bb + 1), "B" + bb, "B" + (bb + 1)); eb("TB4", "B3", "A4");
return $a;
}
function _() { var $a = [], ab; for (ab = 0; ab < 8; ab++) $a.push({ id: "BA" + (ab + 1), areaHa: 0.5, C: 0.7, CN: 85, tc: 10, no: "A" + ab, poligono: [[ab * 50, 100], [ab * 50 + 50, 100], [ab * 50 + 50, 200], [ab * 50, 200]] }); for (ab = 0; ab <= 3; ab++) $a.push({ id: "BB" + (ab + 1), areaHa: 0.4, C: 0.7, CN: 85, tc: 10, no: "B" + ab, poligono: [[150 + (ab % 2) * 50, ab * 37.5], [200 + (ab % 2) * 50, ab * 37.5], [200 + (ab % 2) * 50, ab * 37.5 + 30], [150 + (ab % 2) * 50, ab * 37.5 + 30]] }); return $a; }
function $() {
if (!w.m || !i(w.m.nos).length) { Aa("Desenhe a galeria (PVs e trechos, no sentido do escoamento) antes de calcular."); return false; }
var $a = Y(); U(); var ab;
try { ab = e().calcular(r(w.m)); } catch (cb) { Aa("O cálculo falhou: " + cb.message); return false; }
if (!ab || !ab.ok) { Aa([ab && ab.motivo || "A galeria não pôde ser calculada."].concat(i(ab && ab.pendencias))); return false; }
w.res = ab; w.dim = null; w.qto = null;
var bb = $a.slice(); if (ab.foraCriterio.length) bb.push("FORA DO CRITÉRIO: " + ab.foraCriterio.join(", ")); i(ab.avisos).forEach(function (cb) { bb.push(cb); }); i(ab.pendencias).forEach(function (cb) { bb.push("Pendência: " + cb); });
Aa(bb.length ? bb : ["Galeria calculada: " + ab.listaTrechos.length + " trecho(s), " + m(ab.extensaoTotal, 1) + " m."]); Xa(); return true;
}
function aa($a, ab) {
var bb = I($a, ab), cb = Math.max(1, Math.ceil(bb / 10)), db = [], eb, fb = Q(w.calhaP, u); if (!(bb > 0)) return null;
for (eb = 0; eb <= cb; eb++) { var gb = $a.x + (ab.x - $a.x) * eb / cb, hb = $a.z + (ab.z - $a.z) * eb / cb; db.push({ s: Math.round(bb * eb / cb * 100) / 100, x: Math.round(gb * 100) / 100, z: Math.round(hb * 100) / 100, y: B(gb, hb) }); }
var ib = { id: E("C", w.calhas), lado: 1, pts: db }; u.forEach(function (jb) { if (l(fb[jb])) ib[jb] = fb[jb]; }); w.calhas.push(ib); return ib;
}
function ba() {
var $a = a.InfDrenSarjeta; if (!$a) { Aa("O motor de sarjeta não carregou."); return false; }
if (!w.calhas.length) { Aa("Desenhe ao menos uma sarjeta (ferramenta Sarjeta: dois cliques ao longo da rua) ou carregue o exemplo."); return false; }
var ab = { tipo: w.bocaTipo }, bb = n(w.bocaL); if (l(bb)) ab.L = bb; var cb = [], db = [], eb = [];
if (!(bb > 0)) { Aa("Informe o comprimento da boca de lobo (m) e o alagamento admissível antes de varrer as sarjetas."); return false; }
w.calhas.forEach(function (hb) {
var ib = $a.varrer(hb, { idf: T(), Tr: n(w.Tr), tcMin: n(w.crit.tcMin) || 0, Tadm: n(w.Tadm), boca: ab, passo: n(w.passo) || 0.5 });
cb.push(ib); if (ib.ok) ib.bocas.forEach(function (jb) { db.push(jb); });
else eb.push(ib.motivo); i(ib.avisos).forEach(function (jb) { eb.push(jb); });
});
w.sarj = cb; w.bocas = db; w.sujo = true; w.qto = null;
var fb = a.InfDrenAcopla; if (fb && w.res) { var gb = fb.ligarBocas(db, w.res, { tol: 5 }); w.ligacao = gb.lig; gb.avisos.forEach(function (hb) { eb.push(hb); }); } else w.ligacao = null;
cb.forEach(function (hb) { i(hb.pendencias).forEach(function (ib) { if (eb.indexOf("Pendência: " + ib) < 0) eb.push("Pendência: " + ib); }); });
Aa(eb.length ? eb : [db.length + " boca(s) de lobo sugerida(s) em " + cb.length + " sarjeta(s)."]); w.aba = "sarjetas"; za(); Ia(); return true;
}
function ca() {
var $a = a.InfDrenGaleriaDim; if (!$a) { Aa("O módulo de dimensionamento não carregou."); return; }
Y(); U(); w.dim = $a.dimensionar(r(w.m), R(), { nPadrao: n(w.nManning) || undefined }); w.aba = "dim"; za(); Ia();
Aa(w.dim.ok ? "Proposta pronta: confira a aba Dimensionamento e aplique se concordar." : (w.dim.motivo || "Sem proposta."));
}
function da() {
var $a = w.dim; if (!$a || !$a.ok) return;
i($a.mudancas).forEach(function (ab) { var bb = G(ab.trecho); if (bb) { bb.forma = ab.para.forma || bb.forma; bb.diam = ab.para.diam; bb.decl = ab.para.decl; if (ab.para.B != null) bb.B = ab.para.B; if (ab.para.H != null) bb.H = ab.para.H; if (ab.para.n != null && !(bb.n > 0)) bb.n = ab.para.n; } });
P(); Aa("Trocas aplicadas. Calculando a galeria com os novos diâmetros e declividades."); w.aba = "planta"; za(); $();
}
function ea() {
var $a = a.InfDrenDet, ab = a.InfDren, bb = x(), cb = Q(w.det, v), db = [];
if (!$a || !ab) { Aa("O módulo de detenção não carregou."); return; }
if (!bb) db.push("Sem superfície do terreno no projeto: a curva cota x volume vem dela.");
["x0", "z0", "x1", "z1", "hMax", "orifCota", "orifDiam"].forEach(function (pb) { if (!l(cb[pb])) db.push("Informar " + pb + "."); });
var eb = H(w.det.bacia) || w.bacias[0]; if (!eb) db.push("Informar a bacia que alimenta a detenção (aba Bacias).");
var fb = W(); if (!fb) db.push("Informar a chuva de projeto (mm/h por bloco) e o passo em minutos, com a fonte.");
if (eb && !(l(eb.CN) && l(eb.tc) && l(eb.areaHa))) db.push("A bacia " + eb.id + " precisa de área, CN e tc para o hidrograma SCS.");
if (db.length) { w.detRes = { ok: false, pendencias: db }; w.aba = "det"; za(); Ia(); Aa(db); return; }
var gb = [[cb.x0, cb.z0], [cb.x1, cb.z0], [cb.x1, cb.z1], [cb.x0, cb.z1]], hb = l(cb.hMin) ? cb.hMin : bb.zmin;
var ib = $a.curvaVolume(bb, gb, null, 0), jb = []; var kb, lb = Math.max(2, Math.round(cb.passos || 20)); for (kb = 0; kb <= lb; kb++) jb.push(hb + (cb.hMax - hb) * kb / lb);
ib = $a.curvaVolume(bb, gb, jb);
var mb = ab.hidrogramaSCS({ id: eb.id, areaHa: eb.areaHa, CN: eb.CN, tc: eb.tc }, fb, {});
if (!mb.ok) { w.detRes = { ok: false, pendencias: [mb.motivo] }; w.aba = "det"; za(); Ia(); Aa(mb.motivo); return; }
var nb = { orificios: [{ cota: cb.orifCota, diam: cb.orifDiam }], vertedores: l(cb.vertCota) && l(cb.vertL) ? [{ cota: cb.vertCota, L: cb.vertL }] : [] };
var ob = $a.puls({ dt: fb.passoS, q: mb.q }, ib, nb, { h0: l(cb.h0) ? cb.h0 : undefined, cotaTransbordo: l(cb.cotaTransbordo) ? cb.cotaTransbordo : undefined });
w.detRes = { ok: ob.ok, motivo: ob.motivo, curva: ib, puls: ob, estrutura: nb, hid: mb, nome: "Detenção " + eb.id, bacia: eb.id, regiao: gb }; w.qto = null; w.sujo = true; w.aba = "det"; za(); Ia();
Aa(ob.ok ? ["Pico de entrada " + m(ob.picoEntrada, 3) + " m³/s; pico de saída " + m(ob.picoSaida, 3) + " m³/s; volume máximo " + m(ob.volumeMax, 0) + " m³; lâmina máxima na cota " + m(ob.hMax, 2) + " m."].concat(i(ob.avisos)) : ob.motivo);
}
function fa() { var $a = a.Analitico; if (!$a || !$a.carregado || !$a._porCodigo) return null; return Object.keys($a._porCodigo).map(function (ab) { return $a._porCodigo[ab]; }); }
function ga() {
var $a = a.InfDrenQto; if (!$a) { Aa("O módulo de quantitativos não carregou."); return; }
if (!w.res && !$()) return;
var ab = { terreno: y(), folga: n(w.folga), berco: n(w.berco), escoramentoAPartir: n(w.escoramentoAPartir), espParede: n(w.op.espParede) || 0, bocas: w.bocas };
var bb = w.detRes; if (bb && bb.ok && bb.puls && bb.puls.ok) { var cb = bb.curva.pts[0].S; ab.detencao = { volumeUtil: Math.max(0, bb.puls.volumeMax - bb.puls.volInicial), escavacao: bb.puls.volumeMax - cb, area: bb.curva.areaRegiao }; }
var db = $a.quantitativos(w.res, w.m.nos, ab), eb = fa();
if (db && i(db.itens).length && eb && $a.candidatar) $a.candidatar(db.itens, eb);
else if (db) db.pendencias = i(db.pendencias).concat(["Base de composições não carregada: todas as linhas ficam PENDENTES, com a quantidade."]);
w.qto = db; w.aba = "qto"; za(); Ia(); Aa(db && i(db.itens).length ? i(db.itens).length + " item(ns) levantados do traçado." : "Sem itens.");
}
function ha() { return w.bacias.map(function ($a) { var ab = X($a); return { id: $a.id, areaHa: $a.areaHa, C: $a.C, CN: $a.CN, tc: $a.tc, Q: ab && ab.ok ? ab.Q : null, escolha: ab && ab.escolha, poligono: $a.poligono, no: $a.no }; }); }
function ia() {
var $a = q(); U();
return { nome: w.nome, modelo: w.m, res: w.res, idf: T(), Tr: n(w.Tr), Tadm: n(w.Tadm), bacias: ha(), sarjetas: w.sarj.filter(function (ab) { return ab.ok; }), bocas: w.bocas, qto: w.qto, dim: w.dim, terreno: y(), S: x(),
detencao: w.detRes && w.detRes.ok ? { curva: w.detRes.curva, puls: w.detRes.puls, estrutura: w.detRes.estrutura, nome: w.detRes.nome } : null, obra: $a && $a.obra ? $a.obra : null };
}
function ja() {
if (!w.res && !$()) return; var $a = a.InfDrenMemorial; if (!$a) { Aa("O módulo do memorial não carregou."); return; }
if (!w.qto) ga();
var ab = ia(), bb = $a.gerar(ab, { obra: ab.obra || {} });
if (!bb.ok) { Aa(bb.motivo || "Memorial não gerado."); return; }
w.memorial = bb.html;
try { var cb = a.open("", "_blank"); if (cb) { cb.document.write(bb.html); cb.document.close(); } else pa("memorial-drenagem.html", bb.html, "text/html;charset=utf-8"); } catch (db) { pa("memorial-drenagem.html", bb.html, "text/html;charset=utf-8"); }
Aa(["Memorial gerado."].concat(i(bb.pendencias).map(function (db) { return "Pendência: " + db; })));
}
function ka() {
if (!w.res && !$()) return; var $a = a.InfDrenPranchas, ab = a.SvgPdf; if (!$a) { Aa("O módulo das pranchas não carregou."); return; }
if (!w.qto) ga();
var bb = ia(), cb = q(), db = $a.gerar(bb, { obra: cb && cb.obra && cb.obra.nome ? cb.obra.nome : "", empresa: "RA Engenharia" });
if (!db.ok) { Aa(i(db.avisos).length ? db.avisos : "Pranchas não geradas."); return; }
w.folhas = db.folhas;
if (!ab) { Aa("O gerador de PDF não carregou."); return; }
pa("pranchas-drenagem.pdf", ab.pdf(db.folhas.map(function (eb) { return eb.svg; }), { titulo: "Drenagem pluvial" }), "application/pdf"); Aa(["Pranchas geradas: " + db.folhas.length + " folha(s)."].concat(i(db.avisos)));
}
function la() {
if (!w.res && !$()) return; var $a = a.InfDrenInp; if (!$a) { Aa("O exportador SWMM não carregou."); return; }
var ab = $a.exportar(w.res, { nome: w.nome }); if (!ab.ok) { Aa(ab.motivo || "Não exportou."); return; }
pa("galeria-swmm.inp", ab.inp, "text/plain;charset=utf-8"); Aa(["Arquivo do SWMM gerado (" + ab.resumo.trechos + " trechos, vazão constante de projeto por trecho)."].concat(i(ab.avisos)));
}
function ma() {
if (!w.m) return false; U(); var $a = g();
var ab = { op: "infDren", id: w.id, nome: w.nome, modelo: r(w.m), bacias: r(w.bacias), calhas: r(w.calhas), par: { Tadm: n(w.Tadm), bocaTipo: w.bocaTipo, bocaL: n(w.bocaL), passo: n(w.passo), material: w.material, dn: n(w.dn), nManning: n(w.nManning), folga: n(w.folga), berco: n(w.berco) }, det: Q(w.det, v) };
try { if ($a && $a.instOp) { $a.instOp(ab); w.sujo = false; p("Drenagem salva na obra."); return true; } } catch (bb) { Aa("Não foi possível salvar: " + bb.message); return false; }
Aa("O projeto não está aberto: a drenagem não foi salva na obra."); return false;
}
function na($a) {
var ab = $a.criterio || {}, bb = $a.opcoes || {}, cb = $a.idf || {};
s.forEach(function (db) { w.crit[db] = ab[db] == null ? (db === "tcMin" && bb.tcMin != null ? String(bb.tcMin).replace(".", ",") : "") : String(ab[db]).replace(".", ","); }); w.crit.fonte = ab.fonte || "";
t.forEach(function (db) { w.op[db] = bb[db] == null ? "" : String(bb[db]).replace(".", ","); }); w.op.concordancia = bb.concordancia || "";
["K", "a", "b", "c"].forEach(function (db) { w.idf[db] = cb[db] == null ? "" : String(cb[db]).replace(".", ","); }); w.idf.fonte = cb.fonte || ""; w.Tr = $a.Tr == null ? "" : String($a.Tr).replace(".", ","); w.fonteTr = $a.fonteTr || "";
}
function oa() {
var $a = C("infDren", "infDrenApagar"), ab = $a.filter(function (cb) { return cb.id === w.id; })[0] || $a[$a.length - 1]; if (!ab || !ab.modelo) return false;
w.id = ab.id; w.nome = ab.nome || w.nome; w.m = r(ab.modelo); w.bacias = i(ab.bacias).length ? r(ab.bacias) : []; w.calhas = i(ab.calhas).length ? r(ab.calhas) : []; na(w.m);
var bb = ab.par || {}; ["Tadm", "bocaL", "passo", "dn", "nManning", "folga", "berco"].forEach(function (cb) { if (l(bb[cb])) w[cb] = String(bb[cb]).replace(".", ","); }); if (bb.bocaTipo) w.bocaTipo = bb.bocaTipo; if (bb.material) w.material = bb.material;
v.forEach(function (cb) { if (ab.det && ab.det[cb] != null) w.det[cb] = String(ab.det[cb]).replace(".", ","); });
return true;
}
function pa($a, ab, bb) {
try { var cb = new a.Blob([ab], { type: bb || "text/plain;charset=utf-8" }), db = c().createElement("a"); db.href = a.URL.createObjectURL(cb); db.download = $a; c().body.appendChild(db); db.click(); a.setTimeout(function () { try { c().body.removeChild(db); a.URL.revokeObjectURL(db.href); } catch (eb) {} }, 500); return true; } catch (eb) { return false; }
}
function qa() {
if (o("inf-dren-css")) return;
var $a = c().createElement("style"); $a.id = "inf-dren-css";
$a.textContent =
"#inf-dren{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1380px,calc(100vw - 20px));height:min(830px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
"#inf-dren .id-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#1f4e79,#2f78b5);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-dren .id-topo span{flex:1}#inf-dren .id-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
"#inf-dren .id-corpo{flex:1;display:flex;min-height:0}#inf-dren .id-esq{width:340px;border-right:1px solid #d3e0ee;overflow:auto;padding:8px 12px 14px;background:#f5f9fd}#inf-dren .id-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
"#inf-dren h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3b6a99}" +
"#inf-dren select,#inf-dren input[type=text],#inf-dren textarea{font:inherit;padding:2px 4px;border:1px solid #9db9d6;border-radius:4px;background:#fff;color:#1c2733;box-sizing:border-box}" +
"#inf-dren .id-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-dren .id-l label{width:136px;color:#34506b;flex:none;font-size:12px}#inf-dren .id-l input[type=text]{width:74px}#inf-dren .id-l input.id-w{flex:1;width:auto}" +
"#inf-dren .id-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #8fb0d1;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1c2f44}#inf-dren .id-bt:hover{background:#e6f0fa}#inf-dren .id-bt.on{background:#1f4e79;color:#fff;border-color:#1f4e79}#inf-dren .id-bt.pri{background:#0f6b3a;color:#fff;border-color:#0f6b3a}" +
"#inf-dren .id-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #d3e0ee;flex-wrap:wrap;background:#fbfdff}" +
"#inf-dren .id-vista{flex:1;min-height:0;position:relative;background:#f4f7fa;overflow:hidden}#inf-dren canvas.id-cv{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}#inf-dren .id-tab{position:absolute;left:0;top:0;right:0;bottom:0;overflow:auto;padding:8px 12px;background:#fff}" +
"#inf-dren .id-leg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.94);border:1px solid #9db9d6;border-radius:8px;padding:6px 10px;min-width:200px;font-size:11px}#inf-dren .id-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-dren .id-rn{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}" +
"#inf-dren table.id-t{border-collapse:collapse;font-size:12px}#inf-dren table.id-t td,#inf-dren table.id-t th{border-bottom:1px solid #dbe6f1;padding:2px 7px;text-align:right;white-space:nowrap}#inf-dren table.id-t th{background:#e8f0f8;position:sticky;top:0}#inf-dren table.id-t td:first-child,#inf-dren table.id-t th:first-child{text-align:left}#inf-dren tr.fora td{color:#a00000;font-weight:600}#inf-dren table.id-t.id-ult td:last-child{white-space:normal;text-align:left;min-width:170px}" +
"#inf-dren .id-msg{padding:6px 12px;border-top:1px solid #d3e0ee;min-height:34px;max-height:92px;overflow:auto;font-size:12px;color:#1c2f44;white-space:pre-wrap}#inf-dren .id-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-dren .id-ok{color:#1d6b32}" +
"#inf-dren-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#1c2f44;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif}" +
"#inf-dren-cena button,#inf-dren-cena select{font:inherit;padding:4px 9px;border:1px solid #8fb0d1;border-radius:6px;background:#fff;cursor:pointer}";
c().head.appendChild($a);
}
function ra() {
var $a = c(); qa();
var ab = o("inf-dren"); if (ab) return ab;
ab = $a.createElement("div"); ab.id = "inf-dren"; b = ab;
ab.innerHTML = "<div class='id-topo'><span>Drenagem pluvial — bacias, sarjetas, galeria e detenção</span><button class='id-x' data-id='fechar' title='Fechar'>&times;</button></div>" +
"<div class='id-corpo'><div class='id-esq' id='id-esq'></div><div class='id-dir'><div class='id-abas' id='id-abas'></div>" +
"<div class='id-vista' id='id-vista'><canvas class='id-cv' id='id-cv'></canvas><div class='id-tab' id='id-tab' style='display:none'></div><div class='id-leg' id='id-leg'></div></div>" +
"<div class='id-msg' id='id-msg'></div></div></div>";
$a.body.appendChild(ab);
ab.addEventListener("click", function (cb) {
var db = cb.target; if (db && (db.tagName === "SELECT" || db.tagName === "INPUT" || db.tagName === "OPTION" || db.tagName === "CANVAS" || db.tagName === "TEXTAREA")) return;
while (db && db !== ab && !(db.getAttribute && db.getAttribute("data-id"))) db = db.parentNode;
if (db && db !== ab && db.getAttribute) Ra(db.getAttribute("data-id"), db);
});
ab.addEventListener("change", function (cb) { var db = cb.target; if (db && db.getAttribute && db.getAttribute("data-idc")) Ba(db.getAttribute("data-idc"), db); });
var bb = o("id-cv");
bb.addEventListener("mousedown", function (cb) { La(cb, "down"); }); bb.addEventListener("mousemove", function (cb) { La(cb, "move"); }); d("mouseup", function (cb) { La(cb, "up"); });
d("resize", function () { if (w.aberto) Ia(); });
return ab;
}
function sa($a, ab, bb, cb) { return "<div class='id-l'><label title='" + k(cb || "") + "'>" + k($a) + "</label><input type='text' data-idc='" + ab + "' value='" + k(bb) + "'></div>"; }
function ta($a, ab, bb, cb) { return "<div class='id-l'><label>" + k($a) + "</label><select data-idc='" + ab + "'>" + cb.map(function (db) { return "<option value='" + k(db[0]) + "'" + (String(bb) === String(db[0]) ? " selected" : "") + ">" + k(db[1]) + "</option>"; }).join("") + "</select></div>"; }
function ua() {
var $a = o("id-esq"); if (!$a) return; var ab = [], bb = a.InfDrenTabelas;
ab.push("<h4>1. Desenhar</h4>");
[["sel", "Selecionar"], ["bacia", "Bacia"], ["calha", "Sarjeta"], ["pv", "PV"], ["exutorio", "Exutório"], ["tubo", "Trecho"]].forEach(function (fb) { ab.push("<button class='id-bt" + (w.ferr === fb[0] ? " on" : "") + "' data-id='ferr' data-f='" + fb[0] + "'>" + fb[1] + "</button>"); });
ab.push("<button class='id-bt' data-id='apagar'>Apagar seleção</button><button class='id-bt' data-id='cotas' title='Relê a cota do terreno de todos os PVs'>Cotas do terreno</button>");
ab.push("<div class='id-pend'>" + va() + "</div>");
if (w.ferr === "bacia") ab.push("<button class='id-bt pri' data-id='fechar-bacia'>Fechar bacia (" + w.poli.length + " vértices)</button><button class='id-bt' data-id='cancelar-bacia'>Cancelar</button>");
ab.push(ta("Material", "material", w.material, [["concreto", "Concreto"], ["pvc", "PVC"], ["pead", "PEAD"], ["", "(não informado)"]])); ab.push(sa("DN do trecho (mm)", "dn", w.dn)); ab.push(sa("n de Manning", "nManning", w.nManning, "Coeficiente de rugosidade do tubo: informe com a fonte (IPR-724 Tabela 50 ou HEC-22 Tabela 4.4)"));
ab.push("<h4>Seleção</h4>"); ab.push(wa());
ab.push("<h4>Chuva (informe a fonte)</h4>");
ab.push(sa("IDF: K", "i_K", w.idf.K)); ab.push(sa("IDF: a", "i_a", w.idf.a)); ab.push(sa("IDF: b", "i_b", w.idf.b)); ab.push(sa("IDF: c", "i_c", w.idf.c, "i = K Tr^a / (t + b)^c, t em min, i em mm/h"));
ab.push("<div class='id-l'><label>Fonte da IDF</label><input type='text' class='id-w' data-idc='i_fonte' value='" + k(w.idf.fonte) + "' placeholder='cidade, autor, ano'></div>");
ab.push(sa("Tempo de retorno (anos)", "Tr", w.Tr)); ab.push("<div class='id-l'><label>Fonte do Tr</label><input type='text' class='id-w' data-idc='fonteTr' value='" + k(w.fonteTr) + "'></div>");
var cb = a.InfDren ? a.InfDren.pendenciasChuva(T(), n(w.Tr)) : []; cb.forEach(function (fb) { ab.push("<div class='id-pend'>• " + k(fb) + "</div>"); });
ab.push("<h4>2. Sarjeta e boca de lobo</h4>");
ab.push(sa("Alagamento admissível (m)", "Tadm", w.Tadm, "Largura de alagamento: norma municipal")); ab.push(ta("Tipo da boca", "bocaTipo", w.bocaTipo, [["guia", "Guia (abertura)"], ["grelha", "Grelha"], ["combinada", "Combinada"]])); ab.push(sa("Comprimento da boca (m)", "bocaL", w.bocaL)); ab.push(sa("Passo da varredura (m)", "passo", w.passo));
u.forEach(function (fb) { var gb = { Sx: "Sx da pista (m/m)", W: "Largura da sarjeta W (m)", a: "Rebaixo a (m)", n: "n da sarjeta", h: "Altura da guia (m)", largContrib: "Largura de contrib. (m)", C: "C da faixa", tEntrada: "Tempo de entrada (min)" }[fb]; ab.push(sa(gb, "k_" + fb, w.calhaP[fb])); });
ab.push("<h4>3. Galeria: concordância e critérios (informe a fonte)</h4>");
ab.push(ta("Concordância dos PVs", "o_concordancia", w.op.concordancia, [["", "(informar)"], ["geratriz", "Geratriz inferior"], ["lamina", "Lâmina"], ["coroa", "Geratriz superior"]]));
ab.push(sa("Perda mínima no PV (m)", "o_perdaPV", w.op.perdaPV)); ab.push(sa("Margem do terreno (m)", "o_margemTerreno", w.op.margemTerreno, "Folga entre a linha piezométrica e o terreno do PV")); ab.push(sa("Espessura da parede (m)", "o_espParede", w.op.espParede));
ab.push(sa("Velocidade máx. (m/s)", "c_velMax", w.crit.velMax)); ab.push(sa("Velocidade mín. (m/s)", "c_velMin", w.crit.velMin)); ab.push(sa("Lâmina mín. y/D", "c_yDmin", w.crit.yDmin)); ab.push(sa("Lâmina máx. y/D", "c_yDmax", w.crit.yDmax)); ab.push(sa("Diâmetro mín. (mm)", "c_diamMin", w.crit.diamMin)); ab.push(sa("Recobrimento mín. (m)", "c_recobMin", w.crit.recobMin)); ab.push(sa("tc mínimo (min)", "c_tcMin", w.crit.tcMin));
ab.push("<div class='id-l'><label>Fonte</label><input type='text' class='id-w' data-idc='c_fonte' value='" + k(w.crit.fonte) + "' placeholder='IPR-724 6.5, ou norma municipal'></div>");
ab.push("<button class='id-bt' data-id='critpad' title='Preenche com os valores impressos no IPR-724 6.5 (p. 297-301); edite se a norma local pedir outro'>Critério IPR-724</button>");
var db = []; var eb = R(); ["velMax", "velMin", "yDmax", "diamMin", "recobMin"].forEach(function (fb) { if (eb[fb] == null) db.push("Informar o critério " + fb + "."); }); if (!eb.fonte) db.push("Informar a fonte dos critérios."); db.forEach(function (fb) { ab.push("<div class='id-pend'>• " + k(fb) + "</div>"); });
ab.push("<h4>Vala e quantitativos</h4>"); ab.push(sa("Folga lateral total (m)", "folga", w.folga)); ab.push(sa("Berço (m)", "berco", w.berco)); ab.push(sa("Escorar a partir de (m)", "escoramentoAPartir", w.escoramentoAPartir, "Decisão do projetista. Vazio = 1,25 m (NBR 17015:2023 4.2.6.1; valor conferido no texto da norma, exemplar de consulta não licenciado à RA — conferir a edição vigente antes de assinar)"));
ab.push("<h4>Etapas e saídas</h4>");
ab.push("<button class='id-bt' data-id='varrer'>Sarjetas e bocas</button><button class='id-bt pri' data-id='calcular'>Calcular galeria</button><button class='id-bt' data-id='dimensionar'>Dimensionar</button><button class='id-bt' data-id='detencao'>Detenção</button><button class='id-bt' data-id='quant'>Quantitativos</button>");
ab.push("<button class='id-bt' data-id='csv'>Planilha (CSV)</button><button class='id-bt' data-id='inp'>SWMM (.inp)</button><button class='id-bt' data-id='memorial'>Memorial</button><button class='id-bt' data-id='pranchas'>Pranchas (PDF)</button><button class='id-bt' data-id='cena3d'>Ver na cena 3D</button>");
ab.push("<h4>Projeto</h4><button class='id-bt' data-id='exemplo'>Carregar exemplo</button><button class='id-bt' data-id='limpar'>Novo projeto</button><button class='id-bt' data-id='salvar'>Salvar na obra</button>");
$a.innerHTML = ab.join("");
}
function va() {
return { sel: "Clique num PV, trecho ou bacia para editar; arraste um PV para movê-lo.", bacia: "Clique para cada vértice da bacia; para fechar, clique em Fechar bacia (mínimo 3 vértices).", calha: "Dois cliques ao longo da rua: início e fim da sarjeta (a cota vem do terreno).", pv: "Clique na planta para criar um PV (cota lida do terreno).", exutorio: "Clique na planta para o ponto de lançamento.",
tubo: w.de ? "Clique no PV de jusante (o escoamento vai do primeiro para o segundo)." : "Clique no PV de montante (ou num ponto livre: o PV é criado)." }[w.ferr] || "";
}
function wa() {
var $a = [], ab = w.sel.no ? F(w.sel.no) : null, bb = w.sel.trecho ? G(w.sel.trecho) : null, cb = w.sel.bacia ? H(w.sel.bacia) : null;
if (ab) {
$a.push("<div><b>" + k(ab.id) + "</b> — " + k(ab.tipo) + "</div>"); $a.push(sa("Cota do terreno (m)", "s_cota", m(ab.cota, 2))); $a.push(sa("Vazão concentrada (m³/s)", "s_qConc", ab.qConc == null ? "" : m(ab.qConc, 3)));
$a.push(sa("Profundidade inicial (m)", "s_profInicial", ab.profInicial == null ? "" : m(ab.profInicial, 2), "Só PV de cabeceira")); $a.push(sa("Fundo de saída fixo (m)", "s_cotaFundoSaida", ab.cotaFundoSaida == null ? "" : m(ab.cotaFundoSaida, 3), "Fixa a cota do fundo (ex.: ligação em rede existente)"));
$a.push("<div class='id-pend'>Área e C do PV vêm das bacias ligadas a ele (Calcular galeria).</div>");
} else if (bb) {
$a.push("<div><b>" + k(bb.id) + "</b> — " + k(bb.de) + " &rarr; " + k(bb.para) + "</div>"); $a.push(ta("Forma", "s_forma", bb.forma || "circular", [["circular", "Circular"], ["retangular", "Celular (retangular)"]]));
if (bb.forma === "retangular") { $a.push(sa("Largura B (m)", "s_B", bb.B == null ? "" : m(bb.B, 2))); $a.push(sa("Altura H (m)", "s_H", bb.H == null ? "" : m(bb.H, 2))); } else $a.push(sa("DN interno (mm)", "s_diam", m(bb.diam, 0)));
$a.push(sa("Comprimento (m)", "s_comp", m(bb.comp, 2))); $a.push(sa("Declividade (m/m)", "s_decl", m(bb.decl, 5))); $a.push(sa("n de Manning", "s_n", bb.n == null ? "" : m(bb.n, 4)));
$a.push("<div><label><input type='checkbox' data-idc='s_travado'" + (bb.travado ? " checked" : "") + "> travar (o dimensionamento não muda)</label></div>");
} else if (cb) {
$a.push("<div><b>" + k(cb.id) + "</b> — bacia (" + m(J(cb.poligono) / 1e4, 3) + " ha pelo desenho)</div>"); $a.push(sa("Área (ha)", "s_areaHa", cb.areaHa == null ? "" : m(cb.areaHa, 3))); $a.push(sa("C (escoamento)", "s_C", cb.C == null ? "" : m(cb.C, 2), "Ponderado por uso do solo: tabelas com fonte em InfDrenTabelas")); $a.push(sa("CN (SCS)", "s_CN", cb.CN == null ? "" : m(cb.CN, 0)));
$a.push(sa("tc (min)", "s_tc", cb.tc == null ? "" : m(cb.tc, 1), "Tempo de concentração (método das velocidades, TR-55)"));
$a.push(ta("PV de entrada", "s_no", cb.no || "", [["", "(sem PV)"]].concat(i(w.m && w.m.nos).map(function (db) { return [db.id, db.id]; }))));
} else $a.push("<div class='id-pend'>Nada selecionado.</div>");
return $a.join("");
}
var xa = [["planta", "Planta"], ["bacias", "Bacias"], ["sarjetas", "Sarjetas e bocas"], ["trechos", "Planilha da galeria"], ["pvs", "PVs"], ["perfil", "Perfil"], ["dim", "Dimensionamento"], ["det", "Detenção"], ["qto", "Quantitativos"]];
var ya = [["lamina", "Mapa: y/D"], ["velocidade", "Mapa: velocidade"], ["profundidade", "Mapa: profundidade"]];
function za() {
var $a = o("id-abas"); if (!$a) return;
$a.innerHTML = xa.map(function (ab) { return "<button class='id-bt" + (w.aba === ab[0] ? " on" : "") + "' data-id='aba' data-a='" + ab[0] + "'>" + ab[1] + "</button>"; }).join("") + "<span style='flex:1'></span>" +
ya.map(function (ab) { return "<button class='id-bt" + (w.modo === ab[0] ? " on" : "") + "' data-id='modo' data-m='" + ab[0] + "'>" + ab[1] + "</button>"; }).join("");
}
function Aa($a) { w.msg = $a ? (Array.isArray($a) ? $a : [$a]) : []; var ab = o("id-msg"); if (ab) ab.textContent = w.msg.join("\n"); }
function Ba($a, ab) {
var bb = ab.type === "checkbox" ? ab.checked : ab.value;
if ($a.indexOf("c_") === 0) { w.crit[$a.slice(2)] = bb; w.sujo = true; Ca(); Da(); return; }
if ($a.indexOf("o_") === 0) { w.op[$a.slice(2)] = bb; w.sujo = true; Ca(); Da(); return; }
if ($a.indexOf("i_") === 0) { w.idf[$a.slice(2)] = bb; w.sujo = true; Ca(); Da(); return; }
if ($a.indexOf("k_") === 0) { w.calhaP[$a.slice(2)] = bb; w.sujo = true; return; }
if ($a.indexOf("d_") === 0) { w.det[$a.slice(2)] = bb; w.sujo = true; return; }
if ($a.indexOf("s_") === 0) { Ea($a.slice(2), bb); return; }
if (["Tr", "fonteTr"].indexOf($a) >= 0) { w[$a] = bb; w.sujo = true; Ca(); Da(); return; }
if (["material", "dn", "nManning", "folga", "berco", "escoramentoAPartir", "Tadm", "bocaTipo", "bocaL", "passo"].indexOf($a) >= 0) { w[$a] = bb; w.sujo = true; }
}
function Ca() { w.res = null; w.dim = null; w.qto = null; w.detRes = null; Ia(); }
function Da() { var $a = c().activeElement, ab = $a && $a.getAttribute ? $a.getAttribute("data-idc") : null; ua(); if (ab) { var bb = c().querySelector("#id-esq [data-idc='" + ab + "']"); if (bb && bb.focus) bb.focus(); } }
function Ea($a, ab) {
var bb = w.sel.no ? F(w.sel.no) : null, cb = w.sel.trecho ? G(w.sel.trecho) : null, db = w.sel.bacia ? H(w.sel.bacia) : null, eb = n(ab), fb = String(ab).trim() === "";
if (bb) {
if ($a === "cota") { if (!l(eb)) { ua(); return; } bb.cota = eb; N(bb.id); }
else if ($a === "qConc" || $a === "profInicial" || $a === "cotaFundoSaida") { if (fb) delete bb[$a]; else if (l(eb)) bb[$a] = eb; }
} else if (cb) {
if ($a === "forma") { cb.forma = ab; if (ab === "retangular" && !(cb.B > 0)) { cb.B = 1; cb.H = 1; } }
else if ($a === "travado") { cb.travado = !!ab; }
else if ($a === "n") { if (fb) delete cb[$a]; else if (l(eb)) cb[$a] = eb; }
else if (l(eb)) { if ($a === "diam") cb.diam = eb; else if ($a === "comp") cb.comp = eb; else if ($a === "decl") cb.decl = eb; else if ($a === "B") cb.B = eb; else if ($a === "H") { cb.H = eb; cb.diam = eb * 1000; } }
} else if (db) {
if ($a === "no") db.no = ab; else if (fb) delete db[$a]; else if (l(eb)) db[$a] = eb;
}
P(); Xa();
}
function Fa() { var $a = o("id-cv"), ab = $a.getBoundingClientRect(), bb = Math.max(200, Math.round(ab.width)), cb = Math.max(150, Math.round(ab.height)); if ($a.width !== bb || $a.height !== cb) { $a.width = bb; $a.height = cb; } return [bb, cb]; }
function Ga() { return w.calhas.map(function ($a, ab) { var bb = w.sarj[ab]; return { pts: $a.pts, excede: !!(bb && bb.ok && (i(bb.violacoes).length || bb.bocas.some(function (cb) { return cb.excede; }))) }; }); }
function Ha() { return w.bocas.map(function ($a) { return { id: $a.id, x: $a.x, z: $a.z, tipo: $a.tipo, local: $a.local, excede: !!$a.excede }; }); }
function Ia() {
var $a = o("id-cv"), ab = o("id-tab"); if (!$a) return;
var bb = w.aba !== "planta"; $a.style.display = bb ? "none" : "block"; ab.style.display = bb ? "block" : "none"; o("id-leg").style.display = w.aba === "planta" ? "block" : "none";
if (bb) { Pa(); return; }
var cb = Fa(), db = $a.getContext("2d"), eb = f(); db.clearRect(0, 0, cb[0], cb[1]); db.fillStyle = "#f4f7fa"; db.fillRect(0, 0, cb[0], cb[1]);
var fb = !w.m || (!i(w.m.nos).length && !w.bacias.length && !w.calhas.length);
if (fb && !z()) { db.fillStyle = "#4b6580"; db.font = "13px sans-serif"; db.textAlign = "center"; db.fillText("Desenhe bacias, sarjetas e a galeria com as ferramentas da esquerda — ou carregue o exemplo.", cb[0] / 2, cb[1] / 2); Ja(); return; }
var gb = w.m || D(), hb = z();
if (!hb && !i(gb.nos).length) { var ib = [], jb = []; w.bacias.forEach(function (mb) { i(mb.poligono).forEach(function (nb) { ib.push(nb[0]); jb.push(nb[1]); }); }); w.calhas.forEach(function (mb) { mb.pts.forEach(function (nb) { ib.push(nb.x); jb.push(nb.z); }); }); hb = [Math.min.apply(null, ib), Math.min.apply(null, jb), Math.max.apply(null, ib), Math.max.apply(null, jb)]; }
var kb = eb.vista(gb, cb[0], cb[1], 44, hb); w.v = kb;
eb.desenharPlano(db, gb, w.res, kb, { modo: w.modo, sel: { no: w.sel.no, trecho: w.sel.trecho }, eixos: A(), pendente: w.mouse, de: w.de, bacias: w.bacias, calhas: Ga(), bocas: Ha(), rotulosBocas: false });
if (w.poli.length && a.InfRedeViz) { var lb = a.InfRedeViz; db.save(); db.strokeStyle = "#1d4ed8"; db.lineWidth = 1.5; db.setLineDash([5, 3]); db.beginPath(); w.poli.forEach(function (mb, nb) { var ob = lb.paraTela(kb, mb[0], mb[1]); if (nb) db.lineTo(ob[0], ob[1]); else db.moveTo(ob[0], ob[1]); }); db.stroke(); db.setLineDash([]); w.poli.forEach(function (mb) { var nb = lb.paraTela(kb, mb[0], mb[1]); db.fillStyle = "#1d4ed8"; db.fillRect(nb[0] - 3, nb[1] - 3, 6, 6); }); db.restore(); }
Ja();
}
function Ja() {
var $a = o("id-leg"), ab = f(); if (!$a) return;
if (!w.res || !w.res.ok) { $a.innerHTML = "<b>Sem resultado</b><div style='color:#4b6580'>Calcule a galeria para ver o mapa de cores.</div>"; return; }
var bb = ab.legenda(w.res, w.modo, R()), cb = ab.MODOS[w.modo].dec;
$a.innerHTML = "<b>" + k(bb.titulo) + (bb.un ? " (" + bb.un + ")" : "") + "</b><div class='id-rampa' style='background:linear-gradient(90deg," + bb.stops.map(function (db) { return db.cor + " " + Math.round(db.f * 100) + "%"; }).join(",") + ")'></div><div class='id-rn'><span>" + m(bb.min, cb) + "</span><span>" + m((bb.min + bb.max) / 2, cb) + "</span><span>" + m(bb.max, cb) + "</span></div>" +
bb.marcas.map(function (db) { return "<div>critério " + k(db.rot) + "</div>"; }).join("") + "<div style='color:#a00000'>Vermelho: trecho fora do critério, ou boca que não dá conta</div><div style='color:#2563eb'>Quadrado azul: boca de lobo</div>";
}
function Ka() {
if (w.poli.length < 3) { Aa("A bacia precisa de ao menos 3 vértices."); return; }
var $a = E("BA", w.bacias), ab = Math.round(J(w.poli) / 1e4 * 1e4) / 1e4, bb = { id: $a, areaHa: ab, poligono: w.poli.map(function (fb) { return [fb[0], fb[1]]; }), no: "" };
var cb = w.poli.reduce(function (fb, gb) { return [fb[0] + gb[0], fb[1] + gb[1]]; }, [0, 0]); cb = [cb[0] / w.poli.length, cb[1] / w.poli.length];
var db = null, eb = Infinity; i(w.m && w.m.nos).forEach(function (fb) { var gb = Math.hypot(fb.x - cb[0], fb.z - cb[1]); if (fb.tipo !== "exutorio" && gb < eb) { eb = gb; db = fb; } }); if (db) bb.no = db.id;
w.bacias.push(bb); w.poli = []; w.sel = { no: null, trecho: null, bacia: $a }; P(); Aa("Bacia " + $a + " criada (" + m(ab, 3) + " ha pelo desenho)" + (db ? ", ligada ao PV mais próximo (" + db.id + ")" : "") + ". Informe C, CN e tc."); Xa();
}
function La($a, ab) {
if (!w.aberto || !w.m || w.aba !== "planta") { if (ab === "up") w.arr = null; return; }
var bb = o("id-cv"), cb = bb.getBoundingClientRect(), db = ($a.clientX - cb.left) * bb.width / cb.width, eb = ($a.clientY - cb.top) * bb.height / cb.height, fb = f(), gb = w.v;
if (ab === "up") { if (w.arr) { var hb = F(w.arr.id); if (hb) { N(hb.id); P(); Xa(); } w.arr = null; } return; }
if ($a.target !== bb && !w.arr) return;
if (!gb) { gb = fb.vista(w.m, bb.width, bb.height, 44, z()); w.v = gb; }
var ib = fb.capturar(w.m, gb, db, eb, { raio: 12, eixos: A() });
if (ab === "move") {
if (w.arr) { var jb = F(w.arr.id); if (jb) { jb.x = Math.round(ib.x * 100) / 100; jb.z = Math.round(ib.z * 100) / 100; jb.cota = B(jb.x, jb.z) || jb.cota; Ia(); } }
else if ((w.ferr === "tubo" && w.de) || (w.ferr === "calha" && w.calhaA)) { w.mouse = { x: ib.x, z: ib.z }; Ia(); }
return;
}
if (w.ferr === "sel") {
if (ib.tipo === "no") { w.sel = { no: ib.noId, trecho: null, bacia: null }; w.arr = { id: ib.noId }; }
else { var kb = fb.trechoEm(w.m, gb, db, eb, 8), lb = null; if (!kb) w.bacias.forEach(function (rb) { if (!lb && K(rb.poligono, ib.x, ib.z)) lb = rb.id; }); w.sel = { no: null, trecho: kb, bacia: kb ? null : lb }; }
ua(); Ia();
} else if (w.ferr === "bacia") { w.poli.push([Math.round(ib.x * 100) / 100, Math.round(ib.z * 100) / 100]); ua(); Ia(); }
else if (w.ferr === "calha") {
if (!w.calhaA) { w.calhaA = { x: ib.x, z: ib.z }; w.mouse = null; Aa("Clique no fim da sarjeta."); Ia(); }
else { var mb = aa(w.calhaA, { x: ib.x, z: ib.z }); w.calhaA = null; w.mouse = null; w.sarj = []; w.bocas = []; P(); Aa(mb ? "Sarjeta " + mb.id + " criada (" + m(mb.pts[mb.pts.length - 1].s, 1) + " m). Informe n, Sx, C e tempo de entrada e use Sarjetas e bocas." : "Sarjeta sem comprimento."); Xa(); }
} else if (w.ferr === "pv" || w.ferr === "exutorio") {
if (ib.tipo === "no") { w.sel = { no: ib.noId, trecho: null, bacia: null }; ua(); Ia(); return; }
var nb = L(ib.x, ib.z, w.ferr); w.sel = { no: nb.id, trecho: null, bacia: null }; P(); Xa();
} else if (w.ferr === "tubo") {
var ob = ib.tipo === "no" ? F(ib.noId) : L(ib.x, ib.z, "pv");
if (!w.de) { w.de = ob.id; w.mouse = null; P(); }
else { var pb = F(w.de), qb = M(pb, ob); w.de = ob.id; w.mouse = null; if (qb) w.sel = { no: null, trecho: qb.id, bacia: null }; P(); }
Xa();
}
}
function Ma($a, ab, bb) {
var cb = ["<table class='id-t'><tr>" + $a.map(function (db) { return "<th>" + k(db) + "</th>"; }).join("") + "</tr>"];
ab.forEach(function (db, eb) { cb.push("<tr" + (bb && bb[eb] ? " class='fora'" : "") + ">" + db.map(function (fb) { return "<td>" + (typeof fb === "object" && fb && fb.html ? fb.html : k(fb)) + "</td>"; }).join("") + "</tr>"); });
cb.push("</table>"); return cb.join("");
}
function Na($a, ab) { i(ab).forEach(function (bb) { $a.push("<div class='id-pend'>• " + k(bb) + "</div>"); }); }
function Oa($a) {
var ab = $a.puls, bb = 560, cb = 240, db = Math.max.apply(null, ab.I.concat(ab.O)) || 1, eb = ab.t[ab.t.length - 1] || 1, fb, gb = [], hb = [];
function ib(kb) { return 46 + kb / eb * (bb - 60); } function jb(kb) { return cb - 28 - kb / db * (cb - 50); }
for (fb = 0; fb < ab.t.length; fb++) { gb.push(ib(ab.t[fb]).toFixed(1) + "," + jb(ab.I[fb]).toFixed(1)); hb.push(ib(ab.t[fb]).toFixed(1) + "," + jb(ab.O[fb]).toFixed(1)); }
return "<svg width='" + bb + "' height='" + cb + "' style='border:1px solid #d3e0ee;background:#fff'><polyline fill='none' stroke='#2563eb' stroke-width='2' points='" + gb.join(" ") + "'/><polyline fill='none' stroke='#c2410c' stroke-width='2' points='" + hb.join(" ") + "'/>" +
"<line x1='46' y1='" + (cb - 28) + "' x2='" + (bb - 14) + "' y2='" + (cb - 28) + "' stroke='#555'/><line x1='46' y1='12' x2='46' y2='" + (cb - 28) + "' stroke='#555'/>" +
"<text x='" + (bb - 14) + "' y='42' font-size='11' text-anchor='end' fill='#1c2733'>Q (m³/s): máx. " + m(db, 3) + "</text><text x='" + (bb - 14) + "' y='" + (cb - 10) + "' font-size='11' text-anchor='end' fill='#1c2733'>t (min): " + m(eb / 60, 0) + "</text>" +
"<text x='" + (bb - 150) + "' y='24' font-size='11' fill='#2563eb'>Entrada</text><text x='" + (bb - 90) + "' y='24' font-size='11' fill='#c2410c'>Saída (laminada)</text></svg>";
}
function Pa() {
var $a = o("id-tab"), ab = [], bb = w.res;
if (!w.m) { $a.innerHTML = "<div class='id-pend'>Sem projeto.</div>"; return; }
function cb() { return "<div class='id-pend'>Calcule a galeria para ver esta aba.</div>"; }
if (w.aba === "bacias") {
if (!w.bacias.length) ab.push("<div class='id-pend'>Sem bacias: use a ferramenta Bacia na planta (um clique por vértice) ou carregue o exemplo. A vazão vem do método racional (área até 80 ha) ou do hidrograma SCS/TR-55, pelo motor da hidrologia.</div>");
else {
ab.push("<div style='margin-bottom:6px'>Vazão de cada bacia pelo motor (HEC-22 eq. 4.1, p. 23). Faltando IDF, Tr, C ou tc, a linha mostra a pendência em vez de um número.</div>");
var db = w.bacias.map(function (qb) { var rb = X(qb); return [qb.id, m(qb.areaHa, 3), qb.C == null ? "—" : m(qb.C, 2), qb.CN == null ? "—" : m(qb.CN, 0), qb.tc == null ? "—" : m(qb.tc, 1), qb.no || "—", rb && rb.ok ? m(rb.i, 1) : "—", rb && rb.ok ? m(rb.Q, 3) : "pendente", rb && rb.ok ? j(rb.escolha) : j(rb && rb.motivo), { html: "<button class='id-bt' data-id='rmbacia' data-i='" + k(qb.id) + "'>remover</button>" }]; });
ab.push(Ma(["Bacia", "Área (ha)", "C", "CN", "tc (min)", "PV de entrada", "i (mm/h)", "Q (m³/s)", "Método / pendência", ""], db));
ab.push("<div class='id-pend'>Cada PV que recebe bacias passa a ter a soma das áreas, o C ponderado por área e o maior tc quando você clica em Calcular galeria.</div>");
}
} else if (w.aba === "sarjetas") {
if (!w.calhas.length) ab.push("<div class='id-pend'>Sem sarjetas: ferramenta Sarjeta, dois cliques ao longo da rua, e depois Sarjetas e bocas.</div>");
else {
ab.push(Ma(["Sarjeta", "Comprimento (m)", "Lado", "n", "Sx", "C", "tc entrada", ""], w.calhas.map(function (qb) { return [qb.id, m(qb.pts[qb.pts.length - 1].s, 1), qb.lado > 0 ? "direito" : "esquerdo", qb.n == null ? "—" : m(qb.n, 3), qb.Sx == null ? "—" : m(qb.Sx, 3), qb.C == null ? "—" : m(qb.C, 2), qb.tEntrada == null ? "—" : m(qb.tEntrada, 0), { html: "<button class='id-bt' data-id='rmcalha' data-i='" + k(qb.id) + "'>remover</button>" }]; })));
if (!w.sarj.length) ab.push("<div class='id-pend'>Preencha n, Sx, C, tempo de entrada, largura de contribuição e o alagamento admissível e clique em Sarjetas e bocas.</div>");
else {
w.sarj.forEach(function (qb, rb) { if (!qb.ok) { ab.push("<div class='id-pend'>" + k(w.calhas[rb] ? w.calhas[rb].id : "") + ": " + k(qb.motivo) + "</div>"); Na(ab, qb.pendencias.slice(1)); } });
var eb = w.bocas; ab.push("<h4>Bocas de lobo sugeridas (" + eb.length + ")</h4>");
if (eb.length) ab.push(Ma(["Boca", "Local", "L (m)", "s (m)", "Q chegando (m³/s)", "Captada (m³/s)", "Passa (m³/s)", "Alagamento T (m)", "PV de ligação", "Motivo"], eb.map(function (qb) { var rb = w.ligacao && w.ligacao[qb.id]; return [qb.id, qb.local, m(qb.L, 2), m(qb.s, 1), m(qb.Qapp, 3), m(qb.Qi, 3), m(qb.Qb, 3), m(qb.T, 2), rb ? rb.no + " (" + m(rb.dist, 1) + " m)" : "—", qb.excede ? "NÃO FECHA: " + qb.motivo : qb.motivo]; }), eb.map(function (qb) { return qb.excede; })).replace("<table class='id-t'>", "<table class='id-t id-ult'>"));
w.sarj.forEach(function (qb) { if (qb.ok) { Na(ab, qb.avisos); Na(ab, qb.pendencias); } });
}
}
} else if (w.aba === "pvs") {
if (!bb) ab.push(cb()); else {
ab.push("<div style='margin-bottom:6px'>Cota do terreno, cota do fundo de saída e profundidade de cada PV; degraus na chegada e linha piezométrica (NA) com o aviso de extravasamento.</div>");
ab.push(Ma(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "NA (m)", "Origem do fundo", "Chegadas e degraus (m)"], bb.listaNos.map(function (qb) { return [qb.id, qb.tipo, m(qb.cota, 3), m(qb.cotaFundoSaida, 3), m(qb.profundidade, 2), m(qb.hgl, 3) + (qb.extravasa ? " EXTRAVASA" : ""), qb.origem, qb.degraus.map(function (rb) { return rb.trecho + ": " + m(rb.altura, 2); }).join("; ")]; }), bb.listaNos.map(function (qb) { return qb.extravasa; })));
}
} else if (w.aba === "trechos") {
if (!bb) ab.push(cb()); else { var fb = e().planilha(bb); ab.push("<div style='margin-bottom:6px'>Planilha de galerias (modelo do IPR-724 p. 295-301). Vermelho = fora do critério informado.</div>"); ab.push(Ma(fb.cab, fb.linhas, bb.listaTrechos.map(function (qb) { return qb.fora; }))); }
} else if (w.aba === "perfil") {
if (!bb) ab.push(cb()); else {
var gb = a.InfEsgoto.coletores(bb);
ab.push("<div class='id-l'><label>Coletor</label><select id='id-col' data-idc='coletor'>" + gb.map(function (qb, rb) { return "<option value='" + rb + "'" + (rb === w.coletor ? " selected" : "") + ">" + k(qb.id + ": " + qb.nos[0] + " até " + qb.nos[qb.nos.length - 1] + (qb.ramalDe ? " (ramal do " + qb.ramalDe + ")" : "")) + "</option>"; }).join("") + "</select></div>");
ab.push("<canvas id='id-cvp' width='1100' height='400' style='width:100%;max-width:1100px;border:1px solid #d3e0ee;background:#fff'></canvas>");
}
} else if (w.aba === "dim") {
var hb = w.dim;
if (!hb) ab.push("<div class='id-pend'>Informe os critérios e clique em Dimensionar. O programa só PROPÕE: nada muda na galeria sem o botão Aplicar.</div>");
else if (!hb.ok) { ab.push("<div class='id-pend'>" + k(hb.motivo || "Não foi possível dimensionar.") + "</div>"); Na(ab, hb.pendencias); }
else {
ab.push("<div>" + (hb.converge ? "<span class='id-ok'>Os critérios informados foram atendidos com a série de diâmetros abaixo.</span>" : "<span style='color:#a00000'>Os critérios NÃO foram atendidos: ver os avisos e os trechos fora do critério.</span>") + "</div>");
ab.push(Ma(["Trecho", "Seção atual", "Seção proposta", "Decl. atual", "Decl. proposta", "Motivo"], i(hb.mudancas).map(function (qb) { function rb(sb) { return sb.forma === "retangular" ? m(sb.B, 2) + " x " + m(sb.H, 2) + " m" : "DN " + m(sb.diam, 0); } return [qb.trecho, rb(qb.de), rb(qb.para), m(qb.de.decl, 5), m(qb.para.decl, 5), i(qb.motivos).join("; ")]; })));
if (!i(hb.mudancas).length) ab.push("<div class='id-ok'>Nenhuma troca necessária.</div>");
Na(ab, hb.avisos); if (i(hb.mudancas).length) ab.push("<button class='id-bt pri' data-id='aplicar-dim'>Aplicar as trocas propostas</button>");
}
} else if (w.aba === "det") {
ab.push("<div style='margin-bottom:6px'>Detenção: curva cota x volume exata a partir da superfície do terreno dentro do retângulo informado, estrutura de saída (orifício e vertedor) e laminação de Puls (HEC-22 eq. 10.45, p. 226). Nada é assumido: preencha tudo com a fonte.</div>");
var ib = [["x0", "Canto 1: x (m)"], ["z0", "Canto 1: z (m)"], ["x1", "Canto 2: x (m)"], ["z1", "Canto 2: z (m)"], ["hMin", "Cota do fundo (m)"], ["hMax", "Cota máxima da curva (m)"], ["passos", "Passos da curva"], ["h0", "Lâmina inicial (m)"], ["cotaTransbordo", "Cota de transbordo (m)"], ["orifCota", "Orifício: cota inferior (m)"], ["orifDiam", "Orifício: diâmetro (m)"], ["vertCota", "Vertedor: soleira (m)"], ["vertL", "Vertedor: largura (m)"], ["chuva", "Chuva (mm/h por bloco; separe por ;)"], ["passoMin", "Passo da chuva (min)"]];
ab.push("<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 18px;max-width:900px'>" + ib.map(function (qb) { return sa(qb[1], "d_" + qb[0], w.det[qb[0]]); }).join("") + "</div>");
ab.push(ta("Bacia que alimenta", "d_bacia", w.det.bacia, [["", "(primeira)"]].concat(w.bacias.map(function (qb) { return [qb.id, qb.id]; }))));
ab.push("<button class='id-bt pri' data-id='detencao'>Calcular detenção</button>");
var jb = w.detRes;
if (jb && !jb.ok) { Na(ab, jb.pendencias); if (jb.motivo) ab.push("<div class='id-pend'>" + k(jb.motivo) + "</div>"); }
else if (jb && jb.ok) {
var kb = jb.puls; ab.push("<div style='margin-top:8px'><b>Resultado</b> (" + k(jb.nome) + ")</div>");
ab.push("<div style='display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap'><div>" + Ma(["Grandeza", "Valor"], [["Pico de entrada (m³/s)", m(kb.picoEntrada, 3)], ["Pico de saída (m³/s)", m(kb.picoSaida, 3)], ["Amortecimento", m(kb.amortecimento * 100, 1) + " %"], ["Volume máximo armazenado (m³)", m(kb.volumeMax, 1)], ["Lâmina máxima: cota (m)", m(kb.hMax, 2)], ["Volume que entrou (m³)", m(kb.volEntrou, 1)], ["Volume que saiu (m³)", m(kb.volSaiu, 1)], ["Extravasou", kb.extravasa ? "SIM: " + m(kb.extravasado, 1) + " m³" : "não"]], [0, 0, 0, 0, 0, 0, 0, kb.extravasa]) + "</div><div>" + Oa(jb) + "</div></div>"); Na(ab, kb.avisos);
}
} else if (w.aba === "qto") {
var lb = w.qto;
if (!lb) ab.push("<div class='id-pend'>Clique em Quantitativos para levantar tubos, células, PVs por faixa de profundidade, bocas de lobo, vala, escoramento, reaterro, pavimento e a detenção a partir do traçado calculado.</div>");
else if (!i(lb.itens).length) { ab.push("<div class='id-pend'>Não há itens.</div>"); Na(ab, lb.pendencias); }
else {
ab.push(Ma(["Chave", "Descrição", "Un", "Quantidade", "Situação", "Código"], lb.itens.map(function (qb) { return [qb.chave, qb.descricao, qb.un, m(qb.qtd, 2), qb.status || "PENDENTE", qb.codigo || "—"]; })));
Na(ab, lb.pendencias);
ab.push("<div class='id-pend'>Código de composição só aparece com UM candidato na base carregada; com zero ou mais de um, a linha fica PENDENTE com a quantidade. O escoramento é decisão do projetista.</div>");
}
}
$a.innerHTML = ab.join("");
if (w.aba === "perfil" && bb) {
var mb = a.InfEsgoto.coletores(bb), nb = mb[Math.min(w.coletor, mb.length - 1)], ob = o("id-cvp"), pb = o("id-col");
if (pb) pb.addEventListener("change", function () { w.coletor = Number(pb.value); Pa(); });
if (nb && ob) f().desenharPerfil(ob.getContext("2d"), ob.width, ob.height, a.InfEsgoto.perfil(bb, nb, y(), 2), "Perfil do coletor " + nb.id + " — terreno, fundo, topo do tubo e linha piezométrica");
}
}
function Qa() {
w.m = Z(); w.bacias = _(); w.nome = "Loteamento de exemplo"; w.sel = { no: null, trecho: null, bacia: null }; w.sarj = []; w.bocas = [];
var $a = w.m; w.calhas = []; var ab, bb = [], cb = []; for (ab = 0; ab <= 40; ab++) bb.push({ s: ab * 10, x: ab * 10, z: 153.3, y: B(ab * 10, 150) - 0.1 }); for (ab = 0; ab <= 15; ab++) cb.push({ s: ab * 10, x: 203.3, z: 150 - ab * 10, y: B(200, 150 - ab * 10) - 0.1 });
function db(eb, fb) { return { id: eb, lado: 1, pts: fb.map(function (gb) { return { s: gb.s, x: gb.x, z: gb.z, y: Math.round(gb.y * 1000) / 1000 }; }), Sx: 0.02, W: 0.3, a: 0.018, n: 0.016, h: 0.15, largContrib: 25, C: 0.7, tEntrada: 10 }; }
w.calhas = [db("RUA-A-D", bb), db("RUA-B-D", cb)]; void $a;
Aa(["Exemplo carregado: galeria de 13 PVs, 8+4 bacias e duas sarjetas, só com a geometria de teste: IDF, Tr, n e critérios começam VAZIOS (nenhum número é assumido).", "Informe a IDF com a fonte, o Tr, o alagamento admissível, o n e os critérios (ou use Critério IPR-724), depois calcule."]);
}
function Ra($a, ab) {
if ($a === "fechar") Za();
else if ($a === "ferr") { w.ferr = ab.getAttribute("data-f"); w.de = null; w.mouse = null; w.calhaA = null; w.poli = []; ua(); Ia(); if (w.ferr === "bacia") Aa("Clique para cada vértice da bacia; depois use o botão Fechar bacia, à esquerda."); }
else if ($a === "aba") { w.aba = ab.getAttribute("data-a"); za(); Ia(); }
else if ($a === "modo") { w.modo = ab.getAttribute("data-m"); za(); Ia(); if (w.cena) w.cena.atualizar(w.modo, R()); }
else if ($a === "apagar") { O(); Xa(); }
else if ($a === "cotas") { i(w.m && w.m.nos).forEach(function (eb) { eb.cota = B(eb.x, eb.z) || eb.cota; }); i(w.m && w.m.nos).forEach(function (eb) { N(eb.id); }); P(); Aa("Cotas dos PVs relidas da superfície do terreno" + (y() ? "." : " (não há superfície no projeto: cotas mantidas).")); Xa(); }
else if ($a === "calcular") $();
else if ($a === "varrer") ba();
else if ($a === "dimensionar") ca();
else if ($a === "aplicar-dim") da();
else if ($a === "detencao") ea();
else if ($a === "quant") ga();
else if ($a === "csv") { if (!w.res && !$()) return; pa((w.nome || "drenagem") + "-planilha.csv", e().csv(w.res), "text/csv;charset=utf-8"); p("Planilha da galeria baixada (CSV)."); }
else if ($a === "inp") la();
else if ($a === "memorial") ja();
else if ($a === "pranchas") ka();
else if ($a === "cena3d") { if (w.cena) Wa(); else Va(); }
else if ($a === "critpad") { var bb = e().criterioPadrao(); s.forEach(function (eb) { if (bb[eb] != null) w.crit[eb] = String(bb[eb]).replace(".", ","); }); w.crit.fonte = bb.fonte; w.sujo = true; Ca(); ua(); Aa("Critérios preenchidos com os valores do IPR-724 (6.5, p. 297-301): edite se a norma municipal pedir outro."); }
else if ($a === "exemplo") { Qa(); P(); Xa(); }
else if ($a === "limpar") { w.m = D(); w.bacias = []; w.calhas = []; w.sarj = []; w.bocas = []; w.poli = []; w.sel = { no: null, trecho: null, bacia: null }; w.de = null; P(); Aa("Projeto novo."); Xa(); }
else if ($a === "salvar") ma();
else if ($a === "rmbacia") { var cb = ab.getAttribute("data-i"); w.bacias = w.bacias.filter(function (eb) { return eb.id !== cb; }); P(); Xa(); }
else if ($a === "rmcalha") { var db = ab.getAttribute("data-i"); w.calhas = w.calhas.filter(function (eb) { return eb.id !== db; }); w.sarj = []; w.bocas = []; P(); Xa(); }
else if ($a === "fechar-bacia") Ka();
else if ($a === "cancelar-bacia") { w.poli = []; ua(); Ia(); }
}
function Sa() {
var $a = o("inf-dren-cena");
if (!$a) {
$a = c().createElement("div"); $a.id = "inf-dren-cena"; c().body.appendChild($a);
$a.addEventListener("click", function (ab) { var bb = ab.target; while (bb && bb !== $a && !(bb.getAttribute && bb.getAttribute("data-id3"))) bb = bb.parentNode; if (bb && bb !== $a) Ua(bb.getAttribute("data-id3")); });
}
return $a;
}
function Ta() {
var $a = Sa(), ab = w.res ? f().legenda(w.res, w.modo, R()) : null, bb = f().MODOS[w.modo].dec;
$a.innerHTML = "<b>Drenagem na cena 3D</b><button data-id3='modo'>" + k(ya.filter(function (cb) { return cb[0] === w.modo; })[0][1]) + "</button><button data-id3='raiox' title='Mostra a galeria enterrada por dentro do terreno'>Raio-X: " + (w.raioX !== false ? "ligado" : "desligado") + "</button>" +
(ab ? "<span>" + m(ab.min, bb) + " <span style='display:inline-block;width:120px;height:9px;vertical-align:middle;border:1px solid #888;background:linear-gradient(90deg," + ab.stops.map(function (cb) { return cb.cor + " " + Math.round(cb.f * 100) + "%"; }).join(",") + ")'></span> " + m(ab.max, bb) + "</span>" : "") + (a.InfCenaSolidos ? a.InfCenaSolidos.botoesHtml("id3", w) : "") + "<button data-id3='janela'>Voltar à janela</button><button data-id3='desligar'>Desligar</button>";
}
function Ua($a) {
if (a.InfCenaSolidos && a.InfCenaSolidos.acaoUI($a, w, { religar: function () { Wa(true); Va(); }, redesenhar: Ta, trecho: function () { return w.sel && w.sel.trecho != null ? w.sel.trecho : (w.res && w.res.listaTrechos[0] ? w.res.listaTrechos[0].id : null); }, terreno: y, msg: Aa })) return;
if ($a === "modo") { var ab = ya.map(function (cb) { return cb[0]; }).indexOf(w.modo); w.modo = ya[(ab + 1) % ya.length][0]; Ta(); if (w.cena) w.cena.atualizar(w.modo, R()); }
else if ($a === "raiox") { w.raioX = w.raioX === false; if (w.cena) w.cena.raioX(w.raioX); Ta(); }
else if ($a === "janela") { Wa(true); var bb = o("inf-dren"); if (bb) bb.style.display = "flex"; w.aberto = true; Xa(); }
else if ($a === "desligar") Wa();
}
function Va() { if (a.InfJanela) a.InfJanela.voltar(b);
var $a = g(), ab = $a && $a.cenaApresentacao ? $a.cenaApresentacao() : null;
if (!w.res && !$()) return false;
if (!ab) { Aa("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
var bb = f().cena3d(ab, w.m, w.res, { exag: 6, raioX: w.raioX !== false, esquematico: w.esquematico === true, calhas: Ga(), eixos: A(), bocas: Ha().map(function (eb, fb) { return Object.assign({}, eb, { y: w.bocas[fb].y, L: w.bocas[fb].L }); }), criarPV: a.InfFamilias && a.InfFamilias.criarPV ? a.InfFamilias.criarPV : null }); if (!bb.ok) { Aa(bb.motivo); return false; }
w.cena = bb; bb.atualizar(w.modo, R()); try { var cb = {}; w.bocas.forEach(function (eb) { cb[eb.id] = eb.Qi; }); if (bb.aguaNasBocas) bb.aguaNasBocas(cb); } catch (eb) {} try { if ($a.desenharSempre) $a.desenharSempre(true); } catch (eb) {}
var db = o("inf-dren"); if (db) db.style.display = "none"; Ta(); Sa().style.display = "flex"; return true;
}
function Wa($a) {
var ab = o("inf-dren-cena"); if (ab) ab.style.display = "none";
if (w.cena) { try { w.cena.destruir(); } catch (db) {} w.cena = null; try { var bb = g(); if (bb && bb.desenharSempre) bb.desenharSempre(false); } catch (db) {} }
if (!$a) { w.aberto = true; var cb = o("inf-dren"); if (cb) { cb.style.display = "flex"; Xa(); } }
}
function Xa() { if (!w.aberto) return; ra(); ua(); za(); Ia(); var $a = o("id-msg"); if ($a) $a.textContent = w.msg.join("\n"); }
function Ya() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch ($a) {} return true; }
if (!c() || !e() || !f()) return false;
if (!w.m) { if (!oa()) w.m = D(); }
w.aberto = true; ra(); o("inf-dren").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(o("inf-dren"), { tipo: "inf-dren", aoFechar: Za, aoRedimensionar: Ia }); } catch ($a) {}
Xa(); a.setTimeout(Xa, 60); return true;
}
function Za() { if (a.InfJanela) a.InfJanela.voltar(b); if (w.sujo && w.m && (i(w.m.nos).length || w.bacias.length)) { try { ma(); } catch (ab) {} } Wa(true); w.aberto = false; var $a = o("inf-dren"); if ($a) $a.style.display = "none"; }
var _a = {
ativo: h, abrir: Ya, fechar: Za, atualizar: Xa, calcular: $, _U: w, _dados: ia, _terreno: y, _exemplo: Qa, acoplamento: function () { return { bocas: w.bocas, galeria: w.res, calhas: w.calhas }; }, _acao: Ra, _salvar: ma, _carregar: oa,
configurar: function ($a) { Object.keys($a || {}).forEach(function (ab) { if (["crit", "op", "idf", "calhaP", "det"].indexOf(ab) >= 0) Object.keys($a[ab]).forEach(function (bb) { w[ab][bb] = String($a[ab][bb]); }); else w[ab] = $a[ab]; }); w.sujo = true; Xa(); },
aba: function ($a) { w.aba = $a; za(); Ia(); }, modo: function ($a) { w.modo = $a; za(); Ia(); }, cena3d: function ($a) { return $a === false ? (Wa(), true) : Va(); },
registrar: function ($a) {
var ab = a.BimRibbon;
if (!h() || !ab || !e() || !$a) return false;
ab.acrescentar("massa-terreno", "Massa e terreno", "Drenagem", [
{ id: "inf-dren-abrir", rotulo: "Drenagem\npluvial", icone: "planta", grande: true, dica: "Desenhe as bacias, as sarjetas e a galeria de águas pluviais sobre o terreno; calcule a vazão de cada bacia (racional ou SCS), as bocas de lobo, a lâmina, a velocidade e a linha piezométrica de cada trecho com os critérios que você informar; dimensione a galeria (só propõe), lamine a detenção por Puls, levante os quantitativos e gere planilha, arquivo do SWMM, memorial, perfis e pranchas." }
], "anotar");
$a["inf-dren-abrir"] = function () { Ya(); return true; };
return true;
}
};
a.InfDrenUI = _a;
if (typeof module !== "undefined" && module.exports) module.exports = _a;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
