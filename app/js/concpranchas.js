/*RA:179f52ae13fe3398f8efc1f875c0a8db:7af03e9a41740558ab81d0e60aa0b8cc*/
(function (a) {
"use strict";
function b(Va, Wa) { if (a[Va]) return a[Va]; if (typeof require === "function") { try { return require(Wa); } catch (Xa) { } } return null; }
function c() { return b("MadPranchas", "./madpranchas.js"); }
function d() { var Va = c(); return Va && Va._i; }
function e() { return b("Prancha", "./prancha.js"); }
function f() { return b("PadraoDet", "./padraodet.js"); }
function g() { return b("ConcDetalhe", "./concdetalhe.js"); }
function h() { return b("ConcMemorial", "./concmemorial.js"); }
function i() { return b("ArqCad", "./arqcad.js"); }
function j(Va) { return Array.isArray(Va) ? Va : []; }
function k(Va, Wa) { if (Va == null || Va === "") return Wa; var Xa = Number(Va); return isFinite(Xa) ? Xa : Wa; }
function l(Va) { return Va == null ? "" : String(Va); }
function m(Va) { return ("0" + Va).slice(-2); }
function n() { var Va = new Date(); return m(Va.getDate()) + "/" + m(Va.getMonth() + 1) + "/" + Va.getFullYear(); }
function o(Va) { return Math.round(Va * 10) / 10; }
function p(Va, Wa) { return String(Va).localeCompare(String(Wa), "pt-BR", { numeric: true }); }
function q(Va) { var Wa = String(Math.round(Va * 100) / 100); return Wa; }
function r(Va, Wa) { var Xa = (Math.round(Va * Math.pow(10, Wa)) / Math.pow(10, Wa)).toFixed(Wa); return Xa.replace(".", ","); }
function s(Va) { return (Va > 0.0005 ? "+" : (Va < -0.0005 ? "-" : "±")) + r(Math.abs(Va), 2) + "m"; }
var t = "#000", u = "#c00000", v = "#7f7f7f";
var w = "Documento gerado pelo sistema — cálculo de apoio: emissão somente após conferência e ART do responsável técnico";
var x = { viga: 50, corte: 25, estribo: 10, pilar: 25, pilarSecao: 10, planta: [50, 75, 100], laje: [50, 75, 100] };
var y = 3;
var z = 6;
var A = ["EST-FORMA-CORTE", "EST-FORMA-VISTA", "EST-OCULTA", "EST-ARM-CONTORNO", "EST-ARM-LONG", "EST-ARM-LONG-ELEV", "EST-ARM-NEG", "EST-ARM-ESTRIBO", "EST-ARM-PELE", "EST-ARM-SECAO",
"EST-ARM-TEXTO", "EST-ARM-CHAMADA", "EST-COTA", "EST-EIXO", "EST-CORTE-IND", "EST-NIVEL", "EST-HACHURA", "EST-TEXTO", "EST-TITULO", "EST-TABELA", "EST-CONTEXTO", "EST-LINHA-FINA"];
var B = { "MAD-COTA": "EST-COTA", "MAD-FINA": "EST-LINHA-FINA", "MAD-EIXO": "EST-EIXO", "MAD-TABELA": "EST-TABELA", "MAD-TITULO": "EST-TITULO", "MAD-HACHURA": "EST-HACHURA", "MAD-CONTEXTO": "EST-CONTEXTO",
"MAD-OCULTA": "EST-OCULTA", "MAD-CORTE": "EST-FORMA-CORTE", "MAD-PECA": "EST-FORMA-VISTA", "MAD-PRINCIPAL": "EST-ARM-ESTRIBO", "MAD-FERRAGEM": "EST-ARM-LONG-ELEV", "MAD-PAINEL": "EST-LINHA-FINA",
"MAD-MOLDURA": "EST-CARIMBO", "MAD-PEND": "EST-PEND", "MAD-PENDT": "EST-PEND" };
function C(Va) {
var Wa = d(), Xa = f(), Ya = Wa.estilo(Va), Za = Xa.normPadrao(Va || Xa.padraoRA()), _a = (Za.textos && Za.textos.alturas_plotadas_mm) || {};
A.forEach(function ($a) {
var ab = null; try { ab = Xa.linhaDe(Za, $a); } catch (bb) { ab = null; }
Ya.camadas[$a] = { mm: ab ? ab.mm : 0.25, dash: ab ? ab.dash : null, cor: $a === "EST-CONTEXTO" ? v : t };
});
Ya.camadas["EST-PEND"] = { mm: 0.25, dash: null, cor: u };
Ya.camadas["MAD-PEND"] = { mm: 0.25, dash: null, cor: u };
Ya.camadas["EST-CARIMBO"] = Ya.camadas["MAD-MOLDURA"] || { mm: 0.5, dash: null };
Ya.T.nome = k(_a.nome_viga_pilar, 8.5); Ya.T.secaoNome = k(_a.secao_ao_lado_do_nome, 3.8); Ya.T.tituloLance = k(_a.titulo_pilar_lance, 5);
Ya.T.estriboTrecho = k(_a.notacao_estribo_trecho, 2.1); Ya.T.barra = k(_a.notacao_barra, 2.5); Ya.T.corte = k(_a.letra_corte, 3.4);
Ya.padrao = Za;
return Ya;
}
function D() { return b("FerroCores", "./ferrocores.js"); }
var E = /^EST-ARM-(LONG|LONG-ELEV|NEG|ESTRIBO|PELE)$/;
function F(Va, Wa) {
var Xa = d(), Ya = new Xa.Desenho(Va, Wa || null), Za = Ya.texto, _a = Ya.ponto, $a = null;
Ya.usadas = {}; Ya.bit = function (ab) { $a = Number(ab) > 0 && D() ? Number(ab) : null; if ($a) Ya.usadas[$a] = 1; };
Ya.ponto = function (ab, bb, cb, db) { return _a.call(Ya, ab, bb, cb, $a ? D().cor($a) : db); };
Ya.estilo = function (ab, bb) {
var cb = Va.camadas[ab] || Va.camadas["MAD-FINA"], db = B[ab] || ab;
return ' data-cam="' + db + '" stroke="' + ($a && E.test(db) ? D().cor($a) : cb.cor || t) + '" stroke-width="' + Xa.n(cb.mm) + '"' + (cb.dash ? ' stroke-dasharray="' + cb.dash + '"' : "") + ' stroke-linecap="round" stroke-linejoin="round"' + (bb || "");
};
Ya.texto = function (ab, bb, cb, db, eb) {
eb = eb || {};
var fb = eb.attr || "";
if (fb.indexOf("data-cam") < 0) { var gb = {}; Object.keys(eb).forEach(function (hb) { gb[hb] = eb[hb]; }); gb.attr = fb + ' data-cam="' + (eb.cam || (eb.cor === u ? "EST-PEND" : "EST-TEXTO")) + '"'; eb = gb; }
return Za.call(Ya, ab, bb, cb, db, eb);
};
Ya.abreBloco = function (ab, bb, cb, db, eb, fb) { Ya.add('<g data-bloco="' + Xa.esc(ab) + '" data-escala="1:' + bb + '" data-x="' + Xa.n(cb) + '" data-y="' + Xa.n(db) + '" data-w="' + Xa.n(eb) + '" data-h="' + Xa.n(fb) + '">'); };
Ya.abreDetalhe = function (ab, bb, cb, db, eb, fb) { Ya.add('<g data-detalhe="' + Xa.esc(ab) + '" data-escala="1:' + bb + '" data-x="' + Xa.n(cb) + '" data-y="' + Xa.n(db) + '" data-w="' + Xa.n(eb) + '" data-h="' + Xa.n(fb) + '">'); };
Ya.fechaBloco = function () { Ya.add("</g>"); };
return Ya;
}
function G(Va, Wa, Xa, Ya, Za, _a) { return Va.texto(Wa, Xa, Ya, Za, _a); }
function H(Va, Wa, Xa, Ya, Za) {
var _a = D(), $a = 2.1, ab = Wa, bb = Xa; if (!_a) return 0; var cb = _a.ordenar(Za || Object.keys(Va.usadas || {})); if (!cb.length) return 0;
var db = "BITOLAS", eb = ba(Va.E, db, $a) + 3; Va.texto(Wa, Xa, db, $a, { peso: 0.14 }); ab += eb;
cb.forEach(function (fb) { var gb = "Ø " + q(fb), hb = 7 + ba(Va.E, gb, $a) + 4; if (ab + hb > Wa + Ya && ab > Wa + eb) { ab = Wa + eb; bb += 3.6; } Va.add('<line data-cam="EST-LINHA-FINA" data-bitola="' + q(fb) + '" x1="' + ab.toFixed(2) + '" y1="' + (bb - 0.8).toFixed(2) + '" x2="' + (ab + 5.5).toFixed(2) + '" y2="' + (bb - 0.8).toFixed(2) + '" stroke="' + _a.cor(fb) + '" stroke-width="0.9"/>'); Va.texto(ab + 7, bb, gb, $a, {}); ab += hb; });
return bb - Xa + 3.6;
}
function I(Va) { return Va.slice().sort(function (Wa, Xa) { return p(Wa.nome, Xa.nome); }); }
function J(Va, Wa) {
Wa = Wa || {};
var Xa = Va.an, Ya = Xa.modelo, Za = g(), _a = Va.det, $a = h();
if (!_a) {
var ab = j(Va.lajes).map(function (lb) { return { res: lb.res, g: lb.lm ? Za.gDeLajeModelo(Xa, lb.lm) : null }; }).filter(function (lb) { return lb.g; });
_a = Za.detalharDeAnalise(Xa, Va.dv, Va.dp, ab, { caa: Va.projeto && Va.projeto.caa });
}
var bb = {}, cb = {}, db = Ya.pecas.vigas || {}, eb = Ya.pecas.pilares || {}, fb = {}, gb = {}, hb;
Ya.nos.forEach(function (lb) { bb[lb.id] = lb; }); Ya.barras.forEach(function (lb) { cb[lb.id] = lb; });
j(Va.dv && Va.dv.vigas).forEach(function (lb) { j(lb.tramos).forEach(function (mb) { fb[mb.id] = mb; }); });
j(Va.dp && Va.dp.pilares).forEach(function (lb) { gb[lb.id] = lb; });
var ib = $a && $a.reprovadasDe ? $a.reprovadasDe(Va) : [], jb = { viga: {}, pilar: {}, laje: {}, "laje-sem-calculo": {} };
ib.forEach(function (lb) { (jb[lb.tipo] = jb[lb.tipo] || {})[lb.nome] = true; });
hb = { pac: Va, an: Xa, m: Ya, det: _a, opc: Wa, nos: bb, barras: cb, tramos: fb, reprov: jb, reprovadas: ib, bloqueado: ib.length > 0, vigas: [], pilares: [], lajes: [], pilaresTodos: [], vigasTodas: [], lajesTodas: [], avisos: [] };
Object.keys(eb).forEach(function (lb) { var mb = eb[lb], nb = k(mb.rotY, 0); hb.pilaresTodos.push({ id: mb.id, nome: mb.marca || mb.id, cx: mb.cx, cz: mb.cz, comp: mb.comp, esp: mb.esp, th: nb, u: [Math.cos(nb), -Math.sin(nb)], v: [Math.sin(nb), Math.cos(nb)], base: mb.base, top: mb.top, b: mb.esp * 100, hh: mb.comp * 100 }); });
Object.keys(db).forEach(function (lb) { var mb = db[lb]; hb.vigasTodas.push({ id: mb.id, nome: mb.marca || mb.id, A: mb.A, B: mb.B, y: mb.y, b: mb.b * 100, h: mb.h * 100, L: mb.L }); });
j(Ya.lajes).forEach(function (lb) { hb.lajesTodas.push({ id: lb.id, nome: lb.marca || lb.id, poli: lb.poli, topo: lb.topo, h: lb.h * 100, tipo: lb.tipo, lm: lb }); });
j(_a.vigas).forEach(function (lb) {
var mb = cb[lb.id], nb = mb ? db[mb.peca] : null; if (!nb || !j(lb.posicoes).length) return;
var ob = fb[lb.id] || {}, pb = ob.apoios || {}, qb = lb.entrada || {};
hb.vigas.push({ id: lb.id, nome: nb.marca || lb.id, r: lb, entrada: qb, A: nb.A, B: nb.B, y: nb.y, b: qb.bw, h: qb.h, L: qb.L, cob: k(qb.cob, y), posicoes: lb.posicoes,
larg: { esq: k(pb.esq && pb.esq.larg, 15), dir: k(pb.dir && pb.dir.larg, 15) }, tipoApoio: { esq: l(pb.esq && pb.esq.tipo), dir: l(pb.dir && pb.dir.tipo) }, reprovada: !!jb.viga[nb.marca || lb.id], tramo: ob });
});
j(_a.pilares).forEach(function (lb) {
var mb = cb[lb.id], nb = mb ? eb[mb.peca] : null, ob = gb[lb.id]; if (!nb || !ob || !j(lb.posicoes).length) return;
hb.pilares.push({ id: lb.id, nome: nb.marca || lb.id, r: lb, q: ob, posicoes: lb.posicoes, entrada: lb.entrada || {}, cx: nb.cx, cz: nb.cz, th: k(nb.rotY, 0), base: nb.base, top: nb.top, hx: ob.secao.hx, hy: ob.secao.hy, reprovada: !!jb.pilar[nb.marca || lb.id] });
});
j(_a.lajes).forEach(function (lb) {
var mb = j(Ya.lajes).filter(function (ob) { return ob.id === lb.id; })[0], nb = j(Va.lajes).filter(function (ob) { return ob.res && ob.res.id === lb.id; })[0]; if (!mb || !j(lb.posicoes).length) return;
hb.lajes.push({ id: lb.id, nome: mb.marca || lb.id, r: lb, lm: mb, posicoes: lb.posicoes, topo: mb.topo, h: mb.h * 100, res: nb && nb.res, g: nb && mb ? Za.gDeLajeModelo(Xa, mb) : null, reprovada: !!jb.laje[mb.marca || lb.id] });
});
hb.vigas = I(hb.vigas); hb.pilares = I(hb.pilares); hb.lajes = I(hb.lajes);
(function () {
var lb = {}; hb.pilares.forEach(function (mb) { var nb = Math.round(mb.cx * 100) + "," + Math.round(mb.cz * 100); (lb[nb] = lb[nb] || []).push(mb); });
Object.keys(lb).forEach(function (mb) {
var nb = 0; lb[mb].sort(function (ob, pb) { return ob.base - pb.base; }).forEach(function (ob) {
ob.posicoes = ob.posicoes.map(function (pb) { var qb = {}; Object.keys(pb).forEach(function (rb) { qb[rb] = pb[rb]; }); qb.idOrig = pb.id; nb++; qb.id = "N" + nb; return qb; });
});
});
})();
var kb = {}; hb.vigasTodas.forEach(function (lb) { kb[Math.round(lb.y * 1000)] = lb.y; }); hb.lajesTodas.forEach(function (lb) { kb[Math.round(lb.topo * 1000)] = lb.topo; });
hb.niveis = Object.keys(kb).map(function (lb) { return kb[lb]; }).sort(function (lb, mb) { return lb - mb; });
hb.eixos = Wa.eixos && j(Wa.eixos.horizontais).length ? Wa.eixos : K(hb);
return hb;
}
function K(Va) {
function Wa(Za) {
var _a = Za.slice().sort(function (ab, bb) { return ab - bb; }), $a = [];
_a.forEach(function (ab) { var bb = $a[$a.length - 1]; if (bb && ab - bb.max < 0.25) { bb.v.push(ab); bb.max = ab; } else $a.push({ v: [ab], max: ab }); });
return $a.map(function (ab) { return ab.v.reduce(function (bb, cb) { return bb + cb; }, 0) / ab.v.length; });
}
var Xa = Wa(Va.pilaresTodos.map(function (Za) { return Za.cx; })), Ya = Wa(Va.pilaresTodos.map(function (Za) { return Za.cz; }));
return { horizontais: Ya.map(function (Za, _a) { return { nome: String.fromCharCode(65 + _a), z: Za }; }), verticais: Xa.map(function (Za, _a) { return { nome: String(_a + 1), x: Za }; }), derivados: true };
}
function L(Va, Wa) {
var Xa = j(Va.opc.niveis), Ya = null;
Xa.forEach(function (Za) { if (Math.abs(k(Za.cota, 1e9) - Wa) < 0.02 && (Za.tipo === "respaldo" || Za.tipo === "cobertura" || Za.tipo === "piso") && !Ya) Ya = Za.tipo === "piso" ? Za.nome : Za.nome; });
Xa.forEach(function (Za) { if (Math.abs(k(Za.cota, 1e9) - Wa) < 0.02 && Za.tipo === "respaldo") Ya = Za.nome; });
return Ya || ("Nível " + s(Wa));
}
function M(Va, Wa, Xa) {
var Ya = Va.eixos.horizontais, Za = Va.eixos.verticais, _a = "", $a = "", ab;
ab = 1e9; Ya.forEach(function (bb) { if (Math.abs(bb.z - Xa) < ab) { ab = Math.abs(bb.z - Xa); _a = bb.nome; } });
ab = 1e9; Za.forEach(function (bb) { if (Math.abs(bb.x - Wa) < ab) { ab = Math.abs(bb.x - Wa); $a = bb.nome; } });
return _a + " / " + $a;
}
function N(Va, Wa) { return Math.round(Va) + "/" + Math.round(Wa); }
function O(Va) { return l(Va.id).replace(/^N/, ""); }
function P(Va, Wa) { return f().fmtBarra(Va.padrao, { q: Wa.qtd, pos: O(Wa), bit: Wa.phi, comp: Math.round(Wa.comprimentoCm) }); }
function Q(Va, Wa) { return f().fmtEstribo(Va.padrao, { q: Wa.qtd, pos: O(Wa), bit: Wa.phi, esp: Wa.s != null ? Wa.s : "", comp: Math.round(Wa.comprimentoCm) }); }
function R(Va, Wa) {
var Xa = Va.padrao.notacao, Ya = Xa && Xa.estribo_pilar ? Xa.estribo_pilar : "{q} N{pos} Ø {bit} C/{esp} C={comp}";
return Ya.replace("{q}", Wa.qtd).replace("{pos}", O(Wa)).replace("{bit}", q(Wa.phi)).replace("{esp}", q(Wa.s)).replace("{comp}", Math.round(Wa.comprimentoCm));
}
function S(Va, Wa, Xa) { return q(Xa.n) + " Ø " + q(Wa.phi) + " C/" + q(Wa.s) + "|N" + O(Wa) + " (" + Math.round(Xa.len) + ")"; }
function T(Va, Wa) { return Wa.s != null && (Wa.tipo === "estribo" || Wa.tipo === "grampo" || /^(positiva|negativa|distribuicao|anticolapso)/.test(Wa.tipo)) && Wa.elemento.indexOf("viga") < 0 ? R(Va, Wa) : P(Va, Wa); }
function U(Va) { return /60/.test(Va) ? "60B" : "50A"; }
var V = [{ t: "AÇO" }, { t: "POS" }, { t: ["BIT", "(mm)"] }, { t: "QUANT" }, { t: ["COMPRIMENTO", "UNIT (cm)"] }, { t: ["COMPRIMENTO", "TOTAL (cm)"] }];
var W = [{ t: "AÇO" }, { t: ["BIT", "(mm)"] }, { t: ["COMPR", "(m)"] }, { t: ["PESO", "(kg)"] }];
function X(Va, Wa) {
var Xa = g(), Ya = [], Za = [], _a = 0;
Va.forEach(function (cb) {
Ya.push({ titulo: cb.titulo });
j(cb.posicoes).forEach(function (db) { Za.push(db); Ya.push([U(db.aco), db.id, q(db.phi), String(db.qtd), String(Math.round(db.comprimentoCm)), String(Math.round(db.qtd * db.comprimentoCm))]); });
_a += k(cb.vol, 0);
});
var $a = Xa.tabelaAco(Za, { perda: Wa }), ab = [];
j($a.resumo).forEach(function (cb) { ab.push([U(cb.aco), q(cb.phi), r(cb.comprimentoM, 1), String(Math.round(cb.kg))]); });
var bb = {}; j($a.resumo).forEach(function (cb) { bb[U(cb.aco)] = (bb[U(cb.aco)] || 0) + cb.kg; });
return { cols: V, linhas: Ya, resumoCols: W, resumoLinhas: ab, pesoPor: bb, totalKg: $a.totalKg, totalKgComPerda: $a.totalKgComPerda, volM3: _a, posicoes: Za, tabelaAco: $a, perda: $a.perda };
}
function Y(Va, Wa, Xa, Ya) {
var Za = [], _a = null;
function $a() { _a = { itens: [], x: 0, y: 0, hLinha: 0 }; Za.push(_a); }
Va.forEach(function (ab) {
if (!_a) $a();
function bb(fb) {
var gb = fb.x, hb = fb.y, ib = fb.hLinha;
if (gb > 0 && gb + ab.w > Wa.w + 1e-6) { hb += ib + Xa; gb = 0; ib = 0; }
if (hb + ab.h > Wa.h + 1e-6) return null;
return { x: gb, y: hb };
}
var cb = bb(_a), db = cb && (!Ya || Ya(_a.itens.map(function (fb) { return fb.it; }).concat([ab])));
if (!db) { if (_a.itens.length) { $a(); cb = bb(_a); } else cb = cb || { x: 0, y: 0 }; }
var eb = cb || { x: 0, y: 0 };
if (eb.y > _a.y + 1e-9 || (eb.x === 0 && _a.itens.length)) { _a.y = eb.y; _a.hLinha = 0; }
_a.itens.push({ it: ab, x: eb.x, y: eb.y });
_a.x = eb.x + ab.w + Xa; _a.hLinha = Math.max(_a.hLinha, ab.h);
});
return Za;
}
var Z = { negativa: 1, "negativa-meia-barra": 1, "porta-estribo": 1, "armadura-comprimida": 1, superior: 1 };
function _(Va) { return Va.tipo === "estribo" || Va.tipo === "suspensao"; }
function $(Va) {
var Wa = [];
Va.forEach(function (Xa) {
var Ya = 0;
for (; Ya < Wa.length; Ya++) { var Za = Wa[Ya].every(function (_a) { return Xa.b + 1.5 <= _a.a || Xa.a >= _a.b + 1.5; }); if (Za) break; }
if (!Wa[Ya]) Wa[Ya] = [];
Wa[Ya].push(Xa); Xa.linha = Ya;
});
return Wa.length;
}
function aa(Va, Wa, Xa, Ya, Za, _a, $a, ab) {
var bb = Math.min(Math.max(Za * _a, 1.2), 3.0);
Va.linha(Wa, Xa, Wa, $a ? Xa - bb : Xa + bb, ab || "EST-ARM-LONG");
}
function ba(Va, Wa, Xa) { return d().caixaTexto(0, 0, Wa, Xa, { al: "E" }).reduce(function (Ya, Za) { return Math.max(Ya, Za[0]); }, 0); }
function ca(Va, Wa, Xa, Ya, Za) {
var _a = Va.E, $a = _a.T, ab = d(), bb = 10 / (Xa.esc || x.viga), cb = 10 / x.corte, db = Xa.L, eb = Xa.b, fb = Xa.h, gb = Xa.cob, hb = Xa.posicoes, ib = 10, jb = $a.barra, kb = $a.estriboTrecho;
var lb = Ya + 13, mb = Xa.larg.esq, nb = Xa.larg.dir, ob = lb + mb / 2 * bb, pb = ob + db * bb, qb = ob + mb / 2 * bb, rb = pb - nb / 2 * bb, sb = pb + nb / 2 * bb;
if (Xa.contorno) {
var tb = Xa.contorno.x0, ub = Xa.contorno.x1; hb.forEach(function (ec) { if (ec.trecho) { tb = Math.min(tb, ec.trecho[0]); ub = Math.max(ub, ec.trecho[1]); } }); j(Xa.apoiosMeio).forEach(function (ec) { tb = Math.min(tb, ec.x - ec.larg / 2); ub = Math.max(ub, ec.x + ec.larg / 2); });
ob = Ya + 13 - tb * bb; lb = Ya + 13; sb = ob + ub * bb; pb = sb; qb = ob + Xa.contorno.x0 * bb; rb = ob + Xa.contorno.x1 * bb;
}
function vb(ec) { return ob + ec * bb; }
var wb = hb.filter(function (ec) { return !_(ec) && ec.tipo !== "grampo" && ec.tipo !== "arranque"; }), xb = hb.filter(_), yb = j(Xa.arranques).length ? k(Xa.arranqueAlt, 45) * bb + 2 : 0;
var zb = [], Ab = [];
wb.forEach(function (ec) {
var fc = ec.trecho || [-ec.comprimentoCm / 2, ec.comprimentoCm / 2], gc = vb(fc[0]), hc = vb(fc[1]), ic = P(_a, ec), jc = Math.max(ba(_a, ic, jb), 3), kc = (gc + hc) / 2, lc = { p: ec, a: Math.min(gc, kc - jc / 2), b: Math.max(hc, kc + jc / 2), xa: gc, xb: hc, rot: ic, cx: kc };
(Z[ec.tipo] ? zb : Ab).push(lc);
});
zb.sort(function (ec, fc) { return ec.xa - fc.xa; }); Ab.sort(function (ec, fc) { return (fc.xb - fc.xa) - (ec.xb - ec.xa); });
var Bb = $(zb), Cb = $(Ab);
var Db = Za + $a.nome * 0.76, Eb = Za + 12 + Bb * ib + 3 + yb, Fb = Math.max(fb * bb, 6), Gb = Eb + Fb;
var Hb = [];
xb.forEach(function (ec) {
var fc = j(ec.zonas); if (!fc.length) fc = [{ x0: mb / 2, len: db - mb / 2 - nb / 2, n: ec.qtd, nome: "vão inteiro" }];
fc.forEach(function (gc) { var hc = q(gc.n) + " Ø " + q(ec.phi) + " C/" + q(ec.s), ic = "N" + O(ec) + " (" + Math.round(gc.len) + ")", jc = Math.max(ba(_a, hc, kb), ba(_a, ic, kb)), kc = vb(gc.x0), lc = vb(gc.x0 + gc.len), mc = (kc + lc) / 2; Hb.push({ p: ec, z: gc, t1: hc, t2: ic, a: Math.min(kc, mc - jc / 2), b: Math.max(lc, mc + jc / 2), xa: kc, xb: lc, cx: mc }); });
});
Hb.sort(function (ec, fc) { return ec.xa - fc.xa; });
var Ib = Hb.length ? $(Hb) : 0, Jb = Gb + 12.5 + (j(Xa.apoiosMeio).length ? 10 : 0), Kb = Jb + 11 + Math.max(0, Ib - 1) * 6.5;
var Lb = sb - lb, Mb = Kb + (Cb ? (Cb - 1) * ib + 8 : 2);
var Nb = G(Va, Ya, Db, Xa.nome, $a.nome, { peso: 0.18, cor: Xa.reprovada ? u : null, attr: ' data-viga="' + ab.esc(Xa.nome) + '"' });
G(Va, Ya + Nb + 2, Db, N(eb, fb), $a.secaoNome, { attr: ' data-secao="' + ab.esc(Xa.nome) + '"' });
if (Xa.reprovada) G(Va, Ya + Nb + 22, Db, "PEÇA NÃO LIBERADA", $a.secaoNome, { cor: u });
G(Va, Ya + Nb + 2, Db + $a.secaoNome * 1.4, "ESC 1:" + (Xa.esc || x.viga) + " · cortes 1:" + x.corte, $a.estriboTrecho);
if (Xa.legenda) G(Va, Ya + Nb + 2 + ba(_a, N(eb, fb), $a.secaoNome) + 4, Db, Xa.legenda, $a.barra);
Va.abreBloco(Xa.nome + "-ELEV", Xa.esc || x.viga, lb, Za + 12, Lb, Mb - Za - 12);
Va.ret(qb, Eb, rb - qb, Fb, "EST-ARM-CONTORNO");
if (Xa.contorno) {
j(Xa.apoiosMeio).forEach(function (ec) { var fc = ec.larg * bb, gc = vb(ec.x) - fc / 2; Va.ret(gc, Gb, fc, 4, "EST-ARM-CONTORNO"); Va.hachura(gc, Gb, fc, 4, 1.2, "EST-HACHURA"); if (ec.nome) G(Va, vb(ec.x), Gb + 7.4, ec.nome, $a.barra, { al: "C" }); });
var Ob = Xa.cotas || j(Xa.apoiosMeio).map(function (ec) { return ec.x; }); if (Ob.length > 1) Va.cadeia(Ob.map(function (ec) { return [vb(ec), Gb + 9.5]; }), -4, Ob.slice(1).map(function (ec, fc) { return String(Math.round(ec - Ob[fc])); }));
var Pb = hb.filter(function (ec) { return ec.tipo === "arranque"; })[0]; Va.bit(Pb && Pb.phi); j(Xa.arranques).forEach(function (ec) { Va.linha(vb(ec), Gb - 1.2, vb(ec), Eb - yb + 2, "EST-ARM-LONG-ELEV"); }); Va.bit();
} else [[lb, mb], [pb - nb / 2 * bb, nb]].forEach(function (ec, fc) {
var gc = fc === 0 ? ob - mb / 2 * bb : pb - nb / 2 * bb, hc = (fc === 0 ? mb : nb) * bb;
Va.ret(gc, Eb - 3, hc, Fb + 6, "EST-ARM-CONTORNO"); Va.hachura(gc, Eb - 3, hc, Fb + 6, 1.2, "EST-HACHURA");
});
var Qb = Xa.contorno ? "" : da(Wa, Xa, "A"), Rb = Xa.contorno ? "" : da(Wa, Xa, "B");
G(Va, lb - 1.4, Eb + Fb / 2 + 1.2, Qb || "", $a.pilar, { al: "D" }); G(Va, sb + 1.4, Eb + Fb / 2 + 1.2, Rb || "", $a.pilar, { al: "E" });
var Sb = 0, Tb = 0;
wb.forEach(function (ec) {
var fc = ec.trecho; if (!fc) return; var gc = !!Z[ec.tipo], hc = gc ? Eb + 1.2 + (Sb++ % 4) * 0.9 : Gb - 1.2 - (Tb++ % 4) * 0.9;
Va.bit(ec.phi); Va.linha(Math.max(vb(fc[0]), lb), hc, Math.min(vb(fc[1]), sb), hc, ec.tipo === "pele" ? "EST-ARM-PELE" : "EST-ARM-LONG-ELEV"); Va.bit();
});
var Ub = Xa.cortes || [["A", mb / 2 + 6], ["B", db / 2], ["C", db - nb / 2 - 6]];
Ub.forEach(function (ec) { var fc = vb(ec[1]); Va.linha(fc, Eb - 1.5, fc, Gb + 3.5, "EST-CORTE-IND"); G(Va, fc, Gb + 7.2, ec[0], $a.corte, { al: "C", cam: "EST-CORTE-IND" }); });
Hb.forEach(function (ec) {
var fc = Jb + (ec.linha * 6.5);
Va.bit(ec.p && ec.p.phi); Va.linha(ec.xa, Eb, ec.xa, Gb, "EST-ARM-ESTRIBO"); Va.linha(ec.xb, Eb, ec.xb, Gb, "EST-ARM-ESTRIBO"); Va.bit();
Va.linha(ec.xa, Jb - 1.6 + 0, ec.xa, Jb + 1.6, "EST-COTA"); Va.linha(ec.xb, Jb - 1.6, ec.xb, Jb + 1.6, "EST-COTA"); Va.linha(ec.xa, Jb, ec.xb, Jb, "EST-COTA");
var gc = ec.linha ? Jb + 3.2 + ec.linha * 6.5 : Jb - 1.2;
G(Va, ec.cx, gc, ec.t1, kb, { al: "C", attr: ' data-trecho="N' + O(ec.p) + '"' });
G(Va, ec.cx, ec.linha ? gc + 2.7 : Jb + 3.0, ec.t2, kb, { al: "C" });
void fc;
});
function Vb(ec, fc, gc) {
var hc = ec.p, ic = j(hc.ganchos), jc = hc.tipo === "pele", kc = jc ? "EST-ARM-PELE" : "EST-ARM-LONG", lc = ec.xa, mc = ec.xb;
Va.bit(hc.phi); Va.linha(lc, fc, mc, fc, kc);
var nc = ic.filter(function (uc) { return uc.lado === "esq"; })[0] || (ic.length === 1 && !ic[0].lado && hc.lado !== "dir" ? ic[0] : null), oc = ic.filter(function (uc) { return uc.lado === "dir"; })[0] || (ic.length === 2 && !ic[0].lado ? ic[1] : null);
if (ic.length === 1 && !ic[0].lado && hc.lado === "dir") { nc = null; oc = ic[0]; }
if (nc) aa(Va, lc, fc, "esq", nc.pontaCm, bb, gc, kc); if (oc) aa(Va, mc, fc, "dir", oc.pontaCm, bb, gc, kc); Va.bit();
var pc = nc ? Math.round(nc.pontaCm) : 0, qc = oc ? Math.round(oc.pontaCm) : 0, rc = Math.round(hc.comprimentoCm) - pc - qc, sc = [];
if (nc) sc.push(String(pc)); sc.push(String(rc)); if (oc) sc.push(String(qc));
var tc = (lc + mc) / 2;
G(Va, tc, gc ? fc + 4.1 : fc - 1.3, ec.rot, jb, { al: "C", attr: ' data-pos="' + ab.esc(hc.id) + '" data-elem="' + ab.esc(hc.elemento) + '" data-qtd="' + hc.qtd + '" data-phi="' + q(hc.phi) + '" data-c="' + Math.round(hc.comprimentoCm) + '"' });
G(Va, tc, gc ? fc - 1.3 : fc + 3.3, sc.join(" | "), kb, { al: "C", cam: "EST-COTA", attr: ' data-dims-pos="' + ab.esc(hc.id) + '" data-elem="' + ab.esc(hc.elemento) + '" data-c="' + Math.round(hc.comprimentoCm) + '"' });
}
zb.forEach(function (ec) { Vb(ec, Eb - yb - 4 - ec.linha * ib, false); });
Ab.forEach(function (ec) { Vb(ec, Kb + ec.linha * ib, true); });
Va.fechaBloco();
var Wb = Math.max(eb * cb + 4, 25), Xb = sb + 8, Yb = Za + 24, Zb = fb * cb, _b = Ub.length * Wb, $b = Za + 12;
if (Xa.compacto) { Xb = Ya + 13; $b = Mb + 2; Yb = Mb + 14; }
Va.abreBloco(Xa.nome + "-CORTES", x.corte, Xb - 1, $b, _b + 2, Zb + 36);
Ub.forEach(function (ec, fc) { fa(Va, Wa, Xa, Xb + fc * Wb + (Wb - eb * cb) / 2, Yb, ec[1], ec[0], cb); });
Va.fechaBloco();
var ac = Xb + _b + 12, bc = ga(Va, Wa, Xa, ac, Xa.compacto ? Mb + 12 : Za + 22, xb), cc = (Xa.forma === "u" ? 10 : fb - 2 * gb) * (10 / x.estribo) + 50, dc = hb.filter(function (ec) { return ec.tipo === "arranque"; });
dc.forEach(function (ec) {
var fc = (j(ec.ganchos)[0] || { pontaCm: 10 }).pontaCm, gc = ac + Math.max(bc, 14) + 10, hc = Xa.compacto ? Mb + 12 : Za + 22, ic = Math.min(34, (ec.comprimentoCm - fc) * 0.35), jc = P(_a, ec), kc = ba(_a, jc, $a.barra);
Va.bit(ec.phi); Va.linha(gc + kc / 2, hc, gc + kc / 2, hc + ic, "EST-ARM-LONG"); Va.linha(gc + kc / 2, hc + ic, gc + kc / 2 + 4, hc + ic, "EST-ARM-LONG"); Va.bit(); G(Va, gc + kc / 2 + 1.4, hc + ic / 2, String(Math.round(ec.comprimentoCm - fc)), kb, { al: "E", cam: "EST-COTA" }); G(Va, gc + kc / 2 + 2, hc + ic + 3.2, String(Math.round(fc)), kb, { al: "C", cam: "EST-COTA" });
G(Va, gc + kc / 2, hc + ic + 7.6, jc, jb, { al: "C", attr: ' data-pos="' + ab.esc(ec.id) + '" data-elem="' + ab.esc(ec.elemento) + '" data-qtd="' + ec.qtd + '" data-phi="' + q(ec.phi) + '" data-c="' + Math.round(ec.comprimentoCm) + '"' }); G(Va, gc + kc / 2, hc + ic + 11, "espera do graute", kb, { al: "C" });
bc = gc + kc - ac; cc = Math.max(cc, ic + 44);
});
if (Xa.compacto) return { w: Math.max(ac + bc + 4, sb + 6) - Ya, h: Mb - Za + Math.max(Zb + 38, cc - 18) };
return { w: Math.max(ac + bc + 4 - Ya, sb - Ya + 8 + _b), h: Math.max(Mb - Za, Zb + 48, cc) + 3 };
}
function da(Va, Wa, Xa) {
var Ya = Xa === "A" ? Wa.A : Wa.B, Za = null, _a = 0.6;
Va.pilaresTodos.forEach(function ($a) { var ab = Math.sqrt(Math.pow($a.cx - Ya.x, 2) + Math.pow($a.cz - Ya.z, 2)); if (ab < _a && (Math.abs($a.top - Wa.y) < 0.02 || Math.abs($a.base - Wa.y) < 0.02)) { _a = ab; Za = $a; } });
return Za ? Za.nome : "";
}
function ea(Va, Wa) {
var Xa = [], Ya = [];
Va.posicoes.forEach(function (Za) {
if (_(Za) || Za.tipo === "grampo" || Za.tipo === "arranque" || !Za.trecho) return;
if (Wa >= Za.trecho[0] - 1e-6 && Wa <= Za.trecho[1] + 1e-6) (Z[Za.tipo] ? Xa : Ya).push(Za);
});
return { cima: Xa, baixo: Ya };
}
function fa(Va, Wa, Xa, Ya, Za, _a, $a, ab) {
var bb = Va.E.T, cb = Xa.b, db = Xa.h, eb = Xa.cob, fb = cb * ab, gb = db * ab, hb = k(Xa.entrada.phiEstribo, 6.3), ib = ea(Xa, _a), jb = d();
Va.ret(Ya, Za, fb, gb, "EST-ARM-CONTORNO");
var kb = (eb + hb / 10) * ab; Va.bit((j(Xa.posicoes).filter(_)[0] || { phi: hb }).phi);
if (Xa.forma === "umRamo") {
var lb = k(Xa.casca, 2.5) * ab; [Ya + lb, Ya + fb - lb].forEach(function (rb) { Va.linha(rb, Za, rb, Za + gb - k(Xa.fundo, 3) * ab, "EST-LINHA-FINA"); }); Va.linha(Ya + lb, Za + gb - k(Xa.fundo, 3) * ab, Ya + fb - lb, Za + gb - k(Xa.fundo, 3) * ab, "EST-LINHA-FINA"); for (var mb = 20; mb < db; mb += 20) Va.linha(Ya, Za + gb - mb * ab, Ya + fb, Za + gb - mb * ab, "EST-LINHA-FINA");
if (j(Xa.posicoes).some(_)) Va.poli([[Ya + fb / 2 - 1.2, Za + kb], [Ya + fb / 2, Za + kb], [Ya + fb / 2, Za + gb - kb], [Ya + fb / 2 + 1.2, Za + gb - kb]], "EST-ARM-ESTRIBO", false);
} else if (Xa.forma === "u") { var nb = Math.min(10, db - 2 * eb) * ab, ob = Za + gb - eb * ab; Va.poli([[Ya + eb * ab, ob - nb], [Ya + eb * ab, ob], [Ya + fb - eb * ab, ob], [Ya + fb - eb * ab, ob - nb]], "EST-ARM-ESTRIBO", false); }
else Va.ret(Ya + eb * ab, Za + eb * ab, fb - 2 * eb * ab, gb - 2 * eb * ab, "EST-ARM-ESTRIBO");
Va.bit();
function pb(rb, sb, tb, ub, vb) {
var wb = rb.reduce(function (Eb, Fb) { return Eb + Fb.qtd; }, 0); if (!wb) return;
var xb = Math.max.apply(null, rb.map(function (Eb) { return Eb.phi; })), yb = Math.max(2, Math.floor((cb - 2 * (eb + hb / 10)) / (xb / 10 + 2)) + 1), zb = [], Ab = 0;
rb.forEach(function (Eb) { for (var Fb = 0; Fb < Eb.qtd; Fb++) { zb.push({ p: Eb, cam: Math.floor(Ab / yb) }); Ab++; } });
var Bb = {}; zb.forEach(function (Eb) { (Bb[Eb.cam] = Bb[Eb.cam] || []).push(Eb); });
Object.keys(Bb).forEach(function (Eb) {
var Fb = Bb[Eb], Gb = Fb.length, Hb = Ya + kb + 0.3, Ib = Ya + fb - kb - 0.3;
Fb.forEach(function (Jb, Kb) { var Lb = Gb === 1 ? (Hb + Ib) / 2 : Hb + (Ib - Hb) * Kb / (Gb - 1), Mb = sb + tb * (+Eb) * ((xb / 10 + 2) * ab * 0.9); Va.bit(Jb.p.phi); Va.ponto(Lb, Mb, Math.max(0.42, Jb.p.phi / 20 * ab * 1.6), t); Va.bit(); });
});
var Cb = ub, Db = Ya + fb / 2;
rb.forEach(function (Eb, Fb) {
var Gb = q(Eb.qtd) + " Ø " + q(Eb.phi);
G(Va, Db, Cb, Gb, bb.estriboTrecho, { al: "C", attr: ' data-corte-pos="' + jb.esc(Eb.id) + '"' });
if (Fb === 0) Va.linha(Db, vb ? Cb + 0.8 : Cb - bb.estriboTrecho * 0.9, Db, vb ? Za - 0.2 : Za + gb + 0.2, "EST-ARM-CHAMADA");
Cb += vb ? -3.0 : 3.0;
});
}
pb(ib.cima, Za + kb + 0.4, 1, Za - 3.4 - 0 * 3, true);
pb(ib.baixo, Za + gb - kb - 0.4, -1, Za + gb + 3.6, false);
var qb = Za + gb + 3.6 + 3.0 * Math.max(ib.baixo.length, 1) + 2.0;
G(Va, Ya + fb / 2, qb + 2.0, "CORTE " + $a, bb.corte, { al: "C", cam: "EST-TITULO" });
}
function ga(Va, Wa, Xa, Ya, Za, _a) {
var $a = Va.E.T, ab = 10 / x.estribo, bb = Xa.b, cb = Xa.h, db = Xa.cob, eb = _a[0]; if (!eb) return 0;
var fb = (bb - 2 * db) * ab, gb = (cb - 2 * db) * ab, hb = j(eb.ganchos)[0] || { pontaCm: 5 }, ib = Math.min(hb.pontaCm * ab, 6), jb = Ya + 2;
if (Xa.forma === "umRamo" || Xa.forma === "u") {
var kb = Xa.forma === "u" ? 10 / 25 : ab, lb = Za + (Xa.forma === "u" ? 6 : gb); fb = Xa.forma === "u" ? (bb - 2 * db) * kb : 0; gb = Xa.forma === "u" ? 6 : gb; Va.abreDetalhe(Xa.nome + "-ESTRIBO", Xa.forma === "u" ? 25 : x.estribo, Ya, Za, fb + 22, gb + 20);
Va.bit(eb.phi); if (Xa.forma === "u") { Va.poli([[jb, lb - hb.pontaCm * kb], [jb, lb], [jb + fb, lb], [jb + fb, lb - hb.pontaCm * kb]], "EST-ARM-ESTRIBO", false); G(Va, jb + fb / 2, lb - 1, q(bb - 2 * db), $a.estriboTrecho, { al: "C", cam: "EST-COTA" }); G(Va, jb + fb + 1.5, lb - 1, q(hb.pontaCm), $a.estriboTrecho, { al: "E", cam: "EST-COTA" }); }
else { var mb = (eb.comprimentoCm - 2 * hb.pontaCm) * ab; gb = mb; Va.poli([[jb - 4, Za], [jb, Za], [jb, Za + mb], [jb + 4, Za + mb]], "EST-ARM-ESTRIBO", false); G(Va, jb + 1.5, Za + mb / 2, q(Math.round(eb.comprimentoCm - 2 * hb.pontaCm)), $a.estriboTrecho, { al: "E", cam: "EST-COTA" }); G(Va, jb + 5, Za + mb + 0.7, q(hb.pontaCm), $a.estriboTrecho, { al: "E", cam: "EST-COTA" }); }
Va.bit(); var nb = Za + gb + 5; _a.forEach(function (pb) { G(Va, jb + fb / 2, nb, Q(Va.E, pb), $a.barra, { al: Xa.forma === "u" ? "C" : "E", attr: ' data-pos="' + d().esc(pb.id) + '" data-elem="' + d().esc(pb.elemento) + '" data-qtd="' + pb.qtd + '" data-phi="' + q(pb.phi) + '" data-c="' + Math.round(pb.comprimentoCm) + '"' }); nb += 3.4; });
Va.fechaBloco(); return Math.max(fb + 12, ba(Va.E, Q(Va.E, eb), $a.barra) + 6);
}
Va.abreDetalhe(Xa.nome + "-ESTRIBO", x.estribo, Ya, Za, fb + 22, gb + 28);
Va.bit(eb.phi); Va.poli([[jb + ib * 0.7, Za + ib * 0.7 + 0.0], [jb, Za], [jb + fb, Za], [jb + fb, Za + gb], [jb, Za + gb], [jb, Za + 0.0]], "EST-ARM-ESTRIBO", false);
Va.linha(jb, Za, jb + ib * 0.7, Za + ib * 0.7, "EST-ARM-ESTRIBO"); Va.bit();
Va.cota(jb, Za, jb + fb, Za, 3.5, q(bb - 2 * db), { semExt: false, attrs: [' data-cam="EST-COTA"'] });
Va.cota(jb + fb, Za, jb + fb, Za + gb, 4, q(cb - 2 * db), { semExt: false, attrs: [' data-cam="EST-COTA"'] });
var ob = Za + gb + 5;
_a.forEach(function (pb) { G(Va, jb + fb / 2, ob, Q(Va.E, pb), $a.barra, { al: "C", attr: ' data-pos="' + d().esc(pb.id) + '" data-elem="' + d().esc(pb.elemento) + '" data-qtd="' + pb.qtd + '" data-phi="' + q(pb.phi) + '" data-c="' + Math.round(pb.comprimentoCm) + '"' }); ob += 3.4; });
G(Va, jb + fb / 2, ob + 0.6, "gancho " + q(hb.pontaCm) + " a " + (hb.angulo || 135) + "°", $a.estriboTrecho, { al: "C" });
Va.fechaBloco();
return Math.max(fb + 12, ba(Va.E, Q(Va.E, eb), $a.barra) / 2 + fb / 2 + 4);
}
function ha(Va) {
var Wa = {}, Xa = [];
Va.pilares.forEach(function (Ya) { var Za = Math.round(Ya.cx * 100) + "," + Math.round(Ya.cz * 100); if (!Wa[Za]) { Wa[Za] = { chave: Za, cx: Ya.cx, cz: Ya.cz, lances: [] }; Xa.push(Wa[Za]); } Wa[Za].lances.push(Ya); });
Xa.forEach(function (Ya) { Ya.lances.sort(function (_a, $a) { return _a.base - $a.base; }); var Za = []; Ya.lances.forEach(function (_a) { if (Za.indexOf(_a.nome) < 0) Za.push(_a.nome); }); Ya.nome = Za.join(" / "); });
return Xa.sort(function (Ya, Za) { return p(Ya.lances[0].nome, Za.lances[0].nome); });
}
function ia(Va) {
var Wa = [], Xa = Va.hx, Ya = Va.hy;
j(Va.q.estribos && Va.q.estribos.semProtecao).forEach(function (Za) { var _a = Math.abs(Za.x) / (Xa / 2), $a = Math.abs(Za.y) / (Ya / 2); Wa.push($a >= _a ? { v: true, x: Za.x } : { v: false, y: Za.y }); });
return Wa;
}
function ja(Va, Wa, Xa, Ya, Za) {
var _a = Va.E, $a = _a.T, ab = d(), bb = 10 / x.pilar, cb = 10 / x.pilarSecao, db = Xa.lances, eb = Math.max.apply(null, db.map(function (ub) { return ub.hx; })), fb = eb * bb;
var gb = Math.max.apply(null, db.map(function (ub) { return k(ub.entrada.l0c, 0); })) * bb, hb = Ya + 30, ib = Za + $a.nome * 0.76;
var jb = G(Va, Ya, ib, Xa.nome, $a.tituloLance, { peso: 0.16, cor: db.some(function (ub) { return ub.reprovada; }) ? u : null, attr: ' data-pilar="' + ab.esc(Xa.nome) + '"' });
G(Va, Ya + jb + 2, ib, "Lance" + (db.length > 1 ? "s " + 1 + " a " + db.length : " " + 1) + " · ESC 1:" + x.pilar + " (seção 1:" + x.pilarSecao + ")", $a.secaoNome);
var kb = Za + 14 + gb + 4, lb = db.reduce(function (ub, vb) { return ub + k(vb.entrada.LCm, 280); }, 0) * bb, mb = kb + lb, nb = mb, ob = 6;
var pb = 0, qb = [];
Va.abreBloco(Xa.nome + "-ELEV", x.pilar, hb - 30, Za + 12, 130, lb + gb + 14);
db.forEach(function (ub, vb) {
var wb = k(ub.entrada.LCm, 280), xb = wb * bb, yb = nb, zb = yb - xb, Ab = k(ub.entrada.cobrimento, y), Bb = ub.posicoes.filter(function (Pb) { return Pb.tipo === "longitudinal"; })[0], Cb = ub.posicoes.filter(function (Pb) { return Pb.tipo === "estribo"; })[0], Db = ub.posicoes.filter(function (Pb) { return Pb.tipo === "grampo"; });
Va.ret(hb, zb, fb, xb, "EST-ARM-CONTORNO");
var Eb = (vb % 2) * 0.9, Fb = hb + Ab * bb + Eb, Gb = hb + fb - Ab * bb - Eb, Hb = k(ub.entrada.l0c, 0) * bb, Ib = vb === db.length - 1 && !ub.posicoes.some(function (Pb) { return /espera/i.test(Pb.nome || ""); });
var Jb = zb - (Bb && /espera/i.test(Bb.nome || "") ? Hb : 0);
Va.bit(Bb && Bb.phi); Va.linha(Fb, yb, Fb, Jb, "EST-ARM-LONG-ELEV"); Va.linha(Gb, yb, Gb, Jb, "EST-ARM-LONG-ELEV"); Va.bit();
if (Jb < zb - 0.1) Va.cota(hb + fb, zb, hb + fb, Jb, 0 - 5, "l0c " + Math.round(k(ub.entrada.l0c, 0)), { semExt: false, attrs: [' data-cam="EST-COTA"'] });
if (Cb && Cb.s) { var Kb = Math.ceil(wb / Cb.s - 1e-9); Va.bit(Cb.phi); for (var Lb = 0; Lb < Kb; Lb++) { var Mb = yb - (Lb + 0.5) * Cb.s * bb; Va.linha(hb + 0.6, Mb, hb + fb - 0.6, Mb, "EST-ARM-ESTRIBO"); } Va.bit(); }
G(Va, hb - 1.4, yb - 0.9, s(ub.base), $a.estriboTrecho, { al: "D", cam: "EST-NIVEL" }); if (vb === db.length - 1) G(Va, hb - 1.4, zb - 0.9, s(ub.top), $a.estriboTrecho, { al: "D", cam: "EST-NIVEL" });
Va.cota(hb, yb, hb, zb, 17, q(wb), { semExt: false, attrs: [' data-cam="EST-COTA"'] });
if (ub.reprovada) G(Va, hb + fb + 2, zb + 3, "PEÇA NÃO LIBERADA", $a.estriboTrecho, { cor: u });
var Nb = yb - xb / 2, Ob = [];
if (Bb) Ob.push({ p: Bb, s: P(_a, Bb), alvoX: Gb, alvoY: Nb });
if (Cb) Ob.push({ p: Cb, s: R(_a, Cb), alvoX: hb + fb, alvoY: zb + Math.min(xb * 0.2, 6) });
Db.forEach(function (Pb) { Ob.push({ p: Pb, s: R(_a, Pb), alvoX: hb + fb, alvoY: zb + Math.min(xb * 0.2, 6) + 3 }); });
qb.push({ pl: ub, rot: Ob, yb: yb, yt: zb, yc: Nb });
Ob.forEach(function (Pb) { pb = Math.max(pb, ba(_a, Pb.s, $a.barra)); });
nb = zb;
});
var rb = hb + fb + 8;
qb.forEach(function (ub) {
var vb = ub.yc - 3.2 * (ub.rot.length - 1) / 2;
ub.rot.forEach(function (wb) {
Va.linha(wb.alvoX, wb.alvoY, rb - 1, vb - 0.9, "EST-ARM-CHAMADA");
G(Va, rb, vb, wb.s, $a.barra, { attr: ' data-pos="' + ab.esc(wb.p.id) + '" data-elem="' + ab.esc(wb.p.elemento) + '" data-qtd="' + wb.p.qtd + '" data-phi="' + q(wb.p.phi) + '" data-c="' + Math.round(wb.p.comprimentoCm) + '"' });
vb += 3.2;
});
});
Va.fechaBloco();
var sb = rb + pb + 12, tb = eb * cb + 22;
qb.forEach(function (ub, vb) {
var wb = ub.pl; ka(Va, Wa, wb, sb + eb * cb / 2, ub.yc, cb, vb + 1);
});
return { w: (sb - Ya) + tb + 2, h: mb - Za + 10, yBase: mb };
}
function ka(Va, Wa, Xa, Ya, Za, _a, $a) {
var ab = Va.E.T, bb = Xa.hx, cb = Xa.hy, db = k(Xa.entrada.cobrimento, y), eb = k(Xa.th, 0), fb = [Math.cos(eb), -Math.sin(eb)], gb = [Math.sin(eb), Math.cos(eb)], hb = d();
var ib = Xa.posicoes.filter(function (sb) { return sb.tipo === "estribo"; })[0], jb = Xa.posicoes.filter(function (sb) { return sb.tipo === "longitudinal"; })[0];
function kb(sb, tb) { return [Ya + (sb * fb[0] + tb * gb[0]) * _a, Za + (sb * fb[1] + tb * gb[1]) * _a]; }
var lb = (Math.abs(fb[0]) * bb + Math.abs(gb[0]) * cb) * _a, mb = (Math.abs(fb[1]) * bb + Math.abs(gb[1]) * cb) * _a;
Va.abreDetalhe(Xa.nome + "-L" + $a + "-SECAO", x.pilarSecao, Ya - lb / 2 - 4, Za - mb / 2 - 8, lb + 26, mb + 26);
Va.poli([kb(-bb / 2, -cb / 2), kb(bb / 2, -cb / 2), kb(bb / 2, cb / 2), kb(-bb / 2, cb / 2)], "EST-ARM-CONTORNO", true, ' data-sec="' + hb.esc(Xa.id) + '" data-ua="' + fb[0].toFixed(4) + "," + fb[1].toFixed(4) + '" data-dims="' + q(bb) + "," + q(cb) + '"');
var nb = bb / 2 - db, ob = cb / 2 - db;
Va.bit(ib && ib.phi); Va.poli([kb(-nb, -ob), kb(nb, -ob), kb(nb, ob), kb(-nb, ob)], "EST-ARM-ESTRIBO", true);
ia(Xa).forEach(function (sb) { if (sb.v) { var tb = kb(sb.x, -ob), ub = kb(sb.x, ob); Va.linha(tb[0], tb[1], ub[0], ub[1], "EST-ARM-ESTRIBO"); } else { var vb = kb(-nb, sb.y), wb = kb(nb, sb.y); Va.linha(vb[0], vb[1], wb[0], wb[1], "EST-ARM-ESTRIBO"); } });
var pb = Math.max(0.7, (jb ? jb.phi : 12.5) * 0.06);
Va.bit(jb && jb.phi); j(Xa.q.armadura && Xa.q.armadura.barras).forEach(function (sb) { var tb = kb(sb.x, sb.y); Va.ponto(tb[0], tb[1], pb, t); }); Va.bit();
function qb(sb, tb, ub) { var vb = (sb[0] + tb[0]) / 2 - Ya, wb = (sb[1] + tb[1]) / 2 - Za, xb = tb[0] - sb[0], yb = tb[1] - sb[1], zb = Math.sqrt(xb * xb + yb * yb) || 1, Ab = yb / zb, Bb = -xb / zb, Cb = (vb * Ab + wb * Bb) >= 0 ? 4.5 : -4.5; Va.cota(sb[0], sb[1], tb[0], tb[1], Cb, ub, { semExt: false, attrs: [' data-cam="EST-COTA"'] }); }
qb(kb(-bb / 2, -cb / 2), kb(bb / 2, -cb / 2), q(bb)); qb(kb(bb / 2, -cb / 2), kb(bb / 2, cb / 2), q(cb));
var rb = Za + mb / 2;
if (jb) { G(Va, Ya, rb + 12.5, q(jb.qtd) + " Ø " + q(jb.phi), ab.estriboTrecho, { al: "C", attr: ' data-corte-pos="' + hb.esc(jb.id) + '"' }); Va.linha(Ya, rb + 10.4, Ya, rb - 1.2, "EST-ARM-CHAMADA"); }
if (ib) G(Va, Ya, rb + 15.8, "estribo Ø " + q(ib.phi) + " C/" + q(ib.s), ab.estriboTrecho, { al: "C" });
Va.fechaBloco();
}
function la(Va) {
var Wa = Va.lm.poli, Xa = j(Va.lm.ed); if (Wa.length !== 4 || Xa.length !== 4) return null;
var Ya = Xa.map(function (fb) { return fb.L; }), Za = Ya[0] <= Ya[1] ? [0, 2] : [1, 3], _a = Ya[0] <= Ya[1] ? [1, 3] : [0, 2], $a = Va.lm.map || { x1: _a[0], x2: _a[1], y1: Za[0], y2: Za[1] }, ab = {}, bb = [0, 0];
Wa.forEach(function (fb) { bb[0] += fb.x / 4; bb[1] += fb.z / 4; });
Object.keys($a).forEach(function (fb) { var gb = $a[fb], hb = Wa[gb], ib = Wa[(gb + 1) % 4]; ab[fb] = { a: [hb.x, hb.z], b: [ib.x, ib.z], m: [(hb.x + ib.x) / 2, (hb.z + ib.z) / 2] }; });
function cb(fb, gb) { var hb = gb[0] - fb[0], ib = gb[1] - fb[1], jb = Math.sqrt(hb * hb + ib * ib) || 1; return [hb / jb, ib / jb, jb]; }
var db = cb(ab.x1.m, ab.x2.m), eb = cb(ab.y1.m, ab.y2.m);
return { E: ab, ux: [db[0], db[1]], uy: [eb[0], eb[1]], lx: db[2], ly: eb[2], cen: bb };
}
function ma(Va, Wa, Xa, Ya, Za, _a, $a, ab, bb) {
bb = bb || {};
var cb = d(), db = Za * 1.3 + 1.0, eb = ba(Va.E, Ya, Za), fb = Math.max(bb.len || 0, eb), gb = -ab, hb = $a, ib = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 8, -8], jb = bb.ts || [0, 0.12, -0.12, 0.24, -0.24, 0.36, -0.36, 0.45, -0.45], kb, lb;
function mb(sb) { var tb = bb.area; return !!tb && sb.some(function (ub) { return ub[0] < tb[0] || ub[0] > tb[2] || ub[1] < tb[1] || ub[1] > tb[3]; }); }
var nb = null; for (kb = 0; kb < ib.length; kb++) for (lb = 0; lb < jb.length; lb++) {
var ob = Wa + $a * db * ib[kb] + gb * jb[lb] * fb, pb = Xa + ab * db * ib[kb] + hb * jb[lb] * fb, qb = cb.caixaTexto(ob, pb, Ya, Za, { al: "C", meio: true, rot: _a });
if (mb(qb)) continue; var rb = Va.cruzaQ(qb, 0.3, !bb.area); if (bb.area && rb && rb < 99 && (!nb || rb < nb.n)) nb = { n: rb, x: ob, y: pb }; if (!rb) { Va.texto(ob, pb, Ya, Za, { al: "C", meio: true, rot: _a, attr: bb.attr, cam: bb.cam, cor: bb.cor }); return true; }
}
if (nb) { Wa = nb.x - $a * db; Xa = nb.y - ab * db; }
Va.texto(Wa + $a * db, Xa + ab * db, Ya, Za, { al: "C", meio: true, rot: _a, attr: bb.attr, cam: bb.cam, cor: bb.cor });
return false;
}
function na(Va, Wa, Xa, Ya) {
var Za = Xa[0] - Wa[0], _a = Xa[1] - Wa[1], $a = Math.sqrt(Za * Za + _a * _a) || 1, ab = Za / $a, bb = _a / $a;
Va.linha(Wa[0], Wa[1], Xa[0], Xa[1], "EST-COTA", Ya); Va.seta(Wa[0], Wa[1], ab, bb, 1.6); Va.seta(Xa[0], Xa[1], -ab, -bb, 1.6);
}
function oa(Va, Wa, Xa, Ya, Za, _a, $a, ab) {
var bb = Va.E.T, cb = bb.barra, db = d(), eb = R(Va.E, Za) + (Za.nota ? " " + Za.nota : ""), fb = ' data-pos="' + db.esc(Za.id) + '" data-elem="' + db.esc(Za.elemento) + '" data-qtd="' + Za.qtd + '" data-phi="' + q(Za.phi) + '" data-c="' + Math.round(Za.comprimentoCm) + '"';
function gb(bc) { return _a(bc[0], bc[1]); }
function hb(bc, cc, dc) { return [bc[0] + cc[0] * dc, bc[1] + cc[1] * dc]; }
var ib, jb, kb, lb = null, mb = j(Za.ganchos), nb = /negativ/.test(Za.tipo) ? "EST-ARM-NEG" : "EST-ARM-LONG";
if (/^(positiva|distribuicao|anticolapso)$/.test(Za.tipo)) {
var ob = Za.dir === "y" ? "y" : "x", pb = ob === "x" ? Ya.ux : Ya.uy, qb = ob === "x" ? Ya.uy : Ya.ux, rb = ob === "x" ? Ya.E.x1.m : Ya.E.y1.m, sb = ob === "x" ? 0.34 : 0.62, tb = ob === "x" ? Ya.ly : Ya.lx, ub = Za.trecho || [0, Za.comprimentoCm - 10];
ib = hb(hb(rb, pb, ub[0] / 100), qb, (sb - 0.5) * tb); jb = hb(hb(rb, pb, ub[1] / 100), qb, (sb - 0.5) * tb); kb = qb;
var vb = k(Za.s, 15) / 100, wb = hb(hb(hb(rb, pb, 0.18 * (ob === "x" ? Ya.lx : Ya.ly)), qb, -tb / 2), qb, vb / 2);
lb = [wb, hb(wb, qb, Math.min(Math.max(Za.qtd - 1, 0) * vb, Math.max(tb - vb, 0)))];
} else {
var xb = Za.borda || "x1", yb = Ya.E[xb] || Ya.E.x1, zb = [Ya.cen[0] - yb.m[0], Ya.cen[1] - yb.m[1]], Ab = Math.sqrt(zb[0] * zb[0] + zb[1] * zb[1]) || 1, Bb = [zb[0] / Ab, zb[1] / Ab], Cb = mb.reduce(function (bc, cc) { return bc + k(cc.pontaCm, 0); }, 0), Db = Math.max(Za.comprimentoCm - Cb, 20) / 100;
var Eb = xb.charAt(0) === "x" ? Ya.uy : Ya.ux;
if (Za.tipo === "negativa-borda") { ib = hb(yb.m, Bb, -0.04); jb = hb(yb.m, Bb, Db - 0.04); }
else if (Za.tipo === "negativa-balanco") { ib = hb(yb.m, Bb, Xa.h > 0 ? Math.min(Db, Ya.lx - 0.03) : Db * 0.75); jb = hb(ib, Bb, -Db); }
else { ib = hb(yb.m, Bb, -Db / 3); jb = hb(yb.m, Bb, 2 * Db / 3); }
kb = Eb;
var Fb = xb.charAt(0) === "x" ? 0.12 * Ya.ly : 0.12 * Ya.lx, Gb = [yb.b[0] - yb.a[0], yb.b[1] - yb.a[1]], Hb = Math.sqrt(Gb[0] * Gb[0] + Gb[1] * Gb[1]) || 1, Ib = [Gb[0] / Hb, Gb[1] / Hb], Jb = k(Za.iniBordaCm, 0) / 100, Kb = k(Za.s, 15) / 100;
if (Za.iniBordaCm != null) { var Lb = j(Za.trechosBorda).reduce(function (bc, cc) { return bc + cc.cotaCm; }, 0) / 100; Fb = Jb + Lb / 2 - Hb / 2; ib = hb(ib, Ib, Fb); jb = hb(jb, Ib, Fb); } else { ib = hb(ib, Eb, Fb); jb = hb(jb, Eb, Fb); }
var Mb = hb(hb(yb.a, Ib, Jb + Kb / 2), Bb, Za.faixaEm != null ? Za.faixaEm : 0.2 * Db * 2 / 3);
lb = [Mb, hb(Mb, Ib, Math.min(Math.max(Za.qtd - 1, 0) * Kb, Math.max(Hb - Jb - Kb, 0)))];
}
var Nb = gb(ib), Ob = gb(jb), Pb = Ob[0] - Nb[0], Qb = Ob[1] - Nb[1], Rb = Math.sqrt(Pb * Pb + Qb * Qb) || 1, Sb = Pb / Rb, Tb = Qb / Rb;
Va.bit(Za.phi); Va.linha(Nb[0], Nb[1], Ob[0], Ob[1], nb);
var Ub = /negativ/.test(Za.tipo) ? 1 : -1;
mb.forEach(function (bc, cc) { var dc = cc === 0 ? Nb : Ob, ec = -Tb * Ub, fc = Sb * Ub, gc = Math.min(Math.max(k(bc.pontaCm, 5) * ab, 1.2), 3); Va.linha(dc[0], dc[1], dc[0] + ec * gc, dc[1] + fc * gc, nb); }); Va.bit();
var Vb = Math.atan2(Qb, Pb) * 180 / Math.PI; if (Vb > 89.99) Vb -= 180; if (Vb < -90.01) Vb += 180;
var Wb = Vb * Math.PI / 180, Xb = (Nb[0] + Ob[0]) / 2, Yb = (Nb[1] + Ob[1]) / 2, Zb = -Math.sin(Wb), _b = Math.cos(Wb);
if (lb) {
var $b = gb(lb[0]), ac = gb(lb[1]);
if (Math.sqrt(Math.pow(ac[0] - $b[0], 2) + Math.pow(ac[1] - $b[1], 2)) > 6) na(Va, $b, ac, ' data-faixa="' + db.esc(Za.id) + '" data-lj="' + db.esc(Xa.nome) + '" data-s="' + q(k(Za.s, 0)) + '" data-n="' + Za.qtd + '" data-m="' + lb[0][0].toFixed(4) + "," + lb[0][1].toFixed(4) + "," + lb[1][0].toFixed(4) + "," + lb[1][1].toFixed(4) + '"');
}
ma(Va, Xb, Yb, eb, cb, Vb, Zb, _b, { attr: fb, len: Rb, ts: Za.tsTexto, area: Za.areaTexto });
return { A: Nb, B: Ob };
}
function pa(Va, Wa) {
var Xa = [], Ya = [];
Va.pilaresTodos.forEach(function (Za) { if (Math.abs(Za.top - Wa) < 0.02 || Math.abs(Za.base - Wa) < 0.02) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (_a) { Xa.push(Za.cx + _a[0] * Za.comp / 2 * Za.u[0] + _a[1] * Za.esp / 2 * Za.v[0]); Ya.push(Za.cz + _a[0] * Za.comp / 2 * Za.u[1] + _a[1] * Za.esp / 2 * Za.v[1]); }); } });
Va.vigasTodas.forEach(function (Za) { if (Math.abs(Za.y - Wa) < 0.02) { Xa.push(Za.A.x, Za.B.x); Ya.push(Za.A.z, Za.B.z); } });
Va.lajesTodas.forEach(function (Za) { if (Math.abs(Za.topo - Wa) < 0.02) Za.poli.forEach(function (_a) { Xa.push(_a.x); Ya.push(_a.z); }); });
if (!Xa.length) return null;
return { x0: Math.min.apply(null, Xa), x1: Math.max.apply(null, Xa), z0: Math.min.apply(null, Ya), z1: Math.max.apply(null, Ya) };
}
function qa(Va) { return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (Wa) { return [Va.cx + Wa[0] * Va.comp / 2 * Va.u[0] + Wa[1] * Va.esp / 2 * Va.v[0], Va.cz + Wa[0] * Va.comp / 2 * Va.u[1] + Wa[1] * Va.esp / 2 * Va.v[1]]; }); }
function ra(Va, Wa, Xa, Ya, Za) {
Za = Za || {};
var _a = Va.E, $a = _a.T, ab = Wa.pilaresTodos.filter(function (eb) { return Math.abs(eb.top - Xa) < 0.02 || Math.abs(eb.base - Xa) < 0.02; });
var bb = !!Za.contexto, cb = bb ? "EST-CONTEXTO" : "EST-FORMA-VISTA", db = bb ? "EST-CONTEXTO" : "EST-FORMA-CORTE";
Wa.vigasTodas.forEach(function (eb) {
if (Math.abs(eb.y - Xa) > 0.02) return;
var fb = eb.B.x - eb.A.x, gb = eb.B.z - eb.A.z, hb = Math.sqrt(fb * fb + gb * gb) || 1, ib = fb / hb, jb = gb / hb, kb = -jb, lb = ib, mb = eb.b / 200;
function nb(sb) { var tb = 0; ab.forEach(function (ub) { if (Math.sqrt(Math.pow(ub.cx - sb.x, 2) + Math.pow(ub.cz - sb.z, 2)) < 0.6) { var vb = Math.abs(ub.u[0] * ib + ub.u[1] * jb) * ub.comp / 2 + Math.abs(ub.v[0] * ib + ub.v[1] * jb) * ub.esp / 2; var wb = Math.abs((ub.cx - sb.x) * ib + (ub.cz - sb.z) * jb); tb = Math.max(tb, vb - wb + 0); } }); return Math.max(tb, 0); }
var ob = nb(eb.A), pb = nb(eb.B), qb = [eb.A.x + ib * ob, eb.A.z + jb * ob], rb = [eb.B.x - ib * pb, eb.B.z - jb * pb];
[-1, 1].forEach(function (sb) { var tb = Ya(qb[0] + kb * mb * sb, qb[1] + lb * mb * sb), ub = Ya(rb[0] + kb * mb * sb, rb[1] + lb * mb * sb); Va.linha(tb[0], tb[1], ub[0], ub[1], cb, ' data-viga="' + d().esc(eb.nome) + '"'); });
});
ab.forEach(function (eb) {
var fb = qa(eb).map(function (hb) { return Ya(hb[0], hb[1]); }), gb = Math.abs(eb.top - Xa) < 0.02;
Va.poli(fb, db, true, ' data-pilar="' + d().esc(eb.nome) + '"');
if (!bb) {
if (gb) Va.hachura(Math.min(fb[0][0], fb[2][0]), Math.min(fb[0][1], fb[2][1]), Math.abs(fb[2][0] - fb[0][0]) || 1, Math.abs(fb[2][1] - fb[0][1]) || 1, 1.0, "EST-HACHURA");
else { Va.linha(fb[0][0], fb[0][1], fb[2][0], fb[2][1], "EST-HACHURA"); Va.linha(fb[1][0], fb[1][1], fb[3][0], fb[3][1], "EST-HACHURA"); }
}
});
void $a;
}
function sa(Va, Wa, Xa, Ya, Za) {
var _a = Va.E, $a = d(), ab = _a.T.eixo, bb = Wa.eixos, cb = Xa(Ya.x0, Ya.z0), db = Xa(Ya.x1, Ya.z1), eb = [], fb = [];
bb.verticais.forEach(function (qb) { var rb = Xa(qb.x, Ya.z0)[0]; eb.push({ nome: qb.nome, X: rb }); });
bb.horizontais.forEach(function (qb) { var rb = Xa(Ya.x0, qb.z)[1]; fb.push({ nome: qb.nome, Y: rb }); });
var gb = Math.min(cb[1], db[1]) - Za, hb = Math.max(cb[1], db[1]) + 6, ib = Math.min(cb[0], db[0]) - Za, jb = Math.max(cb[0], db[0]) + 6;
eb.forEach(function (qb) { Va.linha(qb.X, gb, qb.X, hb, "EST-EIXO"); Va.balao(qb.X, gb - Va.raioBalao(qb.nome) - 0.2, qb.nome, ' data-eixo="' + qb.nome + '"'); });
fb.forEach(function (qb) { Va.linha(ib, qb.Y, jb, qb.Y, "EST-EIXO"); Va.balao(ib - Va.raioBalao(qb.nome) - 0.2, qb.Y, qb.nome, ' data-eixo="' + qb.nome + '"'); });
function kb(qb, rb, sb) {
if (qb.length < 2) return;
var tb = [], ub = qb.map(function (wb) { return sb ? [ib + 0, wb.Y, wb.v] : [wb.X, gb, wb.v]; });
for (var vb = 0; vb + 1 < ub.length; vb++) tb.push(String(Math.round(Math.abs(qb[vb + 1].v - qb[vb].v) * 100)));
Va.cadeia(ub.map(function (wb) { return [wb[0], wb[1]]; }), rb, tb, { semExt: true, offs: [rb + 5], attrs: tb.map(function () { return ' data-cam="EST-COTA"'; }) });
}
var lb = bb.verticais.map(function (qb, rb) { return { X: eb[rb].X, v: qb.x }; }), mb = bb.horizontais.map(function (qb, rb) { return { Y: fb[rb].Y, v: qb.z }; });
kb(lb, 9, false);
if (lb.length > 1) Va.cota(lb[0].X, gb, lb[lb.length - 1].X, gb, 15, String(Math.round((lb[lb.length - 1].v - lb[0].v) * 100)), { semExt: true, attrs: [' data-cam="EST-COTA"'] });
if (mb.length > 1) {
var nb = mb.map(function (qb) { return [ib, qb.Y]; }), ob = []; for (var pb = 0; pb + 1 < mb.length; pb++) ob.push(String(Math.round(Math.abs(mb[pb + 1].v - mb[pb].v) * 100)));
Va.cadeia(nb, -9, ob, { semExt: true, offs: [-14], attrs: ob.map(function () { return ' data-cam="EST-COTA"'; }) });
Va.cota(ib, mb[0].Y, ib, mb[mb.length - 1].Y, -15, String(Math.round((mb[mb.length - 1].v - mb[0].v) * 100)), { semExt: true, attrs: [' data-cam="EST-COTA"'] });
}
void $a; void ab;
return { x0: ib - 22, y0: gb - 20, x1: jb, y1: hb };
}
function ta(Va, Wa) { for (var Xa = 0; Xa < Va.length; Xa++) if (Wa(Va[Xa])) return Va[Xa]; return Va[Va.length - 1]; }
function ua(Va, Wa, Xa, Ya) { var Za = 1000 / Wa; return function (_a, $a) { return [Xa + (_a - Va.x0) * Za, Ya + ($a - Va.z0) * Za]; }; }
function va(Va, Wa, Xa, Ya, Za) {
var _a = Xa.area, $a = pa(Wa, Ya); if (!$a) return null;
var ab = ta(x.planta, function (eb) { var fb = 1000 / eb; return ($a.x1 - $a.x0) * fb + 70 <= _a.w && ($a.z1 - $a.z0) * fb + 40 + 36 <= _a.h; }), bb = 1000 / ab, cb = _a.x + 46, db = _a.y + 54;
void Za;
return { ext: $a, esc: ab, s: bb, f: ua($a, ab, cb, db), ox: cb, oy: db };
}
function wa(Va, Wa, Xa, Ya) {
var Za = la(Xa), _a = Xa.lm.poli, $a = 0, ab = 0; _a.forEach(function (db) { $a += db.x / _a.length; ab += db.z / _a.length; });
var bb = Ya($a, ab), cb = Va.E.T;
return { C: bb, s1: Xa.nome, s2: "h=" + Math.round(Xa.h) + (Xa.lm.tipo ? " " + Xa.lm.tipo : ""), G: Za, T: cb };
}
function xa(Va, Wa, Xa, Ya, Za, _a) {
_a = _a || {};
var $a = d(), ab = ba(Va.E, Ya, Za), bb, cb;
for (bb = 5; bb <= 44; bb += 2.5) for (cb = 0; cb < 360; cb += 30) {
var db = (cb + (_a.fase || 45)) * Math.PI / 180, eb = Wa + Math.cos(db) * (bb + ab / 2 * Math.abs(Math.cos(db))), fb = Xa + Math.sin(db) * (bb + Za * 0.8), gb = $a.caixaTexto(eb, fb, Ya, Za, { al: "C", meio: true });
if (!Va.livreQ(gb, 0.4)) continue;
var hb = eb - Wa, ib = fb - Xa, jb = Math.sqrt(hb * hb + ib * ib) || 1, kb = eb - Math.max(-ab / 2, Math.min(ab / 2, hb)) * 0, lb = fb;
void kb; void lb;
Va.texto(eb, fb, Ya, Za, { al: "C", meio: true, cor: _a.cor, attr: _a.attr });
var mb = eb - Math.max(-ab / 2, Math.min(ab / 2, -hb)) , nb = fb - (ib > 0 ? 1 : -1) * Za * 0.55;
Va.linha(Wa, Xa, mb, nb, "EST-ARM-CHAMADA"); void jb;
return true;
}
return false;
}
function ya(Va, Wa, Xa, Ya) {
var Za = Xa.area, _a = Va.E, $a = _a.T, ab = d(), bb = va(Va, Wa, Xa, Ya);
var cb = L(Wa, Ya);
ab.tituloVista(Va, Za.x + 4, Za.y + 2, "FÔRMA — " + cb + " (" + s(Ya) + ")", bb ? "ESC 1:" + bb.esc : "");
if (!bb) { G(Va, Za.x + 10, Za.y + 30, "Nível sem peças lançadas.", $a.titulo, { cor: u }); return { escala: "INDICADA" }; }
var db = bb.f;
Va.abreBloco("FORMA-" + m(Math.round(Ya * 10)), bb.esc, Za.x, Za.y + 14, Za.w, Za.h - 14);
ra(Va, Wa, Ya, db, {});
sa(Va, Wa, db, bb.ext, 14);
Wa.lajesTodas.filter(function (hb) { return Math.abs(hb.topo - Ya) < 0.02; }).forEach(function (hb) {
var ib = 0, jb = 0; hb.poli.forEach(function (mb) { ib += mb.x / hb.poli.length; jb += mb.z / hb.poli.length; }); var kb = db(ib, jb), lb = Wa.reprov.laje[hb.nome] || Wa.reprov["laje-sem-calculo"][hb.nome];
G(Va, kb[0], kb[1] - 0.8, hb.nome, $a.pilar, { al: "C", cor: lb ? u : null, attr: ' data-laje="' + ab.esc(hb.nome) + '"' });
G(Va, kb[0], kb[1] + $a.nota * 1.5, "h=" + Math.round(hb.h) + " " + (hb.tipo || "") + "  " + s(hb.topo), $a.nota, { al: "C" });
});
var eb = {}, fb = [];
Wa.pilaresTodos.filter(function (hb) { return Math.abs(hb.top - Ya) < 0.02 || Math.abs(hb.base - Ya) < 0.02; }).forEach(function (hb) {
var ib = Math.round(hb.cx * 100) + "," + Math.round(hb.cz * 100); if (!eb[ib]) { eb[ib] = []; fb.push(ib); } eb[ib].push(hb);
});
fb.forEach(function (hb) {
var ib = eb[hb].slice().sort(function (lb, mb) { return (Math.abs(mb.top - Ya) < 0.02 ? 1 : 0) - (Math.abs(lb.top - Ya) < 0.02 ? 1 : 0); }), jb = ib[0], kb = db(jb.cx, jb.cz);
ib.forEach(function (lb, mb) {
var nb = Math.abs(lb.top - Ya) < 0.02, ob = Wa.reprov.pilar[lb.nome], pb = lb.nome + " " + N(lb.b, lb.hh) + (nb ? " até " : " de ") + s(Ya);
xa(Va, kb[0], kb[1], pb, $a.pilar, { attr: ' data-rotulo-pilar="' + ab.esc(lb.nome) + '" data-lance="' + (nb ? "chega" : "nasce") + '"', cor: ob ? u : null, fase: 45 + 180 * mb });
});
});
Wa.vigasTodas.filter(function (hb) { return Math.abs(hb.y - Ya) < 0.02; }).forEach(function (hb) {
var ib = db(hb.A.x, hb.A.z), jb = db(hb.B.x, hb.B.z), kb = jb[0] - ib[0], lb = jb[1] - ib[1], mb = Math.sqrt(kb * kb + lb * lb) || 1, nb = Wa.reprov.viga[hb.nome];
var ob = Math.atan2(lb, kb) * 180 / Math.PI; if (ob > 90.01) ob -= 180; if (ob < -89.99) ob += 180;
var pb = ob * Math.PI / 180;
ma(Va, (ib[0] + jb[0]) / 2, (ib[1] + jb[1]) / 2, hb.nome + " " + N(hb.b, hb.h), $a.marca, ob, -Math.sin(pb), Math.cos(pb), { attr: ' data-rotulo-viga="' + ab.esc(hb.nome) + '"', cor: nb ? u : null, len: mb });
});
Va.fechaBloco();
var gb = Za.y + Za.h - 24;
Va.ret(Za.x + 6, gb, 5, 3.4, "EST-FORMA-CORTE"); Va.hachura(Za.x + 6, gb, 5, 3.4, 1.0, "EST-HACHURA"); G(Va, Za.x + 13, gb + 2.7, "pilar que MORRE neste nível (chega ao respaldo)", $a.nota);
Va.ret(Za.x + 6, gb + 6, 5, 3.4, "EST-FORMA-CORTE"); Va.linha(Za.x + 6, gb + 6, Za.x + 11, gb + 9.4, "EST-HACHURA"); Va.linha(Za.x + 11, gb + 6, Za.x + 6, gb + 9.4, "EST-HACHURA"); G(Va, Za.x + 13, gb + 8.7, "pilar que NASCE neste nível (parte do respaldo para cima)", $a.nota);
return { escala: "1:" + bb.esc };
}
function za(Va, Wa, Xa, Ya, Za) {
var _a = Xa.area, $a = Va.E, ab = $a.T, bb = d(), cb = va(Va, Wa, Xa, Ya), db = L(Wa, Ya), eb = Za === "neg";
bb.tituloVista(Va, _a.x + 4, _a.y + 2, "ARMAÇÃO DE LAJES — ARMADURA " + (eb ? "NEGATIVA" : "POSITIVA") + " — " + db + " (" + s(Ya) + ")", cb ? "ESC 1:" + cb.esc : "");
if (!cb) { G(Va, _a.x + 10, _a.y + 30, "Nível sem lajes.", ab.titulo, { cor: u }); return { escala: "INDICADA" }; }
var fb = cb.f, gb = 10 / cb.esc, hb = Wa.lajes.filter(function (kb) { return Math.abs(kb.topo - Ya) < 0.02; });
Va.abreBloco("LAJES-" + (eb ? "NEG" : "POS") + "-" + m(Math.round(Ya * 10)), cb.esc, _a.x, _a.y + 14, _a.w, _a.h - 14);
ra(Va, Wa, Ya, fb, { contexto: true });
sa(Va, Wa, fb, cb.ext, 14);
var ib = [];
hb.forEach(function (kb) {
var lb = la(kb); if (!lb) { Wa.avisos.push("Laje " + kb.nome + ": não retangular, armadura não desenhada."); return; }
kb.posicoes.filter(function (mb) { return (/negativ/.test(mb.tipo)) === eb; }).forEach(function (mb) { ib.push(oa(Va, Wa, kb, lb, mb, fb, cb.esc, gb)); });
});
hb.forEach(function (kb) {
var lb = 0, mb = 0; kb.lm.poli.forEach(function (pb) { lb += pb.x / 4; mb += pb.z / 4; }); var nb = fb(lb, mb), ob = kb.reprovada;
ma(Va, nb[0], nb[1], kb.nome + "  h=" + Math.round(kb.h), ab.pilar, 0, 0, -1, { cor: ob ? u : null, attr: ' data-laje="' + bb.esc(kb.nome) + '"' });
});
Va.fechaBloco();
var jb = _a.y + _a.h - 20;
G(Va, _a.x + 6, jb, "Uma barra representativa por faixa; a seta dupla marca a faixa (quantidade × espaçamento). Ganchos em " + (eb ? "mm ao lado da perna." : "traço curto nas pontas."), ab.nota);
return { escala: "1:" + cb.esc };
}
function Aa(Va, Wa, Xa) {
var Ya = Va.pac.projeto || {}, Za = Ya.fck || (Va.an.modelo && Va.an.modelo.fck) || "?", _a = Ya.caa || "?", $a = f(), ab = $a.normPadrao($a.padraoRA());
var bb = [];
if (Va.vigas[0]) bb.push("vigas " + r(Va.vigas[0].cob, 1) + " cm"); if (Va.pilares[0]) bb.push("pilares " + r(k(Va.pilares[0].entrada.cobrimento, y), 1) + " cm"); if (Va.lajes[0] && Va.lajes[0].r.entrada) bb.push("lajes " + r(Va.lajes[0].r.entrada.cobrimentoPos, 1) + " cm");
var cb = j(ab.notas_gerais_padrao).map(function (fb) { return String(fb).replace("{fck}", Za).replace("{caa}", _a).replace("{cobrimentos}", bb.join("; ")).replace(/;?\s*a\/c ≤ \{ac\};?/, ";"); });
cb.push("Cálculo de apoio — o engenheiro responsável confere e assina (ART). Sem a assinatura a prancha não vale para execução.");
cb.push("Cada posição vem do detalhamento do cálculo (C5): mesma bitola, quantidade e comprimento na tabela e no desenho. Comprimentos sem acréscimo de curva.");
var db = [];
if (Va.bloqueado) db.push({ t: "NÃO LIBERADO — " + Va.reprovadas.length + " peça(s) reprovada(s)/incompleta(s) no cálculo: " + Va.reprovadas.slice(0, 6).map(function (fb) { return fb.nome; }).join(", ") + (Va.reprovadas.length > 6 ? "…" : "") + ". Não executar.", cor: u });
var eb = []; if (db.length) eb.push({ titulo: "NÃO EMITIR PARA EXECUÇÃO", cor: u, itens: db });
eb.push({ titulo: "NOTAS", numerar: true, itens: cb }, { titulo: "NORMAS UTILIZADAS", itens: ["NBR 6118:2023 e Emenda 1:2026", "NBR 7480 (aço), NBR 6120:2019, NBR 6123:2023", "NBR 8403 e NBR 7191 (desenho técnico)"] });
void Wa; void Xa;
return eb;
}
function Ba(Va, Wa, Xa) {
var Ya = F(Va, null); d().colunaNotas(Ya, Wa, Xa);
var Za = Wa.carimbo.y; Ya.tb.forEach(function (_a) { _a.forEach(function ($a) { if ($a[1] < Za) Za = $a[1]; }); });
return Za;
}
function Ca(Va, Wa, Xa, Ya) {
var Za = Wa.coluna, _a = Za.x + 4, $a = Za.y + 4, ab = Va.E.T, bb = d();
var cb = Va.tabela(_a, $a, Xa.cols, Xa.linhas, {}), db = $a + cb.h + 5;
Va.texto(_a, db + ab.tabelaCab * 0.76, "RESUMO AÇO CA 50-60", ab.tabelaCab, { peso: 0.14 });
var eb = Va.tabela(_a, db + ab.tabelaCab * 1.5, Xa.resumoCols, Xa.resumoLinhas, {}), fb = db + ab.tabelaCab * 1.5 + eb.h + 3.6;
["50A", "60B"].forEach(function (gb) { if (Xa.pesoPor[gb] != null) { Va.texto(_a, fb + ab.tabela * 0.76, "Peso Total " + gb + " = " + Math.round(Xa.pesoPor[gb]) + " kg", ab.tabela); fb += ab.tabela * 1.6; } });
if (Xa.volM3 > 0) { Va.texto(_a, fb + ab.tabela * 0.76, "Volume de Concreto = " + r(Xa.volM3, 2) + " m3", ab.tabela); fb += ab.tabela * 1.6; }
void Ya; void bb;
fb += H(Va, _a, fb + 3.2, Za.w - 8, Xa.posicoes.map(function (gb) { return gb.phi; }));
return fb;
}
function Da(Va, Wa) {
var Xa = F(Va, null), Ya = Va.T, Za = Xa.tabela(0, 0, Wa.cols, Wa.linhas, {}), _a = Xa.tabela(0, 0, Wa.resumoCols, Wa.resumoLinhas, {});
return Za.h + 5 + Ya.tabelaCab * 1.5 + _a.h + 3.6 + Ya.tabela * 1.6 * (2 + 1) + 2 + H(Xa, 0, 0, e().geometria("A1", "paisagem", "RA").coluna.w - 8, Wa.posicoes.map(function ($a) { return $a.phi; }));
}
function Ea(Va) { return Va.map(function (Wa) { return { titulo: Wa.nome + " " + N(Wa.b, Wa.h), posicoes: Wa.posicoes, vol: Wa.b * Wa.h * Wa.L / 1e6, ref: Wa.nome }; }); }
function Fa(Va) { var Wa = []; Va.forEach(function (Xa) { Xa.lances.forEach(function (Ya, Za) { Wa.push({ titulo: Ya.nome + " Lance " + (Za + 1) + " (" + s(Ya.base) + " a " + s(Ya.top) + ")", posicoes: Ya.posicoes, vol: Ya.hx * Ya.hy * k(Ya.entrada.LCm, 0) / 1e6, ref: Ya.nome }); }); }); return Wa; }
function Ga(Va, Wa) {
var Xa = Wa.geometria("A1", "paisagem", "RA"), Ya = Xa.area, Za = false;
Va.niveis.forEach(function (_a) { var $a = pa(Va, _a); if ($a && (($a.x1 - $a.x0) * 10 + 70 > Ya.w || ($a.z1 - $a.z0) * 10 + 76 > Ya.h)) Za = true; });
return Za ? "A0" : "A1";
}
function Ha(Va, Wa) {
Wa = Wa || {};
var Xa = [], Ya = e(), Za = d(), _a = g();
if (!Za || !Ya || !Ya.carimboRA || !f() || !_a) return { ok: false, folhas: [], avisos: ["Os motores das pranchas (madpranchas/prancha/padraodet/concdetalhe) não carregaram."] };
if (!Va || !Va.an || !Va.an.modelo) return { ok: false, folhas: [], avisos: ["Sem o resultado do Calcular: as pranchas saem do cálculo."] };
var $a = J(Va, Wa), ab = C(Wa.padrao), bb = Ya.FORMATOS[Wa.formato] ? Wa.formato : Ga($a, Ya), cb = Ya.geometria(bb, "paisagem", "RA");
var db = l(Wa.codigo).trim() || "EST-CONC", eb = (l(Wa.revisao).trim() || "R00").toUpperCase(), fb = l(Wa.data).trim() || n();
$a.avisos.forEach(function (Eb) { Xa.push(Eb); });
var gb = Aa($a, Wa), hb = Ba(ab, cb, gb), ib = cb.coluna, jb = hb - 3 - (ib.y + 4), kb = cb.area, lb = [];
$a.niveis.forEach(function (Eb) { lb.push({ tipo: "forma", id: "forma-" + s(Eb), titulo: "FÔRMA — " + L($a, Eb) + " (" + s(Eb) + ")", nivel: Eb, desenhar: function (Fb) { return ya(Fb, $a, cb, Eb); }, elems: [], pecas: [] }); });
var mb = { w: kb.w - 4, h: kb.h - 20 };
var nb = $a.vigas.map(function (Eb) { var Fb = F(ab, null), Gb = ca(Fb, $a, Eb, 0, 0); return { v: Eb, w: Gb.w, h: Gb.h, el: Ea([Eb])[0] }; });
var ob = Y(nb, mb, 6, function (Eb) { return Eb.length <= z && Da(ab, X(Eb.map(function (Fb) { return Fb.el; }), Wa.perda)) <= jb; });
ob.forEach(function (Eb, Fb) {
lb.push({ tipo: "vigas", id: "vigas-" + m(Fb + 1), titulo: "ARMAÇÃO DE VIGAS (" + (Fb + 1) + "/" + ob.length + ")", elems: Eb.itens.map(function (Gb) { return Gb.it.el; }), pecas: Eb.itens.map(function (Gb) { return Gb.it.v.nome; }),
desenhar: function (Gb) { Za.tituloVista(Gb, kb.x + 4, kb.y + 2, "ARMAÇÃO DE VIGAS (" + (Fb + 1) + "/" + ob.length + ")", "ESC 1:" + x.viga + " · cortes 1:" + x.corte + " · estribo 1:" + x.estribo); Eb.itens.forEach(function (Hb) { ca(Gb, $a, Hb.it.v, kb.x + 2 + Hb.x, kb.y + 18 + Hb.y); }); return { escala: "1:" + x.viga }; } });
});
$a.niveis.forEach(function (Eb) {
var Fb = $a.lajes.filter(function (Gb) { return Math.abs(Gb.topo - Eb) < 0.02; }); if (!Fb.length) return;
["pos", "neg"].forEach(function (Gb) {
var Hb = function (Jb) { return (/negativ/.test(Jb.tipo)) === (Gb === "neg"); }, Ib = [];
Fb.forEach(function (Jb) { var Kb = Jb.posicoes.filter(Hb); if (Kb.length) Ib.push({ titulo: Jb.nome + " h=" + Math.round(Jb.h), posicoes: Kb, vol: Gb === "pos" ? Jb.r.entrada.lx * Jb.r.entrada.ly * Jb.r.entrada.h / 100 : 0, ref: Jb.nome }); });
if (!Ib.length) return;
lb.push({ tipo: Gb === "pos" ? "laje-positiva" : "laje-negativa", id: "laje-" + Gb + "-" + s(Eb), titulo: "ARMAÇÃO DE LAJES — " + (Gb === "pos" ? "POSITIVA" : "NEGATIVA") + " — " + L($a, Eb) + " (" + s(Eb) + ")", nivel: Eb, elems: Ib, pecas: Fb.map(function (Jb) { return Jb.nome; }), desenhar: function (Jb) { return za(Jb, $a, cb, Eb, Gb); } });
});
});
var pb = ha($a), qb = { w: kb.w - 4, h: kb.h - 20 };
var rb = pb.map(function (Eb) { var Fb = F(ab, null), Gb = ja(Fb, $a, Eb, 0, 0); return { g: Eb, w: Gb.w, h: Gb.h, el: Fa([Eb]) }; });
var sb = Y(rb, qb, 8, function (Eb) { var Fb = []; Eb.forEach(function (Gb) { Gb.el.forEach(function (Hb) { Fb.push(Hb); }); }); return Da(ab, X(Fb, Wa.perda)) <= jb; });
sb.forEach(function (Eb, Fb) {
var Gb = []; Eb.itens.forEach(function (Hb) { Hb.it.el.forEach(function (Ib) { Gb.push(Ib); }); });
lb.push({ tipo: "pilares", id: "pilares-" + m(Fb + 1), titulo: "ARMAÇÃO DE PILARES (" + (Fb + 1) + "/" + sb.length + ")", elems: Gb, pecas: Eb.itens.map(function (Hb) { return Hb.it.g.nome; }),
desenhar: function (Hb) { Za.tituloVista(Hb, kb.x + 4, kb.y + 2, "ARMAÇÃO DE PILARES (" + (Fb + 1) + "/" + sb.length + ")", "ESC 1:" + x.pilar + " · seção 1:" + x.pilarSecao); Eb.itens.forEach(function (Ib) { ja(Hb, $a, Ib.it.g, kb.x + 2 + Ib.x, kb.y + 18 + Ib.y); }); return { escala: "1:" + x.pilar }; } });
});
var tb = Wa.empresa, ub = tb && typeof tb === "object" ? tb : null, vb = eb.replace(/^R/i, "") || "00", wb = $a.bloqueado;
var xb = Ya.normalizar({ id: "concpranchas", nome: "Superestrutura de concreto - projeto executivo", formato: bb, orientacao: "paisagem", origem: "concreto",
carimbo: { modelo: "RA", empresa: ub ? "" : l(tb), responsavel: wb ? "" : l(Wa.responsavel), registro: wb ? "" : l(Wa.registro), titulo: wb ? "" : l(Wa.tituloProfissional), obra: l(Wa.obra), proprietario: l(Wa.proprietario),
contratante: l(Wa.contratante), local: l(Wa.local), codigo: db, data: fb, revisoes: [[vb, l(Wa.descricaoRevisao) || (wb ? "EMISSÃO NÃO LIBERADA - CÁLCULO COM PEÇAS REPROVADAS" : "EMISSÃO INICIAL - PROJETO EXECUTIVO"), fb]] },
folhas: lb.map(function (Eb, Fb) { return { id: Eb.id, n: Fb + 1, conteudo: Eb.titulo, escala: "INDICADA", numero: db + " " + eb }; }) });
var yb = lb.map(function (Eb, Fb) {
var Gb = F(ab, Wa.depurar ? [] : null), Hb = Eb.desenhar(Gb) || {}, Ib = cb.papel.w, Jb = cb.papel.h, Kb = cb.moldura, Lb = F(ab, null), Mb = xb.folhas[Fb];
Lb.ret(Kb.x, Kb.y, Kb.w, Kb.h, "MAD-MOLDURA");
if (!Za.colunaNotas(Lb, cb, gb) && Fb === 0) Xa.push("As notas não cabem na coluna com a letra mínima do padrão: conferir.");
var Nb = Eb.elems.length ? X(Eb.elems, Wa.perda) : null;
if (Nb) {
var Ob = Ca(Lb, cb, Nb, hb);
if (Ob > hb - 1) Xa.push("Folha " + Eb.id + ": a tabela de aço encosta nas notas da coluna.");
}
if (wb) Lb.texto(ib.x + 4, cb.carimbo.y - 3.4, "SEM ASSINATURA — NÃO LIBERADO", ab.T.tabelaCab, { cor: u, peso: 0.2 });
var Pb = m(Fb + 1) + "/" + m(lb.length);
Za.carimbo(Lb, xb, Mb, cb, ub, Wa.logo || null, Pb);
var Qb = db + "-E" + m(Fb + 1);
var Rb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + Za.n(Ib) + 'mm" height="' + Za.n(Jb) + 'mm" viewBox="0 0 ' + Za.n(Ib) + " " + Za.n(Jb) + '" font-family="' + Za.FONTE + '" data-folha="' + Eb.id + '" data-numero="' + Za.esc(Qb) + '">' +
"<title>" + Za.esc(Qb + " - " + Eb.titulo + " - " + eb) + "</title>" + '<rect x="0" y="0" width="' + Za.n(Ib) + '" height="' + Za.n(Jb) + '" fill="#fff"/>' + '<g data-corpo="1">' + Gb.svg() + '</g><g data-folha-moldura="1">' + Lb.svg() + "</g>" +
'<text x="' + Za.n(Ib / 2) + '" y="7.4" font-size="' + (wb ? "4.4" : "3") + '" text-anchor="middle" fill="' + (wb ? u : "#c00000") + '" data-faixa="1" data-cam="EST-PEND">' + Za.esc(wb ? "NÃO LIBERADO — " + $a.reprovadas.length + " peça" + ($a.reprovadas.length > 1 ? "s" : "") + " reprovada" + ($a.reprovadas.length > 1 ? "s" : "") + "/incompleta" + ($a.reprovadas.length > 1 ? "s" : "") + " no cálculo — " + w : w) + "</text></svg>";
var Sb = { id: Eb.id, tipo: Eb.tipo, numero: Qb, titulo: Eb.titulo, formato: bb, escala: Hb.escala || "INDICADA", svg: Rb, pecas: Eb.pecas, elementos: Eb.elems.map(function (Tb) { return Tb.titulo; }), rotuloCarimbo: Pb };
if (Nb) { Sb.tabela = { cols: Nb.cols, linhas: Nb.linhas }; Sb.resumo = { linhas: Nb.resumoLinhas, pesoPor: Nb.pesoPor, totalKg: Nb.totalKg, totalKgComPerda: Nb.totalKgComPerda, volM3: Nb.volM3 }; Sb.posicoes = Nb.posicoes; Sb.tabelaAco = Nb.tabelaAco; }
if (Wa.depurar) { Sb.caixasTexto = Gb.caixas; Sb.segmentos = Gb.sg; }
return Sb;
});
yb.forEach(function (Eb) { if (/NaN|undefined/.test(Eb.svg)) Xa.push("Folha " + Eb.numero + ": há valor inválido (NaN/undefined) no desenho."); });
var zb = []; yb.forEach(function (Eb) { j(Eb.posicoes).forEach(function (Fb) { zb.push(Fb); }); });
var Ab = _a.tabelaAco(zb, { perda: Wa.perda }), Bb = $a.det.tabela, Cb = {}, Db = [];
zb.forEach(function (Eb) { Cb[Eb.elemento + "|" + (Eb.idOrig || Eb.id)] = 1; }); j($a.det.posicoes).forEach(function (Eb) { if (!Cb[Eb.elemento + "|" + Eb.id]) Db.push(Eb.elemento + " " + Eb.id); });
if (Db.length) Xa.push("Posições do detalhamento que não saíram em prancha: " + Db.slice(0, 8).join(", ") + (Db.length > 8 ? "…" : ""));
if (Bb && Math.abs(Ab.totalKg - Bb.totalKg) > 0.01) Xa.push("O aço das pranchas (" + r(Ab.totalKg, 2) + " kg) não fecha com o do detalhamento C5 (" + r(Bb.totalKg, 2) + " kg).");
$a.avisos.concat(j($a.det.avisos).slice(0, 0)).forEach(function () { });
return { ok: true, folhas: yb, avisos: Xa, bloqueado: wb, reprovadas: $a.reprovadas, resumo: { totalKg: Ab.totalKg, totalKgComPerda: Ab.totalKgComPerda, porAco: Ab.porAco, resumo: Ab.resumo, perda: Ab.perda, c5Kg: Bb ? Bb.totalKg : null, faltando: Db }, tabela: Ab, posicoes: zb, codigo: db, revisao: eb, formato: bb, nomeBase: "pranchas-estrutura-concreto" + (wb ? "-NAO-LIBERADO" : "") };
}
function Ia(Va, Wa) {
var Xa = l(Wa), Ya = null;
Va.vigas.forEach(function (Za) { if (!Ya && (Za.id === Xa || Za.nome === Xa)) Ya = { tipo: "viga", v: Za }; });
Va.pilares.forEach(function (Za) { if (!Ya && (Za.id === Xa || Za.nome === Xa)) Ya = { tipo: "pilar", p: Za }; });
Va.lajes.forEach(function (Za) { if (!Ya && (Za.id === Xa || Za.nome === Xa)) Ya = { tipo: "laje", l: Za }; });
return Ya;
}
function Ja(Va, Wa, Xa) {
Xa = Xa || {};
var Ya = d(); if (!Ya || !Va || !Va.an || !Va.an.modelo) return { ok: false, motivo: "Sem o resultado do Calcular." };
var Za = J(Va, Xa), _a = C(Xa.padrao), $a = Ia(Za, Wa); if (!$a) return { ok: false, motivo: "Peça sem detalhamento no último cálculo: " + l(Wa) };
var ab = F(_a, Xa.depurar ? [] : null), bb, cb, db, eb = false, fb = 6;
if ($a.tipo === "viga") { cb = ca(ab, Za, $a.v, fb, fb); bb = Ea([$a.v])[0]; db = "Viga " + $a.v.nome + " " + N($a.v.b, $a.v.h); eb = $a.v.reprovada; }
else if ($a.tipo === "pilar") {
var gb = ha(Za).filter(function (Cb) { return Cb.lances.some(function (Db) { return Db === $a.p; }); })[0]; cb = ja(ab, Za, gb, fb, fb);
bb = { titulo: gb.nome, posicoes: [].concat.apply([], gb.lances.map(function (Cb) { return Cb.posicoes; })), vol: 0 }; db = "Pilar " + gb.nome; eb = gb.lances.some(function (Cb) { return Cb.reprovada; });
} else {
var hb = $a.l, ib = la(hb); if (!ib) return { ok: false, motivo: "Laje " + hb.nome + " não retangular: sem desenho de armação." };
var jb = hb.lm.poli.map(function (Cb) { return Cb.x; }), kb = hb.lm.poli.map(function (Cb) { return Cb.z; }), lb = 50, mb = 1000 / lb, nb = Math.min.apply(null, jb), ob = Math.min.apply(null, kb), pb = (Math.max.apply(null, jb) - nb) * mb, qb = (Math.max.apply(null, kb) - ob) * mb;
var rb = 62, sb = function (Cb, Db) { return [fb + rb + (Cb - nb) * mb, fb + rb + (Db - ob) * mb]; };
Ya = d(); ab.abreBloco(hb.nome + "-ARM", lb, fb, fb, pb + 2 * rb, qb + 2 * rb);
ab.poli(hb.lm.poli.map(function (Cb) { return sb(Cb.x, Cb.z); }), "EST-FORMA-VISTA", true);
hb.posicoes.forEach(function (Cb) { oa(ab, Za, hb, ib, Cb, sb, lb, 10 / lb); });
var tb = sb((nb + Math.max.apply(null, jb)) / 2, (ob + Math.max.apply(null, kb)) / 2); ma(ab, tb[0], tb[1], hb.nome + "  h=" + Math.round(hb.h), _a.T.pilar, 0, 0, -1, {});
ab.fechaBloco();
cb = { w: pb + 2 * rb, h: qb + 2 * rb }; bb = Ka(hb); db = "Laje " + hb.nome + " h=" + Math.round(hb.h); eb = hb.reprovada;
}
var ub = X([bb], Xa.perda), vb = fb + cb.h + 8, wb = ab.tabela(fb, vb, ub.cols, ub.linhas, {}), xb = wb.w, yb = wb.h;
ab.texto(fb, fb + cb.h + 4.5, db + " — tabela de aço", _a.T.tabelaCab, { peso: 0.14 });
var zb = Math.max(cb.w, xb) + 2 * fb, Ab = vb + yb + fb;
if (eb) ab.texto(fb, 3.4, "PEÇA NÃO LIBERADA — reprovada ou incompleta no cálculo", _a.T.nota, { cor: u });
var Bb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + Ya.n(zb) + 'mm" height="' + Ya.n(Ab) + 'mm" viewBox="0 0 ' + Ya.n(zb) + " " + Ya.n(Ab) + '" font-family="' + Ya.FONTE + '" data-peca="' + Ya.esc(db) + '"><rect x="0" y="0" width="' + Ya.n(zb) + '" height="' + Ya.n(Ab) + '" fill="#fff"/><g data-corpo="1">' + ab.svg() + "</g></svg>";
return { ok: true, svg: Bb, titulo: db, tipo: $a.tipo, naoLiberado: eb, tabela: { cols: ub.cols, linhas: ub.linhas }, posicoes: ub.posicoes, pesoKg: ub.totalKg, resumo: { linhas: ub.resumoLinhas, pesoPor: ub.pesoPor }, w: zb, h: Ab, caixasTexto: Xa.depurar ? ab.caixas : null };
}
function Ka(Va) { return { titulo: Va.nome + " h=" + Math.round(Va.h), posicoes: Va.posicoes, vol: Va.r.entrada.lx * Va.r.entrada.ly * Va.r.entrada.h / 100, ref: Va.nome }; }
function La(Va, Wa) {
var Xa = J(Va, Wa || {}), Ya = [];
Xa.vigas.forEach(function (Za) { Ya.push({ tipo: "viga", id: Za.id, nome: Za.nome }); }); Xa.pilares.forEach(function (Za) { Ya.push({ tipo: "pilar", id: Za.id, nome: Za.nome }); }); Xa.lajes.forEach(function (Za) { Ya.push({ tipo: "laje", id: Za.id, nome: Za.nome }); });
return Ya;
}
function Ma(Va) {
var Wa = b("SvgPdf", "./svgpdf.js"); if (!Va || !Va.ok || !Wa) return null;
return Wa.pdf(Va.folhas.map(function (Xa) { return Xa.svg; }), { titulo: "Pranchas da estrutura de concreto" });
}
var Na = null;
function Oa() {
if (Na) return Na;
var Va = b("BimCad", "./bimcad.js"), Wa = Va && Va.PERFIS && Va.PERFIS.geral; if (!Wa) return null;
Na = { id: "estrutural-concreto", ctbNome: "RA_Estrutural.ctb", dxfNome: "ESTRUTURA_CONCRETO.dxf", titulo: "PRANCHAS DA ESTRUTURA DE CONCRETO",
descricao: "RA Engenharia - estrutura de concreto (padrao de detalhamento v2.0, TQS): cor ACI = pena. Preto ACI 1-6/8/9 pela espessura, ACI 30 = 0,60 mm (barra desdobrada), 7 = texto; vermelho = pendencia (NAO LIBERADO).",
paleta: Wa.paleta, cheios: Wa.cheios, cinzas: Wa.cinzas, neutros: Wa.neutros, pretasExtra: [{ aci: 30, lw: 60 }] };
return Na;
}
function Pa(Va, Wa) {
Wa = Wa || {}; var Xa = i(), Ya = Oa(); if (!Xa || !Ya || !Va || !Va.ok || !j(Va.folhas).length) return null;
var Za = Xa.paraCad({ ok: true, folhas: Va.folhas }, { perfil: Ya, dxfNome: Wa.dxfNome, dwgNome: Wa.dwgNome, ctbNome: Wa.ctbNome, hachuraGeometria: Wa.hachuraGeometria });
if (!Za) return null;
Za.leiame = Xa.leiame(Za); Za.bloqueado = !!Va.bloqueado;
return Za;
}
function Qa(Va) { var Wa = b("BimBcf", "./bimbcf.js"); if (!Va || !Wa || !Wa.zipEscrever) return null; var Xa = {}; Xa[Va.dxfNome] = Va.dxf; Xa[Va.ctbNome] = Va.ctb; Xa["LEIA-ME.txt"] = Va.leiame; return Wa.zipEscrever(Xa); }
function Ra(Va, Wa, Xa) {
Xa = Xa || {};
if (!Wa || !Wa.ok || !Va) return null;
var Ya = g(), Za = !!Wa.bloqueado, _a = new Va.Workbook(), $a = "FF12314F", ab = "FFF1F6FB", bb = "FFFFFFFF", cb = Wa.resumo.perda != null ? Wa.resumo.perda : 0.1;
_a.creator = "OrçaPRO — pranchas da estrutura de concreto (C8)"; _a.created = new Date(); _a.bloqueado = Za; _a.nomeArquivo = "tabela-aco-pranchas" + (Za ? "-NAO-LIBERADO" : "") + ".xlsx";
var db = (Za ? "NÃO LIBERADO — " + Wa.reprovadas.length + " peça(s) reprovada(s)/incompleta(s) — " : "") + "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
function eb(mb, nb, ob) {
mb.getCell(1, 1).value = ob; mb.getCell(1, 1).font = { bold: true, size: 13, color: { argb: $a } };
mb.getCell(2, 1).value = db; mb.getCell(2, 1).font = { italic: true, size: 9, color: { argb: "FFB26A00" } };
nb.forEach(function (pb, qb) { var rb = mb.getCell(4, qb + 1); rb.value = pb.h; rb.font = { bold: true, color: { argb: bb } }; rb.fill = { type: "pattern", pattern: "solid", fgColor: { argb: $a } }; rb.alignment = { vertical: "middle", horizontal: pb.num ? "right" : "left", wrapText: true }; mb.getColumn(qb + 1).width = pb.w; });
mb.views = [{ state: "frozen", ySplit: 4 }];
if (Za) { mb.headerFooter = { oddHeader: '&C&"Arial,Bold"&20&KA3352B NÃO LIBERADO', evenHeader: '&C&"Arial,Bold"&20&KA3352B NÃO LIBERADO' }; mb.getCell(3, 1).value = "NÃO LIBERADO"; mb.getCell(3, 1).font = { bold: true, color: { argb: "FFA3352B" } }; }
}
function fb(mb, nb, ob, pb) { ob.forEach(function (qb, rb) { var sb = mb.getCell(nb, rb + 1); sb.value = pb[rb]; if (qb.fmt) sb.numFmt = qb.fmt; if (nb % 2 === 0) sb.fill = { type: "pattern", pattern: "solid", fgColor: { argb: ab } }; }); }
var gb = _a.addWorksheet("Resumo"), hb = [{ h: "Aço", w: 10 }, { h: "φ (mm)", w: 10, num: true }, { h: "Massa linear (kg/m)", w: 18, num: true, fmt: "0.000" }, { h: "Comprimento (m)", w: 16, num: true, fmt: "#,##0.00" }, { h: "Massa (kg)", w: 14, num: true, fmt: "#,##0.00" }, { h: "Massa com perda (kg)", w: 20, num: true, fmt: "#,##0.00" }];
eb(gb, hb, "Pranchas da estrutura — resumo do aço por bitola (soma de todas as pranchas)");
Wa.resumo.resumo.forEach(function (mb, nb) { var ob = 5 + nb; fb(gb, ob, hb, [mb.aco, mb.phi, mb.massaLinear, mb.comprimentoM, { formula: "D" + ob + "*C" + ob, result: mb.comprimentoM * mb.massaLinear }, { formula: "E" + ob + "*(1+" + cb + ")", result: mb.comprimentoM * mb.massaLinear * (1 + cb) }]); });
var ib = 4 + Wa.resumo.resumo.length; gb.getCell(ib + 1, 1).value = "TOTAL"; gb.getCell(ib + 1, 1).font = { bold: true };
gb.getCell(ib + 1, 5).value = { formula: "SUM(E5:E" + ib + ")", result: Wa.resumo.totalKg }; gb.getCell(ib + 1, 6).value = { formula: "SUM(F5:F" + ib + ")", result: Wa.resumo.totalKgComPerda }; gb.getCell(ib + 1, 5).numFmt = gb.getCell(ib + 1, 6).numFmt = "#,##0.00";
gb.getCell(ib + 3, 1).value = "O desenho traz o peso SEM perda (Padrão RA v2.0 / TQS); a perda de " + Math.round(cb * 100) + " % fica aqui e no orçamento."; gb.getCell(ib + 3, 1).font = { italic: true };
var jb = _a.addWorksheet("Por prancha"), kb = [{ h: "Prancha", w: 16 }, { h: "Título", w: 70 }, { h: "Elementos", w: 60 }, { h: "Posições", w: 10, num: true }, { h: "Massa (kg)", w: 14, num: true, fmt: "#,##0.00" }];
eb(jb, kb, "Aço por prancha"); var lb = 5;
Wa.folhas.forEach(function (mb) { if (!mb.tabelaAco) return; fb(jb, lb, kb, [mb.numero, mb.titulo, j(mb.pecas).join(", "), j(mb.posicoes).length, mb.tabelaAco.totalKg]); lb++; });
jb.getCell(lb, 1).value = "TOTAL"; jb.getCell(lb, 1).font = { bold: true }; jb.getCell(lb, 5).value = { formula: "SUM(E5:E" + (lb - 1) + ")", result: Wa.resumo.totalKg }; jb.getCell(lb, 5).numFmt = "#,##0.00";
Wa.folhas.forEach(function (mb, nb) {
if (!mb.tabelaAco) return;
var ob = _a.addWorksheet(("P" + m(nb + 1) + " " + mb.tipo).slice(0, 31)), pb = [{ h: "Elemento", w: 24 }, { h: "Pos", w: 7 }, { h: "Descrição", w: 44 }, { h: "Aço", w: 8 }, { h: "φ (mm)", w: 8, num: true }, { h: "Quant.", w: 8, num: true }, { h: "C unit. (cm)", w: 12, num: true, fmt: "#,##0" }, { h: "C total (m)", w: 12, num: true, fmt: "#,##0.00" }, { h: "Massa (kg)", w: 12, num: true, fmt: "#,##0.00" }];
eb(ob, pb, mb.numero + " — " + mb.titulo);
mb.tabelaAco.linhas.forEach(function (rb, sb) { var tb = 5 + sb; fb(ob, tb, pb, [rb.elemento, rb.id, rb.nome, rb.aco, rb.phi, rb.qtd, rb.comprimentoCm, { formula: "F" + tb + "*G" + tb + "/100", result: rb.totalM }, { formula: "H" + tb + "*" + (0.006165 * rb.phi * rb.phi), result: rb.kg }]); });
var qb = 4 + mb.tabelaAco.linhas.length; ob.getCell(qb + 1, 1).value = "TOTAL"; ob.getCell(qb + 1, 1).font = { bold: true }; ob.getCell(qb + 1, 9).value = { formula: "SUM(I5:I" + qb + ")", result: mb.tabelaAco.totalKg }; ob.getCell(qb + 1, 9).numFmt = "#,##0.00"; ob.getCell(qb + 1, 9).font = { bold: true };
});
void Ya; void Xa;
return _a;
}
function Sa(Va) {
var Wa = c(), Xa = [];
j(Va && Va.folhas).forEach(function (Ya) { if (!Ya.caixasTexto) return; Wa.sobreposicoes(Ya.caixasTexto, 0.15).forEach(function (Za) { Xa.push({ folha: Ya.numero, a: Za[0], b: Za[1] }); }); });
return Xa;
}
function Ta(Va) { var Wa = h(); return Wa && Wa.pacoteDe ? Wa.pacoteDe(Va) : null; }
var Ua = { VERSAO: 1, ESC: x, FAIXA: w, gerar: Ha, pecaSvg: Ja, pecasDisponiveis: La, pdf: Ma, paraCad: Pa, zip: Qa, xlsx: Ra, conferirSobreposicao: Sa, pacoteDe: Ta, perfil: Oa,
_i: { modelo: J, estilo: C, novoD: F, tabelaDe: X, barraTxt: P, estriboTxt: Q, barraEspTxt: R, rotuloGenerico: T, lajeGeom: la, barraLaje: oa, colocarTexto: ma, gruposDePilares: ha, blocoViga: ca, distribuir: Y, larguraRotulo: ba, legendaBitolas: H, fmtG: q, nomeNivel: L } };
a.ConcPranchas = Ua;
if (typeof module !== "undefined" && module.exports) module.exports = Ua;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
