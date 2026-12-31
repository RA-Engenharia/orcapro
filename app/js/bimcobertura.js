/*RA:0f51119e6ca9e0176439e449bc12c2cb:67e85777edbab01beb622590d75175a5*/
(function (a) {
"use strict";
function b(Fb, Gb) {
if (a[Fb]) return a[Fb];
if (typeof require === "function") { try { return require(Gb); } catch (Hb) {} }
return null;
}
function c(Fb, Gb) { if (Fb == null || Fb === "") return Gb; var Hb = Number(Fb); return isFinite(Hb) ? Hb : Gb; }
function d(Fb) { return typeof Fb === "number" && isFinite(Fb); }
function e(Fb) { return Array.isArray(Fb) ? Fb : []; }
function f(Fb) { return Fb == null ? "" : String(Fb); }
function g(Fb) { return Math.round(Fb * 10000) / 10000; }
function h(Fb) { return Math.round(Fb * 1e6) / 1e6; }
function i(Fb) { return Fb == null ? Fb : JSON.parse(JSON.stringify(Fb)); }
function j(Fb, Gb) { return !!Fb && Object.prototype.hasOwnProperty.call(Fb, Gb); }
function k(Fb) { return !!Fb && typeof Fb === "object" && !Array.isArray(Fb); }
function l(Fb) { return (typeof Fb === "string" && Fb.length > 0 && Fb.length <= 120) || d(Fb); }
function m(Fb, Gb) { return (Math.round(Fb * Math.pow(10, Gb == null ? 2 : Gb)) / Math.pow(10, Gb == null ? 2 : Gb)).toFixed(Gb == null ? 2 : Gb).replace(".", ","); }
function n() { return b("BimTelhado", "./bimtelhado.js"); }
var o = {
base: "SINAPI 06/2026 (MG)",
telhaFibroAte10: { cod: "94210", un: "M2", desc: "TELHAMENTO COM TELHA ONDULADA DE FIBROCIMENTO E = 6 MM, COM RECOBRIMENTO LATERAL DE 1 1/4 DE ONDA PARA TELHADO COM INCLINAÇÃO MÁXIMA DE 10°" },
telhaFibroAcima10: { cod: "94207", un: "M2", desc: "TELHAMENTO COM TELHA ONDULADA DE FIBROCIMENTO E = 6 MM, COM RECOBRIMENTO LATERAL DE 1/4 DE ONDA PARA TELHADO COM INCLINAÇÃO MAIOR QUE 10°" },
telhaSanduiche: { cod: "94216", un: "M2", aprox: true, desc: "TELHAMENTO COM TELHA METÁLICA TERMOACÚSTICA E = 30 MM, COM ATÉ 2 ÁGUAS, INCLUSO IÇAMENTO", obs: "composição de telha termoacústica 30 mm: o acréscimo da face inferior efeito madeira fica à parte" },
cumeeiraFibro: { cod: "94223", un: "M", desc: "CUMEEIRA PARA TELHA DE FIBROCIMENTO ONDULADA E = 6 MM, INCLUSO ACESSÓRIOS DE FIXAÇÃO E IÇAMENTO" },
tramaAcoTercas: { cod: "104314", un: "KG", desc: "TRAMA DE AÇO COMPOSTA POR TERÇAS PARA TELHADOS DE ATÉ 2 ÁGUAS PARA TELHA ONDULADA DE FIBROCIMENTO, METÁLICA, PLÁSTICA OU TERMOACÚSTICA, INCLUSO TRANSPORTE VERTICAL (EM KG). EXCLUSIVE PINTURA" },
tramaMadeiraTercas: { cod: "92543", un: "M2", desc: "TRAMA DE MADEIRA COMPOSTA POR TERÇAS PARA TELHADOS DE ATÉ 2 ÁGUAS PARA TELHA ONDULADA DE FIBROCIMENTO, METÁLICA, PLÁSTICA OU TERMOACÚSTICA, INCLUSO TRANSPORTE VERTICAL" },
pontaletesMadeira: { cod: "100382", un: "M2", desc: "FABRICAÇÃO E INSTALAÇÃO DE PONTALETES DE MADEIRA NÃO APARELHADA PARA TELHADOS COM ATÉ 2 ÁGUAS E COM TELHA ONDULADA DE FIBROCIMENTO, ALUMÍNIO OU PLÁSTICA EM EDIFÍCIO RESIDENCIAL TÉRREO/SOBRADO, INCLUSO TRANSPORTE VERTICAL" },
chapim33: { cod: "101979", un: "M", desc: "CHAPIM (RUFO CAPA) EM AÇO GALVANIZADO, CORTE 33" },
rufo25: { cod: "94231", un: "M", desc: "RUFO EM CHAPA DE AÇO GALVANIZADO NÚMERO 24, CORTE DE 25 CM, INCLUSO TRANSPORTE VERTICAL" },
rufo33: { cod: "100327", un: "M", desc: "RUFO EXTERNO/INTERNO EM CHAPA DE AÇO GALVANIZADO NÚMERO 26, CORTE DE 33 CM, INCLUSO IÇAMENTO" },
calha33: { cod: "94227", un: "M", desc: "CALHA EM CHAPA DE AÇO GALVANIZADO NÚMERO 24, DESENVOLVIMENTO DE 33 CM, INCLUSO TRANSPORTE VERTICAL" },
calha50: { cod: "94228", un: "M", desc: "CALHA EM CHAPA DE AÇO GALVANIZADO NÚMERO 24, DESENVOLVIMENTO DE 50 CM, INCLUSO TRANSPORTE VERTICAL" },
calha100: { cod: "94229", un: "M", desc: "CALHA EM CHAPA DE AÇO GALVANIZADO NÚMERO 24, DESENVOLVIMENTO DE 100 CM, INCLUSO TRANSPORTE VERTICAL" },
calhaPvc125: { cod: "100434", un: "M", desc: "CALHA DE BEIRAL, SEMICIRCULAR DE PVC, DIAMETRO 125 MM, INCLUINDO CABECEIRAS, EMENDAS, BOCAIS, SUPORTES E VEDAÇÕES, EXCLUINDO CONDUTORES, INCLUSO TRANSPORTE VERTICAL" }
};
var p = [{ corte: 0.33, ref: "chapim33" }];
var q = [{ corte: 0.25, ref: "rufo25" }, { corte: 0.33, ref: "rufo33" }];
var r = [{ dev: 0.33, ref: "calha33" }, { dev: 0.50, ref: "calha50" }, { dev: 1.00, ref: "calha100" }];
function s(Fb) { var Gb = o[Fb]; return Gb ? { codigo: Gb.cod, un: Gb.un, descricao: Gb.desc, base: o.base, aproximado: !!Gb.aprox, obs: Gb.obs || null } : null; }
function t(Fb, Gb, Hb) {
for (var Ib = 0; Ib < Fb.length; Ib++) if (Fb[Ib][Hb] >= Gb - 1e-9) return Fb[Ib];
return null;
}
var u = { esp: [0.05, 1], altura: [0, 5], topo: [-100, 10000], aba: [0, 0.3], folga: [0, 0.5], calhaLarg: [0.05, 1.5], calhaAlt: [0.03, 0.6], decl: [0, 10], lamina: [10, 500], dn: [40, 400], vertices: 200 };
var v = { espessura: 0.15, altura: 0.30, aba: 0.04, folga: 0.02, calhaLargura: 0.30, calhaAltura: 0.12, declividadePct: 0.5, dn: 100, corteContraRufo: 0.25 };
function w(Fb, Gb) { var Hb = Fb.x - Gb.x, Ib = Fb.z - Gb.z; return Math.sqrt(Hb * Hb + Ib * Ib); }
function x(Fb) { return d(Fb && Fb.len) ? Fb.len : w(Fb.a, Fb.b); }
function y(Fb) { var Gb = 0; for (var Hb = 0, Ib = Fb.length; Hb < Ib; Hb++) { var Jb = Fb[Hb], Kb = Fb[(Hb + 1) % Ib]; Gb += Jb.x * Kb.z - Kb.x * Jb.z; } return Math.abs(Gb) / 2; }
function z(Fb) { return { x: h(Fb[0]), z: h(Fb[1]) }; }
function A(Fb) {
var Gb = e(Fb.arestasCalc).map(function (Ib) { return [Ib.parede.a.x, Ib.parede.a.z]; }), Hb = {};
e(Fb.arestasCalc).forEach(function (Ib, Jb) { Hb[Ib.orig] = Jb; });
return { P: Gb, porOrig: Hb };
}
function B(Fb, Gb, Hb) {
var Ib = A(Fb), Jb = Ib.P.length, Kb = [];
for (var Lb = 0; Lb < Jb; Lb++) Kb.push(false);
if (!e(Gb).length) { for (var Mb = 0; Mb < Jb; Mb++) Kb[Mb] = true; return { sel: Kb, C: Ib }; }
e(Gb).forEach(function (Nb) {
var Ob = Ib.porOrig[Number(Nb)];
if (Ob == null) { Hb.push("A aresta " + (Number(Nb) + 1) + " não existe no telhado."); return; }
Kb[Ob] = true;
});
return { sel: Kb, C: Ib };
}
function C(Fb, Gb, Hb, Ib) {
var Jb = n(); if (!Jb || !Jb.deslocar) return null;
var Kb = Fb.length, Lb = [], Mb = [];
for (var Nb = 0; Nb < Kb; Nb++) { Lb.push(Gb[Nb] ? Hb[Nb] : 0); Mb.push(Gb[Nb] ? Ib[Nb] : 0); }
var Ob = Hb.every(function (Wb, Xb) { return !Gb[Xb] || Math.abs(Wb) < 1e-12; }) ? Fb.map(function (Wb) { return [Wb[0], Wb[1]]; }) : Jb.deslocar(Fb, Lb);
var Pb = Jb.deslocar(Fb, Mb);
if (!Ob || !Pb) return null;
var Qb = [];
for (var Rb = 0; Rb < Kb; Rb++) {
if (!Gb[Rb]) continue;
var Sb = Ob[Rb], Tb = Ob[(Rb + 1) % Kb], Ub = Pb[(Rb + 1) % Kb], Vb = Pb[Rb];
Qb.push({ k: Rb, a: z(Sb), b: z(Tb), quad: [z(Sb), z(Tb), z(Ub), z(Vb)] });
}
return Qb;
}
var D = 0.05;
var E = 0.02;
var F = 0.5;
function G(Fb, Gb) {
var Hb = Gb[0] - Fb[0], Ib = Gb[1] - Fb[1], Jb = Math.sqrt(Hb * Hb + Ib * Ib);
if (!(Jb > 1e-9)) return null;
return { ex: Hb / Jb, ez: Ib / Jb, nx: Ib / Jb, nz: -Hb / Jb, L: Jb };
}
function H(Fb, Gb, Hb, Ib) {
var Jb = G(Gb, Hb), Kb = [];
if (!Jb) return Kb;
e(Fb).forEach(function (Lb) {
if (!Lb || Lb.tipo !== "parede") return;
var Mb = c(Lb.rotY, 0), Nb = Math.cos(Mb), Ob = -Math.sin(Mb), Pb = c(Lb.comprimento, 0), Qb = c(Lb.espessura, 0), Rb = c(Lb.cx, NaN), Sb = c(Lb.cz, NaN);
if (!(Pb > 0 && Qb > 0 && isFinite(Rb) && isFinite(Sb))) return;
if (Math.abs(Jb.ex * Ob - Jb.ez * Nb) > 0.05) return;
var Tb = (Rb - Gb[0]) * Jb.nx + (Sb - Gb[1]) * Jb.nz;
if (Math.abs(Tb) > Qb / 2 + 0.25 + c(Ib, 0)) return;
var Ub = (Rb - Nb * Pb / 2 - Gb[0]) * Jb.ex + (Sb - Ob * Pb / 2 - Gb[1]) * Jb.ez, Vb = (Rb + Nb * Pb / 2 - Gb[0]) * Jb.ex + (Sb + Ob * Pb / 2 - Gb[1]) * Jb.ez;
var Wb = Math.max(0, Math.min(Ub, Vb)), Xb = Math.min(Jb.L, Math.max(Ub, Vb));
if (Xb - Wb < 0.05) return;
var Yb = -Math.sin(Mb), Zb = -Math.cos(Mb); if (Lb.inverterFaces) { Yb = -Yb; Zb = -Zb; }
Kb.push({ caixa: Lb, id: Lb.id, dc: Tb, t: Qb, trecho: Xb - Wb, curva: !!Lb.arco, foraParaFora: (Yb * Jb.nx + Zb * Jb.nz) > 0 });
});
return Kb;
}
function I(Fb, Gb) {
var Hb = null;
e(Fb).forEach(function (Ib) { if (!Hb || Ib.trecho > Hb.trecho + 1e-9) Hb = Ib; });
return Hb && Hb.trecho >= Math.max(0.25, 0.25 * Gb) ? Hb : null;
}
function J(Fb) {
var Gb = d(Number(Fb && Fb.largura)) ? Number(Fb.largura) : v.calhaLargura;
return Fb && Fb.cotaAuto === true ? Math.max(0, Gb - D) : Gb;
}
function K(Fb, Gb, Hb, Ib) {
var Jb = {}, Kb = [], Lb = [];
if (!Fb || !Fb.ok || !Ib) return { recuo: Jb, avisos: Kb };
var Mb = L(Hb, Fb.id);
e(Fb.arestasCalc).forEach(function (Nb) {
if (!(Ib === true || Ib[Nb.orig])) return;
var Ob = [Nb.parede.a.x, Nb.parede.a.z], Pb = [Nb.parede.b.x, Nb.parede.b.z], Qb = G(Ob, Pb); if (!Qb) return;
var Rb = 0;
Mb.forEach(function (Ub) { if (e(Ub.arestas).some(function (Vb) { return Number(Vb) === Nb.orig; })) Rb = Math.max(Rb, J(Ub)); });
var Sb = I(H(Gb, Ob, Pb, Rb), Qb.L);
if (!Sb) { Lb.push(Nb.orig + 1); return; }
if (Sb.curva) return;
var Tb = Sb.dc - Sb.t / 2 - Rb;
if (Math.abs(Tb) > 1e-4) Jb[Nb.orig] = h(Tb);
});
if (Lb.length) Kb.push("Platibanda herdada: a(s) aresta(s) " + Lb.join(", ") + " não tem(êm) parede embaixo — fica(m) com a espessura padrão, no contorno do telhado.");
return { recuo: Jb, avisos: Kb };
}
function L(Fb, Gb) {
var Hb = [];
e(Fb && Fb.ordCalha).forEach(function (Ib) { var Jb = Fb.calha[Ib]; if (Jb && String(Jb.telhado) === String(Gb)) Hb.push(Jb); });
return Hb;
}
function M(Fb, Gb, Hb, Ib) {
var Jb = i(Fb), Kb = [], Lb = Gb[String(Fb.telhado)];
Jb.tipo = "platibanda"; Jb.ifc = "IFCWALL"; Jb.ok = false; Jb.segs = []; Jb.comprimento = 0; Jb.area = 0; Jb.areaFaces = 0; Jb.volume = 0;
var Mb = Fb.herdar === true;
if (Mb) Jb.herdar = true; else delete Jb.herdar;
Jb.espessuraEf = d(Number(Fb.espessura)) ? Number(Fb.espessura) : v.espessura;
Jb.abaRufoEf = d(Number(Fb.abaRufo)) ? Number(Fb.abaRufo) : v.aba;
Jb.rufoCapaAtivo = Fb.rufoCapa !== false; Jb.contraRufoAtivo = Fb.contraRufo !== false;
if (!Lb) { Kb.push("O telhado desta platibanda não existe mais."); Jb.avisos = Kb; return Jb; }
if (!Lb.ok || Lb.modo !== "perimetro") { Kb.push("A platibanda segue o contorno do telhado por perímetro que fechou."); Jb.avisos = Kb; return Jb; }
var Nb = B(Lb, Fb.arestas, Kb), Ob = Nb.C.P, Pb = Ob.length;
var Qb = d(Number(Fb.folgaCalha)) ? Number(Fb.folgaCalha) : (Mb ? 0 : v.folga), Rb = [], Sb = [], Tb = [], Ub = [], Vb = [], Wb = [], Xb, Yb = L(Hb, Fb.telhado), Zb = [], _b = [], $b = [], ac = [];
for (Xb = 0; Xb < Pb; Xb++) {
var bc = 0;
Yb.forEach(function (tc) { e(tc.arestas).forEach(function (uc) { if (Nb.C.porOrig[Number(uc)] === Xb) bc = Math.max(bc, J(tc) + Qb); }); });
Tb.push(bc);
var cc = null;
if (Mb && Nb.sel[Xb]) {
var dc = G(Ob[Xb], Ob[(Xb + 1) % Pb]);
var ec = dc ? H(Ib, Ob[Xb], Ob[(Xb + 1) % Pb], bc) : [];
cc = dc ? I(ec, dc.L) : null;
if (!cc) Zb.push(Lb.arestasCalc[Xb].orig + 1);
else {
Wb[Xb] = ec;
var fc = 0; ec.forEach(function (tc) { fc += tc.trecho; });
if (ec.some(function (tc) { return Math.abs(tc.t - cc.t) > 1e-4 || f(tc.caixa.tipoParede && tc.caixa.tipoParede.rotulo) !== f(cc.caixa.tipoParede && cc.caixa.tipoParede.rotulo); }))
_b.push({ aresta: Lb.arestasCalc[Xb].orig + 1, paredes: ec.map(function (tc) { return tc.id + " (" + (tc.caixa.tipoParede ? tc.caixa.tipoParede.rotulo : "sem tipo") + ", " + m(tc.t * 100, 0) + " cm)"; }), segue: cc.id, ids: ec.map(function (tc) { return tc.id; }) });
if (fc < dc.L - 0.10) $b.push({ aresta: Lb.arestasCalc[Xb].orig + 1, coberto: g(Math.min(fc, dc.L)), L: g(dc.L), ids: ec.map(function (tc) { return tc.id; }) });
if (ec.some(function (tc) { return tc.curva; })) ac.push({ aresta: Lb.arestasCalc[Xb].orig + 1, ids: ec.filter(function (tc) { return tc.curva; }).map(function (tc) { return tc.id; }) });
}
}
if (cc && !cc.curva) { Rb.push(cc.dc - cc.t / 2); Sb.push(cc.dc + cc.t / 2); Ub.push(cc.t); }
else { Rb.push(bc); Sb.push(bc + (cc ? cc.t : Jb.espessuraEf)); Ub.push(cc ? cc.t : Jb.espessuraEf); }
Vb.push(cc);
}
if (Zb.length) Kb.push("Platibanda herdada: a(s) aresta(s) " + Zb.join(", ") + " não tem(êm) parede embaixo — espessura padrão de " + m(Jb.espessuraEf * 100, 0) + " cm, no contorno do telhado.");
_b.forEach(function (tc) { Kb.push("Platibanda herdada: a aresta " + tc.aresta + " tem paredes diferentes embaixo (" + tc.paredes.join("; ") + ") — a platibanda segue a posição e a espessura da " + tc.segue + " na aresta toda; as camadas são orçadas pelo trecho de cada parede."); });
$b.forEach(function (tc) { Kb.push("Platibanda herdada: a parede de baixo cobre só " + m(tc.coberto) + " dos " + m(tc.L) + " m da aresta " + tc.aresta + " — a platibanda corre a aresta toda (confira o trecho sem parede)."); });
ac.forEach(function (tc) { Kb.push("Platibanda herdada: a parede " + tc.ids.join(", ") + " da aresta " + tc.aresta + " é curva — a platibanda fica reta, pela corda (herda o tipo e a espessura, não a curva)."); });
if (_b.length || $b.length || ac.length) Jb.herancaParcial = { mistas: _b, parciais: $b, curvas: ac };
var gc = C(Ob, Nb.sel, Rb, Sb);
if (!gc || !gc.length) { Kb.push("Nenhuma aresta válida para a platibanda."); Jb.avisos = Kb; return Jb; }
var hc = d(Number(Fb.base)) ? Number(Fb.base) : c(Lb.cotaApoio, 0);
var ic = d(Number(Fb.topo)) ? Number(Fb.topo) : c(Lb.cotaCumeeira, hc) + c(Lb.espessura, 0) + (d(Number(Fb.altura)) ? Number(Fb.altura) : v.altura);
if (!(ic > hc + 0.01)) { Kb.push("O topo da platibanda (" + m(ic) + " m) não fica acima da base (" + m(hc) + " m)."); Jb.avisos = Kb; return Jb; }
var jc = ic - hc, kc = 0, lc = 0, mc = 0, nc = 0;
gc.forEach(function (tc) {
var uc = (w(tc.a, tc.b) + w(tc.quad[3], tc.quad[2])) / 2;
tc.orig = Lb.arestasCalc[tc.k].orig; tc.afastamento = g(Tb[tc.k]); tc.comprimento = h(w(tc.a, tc.b)); tc.comprimentoMeio = h(uc);
if (Mb) { tc.espessura = h(Ub[tc.k]); if (tc.espessura > nc) nc = tc.espessura; }
kc += tc.comprimento; lc += y(tc.quad) * jc; mc += y(tc.quad);
});
if (Mb) Jb.espessuraEf = nc;
Jb.segs = gc; Jb.base = h(hc); Jb.topo = h(ic); Jb.altura = h(jc); Jb.comprimento = h(kc);
Jb.area = g(kc * jc); Jb.areaFaces = g(2 * kc * jc); Jb.volume = g(lc); Jb.areaTopo = g(mc);
if (Mb) N(Jb, gc, Vb, Ob, jc, Wb);
var oc = Jb.espessuraEf + 2 * Jb.abaRufoEf, pc = 0;
gc.forEach(function (tc) { pc += tc.comprimentoMeio; });
var qc = t(p, oc, "corte");
Jb.rufoCapa = Jb.rufoCapaAtivo ? { comprimento: g(pc), corteNecessarioM: g(oc), corteM: qc ? qc.corte : null, sinapi: qc ? s(qc.ref) : null,
obs: qc ? "corte " + Math.round(qc.corte * 100) + " cm (necessário " + Math.round(oc * 100) + " cm)" : "nenhum corte de chapim na SINAPI cobre " + Math.round(oc * 100) + " cm: orçar à parte" } : null;
var rc = 0; gc.forEach(function (tc) { rc += tc.comprimento; });
var sc = t(q, v.corteContraRufo, "corte");
Jb.contraRufo = Jb.contraRufoAtivo ? { comprimento: g(rc), corteM: sc ? sc.corte : null, corteAdotado: true, sinapi: sc ? s(sc.ref) : null,
obs: "corte " + Math.round(v.corteContraRufo * 100) + " cm ADOTADO (a conferir no detalhe do encontro com a telha)" } : null;
Jb.ok = true;
if (Kb.length) Jb.avisos = Kb;
return Jb;
}
function N(Fb, Gb, Hb, Ib, Jb, Kb) {
var Lb = {}, Mb = [], Nb = {}, Ob = null, Pb = 0, Qb = Ib.length;
Gb.forEach(function (Rb) {
var Sb = Hb[Rb.k]; if (!Sb) return;
Nb[Sb.id] = 1;
var Tb = G(Ib[Rb.k], Ib[(Rb.k + 1) % Qb]), Ub = Sb.caixa.tipoParede;
Rb.heranca = { parede: Sb.id, espessura: h(Sb.t), deslocamentoDoEixo: h(Sb.dc), curva: !!Sb.curva, tipo: Ub ? Ub.rotulo : null, linhaLoc: Sb.caixa.linhaLoc != null ? Sb.caixa.linhaLoc : null, foraParaFora: Sb.foraParaFora };
if (Ub && Rb.comprimento > Pb) { Pb = Rb.comprimento; Ob = Ub; }
var Vb = Rb.comprimento, Wb = h(w(Rb.quad[3], Rb.quad[2])), Xb = Rb.comprimentoMeio;
var Yb = e(Kb && Kb[Rb.k]).filter(function (_b) { return _b.trecho > 0; }), Zb = 0;
if (!Yb.length) Yb = [Sb];
Yb.forEach(function (_b) { Zb += _b.trecho; });
Yb.forEach(function (_b) {
var $b = Yb.length === 1 || !(Zb > 0) ? 1 : _b.trecho / Zb, ac = _b.caixa.tipoParede; Nb[_b.id] = 1;
e(ac && ac.camadas).forEach(function (bc) {
var cc = (bc.face === "nucleo" ? Xb : ((bc.face === "fora") === _b.foraParaFora ? Wb : Vb)) * $b;
var dc = bc.face + "|" + bc.rotulo + "|" + f(bc.servico), ec = Lb[dc];
if (!ec) { ec = Lb[dc] = { id: bc.id, rotulo: bc.rotulo, face: bc.face, servico: bc.servico, e: bc.e, material: bc.material || "", area: 0, volume: 0 }; Mb.push(dc); }
ec.area += cc * Jb; ec.volume += cc * Jb * c(bc.e, 0);
});
});
});
Fb.paredesBase = Object.keys(Nb);
Fb.tipoParede = Ob ? i(Ob) : null;
Fb.camadas = Mb.map(function (Rb) { var Sb = Lb[Rb]; return { id: Sb.id, rotulo: Sb.rotulo, face: Sb.face, servico: Sb.servico, e: Sb.e, material: Sb.material, area: g(Sb.area), volume: h(Sb.volume) }; });
Fb.heranca = { paredes: Fb.paredesBase.slice(), tipo: Ob ? Ob.rotulo : null, espessuras: Gb.map(function (Rb) { return Rb.espessura; }) };
}
function O(Fb, Gb) { return g(Fb + 2 * Gb); }
function P(Fb, Gb) {
var Hb = i(Fb), Ib = [], Jb = Gb[String(Fb.telhado)];
Hb.tipo = "calha"; Hb.tipoCalha = "embutida"; Hb.ifc = "IFCPIPESEGMENT"; Hb.ifcPre = "GUTTER"; Hb.ok = false; Hb.segs = []; Hb.comprimento = 0;
Hb.larguraEf = d(Number(Fb.largura)) ? Number(Fb.largura) : v.calhaLargura;
Hb.alturaEf = d(Number(Fb.altura)) ? Number(Fb.altura) : v.calhaAltura;
Hb.declividadeEf = d(Number(Fb.declividadePct)) ? Number(Fb.declividadePct) : v.declividadePct;
if (!Jb) { Ib.push("O telhado desta calha não existe mais."); Hb.avisos = Ib; return Hb; }
if (!Jb.ok || Jb.modo !== "perimetro") { Ib.push("A calha embutida segue o contorno do telhado por perímetro que fechou."); Hb.avisos = Ib; return Hb; }
var Kb = B(Jb, Fb.arestas, Ib), Lb = Kb.C.P, Mb = Lb.length, Nb;
for (Nb = 0; Nb < Mb; Nb++) {
if (!Kb.sel[Nb]) continue;
var Ob = Jb.arestasCalc[Nb];
if (!Ob.define) { Ib.push("A aresta " + (Ob.orig + 1) + " não define inclinação (é oitão): a calha vai no beiral, onde a água sai."); Kb.sel[Nb] = false; }
}
if (Fb.cotaAuto === true) Hb.cotaAuto = true; else delete Hb.cotaAuto;
var Pb = Hb.cotaAuto ? -Math.min(D, Hb.larguraEf) : 0, Qb = []; for (Nb = 0; Nb < Mb; Nb++) Qb.push(Hb.larguraEf + Pb);
var Rb = C(Lb, Kb.sel, Lb.map(function () { return Pb; }), Qb);
if (!Rb || !Rb.length) { Ib.push("Nenhuma aresta válida para a calha."); Hb.avisos = Ib; return Hb; }
var Sb = 0;
Rb.forEach(function (Ub) {
var Vb = Jb.arestasCalc[Ub.k];
Ub.orig = Vb.orig; Ub.comprimento = h(w(Ub.a, Ub.b));
if (Hb.cotaAuto) Ub.ref = h(Math.sqrt(Math.pow(Lb[Ub.k][0] - Lb[(Ub.k + 1) % Mb][0], 2) + Math.pow(Lb[Ub.k][1] - Lb[(Ub.k + 1) % Mb][1], 2)));
Ub.ma = { x: h((Ub.quad[0].x + Ub.quad[3].x) / 2), z: h((Ub.quad[0].z + Ub.quad[3].z) / 2) }; Ub.mb = { x: h((Ub.quad[1].x + Ub.quad[2].x) / 2), z: h((Ub.quad[1].z + Ub.quad[2].z) / 2) };
Ub.yBorda = h(c(Vb.alturaBeiral, c(Jb.cotaApoio, 0)) - E);
Ub.yFundo = h(Ub.yBorda - Hb.alturaEf);
Sb += Ub.comprimento;
});
Hb.segs = Rb; Hb.comprimento = h(Sb);
Hb.desenvolvimento = O(Hb.larguraEf, Hb.alturaEf);
var Tb = t(r, Hb.desenvolvimento, "dev");
Hb.sinapi = Tb ? s(Tb.ref) : null;
Hb.obsSinapi = Tb ? "desenvolvimento " + Math.round(Tb.dev * 100) + " cm (necessário " + Math.round(Hb.desenvolvimento * 100) + " cm)" : "nenhum desenvolvimento de calha de chapa na SINAPI cobre " + Math.round(Hb.desenvolvimento * 100) + " cm: orçar à parte";
Hb.queda = g(Sb * Hb.declividadeEf / 100);
Hb.ok = true;
if (Ib.length) Hb.avisos = Ib;
return Hb;
}
function Q(Fb) {
var Gb = [];
e(Fb && Fb.calhasEmbutidas).forEach(function (Hb) {
if (!Hb || !Hb.ok) return;
Gb.push({ id: Hb.id, tipo: "embutida", telhado: Hb.telhado, arestas: e(Hb.arestas).slice(), comprimento: Hb.comprimento, largura: Hb.larguraEf, altura: Hb.alturaEf,
declividadePct: Hb.declividadeEf, laminaMm: Hb.laminaMm != null && d(Number(Hb.laminaMm)) ? Number(Hb.laminaMm) : null, cotaAuto: !!Hb.perfil,
segs: Hb.perfil ? Hb.perfil.subs.map(function (Ib) { return { a: Ib.a, b: Ib.b, len: Ib.len, orig: Ib.orig, y: Ib.yb, ya: Ib.ya, yb: Ib.yb }; })
: Hb.segs.map(function (Ib) { return { a: Ib.ma || Ib.a, b: Ib.mb || Ib.b, orig: Ib.orig, y: Ib.yFundo }; }), fonte: Hb });
});
e(Fb && Fb.bordas).forEach(function (Hb) {
if (!Hb || !Hb.ok || Hb.tipoBorda !== "calha") return;
Gb.push({ id: Hb.id, tipo: "beiral", telhado: Hb.telhado, arestas: e(Hb.arestas).slice(), comprimento: Hb.comprimento, largura: Hb.larguraEf, altura: Hb.alturaEf,
declividadePct: Hb.perfil ? Hb.perfil.declPct : null, laminaMm: null, cotaAuto: !!Hb.perfil, semDescida: Hb.semDescida === true,
segs: Hb.perfil ? Hb.perfil.subs.map(function (Ib) { return { a: Ib.a, b: Ib.b, len: Ib.len, orig: Ib.orig, y: Ib.yb, ya: Ib.ya, yb: Ib.yb }; })
: e(Hb.segs).map(function (Ib) { return { a: { x: Ib.a.x, z: Ib.a.z }, b: { x: Ib.b.x, z: Ib.b.z }, orig: Ib.aresta, y: Ib.a.y }; }), fonte: Hb });
});
return Gb;
}
function R(Fb, Gb, Hb) { return Fb && Gb ? { x: h(Fb.x + (Gb.x - Fb.x) * Hb), z: h(Fb.z + (Gb.z - Fb.z) * Hb) } : null; }
function S(Fb, Gb) {
var Hb = [], Ib = 0, Jb, Kb = c(Gb.altura, 0.12), Lb = c(Gb.declPct, v.declividadePct);
for (Jb = 0; Jb < Fb.length; Jb++) {
var Mb = Fb[Jb], Nb = x(Mb), Ob = Hb[Hb.length - 1];
if (!Ob || w(Fb[Jb - 1].b, Mb.a) > 0.05) { Ob = { itens: [], L: 0, off: Ib, bocais: [] }; Hb.push(Ob); }
Ob.itens.push({ s: Mb, s0: Ob.L, s1: Ob.L + Nb, L: Nb }); Ob.L += Nb; Ib += Nb;
}
Hb.forEach(function (Tb) { Tb.fechada = Tb.itens.length > 1 && w(Tb.itens[0].s.a, Tb.itens[Tb.itens.length - 1].s.b) < 0.05; });
var Pb = 0;
e(Gb.bocais).forEach(function (Tb) {
var Ub = Math.max(0, Math.min(1, c(Tb, 0.5))) * Ib, Vb = null;
Hb.forEach(function (Wb) { if (!Vb && Ub >= Wb.off - 1e-9 && Ub <= Wb.off + Wb.L + 1e-9) Vb = Wb; });
if (Vb) Vb.bocais.push(Math.max(0, Math.min(Vb.L, Ub - Vb.off)));
});
var Qb = [], Rb = [], Sb = 0;
Hb.forEach(function (Tb) {
Tb.bocais.sort(function (ac, bc) { return ac - bc; });
var Ub = Tb.bocais, Vb = Ub.length;
function Wb(ac) { var bc = Infinity; Ub.forEach(function (cc) { var dc = Math.abs(ac - cc); if (Tb.fechada) dc = Math.min(dc, Tb.L - dc); if (dc < bc) bc = dc; }); return bc; }
var Xb = [];
if (Vb) {
if (!Tb.fechada) { Xb.push(0); Xb.push(Tb.L); for (Jb = 0; Jb + 1 < Vb; Jb++) Xb.push((Ub[Jb] + Ub[Jb + 1]) / 2); }
else for (Jb = 0; Jb < Vb; Jb++) { var Yb = Jb + 1 < Vb ? Ub[Jb + 1] : Ub[0] + Tb.L; Xb.push(((Ub[Jb] + Yb) / 2) % Tb.L); }
} else Pb++;
var Zb = 0; Xb.forEach(function (ac) { Zb = Math.max(Zb, Wb(ac)); });
function _b(ac) { return Vb ? Kb + Lb / 100 * (Zb - Wb(ac)) : Kb; }
if (Vb) Sb = Math.max(Sb, Lb / 100 * Zb);
var $b = Ub.concat(Xb);
Tb.itens.forEach(function (ac) {
var bc = [ac.s0, ac.s1];
$b.forEach(function (gc) { var hc = gc; if (hc > ac.s0 + 1e-6 && hc < ac.s1 - 1e-6) bc.push(hc); });
bc.sort(function (gc, hc) { return gc - hc; });
for (var cc = 0; cc + 1 < bc.length; cc++) {
if (bc[cc + 1] - bc[cc] < 1e-6) continue;
var dc = ac.L > 0 ? (bc[cc] - ac.s0) / ac.L : 0, ec = ac.L > 0 ? (bc[cc + 1] - ac.s0) / ac.L : 1;
var fc = { a: R(ac.s.a, ac.s.b, dc), b: R(ac.s.a, ac.s.b, ec), len: h(ac.L * (ec - dc)), orig: ac.s.orig, yRim: ac.s.yRim, ya: h(ac.s.yRim - _b(bc[cc])), yb: h(ac.s.yRim - _b(bc[cc + 1])) };
if (ac.s.ia) { fc.ia = R(ac.s.ia, ac.s.ib, dc); fc.ib = R(ac.s.ia, ac.s.ib, ec); fc.oa = R(ac.s.oa, ac.s.ob, dc); fc.ob = R(ac.s.oa, ac.s.ob, ec); }
Qb.push(fc);
}
});
Ub.forEach(function (ac) {
var bc = null; Tb.itens.forEach(function (dc) { if (!bc && ac >= dc.s0 - 1e-9 && ac <= dc.s1 + 1e-9) bc = dc; });
if (!bc) return;
var cc = bc.L > 0 ? (ac - bc.s0) / bc.L : 0;
Rb.push({ pos: h((Tb.off + ac) / (Ib || 1)), x: h(bc.s.a.x + (bc.s.b.x - bc.s.a.x) * cc), z: h(bc.s.a.z + (bc.s.b.z - bc.s.a.z) * cc), y: h(bc.s.yRim - _b(ac)) });
});
});
return { subs: Qb, bocais: Rb, semBocal: Pb, desnivel: h(Sb), comprimento: h(Ib), declPct: Lb, altura: Kb };
}
function T(Fb, Gb, Hb) {
var Ib = e(Fb && Fb.ordCond).map(function (Jb) { return Fb.cond[Jb]; }).filter(function (Jb) { return Jb && String(Jb.calha) === String(Gb); })
.map(function (Jb) { return d(Number(Jb.pos)) ? Math.max(0, Math.min(1, Number(Jb.pos))) : 0.5; });
e(Hb && Hb.saidas).forEach(function (Jb) { if (d(Number(Jb))) Ib.push(Math.max(0, Math.min(1, Number(Jb)))); });
return Ib;
}
function U(Fb, Gb) {
var Hb = Fb.segs.map(function (Jb) { return { a: Jb.ma, b: Jb.mb, len: Jb.ref, orig: Jb.orig, yRim: Jb.yBorda, ia: Jb.quad[0], ib: Jb.quad[1], oa: Jb.quad[3], ob: Jb.quad[2] }; });
Fb.perfil = S(Hb, { altura: Fb.alturaEf, declPct: Fb.declividadeEf, bocais: Gb });
if (Fb.perfil && Fb.perfil.desnivel > 1e-6) {
Fb.desenvolvimento = O(Fb.larguraEf, Fb.alturaEf + Fb.perfil.desnivel);
var Ib = t(r, Fb.desenvolvimento, "dev");
Fb.sinapi = Ib ? s(Ib.ref) : null;
Fb.obsSinapi = (Ib ? "desenvolvimento " + Math.round(Ib.dev * 100) + " cm (necessário " + Math.round(Fb.desenvolvimento * 100) + " cm" : "nenhum desenvolvimento de calha de chapa na SINAPI cobre " + Math.round(Fb.desenvolvimento * 100) + " cm") +
" no bocal, com o caimento de " + m(Fb.perfil.desnivel * 100, 1) + " cm" + (Ib ? ")" : ": orçar à parte");
}
}
function V(Fb, Gb, Hb) {
var Ib = null; e(Gb).forEach(function (Ub) { if (Ub && String(Ub.id) === String(Fb.telhado)) Ib = Ub; });
if (!Ib || !Ib.ok) return;
var Jb = Fb.larguraEf, Kb = -Math.min(D, Jb), Lb = Jb + Kb, Mb = e(Ib.arestasCalc).length, Nb = [], Ob = [], Pb = {}, Qb;
e(Ib.arestasCalc).forEach(function (Ub, Vb) { Nb.push([Ub.beiral.a.x, Ub.beiral.a.z]); Ob.push(false); Pb[Ub.orig] = Vb; });
e(Fb.arestas).forEach(function (Ub) { var Vb = Pb[Number(Ub)]; if (Vb != null && Ib.arestasCalc[Vb].define) Ob[Vb] = true; });
var Rb = C(Nb, Ob, Nb.map(function () { return Kb; }), Nb.map(function () { return Lb; })), Sb = {};
if (!Rb) return;
Rb.forEach(function (Ub) { Sb[Ub.k] = Ub.quad; });
var Tb = [];
e(Fb.segs).forEach(function (Ub) {
Qb = Pb[Ub.aresta]; var Vb = Sb[Qb]; if (!Vb) return;
var Wb = Nb[Qb], Xb = Nb[(Qb + 1) % Mb], Yb = Xb[0] - Wb[0], Zb = Xb[1] - Wb[1], _b = Yb * Yb + Zb * Zb; if (!(_b > 1e-12)) return;
function $b(hc) { return Math.max(0, Math.min(1, ((hc.x - Wb[0]) * Yb + (hc.z - Wb[1]) * Zb) / _b)); }
var ac = $b(Ub.a), bc = $b(Ub.b);
function cc(hc, ic, jc) { return { x: h(hc.x + (ic.x - hc.x) * jc), z: h(hc.z + (ic.z - hc.z) * jc) }; }
var dc = cc(Vb[0], Vb[1], ac), ec = cc(Vb[0], Vb[1], bc), fc = cc(Vb[3], Vb[2], ac), gc = cc(Vb[3], Vb[2], bc);
Tb.push({ a: { x: h((dc.x + fc.x) / 2), z: h((dc.z + fc.z) / 2) }, b: { x: h((ec.x + gc.x) / 2), z: h((ec.z + gc.z) / 2) }, orig: Ub.aresta, len: h(Math.sqrt(Math.pow(Ub.b.x - Ub.a.x, 2) + Math.pow(Ub.b.z - Ub.a.z, 2))),
yRim: h(Math.min(c(Ub.a.y, 0), c(Ub.b.y, 0)) - E), ia: dc, ib: ec, oa: fc, ob: gc });
});
if (!Tb.length) return;
Fb.perfil = S(Tb, { altura: Fb.alturaEf, declPct: d(Number(Fb.declividadePct)) ? Number(Fb.declividadePct) : v.declividadePct, bocais: Hb });
}
function W(Fb, Gb) {
var Hb = Fb.segs, Ib = 0, Jb;
Hb.forEach(function (Qb) { Ib += x(Qb); });
if (!(Ib > 0)) return null;
var Kb = Math.max(0, Math.min(1, Gb)) * Ib, Lb = 0;
for (Jb = 0; Jb < Hb.length; Jb++) {
var Mb = Hb[Jb], Nb = x(Mb);
if (Lb + Nb >= Kb - 1e-9 || Jb === Hb.length - 1) {
var Ob = Nb > 0 ? Math.max(0, Math.min(1, (Kb - Lb) / Nb)) : 0;
var Pb = d(Mb.ya) && d(Mb.yb) ? Mb.ya + (Mb.yb - Mb.ya) * Ob : c(Mb.y, 0);
return { x: h(Mb.a.x + (Mb.b.x - Mb.a.x) * Ob), z: h(Mb.a.z + (Mb.b.z - Mb.a.z) * Ob), y: h(Pb), seg: Jb, dist: h(Kb), total: h(Ib) };
}
Lb += Nb;
}
return null;
}
var X = 0.15, Y = 0.15, Z = 1;
function _(Fb, Gb, Hb) {
var Ib = i(Fb), Jb = [];
Ib.tipo = "condutor"; Ib.ifc = "IFCPIPESEGMENT"; Ib.ifcPre = "RAINWATER"; Ib.ok = false;
var Kb = null; Gb.forEach(function (Pb) { if (String(Pb.id) === String(Fb.calha)) Kb = Pb; });
Ib.dnEf = d(Number(Fb.dn)) ? Number(Fb.dn) : null;
Ib.dnDesenho = Ib.dnEf || v.dn;
Ib.posEf = d(Number(Fb.pos)) ? Math.max(0, Math.min(1, Number(Fb.pos))) : 0.5;
if (!Kb) { Jb.push("A calha deste condutor não existe mais."); Ib.avisos = Jb; return Ib; }
var Lb = W(Kb, Ib.posEf);
if (!Lb) { Jb.push("A calha não tem comprimento."); Ib.avisos = Jb; return Ib; }
Ib.x = Lb.x; Ib.z = Lb.z; Ib.yTopo = h(Lb.y); Ib.yBase = h(Hb);
if (Fb.desvio && d(Fb.desvio.x) && d(Fb.desvio.z)) {
var Mb = Math.sqrt(Math.pow(Fb.desvio.x - Lb.x, 2) + Math.pow(Fb.desvio.z - Lb.z, 2));
if (Mb > X) {
var Nb = h(Lb.y - Y), Ob = h(Nb - Mb * Z / 100);
Ib.desvioCalc = { bocal: { x: Lb.x, y: h(Lb.y), z: Lb.z }, p1: { x: Lb.x, y: Nb, z: Lb.z }, p2: { x: h(Fb.desvio.x), y: Ob, z: h(Fb.desvio.z) }, comprimento: g(Mb), declPct: Z, toco: Y };
Ib.x = Ib.desvioCalc.p2.x; Ib.z = Ib.desvioCalc.p2.z; Ib.yTopo = Ob;
if (Mb > 1) Jb.push("O desvio da descida tem " + m(Mb) + " m: acima de 1 m é condutor horizontal (NBR 10844) — prever inspeção e conferir o DN no Dimensionar.");
}
}
Ib.alturaM = g(Math.max(0, Ib.yTopo - Ib.yBase));
if (Ib.desvioCalc) Ib.comprimentoTubo = g(Ib.alturaM + Ib.desvioCalc.comprimento + Ib.desvioCalc.toco);
Ib.distanciaDoInicio = Lb.dist; Ib.comprimentoCalha = Lb.total;
Ib.distanciaDaPonta = g(Math.min(Lb.dist, Lb.total - Lb.dist));
Ib.telhado = Kb.telhado;
if (Ib.dnEf == null) Jb.push("DN do condutor a dimensionar (NBR 10844: o ábaco do condutor vertical não está digitalizado — conferir pelo cálculo pluvial).");
Ib.ok = true;
if (Jb.length) Ib.avisos = Jb;
return Ib;
}
function $(Fb, Gb) {
Gb = Gb || {}; var Hb = Math.max(1, Math.round(c(Gb.porCalha, 1))), Ib = {}, Jb = [], Kb = 0;
e(Fb && Fb.condutores).forEach(function (Lb) { Ib[String(Lb.calha)] = true; });
Q(Fb).forEach(function (Lb) {
if (Ib[String(Lb.id)]) return;
for (var Mb = 0; Mb < Hb; Mb++) Jb.push({ op: "condutor", id: "cd-" + Lb.id + "-" + (++Kb), calha: Lb.id, pos: g((Mb + 0.5) / Hb) });
});
return Jb;
}
function aa(Fb, Gb) {
var Hb = null; e(Fb && Fb.telhados).forEach(function (Nb) { if (String(Nb.id) === String(Gb)) Hb = Nb; });
if (!Hb || !Hb.ok) return null;
var Ib = A(Hb), Jb = Ib.P, Kb = Jb.length, Lb = null;
e(Fb.caixas).forEach(function (Nb) {
if (!Nb || Nb.tipo !== "parede") return;
var Ob = c(Nb.cy, 0) + c(Nb.altura, 0) / 2, Pb = c(Nb.rotY, 0), Qb = Math.cos(Pb), Rb = -Math.sin(Pb), Sb = c(Nb.comprimento, 0), Tb = c(Nb.cx, 0), Ub = c(Nb.cz, 0);
for (var Vb = 0; Vb < Kb; Vb++) {
var Wb = Jb[Vb], Xb = Jb[(Vb + 1) % Kb], Yb = Xb[0] - Wb[0], Zb = Xb[1] - Wb[1], _b = Math.sqrt(Yb * Yb + Zb * Zb); if (!(_b > 1e-6)) continue;
Yb /= _b; Zb /= _b;
if (Math.abs(Qb * Zb - Rb * Yb) > 0.05) continue;
if (Math.abs((Tb - Wb[0]) * -Zb + (Ub - Wb[1]) * Yb) > 0.6) continue;
var $b = (Tb - Wb[0]) * Yb + (Ub - Wb[1]) * Zb;
if ($b < -Sb / 2 || $b > _b + Sb / 2) continue;
if (Lb == null || Ob < Lb) Lb = Ob;
break;
}
});
var Mb = c(Hb.cotaApoio, 0);
return Lb == null ? h(Mb) : h(Math.min(Lb, Mb));
}
function ba(Fb, Gb) {
var Hb = { calhas: [], rufos: [], platibandas: [], condutores: [] }, Ib = String(Gb);
Q(Fb).forEach(function (Jb) {
if (String(Jb.telhado) !== Ib) return;
Hb.calhas.push({ id: Jb.id, tipo: Jb.tipo, aresta: Jb.arestas.slice(), comprimento: g(c(Jb.comprimento, 0)), segs: Jb.segs.map(function (Kb) { return { a: { x: Kb.a.x, z: Kb.a.z }, b: { x: Kb.b.x, z: Kb.b.z } }; }),
secao: { largura: Jb.largura, altura: Jb.altura }, declividadePct: Jb.declividadePct });
});
e(Fb && Fb.platibandas).forEach(function (Jb) {
if (!Jb || !Jb.ok || String(Jb.telhado) !== Ib) return;
Hb.platibandas.push({ id: Jb.id, espessura: Jb.espessuraEf, base: Jb.base, topo: Jb.topo, comprimento: Jb.comprimento, afastamento: Jb.segs.reduce(function (Lb, Mb) { return Math.max(Lb, Mb.afastamento || 0); }, 0),
segs: Jb.segs.map(function (Lb) { return { a: { x: Lb.a.x, z: Lb.a.z }, b: { x: Lb.b.x, z: Lb.b.z } }; }) });
var Kb = Jb.segs.map(function (Lb) { return { a: { x: Lb.quad[3].x, z: Lb.quad[3].z }, b: { x: Lb.quad[2].x, z: Lb.quad[2].z } }; });
if (Jb.rufoCapa) Hb.rufos.push({ id: Jb.id + "-capa", tipo: "capa", comprimento: Jb.rufoCapa.comprimento, corteM: Jb.rufoCapa.corteM, segs: Kb });
if (Jb.contraRufo) Hb.rufos.push({ id: Jb.id + "-contra", tipo: "contra-rufo", comprimento: Jb.contraRufo.comprimento, corteM: Jb.contraRufo.corteM,
segs: Jb.segs.map(function (Lb) { return { a: { x: Lb.a.x, z: Lb.a.z }, b: { x: Lb.b.x, z: Lb.b.z } }; }) });
});
e(Fb && Fb.rufosEncontro).forEach(function (Jb) {
if (!Jb || !Jb.ok || String(Jb.telhado) !== Ib) return;
Jb.encontros.forEach(function (Kb, Lb) {
Hb.rufos.push({ id: Jb.id + "-" + Lb, tipo: Kb.rufo ? "rufo e contrarrufo" : "contrarrufo", comprimento: Kb.comprimento, corteM: Jb.corteRufoEf, segs: Kb.segs.map(function (Mb) { return { a: { x: Mb.fa.x, z: Mb.fa.z }, b: { x: Mb.fb.x, z: Mb.fb.z } }; }) });
});
});
e(Fb && Fb.bordas).forEach(function (Jb) {
if (!Jb || !Jb.ok || String(Jb.telhado) !== Ib || (Jb.tipoBorda !== "rufo" && Jb.tipoBorda !== "testeira")) return;
Hb.rufos.push({ id: Jb.id, tipo: Jb.tipoBorda, comprimento: g(c(Jb.comprimento, 0)), corteM: null, segs: e(Jb.segs).map(function (Kb) { return { a: { x: Kb.a.x, z: Kb.a.z }, b: { x: Kb.b.x, z: Kb.b.z } }; }) });
});
e(Fb && Fb.condutores).forEach(function (Jb) {
if (!Jb || !Jb.ok || String(Jb.telhado) !== Ib) return;
Hb.condutores.push({ id: Jb.id, calha: Jb.calha, x: Jb.x, z: Jb.z, dn: Jb.dnEf, alturaM: Jb.alturaM });
});
return Hb;
}
function ca(Fb, Gb) {
var Hb = null; e(Fb && Fb.telhados).forEach(function (Lb) { if (String(Lb.id) === String(Gb.telhado)) Hb = Lb; });
if (!Hb || !Hb.ok) return [];
var Ib = {}; Gb.arestas.forEach(function (Lb) { Ib[Number(Lb)] = true; });
var Jb = [], Kb = e(Hb.aguasCalc);
Kb.forEach(function (Lb) {
if (!(c(Lb.inclinacao, 0) > 0)) return;
var Mb = Lb.aresta >= 0 ? e(Hb.arestasCalc)[Lb.aresta] : null;
if (Mb && Ib[Mb.orig]) Jb.push(Lb);
});
return Jb;
}
function da(Fb) {
var Gb = Fb.plano || {}, Hb = Math.sqrt((Gb.bx || 0) * (Gb.bx || 0) + (Gb.bz || 0) * (Gb.bz || 0));
if (!(Hb > 1e-9)) return null;
var Ib = Gb.bx / Hb, Jb = Gb.bz / Hb, Kb = Infinity, Lb = -Infinity, Mb = Infinity, Nb = -Infinity;
e(Fb.pecas).forEach(function (Qb) { e(Qb.pts).forEach(function (Rb) {
var Sb = Rb.x * Ib + Rb.z * Jb, Tb = -Rb.x * Jb + Rb.z * Ib;
if (Sb < Kb) Kb = Sb; if (Sb > Lb) Lb = Sb; if (Tb < Mb) Mb = Tb; if (Tb > Nb) Nb = Tb;
}); });
var Ob = Nb - Mb; if (!(Ob > 0)) return null;
var Pb = c(Fb.areaProjecao, 0) / Ob;
return { a: g(Pb), b: g(Ob), h: g(Pb * Hb) };
}
function ea(Fb, Gb) {
Gb = Gb || {};
var Hb = Q(Fb), Ib = [], Jb = [], Kb = [], Lb = 0, Mb = {};
Hb.forEach(function (Ob) {
var Pb = ca(Fb, Ob);
if (!Pb.length) return;
var Qb = [];
Pb.forEach(function (ac) {
var bc = da(ac); if (!bc) return;
var cc = "A" + (++Lb); Qb.push(cc);
Ib.push({ id: cc, caso: "b", a: bc.a, h: bc.h, b: bc.b, destino: { calha: String(Ob.id) } });
});
if (!Qb.length) return;
var Rb = null; e(Fb && Fb.telhados).forEach(function (ac) { if (String(ac.id) === String(Ob.telhado)) Rb = ac; });
if (Rb && !Mb[String(Rb.id)]) {
Mb[String(Rb.id)] = 1;
var Sb = La(Fb, Rb);
if (Sb) {
Sb.pend.forEach(function (ac) { Kb.push("telhado " + Rb.id + ": " + ac); });
if (Sb.area_m2 > 0 && Hb.filter(function (ac) { return String(ac.telhado) === String(Rb.id); }).length > 1) Kb.push("telhado " + Rb.id + ": a contribuição das paredes (" + m(Sb.area_m2) + " m²) não entra — o telhado tem mais de uma calha (pendente)");
else if (Sb.area_m2 > 0) { var Tb = "A" + (++Lb); Qb.push(Tb); Ib.push({ id: Tb, area_m2: Sb.area_m2, projecao_m2: 0, memoria: ["paredes e platibandas, caso (" + Sb.itens[0].caso + ") da Figura 2 (NBR 10844 5.2): " + Sb.itens[0].txt], destino: { calha: String(Ob.id) } }); }
}
}
var Ub = Gb.calhas && Gb.calhas[String(Ob.id)] || {};
var Vb = Math.round(Ob.altura * 1000), Wb = Math.round(Ob.largura * 1000);
var Xb = d(Number(Ub.laminaMm)) ? Number(Ub.laminaMm) : (d(Number(Gb.laminaMm)) ? Number(Gb.laminaMm) : (Ob.laminaMm != null ? Ob.laminaMm : Vb / 2));
var Yb = d(Number(Ub.declividadePct)) ? Number(Ub.declividadePct) : (Ob.declividadePct != null ? Ob.declividadePct : v.declividadePct);
var Zb = e(Fb.condutores).filter(function (ac) { return ac.ok && String(ac.calha) === String(Ob.id); });
var _b = Gb.comoGerador && Zb.length ? ob(Fb, Ob) : null;
if (Gb.comoGerador && Zb.length && !_b) Kb.push("calha " + Ob.id + ": há trecho da calha com água e sem descida — cada saída verificada com a vazão TOTAL da calha (lado seguro)");
var $b = Zb.length ? Zb.map(function (ac) { var bc = _b && _b[ac.id]; return bc ? i(bc) : { curva: "canto_reto", distanciaCurva_m: g(Math.max(0.01, ac.distanciaDaPonta)), areaInfluencia_m2: null }; })
: [{ curva: "canto_reto", distanciaCurva_m: g(Math.max(0.01, Ob.comprimento / 2)) }];
if (!Zb.length) Kb.push("calha " + Ob.id + ": sem condutor lançado — uma saída no meio, a distância da curva = metade do comprimento");
Jb.push({ id: String(Ob.id), secao: "retangular", base_mm: Wb, altura_mm: Vb, lamina_mm: Xb, declividade_pct: Yb, material: Gb.material || "chapa_metalica", saidas: $b });
if (!(d(Number(Ub.laminaMm)) || d(Number(Gb.laminaMm)) || Ob.laminaMm != null)) Kb.push("calha " + Ob.id + ": lâmina d'água = metade da altura (" + m(Xb, 0) + " mm) — premissa da RA, como na calha semicircular da tabela; a fonte lida não traz borda livre para a retangular");
});
var Nb = { areas: Ib, calhas: Jb };
["cidade", "situacao", "periodoRetorno_anos", "intensidade_mm_h", "fonteIntensidade", "postoReferencia", "postoConfirmado", "intensidadeSimplificada"].forEach(function (Ob) { if (Gb[Ob] != null) Nb[Ob] = Gb[Ob]; });
if (Nb.periodoRetorno_anos == null && !Nb.situacao) Nb.situacao = "cobertura";
return { pluvial: Nb, premissas: Kb };
}
function fa(Fb, Gb) {
var Hb = b("HidAP", "./hidap.js"), Ib = b("HidNormas", "./hidnormas.js");
if (!Hb || !Ib) return { ok: false, motivo: "O cálculo pluvial (js/hidap.js e js/hidnormas.js) não carregou." };
var Jb = ea(Fb, Gb);
if (!Jb.pluvial.calhas.length) return { ok: false, motivo: "Nenhuma calha com água de telhado ligada: lance a calha (embutida ou de beiral) em uma aresta que define inclinação." };
var Kb = Ib.contexto(), Lb;
try { Lb = Hb.calcular({ pluvial: Jb.pluvial }, Kb, { trechos: [] }); } catch (Vb) { return { ok: false, motivo: "O cálculo pluvial falhou: " + Vb.message }; }
var Mb = { ok: true, status: Lb.status, intensidade: Lb.intensidade, calhas: Lb.calhas, areas: Lb.areas, verificacoes: Lb.verificacoes, avisos: Lb.avisos,
premissas: Jb.premissas.concat(e(Lb.premissas).map(function (Vb) { return Vb.item + ": " + Vb.valor; })), pendencias: Kb.pendencias ? Kb.pendencias() : [], entrada: Jb.pluvial };
e(Mb.calhas).forEach(function (Vb) { Vb.intensidade_mm_h = Lb.intensidade ? Lb.intensidade.valor_mm_h : null; });
var Nb = d(Number(Gb.periodoRetorno_anos)) ? null : Xa(Gb.situacao), Ob = Xa("sem_extravasamento");
var Pb = d(Number(Gb.intensidade_mm_h)) && f(Gb.fonteIntensidade).trim();
var Qb = {}; Q(Fb).forEach(function (Vb) { if (Vb.tipo === "embutida") Qb[String(Vb.id)] = true; });
if (Gb.comoGerador && Nb != null && Ob != null && Ob !== Nb && !Pb && e(Jb.pluvial.calhas).some(function (Vb) { return Qb[Vb.id]; })) {
var Rb = i(Jb.pluvial); delete Rb.periodoRetorno_anos; Rb.situacao = "sem_extravasamento";
Rb.calhas = Rb.calhas.filter(function (Vb) { return Qb[Vb.id]; });
Rb.areas = Rb.areas.filter(function (Vb) { return Vb.destino && Qb[Vb.destino.calha]; });
var Sb = Ib.contexto(), Tb = null;
try { Tb = Hb.calcular({ pluvial: Rb }, Sb, { trechos: [] }); } catch (Vb) { Tb = null; }
if (Tb && Tb.intensidade && Tb.intensidade.valor_mm_h != null) {
var Ub = {}; e(Tb.calhas).forEach(function (Vb) { Vb.intensidade_mm_h = Tb.intensidade.valor_mm_h; Vb.periodoRetorno_anos = Ob; Ub[Vb.id] = Vb; });
Mb.calhas = Mb.calhas.map(function (Vb) { return Ub[Vb.id] || Vb; });
Mb.verificacoes = e(Mb.verificacoes).filter(function (Vb) { return !Qb[Vb.alvo]; }).concat(e(Tb.verificacoes).filter(function (Vb) { return Qb[Vb.alvo]; }));
Mb.premissas.push("calha embutida: T = " + Ob + " anos (o extravasamento cai dentro da edificação, NBR 10844 item 5.1.2 c) — I = " + Tb.intensidade.valor_mm_h + " mm/h");
if (Tb.status === "reprovado" || (Tb.status === "pendente" && Mb.status === "ok")) Mb.status = Tb.status;
}
}
return Mb;
}
var ga = [[100, 80], [150, 80], [150, 100], [200, 100], [200, 120], [250, 120], [300, 120], [300, 150], [400, 150], [500, 200]];
function ha(Fb, Gb, Hb) {
var Ib = null; Q(Fb).forEach(function (Pb) { if (String(Pb.id) === String(Gb)) Ib = Pb; });
if (!Ib) return { ok: false, motivo: "Calha não encontrada." };
for (var Jb = 0; Jb < ga.length; Jb++) {
var Kb = i({ calhasEmbutidas: Fb.calhasEmbutidas, bordas: Fb.bordas, telhados: Fb.telhados, condutores: Fb.condutores });
var Lb = ga[Jb][0] / 1000, Mb = ga[Jb][1] / 1000;
e(Kb.calhasEmbutidas).forEach(function (Pb) { if (String(Pb.id) === String(Gb)) { Pb.larguraEf = Lb; Pb.alturaEf = Mb; Pb.laminaMm = null; } });
e(Kb.bordas).forEach(function (Pb) { if (String(Pb.id) === String(Gb)) { Pb.larguraEf = Lb; Pb.alturaEf = Mb; } });
var Nb = fa(Kb, Hb);
if (!Nb.ok) return Nb;
var Ob = Nb.calhas.filter(function (Pb) { return String(Pb.id) === String(Gb); })[0];
if (!Ob || Ob.capacidade_l_min == null || Ob.vazaoProjeto_l_min == null) return { ok: true, pendente: true, motivo: "Sem vazão ou capacidade (cidade fora da tabela, intensidade sem fonte ou calha sem condutor): ver pendências.", resultado: Nb };
if (Ob.vazaoProjeto_l_min <= Ob.capacidade_l_min) return { ok: true, baseMm: ga[Jb][0], alturaMm: ga[Jb][1], capacidade_l_min: Ob.capacidade_l_min, vazaoProjeto_l_min: Ob.vazaoProjeto_l_min, resultado: Nb };
}
return { ok: true, nenhuma: true, motivo: "Nenhuma das seções candidatas (até 500 × 200 mm) passa: aumente a declividade ou ponha mais condutores.", resultado: null };
}
function ia(Fb) {
var Gb = {}; ["cidade", "obra", "cliente", "situacao", "periodoRetorno_anos", "intensidade_mm_h", "fonteIntensidade", "material", "telhado", "ligarHidro", "calhaBeiral"].forEach(function (Hb) { if (Fb && Fb[Hb] != null) Gb[Hb] = Fb[Hb]; });
return Gb;
}
function ja(Fb, Gb) {
var Hb = [], Ib = Q(Fb), Jb = {};
e(Fb && Fb.condutores).forEach(function (Pb) { Jb[String(Pb.calha)] = (Jb[String(Pb.calha)] || 0) + 1; });
function Kb(Pb, Qb) {
var Rb = { op: Pb.tipo === "embutida" ? "calha" : "borda", id: Pb.id }; Object.keys(Qb).forEach(function (Sb) { Rb[Sb] = Qb[Sb]; }); return Rb;
}
e(Fb && Fb.platibandas).forEach(function (Pb) {
if (!Pb || !Pb.herdar || !e(Pb.avisos).some(function (Tb) { return /não tem\(êm\) parede embaixo/.test(Tb); })) return;
var Qb = []; (e(Pb.avisos).join(" ").match(/aresta\(s\) ([0-9, ]+) não/) || [null, ""])[1].split(",").forEach(function (Tb) { var Ub = parseInt(Tb, 10); if (isFinite(Ub)) Qb.push(Ub - 1); });
var Rb = []; e(Fb.telhados).forEach(function (Tb) { if (String(Tb.id) === String(Pb.telhado)) e(Tb.arestasCalc).forEach(function (Ub) { if (Qb.indexOf(Ub.orig) < 0) Rb.push(Ub.orig); }); });
var Sb = [{ id: "padrao", texto: "Usar a espessura padrão (" + m(v.espessura * 100, 0) + " cm) onde não há parede", muda: "a platibanda deixa de herdar a parede e fica com a espessura padrão em todas as arestas", ops: [{ op: "platibanda", id: Pb.id, herdar: false }] }];
if (Rb.length) Sb.unshift({ id: "so-onde-ha", texto: "Platibanda só onde há parede embaixo", muda: "a platibanda fica nas arestas " + Rb.map(function (Tb) { return Tb + 1; }).join(", ") + " e sai das demais", ops: [{ op: "platibanda", id: Pb.id, arestas: Rb }] });
Hb.push({ tipo: "platibanda-sem-parede", gravidade: "aviso", titulo: "Platibanda sem parede embaixo em " + (Qb.length === 1 ? "uma aresta" : Qb.length + " arestas"),
texto: "A platibanda copia o material e a posição da parede em que assenta, e nessa(s) aresta(s) não achei parede paralela e encostada ao contorno do telhado.", solucoes: Sb, pecas: [Pb.id] });
});
e(Fb && Fb.platibandas).forEach(function (Pb) {
var Qb = Pb && Pb.ok && Pb.herdar && Pb.herancaParcial; if (!Qb) return;
var Rb = [Pb.id], Sb = [];
Qb.mistas.forEach(function (Ub) { Sb.push("na aresta " + Ub.aresta + " há paredes diferentes (" + Ub.paredes.join("; ") + "): a platibanda segue a " + Ub.segue + " na aresta toda e cada parede é orçada pelo trecho dela"); Rb = Rb.concat(Ub.ids); });
Qb.parciais.forEach(function (Ub) { Sb.push("na aresta " + Ub.aresta + " a parede cobre só " + m(Ub.coberto) + " de " + m(Ub.L) + " m e a platibanda corre a aresta toda"); Rb = Rb.concat(Ub.ids); });
Qb.curvas.forEach(function (Ub) { Sb.push("na aresta " + Ub.aresta + " a parede " + Ub.ids.join(", ") + " é curva e a platibanda fica reta pela corda"); Rb = Rb.concat(Ub.ids); });
var Tb = [{ id: "padrao", texto: "Usar a espessura padrão (" + m(v.espessura * 100, 0) + " cm) e não herdar a parede", muda: "a platibanda deixa de herdar a parede em todas as arestas", ops: [{ op: "platibanda", id: Pb.id, herdar: false }] },
{ id: "manual", texto: "Ajustar as paredes: um tipo só por aresta, parede na aresta toda, ou o contorno do telhado acompanhando a curva", ops: [] }];
Hb.push({ tipo: "platibanda-heranca-parcial", gravidade: "aviso", titulo: "Platibanda herdando a parede só em parte", texto: "A platibanda copia a parede de baixo, mas " + Sb.join("; ") + ".", solucoes: Tb,
pecas: Rb.filter(function (Ub, Vb) { return Rb.indexOf(Ub) === Vb; }) });
});
Ib.forEach(function (Pb) {
var Qb = Kb(Pb, {});
if (!Pb.cotaAuto) Hb.push({ tipo: "calha-cota", gravidade: "aviso", titulo: "Calha " + Pb.id + " fora da cota certa",
texto: "A calha ainda está numa altura só, sem o caimento até a descida, e a borda da telha não entra nela. Na cota certa a telha avança " + m(D * 100, 0) + " cm dentro da calha, a borda da calha fica " + m(E * 100, 0) + " cm abaixo da telha e o fundo cai " + m(F, 1) + " % (NBR 10844, item 5.5.2) até a descida.",
solucoes: [{ id: "cota", texto: "Pôr a calha na cota certa", muda: "a calha desloca " + m(D * 100, 0) + " cm para dentro do beiral e ganha o caimento até a(s) descida(s)", ops: [Kb(Pb, { cotaAuto: true })] }], pecas: [Pb.id] });
if (!Jb[String(Pb.id)] && Pb.semDescida) {
var Rb = $({ condutores: [], calhasEmbutidas: Fb.calhasEmbutidas, bordas: Fb.bordas, telhados: Fb.telhados }, { porCalha: 2 }).filter(function (Ub) { return String(Ub.calha) === String(Pb.id); });
Hb.push({ tipo: "calha-descida-no-hidro", gravidade: "aviso", titulo: "Calha " + Pb.id + ": a descida é do projeto hidrossanitário",
texto: "A calha tem o bocal (caimento de " + m(F, 1) + " % até ele), mas o tubo de queda não está neste modelo: ele entra no projeto hidrossanitário. Sem a descida, a água não tem para onde ir.",
solucoes: [{ id: "descidas", texto: "Lançar 2 descidas nas extremidades", muda: "2 condutores verticais ligados à calha (o DN sai do cálculo da NBR 10844)", ops: Rb }], pecas: [Pb.id] });
} else if (!Jb[String(Pb.id)]) {
var Sb = $({ condutores: [], calhasEmbutidas: Fb.calhasEmbutidas, bordas: Fb.bordas, telhados: Fb.telhados }, { porCalha: 2 }).filter(function (Ub) { return String(Ub.calha) === String(Pb.id); });
Hb.push({ tipo: "calha-sem-descida", gravidade: "erro", titulo: "Calha " + Pb.id + " sem descida",
texto: "Sem descida a água da calha não tem para onde ir: a calha enche e transborda. A descida (condutor vertical) é o bocal onde o fundo da calha termina.",
solucoes: [{ id: "descidas", texto: "Lançar 2 descidas nas extremidades", muda: "2 condutores verticais ligados à calha (o DN sai do cálculo da NBR 10844)", ops: Sb }], pecas: [Pb.id] });
}
var Tb = Pb.declividadePct;
if (Tb != null && Tb < F - 1e-9) Hb.push({ tipo: "calha-declividade", gravidade: "erro", titulo: "Calha " + Pb.id + " com declividade de " + m(Tb, 2) + " %",
texto: "A NBR 10844 (item 5.5.2) pede declividade mínima de " + m(F, 1) + " % e uniforme: abaixo disso a água empoça no fundo.",
solucoes: [{ id: "decl", texto: "Declividade de " + m(F, 1) + " %", muda: "a declividade da calha passa de " + m(Tb, 2) + " % para " + m(F, 1) + " %", ops: [Kb(Pb, { declividadePct: F })] }], pecas: [Pb.id] });
});
var Lb = {}; Object.keys(Gb || {}).forEach(function (Pb) { Lb[Pb] = Gb[Pb]; }); Lb.comoGerador = true;
var Mb = Ib.length ? fa(Fb, Lb) : null;
if (Mb && Mb.ok && Mb.intensidade && Mb.intensidade.valor_mm_h != null) e(Mb.calhas).forEach(function (Pb) {
if (Pb.capacidade_l_min == null || Pb.vazaoProjeto_l_min == null || Pb.vazaoProjeto_l_min <= Pb.capacidade_l_min) return;
var Qb = Ib.filter(function (Wb) { return String(Wb.id) === String(Pb.id); })[0]; if (!Qb) return;
var Rb = [], Sb = ha(Fb, Pb.id, Lb);
if (Sb && Sb.ok && Sb.baseMm) Rb.push({ id: "secao", texto: "Seção " + Sb.baseMm + " × " + Sb.alturaMm + " mm", muda: "a calha passa para " + Sb.baseMm + " × " + Sb.alturaMm + " mm: capacidade " + m(Sb.capacidade_l_min, 0) + " L/min ≥ vazão " + m(Sb.vazaoProjeto_l_min, 0) + " L/min",
ops: [Kb(Qb, { largura: Sb.baseMm / 1000, altura: Sb.alturaMm / 1000 })] });
var Tb = null; if (Gb && Gb.ops) { try { Tb = pb(Gb.ops, ia(Gb)); } catch (Wb) { Tb = null; } }
if (Tb && Tb.ok) {
var Ub = 0; e(Tb.calhas).forEach(function (Wb) { Ub += Wb.descidas.length; });
Rb.push({ id: "recalcular", texto: "Recalcular calha e descidas pela NBR 10844", muda: e(Tb.calhas).length + " calha(s) e " + Ub + " descida(s) refeitas: seção, número de descidas e DN pelo ábaco; cada calha passa na capacidade", ops: Tb.ops });
}
if (Gb && Gb.ops) {
var Vb = b("BimEdit", "./bimedit.js");
Rb = Rb.filter(function (Wb) {
try {
var Xb = fa(Vb.aplicar(Vb.sanear(Gb.ops.concat(Wb.ops))), Lb), Yb = e(Xb.calhas).filter(function (Zb) { return String(Zb.id) === String(Pb.id); })[0];
return !!Yb && Yb.capacidade_l_min != null && Yb.vazaoProjeto_l_min != null && Yb.vazaoProjeto_l_min <= Yb.capacidade_l_min;
} catch (Zb) { return false; }
});
}
if (!Rb.length) Rb.push({ id: "manual", texto: "Divida a calha em dois trechos com descida própria, aumente a declividade ou use uma calha maior que 500 × 200 mm", ops: [] });
Hb.push({ tipo: "calha-capacidade", gravidade: "erro", titulo: "Calha " + Pb.id + " não comporta a chuva",
texto: "Pela NBR 10844 a vazão de projeto da calha é " + m(Pb.vazaoProjeto_l_min, 0) + " L/min e a seção atual leva só " + m(Pb.capacidade_l_min, 0) + " L/min (intensidade " + m(Pb.intensidade_mm_h != null ? Pb.intensidade_mm_h : Mb.intensidade.valor_mm_h, 0) + " mm/h" + (Pb.periodoRetorno_anos ? ", T = " + Pb.periodoRetorno_anos + " anos: calha embutida" : "") + "): a calha transborda.",
solucoes: Rb, pecas: [Pb.id] });
});
var Nb = b("BimDescida", "./bimdescida.js");
if (Nb) Nb.noMeioDoAmbiente(Fb).forEach(function (Pb) {
var Qb = Nb.paraParede(Fb, Pb.id, Gb && Gb.ops, Gb);
Hb.push({ tipo: "descida-no-ambiente", gravidade: "aviso", titulo: "Descida " + Pb.id + " no meio do ambiente " + Pb.ambiente, texto: "O tubo de queda da calha desce solto dentro de " + Pb.ambiente + ", longe da parede. Use \"Posicionar descida\" e clique onde ele deve descer.",
solucoes: Qb && Qb.ok ? [{ id: "parede", texto: "Levar a descida para a parede mais perto", muda: Qb.texto, ops: Qb.ops }] : [], pecas: [Pb.id] });
});
if (Nb) Nb.bocalLonge(Fb).forEach(function (Pb) {
var Qb = e(Gb && Gb.ops).length ? Nb.reposicionar(Gb.ops, Pb.id, Pb.ponto, Gb) : null;
Hb.push({ tipo: "descida-bocal-longe", gravidade: "aviso", titulo: "Descida " + Pb.id + ": a ligação até o tubo está " + m(Pb.sobra) + " m mais comprida que o preciso", texto: "O telhado (ou a calha) mudou depois que a descida foi posicionada: o bocal ficou longe do tubo.",
solucoes: Qb && Qb.ok && !Qb.rua ? [{ id: "bocal", texto: "Trazer o bocal para o ponto da calha mais perto do tubo", muda: Qb.texto, ops: Qb.ops }] : [], pecas: [Pb.id] });
});
var Ob = a.BimTelhadoParam;
e(Fb && Fb.telhados).forEach(function (Pb) {
if (!Pb || !Pb.ok || !Pb.conjunto || !Pb.pacote || !Pb.pacote.ok) return;
e(Pb.pacote.conjunto && Pb.pacote.conjunto.pendencias).concat(Ob && Ob.pendenciasMembros ? Ob.pendenciasMembros(Fb, Pb) : []).forEach(function (Rb) {
var Sb = e(Rb.solucoes).map(function (Tb) {
var Ub = { id: Tb.id, texto: Tb.texto, muda: Tb.muda, ops: [] };
if (Tb.id === "refazer-verificacao" && Ob && Ob.refazerVerificacao) { var Vb = Ob.refazerVerificacao(Fb, Pb.id, {}); if (Vb && Vb.op) Ub.ops = [Vb.op]; }
if (Tb.id === "ajustar-forro" && Ob && Ob.opsAjustarForro) Ub.ops = Ob.opsAjustarForro(Fb, Pb) || [];
return Ub;
});
Hb.push({ tipo: Rb.tipo, gravidade: Rb.gravidade === "alta" ? "erro" : "aviso", titulo: "Telhado " + Pb.id + ": " + Rb.titulo, texto: Rb.texto, solucoes: Sb, pecas: [String(Pb.id)] });
});
var Qb = Ob && Ob.foraDoTotalDe ? Ob.foraDoTotalDe(Pb, Fb) : [];
if (Qb.length) Hb.push({ tipo: "telhado-param-fora-do-total", gravidade: "aviso", titulo: "Telhado " + Pb.id + ": " + Qb.length + " peça(s) FORA do total do orçamento",
texto: Qb.map(function (Rb) { return Rb.peca + " (" + m(Rb.qtd, 2) + " " + Rb.un + "): " + Rb.motivo; }).join(". ") + ". O total do orçamento NÃO inclui essas peças.", solucoes: [], pecas: [String(Pb.id)] });
});
return { ok: true, problemas: Hb, calculo: Mb && Mb.ok ? { status: Mb.status, intensidade: Mb.intensidade } : null, pendencias: Mb && Mb.ok ? Mb.pendencias : [] };
}
function ka(Fb) { return f(Fb && Fb.faseCriada).trim().toLowerCase() === "existente"; }
function la(Fb, Gb, Hb, Ib, Jb, Kb, Lb) {
var Mb = { grupo: Fb, item: Gb, un: Hb, qtd: g(Ib), sinapi: Jb || null, orcarAParte: !Jb, obs: Kb || null };
if (Lb) Object.keys(Lb).forEach(function (Nb) { Mb[Nb] = Lb[Nb]; });
return Mb;
}
function ma(Fb, Gb) {
Gb = Gb || {}; var Hb = [], Ib = [], Jb = n();
e(Fb && Fb.telhados).forEach(function ($b) {
if (!$b || !$b.ok) return;
var ac = Jb && Jb.telha ? Jb.telha($b.tipoId) : null, bc = "Telhamento — " + f($b.tipoTelhado && $b.tipoTelhado.rotulo);
if (ac && ac.familia === "fibrocimento") {
var cc = 0, dc = 0;
e($b.aguasCalc).forEach(function (ec) { if (Jb.pctGraus(c(ec.inclinacao, 0)) <= 10 + 1e-9) cc += ec.area; else dc += ec.area; });
if (cc > 0) Hb.push(la("Cobertura", bc + " (até 10°, recobrimento 1 1/4 de onda)", "m²", cc, s("telhaFibroAte10"), null, { telhado: $b.id }));
if (dc > 0) Hb.push(la("Cobertura", bc + " (acima de 10°, recobrimento 1/4 de onda)", "m²", dc, s("telhaFibroAcima10"), null, { telhado: $b.id }));
if (c($b.cumeeira, 0) > 0) Hb.push(la("Cobertura", "Cumeeira da telha de fibrocimento", "m", $b.cumeeira, s("cumeeiraFibro"), null, { telhado: $b.id }));
} else if (ac && ac.familia === "sanduiche") {
Hb.push(la("Cobertura", bc, "m²", $b.area, s("telhaSanduiche"), "composição aproximada (telha termoacústica 30 mm); face inferior efeito madeira e peso da telha: " + (ac.faceInferior ? ac.faceInferior.fonte : "não verificado"), { telhado: $b.id }));
if (c($b.cumeeira, 0) > 0) Hb.push(la("Cobertura", "Cumeeira da telha sanduíche", "m", $b.cumeeira, null, "cumeeira de telha sanduíche: sem composição na base", { telhado: $b.id }));
} else Hb.push(la("Cobertura", bc, "m²", $b.area, null, "tipo sem composição SINAPI mapeada", { telhado: $b.id }));
if (c($b.espigao, 0) > 0) Hb.push(la("Cobertura", "Espigão", "m", $b.espigao, null, "sem composição na base", { telhado: $b.id }));
if (c($b.rincao, 0) > 0) Hb.push(la("Cobertura", "Rincão", "m", $b.rincao, null, "sem composição na base", { telhado: $b.id }));
if (ac) e($b.avisos).forEach(function (ec) { Ib.push("Telhado " + $b.id + ": " + ec); });
});
e(Fb && Fb.platibandas).forEach(function ($b) {
if (!$b || !$b.ok) return;
if (ka($b)) { Ib.push("Platibanda " + $b.id + ": fase Existente — fora do orçamento de construção."); return; }
if ($b.herdar && e($b.camadas).length) {
$b.camadas.forEach(function (ac) {
Hb.push(la("Platibanda", ac.rotulo + " — platibanda (" + (ac.face === "nucleo" ? "núcleo" : "face " + ac.face) + ", e = " + m(c(ac.e, 0) * 100, 1) + " cm)", "m²", ac.area, null,
"mesma camada da parede de baixo (" + $b.paredesBase.join(", ") + ")" + (ac.servico ? ": serviço \"" + ac.servico + "\"" : "") + "; altura " + m($b.altura) + " m, " + m($b.volume, 3) + " m³ de platibanda", { platibanda: $b.id, servico: ac.servico || null, orcarAParte: true }));
});
} else Hb.push(la("Platibanda", "Platibanda de alvenaria, e = " + m($b.espessuraEf * 100, 0) + " cm", "m²", $b.area, null, "altura " + m($b.altura) + " m, " + m($b.comprimento) + " m de comprimento, " + m($b.volume, 3) + " m³; a alvenaria e o revestimento das duas faces (" + m($b.areaFaces) + " m²) saem da composição de parede da obra", { platibanda: $b.id }));
if ($b.rufoCapa) Hb.push(la("Platibanda", "Rufo de capa (chapim) — " + $b.rufoCapa.obs, "m", $b.rufoCapa.comprimento, $b.rufoCapa.sinapi, null, { platibanda: $b.id }));
if ($b.contraRufo) Hb.push(la("Platibanda", "Contra-rufo — " + $b.contraRufo.obs, "m", $b.contraRufo.comprimento, $b.contraRufo.sinapi, null, { platibanda: $b.id }));
});
e(Fb && Fb.calhasEmbutidas).forEach(function ($b) {
if (!$b || !$b.ok) return;
Hb.push(la("Calha e descidas", "Calha embutida de chapa galvanizada — " + $b.obsSinapi, "m", $b.comprimento, $b.sinapi, "seção " + m($b.larguraEf * 100, 0) + " × " + m($b.alturaEf * 100, 0) + " cm, declividade " + m($b.declividadeEf, 2) + "%", { calha: $b.id }));
});
e(Fb && Fb.bordas).forEach(function ($b) {
if (!$b || !$b.ok) return;
if ($b.tipoBorda === "calha") {
var ac = Gb.calhaBeiral === "pvc", bc = O($b.larguraEf, $b.alturaEf + ($b.perfil ? c($b.perfil.desnivel, 0) : 0)), cc = t(r, bc, "dev");
if (ac) Hb.push(la("Calha e descidas", "Calha de beiral semicircular de PVC DN 125 (inclui cabeceiras, emendas, bocais e suportes)", "m", $b.comprimento, s("calhaPvc125"), "calha de beiral: seção a confirmar pelo cálculo pluvial", { calha: $b.id }));
else Hb.push(la("Calha e descidas", "Calha de beiral de chapa galvanizada — " + (cc ? "desenvolvimento " + Math.round(cc.dev * 100) + " cm (necessário " + Math.round(bc * 100) + " cm)" : "desenvolvimento " + Math.round(bc * 100) + " cm sem composição"), "m", $b.comprimento, cc ? s(cc.ref) : null, null, { calha: $b.id }));
} else if ($b.tipoBorda === "rufo" || $b.tipoBorda === "testeira" || $b.tipoBorda === "intradorso") {
var dc = { rufo: "Rufo de beiral/empena", testeira: "Testeira", intradorso: "Intradorso (forro do beiral)" }[$b.tipoBorda];
Hb.push(la("Cobertura", dc, $b.tipoBorda === "intradorso" ? "m²" : "m", $b.tipoBorda === "intradorso" ? $b.area : $b.comprimento, null, "corte/composição não definidos no tipo de borda: orçar à parte", { borda: $b.id }));
}
});
e(Fb && Fb.rufosEncontro).forEach(function ($b) {
if (!$b || !$b.ok || !$b.encontros.length) return;
var ac = $b.corteContraInfo || {}, bc = e($b.pecasRufo).some(function (kc) { return !!kc.sinapi; }), cc = na.fixacao;
function dc(kc) { return kc && kc.padronizado ? "corte padronizado " + (kc.insumo ? "(insumo SINAPI " + kc.insumo + ") " : "") + "— " + kc.fonte : "corte sob medida (nenhum corte padronizado da bitola cobre o desenvolvimento): orçar à parte"; }
e($b.pecasRufo).forEach(function (kc) {
Hb.push(la("Cobertura", "Rufo de encontro com parede (" + kc.posicoes.join(", ") + ") — " + $b.chapa + ", corte " + m(kc.corte * 100, 0) + " cm", "m", kc.comprimento, kc.sinapi,
dc(kc.info) + "; dobras: " + kc.dobras.fonte + "; " + $b.obsChapa, { rufo: $b.id }));
});
Hb.push(la("Cobertura", "Contrarrufo embutido na parede — " + $b.chapa + ", corte " + m($b.corteContraEf * 100, 0) + " cm", "m", $b.comprimentoContra, $b.sinapiContra,
"desenvolvimento do contrarrufo " + oa.obs + " (" + na.contrarrufo.semFonte.split(".")[0] + "); recobrimento mínimo de " + m(c(na.contrarrufo.recobrimentoM, 0) * 100, 0) + " cm sobre o rufo (" + na.contrarrufo.recobrimentoFonte + "); " + dc(ac) + "; " + $b.obsChapa, { rufo: $b.id }));
Hb.push(la("Cobertura", "Chapa do rufo e do contrarrufo (massa)", "kg", $b.kgRufo + $b.kgContra, null, "conferência de compra: corte × massa da chapa (" + $b.obsChapa + ") × " + m(cc.rufoMPorM, 2) + " m de chapa por metro (perda de " + cc.perdaPct + "% — " + cc.fonte + ")", { rufo: $b.id, somar: false }));
var ec = $b.fixacaoAParte, fc = g(c($b.comprimentoRufo, 0) + c($b.comprimentoContra, 0));
var gc = ec ? ec.metros > 1e-9 : !bc, hc = ec && gc ? ec : $b.fixacao, ic = ec ? g(fc - ec.metros) : 0;
var jc = !gc ? "incluso na composição SINAPI do rufo (só conferência, não somar) — coeficiente por metro: " + cc.fonte
: "coeficiente por metro: " + cc.fonte + (ic > 1e-9 ? "; só os " + m(ec.metros) + " m sem composição (os " + m(ic) + " m pela composição SINAPI já a incluem)" : "");
Hb.push(la("Cobertura", "Rebite de repuxo de alumínio Ø3,2 × 8 mm", "un", hc.rebites, null, jc, { rufo: $b.id, somar: gc }));
Hb.push(la("Cobertura", "Prego de aço inox 18 × 27 (rufo sobre estrutura de madeira)", "un", hc.pregos, null, jc, { rufo: $b.id, somar: gc }));
Hb.push(la("Cobertura", "Selante PU, cartucho 310 ml — cordão em todo o encontro com a parede (" + m(hc.selanteM) + " m)", "un", hc.selanteCartuchos, null, jc, { rufo: $b.id, somar: gc }));
Hb.push(la("Cobertura", "Solda de estanho 50/50 (emendas)", "kg", hc.soldaKg, null, jc, { rufo: $b.id, somar: gc }));
Hb.push(la("Cobertura", "Fixação do contrarrufo — " + f(cc.bucha).toLowerCase(), "un", $b.fixacao.parafusoBucha, null,
"insumo: " + cc.buchaFonte + "; espaçamento de " + m(oa.espBucha * 100, 0) + " cm " + oa.obs + " (o SINAPI não dá; a Isoeste usa 500 mm no acessório dela)", { rufo: $b.id }));
});
e(Fb && Fb.condutores).forEach(function ($b) {
if (!$b || !$b.ok) return;
if ($b.noHidro) { Hb.push(la("Calha e descidas", "Condutor vertical (descida) PVC série R DN " + $b.dnEf + " — no sistema pluvial do hidro", "m", c($b.comprimentoTubo, $b.alturaM), null, "o tubo é o trecho " + $b.trecho + " do sistema pluvial (quantitativo do hidrossanitário): aqui só conferência, não somar", { condutor: $b.id, somar: false, orcarAParte: false })); return; }
Hb.push(la("Calha e descidas", "Condutor vertical (descida) de PVC série R, DN " + ($b.dnEf != null ? $b.dnEf : "a dimensionar"), "m", c($b.comprimentoTubo, $b.alturaM), null,
$b.dnEf != null ? "ver a composição pluvial do cálculo hidrossanitário (tubo|pvc_serie_r|pluvial:prumada|" + $b.dnEf + ")" : "DN pendente do cálculo pluvial", { condutor: $b.id }));
});
var Kb = b("BimTelhadoEstrut", "./bimtelhadoestrut.js"); if (Kb && Kb.quantitativo) { var Lb = Kb.quantitativo(Fb, Gb); Lb.itens.forEach(function ($b) { Hb.push($b); }); Lb.avisos.forEach(function ($b) { Ib.push($b); }); }
var Mb = false, Nb = 0;
var Ob = false, Pb = false, Qb = null, Rb = false;
var Sb = b("WoodFrameQuadro", "./woodframequadro.js");
if (Sb && Sb.quantitativo) {
var Tb = Gb, Ub = b("WoodFrameCalc", "./woodframecalc.js");
if (!Gb.calculo && Ub && Ub.ultimo && Ub.ultimo()) {
var Vb = Ub.ultimo(), Wb = false;
try { Wb = Ub.vigente(Fb, Sb.vaosDasParedes(Fb, Gb), Vb); } catch ($b) { Wb = false; }
if (Wb) { Tb = {}; Object.keys(Gb).forEach(function ($b) { Tb[$b] = Gb[$b]; }); Tb.calculo = Vb; }
else Rb = true;
}
var Xb = Sb.quantitativo(Fb, Tb); Xb.itens.forEach(function ($b) { Hb.push($b); }); Xb.avisos.forEach(function ($b) { Ib.push($b); }); Mb = !!Xb.parcial; Nb = Xb.semPreco || 0; Ob = !!Xb.preliminar; Pb = !!Xb.calculado; Qb = Xb.total || null;
if (Rb) {
Ob = true; Xb.itens.forEach(function ($b) { $b.preliminar = true; });
Ib.unshift("PRELIMINAR: o cálculo estrutural do Wood Frame está DESATUALIZADO (o modelo, o topo do telhado ou os vãos mudaram depois dele) e NÃO foi usado no orçamento: calcule de novo.");
}
}
var Yb = b("BimForroDrywall", "./bimforrodrywall.js"); if (Yb && Yb.quantitativo) { var Zb = Yb.quantitativo(Fb, Gb); Zb.itens.forEach(function ($b) { Hb.push($b); }); Zb.avisos.forEach(function ($b) { Ib.push($b); }); }
var _b = {};
Hb.forEach(function ($b) { var ac = $b.item + "|" + $b.un; _b[$b.grupo] = (_b[$b.grupo] || 0) + 1; void ac; });
return { itens: Hb, avisos: Ib, base: o.base, contagemPorGrupo: _b,
comCodigo: Hb.filter(function ($b) { return !!$b.sinapi && !$b.informativo; }).length, aParte: Hb.filter(function ($b) { return $b.orcarAParte; }).length,
parcial: Mb, semPrecoWoodFrame: Nb, woodFramePreliminar: Ob, woodFrameCalculado: Pb, woodFrameTotal: Qb };
}
var na = {"versaoAbaco":"2026-10-20.1","versaoRufos":"2026-10-20.1","abaco":{"fonte":"ABNT NBR 10844:1989 - Instalacoes prediais de aguas pluviais, Figura 3 e itens 5.6.3-5.6.4, página 8 do PDF de consulta","tipoFonte":"primária (digitalizada do ábaco)","exemplarLicenciado":false,"incerteza":"estimada +-15 a 20 L/min (cerca de +-2 a 3 %) por leitura do desenho (espessura do traco ~10 L/min, calibracao dos eixos, ajuste); em regioes de curvas muito proximas (D<65 mm, L<=1,5 m) pode chegar a +-30 L/min. Nao usar abaixo do diametro interno minimo da norma (70 mm, item 5.6.3).","regra":"5.6.4.1: levantar vertical por Q ate interceptar as curvas de H e L; transportar a intersecao MAIS ALTA ate o eixo D; adotar o diametro nominal cujo diametro interno seja >= D. Equivale a Q_max(D) = min(Q_curva_H(D), Q_curva_L(D)).","diFonte":"diametro interno aproximado = dem - 2 x espessura minima (serie reforcada SR), de dados-fonte/hidro/normas/tubos-pvc.json (NBR 5688:2018, primaria, exemplarLicenciado false): DN75 = 75,5 - 2x2,0 = 71,5 mm; DN100 = 101,6 - 2x2,5 = 96,6 mm; DN150 = 150,0 - 2x3,6 = 142,8 mm; DN50 ~ 47 mm (abaixo do minimo de 70 mm); DN200 ~ 191 mm (fora do abaco, max 150 mm). Serie normal da 0,5 a 1 mm a mais de diametro interno.","versao":"2026-10-20.1","aresta_viva":{"H":[{"H":50,"pts":[[50,385],[55,405],[60,430],[65,450],[70,470],[75,495],[80,515],[85,540],[90,560],[95,585],[100,605],[105,630],[110,650],[115,670],[120,695],[125,715],[130,740],[135,760],[140,785],[145,805],[150,830]]},{"H":60,"pts":[[50,540],[55,565],[60,595],[65,620],[70,650],[75,675],[80,705],[85,735],[90,760],[95,790],[100,815],[105,845],[110,870],[115,900],[120,930],[125,955],[130,985],[135,1010],[140,1040],[145,1065],[150,1095]]},{"H":70,"pts":[[55,760],[60,795],[65,830],[70,865],[75,900],[80,935],[85,975],[90,1010],[95,1045],[100,1080],[105,1115],[110,1150],[115,1185],[120,1220],[125,1255],[130,1290],[135,1325],[140,1365],[145,1400],[150,1435]]},{"H":80,"pts":[[65,1075],[70,1120],[75,1160],[80,1205],[85,1250],[90,1290],[95,1335],[100,1375],[105,1420],[110,1460],[115,1505],[120,1545],[125,1590],[130,1635],[135,1675],[140,1720],[145,1760]]},{"H":90,"pts":[[75,1455],[80,1510],[85,1560],[90,1615],[95,1665],[100,1715],[105,1770],[110,1820],[115,1870],[120,1925],[125,1975],[130,2025],[135,2075],[140,2130],[145,2180],[150,2230]]},{"H":100,"pts":[[80,1850],[85,1915],[90,1975],[95,2035],[100,2095],[105,2155],[110,2215],[115,2280],[120,2340],[125,2400],[130,2460],[135,2520],[140,2580],[145,2640],[150,2695]]}],"L":[{"L":0.3,"pts":[[55,215],[60,265],[65,320],[70,385],[75,450],[80,530],[85,610],[90,700],[95,795],[100,900],[105,1005],[110,1120],[115,1240],[120,1365],[125,1495],[130,1635],[135,1775],[140,1920],[145,2075]]},{"L":0.6,"pts":[[50,220],[55,275],[60,335],[65,400],[70,470],[75,545],[80,630],[85,720],[90,820],[95,925],[100,1035],[105,1155],[110,1280],[115,1415],[120,1555],[125,1705],[130,1865],[135,2030],[140,2205],[145,2390],[150,2585]]},{"L":1,"pts":[[50,255],[55,320],[60,390],[65,465],[70,550],[75,640],[80,740],[85,845],[90,960],[95,1080],[100,1205],[105,1345],[110,1490],[115,1640],[120,1800],[125,1970],[130,2150]]},{"L":1.5,"pts":[[50,285],[55,360],[60,445],[65,535],[70,630],[75,735],[80,845],[85,960],[90,1090],[95,1220],[100,1365],[105,1515],[110,1675],[115,1850],[120,2030],[125,2225],[130,2430]]},{"L":2,"pts":[[50,315],[55,400],[60,495],[65,590],[70,695],[75,805],[80,925],[85,1050],[90,1190],[95,1335],[100,1490],[105,1660],[110,1840],[115,2035],[120,2240],[125,2460]]},{"L":3,"pts":[[50,360],[55,455],[60,555],[65,665],[70,780],[75,905],[80,1040],[85,1185],[90,1340],[95,1510],[100,1690],[105,1890],[110,2100],[115,2325]]},{"L":6,"pts":[[50,445],[55,550],[60,670],[65,800],[70,945],[75,1100],[80,1270],[85,1455],[90,1655],[95,1870],[100,2105]]},{"L":25,"pts":[[55,670],[60,830],[65,1005],[70,1200],[75,1410],[80,1645],[85,1895]]},{"L":null,"pts":[[55,745],[60,925],[65,1125],[70,1350],[75,1595],[80,1865]]}],"dn":[{"dn":75,"di":71.5},{"dn":100,"di":96.6},{"dn":150,"di":142.8}]},"funil":{"H":[{"H":50,"pts":[[50,440],[55,470],[60,495],[65,520],[70,550],[75,575],[80,605],[85,630],[90,655],[95,685],[100,710],[105,735],[110,765],[115,790],[120,815],[125,845],[130,870],[135,895],[140,925],[145,950],[150,975]]},{"H":60,"pts":[[50,635],[55,670],[60,705],[65,740],[70,770],[75,805],[80,840],[85,875],[90,905],[95,940],[100,975],[105,1005],[110,1040],[115,1075],[120,1110],[125,1140],[130,1175],[135,1210],[140,1245],[145,1275],[150,1310]]},{"H":70,"pts":[[60,915],[65,960],[70,1005],[75,1045],[80,1090],[85,1130],[90,1175],[95,1220],[100,1260],[105,1305],[110,1350],[115,1390],[120,1435],[125,1480],[130,1520],[135,1565],[140,1605],[145,1650],[150,1695]]},{"H":80,"pts":[[70,1295],[75,1350],[80,1405],[85,1460],[90,1515],[95,1570],[100,1620],[105,1675],[110,1730],[115,1785],[120,1840],[125,1890],[130,1945],[135,2000],[140,2055],[145,2110],[150,2160]]},{"H":90,"pts":[[80,1760],[85,1825],[90,1885],[95,1950],[100,2015],[105,2080],[110,2145],[115,2210],[120,2270],[125,2335],[130,2400],[135,2465],[140,2525],[145,2590]]},{"H":100,"pts":[[85,2215],[90,2290],[95,2365],[100,2435],[105,2510],[110,2585],[115,2660],[120,2735]]}],"L":[{"L":0.3,"pts":[[55,250],[60,310],[65,375],[70,445],[75,525],[80,610],[85,705],[90,800],[95,910],[100,1025],[105,1145],[110,1275],[115,1415],[120,1560],[125,1715],[130,1880],[135,2050],[140,2230]]},{"L":0.6,"pts":[[50,245],[55,310],[60,375],[65,450],[70,530],[75,620],[80,710],[85,815],[90,925],[95,1040],[100,1165],[105,1300],[110,1440],[115,1595],[120,1755],[125,1925],[130,2105],[135,2295]]},{"L":1,"pts":[[50,285],[55,355],[60,435],[65,520],[70,610],[75,710],[80,815],[85,930],[90,1055],[95,1185],[100,1320],[105,1470],[110,1625],[115,1790],[120,1970],[125,2155],[130,2350],[135,2555]]},{"L":1.5,"pts":[[50,320],[55,405],[60,495],[65,590],[70,690],[75,800],[80,920],[85,1045],[90,1180],[95,1320],[100,1475],[105,1635],[110,1810],[115,1995],[120,2195],[125,2405]]},{"L":2,"pts":[[50,355],[55,435],[60,530],[65,630],[70,740],[75,860],[80,990],[85,1125],[90,1275],[95,1430],[100,1595],[105,1770],[110,1955],[115,2145],[120,2350]]},{"L":3,"pts":[[55,490],[60,590],[65,705],[70,825],[75,960],[80,1105],[85,1265],[90,1435],[95,1615],[100,1810],[105,2015],[110,2235],[115,2470]]},{"L":6,"pts":[[50,460],[55,570],[60,690],[65,825],[70,975],[75,1135],[80,1315],[85,1505],[90,1715],[95,1940],[100,2185],[105,2440]]},{"L":25,"pts":[[50,555],[55,690],[60,845],[65,1015],[70,1205],[75,1420],[80,1660],[85,1930],[90,2225]]},{"L":null,"pts":[[50,590],[55,750],[60,925],[65,1125],[70,1345],[75,1595],[80,1870],[85,2180]]}],"dn":[{"dn":75,"di":71.5},{"dn":100,"di":96.6},{"dn":150,"di":142.8}]}},"chapas":{"galv24":{"gsg":24,"espessuraMm":0.64,"kgM2":5.12,"insumo":43106,"fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 43106"},"galv26":{"gsg":26,"espessuraMm":0.5,"kgM2":4,"insumo":11051,"fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 11051"},"galv22":{"gsg":22,"espessuraMm":0.8,"kgM2":6.4,"insumo":11049,"fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 11049"},"aluminio":{"espessuraMm":0.5,"larguraCm":30,"fonte":"DER-ES - Caderno de Especificacoes 0903 Rufos e Calhas (05/2025), servico 090314"}},"cortes":[{"corteCm":25,"mat":"galv24","insumo":40873,"peca":"rufo interno/externo (composicao 94231)","fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 40873"},{"corteCm":25,"mat":"galv26","insumo":1116,"peca":"rufo externo","fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 1116"},{"corteCm":28,"mat":"galv26","insumo":1115,"peca":"rufo externo","fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 1115"},{"corteCm":30,"mat":"galv26","insumo":null,"peca":"rufo externo/interno n. 26","fonte":"DER-ES - Caderno de Especificacoes 0903 Rufos e Calhas (05/2025), servico 090302"},{"corteCm":30,"mat":"aluminio","insumo":null,"peca":"rufo externo/interno de alumínio","fonte":"DER-ES - Caderno de Especificacoes 0903 Rufos e Calhas (05/2025), servico 090314"},{"corteCm":33,"mat":"galv26","insumo":1113,"peca":"rufo externo/interno (composicao 100327)","fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 1113"},{"corteCm":50,"mat":"galv26","insumo":1114,"peca":"rufo interno","fonte":"CAIXA - SINAPI, Fichas de Especificacao Tecnica de Insumos (09/2026), ficha 1114"}],"dobras":{"lateral":{"posicao":"encontro com parede/alvenaria - rufo lateral inferior","tipo":"telha metalica trapezoidal Kingspan Isoeste TP40","abaTelhaMm":270,"abaParedeMm":160,"dobrasMm":40,"desenvolvimentoMm":470,"desenvolvimentoSomado":false,"pecaMm":3000,"utilMm":2800,"fonte":"Kingspan Isoeste - Manual de Instalacao TP40 (rufos, pag. 20 a 27; cotas em mm lidas nos desenhos), p. 23"},"superior":{"posicao":"encontro superior com parede - rufo superior dentado","tipo":"Kingspan Isoeste TP40","abaTelhaMm":280,"abaParedeMm":160,"dobrasMm":20,"desenvolvimentoMm":460,"desenvolvimentoSomado":true,"pecaMm":1200,"utilMm":980,"fonte":"Kingspan Isoeste - Manual de Instalacao TP40 (rufos, pag. 20 a 27; cotas em mm lidas nos desenhos), p. 25"}},"fixacao":{"rufoMPorM":1.05,"perdaPct":5,"cartuchoPorM":0.0403226,"mPorCartucho":24.8,"pregosPorM":1.26,"rebitesPorM":1.25,"soldaKgPorM":0.045,"fonte":"CAIXA - SINAPI, Caderno Tecnico de Composicoes: Telhamento para Cobertura (06/2026), p. 63-65 (composicao 94231)","obs":"Coeficientes por m de rufo, conferidos no caderno (layout do PDF embaralha a coluna; item->coeficiente validado pela proporcao 33/25 = 1,32 entre 94231 e 100327). Considera fixacao sobre estrutura de MADEIRA; sobre alvenaria/concreto 'utilizar parafusos e buchas de nailon S-8 em substituicao aos pregos' (sem coeficiente publicado).","bucha":"BUCHA DE NYLON SEM ABA S8, COM PARAFUSO DE 4,80 X 50 MM","buchaFonte":"CAIXA - SINAPI, ficha de insumo 7583"},"contrarrufo":{"recobrimentoM":0.1,"recobrimentoFonte":"Eternit - Catalogo Tecnico Fibrocimento 2020/21 (rufo/contrarrufo das telhas de fibrocimento), p. 85 (leitura do desenho; confirmar com o catalogo)","juntaM":0.02,"juntaFonte":"CAIXA - SINAPI, Caderno Tecnico de Composicoes: Telhamento para Cobertura (06/2026), p. 119 (composicao 100435, item 8 Informacoes complementares)","semFonte":"Nenhuma fonte tecnica traz dobras/desenvolvimento do contrarrufo metalico (profundidade do rasgo, largura da aba). Orcamentos publicos citam 'rufo e contrarrufo' com corte de 15 a 60 cm (ver orcamentos_publicos_desenvolvimento_cm). O que ha de fonte:"},"semFonteRufos":["dobras e desenvolvimento do contrarrufo metalico (profundidade do rasgo e largura das abas)","dobras de rufo de oitao/empena especificas para telha ceramica/concreto (so ha rufos de acessorio de telha metalica)","rufo de encosto em laje, com dobras","rufo de cumeeira em chapa galvanizada n. 24/26 (so cumeeira lisa de telha metalica)","espacamento do parafuso+bucha S-8 em rufo de alvenaria (o SINAPI nao informa; Isoeste usa 500 mm em acessorio proprio)","espessura de rufo pre-pintado","tabela de bitolas dentro da NBR 7008 (texto nao lido); hipotese 0,70/0,55 mm nao confirmada","catalogo Brasilit (site bloqueia robo - HTTP 403); TCPO (pago); catalogos de calhas Tigre/Amanco/Wavin/Kennedy sem desenvolvimento/dobras em fonte aberta"]};
var oa = {
abaTelha: 0.10, abaParede: 0.15,
corteContra: 0.25,
espBucha: 0.50,
folga: 0.05,
obs: "valor de partida — conferir"
};
var pa = 2700;
var qa = {
galv24: { rotulo: "chapa de aço galvanizado nº 24", d: na.chapas.galv24, sinapi: { 25: "rufo25" } },
galv26: { rotulo: "chapa de aço galvanizado nº 26", d: na.chapas.galv26, sinapi: { 33: "rufo33" } },
aluminio: { rotulo: "chapa de alumínio", d: na.chapas.aluminio, sinapi: {} }
};
function ra(Fb) { return qa[Fb] && qa[Fb].d ? Fb : "galv24"; }
function sa(Fb) { var Gb = qa[ra(Fb)].d; return Gb.kgM2 != null ? Gb.kgM2 : Gb.espessuraMm / 1000 * pa; }
function ta(Fb) {
var Gb = qa[ra(Fb)].d;
return "e = " + m(Gb.espessuraMm, 2) + " mm" + (Gb.kgM2 != null ? ", " + m(Gb.kgM2, 2) + " kg/m²" : " (massa pela densidade do alumínio)") + " — " + Gb.fonte;
}
function ua(Fb, Gb) { var Hb = qa[ra(Fb)], Ib = Object.keys(Hb.sinapi).filter(function (Jb) { return Math.abs(Number(Jb) / 100 - Gb) < 1e-6; })[0]; return Ib ? s(Hb.sinapi[Ib]) : null; }
function va(Fb, Gb) { return Gb * sa(Fb) * na.fixacao.rufoMPorM; }
function wa(Fb, Gb) {
var Hb = na.cortes.filter(function (Ib) { return Ib.mat === ra(Fb) && Ib.corteCm / 100 >= Gb - 1e-9; });
if (Hb.length) return { corte: Hb[0].corteCm / 100, padronizado: true, insumo: Hb[0].insumo, peca: Hb[0].peca, fonte: Hb[0].fonte };
return { corte: Math.ceil(Gb * 100 - 1e-6) / 100, padronizado: false, insumo: null, peca: null, fonte: null };
}
function xa(Fb, Gb) {
var Hb = (Fb === "metalica" || Fb === "sanduiche") ? na.dobras[Gb === "superior" ? "superior" : "lateral"] : null;
if (Hb) return { abaTelha: Hb.abaTelhaMm / 1000, abaParede: Hb.abaParedeMm / 1000, desenvolvimento: Hb.desenvolvimentoMm / 1000, partida: false,
fonte: Hb.fonte + " — " + Hb.posicao + (Hb.desenvolvimentoSomado ? " (desenvolvimento = soma das cotas do desenho)" : "") };
return { abaTelha: oa.abaTelha, abaParede: oa.abaParede, desenvolvimento: oa.abaTelha + oa.abaParede, partida: true,
fonte: "dobras " + oa.obs + " (sem fonte para telha " + (Fb || "deste tipo") + "; as dobras com cota são de acessório de telha metálica)" };
}
function ya(Fb, Gb, Hb) {
var Ib = false;
for (var Jb = 0, Kb = Hb.length - 1; Jb < Hb.length; Kb = Jb++) {
var Lb = Hb[Jb], Mb = Hb[Kb];
if ((Lb.z > Gb) !== (Mb.z > Gb) && Fb < (Mb.x - Lb.x) * (Gb - Lb.z) / (Mb.z - Lb.z) + Lb.x) Ib = !Ib;
}
return Ib;
}
function za(Fb, Gb, Hb) {
var Ib = null;
e(Fb && Fb.aguasCalc).forEach(function (Jb) {
var Kb = Jb.plano || {};
e(Jb.pecas).forEach(function (Lb) {
if (!ya(Gb, Hb, e(Lb.pts))) return;
var Mb = c(Kb.a, 0) + c(Kb.bx, 0) * Gb + c(Kb.bz, 0) * Hb;
if (Ib == null || Mb < Ib.y) Ib = { y: Mb, fator: c(Jb.fator, 1) };
});
});
return Ib ? Ib.y + c(Fb.espessura, 0) * Ib.fator : null;
}
function Aa(Fb) { var Gb = 0; for (var Hb = 0, Ib = Fb.length; Hb < Ib; Hb++) { var Jb = Fb[Hb], Kb = Fb[(Hb + 1) % Ib]; Gb += Jb[0] * Kb[1] - Kb[0] * Jb[1]; } return Gb / 2; }
function Ba(Fb, Gb, Hb) {
Hb = Hb || {};
var Ib = [];
if (!Gb || !Gb.ok || Gb.modo !== "perimetro") return Ib;
var Jb = A(Gb), Kb = Jb.P, Lb = Kb.length, Mb = Aa(Kb) >= 0 ? 1 : -1, Nb = d(Number(Hb.folga)) ? Number(Hb.folga) : oa.folga;
var Ob = {};
e(Fb && Fb.platibandas).forEach(function (Zb) { if (Zb && Zb.ok && String(Zb.telhado) === String(Gb.id)) e(Zb.segs).forEach(function (_b) { Ob[_b.k] = true; }); });
var Pb = e(Fb && Fb.caixas).filter(function (Zb) { return Zb && Zb.tipo === "parede" && !Zb.anexarTopo && d(Number(Zb.comprimento)) && d(Number(Zb.altura)); });
for (var Qb = 0; Qb < Lb; Qb++) {
if (Ob[Qb]) continue;
var Rb = Kb[Qb], Sb = Kb[(Qb + 1) % Lb], Tb = Sb[0] - Rb[0], Ub = Sb[1] - Rb[1], Vb = Math.sqrt(Tb * Tb + Ub * Ub);
if (!(Vb > 0.05)) continue;
Tb /= Vb; Ub /= Vb;
var Wb = { x: -Ub * Mb, z: Tb * Mb }, Xb = { x: -Wb.x, z: -Wb.z }, Yb = Gb.arestasCalc[Qb];
Pb.forEach(function (Zb) {
var _b = c(Zb.rotY, 0), $b = Math.cos(_b), ac = -Math.sin(_b), bc = c(Zb.comprimento, 0), cc = c(Zb.espessura, 0.15), dc = c(Zb.cx, 0), ec = c(Zb.cz, 0);
if (Math.abs($b * Ub - ac * Tb) > 0.05) return;
var fc = (dc - Rb[0]) * Xb.x + (ec - Rb[1]) * Xb.z;
if (fc < -cc / 2 - 0.02 || fc > cc / 2 + 0.10) return;
var gc = (dc - Rb[0]) * Tb + (ec - Rb[1]) * Ub, hc = Math.max(0, gc - bc / 2), ic = Math.min(Vb, gc + bc / 2);
if (!(ic - hc > 0.05)) return;
var jc = c(Zb.cy, 0) + c(Zb.altura, 0) / 2, kc = fc - cc / 2;
var lc = Math.max(40, Math.ceil((ic - hc) / 0.02)), mc = [], nc = [], oc;
for (oc = 0; oc <= lc; oc++) {
var pc = hc + (ic - hc) * oc / lc, qc = Math.max(0.005, Math.min(Vb - 0.005, pc));
var rc = za(Gb, Rb[0] + Tb * qc + Wb.x * 0.03, Rb[1] + Ub * qc + Wb.z * 0.03);
nc.push(rc); mc.push(rc == null ? null : jc - (rc + Nb));
}
var sc = [], tc = null, uc = null;
function vc(Dc) { return hc + (ic - hc) * Dc / lc; }
function wc(Dc, Ec, Fc, Gc) {
if (!(Fc - Dc > 0.02)) return;
function Hc(Ic, Jc) { return { x: h(Rb[0] + Tb * Ic + Xb.x * Jc), z: h(Rb[1] + Ub * Ic + Xb.z * Jc) }; }
sc.push({ s0: g(Dc), s1: g(Fc), a: Hc(Dc, 0), b: Hc(Fc, 0), fa: Hc(Dc, kc), fb: Hc(Fc, kc), yA: h(Ec), yB: h(Gc) });
}
for (oc = 0; oc <= lc; oc++) {
var xc = mc[oc];
if (xc != null && xc > 0) { if (tc == null) {
if (oc > 0 && mc[oc - 1] != null) { var yc = mc[oc - 1] / (mc[oc - 1] - xc); tc = vc(oc - 1) + (vc(oc) - vc(oc - 1)) * yc; uc = nc[oc - 1] + (nc[oc] - nc[oc - 1]) * yc; }
else { tc = vc(oc); uc = nc[oc]; } }
} else if (tc != null) {
var zc = vc(oc - 1), Ac = nc[oc - 1];
if (xc != null) { var Bc = mc[oc - 1] / (mc[oc - 1] - xc); zc = vc(oc - 1) + (vc(oc) - vc(oc - 1)) * Bc; Ac = nc[oc - 1] + (nc[oc] - nc[oc - 1]) * Bc; }
wc(tc, uc, zc, Ac); tc = null;
}
}
if (tc != null) wc(tc, uc, vc(lc), nc[lc]);
if (!sc.length) return;
var Cc = 0; sc.forEach(function (Dc) { Cc += Dc.s1 - Dc.s0; });
Ib.push({ k: Qb, orig: Yb.orig, define: !!Yb.define, parede: Zb.id, yParede: h(jc), afastamento: g(kc), nIn: { x: h(Wb.x), z: h(Wb.z) }, segs: sc, comprimento: g(Cc) });
});
}
return Ib;
}
function Ca(Fb, Gb) {
var Hb = Gb.segs[0]; if (!Hb) return "lateral";
var Ib = (Hb.a.x + Hb.b.x) / 2 + Gb.nIn.x * 0.05, Jb = (Hb.a.z + Hb.b.z) / 2 + Gb.nIn.z * 0.05, Kb = null;
e(Fb.aguasCalc).forEach(function (Ob) { e(Ob.pecas).forEach(function (Pb) { if (!Kb && ya(Ib, Jb, e(Pb.pts))) Kb = Ob.plano || null; }); });
if (!Kb) return "lateral";
var Lb = c(Kb.bx, 0), Mb = c(Kb.bz, 0), Nb = Math.sqrt(Lb * Lb + Mb * Mb);
if (!(Nb > 1e-9)) return "lateral";
return (Lb * -Gb.nIn.x + Mb * -Gb.nIn.z) / Nb > Math.SQRT1_2 ? "superior" : "lateral";
}
var Da = -0.95;
var Ea = 0.2;
var Fa = 0.95;
var Ga = 0.03;
function Ha(Fb, Gb) {
var Hb = [], Ib = [];
if (!Gb || !Gb.ok || Gb.modo !== "perimetro") return { faces: Hb, pend: Ib };
var Jb = A(Gb), Kb = Jb.P, Lb = Kb.length, Mb = Aa(Kb) >= 0 ? 1 : -1;
Ba(Fb, Gb, {}).forEach(function (Nb) {
var Ob = 0, Pb = 0;
Nb.segs.forEach(function (Rb) { var Sb = Rb.s1 - Rb.s0; Ob += Sb; Pb += Sb * (Rb.yA + Rb.yB) / 2; });
if (!(Ob > 0)) return;
var Qb = Nb.yParede - Pb / Ob;
if (!(Qb > 0)) { Ib.push("parede " + Nb.parede + " (aresta " + (Nb.orig + 1) + "): altura acima da telha não se mede"); return; }
Hb.push({ origem: "parede", id: String(Nb.parede), aresta: Nb.orig, nx: Nb.nIn.x, nz: Nb.nIn.z, a: g(Qb), b: g(Ob) });
});
e(Fb && Fb.platibandas).forEach(function (Nb) {
if (!Nb || !Nb.ok || String(Nb.telhado) !== String(Gb.id)) return;
e(Nb.segs).forEach(function (Ob) {
var Pb = Kb[Ob.k], Qb = Kb[(Ob.k + 1) % Lb]; if (!Pb || !Qb) { Ib.push("platibanda " + Nb.id + ": aresta " + (Ob.k + 1) + " fora do contorno"); return; }
var Rb = Qb[0] - Pb[0], Sb = Qb[1] - Pb[1], Tb = Math.sqrt(Rb * Rb + Sb * Sb); if (!(Tb > 0.05)) return;
Rb /= Tb; Sb /= Tb;
var Ub = -Sb * Mb, Vb = Rb * Mb, Wb = za(Gb, (Pb[0] + Qb[0]) / 2 + Ub * Ga, (Pb[1] + Qb[1]) / 2 + Vb * Ga);
if (Wb == null) { Ib.push("platibanda " + Nb.id + " (aresta " + (Ob.k + 1) + "): sem telha junto da aresta, altura acima da telha não se mede"); return; }
var Xb = c(Nb.topo, null) - Wb;
if (!(Xb > 0)) { Ib.push("platibanda " + Nb.id + " (aresta " + (Ob.k + 1) + "): o topo não passa da telha"); return; }
Hb.push({ origem: "platibanda", id: String(Nb.id), aresta: Ob.k, nx: Ub, nz: Vb, a: g(Xb), b: g(Ob.comprimento) });
});
});
return { faces: Hb, pend: Ib };
}
var Ia = "A = √(A1² + A2²)/2, com A1 e A2 = o excesso de cada eixo, |a·b − c·d| entre paredes opostas (só a parte acima da parede oposta, que faz sombra; a parede sem oposta entra inteira)";
var Ja = "A = (a·b − c·d)/2: duas paredes opostas contam só o excesso da maior sobre a menor, porque a oposta faz sombra na cobertura (Figura 2 da NBR 10844); opostas iguais não somam área";
function Ka(Fb) {
if (!e(Fb).length) return null;
var Gb = [];
Fb.forEach(function (Sb) {
var Tb = null; Gb.forEach(function (Ub) { if (!Tb && Ub.nx * Sb.nx + Ub.nz * Sb.nz >= Fa) Tb = Ub; });
if (!Tb) { Tb = { nx: Sb.nx, nz: Sb.nz, area: 0, b: 0, ids: [] }; Gb.push(Tb); }
Tb.area += Sb.a * Sb.b; Tb.b += Sb.b; if (Tb.ids.indexOf(Sb.id) < 0) Tb.ids.push(Sb.id);
});
Gb.forEach(function (Sb) { Sb.a = Sb.area / Sb.b; });
function Hb(Sb, Tb) { return Gb[Sb].nx * Gb[Tb].nx + Gb[Sb].nz * Gb[Tb].nz; }
function Ib(Sb) { return Sb.slice().sort(function (Tb, Ub) { return Gb[Ub].area - Gb[Tb].area; }); }
var Jb = Gb.map(function (Sb, Tb) { return Tb; }), Kb = [], Lb, Mb;
for (Lb = 0; Lb < Gb.length; Lb++) for (Mb = Lb + 1; Mb < Gb.length; Mb++) if (Hb(Lb, Mb) <= Da) Kb.push([Lb, Mb]);
function Nb(Sb) { return { pend: ["arranjo de superfícies verticais fora dos casos (c) a (h) da Figura 2 da NBR 10844 (" + Sb + "): contribuição das paredes pendente"] }; }
var Ob = null;
if (Gb.length === 1) Ob = { caso: "c", vars: { a: Gb[0].a, b: Gb[0].b }, ref: [0] };
else if (Gb.length === 2 && Kb.length === 1) {
var Pb = Ib(Jb);
Ob = { caso: "e", vars: { a: Gb[Pb[0]].a, b: Gb[Pb[0]].b, c: Gb[Pb[1]].a, d: Gb[Pb[1]].b }, ref: Pb, txt: Ja };
} else if (Gb.length === 2 && Math.abs(Hb(0, 1)) <= Ea) Ob = { caso: "f", vars: { A1: Gb[0].area, A2: Gb[1].area }, ref: [0, 1] };
else if (Gb.length === 3 && Kb.length === 1 && Jb.every(function (Sb) { return Kb[0].indexOf(Sb) >= 0 || (Math.abs(Hb(Sb, Kb[0][0])) <= Ea && Math.abs(Hb(Sb, Kb[0][1])) <= Ea); })) {
var Qb = Kb[0], Rb = Jb.filter(function (Sb) { return Qb.indexOf(Sb) < 0; })[0];
Ob = { caso: "g", via: "f", vars: { A1: Math.abs(Gb[Qb[0]].area - Gb[Qb[1]].area), A2: Gb[Rb].area }, ref: [Qb[0], Qb[1], Rb], txt: Ia };
} else if (Gb.length === 4 && Kb.length === 2 && Kb[0].every(function (Sb) { return Kb[1].indexOf(Sb) < 0; }) && Math.abs(Hb(Kb[0][0], Kb[1][0])) <= Ea) {
Ob = { caso: "h", via: "f", vars: { A1: Math.abs(Gb[Kb[0][0]].area - Gb[Kb[0][1]].area), A2: Math.abs(Gb[Kb[1][0]].area - Gb[Kb[1][1]].area) }, ref: Jb, txt: Ia };
}
if (!Ob) return Nb(Gb.length + " direção(ões) de face");
Ob.direcoes = Gb.map(function (Sb) { return { a: g(Sb.a), b: g(Sb.b), area: g(Sb.area), ids: Sb.ids }; });
return Ob;
}
function La(Fb, Gb) {
var Hb = b("HidAP", "./hidap.js"), Ib = Ha(Fb, Gb);
if (!Ib.faces.length && !Ib.pend.length) return null;
var Jb = { itens: [], area_m2: 0, pend: Ib.pend.slice(), faces: Ib.faces };
if (!Ib.faces.length) return Jb;
var Kb = Ka(Ib.faces), Lb = ib();
if (Kb && Kb.pend) { Jb.pend = Jb.pend.concat(Kb.pend); return Jb; }
var Mb = Hb && Hb.CASOS ? Hb.CASOS[Kb.via || Kb.caso] : null;
if (!Mb || Lb == null) { Jb.pend.push("sem a fórmula do caso (" + Kb.caso + ") ou a tabela do vento: contribuição das paredes pendente"); return Jb; }
var Nb = i(Kb.vars); Nb.k = Lb;
Jb.itens.push({ caso: Kb.caso, vars: Kb.vars, direcoes: Kb.direcoes, k: Lb, area_m2: g(Mb.f(Nb)), txt: Kb.txt || Mb.txt });
Jb.area_m2 = Jb.itens[0].area_m2;
return Jb;
}
function Ma(Fb, Gb, Hb) {
var Ib = i(Fb), Jb = [], Kb = Gb[String(Fb.telhado)];
Ib.tipo = "rufoEncontro"; Ib.ifc = "IFCCOVERING"; Ib.ifcPre = "FLASHING"; Ib.ok = false; Ib.encontros = []; Ib.comprimentoRufo = 0; Ib.comprimentoContra = 0;
Ib.materialEf = ra(Fb.material); Ib.chapa = qa[Ib.materialEf].rotulo; Ib.obsChapa = ta(Ib.materialEf);
var Lb = wa(Ib.materialEf, d(Number(Fb.corteContra)) ? Number(Fb.corteContra) : oa.corteContra);
Ib.corteContraEf = Lb.corte; Ib.corteContraInfo = Lb; Ib.corteRufoEf = null;
if (!Kb) { Jb.push("O telhado deste rufo não existe mais."); Ib.avisos = Jb; return Ib; }
if (!Kb.ok || Kb.modo !== "perimetro") { Jb.push("O rufo de encontro segue o contorno do telhado por perímetro que fechou."); Ib.avisos = Jb; return Ib; }
var Mb = {}; e(Hb && Hb.calhasEmbutidas).forEach(function (Zb) { if (Zb && Zb.ok && String(Zb.telhado) === String(Kb.id)) e(Zb.arestas).forEach(function (_b) { Mb[Number(_b)] = true; }); });
var Nb = 0, Ob = 0, Pb = n(), Qb = Pb && Pb.telha ? Pb.telha(Kb.tipoId) : null, Rb = Qb ? Qb.familia : null, Sb = 0;
Ib.familiaTelha = Rb;
Ba(Hb, Kb, { folga: Fb.folga }).forEach(function (Zb) {
Zb.rufo = !(Zb.define && Mb[Zb.orig]);
Zb.contra = true;
Zb.posicao = Zb.define ? "beiral" : Ca(Kb, Zb);
Zb.dobras = xa(Rb, Zb.posicao);
var _b = d(Number(Fb.corteRufo)) ? { corte: Number(Fb.corteRufo), padronizado: false, insumo: null, fonte: "corte informado na op" } : wa(Ib.materialEf, Zb.dobras.desenvolvimento);
Zb.corteRufo = _b.corte; Zb.corteRufoInfo = _b; Zb.sinapiRufo = ua(Ib.materialEf, _b.corte);
var $b = c(na.contrarrufo.recobrimentoM, 0);
Zb.contraDe = g(Math.max(0, Zb.dobras.abaParede - $b)); Zb.contraAte = g(Zb.contraDe + Ib.corteContraEf / 2);
if (Zb.rufo) { Sb += Zb.comprimento * va(Ib.materialEf, _b.corte); Ib.corteRufoEf = Math.max(Ib.corteRufoEf || 0, _b.corte); }
if (Zb.define && !Mb[Zb.orig]) Jb.push("A aresta " + (Zb.orig + 1) + " é beiral (a água sai por ela) e encosta na parede " + Zb.parede + ", mais alta que a telha: precisa de calha embutida (Cobertura completa › Calha embutida) — o rufo sozinho não leva a água.");
if (Zb.rufo) Nb += Zb.comprimento; Ob += Zb.comprimento;
Ib.encontros.push(Zb);
});
Ib.comprimentoRufo = g(Nb); Ib.comprimentoContra = g(Ob);
if (Ib.corteRufoEf == null) Ib.corteRufoEf = wa(Ib.materialEf, oa.abaTelha + oa.abaParede).corte;
Ib.kgPorMRufo = g(Nb > 0 ? Sb / Nb : va(Ib.materialEf, Ib.corteRufoEf)); Ib.kgPorMContra = g(va(Ib.materialEf, Ib.corteContraEf));
Ib.kgRufo = g(Sb); Ib.kgContra = g(Ob * Ib.kgPorMContra);
var Tb = {};
Ib.encontros.forEach(function (Zb) {
if (!Zb.rufo) return;
var _b = String(Zb.corteRufo);
if (!Tb[_b]) Tb[_b] = { corte: Zb.corteRufo, comprimento: 0, sinapi: Zb.sinapiRufo, info: Zb.corteRufoInfo, dobras: Zb.dobras, posicoes: [] };
Tb[_b].comprimento = g(Tb[_b].comprimento + Zb.comprimento); if (Tb[_b].posicoes.indexOf(Zb.posicao) < 0) Tb[_b].posicoes.push(Zb.posicao);
});
Ib.pecasRufo = Object.keys(Tb).map(function (Zb) { return Tb[Zb]; }).sort(function (Zb, _b) { return Zb.corte - _b.corte; });
var Ub = na.fixacao, Vb = Nb + Ob;
Ib.fixacao = { rebites: Math.ceil(Vb * Ub.rebitesPorM), pregos: Math.ceil(Nb * Ub.pregosPorM), parafusoBucha: Math.ceil(Ob / oa.espBucha),
selanteM: g(Vb), selanteCartuchos: Math.ceil(Vb * Ub.cartuchoPorM - 1e-9), soldaKg: g(Vb * Ub.soldaKgPorM), fonte: Ub.fonte };
Ib.sinapiRufo = Ib.pecasRufo.length === 1 ? Ib.pecasRufo[0].sinapi : null; Ib.sinapiContra = ua(Ib.materialEf, Ib.corteContraEf);
var Wb = 0; Ib.pecasRufo.forEach(function (Zb) { if (!Zb.sinapi) Wb += Zb.comprimento; });
var Xb = Ib.sinapiContra ? 0 : Ob, Yb = Wb + Xb;
Ib.fixacaoAParte = { metros: g(Yb), metrosRufo: g(Wb), metrosContra: g(Xb), rebites: Math.ceil(Yb * Ub.rebitesPorM), pregos: Math.ceil(Wb * Ub.pregosPorM),
selanteM: g(Yb), selanteCartuchos: Math.ceil(Yb * Ub.cartuchoPorM - 1e-9), soldaKg: g(Yb * Ub.soldaKgPorM) };
Ib.ok = true;
if (!Ib.encontros.length) Jb.push("Nenhuma parede mais alta que a telha encosta no contorno deste telhado: sem rufo de encontro.");
if (Jb.length) Ib.avisos = Jb;
return Ib;
}
function Na(Fb) { Fb = f(Fb); try { if (Fb.normalize) Fb = Fb.normalize("NFD"); } catch (Gb) {} return Fb.replace(/[̀-ͯ]/g, "").toLowerCase(); }
function Oa(Fb) { return " " + Na(Fb).replace(/[^a-z0-9]+/g, " ").trim() + " "; }
function Pa() { return b("HidNormas", "./hidnormas.js"); }
function Qa() { var Fb = Pa(), Gb = {}, Hb = []; if (!Fb) return Hb; e(Fb.linhas("ap.intensidade.localidade", null)).forEach(function (Ib) { if (!Gb[Ib.localidade]) { Gb[Ib.localidade] = 1; Hb.push(Ib.localidade); } }); return Hb; }
var Ra = { ac: 1, al: 1, ap: 1, am: 1, ba: 1, ce: 1, df: 1, es: 1, go: 1, ma: 1, mt: 1, ms: 1, mg: 1, pa: 1, pb: 1, pr: 1, pe: 1, pi: 1, rj: 1, rn: 1, rs: 1, ro: 1, rr: 1, sc: 1, sp: 1, se: 1, to: 1 };
var Sa = ["acre", "alagoas", "amapa", "amazonas", "bahia", "ceara", "distrito federal", "espirito santo", "goias", "maranhao", "mato grosso do sul", "mato grosso", "minas gerais", "para", "paraiba",
"parana", "pernambuco", "piaui", "rio de janeiro", "rio grande do norte", "rio grande do sul", "rondonia", "roraima", "santa catarina", "sao paulo", "sergipe", "tocantins", "brasil"];
function Ta(Fb, Gb) {
var Hb = Fb.trim().split(" ").filter(Boolean), Ib = true;
while (Ib && Hb.length) {
Ib = false;
var Jb = Hb[Hb.length - 1];
if (Ra[Jb] || Jb === "cep" || /^\d+$/.test(Jb)) { Hb.pop(); Ib = true; continue; }
for (var Kb = 0; Gb && Kb < Sa.length; Kb++) {
var Lb = Sa[Kb].split(" ");
if (Hb.length > Lb.length && Hb.slice(Hb.length - Lb.length).join(" ") === Sa[Kb]) { Hb.splice(Hb.length - Lb.length, Lb.length); Ib = true; break; }
}
}
return " " + Hb.join(" ") + " ";
}
function Ua(Fb, Gb) {
var Hb = Oa(Fb), Ib = [Ta(Hb, false), Ta(Hb, true)], Jb = [];
if (!Hb.trim()) return { loc: null, varios: [] };
var Kb = Qa().filter(function (Qb) { return String(Qb).trim() === String(Fb).trim(); })[0];
if (Kb) return { loc: Kb, varios: [] };
Qa().forEach(function (Qb) {
var Rb = String(Qb).match(/^([^/(]*)(?:\/([^(]*))?(?:\((.*)\))?/) || [], Sb = Oa(Rb[1] || Qb), Tb = Rb[2] && Rb[2].trim() ? Oa(Rb[2]) : null, Ub = Rb[3] ? Oa(Rb[3]) : null;
if (!Sb.trim() || !Ib.some(function (Wb) { return Wb.length >= Sb.length && Wb.slice(Wb.length - Sb.length) === Sb; })) return;
var Vb = Hb.match(/ (ac|al|ap|am|ba|ce|df|es|go|ma|mt|ms|mg|pa|pb|pr|pe|pi|rj|rn|rs|ro|rr|sc|sp|se|to)(?= )/g);
if (Tb && Vb && Vb.length && Vb.map(function (Wb) { return Wb + " "; }).indexOf(Tb) < 0) return;
Jb.push({ loc: Qb, n: Sb.length + (Ub && Hb.indexOf(Ub) >= 0 ? 1000 : 0), nome: Sb });
});
if (!Jb.length) return { loc: null, varios: [] };
var Lb = Math.max.apply(null, Jb.map(function (Qb) { return Qb.n; })), Mb = Jb.filter(function (Qb) { return Qb.n === Lb; });
if (Mb.length === 1) return { loc: Mb[0].loc, varios: [] };
var Nb = Pa(), Ob = Gb != null ? Gb : 5;
function Pb(Qb) { var Rb = Nb ? e(Nb.linhas("ap.intensidade.localidade", { localidade: Qb, periodo_anos: Ob })).filter(function (Sb) { return d(Number(Sb.intensidade_mm_h)); })[0] : null; return Rb ? Number(Rb.intensidade_mm_h) : -1; }
Mb.sort(function (Qb, Rb) { return Pb(Rb.loc) - Pb(Qb.loc); });
return { loc: Mb[0].loc, varios: Mb.map(function (Qb) { return Qb.loc; }) };
}
function Va(Fb, Gb) { return Ua(Fb, Gb).loc; }
function Wa(Fb, Gb) {
Fb = Fb || {}; Gb = Gb || {};
var Hb = [];
if (f(Fb.cidade).trim()) Hb.push({ t: f(Fb.cidade) + (Fb.uf ? "/" + Fb.uf : ""), o: "obra (cidade/UF)" });
["local", "endereco", "enderecoEntrega"].forEach(function (Kb) { if (f(Fb[Kb]).trim()) Hb.push({ t: f(Fb[Kb]), o: "obra (" + Kb + ")" }); });
if (!Hb.length) {
if (f(Gb.cidade).trim()) Hb.push({ t: f(Gb.cidade) + (Gb.uf ? "/" + Gb.uf : ""), o: "cliente (cidade/UF)" });
if (f(Gb.endereco).trim()) Hb.push({ t: f(Gb.endereco), o: "cliente (endereço)" });
}
for (var Ib = 0; Ib < Hb.length; Ib++) { var Jb = Ua(Hb[Ib].t); if (Jb.loc) return { cidade: Jb.loc, naTabela: true, texto: Hb[Ib].t, origem: Hb[Ib].o, varios: Jb.varios }; }
return Hb.length ? { cidade: Hb[0].t, naTabela: false, texto: Hb[0].t, origem: Hb[0].o } : { cidade: null, naTabela: false, texto: "", origem: null };
}
function Xa(Fb) {
var Gb = Pa(); if (!Gb) return null;
var Hb = Gb.consulta("ap.periodo_retorno.situacao", { situacao: Fb || "cobertura" }, "anos");
return Hb.ok ? c(Hb.valor, null) : null;
}
function Ya(Fb) {
var Gb = Pa(); if (!Gb || !Gb.idf || !f(Fb).trim()) return null;
var Hb = Oa(Fb), Ib = [Ta(Hb, false), Ta(Hb, true)], Jb = null;
e(Gb.linhas("ap.idf", null)).forEach(function (Kb) {
var Lb = String(Kb.localidade).match(/^([^/]*)(?:\/(.*))?$/) || [], Mb = Oa(Lb[1] || Kb.localidade), Nb = Lb[2] && Lb[2].trim() ? Oa(Lb[2]) : null;
if (!Mb.trim() || !Ib.some(function (Pb) { return Pb.length >= Mb.length && Pb.slice(Pb.length - Mb.length) === Mb; })) return;
var Ob = Hb.match(/ (ac|al|ap|am|ba|ce|df|es|go|ma|mt|ms|mg|pa|pb|pr|pe|pi|rj|rn|rs|ro|rr|sc|sp|se|to)(?= )/g);
if (Nb && Ob && Ob.length && Ob.map(function (Pb) { return Pb + " "; }).indexOf(Nb) < 0) return;
if (!Jb || Mb.length > Jb.n) Jb = { loc: Kb.localidade, n: Mb.length };
});
return Jb ? Jb.loc : null;
}
function Za(Fb) { return String(Fb).replace(".", ","); }
function _a(Fb, Gb, Hb) {
var Ib = Pa(), Jb = { valor_mm_h: null, periodo_anos: Gb, localidade: null, origem: null, aviso: null, texto: "", fonte: null };
if (!Ib || Gb == null) { Jb.aviso = "Período de retorno ou tabela de intensidades indisponível."; return Jb; }
Hb = Hb || {};
var Kb = Ya(Fb), Lb = null, Mb = null;
if (Kb) { Mb = Ib.consulta("ap.periodo_retorno", { situacao: "Duração da precipitação (qualquer instalação predial)" }, "valor"); Lb = Mb.ok ? Ib.idf(Kb, Gb, Number(Mb.valor)) : null; }
function Nb(Yb) {
return "equação IDF de " + Yb.localidade + ": I = K·T^a/(t + b)^c, K = " + Za(Yb.K) + "; a = " + Za(Yb.a) + "; b = " + Za(Yb.b) + "; c = " + Za(Yb.c) + "; T = " + Za(Yb.T) + " anos, t = " + Za(Yb.t) + " min — fonte (" + (Yb.fonte && Yb.fonte.tipo ? Yb.fonte.tipo : "") + "): " + (Yb.fonte ? Yb.fonte.doc : "");
}
var Ob = e(Ib.linhas("ap.intensidade.localidade", { periodo_anos: Gb })).filter(function (Yb) { return d(Number(Yb.intensidade_mm_h)); });
Jb.fonte = Ib.fonte("ap.intensidade.localidade");
function Pb(Yb, Zb) {
if (!Hb.postoReferencia) return;
var _b = Ob.filter(function (bc) { return bc.localidade === Hb.postoReferencia; })[0];
var $b = "O posto de referência " + Hb.postoReferencia + " guardado para " + (Fb || "a obra") + " NÃO vale mais: " + Zb;
var ac = $b + (_b ? " — valor antigo (posto): " + Za(Number(_b.intensidade_mm_h)) + " mm/h; valor novo adotado: " + Za(Math.round(Yb * 100) / 100) + " mm/h" : "") + ".";
Jb.aviso = (Jb.aviso ? Jb.aviso + " " : "") + ac; Jb.texto += " — " + ac; Jb.avisoPosto = $b;
}
var Qb = Fb ? Ua(Fb, Gb) : { loc: null, varios: [] }, Rb = Qb.loc, Sb = Rb ? Ob.filter(function (Yb) { return Yb.localidade === Rb; })[0] : null;
if (Sb) {
Jb.valor_mm_h = Number(Sb.intensidade_mm_h); Jb.localidade = Rb; Jb.origem = "tabela";
Jb.texto = "I = " + Jb.valor_mm_h + " mm/h — NBR 10844 Tabela 5, " + Rb + ", T = " + Gb + " anos" + (Sb.periodo_observado_anos ? " (período observado " + Sb.periodo_observado_anos + " anos, nota b)" : "");
if (Lb && Lb.ok) { var Tb = Lb.valor_mm_h - Jb.valor_mm_h; Jb.idfInfo = { localidade: Lb.localidade, I: Lb.valor_mm_h, diferenca_mm_h: Tb }; Jb.texto += " — informação (não adotada): a " + Nb(Lb) + " daria " + Za(Math.round(Lb.valor_mm_h * 100) / 100) + " mm/h, " + Za(Math.round(Math.abs(Tb) * 100) / 100) + " mm/h " + (Tb < 0 ? "ABAIXO" : "ACIMA") + " da Tabela 5; vale o valor da norma"; }
if (Qb.varios.length > 1) Jb.aviso = "A cidade tem " + Qb.varios.length + " postos na Tabela 5 (" + Qb.varios.join("; ") + ") e o endereço não cita o bairro: adotado o de MAIOR intensidade para T = " + Gb + " anos (" + Rb + ", " + Jb.valor_mm_h + " mm/h). Escreva o posto se for outro.";
Pb(Jb.valor_mm_h, "a cidade está na Tabela 5 da NBR 10844");
return Jb;
}
if (Lb && Lb.ok) {
var Ub = Lb;
Jb.valor_mm_h = Ub.valor_mm_h; Jb.localidade = Ub.localidade; Jb.origem = "idf"; Jb.fonte = Ub.fonte; Jb.idf = { K: Ub.K, a: Ub.a, b: Ub.b, c: Ub.c, T: Ub.T, t: Ub.t };
Jb.texto = "I = " + Za(Math.round(Ub.valor_mm_h * 100) / 100) + " mm/h — " + Nb(Ub);
Pb(Ub.valor_mm_h, "a cidade tem equação IDF própria");
return Jb;
}
if (Hb.postoReferencia) {
var Vb = Ob.filter(function (Yb) { return Yb.localidade === Hb.postoReferencia; })[0];
if (Hb.postoConfirmado !== true) { Jb.aviso = "Posto de referência " + Hb.postoReferencia + " indicado sem a confirmação do projetista (postoConfirmado = true): sem intensidade. Confirme o posto ou informe a intensidade com a fonte."; return Jb; }
if (!Vb) { Jb.aviso = "O posto " + Hb.postoReferencia + " não tem intensidade para T = " + Gb + " anos na Tabela 5: sem intensidade. Informe a intensidade com a fonte."; return Jb; }
Jb.valor_mm_h = Number(Vb.intensidade_mm_h); Jb.localidade = Vb.localidade; Jb.origem = "posto_referencia";
Jb.texto = "I = " + Jb.valor_mm_h + " mm/h — NBR 10844 Tabela 5, posto " + Vb.localidade + ", T = " + Gb + " anos, escolhido e confirmado pelo projetista para " + (Fb || "a obra") + " (nota a)";
Jb.aviso = "Intensidade do posto " + Vb.localidade + " (" + Jb.valor_mm_h + " mm/h), escolhido pelo projetista para " + (Fb || "a obra") + ": a cidade não tem equação de chuva nem posto próprio na Tabela 5.";
return Jb;
}
if (Kb) { Jb.aviso = "A equação de chuva de " + Kb + " não vale para este cálculo: " + (Lb ? Lb.motivo : Mb.motivo) + ". Informe a intensidade com a fonte."; return Jb; }
var Wb = [];
try { var Xb = Fb ? Ib.linhas("ap.postos_vizinhos", null).filter(function (Yb) { return Oa(Fb).indexOf(Oa(String(Yb.localidade).split("/")[0])) >= 0; })[0] : null; if (Xb) Wb = [Xb.posto1, Xb.posto2].filter(Boolean); } catch (Yb) {}
Jb.aviso = "sem equação de chuva para " + (Rb ? Rb + " (a Tabela 5 não tem intensidade para T = " + Gb + " anos)" : Fb ? Fb + " (fora da tabela ap.idf e da Tabela 5 da NBR 10844)" : "a obra (sem cidade/endereço cadastrado)") +
" — informe a intensidade com a fonte (intensidade_mm_h + fonteIntensidade) ou escolha o posto de clima semelhante (nota a da Tabela 5: postoReferencia + postoConfirmado)" + (Wb.length ? " — sugeridos: " + Wb.join(", ") : "") + ".";
return Jb;
}
var $a = "tel-calha-";
function ab(Fb, Gb) {
if (!Fb.length || Gb < Fb[0][0] - 1e-9 || Gb > Fb[Fb.length - 1][0] + 1e-9) return null;
for (var Hb = 0; Hb + 1 < Fb.length; Hb++) if (Gb <= Fb[Hb + 1][0] + 1e-9) { var Ib = Fb[Hb], Jb = Fb[Hb + 1]; return Ib[1] + (Jb[1] - Ib[1]) * (Gb - Ib[0]) / (Jb[0] - Ib[0]); }
return Fb[Fb.length - 1][1];
}
function bb(Fb, Gb, Hb, Ib) {
var Jb = Fb.filter(function (Qb) { return Qb[Gb] != null; });
if (!Jb.length || Hb < Jb[0][Gb] - 1e-9) return null;
var Kb = Math.min(Hb, Jb[Jb.length - 1][Gb]), Lb, Mb = 0;
for (Lb = 0; Lb < Jb.length; Lb++) if (Jb[Lb][Gb] <= Kb + 1e-9) Mb = Lb;
var Nb = ab(Jb[Mb].pts, Ib);
if (Nb != null && Math.abs(Jb[Mb][Gb] - Kb) < 1e-9) return Nb;
if (Nb != null && Mb + 1 < Jb.length) {
var Ob = ab(Jb[Mb + 1].pts, Ib);
if (Ob != null) return Nb + (Ob - Nb) * (Kb - Jb[Mb][Gb]) / (Jb[Mb + 1][Gb] - Jb[Mb][Gb]);
return Nb;
}
for (Lb = Mb - 1; Lb >= 0; Lb--) { var Pb = ab(Jb[Lb].pts, Ib); if (Pb != null) return Pb; }
return null;
}
function cb(Fb) { return na.abaco[Fb === "funil" ? "funil" : "aresta_viva"]; }
function db(Fb, Gb, Hb, Ib) {
var Jb = cb(Fb), Kb = bb(Jb.H, "H", Hb, Gb), Lb = bb(Jb.L, "L", Ib, Gb);
if (Kb == null || Lb == null) return null;
return { Q: Math.min(Kb, Lb), QH: Kb, QL: Lb, limita: Kb <= Lb ? "H" : "L" };
}
function eb(Fb, Gb, Hb, Ib) {
Ib = Ib || {};
var Jb = cb(Ib.saida), Kb = e(Ib.dnsMat), Lb = Ib.diMin;
for (var Mb = 0; Mb < Jb.dn.length; Mb++) {
var Nb = Jb.dn[Mb];
if (Lb != null && Nb.di < Lb) continue;
if (Kb.length && Kb.indexOf(Nb.dn) < 0) continue;
var Ob = db(Ib.saida, Nb.di, Gb, Hb);
if (Ob && Ob.Q >= Fb - 1e-9) return { dn: Nb.dn, di: Nb.di, Q: Ob.Q, QH: Ob.QH, QL: Ob.QL, limita: Ob.limita, H: Gb, L: Hb, painel: Ib.saida === "funil" ? "funil" : "aresta_viva" };
}
return null;
}
function fb(Fb, Gb) {
var Hb = null, Ib = 0;
Fb.forEach(function (Jb) {
var Kb = Jb.b.x - Jb.a.x, Lb = Jb.b.z - Jb.a.z, Mb = Kb * Kb + Lb * Lb, Nb = Math.sqrt(Mb);
var Ob = Mb > 0 ? Math.max(0, Math.min(1, ((Gb.x - Jb.a.x) * Kb + (Gb.z - Jb.a.z) * Lb) / Mb)) : 0;
var Pb = Jb.a.x + Kb * Ob, Qb = Jb.a.z + Lb * Ob, Rb = Math.sqrt((Gb.x - Pb) * (Gb.x - Pb) + (Gb.z - Qb) * (Gb.z - Qb));
var Sb = x(Jb);
if (!Hb || Rb < Hb.d - 1e-9) Hb = { s: Ib + Sb * Ob, d: Rb };
Ib += Sb;
});
return Hb;
}
function gb(Fb, Gb) {
var Hb = Fb.plano || {}, Ib = c(Hb.bx, 0), Jb = c(Hb.bz, 0), Kb = Math.sqrt(Ib * Ib + Jb * Jb), Lb = [];
if (!(Kb > 1e-9) || !Gb.length) return null;
var Mb = -Ib / Kb, Nb = -Jb / Kb, Ob = -Nb, Pb = Mb, Qb = {};
function Rb(Tb, Ub) { var Vb = Tb.toFixed(4) + "|" + Ub.toFixed(4); if (Qb[Vb]) Qb[Vb][2]++; else { Qb[Vb] = [Tb, Ub, 1]; Lb.push(Qb[Vb]); } }
function Sb(Tb) { return c(Hb.a, 0) + Ib * Tb.x + Jb * Tb.z; }
e(Fb.pecas).forEach(function (Tb) {
var Ub = e(Tb.pts), Vb = Ub.length, Wb, Xb = Infinity, Yb = -Infinity, Zb = Infinity, _b = -Infinity;
if (Vb < 3) return;
for (Wb = 0; Wb < Vb; Wb++) { var $b = Ub[Wb].x * Mb + Ub[Wb].z * Nb, ac = Ub[Wb].x * Ob + Ub[Wb].z * Pb; Xb = Math.min(Xb, $b); Yb = Math.max(Yb, $b); Zb = Math.min(Zb, ac); _b = Math.max(_b, ac); }
if (!(Yb - Xb > 1e-6) || !(_b - Zb > 1e-6)) return;
var bc = 240, cc = 40, dc = (_b - Zb) / bc, ec = (Yb - Xb) / cc, fc, gc;
for (gc = 0; gc < bc; gc++) for (fc = 0; fc < cc; fc++) {
var hc = Zb + (gc + 0.5) * dc, ic = Xb + (fc + 0.5) * ec, jc = ic * Mb + hc * Ob, kc = ic * Nb + hc * Pb;
if (!ya(jc, kc, Ub)) continue;
var lc = Infinity, mc = -1;
for (Wb = 0; Wb < Vb; Wb++) {
var nc = Ub[Wb], oc = Ub[(Wb + 1) % Vb], pc = oc.x - nc.x, qc = oc.z - nc.z, rc = Mb * qc - Nb * pc;
if (Math.abs(rc) < 1e-12) continue;
var sc = nc.x - jc, tc = nc.z - kc, uc = (sc * qc - tc * pc) / rc, vc = (sc * Nb - tc * Mb) / rc;
if (uc > 1e-9 && vc >= -1e-9 && vc <= 1 + 1e-9 && uc < lc) { lc = uc; mc = Wb; }
}
if (mc < 0) continue;
var wc = { x: jc + Mb * lc, z: kc + Nb * lc }, xc = fb(Gb, wc);
if (xc && xc.d > 0.6) { var yc = Ub[mc], zc = Ub[(mc + 1) % Vb]; xc = fb(Gb, Sb(yc) <= Sb(zc) ? yc : zc); if (xc) Rb(xc.s, xc.s); continue; }
if (!xc) continue;
var Ac = fb(Gb, { x: wc.x - Ob * dc / 2, z: wc.z - Pb * dc / 2 }), Bc = fb(Gb, { x: wc.x + Ob * dc / 2, z: wc.z + Pb * dc / 2 });
var Cc = Ac ? Ac.s : xc.s, Dc = Bc ? Bc.s : xc.s;
if (Math.abs(Dc - Cc) > dc * 2) Rb(xc.s, xc.s); else Rb(Math.min(Cc, Dc), Math.max(Cc, Dc));
}
});
return Lb.length ? Lb : null;
}
function hb(Fb) {
var Gb = [], Hb;
for (Hb = 0; Hb < Fb.length; Hb++) {
var Ib = Fb[Hb], Jb = x(Ib), Kb = Gb[Gb.length - 1];
if (!Kb || w(Fb[Hb - 1].b, Ib.a) > 0.05) { Kb = { ini: 0, L: 0, quinas: [], origs: {}, fechada: false, segs: [] }; Gb.push(Kb); Kb.offset = Gb.length > 1 ? Gb[Gb.length - 2].offset + Gb[Gb.length - 2].L : 0; }
else {
var Lb = Fb[Hb - 1], Mb = Lb.b.x - Lb.a.x, Nb = Lb.b.z - Lb.a.z, Ob = Ib.b.x - Ib.a.x, Pb = Ib.b.z - Ib.a.z, Qb = Math.sqrt(Mb * Mb + Nb * Nb), Rb = Math.sqrt(Ob * Ob + Pb * Pb);
if (Qb > 1e-6 && Rb > 1e-6 && Math.abs((Mb * Pb - Nb * Ob) / (Qb * Rb)) > 0.17) Kb.quinas.push(Kb.L);
}
Kb.L += Jb; Kb.segs.push(Ib); if (Ib.orig != null) Kb.origs[Number(Ib.orig)] = true;
Kb.ultimo = Ib; if (Kb.primeiro == null) Kb.primeiro = Ib;
}
Gb.forEach(function (Sb) { if (Sb.primeiro !== Sb.ultimo && w(Sb.ultimo.b, Sb.primeiro.a) < 0.05) { Sb.fechada = true; Sb.quinas.push(0); } });
return Gb;
}
function ib() {
var Fb = Pa(), Gb = Fb ? Fb.consulta("ap.chuva_inclinada", { parametro: "angulo_chuva_com_vento" }, "tg_theta") : null;
if (!Gb || !Gb.ok || !(Number(Gb.valor) > 0)) return null;
return 1 / Number(Gb.valor);
}
function jb(Fb, Gb, Hb) {
if (ib() == null) return;
Gb.forEach(function (Ib) {
var Jb = e(Hb.arestasCalc)[Ib.aresta]; if (!Jb || !Fb.origs[Jb.orig]) return;
var Kb = da(Ib); if (!Kb) return;
var Lb = ib(), Mb = (Kb.a + Kb.h * Lb) * Kb.b;
Fb.areas.push({ aresta: Jb.orig, kVento: Lb, a: Kb.a, b: Kb.b, h: Kb.h, i: c(Ib.inclinacao, 0), A: g(Mb), beiral: c(Hb.beiralEf, 0) }); Fb.A += Mb;
Fb.amostras.push({ A: Mb, ss: gb(Ib, Fb.segs) });
});
}
function kb(Fb) {
var Gb = Fb.pos, Hb = Fb.L;
if (Fb.A > 0 && Fb.amostras.length && Fb.amostras.every(function (Lb) { return Lb.ss; })) {
var Ib = Gb.map(function () { return 0; }), Jb = Gb.length;
var Kb = Gb.map(function (Lb, Mb) {
if (Fb.fechada) { if (Jb === 1) return [Lb - Hb / 2, Lb + Hb / 2]; return [Lb - ((Lb - Gb[(Mb - 1 + Jb) % Jb] + Hb) % Hb) / 2, Lb + ((Gb[(Mb + 1) % Jb] - Lb + Hb) % Hb) / 2]; }
return [Mb === 0 ? -Infinity : (Gb[Mb - 1] + Lb) / 2, Mb === Jb - 1 ? Infinity : (Lb + Gb[Mb + 1]) / 2];
});
function perto(Lb) { var Mb = 0, Nb = Infinity; Gb.forEach(function (Ob, Pb) { var Qb = Math.abs(Lb - Ob); if (Fb.fechada) Qb = Math.min(Qb, Hb - Qb); if (Qb < Nb - 1e-9) { Nb = Qb; Mb = Pb; } }); return Mb; }
Fb.amostras.forEach(function (Lb) {
var Mb = Gb.map(function () { return 0; }), Nb = 0;
Lb.ss.forEach(function (Ob) {
var Pb = Ob[0], Qb = Ob[1], Rb = Ob[2], Sb = Qb - Pb, Tb = Gb.map(function () { return 0; }), Ub = 0;
if (Sb > 1e-9) Kb.forEach(function (Vb, Wb) {
(Fb.fechada ? [-Hb, 0, Hb] : [0]).forEach(function (Xb) { var Yb = Math.min(Qb, Vb[1] + Xb) - Math.max(Pb, Vb[0] + Xb); if (Yb > 0) { Tb[Wb] += Yb / Sb; Ub += Yb / Sb; } });
});
Nb += Rb;
if (Ub > 1e-9) Tb.forEach(function (Vb, Wb) { Mb[Wb] += Rb * Vb / Ub; }); else Mb[perto((Pb + Qb) / 2)] += Rb;
});
Mb.forEach(function (Ob, Pb) { Ib[Pb] += Lb.A * Ob / Nb; });
});
return Ib.map(function (Lb) { return Lb / Fb.A; });
}
return Gb.map(function (Lb, Mb) {
if (Fb.fechada) { if (Gb.length === 1) return 1; var Nb = Gb[(Mb - 1 + Gb.length) % Gb.length], Ob = Gb[(Mb + 1) % Gb.length]; return (((Lb - Nb + Hb) % Hb) + ((Ob - Lb + Hb) % Hb)) / 2 / Hb; }
var Pb = Mb === 0 ? 0 : (Gb[Mb - 1] + Lb) / 2, Qb = Mb === Gb.length - 1 ? Hb : (Lb + Gb[Mb + 1]) / 2; return (Qb - Pb) / Hb;
});
}
function lb(Fb) {
var Gb = Pa(); if (!Gb) return null;
var Hb = Gb.consulta("ap.manning.n", { material: "pvc_serie_r" }, "n"), Ib = Hb.ok ? c(Hb.valor, null) : null;
if (Ib == null) { Hb = Gb.consulta("ap.manning.n", { material: "pvc" }, "n"); Ib = Hb.ok ? c(Hb.valor, null) : null; }
if (Ib == null) return null;
var Jb = e(Gb.linhas("ap.condutor_horizontal.capacidade", { n: Ib })), Kb = Jb.map(function (Nb) { return c(Nb.declividade_pct, null); }).filter(function (Nb) { return Nb != null && Nb <= Z + 1e-9; });
if (!Kb.length) return null;
var Lb = Math.max.apply(null, Kb), Mb = Jb.filter(function (Nb) { return c(Nb.declividade_pct, null) === Lb && c(Nb.vazao_l_min, -1) >= Fb - 1e-9; }).sort(function (Nb, Ob) { return Nb.dn - Ob.dn; })[0];
return Mb ? c(Mb.dn, null) : null;
}
function mb(Fb, Gb) {
function Hb(Lb, Mb, Nb) { return { op: "trecho", id: Lb, sistema: "pluvial", material: "pvc_serie_r", dn: Fb.dnEf || v.dn, p1: { x: Mb.x, y: g(Mb.y), z: Mb.z }, p2: { x: Nb.x, y: g(Nb.y), z: Nb.z } }; }
var Ib = { x: Fb.x, y: Fb.yTopo, z: Fb.z }, Jb = { x: Fb.x, y: Fb.yBase, z: Fb.z }, Kb = Fb.desvioCalc;
return Kb ? [Hb(Gb, Kb.bocal, Kb.p1), Hb(Gb + "-dv", Kb.p1, Kb.p2), Hb(Gb + "-v", Ib, Jb)] : [Hb(Gb, Ib, Jb)];
}
function nb(Fb, Gb) { var Hb = null; Fb.quinas.forEach(function (Ib) { var Jb = Math.abs(Gb - Ib); if (Fb.fechada) Jb = Math.min(Jb, Fb.L - Jb); if (Hb == null || Jb < Hb) Hb = Jb; }); return Hb; }
function ob(Fb, Gb) {
var Hb = null; e(Fb && Fb.telhados).forEach(function (Pb) { if (String(Pb.id) === String(Gb.telhado)) Hb = Pb; });
if (!Hb || !Hb.ok) return null;
var Ib = hb(e(Gb.segs)), Jb = ca(Fb, Gb), Kb = 0, Lb = {}, Mb = false;
e(Gb.segs).forEach(function (Pb) { Kb += x(Pb); });
var Nb = e(Fb.condutores).filter(function (Pb) { return Pb && Pb.ok && String(Pb.calha) === String(Gb.id); }), Ob = {};
Ib.forEach(function (Pb) {
Pb.areas = []; Pb.A = 0; Pb.amostras = []; Pb.ids = [];
jb(Pb, Jb, Hb);
var Qb = [];
Nb.forEach(function (Sb) {
var Tb = c(Sb.posEf, 0.5) * Kb - Pb.offset;
if (Ob[Sb.id] || Tb < -1e-6 || Tb > Pb.L + 1e-6) return;
Ob[Sb.id] = 1; Qb.push({ id: Sb.id, s: Math.max(0, Math.min(Pb.L, Tb)) });
});
Qb.sort(function (Sb, Tb) { return Sb.s - Tb.s; });
Pb.pos = Qb.map(function (Sb) { return Sb.s; }); Pb.ids = Qb.map(function (Sb) { return Sb.id; });
if (!Pb.areas.length || !(Pb.L > 0.1)) return;
if (!Pb.pos.length) { Mb = true; return; }
var Rb = kb(Pb);
Pb.pos.forEach(function (Sb, Tb) {
var Ub = { areaInfluencia_m2: g(Pb.A * Rb[Tb]) }, Vb = nb(Pb, Sb);
if (Vb != null && Vb <= 4) { Ub.curva = "canto_reto"; Ub.distanciaCurva_m = g(Math.max(0.01, Vb)); }
Lb[Pb.ids[Tb]] = Ub;
});
});
return Mb || !Object.keys(Lb).length ? null : Lb;
}
function pb(Fb, Gb) {
var Hb = qb(Fb, Gb);
var Ib = Hb && Hb.ok && e(Hb.estado && Hb.estado.platibandas).some(function (Tb) { return Tb && Tb.ok && Tb.herdar; });
if (!Ib) return Hb;
var Jb = b("BimEdit", "./bimedit.js"), Kb = e(Fb), Lb = Jb.aplicar(Jb.sanear(Kb));
function Mb(Tb) {
var Ub = false;
["calhasEmbutidas", "bordas", "condutores", "platibandas", "rufosEncontro", "telhados"].forEach(function (Vb) { e(Lb[Vb]).forEach(function (Wb) { if (Wb && String(Wb.id) === String(Tb)) Ub = true; }); });
e(Lb.instalacoes && Lb.instalacoes.trechos).forEach(function (Vb) { if (Vb && String(Vb.id) === String(Tb)) Ub = true; });
return Ub;
}
function Nb(Tb) { return JSON.stringify(e(Tb).filter(function (Ub) { return Ub.op !== "apagar"; })); }
for (var Ob = 0; Ob < 2; Ob++) {
var Pb = qb(Kb.concat([i(Hb.lote)]), Gb);
if (!Pb || !Pb.ok) return Hb;
if (Nb(Pb.ops) === Nb(Hb.ops)) { Pb.ops = Hb.ops; Pb.lote = Hb.lote; Pb.estado = Hb.estado; return Pb; }
var Qb = {}; Pb.ops.forEach(function (Tb) { if (Tb.op !== "apagar") Qb[String(Tb.id)] = true; });
var Rb = {}, Sb = Pb.ops.filter(function (Tb) { if (Tb.op !== "apagar") return true; if (!Mb(Tb.id)) return false; Rb[String(Tb.id)] = true; return true; });
Hb.ops.forEach(function (Tb) { if (Tb.op === "apagar" && Mb(Tb.id) && !Qb[String(Tb.id)] && !Rb[String(Tb.id)]) Sb.push(Tb); });
Pb.ops = Sb; Pb.lote = { op: "lote", id: Hb.lote.id, origem: Hb.lote.origem, ops: Sb }; Pb.estado = Jb.aplicar(Jb.sanear(Kb.concat([i(Pb.lote)])));
Hb = Pb;
}
(Hb.avisos = Hb.avisos || []).push("A seção da calha e a área do telhado (que recua até a platibanda herdada) não fecharam em 3 passadas: rode \"Rufos, calhas e descidas\" de novo.");
return Hb;
}
function qb(Fb, Gb) {
Gb = Gb || {};
var Hb = b("BimEdit", "./bimedit.js"), Ib = b("HidAP", "./hidap.js"), Jb = Pa(), Kb = b("BimInst", "./biminst.js");
if (!Hb || !Ib || !Jb) return { ok: false, motivo: "Os motores (js/bimedit.js, js/hidap.js, js/hidnormas.js) não carregaram." };
var Lb = e(Fb), Mb = [], Nb = [], Ob = [], Pb = [], Qb = [];
function Rb(Fc) { return Hb.aplicar(Hb.sanear(Lb.concat(Fc || []))); }
function Sb(Fc) {
if (Fc.op !== "apagar") for (var Gc = 0; Gc < Qb.length; Gc++) if (Qb[Gc].op === Fc.op && String(Qb[Gc].id) === String(Fc.id)) { Object.keys(Fc).forEach(function (Hc) { Qb[Gc][Hc] = Fc[Hc]; }); return; }
Qb.push(Fc);
}
function Tb(Fc, Gc) {
var Hc = false;
["calhasEmbutidas", "bordas", "condutores", "platibandas", "rufosEncontro", "telhados"].forEach(function (Ic) { e(Fc[Ic]).forEach(function (Jc) { if (Jc && String(Jc.id) === String(Gc)) Hc = true; }); });
e(Fc.instalacoes && Fc.instalacoes.trechos).forEach(function (Ic) { if (Ic && String(Ic.id) === String(Gc)) Hc = true; });
return Hc;
}
var Ub = Rb();
var Vb = e(Ub.telhados).filter(function (Fc) { return Fc && Fc.ok && Fc.modo === "perimetro" && (Gb.telhado == null || String(Fc.id) === String(Gb.telhado)); });
if (!Vb.length) return { ok: false, motivo: "Nenhum telhado por perímetro no modelo (Cobertura › Telhado)." };
var Wb = ra(Gb.material);
if (ib() == null) {
var Xb = "tabela ap.chuva_inclinada (NBR 10844 5.1.5, Figura 1: chuva com vento, tg θ = 2) não carregada: sem ela a área de contribuição das águas não se calcula — pendente";
return { ok: false, motivo: Xb, avisos: [Xb], pendencias: [{ chave: "ap.chuva_inclinada", motivo: Xb }] };
}
var Yb = d(Number(Gb.periodoRetorno_anos)) ? Number(Gb.periodoRetorno_anos) : Xa(Gb.situacao);
var Zb = Gb.cidade ? { cidade: Gb.cidade, texto: Gb.cidade, origem: "informada" } : Wa(Gb.obra, Gb.cliente), _b;
if (d(Number(Gb.intensidade_mm_h)) && f(Gb.fonteIntensidade).trim()) _b = { valor_mm_h: Number(Gb.intensidade_mm_h), periodo_anos: Yb, origem: "informada", texto: "I = " + Number(Gb.intensidade_mm_h) + " mm/h — informada pelo projetista: " + Gb.fonteIntensidade };
else _b = _a(Zb.cidade, Yb, { postoReferencia: Gb.postoReferencia, postoConfirmado: Gb.postoConfirmado });
if (_b.aviso) Mb.push(_b.aviso);
var $b = Wa(Gb.obra, Gb.cliente);
if (!_b.aviso && _b.origem === "tabela" && e($b.varios).length > 1 && $b.cidade === _b.localidade)
Mb.push("A cidade da obra tem " + $b.varios.length + " postos na Tabela 5 (" + $b.varios.join("; ") + ") e o endereço não cita o bairro: adotado o de MAIOR intensidade para T = " + Yb + " anos (" + _b.localidade + ", " + _b.valor_mm_h + " mm/h). Escreva o posto se for outro.");
if (_b.valor_mm_h == null) return { ok: false, motivo: _b.aviso || "Sem intensidade pluviométrica.", avisos: Mb };
Ob.push("Intensidade pluviométrica: " + _b.texto + (Zb.origem && _b.origem !== "informada" ? " (cidade lida de: " + Zb.origem + (Zb.texto ? " — \"" + Zb.texto + "\"" : "") + ")" : "") + ".");
Ob.push("Período de retorno T = " + Yb + " anos (coberturas, NBR 10844 item 5.1.2); duração da chuva 5 min (item 5.1.3).");
var ac = Xa("sem_extravasamento"), bc = null, cc = null, dc = !d(Number(Gb.periodoRetorno_anos)) && _b.origem !== "informada" && ac != null && ac !== Yb, ec = [];
if (dc) {
bc = _a(Zb.cidade, ac, { postoReferencia: Gb.postoReferencia, postoConfirmado: Gb.postoConfirmado });
if (bc.valor_mm_h == null) { cc = bc; bc = null; }
}
var fc = [];
if (Gb.calhaBeiral) Vb.forEach(function (Fc) {
var Gc = {}, Hc = $a + "b-" + Fc.id;
Q(Ub).forEach(function (Jc) { if (String(Jc.telhado) === String(Fc.id) && String(Jc.id) !== Hc) Jc.arestas.forEach(function (Kc) { Gc[Number(Kc)] = true; }); });
var Ic = e(Fc.arestasCalc).filter(function (Jc) { return Jc.define && !Gc[Jc.orig]; }).map(function (Jc) { return Jc.orig; });
if (Ic.length) { Sb({ op: "borda", id: Hc, telhado: String(Fc.id), tipoBorda: "calha", arestas: Ic }); fc.push(Hc); }
});
var gc = fc.map(function (Fc) { return { op: "borda", id: Fc, cotaAuto: true }; });
Q(Ub).forEach(function (Fc) {
if (Fc.cotaAuto || !Vb.some(function (Gc) { return String(Gc.id) === String(Fc.telhado); })) return;
gc.push(Fc.tipo === "embutida" ? { op: "calha", id: Fc.id, cotaAuto: true } : { op: "borda", id: Fc.id, cotaAuto: true });
});
var hc = Rb(Qb.concat(gc));
var ic = Q(hc).filter(function (Fc) { return Vb.some(function (Gc) { return String(Gc.id) === String(Fc.telhado); }); });
if (!ic.length) return { ok: false, motivo: "Nenhuma calha: marque \"calha de beiral\" ou lance a calha embutida da platibanda.", avisos: Mb };
var jc = Jb.consulta("ap.manning.n", { material: "chapa_metalica" }, "n"), kc = Jb.consulta("ap.calha.declividade_minima", null, "valor"), lc = Jb.consulta("ap.condutor_vertical.di_minimo_mm", null, "valor");
var mc = Gb.saidaCalha === "funil" ? "funil" : "aresta_viva", nc = cb(mc).H[0].H;
var oc = Kb && Kb.MATERIAIS && Kb.MATERIAIS.pvc_serie_r ? e(Kb.MATERIAIS.pvc_serie_r.dns) : [];
var pc = d(Number(Gb.declividadePct)) ? Number(Gb.declividadePct) : (kc.ok ? c(kc.valor, null) : null);
if (pc == null) return { ok: false, motivo: "Sem a declividade mínima da calha (tabela da norma)." };
if (kc.ok && pc < c(kc.valor, 0)) Mb.push("Declividade da calha " + m(pc) + "% abaixo do mínimo de " + m(c(kc.valor, 0)) + "% da NBR 10844 (item 5.5.2).");
Nb.push("lâmina d'água da calha retangular = metade da altura (premissa da RA: a norma não traz borda livre para a retangular)");
Nb.push("descidas nas extremidades da calha (divisor de águas entre elas); calha com menos de 2 m: uma descida — parâmetro adotado");
Nb.push("vazão de cada descida = I × a área de influência dela / 60: cada ponto da água escorre no sentido da maior declividade até o beiral (ou pelo rincão até a quina) e vai para a descida mais próxima ao longo da calha (divisor no meio do vão); a área de cada água é a do caso (b); calha que dá a volta (telhado de 4 águas): descidas nas quinas, com o coeficiente da Tabela 1 (canto reto)");
Nb.push("condutor vertical pelo ÁBACO da NBR 10844, Figura 3 (" + (mc === "funil" ? "b) calha com funil de saída" : "a) calha com saída em aresta viva") + ", item 5.6.4): " + na.abaco.tipoFonte + " — " + na.abaco.incerteza.split(";")[0] + "; Di do PVC série R pela NBR 5688; " + (na.abaco.exemplarLicenciado ? "" : "conferir no exemplar licenciado antes do memorial assinado"));
Nb.push("o ábaco começa em H = " + nc + " mm: a lâmina na saída da calha (metade da altura) fica ≥ " + nc + " mm; H acima da última curva e L acima de 25 m usam a última curva (a favor da segurança)");
var qc = {};
(function () {
var Fc = ic.map(function (Hc) { return { op: "condutor", id: "__L-" + Hc.id, calha: String(Hc.id), pos: 0.5 }; }), Gc = Rb(Qb.concat(Fc, gc));
e(Gc.condutores).forEach(function (Hc) { if (Hc && Hc.ok && String(Hc.id).indexOf("__L-") === 0) qc[String(Hc.id).slice(4)] = c(Hc.alturaM, null); });
})();
var rc = {};
var sc = [], tc = {}, uc = Math.max(1, Math.round(c(Gb.descidasMin, 2)));
function vc(Fc, Gc, Hc) { var Ic = String(Fc).indexOf($a) === 0 ? String(Fc) : $a + Fc; return Ic + "-cd" + (Gc + 1) + (Hc != null ? "-" + (Hc + 1) : ""); }
var wc = false;
ic.forEach(function (Fc) {
var Gc = Vb.filter(function (Cd) { return String(Cd.id) === String(Fc.telhado); })[0];
var Hc = Fc.tipo === "embutida" && dc ? bc : _b;
if (!Hc) {
var Ic = "Calha embutida " + Fc.id + " (T = " + ac + " anos, NBR 10844 item 5.1.2 c) PENDENTE: " + (cc && cc.aviso ? cc.aviso : "sem intensidade para este período de retorno") + " — informe a intensidade de T = " + ac + " anos com a fonte (intensidade_mm_h + fonteIntensidade). Não foi calculada com T = " + Yb + " anos (menor que o da norma).";
Mb.push(Ic); ec.push(Ic); Pb.push({ chave: "ap.intensidade.localidade[T=" + ac + "]", motivo: Ic });
return;
}
if (Hc === bc && !wc) {
wc = true;
Nb.push("calha embutida (platibanda): T = " + ac + " anos — o extravasamento cai dentro da edificação (NBR 10844 item 5.1.2 c); " + bc.texto);
var Jc = bc.aviso;
if (Jc && bc.avisoPosto && Mb.some(function (Cd) { return /NÃO vale mais/.test(Cd); })) Jc = Jc.replace(bc.avisoPosto, "O mesmo posto antigo (aviso acima), para T = " + ac + " anos");
if (Jc) Mb.push("Calha embutida (T = " + ac + " anos): " + Jc);
}
var Kc = Fc.segs, Lc = hb(Kc);
var Mc = ca(hc, Fc), Nc = 0;
Kc.forEach(function (Cd) { Nc += x(Cd); });
var Oc = e(Ub.condutores).filter(function (Cd) { return Cd && Cd.ok && String(Cd.calha) === String(Fc.id) && (Cd.manual || String(Cd.id).indexOf($a) !== 0); }), Pc = {}, Qc = {}, Rc = {};
Oc.forEach(function (Cd) { Qc[Cd.id] = 1; Rc[Cd.id] = Cd.desvioCalc || null; });
if (Oc.length) Mb.push("Calha " + Fc.id + ": " + Oc.length + " descida(s) lançada(s) ou posicionada(s) à mão (" + Oc.map(function (Cd) { return Cd.id; }).join(", ") + ") ficaram onde estão e entraram na conta (o DN é o do cálculo); para o arranjo automático, use \"Voltar ao automático\" nas propriedades da descida (ou apague-a) e rode de novo.");
Lc.forEach(function (Cd) {
Cd.areas = []; Cd.A = 0; Cd.amostras = []; Cd.fixos = [];
Oc.forEach(function (Ed) {
var Fd = c(Ed.posEf, 0.5) * Nc - Cd.offset;
if (Pc[Ed.id] || Fd < -1e-6 || Fd > Cd.L + 1e-6) return;
Pc[Ed.id] = 1; Cd.fixos.push({ id: Ed.id, s: Math.max(0, Math.min(Cd.L, Fd)) });
});
jb(Cd, Mc, Gc);
Cd.Q = Hc.valor_mm_h * Cd.A / 60;
var Dd = Math.min(0.15, Cd.L / 4);
Cd.pos = Cd.fixos.length ? Cd.fixos.map(function (Ed) { return Ed.s; }) : Cd.fechada ? Cd.quinas.slice() : (Cd.L < 2 || uc === 1 ? [Dd] : [Dd, Cd.L - Dd]);
Cd.pos.sort(function (Ed, Fd) { return Ed - Fd; });
});
Lc = Lc.filter(function (Cd) { return Cd.areas.length && Cd.L > 0.1; });
if (!Lc.length) { Mb.push("Calha " + Fc.id + ": nenhuma água inclinada escorre para ela."); return; }
var Sc = rc[String(Gc.id)] === undefined ? (rc[String(Gc.id)] = La(hc, Gc)) : null, Tc = ic.filter(function (Cd) { return String(Cd.telhado) === String(Gc.id); }).length;
if (Sc) {
Sc.pend.forEach(function (Cd) { Mb.push("Telhado " + Gc.id + ": " + Cd); Pb.push({ chave: "ap.area_contribuicao.paredes", motivo: Cd }); });
if (Sc.area_m2 > 0 && Tc > 1) { var Uc = "Telhado " + Gc.id + " tem " + Tc + " calhas: a contribuição das paredes (" + m(Sc.area_m2) + " m²) não se reparte sem o projetista dizer para onde escorre — pendente, fora da conta das calhas"; Mb.push(Uc); Pb.push({ chave: "ap.area_contribuicao.paredes", motivo: Uc }); Sc = null; }
else if (Sc.area_m2 > 0) {
var Vc = Lc.reduce(function (Cd, Dd) { return Cd + Dd.A; }, 0);
Lc.forEach(function (Cd) { Cd.Ap = Vc > 0 ? Sc.area_m2 * Cd.A / Vc : Sc.area_m2 / Lc.length; Cd.paredes = Sc; Cd.Q = Hc.valor_mm_h * (Cd.A + Cd.Ap) / 60; });
Nb.push("calha " + Fc.id + ": a contribuição das paredes/platibandas (" + m(Sc.area_m2) + " m², caso (" + Sc.itens[0].caso + ") da Figura 2) entra na calha do telhado, repartida entre os trechos pela área das águas e entre as descidas como a água (adotado — a norma não diz para onde escorre cada parede)");
} else if (Sc.itens.length) Nb.push("calha " + Fc.id + ": as paredes/platibandas junto à cobertura (caso (" + Sc.itens[0].caso + ") da Figura 2) não somam área à calha: a parede oposta de mesma área faz sombra e só conta a parte acima dela (NBR 10844 5.2, Figura 2)");
}
var Wc = kb, Xc = nb;
var Yc = qc[String(Fc.id)];
function Zc(Cd, Dd) { return Yc == null ? null : eb(Cd, Dd, Yc, { saida: mc, dnsMat: oc, diMin: lc.ok ? c(lc.valor, null) : null }); }
if (Yc == null) Mb.push("Calha " + Fc.id + ": sem o comprimento do condutor (L) para o ábaco.");
function _c(Cd, Dd) { if (!Cd) return Cd; var Ed = lb(Dd); if (Ed == null) return null; if (Ed <= Cd.dn) return Cd; var Fd = i(Cd); Fd.dn = Ed; Fd.dnDesvio = Ed; return Fd; }
function $c(Cd) {
var Dd = Cd.pos.slice(), Ed = -1, Fd = -1;
for (var Gd = 0; Gd < Dd.length; Gd++) { var Hd = Gd + 1 < Dd.length ? Dd[Gd + 1] : (Cd.fechada ? Dd[0] + Cd.L : null); if (Hd == null) continue; if (Hd - Dd[Gd] > Fd) { Fd = Hd - Dd[Gd]; Ed = Gd; } }
Dd.push(Ed < 0 ? Cd.L / 2 : (Dd[Ed] + Fd / 2) % Cd.L);
Cd.pos = Dd.sort(function (Id, Jd) { return Id - Jd; });
}
var ad = null, bd = 0;
while (!ad && bd++ < 16) {
Lc.forEach(function (Cd) {
var Dd = Wc(Cd);
Cd.sds = Cd.pos.map(function (Ed, Fd) { var Gd = Xc(Cd, Ed), Hd = { s: Ed, q: Cd.Q * Dd[Fd], areaInfluencia_m2: g((Cd.A + (Cd.Ap || 0)) * Dd[Fd]), curva: null, distanciaCurva_m: null }; if (Gd != null && Gd <= 4) { Hd.curva = "canto_reto"; Hd.distanciaCurva_m = g(Math.max(0.01, Gd)); } return Hd; });
});
var cd = null, dd = null;
{
for (var ed = 0; ed < ga.length && !ad; ed++) {
var fd = ga[ed][0], gd = ga[ed][1], hd = 0;
if (gd / 2 < nc) continue;
var id = Lc.map(function (Cd) { return Cd.sds.map(function (Dd) { var Ed = Zc(Dd.q, gd / 2), Fd = Cd.fixos.filter(function (Gd) { return Math.abs(Gd.s - Dd.s) < 1e-6; })[0]; return Fd && Rc[Fd.id] ? _c(Ed, Dd.q) : Ed; }); });
if (id.some(function (Cd) { return Cd.some(function (Dd) { return !Dd; }); })) { dd = id; continue; }
dd = null;
var jd = { situacao: "cobertura", intensidade_mm_h: Hc.valor_mm_h, fonteIntensidade: Hc.texto, areas: [], calhas: [] };
Lc.forEach(function (Cd, Dd) {
var Ed = String(Fc.id) + (Lc.length > 1 ? "#" + (Dd + 1) : "");
Cd.areas.forEach(function (Fd) { jd.areas.push({ id: "A" + (++hd), caso: "b", a: Fd.a, h: Fd.h, b: Fd.b, destino: { calha: Ed } }); });
if (Cd.Ap > 0) jd.areas.push({ id: "A" + (++hd), area_m2: g(Cd.Ap), projecao_m2: 0, memoria: ["paredes e platibandas, caso (" + Cd.paredes.itens[0].caso + ") da Figura 2 (NBR 10844 5.2): " + Cd.paredes.itens[0].txt + " = " + m(Cd.paredes.area_m2) + " m² no telhado, parte deste trecho " + m(Cd.Ap) + " m²"], destino: { calha: Ed } });
jd.calhas.push({ id: Ed, secao: "retangular", base_mm: fd, altura_mm: gd, lamina_mm: gd / 2, declividade_pct: pc, material: "chapa_metalica",
saidas: Cd.sds.map(function (Fd) { var Gd = { areaInfluencia_m2: Fd.areaInfluencia_m2 }; if (Fd.curva) { Gd.curva = Fd.curva; Gd.distanciaCurva_m = Fd.distanciaCurva_m; } return Gd; }) });
});
var kd = Jb.contexto(), ld = null;
try { ld = Ib.calcular({ pluvial: jd }, kd, { trechos: [] }); } catch (Cd) { ld = null; }
var md = ld ? e(ld.calhas) : [], nd = md.length === Lc.length && md.every(function (Cd) { return Cd.capacidade_l_min != null && Cd.vazaoProjeto_l_min != null && Cd.vazaoProjeto_l_min <= Cd.capacidade_l_min; });
if (nd) { ad = { bMm: fd, aMm: gd, hid: md, qAP: ld.areas.reduce(function (Cd, Dd) { return Cd + c(Dd.vazao_l_min, 0); }, 0), pend: kd.pendencias(), ap: ld }; Lc.forEach(function (Cd, Dd) { Cd.sds.forEach(function (Ed, Fd) { Ed.dn = id[Dd][Fd]; }); }); }
else if (ed === ga.length - 1 && md.length) cd = md;
}
}
if (!ad) {
Lc.forEach(function (Cd, Dd) {
var Ed = (dd && dd[Dd] && dd[Dd].some(function (Fd) { return !Fd; })) || (cd && cd[Dd] && !(cd[Dd].vazaoProjeto_l_min <= cd[Dd].capacidade_l_min));
if (Ed) $c(Cd);
});
}
}
if (!ad) { Mb.push("Calha " + Fc.id + ": nenhuma seção até 500 × 200 mm passa com até 16 descidas — aumente a declividade ou divida a calha."); return; }
var od = ad.bMm / 1000, pd = ad.aMm / 1000, qd = 0;
Kc.forEach(function (Cd) { qd += x(Cd); });
if (Fc.tipo === "embutida") Sb({ op: "calha", id: Fc.id, largura: od, altura: pd, declividadePct: pc, cotaAuto: true });
else Sb({ op: "borda", id: Fc.id, largura: od, altura: pd, declividadePct: pc, cotaAuto: true });
var rd = {}, sd = [], td = 0, ud = 0, vd = 0, wd = null, xd = [], yd = null;
Lc.forEach(function (Cd) { Cd.fixos.forEach(function (Dd) { Dd.usado = false; }); });
Lc.forEach(function (Cd, Dd) {
td += Cd.A + (Cd.Ap || 0); ud += Cd.Q; xd = xd.concat(Cd.areas); if (Cd.paredes && !yd) yd = Cd.paredes;
var Ed = ad.hid[Dd];
if (Ed.vazaoProjeto_l_min > vd) { vd = Ed.vazaoProjeto_l_min; wd = Ed.capacidade_l_min; }
var Fd = 0;
Cd.sds.forEach(function (Gd, Hd) {
var Id = Cd.fixos.filter(function (Kd) { return !Kd.usado && Math.abs(Kd.s - Gd.s) < 1e-6; })[0], Jd;
if (Id) { Id.usado = true; Jd = Id.id; tc[Jd] = 1; Sb({ op: "condutor", id: Jd, dn: c(Gd.dn.dn, 100) }); }
else {
do { Jd = vc(Fc.id, Dd, Lc.length > 1 || Cd.sds.length > 1 ? Fd : null); Fd++; if (Qc[Jd] && !(Lc.length > 1 || Cd.sds.length > 1)) { Jd = vc(Fc.id, Dd, Fd); } } while (Qc[Jd]); rd[Jd] = 1;
Sb({ op: "condutor", id: Jd, calha: String(Fc.id), pos: g(Math.max(0, Math.min(1, (Cd.offset + Gd.s) / qd))), dn: c(Gd.dn.dn, 100) });
}
sd.push({ id: Jd, manual: !!Id, trecho: Dd + 1, pos: g((Cd.offset + Gd.s) / qd), dist_m: g(Gd.s), vazao_l_min: g(Gd.q), area_m2: Gd.areaInfluencia_m2, coef: c(Ed.saidas && Ed.saidas[Hd] && Ed.saidas[Hd].coef, 1), dn: c(Gd.dn.dn, null), abaco: Gd.dn });
});
});
e(Ub.condutores).forEach(function (Cd) { if (Cd && String(Cd.calha) === String(Fc.id) && String(Cd.id).indexOf($a) === 0 && !rd[Cd.id] && !Qc[Cd.id]) Sb({ op: "apagar", id: Cd.id }); });
var zd = 0;
Lc.forEach(function (Cd) { var Dd = Cd.pos; for (var Ed = 0; Ed + 1 < Dd.length; Ed++) zd = Math.max(zd, (Dd[Ed + 1] - Dd[Ed]) / 2); if (Dd.length === 1) zd = Math.max(zd, Cd.L); });
var Ad = O(od, pd + zd * pc / 100), Bd = t(r, Ad, "dev");
sc.push({ id: Fc.id, tipo: Fc.tipo, telhado: Fc.telhado, trechos: Lc.length, areas: xd, paredes: yd, area_m2: g(td), intensidade_mm_h: Hc.valor_mm_h, periodo_anos: Hc.periodo_anos, vazao_l_min: g(ud), comprimento: g(qd),
largura_mm: ad.bMm, altura_mm: ad.aMm, lamina_mm: ad.aMm / 2, declividade_pct: pc, n: jc.ok ? c(jc.valor, null) : null,
capacidade_l_min: g(wd), vazaoProjeto_l_min: g(vd), vazaoHidAP_l_min: g(ad.qAP), hidap: ad.hid,
desenvolvimento: Ad, sinapi: Bd ? s(Bd.ref) : null, queda_m: g(zd * pc / 100), descidas: sd, pendencias: ad.pend });
});
if (!sc.length) return { ok: false, motivo: ec.length ? ec.join(" ") : "Nenhuma calha dimensionada.", avisos: Mb, pendencias: Pb };
var xc = [];
if (Gb.rufos !== false) Vb.forEach(function (Fc) {
var Gc = "tel-rufo-" + Fc.id, Hc = Ba(Ub, Fc, {});
if (Hc.length) Sb({ op: "rufo", id: Gc, telhado: String(Fc.id), material: Wb });
else if (Tb(Ub, Gc)) Sb({ op: "apagar", id: Gc });
});
var yc = Rb(Qb), zc = Gb.ligarHidro !== false && !!Kb;
if (zc) {
var Ac = {}, Bc = {}, Cc = 0;
e(yc.instalacoes && yc.instalacoes.trechos).forEach(function (Fc) { if (Fc) Bc[String(Fc.id)] = 1; });
e(yc.condutores).forEach(function (Fc) {
var Gc = Fc && String(Fc.id).indexOf($a) === 0;
if (!Fc || !Fc.ok || (!Gc && !tc[Fc.id])) return;
if (/^ap-/.test(String(Fc.trecho)) && Bc[String(Fc.trecho)]) { Cc++; return; }
var Hc = $a + "ap-" + (Gc ? String(Fc.id).slice($a.length) : "m-" + Fc.id);
Ac[Hc] = 1;
if (!(Fc.alturaM > 0.05)) return;
mb(Fc, Hc).forEach(function (Ic) { Ac[Ic.id] = 1; Sb(Ic); });
Sb({ op: "condutor", id: Fc.id, trecho: Hc });
});
e(Ub.instalacoes && Ub.instalacoes.trechos).forEach(function (Fc) { if (Fc && String(Fc.id).indexOf($a + "ap-") === 0 && !Ac[Fc.id]) Sb({ op: "apagar", id: Fc.id }); });
if (Cc) Mb.push(Cc + " descida(s) já estão na rede pluvial até a rua: rode de novo o Pluvial até a rua e o Dimensionar para ela acompanhar as calhas.");
}
var Dc = Rb(Qb);
e(Dc.rufosEncontro).forEach(function (Fc) { if (Fc && Fc.ok) { xc.push(Fc); e(Fc.avisos).forEach(function (Gc) { Mb.push("Rufo " + Fc.id + ": " + Gc); }); } });
sc.forEach(function (Fc) {
Ob.push("CALHA " + Fc.id + " (" + (Fc.tipo === "embutida" ? "embutida, atrás da platibanda" : "de beiral") + ", " + m(Fc.comprimento) + " m" + (Fc.trechos > 1 ? " em " + Fc.trechos + " trechos" : "") + "):");
Fc.areas.forEach(function (Hc) {
Ob.push("  · água da aresta " + (Hc.aresta + 1) + " — NBR 10844, área de contribuição caso (b) superfície inclinada: A = (a + h/2)·b, com a = " + m(Hc.a) + " m (projeção horizontal da água COM o beiral de " + m(Hc.beiral) +
" m), h = a·i = " + m(Hc.a) + " × " + m(Hc.i, 1) + "% = " + m(Hc.h, 3) + " m, b = " + m(Hc.b) + " m → A = (" + m(Hc.a) + " + " + m(Hc.h * Hc.kVento, 3) + ") × " + m(Hc.b) + " = " + m(Hc.A) + " m²");
});
if (Fc.paredes && Fc.paredes.itens.length) {
var Gc = Fc.paredes.itens[0];
Ob.push("  · paredes/platibandas junto à cobertura (" + Fc.paredes.faces.map(function (Hc) { return Hc.origem + " " + Hc.id + " (aresta " + (Hc.aresta + 1) + ": h = " + m(Hc.a) + " m acima da telha, b = " + m(Hc.b) + " m)"; }).join("; ") + ") — NBR 10844, item 5.2 e Figura 2, caso (" + Gc.caso + "): " + Gc.txt + " com k = " + m(Gc.k, 2) + " (chuva inclinada, item 5.1.5) → " + m(Gc.area_m2) + " m² somados à calha");
}
if (Fc.periodo_anos !== Yb) Ob.push("  · período de retorno T = " + Fc.periodo_anos + " anos (extravasamento não tolerado, item 5.1.2 c): " + (Fc.periodo_anos === ac && bc ? bc.texto : "I = " + Fc.intensidade_mm_h + " mm/h"));
Ob.push("  · vazão de projeto (item 5.3.1): Q = I·A/60 = " + Fc.intensidade_mm_h + " × " + m(Fc.area_m2) + " / 60 = " + m(Fc.vazao_l_min) + " L/min");
Ob.push("  · " + Fc.descidas.length + " descida(s): " + Fc.descidas.map(function (Hc) { return "a " + m(Hc.dist_m) + " m do início (" + m(Hc.area_m2) + " m², " + m(Hc.vazao_l_min) + " L/min)"; }).join("; ") +
"; Q de projeto na saída (maior saída × coeficiente da Tabela 1 quando há quina a menos de 4 m) = " + m(Fc.vazaoProjeto_l_min) + " L/min");
Ob.push("  · cota: a telha avança " + m(D * 100, 0) + " cm dentro da calha (ficha técnica Wavin; a Eternit dá 10 a 25 cm de balanço com calha), a borda da calha fica " + m(E * 100, 0) + " cm abaixo da face de baixo da telha (adotado) e o fundo cai " + m(Fc.declividade_pct) + " % até cada descida (NBR 10844, item 5.5.2: mínimo " + m(F, 1) + " %); o fundo da calha na descida é o topo do condutor vertical");
Ob.push("  · seção retangular " + Fc.largura_mm + " × " + Fc.altura_mm + " mm, lâmina " + Fc.lamina_mm + " mm, n = " + m(Fc.n, 3) + " (chapa metálica, Tabela 2), i = " + m(Fc.declividade_pct) + "% (mínimo do item 5.5.2): capacidade por Manning-Strickler (item 5.5.7) = " +
m(Fc.capacidade_l_min) + " L/min ≥ " + m(Fc.vazaoProjeto_l_min) + " L/min → ATENDE; queda " + m(Fc.queda_m * 100, 1) + " cm até a descida");
Ob.push("  · desenvolvimento " + m(Fc.desenvolvimento) + " m → " + (Fc.sinapi ? "SINAPI " + Fc.sinapi.codigo + " (" + Fc.sinapi.descricao + ")" : "sem composição SINAPI: orçar à parte"));
Ob.push("  · condutores verticais pelo ábaco da NBR 10844, Figura 3 " + (mc === "funil" ? "(b) funil de saída" : "(a) saída em aresta viva") + " (item 5.6.4: Q_max(D) = mín(curva H, curva L)): " +
Fc.descidas.map(function (Hc) { var Ic = Hc.abaco || {}; return "DN " + Hc.dn + " (Di " + m(Ic.di, 1) + " mm, H = " + m(Ic.H, 0) + " mm, L = " + m(Ic.L) + " m: Q_max = " + m(Ic.Q, 1) + " L/min, limita a curva " + Ic.limita + ", ≥ " + m(Hc.vazao_l_min) + " L/min)"; }).join("; ") +
" — " + na.abaco.tipoFonte + ", incerteza ±2–3 %; diâmetro interno mínimo " + (lc.ok ? lc.valor : "—") + " mm (item 5.6.3)" + (zc ? "; tubo PVC série R no sistema pluvial do hidro, ponta de baixo = espera pluvial no piso" : ""));
e(Fc.pendencias).forEach(function (Hc) { if (!/abacos|ábaco/i.test(String(Hc.chave) + " " + Hc.motivo)) Pb.push(Hc); });
});
xc.forEach(function (Fc) {
if (!Fc.encontros.length) return;
Ob.push("RUFO E CONTRARRUFO " + Fc.id + " (" + Fc.chapa + "): " + Fc.encontros.map(function (Gc) { return "aresta " + (Gc.orig + 1) + " × parede " + Gc.parede + " (" + m(Gc.comprimento) + " m)"; }).join("; ") +
" — rufo " + m(Fc.comprimentoRufo) + " m (" + e(Fc.pecasRufo).map(function (Gc) { return "corte " + m(Gc.corte * 100, 0) + " cm, " + Gc.posicoes.join("/") + ": dobras " + Gc.dobras.fonte; }).join("; ") + "; " + m(Fc.kgRufo, 1) + " kg), contrarrufo " + m(Fc.comprimentoContra) + " m (corte " + m(Fc.corteContraEf * 100, 0) + " cm — desenvolvimento " + oa.obs + "; " + m(Fc.kgContra, 1) + " kg); chapa " + Fc.obsChapa + "; fixação por metro: " + na.fixacao.fonte + ".");
});
var Ec = sc.map(function (Fc) { return { calha: Fc.id, vazao_l_min: Fc.vazaoHidAP_l_min, calhas: Fc.hidap }; });
return { ok: true, lote: { op: "lote", id: $a + "lote", origem: "telhado-nbr10844", ops: Qb }, ops: Qb, intensidade: _b, cidade: Zb, periodo_anos: Yb,
calhas: sc, rufos: xc, memorial: Ob, avisos: Mb, premissas: Nb, pendencias: Pb, verificacao: Ec, estado: Dc };
}
function rb(Fb) { return Fb.cob || (Fb.cob = { plat: {}, ordPlat: [], calha: {}, ordCalha: [], cond: {}, ordCond: [], rufo: {}, ordRufo: [] }); }
function sb(Fb, Gb, Hb, Ib) { return Fb[Gb] === undefined || Fb[Gb] === null || (d(Fb[Gb]) && Fb[Gb] >= Hb && Fb[Gb] <= Ib); }
function tb(Fb) { return Fb === undefined || Fb === null || (Array.isArray(Fb) && Fb.length <= u.vertices && Fb.every(function (Gb) { return d(Gb) && Gb >= 0 && Math.round(Gb) === Gb; })); }
function ub(Fb) {
if (!l(Fb.id)) return false;
if (Fb.telhado !== undefined && !l(Fb.telhado)) return false;
if (!sb(Fb, "espessura", u.esp[0], u.esp[1]) || !sb(Fb, "altura", u.altura[0], u.altura[1]) || !sb(Fb, "topo", u.topo[0], u.topo[1]) || !sb(Fb, "base", u.topo[0], u.topo[1]) ||
!sb(Fb, "abaRufo", u.aba[0], u.aba[1]) || !sb(Fb, "folgaCalha", u.folga[0], u.folga[1])) return false;
if (!tb(Fb.arestas)) return false;
if (Fb.rufoCapa != null && typeof Fb.rufoCapa !== "boolean") return false;
if (Fb.contraRufo != null && typeof Fb.contraRufo !== "boolean") return false;
if (Fb.herdar != null && typeof Fb.herdar !== "boolean") return false;
if (Fb.faseCriada != null && (typeof Fb.faseCriada !== "string" || Fb.faseCriada.length > 40)) return false;
if (Fb.faseDemolida != null && (typeof Fb.faseDemolida !== "string" || Fb.faseDemolida.length > 40)) return false;
return ["telhado", "arestas", "espessura", "altura", "topo", "base", "rufoCapa", "contraRufo", "abaRufo", "folgaCalha", "herdar", "faseCriada", "faseDemolida"].some(function (Gb) { return Fb[Gb] !== undefined; });
}
function vb(Fb) {
if (!l(Fb.id)) return false;
if (Fb.telhado !== undefined && !l(Fb.telhado)) return false;
if (!sb(Fb, "largura", u.calhaLarg[0], u.calhaLarg[1]) || !sb(Fb, "altura", u.calhaAlt[0], u.calhaAlt[1]) || !sb(Fb, "declividadePct", u.decl[0], u.decl[1]) || !sb(Fb, "laminaMm", u.lamina[0], u.lamina[1])) return false;
if (Fb.cotaAuto != null && typeof Fb.cotaAuto !== "boolean") return false;
if (Fb.arestas !== undefined && Fb.arestas !== null && !(tb(Fb.arestas) && Fb.arestas.length >= 1)) return false;
return ["telhado", "arestas", "largura", "altura", "declividadePct", "laminaMm", "cotaAuto"].some(function (Gb) { return Fb[Gb] !== undefined; });
}
function wb(Fb) {
if (!l(Fb.id)) return false;
if (Fb.calha !== undefined && !l(Fb.calha)) return false;
if (!sb(Fb, "pos", 0, 1) || !sb(Fb, "dn", u.dn[0], u.dn[1])) return false;
if (Fb.trecho !== undefined && Fb.trecho !== null && !l(Fb.trecho)) return false;
if (Fb.manual !== undefined && Fb.manual !== null && typeof Fb.manual !== "boolean") return false;
if (Fb.direto !== undefined && Fb.direto !== null && typeof Fb.direto !== "boolean") return false;
if (Fb.desvio !== undefined && Fb.desvio !== null && !(Fb.desvio && d(Fb.desvio.x) && d(Fb.desvio.z) && Math.abs(Fb.desvio.x) < 1e5 && Math.abs(Fb.desvio.z) < 1e5)) return false;
return ["calha", "pos", "dn", "trecho", "manual", "direto", "desvio"].some(function (Gb) { return Fb[Gb] !== undefined; });
}
function xb(Fb) {
if (!l(Fb.id)) return false;
if (Fb.telhado !== undefined && !l(Fb.telhado)) return false;
if (Fb.material !== undefined && Fb.material !== null && !qa[Fb.material]) return false;
if (!sb(Fb, "corteRufo", 0.1, 1) || !sb(Fb, "corteContra", 0.1, 1) || !sb(Fb, "folga", 0, 0.5)) return false;
return ["telhado", "material", "corteRufo", "corteContra", "folga"].some(function (Gb) { return Fb[Gb] !== undefined; });
}
function yb(Fb) {
if (!Fb) return undefined;
if (Fb.op === "platibanda") return ub(Fb);
if (Fb.op === "calha") return vb(Fb);
if (Fb.op === "condutor") return wb(Fb);
if (Fb.op === "rufo") return xb(Fb);
return undefined;
}
var zb = { plat: ["telhado", "arestas", "espessura", "altura", "topo", "base", "rufoCapa", "contraRufo", "abaRufo", "folgaCalha", "herdar", "faseCriada", "faseDemolida"],
calha: ["telhado", "arestas", "largura", "altura", "declividadePct", "laminaMm", "cotaAuto"],
cond: ["calha", "pos", "dn", "trecho", "manual", "direto", "desvio"], rufo: ["telhado", "material", "corteRufo", "corteContra", "folga"] };
function Ab(Fb, Gb) {
if (!Fb || !Gb) return false;
var Hb = rb(Gb), Ib = Fb.id, Jb = Fb.op === "platibanda" ? "plat" : Fb.op === "calha" ? "calha" : Fb.op === "condutor" ? "cond" : Fb.op === "rufo" ? "rufo" : null;
var Kb = { plat: "ordPlat", calha: "ordCalha", cond: "ordCond", rufo: "ordRufo" };
if (Jb) {
if (yb(Fb) !== true) return false;
var Lb = Hb[Jb], Mb = !Lb[Ib];
if (Mb) {
if (Jb !== "cond" && Fb.telhado === undefined) return false;
if (Jb === "calha" && !e(Fb.arestas).length) return false;
if (Jb === "cond" && Fb.calha === undefined) return false;
Lb[Ib] = { id: Ib }; Hb[Kb[Jb]].push(Ib);
}
zb[Jb].forEach(function (Ob) { if (!j(Fb, Ob)) return; if (Fb[Ob] === null) delete Lb[Ib][Ob]; else Lb[Ib][Ob] = i(Fb[Ob]); });
return true;
}
if (Fb.op === "apagar") {
var Nb = false;
["plat", "calha", "cond", "rufo"].forEach(function (Ob) { if (Hb[Ob][Ib]) { delete Hb[Ob][Ib]; Hb[Kb[Ob]].splice(Hb[Kb[Ob]].indexOf(Ib), 1); Nb = true; } });
return Nb;
}
return false;
}
function Bb(Fb, Gb, Hb, Ib, Jb) {
var Kb = Fb && Fb.cob; if (!Kb) return;
Kb.ordCond.forEach(function (Lb) {
var Mb = Kb.cond[Lb]; if (!Mb || !Mb.desvio) return;
var Nb = Kb.calha[Mb.calha] ? Kb.calha[Mb.calha].telhado : Jb(Mb.calha);
if (Nb != null && String(Nb) === String(Gb)) Mb.desvio = { x: h(Mb.desvio.x + Hb), z: h(Mb.desvio.z + Ib) };
});
}
function Cb(Fb, Gb, Hb) {
if (!Fb || !Gb) return;
var Ib = e(Gb.bordas).some(function (Ob) { return Ob && Ob.ok && Ob.tipoBorda === "calha" && Ob.cotaAuto === true; });
var Jb = Fb.cob || (Ib ? rb(Fb) : null); if (!Jb) return;
if (!Jb.ordPlat.length && !Jb.ordCalha.length && !Jb.ordCond.length && !(Jb.ordRufo && Jb.ordRufo.length) && !Ib) return;
var Kb = {}; e(Gb.telhados).forEach(function (Ob) { Kb[String(Ob.id)] = Ob; });
if (Jb.ordCalha.length) {
Gb.calhasEmbutidas = Jb.ordCalha.map(function (Ob) { return P(Jb.calha[Ob], Kb); });
Gb.calhasEmbutidas.forEach(function (Ob) { if (Ob && Ob.ok && Ob.cotaAuto) U(Ob, T(Jb, Ob.id)); });
}
e(Gb.bordas).forEach(function (Ob) { if (Ob && Ob.ok && Ob.tipoBorda === "calha" && Ob.cotaAuto === true) V(Ob, Gb.telhados, T(Jb, Ob.id, Ob)); });
if (Jb.ordPlat.length) Gb.platibandas = Jb.ordPlat.map(function (Ob) { return M(Jb.plat[Ob], Kb, Jb, Gb.caixas); });
if (Jb.ordCond.length) {
var Lb = Infinity; e(Hb).forEach(function (Ob) { var Pb = c(Ob && Ob.elevacao, NaN); if (d(Pb) && Pb < Lb) Lb = Pb; });
var Mb = Q(Gb);
Gb.condutores = Jb.ordCond.map(function (Ob) {
var Pb = Jb.cond[Ob], Qb = null; Mb.forEach(function (Tb) { if (String(Tb.id) === String(Pb.calha)) Qb = Tb; });
var Rb = Qb ? Kb[String(Qb.telhado)] : null, Sb = isFinite(Lb) ? Lb : c(Rb && Rb.elevNivel, 0);
return _(Pb, Mb, Sb);
});
var Nb = {}; e(Gb.instalacoes && Gb.instalacoes.trechos).forEach(function (Ob) { if (Ob && Ob.id != null) Nb[String(Ob.id)] = 1; });
Gb.condutores.forEach(function (Ob) { if (Ob.trecho != null) Ob.noHidro = !!(Nb[String(Ob.trecho)] || Nb[Ob.trecho + "-v"]); });
}
if (Jb.ordRufo && Jb.ordRufo.length) Gb.rufosEncontro = Jb.ordRufo.map(function (Ob) { return Ma(Jb.rufo[Ob], Kb, Gb); });
e(Gb.rufosEncontro).forEach(function (Ob) {
var Pb = Ob && Ob.ok ? Kb[String(Ob.telhado)] : null; if (!Pb || !Pb.conjunto) return;
Pb.rufoEnc = { rufo: Ob.id, contraM: g(c(Ob.comprimentoContra, 0)), rufoM: g(c(Ob.comprimentoRufo, 0)), codigoContra: Ob.sinapiContra ? Ob.sinapiContra.codigo : null };
});
}
function Db(Fb) {
if (!Fb || typeof Fb.estender !== "function") return false;
return Fb.estender({ nome: "cobertura-completa", aplicar: Ab, valida: yb, fim: Cb });
}
var Eb = {
PADRAO: v, SINAPI: o, LIM: u, SECOES_CANDIDATAS: ga,
calcularPlatibanda: M, calcularCalha: P, calcularCondutor: _,
pontoNaCalha: W, saidasComoGerador: ob, kVento: ib, dnDoDesvio: lb, trechosDaDescida: mb, moverDesvios: Bb, DECL_DESVIO_PCT: Z,
listarCalhas: Q, resumoDoTelhado: ba, opsCondutores: $, baseSugerida: aa,
desenvolvimentoCalha: O, entradaPluvial: ea, dimensionarCalhas: fa, secaoMinimaCalha: ha,
facesVerticais: Ha, casoParedes: Ka, paredesDaCalha: La,
quantitativo: ma, sin: s, paredesDaAresta: H, paredeDominante: I, recuosHerdados: K, perfilCalha: S, diagnosticarCobertura: ja,
AVANCO_TELHA: D, FOLGA_VERTICAL: E, DECL_MIN_CALHA_PCT: F,
PADRAO_RUFO: oa, CHAPAS: qa, PREFIXO: $a, encontrosDoTelhado: Ba, calcularRufo: Ma, topoTelhaEm: za,
cidadeDaObra: Wa, postoNoTexto: Va, intensidadeNBR: _a, periodoCobertura: Xa, gerarPluvial: pb, kgPorM: va, DADOS_TEL: na, qAbaco: db, dnPeloAbaco: eb, cortePara: wa, dobrasRufo: xa, valida: yb, aplicarOp: Ab, fim: Cb, registrar: Db,
opPlatibanda: function (Fb, Gb) {
Gb = Gb || {}; var Hb = { op: "platibanda", id: Fb, telhado: Gb.telhado != null ? String(Gb.telhado) : Gb.telhado };
["arestas", "espessura", "altura", "topo", "base", "rufoCapa", "contraRufo", "abaRufo", "folgaCalha", "herdar"].forEach(function (Ib) { if (Gb[Ib] !== undefined && Gb[Ib] !== null) Hb[Ib] = Gb[Ib]; });
return ub(Hb) ? Hb : null;
},
opCalha: function (Fb, Gb) {
Gb = Gb || {}; var Hb = { op: "calha", id: Fb, telhado: Gb.telhado != null ? String(Gb.telhado) : Gb.telhado, arestas: e(Gb.arestas).map(Number) };
["largura", "altura", "declividadePct", "laminaMm", "cotaAuto"].forEach(function (Ib) { if (Gb[Ib] !== undefined && Gb[Ib] !== null) Hb[Ib] = Gb[Ib]; });
if (Hb.cotaAuto === undefined) Hb.cotaAuto = true;
return vb(Hb) ? Hb : null;
},
opCondutor: function (Fb, Gb) {
Gb = Gb || {}; var Hb = { op: "condutor", id: Fb, calha: Gb.calha != null ? String(Gb.calha) : Gb.calha };
["pos", "dn", "manual", "direto", "desvio"].forEach(function (Ib) { if (Gb[Ib] !== undefined && Gb[Ib] !== null) Hb[Ib] = Gb[Ib]; });
return wb(Hb) ? Hb : null;
}
};
Db(b("BimEdit", "./bimedit.js"));
a.BimCobertura = Eb;
if (typeof module !== "undefined" && module.exports) module.exports = Eb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
