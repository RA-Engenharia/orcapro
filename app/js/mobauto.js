/*RA:2914c2544646811e29fa07e68140d565:576cd36ff3165c5b3080ca1054429785*/
(function (a) {
"use strict";
function b(pb, qb) { if (a[pb]) return a[pb]; if (typeof require === "function") { try { return require(qb); } catch (rb) {} } return null; }
function c() { return b("EsqAuto", "./esqauto.js"); }
function d() { return b("MobRegras", "./mobregras.js"); }
function e() { return b("FamiliasCat", "./familiascat.js"); }
function f() { return b("MobCatalogoDados", "./mobcatalogodados.js"); }
function g() { return b("FamiliasPlanejado", "./familiasplanejado.js"); }
function h(pb) { return Array.isArray(pb) ? pb : []; }
function i(pb, qb) { var rb = Number(pb); return pb != null && pb !== "" && isFinite(rb) ? rb : qb; }
function j(pb) { return pb == null ? "" : String(pb); }
function k(pb) { return Math.round(pb * 10000) / 10000; }
function l(pb) { return (Math.round(pb * 100) / 100).toFixed(2).replace(".", ","); }
function m(pb) { var qb = (Math.round(pb * 100) / 100).toFixed(2).split("."); return "R$ " + qb[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + qb[1]; }
var n = 1e-6, o = "mobiliario-automatico", p = "mobiliario-auditor", q = "moba-";
function r(pb) { return d().CRITERIOS[pb].valor; }
function s(pb, qb) { return pb[0] * qb[0] + pb[1] * qb[1]; }
function t(pb, qb) { return [pb[0] - qb[0], pb[1] - qb[1]]; }
function u(pb, qb, rb) { return [pb[0] + qb[0] * rb, pb[1] + qb[1] * rb]; }
function v(pb) { return Math.sqrt(pb[0] * pb[0] + pb[1] * pb[1]); }
function w(pb, qb) {
var rb = false;
for (var sb = 0, tb = qb.length - 1; sb < qb.length; tb = sb++) {
var ub = qb[sb], vb = qb[tb];
if ((ub[1] > pb[1]) !== (vb[1] > pb[1]) && pb[0] < (vb[0] - ub[0]) * (pb[1] - ub[1]) / (vb[1] - ub[1] + 1e-15) + ub[0]) rb = !rb;
}
return rb;
}
function x(pb) { var qb = 0; for (var rb = 0; rb < pb.length; rb++) { var sb = pb[rb], tb = pb[(rb + 1) % pb.length]; qb += sb[0] * tb[1] - tb[0] * sb[1]; } return Math.abs(qb) / 2; }
function y(pb) { return [Math.cos(pb), -Math.sin(pb)]; }
function z(pb) { return [Math.sin(pb), Math.cos(pb)]; }
function A(pb, qb, rb, sb) { var tb = y(qb), ub = z(qb); return [pb[0] + tb[0] * rb + ub[0] * sb, pb[1] + tb[1] * rb + ub[1] * sb]; }
function B(pb, qb, rb, sb, tb, ub) { var vb = A(pb, qb, (rb + sb) / 2, (tb + ub) / 2); return { c: vb, u: y(qb), v: z(qb), hu: Math.abs(sb - rb) / 2, hv: Math.abs(ub - tb) / 2 }; }
function C(pb) { return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (qb) { return [pb.c[0] + pb.u[0] * pb.hu * qb[0] + pb.v[0] * pb.hv * qb[1], pb.c[1] + pb.u[1] * pb.hu * qb[0] + pb.v[1] * pb.hv * qb[1]]; }); }
function D(pb, qb, rb) {
rb = rb == null ? 0.005 : rb;
var sb = [pb.u, pb.v, qb.u, qb.v], tb = t(qb.c, pb.c);
for (var ub = 0; ub < 4; ub++) {
var vb = sb[ub], wb = pb.hu * Math.abs(s(pb.u, vb)) + pb.hv * Math.abs(s(pb.v, vb)), xb = qb.hu * Math.abs(s(qb.u, vb)) + qb.hv * Math.abs(s(qb.v, vb));
if (Math.abs(s(tb, vb)) >= wb + xb - rb) return false;
}
return true;
}
function E(pb, qb, rb) { var sb = t(pb, qb.c); rb = rb || 0; return Math.abs(s(sb, qb.u)) < qb.hu - rb && Math.abs(s(sb, qb.v)) < qb.hv - rb; }
function F(pb, qb) { return { c: pb.c, u: pb.u, v: pb.v, hu: Math.max(0.001, pb.hu - qb), hv: Math.max(0.001, pb.hv - qb) }; }
function G(pb, qb, rb) {
var sb = F(pb, rb == null ? 0.01 : rb);
if (!C(sb).every(function (zb) { return w(zb, qb); })) return false;
for (var tb = 0; tb < qb.length; tb++) {
var ub = qb[tb], vb = qb[(tb + 1) % qb.length], wb = v(t(vb, ub)), xb = Math.max(1, Math.ceil(wb / 0.1));
for (var yb = 0; yb <= xb; yb++) if (E(u(ub, t(vb, ub), yb / xb), sb)) return false;
}
return true;
}
function H(pb) {
var qb = pb[0], rb = pb[1], sb = pb[3], tb = t(rb, qb), ub = t(sb, qb), vb = v(tb), wb = v(ub);
if (vb < 1e-6 || wb < 1e-6) return null;
return { c: [(pb[0][0] + pb[2][0]) / 2, (pb[0][1] + pb[2][1]) / 2], u: [tb[0] / vb, tb[1] / vb], v: [ub[0] / wb, ub[1] / wb], hu: vb / 2, hv: wb / 2 };
}
function I(pb, qb, rb) {
var sb = [];
for (var tb = 0; tb < pb.length; tb++) {
var ub = pb[tb], vb = pb[(tb + 1) % pb.length], wb = s(t(ub, qb), rb), xb = s(t(vb, qb), rb);
if (wb >= 0) sb.push(ub);
if ((wb >= 0) !== (xb >= 0)) { var yb = wb / (wb - xb); sb.push([ub[0] + (vb[0] - ub[0]) * yb, ub[1] + (vb[1] - ub[1]) * yb]); }
}
return sb;
}
function J(pb) {
var qb = null;
for (var rb = 0; rb < pb.length; rb++) { var sb = t(pb[(rb + 1) % pb.length], pb[rb]), tb = v(sb); if (!qb || tb > qb.l) qb = { l: tb, d: [sb[0] / tb, sb[1] / tb] }; }
var ub = qb ? qb.d : [1, 0], vb = [-ub[1], ub[0]], wb = Infinity, xb = -Infinity, yb = Infinity, zb = -Infinity;
pb.forEach(function (Ab) { var Bb = s(Ab, ub), Cb = s(Ab, vb); wb = Math.min(wb, Bb); xb = Math.max(xb, Bb); yb = Math.min(yb, Cb); zb = Math.max(zb, Cb); });
return { d: ub, n: vb, u0: wb, u1: xb, v0: yb, v1: zb, lu: xb - wb, lv: zb - yb, centro: [ub[0] * (wb + xb) / 2 + vb[0] * (yb + zb) / 2, ub[1] * (wb + xb) / 2 + vb[1] * (yb + zb) / 2] };
}
function K(pb, qb, rb) { return c().raio(pb, qb, rb); }
function L(pb) {
var qb = pb.slice().sort(function (sb, tb) { return sb[0] - tb[0]; }), rb = [];
qb.forEach(function (sb) { var tb = rb[rb.length - 1]; if (tb && sb[0] <= tb[1] + 0.02) { tb[1] = Math.max(tb[1], sb[1]); if (tb[2].indexOf(sb[2]) < 0) tb[2].push(sb[2]); } else rb.push([sb[0], sb[1], [sb[2]], sb[3]]); });
return rb;
}
function M(pb, qb, rb) {
var sb = [];
pb.forEach(function (tb) { if (rb <= tb[0] || qb >= tb[1]) { sb.push(tb); return; } if (qb > tb[0]) sb.push([tb[0], qb]); if (rb < tb[1]) sb.push([rb, tb[1]]); });
return sb;
}
function N(pb, qb, rb) {
var sb = rb || pb.pts, tb = [], ub = qb.porParede, vb = c();
for (var wb = 0; wb < sb.length; wb++) {
var xb = sb[wb], yb = sb[(wb + 1) % sb.length], zb = t(yb, xb), Ab = v(zb); if (Ab < 0.05) continue;
var Bb = [zb[0] / Ab, zb[1] / Ab], Cb = [(xb[0] + yb[0]) / 2, (xb[1] + yb[1]) / 2], Db = [-Bb[1], Bb[0]];
var Eb = w(u(Cb, Db, 0.03), sb) ? Db : [-Db[0], -Db[1]];
var Fb = { i: wb, a: xb, b: yb, len: Ab, d: Bb, n: Eb, r: Math.atan2(Eb[0], Eb[1]), paredes: [], portas: [], janelas: [], abertos: [] }, Gb = [];
h(pb.trechos).forEach(function (Jb) {
var Kb = ub[Jb.paredeId]; if (!Kb) return;
var Lb = Kb.espessura / 2, Mb = vb.ptParede(Kb, Jb.t0, Jb.lado * Lb), Nb = vb.ptParede(Kb, Jb.t1, Jb.lado * Lb);
if (Math.abs(s(t(Mb, xb), Eb)) > 0.06 || Math.abs(s(t(Nb, xb), Eb)) > 0.06) return;
var Ob = s(t(Mb, xb), Bb), Pb = s(t(Nb, xb), Bb), Qb = Math.max(0, Math.min(Ob, Pb)), Rb = Math.min(Ab, Math.max(Ob, Pb));
if (Rb - Qb > 0.02) Gb.push([Qb, Rb, Jb.paredeId, Jb.lado]);
});
Fb.paredes = L(Gb);
var Hb = {}; Gb.forEach(function (Jb) { Hb[Jb[2]] = Jb[3]; });
h(qb.vaos).forEach(function (Jb) {
if (Jb.tipo !== "porta" && Jb.tipo !== "janela") return;
var Kb = ub[Jb.parede]; if (!Kb || Hb[Jb.parede] == null) return;
var Lb = vb.ptParede(Kb, Jb.t, Hb[Jb.parede] * Kb.espessura / 2);
if (Math.abs(s(t(Lb, xb), Eb)) > 0.06) return;
var Mb = s(t(Lb, xb), Bb); if (Mb < -Jb.largura / 2 || Mb > Ab + Jb.largura / 2) return;
var Nb = Mb - Jb.largura / 2, Ob = Mb + Jb.largura / 2;
if (Jb.tipo === "porta") {
var Pb = vb.eixoN(Kb.rotY), Qb = s(Eb, Pb) > 0 ? 1 : -1, Rb = Jb.abreFora ? 1 : -1;
Fb.portas.push({ id: Jb.id, s0: Nb, s1: Ob, folha: i(Jb.folha, Jb.largura), dentro: !Jb.correr && Rb === Qb, correr: !!Jb.correr });
} else Fb.janelas.push({ id: Jb.id, s0: Nb, s1: Ob, peitoril: i(Jb.peitoril, 1), topo: i(Jb.peitoril, 1) + i(Jb.altura, 1) });
});
var Ib = [[0, Ab]]; Fb.paredes.forEach(function (Jb) { Ib = M(Ib, Jb[0], Jb[1]); });
Fb.abertos = Ib.filter(function (Jb) { return Jb[1] - Jb[0] > 0.3; });
tb.push(Fb);
}
return { pts: sb, edges: tb, area: x(sb), quadro: J(sb) };
}
function O(pb, qb, rb) {
var sb = pb.paredes.map(function (tb) { return [tb[0], tb[1]]; });
pb.portas.forEach(function (tb) { sb = M(sb, tb.s0, tb.s1); });
pb.janelas.forEach(function (tb) { if (rb > tb.peitoril - 0.02 && qb < tb.topo) sb = M(sb, tb.s0, tb.s1); });
return sb.filter(function (tb) { return tb[1] - tb[0] > 0.1; });
}
function P(pb) {
var qb = [], rb = [], sb = [], tb = r("faixaPorta"), ub = r("janelaFaixa");
pb.edges.forEach(function (vb) {
vb.portas.forEach(function (wb) {
var xb = (wb.s0 + wb.s1) / 2, yb = u(vb.a, vb.d, xb), zb = Math.max(wb.dentro ? wb.folha : 0, tb);
qb.push({ id: wb.id, obb: B(yb, vb.r, -(wb.s1 - wb.s0) / 2, (wb.s1 - wb.s0) / 2, 0, zb), prof: zb, dentro: wb.dentro, folha: wb.folha });
});
vb.janelas.forEach(function (wb) { var xb = (wb.s0 + wb.s1) / 2, yb = u(vb.a, vb.d, xb); rb.push({ id: wb.id, obb: B(yb, vb.r, -(wb.s1 - wb.s0) / 2, (wb.s1 - wb.s0) / 2, 0, ub), peitoril: wb.peitoril, topo: wb.topo }); });
vb.abertos.forEach(function (wb) { var xb = (wb[0] + wb[1]) / 2, yb = u(vb.a, vb.d, xb); sb.push({ obb: B(yb, vb.r, -(wb[1] - wb[0]) / 2, (wb[1] - wb[0]) / 2, 0, 0.3) }); });
});
return { portas: qb, janelas: rb, abertos: sb };
}
var Q = null;
function R(pb) {
if (!Q) { Q = {}; h(f() && f().pecas).forEach(function (qb) { (Q[qb.c] = Q[qb.c] || []).push(qb); }); }
return Q[pb] || [];
}
function S(pb) { return pb.pt === "provisorio-maior-da-categoria" || /^\s*provis/i.test(j(pb.pf)); }
function T(pb) { var qb = /(\d+)\s*(?:cadeiras|poltronas|banquetas)\b/i.exec(j(pb)); return qb ? +qb[1] : 0; }
function U(pb, qb, rb) { return Math.abs(i(pb, 0) - i(qb, 0)) < 0.05 && /redond|round|ø|circular/i.test(j(rb)); }
function V(pb, qb, rb, sb) {
var tb = t(qb, pb.c), ub = Math.max(-pb.hu, Math.min(pb.hu, s(tb, pb.u))), vb = Math.max(-pb.hv, Math.min(pb.hv, s(tb, pb.v)));
var wb = pb.c[0] + pb.u[0] * ub + pb.v[0] * vb, xb = pb.c[1] + pb.u[1] * ub + pb.v[1] * vb;
return v([qb[0] - wb, qb[1] - xb]) < rb - (sb == null ? 0.005 : sb);
}
function W(pb) { var qb = /\((?:kit|conjunto)\s*(?:c\/\s*|com\s*)?(\d+)[^)]*\)|\bkit\s*(?:c\/\s*|com\s*)?(\d+)\b/i.exec(j(pb)); return qb ? +(qb[1] || qb[2]) : 0; }
var X = {};
function Y(pb, qb, rb, sb) {
var tb = qb + "|" + rb + "|" + JSON.stringify(sb || {});
if (X[tb] !== undefined) return X[tb];
var ub = null; try { ub = typeof pb === "function" ? pb(qb, rb, sb || {}) : null; } catch (wb) { ub = null; }
var vb = ub && ub.caixa && isFinite(ub.caixa.x0) ? ub.caixa : null;
X[tb] = vb ? { L: vb.x1 - vb.x0, P: vb.z1 - vb.z0, A: vb.y1 - vb.y0, y0: vb.y0, cen: vb.z0 < -0.01, x0: vb.x0, z0: vb.z0, valores: ub.valores || {} } : null;
return X[tb];
}
function Z(pb, qb, rb, sb, tb) {
var ub = "ra-cat-" + qb, vb = Y(pb.aval, ub, rb.id, {}), wb = e(), xb = wb ? wb.obter(ub) : null;
var yb = vb ? vb.cen : (xb && wb.encaixeTroca ? wb.encaixeTroca(xb, xb).centroAntes : false);
return { cat: qb, p: rb, famId: ub, tipoId: rb.id, nome: rb.n, L: vb ? vb.L : rb.L, P: vb ? vb.P : rb.P, A: vb ? vb.A : rb.A, cen: yb, preco: rb.pr, fonte: rb.pf, data: rb.pd,
provisorio: S(rb), fabricante: rb.f || "", linha: rb.li || "", alto: !!rb.ap, estilos: h(rb.e), via: sb, motivoPadrao: tb || "" };
}
function _(pb, qb) {
var rb = pb.filter(function (Hb) { return !S(Hb); }), sb = rb.length ? rb : pb, tb = "";
if (qb.ordem === "larga") { var ub = 0; sb.forEach(function (Hb) { ub = Math.max(ub, Hb.L); }); sb = sb.filter(function (Hb) { return Hb.L >= ub - 0.30; }); }
if (qb.alvoL != null) {
var vb = Infinity; sb.forEach(function (Hb) { vb = Math.min(vb, Math.abs(Hb.L - qb.alvoL)); });
sb = sb.filter(function (Hb) { return Math.abs(Hb.L - qb.alvoL) <= vb + 0.15; });
}
var wb = sb.slice().sort(function (Hb, Ib) { return Hb.pr - Ib.pr; });
if (qb.padrao === "economico") return { p: wb[0], motivo: "padrão econômico: a de menor preço que cabe" };
if (qb.padrao === "alto") {
var xb = e(), yb = pb.filter(function (Hb) { return Hb.ap; });
if (yb.length && xb && xb.arvore) {
var zb = {}; yb.forEach(function (Hb) { zb[Hb.id] = Hb; });
var Ab = xb.arvore("ra-cat-" + pb[0].c);
for (var Bb = 0; Bb < Ab.length; Bb++) for (var Cb = 0; Cb < Ab[Bb].linhas.length; Cb++) for (var Db = 0; Db < Ab[Bb].linhas[Cb].tipos.length; Db++) {
var Eb = Ab[Bb].linhas[Cb].tipos[Db]; if (zb[Eb.tipoId]) return { p: zb[Eb.tipoId], motivo: "alto padrão: " + Ab[Bb].fabricante + " › " + Ab[Bb].linhas[Cb].linha + " › " + j(Eb.acabamento) };
}
}
tb = "alto padrão: nenhuma peça de linha de arquiteto cabe nesta categoria — usei a mais cara do estilo";
return { p: wb[wb.length - 1], motivo: tb };
}
var Fb = wb.filter(function (Hb) { return !Hb.ap; }), Gb = Fb.length ? Fb : wb;
return { p: Gb[Math.floor((Gb.length - 1) / 2)], motivo: "padrão médio: a de preço mediano que cabe" };
}
function $(pb, qb, rb) {
rb = rb || {}; var sb = [], tb = pb.o.estilo;
qb.forEach(function (ub) {
var vb = R(ub).filter(function (Db) { return !(W(Db.n) > 1) && (!rb.filtro || rb.filtro(Db)) && (rb.maxL == null || Db.L <= rb.maxL + n) && (rb.maxP == null || Db.P <= rb.maxP + n) && (rb.maxA == null || Db.A <= rb.maxA + n) && (rb.minL == null || Db.L >= rb.minL - n); });
if (!vb.length) return;
var wb = vb.filter(function (Db) { return h(Db.e).indexOf(tb) >= 0; }), xb = "estilo";
if (!wb.length) { wb = vb.filter(function (Db) { return h(Db.e).indexOf("contemporaneo") >= 0; }); xb = "contemporaneo"; }
if (!wb.length) { wb = vb; xb = "qualquer"; }
var yb = _(wb, { padrao: pb.o.padrao, ordem: rb.ordem, alvoL: rb.alvoL });
var zb = wb.filter(function (Db) { return Db !== yb.p; }).sort(function (Db, Eb) {
if (rb.alvoL != null) return Math.abs(Db.L - rb.alvoL) - Math.abs(Eb.L - rb.alvoL) || Db.pr - Eb.pr;
return (Eb.L - Db.L) || Math.abs(Db.pr - yb.p.pr) - Math.abs(Eb.pr - yb.p.pr);
}).filter(function (Db) { return rb.alvoL != null || Db.L <= yb.p.L + n || rb.ordem === "larga"; });
var Ab = [yb.p].concat(zb);
if (rb.ordem === "larga" && Ab.length > (rb.n || 7)) {
var Bb = Ab.slice(0, 4), Cb = {};
Ab.slice(4).forEach(function (Db) { var Eb = Math.floor(Db.L / 0.25); if (!Cb[Eb]) { Cb[Eb] = 1; Bb.push(Db); } });
Ab = Bb;
}
Ab.slice(0, rb.ordem === "larga" ? Math.max(rb.n || 7, 16) : (rb.n || 7)).forEach(function (Db, Eb) { sb.push(Z(pb, ub, Db, xb, Eb === 0 ? yb.motivo : "")); });
});
return sb;
}
function aa(pb, qb, rb, sb) {
var tb = g(), ub = tb && tb.familia ? tb.familia() : null; if (!ub) return null;
var vb = pb.o.padrao !== "economico", wb = { base: vb ? "base-cor" : "base-branco", aereo: vb ? "aereo-cor" : "aereo-branco", roupeiro: vb ? "roupeiro-cor" : "roupeiro-branco" }[qb];
var xb = null; ub.tipos.forEach(function (Bb) { if (Bb.id === wb) xb = Bb; });
if (!xb) return null;
var yb = { Largura_total: k(rb) }; Object.keys(sb || {}).forEach(function (Bb) { yb[Bb] = sb[Bb]; });
var zb = {}; ub.parametros.forEach(function (Bb) { zb[Bb.nome] = Bb.valor; }); Object.keys(xb.valores).forEach(function (Bb) { zb[Bb] = xb.valores[Bb]; });
var Ab = qb === "aereo" ? i(yb.Altura_instalacao, i(zb.Altura_instalacao, 1.5)) : 0;
return { cat: "planejado-" + qb, famId: ub.id, tipoId: wb, nome: xb.nome, L: rb, P: i(zb.Profundidade, 0.52), A: i(zb.Altura, 0.855), y0: Ab, yFam: Ab, cen: false, inst: yb,
preco: i(zb.Preco_unitario, 0), fonte: j(zb.Fonte_preco), unidadePreco: "m² de frente", provisorio: false, fabricante: "composição própria RA", linha: j(zb.Composicao_id), alto: false, estilos: [], via: "planejado", motivoPadrao: (vb ? "frente amadeirada/cor" : "frente branca") + " (" + j(zb.Composicao_id) + ")" };
}
var ba = { "ra-mob-sofa-reto": "sofa-3-lugares", "ra-mob-sofa-l": "sofa-canto-chaise", "ra-mob-poltrona": "poltrona", "ra-mob-mesa-centro": "mesa-centro", "ra-mob-rack-tv": "rack-painel-tv",
"ra-mob-aparador": "aparador", "ra-mob-tapete": "tapete", "ra-mob-mesa-jantar": "mesa-jantar-6", "ra-mob-banqueta": "banqueta-bancada", "ra-mob-cama": "cama-queen", "ra-mob-criado": "criado-mudo",
"ra-mob-guarda-roupa": "guarda-roupa-pronto", "ra-mob-escrivaninha": "escrivaninha-home-office", "ra-coz-geladeira": "geladeira", "ra-coz-lavadora": "lava-seca-maquina", "ra-lazer-espreguicadeira": "poltrona-externa-espreguicadeira",
"ra-mob-closet": "planejado-roupeiro" };
function ca(pb) {
var qb = j(pb && pb.famId);
if (/^ra-cat-/.test(qb)) return qb.slice(7);
if (qb === "ra-plan-armario") { var rb = j(pb.tipoId); return /^base/.test(rb) ? "planejado-base" : (/^aereo/.test(rb) ? "planejado-aereo" : (/^roupeiro/.test(rb) ? "planejado-roupeiro" : "planejado-" + rb.split("-")[0])); }
if (/churrasqueira/.test(qb)) return "churrasqueira";
return ba[qb] || "";
}
function da(pb, qb) { return pb != null && String(pb).slice(0, 20) === String(qb).slice(0, 20); }
function ea(pb) {
var qb = { conhecido: !!pb, mexidas: {}, apagadas: {} };
(function rb(sb, tb) {
h(sb).forEach(function (ub) {
if (!ub) return;
if (ub.op === "lote") { rb(ub.ops, da(ub.origem, o)); return; }
if (ub.id == null || String(ub.id).indexOf(q) !== 0) return;
if (tb) { if (ub.op === "familia") { delete qb.apagadas[ub.id]; delete qb.mexidas[ub.id]; } return; }
if (ub.op === "apagar") qb.apagadas[ub.id] = 1; else if (ub.op !== "familia") qb.mexidas[ub.id] = 1;
});
})(pb, false);
return qb;
}
function fa(pb, qb, rb) { return { cod: pb, texto: qb, crit: rb || null }; }
function ga(pb, qb) {
if (G(qb, pb.geo.pts, 0.08)) return true;
var rb = pb.L.ambientes.filter(function (sb) { return sb.pav === pb.amb.pav; });
return C(F(qb, 0.08)).every(function (sb) { return rb.some(function (tb) { return w(sb, tb.pts); }); });
}
function ha(pb, qb) {
var rb;
if (!G(qb.fp, qb.zonaPts || pb.geo.pts, 0.01)) return fa("fora", "não cabe dentro do ambiente");
if (qb.y0 < 2.15) for (rb = 0; rb < pb.z.portas.length; rb++) if (D(qb.fp, pb.z.portas[rb].obb)) return fa("porta", "fica na frente da porta " + pb.z.portas[rb].id + " (arco da folha + faixa livre de " + l(r("faixaPorta")) + " m)", "faixaPorta");
for (rb = 0; rb < pb.z.janelas.length; rb++) { var sb = pb.z.janelas[rb]; if (qb.y1 > sb.peitoril - 0.02 && qb.y0 < sb.topo && D(qb.fp, sb.obb)) return fa("janela", "peça de " + l(qb.y1) + " m de altura na frente da janela " + sb.id + " (peitoril " + l(sb.peitoril) + " m)", "janelaFaixa"); }
if (!qb.leve) for (rb = 0; rb < pb.obst.length; rb++) {
var tb = pb.obst[rb]; if (tb.leve || (qb.ignorar && qb.ignorar.indexOf(tb.id) >= 0)) continue;
if (qb.y0 < tb.y1 - 0.01 && tb.y0 < qb.y1 - 0.01 && D(qb.fp, tb.fp)) return fa("colisao", "bate em " + tb.nome);
}
for (var ub = 0; ub < h(qb.usos).length; ub++) {
var vb = qb.usos[ub];
if (!ga(pb, vb.obb)) return fa("circulacao", "não sobra a faixa de " + l(vb.prof) + " m (" + vb.rotulo + ")", vb.crit);
for (rb = 0; rb < pb.obst.length; rb++) { var wb = pb.obst[rb]; if (wb.leve || wb.y0 > 1.8 || (qb.grupo && wb.grupo === qb.grupo) || (qb.ignorar && qb.ignorar.indexOf(wb.id) >= 0)) continue; if (D(vb.obb, wb.fp)) return fa("circulacao", "a faixa de " + l(vb.prof) + " m (" + vb.rotulo + ") bate em " + wb.nome, vb.crit); }
}
if (!qb.leve && qb.y0 < 1.8) for (rb = 0; rb < pb.usos.length; rb++) { var xb = pb.usos[rb]; if ((qb.grupo && xb.grupo === qb.grupo) || (qb.ignorar && qb.ignorar.indexOf(xb.id) >= 0)) continue; if (D(qb.fp, xb.obb)) return fa("circulacao", "invade a faixa de " + l(xb.prof) + " m de " + xb.dono + " (" + xb.rotulo + ")", xb.crit); }
return null;
}
function ia(pb, qb, rb, sb, tb, ub, vb, wb) { return { obb: B(pb, qb, rb, sb, tb, ub), prof: Math.min(Math.abs(sb - rb), Math.abs(ub - tb)), crit: vb, rotulo: wb || d().CRITERIOS[vb].rotulo }; }
function ja(pb, qb, rb, sb, tb, ub, vb) { var wb = ia(pb, qb, -rb / 2, rb / 2, sb, sb + tb, ub, vb); wb.prof = tb; return wb; }
function ka(pb, qb) {
var rb = Math.abs(qb.u[0]) * qb.hu + Math.abs(qb.v[0]) * qb.hv, sb = Math.abs(qb.u[1]) * qb.hu + Math.abs(qb.v[1]) * qb.hv;
return { i0: Math.max(0, Math.floor((qb.c[0] - rb - pb.x0) / pb.h - 0.5) - 1), i1: Math.min(pb.nx - 1, Math.ceil((qb.c[0] + rb - pb.x0) / pb.h - 0.5) + 1),
j0: Math.max(0, Math.floor((qb.c[1] - sb - pb.z0) / pb.h - 0.5) - 1), j1: Math.min(pb.nz - 1, Math.ceil((qb.c[1] + sb - pb.z0) / pb.h - 0.5) + 1) };
}
function la(pb, qb) {
var rb = pb.geo.pts, sb = Infinity, tb = -Infinity, ub = Infinity, vb = -Infinity, wb = 0.05;
rb.forEach(function (Xb) { sb = Math.min(sb, Xb[0]); tb = Math.max(tb, Xb[0]); ub = Math.min(ub, Xb[1]); vb = Math.max(vb, Xb[1]); });
var xb = Math.max(1, Math.ceil((tb - sb) / wb)), yb = Math.max(1, Math.ceil((vb - ub) / wb)), zb = xb * yb, Ab = new Array(zb), Bb = new Array(zb), Cb, Db, Eb, Fb;
var Gb = pb.obst.filter(function (Xb) { return !Xb.leve && Xb.y0 < 1.0; }).map(function (Xb) { return Xb.fp; }).concat(h(qb));
var Hb = { x0: sb, z0: ub, h: wb, nx: xb, nz: yb, occ: Ab, dist: Bb, centro: function (Xb) { return [sb + (Xb % xb + 0.5) * wb, ub + (Math.floor(Xb / xb) + 0.5) * wb]; } };
var Ib = rb.length, Jb = [];
for (Db = 0; Db < yb; Db++) {
var Kb = ub + (Db + 0.5) * wb; Jb.length = 0;
for (var Lb = 0, Mb = Ib - 1; Lb < Ib; Mb = Lb++) { var Nb = rb[Lb], Ob = rb[Mb]; if ((Nb[1] > Kb) !== (Ob[1] > Kb)) Jb.push((Ob[0] - Nb[0]) * (Kb - Nb[1]) / (Ob[1] - Nb[1] + 1e-15) + Nb[0]); }
Jb.sort(function (Xb, Yb) { return Xb - Yb; });
var Pb = 0;
for (Cb = 0; Cb < xb; Cb++) { var Qb = sb + (Cb + 0.5) * wb; while (Pb < Jb.length && Jb[Pb] <= Qb) Pb++; Eb = Db * xb + Cb; Ab[Eb] = (Jb.length - Pb) % 2 === 0; }
}
for (Fb = 0; Fb < Gb.length; Fb++) {
var Rb = Gb[Fb], Sb = ka(Hb, Rb);
for (Db = Sb.j0; Db <= Sb.j1; Db++) for (Cb = Sb.i0; Cb <= Sb.i1; Cb++) { Eb = Db * xb + Cb; if (!Ab[Eb] && E([sb + (Cb + 0.5) * wb, ub + (Db + 0.5) * wb], Rb)) Ab[Eb] = true; }
}
for (Eb = 0; Eb < zb; Eb++) Bb[Eb] = Ab[Eb] ? 0 : 1e9;
var Tb = Math.SQRT2;
function Ub(Xb, Yb, Zb) { if (Bb[Yb] + Zb < Bb[Xb]) Bb[Xb] = Bb[Yb] + Zb; }
for (Db = 0; Db < yb; Db++) for (Cb = 0; Cb < xb; Cb++) { var Vb = Db * xb + Cb; if (Cb === 0 || Db === 0 || Cb === xb - 1 || Db === yb - 1) { if (!Ab[Vb]) Bb[Vb] = Math.min(Bb[Vb], 1); }
if (Cb > 0) Ub(Vb, Vb - 1, 1); if (Db > 0) Ub(Vb, Vb - xb, 1); if (Cb > 0 && Db > 0) Ub(Vb, Vb - xb - 1, Tb); if (Cb < xb - 1 && Db > 0) Ub(Vb, Vb - xb + 1, Tb); }
for (Db = yb - 1; Db >= 0; Db--) for (Cb = xb - 1; Cb >= 0; Cb--) { var Wb = Db * xb + Cb;
if (Cb < xb - 1) Ub(Wb, Wb + 1, 1); if (Db < yb - 1) Ub(Wb, Wb + xb, 1); if (Cb < xb - 1 && Db < yb - 1) Ub(Wb, Wb + xb + 1, Tb); if (Cb > 0 && Db < yb - 1) Ub(Wb, Wb + xb - 1, Tb); }
return Hb;
}
function ma(pb, qb, rb) {
var sb = (rb / 2 - 0.035) / qb.h, tb = qb.nx * qb.nz, ub = new Array(tb), vb = [], wb = qb.nx, xb = qb.nz, yb = qb.dist, zb, Ab, Bb;
var Cb = pb.z.portas.map(function (Hb) { return Hb.obb; }).concat(pb.z.abertos.map(function (Hb) { return Hb.obb; }));
if (!Cb.length) return null;
Cb.forEach(function (Hb) {
var Ib = F(Hb, -0.05), Jb = ka(qb, Ib);
for (Ab = Jb.j0; Ab <= Jb.j1; Ab++) for (zb = Jb.i0; zb <= Jb.i1; zb++) { Bb = Ab * wb + zb; if (ub[Bb] || yb[Bb] < sb) continue; if (E([qb.x0 + (zb + 0.5) * qb.h, qb.z0 + (Ab + 0.5) * qb.h], Ib)) { ub[Bb] = 1; vb.push(Bb); } }
});
while (vb.length) {
var Db = vb.pop(), Eb = Db % wb, Fb = (Db - Eb) / wb, Gb;
if (Eb < wb - 1) { Gb = Db + 1; if (!ub[Gb] && yb[Gb] >= sb) { ub[Gb] = 1; vb.push(Gb); } }
if (Eb > 0) { Gb = Db - 1; if (!ub[Gb] && yb[Gb] >= sb) { ub[Gb] = 1; vb.push(Gb); } }
if (Fb < xb - 1) { Gb = Db + wb; if (!ub[Gb] && yb[Gb] >= sb) { ub[Gb] = 1; vb.push(Gb); } }
if (Fb > 0) { Gb = Db - wb; if (!ub[Gb] && yb[Gb] >= sb) { ub[Gb] = 1; vb.push(Gb); } }
}
return ub;
}
function na(pb, qb, rb) {
var sb = F(rb, -0.05), tb = ka(pb, sb);
for (var ub = tb.j0; ub <= tb.j1; ub++) for (var vb = tb.i0; vb <= tb.i1; vb++) { var wb = ub * pb.nx + vb; if (qb[wb] && E([pb.x0 + (vb + 0.5) * pb.h, pb.z0 + (ub + 0.5) * pb.h], sb)) return true; }
return false;
}
function oa(pb, qb) {
var rb = la(pb, qb && !qb.leve && qb.y0 < 1.0 ? [qb.fp] : []), sb = ma(pb, rb, pb.passagem);
var tb = pb.alvos.slice(); if (qb && qb.usos && qb.usos.length) tb.push({ nome: qb.nome, usos: qb.usos });
if (sb) for (var ub = 0; ub < tb.length; ub++) {
if (!tb[ub].usos.some(function (yb) { return na(rb, sb, yb.obb); })) return fa("acesso", "sem passagem de " + l(pb.passagem) + " m da porta até " + tb[ub].nome, pb.passagemCrit);
}
if (pb.o.acessivel) {
var vb = r(pb.giroCrit) / 2 / rb.h, wb = false;
for (var xb = 0; xb < rb.dist.length && !wb; xb++) if (rb.dist[xb] >= vb) wb = true;
if (!wb) return fa("giro", "não sobra a área de giro de Ø " + l(r(pb.giroCrit)) + " m", pb.giroCrit);
}
return null;
}
function pa(pb, qb) {
var rb = qb.peca, sb = i(rb.y0, 0) + i(qb.dy, 0), tb = sb + rb.A, ub = [], vb = [], wb = rb.L, xb = rb.P;
h(qb.edges || pb.zona.edges).forEach(function (Db) {
O(Db, sb, tb).forEach(function (Eb) {
var Fb = wb + i(qb.folga, 0); if (Eb[1] - Eb[0] < Fb - n) { vb.push(fa("parede", "nenhuma parede livre de " + l(Fb) + " m", qb.folga ? "folgaEncosto" : null)); return; }
var Gb = Eb[0] + wb / 2, Hb = Eb[1] - wb / 2, Ib = [(Gb + Hb) / 2, Gb, Hb], Jb = qb.passo || 0.1;
if (qb.posicoes !== "centro") for (var Kb = Gb + Jb; Kb < Hb - Jb / 2; Kb += Jb) Ib.push(Kb);
Ib.forEach(function (Lb) {
var Mb = u(u(Db.a, Db.d, Lb), Db.n, 0.003), Nb = Db.r;
(qb.variantes || ["ambos"]).forEach(function (Ob) {
if (Ob !== "ambos" && !qa(pb, Mb, Nb, wb, xb, Ob === "esq" ? -1 : 1, qb.zonaPts)) return;
var Pb = { fp: B(Mb, Nb, -wb / 2, wb / 2, 0, xb), y0: sb, y1: tb, usos: qb.usos ? qb.usos(Mb, Nb, Ob) : [], grupo: qb.grupo, leve: !!qb.leve, zonaPts: qb.zonaPts, nome: rb.nome, ignorar: qb.ignorar };
var Qb = ha(pb, Pb); if (Qb) { vb.push(Qb); return; }
ub.push({ sc: qb.score ? qb.score(Db, Lb, Eb, Mb, Nb, Ob) : 0, c: Pb, B: Mb, r: Nb, ed: Db, s: Lb, iv: Eb, variante: Ob });
});
});
});
});
ub.sort(function (Db, Eb) { return Eb.sc - Db.sc; });
var yb = qb.aceitar ? 80 : 14, zb = null;
for (var Ab = 0; Ab < ub.length && Ab < yb; Ab++) {
var Bb = qb.semAcesso ? null : oa(pb, ub[Ab].c);
if (Bb) { vb.push(Bb); continue; }
if (!qb.aceitar) return ub[Ab];
var Cb = qb.aceitar(ub[Ab]);
if (!Cb) return ub[Ab];
if (!zb) { zb = ub[Ab]; zb.recusa = Cb; }
}
if (zb) return zb;
return { falha: ra(vb) };
}
function qa(pb, qb, rb, sb, tb, ub, vb) {
var wb = B(qb, rb, ub < 0 ? -sb / 2 - 0.06 : sb / 2 + 0.01, ub < 0 ? -sb / 2 - 0.01 : sb / 2 + 0.06, 0.1, tb - 0.1);
return !C(wb).some(function (xb) { return w(xb, vb || pb.geo.pts); });
}
function ra(pb) {
if (!pb.length) return fa("parede", "nenhuma parede livre");
var qb = ["acesso", "giro", "circulacao", "colisao", "janela", "porta", "fora", "parede"], rb = {};
pb.forEach(function (ub) { rb[ub.cod] = (rb[ub.cod] || 0) + 1; });
for (var sb = 0; sb < qb.length; sb++) for (var tb = 0; tb < pb.length; tb++) if (pb[tb].cod === qb[sb]) return pb[tb];
return pb[0];
}
function sa(pb, qb) { var rb = ha(pb, qb); if (rb) return rb; return qb.semAcesso ? null : oa(pb, qb); }
function ta(pb) {
var qb = d(), rb = [];
h(pb).forEach(function (sb) {
if (!sb) return;
if (typeof sb === "object") { rb.push(sb); return; }
if (qb.CRITERIOS[sb]) { rb.push(qb.porque(sb)); return; }
var tb = qb.cite(sb); rb.push({ regra: sb, nivel: tb.nivel, texto: tb.texto, fonte: tb.fonte });
});
return rb;
}
function ua(pb, qb) { var rb = d().porque(pb); if (qb) rb.texto = qb; return rb; }
function va(pb, qb, rb, sb, tb, ub) {
ub = ub || {};
var vb = q + pb.amb.id + "-" + qb, wb = sb.B, xb = sb.r, yb = rb.cen ? A(wb, xb, 0, rb.P / 2) : wb, zb = i(rb.y0, 0) + i(ub.dy, 0);
var Ab = { op: "familia", id: vb, famId: rb.famId, tipoId: rb.tipoId, x: k(yb[0]), y: k(pb.amb.base + zb - i(rb.yFam, 0)), z: k(yb[1]), rotY: k(xb), inst: JSON.parse(JSON.stringify(rb.inst || {})) };
pb.ops.push(Ab);
var Bb = sb.c || { fp: B(wb, xb, -rb.L / 2, rb.L / 2, 0, rb.P), usos: [] };
pb.obst.push({ id: vb, fp: Bb.fp, y0: zb, y1: zb + rb.A, leve: !!ub.leve, grupo: ub.grupo || null, nome: rb.nome, auto: true, cat: rb.cat });
h(Bb.usos).forEach(function (Eb) { pb.usos.push({ obb: Eb.obb, grupo: ub.grupo || null, dono: rb.nome, id: vb, prof: Eb.prof, crit: Eb.crit, rotulo: Eb.rotulo }); });
if (h(Bb.usos).length && !ub.leve) pb.alvos.push({ nome: rb.nome, usos: Bb.usos });
var Cb = ta(["faixaPorta"].concat(rb.A + zb > 0.9 ? ["janelaFaixa"] : []).concat(tb || []));
var Db = { id: vb, tipo: "peca", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, tipoAmbiente: pb.tipo, slot: qb, famId: rb.famId, tipoId: rb.tipoId, nome: rb.nome, categoria: rb.cat,
L: k(rb.L), P: k(rb.P), A: k(rb.A), x: Ab.x, y: Ab.y, z: Ab.z, rotY: Ab.rotY, preco: rb.preco, precoTexto: rb.preco ? m(rb.preco) + (rb.unidadePreco ? " / " + rb.unidadePreco : "") : "SEM PREÇO no catálogo — pendência: orce à parte", semPreco: !(rb.preco > 0), fontePreco: rb.fonte || "",
provisorio: !!rb.provisorio, fabricante: rb.fabricante, linha: rb.linha, alto: !!rb.alto, estilo: pb.o.estilo, padrao: pb.o.padrao, via: rb.via, escolha: rb.motivoPadrao || "", opcional: !!ub.opcional,
regras: Cb, reduzido: ub.reduzido || null, inst: Ab.inst };
if (rb.via === "contemporaneo") Db.regras.push({ regra: "PADROES §5", nivel: "P", texto: "sem peça do estilo " + pb.o.estilo + " que caiba: usei a contemporânea (padrão)", fonte: "PADROES-AMBIENTES §5" });
pb.itens.push(Db);
return Db;
}
function wa(pb, qb, rb, sb, tb) {
tb = tb || {};
if (!rb.length) { xa(pb, qb, tb, "nenhuma peça da categoria " + (tb.cats || []).join("/") + " cabe nas medidas do ambiente"); return null; }
var ub = null;
for (var vb = 0; vb < rb.length; vb++) {
var wb = sb(rb[vb]); if (!wb) continue;
var xb = wb.solta ? wb.solta() : pa(pb, wb);
if (xb && !xb.falha) {
var yb = vb > 0 && ub ? { de: rb[0].nome + " (" + l(rb[0].L) + " m)", para: rb[vb].nome + " (" + l(rb[vb].L) + " m)", motivo: ub.texto, regra: ub.crit ? d().criterio(ub.crit).regra : null } : null;
if (yb) pb.reduzidos.push({ ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: qb, texto: "\"" + pb.amb.nome + "\": troquei " + yb.de + " por " + yb.para + " — " + yb.motivo + (yb.regra ? " (" + yb.regra + ")" : "") });
var zb = va(pb, qb, rb[vb], xb, (wb.regras || []).concat(tb.regras || []), { grupo: wb.grupo, leve: wb.leve, opcional: tb.opcional, reduzido: yb, dy: wb.dy });
xb.item = zb; xb.peca = rb[vb];
return xb;
}
if (!ub) ub = xb ? xb.falha : fa("parede", "nenhuma posição");
}
xa(pb, qb, tb, ub ? ub.texto + (ub.crit ? " (" + d().criterio(ub.crit).regra + ")" : "") : "nenhuma posição");
return null;
}
function xa(pb, qb, rb, sb) {
var tb = rb.rotulo || qb;
if (rb.opcional) pb.reduzidos.push({ ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: qb, opcional: true, texto: "\"" + pb.amb.nome + "\": tirei " + tb + " (opcional) — " + sb });
else pb.pend.push({ ambiente: pb.amb.id, slot: qb, texto: "\"" + pb.amb.nome + "\": " + tb + " (obrigatório) não coube — " + sb + ". Ajuste a planta ou ponha à mão; o auditor confere." });
}
function ya(pb, qb, rb) {
var sb = q + pb.amb.id + "-" + qb;
if (pb.hist.apagadas[sb]) { pb.itens.push({ id: sb, tipo: "mantido", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: qb, texto: "você apagou esta peça — não relancei" }); return { apagada: true }; }
var tb = pb.existentes.filter(function (ub) { return ub.id === sb; })[0];
if (!tb && rb) tb = pb.existentes.filter(function (ub) { return !ub.usado && !ub.auto && rb.indexOf(ub.cat) >= 0; })[0];
if (!tb) return null;
tb.usado = true;
pb.itens.push({ id: tb.id, tipo: "mantido", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: qb, texto: tb.auto ? (pb.hist.mexidas[tb.id] ? "mexida por você — mantida onde está" : "já lançada — mantida") : "já existe no ambiente (" + tb.nome + ") — conta para o programa" });
return tb;
}
function za(pb, qb) { return pb.amb.id + ":" + qb; }
function Aa(pb) { var qb = j(pb); return /(?:\+|\bcom)\s*colch/i.test(qb) && !/\bsem\s+colch/i.test(qb); }
function Ba(pb) { return !Aa(pb.n); }
var Ca = { "cama-casal": 1.38, "cama-queen": 1.58, "cama-solteiro": 0.88 };
function Da(pb, qb, rb) {
var sb = Ca[qb.cat]; if (!sb) return null;
var tb = $(pb, ["colchao"], { filtro: function (vb) { return Math.abs(vb.L - sb) < 0.03; } })[0];
if (!tb) { pb.pend.push({ ambiente: pb.amb.id, slot: "colchao", texto: "\"" + pb.amb.nome + "\": a cama " + qb.nome + " não traz colchão e não há colchão de " + l(sb) + " no catálogo — orce o colchão." }); return null; }
var ub = A(qb.B, qb.r, 0, Math.max(0, (qb.P - tb.P) / 2));
return va(pb, "colchao", tb, { B: ub, r: qb.r, c: { fp: B(ub, qb.r, -tb.L / 2, tb.L / 2, 0, tb.P), usos: [] } },
[{ regra: "orçamento", nivel: "P", texto: "a peça " + qb.nome + " não traz colchão: colchão " + l(sb) + " avulso (sem ele o orçamento sairia incompleto)", fonte: "nome da peça no catálogo" }], { leve: true, grupo: rb });
}
function Ea(pb, qb, rb) {
var sb = qb.pecaNome || qb.nome, tb = q + pb.amb.id + "-colchao";
if (Aa(sb)) {
pb.existentes = pb.existentes.filter(function (ub) {
if (ub.id !== tb || !ub.auto || pb.hist.mexidas[ub.id]) return true;
pb.ops.push({ op: "apagar", id: ub.id }); pb.obst = pb.obst.filter(function (vb) { return vb.id !== ub.id; });
pb.itens.push({ id: ub.id, tipo: "removido", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: "colchao", texto: "\"" + pb.amb.nome + "\": tirei o colchão avulso — a cama " + sb + " já traz colchão (não cobrar dois)" });
return false;
});
return;
}
if (!Ca[qb.cat] || ya(pb, "colchao", ["colchao"])) return;
Da(pb, { B: qb.B, r: qb.r, P: qb.P, cat: qb.cat, nome: sb }, rb);
}
function Fa(pb, qb, rb, sb, tb, ub, vb) {
var wb = A(qb.B, qb.r, rb * (qb.L / 2 + sb.L / 2 + 0.02), 0), xb = { fp: B(wb, qb.r, -sb.L / 2, sb.L / 2, 0, sb.P), y0: 0, y1: sb.A, usos: [], grupo: tb, nome: sb.nome, zonaPts: ub.pts };
if (!Ka(pb, wb, qb.r, sb.L)) return { falha: fa("parede", "sem parede ao lado da cabeceira") };
var yb = vb ? ha(pb, xb) : sa(pb, xb); return yb ? { falha: yb } : { B: wb, r: qb.r, c: xb };
}
function Ga(pb, qb) {
var rb = [], sb = pb.existentes.filter(function (tb) { return !tb.usado && !tb.auto && tb.cat === "criado-mudo"; }).length;
(qb ? [0] : [0, 1]).forEach(function (tb) {
var ub = q + pb.amb.id + "-criado-" + (tb + 1);
if (pb.hist.apagadas[ub] || pb.existentes.some(function (vb) { return vb.id === ub; })) return;
if (sb > 0) { sb--; return; }
rb.push(tb);
});
return rb;
}
function Ha(pb) {
var qb = pb.tipo, rb = /solteiro|infantil/.test(qb), sb = pb.zona, tb = pb.o.padrao, ub = r("circDorm"), vb = pb.o.acessivel, wb = r("faixaAcessivel");
var xb = rb ? ["cama-solteiro"] : (tb === "alto" ? ["cama-king", "cama-queen", "cama-casal"] : (qb === "suite" || tb === "medio" ? ["cama-queen", "cama-casal"] : ["cama-casal", "cama-queen"]));
var yb = ["cama-casal", "cama-queen", "cama-king", "cama-solteiro", "beliche-cama-infantil"], zb = za(pb, "cama");
var Ab = ya(pb, "cama", yb), Bb = null;
var Cb = $(pb, ["criado-mudo"], { maxP: 0.5 });
function Db(Jb) { return rb ? [Jb === "dir" ? -1 : 1] : [-1, 1]; }
if (Ab && !Ab.apagada) { Bb = { B: Ab.B, r: Ab.r, L: Ab.L, P: Ab.P, s: null }; Ea(pb, Ab, zb); }
else if (!Ab) {
var Eb = $(pb, xb, { filtro: function (Jb) { return !(Jb.c === "cama-king" && Ba(Jb)); } });
var Fb = Ga(pb, rb);
var Gb = wa(pb, "cama", Eb, function (Jb) {
return { peca: Jb, grupo: zb, zonaPts: sb.pts, edges: sb.edges,
variantes: rb ? ["ambos", "esq", "dir"] : ["ambos"],
aceitar: Fb.length && Cb.length ? function (Kb) {
var Lb = Db(Kb.variante), Mb = { B: Kb.B, r: Kb.r, L: Jb.L };
for (var Nb = 0; Nb < Lb.length; Nb++) {
if (Fb.indexOf(Nb) < 0) continue;
var Ob = false, Pb = null;
for (var Qb = 0; Qb < Cb.length && !Ob; Qb++) { var Rb = Fa(pb, Mb, Lb[Nb], Cb[Qb], zb, sb, true); if (Rb.falha) { if (!Pb) Pb = Rb.falha; } else Ob = true; }
if (!Ob) return Pb || fa("parede", "sem lugar para o criado-mudo");
}
return null;
} : null,
regras: ["circDorm"].concat(rb ? [] : [ua("vaoLateralCasal", "preferível 0,70–0,90 m nas laterais e no pé (dorm-vao-lateral-frente) — conferido no auditor")]).concat(vb ? ["faixaAcessivel", "giro"] : []).concat([{ regra: "dorm-cabeceira-porta-feng-shui", nivel: "?", texto: "cabeceira de preferência em parede sem janela e fora do alinhamento da porta (prática popular, preferir — não exigir)", fonte: "sem fonte — conferir" }, { regra: "dorm-pe-cama-090", nivel: "?", texto: "pé da cama: usei " + l(ub) + " m (dorm-circulacao-minima); 0,90 m é sem fonte", fonte: "sem fonte — conferir" }]),
usos: function (Kb, Lb, Mb) {
var Nb = Jb.L, Ob = Jb.P, Pb = ub, Qb = ub, Rb = [];
if (vb) { if (Mb === "dir" || Mb === "ambos") Pb = wb; else Qb = wb; }
if (Mb !== "esq") Rb.push(ia(Kb, Lb, -Nb / 2 - Pb, -Nb / 2, 0.5, Ob, vb && Pb === wb ? "faixaAcessivel" : "circDorm", "lateral da cama"));
if (Mb !== "dir") Rb.push(ia(Kb, Lb, Nb / 2, Nb / 2 + Qb, 0.5, Ob, vb && Qb === wb ? "faixaAcessivel" : "circDorm", "lateral da cama"));
var Sb = ja(Kb, Lb, Nb, Ob, ub, "circDorm", "pé da cama"); Rb.push(Sb);
return Rb;
},
score: function (Kb, Lb, Mb, Nb, Ob, Pb) {
var Qb = (Kb.janelas.length ? 0 : 3) + (Kb.portas.length ? 0 : 2);
if (rb) Qb += (Pb !== "ambos" ? 2 : 0) - Kb.len * 0.3;
else Qb += Kb.len * 0.2 - Math.abs(Lb - (Mb[0] + Mb[1]) / 2) * 2;
return Qb;
} };
}, { rotulo: "a cama", cats: xb });
if (Gb) Bb = { B: Gb.B, r: Gb.r, L: Gb.peca.L, P: Gb.peca.P, variante: Gb.variante, peca: Gb.peca };
if (Gb && Ba(Gb.peca.p) && Gb.peca.cat !== "cama-king" && !ya(pb, "colchao", ["colchao"])) Da(pb, { B: Gb.B, r: Gb.r, P: Gb.peca.P, cat: Gb.peca.cat, nome: Gb.peca.nome }, zb);
}
if (Bb) {
var Hb = Db(Bb.variante);
Hb.forEach(function (Jb, Kb) {
var Lb = "criado-" + (Kb + 1); if (ya(pb, Lb, ["criado-mudo"])) return;
wa(pb, Lb, Cb, function (Mb) {
return { peca: Mb, grupo: zb, regras: [ua("circDorm", "ao lado da cabeceira, fora da faixa lateral (dorm-circulacao-minima a partir de 0,50 m)"), "dorm-criado-mudo-altura"], solta: function () { return Fa(pb, Bb, Jb, Mb, zb, sb, false); } };
}, { rotulo: "o criado-mudo", cats: ["criado-mudo"] });
});
}
if (!ya(pb, "guarda-roupa", ["guarda-roupa-pronto", "planejado-roupeiro"])) {
var Ib = [];
if (tb === "alto") sb.edges.forEach(function (Jb) { O(Jb, 0, 2.3).forEach(function (Kb) { var Lb = aa(pb, "roupeiro", Math.floor((Kb[1] - Kb[0]) * 100) / 100, { Parede_esquerda: true, Parede_direita: true }); if (Lb && Lb.L >= 0.9) Ib.push(Lb); }); });
Ib.sort(function (Jb, Kb) { return Kb.L - Jb.L; });
Ib = Ib.slice(0, 3).concat($(pb, ["guarda-roupa-pronto"], { ordem: "larga", maxL: Math.min(Ia(sb, 2.3), rb ? 1.6 : 9), n: 12, filtro: rb ? null : function (Jb) { return Jb.L >= 1.0; } }));
wa(pb, "guarda-roupa", Ib, function (Jb) {
var Kb = /correr/i.test(Jb.nome), Lb = Kb ? r("circDorm") : r("roupeiroGiro"), Mb = Kb ? "circDorm" : "roupeiroGiro";
return { peca: Jb, grupo: za(pb, "gr"), zonaPts: sb.pts, regras: [Mb], usos: function (Nb, Ob) { return [ja(Nb, Ob, Jb.L, Jb.P, Lb, Mb, Kb ? "frente do guarda-roupa de correr" : "frente do guarda-roupa de giro")]; },
score: function (Nb) { return (Nb.janelas.length ? 0 : 2) + (Bb && Math.abs(s(Nb.n, z(Bb.r))) > 0.99 && Math.abs(s(t(Bb.B, Nb.a), Nb.n)) < 0.05 ? -1 : 0) + Nb.len * 0.05; } };
}, { rotulo: "o guarda-roupa", cats: ["guarda-roupa-pronto"] });
}
if (!pb.o.opcionais) return;
if (!rb && !ya(pb, "comoda", ["comoda-sapateira"])) {
wa(pb, "comoda", $(pb, ["comoda-sapateira"], {}), function (Jb) { return { peca: Jb, grupo: za(pb, "com"), zonaPts: sb.pts, regras: ["circDorm"], usos: function (Kb, Lb) { return [ja(Kb, Lb, Jb.L, Jb.P, ub, "circDorm", "frente da cômoda")]; } }; }, { rotulo: "a cômoda", opcional: true });
}
if (rb && !ya(pb, "escrivaninha", ["escrivaninha-home-office"])) La(pb, ["escrivaninha-home-office"], true);
if (Bb && !rb && !ya(pb, "tapete", ["tapete"])) {
wa(pb, "tapete", $(pb, ["tapete"], { minL: Bb.L + 0.4, alvoL: Bb.L + 1.0 }), function (Jb) {
return { peca: Jb, leve: true, regras: [{ regra: "PADROES 3.8", nivel: "P", texto: "tapete sob 2/3 da cama, saindo nas laterais e no pé", fonte: "PADROES-AMBIENTES 3.8 — prática" }], solta: function () {
var Kb = Bb.P * 2 / 3 + 0.3, Lb = A(Bb.B, Bb.r, 0, Kb - Jb.P / 2), Mb = { fp: B(Lb, Bb.r, -Jb.L / 2, Jb.L / 2, 0, Jb.P), y0: 0, y1: Jb.A, leve: true, usos: [], nome: Jb.nome, zonaPts: sb.pts, semAcesso: true };
var Nb = ha(pb, Mb); return Nb ? { falha: Nb } : { B: Lb, r: Bb.r, c: Mb };
} };
}, { rotulo: "o tapete", opcional: true });
}
}
function Ia(pb, qb) { var rb = 0; pb.edges.forEach(function (sb) { O(sb, 0, qb).forEach(function (tb) { rb = Math.max(rb, tb[1] - tb[0]); }); }); return rb; }
function Ja(pb, qb) {
return pb.edges.some(function (rb) {
if (Math.abs(s(t(qb, rb.a), rb.n)) > 0.06) return false;
var sb = s(t(qb, rb.a), rb.d);
return rb.paredes.some(function (tb) { return sb >= tb[0] - 0.02 && sb <= tb[1] + 0.02; });
});
}
function Ka(pb, qb, rb, sb) {
var tb = z(rb);
return pb.geo.edges.some(function (ub) {
if (s(ub.n, tb) < 0.99) return false;
if (Math.abs(s(t(qb, ub.a), ub.n)) > 0.05) return false;
var vb = s(t(qb, ub.a), ub.d);
return O(ub, 0, 0.8).some(function (wb) { return vb - sb / 2 >= wb[0] - 0.01 && vb + sb / 2 <= wb[1] + 0.01; });
});
}
function La(pb, qb, rb) {
var sb = pb.zona, tb = r("homeRecuo"), ub = za(pb, "trab"), vb = Ma(sb);
var wb = wa(pb, "escrivaninha", $(pb, qb, { minL: r("escMesaLargura") }), function (xb) {
return { peca: xb, grupo: ub, zonaPts: sb.pts, regras: ["homeRecuo", "escMesaLargura", "esc-nbr13966-mesa-altura"], usos: function (yb, zb) { return [ja(yb, zb, xb.L, xb.P, tb, "homeRecuo", "recuo da cadeira")]; },
score: function (yb) { if (!vb) return 0; var zb = Math.abs(s(yb.n, vb.n)); return zb < 0.1 ? 3 : (s(yb.n, vb.n) < -0.9 ? -1 : 0); } };
}, { rotulo: "a mesa de trabalho", opcional: rb, cats: qb });
if (!wb) return null;
if (!ya(pb, "cadeira", ["cadeira-escritorio-giratoria"])) {
wa(pb, "cadeira", $(pb, ["cadeira-escritorio-giratoria"], {}), function (xb) {
return { peca: xb, grupo: ub, regras: ["esc-nbr13962-cadeira-assento"], solta: function () {
var yb = wb.peca.P + xb.P / 2 - 0.12, zb = A(wb.B, wb.r, 0, yb), Ab = wb.r + Math.PI, Bb = A(zb, Ab, 0, -xb.P / 2);
var Cb = { fp: B(Bb, Ab, -xb.L / 2, xb.L / 2, 0, xb.P), y0: 0, y1: xb.A, usos: [], grupo: ub, nome: xb.nome, zonaPts: sb.pts, ignorar: [wb.item.id] };
var Db = sa(pb, Cb); return Db ? { falha: Db } : { B: Bb, r: Ab, c: Cb };
} };
}, { rotulo: "a cadeira", opcional: rb });
}
return wb;
}
function Ma(pb) {
var qb = null;
pb.edges.forEach(function (rb) { rb.janelas.forEach(function (sb) { var tb = sb.s1 - sb.s0; if (!qb || tb > qb.w) qb = { w: tb, n: rb.n, ed: rb, s: (sb.s0 + sb.s1) / 2 }; }); });
return qb;
}
function Na(pb) { var qb = /(\d{2,3})\s*pol/.exec(j(pb.n)); return qb ? +qb[1] * 0.0254 : null; }
function Oa(pb, qb) {
qb = qb || pb.zona;
var rb = za(pb, "estar"), sb = r("circPrincipal"), tb = Ma(qb), ub = Infinity;
R("mesa-centro").forEach(function (Nb) { ub = Math.min(ub, Nb.P); });
var vb = r("mesaTv") + (isFinite(ub) ? ub : 0.4) + r("sofaMesaMin");
var wb = ya(pb, "rack", ["rack-painel-tv"]), xb = null;
if (wb && !wb.apagada) xb = { id: wb.id, B: wb.B, r: wb.r, L: wb.L, P: wb.P, A: wb.A || 0.6 };
else if (!wb) {
var yb = wa(pb, "rack", $(pb, ["rack-painel-tv"], { ordem: "larga", maxL: Ia(qb, 0.6) - r("folgaEncosto"), n: 10 }), function (Nb) {
return { peca: Nb, grupo: rb, zonaPts: qb.pts, folga: r("folgaEncosto"), regras: ["folgaEncosto", { regra: "PADROES 3.1", nivel: "P", texto: "TV na parede cega perpendicular à janela principal (sem reflexo na tela)", fonte: "PADROES-AMBIENTES 3.1 — prática" }],
usos: function (Ob, Pb) { return [ja(Ob, Pb, Nb.L, Nb.P, r("mesaTv"), "mesaTv", "frente do móvel da TV")]; },
score: function (Ob, Pb, Qb, Rb) {
var Sb = K(u(Rb, Ob.n, 0.02), Ob.n, qb.pts), Tb = Sb >= Nb.P + vb + 0.7 ? 5 : -5;
if (tb) Tb += Math.abs(s(Ob.n, tb.n)) < 0.1 ? 2 : (s(Ob.n, tb.n) > 0.9 ? -2 : 0);
return Tb + (Ob.portas.length ? 0 : 1) + Ob.len * 0.1 - Math.abs(Pb - (Qb[0] + Qb[1]) / 2);
} };
}, { rotulo: "o rack/painel da TV", cats: ["rack-painel-tv"] });
if (yb) xb = { id: yb.item.id, B: yb.B, r: yb.r, L: yb.peca.L, P: yb.peca.P, A: yb.peca.A };
}
if (!xb) return;
var zb = z(xb.r), Ab = K(u(xb.B, zb, 0.02), zb, qb.pts) + 0.02, Bb = 0;
R("tv").forEach(function (Nb) { Bb = Math.max(Bb, Na(Nb) || 0); });
var Cb = ya(pb, "sofa", ["sofa-3-lugares", "sofa-2-lugares", "sofa-canto-chaise", "sofa-retratil-reclinavel"]), Db = null;
if (Cb && !Cb.apagada) Db = { B: Cb.B, r: Cb.r, L: Cb.L, P: Cb.P, zs: Math.abs(s(t(Cb.B, xb.B), zb)) - Cb.P };
else if (!Cb) {
var Eb = wa(pb, "sofa", $(pb, ["sofa-3-lugares", "sofa-2-lugares"], {}), function (Nb) {
return { peca: Nb, grupo: rb, regras: ["circPrincipal", "tvMin", "tvMax", "tvIdeal"], solta: function () {
var Ob = xb.P + vb, Pb = Ab - Nb.P, Qb = [], Rb = null, Sb = Ja(qb, u(xb.B, zb, Ab));
if (Sb && Pb >= Ob - n && Pb <= Bb * r("tvMax") + n) Qb.push({ zs: Pb, parede: true });
var Tb = Math.min(Pb - sb, Bb * r("tvIdeal"));
if (Tb >= Ob - n) Qb.push({ zs: Tb, parede: false });
if (Ob <= Pb - sb + n && Math.abs(Ob - Tb) > 0.05) Qb.push({ zs: Ob, parede: false });
if (!Qb.length) return { falha: fa("circulacao", "a sala não tem fundo para sofá (" + l(Nb.P) + " m) + mesa de centro + " + l(r("mesaTv")) + " m até a TV" + (Sb ? "" : " + a passagem de " + l(sb) + " m atrás do sofá"), Sb ? "mesaTv" : "circPrincipal") };
for (var Ub = 0; Ub < Qb.length; Ub++) {
var Vb = Qb[Ub].zs, Wb = xb.r + Math.PI, Xb = A(xb.B, xb.r, 0, Vb + Nb.P), Yb = [];
if (!Qb[Ub].parede) { var Zb = ia(Xb, Wb, -Nb.L / 2, Nb.L / 2, -sb, 0, "circPrincipal", "passagem atrás do sofá"); Zb.prof = sb; Yb.push(Zb); }
Yb.push(ja(Xb, Wb, Nb.L, Nb.P, r("sofaMesaMin"), "sofaMesaMin", "frente do sofá"));
var _b = { fp: B(Xb, Wb, -Nb.L / 2, Nb.L / 2, 0, Nb.P), y0: 0, y1: Nb.A, usos: Yb, grupo: rb, nome: Nb.nome, zonaPts: qb.pts };
var $b = sa(pb, _b); if (!$b) return { B: Xb, r: Wb, c: _b, zs: Vb }; if (!Rb) Rb = $b;
}
return { falha: Rb };
} };
}, { rotulo: "o sofá", cats: ["sofa-3-lugares", "sofa-2-lugares"] });
if (Eb) Db = { B: Eb.B, r: Eb.r, L: Eb.peca.L, P: Eb.peca.P, zs: Eb.zs };
}
if (Db && !ya(pb, "tv", ["tv"])) {
var Fb = Db.zs, Gb = R("tv").filter(function (Nb) { var Ob = Na(Nb); return Ob && Fb >= Ob * r("tvMin") - n && Fb <= Ob * r("tvMax") + n && Nb.L <= xb.L + 0.6; });
Gb.sort(function (Nb, Ob) { return Math.abs(Na(Nb) * r("tvIdeal") - Fb) - Math.abs(Na(Ob) * r("tvIdeal") - Fb) || (pb.o.padrao === "alto" ? Na(Ob) - Na(Nb) : Na(Nb) - Na(Ob)); });
var Hb = Gb.slice(0, 4).map(function (Nb) { return Z(pb, "tv", Nb, "estilo", "a diagonal mais perto de " + l(Fb) + " ÷ " + l(r("tvIdeal")) + " (distância ideal)"); });
wa(pb, "tv", Hb, function (Nb) {
var Ob = r("tvCentro") - Nb.A / 2;
return { peca: Nb, grupo: rb, dy: Ob, regras: ["tvCentro", "tvIdeal", ua("tvMin", "distância sofá–TV " + l(Fb) + " m dentro de " + l(Na(Nb.p) * r("tvMin")) + "–" + l(Na(Nb.p) * r("tvMax")) + " m (sala-tv-multiplicador-diagonal)")], solta: function () {
var Pb = A(xb.B, xb.r, 0, xb.A > 1.0 ? 0.05 : 0), Qb = { fp: B(Pb, xb.r, -Nb.L / 2, Nb.L / 2, 0, Nb.P), y0: Ob, y1: Ob + Nb.A, usos: [], grupo: rb, nome: Nb.nome, zonaPts: qb.pts, semAcesso: true, ignorar: [xb.id] };
var Rb = ha(pb, Qb); return Rb ? { falha: Rb } : { B: Pb, r: xb.r, c: Qb };
} };
}, { rotulo: "a TV", cats: ["tv"] });
if (!Hb.length) pb.pend.push({ ambiente: pb.amb.id, slot: "tv", texto: "\"" + pb.amb.nome + "\": nenhuma TV do catálogo fica a " + l(Fb) + " m dentro da faixa diagonal × " + l(r("tvMin")) + "–" + l(r("tvMax")) + " (sala-tv-multiplicador-diagonal)." });
}
var Ib = null;
if (Db && !ya(pb, "mesa-centro", ["mesa-centro"])) {
var Jb = Db.zs - xb.P - r("mesaTv") - r("sofaMesaMin");
var Kb = wa(pb, "mesa-centro", $(pb, ["mesa-centro"], { alvoL: Db.L * r("mesaSofaProp"), maxP: Jb, maxL: Db.L }), function (Nb) {
return { peca: Nb, grupo: rb, regras: ["sofaMesa", "mesaTv", "mesaSofaProp"], solta: function () {
var Ob = Math.min(r("sofaMesa"), Db.zs - xb.P - r("mesaTv") - Nb.P), Pb = Db.zs - Ob - Nb.P;
if (Ob < r("sofaMesaMin") - n) return { falha: fa("circulacao", "não sobra " + l(r("sofaMesaMin")) + " m entre a mesa e o sofá", "sofaMesaMin") };
var Qb = A(xb.B, xb.r, 0, Pb), Rb = { fp: B(Qb, xb.r, -Nb.L / 2, Nb.L / 2, 0, Nb.P), y0: 0, y1: Nb.A, usos: [], grupo: rb, nome: Nb.nome, zonaPts: qb.pts, semAcesso: true };
var Sb = sa(pb, Rb); return Sb ? { falha: Sb } : { B: Qb, r: xb.r, c: Rb };
} };
}, { rotulo: "a mesa de centro", cats: ["mesa-centro"] });
if (Kb) Ib = { B: Kb.B, L: Kb.peca.L, P: Kb.peca.P };
}
if (!pb.o.opcionais || !Db) return;
if (!ya(pb, "tapete", ["tapete"])) {
var Lb = Db.zs - xb.P - 0.1 + 0.25;
wa(pb, "tapete", $(pb, ["tapete"], { maxL: Db.L + 0.6, maxP: Lb, ordem: "larga" }), function (Nb) {
return { peca: Nb, leve: true, regras: [{ regra: "PADROES 3.1", nivel: "P", texto: "tapete sob a frente do sofá, 20–30 cm de cada lado", fonte: "PADROES-AMBIENTES 3.1 — prática" }], solta: function () {
var Ob = Db.zs + 0.25, Pb = A(xb.B, xb.r, 0, Ob - Nb.P), Qb = { fp: B(Pb, xb.r, -Nb.L / 2, Nb.L / 2, 0, Nb.P), y0: 0, y1: Nb.A, leve: true, usos: [], nome: Nb.nome, zonaPts: qb.pts, semAcesso: true };
var Rb = ha(pb, Qb); return Rb ? { falha: Rb } : { B: Pb, r: xb.r, c: Qb };
} };
}, { rotulo: "o tapete", opcional: true });
}
if (!ya(pb, "poltrona", ["poltrona"])) {
var Mb = za(pb, "pol");
wa(pb, "poltrona", $(pb, ["poltrona"], {}), function (Nb) {
return { peca: Nb, grupo: Mb, regras: ["circPrincipal"], solta: function () {
var Ob = Ib ? s(t(Ib.B, xb.B), zb) + Ib.P / 2 : Db.zs - 0.6, Pb = null;
for (var Qb = -1; Qb <= 1; Qb += 2) {
var Rb = Qb * (Math.max(Db.L / 2, Ib ? Ib.L / 2 + 0.5 : 0) + 0.15 + Nb.P / 2), Sb = A(xb.B, xb.r, Rb, Ob), Tb = xb.r - Qb * Math.PI / 2, Ub = A(Sb, Tb, 0, -Nb.P / 2);
var Vb = { fp: B(Ub, Tb, -Nb.L / 2, Nb.L / 2, 0, Nb.P), y0: 0, y1: Nb.A, usos: [], grupo: Mb, nome: Nb.nome, zonaPts: qb.pts };
var Wb = sa(pb, Vb); if (!Wb) return { B: Ub, r: Tb, c: Vb }; if (!Pb) Pb = Wb;
}
return { falha: Pb };
} };
}, { rotulo: "a poltrona", opcional: true });
}
if (!ya(pb, "aparador", ["aparador", "buffet-bar"])) {
wa(pb, "aparador", $(pb, ["aparador"], {}), function (Nb) { return { peca: Nb, grupo: za(pb, "apa"), zonaPts: qb.pts, regras: ["circPrincipal"], usos: function (Ob, Pb) { return [ja(Ob, Pb, Nb.L, Nb.P, sb, "circPrincipal", "frente do aparador")]; } }; }, { rotulo: "o aparador", opcional: true });
}
}
function Pa(pb, qb) { var rb = /(\d+)(-lugares)?$/.exec(pb); if (/mesa-(jantar|reuniao)/.test(pb) && rb) return +rb[1]; return null; }
function Qa(pb, qb, rb) {
var sb = za(pb, rb.grupo), tb = r(rb.folga), ub = qb.quadro, vb = r("jantarPessoa");
var wb = null, xb = ya(pb, rb.slot, rb.cats);
if (xb && !xb.apagada) { var yb = e() && e().peca ? e().peca(xb.tipoId) : null; wb = { id: xb.id, B: xb.B, r: xb.r, L: xb.L, P: xb.P, cen: true, lug: rb.lugares || Pa(xb.cat) || 4, peca: { nome: yb ? yb.n : xb.nome } }; }
else if (!xb) {
var zb = $(pb, rb.cats, { maxL: Math.max(ub.lu, ub.lv) - 2 * tb, maxP: Math.min(ub.lu, ub.lv) - 2 * tb, filtro: rb.filtroMesa });
var Ab = wa(pb, rb.slot, zb, function (Ob) {
return { peca: Ob, grupo: sb, regras: [rb.folga, "jantarPessoa"].concat(rb.regras || []), solta: function () {
var Pb = null, Qb = ub.lu >= ub.lv ? [ub.d] : [[-ub.d[1], ub.d[0]]];
Qb.push([-Qb[0][1], Qb[0][0]]);
var Rb = [ub.centro];
[0.1, -0.1, 0.2, -0.2, 0.3, -0.3, 0.5, -0.5].forEach(function (Zb) { Rb.push(u(ub.centro, ub.d, Zb)); Rb.push(u(ub.centro, [-ub.d[1], ub.d[0]], Zb)); });
for (var Sb = 0; Sb < Qb.length; Sb++) for (var Tb = 0; Tb < Rb.length; Tb++) {
var Ub = Qb[Sb], Vb = Math.atan2(-Ub[1], Ub[0]);
var Wb = A(Rb[Tb], Vb, 0, -Ob.P / 2);
var Xb = { fp: B(Wb, Vb, -Ob.L / 2, Ob.L / 2, 0, Ob.P), y0: 0, y1: Ob.A, grupo: sb, nome: Ob.nome, zonaPts: qb.pts,
usos: [(function () { var Zb = ia(Wb, Vb, -Ob.L / 2 - tb, Ob.L / 2 + tb, -tb, Ob.P + tb, rb.folga, rb.rotFolga || "em volta da mesa"); Zb.prof = tb; return Zb; })()] };
var Yb = sa(pb, Xb); if (!Yb) return { B: Wb, r: Vb, c: Xb }; if (!Pb) Pb = Yb;
}
return { falha: Pb };
} };
}, { rotulo: rb.rotulo, cats: rb.cats });
if (Ab) wb = { id: Ab.item.id, B: Ab.B, r: Ab.r, L: Ab.peca.L, P: Ab.peca.P, peca: Ab.peca, lug: rb.lugares || Pa(Ab.peca.cat) || Math.max(2, 2 * Math.floor(Ab.peca.L / vb)) };
}
if (!wb) return null;
if (wb.peca && T(wb.peca.nome) > 0) {
pb.itens.push({ id: null, tipo: "conjunto", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, texto: "\"" + pb.amb.nome + "\": " + wb.peca.nome + " — as cadeiras estão no preço do conjunto (não lancei cadeira avulsa, para não cobrar duas vezes)" });
var Bb = q + pb.amb.id + "-" + rb.slotCadeira + "-";
pb.existentes = pb.existentes.filter(function (Ob) {
if (!Ob.auto || String(Ob.id).indexOf(Bb) !== 0 || pb.hist.mexidas[Ob.id]) return true;
pb.ops.push({ op: "apagar", id: Ob.id }); pb.obst = pb.obst.filter(function (Pb) { return Pb.id !== Ob.id; });
pb.itens.push({ id: Ob.id, tipo: "removido", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: String(Ob.id).slice(q.length + String(pb.amb.id).length + 1), texto: "\"" + pb.amb.nome + "\": tirei " + Ob.nome + " avulsa — a mesa " + wb.peca.nome + " já traz as cadeiras (não cobrar duas vezes)" });
return false;
});
return wb;
}
var Cb = U(wb.L, wb.P, wb.peca && wb.peca.nome), Db = Math.max(1, Math.floor(wb.L / vb + 1e-6)), Eb = [], Fb = wb.lug;
var Gb = $(pb, rb.cadeiras, { filtro: rb.filtroCadeira, maxL: vb });
if (!Gb.length) { pb.pend.push({ ambiente: pb.amb.id, slot: "cadeira", texto: "\"" + pb.amb.nome + "\": nenhuma cadeira do catálogo com até " + l(vb) + " m de largura." }); return wb; }
var Hb = Gb[0];
if (Cb) for (var Ib = 0; Ib < Fb; Ib++) { var Jb = 2 * Math.PI * Ib / Fb + Math.PI / Fb * (Fb === 4 ? 1 : 0); Eb.push({ dir: [Math.cos(Jb), Math.sin(Jb)], d: wb.L / 2 + 0.05 + Hb.P / 2 }); }
else {
var Kb = Math.min(Db, Math.ceil(Fb / 2)), Lb = Math.max(0, Math.min(2, Fb - 2 * Kb));
[-1, 1].forEach(function (Ob) { for (var Pb = 0; Pb < Kb; Pb++) Eb.push({ lx: -wb.L / 2 + wb.L / Kb * (Pb + 0.5), lz: Ob < 0 ? -0.05 - Hb.P / 2 : wb.P + 0.05 + Hb.P / 2, para: Ob < 0 ? 0 : Math.PI }); });
if (Lb > 0) Eb.push({ lx: -wb.L / 2 - 0.05 - Hb.P / 2, lz: wb.P / 2, para: Math.PI / 2 });
if (Lb > 1) Eb.push({ lx: wb.L / 2 + 0.05 + Hb.P / 2, lz: wb.P / 2, para: -Math.PI / 2 });
}
var Mb = A(wb.B, wb.r, 0, wb.P / 2), Nb = 0;
Eb.forEach(function (Ob, Pb) {
var Qb = rb.slotCadeira + "-" + (Pb + 1); if (ya(pb, Qb, null)) { Nb++; return; }
var Rb = Cb ? u(Mb, Ob.dir, Ob.d) : A(wb.B, wb.r, Ob.lx, Ob.lz), Sb = t(Mb, Rb), Tb = Cb ? Math.atan2(Sb[0], Sb[1]) : wb.r + Ob.para;
var Ub = A(Rb, Tb, 0, -Hb.P / 2), Vb = { fp: B(Ub, Tb, -Hb.L / 2, Hb.L / 2, 0, Hb.P), y0: 0, y1: Hb.A, usos: [], grupo: sb, nome: Hb.nome, zonaPts: qb.pts, ignorar: Cb && wb.id ? [wb.id] : null };
var Wb = Cb && V(Vb.fp, Mb, wb.L / 2) ? fa("colisao", "bate no tampo da mesa") : sa(pb, Vb);
if (Wb) { pb.reduzidos.push({ ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: Qb, texto: "\"" + pb.amb.nome + "\": tirei a cadeira " + (Pb + 1) + " — " + Wb.texto }); return; }
va(pb, Qb, Hb, { B: Ub, r: Tb, c: Vb }, [ua("jantarPessoa", "1 lugar a cada " + l(vb) + " m de mesa (jantar-largura-por-pessoa)")], { grupo: sb });
Nb++;
});
if (Nb < 2) pb.pend.push({ ambiente: pb.amb.id, slot: rb.slotCadeira, texto: "\"" + pb.amb.nome + "\": só " + Nb + " cadeira(s) couberam em volta da mesa." });
return wb;
}
function Ra(pb, qb) {
qb = qb || pb.zona;
var rb = pb.o.padrao, sb = rb === "alto" ? ["mesa-jantar-8", "mesa-jantar-6", "mesa-jantar-4"] : (rb === "economico" ? ["mesa-jantar-4", "mesa-jantar-6"] : ["mesa-jantar-6", "mesa-jantar-4"]);
var tb = Qa(pb, qb, { slot: "mesa", cats: sb, cadeiras: ["cadeira-jantar"], slotCadeira: "cadeira", grupo: "jantar", folga: "jantarParede", rotulo: "a mesa de jantar", regras: ["jantar-altura-mesa"] });
if (tb && pb.o.opcionais && !ya(pb, "buffet", ["buffet-bar", "aparador"])) {
wa(pb, "buffet", $(pb, ["buffet-bar", "aparador"], {}), function (ub) { return { peca: ub, grupo: za(pb, "buf"), zonaPts: qb.pts, regras: ["jantarParede"], usos: function (vb, wb) { return [ja(vb, wb, ub.L, ub.P, r("circDorm"), "circDorm", "frente do buffet")]; } }; }, { rotulo: "o buffet", opcional: true });
}
}
function Sa(pb) {
var qb = pb.geo.quadro, rb = qb.lu >= qb.lv ? qb.d : [-qb.d[1], qb.d[0]], sb = pb.geo.pts;
var tb = I(sb, qb.centro, rb), ub = I(sb, qb.centro, [-rb[0], -rb[1]]);
if (tb.length < 3 || ub.length < 3) { Oa(pb); return; }
var vb = N(pb.amb, pb.L, tb), wb = N(pb.amb, pb.L, ub);
function xb(Ab) { var Bb = 0; Ab.edges.forEach(function (Cb) { Cb.janelas.forEach(function (Db) { Bb += Db.s1 - Db.s0; }); }); return Bb; }
var yb = xb(vb) >= xb(wb) ? vb : wb, zb = yb === vb ? wb : vb;
pb.itens.push({ id: null, tipo: "zona", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, texto: "estar/jantar: dividi pelo eixo maior — estar do lado da janela maior (PADROES 3.3 [P])" });
Oa(pb, yb); Ra(pb, zb);
}
function Ta(pb) {
var qb = pb.zona, rb = r("cozCorredor"), sb = r("cozTriMin"), tb = za(pb, "coz");
var ub = ya(pb, "base-2", ["planejado-base"]), vb = ub ? ya(pb, "geladeira", ["geladeira"]) : null;
if (ub && vb) return;
var wb = $(pb, ["geladeira"], { n: 3 }), xb = $(pb, ["fogao-cooktop"], { n: 3, filtro: function (fc) { return fc.A >= 0.8; } });
if (!wb.length || !xb.length) { pb.pend.push({ ambiente: pb.amb.id, slot: "cozinha", texto: "\"" + pb.amb.nome + "\": sem geladeira/fogão no catálogo." }); return; }
var yb = wb[0], zb = xb[0], Ab = aa(pb, "base", 1, {}), Bb = Ab ? Ab.P : 0.52, Cb = Math.max(Bb, yb.P, zb.P);
var Db = Math.max(0.40, r("cozGelApoio"), r("cozCooktopApoio"), sb - yb.L / 2 - zb.L / 2);
var Eb = Math.max(r("cozPiaApoio1"), sb - zb.L / 2), Fb = Eb + r("cozPiaApoio2");
var Gb = yb.L + Db + zb.L + Fb, Hb = null;
qb.edges.forEach(function (fc) {
O(fc, 0, 0.9).forEach(function (gc) {
var hc = gc[1] - gc[0]; if (hc < Gb - n) return;
[1, -1].forEach(function (ic) {
var jc = ic > 0 ? gc[0] : gc[1], kc = Math.min(jc, jc + ic * yb.L), lc = Math.max(jc, jc + ic * yb.L);
if (fc.janelas.some(function (rc) { return yb.A > rc.peitoril - 0.02 && rc.s0 < lc && rc.s1 > kc; })) return;
var mc = u(u(fc.a, fc.d, jc + ic * yb.L / 2), fc.n, 0.003);
if (ha(pb, { fp: B(mc, fc.r, -yb.L / 2, yb.L / 2, 0, yb.P), y0: 0, y1: yb.A, usos: [], grupo: tb, nome: yb.nome, zonaPts: qb.pts })) return;
var nc = u(u(fc.a, fc.d, jc + ic * hc / 2), fc.n, 0.003), oc = Math.max(Bb, yb.P, zb.P);
if (!ga(pb, B(nc, fc.r, -hc / 2, hc / 2, oc, oc + rb))) return;
var pc = Infinity; pb.z.portas.forEach(function (rc) { pc = Math.min(pc, v(t(u(fc.a, fc.d, jc), rc.obb.c))); });
var qc = hc - (isFinite(pc) ? pc * 0.3 : 0);
if (!Hb || qc > Hb.sc) Hb = { ed: fc, iv: gc, sent: ic, s0: jc, len: hc, sc: qc };
});
});
});
if (!Hb) { pb.pend.push({ ambiente: pb.amb.id, slot: "cozinha", texto: "\"" + pb.amb.nome + "\": nenhuma parede livre de " + l(Gb) + " m para geladeira + " + l(Db) + " m + fogão + " + l(Fb) + " m de bancada (coz-nkba-triangulo-lado " + l(sb) + " m; coz-nkba-pia-apoio) — a fila linear não cabe. Ajuste a planta ou lance à mão." }); return; }
var Ib = Hb.ed, Jb = Hb.sent, Kb = Hb.s0, Lb = Hb.len - yb.L - Db - zb.L;
function Mb(fc) { return u(u(Ib.a, Ib.d, fc), Ib.n, 0.003); }
function Nb(fc, gc) { return Kb + Jb * (fc + gc / 2); }
var Ob = s(y(Ib.r), Ib.d) * Jb > 0, Pb = Ua(Ib, Hb.iv, Jb);
var Qb = [{ slot: "geladeira", pc: yb, off: 0 }, { slot: "base-1", larg: Db, off: yb.L }, { slot: "fogao", pc: zb, off: yb.L + Db }, { slot: "base-2", larg: Lb, off: yb.L + Db + zb.L, fim: true }];
var Rb = ia(Mb(Kb + Jb * Hb.len / 2), Ib.r, -Hb.len / 2, Hb.len / 2, Cb, Cb + rb, "cozCorredor", "corredor de trabalho"); Rb.prof = rb;
pb.alvos.push({ nome: "a fila da cozinha", usos: [Rb] });
Qb.forEach(function (fc, gc) {
if (ya(pb, fc.slot, fc.pc ? [fc.pc.cat] : ["planejado-base"])) return;
var hc = fc.pc;
if (!hc) { var ic = !!fc.fim && Pb; hc = aa(pb, "base", fc.larg, { Gaveteiro: !!fc.fim, Parede_esquerda: Ob ? false : ic, Parede_direita: Ob ? ic : false }); }
var jc = Nb(fc.off, hc.L), kc = Mb(jc), lc = { fp: B(kc, Ib.r, -hc.L / 2, hc.L / 2, 0, hc.P), y0: i(hc.y0, 0), y1: i(hc.y0, 0) + hc.A, usos: [Rb], grupo: tb, nome: hc.nome, zonaPts: qb.pts };
var mc = sa(pb, lc);
if (mc) { pb.pend.push({ ambiente: pb.amb.id, slot: fc.slot, texto: "\"" + pb.amb.nome + "\": " + hc.nome + " (obrigatório) não coube na fila — " + mc.texto + "." }); return; }
var nc = ["cozCorredor", "cozTriMin"];
if (fc.slot === "base-1") nc = nc.concat(["cozGelApoio", "cozCooktopApoio"]);
if (fc.slot === "base-2") nc = nc.concat(["cozPiaApoio1", "cozPiaApoio2", ua("cozTriMin", "pia a " + l(Eb) + " m da borda do fogão (ponto na base; a cuba é da bancada — ra-pia-cuba [?])")]);
if (fc.slot === "geladeira") nc.push({ regra: "PADROES 3.4", nivel: "P", texto: "geladeira na ponta da bancada, junto à porta", fonte: "PADROES-AMBIENTES 3.4" });
va(pb, fc.slot, hc, { B: kc, r: Ib.r, c: lc }, nc, { grupo: tb });
});
var Sb = Mb(Nb(0, yb.L)), Tb = Mb(Nb(yb.L + Db, zb.L)), Ub = Mb(Kb + Jb * (yb.L + Db + zb.L + Eb));
var Vb = [v(t(Sb, Tb)), v(t(Tb, Ub)), v(t(Ub, Sb))], Wb = Vb[0] + Vb[1] + Vb[2];
var Xb = Vb.every(function (fc) { return fc >= sb - 0.01 && fc <= r("cozTriMax") + 0.01; }) && Wb <= r("cozTriSoma") + 0.01;
pb.itens.push({ id: null, tipo: "triangulo", ambiente: pb.amb.id, ambienteNome: pb.amb.nome, lados: Vb.map(k), soma: k(Wb), ok: Xb, pia: [k(Ub[0]), k(Ub[1])],
texto: "triângulo geladeira–fogão–pia: " + Vb.map(l).join(" / ") + " m (soma " + l(Wb) + ") — " + (Xb ? "dentro de" : "FORA de") + " " + l(sb) + "–" + l(r("cozTriMax")) + " m e soma ≤ " + l(r("cozTriSoma")) + " (coz-nkba-triangulo-lado, -soma [L])" });
if (!Xb) pb.avisos.push("\"" + pb.amb.nome + "\": triângulo da cozinha fora da faixa — " + Vb.map(l).join(" / ") + " m (coz-nkba-triangulo-lado).");
pb.pend.push({ ambiente: pb.amb.id, slot: "bancada", texto: "\"" + pb.amb.nome + "\": a cuba e o tampo de pedra não são lançados aqui — use Bancadas/Marmoraria sobre a base planejada (a pia no ponto a " + l(Eb) + " m da borda do fogão)." });
var Yb = Nb(yb.L + Db, zb.L), Zb = 0;
if (!ya(pb, "coifa", ["coifa-depurador"])) {
var _b = wa(pb, "coifa", $(pb, ["coifa-depurador"], { n: 3 }), function (fc) {
var gc = r("cozBancada") + r("cozCoifa");
return { peca: fc, grupo: tb, dy: gc, regras: ["cozCoifa", "cozBancada"], solta: function () {
var hc = Mb(Yb), ic = { fp: B(hc, Ib.r, -fc.L / 2, fc.L / 2, 0, fc.P), y0: gc, y1: gc + fc.A, usos: [], grupo: tb, nome: fc.nome, zonaPts: qb.pts, semAcesso: true };
var jc = ha(pb, ic); return jc ? { falha: jc } : { B: hc, r: Ib.r, c: ic };
} };
}, { rotulo: "a coifa" });
if (_b) Zb = _b.peca.L;
}
if (!pb.o.opcionais) return;
var $b = r("cozBancada") + r("cozVaoAereo"), ac = aa(pb, "aereo", 1, {}), bc = $b + (ac ? ac.A : 0.7);
var cc = Math.max(Zb, zb.L), dc = yb.L + Db + zb.L / 2 - cc / 2, ec = [];
[[yb.L, yb.L + Db], [yb.L + Db + zb.L, Hb.len]].forEach(function (fc) { M([fc], dc, dc + cc).forEach(function (gc) { ec.push(gc); }); });
Ib.janelas.forEach(function (fc) {
if (!(bc > fc.peitoril && $b < fc.topo)) return;
var gc = Jb > 0 ? fc.s0 - Kb : Kb - fc.s1, hc = Jb > 0 ? fc.s1 - Kb : Kb - fc.s0, ic = [];
ec.forEach(function (jc) { M([jc], gc, hc).forEach(function (kc) { ic.push(kc); }); }); ec = ic;
});
ec.filter(function (fc) { return fc[1] - fc[0] >= 0.30; }).forEach(function (fc, gc) {
var hc = "aereo-" + (gc + 1); if (ya(pb, hc, null)) return;
var ic = aa(pb, "aereo", Math.floor((fc[1] - fc[0]) * 100) / 100, { Altura_instalacao: k($b), Parede_esquerda: false, Parede_direita: false }); if (!ic) return;
ic.y0 = $b; ic.yFam = $b;
var jc = Mb(Nb(fc[0], ic.L)), kc = { fp: B(jc, Ib.r, -ic.L / 2, ic.L / 2, 0, ic.P), y0: $b, y1: $b + ic.A, usos: [], grupo: tb, nome: ic.nome, zonaPts: qb.pts, semAcesso: true };
var lc = ha(pb, kc); if (lc) { pb.reduzidos.push({ ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: hc, opcional: true, texto: "\"" + pb.amb.nome + "\": tirei o aéreo " + (gc + 1) + " — " + lc.texto }); return; }
va(pb, hc, ic, { B: jc, r: Ib.r, c: kc }, ["cozVaoAereo", "cozBancada"], { grupo: tb, opcional: true });
});
}
function Ua(pb, qb, rb) { var sb = rb > 0 ? qb[1] : qb[0]; return sb < 0.02 || sb > pb.len - 0.02; }
function Va(pb) {
var qb = pb.zona, rb = r("lavFrente"), sb = za(pb, "lav");
var tb = $(pb, ["tanque-lavanderia-gabinete"], { n: 3 }), ub = $(pb, ["lava-seca-maquina"], { n: 3 });
var vb = ya(pb, "tanque", ["tanque-lavanderia-gabinete"]), wb = ya(pb, "maquina", ["lava-seca-maquina"]);
var xb = null;
if (!vb && tb.length) xb = wa(pb, "tanque", tb, function (yb) { return { peca: yb, grupo: sb, zonaPts: qb.pts, regras: ["lavFrente"], usos: function (zb, Ab) { return [ja(zb, Ab, yb.L, yb.P, rb, "lavFrente", "frente do tanque")]; },
score: function (zb, Ab, Bb) { return Math.min(Ab - Bb[0], Bb[1] - Ab) < yb.L / 2 + 0.05 ? 2 : 0; } }; }, { rotulo: "o tanque", cats: ["tanque-lavanderia-gabinete"] });
if (!wb && ub.length) wa(pb, "maquina", ub, function (yb) {
return { peca: yb, grupo: za(pb, "maq"), zonaPts: qb.pts, regras: ["lavFrente", { regra: "PADROES 3.7", nivel: "P", texto: "máquina ao lado do tanque", fonte: "PADROES-AMBIENTES 3.7" }], usos: function (zb, Ab) { return [ja(zb, Ab, yb.L, yb.P, rb, "lavFrente", "frente da máquina")]; },
score: function (zb, Ab, Bb, Cb) { return xb ? -v(t(Cb, xb.B)) * 2 : 0; } };
}, { rotulo: "a lava e seca", cats: ["lava-seca-maquina"] });
}
function Wa(pb) {
La(pb, ["escrivaninha-home-office", "mesa-escritorio-reta-L"], false);
if (pb.o.opcionais && !ya(pb, "estante", ["estante-livros", "estante-industrial-metal", "nicho-prateleira-modular"])) {
var qb = pb.o.estilo === "industrial" ? ["estante-industrial-metal", "estante-livros"] : ["estante-livros", "estante-industrial-metal"];
wa(pb, "estante", $(pb, qb, {}), function (rb) { return { peca: rb, grupo: za(pb, "est"), zonaPts: pb.zona.pts, regras: [ua("circDorm", "0,60 m livres na frente (dorm-circulacao-minima, por analogia)")], usos: function (sb, tb) { return [ja(sb, tb, rb.L, rb.P, r("circDorm"), "circDorm", "frente da estante")]; } }; }, { rotulo: "a estante", opcional: true });
}
}
function Xa(pb) {
var qb = La(pb, ["mesa-escritorio-reta-L", "escrivaninha-home-office"], false);
if (qb && !ya(pb, "gaveteiro", ["gaveteiro-arquivo"])) {
wa(pb, "gaveteiro", $(pb, ["gaveteiro-arquivo"], {}), function (rb) {
return { peca: rb, grupo: za(pb, "trab"), regras: [{ regra: "PADROES 4.1", nivel: "P", texto: "gaveteiro por posto, ao lado da mesa", fonte: "PADROES-AMBIENTES 4.1" }], solta: function () {
var sb = null; for (var tb = 1; tb >= -1; tb -= 2) { var ub = A(qb.B, qb.r, tb * (qb.peca.L / 2 + rb.L / 2 + 0.02), 0), vb = { fp: B(ub, qb.r, -rb.L / 2, rb.L / 2, 0, rb.P), y0: 0, y1: rb.A, usos: [], grupo: za(pb, "trab"), nome: rb.nome, zonaPts: pb.zona.pts, semAcesso: true };
var wb = sa(pb, vb); if (!wb) return { B: ub, r: qb.r, c: vb }; if (!sb) sb = wb; }
return { falha: sb };
} };
}, { rotulo: "o gaveteiro", cats: ["gaveteiro-arquivo"] });
}
if (!ya(pb, "armario", ["armario-baixo-escritorio"])) {
wa(pb, "armario", $(pb, ["armario-baixo-escritorio"], {}), function (rb) { return { peca: rb, grupo: za(pb, "arm"), zonaPts: pb.zona.pts, regras: ["circPrincipal"], usos: function (sb, tb) { return [ja(sb, tb, rb.L, rb.P, r("circPrincipal"), "circPrincipal", "frente do armário")]; } }; }, { rotulo: "o armário baixo", cats: ["armario-baixo-escritorio"] });
}
pb.avisos.push("\"" + pb.amb.nome + "\": 1 posto de trabalho lançado — m² por posto não tem fonte na pesquisa (esc-area-posto-trabalho, sem fonte); acrescente postos à mão.");
}
function Ya(pb) {
var qb = ["mesa-reuniao-10-lugares", "mesa-reuniao-8-lugares", "mesa-reuniao-6-lugares", "mesa-reuniao-4-lugares"];
if (pb.o.padrao === "economico") qb = qb.slice(2);
Qa(pb, pb.zona, { slot: "mesa", cats: qb, cadeiras: ["cadeira-escritorio-giratoria"], slotCadeira: "cadeira", grupo: "reuniao", folga: "jantarParede", rotFolga: "em volta da mesa (jantar-mesa-parede, por analogia)", rotulo: "a mesa de reunião" });
if (pb.o.opcionais && !ya(pb, "armario", ["armario-baixo-escritorio"])) {
wa(pb, "armario", $(pb, ["armario-baixo-escritorio"], {}), function (rb) { return { peca: rb, grupo: za(pb, "arm"), zonaPts: pb.zona.pts, regras: ["circPrincipal"], usos: function (sb, tb) { return [ja(sb, tb, rb.L, rb.P, r("circPrincipal"), "circPrincipal", "frente do armário")]; } }; }, { rotulo: "o armário baixo", opcional: true });
}
}
function Za(pb, qb, rb, sb, tb, ub, vb) {
var wb = r("recepcaoAtras"), xb = za(pb, qb), yb = $(pb, rb, {}), zb = null;
for (var Ab = 0; Ab < yb.length; Ab++) {
var Bb = yb[Ab], Cb = { L: Bb.L, P: Bb.P + wb, A: Bb.A, nome: Bb.nome };
var Db = pa(pb, { peca: Cb, grupo: xb, zonaPts: pb.zona.pts, score: vb, usos: function (Ib, Jb) { return [ja(Ib, Jb, Bb.L, Bb.P + wb, sb, tb, "frente do " + ub)]; } });
if (Db && !Db.falha) {
var Eb = A(Db.B, Db.r, 0, wb), Fb = { fp: B(Eb, Db.r, -Bb.L / 2, Bb.L / 2, 0, Bb.P), usos: Db.c.usos };
var Gb = va(pb, qb, Bb, { B: Eb, r: Db.r, c: Fb }, ["recepcaoAtras", tb], { grupo: xb });
var Hb = ia(Db.B, Db.r, -Bb.L / 2, Bb.L / 2, 0, wb, "recepcaoAtras", "espaço do atendente"); Hb.prof = wb;
pb.usos.push({ obb: Hb.obb, grupo: xb, dono: Bb.nome, id: Gb.id, prof: wb, crit: "recepcaoAtras", rotulo: "espaço do atendente" });
if (Ab > 0 && zb) pb.reduzidos.push({ ambiente: pb.amb.id, ambienteNome: pb.amb.nome, slot: qb, texto: "\"" + pb.amb.nome + "\": troquei " + yb[0].nome + " por " + Bb.nome + " — " + zb.texto });
return { B: Eb, r: Db.r, L: Bb.L, P: Bb.P, Bw: Db.B, G: xb };
}
if (!zb) zb = Db.falha;
}
xa(pb, qb, { rotulo: "o " + ub }, zb ? zb.texto + (zb.crit ? " (" + d().criterio(zb.crit).regra + ")" : "") : "nenhuma peça da categoria");
return null;
}
function _a(pb, qb, rb) {
if (ya(pb, rb, ["cadeira-escritorio-giratoria"])) return;
wa(pb, rb, $(pb, ["cadeira-escritorio-giratoria"], {}), function (sb) {
return { peca: sb, grupo: qb.G, regras: ["recepcaoAtras"], solta: function () {
var tb = A(qb.Bw, qb.r, 0, r("recepcaoAtras") / 2), ub = qb.r, vb = A(tb, ub, 0, -sb.P / 2);
var wb = { fp: B(vb, ub, -sb.L / 2, sb.L / 2, 0, sb.P), y0: 0, y1: sb.A, usos: [], grupo: qb.G, nome: sb.nome, zonaPts: pb.zona.pts, semAcesso: true };
var xb = sa(pb, wb); return xb ? { falha: xb } : { B: vb, r: ub, c: wb };
} };
}, { rotulo: "a cadeira do atendente" });
}
function $a(pb) {
var qb = ["balcao-recepcao"];
if (!ya(pb, "balcao", qb)) { var rb = Za(pb, "balcao", qb, r("recepcaoCorredor"), "recepcaoCorredor", "balcão"); if (rb) _a(pb, rb, "cadeira"); }
if (!ya(pb, "longarina", ["sofa-espera-longarina"])) {
wa(pb, "longarina", $(pb, ["sofa-espera-longarina"], {}), function (sb) { return { peca: sb, grupo: za(pb, "esp"), zonaPts: pb.zona.pts, regras: ["recepcaoCorredor", "cons-rdc50-recepcao-espera"], usos: function (tb, ub) { return [ja(tb, ub, sb.L, sb.P, r("recepcaoCorredor"), "recepcaoCorredor", "frente da longarina")]; } }; }, { rotulo: "a longarina de espera", cats: ["sofa-espera-longarina"] });
}
}
function ab(pb) {
var qb = pb.geo.area, rb = pb.geo.quadro;
if (qb < r("consultorioArea") - 0.01 || Math.min(rb.lu, rb.lv) < r("consultorioLado") - 0.01) pb.avisos.push("\"" + pb.amb.nome + "\": " + l(qb) + " m² e lado " + l(Math.min(rb.lu, rb.lv)) + " m — abaixo de " + l(r("consultorioArea")) + " m² / " + l(r("consultorioLado")) + " m (cons-rdc50-consultorio-indiferenciado, RDC 50).");
var sb = ["escrivaninha-home-office"], tb = null;
if (!ya(pb, "mesa", sb)) tb = Za(pb, "mesa", sb, r("circPrincipal"), "circPrincipal", "mesa de atendimento", function (ub, vb, wb) { return -Math.min(vb - wb[0], wb[1] - vb); });
if (tb) {
_a(pb, tb, "cadeira");
[-1, 1].forEach(function (ub, vb) {
var wb = "visitante-" + (vb + 1); if (ya(pb, wb, ["cadeira-visitante-fixa"])) return;
wa(pb, wb, $(pb, ["cadeira-visitante-fixa"], {}), function (xb) {
return { peca: xb, grupo: tb.G, regras: ["circPrincipal"], solta: function () {
var yb = A(tb.B, tb.r, ub * tb.L / 4, tb.P + 0.05 + xb.P / 2), zb = tb.r + Math.PI, Ab = A(yb, zb, 0, -xb.P / 2);
var Bb = { fp: B(Ab, zb, -xb.L / 2, xb.L / 2, 0, xb.P), y0: 0, y1: xb.A, usos: [], grupo: tb.G, nome: xb.nome, zonaPts: pb.zona.pts };
var Cb = sa(pb, Bb); return Cb ? { falha: Cb } : { B: Ab, r: zb, c: Bb };
} };
}, { rotulo: "a cadeira de visitante" });
});
}
if (!ya(pb, "maca", ["maca-consultorio-mesa-clinica"])) bb(pb, tb);
}
function bb(pb, qb) {
var rb = $(pb, ["maca-consultorio-mesa-clinica"], {}), sb = r("circPrincipal"), tb = za(pb, "maca"), ub = null;
for (var vb = 0; vb < rb.length; vb++) {
var wb = rb[vb], xb = { L: wb.P, P: wb.L, A: wb.A, nome: wb.nome };
var yb = pa(pb, { peca: xb, grupo: tb, zonaPts: pb.zona.pts, score: function (Cb, Db, Eb, Fb) { return qb ? v(t(Fb, qb.B)) : 0; }, usos: function (Cb, Db) { return [ja(Cb, Db, wb.P, wb.L, sb, "circPrincipal", "lado do atendimento")]; } });
if (yb && !yb.falha) {
var zb = yb.r + Math.PI / 2, Ab = A(yb.B, yb.r, 0, wb.L / 2), Bb = A(Ab, zb, 0, -wb.P / 2);
va(pb, "maca", wb, { B: Bb, r: zb, c: { fp: yb.c.fp, usos: yb.c.usos } }, ["circPrincipal", { regra: "PADROES 4.4", nivel: "?", texto: "maca do catálogo vem de anúncio de loja (provisória)", fonte: "PADROES-AMBIENTES 4.4" }], { grupo: tb });
return true;
}
if (!ub) ub = yb.falha;
}
xa(pb, "maca", { rotulo: "a maca" }, ub ? ub.texto + (ub.crit ? " (" + d().criterio(ub.crit).regra + ")" : "") : "nenhuma maca no catálogo");
return false;
}
function cb(pb) {
var qb = r("lojaCorredor");
if (!ya(pb, "balcao", ["balcao-recepcao"])) {
wa(pb, "balcao", $(pb, ["balcao-recepcao"], {}), function (rb) { return { peca: rb, grupo: za(pb, "cx"), zonaPts: pb.zona.pts, regras: ["lojaCorredor", "acess-9050-balcao-atendimento"], usos: function (sb, tb) { return [ja(sb, tb, rb.L, rb.P, qb, "lojaCorredor", "frente do caixa")]; },
score: function (sb, tb, ub, vb) { var wb = Infinity; pb.z.portas.forEach(function (xb) { wb = Math.min(wb, v(t(vb, xb.obb.c))); }); return isFinite(wb) ? -wb : 0; } }; }, { rotulo: "o balcão (caixa)", cats: ["balcao-recepcao"] });
}
[1, 2].forEach(function (rb) {
var sb = "vitrine-" + rb; if (ya(pb, sb, rb === 1 ? ["vitrine-expositor-loja"] : null)) return;
wa(pb, sb, $(pb, ["vitrine-expositor-loja"], {}), function (tb) { return { peca: tb, grupo: za(pb, sb), zonaPts: pb.zona.pts, regras: ["lojaCorredor"], usos: function (ub, vb) { return [ja(ub, vb, tb.L, tb.P, qb, "lojaCorredor", "corredor de clientes")]; } }; }, { rotulo: "a vitrine", opcional: rb > 1, cats: ["vitrine-expositor-loja"] });
});
}
function db(pb) {
if (!ya(pb, "aparador", ["aparador"])) wa(pb, "aparador", $(pb, ["aparador", "cabideiro-hall-banco-hall"], { maxP: r("hallAparador") }), function (qb) {
return { peca: qb, grupo: za(pb, "apa"), zonaPts: pb.zona.pts, regras: ["hallAparador", "circPrincipal"], usos: function (rb, sb) { return [ja(rb, sb, qb.L, qb.P, r("circPrincipal"), "circPrincipal", "passagem do hall")]; } };
}, { rotulo: "o aparador do hall", opcional: true });
}
function eb(pb) {
var qb = pb.zona, rb = r("closetCorredor");
[1, 2].forEach(function (sb) {
var tb = "roupeiro-" + sb; if (ya(pb, tb, sb === 1 ? ["planejado-roupeiro", "guarda-roupa-pronto"] : null)) return;
var ub = [];
qb.edges.forEach(function (vb) { O(vb, 0, 2.3).forEach(function (wb) { var xb = aa(pb, "roupeiro", Math.floor((wb[1] - wb[0]) * 100) / 100, { Parede_esquerda: true, Parede_direita: true }); if (xb && xb.L >= 0.6) ub.push(xb); }); });
ub.sort(function (vb, wb) { return wb.L - vb.L; });
wa(pb, tb, ub.slice(0, 4), function (vb) { return { peca: vb, grupo: za(pb, tb), zonaPts: qb.pts, regras: ["closetCorredor", { regra: "PADROES 3.10", nivel: "P", texto: "parede cega mais longa (sol destrói tecido)", fonte: "PADROES-AMBIENTES 3.10" }], usos: function (wb, xb) { return [ja(wb, xb, vb.L, vb.P, rb, "closetCorredor", "corredor do closet")]; },
score: function (wb) { return wb.janelas.length ? 0 : 2; } }; }, { rotulo: "o armário do closet", opcional: sb > 1, cats: ["planejado-roupeiro"] });
});
}
function fb(pb) {
var qb = pb.zona, rb = r("circPrincipal");
if (!ya(pb, "churrasqueira", ["churrasqueira"])) {
var sb = "ra-lazer-churrasqueira-premoldada", tb = { economico: "p55", medio: "p76", alto: "p85" }[pb.o.padrao] || "p76", ub = Y(pb.aval, sb, tb, {});
var vb = ub ? { cat: "churrasqueira", famId: sb, tipoId: tb, nome: "Churrasqueira pré-moldada " + tb.slice(1) + " cm", L: ub.L, P: ub.P, A: ub.A, cen: ub.cen, preco: 0, fonte: "", provisorio: false, via: "biblioteca", motivoPadrao: "largura pelo padrão" } : null;
if (vb) {
var wb = wa(pb, "churrasqueira", [vb], function (zb) { return { peca: zb, grupo: za(pb, "chu"), zonaPts: qb.pts, regras: ["circPrincipal", { regra: "PADROES 3.6", nivel: "?", texto: "afastamento de segurança da churrasqueira a móveis de madeira/tecido: conferir no fabricante", fonte: "PADROES-AMBIENTES 3.6 — sem fonte" }], usos: function (Ab, Bb) { return [ja(Ab, Bb, zb.L, zb.P, rb, "circPrincipal", "frente da churrasqueira")]; }, score: function (Ab) { return Ab.janelas.length ? 0 : 2; } }; }, { rotulo: "a churrasqueira" });
if (wb) pb.pend.push({ ambiente: pb.amb.id, slot: "churrasqueira", texto: "\"" + pb.amb.nome + "\": a churrasqueira é da biblioteca (sem preço de catálogo): orce à parte — o orçamento pelo modelo a lista sem preço." });
}
}
var xb = function (zb) { return /mesa/i.test(zb.n); }, yb = function (zb) { return /cadeira|poltrona|banqueta/i.test(zb.n) && zb.L <= r("jantarPessoa"); };
Qa(pb, qb, { slot: "mesa", cats: ["mesa-cadeira-varanda-gourmet"], filtroMesa: xb, cadeiras: ["mesa-cadeira-varanda-gourmet", "cadeira-jantar"], filtroCadeira: yb, lugares: 4, slotCadeira: "cadeira", grupo: "gourmet", folga: "jantarParede", rotFolga: "em volta da mesa (como no jantar, PADROES 3.6)", rotulo: "a mesa da varanda" });
if (pb.o.opcionais && !ya(pb, "espreguicadeira", ["poltrona-externa-espreguicadeira"])) {
wa(pb, "espreguicadeira", $(pb, ["poltrona-externa-espreguicadeira"], {}), function (zb) { return { peca: zb, grupo: za(pb, "esp"), zonaPts: qb.pts, regras: ["circPrincipal"], usos: function (Ab, Bb) { return [ja(Ab, Bb, zb.L, zb.P, r("circDorm"), "circDorm", "frente")]; } }; }, { rotulo: "a espreguiçadeira", opcional: true });
}
}
var gb = { "dormitorio-casal": Ha, suite: Ha, "dormitorio-solteiro": Ha, "dormitorio-infantil": Ha, "sala-estar": function (pb) { Oa(pb); }, "sala-jantar": function (pb) { Ra(pb); },
"sala-estar-jantar": Sa, cozinha: Ta, "cozinha-americana": function (pb) { Ta(pb); pb.pend.push({ ambiente: pb.amb.id, slot: "bancada-refeicao", texto: "\"" + pb.amb.nome + "\": a bancada de refeição (península/ilha) e as banquetas saem da Marmoraria — não lançadas aqui." }); },
lavanderia: Va, "home-office": Wa, escritorio: Xa, "sala-reuniao": Ya, recepcao: $a, consultorio: ab, loja: cb, hall: db, closet: eb, "area-gourmet": fb };
var hb = { "dormitorio-casal": "circDorm", suite: "circDorm", "dormitorio-solteiro": "circDorm", "dormitorio-infantil": "circDorm", closet: "closetCorredor", "home-office": "circDorm", lavanderia: "circDorm", cozinha: "cozPassagem", "cozinha-americana": "cozPassagem" };
function ib(pb, qb) { return c().leitura(pb, qb); }
function jb(pb, qb, rb, sb) {
var tb = {}; h(rb && rb.familias).forEach(function (ub) { if (ub) tb[String(ub.id)] = ub; });
return qb.moveis.filter(function (ub) {
if (ub.pav !== pb.pav || !ub.pts || ub.pts.length < 4) return false;
var vb = [(ub.pts[0][0] + ub.pts[2][0]) / 2, (ub.pts[0][1] + ub.pts[2][1]) / 2]; return w(vb, pb.pts);
}).map(function (ub) {
var vb = tb[ub.id] || {}, wb = Y(sb, ub.famId, ub.tipoId, vb.inst || {}), xb = H(ub.pts), yb = i(ub.rotY, 0);
var zb = wb ? wb.cen : false, Ab = wb ? wb.P : (xb ? xb.hv * 2 : 0.5), Bb = wb ? wb.L : (xb ? xb.hu * 2 : 0.5), Cb = pb.base;
var Db = i(ub.y, Cb) - Cb + (wb ? i(wb.y0, 0) : 0), Eb = wb ? wb.A : 0.8;
var Fb = zb ? A([ub.x, ub.z], yb, 0, -Ab / 2) : [ub.x, ub.z];
var Gb = e() && e().peca && /^ra-cat-/.test(j(ub.famId)) ? e().peca(ub.tipoId) : null;
return { id: ub.id, auto: String(ub.id).indexOf(q + pb.id + "-") === 0, famId: ub.famId, tipoId: ub.tipoId, cat: ca(vb.famId ? vb : ub), nome: ub.nome, pecaNome: Gb ? Gb.n : "", fp: xb, y0: Db, y1: Db + Eb, A: Eb, L: Bb, P: Ab, B: Fb, r: yb, cen: zb,
leve: /tapete|colchao/.test(ca(vb.famId ? vb : ub)) };
});
}
function kb(pb, qb) {
var rb = a.ArqGeo || b("ArqGeo", "./arqgeo.js");
var sb = null; h(qb && qb.ambientes).forEach(function (wb) { if (wb && pb && String(wb.id) === String(pb.id)) sb = wb; });
var tb = sb && sb.calc, ub = i(tb && tb.base, -1e9), vb = tb && tb.topo != null ? i(tb.topo, 1e9) : 1e9;
return h(qb && qb.caixas).filter(function (wb) {
if (!wb || wb.tipo !== "pilar" || !w([i(wb.cx, 0), i(wb.cz, 0)], pb.pts)) return false;
var xb = i(wb.altura, 0), yb = wb.basePilar != null ? i(wb.basePilar, 0) : i(wb.cy, xb / 2) - xb / 2;
return !(xb > 0 && (yb >= vb - 0.05 || yb + xb <= ub + 0.05));
}).map(function (wb) {
var xb = y(i(wb.rotY, 0)), yb = z(i(wb.rotY, 0));
return { id: String(wb.id), fp: { c: [i(wb.cx, 0), i(wb.cz, 0)], u: xb, v: yb, hu: i(wb.comprimento, 0.2) / 2, hv: i(wb.espessura, 0.2) / 2 }, y0: 0, y1: 9, nome: "o pilar " + wb.id };
});
}
function lb(pb, qb, rb, sb, tb) {
var ub = N(rb, qb), vb = P(ub);
var wb = { o: pb.opc, L: qb, amb: rb, tipo: sb, geo: ub, zona: ub, z: vb, aval: pb.avaliarFam, est: pb.estado, hist: tb, obst: [], usos: [], alvos: [], ops: [], itens: [], avisos: [], pend: [], reduzidos: [],
passagemCrit: pb.opc.acessivel ? "faixaAcessivel" : (hb[sb] || "circPrincipal"), giroCrit: /dorm|suite/.test(sb) ? "giro" : "giroGeral" };
wb.passagem = r(wb.passagemCrit);
wb.existentes = jb(rb, qb, pb.estado, pb.avaliarFam);
kb(rb, pb.estado).forEach(function (xb) { wb.obst.push(xb); });
return wb;
}
function mb(pb) { var qb = J(pb); return Math.min(qb.lu, qb.lv); }
function nb(pb) {
pb = pb || {};
var qb = pb.estado, rb = pb.avaliarFam, sb = ib(qb, rb);
var tb = { estilo: pb.estilo || "contemporaneo", padrao: { economico: "economico", medio: "medio", alto: "alto" }[pb.padrao] || "medio", acessivel: !!pb.acessivel, opcionais: pb.opcionais !== false, refazer: !!pb.refazer };
var ub = ea(pb.ops), vb = [], wb = [], xb = [], yb = [], zb = [], Ab = {};
if (!sb.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes (Arquitetura › Ambiente) e rode de novo.", ops: [], itens: [], avisos: [], pendencias: [], reduzidos: [] };
var Bb = pb.ambientes ? pb.ambientes.map(String) : null, Cb = sb.ambientes.filter(function (Ib) { return !Bb || Bb.indexOf(String(Ib.id)) >= 0; });
if (!Cb.length) return { ok: false, motivo: "Selecione um ambiente (ou use \"todos\").", ops: [], itens: [], avisos: [], pendencias: [], reduzidos: [] };
var Db = {}; h(qb && qb.ambientes).forEach(function (Ib) { if (Ib) Db[String(Ib.id)] = Ib; });
var Eb = { opc: tb, avaliarFam: rb, estado: qb };
Cb.forEach(function (Ib) {
var Jb = (Db[Ib.id] && Db[Ib.id].params) || {}, Kb = (pb.tipos && pb.tipos[Ib.id]) || j(Jb.Uso_mobiliario) || null;
var Lb = d().classificar(Ib.nome, { area: Ib.area, menorDim: mb(Ib.pts), usuario: Kb });
Ab[Ib.id] = { tipo: Lb.id, nome: Lb.nome, por: Lb.por };
if (Lb.aviso) xb.push(Lb.aviso);
if (!Lb.id) return;
var Mb = d().PROGRAMAS[Lb.id];
if (Mb && Mb.nada) { wb.push({ id: null, tipo: "nada", ambiente: Ib.id, ambienteNome: Ib.nome, tipoAmbiente: Lb.id, texto: "\"" + Ib.nome + "\" (" + Lb.nome + "): " + Mb.nada + "." }); return; }
var Nb = gb[Lb.id]; if (!Nb) return;
var Ob = lb(Eb, sb, Ib, Lb.id, ub);
if (tb.refazer) {
if (!ub.conhecido) Ob.avisos.push("\"" + Ib.nome + "\": sem o histórico de edição não sei o que foi mexido à mão — nada foi apagado no Refazer.");
else Ob.existentes = Ob.existentes.filter(function (Pb) { if (Pb.auto && !ub.mexidas[Pb.id]) { Ob.ops.push({ op: "apagar", id: Pb.id }); return false; } return true; });
}
Ob.existentes.forEach(function (Pb) { if (Pb.fp) Ob.obst.push({ id: Pb.id, fp: Pb.fp, y0: Pb.y0, y1: Pb.y1, leve: Pb.leve, grupo: null, nome: Pb.nome }); });
try { Nb(Ob); } catch (Pb) { Ob.pend.push({ ambiente: Ib.id, texto: "\"" + Ib.nome + "\": o lançamento parou (" + (Pb && Pb.message) + ") — nada deste ambiente foi aplicado." }); Ob.ops = []; Ob.itens = Ob.itens.filter(function (Qb) { return Qb.tipo !== "peca"; }); }
vb = vb.concat(Ob.ops); wb = wb.concat(Ob.itens); xb = xb.concat(Ob.avisos); yb = yb.concat(Ob.pend); zb = zb.concat(Ob.reduzidos);
Ab[Ib.id].pecas = Ob.itens.filter(function (Pb) { return Pb.tipo === "peca"; }).length;
});
var Fb = vb.length ? { op: "lote", id: "mob-" + (pb.loteId || Date.now().toString(36)), origem: o, pedido: "Mobiliar ambiente", ops: vb } : null;
var Gb = wb.filter(function (Ib) { return Ib.tipo === "peca"; }), Hb = 0;
Gb.forEach(function (Ib) { if (Ib.famId !== "ra-plan-armario") Hb += i(Ib.preco, 0); });
return { ok: true, lote: Fb, ops: vb, itens: wb, avisos: xb, pendencias: yb, reduzidos: zb, leitura: sb, porAmbiente: Ab, opcoes: tb,
resumo: { pecas: Gb.length, ambientes: Cb.length, totalVarejo: Math.round(Hb * 100) / 100, totalVarejoTexto: m(Hb) } };
}
var ob = { gerar: nb, leitura: ib, geometria: N, zonas: P, livres: O, buscarParede: pa, validar: ha, acessoOk: oa, grade: la, alcance: ma, chega: na, dentroUso: ga, encolher: F, noObb: E, paredeEm: Ja, maiorParede: Ia,
escolher: $, pecasDe: R, infoPeca: Z, planejado: aa, caixaDe: Y, categoriaDe: ca, existentesDe: jb, pilaresDe: kb, novoCtx: lb, analisarOps: ea,
kitDe: W, conjuntoMesa: T, mesaRedonda: U, obbNoCirculo: V, trazColchao: Aa, LARG_COLCHAO: Ca, obb: B, obbDePts: H, sobrepoe: D, obbDentro: G, cantos: C, noMundo: A, eixoU: y, eixoV: z, dentro: w, quadro: J, uso: ia, usoF: ja, diagTv: Na,
ORIGEM: o, ORIGEM_AUD: p, PREF: q, PLANOS: gb, PASSAGEM: hb, _limparCache: function () { X = {}; Q = null; } };
a.MobAuto = ob;
if (typeof module !== "undefined" && module.exports) module.exports = ob;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
