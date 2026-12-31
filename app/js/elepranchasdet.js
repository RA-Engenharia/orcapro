/*RA:eb67202ce30275316eb8f52ef5a8a368:0724df625388935d626d602bb8ed9b71*/
(function (a) {
"use strict";
function b(ob, pb) { if (a[ob]) return a[ob]; if (typeof require === "function") { try { return require(pb); } catch (qb) {} } return null; }
function c() { return b("EleEnterrada", "./eleenterrada.js"); }
function d() { return b("HidPecaReal", "./hidpecareal.js"); }
function e() { return b("AcoPranchas", "./acopranchas.js"); }
function f(ob) { return Array.isArray(ob) ? ob : []; }
function g(ob) { return ob == null ? "" : String(ob); }
function h(ob) { return typeof ob === "number" && isFinite(ob); }
function i(ob, pb) { return Number(ob).toFixed(pb == null ? 2 : pb).replace(".", ","); }
function j(ob) { return Math.round(ob * 1000) / 1000; }
function k(ob) { if (Array.isArray(ob)) return ob; var pb = [], qb; for (qb in ob || {}) pb.push(ob[qb]); return pb; }
var l = "#c00000", m = "#111111", n = "#5b6470", o = "#000000";
var p = { solo: "#ece5d8", soloTraco: "#9b8f7a", reaterro: "#f6f1e6", areia: "#f4e7b8", areiaPonto: "#a58d3d", concreto: "#d9dbde", concretoTraco: "#6d7278", duto: "#2b2b2b", fita: "#d8a800", parede: "#e3e3e3", tubo: "#2f7fb5", tuboCor: "#d3e8f6" };
var q = [20, 25, 40, 50, 75, 100, 125, 150, 200, 250], r = [25, 40, 50, 75, 100, 125, 150, 200, 250, 500];
var s = 2.5, t = 3.6;
function u(ob, pb, qb, rb, sb, tb, ub, vb, wb) { if (!wb) ob.traco([[pb, qb], [rb, sb]]); ob.add('<line x1="' + j(pb) + '" y1="' + j(qb) + '" x2="' + j(rb) + '" y2="' + j(sb) + '" stroke="' + (ub || o) + '" stroke-width="' + j(tb || 0.18) + '"' + (vb ? ' stroke-dasharray="' + vb + '"' : "") + ' data-cam="ELE-SIMBOLO"/>'); }
function v(ob, pb, qb, rb, sb, tb) { if (!tb && rb) ob.traco(pb, true); ob.add('<polygon points="' + pb.map(function (ub) { return j(ub[0]) + "," + j(ub[1]); }).join(" ") + '" fill="' + (qb || "none") + '"' + (rb ? ' stroke="' + rb + '" stroke-width="' + j(sb || 0.18) + '" stroke-linejoin="round"' : ' stroke="none"') + ' data-cam="ELE-SIMBOLO"/>'); }
function w(ob, pb, qb, rb) { return [[ob, pb], [ob + qb, pb], [ob + qb, pb + rb], [ob, pb + rb]]; }
function x(ob, pb, qb, rb, sb, tb) { tb = tb || {}; sb = Math.max(2.0, sb || s); tb.attr = (tb.attr || "") + ' data-cam="' + (tb.cor === l ? "ELE-PEND" : "ELE-TEXTO") + '"'; return ob.texto(pb, qb, rb, sb, tb); }
function y(ob, pb) { var qb = e(); return qb ? qb.largTexto(ob, Math.max(2.0, pb || s)) : g(ob).length * (pb || s) * 0.55; }
function z(ob, pb, qb) { var rb = g(ob).split(/\s+/), sb = [], tb = ""; rb.forEach(function (ub) { var vb = tb ? tb + " " + ub : ub; if (tb && y(vb, pb) > qb) { sb.push(tb); tb = ub; } else tb = vb; }); if (tb) sb.push(tb); return sb; }
function A(ob, pb, qb, rb, sb, tb, ub) { z(sb, tb, rb).forEach(function (vb, wb) { x(ob, pb, qb + tb + wb * tb * 1.45, vb, tb, wb ? { cor: ub && ub.cor } : { cor: ub && ub.cor, peso: ub && ub.peso }); }); return qb + z(sb, tb, rb).length * tb * 1.45; }
function B(ob, pb, qb, rb, sb) { x(ob, pb, qb + t, rb, t, { peso: 0.2 }); var tb = y(rb, t); u(ob, pb, qb + t + 1.4, pb + tb, qb + t + 1.4, 0.45); if (sb) x(ob, pb, qb + t + 5.2, sb, s, { cor: n }); return qb + t + 6; }
function C(ob, pb, qb) { u(ob, pb - 0.74, qb + 0.74, pb + 0.74, qb - 0.74, 0.25, o, null, true); }
function D(ob, pb, qb, rb, sb, tb, ub) {
u(ob, pb - 1, rb, qb + 1, rb, 0.13, o);
[pb, qb].forEach(function (wb) { C(ob, wb, rb); if (h(tb)) u(ob, wb, tb + (rb > tb ? 1 : -1), wb, rb + (rb > tb ? 1.2 : -1.2), 0.13, o, null, true); });
var vb = y(sb, s); if (vb + 1 <= qb - pb) x(ob, (pb + qb) / 2, rb - 0.8, sb, s, { al: "C", cor: ub }); else x(ob, qb + 1.6, rb - 0.8, sb, s, { cor: ub });
}
function E(ob, pb, qb, rb, sb, tb, ub) {
u(ob, rb, pb - 1, rb, qb + 1, 0.13, o);
[pb, qb].forEach(function (wb) { C(ob, rb, wb); if (h(tb)) u(ob, tb + (rb > tb ? 1 : -1), wb, rb + (rb > tb ? 1.2 : -1.2), wb, 0.13, o, null, true); });
var vb = y(sb, s); if (vb + 1 <= Math.abs(qb - pb)) x(ob, rb - 0.8, (pb + qb) / 2, sb, s, { al: "C", rot: -90, cor: ub }); else x(ob, rb - 1.6, (pb + qb) / 2 + 0.8, sb, s, { al: "D", cor: ub });
}
function F(ob, pb, qb, rb, sb, tb) {
tb = tb || {}; var ub = tb.h || s, vb = sb.map(function (Kb) { return typeof Kb === "string" ? { t: Kb } : Kb; }), wb = Math.max.apply(null, vb.map(function (Kb) { return y(Kb.t, ub); })), xb = vb.length * ub * 1.4;
var yb = tb.angs || [-90, -60, -120, -30, -150, 0, 180, 45, 135, 90], zb, Ab, Bb = null;
for (zb = tb.rMin || 3; zb <= (tb.rMax || 60) && !Bb; zb += 2) for (Ab = 0; Ab < yb.length && !Bb; Ab++) {
var Cb = yb[Ab] * Math.PI / 180, Db = qb + Math.cos(Cb) * zb, Eb = rb + Math.sin(Cb) * zb, Fb = Math.cos(Cb), Gb = Fb > 0.3 ? Db + 0.8 : Fb < -0.3 ? Db - 0.8 - wb : Db - wb / 2, Hb = Math.sin(Cb) < -0.3 ? Eb - xb : Math.sin(Cb) > 0.3 ? Eb : Eb - xb / 2;
if (Gb < pb[0] || Gb + wb > pb[2] || Hb < pb[1] || Hb + xb > pb[3]) continue;
if (!ob.livreQ(w(Gb - 0.4, Hb - 0.3, wb + 0.8, xb + 0.6), 0.3)) continue;
Bb = { x: Gb, y: Hb, px: Db, py: Eb, w: wb, a: xb };
}
if (!Bb) return false;
var Ib = Math.max(Bb.x, Math.min(qb, Bb.x + Bb.w)), Jb = rb < Bb.y ? Bb.y - 0.2 : rb > Bb.y + Bb.a ? Bb.y + Bb.a + 0.2 : Bb.y + Bb.a / 2;
if (Math.sqrt((Ib - qb) * (Ib - qb) + (Jb - rb) * (Jb - rb)) > 2.2) { u(ob, qb, rb, Ib, Jb, 0.13, tb.cor || o); ob.ponto(qb, rb, 0.45, tb.cor || o); }
vb.forEach(function (Kb, Lb) { x(ob, Bb.x, Bb.y + ub * 0.95 + Lb * ub * 1.4, Kb.t, ub, { cor: Kb.cor || tb.cor }); });
return true;
}
function G(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = s, xb = wb * 2.05, yb = tb.map(function (Fb, Gb) { return ub.reduce(function (Hb, Ib) { return Math.max(Hb, y(g(Ib[Gb]), wb)); }, y(Fb, wb)) + 2.6; }), zb = yb.reduce(function (Fb, Gb) { return Fb + Gb; }, 0), Ab = [pb];
var Bb = zb > rb ? rb / zb : 1; yb.forEach(function (Fb) { Ab.push(Ab[Ab.length - 1] + Fb * Bb + (zb > rb ? 0 : (rb - zb) / tb.length)); });
if (sb) { x(ob, pb, qb + wb * 1.25, sb, wb * 1.15, { peso: 0.2 }); qb += wb * 1.9; }
v(ob, w(pb, qb, rb, xb), "#eef1f4", null, 0, true);
var Cb = ub.length + 1, Db, Eb; for (Eb = 0; Eb <= Cb; Eb++) u(ob, pb, qb + Eb * xb, pb + rb, qb + Eb * xb, 0.13, "#8a9097");
for (Db = 0; Db < Ab.length; Db++) u(ob, Ab[Db], qb, Ab[Db], qb + Cb * xb, 0.13, "#8a9097");
[tb].concat(ub).forEach(function (Fb, Gb) {
var Hb = Gb && vb && vb(Gb - 1) ? l : undefined;
Fb.forEach(function (Ib, Jb) { var Kb = g(Ib), Lb = Ab[Jb + 1] - Ab[Jb] - 1.2; while (Kb.length > 2 && y(Kb, wb) > Lb) Kb = Kb.slice(0, -2).replace(/[ ,.+]*$/, "") + "…"; x(ob, (Ab[Jb] + Ab[Jb + 1]) / 2, qb + (Gb + 0.68) * xb, Kb, wb, { al: "C", cor: Hb }); });
});
return qb + Cb * xb;
}
var H = { caixa_4x2: "ele-caixa-4x2", caixa_4x4: "ele-caixa-4x4", caixa_octogonal: "ele-caixa-octogonal" };
function I(ob, pb) { var qb = 0, rb = false; f(ob && ob.leitura && ob.leitura.pavimentos).forEach(function (sb) { if (h(sb.cota) && sb.cota <= pb + 0.05 && (!rb || sb.cota > qb)) { qb = sb.cota; rb = true; } }); return qb; }
function J(ob) { var pb = f(ob && ob.leitura && ob.leitura.ambientes)[0]; return pb && h(pb.pe) ? pb.pe : null; }
function K(ob) {
var pb = ob.map(function (Cb, Db) { return Db; }), qb = 0, rb, sb = [], tb = 0;
for (rb = 0; rb < ob.length; rb++) { var ub = ob[rb], vb = ob[(rb + 1) % ob.length]; qb += ub[0] * vb[1] - vb[0] * ub[1]; }
if (qb < 0) pb.reverse();
function wb(Cb, Db, Eb) { return (Db[0] - Cb[0]) * (Eb[1] - Cb[1]) - (Eb[0] - Cb[0]) * (Db[1] - Cb[1]); }
while (pb.length > 3 && tb++ < 600) {
var xb = false;
for (rb = 0; rb < pb.length && !xb; rb++) {
var yb = pb[(rb + pb.length - 1) % pb.length], zb = pb[rb], Ab = pb[(rb + 1) % pb.length];
if (wb(ob[yb], ob[zb], ob[Ab]) <= 1e-12) continue;
var Bb = pb.some(function (Cb) { return Cb !== yb && Cb !== zb && Cb !== Ab && wb(ob[yb], ob[zb], ob[Cb]) > 1e-12 && wb(ob[zb], ob[Ab], ob[Cb]) > 1e-12 && wb(ob[Ab], ob[yb], ob[Cb]) > 1e-12; });
if (!Bb) { sb.push([yb, zb, Ab]); pb.splice(rb, 1); xb = true; }
}
if (!xb) pb.splice(0, 1);
}
if (pb.length === 3) sb.push([pb[0], pb[1], pb[2]]);
return sb;
}
function L(ob, pb, qb, rb) {
var sb = ob.length, tb = [], ub = [], vb; for (vb = 0; vb < sb; vb++) tb.push.apply(tb, qb(ob[vb], 0)); for (vb = 0; vb < sb; vb++) tb.push.apply(tb, qb(ob[vb], pb));
K(ob).forEach(function (zb) { ub.push(zb[0], zb[2], zb[1], sb + zb[0], sb + zb[1], sb + zb[2]); });
for (vb = 0; vb < sb; vb++) { var wb = (vb + 1) % sb; ub.push(vb, wb, sb + wb, vb, sb + wb, sb + vb); }
var xb = { pos: tb, idx: ub }; for (var yb in rb) xb[yb] = rb[yb]; return xb;
}
var M = { "plástico": "#dfe1e3", "plástico branco": "#efefeb", "plástico preto": "#232427", "plástico cinza din": "#d8d8d8", "metal": "#8a8f96", "metal branco": "#e9e9e6", "metal preto": "#1f2023", "metal cromado": "#cfd3d8",
"aço galvanizado": "#aab0b4", "aço galvanizado estampado": "#b9bec4", "alumínio": "#c9ced6", "alumínio branco": "#f2f2ef", "cinza escuro": "#5a5f66", "borracha": "#1a1a1a", "borracha preta": "#1a1a1a", "acrílico": "#e4eef2", "acrílico translúcido": "#e4eef2",
"latão borne": "#d6b044", "cobre": "#b87333", "isolação azul": "#1f5fb4", "isolação verde-amarela": "#4fa02a", "pvc amarelo caixa": "#f2c500", "manípulo preto": "#141414" };
function N(ob) {
var pb = g(ob).toLowerCase(), qb = a.EleFamilias && a.EleFamilias.MATERIAIS_COR, rb = a.FamiliasMob && a.FamiliasMob.CORES;
return M[pb] || (qb && qb[pb]) || (rb && rb[pb]) || "#c8ccd1";
}
function O(ob) {
var pb = [];
f(ob && ob.solidos).forEach(function (qb, rb) {
if (/^gravação/.test(g(qb.material))) return;
var sb = +qb.x || 0, tb = +qb.y || 0, ub = +qb.z || 0, vb = Math.cos((+qb.rot || 0) * Math.PI / 180), wb = Math.sin((+qb.rot || 0) * Math.PI / 180), xb = { id: (qb.id || "s") + "-" + rb, material: qb.material, cor: qb.cor || N(qb.material) };
if (/amarelo caixa/.test(g(qb.material))) xb.contraste = 0.3;
function yb(Eb, Fb, Gb) { return [sb + Eb * vb + Gb * wb, tb + Fb, ub - Eb * wb + Gb * vb]; }
if (qb.forma === "malha" && qb.v && qb.f) { var zb = qb.v.slice(); for (var Ab = 0; Ab < zb.length; Ab += 3) { zb[Ab] += sb; zb[Ab + 1] += tb; zb[Ab + 2] += ub; } xb.pos = zb; xb.idx = qb.f; var Bb = d(); if (qb.lod && Bb && Bb.separaChapas) pb.push.apply(pb, Bb.separaChapas(xb, qb.esc)); else pb.push(xb); }
else if (qb.forma === "caixa") pb.push(L([[-qb.dx / 2, -qb.dz / 2], [qb.dx / 2, -qb.dz / 2], [qb.dx / 2, qb.dz / 2], [-qb.dx / 2, qb.dz / 2]], qb.dy, function (Eb, Fb) { return yb(Eb[0], Fb, Eb[1]); }, xb));
else if (qb.forma === "cilindro") {
var Cb = [], Db; for (Db = 0; Db < 28; Db++) Cb.push([qb.raio * Math.cos(Db * Math.PI / 14), qb.raio * Math.sin(Db * Math.PI / 14)]);
pb.push(L(Cb, qb.altura, function (Eb, Fb) { return qb.eixo === "x" ? [sb + Fb, tb + Eb[0], ub + Eb[1]] : qb.eixo === "z" ? [sb + Eb[0], tb + Eb[1], ub + Fb] : [sb + Eb[0], tb + Fb, ub + Eb[1]]; }, xb));
} else if (f(qb.contorno).length >= 3) pb.push(L(qb.contorno, +qb.altura || 0.001, function (Eb, Fb) { return qb.plano === "frente" ? yb(Eb[0], Eb[1], Fb) : yb(Eb[0], Fb, Eb[1]); }, xb));
});
return pb;
}
function P(ob) { var pb = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; ob.forEach(function (qb) { for (var rb = 0; rb < qb.pos.length; rb += 3) for (var sb = 0; sb < 3; sb++) { pb[sb] = Math.min(pb[sb], qb.pos[rb + sb]); pb[3 + sb] = Math.max(pb[3 + sb], qb.pos[rb + sb]); } }); return pb; }
function Q(ob, pb) {
var qb = a.FamiliasRA, rb = qb && (qb.obter(ob) || qb.obter(ob, true)), sb = rb && f(rb.tipos).filter(function (tb) { return tb.id === pb; })[0];
return { nome: rb ? g(rb.nome) : ob, tipo: sb ? g(sb.nome) : "" };
}
function R(ob, pb, qb, rb) {
var sb = d(), tb = {}, ub = [];
function vb(Cb, Db, Eb, Fb, Gb, Hb) {
var Ib, Jb = null; try { var Kb = qb(Cb, Db, Eb || {}); Ib = Kb && O(Kb); Jb = Kb && Kb.valores; } catch (Ub) { Ib = null; }
if (!Ib || !Ib.length) return false;
var Lb = P(Ib), Mb = I(pb, Fb + (Lb[1] + Lb[4]) / 2), Nb = Fb + (Lb[1] + Lb[4]) / 2 - Mb;
var Ob = Ib.length; if (Hb) Ib = Ib.concat(Hb);
var Pb = /quadro/.test(Cb) ? "quadro" : Nb < -0.02 ? "solo" : (/octogonal/.test(Cb) || (Lb[4] - Lb[1]) < Math.min(Lb[3] - Lb[0], Lb[5] - Lb[2]) * 0.6) && Nb > 1.8 ? "teto" : "parede";
var Qb = [Cb, g(Db), Pb, Math.round((Lb[3] - Lb[0]) * 1e4), Math.round((Lb[4] - Lb[1]) * 1e4), Math.round((Lb[5] - Lb[2]) * 1e4), Ob].join("|");
var Rb = tb[Qb];
if (!Rb) { Rb = tb[Qb] = { famId: Cb, tipoId: Db, m: Ib, b: Lb, kind: Pb, n: 0, nCaixa: 0, origem: Gb, alturas: [] }; ub.push(Rb); if (Pb === "quadro" && Jb) Rb.mods = Math.round(+Jb.Disjuntores) || 0; }
else if (Hb && !Rb.nCaixa) { Rb.m = Ib; Rb.b = Lb; }
Rb.n++; if (Hb) Rb.nCaixa++;
var Sb = Math.round(Nb * 20), Tb = Rb.alturas.filter(function (Ub) { return Ub.passo === Sb; })[0];
if (!Tb) { Tb = { passo: Sb, h: Nb, yIni: Fb + Lb[1] - Mb, yFim: Fb + Lb[4] - Mb, n: 0 }; Rb.alturas.push(Tb); Rb.alturas.sort(function (Ub, Vb) { return Ub.passo - Vb.passo; }); }
Tb.n++; return true;
}
var wb = f(ob && ob.instalacoes && ob.instalacoes.pecas).filter(function (Cb) { return H[Cb.peca] && h(Cb.y); }), xb = {};
function yb(Cb) {
var Db = h(Cb.alturaPiso) ? Cb.alturaPiso : Cb.y - I(pb, Cb.y), Eb = Cb.peca === "caixa_octogonal", Fb = H[Cb.peca], Gb = Eb ? {} : { Altura_montagem: Db }, Hb = null;
try { Hb = O(qb(Fb, "", Gb)); } catch (Ib) { Hb = null; }
return { fam: Fb, inst: Gb, y: Eb ? Cb.y - 2.63 : Cb.y - Db, m: Hb };
}
var zb = k(ob && ob.familias), Ab = {};
zb.forEach(function (Cb) {
if (!Cb || !/^ele-haste/.test(g(Cb.famId)) || !h(Cb.x) || !h(Cb.z)) return;
var Db = zb.filter(function (Hb) { return Hb && /^ele-caixa-aterramento/.test(g(Hb.famId)) && !Ab[Hb.id] && Math.abs(Hb.x - Cb.x) <= 0.15 && Math.abs(Hb.z - Cb.z) <= 0.15; })[0];
if (!Db) return;
var Eb = ["aterr", g(Cb.tipoId), g(Db.tipoId), JSON.stringify(Cb.inst || {}), JSON.stringify(Db.inst || {})].join("|"), Fb = tb[Eb];
if (!Fb) {
var Gb = S(qb, Cb, Db); if (!Gb) return;
Fb = tb[Eb] = { famId: Cb.famId, tipoId: Cb.tipoId, m: Gb.m, b: P(Gb.m), kind: "aterr", n: 0, nCaixa: 0, origem: "familia", alturas: [{ h: 0, n: 0 }], aterr: Gb }; ub.push(Fb);
}
Fb.n++; Fb.alturas[0].n++; Ab[Cb.id] = 1; Ab[Db.id] = 1;
});
zb.forEach(function (Cb) {
if (Cb && Ab[Cb.id]) return;
if (!Cb || !/^(ele-quadro|ra-quadro|ra-tomada|ra-interruptor|ra-luminaria|ele-lum|ele-caixa|ele-haste|ele-aterr)/.test(g(Cb.famId))) return;
var Db = h(Cb.y) ? Cb.y : 0, Eb = null;
if (/^ra-(tomada|interruptor)/.test(Cb.famId) && h(Cb.x) && h(Cb.z)) {
var Fb = Cb.inst && h(+Cb.inst.Altura_montagem) ? +Cb.inst.Altura_montagem : null;
wb.some(function (Jb) {
if (xb[Jb.id] || Math.abs(Jb.x - Cb.x) > 0.12 || Math.abs(Jb.z - Cb.z) > 0.12 || (Fb != null && Math.abs(Jb.y - Db - Fb) > 0.15)) return false;
var Kb = yb(Jb); if (!Kb.m || !Kb.m.length) return false;
xb[Jb.id] = 1; var Lb = P(Kb.m); Eb = Kb.m.map(function (Mb) { return d().move(Mb, 0, Kb.y - Db, -Lb[5]); }); return true;
});
}
var Gb = pb && pb.quadro && pb.quadro.f;
if (rb && rb.doCatalogo && Cb.famId === "ele-quadro" && Gb && (Gb === Cb || (Gb.id != null && Gb.id === Cb.id))) {
var Hb = { $tipo: rb.$tipo }; for (var Ib in Cb.inst) if (Ib !== "$tipo" && Ib !== "Projeto_eletrico") Hb[Ib] = Cb.inst[Ib];
if (vb(Cb.famId, rb.tipoId, Hb, Db, "familia", Eb)) return;
}
vb(Cb.famId, Cb.tipoId, Cb.inst, Db, "familia", Eb);
});
wb.forEach(function (Cb) { if (xb[Cb.id]) return; var Db = yb(Cb); vb(Db.fam, "", Db.inst, Db.y, "peca"); });
var Bb = { quadro: 0, parede: 1, teto: 2, solo: 3, aterr: 4 };
return ub.sort(function (Cb, Db) { return Bb[Cb.kind] - Bb[Db.kind] || (Cb.famId < Db.famId ? -1 : Cb.famId > Db.famId ? 1 : Cb.alturas[0].h - Db.alturas[0].h); });
}
function S(ob, pb, qb) {
var rb, sb, tb, ub, vb = {}, wb = {}, xb;
for (xb in pb.inst || {}) vb[xb] = pb.inst[xb]; for (xb in qb.inst || {}) wb[xb] = qb.inst[xb];
try { rb = ob(pb.famId, pb.tipoId, vb); sb = ob(qb.famId, qb.tipoId, wb); } catch (Lb) { return null; }
if (!rb || !sb || !rb.valores || !sb.valores) return null;
var yb = rb.valores, zb = sb.valores, Ab = +yb.Comprimento, Bb = +yb.Topo_abaixo, Cb = Math.min(Ab, 0.55);
var Db = {}; for (xb in vb) Db[xb] = vb[xb]; var Eb = {}; for (xb in vb.$tipo || {}) Eb[xb] = vb.$tipo[xb]; Eb.Comprimento = Cb; Db.$tipo = Eb;
var Fb = {}; for (xb in wb) Fb[xb] = wb[xb]; Fb.Com_tampa = false;
try { tb = O(ob(pb.famId, pb.tipoId, Db)); ub = O(ob(qb.famId, qb.tipoId, Fb)); } catch (Lb) { return null; }
if (!tb.length || !ub.length) return null;
var Gb = d(), Hb = +yb.Altura_montagem || 0, Ib = +zb.Altura_montagem || 0;
tb = tb.map(function (Lb) { var Mb = Gb.move(Lb, 0, -Hb, 0); Mb.inteiro = true; return Mb; });
ub = ub.map(function (Lb) { return Gb.move(Lb, 0, -Ib, 0); });
var Jb = Q(pb.famId, pb.tipoId), Kb = Q(qb.famId, qb.tipoId);
return { m: ub.concat(tb), caixa: ub, haste: tb, d: +zb.Diametro, hc: +zb.Altura, par: +zb.Parede || 0, eixo: +zb.Eixo_bocas || 0, comp: Ab, curto: Cb, topo: Bb, yg: +yb.Grampo_abaixo || 0, grampo: yb.Com_grampo !== false && yb.Com_grampo !== 0, bitola: g(yb.Bitola), nomeHaste: Jb.tipo, nomeCaixa: Kb.tipo };
}
function T(ob, pb, qb, rb, sb, tb, ub) {
var vb = d(), wb = pb.aterr, xb = wb.topo + wb.curto + 0.1, yb = wb.d / 2 + wb.par + 0.16, zb = [4, 5, 7.5, 10, 12.5, 15, 20], Ab = 0;
while (Ab < zb.length - 1 && (xb * 1000 / zb[Ab] > tb - 30 || 2 * yb * 1000 / zb[Ab] + 52 > sb)) Ab++;
var Bb = zb[Ab], Cb = 1000 / Bb, Db = qb + Math.max(yb * Cb + 12, sb * 0.36), Eb = rb + 14 + Math.max(0, (tb - 30 - xb * Cb) / 2);
function Fb(Pb) { return Db + Pb * Cb; } function Gb(Pb) { return Eb - Pb * Cb; }
v(ob, w(Fb(-yb), Eb, 2 * yb * Cb, xb * Cb), p.solo, null, 0, true);
v(ob, w(Fb(-wb.d / 2), Eb, wb.d * Cb, wb.hc * Cb), "#ffffff", null, 0, true);
var Hb = vb.janelaDe(pb.m, { eixo: "z" }, 0.002), Ib = vb.vista(pb.m, { eixo: "z", k: Cb, px: 8, janela: Hb, corte: 0 });
vb.desenhar(ob, Ib, Fb(Hb.u0), Gb(Hb.v1), { camada: "ELE-SIMBOLO" });
u(ob, Fb(-yb - 0.04), Eb, Fb(-wb.d / 2 - wb.par), Eb, 0.5); u(ob, Fb(wb.d / 2 + wb.par), Eb, Fb(yb + 0.04), Eb, 0.5);
x(ob, Fb(-yb), Eb - 1.6, "piso acabado", s, { cor: n });
var Jb = -(wb.topo + wb.curto);
if (wb.curto < wb.comp - 1e-6) { var Kb = Gb(Jb) - 0.12 * Cb; v(ob, w(Fb(-0.03), Kb, 0.06 * Cb, 2.2), p.solo, null, 0, true); [0, 2.2].forEach(function (Pb) { u(ob, Fb(-0.035), Kb + Pb + 0.8, Fb(-0.01), Kb + Pb - 0.6, 0.25); u(ob, Fb(-0.01), Kb + Pb - 0.6, Fb(0.012), Kb + Pb + 0.6, 0.25); u(ob, Fb(0.012), Kb + Pb + 0.6, Fb(0.035), Kb + Pb - 0.8, 0.25); }); }
var Lb = Fb(yb) + 7, Mb = Fb(-yb) - 7;
E(ob, Eb, Gb(-wb.hc), Lb, i(wb.hc), Fb(wb.d / 2 + wb.par));
E(ob, Eb, Gb(-wb.topo), Mb, i(wb.topo), Fb(-wb.d / 2));
E(ob, Gb(-wb.topo), Gb(Jb), Mb, i(wb.comp), Fb(-0.02));
D(ob, Fb(-wb.d / 2), Fb(wb.d / 2), Gb(-xb) + 6, "Ø " + i(wb.d), Gb(-xb));
var Nb = Lb + 4, Ob = qb + sb - Nb - 2;
[[Fb(wb.d / 2), Gb(-wb.hc * 0.25), "caixa de inspeção"], wb.grampo ? [Fb(0.012), Gb(-wb.topo - wb.yg), "grampo olhal, " + i(wb.yg) + " abaixo do topo da haste"] : null,
[Fb(0.008), Gb(-(wb.hc + wb.curto + wb.topo) / 2), "haste " + wb.bitola + " x " + i(wb.comp) + " m" + (wb.curto < wb.comp - 1e-6 ? " (interrompida no desenho)" : "")]].filter(Boolean).forEach(function (Pb, Qb) {
var Rb = Qb ? Eb + wb.hc * Cb + 3 + (Qb - 1) * 14 : Eb + 4, Sb = z(Pb[2], s, Ob);
u(ob, Pb[0], Pb[1], Nb - 1, Rb - 0.9, 0.13, o); ob.ponto(Pb[0], Pb[1], 0.45, o);
Sb.forEach(function (Tb, Ub) { x(ob, Nb, Rb + Ub * s * 1.4, Tb, s); });
});
W(ob, qb, rb + tb - 3, sb, "CORTE NO SOLO 1 : " + i(Bb, Bb % 1 ? 1 : 0) + " (haste e caixa do modelo)");
}
function U(ob, pb, qb, rb, sb, tb, ub) {
var vb = pb.aterr;
u(ob, qb, rb, qb + sb, rb, 0.13, "#9aa0a6"); u(ob, qb, rb, qb, rb + tb, 0.13, "#9aa0a6");
var wb = rb + 1.5; z("ATERRAMENTO - HASTE, GRAMPO E CAIXA DE INSPEÇÃO", 3.2, sb - 6).forEach(function (Cb) { x(ob, qb + 3, wb + 3.2, Cb, 3.2, { peso: 0.2 }); wb += 4.6; });
z([vb.nomeHaste, vb.nomeCaixa].filter(Boolean).join(", ") + " (" + pb.n + (pb.n > 1 ? " conjuntos)" : " conjunto)"), s, sb - 6).forEach(function (Cb) { x(ob, qb + 3, wb + s, Cb, s, { cor: n }); wb += s * 1.45; });
var xb = wb + 2, yb = rb + tb - 3 - xb, zb = sb >= tb * 1.15, Ab = zb ? sb * 0.4 : sb, Bb = zb ? yb : yb * 0.38;
X(ob, { m: pb.m, kind: "parede" }, qb + 1, xb, Ab - 2, Bb - 8); W(ob, qb + 1, xb + Bb - 4, Ab - 2, "CAIXA ABERTA COM A HASTE E O GRAMPO");
if (zb) T(ob, pb, qb + Ab, xb, sb - Ab - 2, yb, ub); else T(ob, pb, qb + 1, xb + Bb, sb - 2, yb - Bb, ub);
}
function V(ob, pb, qb, rb, sb) { for (var tb = 0; tb < ob.length; tb++) if (pb * 1000 / ob[tb] <= rb && qb * 1000 / ob[tb] <= sb) return ob[tb]; return null; }
function W(ob, pb, qb, rb, sb) { z(sb, s, rb).forEach(function (tb, ub) { x(ob, pb + rb / 2, qb + ub * s * 1.4, tb, s, { al: "C", cor: n }); }); }
function X(ob, pb, qb, rb, sb, tb) {
var ub = d(), vb = pb.kind === "teto", wb = ub.axono(Math.PI / 5.4, vb ? Math.PI / 5.2 : Math.PI / 8);
var xb = pb.m.map(function (Db) { return vb ? Y(Db) : ub.move(Db, 0, 0, 0); }); if (ub.sombrear) ub.sombrear(xb);
var yb = ub.janelaDe(xb, { base: wb }, 0.004), zb = Math.min((sb - 6) / (yb.u1 - yb.u0), (tb - 6) / (yb.v1 - yb.v0));
var Ab = ub.vista(xb, { base: wb, k: zb, px: 8, janela: yb }), Bb = qb + (sb - Ab.w) / 2, Cb = rb + (tb - Ab.h) / 2;
[[2.6, 3.0, "#eef0f2"], [1.4, 1.6, "#e0e3e7"]].forEach(function (Db) { ub.desenhar(ob, { cheios: Ab.cheios.map(function (Eb) { return { cor: Db[2], d: Eb.d }; }), linhas: [], cortes: [], w: Ab.w, h: Ab.h }, Bb + Db[0], Cb + Db[1], { camada: "ELE-SIMBOLO" }); });
ub.desenhar(ob, Ab, Bb, Cb, { camada: "ELE-SIMBOLO" });
}
function Y(ob) {
var pb = d().move(ob, 0, 0, 0), qb; for (qb = 1; qb < pb.pos.length; qb += 3) pb.pos[qb] = -pb.pos[qb];
pb.idx = ob.idx.slice(); for (qb = 0; qb < pb.idx.length; qb += 3) { var rb = pb.idx[qb + 1]; pb.idx[qb + 1] = pb.idx[qb + 2]; pb.idx[qb + 2] = rb; }
return pb;
}
function Z(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = d(), xb = pb.kind === "teto", yb = xb ? { u: [1, 0, 0], v: [0, 0, -1], d: [0, -1, 0] } : null;
var zb = wb.janelaDe(pb.m, yb ? { base: yb } : { eixo: "z" }, 0.004), Ab = V([1, 2, 2.5, 4, 5, 10, 20, 25, 40, 50], zb.u1 - zb.u0, zb.v1 - zb.v0, sb - 16, tb - 18);
if (!Ab) { vb.push("Detalhe " + ub + ": a vista de frente não coube na célula."); return; }
var Bb = pb.m.map(function (Gb) { return wb.move(Gb, 0, 0, 0); }); if (wb.sombrear) wb.sombrear(Bb);
var Cb = { k: 1000 / Ab, px: 8, janela: zb }; if (yb) Cb.base = yb; else Cb.eixo = "z";
var Db = wb.vista(Bb, Cb), Eb = qb + (sb - Db.w) / 2 + 2.5, Fb = rb + (tb - 16 - Db.h) / 2 + 2;
wb.desenhar(ob, Db, Eb, Fb, { camada: "ELE-SIMBOLO" });
D(ob, Eb, Eb + Db.w, Fb + Db.h + 4.5, i(zb.u1 - zb.u0 - 0.008), Fb + Db.h);
E(ob, Fb, Fb + Db.h, Eb - 4, i(zb.v1 - zb.v0 - 0.008), Eb);
W(ob, qb, rb + tb - 3, sb, (xb ? "VISTA DE BAIXO " : "VISTA DE FRENTE ") + "1 : " + i(Ab, Ab % 1 ? 1 : 0));
}
function _(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = d(), xb = pb.b, yb = pb.alturas, zb = wb.janelaDe(pb.m, { eixo: "-x" }, 0.002);
var Ab = Math.min(zb.u0, -0.12), Bb = Math.max(zb.u1, 0.02) + 0.05, Cb = yb[yb.length - 1].yFim + 0.12, Db = 6.5, Eb = yb.length * Db + 3;
var Fb = V([7.5, 10, 12.5, 15, 20, 25, 40, 50], Bb - Ab, Cb + 0.02, sb - Eb - 8, tb - 10);
if (!Fb) { vb.push("Detalhe " + ub + ": o corte não coube na célula."); return; }
var Gb = 1000 / Fb, Hb = rb + (tb - 6 - Cb * Gb) / 2 + Cb * Gb, Ib = qb + Math.max(2, (sb - (Bb - Ab) * Gb - Eb) / 2), Jb = function (Tb) { return Ib + (Tb - Ab) * Gb; }, Kb = function (Tb) { return Hb - Tb * Gb; };
var Lb = 0.12, Mb = w(Jb(-Lb), Kb(Cb), Lb * Gb, Cb * Gb); v(ob, Mb, p.parede, "#8a9097", 0.25);
var Nb; for (Nb = 2.4; Nb < Mb[2][1] - Mb[0][1] + Lb * Gb; Nb += 2.4) { var Ob = Mb[0][1] + Nb, Pb = Math.min(Ob, Mb[2][1]), Qb = Mb[0][0] + Math.max(0, Ob - Mb[2][1]), Rb = Math.max(Mb[0][1], Ob - Lb * Gb), Sb = Mb[1][0] - Math.max(0, Mb[0][1] - (Ob - Lb * Gb)); if (Sb > Qb + 0.3) u(ob, Qb, Pb, Sb, Rb, 0.13, "#8a9097", null, true); }
u(ob, Jb(Ab) - 1, Hb, Jb(Bb) + Eb, Hb, 0.45, o); x(ob, Jb(Ab), Hb + 3, "piso acabado", s, { cor: n });
yb.forEach(function (Tb, Ub) {
var Vb = pb.m.map(function (Zb) { return wb.move(Zb, 0, Tb.yIni - xb[1], 0); }); if (wb.sombrear) wb.sombrear(Vb);
var Wb = wb.janelaDe(Vb, { eixo: "-x" }, 0.002), Xb = wb.vista(Vb, { eixo: "-x", k: Gb, px: 8, janela: Wb });
wb.desenhar(ob, Xb, Jb(Wb.u0), Kb(Wb.v1), { camada: "ELE-SIMBOLO" });
var Yb = Jb(Bb) + 3 + Ub * Db; u(ob, Jb(zb.u1) + 0.6, Kb(Tb.h), Yb + 1.2, Kb(Tb.h), 0.13, o);
E(ob, Kb(Tb.h), Hb, Yb, (Tb.h * Gb > y("h = " + i(Tb.h), s) + 2 ? "h = " : "") + i(Tb.h), null);
});
W(ob, qb, rb + tb - 1, sb, "CORTE NA PAREDE 1 : " + i(Fb, Fb % 1 ? 1 : 0));
}
function $(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = d(), xb = pb.b, yb = pb.alturas[0], zb = wb.janelaDe(pb.m, { eixo: "z" }, 0.002), Ab = -yb.yIni, Bb = (zb.u1 - zb.u0) + 0.5;
var Cb = V([5, 7.5, 10, 12.5, 15, 20, 25, 40, 50, 75, 100], Bb, Ab + 0.3, sb - 24, tb - 22);
if (!Cb) { vb.push("Detalhe " + ub + ": o corte no solo não coube na célula."); return; }
var Db = 1000 / Cb, Eb = rb + 8 + Math.max(0, (tb - 22 - (Ab + 0.3) * Db) / 2), Fb = Bb * Db, Gb = qb + (sb - Fb) / 2 + 6;
oa(ob, Gb, Eb, Fb, (Ab + 0.3) * Db, "solo", 71);
var Hb = pb.m.map(function (Lb) { return wb.move(Lb, 0, yb.yIni - xb[1], 0); }); if (wb.sombrear) wb.sombrear(Hb);
var Ib = wb.janelaDe(Hb, { eixo: "z" }, 0.002), Jb = wb.vista(Hb, { eixo: "z", k: Db, px: 8, janela: Ib }), Kb = Gb + (Fb - Jb.w) / 2;
wb.desenhar(ob, Jb, Kb, Eb - Ib.v1 * Db, { camada: "ELE-SIMBOLO" });
u(ob, Gb - 8, Eb, Gb + Fb + 2, Eb, 0.5, o); x(ob, Gb + Fb, Eb - 1.5, "piso acabado", s, { al: "D", cor: n });
E(ob, Eb, Eb - yb.yIni * Db, Gb - 3, i(Ab), Gb);
if (-yb.yFim > 0.03) E(ob, Eb, Eb - yb.yFim * Db, Gb - 9, i(-yb.yFim), Gb);
W(ob, qb, rb + tb - 3, sb, "CORTE NO SOLO 1 : " + i(Cb, Cb % 1 ? 1 : 0));
}
function aa(ob, pb, qb, rb, sb, tb, ub, vb, wb) {
var xb = d(), yb = pb.b, zb = J(ub), Ab = 0.10, Bb = xb.janelaDe(pb.m, { eixo: "x" }, 0.004);
var Cb = V([1, 2, 2.5, 4, 5, 10, 20, 25], (Bb.u1 - Bb.u0) + 0.16, (yb[4] - yb[1]) + Ab + 0.02, sb - 8, tb - 18);
if (!Cb) { wb.push("Detalhe " + vb + ": o corte não coube na célula."); return; }
var Db = 1000 / Cb, Eb = pb.m.map(function (Qb) { return xb.move(Qb, 0, 0, 0); }); if (xb.sombrear) xb.sombrear(Eb);
var Fb = xb.vista(Eb, { eixo: "x", k: Db, px: 8, janela: Bb }), Gb = qb + sb / 2, Hb = rb + (tb - 16 - Fb.h - Ab * Db) / 2 + Ab * Db, Ib = Gb - Fb.w / 2;
var Jb = w(Gb - Fb.w / 2 - 0.08 * Db, Hb - Ab * Db, Fb.w + 0.16 * Db, Ab * Db); v(ob, Jb, p.parede, "#8a9097", 0.25);
var Kb; for (Kb = 1; Kb * 2.4 < Fb.w + 0.16 * Db + Ab * Db; Kb++) { var Lb = Jb[0][0] + Kb * 2.4, Mb = Math.min(Lb, Jb[1][0]), Nb = Hb - Ab * Db + Math.max(0, Lb - Jb[1][0]), Ob = Math.max(Jb[0][0], Lb - Ab * Db), Pb = Hb - Math.max(0, Jb[0][0] - (Lb - Ab * Db)); if (Mb > Ob + 0.3) u(ob, Mb, Nb, Ob, Pb, 0.13, "#8a9097", null, true); }
xb.desenhar(ob, Fb, Ib, Hb + 0.1, { camada: "ELE-SIMBOLO" });
x(ob, Gb, Hb + Fb.h + 7, pb.n + (pb.n > 1 ? " peças" : " peça") + " no teto" + (zb != null ? ", pé-direito " + i(zb) + " m" : ""), s, { al: "C" });
W(ob, qb, rb + tb - 3, sb, "CORTE NA LAJE 1 : " + i(Cb, Cb % 1 ? 1 : 0));
}
function ba(ob, pb, qb, rb, sb) {
var tb = pb.kind === "solo", ub = pb.alturas.map(function (wb) { return [pb.kind === "teto" ? "no teto" : i(tb ? -wb.h : wb.h) + " m", String(wb.n)]; });
if (pb.alturas.length > 1) ub.push(["total", String(pb.n)]);
var vb = Math.min(sb - 6, 74);
return G(ob, qb + (sb - vb) / 2, rb, vb, "", [tb ? "PROF. DO EIXO" : "ALTURA DO EIXO", "QUANTIDADE"], ub);
}
function ca(ob, pb, qb, rb, sb, tb, ub, vb) {
if (pb.kind === "aterr") { U(ob, pb, qb, rb, sb, tb, vb); return; }
var wb = Q(pb.famId, pb.tipoId);
var xb = wb.nome.replace(/\s*\(.*?\)\s*$/, "").toUpperCase(), yb = !pb.nCaixa ? "" : pb.nCaixa === pb.n ? "com caixa de embutir" : pb.nCaixa + " com caixa de embutir";
var zb = pb.mods && wb.tipo ? wb.tipo.replace(/\d+ módulos/, pb.mods + " módulos") : wb.tipo;
var Ab = [zb, yb].filter(Boolean).join(", ");
u(ob, qb, rb, qb + sb, rb, 0.13, "#9aa0a6"); u(ob, qb, rb, qb, rb + tb, 0.13, "#9aa0a6");
var Bb = rb + 1.5; z(xb, 3.2, sb - 6).forEach(function (Nb) { x(ob, qb + 3, Bb + 3.2, Nb, 3.2, { peso: 0.2 }); Bb += 4.6; });
z(Ab, s, sb - 6).forEach(function (Nb) { x(ob, qb + 3, Bb + s, Nb, s, { cor: n }); Bb += s * 1.45; });
var Cb = Bb + 2, Db = rb + tb - 3 - Cb, Eb = pb.kind === "teto" ? 0 : (pb.alturas.length + (pb.alturas.length > 1 ? 2 : 1)) * s * 2.05 + 4;
var Fb = pb.kind === "teto" ? "PERSPECTIVA DA PEÇA (FACE DE BAIXO PARA CIMA)" : "PERSPECTIVA DA PEÇA DO MODELO";
var Gb = function (Nb, Ob, Pb, Qb) { if (pb.kind === "teto") aa(ob, pb, Nb, Ob, Pb, Qb, ub, wb.nome, vb); else if (pb.kind === "solo") $(ob, pb, Nb, Ob, Pb, Qb, wb.nome, vb); else _(ob, pb, Nb, Ob, Pb, Qb, wb.nome, vb); };
if (sb >= tb * 1.15) {
var Hb = sb * 0.38, Ib = sb * 0.28, Jb = sb - Hb - Ib;
X(ob, pb, qb + 1, Cb, Hb - 1, Db - 6); W(ob, qb + 1, rb + tb - 4, Hb - 1, Fb);
Z(ob, pb, qb + Hb, Cb, Ib, Db - Eb, wb.nome, vb); if (pb.kind !== "teto") ba(ob, pb, qb + Hb, Cb + Db - Eb + 3, Ib);
Gb(qb + Hb + Ib, Cb, Jb - 2, Db - 1);
} else {
var Kb = Db * 0.5, Lb = Db - Kb, Mb = sb * 0.56;
X(ob, pb, qb + 1, Cb, Mb - 1, Kb - 7); W(ob, qb + 1, Cb + Kb - 2, Mb - 1, Fb);
Z(ob, pb, qb + Mb, Cb, sb - Mb - 1, Kb, wb.nome, vb);
Gb(qb + 1, Cb + Kb + 2, pb.kind === "teto" ? sb - 2 : Mb - 1, Lb - 3);
if (pb.kind !== "teto") ba(ob, pb, qb + Mb, Cb + Kb + (Lb - Eb) / 2 + 2, sb - Mb - 1);
}
}
function da(ob) { return Math.max(1, Math.floor(ob.w / 165) * Math.floor(ob.h / 130)); }
function ea(ob, pb, qb, rb, sb) {
var tb = ob.D, ub = pb.length, vb = 1, wb = 1, xb, yb = 0;
for (xb = 1; xb <= ub; xb++) { var zb = Math.ceil(ub / xb), Ab = Math.min(qb.w / xb / 1.25, qb.h / zb); if (Ab > yb) { yb = Ab; vb = xb; wb = zb; } }
var Bb = qb.h / wb, Cb = 0, Db, Eb;
for (Db = 0; Db < wb; Db++) {
var Fb = Math.floor(ub / wb) + (Db < ub % wb ? 1 : 0), Gb = qb.w / Math.max(Fb, 1);
for (Eb = 0; Eb < Fb; Eb++, Cb++) ca(tb, pb[Cb], qb.x + Eb * Gb, qb.y + Db * Bb, Gb, Bb, rb._A, sb);
}
u(tb, qb.x, qb.y + wb * Bb, qb.x + qb.w, qb.y + wb * Bb, 0.13, "#9aa0a6");
}
function fa(ob, pb) {
var qb = ob.comprimento_m; if (qb <= pb + 1e-6) return [[0, qb]];
var rb = ob.caixas.map(function (Ab) { return Ab.s; }).concat(ob.trechos.map(function (Ab) { return Ab.s1; })).sort(function (Ab, Bb) { return Ab - Bb; }), sb = [], tb = Math.ceil((qb - 1e-6) / pb), ub = 0, vb;
for (vb = tb; vb > 1; vb--) {
var wb = ub + (qb - ub) / vb, xb = qb - (vb - 1) * pb, yb = ub + pb, zb = null;
rb.forEach(function (Ab) { if (Ab >= xb - 1e-6 && Ab <= yb + 1e-6 && Math.abs(Ab - wb) <= pb * 0.1 && (zb == null || Math.abs(Ab - wb) < Math.abs(zb - wb))) zb = Ab; });
if (zb == null) { zb = Math.min(yb, Math.max(xb, wb)); ob.caixas.forEach(function (Ab) { if (Math.abs(Ab.s - zb) < 1.2) { var Bb = Ab.s - 1.2 >= xb ? Ab.s - 1.2 : Ab.s + 1.2; if (Bb >= xb && Bb <= yb) zb = Bb; } }); }
sb.push([ub, zb]); ub = zb;
}
sb.push([ub, qb]); return sb;
}
function ga(ob) {
var pb = ob.terreno, qb = pb - 0.9;
ob.trechos.forEach(function (rb) { qb = Math.min(qb, Math.min(rb.y0, rb.y1) - rb.r - 0.12); });
ob.caixas.forEach(function (rb) { qb = Math.min(qb, rb.fundo - (rb.brita || 0) - 0.14); });
return { top: pb, bot: qb, sobe: 0.25 };
}
function ha(ob) { return g(ob.materialNome); }
function ia(ob, pb, qb, rb, sb, tb, ub, vb, wb) {
var xb = ga(pb), yb = pb.terreno, zb = function (Tb) { return sb + (Tb - qb) * ub; }, Ab = function (Tb) { return tb + (yb - Tb) * ub; }, Bb = Ab(xb.bot), Cb = 0.25 * ub;
var Db = pb.trechos.filter(function (Tb) { return Tb.s1 >= qb - 1e-6 && Tb.s0 <= rb + 1e-6; }), Eb = pb.caixas.filter(function (Tb) { return Tb.s >= qb - 1e-6 && Tb.s <= rb + 1e-6; });
Eb.forEach(function (Tb) { Cb = Math.max(Cb, Math.max(Tb.largura, Tb.britaLado || 0) / 2 * ub + 7); });
var Fb = zb(qb) - Cb, Gb = zb(rb) + Cb; v(ob, w(Fb, tb, Gb - Fb, Bb - tb), p.solo, null, 0, true);
var Hb, Ib = Bb - tb; for (Hb = Fb; Hb < Gb + Ib; Hb += 3.2) { var Jb = Math.min(Hb, Gb), Kb = tb + Math.max(0, Hb - Gb), Lb = Math.max(Fb, Hb - Ib), Mb = Bb - Math.max(0, Fb - (Hb - Ib)); if (Jb > Lb + 0.3) u(ob, Jb, Kb, Lb, Mb, 0.09, p.soloTraco, null, true); }
var Nb = [];
Db.forEach(function (Tb) {
var Ub = Math.max(qb, Tb.s0), Vb = Math.min(rb, Tb.s1); if (Tb.s1 - Tb.s0 < 1e-6) return; if (Vb - Ub < 1e-6) return;
function Wb(_b) { return Tb.y0 + (Tb.y1 - Tb.y0) * (_b - Tb.s0) / (Tb.s1 - Tb.s0); }
var Xb = Wb(Ub), Yb = Wb(Vb), Zb = Tb.r + 0.05;
v(ob, [[zb(Ub), tb], [zb(Vb), tb], [zb(Vb), Ab(Yb + Zb)], [zb(Ub), Ab(Xb + Zb)]], p.reaterro, null, 0, true);
v(ob, [[zb(Ub), Ab(Xb + Zb)], [zb(Vb), Ab(Yb + Zb)], [zb(Vb), Ab(Yb - Zb)], [zb(Ub), Ab(Xb - Zb)]], p.areia, null, 0, true);
Nb.push({ t: Tb, s0: Ub, s1: Vb, ya: Xb, yb: Yb });
});
Eb.forEach(function (Tb) {
var Ub = Math.max(Tb.largura * ub, 6), Vb = Tb.familia ? Math.max((Tb.parede || 0) * ub, 0.8) : Math.max(0.07 * ub, 1.2), Wb = zb(Tb.s), Xb = Ab(Math.min(Tb.tampa, yb)), Yb = Ab(Tb.fundo);
if (Tb.brita) { var Zb = Math.max(Tb.britaLado * ub, Ub + 2 * Vb); v(ob, w(Wb - Zb / 2, Yb, Zb, Tb.brita * ub), "#cfcac0", p.concretoTraco, 0.18); }
v(ob, w(Wb - Ub / 2 - Vb, Xb, Ub + 2 * Vb, Yb - Xb + (Tb.familia ? 0 : Vb)), p.concreto, p.concretoTraco, 0.25);
v(ob, w(Wb - Ub / 2, Xb + 1.2, Ub, Yb - Xb - 1.2), "#ffffff", p.concretoTraco, 0.25);
v(ob, w(Wb - Ub / 2 - Vb, Xb - 0.4, Ub + 2 * Vb, 1.6), "#565b61", o, 0.18);
});
Nb.forEach(function (Tb) {
var Ub = Tb.t, Vb = Math.max(Ub.dn / 1000 * ub, 1.0) / 2, Wb = Ub.sit === "raso" ? l : p.duto;
var Xb = zb(Tb.s0), Yb = zb(Tb.s1), Zb = Ab(Tb.ya), _b = Ab(Tb.yb), $b = Yb - Xb, ac = _b - Zb, bc = Math.sqrt($b * $b + ac * ac) || 1, cc = -ac / bc * Vb, dc = $b / bc * Vb;
v(ob, [[Xb + cc, Zb + dc], [Yb + cc, _b + dc], [Yb - cc, _b - dc], [Xb - cc, Zb - dc]], Ub.sit === "raso" ? "#f6d5d5" : "#ffffff", Wb, 0.35);
var ec = Math.min(yb - 0.05, Math.max(yb - 0.20, Tb.ya + Ub.r + 0.10)), fc = Math.min(yb - 0.05, Math.max(yb - 0.20, Tb.yb + Ub.r + 0.10));
u(ob, Xb, Ab(ec), Yb, Ab(fc), 0.6, p.fita, "4 1.6");
Tb.yf = (ec + fc) / 2;
});
Db.forEach(function (Tb) {
if (Tb.s1 - Tb.s0 > 1e-6 || Tb.s0 < qb - 1e-6 || Tb.s0 > rb + 1e-6) return;
var Ub = zb(Tb.s0), Vb = Math.max(Tb.dn / 1000 * ub, 1.0) / 2, Wb = Math.min(Tb.y0, Tb.y1), Xb = Math.min(Math.max(Tb.y0, Tb.y1), yb + xb.sobe);
v(ob, w(Ub - Vb, Ab(Xb), 2 * Vb, Ab(Wb) - Ab(Xb)), "#ffffff", p.duto, 0.35);
u(ob, Ub - Vb - 1.2, Ab(Xb) + 1.2, Ub + Vb + 1.2, Ab(Xb) - 1.2, 0.25, o);
});
u(ob, Fb, tb, Gb, tb, 0.5, o);
pb.cruz.forEach(function (Tb) {
if (Tb.s < qb - 1e-6 || Tb.s > rb + 1e-6) return;
var Ub = zb(Tb.s), Vb = Ab(Tb.y), Wb = Math.max(Tb.r * ub, 1.1), Xb = [], Yb; for (Yb = 0; Yb < 20; Yb++) Xb.push([Ub + Wb * Math.cos(Yb * Math.PI / 10), Vb + Wb * Math.sin(Yb * Math.PI / 10)]);
v(ob, Xb, Tb.ok ? p.tuboCor : "#f6d5d5", Tb.ok ? p.tubo : l, 0.35);
});
Nb.forEach(function (Tb) {
if (Tb.t.prof == null || zb(Tb.s1) - zb(Tb.s0) < 14) return;
var Ub = Tb.t.sit === "raso" ? (Tb.yb > Tb.ya ? 1 - 7 / (zb(Tb.s1) - zb(Tb.s0)) : 7 / (zb(Tb.s1) - zb(Tb.s0))) : 0.3;
var Vb = Tb.s0 + (Tb.s1 - Tb.s0) * Ub, Wb = Tb.ya + (Tb.yb - Tb.ya) * Ub, Xb = yb - Wb - Tb.t.r;
E(ob, tb, Ab(Wb + Tb.t.r), zb(Vb), i(Xb) + (Tb.t.sit === "raso" ? " (mín. " + i(Tb.t.exig) + ")" : ""), null, Tb.t.sit === "raso" ? l : undefined);
});
[qb > 1e-6 ? Fb : null, rb < pb.comprimento_m - 1e-6 ? Gb : null].forEach(function (Tb) { if (Tb == null) return; var Ub = (tb + Bb) / 2; u(ob, Tb, tb - 3, Tb, Ub - 2, 0.25); u(ob, Tb, Ub - 2, Tb - 1.6, Ub - 0.6, 0.25); u(ob, Tb - 1.6, Ub - 0.6, Tb + 1.6, Ub + 0.6, 0.25); u(ob, Tb + 1.6, Ub + 0.6, Tb, Ub + 2, 0.25); u(ob, Tb, Ub + 2, Tb, Bb + 3, 0.25); });
var Ob = [qb, rb].concat(Eb.map(function (Tb) { return Tb.s; }), Db.map(function (Tb) { return Tb.s0; }), Db.map(function (Tb) { return Tb.s1; })).filter(function (Tb) { return Tb >= qb - 1e-6 && Tb <= rb + 1e-6; }).sort(function (Tb, Ub) { return Tb - Ub; }), Pb = [];
Ob.forEach(function (Tb) { if (!Pb.length || Tb - Pb[Pb.length - 1] > 0.15) Pb.push(Tb); });
var Qb = Bb + 6, Rb; for (Rb = 0; Rb + 1 < Pb.length; Rb++) D(ob, zb(Pb[Rb]), zb(Pb[Rb + 1]), Qb, i(Pb[Rb + 1] - Pb[Rb]), Bb);
x(ob, Fb - 1.5, tb + s * 0.35, i(yb), s, { al: "D" }); x(ob, Fb - 1.5, tb - 3.2, "solo", s, { al: "D", cor: n });
Pb.forEach(function (Tb) {
var Ub = null; Nb.forEach(function (Vb) { if (Ub == null && Tb >= Vb.s0 - 1e-6 && Tb <= Vb.s1 + 1e-6) Ub = Vb.ya + (Vb.yb - Vb.ya) * (Vb.s1 - Vb.s0 > 0 ? (Tb - Vb.s0) / (Vb.s1 - Vb.s0) : 0); });
if (Ub != null) x(ob, zb(Tb), Qb + 4.6, "eixo " + i(Ub), s, { al: Tb <= qb + 1e-6 ? "E" : Tb >= rb - 1e-6 ? "D" : "C", cor: n });
});
var Sb = [];
Eb.forEach(function (Tb) { if (!F(ob, vb, zb(Tb.s), Ab(Math.min(Tb.tampa, yb)) - 0.8, [Tb.nome, "prof. " + i(Tb.tampa - Tb.fundo) + " m"], { rMin: 4, angs: [-90, -70, -110, -50, -130] })) Sb.push(Tb.nome); });
Nb.forEach(function (Tb) {
var Ub = Tb.t, Vb = Tb.s0 + (Tb.s1 - Tb.s0) * 0.62, Wb = Tb.ya + (Tb.yb - Tb.ya) * 0.62;
var Xb = [Ub.nome + "  DN " + Ub.dn + " " + ha(Ub)];
var Yb = f(Ub.circTxt); if (Yb.length) { z(Yb.join("; "), s, Math.max(46, zb(Tb.s1) - zb(Tb.s0) - 4)).slice(0, 3).forEach(function (Zb) { Xb.push(Zb); }); } else Xb.push("sem circuito no modelo");
if (!F(ob, vb, zb(Vb), Ab(Wb) - 0.6, Xb, { rMin: (yb - Wb) * ub + 4, angs: [-90, -80, -100, -65, -115, -45, -135] })) Sb.push(Ub.nome);
});
Db.forEach(function (Tb) { if (Tb.s1 - Tb.s0 > 1e-6 || Tb.s0 < qb - 1e-6 || Tb.s0 > rb + 1e-6) return; var Ub = Math.min(Math.max(Tb.y0, Tb.y1), yb + xb.sobe); F(ob, vb, zb(Tb.s0), Ab(Ub), [Tb.s0 <= 0.01 ? "sobe (origem)" : "sobe"], { rMin: 3, angs: [-90, -30, -150, 0, 180, -60, -120] }); });
pb.cruz.forEach(function (Tb) {
if (Tb.s < qb - 1e-6 || Tb.s > rb + 1e-6) return;
var Ub = Tb.nome + (Tb.dn && Tb.dn !== "-" ? " DN " + Tb.dn : "") + ": " + i(Tb.dist) + " m" + (Tb.ok ? "" : " (mín. 0,20)");
if (!F(ob, vb, zb(Tb.s), Ab(Tb.y) + Math.max(Tb.r * ub, 1.1), [Ub], { rMin: 3, angs: [90, 60, 120, 30, 150, 0, 180], cor: Tb.ok ? undefined : l, rMax: 40 })) Sb.push(Ub);
});
if (Nb.length) F(ob, vb, zb(Nb[0].s0 + (Nb[0].s1 - Nb[0].s0) * 0.85), Ab(Nb[0].yf), ["fita de advertência"], { rMin: 4, angs: [-90, -60, -120, -30, -150] });
if (Sb.length) wb.push("Perfil " + pb.nome + ": sem lugar no desenho para " + Sb.join(", ") + " (os dados estão nos quadros).");
return Qb + 7;
}
function ja(ob, pb, qb, rb, sb, tb) {
var ub = pb.vertices.map(function (Pb) { return Pb.x; }), vb = pb.vertices.map(function (Pb) { return Pb.z; });
var wb = Math.min.apply(null, ub) - 0.6, xb = Math.max.apply(null, ub) + 0.6, yb = Math.min.apply(null, vb) - 0.6, zb = Math.max.apply(null, vb) + 0.6;
var Ab = f(qb._A && qb._A.leitura && qb._A.leitura.paredes);
var Bb = null; Ab.forEach(function (Pb) { f(Pb.pts).forEach(function (Qb) { if (!Bb) Bb = [Qb[0], Qb[1], Qb[0], Qb[1]]; Bb[0] = Math.min(Bb[0], Qb[0]); Bb[1] = Math.min(Bb[1], Qb[1]); Bb[2] = Math.max(Bb[2], Qb[0]); Bb[3] = Math.max(Bb[3], Qb[1]); }); });
if (Bb && Bb[0] < xb + 6 && Bb[2] > wb - 6 && Bb[1] < zb + 6 && Bb[3] > yb - 6) { wb = Math.min(wb, Bb[0] - 0.5); yb = Math.min(yb, Bb[1] - 0.5); xb = Math.max(xb, Bb[2] + 0.5); zb = Math.max(zb, Bb[3] + 0.5); }
var Cb = sb[2] - sb[0], Db = sb[3] - sb[1] - 14, Eb = V(r, xb - wb, zb - yb, Cb - 4, Db);
if (!Eb) { tb.push("Planta do caminho " + pb.nome + ": não coube."); return; }
var Fb = 1000 / Eb, Gb = sb[0] + (Cb - (xb - wb) * Fb) / 2 - wb * Fb, Hb = sb[1] + 14 + (Db - (zb - yb) * Fb) / 2 - yb * Fb, Ib = function (Pb) { return Gb + Pb * Fb; }, Jb = function (Pb) { return Hb + Pb * Fb; };
B(ob, sb[0], sb[1], "PLANTA DO CAMINHO - " + pb.nome, "1 : " + Eb);
var Kb = [sb[0], sb[1] + 13, sb[2], sb[3]];
Ab.forEach(function (Pb) { v(ob, f(Pb.pts).map(function (Qb) { return [Ib(Qb[0]), Jb(Qb[1])]; }), p.parede, "#6d7278", 0.18); });
f(rb && rb.instalacoes && rb.instalacoes.trechos).forEach(function (Pb) {
if (!Pb || Pb.sistema === "eletrica" || !Pb.p1 || !Pb.p2) return; if (Math.max(Pb.p1.x, Pb.p2.x) < wb || Math.min(Pb.p1.x, Pb.p2.x) > xb || Math.max(Pb.p1.z, Pb.p2.z) < yb || Math.min(Pb.p1.z, Pb.p2.z) > zb) return;
if (!pb.cruz.some(function (Qb) { return Qb.id === Pb.id; })) return;
u(ob, Ib(Pb.p1.x), Jb(Pb.p1.z), Ib(Pb.p2.x), Jb(Pb.p2.z), Math.max(0.35, (+Pb.dn || 25) / 1000 * Fb), p.tubo, "3 1.2");
});
var Lb; for (Lb = 1; Lb < pb.vertices.length; Lb++) { var Mb = pb.vertices[Lb - 1], Nb = pb.vertices[Lb]; u(ob, Ib(Mb.x), Jb(Mb.z), Ib(Nb.x), Jb(Nb.z), 0.8, p.duto); }
pb.caixas.forEach(function (Pb) { var Qb = Math.max(Pb.largura * Fb, 3); v(ob, w(Ib(Pb.x) - Qb / 2, Jb(Pb.z) - Qb / 2, Qb, Qb), "#ffffff", o, 0.35); });
var Ob = k(rb && rb.familias).filter(function (Pb) { return Pb && /quadro/i.test(g(Pb.famId)) && h(Pb.x) && Pb.x >= wb && Pb.x <= xb && Pb.z >= yb && Pb.z <= zb; });
Ob.forEach(function (Pb) { v(ob, w(Ib(Pb.x) - 2.5, Jb(Pb.z) - 1.2, 5, 2.4), o, o, 0.25); });
pb.caixas.forEach(function (Pb) { F(ob, Kb, Ib(Pb.x), Jb(Pb.z), [Pb.nome], { rMin: 3.5 }); });
Ob.forEach(function (Pb) { F(ob, Kb, Ib(Pb.x), Jb(Pb.z), ["quadro"], { rMin: 3.5 }); });
pb.trechos.forEach(function (Pb) { if (Pb.s1 - Pb.s0 < 1e-6) return; var Qb = (Ib(Pb.x0) + Ib(Pb.x1)) / 2, Rb = (Jb(Pb.z0) + Jb(Pb.z1)) / 2; F(ob, Kb, Qb, Rb, [Pb.nome + "  DN " + Pb.dn + "  " + i(Pb.comp_m) + " m"], { rMin: 3 }); });
pb.cruz.forEach(function (Pb) { var Qb = f(rb.instalacoes.trechos).filter(function (Wb) { return Wb.id === Pb.id; })[0]; if (!Qb) return; var Rb = 0, Sb = Pb.s; for (Rb = 1; Rb < pb.vertices.length; Rb++) if (pb.vertices[Rb].s >= Sb - 1e-6) break; var Tb = pb.vertices[Rb - 1], Ub = pb.vertices[Math.min(Rb, pb.vertices.length - 1)], Vb = Ub.s > Tb.s ? (Sb - Tb.s) / (Ub.s - Tb.s) : 0; F(ob, Kb, Ib(Tb.x + (Ub.x - Tb.x) * Vb), Jb(Tb.z + (Ub.z - Tb.z) * Vb), [Pb.nome + (Pb.dn && Pb.dn !== "-" ? " DN " + Pb.dn : "")], { rMin: 3, cor: Pb.ok ? undefined : l }); });
}
function ka(ob, pb) { ob.trechos.slice().sort(function (qb, rb) { return String(rb.id).length - String(qb.id).length; }).forEach(function (qb) { pb = pb.split("Eletroduto " + qb.id + " ").join("Trecho " + qb.nome + " "); }); return pb; }
function la(ob, pb, qb, rb, sb, tb, ub) {
if (pb.caixas.length) rb = G(ob, qb, rb, sb, "CAIXAS DE PASSAGEM", ["CAIXA", "DIST. (m)", "TAMPA (m)", "PROF. (m)", "FUNDO (m)"], pb.caixas.map(function (Ab) { return [Ab.nome, i(Ab.s), i(Ab.tampa), i(Ab.tampa - Ab.fundo), i(Ab.fundo)]; })) + 4;
var vb = pb.trechos.filter(function (Ab) { return Ab.s1 - Ab.s0 > 1e-6; });
rb = G(ob, qb, rb, sb, "TRECHOS DO ELETRODUTO", ["TRECHO", "DN", "ELETRODUTO", "L (m)", "PROF. (m)", "MÍN. (m)"], vb.map(function (Ab) { return [Ab.nome, Ab.dn, Ab.materialNome, i(Ab.comp_m), Ab.prof == null ? "-" : i(Ab.prof), i(Ab.exig)]; }), function (Ab) { return vb[Ab].sit === "raso"; }) + 4;
var wb = f(pb.circuitos);
if (wb.length) rb = G(ob, qb, rb, sb, "CIRCUITOS NA LINHA", ["CIRC.", "DESCRIÇÃO", "SEÇÃO (mm²)", "CONDUTORES"], wb.map(function (Ab) { return [Ab.id, Ab.nome, Ab.secao == null ? "-" : String(Ab.secao).replace(".", ",") + (Ab.alim && Ab.pe != null && Ab.pe !== Ab.secao ? " (PE " + String(Ab.pe).replace(".", ",") + ")" : ""), Ab.trechos.join(", ")]; })) + 4;
else { x(ob, qb, rb + s * 1.25, "CIRCUITOS NA LINHA", s * 1.15, { peso: 0.2 }); rb = A(ob, qb, rb + s * 1.9, sb, "Nenhum circuito do modelo passa por este eletroduto (conferir a alimentação).", s) + 4; }
var xb = f(pb.violacoes);
if (xb.length) {
x(ob, qb, rb + s * 1.25, "NÃO ATENDE (" + xb.length + ")", s * 1.15, { peso: 0.2, cor: l }); rb += s * 2;
var yb; for (yb = 0; yb < xb.length; yb++) { var zb = (yb + 1) + ". " + ka(pb, xb[yb].texto) + " - " + xb[yb].norma + "."; if (rb + z(zb, s, sb).length * s * 1.45 > tb - 4) { x(ob, qb, rb + s, "... e mais " + (xb.length - yb) + " item(ns): ver os avisos.", s, { cor: l }); rb += 4; break; } rb = A(ob, qb, rb, sb, zb, s, { cor: l }) + 1; }
}
if (rb > tb) ub.push("Perfil " + pb.nome + ": os quadros passaram da área.");
return rb;
}
function ma(ob, pb, qb, rb, sb, tb) {
var ub = ob.D, vb = Math.min(230, qb.w * 0.34), wb = ga(pb);
var xb = null, yb = null, zb = 0, Ab;
for (Ab = 0; Ab < q.length && !xb; Ab++) { var Bb = 1000 / q[Ab], Cb = (qb.w - 16) / Bb - 0.5, Db = fa(pb, Cb), Eb = (wb.top - wb.bot) * Bb + 34 + 22; if (Db.length <= 3 && Db.length * Eb <= qb.h * 0.6) { xb = q[Ab]; yb = Db; zb = Eb; } }
if (!xb) { tb.push("Perfil " + pb.nome + ": caminho comprido demais para uma folha."); return false; }
var Fb = 1000 / xb, Gb = yb.length * zb + 12, Hb = qb.y + qb.h - Gb;
ja(ub, pb, rb, sb, [qb.x + 3, qb.y + 3, qb.x + qb.w - vb - 8, Hb - 4], tb);
u(ub, qb.x + qb.w - vb - 4, qb.y, qb.x + qb.w - vb - 4, Hb - 2, 0.13, "#9aa0a6");
la(ub, pb, qb.x + qb.w - vb, qb.y + 3, vb - 3, Hb - 4, tb);
u(ub, qb.x, Hb - 2, qb.x + qb.w, Hb - 2, 0.13, "#9aa0a6");
B(ub, qb.x + 3, Hb, "PERFIL LONGITUDINAL" + (pb.proposta ? " - PROPOSTA" : "") + " - " + pb.nome, "1 : " + xb + " (horizontal e vertical)");
yb.forEach(function (Ib, Jb) {
var Kb = (Ib[1] - Ib[0] + 0.5) * Fb, Lb = qb.x + 9 + (qb.w - 9 - Kb) / 2 + 0.25 * Fb, Mb = Hb + 12 + Jb * zb + 34;
ia(ub, pb, Ib[0], Ib[1], Lb, Mb, Fb, [qb.x + 2, Mb - 36, qb.x + qb.w - 2, Mb + (wb.top - wb.bot) * Fb + 20], tb);
});
ob.escala = "1:" + xb; return true;
}
function na(ob) {
var pb = []; ob.forEach(function (rb) { rb.trechos.forEach(function (sb) { if (sb.s1 - sb.s0 > 1e-6) pb.push(sb); }); });
var qb = pb.length ? [pb[0]] : [];
pb.forEach(function (rb) {
var sb = [rb], tb = (rb.x0 + rb.x1) / 2, ub = (rb.z0 + rb.z1) / 2, vb = rb.x1 - rb.x0, wb = rb.z1 - rb.z0, xb = Math.sqrt(vb * vb + wb * wb) || 1;
pb.forEach(function (yb) { if (yb === rb || yb.id === rb.id) return; var zb = yb.x1 - yb.x0, Ab = yb.z1 - yb.z0, Bb = Math.sqrt(zb * zb + Ab * Ab) || 1; if (Math.abs((vb * zb + wb * Ab) / xb / Bb) < 0.98) return; var Cb = Math.max(0, Math.min(1, ((tb - yb.x0) * zb + (ub - yb.z0) * Ab) / (Bb * Bb))); if (Math.sqrt(Math.pow(tb - yb.x0 - zb * Cb, 2) + Math.pow(ub - yb.z0 - Ab * Cb, 2)) <= 0.4) sb.push(yb); });
if (sb.length > qb.length) qb = sb;
});
return qb.slice(0, 4);
}
function oa(ob, pb, qb, rb, sb, tb, ub) {
var vb = ub || 7; function wb() { vb = (vb * 9301 + 49297) % 233280; return vb / 233280; }
var xb = { areia: ["#efd995", 4.2], reaterro: ["#dcc7a0", 11], solo: ["#c2a882", 16] }[tb], yb = Math.min(2600, Math.round(rb * sb / xb[1])), zb, Ab, Bb, Cb, Db, Eb, Fb;
if (rb <= 0 || sb <= 0) return;
v(ob, w(pb, qb, rb, sb), xb[0], null, 0, true);
for (zb = 0; zb < yb; zb++) {
Bb = pb + 1.6 + wb() * Math.max(0, rb - 3.2); Cb = qb + 1.6 + wb() * Math.max(0, sb - 3.2);
if (tb === "areia") { ob.ponto(Bb, Cb, 0.16 + wb() * 0.26, wb() < 0.45 ? "#ad872f" : wb() < 0.6 ? "#cfae52" : "#fff1bf"); continue; }
if (wb() < (tb === "solo" ? 0.2 : 0.55)) {
Eb = (tb === "solo" ? 0.8 : 0.45) + wb() * (tb === "solo" ? 0.7 : 0.75); Fb = [];
for (Ab = 0; Ab < 5; Ab++) { Db = Ab * 1.2566 + wb() * 0.7; Fb.push([Bb + Eb * (0.6 + wb() * 0.5) * Math.cos(Db), Cb + Eb * (0.45 + wb() * 0.4) * Math.sin(Db)]); }
v(ob, Fb, tb === "solo" ? (wb() < 0.5 ? "#96805f" : "#a89272") : (wb() < 0.5 ? "#b79b70" : "#c7ae85"), null, 0, true);
} else if (tb === "solo") { u(ob, Bb - 1.1, Cb + 1.1, Bb + 1.1, Cb - 1.1, 0.13, "#7d6345", null, true); }
else ob.ponto(Bb, Cb, 0.14 + wb() * 0.18, "#8f744c");
}
}
var pa = { F: "#c62828", N: "#4fa3e0", PE: "#2e9e45", R: "#2a2a2a" };
function qa(ob, pb, qb, rb, sb, tb) {
function ub(Db, Eb, Fb) { var Gb = [], Hb; for (Hb = 0; Hb < 32; Hb++) Gb.push([Db + Fb * Math.cos(Hb * Math.PI / 16), Eb + Fb * Math.sin(Hb * Math.PI / 16)]); return Gb; }
v(ob, ub(pb, qb, rb), "#3a3d41", o, 0.25); v(ob, ub(pb, qb, rb * 0.8), "#f7f7f5", "#55595e", 0.18);
var vb = b("EleTabelas", "./eletabelas.js"), wb = (vb && vb.DIAMETRO_CABO && vb.DIAMETRO_CABO.mm) || {}, xb = [], yb = rb * 0.8 - 0.15, zb = 1, Ab = null;
f(sb).forEach(function (Db) { for (var Eb = 0; Eb < Db.n; Eb++) xb.push({ fn: Db.fn, d: (wb[Db.s] || wb[2.5] || 3.4) / 1000 * tb }); });
xb.sort(function (Db, Eb) { return Eb.d - Db.d; });
while (xb.length && !Ab && zb > 0.2) {
var Bb = [], Cb = xb.every(function (Db) {
var Eb = Db.d * zb / 2, Fb = yb - Eb, Gb = null, Hb = Math.max(0.12, yb / 24), Ib, Jb;
for (Jb = Fb; Jb >= -Fb && !Gb; Jb -= Hb) for (Ib = 0; Ib <= Fb; Ib += Hb) {
var Kb = [Ib, -Ib].filter(function (Lb) { return Lb * Lb + Jb * Jb <= Fb * Fb && Bb.every(function (Mb) { return Math.hypot(Mb.x - Lb, Mb.y - Jb) >= Mb.r + Eb - 0.02; }); });
if (Kb.length) { Gb = { x: Kb[0], y: Jb, r: Eb, fn: Db.fn }; break; }
}
if (Gb) Bb.push(Gb); return !!Gb;
});
if (Cb) Ab = Bb; else zb *= 0.9;
}
f(Ab).forEach(function (Db) { v(ob, ub(pb + Db.x, qb + Db.y, Db.r), pa[Db.fn] || "#2a2a2a", o, 0.13, true); ob.ponto(pb + Db.x, qb + Db.y, Db.r * 0.45, "#c77a3a"); });
}
function ra(ob) { return f(ob.circ).reduce(function (pb, qb) { return pb.concat(f(qb.conds)); }, []); }
function sa(ob) {
return f(ob.conds).filter(function (pb) { return pb.n; }).map(function (pb) { var qb = { F: pb.n > 1 ? pb.n + " fases" : "fase", N: "neutro", PE: "terra", R: "retorno" }[pb.fn]; return qb + (pb.s != null ? " " + String(pb.s).replace(".", ",") + " mm²" : ""); }).join(", ");
}
function ta(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = 1000 / ub, xb = Math.max.apply(null, rb.map(function (Sb) { return Sb.r; })), yb = 0.05, zb = va(rb);
var Ab = vb.xl, Bb = Ab + zb * wb, Cb = (Ab + Bb) / 2, Db = qb + 26, Eb = function (Sb) { return Db + Sb * wb; };
var Fb = sb + 2 * xb + yb, Gb = 13, Hb;
x(ob, pb, qb + t, tb, t, { peso: 0.2 }); u(ob, pb, qb + t + 1.4, pb + y(tb, t), qb + t + 1.4, 0.45); x(ob, pb, qb + t + 5.4, "CORTE 1 : " + i(ub, ub % 1 ? 1 : 0), s, { cor: n });
oa(ob, Ab - Gb, Db, Gb, Eb(Fb) - Db, "solo", 11); oa(ob, Bb, Db, Gb, Eb(Fb) - Db, "solo", 23); oa(ob, Ab - Gb, Eb(Fb), Bb - Ab + 2 * Gb, 11, "solo", 37);
var Ib = sb - 0.03;
oa(ob, Ab, Db, Bb - Ab, Eb(Ib) - Db, "reaterro", 41);
oa(ob, Ab, Eb(Ib), Bb - Ab, Eb(Fb) - Eb(Ib), "areia", 53);
var Jb; for (Jb = Ib - 0.2; Jb > 0.05; Jb -= 0.2) u(ob, Ab, Eb(Jb), Bb, Eb(Jb), 0.18, "#9c8462", "2.4 1.4", true);
u(ob, Ab, Eb(Ib), Bb, Eb(Ib), 0.18, "#ad872f", null, true);
u(ob, Ab - Gb, Db, Ab, Db, 0.6); u(ob, Bb, Db, Bb + Gb, Db, 0.6); u(ob, Ab, Db, Bb, Db, 0.25, o, "3 1.2"); u(ob, Ab, Db, Ab, Eb(Fb), 0.4); u(ob, Bb, Db, Bb, Eb(Fb), 0.4); u(ob, Ab, Eb(Fb), Bb, Eb(Fb), 0.4);
var Kb = rb.reduce(function (Sb, Tb) { return Sb + 2 * Tb.r; }, 0) + 0.03 * (rb.length - 1), Lb = -Kb / 2;
rb.forEach(function (Sb) { qa(ob, Cb + (Lb + Sb.r) * wb, Eb(sb + Sb.r), Math.max(Sb.r * wb, 2), ra(Sb), wb); Lb += 2 * Sb.r + 0.03; });
u(ob, Ab, Eb(sb + 2 * xb), Bb, Eb(sb + 2 * xb), 0.18, "#ad872f", "1.6 1", true);
var Mb = Math.min(0.20, sb - 0.10), Nb = Math.min(0.15, zb - 0.02) * wb;
v(ob, w(Cb - Nb / 2, Eb(Mb) - 0.8, Nb, 1.6), "#f5c800", o, 0.18);
E(ob, Db, Eb(sb), Ab - Gb - 13, i(sb) + " mín.", Ab - Gb);
E(ob, Db, Eb(Mb), Ab - Gb - 4, i(Mb), Ab - Gb);
E(ob, Eb(Mb), Eb(sb), Ab - Gb - 4, i(sb - Mb), null);
E(ob, Eb(Ib), Eb(sb), Ab - 4, "0,03", null);
E(ob, Eb(sb + 2 * xb), Eb(Fb), Ab - 4, i(yb), null);
D(ob, Ab, Bb, Eb(Fb) + 18, "largura " + i(zb) + " (critério RA)", Eb(Fb) + 11);
if (!vb.chamadas) return Eb(Fb) + 22;
var Ob = [
{ y: Eb(Mb / 2), x: Bb - 6, t: "Reaterro sem pedras nem entulho, em camadas de no máximo 0,20 m, compactadas (KanaLex 4.4). Recompor o piso." },
{ y: Eb(Mb), x: Cb + Nb / 2 - 1, t: "Fita de advertência plástica amarela, CUIDADO - CABO ELÉTRICO em vermelho, 100 a 150 mm de largura (CEMIG ND-5.1 Des. 49; KanaLex 3.16). Mínimo 0,10 m acima da linha." },
{ y: (Eb(Mb) + Eb(Ib)) / 2, x: Bb - 6, t: "Reaterro compactado" },
{ y: Eb(Ib) + 2.5, x: Bb - 6, t: "Areia ou terra limpa compactada à mão em volta do eletroduto, recobrimento mínimo 0,03 m (KanaLex 4.2 e 4.4)." },
{ y: Eb(sb + xb), x: Cb + Kb / 2 * wb - 1, t: ua(rb) },
{ y: Eb(Fb - yb / 3), x: Bb - 6, t: "Fundo plano, sem pedras. Berço de areia de " + i(yb) + " m sob o eletroduto (critério RA)." }
];
var Pb = Bb + Gb + 9, Qb = vb.chamadas, Rb = Db - 4;
Ob.forEach(function (Sb) {
var Tb = z(Sb.t, s, Qb), Ub = Tb.length * s * 1.45, Vb = Math.max(Rb, Sb.y - Ub / 2);
u(ob, Sb.x, Sb.y, Pb - 6, Vb + s * 0.7, 0.13); u(ob, Pb - 6, Vb + s * 0.7, Pb - 1, Vb + s * 0.7, 0.13); ob.ponto(Sb.x, Sb.y, 0.55, o);
Tb.forEach(function (Wb, Xb) { x(ob, Pb, Vb + s + Xb * s * 1.45, Wb, s); });
Rb = Vb + Ub + 3;
});
return Math.max(Rb, Eb(Fb) + 22);
}
function ua(ob) {
var pb = function (rb) { return rb.filter(function (sb, tb, ub) { return sb && ub.indexOf(sb) === tb; }); };
var qb = null; ob.forEach(function (rb) { f(rb.circ).forEach(function (sb) { if (sb.alim) qb = sb; }); });
return ob.length + (ob.length > 1 ? " eletrodutos " : " eletroduto ") + pb(ob.map(function (rb) { return "DN " + rb.dn; })).join(" e ") + " (" + pb(ob.map(function (rb) { return rb.materialNome; })).join(" e ") + ")" +
(qb ? ". Alimentador do QGBT: " + sa(qb) : "") + ". Só cabo unipolar ou multipolar (NBR 5410 6.2.11.6.1).";
}
function va(ob) { return Math.max(0.40, ob.reduce(function (pb, qb) { return pb + 2 * qb.r + 0.06; }, 0.1)); }
var wa = [
"Locar o caminho na obra e escavar a vala até a profundidade do perfil; fundo plano, sem pedras nem entulho (NBR 5410 6.2.11.6.2).",
"Havendo água no fundo, lançar brita recoberta com areia para drenar (KanaLex 4.1). Lançar o berço e compactar.",
"Executar as caixas de passagem com tampa e fundo que drene; o eletroduto desce levemente para as caixas (a CEMIG ND-5.1 5.1.5.1.9 pede 0,5 % no ramal dela).",
"Assentar o eletroduto, deixar o fio-guia, ligar às caixas e vedar as entradas. Manter 0,20 m de outras linhas elétricas e de tubulações (NBR 5410 6.2.11.6.4 e 6.2.11.6.5).",
"Envolver o eletroduto com areia ou terra limpa compactada à mão (KanaLex 4.2 e 4.4).",
"Reaterrar em camadas de até 0,20 m, compactando, e colocar a fita de advertência a cerca de 0,20 m do solo, em toda a extensão (NBR 5410 6.2.11.6.6; KanaLex 4.4).",
"Terminar o reaterro e recompor o piso; na via ou passeio, o acabamento tem pelo menos 0,20 m (CEMIG ND-5.1 5.1.5.1.12).",
"Puxar os cabos unipolares ou multipolares depois das caixas prontas; emenda só dentro de caixa (NBR 5410 6.2.11.1.9)."
];
function xa(ob, pb, qb) {
if (!ob || ob.familia) return ob; if (typeof qb !== "function") return null;
var rb = Number(ob.largura) || 0.3, sb = rb <= 0.35 ? "con30" : rb <= 0.5 ? "con40" : rb <= 0.7 ? "con60" : rb <= 0.9 ? "con80" : "con100";
var tb = ya(ob, pb), ub = { Entrada_DN: tb.length ? tb[0].t.dn : 50, Altura_montagem: 0, Boca_frente: false, Boca_fundos: false,
Boca_direita: !tb.length || tb.some(function (Ab) { return Ab.lado > 0; }), Boca_esquerda: !tb.length || tb.some(function (Ab) { return Ab.lado < 0; }) };
function vb(Ab) { try { var Bb = qb("ele-caixa-enterrada", sb, Ab); return Bb && f(Bb.solidos).length && Bb.valores ? Bb : null; } catch (Cb) { return null; } }
var wb = vb(ub); if (!wb) return null;
if (tb.length) { ub.Eixo_bocas = Math.max(0.06, Math.min(+wb.valores.Altura - 0.04, tb[0].y - (ob.tampa - (+wb.valores.Tampa) - (+wb.valores.Altura)))); wb = vb(ub) || wb; }
var xb = wb.valores, yb = {}, zb; for (zb in ob) yb[zb] = ob[zb];
yb.familia = { famId: "ele-caixa-enterrada", tipoId: sb, inst: ub }; yb.aval = wb; yb.fundo = ob.tampa - (+xb.Tampa) - (+xb.Altura); yb.largura = Number(xb.Largura) || rb;
yb.parede = Number(xb.Parede); yb.tampaEsp = Number(xb.Tampa); yb.brita = Number(xb.Brita); yb.britaLado = Number(xb.Lado_brita); yb.eixo = Number(xb.Profundidade_eixo);
yb.externa = Number(xb.Largura_externa) || yb.largura + 2 * (+xb.Parede); yb.bocas = { direita: ub.Boca_direita, esquerda: ub.Boca_esquerda, frente: false, fundos: false }; yb.derivada = true;
return yb;
}
function ya(ob, pb) {
var qb = []; f(pb && pb.trechos).forEach(function (rb) { if (rb.s1 - rb.s0 < 1e-6) return; if (Math.abs(rb.s1 - ob.s) < 0.3) qb.push({ y: rb.y1, t: rb, lado: -1 }); else if (Math.abs(rb.s0 - ob.s) < 0.3) qb.push({ y: rb.y0, t: rb, lado: 1 }); });
return qb;
}
function za(ob, pb, qb, rb, sb, tb, ub) {
var vb = null, wb = null; tb.forEach(function (yb) { yb.caixas.forEach(function (zb) { if (!vb && zb.solo) { vb = zb; wb = yb; } }); });
tb.forEach(function (yb) { if (!vb && yb.caixas.length) { vb = yb.caixas[0]; wb = yb; } });
x(ob, pb, qb + 3.6, "Caixa de Passagem", 3.5, { peso: 0.7 }); u(ob, pb, qb + 5.4, pb + rb, qb + 5.4, 0.35, o);
var xb = xa(vb, wb, ub);
if (xb) { Aa(ob, pb, qb, rb, sb, xb, wb, ub); return; }
if (!vb) { A(ob, pb, qb + t + 6, rb, "Não há caixa enterrada no modelo nesta linha.", s); return; }
A(ob, pb, qb + t + 6, rb, "O motor do desenho da peça não carregou: gere as pranchas de novo.", s);
}
function Aa(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = d(), xb = tb.aval, yb = Number(xb.valores.Altura_montagem) || 0;
if (!wb || !wb.vista) { A(ob, pb, qb + t + 6, rb, "O motor do desenho da peça não carregou: gere as pranchas de novo.", s); return; }
var zb = rb >= 200 ? Math.round(rb * 0.56) : rb, Ab = O(xb).map(function (_b) { return wb.move(_b, 0, -yb, 0); }), Bb = tb.bocas.direita || tb.bocas.esquerda ? "z" : "x", Cb = wb.janelaDe(Ab, { eixo: Bb }, 0.002);
var Db = -Cb.v0, Eb = Math.max(Cb.u1 - Cb.u0, tb.britaLado || 0), Fb = Math.max(Eb / 2, (tb.externa || tb.largura) / 2) + 0.05, Gb = [5, 7.5, 10, 12.5, 15, 20, 25, 30, 40], Hb = 0;
while (Hb < Gb.length - 1 && (Db * 1000 / Gb[Hb] > sb - 48 || 2 * Fb * 1000 / Gb[Hb] + 34 > zb)) Hb++;
var Ib = Gb[Hb], Jb = 1000 / Ib, Kb = pb + zb / 2, Lb = qb + 30 + Math.max(0, (sb - 48 - Db * Jb) / 2);
function Mb(_b) { return Kb + _b * Jb; }
function Nb(_b) { return Lb - _b * Jb; }
var Ob = tb.fundo - tb.tampa, Pb = Ob - (tb.brita || 0);
x(ob, pb, qb + 10.4, (tb.derivada ? "Caixa de passagem elétrica" : tb.nome || tb.nomePeca) + ", corte 1 : " + i(Ib, Ib % 1 ? 1 : 0), 2.4, { cor: n });
v(ob, w(Mb(-Fb), Lb, 2 * Fb * Jb, (-Pb + 0.05) * Jb), p.solo, null, 0, true);
v(ob, w(Mb(-tb.largura / 2), Nb(-tb.tampaEsp), tb.largura * Jb, (-tb.tampaEsp - Ob) * Jb), "#ffffff", null, 0, true);
var Qb = wb.vista(Ab, { eixo: Bb, k: Jb, px: 8, janela: Cb, corte: 0 });
wb.desenhar(ob, Qb, Mb(Cb.u0), Nb(Cb.v1), { camada: "ELE-SIMBOLO" });
u(ob, Mb(-Fb - 0.03), Lb, Mb(-tb.externa / 2), Lb, 0.5); u(ob, Mb(tb.externa / 2), Lb, Mb(Fb + 0.03), Lb, 0.5);
var Rb = null; ya(tb, ub).forEach(function (_b) { if (Rb == null) Rb = _b.t.dn; });
v(ob, w(Mb(-tb.largura / 2), Nb(-tb.tampaEsp), tb.largura * Jb, (-tb.tampaEsp - Ob) * Jb), "#e9e7e3", null, 0, true);
var Sb = Math.max((Rb || Number(tb.familia.inst.Entrada_DN) || 50) / 1000 * Jb, 2), Tb = Nb(-tb.eixo), Ub = Bb === "z" ? [tb.bocas.direita ? 1 : 0, tb.bocas.esquerda ? -1 : 0] : [tb.bocas.frente ? 1 : 0, tb.bocas.fundos ? -1 : 0];
Ub.forEach(function (_b) { if (!_b) return; var $b = Mb(_b * (tb.largura / 2 - 0.035)), ac = Mb(_b * Fb); v(ob, w(Math.min($b, ac), Tb - Sb / 2, Math.abs(ac - $b), Sb), "#e2873b", "#96541c", 0.25); });
var Vb = Mb(Fb) + 4, Wb = Mb(-Fb) - 4;
E(ob, Lb, Nb(-tb.tampaEsp), Vb, i(tb.tampaEsp), Mb(tb.externa / 2));
E(ob, Nb(-tb.tampaEsp), Nb(Ob), Vb, i(-tb.tampaEsp - Ob), Mb(tb.externa / 2));
if (tb.brita) E(ob, Nb(Ob), Nb(Pb), Vb, i(tb.brita), Mb(tb.britaLado / 2));
E(ob, Lb, Tb, Wb, i(tb.eixo), Mb(-tb.externa / 2));
var Xb = Nb(Pb) + 6;
D(ob, Mb(-tb.largura / 2), Mb(tb.largura / 2), Xb, i(tb.largura) + " interna", Nb(Pb));
if (tb.externa) D(ob, Mb(-tb.externa / 2), Mb(tb.externa / 2), Xb + 5.5, i(tb.externa), null);
function Yb(_b, $b, ac, bc, cc, dc) { u(ob, _b, $b, ac, bc - 0.8, 0.18, o); u(ob, ac, bc - 0.8, dc === "D" ? ac - y(cc, s) - 1 : ac + y(cc, s) + 1, bc - 0.8, 0.18, o); ob.ponto(_b, $b, 0.55, o); x(ob, ac + (dc === "D" ? -0.5 : 0.5), bc - 1.4, cc, s, { al: dc }); }
Yb(Mb(-tb.largura * 0.25), Lb + tb.tampaEsp * Jb / 2, Mb(-tb.largura * 0.4), Lb - 6, "tampa de concreto", "D");
if (tb.parede) Yb(Mb(tb.largura / 2 + tb.parede / 2), Nb(Ob * 0.32), Mb(tb.externa / 2) + 3, Lb - 6, "parede " + i(tb.parede), "E");
if (tb.brita) Yb(Mb(-tb.largura * 0.2), Nb(Ob - tb.brita / 2), Mb(-tb.externa / 2) - 1, Nb(Pb) + 17, "brita", "D");
var Zb = Ub[0] || Ub[1]; if (Zb) Yb(Mb(Zb * (tb.externa / 2 + Fb) / 2), Tb + Sb / 2, Mb(Zb * (tb.externa / 2)) + Zb * 2, Nb(Pb) + 17, "eletroduto" + (Rb ? " DN " + Rb : ""), Zb > 0 ? "E" : "D");
if (zb < rb) Ba(ob, pb + zb + 4, qb + 14, rb - zb - 4, sb - 22, tb, Rb, vb);
A(ob, pb, qb + sb - 4, rb, "Medidas em metros. Parede, tampa e brita seguem a composição SINAPI da caixa.", s, { cor: n });
}
function Ba(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = d(), xb = {}, yb; for (yb in tb.familia.inst) xb[yb] = tb.familia.inst[yb]; xb.Com_tampa = false;
var zb = null, Ab = null; try { zb = vb(tb.familia.famId, tb.familia.tipoId, xb); xb.Com_tampa = true; Ab = vb(tb.familia.famId, tb.familia.tipoId, xb); } catch (Ob) { return; }
if (!zb || !f(zb.solidos).length) return;
var Bb = O(zb), Cb = (tb.externa || tb.largura) / 2, Db = -tb.eixo, Eb = (ub || Number(tb.familia.inst.Entrada_DN) || 50) / 2000, Fb = [tb.bocas.direita ? 1 : 0, tb.bocas.esquerda ? -1 : 0];
Fb.forEach(function (Ob) { if (!Ob) return; var Pb = [], Qb; for (Qb = 0; Qb <= 6; Qb++) Pb.push([Ob * (Cb - 0.05 + Qb * 0.045), Db, 0]); Bb.push(Ja(Pb, Eb, "#e2873b", "eletroduto")); });
var Gb = wb.caixaDe(Bb).y1, Hb = Ab ? O(Ab).map(function (Ob) {
var Pb = [], Qb, Rb, Sb = {}, Tb; for (Qb = 0; Qb < Ob.idx.length; Qb += 3) { var Ub = Infinity; for (Rb = 0; Rb < 3; Rb++) Ub = Math.min(Ub, Ob.pos[Ob.idx[Qb + Rb] * 3 + 1]); if (Ub >= -tb.tampaEsp - 0.002) Pb.push(Ob.idx[Qb], Ob.idx[Qb + 1], Ob.idx[Qb + 2]); }
for (Tb in Ob) Sb[Tb] = Ob[Tb]; Sb.idx = Pb; return Sb; }).filter(function (Ob) { return Ob.idx.length; }) : [];
Hb.forEach(function (Ob) { Bb.push(wb.move(Ob, 0, 0.3 * tb.largura + 0.08 + (Gb + tb.tampaEsp), 0)); });
Bb.forEach(function (Ob) { if (Ob.id !== "eletroduto") delete Ob.esc; });
var Ib = wb.axono(Math.PI / 6, Math.PI / 5.2), Jb = wb.janelaDe(Bb, { base: Ib }, 0.004), Kb = Math.min(rb / (Jb.u1 - Jb.u0), (sb - 6) / (Jb.v1 - Jb.v0));
var Lb = wb.vista(Bb, { base: Ib, k: Kb, px: 7, janela: Jb }), Mb = pb + (rb - Lb.w) / 2, Nb = qb + (sb - 6 - Lb.h) / 2;
wb.desenhar(ob, Lb, Mb, Nb, { camada: "ELE-SIMBOLO" });
x(ob, pb + rb / 2, qb + sb - 1, "caixa aberta, com a tampa levantada", s, { al: "C", cor: n });
}
var Ca = { F: "#c62828", N: "#1e63c4", PE: "#1f8a3b" };
function Da() { return b("EleFoto", "./elefoto.js"); }
function Ea(ob, pb) {
var qb = Da(); if (!qb || !d()) return null;
var rb = ob > 3, sb = qb.gerar("ele_ponto", { n: ob, t: 0, furo: pb >= 20 ? 5 : 4.3, esq: 1, pl: rb ? 0.124 : 0.073, pa: rb ? 0.118 : 0.115, cl: rb ? 0.1016 : 0.0508, ca: 0.1016, prof: 0.045 }, { nivel: 0 });
if (!sb || !sb.ok) return null;
return sb.partes.map(function (tb) {
var ub = tb.material === "@" ? "Plástico branco" : tb.material, vb = { id: tb.id, material: ub, cor: N(ub), pos: tb.v.slice(), idx: tb.f };
if (tb.esc) vb.esc = tb.esc; if (/amarelo caixa/.test(ub)) vb.contraste = 0.3; return vb;
});
}
function Fa(ob) {
var pb = d(), qb = [], rb = ob.filter(function (wb) { return wb.id === "fundo"; })[0]; if (!rb) return qb;
var sb = pb.componentes(rb).map(function (wb) { var xb = pb.caixaDe([wb]); return [(xb.x0 + xb.x1) / 2, (xb.y0 + xb.y1) / 2]; });
sb.sort(function (wb, xb) { return xb[1] - wb[1] || wb[0] - xb[0]; });
var tb = 0; while (tb + 2 < sb.length) {
var ub = sb.slice(tb, tb + 3).sort(function (wb, xb) { return wb[0] - xb[0]; }), vb = ub[1];
qb.push({ N: ub[0], PE: vb, F: ub[2] }); tb += 3;
}
return qb;
}
function Ga(ob, pb, qb, rb, sb) {
var tb = d(), ub = pb.filter(function (zb) { return zb.id !== "cx"; }).map(function (zb) { return tb.move(zb, 0, 0, 0); }); if (tb.sombrear) tb.sombrear(ub);
var vb = tb.janelaDe(ub, { eixo: "z" }, 0.001), wb = tb.vista(ub, { eixo: "z", k: sb, px: 8, janela: vb }), xb = qb - wb.w / 2, yb = rb - wb.h / 2;
[[1.6, 1.8, "#eceef1"], [0.8, 1, "#dfe2e6"]].forEach(function (zb) { tb.desenhar(ob, { cheios: wb.cheios.map(function (Ab) { return { cor: zb[2], d: Ab.d }; }), linhas: [], cortes: [], w: wb.w, h: wb.h }, xb + zb[0], yb + zb[1], { camada: "ELE-SIMBOLO" }); });
tb.desenhar(ob, wb, xb, yb, { camada: "ELE-SIMBOLO" });
return { x0: xb, y0: yb, w: wb.w, h: wb.h, X: function (zb) { return xb + (zb - vb.u0) * sb; }, Y: function (zb) { return yb + (vb.v1 - zb) * sb; } };
}
function Ha(ob, pb, qb, rb, sb) { var tb = [], ub; for (ub = 0; ub < 20; ub++) tb.push([pb + rb * Math.cos(ub * Math.PI / 10), qb + rb * Math.sin(ub * Math.PI / 10)]); v(ob, tb, sb, "#ffffff", 0.25, true); }
function Ia(ob, pb, qb, rb, sb, tb, ub) {
var vb = y(sb, 3.0) * 1.05, wb = rb === "D" ? pb - vb - 3.6 : rb === "C" ? pb - vb / 2 + 1.8 : pb + 3.6;
Ha(ob, wb - 2.2, qb - 1.1, 1.2, ub); x(ob, wb, qb, sb, 3.0, { peso: 0.7 }); x(ob, wb, qb + 3.6, tb, 2.2, { cor: n });
}
function Ja(ob, pb, qb, rb) {
var sb = [], tb = [], ub = 12, vb, wb;
for (vb = 0; vb < ob.length; vb++) {
var xb = ob[Math.max(0, vb - 1)], yb = ob[Math.min(ob.length - 1, vb + 1)], zb = [yb[0] - xb[0], yb[1] - xb[1], yb[2] - xb[2]], Ab = Math.sqrt(zb[0] * zb[0] + zb[1] * zb[1] + zb[2] * zb[2]) || 1; zb = [zb[0] / Ab, zb[1] / Ab, zb[2] / Ab];
var Bb = Math.abs(zb[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], Cb = [zb[1] * Bb[2] - zb[2] * Bb[1], zb[2] * Bb[0] - zb[0] * Bb[2], zb[0] * Bb[1] - zb[1] * Bb[0]], Db = Math.sqrt(Cb[0] * Cb[0] + Cb[1] * Cb[1] + Cb[2] * Cb[2]); Cb = [Cb[0] / Db, Cb[1] / Db, Cb[2] / Db];
var Eb = [zb[1] * Cb[2] - zb[2] * Cb[1], zb[2] * Cb[0] - zb[0] * Cb[2], zb[0] * Cb[1] - zb[1] * Cb[0]];
for (wb = 0; wb < ub; wb++) { var Fb = Math.cos(wb * 2 * Math.PI / ub), Gb = Math.sin(wb * 2 * Math.PI / ub); sb.push(ob[vb][0] + pb * (Fb * Cb[0] + Gb * Eb[0]), ob[vb][1] + pb * (Fb * Cb[1] + Gb * Eb[1]), ob[vb][2] + pb * (Fb * Cb[2] + Gb * Eb[2])); }
}
for (vb = 0; vb + 1 < ob.length; vb++) for (wb = 0; wb < ub; wb++) { var Hb = vb * ub + wb, Ib = vb * ub + (wb + 1) % ub; tb.push(Hb, Ib, Ib + ub, Hb, Ib + ub, Hb + ub); }
var Jb = sb.length / 3, Kb = (ob.length - 1) * ub; sb.push.apply(sb, ob[0]); sb.push.apply(sb, ob[ob.length - 1]);
for (wb = 0; wb < ub; wb++) tb.push(Jb, (wb + 1) % ub, wb, Jb + 1, Kb + wb, Kb + (wb + 1) % ub);
return { id: "tubo", material: rb || "isolação", cor: qb, pos: sb, idx: tb };
}
function Ka(ob, pb, qb, rb, sb) { var tb = [], ub; for (ub = 0; ub <= sb; ub++) { var vb = ub / sb, wb = 1 - vb; tb.push([0, 1, 2].map(function (xb) { return wb * wb * wb * ob[xb] + 3 * wb * wb * vb * pb[xb] + 3 * wb * vb * vb * qb[xb] + vb * vb * vb * rb[xb]; })); } return tb; }
function La(ob, pb, qb, rb, sb, tb, ub) {
var vb = [], wb = [], xb = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
[sb, tb].forEach(function (Bb) { xb.forEach(function (Cb) { vb.push(Cb[0] * ob, Cb[1] * pb, Bb); }); xb.forEach(function (Cb) { vb.push(Cb[0] * qb, Cb[1] * rb, Bb); }); });
function yb(Bb, Cb, Db, Eb) { wb.push(Bb, Cb, Db, Bb, Db, Eb); }
var zb, Ab; for (zb = 0; zb < 4; zb++) { Ab = (zb + 1) % 4; yb(8 + zb, 8 + Ab, 12 + Ab, 12 + zb); yb(Ab, zb, 4 + zb, 4 + Ab); yb(zb, Ab, 8 + Ab, 8 + zb); yb(4 + Ab, 4 + zb, 12 + zb, 12 + Ab); }
return { id: "parede", material: "parede", cor: ub, pos: vb, idx: wb };
}
function Ma(ob, pb, qb, rb, sb, tb, ub) { var vb = [[ob, qb], [rb, qb], [rb, tb], [ob, tb]], wb = Na(vb, pb, sb); wb.cor = ub; wb.material = "parede"; return wb; }
function Na(ob, pb, qb) { return d().prisma(ob, pb, qb, {}); }
function Oa(ob, pb, qb, rb, sb, tb) {
var ub = d(), vb = 0.085, wb = 0.175, xb = 0.245, yb = [], zb = [], Ab = [], Bb = [], Cb = [];
pb.forEach(function (Lb) {
if (Lb.id === "cx") { var Mb = ub.move(Lb, 0, 0, 0); delete Mb.esc; Mb.escPropria = true; yb.push(Mb); } else if (Lb.id === "placa") Bb.push(ub.move(Lb, 0, 0, xb));
else if (Lb.id === "sup" || Lb.id === "pf") Ab.push(ub.move(Lb, 0, 0, wb)); else zb.push(ub.move(Lb, 0, 0, vb));
});
var Db = [La(0.058, 0.082, 0.0262, 0.0515, -0.048, -0.001, "#d5d8dc")];
[["F", 0.0131, 0.012], ["PE", 0.0008, 0], ["N", -0.0131, -0.012]].forEach(function (Lb) {
Cb.push(Ja(Ka([Lb[2], -0.02, -0.036], [Lb[2], -0.055, 0.0], [Lb[1], -0.05, vb - 0.045], [Lb[1], -0.0085, vb - 0.019], 26), 0.0021, Ca[Lb[0]]));
});
var Eb = Db.concat(yb, Cb, zb, Ab, Bb); if (ub.sombrear) ub.sombrear(Eb);
var Fb = ub.axono(-Math.PI / 3.6, Math.PI / 10), Gb = ub.janelaDe(Eb, { base: Fb }, 0.002), Hb = Math.min(sb / (Gb.u1 - Gb.u0), (tb - 9) / (Gb.v1 - Gb.v0));
var Ib = ub.vista(Eb, { base: Fb, k: Hb, px: 6, janela: Gb }), Jb = qb + (sb - Ib.w) / 2, Kb = rb + (tb - 9 - Ib.h) / 2;
ub.desenhar(ob, Ib, Jb, Kb, { camada: "ELE-SIMBOLO" });
[[yb, "caixa na parede"], [zb, "módulo"], [Ab, "suporte"], [Bb, "placa"]].forEach(function (Lb) {
if (!Lb[0].length) return; var Mb = ub.janelaDe(Lb[0], { base: Fb }, 0); x(ob, Jb + ((Mb.u0 + Mb.u1) / 2 - Gb.u0) * Hb, rb + tb - 2, Lb[1], 2.4, { al: "C", cor: n });
});
}
function Pa(ob, pb, qb, rb) {
var sb = f(rb && rb.tipos).filter(function (Sb) { return Sb.n >= 1 && Sb.n <= 6; }).slice(0, 5); if (!sb.length || !Da() || !d()) return null;
var tb = sb[0], ub = sb.slice(1), vb = 344, wb = 158, xb = 160, yb = 9, zb = ub.length ? 72 : 0, Ab = yb + xb + zb + 13;
if (rb.medir) return { w: vb, h: Ab };
var Bb = Ea(tb.n, tb.I); if (!Bb) return null;
x(ob, pb, qb + 3.6, "Polarização das Tomadas", 3.5, { peso: 0.7 });
u(ob, pb, qb + 5.4, pb + vb, qb + 5.4, 0.35, o);
function Cb(Sb) { return (Sb.n > 3 ? "4×4" : "4×2") + ", " + Sb.n + (Sb.n > 1 ? " módulos, " : " módulo, ") + Sb.I + " A" + (Sb.V.length ? ", " + Sb.V.join(" e ") + " V" : "") + (Sb.q ? " (" + Sb.q + " un.)" : ""); }
var Db = pb + wb / 2, Eb = qb + yb + 11 + (tb.n > 3 ? 62 : 71), Fb = Ga(ob, Bb, Db, Eb, tb.n > 3 ? 1060 : 1240), Gb = Fa(Bb)[0];
if (Gb) {
var Hb = Fb.X(Gb.F[0]), Ib = Fb.Y(Gb.F[1]), Jb = Fb.X(Gb.N[0]), Kb = Fb.Y(Gb.N[1]), Lb = Fb.X(Gb.PE[0]), Mb = Fb.Y(Gb.PE[1]), Nb = Fb.x0 + Fb.w + 4, Ob = Fb.x0 - 4, Pb = Fb.y0 - 4;
u(ob, Hb, Ib, Nb, Ib, 0.35, Ca.F); u(ob, Jb, Kb, Ob, Kb, 0.35, Ca.N); u(ob, Lb, Mb, Lb, Pb, 0.35, Ca.PE);
Ha(ob, Hb, Ib, 1.1, Ca.F); Ha(ob, Jb, Kb, 1.1, Ca.N); Ha(ob, Lb, Mb, 1.1, Ca.PE);
Ia(ob, Nb, Ib + 1.1, "E", "Fase", "vermelho", Ca.F); Ia(ob, Ob, Kb + 1.1, "D", "Neutro", "azul-claro", Ca.N); Ia(ob, Lb, Pb - 5.6, "C", "Terra (PE)", "verde", Ca.PE);
}
x(ob, Db, qb + yb + xb - 1.5, Cb(tb), 2.6, { al: "C", peso: 0.7 });
Oa(ob, Bb, pb + wb + 4, qb + yb + 6, vb - wb - 4, xb - 6);
if (ub.length) {
var Qb = Math.min(vb / ub.length, 80), Rb = Math.max(pb, Db - Qb * ub.length / 2);
ub.forEach(function (Sb, Tb) {
var Ub = Ea(Sb.n, Sb.I); if (!Ub) return; var Vb = Rb + Tb * Qb + Qb / 2;
Ga(ob, Ub, Vb, qb + yb + xb + 31, 460);
x(ob, Vb, qb + yb + xb + 66, Cb(Sb), 2.2, { al: "C" });
});
}
x(ob, pb, qb + yb + xb + zb + 6, "Vista de frente: fase no furo da direita, neutro no da esquerda, terra no do meio (critério do projeto). Ligar o terra em todas as tomadas.", 2.4, {});
return { w: vb, h: Ab };
}
function Qa(ob, pb, qb) {
var rb = c(); if (!rb || !ob) return null;
if (rb.fichas(ob, { A: pb, avaliarFam: qb }).tem) return null;
var sb = rb._int.terrenoDe(pb, null), tb = rb._int.caixasDoChao(ob, sb, qb).filter(function (zb) { return zb.solo; });
var ub = tb.filter(function (zb) { return zb.familia; })[0] || tb[0]; if (!ub) return null;
var vb = {}, wb; for (wb in ub) vb[wb] = ub[wb]; vb.s = 0; vb.nome = vb.nome || vb.nomePeca;
var xb = [], yb = Math.max(vb.largura || 0.3, vb.externa || 0) / 2 + 0.12;
f(ob.instalacoes && ob.instalacoes.trechos).forEach(function (zb) {
if (!zb || !/ele/i.test(g(zb.sistema || zb.sis || zb.disciplina)) || !zb.p1 || !zb.p2 || !(+zb.dn > 0)) return;
[[zb.p1, zb.p2], [zb.p2, zb.p1]].forEach(function (Ab) {
var Bb = Ab[0]; if (Math.sqrt((Bb.x - vb.x) * (Bb.x - vb.x) + (Bb.z - vb.z) * (Bb.z - vb.z)) > yb || Bb.y > vb.tampa + 0.1 || Bb.y < vb.fundo - 0.15) return;
var Cb = Ab[1].x >= Bb.x ? 1 : -1; if (xb.some(function (Db) { return Db.lado === Cb; })) return;
xb.push({ lado: Cb, dn: +zb.dn, y0: Bb.y, y1: Bb.y, s0: Cb > 0 ? 0 : -1, s1: Cb > 0 ? 1 : 0 });
});
});
return { caixas: [vb], trechos: xb, terreno: sb };
}
function Ra(ob, pb, qb, rb, sb) {
var tb = 2.0, ub = 0.50, vb = 0.60, wb = 0.30, xb = tb + 2 * (ub + vb + wb);
var yb = V([10, 12.5, 15, 20, 25, 33.3], xb, 1.25, rb - 2, sb - 30) || 33.3, zb = 1000 / yb, Ab = pb + (rb - xb * zb) / 2, Bb = function (Ob) { return Ab + Ob * zb; }, Cb = qb + 24, Db = function (Ob) { return Cb + Ob * zb; };
x(ob, pb, qb + t, "TRAVESSIA DE VEÍCULOS", t, { peso: 0.2 }); u(ob, pb, qb + t + 1.4, pb + y("TRAVESSIA DE VEÍCULOS", t), qb + t + 1.4, 0.45); x(ob, pb, qb + t + 5.4, "PERFIL 1 : " + i(yb, yb % 1 ? 1 : 0) + "  ·  largura da via e rampa ilustrativas", s, { cor: n });
var Eb = wb, Fb = wb + vb, Gb = Fb + ub, Hb = Gb + tb, Ib = Hb + ub, Jb = Ib + vb;
oa(ob, Bb(0), Cb, xb * zb, 1.18 * zb, "solo", 61);
var Kb = 0.08, Lb = [[Bb(0), Db(0.70)], [Bb(Eb), Db(0.70)], [Bb(Fb), Db(1.00)], [Bb(Ib), Db(1.00)], [Bb(Jb), Db(0.70)], [Bb(xb), Db(0.70)]];
v(ob, Lb.map(function (Ob) { return [Ob[0], Ob[1] - Kb * zb / 2]; }).concat(Lb.slice().reverse().map(function (Ob) { return [Ob[0], Ob[1] + Kb * zb / 2]; })), "#efd995", "#ad872f", 0.18, true);
for (var Mb = 0; Mb + 1 < Lb.length; Mb++) u(ob, Lb[Mb][0], Lb[Mb][1], Lb[Mb + 1][0], Lb[Mb + 1][1], 1.2, "#2b2d30");
for (Mb = 0; Mb + 1 < Lb.length; Mb++) u(ob, Lb[Mb][0], Lb[Mb][1] - 0.50 * zb, Lb[Mb + 1][0], Lb[Mb + 1][1] - 0.50 * zb, 0.9, "#f5c800", "4 1.4", true);
v(ob, w(Bb(Gb), Cb - 4, tb * zb, 4), "#6f757c", o, 0.25); u(ob, Bb(0), Cb, Bb(Gb), Cb, 0.6); u(ob, Bb(Hb), Cb, Bb(xb), Cb, 0.6);
x(ob, Bb((Gb + Hb) / 2), Cb - 5.4, "via de veículos", s, { al: "C" });
D(ob, Bb(Fb), Bb(Gb), Db(1.18) + 6, "0,50", Db(1.00)); D(ob, Bb(Hb), Bb(Ib), Db(1.18) + 6, "0,50", Db(1.00));
E(ob, Cb, Db(0.70), Bb(wb * 0.45), "0,70", null);
var Nb = Bb((Gb + Hb) / 2); u(ob, Nb, Cb - 1, Nb, Db(1.00) + 1, 0.13, o); C(ob, Nb, Cb); C(ob, Nb, Db(1.00)); x(ob, Nb - 0.8, Db(0.74), "1,00", s, { al: "C", rot: -90 });
x(ob, pb, Db(1.18) + 14, "1,00 m sob a via e mais 0,50 m para cada lado (NBR 5410 6.2.11.6.3). Fita em toda a extensão.", s);
return Db(1.18) + 17;
}
function Sa(ob, pb, qb, rb) {
var sb = 5, tb = 1000 / sb, ub = 0.15 * tb, vb = Math.min(1.60, (rb - 24) / tb), wb = pb + 16, xb = wb + vb * tb, yb = qb + 17, zb = "#b3261e";
x(ob, pb, qb + t, "FITA DE ADVERTÊNCIA", t, { peso: 0.2 }); u(ob, pb, qb + t + 1.4, pb + y("FITA DE ADVERTÊNCIA", t), qb + t + 1.4, 0.45); x(ob, pb, qb + t + 5.4, "VISTA 1 : " + sb + "  ·  trecho", s, { cor: n });
var Ab = [[wb, yb]], Bb; Ab.push([xb, yb]); for (Bb = 1; Bb <= 6; Bb++) Ab.push([xb + (Bb % 2 ? 2.2 : 0), yb + ub * Bb / 6]); Ab.push([wb, yb + ub]); for (Bb = 5; Bb >= 1; Bb--) Ab.push([wb - (Bb % 2 ? 2.2 : 0), yb + ub * Bb / 6]);
v(ob, Ab, "#f7cf1d", "#6b5a08", 0.25);
u(ob, wb, yb + 3, xb, yb + 3, 0.6, zb, null, true); u(ob, wb, yb + ub - 3, xb, yb + ub - 3, 0.6, zb, null, true);
var Cb = "CUIDADO - CABO ELÉTRICO", Db = 6, Eb = y(Cb, Db), Fb = Math.max(1, Math.floor((xb - wb) / (Eb + 14))), Gb = (xb - wb) / Fb;
while (Fb === 1 && Eb > xb - wb - 6 && Db > 2.5) { Db -= 0.25; Eb = y(Cb, Db); }
for (Bb = 0; Bb < Fb; Bb++) x(ob, wb + Gb * (Bb + 0.5), yb + ub / 2 + Db * 0.36, Cb, Db, { al: "C", peso: 0.3, cor: zb });
E(ob, yb, yb + ub, wb - 8, "0,15", wb - 2.4);
return A(ob, pb, yb + ub + 3, rb, "Plástica, fundo amarelo e dizeres em vermelho (CEMIG ND-5.1 Des. 49, nota 1: PVC, 150 mm). A fita do fabricante de eletroduto tem 100 mm (KanaLex 3.16). Ao longo de toda a linha, uma por linha de eletroduto (NBR 5410 6.2.11.6.6).", s);
}
function Ta(ob, pb, qb, rb, sb) {
var tb = ob.D, ub = na(pb); if (!ub.length) return false;
var vb = Math.min(228, qb.w * 0.36), wb = qb.w - vb, xb = va(ub), yb = Math.max.apply(null, ub.map(function (Nb) { return Nb.r; }));
var zb = V([4, 5, 7.5, 10], 2 * xb, 1.00 + 2 * yb + 0.05, wb - 200, qb.h - 250) || 10, Ab = 1000 / zb, Bb = qb.y + 4;
var Cb = qb.x + 36, Db = Math.min(120, wb - 2 * xb * Ab - 36 - 22 - 38 - 14), Eb = Cb + xb * Ab + 22 + Db + 38;
var Fb = ta(tb, qb.x + 4, Bb, ub, 0.70, "VALA EM TERRENO NORMAL", zb, { xl: Cb, chamadas: Db });
var Gb = ta(tb, Eb - 32, Bb, ub, 1.00, "VALA EM TRAVESSIA DE VEÍCULOS", zb, { xl: Eb, chamadas: 0 });
var Hb = Math.max(Fb, Gb) + 5, Ib = qb.y + qb.h, Jb = 66;
u(tb, qb.x, Hb - 3, qb.x + wb, Hb - 3, 0.13, "#9aa0a6");
if (Ib - Hb - Jb < 70) rb.push("Detalhe da vala: o perfil da travessia não coube.");
else Ra(tb, qb.x + 4, Hb, wb - 8, Ib - Hb - Jb);
u(tb, qb.x, Ib - Jb - 3, qb.x + wb, Ib - Jb - 3, 0.13, "#9aa0a6");
Sa(tb, qb.x + 4, Ib - Jb, wb - 8);
var Kb = qb.x + wb + 4, Lb = vb - 8;
u(tb, Kb - 4, qb.y, Kb - 4, qb.y + qb.h, 0.13, "#9aa0a6");
Bb = qb.y + 4;
x(tb, Kb, Bb + t, "SEQUÊNCIA DE EXECUÇÃO", t, { peso: 0.2 }); u(tb, Kb, Bb + t + 1.4, Kb + y("SEQUÊNCIA DE EXECUÇÃO", t), Bb + t + 1.4, 0.45); Bb += t + 7;
var Mb = 3.2; wa.forEach(function (Nb, Ob) { x(tb, Kb, Bb + Mb, (Ob + 1) + ".", Mb, { peso: 0.2 }); Bb = A(tb, Kb + 8, Bb, Lb - 8, Nb, Mb) + 3.5; });
Bb += 4;
Bb = G(tb, Kb, Bb, Lb, "COTAS E FONTES", ["COTA", "VALOR", "FONTE"], [
["Profundidade, terreno normal", "0,70 m mín.", "NBR 5410 6.2.11.6.3"], ["Profundidade, veículos", "1,00 m mín.", "NBR 5410 6.2.11.6.3"],
["Fita acima da linha", "0,10 m mín.", "NBR 5410 6.2.11.6.6"], ["Fita abaixo do solo", "0,20 m", "KanaLex 4.4"],
["Areia em volta", "0,03 m mín.", "KanaLex 4.2 e 4.4"], ["Camadas do reaterro", "0,20 m máx.", "KanaLex 4.4"],
["Entre linhas", "0,20 m mín.", "NBR 5410 6.2.11.6.4/5"], ["Berço de areia", "0,05 m", "critério RA"], ["Largura da vala", i(xb) + " m", "critério RA"]]);
Bb = A(tb, Kb, Bb + 3, Lb, "KanaLex: Kanaflex, Manual Técnico KanaLex, 15ª ed. (11/2013), itens 3.16, 4.1, 4.2 e 4.4 (manual do duto PEAD; para outro eletroduto, seguir o fabricante). Profundidades do solo ao topo do eletroduto. Reduzir a profundidade com eletroduto que suporte as cargas é decisão do responsável técnico (NBR 5410 6.2.11.6.3).", s);
if (Ib - Bb < 140) rb.push("Detalhe da vala: o corte da caixa de passagem não coube.");
else { u(tb, Kb - 4, Bb + 3, Kb - 4 + vb, Bb + 3, 0.13, "#9aa0a6"); za(tb, Kb, Bb + 7, Lb, Ib - Bb - 7, pb, sb); }
ob.escala = "INDICADA"; return true;
}
function Ua(ob, pb, qb, rb) {
var sb = ob.D, tb = qb.x + 2, ub = qb.w - 4, vb = qb.y + 2;
v(sb, w(tb, vb, ub, 6), "#bdbdbd", o, 0.25); x(sb, tb + 2, vb + 4.4, "NOTAS", 2.6, { peso: 0.2 }); vb += 9;
pb.forEach(function (wb) { if (vb > rb.y - 14) return; x(sb, tb + 1.5, vb + s, "*", s); vb = A(sb, tb + 4.5, vb, ub - 6, wb, s) + 1.8; });
}
var Va = ["Peças desenhadas com a família usada no modelo, em projeção; medidas em metros.", "Alturas do piso acabado ao centro da peça, como está no modelo: conferir com o arquitetônico antes de chumbar a caixa.", "Só aparece a peça que o projeto usa; a quantidade é a do modelo."];
var Wa = ["Linha enterrada: só cabos unipolares ou multipolares (NBR 5410 6.2.11.6.1).", "Profundidade mínima de 0,70 m; 1,00 m em travessia de veículos, com 0,50 m de cada lado (6.2.11.6.3).", "Afastamento mínimo de 0,20 m de outra linha elétrica ou de tubulação (6.2.11.6.4 e .5).", "Fita de advertência em toda a extensão, no mínimo 0,10 m acima da linha (6.2.11.6.6).",
"Entre caixas: no máximo 30 m em área externa, menos 3 m por curva de 90° (6.2.11.1.6 b); até 3 curvas (6.2.11.1.7).", "Critério: enterrado é o eletroduto com o eixo mais de 5 cm abaixo do piso térreo; a profundidade é medida até o topo dele.", "Vermelho: não atende. Gerar a prancha não altera o modelo."];
var Xa = /^ele-.*(padrao|poste|medi)/i, Ya = [50, 75, 100, 125, 150, 200, 250, 500, 1000];
var Za = ["Posições do padrão, das caixas, da haste e do quadro como estão no modelo: conferir no terreno antes de abrir a vala.",
"Profundidade medida até o topo do eletroduto. Seção, fita e caixas: ver o perfil e o detalhe da vala.",
"Padrão de entrada e medição conforme a norma da concessionária local: conferir com ela antes de executar."];
function _a(ob) {
var pb = { padrao: [], haste: [], caixaAterr: [], quadro: [] };
k(ob && ob.familias).forEach(function (qb) {
if (!qb || !h(qb.x) || !h(qb.z)) return; var rb = g(qb.famId);
if (Xa.test(rb)) pb.padrao.push(qb); else if (/aterramento/i.test(rb) && /caixa/i.test(rb)) pb.caixaAterr.push(qb);
else if (/haste/i.test(rb)) pb.haste.push(qb); else if (/quadro/i.test(rb)) pb.quadro.push(qb);
});
return pb;
}
function $a(ob, pb, qb) {
var rb = { linhas: [], haste: null, v: null }, sb = b("HidPranchas", "./hidpranchas.js"), tb = sb && sb._int, ub = null;
if (typeof pb !== "function") return rb;
try { ub = pb(qb.famId, qb.tipoId, qb.inst || {}); } catch (Bb) { ub = null; } if (!ub || !ub.ok) return rb;
rb.v = ub.valores || null;
if (tb && tb.linhasLoucas) { try { rb.linhas = tb.linhasLoucas(ob, pb, [0, 1, 0], function (Bb) { return Bb === qb; }); } catch (Bb) { rb.linhas = []; } }
var vb = O(ub).filter(function (Bb) { return /haste/i.test(g(Bb.material)); });
if (vb.length && rb.v && rb.v.Com_aterramento) {
var wb = P(vb), xb = (wb[0] + wb[3]) / 2, yb = (wb[2] + wb[5]) / 2, zb = Math.cos(+qb.rotY || 0), Ab = Math.sin(+qb.rotY || 0);
rb.haste = { x: qb.x + xb * zb + yb * Ab, z: qb.z - xb * Ab + yb * zb, doPadrao: true };
}
return rb;
}
function ab(ob, pb, qb, rb, sb, tb, ub, vb) {
var wb = ob.D, xb = Math.min(210, tb.w * 0.32), yb = [], zb = [], Ab = {};
var Bb = f(rb._A && rb._A.leitura && rb._A.leitura.paredes).filter(function (ac) { return !ac.pav; });
Bb.forEach(function (ac) { f(ac.pts).forEach(function (bc) { yb.push(bc); }); });
pb.forEach(function (ac) {
ac.vertices.forEach(function (bc) { yb.push([bc.x, bc.z]); });
ac.caixas.forEach(function (bc) { var cc = bc.x.toFixed(2) + "|" + bc.z.toFixed(2); if (Ab[cc]) return; Ab[cc] = 1; zb.push(bc); yb.push([bc.x, bc.z]); });
});
["padrao", "haste", "caixaAterr", "quadro"].forEach(function (ac) { qb[ac].forEach(function (bc) { yb.push([bc.x, bc.z]); }); });
var Cb = qb.padrao.map(function (ac) { var bc = $a(sb, rb._aval, ac); bc.p = ac; bc.linhas.forEach(function (cc) { yb.push([cc[0][0], cc[0][2]], [cc[1][0], cc[1][2]]); }); return bc; });
if (!yb.length) return false;
var Db = yb.map(function (ac) { return ac[0]; }), Eb = yb.map(function (ac) { return ac[1]; });
var Fb = Math.min.apply(null, Db) - 1, Gb = Math.max.apply(null, Db) + 1, Hb = Math.min.apply(null, Eb) - 1, Ib = Math.max.apply(null, Eb) + 1;
var Jb = tb.w - xb - 12, Kb = tb.h - 30, Lb = Ya.filter(function (ac) { return !h(ub) || ac > ub; });
var Mb = V(Lb, Gb - Fb, Ib - Hb, Jb, Kb);
if (!Mb) { vb.push("Planta de implantação: não coube nem na menor escala."); return false; }
var Nb = 1000 / Mb, Ob = tb.x + 6 + (Jb - (Gb - Fb) * Nb) / 2 - Fb * Nb, Pb = tb.y + 24 + (Kb - (Ib - Hb) * Nb) / 2 - Hb * Nb;
var Qb = function (ac) { return Ob + ac * Nb; }, Rb = function (ac) { return Pb + ac * Nb; }, Sb = [tb.x + 3, tb.y + 22, tb.x + tb.w - xb - 6, tb.y + tb.h - 2];
B(wb, tb.x + 3, tb.y + 3, "PLANTA DE IMPLANTAÇÃO - LINHAS ENTERRADAS E ENTRADA DE ENERGIA", "1 : " + Mb);
var Tb = b("ElePranchaRef", "./eleprancharef.js");
if (Tb && Tb._norteEscala) Tb._norteEscala(wb, tb.x + tb.w - xb - 74, tb.y + 12, Nb, Tb._anguloNorteDe(sb));
Bb.forEach(function (ac) { v(wb, f(ac.pts).map(function (bc) { return [Qb(bc[0]), Rb(bc[1])]; }), p.parede, "#6d7278", 0.18); });
var Ub = [];
pb.forEach(function (ac) {
var bc; for (bc = 1; bc < ac.vertices.length; bc++) { var cc = ac.vertices[bc - 1], dc = ac.vertices[bc]; u(wb, Qb(cc.x), Rb(cc.z), Qb(dc.x), Rb(dc.z), 0.7, p.duto, "3 1.4"); }
ac.trechos.forEach(function (ec) { if (ec.s1 - ec.s0 > 1e-6) Ub.push({ x: (Qb(ec.x0) + Qb(ec.x1)) / 2, z: (Rb(ec.z0) + Rb(ec.z1)) / 2, ls: [ec.nome + "  DN " + ec.dn + "  " + i(ec.comp_m) + " m", ec.prof == null ? "" : "prof. " + i(ec.prof) + " m"].filter(function (fc) { return fc; }) }); });
});
zb.forEach(function (ac) { var bc = Math.max(ac.largura * Nb, 2.6); v(wb, w(Qb(ac.x) - bc / 2, Rb(ac.z) - bc / 2, bc, bc), "#ffffff", o, 0.35); Ub.unshift({ x: Qb(ac.x), z: Rb(ac.z), ls: [ac.nome, "prof. " + i(ac.tampa - ac.fundo) + " m"] }); });
Cb.forEach(function (ac) {
var bc = ac.p, cc = ac.linhas.length && Tb && Tb._contorno ? Tb._contorno(ac.linhas, Nb) : [], dc = ["padrão de entrada"];
if (ac.v && ac.v.Faixa && ac.v.Disjuntor_A) dc.push("faixa " + ac.v.Faixa + ", " + ac.v.Disjuntor_A + " A");
if (cc.length) cc.forEach(function (ec) { u(wb, Qb(ec[0]), Rb(ec[1]), Qb(ec[2]), Rb(ec[3]), 0.18, o); });
else v(wb, w(Qb(bc.x) - 2.4, Rb(bc.z) - 2.4, 4.8, 4.8), o, o, 0.25);
Ub.unshift({ x: Qb(bc.x), z: Rb(bc.z), ls: dc });
if (ac.haste) { wb.ponto(Qb(ac.haste.x), Rb(ac.haste.z), 1.1, o); Ub.unshift({ x: Qb(ac.haste.x), z: Rb(ac.haste.z), ls: ["haste de aterramento (do padrão)"] }); }
});
qb.quadro.forEach(function (ac) { v(wb, w(Qb(ac.x) - 2.4, Rb(ac.z) - 1, 4.8, 2), o, o, 0.25); Ub.unshift({ x: Qb(ac.x), z: Rb(ac.z), ls: ["quadro"] }); });
qb.haste.forEach(function (ac) { wb.ponto(Qb(ac.x), Rb(ac.z), 1.1, o); Ub.unshift({ x: Qb(ac.x), z: Rb(ac.z), ls: ["haste de aterramento"] }); });
qb.caixaAterr.forEach(function (ac) { v(wb, w(Qb(ac.x) - 1.6, Rb(ac.z) - 1.6, 3.2, 3.2), "#ffffff", o, 0.35); Ub.unshift({ x: Qb(ac.x), z: Rb(ac.z), ls: ["caixa do aterramento"] }); });
var Vb = 0; Ub.forEach(function (ac) { if (!F(wb, Sb, ac.x, ac.z, ac.ls, { rMin: 4 })) Vb++; });
if (Vb) vb.push("Planta de implantação: " + Vb + " rótulo(s) sem lugar livre (os comprimentos estão no quadro).");
u(wb, tb.x + tb.w - xb - 2, tb.y, tb.x + tb.w - xb - 2, tb.y + tb.h, 0.13, "#9aa0a6");
var Wb = [], Xb = 0;
pb.forEach(function (ac) { ac.trechos.forEach(function (bc) { if (bc.s1 - bc.s0 <= 1e-6) return; Xb += bc.comp_m; Wb.push([bc.nome, ac.nome, bc.dn, i(bc.comp_m), bc.prof == null ? "-" : i(bc.prof)]); }); });
var Yb = tb.y + 3, Zb = tb.x + tb.w - xb + 2;
if (Wb.length) { Wb.push(["TOTAL", "", "", i(Xb), ""]); Yb = G(wb, Zb, Yb, xb - 5, "TRECHOS ENTERRADOS (EM PLANTA)", ["TRECHO", "LINHA", "DN", "L (m)", "PROF. (m)"], Wb) + 4; }
var _b = [], $b = qb.haste.length + Cb.filter(function (ac) { return ac.haste; }).length;
if (!qb.padrao.length) _b.push("Padrão de entrada não está no modelo: incluir o padrão antes de emitir para a obra.");
if (!$b) _b.push("Haste de aterramento não está no modelo: posicionar antes de emitir para a obra.");
Cb.forEach(function (ac) {
var bc = ac.v && !ac.v.Hastes_no_modelo ? +ac.v.Hastes || 0 : 0;
if ($b && bc > $b) _b.push("A faixa " + ac.v.Faixa + " do padrão pede " + bc + " hastes e o modelo posiciona " + $b + ": posicionar " + (bc - $b > 1 ? "as outras" : "a outra") + " antes de emitir para a obra.");
});
_b.forEach(function (ac) { Yb = A(wb, Zb, Yb, xb - 5, ac, s, { cor: l }) + 3; if (vb.indexOf(ac) < 0) vb.push(ac); });
ob.escala = "1:" + Mb; return true;
}
function bb(ob, pb) {
var qb = (pb && pb.opcoes) || {}, rb = qb.estado || (ob && ob._estado), sb = qb.avaliarFam, tb = pb.avisos, ub = { detalhes: 0, perfis: 0, vala: 0, implantacao: 0 };
if (!ob || !rb) return ub;
var vb = ob._A || null;
function wb(Mb, Nb) { var Ob = pb.nova(Mb, Nb); Ob.fechada = true; Ob.semColuna = true; return Ob; }
if (!sb) { var xb = a.BIM; if (xb && xb.familiaAvaliar) sb = function (Mb, Nb, Ob) { return xb.familiaAvaliar(Mb, Nb, Ob); }; }
var yb = b("EleIsoGeral", "./eleisogeral.js");
if (yb && d() && sb) {
var zb = b("BimInst", "./biminst.js"), Ab = false; try { Ab = f(rb.instalacoes && rb.instalacoes.trechos).some(function (Mb) { return Mb && Mb.sistema === "eletrica"; }); } catch (Mb) {}
if (zb && Ab) { var Bb = wb("isometrico-eletrica", "ISOMÉTRICO GERAL - INSTALAÇÕES ELÉTRICAS"); Bb.semColuna = true; ub.isometrico = yb.folha(Bb, ob, pb.ar, rb, sb, tb, pb.col); }
}
if (d()) {
if (!sb) tb.push("Detalhes de montagem: sem o avaliador de famílias, a folha não saiu.");
else {
var Cb = f(ob.quadros)[0] ? (ob._qmDados || (ob._qmDados = gb(ob, sb, ob.quadros[0]) || { nao: true })) : null;
var Db = R(rb, vb, sb, Cb && !Cb.nao ? Cb : null), Eb = da(pb.ar), Fb;
for (Fb = 0; Fb < Db.length; Fb += Eb) {
var Gb = wb("detalhes-eletrica" + (Fb ? "-" + (Fb / Eb + 1) : ""), "DETALHES DE MONTAGEM - PEÇAS DO MODELO");
ea(Gb, Db.slice(Fb, Fb + Eb), pb.ar, ob, tb); Ua(Gb, Va, pb.col, pb.car); ub.detalhes++;
}
ub.itens = Db;
}
} else tb.push("Detalhes de montagem: os motores dos detalhes ainda não carregaram; gere as pranchas de novo.");
var Hb = c(); if (!Hb) return ub;
var Ib = Hb.fichas(rb, { A: vb, avaliarFam: ob._aval });
ub.fichas = Ib.fichas;
var Jb = _a(rb);
if (Ib.tem || Jb.padrao.length) {
var Kb = wb("implantacao-eletrica", "PLANTA DE IMPLANTAÇÃO - ENTRADA DE ENERGIA");
if (ab(Kb, Ib.tem ? Ib.fichas : [], Jb, ob, rb, pb.ar, pb.escPlanta, tb)) { Ua(Kb, Za, pb.col, pb.car); ub.implantacao = 1; }
}
if (!Ib.tem) return ub;
Ib.fichas.forEach(function (Mb, Nb) {
var Ob = wb("perfil-enterrado-" + (Nb + 1), "PERFIL LONGITUDINAL - " + Mb.nome);
if (ma(Ob, Mb, pb.ar, ob, rb, tb)) { Ua(Ob, Wa, pb.col, pb.car); ub.perfis++; }
});
var Lb = wb("vala-eletrica", "DETALHE DA VALA - LINHA ELÉTRICA ENTERRADA");
if (Ta(Lb, Ib.fichas, pb.ar, tb, ob._aval)) { Ua(Lb, Wa, pb.col, pb.car); ub.vala = 1; }
f(Ib.analise && Ib.analise.avisos).forEach(function (Mb) { if (tb.indexOf(Mb.texto) < 0) tb.push(Mb.texto); });
Ib.fichas.forEach(function (Mb) { f(Mb.violacoes).forEach(function (Nb) { var Ob = Mb.nome + ": " + ka(Mb, Nb.texto) + " (" + Nb.norma + ")."; if (tb.indexOf(Ob) < 0) tb.push(Ob); }); });
return ub;
}
function cb(ob, pb, qb) {
var rb = c(), sb = b("Prancha", "./prancha.js"), tb = b("ElePranchaRef", "./eleprancharef.js"), ub = e(); if (!rb || !sb || !tb || !ub || !ob) return null;
var vb = rb.linhas(ob).filter(function (Fb) { return Fb.id === pb; })[0]; if (!vb) return null;
var wb = rb.montar(ob, vb, { A: qb }), xb = []; if (!wb) return { folhas: [], avisos: ["O caminho é curto demais para um perfil."], resumo: "" };
var yb = sb.geometria("A1", "paisagem", "RA"), zb = yb.area, Ab = new ub.Desenho(tb._estilo(), []), Bb = { id: "perfil-" + pb, D: Ab };
if (!ma(Bb, wb, zb, { _A: qb || null }, ob, xb)) return { folhas: [], avisos: xb, resumo: rb.resumo(wb) };
var Cb = yb.papel.w, Db = yb.papel.h;
var Eb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + j(Cb) + 'mm" height="' + j(Db) + 'mm" viewBox="0 0 ' + j(Cb) + " " + j(Db) + '" font-family="Arial, Helvetica, sans-serif"><rect x="0" y="0" width="' + j(Cb) + '" height="' + j(Db) + '" fill="#fff"/>' + Ab.svg() + "</svg>";
return { folhas: [{ id: Bb.id, svg: Eb, areaDes: { x: zb.x, y: zb.y, w: zb.w, h: zb.h } }], avisos: xb, resumo: rb.resumo(wb) };
}
var db = { tinta: "#1f2328", cinza: "#6b7280" };
var eb = 38, fb = 14;
function gb(ob, pb, qb) {
var rb = ob && ob._A, sb = rb && rb.quadro && rb.quadro.f, tb = b("EleFamilias", "./elefamilias.js"), ub = b("EleCircuitos", "./elecircuitos.js");
if (typeof pb !== "function" || !tb || !tb.montarQuadro) return null;
var vb = rb && rb.projeto ? (typeof rb.projeto === "object" ? JSON.stringify(rb.projeto) : rb.projeto) : hb(qb); if (!vb) return null;
function wb(Hb, Ib, Jb) {
var Kb = {}, Lb, Mb; for (Lb in Jb) Kb[Lb] = Jb[Lb]; Kb.Frente = false; Kb.Porta_aberta = true; Kb.Projeto_eletrico = vb;
try { Mb = pb(Hb, Ib, Kb); } catch (Pb) { return null; }
if (!Mb || !f(Mb.solidos).length || !Mb.valores) return null;
Mb = { valores: Mb.valores, solidos: Mb.solidos.filter(function (Pb) { return !Pb.parte; }) };
var Nb = Mb.valores, Ob = tb.montarQuadro(Nb.Projeto_eletrico || vb, { capacidade: Math.max(1, Math.round(+Nb.Disjuntores || 12)), fileiras: Math.max(1, Math.round(+Nb.Fileiras || 1)), capFileira: Math.max(1, Math.round(+Nb.Modulos_fileira || 12)), disjuntores: Math.round(+Nb.Disjuntores || 12) });
if (!Ob || !Ob.temProjeto) return null;
return { av: Mb, v: Nb, mont: Ob, lig: tb.ligacoesDoQuadro ? tb.ligacoesDoQuadro(Nb, Ob) : null, yc: +Nb.Altura_montagem || 1.5, W: +Nb.Largura, H: +Nb.Altura, metal: /aco/i.test(g(Nb.Material_quadro)) };
}
if (sb && sb.famId === "ele-quadro") { var xb = wb(sb.famId, sb.tipoId, sb.inst || {}); if (xb && !xb.mont.excedeu) return xb; }
if (!ub || !ub.instQuadroEle) return null;
var yb = sb && sb.inst || {}, zb = yb.$tipo || {}, Ab = rb && rb.quadroModelo || { espacos: zb.Disjuntores, material: zb.Material_quadro, instalacao: zb.Instalacao, corrente: zb.Corrente }, Bb = Math.max(+(qb && qb.modulos) || 0, +(rb && rb.modulos) || 0), Cb = Math.max(+Ab.espacos || 0, +(qb && qb.espacos) || 0, Bb, 12);
var Db = ub.instQuadroEle({ espacos: Cb, material: Ab.material || (/aco/i.test(g(yb.Material_quadro)) ? "aco" : "pvc"), instalacao: Ab.instalacao || yb.Instalacao || "embutir", corrente: Ab.corrente || "" }, Bb, pb), Eb, Fb = null;
for (Eb = 0; Eb < 4; Eb++) {
Fb = wb("ele-quadro", Db.tipoId, { $tipo: Db.$tipo }); if (!Fb || !Fb.mont.excedeu) break;
var Gb = (+Fb.v.Fileiras || 1) + 1; Db.$tipo.Fileiras = Gb; Db.$tipo.Altura = Math.round((+Fb.v.Altura + 0.115) * 1000) / 1000; Db.$tipo.Disjuntores = Gb * (+Fb.v.Modulos_fileira || 12);
}
if (!Fb || Fb.mont.excedeu) return null;
Fb.doCatalogo = Math.round(+Fb.v.Fileiras) * Math.round(+Fb.v.Modulos_fileira); Fb.tipoId = Db.tipoId; Fb.$tipo = Db.$tipo; return Fb;
}
function hb(ob) {
if (!ob || !f(ob.circuitos).length) return null;
var pb = f(ob.drs).map(function (qb) { return { id: qb.id, In: qb.In, polos: qb.polos || 2, circuitos: f(ob.circuitos).filter(function (rb) { return rb.dr === qb.id; }).map(function (rb) { return rb.id; }) }; });
return JSON.stringify({ geral: ob.geral ? { In: ob.geral.In, polos: ob.geral.polos || 2 } : null, dps: ob.dps ? { quantidade: ob.dps.qtd || 0, classe: ob.dps.classe || "II", in_kA: ob.dps.in || 20 } : null, drs: pb,
circuitos: f(ob.circuitos).map(function (qb) { return { id: qb.id, polos: qb.polos || 1, disjuntor: qb.disj }; }) });
}
function ib(ob, pb) {
var qb = d(), rb = /din|man[ií]pul|lat[aã]o|isola|indicador|galvanizado|anilha|terminal|cobre/i, sb = O(ob.av), tb = 0;
sb.forEach(function (zb) { if (rb.test(zb.material)) tb = Math.max(tb, qb.caixaDe([zb]).z1); });
sb = sb.map(function (zb) {
if (rb.test(zb.material)) return zb;
var Ab = [], Bb, Cb, Db, Eb = {}, Fb;
for (Bb = 0; Bb < zb.idx.length; Bb += 3) { Db = Infinity; for (Cb = 0; Cb < 3; Cb++) Db = Math.min(Db, zb.pos[zb.idx[Bb + Cb] * 3 + 2]); if (Db < tb - 0.001) Ab.push(zb.idx[Bb], zb.idx[Bb + 1], zb.idx[Bb + 2]); }
for (Fb in zb) Eb[Fb] = zb[Fb]; Eb.idx = Ab; if (/chapa|pintad/i.test(zb.material)) { Eb.tomFixo = true; Eb.cor = "#f2f3f5"; } return Eb;
}).filter(function (zb) { return zb.idx.length; });
var ub = qb.caixaDe(sb), vb = { u0: ub.x0, u1: ub.x1, v0: ub.y0, v1: ub.y1 };
var wb = qb.vista(sb, { eixo: "z", k: pb, janela: vb, px: 5 });
var xb = [];
sb.forEach(function (zb) { if (!/din/i.test(zb.material)) return; for (var Ab = 0; Ab < zb.idx.length; Ab += 3) { var Bb = Infinity, Cb = -Infinity, Db, Eb; for (Db = 0; Db < 3; Db++) { Eb = zb.pos[zb.idx[Ab + Db] * 3 + 1]; Bb = Math.min(Bb, Eb); Cb = Math.max(Cb, Eb); } xb.push([Bb, Cb]); } });
xb.sort(function (zb, Ab) { return zb[0] - Ab[0]; });
var yb = []; xb.forEach(function (zb) { var Ab = yb[yb.length - 1]; if (Ab && zb[0] <= Ab[1] + 0.008) Ab[1] = Math.max(Ab[1], zb[1]); else yb.push([zb[0], zb[1]]); });
yb.reverse();
return { vi: wb, J: vb, filas: yb, bb: ub };
}
function jb(ob, pb, qb, rb) {
var sb = rb.PQ, tb = sb && (sb._qmDados || (sb._qmDados = gb(sb, rb.avaliarFam, rb.Q) || { nao: true }));
if (!tb || tb.nao || !(tb.W > 0 && tb.H > 0)) return null;
var ub = rb.Q, vb = rb.maxH || 360, wb = rb.maxW || 230, xb = Math.min(rb.k || 560, (vb - fb - 8) / tb.H, (wb - 2 * eb) / tb.W);
xb = Math.floor(xb / 10) * 10;
var yb = tb.W * xb, zb = tb.H * xb, Ab = 0.0177 * xb, Bb = tb.mont.capFileira;
var Cb = kb(ub, tb, rb.conta), Db = 0; Cb.forEach(function (cc) { Db += z(cc.s, 2.2, 2 * eb + yb).length * 3.2; });
var Eb = yb + 2 * eb, Fb = 9 + fb + zb + 7 + Db;
if (rb.medir) return { w: Eb, h: Fb, k: xb, doCatalogo: tb.doCatalogo || 0 };
var Gb = sb._qmVista && sb._qmVista.k === xb ? sb._qmVista.g : null; if (!Gb) { Gb = ib(tb, xb); sb._qmVista = { k: xb, g: Gb }; }
x(ob, pb, qb + 3.2, "Montagem do Quadro " + ub.nome, 3.0, { peso: 0.7, cor: db.tinta });
ob.add('<line x1="' + j(pb) + '" y1="' + j(qb + 4.6) + '" x2="' + j(pb + Eb) + '" y2="' + j(qb + 4.6) + '" stroke="' + db.tinta + '" stroke-width="0.35" data-cam="ELE-TAB-FORTE"/>'); ob.traco([[pb, qb + 4.6], [pb + Eb, qb + 4.6]]);
var Hb = pb + eb, Ib = qb + 9 + fb;
d().desenhar(ob, Gb.vi, Hb + (tb.W * xb - Gb.vi.w) / 2, Ib + (tb.H * xb - Gb.vi.h) / 2, { camada: "ELE-QD", corTraco: "#3a404a" });
var Jb = Hb + (tb.W * xb - Gb.vi.w) / 2 - Gb.J.u0 * xb, Kb = Ib + (tb.H * xb - Gb.vi.h) / 2 + Gb.J.v1 * xb;
function Lb(cc) { return Jb + cc * xb; }
function Mb(cc) { return Kb - cc * xb; }
var Nb = f(ub.drs), Ob = {}; Nb.forEach(function (cc, dc) { Ob[cc.id] = "DR" + (Nb.length > 1 ? dc + 1 : ""); });
var Pb = f(tb.mont.itens).filter(function (cc) { return Gb.filas[cc.fileira]; }).map(function (cc) {
var dc = Lb((-Bb / 2 + cc.coluna) * 0.0177), ec = cc.modulos * Ab, fc = Gb.filas[cc.fileira], gc = cc.In > 63 && cc.dim && cc.dim.W ? cc.dim.W * xb : ec; dc += (ec - gc) / 2; ec = gc;
return { it: cc, x: dc, w: ec, top: Mb(fc[1]), base: Mb(fc[0]) };
});
Pb.forEach(function (cc) {
var dc = cc.it, ec = dc.tipo === "disj" ? g(dc.circuito).replace(/^C/, "") : dc.tipo === "geral" ? "Geral" : dc.tipo === "dps" ? "DPS" : dc.tipo === "dr" ? Ob[dc.etiqueta] || "DR" : "";
if (!ec) return;
var fc = Math.min(4.4, 0.0098 * xb), gc = Mb(tb.lig ? tb.yc + tb.lig.q.y[dc.fileira] / 1000 - 0.0125 : 0) , hc = cc.x + 0.4, ic = cc.w - 0.8; if (!tb.lig) gc = cc.base + 1.6;
var jc = y(ec, 2.6) + 0.8 > ic || fc < 3.4 ? 2.0 : 2.6;
v(ob, w(hc, gc, ic, fc), "#ffffff", db.tinta, 0.25);
x(ob, hc + ic / 2, gc + fc / 2, ec, jc, { al: "C", meio: true, peso: 0.7, cor: db.tinta });
});
var Qb = Pb.filter(function (cc) { return cc.it.tipo === "geral"; })[0], Rb = lb(tb);
var Sb = ub.alimentador || {}, Tb = h(Sb.secao) ? i(Sb.secao, Sb.secao % 1 ? 1 : 0) + " mm²" : "seção a conferir", Ub = h(Sb.pe) ? i(Sb.pe, Sb.pe % 1 ? 1 : 0) + " mm²" : "a conferir";
var Vb = "Entrada do alimentador: " + (Qb ? Math.max(1, Qb.it.polos || 1) + " fases" : "fases") + " e neutro " + Tb + ", terra " + Ub;
x(ob, Hb + yb / 2, Ib - 7.6, Vb, 2.2, { al: "C", cor: h(Sb.secao) ? db.tinta : l });
var Wb = [], Xb = [];
if (Qb) Wb.push({ ax: Qb.x + 0.3, ay: (Qb.top + Qb.base) / 2, t: ["Disjuntor geral", Math.max(1, Qb.it.polos || 1) + " polos, " + ((ub.geral && ub.geral.In) || "?") + " A"] });
if (Rb.N) Wb.push({ ax: Lb(Rb.N.x), ay: Mb(Rb.N.y0 + 0.005), t: ["Barra de neutro", "(azul)"] });
var Yb = Rb.DR.filter(function (cc) { return cc.x > 0; })[0] || Rb.DR[0];
if (Yb) (Yb.x > 0 ? Xb : Wb).push({ ax: Lb(Yb.x), ay: Mb((Yb.y0 + Yb.y1) / 2), t: ["Neutro do DR", "barra só dele"] });
if (Rb.PE) Xb.push({ ax: Lb(Rb.PE.x), ay: Mb(Rb.PE.y0 + 0.005), t: ["Barra de terra", "(verde)"] });
var Zb = Pb[Pb.length - 1], _b = Pb.filter(function (cc) { return cc.it.tipo === "reserva"; }), $b = _b[_b.length - 1];
if ($b) Xb.push({ ax: $b.x + $b.w - 0.6, ay: ($b.top + $b.base) / 2, t: ["Reserva com", "tampa cega"] });
if (Gb.filas.length) { var ac = Gb.filas[Gb.filas.length > 1 ? 1 : 0]; Xb.push({ ax: Lb(Bb / 2 * 0.0177) + 1.2, ay: Mb((ac[0] + ac[1]) / 2), t: ["Trilho DIN", "35 mm"] }); }
Xb.push({ ax: Hb + (yb + Gb.vi.w) / 2 - 0.6, ay: Ib + (zb - Gb.vi.h) / 2 + Gb.vi.h * 0.84, t: tb.metal ? ["Caixa metálica", "de embutir"] : ["Caixa de PVC", "de embutir"] });
void Zb;
mb(ob, Wb, pb, Hb, "E", Ib, Ib + zb); mb(ob, Xb, pb + Eb, Hb + yb, "D", Ib, Ib + zb);
var bc = Ib + zb + 4;
Cb.forEach(function (cc) { z(cc.s, 2.2, Eb).forEach(function (dc) { x(ob, pb, bc + 2.2, dc, 2.2, { cor: cc.cor || db.tinta, attr: cc.attr || "" }); bc += 3.2; }); });
return { w: Eb, h: bc - qb, k: xb };
}
function kb(ob, pb, qb) {
var rb = [];
if (ob.dps) rb.push({ s: "DPS classe " + ob.dps.classe + " (" + ob.dps.qtd + " un), Uc " + ob.dps.uc + " V, " + (ob.dps.classe === "I" ? "Iimp " + i(+ob.dps.iimp, 1) : "In " + ob.dps.in) + " kA." });
if (pb.lig) {
var sb = pb.lig.r.secaoGeral, tb = f(pb.lig.r.barrasDR).length;
rb.push({ s: "Ligações: do geral ao DPS, aos DR e aos pentes, " + i(sb, sb % 1 ? 1 : 0) + " mm²." + (tb ? " O neutro de cada DR sai para uma barra só dele." : "") + " Terminal tubular em toda ponta de fio e anilha com o número do circuito." });
var ub = b("EleQuadroFios", "./elequadrofios.js"), vb = ub && ub.lista(pb.lig.r);
if (vb) rb.push({ s: "Terminais tubulares: " + vb.terminais.map(function (zb) { return zb.n + " de " + i(zb.secao, zb.secao % 1 ? 1 : 0) + " mm² (" + zb.cor + ")"; }).join(", ") + ". Anilhas, por faixa do cabo: " + vb.anilhas.map(function (zb) { return zb.n + " " + zb.codigo; }).join(", ") + "." });
f(pb.lig.r.avisos).forEach(function (zb) { rb.push({ s: zb, cor: l }); });
}
var wb = f(pb.mont.itens).filter(function (zb) { return zb.tipo === "geral"; })[0], xb = qb ? qb.total : null;
var yb = qb ? qb.texto.replace(/ · /g, ", ") : f(pb.mont.itens).length + " espaços";
if (pb.doCatalogo) yb = yb.replace(/, quadro de \d+ espaços/, "");
if (wb && ob.geral && wb.modulos > (ob.geral.polos || 1)) yb += ", o geral ocupa " + wb.modulos + " espaços";
rb.push({ s: yb + (pb.doCatalogo ? ". Quadro de " + pb.doCatalogo + " espaços do catálogo, ordem do unifilar." : ". Alavancas, bornes e ordem como no modelo."), attr: xb == null ? "" : ' data-modulos="' + xb + '"' });
return rb;
}
function lb(ob) {
var pb = { DR: [] }, qb = ob.lig; if (!qb) return pb;
function rb(sb, tb, ub, vb) { sb /= 1000; tb = ob.yc + tb / 1000; ub /= 2000; return { x: sb, y0: tb - (vb ? ub : 0.005), y1: tb + (vb ? ub : 0.005) }; }
pb.N = rb(-qb.b.x, qb.b.y, 1000 * (+ob.v.Barra_N || 0.077), qb.b.vert); pb.PE = rb(qb.b.x, qb.b.y, 1000 * (+ob.v.Barra_T || 0.077), qb.b.vert);
pb.DR = f(qb.r.barrasDR).map(function (sb) { var tb = rb(sb.x, sb.y, sb.L, sb.vert); tb.dr = sb.dr; return tb; }); return pb;
}
function mb(ob, pb, qb, rb, sb, tb, ub) {
pb.sort(function (zb, Ab) { return zb.ay - Ab.ay; });
var vb = tb + 2; pb.forEach(function (zb) { zb.y = Math.max(vb, zb.ay - 2.5); vb = zb.y + zb.t.length * 3.1 + 4; });
var wb = ub + 2; for (var xb = pb.length - 1; xb >= 0; xb--) { var yb = pb[xb].t.length * 3.1; if (pb[xb].y + yb > wb) pb[xb].y = wb - yb; wb = pb[xb].y - 4; }
pb.forEach(function (zb) {
var Ab = sb === "E" ? rb - 4 : rb + 4, Bb = sb === "E" ? "D" : "E", Cb = zb.y + 2.2;
zb.t.forEach(function (Eb, Fb) { x(ob, Ab, zb.y + 2.2 + Fb * 3.1, Eb, 2.2, { al: Bb, peso: Fb ? undefined : 0.7, cor: Fb ? db.cinza : db.tinta }); });
var Db = sb === "E" ? rb - 2 : rb + 2;
u(ob, sb === "E" ? Ab + 0.8 : Ab - 0.8, Cb - 0.8, Db, Cb - 0.8, 0.18, db.cinza);
u(ob, Db, Cb - 0.8, zb.ax, zb.ay, 0.18, db.cinza, null, true);
ob.ponto(zb.ax, zb.ay, 0.55, db.tinta);
});
}
var nb = { VERSAO: 1, _int: { malhas: O, tubo: Ja, rotulo: F, ln: u, poli: v, ret: w, T: x, para: A, tituloVista: B, escala: V },
folhas: bb, detalheCaixa: za, polarizacao: Pa, _pecaTomada: Ea, _furosDe: Fa, _caixaEletrica: xa, caixaDoModelo: Qa, perfilDesenho: cb, itensDoProjeto: R, SEQUENCIA: wa, _malhas: O, quadroMontado: jb };
a.ElePranchasDet = nb;
if (typeof module !== "undefined" && module.exports) module.exports = nb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
