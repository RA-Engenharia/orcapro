/*RA:d0ad14a3a88ad7f47f02ad6ad4cc6d4f:f624b2f5a87907d41b49ef2e5d5194c5*/
(function (a) {
"use strict";
function b(fb, gb) { return a[fb] || (typeof require === "function" ? require("./" + gb) : null); }
var c = b("MadMateriais", "madmateriais.js"), d = b("MadDim", "maddim7190.js"), e = b("MadTipologias", "madtipologias.js"), f = b("MadLig", "madligacoes.js");
function g(fb, gb) { try { return b(fb, gb); } catch (hb) { return null; } }
var h = g("MadAuditor", "madauditor.js");
function i(fb, gb) { var hb = Math.pow(10, gb); return Math.round(fb * hb) / hb; }
function j(fb, gb) { return (gb == null ? fb.toFixed(2) : fb.toFixed(gb)).replace(".", ","); }
function k(fb) { for (var gb = 1; gb < arguments.length; gb++) for (var hb in arguments[gb]) if (Object.prototype.hasOwnProperty.call(arguments[gb], hb)) fb[hb] = arguments[gb][hb]; return fb; }
function l(fb) { if (fb == null || typeof fb !== "object") return fb; if (Array.isArray(fb)) return fb.map(l); var gb = {}; Object.keys(fb).forEach(function (hb) { gb[hb] = l(fb[hb]); }); return gb; }
function m(fb) { return [fb[0], fb[1]]; }
function n(fb, gb) { return Math.sqrt(Math.pow(fb[0] - gb[0], 2) + Math.pow(fb[1] - gb[1], 2)); }
var o = [
{ pav: 2, alt: 6, I: [400, 680], II: [400, 680], III: [400, 680], IV: [450, 680], V: [500, 800] },
{ pav: 5, alt: 15, I: [400, 680], II: [400, 680], III: [500, 680], IV: [600, 800], V: [800, 1000] },
{ pav: 10, alt: 30, I: [400, 680], II: [400, 680], III: [500, 750], IV: [600, 950], V: [800, 1150] },
{ pav: 20, alt: 60, I: [400, 680], II: [450, 680], III: [600, 900], IV: [750, 1100], V: [900, 1400] },
{ pav: 30, alt: 90, I: [400, 680], II: [500, 750], III: [650, 950], IV: [800, 1200], V: [1000, 1500] }
];
function p(fb, gb) {
var hb = String(fb.regiao || "V").toUpperCase(), ib = fb.uso || "privativo";
if (ib === "coletivo") return { uso: 1000, seguranca: 1700, regiao: "I a V", linha: "residencial de uso coletivo/comercial/institucional de médio tráfego (até 2 500 pessoas): 1 000 N/m de uso e 1 700 N/m de segurança — NBR 14718:2019, Tab. 1, p. 6 (PDF 12)", assumida: false };
var jb = o.filter(function (kb) { return gb <= kb.alt + 1e-9; })[0] || o[o.length - 1];
if (!jb[hb]) throw new Error("maddeck: região " + hb + " inválida (I a V — NBR 10821-2:2017, Fig. 4)");
return { uso: jb[hb][0], seguranca: jb[hb][1], regiao: hb, assumida: !fb.regiao, linha: "residencial/comercial de uso privativo, " + jb.pav + " pavimentos (até " + jb.alt + " m), região " + hb + ": " + jb[hb][0] + " N/m de uso e " + jb[hb][1] + " N/m de segurança — NBR 14718:2019, Tab. 1, p. 6 (PDF 12)" };
}
var q = {
classe: "mlc:GL24h", umidade: 4, limVao: 300, limBalanco: 150, pesoMLC: 5.0,
tabua: { classe: "nativa:D60", e: 0.021, b: 0.145, gama: 10.0 },
cargas: { sobrecarga: 2.5, concentrada: 1.0, psi0: 0.7, gc2: 2.0 },
lateral: { vento: 0, topoTravado: false, krBase: null, amarracao: { L: null, passo: 0.40, d: 0.012 }, psiVento: 0.6 },
guardaCorpo: { regiao: null, uso: "privativo", h: 1.10, montante: { b: 0.09, h: 0.09, passo: 1.20, classe: "nativa:D60" }, corrimao: { b: 0.04, h: 0.14 }, regua: { b: 0.04, passo: 0.14 },
fixacao: { d: 0.012, z: null, tChapaU: 0.006, apoio: null, arruela: "chapa", fu: 500 }, pesoLinear: 0.40 },
limites: { barrote: { hMax: 0.28 }, viga: { hMax: 0.60, bMax: 0.24 }, pilarete: { max: 0.30 }, pilar: { max: 0.50 }, tabua: [0.021, 0.028, 0.035, 0.045] },
passo: { altura: 0.04, lado: 0.02 }
};
function r(fb) {
var gb = {};
Object.keys(q).forEach(function (hb) { var ib = q[hb]; gb[hb] = (ib && typeof ib === "object" && !Array.isArray(ib)) ? l(ib) : ib; });
Object.keys(fb).forEach(function (hb) {
if (hb.charAt(0) === "_") return;
if (fb[hb] && typeof fb[hb] === "object" && !Array.isArray(fb[hb]) && gb[hb] && typeof gb[hb] === "object") {
gb[hb] = k(gb[hb], fb[hb]);
Object.keys(fb[hb]).forEach(function (ib) { var jb = q[hb] && q[hb][ib]; if (jb && typeof jb === "object" && !Array.isArray(jb) && fb[hb][ib] && typeof fb[hb][ib] === "object") gb[hb][ib] = k(l(jb), fb[hb][ib]); });
} else gb[hb] = fb[hb];
});
if ([1, 2, 3, 4].indexOf(gb.umidade) < 0) throw new Error("maddeck: classe de umidade inválida");
return gb;
}
function s(fb) {
var gb = {};
return function (hb, ib) { var jb = hb + "|" + (ib || ""); return gb[jb] || (gb[jb] = c.perfil2022({ carregamento: hb, umidade: fb.umidade, produto: "serrada", betaC: ib === "mlc" ? 0.1 : undefined, limVao: fb.limVao, limBalanco: fb.limBalanco })); };
}
function t(fb) { return /^mlc:/i.test(fb); }
function u(fb) { return d.vigaFletida(fb); }
function v(fb, gb) { var hb, ib = null, jb = 1e9; for (hb in fb) { var kb = Math.abs(parseFloat(hb) - gb); if (kb < jb) { jb = kb; ib = fb[hb]; } } return jb < 0.02 ? ib : [0, 0]; }
function w(fb, gb) { var hb = fb.slice().sort(function (jb, kb) { return jb - kb; }), ib = []; hb.forEach(function (jb) { if (!ib.length || jb - ib[ib.length - 1] > gb) ib.push(jb); }); return ib; }
function x(fb, gb, hb, ib, jb, kb) {
var lb = gb[0] - fb[0], mb = gb[1] - fb[1], nb = ib[0] - hb[0], ob = ib[1] - hb[1], pb = lb * ob - mb * nb;
if (Math.abs(pb) < 1e-9) return null;
var qb = hb[0] - fb[0], rb = hb[1] - fb[1], sb = (qb * ob - rb * nb) / pb, tb = (qb * mb - rb * lb) / pb, ub = Math.sqrt(lb * lb + mb * mb), vb = Math.sqrt(nb * nb + ob * ob);
if (sb * ub < -jb || sb * ub > ub + jb || tb * vb < -kb || tb * vb > vb + kb) return null;
return { a: Math.min(ub, Math.max(0, sb * ub)), b: Math.min(vb, Math.max(0, tb * vb)) };
}
function y(fb, gb, hb, ib) {
var jb = gb[0] - fb[0], kb = gb[1] - fb[1], lb = Math.sqrt(jb * jb + kb * kb), mb = ((hb[0] - fb[0]) * jb + (hb[1] - fb[1]) * kb) / (lb * lb), nb = fb[0] + mb * jb, ob = fb[1] + mb * kb;
if (mb * lb < -ib || mb * lb > lb + ib) return null;
return n([nb, ob], hb) <= ib ? Math.min(lb, Math.max(0, mb * lb)) : null;
}
function z(fb, gb, hb, ib) {
var jb = k({}, fb.tabua), kb = ib && ib.e ? ib.e : jb.e, lb = jb.b, mb = jb.gama * kb * lb, nb = fb.cargas.sobrecarga * lb, ob = fb.cargas.concentrada, pb = jb.classe;
var qb = u({ L: hb, apoios: [0, hb], G: { d: [[0, hb, mb]] }, Q: { d: [[0, hb, nb]] }, b: lb, h: kb, classe: pb, perfil: gb("longa") });
var rb = u({ L: hb, apoios: [0, hb], G: { d: [[0, hb, mb]] }, Q: { p: [[hb / 2, ob]] }, b: lb, h: kb, classe: pb, perfil: k({}, gb("curta"), { phi: 0 }) });
var sb = Math.max(qb.eta, rb.eta);
return { e: kb, b: lb, vao: hb, classe: pb, distribuida: qb, concentrada: rb, eta: sb, ok: sb <= 1 + 1e-9, governa: qb.eta >= rb.eta ? "carga distribuída (NBR 6120 Tab. 10)" : "carga concentrada isolada",
passos: ["Tábua " + j(lb * 100, 1) + " × " + j(kb * 100, 1) + " cm, " + pb + ", vão entre barrotes " + j(hb) + " m (biapoiada: a favor da segurança). Distribuída: qG = γ·e·b = " + j(mb, 3) + " kN/m, qQ = " + j(fb.cargas.sobrecarga) + " kN/m² · b = " + j(nb, 3) + " kN/m → η = " + j(qb.eta, 3) + " (flexão " + j(qb.eta_flexao, 3) + ", flecha " + j(qb.eta_flecha, 3) + ").",
"Concentrada isolada Qk = " + j(ob) + " kN no meio do vão, sem a distribuída (NBR 6120, 6.2, p. 16 impr.; a Tab. 10 não traz carga concentrada para varandas — valor ADOTADO por analogia com a cobertura, 6.4, p. 30): η = " + j(rb.eta, 3) + "."] };
}
function A(fb, gb) {
var hb = fb.guardaCorpo, ib = p(hb, gb), jb = 1.0;
return { c: ib, Fseg: ib.seguranca / 1000, Fuso: ib.uso / 1000, F6120: jb, Fliga: Math.max(ib.seguranca / 1000, jb) };
}
function B(fb, gb, hb) {
var ib = fb.guardaCorpo, jb = ib.montante, kb = jb.passo, lb = ib.h, mb = { dados: hb, itens: [], avisos: [] };
var nb = hb.Fseg * kb, ob = nb * lb;
var pb = d.barra2022({ N: 0, My: ob, Mz: 0, Vy: nb, Vz: 0, T: 0, b: jb.b, h: jb.h, L0y: 1, L0z: 1, L1: 0, classe: jb.classe, perfil: gb("curta") });
var qb = gb("curta"), rb = c.resistencias2022(jb.classe, qb), sb = rb.E0m * 1e3 * jb.b * Math.pow(jb.h, 3) / 12;
var tb = hb.Fuso * kb * Math.pow(lb, 3) / (3 * sb) * 1000;
mb.montante = { Fd: nb, Md: ob, eta: pb.eta, ok: pb.ok, governa: pb.governa, passos: ["Montante " + j(jb.b * 100, 0) + "×" + j(jb.h * 100, 0) + " cm (" + jb.classe + ") a cada " + j(kb) + " m, h = " + j(lb) + " m (NBR 14718, 4.4.1.1, p. 8): " + hb.c.linha + ".",
"Carga de segurança por montante Fd = " + j(hb.Fseg, 3) + " kN/m × " + j(kb) + " m = " + j(nb, 3) + " kN (já é 1,7 × a de uso, 5.1.2, p. 14: sem γ adicional); Md = Fd·h = " + j(ob, 3) + " kN·m. η da seção = " + j(pb.eta, 3) + " (" + pb.governa + ")."].concat(pb.verif.reduce(function (Bb, Cb) { return Bb.concat(Cb.passos); }, [])) };
mb.deslocamento = { mm: tb, limite: 25, eta: tb / 25, ok: tb <= 25 + 1e-9, passos: ["Deslocamento do topo com a carga de USO (5.1.1, p. 14): δ = Fu·h³/(3·E·I) = " + j(hb.Fuso * kb, 3) + "·" + j(lb, 2) + "³/(3·" + j(sb, 1) + ") = " + j(tb, 1) + " mm ≤ 25 mm → η = " + j(tb / 25, 3) + " (rigidez da ligação não incluída: ensaio de protótipo, 4.5.1, p. 12)."] };
var ub = ib.corrimao, vb = hb.Fseg * kb * kb / 8, wb = ub.h * ub.b * ub.b / 6, xb = vb / wb / 1e3, yb = c.resistencias2022(jb.classe, qb).fmd, zb = xb / yb;
mb.corrimao = { eta: zb, ok: zb <= 1 + 1e-9, passos: ["Corrimão " + j(ub.b * 100, 0) + "×" + j(ub.h * 100, 0) + " cm biapoiado entre montantes (vão " + j(kb) + " m): M = F·s²/8 = " + j(vb, 3) + " kN·m, σ = M/W = " + j(xb, 2) + " MPa ≤ fm,d = " + j(yb, 2) + " MPa → η = " + j(zb, 3) + "."] };
var Ab = ib.regua.passo - ib.regua.b;
mb.reguas = { vaoLivre: Ab, limite: 0.11, ok: Ab <= 0.11 + 1e-9, altura: lb, alturaOk: lb >= 1.10 - 1e-9, passos: ["Réguas verticais " + j(ib.regua.b * 100, 0) + " cm a cada " + j(ib.regua.passo * 100, 0) + " cm: vão livre " + j(Ab * 100, 1) + " cm ≤ 11 cm (4.4.2.1, p. 10); altura " + j(lb) + " m ≥ 1,10 m (4.4.1.1, p. 8)."] };
return mb;
}
function C(fb, gb, hb, ib, jb, kb, lb) {
var mb = fb.guardaCorpo, nb = mb.fixacao, ob = mb.montante, pb = ob.passo, qb = mb.h, rb = nb.d, sb = Math.max(4 * rb, 0.05), tb = nb.z != null ? nb.z : Math.min(0.14, jb - 2 * sb);
var ub = { d: rb, z: tb, passos: [], ok: true, eta: 0 };
if (!(tb >= 3 * rb - 1e-9)) { ub.ok = false; ub.eta = Infinity; ub.passos.push("Viga de borda alta demais para 2 parafusos Ø" + j(rb * 1000, 0) + ": z = " + j(tb * 100, 1) + " cm < 3d."); return ub; }
var vb = gb("curta"), wb = gb("longa"), xb = c.classe2022(fb.classe), yb = c.resistencias2022(fb.classe, vb), zb = c.resistencias2022(fb.classe, wb);
var Ab = hb.Fliga * pb, Bb = kb + sb, Cb = qb + Bb + tb, Db = Ab * Cb, Eb = Db / tb, Fb = Eb + Ab * 0;
var Gb = nb.fu, Hb = Math.PI / 4 * Math.pow(rb * 1000 * 0.9, 2) , Ib = f.chumbadorFtRd(Gb, Hb, 1.25);
var Jb = yb.fc90d, Kb = Math.PI / 4 * (Math.pow(3 * rb * 1000, 2) - Math.pow(rb * 1000 + 1, 2));
var Lb = function (mc) { return f.alfaN(mc); };
var Mb, Nb, Ob, Pb = null, Qb = (mb.pesoLinear + fb.cargas.gc2) * pb * 1.4, Rb = Qb / 2, Sb = f.chapasExternas(rb, ib, Math.PI / 2, xb.rhok, Gb, 0.006, "conifera"), Tb = Sb * vb.kmod / 1.4;
function Ub(mc) { var nc = mc === "3d" ? Kb : Math.pow(mc * 1000, 2) - Math.pow(rb * 1000 + 1, 2), oc = mc === "3d" ? 3 * rb * 100 : mc * 100; return { A: nc, R: Math.min(Jb * Lb(oc), 0.25 * yb.fc0d * Lb(oc)) * nc / 1000, aCm: oc }; }
function Vb(mc) { return Eb / Math.min(mc.R, Ib) + Rb / Tb; }
if (nb.arruela === "3d") { Mb = "3d"; var Wb = Ub("3d"); Nb = Wb.A; Ob = Wb.R; }
else {
Mb = nb.apoio != null ? nb.apoio : null;
if (Mb == null) { for (var Xb = 0.05; Xb <= 0.30001; Xb += 0.01) { if (Vb(Ub(Xb)) <= 1 + 1e-9) { Mb = i(Xb, 2); break; } } if (Mb == null) Mb = 0.30; }
var Yb = Ub(Mb); Nb = Yb.A; Ob = Yb.R;
}
var Zb = 1, _b = Eb / Zb, $b = _b / Ob, ac = _b / Ib;
if (Mb !== "3d") { var bc = _b * 1000 / Nb, cc = (Mb * 1000 - rb * 1000 - 2) / 2; Pb = cc * Math.sqrt(3 * bc / (250 / 1.1)); }
var dc = Rb / Tb, Vb = Math.max(_b / Math.min(Ob, Ib) + Rb / Tb, 0), ec = Math.max($b, ac, Vb);
var fc = Ab * (qb + Bb + tb / 2), gc = lb && lb.hBarrote || 0.16, hc = fc / gc, ic = f.PARAFUSOS["WT-T-8,2"], jc = f.roscaRaxd({ Rk_ref: ic.RaxK_cruzado150, lefRef: ic.lefRef, lefA: 100, lefB: 100, kmod: vb.kmod }).Rd, kc = Math.max(2, Math.ceil(hc / jc)), lc = hc / (kc * jc);
ub.passos = [
"Fixação do montante (NBR 14718, 4.4.3.1, p. 12: ancoragem dimensionada para o desempenho): maior entre a carga de segurança (" + j(hb.Fseg, 3) + " kN/m) e a força da NBR 6120 Tab. 12 (" + j(hb.F6120, 1) + " kN/m a 1,1 m, p. 27) = " + j(hb.Fliga, 3) + " kN/m × " + j(pb) + " m = " + j(Ab, 3) + " kN por montante, aplicada a " + j(qb) + " m.",
"Binário nos 2 parafusos Ø" + j(rb * 1000, 0) + " em prumo (z = " + j(tb * 100, 1) + " cm, parafuso de cima a " + j(Bb * 100, 1) + " cm abaixo do piso): M = Pk·(h + a + z) = " + j(Ab, 3) + "·" + j(Cb, 3) + " = " + j(Db, 3) + " kN·m; tração do parafuso de cima T = M/z = " + j(Eb, 2) + " kN.",
"Arruela/chapa de apoio do lado oposto: " + (Mb === "3d" ? "arruela mínima 3d = " + j(3 * rb * 1000, 0) + " mm (9.2.1, p. 80 impr.)" : "chapa " + j(Mb * 1000, 0) + " × " + j(Mb * 1000, 0) + " mm") + ", A = " + j(Nb, 0) + " mm²; embutimento ⊥ à fibra Rd = min(fc90,d; 0,25·fc0,d)·αn·A = " + j(Ob, 2) + " kN → η = " + j($b, 3) + (Pb != null ? "; espessura mínima da chapa " + j(Pb, 1) + " mm (adotar ≥ 8 mm)." : "."),
"Tração do aço: Ft,Rd = 0,9·fu·As/γ = " + j(Ib, 2) + " kN → η = " + j(ac, 3) + ". Cortante vertical por parafuso (peso do guarda-corpo + 2 kN/m da nota j, p. 26): Fv = " + j(Rb, 2) + " kN ≤ Rd = " + j(Tb, 2) + " kN (chapas externas, 7.3) → η = " + j(dc, 3) + "; interação linear Ft/Rt + Fv/Rv = " + j(Vb, 3) + ".",
"Bloqueio entre barrotes na linha do montante (torção da viga de borda): Mt = " + j(fc, 2) + " kN·m, F = Mt/hb = " + j(hc, 2) + " kN → " + kc + " parafusos de rosca total (Rax,d = " + j(jc, 2) + " kN) → η = " + j(lc, 3) + "."];
ub.eta = Math.max(ec, lc); ub.ok = ub.eta <= 1 + 1e-9;
k(ub, { Pk: Ab, T: Eb, M: Db, lado: Mb, apoioA: Nb, Rarr: Ob, etaArr: $b, etaAco: ac, etaV: dc, inter: Vb, tChapaReq_mm: Pb, bloqueio: { F: hc, n: kc, eta: lc }, nMontante: null });
return ub;
}
function D(fb, gb, hb) {
var ib = fb.vento, jb = g("AcoVento", "acovento.js"); if (!ib || !jb) return null;
var kb = ib.local || {}, lb = Number(kb.v0), mb = "informado", nb = null;
if (!isFinite(lb) || kb.v0 == null || kb.v0 === "") {
lb = NaN; nb = g("AcoIsopletas", "acoisopletas.js");
var ob = Number(kb.lat), pb = Number(kb.lon);
if (nb && typeof nb.v0 === "function" && kb.lat != null && kb.lon != null && isFinite(ob) && isFinite(pb)) { try { var qb = nb.v0(ob, pb); if (qb && isFinite(qb.v0Adotado)) { lb = qb.v0Adotado; mb = "mapa de isopletas (" + j(ob, 3) + "; " + j(pb, 3) + ")"; } } catch (zb) { lb = NaN; } }
}
var rb = String(ib.categoria || "").toUpperCase(), sb = Number(ib.grupoS3 || 20233);
if (!isFinite(lb) || !rb) return null;
var tb = jb.classePorDimensao(hb), ub = jb.fatorS1(ib.s1 || { tipo: "plano" }, gb), vb = jb.fatorS2(rb, tb, gb), wb = jb.fatorS3(sb);
if (!ub || ub.erro || !vb || !wb) return null;
var xb = lb * ub.valor * vb.valor * wb.valor, yb = 0.613 * xb * xb / 1000;
return { q: yb, v0: lb, s1: ub.valor, s2: vb.valor, s3: wb.valor, vk: xb, z: gb, classe: tb, categoria: rb, grupoS3: sb, origem: mb,
texto: "V0 = " + j(lb, 1) + " m/s (" + mb + "); S1 = " + j(ub.valor, 3) + "; S2 = " + j(vb.valor, 3) + " (categoria " + rb + ", classe " + tb + ", z = " + j(gb, 2) + " m do terreno ao topo do guarda-corpo/pilarete); S3 = " + j(wb.valor, 2) + " (grupo " + wb.grupo + " da NBR 6123:" + wb.edicao + "); Vk = " + j(xb, 1) + " m/s; q = 0,613·Vk² = " + j(yb, 3) + " kN/m² (NBR 6123; V0, S1 e S2 com os mesmos valores nas edições de 1988 e 2023)", avisoS3: jb.avisoS3 ? jb.avisoS3(sb) : "" };
}
function E(fb, gb, hb, ib) {
var jb = 4 * fb / gb, kb = (hb + jb / 2) / (2 * hb + jb / 2), lb = hb * gb / fb, mb = Math.PI / 2, nb = Math.PI, ob = function (rb) { return Math.tan(rb) + rb / lb; }, pb, qb;
if (ib != null && isFinite(ib) && ib > 0) return F(fb, gb, hb, ib);
if (!(lb > 1e-9)) return { razao: 1, beta: 2, nu: Math.PI / 2, kappa: 0 };
for (qb = 0; qb < 80; qb++) { pb = (mb + nb) / 2; if (ob(pb) < 0) mb = pb; else nb = pb; }
return { razao: kb, beta: Math.PI / ((mb + nb) / 2), nu: (mb + nb) / 2, kappa: lb };
}
function F(fb, gb, hb, ib) {
var jb = 2 * fb / gb, kb = ib * (jb + hb) / (jb + ib), lb = kb / (kb + hb), mb = 6 * fb / (gb * ib), nb = hb > 1e-9 ? Math.min(6 * fb / (gb * hb), 1e9) : 1e9;
function ob(zb) { return (mb * nb * zb * zb - 36) / (6 * (mb + nb)) - zb / Math.tan(zb); }
var pb = 1e-4, qb = pb, rb = ob(pb), sb = (Math.PI - 2e-6) / 4000, tb, ub = null, vb = null;
for (tb = 1; tb <= 4000; tb++) { qb = pb + sb; var wb = ob(qb); if (rb < 0 && wb >= 0 && Math.abs(qb - Math.PI / 2) > 1e-9) { ub = pb; vb = qb; break; } pb = qb; rb = wb; }
if (ub == null) { ub = Math.PI - 1e-3; vb = Math.PI - 1e-6; }
for (tb = 0; tb < 80; tb++) { var xb = (ub + vb) / 2; if (ob(xb) < 0) ub = xb; else vb = xb; }
var yb = (ub + vb) / 2;
return { razao: lb, beta: Math.PI / yb, nu: yb, kappa: hb * gb / fb, Kb: ib, comMolaBase: true };
}
var G = {};
function H(fb, gb) { var hb = gb * Math.PI / 180; return { a1: (4 + 3 * Math.abs(Math.cos(hb))) * fb, a2: 4 * fb, a3t: Math.max(7 * fb, 0.08), a4: Math.max((2 + 2 * Math.abs(Math.sin(hb))) * fb, 3 * fb), a4c: 3 * fb }; }
function I(fb, gb, hb, ib, jb) {
jb = jb || 0.12; var kb = [fb, Math.round(gb * 1e4), Math.round(hb * 1e4), ib, Math.round(jb * 1e4)].join("|"); if (G[kb]) return G[kb];
var lb = Math.SQRT2, mb = H(gb, 0), nb = H(gb, 45), ob = jb / 2 - Math.max(mb.a4, mb.a4c), pb = hb / 2 - Math.max(nb.a4, nb.a4c), qb = 0.004, rb = [], sb, tb;
function ub(zb, Ab) { return ib === "p" ? { u: zb, v: Ab, a: (zb + Ab) / lb, b: (zb - Ab) / lb } : { u: zb, v: Ab, a: (Ab - zb) / lb, b: (-zb - Ab) / lb }; }
function vb(zb, Ab) { return (Math.abs(zb.u - Ab.u) >= mb.a1 - 1e-9 || Math.abs(zb.v - Ab.v) >= mb.a2 - 1e-9) && (Math.abs(zb.a - Ab.a) >= nb.a1 - 1e-9 || Math.abs(zb.b - Ab.b) >= nb.a2 - 1e-9); }
if (ob >= 0 && pb >= 0) for (sb = -0.30; sb <= 0.50 + 1e-9; sb += qb) for (tb = -ob; tb <= ob + 1e-9; tb += qb) { var wb = ub(sb, tb); if (Math.abs(wb.b) <= pb + 1e-9) rb.push(wb); }
var xb = [], yb = 0;
(function zb(Ab, Bb) {
if (Ab.length > xb.length) xb = Ab.slice(); if (xb.length >= fb || yb++ > 300000) return;
for (var Cb = Bb; Cb < rb.length; Cb++) { if (Ab.length + (rb.length - Cb) <= xb.length) return; var Db = rb[Cb]; if (Ab.every(function (Eb) { return vb(Db, Eb); })) { Ab.push(Db); zb(Ab, Cb + 1); Ab.pop(); if (xb.length >= fb) return; } }
})([], 0);
return (G[kb] = { pos: xb.map(function (zb) { return { u: zb.u, v: zb.v }; }), n: xb.length, tM: mb, tP: nb });
}
function J(fb, gb, hb) {
hb = hb || {}; var ib = hb.d || 0.012, jb = hb.bPil || 0.16, kb = hb.hViga || 0.24, lb = gb || 0.9, mb = I(fb, ib, jb, "p", hb.hMF), nb = I(fb, ib, kb, "v", hb.hMF), ob = mb.tM;
var pb = mb.n >= fb && nb.n >= fb, qb = mb.pos.slice(0, fb), rb = function (Ab) { if (!Ab.length) return 0; var Bb = Math.min.apply(null, Ab.map(function (Cb) { return Cb.u; })); return Math.max(0, ob.a3t - Bb); };
var sb = nb.pos.slice(0, fb), tb = rb(qb), ub = rb(sb), vb = function (Ab) { return Ab.length ? Math.max.apply(null, Ab.map(function (Bb) { return Bb.u; })) - Math.min.apply(null, Ab.map(function (Bb) { return Bb.u; })) : 0; };
var wb = Math.max(vb(qb), vb(sb)) + ob.a3t, xb = lb + tb + ub, yb = {}; qb.forEach(function (Ab) { yb[Math.round(Ab.v * 1e4)] = 1; });
var zb = Math.max(1, Object.keys(yb).length);
return { n: fb, d: ib, dupla: true, planos: 2, nc: zb, nr: Math.ceil(fb / zb), a1: ob.a1, a2: ob.a2, a3: ob.a3t, a4: Math.max(ob.a4, ob.a4c), compPonta: wb, Lmf: lb, Lpeca: xb, sobraPilar: tb, sobraViga: ub, pos: qb, posViga: sb, nMaxPilar: I(40, ib, jb, "p", hb.hMF).n, nMaxViga: I(40, ib, kb, "v", hb.hMF).n, bPil: jb, hViga: kb,
tabPilar: mb.tP, cabe: pb && 2 * wb + 0.10 <= xb + 1e-9 };
}
function K(fb, gb, hb, ib, jb) {
var kb = J(fb.n, 0.9, { d: fb.d, bPil: gb, hViga: hb, hMF: jb }), lb = Math.SQRT2, mb = kb.pos.map(function (ob) { return (ob.u + ob.v) / lb; }), nb = mb.length ? Math.max(0, -Math.min.apply(null, mb)) : 0;
return { arr1: kb, arr2: kb, delta: 0, zdMax: nb, c2: 0.9 / lb, Lmf2: 0.9, cabe: kb.cabe, travH: ib };
}
function L(fb, gb, hb, ib, jb, kb, lb) {
var mb = 0.05, nb = fb.p0[0], ob = fb.p0[1], pb = null;
kb.filter(function (qb) { return Math.abs(qb - nb) > 0.30 && Math.abs(qb - nb) <= 2.0 + 1e-9; }).sort(function (qb, rb) { return Math.abs(qb - nb) - Math.abs(rb - nb); }).forEach(function (qb) {
if (pb) return;
var rb = lb.some(function (vb) { return vb.id !== fb.id && (vb.p0[0] - nb) * (vb.p0[0] - qb) < -1e-6 && Math.abs(vb.p0[1] - ob) < gb / 2 + jb / 2 + 0.02; }), sb = lb.some(function (vb) { return Math.abs(vb.p0[0] - qb) < 1e-3 && Math.abs(vb.p0[1] - ob) < gb / 2 + jb / 2 + 0.02; });
if (rb) return;
var tb = Math.abs(qb - nb) - (gb / 2 + mb) - ((sb ? gb / 2 : ib / 2) + mb), ub = hb - (gb / 2 + mb); if (ub >= 0.05 && ub <= tb - 0.10) pb = { xj: qb, sinal: qb > nb ? 1 : -1, Lt: tb, a: ub, noJ: sb };
});
return pb;
}
function M(fb, gb, hb) { return Math.abs(fb - gb) >= hb / 2 + 0.025 - 1e-9; }
function N(fb) { return (fb.pilarete && fb.pilarete.travH) || (fb.pilar && fb.pilar.travH) || 0.16; }
function O(fb) { var gb = fb.pilar || {}, hb = fb.pilarete || {}; return { b: gb.mfB || hb.mfB || 0.06, h: gb.mfH || hb.mfH || 0.12 }; }
function P(fb) { var gb = (fb.pilar && fb.pilar.mfParafusos) || (fb.pilarete && fb.pilarete.mfParafusos) || 2, hb = (fb.pilar && fb.pilar.mfD) || (fb.pilarete && fb.pilarete.mfD) || 0.012; return { n: gb, d: hb }; }
var Q = 0.9 / Math.SQRT2, R = 0.15, S = 0.10, T = 0.30, U = 0.06, V = 0.10, W = 205, X = 0.36;
function Y(fb, gb, hb, ib) {
var jb = s(fb)("curta", "mlc"), kb = c.classe2022(fb.classe);
return f.pinosAxiais(k({}, f.PADRAO, { kmod: jb.kmod, rhok: kb.rhok }), "viga × pilarete (chapa interna 6 mm + pinos)", 0.001, gb, hb, ib, 0.006);
}
function Z(fb, gb, hb, ib, jb) {
var kb = s(fb)("curta", "mlc"), lb = c.classe2022(fb.classe);
return f.pinosAxiais(k({}, f.PADRAO, { kmod: kb.kmod, rhok: lb.rhok }), "estribo × travessa (chapa interna 6 mm + pinos)", gb, hb, ib, jb, 0.006);
}
var _ = {};
function $(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = hb.secao.tipo === "circ", ob = nb ? hb.secao.d : hb.secao.b, pb = [nb ? "c" : "q", Math.round(ob * 1e4), ib, Math.round(jb * 100), Math.round(kb * 10), Math.round(lb * 100), Math.round((mb || 0) / 10)].join("|");
if (_[pb]) return _[pb];
var qb = gb("curta", ""), rb = c.classe2022(ib), sb = k({}, f.PADRAO, { kmod: qb.kmod, rhok: rb.rhok, k90Tipo: rb.grupo === "dicotiledonea" ? "folhosa" : "conifera", dBase: 0.012 });
var tb = { secoes: { T: { b: 0.1, h: 0.2 }, V: { b: 0.2 }, VG: { b: 0.1, h: 0.2 }, P: nb ? { forma: "circular", d: ob } : { forma: "quadrado", b: ob, h: ob } }, reacoes: { B0: { Nmax: Math.max(kb, 0.01), Nmin: 0, Hmax: Math.max(lb, 0.01), Mmax: Math.max(jb, 0.001) } },
lig: { tercaV: { Tmax: 0.1, Cmax: 0.1, Hmax: 0.1 }, pilarTopo: { Tmax: 0.1, Cmax: 0, Hmax: 0.1 }, escora: { Nmax: 0.1 }, bloqueador: { Nmax: 0.1 }, verga: { Vmax: 0.1, Vy: 0.1, Vz: 0.1, Nmax: 0.1 }, pendural: 0.1 }, fitaNmax: 0.1, hV: 0.3, cfg: sb };
var ub;
try {
var vb = f.pacoteT1(tb), wb = vb.base || {}, xb = [], yb = vb.rigidezBase ? vb.rigidezBase.KthetaPinos : null;
var zb = function (Rb, Sb) { if (Sb) xb.push({ nome: Rb, eta: Sb.eta == null ? 0 : Sb.eta, ok: Sb.ok !== false && (Sb.eta == null || Sb.eta <= 1 + 1e-9) }); };
zb("pinos madeira–chapa", wb); zb("geometria da base em cruz", wb.cruz); zb("flexão da chapa", wb.chapa);
var Ab = nb ? ob * 0.85 : ob, Bb = 0.012, Cb = Math.max(0.02, (wb.centroGrupo ? Ab / 2 - wb.centroGrupo.a : 4 * Bb)), Db = Math.min(0.9, Cb / Ab), Eb = 0;
((wb.a1PorPino && wb.a1PorPino.pinos) || []).forEach(function (Rb) { Eb += Rb.F * Math.abs(Math.sin(Rb.alfa_graus * Math.PI / 180)); });
if (!Eb && wb.Fmax) Eb = wb.Fmax * (wb.n || 1);
Eb = Eb / 2 + Math.max(0, lb || 0) / 2;
var Fb = f.fendilhamentoF90Rk(Ab, Cb, Ab), Gb = Fb * qb.kmod / 1.4, Hb = Eb / Gb, Ib = f.PARAFUSOS["WT-T-8,2"], Jb = f.roscaRaxd({ Rk_ref: Ib.RaxK_cruzado150, lefRef: Ib.lefRef, lefA: 100, lefB: 100, kmod: qb.kmod }).Rd, Kb = (1 - 3 * Db * Db + 2 * Math.pow(Db, 3)) * Eb, Lb = null, Mb = Hb;
if (Hb > 1) { var Nb = Math.max(2, Math.ceil(Kb / Jb)); Nb += Nb % 2; Lb = { parafusos: Nb, Rax_d: Jb, Ft90_d: Kb, ok: Nb <= 12, eta: Kb / (Nb * Jb) }; Mb = Lb.ok ? Lb.eta : Hb; }
xb.push({ nome: "fendilhamento F90 (7.1.1)", eta: Mb, ok: Hb <= 1 || (Lb && Lb.ok) });
var Ob = xb.reduce(function (Rb, Sb) { return Math.max(Rb, isFinite(Sb.eta) ? Sb.eta : 99); }, 0), Pb = xb.every(function (Rb) { return Rb.ok; }) && !!wb.ok;
var Qb = (Pb && yb != null) ? f.emSerie([yb, mb || null]) : null;
ub = { ok: Pb, eta: wb.ok ? Ob : 99, grupo: wb.ok ? { n: wb.n, nc: wb.nc, nr: wb.nr, d: wb.d, a1: wb.a1, a3: wb.a3, comprimento: wb.comprimento, chapaLarg_mm: wb.chapa ? wb.chapa.largura_mm : null } : null, Ktheta: Qb, Kpinos: yb, Kchumb: mb || null, verificacoes: xb, f90: { Fperp: Eb, F90Rd: Gb, he_mm: Cb * 1000, eta: Hb, reforco: Lb }, base: wb,
passos: ["Base engastada, ligação madeira–chapa (pacote de base da T1): " + (wb.ok ? wb.nc + " colunas × " + wb.nr + " linhas = " + wb.n + " pinos Ø" + Math.round(wb.d * 1000) + ", a1 = " + j(wb.a1 * 1000, 0) + " mm, a3 = " + j(wb.a3 * 1000, 0) + " mm, η = " + j(wb.eta, 3) : "SEM SOLUÇÃO / RECUSADA: " + ((wb.cruz && wb.cruz.passos && wb.cruz.passos[0]) || "pilarete pequeno demais para a chapa em cruz")) + "; geometria da cruz η = " + (wb.cruz && isFinite(wb.cruz.eta) ? j(wb.cruz.eta, 3) : "∞") + "; flexão da chapa η = " + (wb.chapa ? j(wb.chapa.eta, 3) : "-") + ".",
"Fendilhamento (7.1.1): F⊥ = " + j(Eb, 2) + " kN (metade da soma em módulo das componentes ⊥ à fibra dos pinos, que o binário empurra para cada face, + Hd/2 = " + j(Math.max(0, lb || 0) / 2, 2) + " kN do cortante, que empurra todos os pinos para a mesma face) contra F90,Rd = 14·b·√(he/(1 − he/h))·kmod/γ = " + j(Gb, 2) + " kN (he = " + j(Cb * 1000, 0) + " mm) → η = " + j(Hb, 3) + (Lb ? "; REFORÇO por " + Lb.parafusos + " parafusos de rosca total ⊥ (Ft,90 = " + j(Kb, 2) + " kN ≤ " + Lb.parafusos + " × " + j(Jb, 2) + " kN, η = " + j(Lb.eta, 3) + ")" : "") + ".",
Qb != null ? "Rigidez da base: Kθ,pinos = " + j(yb, 0) + " kN·m/rad (Ku = 2/3·Kser, chapa interna = 2 planos de corte, Σr²) em série com os chumbadores (" + j(mb || 0, 0) + ") → Kθ = " + j(Qb, 0) + " kN·m/rad, usado no β do pórtico." : "Rigidez da base indisponível (ligação não verificada): o engaste NÃO está provado."] };
} catch (Rb) {
ub = { ok: false, eta: 99, Ktheta: null, verificacoes: [{ nome: "base madeira–chapa", eta: 99, ok: false }], passos: ["Base engastada: a ligação madeira–chapa não pôde ser dimensionada (" + String(Rb && Rb.message || Rb).slice(0, 120) + ")."] };
}
_[pb] = ub; return ub;
}
var aa = [[0, 2.0], [0.2, 1.8], [0.3, 1.7], [0.5, 1.6], [0.7, 1.6], [0.9, 1.8], [1.0, 2.0]], ba = [[0.5, 0.2], [1, 0.3], [2, 0.4], [3, 0.5], [4, 0.6], [5, 0.7], [6, 0.8], [7, 1.0]];
function ca(fb, gb) { var hb; if (gb <= fb[0][0]) return fb[0][1]; for (hb = 1; hb < fb.length; hb++) if (gb <= fb[hb][0]) return fb[hb - 1][1] + (fb[hb][1] - fb[hb - 1][1]) * (gb - fb[hb - 1][0]) / (fb[hb][0] - fb[hb - 1][0]); return fb[fb.length - 1][1]; }
function da(fb) { return ca(aa, Math.min(1, Math.max(0, fb))); }
function ea(fb, gb) { var hb = ca(ba, gb), ib = Math.min(1, Math.max(0, fb)); return ib >= 0.6 ? hb : Math.min(1, 1.1 - (1.1 - hb) * ib / 0.6); }
function fa(fb, gb, hb, ib) {
var jb = fb.guardaCorpo, kb = gb.Lmax * 1.0, lb = 0, mb = 0, nb = 0, ob = 0, pb = (hb.tabua || fb.tabua.e) + ib.hBarr + ib.hViga, qb = Math.max(ib.maxX - ib.minX, ib.maxY - ib.minY), rb = jb.regua.b / jb.regua.passo;
var sb = 0; (ib.pils || []).forEach(function (Hb) { var Ib = Hb.h_livre != null ? Hb.h_livre : Math.abs(Hb.p1[2] - Hb.p0[2]), Jb = Hb.secao.tipo === "circ" ? Hb.secao.d : Math.max(Hb.secao.b, Hb.secao.h); sb = Math.max(sb, Ib); ob += Ib * Jb; });
var tb = sb + pb + (gb.temGC ? jb.h : 0), ub = D(fb, tb, Math.max(qb, tb)), vb = ub ? ub.q : (fb.lateral.vento || 0), wb = ub ? "NBR 6123 (acovento)" : (vb > 0 ? "pressão informada" : "");
var xb = Math.min(1, ((jb.h - jb.corrimao.h) * rb + jb.corrimao.h) / jb.h), yb = gb.temGC ? da(xb) : 0, zb = (gb.temGC && (gb.n || 1) >= 2) ? ea(xb, qb / jb.h) : 0, Ab = da(1.0), Bb = zb > 0 ? 2 : 1;
if (vb > 0) { mb = gb.temGC ? gb.Lmax * (jb.h * rb + jb.corrimao.h) : 0; nb = qb * pb; lb = vb * (yb * (1 + zb) * mb + Ab * nb); }
var Cb = kb + fb.lateral.psiVento * lb, Db = lb + fb.cargas.psi0 * kb, Eb = lb > 0 ? Math.max(Cb, Db) : kb, Fb = vb > 0 ? vb * ob : 0;
var Gb = vb <= 0 ? "; vento NÃO considerado." : "; vento: " + (ub ? ub.texto : "pressão informada " + j(vb) + " kN/m²") + "; coeficiente de arrasto pela NBR 6123:1988, 7.5, Fig. 6 (p. 27, lida na imagem): guarda-corpo vazado com índice de área exposta φ = Ae/A = " + j(xb, 3) + " → Ca = " + j(yb, 2) + (Bb > 1 ? "; trecho de SOTAVENTO paralelo pela 7.6/Fig. 8 (p. 29): e/h = " + j(qb / jb.h, 1) + ", η = " + j(zb, 2) + " → Ca,2 = Ca·(1 + η) = " + j(yb * (1 + zb), 2) : "; um só trecho de guarda-corpo declarado (sem sotavento)") + "; faixa lateral do deck tratada como placa maciça (φ = 1 da Fig. 6, Ca = " + j(Ab, 2) + ": limite superior, a favor da segurança) sobre o guarda-corpo vazado (" + j(mb, 1) + " m²) e a faixa lateral (" + j(nb, 1) + " m²): Hv = " + j(vb, 3) + " × (" + j(yb * (1 + zb), 2) + " × " + j(mb, 1) + " + " + j(Ab, 2) + " × " + j(nb, 1) + ") = " + j(lb, 2) + " kN no nível do deck; combinação: máx(Hg + " + j(fb.lateral.psiVento, 1) + "·Hv; Hv + " + j(fb.cargas.psi0, 1) + "·Hg) = " + j(Eb, 2) + " kN (ψ0 do vento 0,6 adotado, NBR 8681:2003 — tabela não conferida na biblioteca). Vento nos próprios pilaretes (Ca = 1,0 ADOTADO, sem figura da norma para o prisma isolado: a confirmar pelo RT; área " + j(ob, 1) + " m²): " + j(Fb, 2) + " kN, aplicado a meia altura de cada pilarete (momento na base = força × h/2; metade da força vai ao topo, às mãos-francesas/amarração)";
return { Hg: kb, Hw: lb, CaGC: yb, etaGC: zb, CaDeck: Ab, phiGC: xb, qv: vb, Agc: mb, Adeck: nb, Apil: ob, zTopo: tb, vento: ub, origemQ: wb, Hpil: Fb, c1: Cb, c2: Db, H: Eb, passos: ["Força horizontal no deck " + hb.id + ": pessoas no guarda-corpo Hg = 1,0 kN/m × " + j(gb.Lmax) + " m = " + j(kb, 2) + " kN (NBR 6120:2019, Tab. 12, p. 27)" + Gb] };
}
function ga(fb, gb, hb, ib, jb, kb) {
var lb = fb.lateral.amarracao, mb = lb.L != null ? lb.L : Math.max(0.5, Math.min(jb.maxX - jb.minX, jb.maxY - jb.minY)), nb = lb.passo, ob = lb.d, pb = Math.max(2, Math.ceil(mb / nb) + 1), qb = 1.4 * ib.H, rb = qb / pb;
var sb = gb("curta", "mlc"), tb = c.resistencias2022(fb.classe, sb), ub = fb.guardaCorpo.fixacao.fu, vb = Math.PI / 4 * Math.pow(ob * 1000 * 0.9, 2), wb = f.chumbadorFtRd(ub, vb, 1.25), xb = kb.length ? kb[0].secao.b : 0.12;
function yb(Db) { var Eb = Math.pow(Db * 1000, 2) - Math.pow(ob * 1000 + 1, 2), Fb = Db * 100; return Math.min(tb.fc90d * f.alfaN(Fb), 0.25 * tb.fc0d * f.alfaN(Fb)) * Eb / 1000; }
var zb = null; for (var Ab = 0.05; Ab <= 0.30001; Ab += 0.01) { if (rb <= yb(Ab) + 1e-9) { zb = i(Ab, 2); break; } } if (zb == null) zb = 0.30;
var Bb = yb(zb), Cb = Math.max(rb / wb, rb / Bb);
return { L: mb, passo: nb, n: pb, d: ob, Hd: qb, Tb: rb, FtRd: wb, lado: zb, Rarr: Bb, eta: Cb, ok: Cb <= 1 + 1e-9, premissaL: lb.L == null,
passos: ["Amarração à edificação (deck " + hb.id + "): a horizontal H = " + j(ib.H, 2) + " kN (Hd = 1,4·H = " + j(qb, 2) + " kN) é levada à edificação por " + pb + " parafusos/chumbadores Ø" + j(ob * 1000, 0) + " em linha de " + j(mb) + " m a cada " + j(nb) + " m" + (lb.L == null ? " (comprimento da linha ADOTADO = menor lado do deck: a confirmar pelo RT)" : "") + " → tração por parafuso " + j(rb, 2) + " kN.",
"Aço: Ft,Rd = 0,9·fu·As/γ = " + j(wb, 2) + " kN (fu = " + ub + " MPa adotado, sem fonte) → η = " + j(rb / wb, 3) + "; chapa de apoio " + j(zb * 1000, 0) + " × " + j(zb * 1000, 0) + " mm na viga de borda (embutimento ⊥ à fibra, Rd = " + j(Bb, 2) + " kN) → η = " + j(rb / Bb, 3) + ". O arrancamento no substrato (parede/viga da edificação) é verificado pelo projeto da edificação (outra empresa); a ligação não leva carga vertical (o deck apoia nos pilaretes)."] };
}
var ha = [[12, 84.3], [16, 157], [20, 245], [24, 353]], ia = [4, 6, 8];
function ja(fb, gb, hb, ib, jb) {
var kb = null, lb, mb, nb, ob, pb, qb, rb, sb, tb, ub, vb, wb;
for (lb = 0; lb < ha.length && !kb; lb++) for (mb = 0; mb < ia.length && !kb; mb++) {
nb = ha[lb][0]; ob = ha[lb][1]; pb = ia[mb]; qb = fb ? Math.max(0, gb / hb - ib / 2) / (pb / 2) : Math.max(0, -ib) / pb; rb = jb / pb; sb = f.chumbadorFtRd(500, ob); tb = f.chumbadorFvRd(500, Math.PI / 4 * nb * nb); ub = Math.max(qb / sb + rb / tb, 0);
if (ub <= 1 + 1e-9) kb = { d: nb, As: ob, n: pb, Tch: qb, Vch: rb, FtRd: sb, FvRd: tb, eta: ub };
}
if (!kb) { nb = ha[ha.length - 1]; pb = ia[ia.length - 1]; vb = fb ? Math.max(0, gb / hb - ib / 2) / (pb / 2) : 0; wb = jb / pb; sb = f.chumbadorFtRd(500, nb[1]); tb = f.chumbadorFvRd(500, Math.PI / 4 * nb[0] * nb[0]); kb = { d: nb[0], As: nb[1], n: pb, Tch: vb, Vch: wb, FtRd: sb, FvRd: tb, eta: Math.max(vb / sb + wb / tb, 0), semSolucao: true }; }
kb.Ktheta = fb ? f.kthetaChumbadores({ n: kb.n / 2, As: kb.As * 1e-6, lp: hb + 0.10 }).Ktheta : 0;
return kb;
}
var ka = [[0.06, 0.12], [0.08, 0.12], [0.08, 0.16], [0.10, 0.16], [0.10, 0.20]], la = 0.24, ma = 0.35, na = 0.15, oa = 0.16, pa = 2.5, qa = 25, ra = 75, sa = 0.56;
function ta(fb) { var gb = fb.pilarete || {}, hb = fb.pilar || {}, ib = gb.cxSec != null ? gb.cxSec : (hb.cxSec != null ? hb.cxSec : 0); ib = Math.max(0, Math.min(ka.length - 1, ib)); return { i: ib, b: ka[ib][0], h: ka[ib][1] }; }
var ua = na;
function va(fb) { var gb = (fb && fb.pilarete) || {}, hb = (fb && fb.pilar) || {}; return gb.cxBase != null ? gb.cxBase : (hb.cxBase != null ? hb.cxBase : na); }
function wa(fb) { var gb = Number(va(fb)); if (!isFinite(gb)) gb = na; return Math.max(na, Math.min(0.45, gb)); }
function xa(fb, gb) {
if ((fb.tipo === "ped" && gb.tipo === "ped") || fb.tipo === "eng" || gb.tipo === "eng") return null;
var hb = Math.abs(gb.x - fb.x), ib = (fb.tipo === "pil" && gb.tipo === "pil") ? "x" : "u", jb = fb.tipo === "pil" ? fb : gb, kb;
if (ib === "x") { var lb = fb.z0 != null ? fb.z0 : 0, mb = fb.z1 != null ? fb.z1 : fb.h, nb = gb.z0 != null ? gb.z0 : 0, ob = gb.z1 != null ? gb.z1 : gb.h; kb = [{ hd: (mb - ma) - (nb + ua) }, { hd: (ob - ma) - (lb + ua) }]; }
else kb = [{ hd: jb.h - ua }];
if (!(hb > 0.05) || kb.some(function (wb) { return !(wb.hd > 0.05); })) return null;
kb.forEach(function (wb) { wb.ang = Math.atan2(wb.hd, hb) * 180 / Math.PI; wb.Ld = Math.sqrt(hb * hb + wb.hd * wb.hd); });
if (hb > pa + 1e-9 || kb.some(function (wb) { return wb.ang < qa - 1e-9 || wb.ang > ra + 1e-9; })) return null;
var pb = null;
if (ib === "x") { var qb = (fb.z1 != null ? fb.z1 : fb.h) - ma, rb = (gb.z0 != null ? gb.z0 : 0) + ua, sb = (fb.z0 != null ? fb.z0 : 0) + ua, tb = (gb.z1 != null ? gb.z1 : gb.h) - ma, ub = (rb - qb) - (tb - sb); if (Math.abs(ub) > 1e-9) { var vb = (sb - qb) / ub; if (vb > 0.02 && vb < 0.98) pb = vb; } }
return { a: fb, b: gb, tipo: ib, dx: hb, hd: kb[0].hd, ang: kb[0].ang, Ld: kb[0].Ld, diags: kb, tc: pb };
}
var ya = {};
function za(fb, gb, hb, ib, jb, kb) {
var lb = Math.cos(ib), mb = Math.sin(ib), nb = 7 * fb, ob = 4 * fb, pb = (4 + 3 * mb) * fb, qb = 3 * fb, rb = Math.max((2 + 2 * lb) * fb, 3 * fb), sb = hb / 2 - qb, tb = gb / 2 - rb, ub = 0.004, vb = [], wb, xb, yb = 1.5 * fb;
var zb = jb.map(function (Db) { return { u: Db.x * lb + Db.z * mb, v: -Db.x * mb + Db.z * lb, d: Db.d || fb }; }), Ab = (kb && kb.lim) || [];
if (sb >= 0 && tb >= 0) for (wb = -0.15; wb <= 0.40 + 1e-9; wb += ub) for (xb = -sb; xb <= sb + 1e-9; xb += ub) {
var Bb = wb * lb - xb * mb, Cb = wb * mb + xb * lb; if (!(Math.abs(Bb) <= tb + 1e-9 && Cb >= -0.04 - 1e-9)) continue;
if (!jb.every(function (Db) { return Math.abs(Cb - Db.z) >= Math.max(pb, Db.a1) - 1e-9 || Math.abs(Bb - Db.x) >= Math.max(ob, Db.a2) - 1e-9; })) continue;
if (!kb.every(function (Db) { var Eb = Db.relx * Bb, Fb = Db.relz * Cb, Gb = Eb * Math.cos(Db.th) + Fb * Math.sin(Db.th), Hb = -Eb * Math.sin(Db.th) + Fb * Math.cos(Db.th); return !(Math.abs(Hb) < Db.h / 2 + yb - 1e-9 && Gb >= Db.uEnd - yb + 1e-9); })) continue;
if (Ab.some(function (Db) { var Eb = Db.nR + Db.sz * Cb; if (Eb < S + 7 * fb - 1e-9 || Eb > Db.hTop - 7 * fb + 1e-9) return true; return (Db.mf || []).some(function (Fb) { return Math.abs(Eb - Fb) < 5 * Math.max(fb, Db.dmf || fb) - 1e-9; }); })) continue;
if (!zb.every(function (Db) { return !(Math.abs(Db.v) < hb / 2 + 1.5 * Db.d - 1e-9) || (Db.u + 1.5 * Db.d < 1e-9 && wb - 7 * fb > Db.u + 1.5 * Db.d - 1e-9); })) continue;
vb.push({ u: wb, v: xb, x: Bb, z: Cb });
}
return { C: vb, a1d: nb, a1p: pb, a2: ob, a4d: qb, a4p: rb, par: function (Db, Eb) { return (Math.abs(Db.u - Eb.u) >= nb - 1e-9 || Math.abs(Db.v - Eb.v) >= ob - 1e-9) && (Math.abs(Db.z - Eb.z) >= pb - 1e-9 || Math.abs(Db.x - Eb.x) >= ob - 1e-9); } };
}
function Aa(fb, gb, hb, ib, jb, kb, lb) { return [fb, Math.round(gb * 1e4), Math.round(hb * 1e4), Math.round(ib * 1e4), Math.round(jb * 1e3), kb.map(function (mb) { return [mb.x, mb.z, mb.a1, mb.a2, mb.d || 0].map(function (nb) { return Math.round(nb * 1e4); }).join(","); }).join(";"), lb.map(function (mb) { return [mb.relx, mb.relz, mb.th * 1e3, mb.h * 1e3, mb.uEnd * 1e4].map(function (nb) { return Math.round(nb); }).join(","); }).join(";"), JSON.stringify((lb && lb.lim) || [])].join("|"); }
function Ba(fb, gb, hb, ib, jb, kb, lb) {
kb = kb || []; lb = lb || []; var mb = Aa(fb, gb, hb, ib, jb, kb, lb); if (ya[mb]) return ya[mb];
var nb = za(gb, hb, ib, jb, kb, lb), ob = nb.C, pb = nb.par, qb = [], rb = 0;
(function sb(tb, ub) {
if (tb.length > qb.length) qb = tb.slice(); if (qb.length >= fb || rb++ > 300000) return;
for (var vb = ub; vb < ob.length; vb++) { if (tb.length + (ob.length - vb) <= qb.length) return; var wb = ob[vb]; if (tb.every(function (xb) { return pb(wb, xb); })) { tb.push(wb); sb(tb, vb + 1); tb.pop(); if (qb.length >= fb) return; } }
})([], 0);
return (ya[mb] = { pos: qb.map(function (sb) { return { u: sb.u, v: sb.v, x: sb.x, z: sb.z }; }), n: qb.length, a1d: nb.a1d, a1p: nb.a1p, a2: nb.a2, a4d: nb.a4d, a4p: nb.a4p });
}
function Ca(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = za(gb, hb, ib, jb, kb || [], lb || []), ob = nb.C, pb = nb.par, qb = false, rb = 0;
(function sb(tb, ub) {
if (qb || rb++ > 6000000) return;
if (tb.length === fb) { if (mb(tb.map(function (xb) { return { u: xb.u, v: xb.v, x: xb.x, z: xb.z }; }))) qb = true; return; }
for (var vb = ub; vb < ob.length; vb++) { if (tb.length + (ob.length - vb) < fb) return; var wb = ob[vb]; if (tb.every(function (xb) { return pb(wb, xb); })) { tb.push(wb); sb(tb, vb + 1); tb.pop(); if (qb) return; } }
})([], 0);
}
var Da = [[0.012, 2], [0.012, 4], [0.012, 6], [0.016, 2], [0.016, 4], [0.016, 6]];
function Ea(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = null, ob = null, pb = Math.PI / 2 - ib;
Da.forEach(function (qb) {
var rb = qb[0], sb = qb[1]; if (ob || gb.b < 2 * rb - 1e-9) return; var tb = Ba(sb, rb, hb, gb.h, ib, lb, mb); if (tb.n < sb) return;
var ub = f.madeiraMadeiraSimples(rb, gb.b, hb, 0, pb, jb, f.PADRAO.fu, "conifera").Rk, vb = ub * kb.kmod / 1.4 * f.nefFator(sb, Math.max(tb.a1d, tb.a1p), rb), wb = fb / (sb * vb), xb = Math.min.apply(null, tb.pos.map(function (Ab) { return Ab.u; })), yb = Math.max.apply(null, tb.pos.map(function (Ab) { return Ab.u; }));
var zb = { d: rb, n: sb, nc: 2, rows: Math.ceil(sb / 2), eta: wb, rd: vb, rk: ub, a1: Math.max(tb.a1d, tb.a1p), a2: tb.a2, a3: 7 * rb, a4: Math.max(tb.a4d, tb.a4p), larg: gb.h, pos: tb.pos, a1p: tb.a1p, uniao: (lb || []).length, sobra: Math.max(0, 7 * rb - xb), compGrupo: yb - xb };
if (!nb || wb < nb.eta) nb = zb; if (wb <= 1 + 1e-9) ob = zb;
});
return ob || nb || { d: 0.012, n: 2, nc: 1, rows: 2, eta: 9, rd: 0, rk: 0, a1: 0.084, a2: 0.048, a3: 0.084, a4: 0.036, larg: 0.072, pos: [], sobra: 0, compGrupo: 0, naoCabe: true };
}
function Fa(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = f.madeiraMadeiraSimples(gb, ib.b, jb, 0, Math.PI / 2 - kb, lb, f.PADRAO.fu, "conifera").Rk, ob = Math.max(7 * gb, (4 + 3 * Math.sin(kb)) * gb);
return hb / (fb * nb * mb.kmod / 1.4 * f.nefFator(fb, ob, gb));
}
var Ga = [[0.012, 2, 1], [0.012, 4, 2], [0.012, 6, 2], [0.016, 4, 2], [0.016, 6, 2]];
function Ha(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = null, ob = null;
Ga.forEach(function (pb) {
var qb = pb[0], rb = pb[1], sb = pb[2], tb = rb / sb, ub = 7 * qb, vb = 4 * qb, wb = 7 * qb, xb = 3 * qb, yb = (4 + 3 * Math.abs(Math.cos(ib))) * qb, zb = Math.max((2 + 2 * Math.sin(ib)) * qb, 3 * qb);
var Ab = 2 * xb + (sb - 1) * vb, Bb = 2 * zb + (sb - 1) * vb, Cb = (tb - 1) * Math.max(ub, yb) + wb + wb, Db = gb.h >= Ab - 1e-9 && (mb === "chapa" || hb >= Bb - 1e-9) && Cb <= 0.45 * jb + 1e-9 && gb.b >= 2 * qb - 1e-9;
if (!Db) return;
var Eb = mb === "chapa" ? f.chapaCorteSimples(qb, gb.b, 0, kb, f.PADRAO.fu, 0.008, "conifera") : f.madeiraMadeiraSimples(qb, gb.b, hb, 0, ib, kb, f.PADRAO.fu, "conifera").Rk;
var Fb = Eb * lb.kmod / 1.4 * f.nefFator(tb, Math.max(ub, yb), qb), Gb = fb / (rb * Fb), Hb = { d: qb, n: rb, nc: sb, rows: tb, eta: Gb, rd: Fb, rk: Eb, a1: Math.max(ub, yb), a2: vb, a3: wb, a4: Math.max(xb, zb), larg: Math.max(Ab, Bb) };
if (!nb || Gb < nb.eta) nb = Hb; if (!ob && Gb <= 1 + 1e-9) ob = Hb;
});
return ob || nb || { d: 0.012, n: 2, nc: 1, rows: 2, eta: 9, rd: 0, rk: 0, a1: 0.084, a2: 0.048, a3: 0.084, a4: 0.036, larg: 0.072 };
}
function Ia(fb, gb, hb) { if (!fb) return null; var ib = (gb + hb) / 2; return { Mx: fb.Vb * ma, My: fb.dNd * ib, e: ib }; }
function Ja(fb, gb, hb) { return Math.max(fb || 0, 0.01, gb || 0, hb || 0); }
function Ka(fb) {
var gb = fb.d; ua = wa(gb); var hb = ta(gb), ib = fb.cl, jb = fb.H, kb = fb.P("curta", "mlc"), lb = c.classe2022(ib), mb = lb.rhok, nb = c.resistencias2022(ib, kb), ob = Math.sqrt(12), pb = [], qb = [], rb = {}, sb = {}, tb = 0.14;
fb.pils.forEach(function (Sb) { var Tb = fb.pilReac[Sb.id] || { NG: 0, NQ: 0 }, Ub = Sb.h_livre != null ? Sb.h_livre : Math.abs(Sb.p1[2] - Sb.p0[2]), Vb = Sb.secao.tipo === "circ" ? Sb.secao.d : Sb.secao.b; pb.push({ tipo: Sb.engastado ? "eng" : "pil", id: Sb.id, x: Sb.p0[0], y: Sb.p0[1], h: Ub, N: Tb.NG + Tb.NQ, b: Vb, z0: Sb.p0[2], z1: Sb.p1[2] }); });
Object.keys(fb.pilReac).filter(function (Sb) { return /^PED@/.test(Sb); }).forEach(function (Sb) { var Tb = Sb.slice(4).split(","), Ub = fb.pilReac[Sb]; pb.push({ tipo: "ped", id: Sb, x: +Tb[0], y: +Tb[1], h: Ub.h || 0, N: Ub.NG + Ub.NQ, b: sa }); });
var ub = pb.reduce(function (Sb, Tb) { return Sb + Tb.N; }, 0) || 1;
if (pb.some(function (Sb) { return Sb.tipo === "pil"; })) tb = Math.min.apply(null, pb.filter(function (Sb) { return Sb.tipo === "pil"; }).map(function (Sb) { return Sb.b; }));
pb.forEach(function (Sb) { var Tb = qb.filter(function (Ub) { return Math.abs(Ub.y - Sb.y) < oa; })[0]; if (!Tb) { Tb = { y: Sb.y, apoios: [] }; qb.push(Tb); } Tb.apoios.push(Sb); });
qb.sort(function (Sb, Tb) { return Sb.y - Tb.y; });
function vb(Sb, Tb) {
var Ub; if (Sb.tipo === "x") Ub = Tb === 0 ? [[Sb.a, "cima", 1, -1], [Sb.b, "baixo", -1, 1]] : [[Sb.a, "baixo", 1, 1], [Sb.b, "cima", -1, -1]];
else { var Vb = Sb.a.tipo === "pil"; Ub = [[Vb ? Sb.a : Sb.b, "baixo", Vb ? 1 : -1, 1]]; }
return Ub.map(function (Wb) { return { ap: Wb[0], nodo: Wb[1], e: Wb[2], sz: Wb[3], key: Wb[0].id + "|" + Wb[1], face: (Sb.diags[Tb] && Sb.diags[Tb].face) || (Sb.tipo === "x" ? (Tb === 0 ? 1 : -1) : 1) }; });
}
var wb = fb.mfIds || {}, xb = P(gb), yb = xb.d, zb = (function () { try { var Sb = K(xb, tb, fb.hVigaMin != null ? fb.hVigaMin : 0.24, 0, O(gb).h).arr1; return Sb.pos.map(function (Tb) { return (Tb.u + Tb.v) / Math.SQRT2; }); } catch (Tb) { return []; } })();
var Ab = {};
function Bb(Sb, Tb) {
var Ub = [], Vb = [], Wb = false;
Sb.forEach(function (Xb) { (Ab[Xb.key] || []).forEach(function (Yb) {
if (Yb === Tb) return; var Zb = Yb.ends.filter(function (_b) { return _b.key === Xb.key; })[0]; if (!Zb) return; Wb = true;
Yb.lig.pos.forEach(function (_b) { Ub.push({ x: Xb.e * Zb.e * _b.x, z: Xb.sz * Zb.sz * _b.z, a1: Yb.lig.a1p, a2: 4 * Yb.lig.d, d: Yb.lig.d }); });
Vb.push({ relx: Zb.e * Xb.e, relz: Zb.sz * Xb.sz, th: Yb.th, h: hb.h, uEnd: Math.min(0, Math.min.apply(null, Yb.lig.pos.map(function (_b) { return _b.u; })) - 7 * Yb.lig.d) });
}); });
Vb.lim = Sb.filter(function (Xb) { return Xb.ap.tipo === "pil"; }).map(function (Xb) {
var Yb = Xb.ap.z1 != null ? Xb.ap.z1 - (Xb.ap.z0 || 0) : Xb.ap.h, Zb = Xb.nodo === "baixo" ? ua : Yb - ma;
return { sz: Xb.sz, nR: Math.round(Zb * 1e4) / 1e4, hTop: Math.round(Yb * 1e4) / 1e4, dmf: yb, mf: wb[Xb.ap.id] ? zb.map(function (_b) { return Math.round((Yb - Q + _b) * 1e4) / 1e4; }) : [] };
});
return { proib: Ub, zonas: Vb, tem: Wb };
}
var Cb = [], Db = [], Eb = false, Fb = {}, Gb = 0, Hb = 0, Ib = 0, Jb = 0, Kb = 0, Lb = 0, Mb = [];
qb.forEach(function (Sb) {
Sb.apoios.sort(function (ec, fc) { return ec.x - fc.x; });
var Tb = Sb.apoios.filter(function (ec) { return ec.tipo === "pil"; }), Ub = Sb.apoios.reduce(function (ec, fc) { return ec + fc.N; }, 0) / ub, Vb = jb * Ub, Wb = [], Xb;
Sb.frac = Ub; Sb.H = Vb; Sb.vaos = []; Sb.escolhidos = [];
var Yb = Sb.apoios.filter(function (ec) { return ec.tipo === "eng"; });
if (!Tb.length) { if (Yb.length && pb.some(function (ec) { return ec.tipo === "pil"; })) Yb.forEach(function (ec) { Fb[ec.id] = Math.max(Fb[ec.id] || 0, Vb / Yb.length); }); return; }
for (Xb = 0; Xb + 1 < Sb.apoios.length; Xb++) { var Zb = xa(Sb.apoios[Xb], Sb.apoios[Xb + 1]); if (Zb) Wb.push(Zb); }
if (!Wb.length) { Tb.forEach(function (ec) { Db.push({ id: ec.id, x: ec.x, y: ec.y, b: ec.b, h: ec.h, linha: Sb.y }); }); return; }
var _b = Wb.length >= 2 ? [Wb[0], Wb[Wb.length - 1]] : [Wb[0]], $b = _b.map(function (ec) { return ec.diags.reduce(function (fc, gc) { return fc + Math.pow(ec.dx / gc.Ld, 2) / gc.Ld; }, 0); }), ac = $b.reduce(function (ec, fc) { return ec + fc; }, 0);
Sb.vaos = Wb.length;
var bc = {}; function cc(ec, fc) { return (bc[ec] && bc[ec][fc]) || 0; } function dc(ec, fc) { (bc[ec] = bc[ec] || {})[fc] = cc(ec, fc) + 1; }
_b.forEach(function (ec) { if (ec.tipo !== "x") return; ec.diags[0].face = 1; ec.diags[1].face = -1; vb(ec, 0).forEach(function (fc) { dc(fc.key, 1); }); vb(ec, 1).forEach(function (fc) { dc(fc.key, -1); }); });
_b.forEach(function (ec) {
if (ec.tipo !== "u") return; var fc = vb(ec, 0)[0], gc = 1;
if (!fb.faceAntiga && cc(fc.key, 1)) gc = cc(fc.key, -1) ? 0 : -1;
ec.diags[0].face = gc || 1; if (!gc) Cb.push({ id: fc.ap.id, nodo: fc.nodo, linha: Sb.y }); dc(fc.key, gc || 1);
});
_b.forEach(function (ec, fc) {
var gc = Vb * $b[fc] / ac, hc = ec.diags.map(function (Ac) { return Math.pow(ec.dx / Ac.Ld, 2) / Ac.Ld; }), ic = hc.reduce(function (Ac, Bc) { return Ac + Bc; }, 0), jc = [];
ec.diags.forEach(function (Ac, Bc) {
var Cc = Ac.ang * Math.PI / 180, Dc = 1.4 * gc * (hc[Bc] / ic) / Math.cos(Cc), Ec = ec.tipo === "x" ? Ac.Ld * (ec.tc != null ? Math.max(ec.tc, 1 - ec.tc) : 1) : Ac.Ld;
var Fc = d.compressao2022({ N: Dc, Mx: 0, My: 0, b: hb.b, h: hb.h, L0x: Ec, L0y: Ac.Ld, classe: ib, perfil: kb }), Gc = Ac.Ld / (hb.b / ob), Hc = Ec / (hb.h / ob), Ic = (Fc.esbelto || Math.max(Gc, Hc) > 140 + 1e-9) ? 1.01 : 0;
var Jc = vb(ec, Bc), Kc = Bb(Jc, null), Lc, Mc;
Lc = Ea(Dc, hb, tb, Cc, mb, kb, Kc.proib, Kc.zonas);
if (Kc.tem && Lc.eta > 1 + 1e-9) {
var Nc = []; Jc.forEach(function (Pc) { (Ab[Pc.key] || []).forEach(function (Qc) { if (Nc.indexOf(Qc) < 0) Nc.push(Qc); }); });
Nc.forEach(function (Pc) {
if (Lc.eta <= 1 + 1e-9 || Pc.lig.pos.length < 1) return; var Qc = Bb(Pc.ends, Pc);
Ca(Pc.lig.n, Pc.lig.d, tb, hb.h, Pc.th, Qc.proib, Qc.zonas, function (Rc) {
if (Lc.eta <= 1 + 1e-9) return true; var Sc = Pc.lig.pos; Pc.lig.pos = Rc; var Tc = Bb(Jc, null), Uc = Ea(Dc, hb, tb, Cc, mb, kb, Tc.proib, Tc.zonas);
if (Uc.eta <= 1 + 1e-9) { Lc = Uc; Kc = Tc; var Vc = Rc.map(function (Wc) { return Wc.u; }); Pc.lig.compGrupo = Math.max.apply(null, Vc) - Math.min.apply(null, Vc); Pc.lig.sobra = Math.max(0, 7 * Pc.lig.d - Math.min.apply(null, Vc)); Pc.lig.refeito = true; return true; }
Pc.lig.pos = Sc; return false;
});
});
}
Mc = Dc / (hb.b * (hb.h - Lc.nc * 0.013) * 1e3) / nb.ft0d;
if (Lc.eta > 1 + 1e-9) { [0.18, 0.20, 0.22, 0.24].forEach(function (Pc) { if (Pc > tb + 1e-9 && Pc <= la + 1e-9 && !Eb) { var Qc = Ea(Dc, hb, Pc, Cc, mb, kb, Kc.proib, Kc.zonas); if (Qc.eta < Lc.eta - 1e-9) Eb = true; } }); if (Kc.tem) Eb = true; }
var Oc = { lig: Lc, th: Cc, ends: Jc, vao: ec.a.id + "-" + ec.b.id, i: Bc, ang: Ac.ang, face: Ac.face };
Jc.forEach(function (Pc) { (Ab[Pc.key] = Ab[Pc.key] || []).push(Oc); });
jc.push({ i: Bc, face: Ac.face || (ec.tipo === "x" ? (Bc === 0 ? 1 : -1) : 1), ang: Ac.ang, hd: Ac.hd, Ld: Ac.Ld, th: Cc, Nd: Dc, lamOut: Gc, lamIn: Hc, etaComp: Math.max(Fc.eta, Ic), etaTr: Mc, lig: Lc, ends: Jc, kfrac: hc[Bc] / ic });
});
var kc = jc.slice().sort(function (Ac, Bc) { return (Bc.lig.eta - Ac.lig.eta) || (Bc.Nd - Ac.Nd); })[0];
var lc = jc.reduce(function (Ac, Bc) { return Ac + Bc.kfrac * Math.tan(Bc.th); }, 0);
var mc = { linha: Sb.y, tipo: ec.tipo, ang: kc.ang, dx: ec.dx, hd: kc.hd, Ld: kc.Ld, a: ec.a, b: ec.b, H: gc, Nd: kc.Nd, lamOut: kc.lamOut, lamIn: kc.lamIn, etaComp: Math.max.apply(null, jc.map(function (Ac) { return Ac.etaComp; })), etaTr: Math.max.apply(null, jc.map(function (Ac) { return Ac.etaTr; })), lig: kc.lig, tc: ec.tc, diags: jc, dNchar: gc * lc, dNd: 1.4 * gc * lc, cx: ec.tipo === "x" };
if (ec.tipo === "u") {
var nc = kc.th, oc = kc.Nd, pc = 1.4 * gc, qc = 1.4 * gc * Math.tan(nc), rc = Ha(oc, hb, tb, 0, kc.Ld, mb, kb, "chapa");
var sc = qc / 2 + 0.5 * pc, tc = pc / 2, uc = null;
[[0.012, 84.3], [0.016, 157], [0.020, 245]].forEach(function (Ac) { if (uc) return; var Bc = f.chumbadorFtRd(500, Ac[1], 1.25), Cc = f.chumbadorFvRd(500, Math.PI / 4 * Ac[0] * Ac[0] * 1e6), Dc = sc / Bc + tc / Cc; if (Dc <= 1 + 1e-9) uc = { d: Ac[0], T: sc, V: tc, FtRd: Bc, FvRd: Cc, eta: Dc }; });
if (!uc) { var vc = [0.020, 245], wc = f.chumbadorFtRd(500, vc[1], 1.25), xc = f.chumbadorFvRd(500, Math.PI / 4 * 0.02 * 0.02 * 1e6); uc = { d: 0.020, T: sc, V: tc, FtRd: wc, FvRd: xc, eta: sc / wc + tc / xc }; }
var yc = { t: 0.008, w: hb.h, Rd: W * 1e3 * 0.008 * (hb.h - rc.nc * 0.013) / 1.1 }; yc.eta = oc / yc.Rd;
mc.anc = { Fh: pc, Fv: qc, ligacao: rc, chumbadores: uc, chapa: yc, eta: Math.max(rc.eta, uc.eta, yc.eta) };
var zc = ec.a.tipo === "ped" ? ec.a : ec.b; sb[zc.id] = sb[zc.id] || { Fh: 0, Fv: 0, spans: [] }; sb[zc.id].Fh += pc; sb[zc.id].Fv += qc; sb[zc.id].spans.push(mc);
Jb = Math.max(Jb, mc.anc.eta);
}
mc.eta = Math.max(mc.etaComp, mc.etaTr, Math.max.apply(null, jc.map(function (Ac) { return Ac.lig.eta; })), mc.anc ? mc.anc.eta : 0);
[ec.a, ec.b].forEach(function (Ac) {
if (Ac.tipo !== "pil") return; var Bc = rb[Ac.id] = rb[Ac.id] || { dNd: 0, dNchar: 0, Vb: 0, spans: [] };
Bc.dNd += mc.dNd; Bc.dNchar += mc.dNchar; Bc.Vb += ec.tipo === "x" ? 1.4 * gc / 2 : 1.4 * gc; Bc.spans.push(mc);
Kb = Math.max(Kb, Bc.Vb); Lb = Math.max(Lb, Bc.dNd);
});
Hb = Math.max(Hb, mc.etaComp, mc.etaTr); Ib = Math.max(Ib, Math.max.apply(null, jc.map(function (Ac) { return Ac.lig.eta; }))); Gb = Math.max(Gb, mc.eta);
Sb.escolhidos.push(mc); Mb.push(mc);
});
});
var Nb = Db.map(function (Sb) { return Sb.id; });
Db.forEach(function (Sb) {
Sb.comporta = !pb.some(function (Tb) { if (Tb.id === Sb.id) return false; var Ub = Nb.indexOf(Tb.id) >= 0 ? sa : Tb.b; return Math.abs(Tb.x - Sb.x) < (sa + Ub) / 2 - 1e-9 && Math.abs(Tb.y - Sb.y) < (sa + Ub) / 2 - 1e-9; });
});
var Ob = Db.filter(function (Sb) { return !Sb.comporta; });
var Pb = Math.max(T + 0.2, X + 0.15 + 2 * V), Qb = [];
Object.keys(sb).forEach(function (Sb) { var Tb = pb.filter(function (Vb) { return Vb.id === Sb; })[0]; if (!Tb) return; var Ub = pb.filter(function (Vb) { if (Vb.id === Sb) return false; var Wb = Vb.tipo === "ped" ? (sb[Vb.id] ? Pb : sa) : Vb.b; return Math.abs(Vb.x - Tb.x) < (Pb + Wb) / 2 - 1e-9 && Math.abs(Vb.y - Tb.y) < (Pb + Wb) / 2 - 1e-9; }); if (Ub.length) Qb.push({ id: Sb, x: Tb.x, y: Tb.y, vizinhos: Ub.map(function (Vb) { return Vb.id; }) }); sb[Sb].dimMin = Pb; });
var Rb = []; Object.keys(Ab).forEach(function (Sb) { if (Ab[Sb].length < 2) return; var Tb = Sb.split("|"); Rb.push({ id: Tb[0], nodo: Tb[1], diags: Ab[Sb].map(function (Ub) { var Vb = Ub.ends.filter(function (Wb) { return Wb.key === Sb; })[0]; return { e: Vb.e, sz: Vb.sz, face: Ub.face || Vb.face, ang: Ub.ang, d: Ub.lig.d, n: Ub.lig.n, eta: Ub.lig.eta, pos: Ub.lig.pos, sobra: Ub.lig.sobra, vao: Ub.vao, i: Ub.i }; }) }); });
return { hVigaMin: fb.hVigaMin, mfZs: zb, base: ua, baseCortada: (function () { var Sb = Number(va(gb)); return isFinite(Sb) && Math.abs(Sb - ua) > 1e-9 ? Sb : null; })(), ctx: { tPil: tb, rhok: mb, pm: kb }, duplos: Rb, precisaPilar: Eb, hxEng: Fb, sec: hb, linhas: qb, spans: Mb, porPilar: rb, porPed: sb, semVaoPil: Db, bloqueados: Ob, confPed: Qb, dimX: Pb, eta: Math.max(Gb, Ob.length || Qb.length || Cb.length ? 1.01 : 0), faceConf: Cb, etaDiag: Hb, etaLig: Ib, etaAnc: Jb, VbMax: Kb, dNmax: Lb, nApoios: pb.length };
}
var La = [[0.12, 0.20], [0.12, 0.24], [0.14, 0.24], [0.16, 0.24], [0.16, 0.28], [0.18, 0.28], [0.20, 0.30], [0.20, 0.36]];
var Ma = [[0.016, 157], [0.020, 245], [0.024, 353]];
function Na(fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = /-CVT\d+$/.test(ib[0].id), ob = gb("curta", "mlc"), pb = c.resistencias2022(lb, ob), qb = c.classe2022(lb), rb = d.perfilEResist(lb, ob).f.Eef, sb = 0.008, tb = k({}, f.PADRAO, { kmod: ob.kmod, rhok: qb.rhok });
var ub = { X: {}, Y: {} }, vb = kb.qv || 0, wb = jb[0], xb = wb.secao.tipo === "circ", yb = xb ? wb.secao.d : Math.max(wb.secao.b, wb.secao.h), zb = wb.h_livre != null ? wb.h_livre : Math.abs(wb.p1[2] - wb.p0[2]);
var Ab = (hb.pilar && hb.pilar.classe) || "nativa:D40", Bb = k({}, f.PADRAO, { kmod: ob.kmod, rhok: c.classe2022(Ab).rhok || qb.rhok }), Cb = vb > 0 ? vb * yb * zb : 0;
ib.forEach(function (Tb) {
var Ub = Math.abs(Tb.p1[0] - Tb.p0[0]), Vb = Math.abs(Tb.p1[1] - Tb.p0[1]), Wb = Ub >= Vb ? "X" : "Y", Xb = i(Wb === "X" ? Tb.p0[1] : Tb.p0[0], 2), Yb = ub[Wb][Xb];
if (!Yb) Yb = ub[Wb][Xb] = { dir: Wb, key: Xb, diag: [], span: Math.max(Ub, Vb), hc: Math.abs(Tb.p1[2] - Tb.p0[2]), Ld: Tb.comprimento_m };
Yb.diag.push(Tb);
});
var Db = []; ["X", "Y"].forEach(function (Tb) { var Ub = Object.keys(ub[Tb]); Ub.forEach(function (Vb) { var Wb = ub[Tb][Vb]; Wb.nQ = Ub.length; Wb.nPil = jb.filter(function (Xb) { return Math.abs((Tb === "X" ? Xb.p0[1] : Xb.p0[0]) - Wb.key) < 0.06; }).length; Db.push(Wb); }); });
["X", "Y"].forEach(function (Tb) { var Ub = Object.keys(ub[Tb]).map(function (Yb) { return parseFloat(Yb); }).sort(function (Yb, Zb) { return Yb - Zb; }), Vb = Ub.length, Wb = Ub.map(function (Yb, Zb) { return Vb < 2 ? 1 : ((Zb > 0 ? Yb - Ub[Zb - 1] : 0) + (Zb < Vb - 1 ? Ub[Zb + 1] - Yb : 0)) / 2; }), Xb = Wb.reduce(function (Yb, Zb) { return Yb + Zb; }, 0) || 1;
Ub.forEach(function (Yb, Zb) { var _b = ub[Tb][i(Yb, 2)] || ub[Tb][String(Yb)]; if (!_b) { Object.keys(ub[Tb]).forEach(function ($b) { if (Math.abs(parseFloat($b) - Yb) < 1e-9) _b = ub[Tb][$b]; }); } if (_b) _b.share = Math.max(1 / Vb, Wb[Zb] / Xb); }); });
var Eb = nb ? 0 : ib[0].secao.b, Fb = nb ? 0 : ib[0].secao.h, Gb = nb ? (ib[0].d_tirante || 0.016) : 0, Hb = nb ? (Ma.filter(function (Tb) { return Math.abs(Tb[0] - Gb) < 1e-6; })[0] || Ma[0])[1] : 0;
var Ib = jb.reduce(function (Tb, Ub) { var Vb = mb && mb[Ub.id] || { NG: 0, NQ: 0 }, Wb = Ub.h_livre != null ? Ub.h_livre : Math.abs(Ub.p1[2] - Ub.p0[2]), Xb = Ub.secao.tipo === "circ" ? Math.PI * Ub.secao.d * Ub.secao.d / 4 : Ub.secao.b * Ub.secao.h; return Math.max(Tb, 1.4 * (Vb.NG + Vb.NQ + Xb * Wb * fb.pesoMLC)); }, 0);
var Jb = null, Kb = [], Lb = xb ? Math.PI * Math.pow(yb, 4) / 64 : yb * Math.pow(yb, 3) / 12, Mb = c.classe2022(Ab), Nb = d.perfilEResist(Ab, gb("curta")).f.Eef, Ob = 2 * (1 + Math.cos(Math.PI / 2)) * Math.PI * Math.PI * Nb * 1e3 * Lb / Math.pow(zb, 3), Pb = 0, Qb = 0;
Db.forEach(function (Tb) {
var Ub = Tb.nPil * Ib / 150, Vb = Tb.share != null ? Tb.share : 1 / Tb.nQ, Wb = 1.4 * (kb.H * Vb + 0.5 * Cb * Tb.nPil) + Ub, Xb = Tb.span / Tb.Ld, Yb = Tb.hc / Tb.span, Zb = Wb / Xb, _b = { F1d: Ub, dir: Tb.dir, chave: Tb.key, vao: Tb.span, altura: Tb.hc, Ld: Tb.Ld, theta: Math.atan(Yb) * 180 / Math.PI, nPilares: Tb.nPil, nQuadros: Tb.nQ, share: Vb, V: Wb, Fd: Zb, Nov: Wb * Yb };
Pb = Math.max(Pb, _b.Nov); Qb = Math.max(Qb, Wb);
var $b, ac, bc = Infinity, cc = null, dc, ec;
if (nb) {
var fc = f.chumbadorFtRd(500, Hb, 1.25); $b = Zb / fc; ac = 2e8 * Hb * 1e-6 / Tb.Ld; _b.FtRd = fc;
cc = f.pinosAxiais(Bb, "ligação do tirante ao pilar (chapa/olhal inox 8 mm + parafusos passantes)", Zb * Math.sin(Math.atan(Yb)), Zb * Xb, yb, yb, sb, { Lmax: f.PINOS_LMAX_PONTA }); ec = { eta: 0 };
_b.ligPilar = cc; _b.ligDiag = null;
} else {
var gc = pb.ft0d, hc = f.pinosAxiais(tb, "ligação da diagonal DI-CV (chapa interna 8 mm + pinos)", Zb, 0.001, Eb, Fb, sb, { Lmax: Math.min(0.4 * Tb.Ld, f.PINOS_LMAX_PONTA) }) , ic = hc && hc.n ? hc.n : 0, jc = hc && hc.d ? hc.d : 0.012, kc = hc && hc.nc ? hc.nc : 2;
var lc = (Eb - 0.010) * Fb - kc * jc * (Eb - 0.010); $b = Zb / (lc * 1e3) / gc; ac = rb * 1e3 * Eb * Fb / Tb.Ld;
var mc = f.kuPino(jc, qb.rhok, true, 2); bc = ic > 0 ? ic * mc / 2 : 1e-9;
ec = { Rd: sb * Math.max(0.03, Fb - 0.05) * tb.fy * 1e3 / tb.gamaA1 }; ec.eta = Zb / ec.Rd;
cc = f.pinosAxiais(Bb, "ligação da diagonal ao pilar roliço (chapa 8 mm + parafusos passantes)", Zb * Math.sin(Math.atan(Yb)), Zb * Xb, yb, yb, sb, { Lmax: f.PINOS_LMAX_PONTA });
_b.ligDiag = hc; _b.ligPilar = cc; _b.Anet = lc; _b.ft0d = gc; _b.chapa = ec;
}
var nc = 1 / (1 / ac + (isFinite(bc) ? 1 / bc : 0)); dc = nc * Xb * Xb; _b.Kf = dc; _b.KporPilar = dc / Math.max(1, Tb.nPil); _b.Kreq = Ob; _b.etaK = Ob / _b.KporPilar; _b.etaTracao = $b;
_b.eta = Math.max($b, _b.etaK, _b.ligDiag ? _b.ligDiag.eta : 0, _b.ligPilar ? _b.ligPilar.eta : 0, ec.eta);
if (!Jb || _b.eta > Jb.eta) Jb = _b; Kb.push(_b);
});
var Rb = Jb.etaK <= 1 + 1e-9 && Jb.eta <= 1 + 1e-9;
var Sb = [nb ? "Contraventamento em X (tirantes inox Ø" + j(Gb * 1000, 0) + " mm com esticador, SÓ TRAÇÃO, pré-tensionados) em " + Db.length + " quadros pilar–viga–pilar (" + Db.filter(function (Tb) { return Tb.dir === "X"; }).length + " ao longo de X, " + Db.filter(function (Tb) { return Tb.dir === "Y"; }).length + " ao longo de Y)."
: "Contraventamento em X (diagonais de MLC " + j(Eb * 100, 0) + "×" + j(Fb * 100, 0) + " cm, SÓ TRAÇÃO no modelo: a diagonal comprimida é esbelta e não é creditada) em " + Db.length + " quadros pilar–viga–pilar (" + Db.filter(function (Tb) { return Tb.dir === "X"; }).length + " ao longo de X, " + Db.filter(function (Tb) { return Tb.dir === "Y"; }).length + " ao longo de Y); nós a 0,40 m do pé e do topo."];
Kb.forEach(function (Tb) {
Sb.push("Quadro " + Tb.dir + " (cota " + j(Tb.chave, 2) + "): vão " + j(Tb.vao, 2) + " m, altura entre nós " + j(Tb.altura, 2) + " m, diagonal L = " + j(Tb.Ld, 2) + " m a " + j(Tb.theta, 1) + "°; cortante do quadro Vd = 1,4·(H·" + j(Tb.share, 3) + " [faixa tributária, mín. 1/" + Tb.nQuadros + "] + ½·Hpilar·" + Tb.nPilares + ") + F1d = " + j(Tb.V - Tb.F1d, 2) + " + " + j(Tb.F1d, 2) + " (força de travamento Nd/150 dos " + Tb.nPilares + " pilares, NBR 7190-1:2022 6.6.4) = " + j(Tb.V, 2) + " kN → tração na diagonal Fd = Vd/cosθ = " + j(Tb.Fd, 2) + " kN; binário vertical nos pilares ±Vd·tgθ = ±" + j(Tb.Nov, 2) + " kN.");
Sb.push("  " + (nb ? "Tirante: Ft,Rd = 0,9·fu·As/γ = " + j(Tb.FtRd, 1) + " kN → η = " + j(Tb.etaTracao, 3) : "Tração na diagonal (área líquida " + j(Tb.Anet * 1e4, 0) + " cm² = (b − fenda 10 mm − furos)·h; ft0,d = " + j(Tb.ft0d, 2) + " MPa) → η = " + j(Tb.etaTracao, 3) + "; chapa de aço t = 8 mm: Rd = " + j(Tb.chapa.Rd, 1) + " kN → η = " + j(Tb.chapa.eta, 3)) + ". Rigidez do quadro (EA/L em série com o deslizamento dos pinos, ×cos²θ) K = " + j(Tb.Kf, 0) + " kN/m = " + j(Tb.KporPilar, 0) + " kN/m por pilar × K_br,min = 2·αm·π²·E0,ef·I/h³ = " + j(Tb.Kreq, 0) + " kN/m (αm = 1 + cos(π/2) = 1; m = 2, analogia à Tab. 9, 6.6.2 — a confirmar pelo RT) → η = " + j(Tb.etaK, 3) + ".");
if (Tb.ligDiag) Tb.ligDiag.passos.forEach(function (Ub) { Sb.push("  " + Ub); }); if (Tb.ligPilar) Tb.ligPilar.passos.forEach(function (Ub) { Sb.push("  " + Ub); });
});
if (!c.classe2022(Ab).rhok) Sb.push("Ligação ao pilar roliço: a Tab. 2 da NBR 7190-1:2022 não dá ρk da classe " + Ab + " (só ρ12 = " + c.classe2022(Ab).rho12 + " kg/m³); adotado ρk = " + qb.rhok + " kg/m³ (o da MLC GL24h), MENOR que o do eucalipto — a favor da segurança; a confirmar com o fornecedor do roliço.");
Sb.push(Rb ? "Contraventamento VERIFICADO (tração, ligações e rigidez K_br): o topo do pilar é travado lateralmente (pilar engastado-apoiado, base semirrígida pela ligação)." : "Contraventamento NÃO verificado: SEM crédito de topo travado — pilar em balanço com mola de base (topo livre) até o laço fechar.");
return { tipo: nb ? "tirante" : "madeira", b: Eb, h: Fb, d: Gb, quadros: Kb, gov: Jb, eta: Jb.eta, ok: Jb.eta <= 1 + 1e-9, credito: Rb, Nov: Pb, Vmax: Qb, Kreq: Ob, Hown: Cb, nDiag: ib.length, comprimentoTotal_m: ib.reduce(function (Tb, Ub) { return Tb + Ub.comprimento_m; }, 0),
nPinosPorPonta: Jb.ligDiag && Jb.ligDiag.n ? Jb.ligDiag.n : (Jb.ligPilar && Jb.ligPilar.n) || 0, dPino: Jb.ligDiag && Jb.ligDiag.d ? Jb.ligDiag.d : (Jb.ligPilar && Jb.ligPilar.d) || 0.012, passos: Sb };
}
function Oa(fb, gb, hb, ib, jb, kb) {
var lb = ib.pecas, mb = hb.id, nb = function (Sc) { return new RegExp("^" + mb + "-" + Sc + "\\d+$"); };
var ob = lb.filter(function (Sc) { return nb("B").test(Sc.id) && Sc.secao; }), pb = lb.filter(function (Sc) { return nb("V").test(Sc.id) && Sc.secao; }), qb = lb.filter(function (Sc) { return nb("P").test(Sc.id) && Sc.secao; });
var rb = lb.filter(function (Sc) { return nb("MF").test(Sc.id); });
var sb = lb.filter(function (Sc) { return /^[A-Z]+-CVT?\d+$/.test(Sc.id) && Sc.id.indexOf(mb + "-") === 0 && Sc.p0 && Sc.p1; });
var tb = hb.modo !== "retangulo", ub = hb.barrote, vb = ub.passo, wb = fb.pesoMLC, xb = fb.classe, yb = { id: mb, barrotes: [], vigas: [], pilaretes: [], pior: {}, avisos: [] };
var zb = t(xb) ? "mlc" : "";
var Ab = fb.tabua.gama * (hb.tabua || fb.tabua.e) * 1.0;
yb.tabua = z(fb, gb, vb, { e: hb.tabua || fb.tabua.e });
var Bb = lb.filter(function (Sc) { return nb("MU").test(Sc.id) && Sc.mureta; });
var Cb = pb.concat(Bb.map(function (Sc) { return { id: Sc.id, mureta: true, secao: { b: 0.20, h: 0 }, p0: Sc.p0, p1: Sc.p1, comprimento_m: Sc.comprimento_m, alturaMax: Sc.alturaMax_m, alturaMin: Sc.alturaMin_m }; })).map(function (Sc) { return { v: Sc, a: m(Sc.p0), b: m(Sc.p1), L: Sc.comprimento_m, resG: [], resQ: [] }; });
yb.muretas = [];
var Db = {};
ob.forEach(function (Sc) {
var Tc = m(Sc.p0), Uc = m(Sc.p1), Vc = Sc.comprimento_m, Wc = [], Xc = [];
Cb.forEach(function (cd) { var dd = x(Tc, Uc, cd.a, cd.b, cd.v.secao.b / 2 + 0.03, Sc.secao.b / 2 + 0.03); if (dd) { Wc.push(dd.a); Xc.push({ v: cd.v.id, sv: dd.b, sb: dd.a }); } });
var Yc = w(Wc, 0.03), Zc = { id: Sc.id, L: Vc, apoios: Yc, b: Sc.secao.b, h: Sc.secao.h };
if (Yc.length < 2) { Zc.eta = Infinity; Zc.ok = false; Zc.motivo = "menos de 2 apoios nas vigas"; yb.barrotes.push(Zc); return; }
var _c = Ab * vb + Sc.secao.b * Sc.secao.h * wb, $c = fb.cargas.sobrecarga * vb;
var ad = u({ L: Vc, apoios: Yc, G: { d: [[0, Vc, _c]] }, Q: { d: [[0, Vc, $c]] }, b: Sc.secao.b, h: Sc.secao.h, classe: xb, perfil: gb("longa", zb) });
Zc.eta = ad.eta; Zc.ok = ad.ok; Zc.res = ad; Zc.qG = _c; Zc.qQ = $c;
var bd = Math.max(Yc[0], Vc - Yc[Yc.length - 1]); Zc.balanco = bd;
Xc.forEach(function (cd) { var dd = v(ad.reacoes, cd.sb); (Db[cd.v] = Db[cd.v] || []).push({ s: cd.sv, RG: dd[0], RQ: dd[1], barrote: Sc.id }); });
yb.barrotes.push(Zc);
});
yb.escada = [];
(kb || []).forEach(function (Sc) {
var Tc = { neg: null, pos: null };
Cb.forEach(function (Xc) {
var Yc = Xc.b[0] - Xc.a[0], Zc = Xc.b[1] - Xc.a[1], _c = Math.sqrt(Yc * Yc + Zc * Zc), $c = Yc / _c, ad = Zc / _c, bd = Sc.x - Xc.a[0], cd = Sc.y - Xc.a[1], dd = bd * $c + cd * ad, ed = -bd * ad + cd * $c;
if (dd < -0.3 || dd > _c + 0.3) return; var fd = ed < 0 ? "neg" : "pos", gd = Math.abs(ed);
if (!Tc[fd] || gd < Tc[fd].ao) Tc[fd] = { v: Xc.v, ao: gd, s: Math.min(_c, Math.max(0, dd)) };
});
var Uc = [];
if (Tc.neg && Tc.pos && Tc.neg.ao + Tc.pos.ao > 1e-9) { var Vc = Tc.neg.ao + Tc.pos.ao; Uc = [{ c: Tc.neg, f: Tc.pos.ao / Vc }, { c: Tc.pos, f: Tc.neg.ao / Vc }]; }
else { var Wc = Tc.neg || Tc.pos; if (Wc && Wc.ao <= 0.8) Uc = [{ c: Wc, f: 1 }]; }
if (!Uc.length) { yb.avisos.push("T7: a reação do topo da escada (" + Sc.id + ") não caiu entre vigas do deck " + mb + ": conferir o apoio da escada."); return; }
Uc.forEach(function (Xc) { (Db[Xc.c.v.id] = Db[Xc.c.v.id] || []).push({ s: Xc.c.s, RG: Sc.RG * Xc.f, RQ: Sc.RQ * Xc.f, barrote: "ESC" }); });
yb.escada.push({ id: Sc.id, x: Sc.x, y: Sc.y, RG: Sc.RG, RQ: Sc.RQ, vigas: Uc.map(function (Xc) { return { id: Xc.c.v.id, parte: Xc.f, s: Xc.c.s }; }) });
});
var Eb = ob.map(function (Sc) { return [Sc.p0, Sc.p1]; }), Fb = 1e9, Gb = -1e9, Hb = 1e9, Ib = -1e9;
lb.filter(function (Sc) { return nb("B").test(Sc.id) && Sc.p0; }).concat(pb).forEach(function (Sc) { [Sc.p0, Sc.p1].forEach(function (Tc) { Fb = Math.min(Fb, Tc[0]); Gb = Math.max(Gb, Tc[0]); Hb = Math.min(Hb, Tc[1]); Ib = Math.max(Ib, Tc[1]); }); });
var Jb = {};
Cb.forEach(function (Sc) {
var Tc = Sc.v, Uc = Sc.L, Vc = [], Wc = [];
if (Tc.mureta) {
var Xc = Db[Tc.id] || [], Yc = 0, Zc = 0, _c = 0, $c = 0, ad = 0; Xc.forEach(function (qd) { Yc += qd.RG; Zc += qd.RQ; if (1.4 * (qd.RG + qd.RQ) > _c) _c = 1.4 * (qd.RG + qd.RQ); });
ob.forEach(function (qd) { $c = Math.max($c, qd.secao.b); ad = Math.max(ad, qd.secao.h); });
var bd = c.resistencias2022(xb, gb("longa", zb)), cd = 10, dd = Math.min(bd.fc90d * f.alfaN(cd), 0.25 * bd.fc0d * f.alfaN(cd)), ed = _c / ($c * 0.10) / 1e3;
yb.muretas.push({ id: Tc.id, L: Uc, altura_max_m: Tc.alturaMax, altura_min_m: Tc.alturaMin, reacao_G_kN: Yc, reacao_Q_kN: Zc, reacao_kN_por_m: (Yc + Zc) / Uc, reacao_d_kN_por_m: 1.4 * (Yc + Zc) / Uc, R_d_barrote_max: _c, sigma_c90_MPa: ed, fc90d_alfaN_MPa: dd, eta: ed / dd, ok: ed / dd <= 1 + 1e-9, interface: true,
passos: ["Mureta " + Tc.id + " (fundação, OUTRA EMPRESA): recebe " + Xc.length + " barrotes; reação característica G = " + j(Yc, 2) + " kN, Q = " + j(Zc, 2) + " kN em " + j(Uc, 2) + " m → " + j((Yc + Zc) / Uc, 3) + " kN/m (cálculo " + j(1.4 * (Yc + Zc) / Uc, 3) + " kN/m) a informar à fundação.", "Barrote sobre chapa inox + neoprene de 100 mm: Rd,máx = " + j(_c, 2) + " kN, σc,90 = " + j(ed, 3) + " MPa ≤ " + j(dd, 3) + " MPa (fc90,d·αn, a = 10 cm) → η = " + j(ed / dd, 3) + "."] });
return;
}
qb.forEach(function (qd) { var rd = y(Sc.a, Sc.b, m(qd.p1), 0.12); if (rd != null) { Vc.push(rd); Wc.push(qd.id); } });
(Tc.apoios_externos || []).forEach(function (qd) { var rd = y(Sc.a, Sc.b, qd, 0.12); if (rd != null) { Vc.push(rd); Wc.push((Tc.pedestais || []).some(function (sd) { return Math.abs(sd[0] - qd[0]) < 1e-9 && Math.abs(sd[1] - qd[1]) < 1e-9; }) ? "PED@" + qd[0] + "," + qd[1] : null); } });
var fd = Vc.map(function (qd, rd) { return rd; }).sort(function (qd, rd) { return Vc[qd] - Vc[rd]; }), gd = fd.map(function (qd) { return Vc[qd]; }), hd = fd.map(function (qd) { return Wc[qd]; });
var id = { id: Tc.id, L: Uc, b: Tc.secao.b, h: Tc.secao.h, apoios: gd };
if (gd.length < 2) { id.eta = Infinity; id.ok = false; id.motivo = "menos de 2 apoios (pilaretes)"; yb.vigas.push(id); return; }
var jd = Db[Tc.id] || [], kd = [], ld = [], md = [[0, Uc, Tc.secao.b * Tc.secao.h * wb]], nd = [];
jd.forEach(function (qd) { kd.push([qd.s, qd.RG]); ld.push([qd.s, qd.RQ]); });
var od = Math.min.apply(null, [Math.abs(Sc.a[0] - Fb), Math.abs(Sc.a[0] - Gb), Math.abs(Sc.a[1] - Hb), Math.abs(Sc.a[1] - Ib)].filter(function (qd, rd) { var sd = Math.abs(Sc.a[0] - Sc.b[0]) < 1e-6; return sd ? rd < 2 : rd >= 2; }));
id.borda = od <= 0.60 && jb.temGC;
if (id.borda) { md.push([0, Uc, fb.guardaCorpo.pesoLinear]); nd.push([0, Uc, fb.cargas.gc2]); }
var pd = u({ L: Uc, apoios: gd, G: { d: md, p: kd }, Q: { d: nd, p: ld }, b: Tc.secao.b, h: Tc.secao.h, classe: xb, perfil: gb("longa", zb) });
id.eta = pd.eta; id.ok = pd.ok; id.res = pd;
gd.forEach(function (qd, rd) { if (hd[rd]) { var sd = v(pd.reacoes, qd); if (/^PED@/.test(hd[rd])) { var td = Jb[hd[rd]]; Jb[hd[rd]] = td ? { NG: td.NG + sd[0], NQ: td.NQ + sd[1], viga: td.viga + "+" + Tc.id, h: td.h, bViga: Math.max(td.bViga, Tc.secao.b) } : { NG: sd[0], NQ: sd[1], viga: Tc.id, h: ((Tc.pedestais || []).filter(function (ud) { return hd[rd] === "PED@" + ud[0] + "," + ud[1]; })[0] || [0, 0, 0])[2], bViga: Tc.secao.b }; } else Jb[hd[rd]] = { NG: sd[0], NQ: sd[1], viga: Tc.id }; } });
yb.vigas.push(id);
});
var Kb = fa(fb, jb, hb, { minX: Fb, maxX: Gb, minY: Hb, maxY: Ib, hViga: Math.max.apply(null, pb.map(function (Sc) { return Sc.secao.h; }).concat([0])), hBarr: ub.h, pils: qb }), Lb = Kb.H, Mb = Math.max(1, qb.length), Nb = Lb / Mb, Ob = Nb, Pb = !!hb.pilarEngastado || (hb.pilar && hb.pilar.engastado), Qb = !!hb.amarracaoEdificacao;
var Rb = {}, Sb = 0, Tb = {}, Ub = null;
(function () {
var Sc = 0, Tc = P(hb).n, Uc = P(hb).d;
var Vc = P(hb), Wc = qb.length ? Math.min.apply(null, qb.map(function (gd) { return gd.secao.tipo === "circ" ? (hb.pilarete && hb.pilarete.aplainado ? hb.pilarete.aplainado.chord : gd.secao.d) : gd.secao.b; })) : 0.16, Xc = pb.length ? Math.min.apply(null, pb.map(function (gd) { return gd.secao.h; })) : 0.24, Yc = pb.length ? Math.min.apply(null, pb.map(function (gd) { return gd.secao.b; })) : 0.12;
var Zc = K(Vc, Wc, Xc, N(hb), O(hb).h), _c = []; pb.forEach(function (gd) { if (gd.p0 && gd.p1 && Math.abs(gd.p0[0] - gd.p1[0]) < 1e-6) { var hd = Math.round(gd.p0[0] * 1000) / 1000; if (_c.indexOf(hd) < 0) _c.push(hd); } });
var $c = {}, ad = {}, bd = 0, cd = 0, dd = {};
qb.forEach(function (gd) {
var hd = gd.secao.tipo === "circ", id = !!gd.engastado, jd = gd.h_livre != null ? gd.h_livre : Math.abs(gd.p1[2] - gd.p0[2]), kd = rb.some(function (td) { return td.id === gd.id.replace(/-P(\d+)$/, "-MF$1"); });
if (Qb || !(id || kd)) return;
var ld = c.classe2022(xb), md = 0, nd = 0;
if (id) { var od = (hb.pilar && hb.pilar.classe) || (hb.pilarete && hb.pilarete.classe) || (hd ? "nativa:D40" : xb), pd = hd ? Math.PI * Math.pow(gd.secao.d, 4) / 64 : gd.secao.b * Math.pow(gd.secao.h, 3) / 12; md = 3 * c.classe2022(od).Ec0m * 1e3 * pd / Math.pow(Math.max(jd, 0.1), 3); }
if (kd) { var qd = 2 * ld.Ec0m * 1e3 * O(hb).b * O(hb).h / 0.9, rd = Tc * f.kuPino(Uc, ld.rhok, false, 2) / 2; nd = 1 / (1 / qd + 1 / rd) / 2; }
var sd = false;
dd[gd.id] = sd;
$c[gd.id] = md + nd; ad[gd.id] = md + (sd ? nd : 0);
bd += $c[gd.id]; cd += ad[gd.id]; Tb[gd.id] = $c[gd.id]; Sb++;
});
var ed = {}, fd = {};
qb.forEach(function (gd) {
ed[gd.id] = (Sb > 0 && bd > 0) ? ($c[gd.id] != null ? Lb * $c[gd.id] / bd : 0) : Nb;
fd[gd.id] = (Sb > 0 && cd > 0) ? (ad[gd.id] != null ? Lb * ad[gd.id] / cd : 0) : (Sb > 0 ? 0 : Nb);
Rb[gd.id] = Math.max(ed[gd.id], fd[gd.id]);
});
Ub = { Y: ed, X: fd, kY: $c, kX: ad, somaY: bd, somaX: cd, comVao: dd, nX: Object.keys(ad).filter(function (gd) { return ad[gd] > 0; }).length };
})();
var Vb = (hb.modo !== "retangulo" && !Qb) ? Ka({ d: hb, pils: qb, pilReac: Jb, H: Lb, cl: xb, P: gb, hVigaMin: pb.length ? Math.min.apply(null, pb.map(function (Sc) { return Sc.secao.h; })) : 0, mfIds: qb.reduce(function (Sc, Tc) { if (rb.some(function (Uc) { return Uc.id === Tc.id.replace(/-P(\d+)$/, "-MF$1"); })) Sc[Tc.id] = 1; return Sc; }, {}) }) : null; yb.cx = Vb;
var Wb = qb.reduce(function (Sc, Tc) { return Math.max(Sc, Rb[Tc.id] || 0); }, 0); Ob = Wb;
yb.H = { total: Lb, porPilarete: Wb, parcelaUniforme: Nb, nPilaretes: Mb, nResistentes: Sb || Mb, porPilar: Rb, dir: Ub, info: Kb }; yb.pior = {}; yb.base = null;
var Xb = sb.length && Pb && qb.length ? Na(fb, gb, hb, sb, qb, Kb, xb, Jb) : null; yb.contraventamento = Xb;
qb.forEach(function (Sc) {
var Tc = Rb[Sc.id] || 0;
if (Vb && Vb.hxEng[Sc.id]) Tc = Math.max(Tc, Vb.hxEng[Sc.id]);
var Uc = Jb[Sc.id] || { NG: 0, NQ: 0 }, Vc = Sc.secao.tipo === "circ", Wc = Sc.h_livre != null ? Sc.h_livre : Math.abs(Sc.p1[2] - Sc.p0[2]), Xc = !!Sc.engastado;
var Yc = (hb.pilar && hb.pilar.classe) || (hb.pilarete && hb.pilarete.classe) || (Vc ? "nativa:D40" : xb), Zc = t(Yc) ? "mlc" : "";
var _c = (Vc ? Math.PI * Sc.secao.d * Sc.secao.d / 4 : Sc.secao.b * Sc.secao.h) * Wc * wb;
var $c = rb.some(function (Ne) { return Ne.id === Sc.id.replace(/-P(\d+)$/, "-MF$1"); });
var ad, bd, cd = [];
var dd = null, ed = null, fd = Qb;
if (fb.lateral.topoTravado && !Qb && !(Xb && Xb.credito)) yb.avisos.push("T7: topo dos pilares declarado TRAVADO pelo usuário, mas sem elemento verificado que trave (nem contraventamento em X com crédito, nem amarração à edificação calculada) no deck " + mb + ": o travamento NÃO foi creditado (pilar calculado sem ele); desmarcar a opção ou projetar o X/a amarração.");
var gd = Kb.qv > 0 ? Kb.qv * (Vc ? Sc.secao.d : Math.max(Sc.secao.b, Sc.secao.h)) * Wc : 0, hd = P(hb).n, id = P(hb).d, jd = null, kd = null;
if (Xc && $c && !fd) {
var ld = c.classe2022(xb), md = c.classe2022(Yc), nd = Vc ? Math.PI * Math.pow(Sc.secao.d, 4) / 64 : Sc.secao.b * Math.pow(Sc.secao.h, 3) / 12, od = md.Ec0m * 1e3 * nd, pd = 0.9, qd = pd / Math.SQRT2, rd = hd;
var sd = 2 * ld.Ec0m * 1e3 * O(hb).b * O(hb).h / pd, td = f.kuPino(id, ld.rhok, false, 2), ud = rd * td / 2, vd = 1 / (1 / sd + 1 / ud), wd = vd * qd * qd / 2, xd = E(od, Wc, wd), yd = null, zd = null, Ad;
for (Ad = 0; Ad < 4; Ad++) {
var Bd = xd.razao * 1.4 * (Tc * Wc + gd * Wc / 2), Cd = Math.max(0.1, (Vc ? Sc.secao.d : Sc.secao.b) - 0.06), Dd = ja(true, Bd, Cd, Uc.NG + _c, 1.4 * (Tc + gd));
zd = $(fb, gb, Sc, Yc, Bd, 1.4 * (Uc.NG + _c + fb.cargas.psi0 * Uc.NQ), 1.4 * (Tc + gd), Dd.Ktheta);
var Ed = zd.ok ? zd.Ktheta : null; if (Ed == null) break;
var Fd = yd != null && Math.abs(Ed - yd) <= 0.03 * yd; yd = Ed; xd = E(od, Wc, wd, yd); if (Fd) break;
}
dd = { Kth: wd, kMF: vd, kAx: sd, kDesl: ud, EI: od, razao: xd.razao, beta: xd.beta, nPm: rd, KuP: td, c: qd, Kb: yd };
}
if (!Xc && $c && !fd) {
var Gd = c.classe2022(xb), Hd = c.classe2022(Yc), Id = Vc ? Math.PI * Math.pow(Sc.secao.d, 4) / 64 : Sc.secao.b * Math.pow(Sc.secao.h, 3) / 12, Jd = Hd.Ec0m * 1e3 * Id, Kd = 0.9, Ld = Math.min(Kd / Math.SQRT2, 0.9 * Wc);
var Md = 2 * Gd.Ec0m * 1e3 * O(hb).b * O(hb).h / Kd, Nd = f.kuPino(id, Gd.rhok, false, 2), Od = hd * Nd / 2, Pd = 1 / (1 / Md + 1 / Od), Qd = Pd * Ld * Ld / 2, Rd = d.betaFlambagemMola({ C: Qd, EI: Jd, L: Wc }), Sd = Tc + gd / 2;
ed = { Kth: Qd, kMF: Pd, kAx: Md, kDesl: Od, EI: Jd, beta: Math.min(Rd.beta, 50), nu: Rd.x, kappa: Rd.CL_EI, nPm: hd, KuP: Nd, c: Ld, Heff: Sd, Fh: Sd * Wc / Ld, Mmax: Sd * (Wc - Ld) + gd * Wc / 8, Tx: Sd * (Wc - Ld) / Ld };
jd = ed.Fh * Math.SQRT2; kd = 1.4 * ed.Tx;
}
var Td = !!(Xc && Xb && !fd), Ud = null;
if (Td) {
var Vd = Vc ? Math.PI * Math.pow(Sc.secao.d, 4) / 64 : Sc.secao.b * Math.pow(Sc.secao.h, 3) / 12, Wd = c.classe2022(Yc).Ec0m * 1e3 * Vd, Xd = Vc ? Sc.secao.d : Sc.secao.b, Yd = Math.max(0.1, Xd - 0.06), Zd = 0.40, _d = Kb.qv > 0 ? Kb.qv * Xd * Wc : 0;
var $d = 1.4 * _d * Wc / 8 + Xb.Vmax * Zd, ae = (Uc.NG + _c) - Xb.Nov, be = Xb.Vmax + 1.4 * 0.625 * _d, ce = ja(true, $d, Yd, ae, be), de = Xb.credito ? d.betaEngastadoApoiado({ C: ce.Ktheta, EI: Wd, L: Wc }) : d.betaFlambagemMola({ C: Math.max(ce.Ktheta, 1e-3), EI: Wd, L: Wc });
Ud = { MdB: $d, NminB: ae, VdB: be, zB: Yd, sel: ce, Ktheta: ce.Ktheta, beta: de.beta, credito: Xb.credito, HownB: _d, passosB: de.passos };
}
if (Td) { bd = Xb.credito ? "engastado-apoiado (topo travado pelo contraventamento em X; base semirrígida)" : "balanço engastado (contraventamento NÃO verificado: sem crédito de topo travado)"; ad = Ud.beta; cd = Ud.passosB; }
else if (Xc) { var ee = fd; bd = dd ? "engastado + mãos-francesas (pórtico, topo com mola de rotação)" : (ee ? "engastado-articulado" : "balanço engastado"); ad = dd ? dd.beta : (ee ? 0.7 : 2.0);
if (!ee && !dd && fb.lateral.krBase) { var fe = Vc ? Math.PI * Math.pow(Sc.secao.d, 4) / 64 : Sc.secao.b * Math.pow(Sc.secao.h, 3) / 12, ge = c.classe2022(Yc).Ec0m * 1e3 * fe, he = d.betaFlambagemMola({ C: fb.lateral.krBase, EI: ge, L: Wc }); ad = he.beta; cd = he.passos; }
else if (!ee && !dd) {
var ie = Vc ? Math.PI * Math.pow(Sc.secao.d, 4) / 64 : Sc.secao.b * Math.pow(Sc.secao.h, 3) / 12, je = c.classe2022(Yc).Ec0m * 1e3 * ie, ke = Vc ? Sc.secao.d : Sc.secao.b, le = Math.max(0.1, ke - 0.06), me = 1.4 * (Tc * Wc + gd * Wc / 2), ne = ja(true, me, le, Uc.NG + _c, 1.4 * (Tc + gd)), oe = $(fb, gb, Sc, Yc, me, 1.4 * (Uc.NG + _c + fb.cargas.psi0 * Uc.NQ), 1.4 * (Tc + gd), ne.Ktheta), pe = oe.ok && oe.Ktheta != null ? oe.Ktheta : ne.Ktheta, qe = d.betaFlambagemMola({ C: Math.max(pe, 1e-3), EI: je, L: Wc });
ad = qe.beta; cd = ["Balanço engastado com a rigidez REAL da base (A4): " + ne.n + " chumbadores M" + ne.d + " → Kθ,chumb = " + j(ne.Ktheta, 0) + " kN·m/rad (n_tracionados·E·As/L_ef·z², L_ef 0,22 m adotado)" + (oe.ok && oe.Ktheta != null ? ", em série com os pinos madeira–chapa (N3) → Kθ = " + j(pe, 0) + " kN·m/rad; " : "; ligação madeira–chapa NÃO verificada, só os chumbadores; ") + qe.passos[0]]; }
if (dd) cd = ["Pórtico (R34): mão-francesa 6×12 cm a 45° (c = " + j(dd.c, 3) + " m) com " + dd.nPm + " parafusos Ø12 por ponta: k axial = E·A/L = " + j(dd.kAx, 0) + " kN/m em série com o deslizamento das duas pontas (n·Ku/2 = " + j(dd.kDesl, 0) + " kN/m; Ku = 2/3·Kser = " + j(dd.KuP, 0) + " kN/m por parafuso) → k = " + j(dd.kMF, 0) + " kN/m; Kθ,topo = k·c²/2 = " + j(dd.Kth, 0) + " kN·m/rad; EI do pilar = " + j(dd.EI, 0) + " kN·m². M_base/(H·h) = (K + a/2)/(2K + a/2) = " + j(dd.razao, 3) + " (balanço = 1,000); β = " + j(dd.beta, 2) + " (tan ν = −ν/κ, topo livre para deslocar). Premissa a validar pelo RT: a viga e os barrotes restringem a rotação da viga no apoio." + (dd.Kb ? " Base com a rigidez REAL (N3/A4): Kθ,base = " + j(dd.Kb, 0) + " kN·m/rad (pinos madeira–chapa em série com os chumbadores), com a qual β e o momento da base foram refeitos (mola de rotação também na base)." : " Base tomada como RÍGIDA: a ligação madeira–chapa NÃO foi verificada (ver a reprovação da base).")];
if (!ee && !fb.lateral.krBase && !dd) bd = "balanço engastado (mola real da base)"; }
else if (ed) { bd = "rotulado na base + mão-francesa (pórtico DESLOCÁVEL, topo com mola de rotação)"; ad = ed.beta;
cd = ["Pórtico de base ROTULADA (C1, r13): o topo anda com o deck, a horizontal só chega ao chão pelo cortante do pilarete — NÃO é pilar travado. Mão-francesa DUPLA (2 × 6×12 cm, metade do Fd em cada peça) a 45° (c = " + j(ed.c, 3) + " m) com " + ed.nPm + " parafusos Ø12 por ponta: k = " + j(ed.kMF, 0) + " kN/m (E·A/L em série com n·Ku/2); Kθ,topo = k·c²/2 = " + j(ed.Kth, 0) + " kN·m/rad; EI = " + j(ed.EI, 0) + " kN·m²; κ = Kθ·h/EI = " + j(ed.kappa, 2) + "; ν·tg ν = κ ⇒ ν = " + j(ed.nu, 4) + "; β = π/ν = " + j(ed.beta, 2) + " (≥ 2: nunca 1,0).",
"Estática (momento no pilar em torno do pé = 0, rótula): H_efetiva = Hp + Hown/2 = " + j(ed.Heff, 3) + " kN; componente horizontal na mão-francesa = H·h/c = " + j(ed.Fh, 2) + " kN → força axial F = H·h/c·√2 = " + j(ed.Fh * Math.SQRT2, 2) + " kN; força horizontal na ligação viga–pilarete = H·(h − c)/c = " + j(ed.Tx, 2) + " kN; momento máximo no pilarete (no nó da mão-francesa) M = H·(h − c) + Hown·h/8 = " + j(ed.Mmax, 3) + " kN·m (característico). Premissa a validar pelo RT: viga e barrotes restringem a rotação da viga no apoio."]; }
else { bd = Qb ? "rotulado-rotulado travado (amarração à edificação)" : ($c ? "rotulado-rotulado travado" : "rotulado sem travamento"); ad = 1.0; }
var re = ad * Wc, se = 1.4 * (Uc.NG + _c * 1.0 + Uc.NQ) - 0, te = 1.4 * (Tc + gd), ue = Xc ? (dd ? dd.razao : 1) * 1.4 * (Tc * Wc + gd * Wc / 2) : (ed ? 1.4 * ed.Mmax : 0), ve = dd ? (1 - dd.razao) * 1.4 * (Tc * Wc + gd * Wc / 2) : 0, we = 1.4 * (Uc.NG + _c + fb.cargas.psi0 * Uc.NQ);
if (Td) { ue = Ud.MdB; we += Xb.Nov; }
var xe = Vb && Vb.porPilar[Sc.id]; if (xe) we += xe.dNd;
var ye = null;
if (Xc) { var ze = Math.max(0.1, (Vc ? Sc.secao.d : Sc.secao.b) - 0.06), Ae = ja(true, ue, ze, Uc.NG + _c, te); ye = $(fb, gb, Sc, Yc, ue, we, te, Ae.Ktheta); }
function Be(Ne, Oe, Pe, Qe) {
var Re = gb(Pe, Zc), Se = Qe ? Qe.Mx : 0, Te = Qe ? Qe.My : 0;
if (Vc) { var Ue = d.circular2022({ N: -Ne, My: Math.sqrt(Math.pow(Oe + Se, 2) + Te * Te), Mz: 0, d: Sc.secao.d, L0: re, classe: Yc, perfil: Re }); return { eta: Ue.esbelto ? Math.max(Ue.eta, 1.0001) : Ue.eta, esbelto: Ue.esbelto, lambda: Ue.lambda, passos: Ue.passos }; }
var Ve = d.compressao2022({ N: Ne, Mx: Oe + Se, My: Te, b: Sc.secao.b, h: Sc.secao.h, L0x: re, L0y: re, classe: Yc, perfil: Re }); return { eta: Ve.esbelto ? Math.max(Ve.eta, 1.0001) : Ve.eta, esbelto: Ve.esbelto, lambda: Ve.lambda[0], passos: Ve.passos };
}
var Ce = Vc ? Sc.secao.d : Math.max(Sc.secao.b, Sc.secao.h), De = Ia(xe, Ce, Vb && Vb.sec ? Vb.sec.b : 0), Ee = Be(se, 0, "longa"), Fe = Be(we, ue, "curta", De), Ge = Math.max(Ee.eta, Fe.eta), He = { id: Sc.id, h: Wc, tipo: bd, L0: re, beta: ad, NG: Uc.NG, NQ: Uc.NQ, peso: _c, N1: se, N2: we, M2: ue, Hd: te, eta: Ge, ok: Ge <= 1 + 1e-9 && !Ee.esbelto && !Fe.esbelto, esbelto: Ee.esbelto || Fe.esbelto, lambda: Ee.lambda,
classe: Yc, b: Vc ? Sc.secao.d : Sc.secao.b, circ: Vc, travado: $c || Qb || Xc, eng: Xc, Fmf: jd, Tx_d: kd, Nfav: Uc.NG + _c - (xe ? xe.dNchar : 0), Hp: Tc, base: ye, pmR: ed, cv: Ud, cxMom: De, comMF: $c, portico: dd ? { Kth: dd.Kth, razaoMbase: dd.razao, beta: dd.beta, Mtopo_d: ve } : null, passos: ["Pilar " + Sc.id + " (" + bd + "), h = " + j(Wc) + " m, L0 = " + j(ad, 1) + "·h = " + j(re) + " m; reação da viga " + j(Uc.NG + Uc.NQ) + " kN (G " + j(Uc.NG) + " + Q " + j(Uc.NQ) + ") + peso próprio " + j(_c) + " kN.", "Combinação 1 (permanente + sobrecarga, longa duração): Nd = " + j(se) + " kN → η = " + j(Ee.eta, 3) + ".", "Combinação 2 (G + ψ0·Q + força horizontal do guarda-corpo, curta duração): Nd = " + j(we) + " kN, Hd = " + j(te, 3) + " kN" + (Xc ? ", Md = " + (dd ? j(dd.razao, 3) + "·" : "") + "1,4·(Hp·h + Hown·h/2) = 1,4·(" + j(Tc, 2) + "·" + j(Wc) + " + " + j(gd, 2) + "·" + j(Wc) + "/2) = " + j(ue) + " kN·m (vento no próprio pilar: " + j(gd, 2) + " kN a meia altura)" : (ed ? ", Md = 1,4·[H·(h − c) + Hown·h/8] = " + j(ue) + " kN·m (pórtico de base rotulada, ver acima)" : " (rótula: a horizontal vai às mãos-francesas)")) + " → η = " + j(Fe.eta, 3) + "."].concat(Td ? ["Pilar contraventado (r11): Md = 1,4·Hpilar·h/8 + Vquadro·z_nó = 1,4·" + j(Ud.HownB, 2) + "·" + j(Wc) + "/8 + " + j(Xb.Vmax, 2) + "·0,40 = " + j(Ud.MdB, 2) + " kN·m; N mín. na base (arrancamento) = " + j(Ud.NminB, 2) + " kN; base: " + Ud.sel.n + " chumbadores M" + Ud.sel.d + " → Kθ = n_tracionados·E·As/L_ef·z² = " + j(Ud.Ktheta, 0) + " kN·m/rad (L_ef 0,22 m adotado)."] : []).concat(cd).concat(ye ? ye.passos : []).concat(Fe.passos) };
var Ie = pb.filter(function (Ne) { return Ne.id === Uc.viga; })[0];
if (Ie) {
var Je = c.resistencias2022(xb, gb("longa", "mlc")), Ke = (Vc ? Sc.secao.d : Sc.secao.b) * 100, Le = se / ((Vc ? Sc.secao.d : Sc.secao.b) * Ie.secao.b) / 1e3, Me = Math.min(Je.fc90d * f.alfaN(Ke), 0.25 * Je.fc0d * f.alfaN(Ke));
He.apoio = { N: se, sigma: Le, limite: Me, eta: Le / Me, viga: Ie.id, bViga: Ie.secao.b, a: Ke };
if (Le / Me > (yb.pior.apoioMax || 0)) { yb.pior.apoioMax = Le / Me; yb.pior.apoioId = Sc.id; }
}
yb.pilaretes.push(He);
});
var Yb = yb.pilaretes.filter(function (Sc) { return Sc.base; }).sort(function (Sc, Tc) { return Tc.base.eta - Sc.base.eta; })[0];
if (Yb) yb.base = { eta: Yb.base.eta, ok: Yb.base.ok, id: Yb.id, verificacoes: Yb.base.verificacoes, passos: Yb.base.passos, Ktheta: Yb.base.Ktheta, f90: Yb.base.f90, grupo: Yb.base.grupo };
yb.geo = null;
if (yb.pilaretes.length) {
var Zb = yb.pilaretes[0].b, _b = Ja(Wb * 1.4, Vb ? Vb.VbMax : 0, yb.pilaretes.reduce(function (Sc, Tc) { return Math.max(Sc, Tc.Tx_d || 0); }, 0)), $b = Y(fb, _b, Zb, Zb), ac = $b && isFinite($b.comprimento) ? $b.comprimento : 0, bc = { eta: 0, id: null }, cc = [];
var dc = P(hb), ec = K(dc, (hb.pilarete && hb.pilarete.aplainado ? hb.pilarete.aplainado.chord : Zb), pb.length ? Math.min.apply(null, pb.map(function (Sc) { return Sc.secao.h; })) : 0.24, N(hb), O(hb).h), fc = 0.9 / Math.SQRT2, gc = ec.zdMax;
yb.pilaretes.forEach(function (Sc) {
var Tc = Sc.eng ? ((Sc.base && Sc.base.grupo && Sc.base.grupo.comprimento) || 0) : S, Uc = Tc + ac + R, Vc = Sc.comMF ? fc + gc + Tc + R : 0, Wc;
if (Vc > Uc) Uc = Vc; Wc = Uc / Math.max(Sc.h, 1e-6);
Sc.geo = { h: Sc.h, Lbase: Tc, Ltopo: ac, folga: R, necessario: Uc, necessarioMF: Vc, eta: Wc, cabe: Uc <= Sc.h + 1e-9 };
Sc.passos.push("Geometria do pilar (E5): altura livre " + j(Sc.h, 3) + " m " + (Sc.geo.cabe ? "≥" : "<") + " ligação da base (" + j(Tc, 3) + " m" + (Sc.eng ? "" : ", base rotulada: sapata inox adotada") + ") + ligação do topo (" + j(ac, 3) + " m) + folga mínima adotada (" + j(R, 2) + " m)" + (Vc > 0 && Vc >= Uc - 1e-9 ? "; com mão-francesa dupla: nó a " + j(fc, 3) + " m da viga + grupo " + j(gc, 3) + " m abaixo do nó + base + folga" : "") + " = " + j(Uc, 3) + " m → " + (Sc.geo.cabe ? "CABE" : "NÃO CABE (a viga passa a apoiar direto em pedestal da fundação, R57)") + ".");
if (Wc > bc.eta) bc = { eta: Wc, id: Sc.id }; if (!Sc.geo.cabe) cc.push({ id: Sc.id, h: Sc.h, necessario: Uc });
});
yb.geo = { Ft: _b, Ltopo: ac, folga: R, LbaseRot: S, pior: bc, falhas: cc };
}
yb.pedestais = [];
(function () {
var Sc = Object.keys(Jb).filter(function (sd) { return /^PED@/.test(sd); }), Tc = Sc.length;
if (!Tc) return;
var Uc = gb("curta", ""), Vc = c.resistencias2022(xb, gb("longa", "mlc")), Wc = T * 100, Xc = Math.min(Vc.fc90d * f.alfaN(Wc), 0.25 * Vc.fc0d * f.alfaN(Wc)), Yc = f.PADRAO, Zc = f.chumbadorFvRd(500, Math.PI / 4 * 12 * 12), _c = f.chumbadorFtRd(500, 84.3, 1.25), $c = 0, ad = null;
var bd = Sc.map(function (sd) { return Math.pow(Math.max(Jb[sd].h || 0.1, 0.1), -3); }), cd = bd.reduce(function (sd, td) { return sd + td; }, 0);
var dd = Sc.map(function (sd, td) { return 1.4 * Lb * Math.max(1 / Tc, bd[td] / cd); }), ed = Math.max.apply(null, dd), fd = Sc.reduce(function (sd, td) { return Math.max(sd, Jb[td].bViga || 0); }, 0);
var gd = U, hd = [0.006, 0.008, 0.010, 0.012, 0.016, 0.020].filter(function (sd) { return W * 1e3 * sd * sd / 4 * T / Yc.gamaA1 >= ed * gd - 1e-9; })[0] || 0.020;
var id = W * 1e3 * hd * hd / 4 * T / Yc.gamaA1, jd = ed * gd, kd = jd / id;
var ld = f.chapasExternas(0.012, Math.max(fd, 0.05), 0, c.classe2022(xb).rhok, Yc.fu, hd, "conifera"), md = ld * Uc.kmod / 1.4;
var nd = V, od = Math.max(X, fd + 2 * hd + 2 * 0.07), pd = Math.max(T, od) + 2 * nd, qd = (T * od * hd + 2 * T * 0.12 * hd) * 7900, rd = fd + 2 * hd + 0.07;
Sc.sort().forEach(function (sd, td) {
var ud = Jb[sd], vd = sd.slice(4).split(","), wd = 1.4 * (ud.NG + ud.NQ), xd = dd[td], yd = wd / (T * ud.bViga) / 1e3, zd = yd / Xc, Ad = mb + "-PD" + (td + 1 < 10 ? "0" : "") + (td + 1);
var Bd = Math.max(0, (xd * gd / rd - ud.NG) / 2), Cd = xd / 2 / Zc + Bd / _c, Dd = xd / (2 * md), Ed = xd * (ud.h + gd), Fd = xd / (T * 0.12) / 1e3 / Vc.fc90d;
yb.pedestais.push({ id: Ad, x: +vd[0], y: +vd[1], viga: ud.viga, h: ud.h, NG: ud.NG, NQ: ud.NQ, Nd: wd, Nmin: ud.NG, Hd: xd, Md: Ed, apoio: { sigma: yd, limite: Xc, eta: zd, chapa_m: T, bViga: ud.bViga },
chumbadores: { n: 2, d: 12, Vd: xd / 2, Td: Bd, FvRd: Zc, FtRd: _c, eta: Cd }, parafusosViga: { n: 2, d: 12, Rd: md, Vd: xd / 2, eta: Dd, Rk: ld }, abaU: { t: hd, L: T, braco: gd, Msd: xd * gd, Mrd: id, eta: xd * gd / id, apoioAba_eta: Fd },
concreto: { dimMin_m: pd, cBorda_m: nd, Hd: xd, Nd: wd, Md: Ed, kgU: qd }, eta: Math.max(zd, Cd, Dd, xd * gd / id, Fd) });
var Gd = yb.pedestais[yb.pedestais.length - 1], Hd = Vb && Vb.porPed[sd];
if (Hd) {
Gd.HdU = Gd.Hd; Gd.NminU = Gd.Nmin; Gd.Hd += Hd.Fh; Gd.Nd += Hd.Fv; Gd.Md += Hd.Fh * ud.h; Gd.Nmin -= Hd.Fv / 1.4;
Gd.cx = { dimMin: Math.max(pd, od + 0.15 + 2 * nd), Fh: Hd.Fh, Fv: Hd.Fv, n: Hd.spans.length, eta: Math.max.apply(null, Hd.spans.map(function (Jd) { return Jd.anc.eta; })), spans: Hd.spans }; Gd.eta = Math.max(Gd.eta, Gd.cx.eta);
}
var Id = yb.pedestais[yb.pedestais.length - 1].eta;
if (zd > (yb.pior.apoioMax || 0)) { yb.pior.apoioMax = zd; yb.pior.apoioId = Ad; }
if (Id > $c) { $c = Id; ad = Ad; }
});
yb.pedestalU = { t: hd, L: T, braco: gd, HdMax: ed, Mrd: id, Msd: jd, eta: kd, RdParafuso: md, RkParafuso: ld, _rhok: c.classe2022(xb).rhok, _kmod: Uc.kmod, dimMin_m: pd, cBorda_m: nd, kgU: qd, bAcross_m: od, bViga_m: fd, leverU_m: rd, fyInox_MPa: W, distribuicao: "o maior entre a divisão igual (1/" + Tc + ") e a parte pela rigidez de balanço ∝ 1/h³ (mesma seção de concreto)", nPed: Tc, w: bd.map(function (sd) { return sd / cd; }) };
yb.pedestalPior = { eta: $c, id: ad };
})();
if (rb.length) {
var hc = qb.reduce(function (Sc, Tc) { var Uc = Tc.h_livre != null ? Tc.h_livre : Math.abs(Tc.p1[2] - Tc.p0[2]); return Math.max(Sc, Kb.qv > 0 ? Kb.qv * (Tc.secao.tipo === "circ" ? Tc.secao.d : Math.max(Tc.secao.b, Tc.secao.h)) * Uc : 0); }, 0), ic = yb.pilaretes.reduce(function (Sc, Tc) { return Math.max(Sc, Tc.portico ? Tc.portico.Mtopo_d : 0); }, 0) / 1.4, jc = 0.9 / Math.SQRT2, kc = yb.pilaretes.reduce(function (Sc, Tc) { return Math.max(Sc, Tc.Fmf || 0); }, 0), lc = Math.max(kc, ic > 0 ? ic * Math.SQRT2 / jc : (kc > 0 ? 0 : (Ob + hc / 2) * Math.SQRT2)), mc = gb("curta", "mlc"), nc = O(hb), oc = d.compressao2022({ N: 1.4 * lc / 2, Mx: 0, My: 0, b: nc.b, h: nc.h, L0x: 0.9, L0y: 0.9, classe: xb, perfil: mc }), pc = c.resistencias2022(xb, mc), qc = 1.4 * lc / 2 / ((nc.b * (nc.h - 2 * 0.013)) * 1e3) / pc.ft0d;
var rc = f.PADRAO, sc = P(hb), tc = c.classe2022(xb), uc = c.classe2022(yb.pilaretes.length ? yb.pilaretes[0].classe : xb), vc = yb.pilaretes.length ? Math.min.apply(null, yb.pilaretes.map(function (Sc) { return Sc.b; })) : 0.16, wc = pb.length ? Math.min.apply(null, pb.map(function (Sc) { return Sc.secao.h; })) : 0.24, xc = sc.n, yc = sc.d,
zc = hb.pilarete && hb.pilarete.aplainado ? hb.pilarete.aplainado : null, Ac = K(sc, zc ? zc.chord : vc, wc, N(hb), O(hb).h), Bc = Ac.arr1, Cc = Ac.arr2, Dc = f.madeiraMadeira(yc, nc.b, zc ? zc.tf : vc, 0, Math.PI / 4, Math.min.apply(null, [tc.rhok, uc.rhok].filter(function (Sc) { return isFinite(Sc) && Sc > 0; })), rc.fu, false, "conifera"), Ec = f.nefFator(xc, Bc.a1, yc), Fc = Dc * mc.kmod / 1.4 * Ec, Gc = 1.4 * lc / (xc * Fc), Hc = Ac.cabe ? (zc ? Math.max.apply(null, yb.pilaretes.map(function (Sc) { return Sc.eta; })) * Math.max(zc.Afull / zc.A, zc.Ifull / zc.I) : 0) : 1.01;
var Ic = hb.modo === "retangulo", Jc = {}, Kc = Ic ? 1.01 : 0, Lc = { eta: 0 };
if (Ic) yb.avisos.push("T7: R34 — deck " + mb + ": mãos-francesas no topo do pilar sem solução para a 2ª direção (perpendicular às vigas). NÃO APROVADO: o contraventamento em X (R73) só está aplicado ao deck em modo máscara; usar o contraventamento em X entre pilares (R34).");
yb.travessa = Ic ? { eta: 1.01, ok: false, semTravessa: true, biapoiada: false } : null;
yb.maoFrancesa = { F: lc, Fd: 1.4 * lc, etaCompressao: Math.max(oc.eta, Lc.eta), etaTracao: qc, etaLigacao: Gc, eta: Math.max(oc.eta, Lc.eta, qc, Gc, Hc), ok: Math.max(oc.eta, Lc.eta, qc, Gc, Hc) <= 1 + 1e-9, arranjo2: Cc, delta: Ac.delta, c2: Ac.c2, Lmf2: Ac.Lmf2, n: rb.length, nPecas: rb.reduce(function (Sc, Tc) { return Sc + (Ic || Jc[Tc.id.replace("-MF", "-P")] ? 4 : 2); }, 0), nDirs: rb.reduce(function (Sc, Tc) { return Sc + (Ic || Jc[Tc.id.replace("-MF", "-P")] ? 2 : 1); }, 0), nIdsX: rb.filter(function (Sc) { return !Ic && Jc[Sc.id.replace("-MF", "-P")]; }).length, dupla: true, parafusosPorPonta: xc, dParafuso: yc, arranjo: Bc, sec: nc,
passos: [kc > 0 && kc >= lc - 1e-9 ? "Mão-francesa DUPLA (2 × 6×12 cm, metade do Fd em cada peça) a 45° (0,9 m) de pilarete de base ROTULADA (C1): F = H·h/c·√2 (equilíbrio de momentos do pilar em torno do pé, ver o pilarete) = " + j(lc, 3) + " kN (reversível: comprime ou traciona), Fd = " + j(1.4 * lc, 3) + " kN. Compressão (L0 = 0,9 m): η = " + j(oc.eta, 3) + "; tração: η = " + j(qc, 3) + "." : ic > 0 ? "Mão-francesa DUPLA (2 × 6×12 cm, metade do Fd em cada peça) a 45° (0,9 m) no pórtico do pilar (R34): o momento do topo (parcela da força horizontal que o pilar NÃO leva na base) é binário na mão-francesa: F = Mtopo/(c/√2) = " + j(ic, 2) + "/(" + j(jc / Math.SQRT2, 3) + ") = " + j(lc, 3) + " kN (reversível: comprime ou traciona), Fd = " + j(1.4 * lc, 3) + " kN. Compressão (L0 = 0,9 m): η = " + j(oc.eta, 3) + "; tração: η = " + j(qc, 3) + "." : "Mão-francesa DUPLA (2 × 6×12 cm, metade do Fd em cada peça) a 45° (0,9 m): F = (Hp + Hown/2)/cos45° = (" + j(Ob, 3) + " + " + j(hc, 3) + "/2)·1,414 = " + j(lc, 3) + " kN (reversível: comprime ou traciona), Fd = " + j(1.4 * lc, 3) + " kN. Compressão (L0 = 0,9 m): η = " + j(oc.eta, 3) + "; tração: η = " + j(qc, 3) + ".", "Ligação DUPLA (R59): " + xc + " parafusos passantes Ø" + Math.round(yc * 1000) + " por ponta em CORTE DUPLO (Tab. 19, 7.2; t1 = 60 mm de cada mão-francesa, t2 = " + j(vc * 1000, 0) + " mm do pilar; n_ef pela Tab. 14, a1 = " + j(Bc.a1 * 1000, 0) + " mm): Rk = " + j(Dc, 2) + " kN por parafuso (2 planos), Rd = Rk·kmod/γ·n_ef = " + j(Fc, 2) + " kN → η = " + j(Gc, 3) + ".", "Arranjo por ponta (Tab. 14 em CADA peça, no referencial da fibra dela): mão-francesa a1 = " + j(Bc.a1 * 1000, 0) + " mm (α = 0), a2 = " + j(Bc.a2 * 1000, 0) + " mm, a3,t = " + j(Bc.a3 * 1000, 0) + " mm, a4 = " + j(Bc.a4 * 1000, 0) + " mm; pilar/viga a 45° (a1 = " + j(Bc.tabPilar.a1 * 1000, 1) + " mm, a4,t = " + j(Bc.tabPilar.a4 * 1000, 0) + " mm). Sobreposição com o pilar de " + j(vc * 100, 0) + " cm e a viga de " + j(wc * 100, 0) + " cm: cabem no máximo " + Bc.nMaxPilar + " Ø" + Math.round(yc * 1000) + " por ponta no pilar e " + Bc.nMaxViga + " na viga; pedidos " + xc + " → " + (Bc.cabe ? "CABE" : "NÃO CABE (reprova)") + ". Comprimento da peça " + j(Bc.Lpeca, 2) + " m (0,9 m entre nós + sobra de " + j(Bc.sobraPilar * 100, 0) + " cm no pilar e " + j(Bc.sobraViga * 100, 0) + " cm na viga para a3,t)."] };
yb.maoFrancesa.passos.push("Direção X: SEM mão-francesa — a travessa biapoiada (R66) foi SUBSTITUÍDA pelo contraventamento em X de madeira entre pilaretes (R73): ver o item do contraventamento em X.");
}
var Mc = !yb.pilaretes.length && yb.pedestais.length > 0;
yb.estabilidade = { tipo: Mc ? "pedestais" : (Pb ? "base-engastada" : (rb.length ? "maos-francesas" : (Qb ? "amarracao-edificacao" : null))), engastado: Pb && !Mc, pedestais: yb.pedestais.length, maosFrancesas: rb.length, contraventamento: sb.length, amarrado: Qb };
if (Qb) yb.amarracao = ga(fb, gb, hb, k({}, Kb, { H: Kb.H + (Kb.Hpil || 0) / 2 }), { minX: Fb, maxX: Gb, minY: Hb, maxY: Ib }, pb);
function Nc(Sc) { var Tc = 0, Uc = null; Sc.forEach(function (Vc) { var Wc = isFinite(Vc.eta) ? Vc.eta : 99; if (Wc > Tc) { Tc = Wc; Uc = Vc.id; } }); return { eta: Tc, id: Uc }; }
var Oc = yb.pior.apoioMax || 0, Pc = yb.pior.apoioId;
yb.pior = { apoio: { eta: Oc, id: Pc }, tabua: { eta: yb.tabua.eta, id: mb + "-TAB" }, barrote: Nc(yb.barrotes), viga: Nc(yb.vigas), pilar: Nc(yb.pilaretes), mf: yb.maoFrancesa ? { eta: yb.maoFrancesa.eta, id: mb + "-MF" } : { eta: 0 }, tv: yb.travessa ? { eta: yb.travessa.eta, id: mb + "-TV" } : { eta: 0 }, cx: yb.cx ? { eta: yb.cx.eta, id: mb + "-CX" } : { eta: 0 }, base: yb.base ? { eta: yb.base.eta, id: mb + "-BASE" } : { eta: 0 }, cv: yb.contraventamento ? { eta: yb.contraventamento.eta, id: mb + "-CV" } : { eta: 0 }, amarracao: yb.amarracao ? { eta: yb.amarracao.eta, id: mb + "-AMARR" } : { eta: 0 } };
if (yb.H.dir && !Qb && yb.pilaretes.length && yb.maoFrancesa && (yb.pior.mf.eta > 1 + 1e-9 || yb.pior.tv.eta > 1 + 1e-9 || yb.pior.pilar.eta > 1 + 1e-9)) {
var Qc = Math.max.apply(null, Object.keys(yb.H.dir.Y).map(function (Sc) { return yb.H.dir.Y[Sc]; })), Rc = Math.max.apply(null, Object.keys(yb.H.dir.X).map(function (Sc) { return yb.H.dir.X[Sc]; }));
if (Rc >= Qc - 1e-9) yb.avisos.push("T7: R53x — deck " + mb + ": falta rigidez lateral em X: só " + yb.H.dir.nX + " dos " + yb.H.nResistentes + " pilaretes têm travessa/mão-francesa na direção X e o H inteiro (" + j(yb.H.total, 2) + " kN) se reparte entre eles (parcela máx. " + j(Rc, 2) + " kN contra " + j(Qc, 2) + " kN em Y): η mão-francesa = " + j(yb.pior.mf.eta, 2) + ", travessa = " + j(yb.pior.tv.eta, 2) + ", pilarete = " + j(yb.pior.pilar.eta, 2) + ". O laço já cresceu os parafusos e a seção do pilarete até o limite; a seção da mão-francesa (6×12) não cresce no motor. NÃO APROVADO (sem nova divisão de carga).");
}
yb.pior.geo = yb.geo ? yb.geo.pior : { eta: 0 }; yb.pior.ped = yb.pedestalPior || { eta: 0 };
return yb;
}
function Pa(fb, gb, hb, ib) {
if (!hb) return null;
if (!hb.longarinas) { ib.push("T7: escada de OUTRO material (concreto, na arquitetura): só os degraus de madeira entram como item de orçamento; a estrutura da escada e a fixação dos degraus são do projeto da escada."); return { tipo: "outro-material", longarinas: null, degraus: hb.degraus, eta: 0, ok: true, passos: ["Escada de outro material: sem verificação de longarinas pela madeira (declarado)."] }; }
var jb = hb.longarinas, kb = jb.xs.length, lb = hb.largura || (kb > 1 ? (jb.xs[kb - 1] - jb.xs[0]) + 0.10 : 0.90), mb = Math.sqrt(Math.pow(jb.y1 - jb.y0, 2)), nb = jb.z1 - jb.z0, ob = Math.sqrt(mb * mb + nb * nb), pb = mb / ob;
var qb = k({ classe: fb.tabua.classe, e: 0.04, gama: fb.tabua.gama }, hb.degrau || {}), rb = fb.classe, sb = t(rb) ? "mlc" : "", tb = 2.5, ub = lb / kb;
var vb = (qb.gama * qb.e * ub + jb.b * jb.h * fb.pesoMLC) / pb, wb = tb * ub;
var xb = u({ L: mb, apoios: [0, mb], G: { d: [[0, mb, vb]] }, Q: { d: [[0, mb, wb]] }, b: jb.b, h: jb.h, classe: rb, perfil: gb("longa", sb) });
var yb = 1.4 * (vb + wb) * mb / 2, zb = gb("longa", sb).kmod, Ab = c.resistencias2022(rb, gb("longa", sb)), Bb = hb.apoioBase || 0.10, Cb = yb / (jb.b * Bb) / 1e3, Db = Math.min(Ab.fc90d * f.alfaN(Bb * 100), 0.25 * Ab.fc0d * f.alfaN(Bb * 100)), Eb = Cb / Db;
var Fb = kb > 1 ? (jb.xs[1] - jb.xs[0]) : lb, Gb = k({}, qb), Hb = 2.5, Ib = u({ L: Fb, apoios: [0, Fb], G: { d: [[0, Fb, qb.gama * qb.e * 0.28]] }, Q: { p: [[Fb / 2, Hb]] }, b: 0.28, h: qb.e, classe: qb.classe, perfil: gb("curta") }),
Jb = u({ L: Fb, apoios: [0, Fb], G: { d: [[0, Fb, qb.gama * qb.e * 0.28]] }, Q: { d: [[0, Fb, tb * 0.28]] }, b: 0.28, h: qb.e, classe: qb.classe, perfil: gb("longa") });
var Kb = Math.max(xb.eta, Eb, Ib.eta, Jb.eta);
var Lb = f.PADRAO, Mb = f.chapasExternas(0.012, jb.b, Math.PI / 2, c.classe2022(rb).rhok, Lb.fu, 0.006, "conifera"), Nb = Mb * gb("longa", sb).kmod / 1.4, Ob = Math.max(2, Math.ceil(yb / Nb)), Pb = yb / (Ob * Nb);
var Qb = jb.z1 >= jb.z0 ? jb.y1 : jb.y0, Rb = jb.xs.map(function (Sb, Tb) { return { id: "ESC-L" + (Tb + 1), x: Sb, y: Qb, RG: vb * mb / 2, RQ: wb * mb / 2 }; });
return { tipo: "madeira", topos: Rb, nLongarinas: kb, largura: lb, Lh: mb, Ls: ob, inclinacao: Math.atan(nb / mb) * 180 / Math.PI, longarina: xb, degrauConcentrada: Ib, degrauDistribuida: Jb, R: yb, apoioBase: { sigma: Cb, resistencia: Db, eta: Eb },
ligacaoTopo: { n: Ob, Rd: Nb, eta: Pb, ok: Pb <= 1 + 1e-9 }, eta: Math.max(Kb, Pb), ok: Kb <= 1 + 1e-9 && Pb <= 1 + 1e-9, apoios: !!(hb.apoioTopo !== false && hb.apoioBase !== false),
passos: ["Escada " + kb + " longarinas " + j(jb.b * 100, 0) + "×" + j(jb.h * 100, 0) + " cm, vão horizontal " + j(mb) + " m, inclinação " + j(Math.atan(nb / mb) * 180 / Math.PI, 1) + "°, largura " + j(lb) + " m; carga variável 2,5 kN/m² (NBR 6120 Tab. 10, escadas residenciais privativas, p. 21): qG = " + j(vb, 3) + ", qQ = " + j(wb, 3) + " kN/m por longarina → η = " + j(xb.eta, 3) + " (flexão " + j(xb.eta_flexao, 3) + ", flecha " + j(xb.eta_flecha, 3) + ").",
"Degrau " + j(qb.e * 100, 1) + " cm (" + qb.classe + "), vão " + j(Fb) + " m: carga concentrada isolada 2,5 kN (nota t da Tab. 10, p. 26) η = " + j(Ib.eta, 3) + "; distribuída 2,5 kN/m² η = " + j(Jb.eta, 3) + ".", "Reação Rd = " + j(yb, 2) + " kN por longarina; apoio na base " + j(Bb * 100, 0) + " cm: σc,90 = " + j(Cb, 3) + " MPa ≤ " + j(Db, 3) + " MPa (η = " + j(Eb, 3) + "); ligação ao deck: " + Ob + " parafusos Ø12 em corte duplo (chapas externas) η = " + j(Pb, 3) + "."] };
}
function Qa(fb, gb) {
var hb = 0, ib = 0, jb = fb / 2, kb, lb, mb = 0.001;
for (kb = -jb + mb / 2; kb < jb; kb += mb) for (lb = -jb + mb / 2; lb < jb; lb += mb) { if (lb * lb + kb * kb <= jb * jb && Math.abs(lb) <= gb / 2 && Math.abs(kb) <= gb / 2) { hb += mb * mb; ib += kb * kb * mb * mb; } }
return { A: hb, I: ib, Afull: Math.PI * fb * fb / 4, Ifull: Math.PI * Math.pow(fb, 4) / 64, tf: gb, chord: 2 * Math.sqrt(Math.max(0, jb * jb - gb * gb / 4)) };
}
function Ra(fb, gb) {
var hb = l(fb);
hb.decks.forEach(function (ib) {
var jb = gb && gb[ib.id]; if (!jb) return;
if (jb.tabua && jb.tabua.e) ib.tabua = jb.tabua.e;
if (jb.barrote) ib.barrote = k({}, ib.barrote, jb.barrote);
if (jb.viga) { if (ib.modo === "retangulo") ib.vigas = k({}, ib.vigas, jb.viga); else ib.viga = k({}, ib.viga, jb.viga); }
if (jb.pilarete) { if (ib.modo === "retangulo") ib.pilar = k({}, ib.pilar, jb.pilarete); else ib.pilarete = k({}, ib.pilarete, jb.pilarete); }
if (ib.modo !== "retangulo" && ib.pilarete && ib.pilarete.forma === "circ" && ib.pilarete.d && jb.pilarete && jb.pilarete.b != null && jb.pilarete.d == null) {
ib.pilarete = k({}, ib.pilarete, { forma: "ret", b: jb.pilarete.b, serradoMF: true }); delete ib.pilarete.d;
} else if (ib.modo !== "retangulo" && ib.pilarete && ib.pilarete.forma === "circ" && ib.pilarete.d) {
var kb = ib.pilarete.d, lb = P(ib), mb = Qa(kb, 0.8 * kb), nb = J(lb.n, 0.9, { d: lb.d, bPil: mb.chord, hViga: ib.viga ? ib.viga.h : 0.24 });
if (nb.cabe) ib.pilarete = k({}, ib.pilarete, { aplainado: { tf: mb.tf, chord: mb.chord, A: mb.A, I: mb.I, Afull: mb.Afull, Ifull: mb.Ifull } });
else { ib.pilarete = k({}, ib.pilarete, { forma: "ret", b: kb, serradoMF: true, d: null }); delete ib.pilarete.d; }
}
if (jb.cv && ib.modo === "retangulo") ib.pilar = k({}, ib.pilar, { cv: k({}, ib.pilar.cv, jb.cv) });
});
return hb;
}
function Sa(fb) {
var gb = {};
fb.decks.forEach(function (hb) {
var ib = hb.modo === "retangulo";
gb[hb.id] = { tabua: { e: hb.tabua }, barrote: { b: hb.barrote.b, h: hb.barrote.h }, viga: ib ? { b: hb.vigas.b, h: hb.vigas.h } : { b: hb.viga.b, h: hb.viga.h }, pilarete: ib ? { d: hb.pilar.d } : (hb.pilarete.forma === "circ" ? { d: hb.pilarete.d } : { b: hb.pilarete.b }) };
if (ib && hb.pilar.contraventamento) gb[hb.id].cv = k({}, hb.pilar.cv || (hb.pilar.contraventamento.tipo === "tirante" ? { d: 0.016 } : { b: La[0][0], h: La[0][1] }));
});
return gb;
}
function Ta(fb, gb, hb) {
var ib = (gb.guardaCorpo || []).filter(function (kb) { return !kb.deck || kb.deck === hb.id; }), jb = ib.reduce(function (kb, lb) { return Math.max(kb, lb.L); }, 0);
return { temGC: ib.length > 0, Lmax: jb, n: ib.length, itens: ib };
}
function Ua(fb, gb) {
var hb = r(fb), ib = s(hb), jb = [], kb = Ra(hb.params, gb);
var lb = e.T7.fonte(k({}, kb, { classe: hb.classe })), mb = { decks: {}, avisos: jb, fonte: lb, params: kb, q: hb, grupos: {}, pior: {} };
if (!hb.guardaCorpo.regiao) jb.push("T7: região do país (NBR 10821-2:2017, Fig. 4) NÃO informada: adotada a região V, a mais severa, para a carga do guarda-corpo (NBR 14718, Tab. 1, p. 6) — informar a região da obra.");
if (hb.cargas.concentrada != null) jb.push("T7: a NBR 6120:2019 (Tab. 10, p. 18) não fixa carga concentrada para varandas/terraços (\"‒\"); a verificação da tábua usa Qk = " + j(hb.cargas.concentrada) + " kN isolada, por analogia com o elemento isolado de cobertura (6.4, p. 30) — adoção a confirmar pelo RT.");
var nb = 0, ob = Pa(hb, ib, kb.escada, jb), pb = ob && ob.topos ? ob.topos : [], qb = {};
kb.decks.forEach(function (Ib) { var Jb = Ib.id, Kb = [], Lb = []; lb.pecas.forEach(function (Mb) { if (Mb.id.indexOf(Jb + "-") === 0 && Mb.p0 && Mb.p1) { Kb.push(Mb.p0[0], Mb.p1[0]); Lb.push(Mb.p0[1], Mb.p1[1]); } }); qb[Jb] = Kb.length ? [Math.min.apply(null, Kb), Math.max.apply(null, Kb), Math.min.apply(null, Lb), Math.max.apply(null, Lb)] : null; });
function rb(Ib, Jb, Kb) { if (!Ib) return 1e9; var Lb = Math.max(Ib[0] - Jb, 0, Jb - Ib[1]), Mb = Math.max(Ib[2] - Kb, 0, Kb - Ib[3]); return Math.sqrt(Lb * Lb + Mb * Mb); }
var sb = {}; pb.forEach(function (Ib) { var Jb = null, Kb = 1e9; kb.decks.forEach(function (Lb) { var Mb = rb(qb[Lb.id], Ib.x, Ib.y); if (Mb < Kb) { Kb = Mb; Jb = Lb.id; } }); if (Jb && Kb <= 0.8) (sb[Jb] = sb[Jb] || []).push(Ib); else jb.push("T7: o topo da " + Ib.id + " (x " + j(Ib.x) + ", y " + j(Ib.y) + ") fica a mais de 0,8 m de qualquer deck: a reação da escada não entra nas vigas."); });
kb.decks.forEach(function (Ib) {
var Jb = Ta(hb, kb, Ib), Kb = Ib.cota, Lb = Ib.terreno ? Ib.terreno((Ib.rects ? Ib.rects[0][0] : Ib.x0), (Ib.rects ? Ib.rects[0][2] : Ib.y0)) : 0;
var Mb = Ib.modo === "retangulo" ? (Ib.cota - (Ib.pilar.zBase || 0)) : Math.max(0.1, Kb - (Lb || 0));
nb = Math.max(nb, Mb);
var Nb = { temGC: Jb.temGC, Lmax: Jb.Lmax, n: Jb.n };
var Ob = Oa(hb, ib, Ib, lb, Nb, sb[Ib.id]); Ob.alturaDeck = Mb; mb.decks[Ib.id] = Ob; (Ob.avisos || []).forEach(function (Pb) { if (jb.indexOf(Pb) < 0) jb.push(Pb); });
["tabua", "barrote", "viga", "pilar", "mf", "tv", "cx", "cv", "apoio", "amarracao", "base", "geo", "ped"].forEach(function (Pb) { if (Ob.pior[Pb] && Ob.pior[Pb].eta) mb.grupos[Ib.id + "/" + Pb] = { eta: Ob.pior[Pb].eta, id: Ob.pior[Pb].id }; });
if (!Ob.estabilidade.tipo) jb.push("T7: o deck " + Ib.id + " não tem estabilidade lateral definida (nem mão-francesa, nem base engastada, nem amarração à edificação).");
});
var tb = 0; Object.keys(mb.decks).forEach(function (Ib) { mb.decks[Ib].pilaretes.forEach(function (Jb) { tb = Math.max(tb, Jb.h); }); });
mb.hPiletreMax = tb;
var ub = Object.keys(mb.decks).map(function (Ib) { var Jb = mb.decks[Ib].H.info; return { id: Ib, qv: Jb.qv, z: Jb.zTopo, vento: Jb.vento, origem: Jb.origemQ }; }).filter(function (Ib) { return Ib.qv > 0; });
mb.ventoDeck = ub;
var vb = ub.map(function (Ib) { return Ib.vento && Ib.vento.avisoS3; }).filter(Boolean)[0]; if (vb) jb.push(vb);
if (!ub.length) jb.push(tb > 1.5 + 1e-9 ? "T7: vento NÃO considerado e há pilaretes/pilares mais altos que 1,5 m (h máx. " + j(tb) + " m): informar a localização da obra (V0), a categoria de rugosidade e o grupo S3 (NBR 6123) para a estabilidade lateral — sem eles o deck não pode ser emitido."
: "T7: vento sobre o deck e o guarda-corpo vazado NÃO considerado (pilaretes até 1,5 m; informar a localização da obra, a categoria e o grupo S3 pela NBR 6123); a estabilidade lateral usa a força horizontal do guarda-corpo (NBR 6120, Tab. 12).");
else if (ub.every(function (Ib) { return !Ib.vento; })) jb.push("T7: vento no deck com a pressão informada de " + j(ub[0].qv) + " kN/m² (tratada como pressão dinâmica q; Ca pela Fig. 6 da NBR 6123; ψ0 = " + j(hb.lateral.psiVento, 1) + ") — pressão e ψ0 a confirmar pelo RT; sem a localização da obra o motor não calcula q pela NBR 6123.");
else jb.push("T7: vento no deck calculado pela NBR 6123 NA COTA do topo do guarda-corpo/pilarete — " + ub.map(function (Ib) { return Ib.id + ": q = " + j(Ib.qv, 3) + " kN/m² (z = " + j(Ib.z, 2) + " m)"; }).join("; ") + "; Ca do guarda-corpo pela Fig. 6 da NBR 6123 (sotavento pela Fig. 8), faixa do deck como placa (Ca = 2,0), pilaretes Ca = 1,0 adotado, e ψ0 = " + j(hb.lateral.psiVento, 1) + " — Ca dos pilaretes e ψ0 a confirmar pelo RT.");
var wb = [["Qk = " + j(hb.cargas.concentrada) + " kN isolada sobre a tábua, por analogia com a NBR 6120:2019 6.4 (a Tab. 10 não traz carga concentrada para varandas)", "cargas.concentrada"], ["classe do pilar roliço D40 e da tábua de cumaru D60 SEM laudo da espécie", "classe"], ["fu = " + hb.guardaCorpo.fixacao.fu + " MPa do parafuso/chumbador sem fonte (a favor: inox A4-70 tem 700 MPa)", "guardaCorpo.fixacao.fu"]];
wb.forEach(function (Ib) { if (Ib[1] === "classe" || Ib[1] === "guardaCorpo.fixacao.fu") jb.push("T7: adotado (a confirmar pelo RT): " + Ib[0] + "."); });
mb.premissas = [{ cod: "Qk", texto: wb[0][0], quem: "RT" }, { cod: "regiao", texto: "região do país da NBR 14718 " + (hb.guardaCorpo.regiao ? "informada: " + hb.guardaCorpo.regiao : "NÃO informada: adotada a região V (a mais severa)") , quem: "RT" }, { cod: "classe", texto: wb[1][0], quem: "RT/fornecedor" }, { cod: "fu", texto: wb[2][0], quem: "RT" },
{ cod: "vento", texto: ub.length ? "vento no deck: q da NBR 6123 na cota do topo (" + ub.map(function (Ib) { return Ib.id + " q = " + j(Ib.qv, 3) + " kN/m² a " + j(Ib.z, 2) + " m"; }).join("; ") + "), Ca do guarda-corpo pela Fig. 6 da NBR 6123:1988 (φ = Ae/A; sotavento pela Fig. 8), faixa do deck como placa (Ca = 2,0), pilaretes Ca = 1,0 adotado, ψ0 = " + j(hb.lateral.psiVento, 1) : "vento no deck NÃO considerado" , quem: "RT" }];
if (Object.keys(mb.decks).some(function (Ib) { return mb.decks[Ib].pilaretes.some(function (Jb) { return Jb.comMF && !Jb.eng; }); })) mb.premissas.push({ cod: "E3", texto: "PENDÊNCIA DECLARADA (E3, revisão final): a rigidez lateral do pilarete com mão-francesa e base rotulada é tomada como k_MF/2, independente da altura; o modelo físico é k = 1/(h²/(k_MF·c²/2) + h³/(3·E·I)), e por ele os pilaretes MAIS CURTOS recebem mais horizontal que a parcela adotada (Casa Mar DS: até ~2,3 × na ligação viga–pilarete e na base dos curtos, com folga nos casos conferidos; a força na mão-francesa fica a favor: ~4,2 kN pelo modelo físico contra 8,0 kN adotado). Aproximação a refinar (distribuição pela rigidez real) e a validar pelo RT; num deck que MISTURE pilares engastados e com mão-francesa, o engastado fica quase sem carga neste modelo", quem: "RT" });
var xb = []; Object.keys(mb.decks).forEach(function (Ib) { (mb.decks[Ib].muretas || []).forEach(function (Jb) { xb.push(Jb); }); });
if (xb.length) {
var yb = lb.pecas.filter(function (Ib) { return Ib.mureta && Ib.p0; }), zb = []; yb.forEach(function (Ib) { var Jb = i(Ib.p0[0], 2); if (zb.indexOf(Jb) < 0) zb.push(Jb); });
var Ab = "T7: R35 — " + xb.length + " trecho(s) de viga (" + xb.map(function (Ib) { return Ib.id; }).join(", ") + "; linhas x = " + zb.map(function (Ib) { return j(Ib, 2); }).join("; ") + "; " + j(xb.reduce(function (Ib, Jb) { return Ib + Jb.L; }, 0), 1) + " m) apoiado(s) em MURETA da fundação SÓ NO TRECHO a menos de 15 cm do terreno (o resto da viga continua viga) — ALTURAS das muretas a informar à fundação (do terreno do modelo ao topo): " + xb.map(function (Ib) { return Ib.id + " " + j(Ib.altura_min_m || 0, 2) + " a " + j(Ib.altura_max_m || 0, 2) + " m"; }).join("; ") + " — confirmar com a fundação (outra empresa): reação informada ao projeto de fundação (chapa inox 316 + neoprene é item nosso). Para manter as vigas, desligar a opção \"Não usar mureta\" na entrada do deck (muretaSeAbaixoDoTerreno = falso).";
jb.push(Ab); mb.premissas.push({ cod: "R35", texto: Ab, quem: "fundação / RT" });
}
var Bb = []; Object.keys(mb.decks).forEach(function (Ib) { (mb.decks[Ib].pedestais || []).forEach(function (Jb) { Bb.push(Jb); }); });
if (Bb.length) {
var Cb = "T7: R57 — " + Bb.length + " apoio(s) da viga em PEDESTAL/BLOCO da fundação (OUTRA EMPRESA) em vez de pilar de madeira, porque a altura livre não comporta a ligação da base + a ligação do topo + folga mínima de " + j(R, 2) + " m (adotada): " + (function () { var Ib = Bb.filter(function (Jb) { return Jb.h > 1.2 + 1e-9; }); return Ib.length ? "[ALTURA: " + Ib.length + " de " + Bb.length + " pedestais passam de 1,20 m (máx. " + j(Math.max.apply(null, Bb.map(function (Jb) { return Jb.h; })), 2) + " m) — escopo/custo da fundação: decisão do ROGÉRIO] " : ""; })() + Bb.map(function (Ib) { return Ib.id + " (x " + j(Ib.x, 2) + ", y " + j(Ib.y, 2) + "; altura " + j(Ib.h, 2) + " m; N,d " + j(Ib.Nd, 1) + " kN, N mín " + j(Ib.Nmin, 1) + " kN, H,d " + j(Ib.Hd, 1) + " kN)"; }).join("; ") + " — INTERFACE: reação e altura acima informadas à fundação (a horizontal total do deck vai por inteiro aos pedestais, que devem resistir ao cortante e ao momento H·h na base; os pilaretes de madeira do mesmo deck seguem calculados com a sua parcela, em envelope). Nosso: chapa de apoio inox 316 + neoprene (σc,90 sobre " + j(T * 100, 0) + " cm de chapa e 2 chumbadores M12 ao corte verificados) — confirmar com a fundação.";
jb.push(Cb); mb.premissas.push({ cod: "R57", texto: Cb, quem: "fundação / RT" });
}
mb.guardaCorpo = null;
if ((kb.guardaCorpo || []).length) {
var Db = A(hb, nb), Eb = B(hb, ib, Db), Fb = kb.decks[0], Gb = Fb.modo === "retangulo" ? Fb.vigas : Fb.viga, Hb = (Fb.tabua || hb.tabua.e) + Fb.barrote.h;
Eb.fixacao = C(hb, ib, Db, Gb.b, Gb.h, Hb, { hBarrote: Fb.barrote.h });
if (Db.c.assumida) jb.push("T7: guarda-corpo calculado com a carga da região V (" + Db.c.seguranca + " N/m de segurança) por falta da região da obra.");
mb.guardaCorpo = Eb;
lb.pecas.forEach(function (Ib) {
if (!/^GC\d+$/.test(Ib.id)) return; var Jb = hb.guardaCorpo, Kb = Eb.fixacao;
Ib.especificacao = "h " + j(Jb.h) + " m (NBR 14718, 4.4.1.1); carga de segurança " + Db.c.seguranca + " N/m (Tab. 1, região " + Db.c.regiao + ") e 1,0 kN/m (NBR 6120, Tab. 12) na fixação: montantes " + j(Jb.montante.b * 100, 0) + "×" + j(Jb.montante.h * 100, 0) + " cm a cada " + j(Jb.montante.passo) + " m (η " + j(Eb.montante.eta, 2) + "), em suporte de chapa inox " + j(Jb.fixacao.tChapaU * 1000, 0) + " mm em U parafusado à viga de borda (2 Ø" + j(Jb.fixacao.d * 1000, 0) + " passantes em prumo, z = " + j(Kb.z * 100, 0) + " cm" + (Kb.lado === "3d" ? ", arruela 3d" : ", chapa de apoio " + Math.round(Kb.lado * 1000) + "×" + Math.round(Kb.lado * 1000) + "×8 mm do lado oposto") + ") + bloqueio entre barrotes com " + Kb.bloqueio.n + " parafusos de rosca total; corrimão " + j(Jb.corrimao.b * 100, 0) + "×" + j(Jb.corrimao.h * 100, 0) + " cm; réguas verticais " + j(Jb.regua.b * 100, 0) + "×" + j(Jb.regua.b * 100, 0) + " cm, vão livre " + j(Eb.reguas.vaoLivre * 100, 1) + " cm ≤ 11 cm";
Ib.verificado = true;
});
mb.grupos["GC/montante"] = { eta: Eb.montante.eta, id: "GC-montante" }; mb.grupos["GC/fixacao"] = { eta: Eb.fixacao.eta, id: "GC-fixacao" };
mb.grupos["GC/deslocamento"] = { eta: Eb.deslocamento.eta, id: "GC-desloc" }; mb.grupos["GC/corrimao"] = { eta: Eb.corrimao.eta, id: "GC-corrimao" };
if (!Eb.reguas.ok) mb.grupos["GC/reguas"] = { eta: Eb.reguas.vaoLivre / 0.11, id: "GC-reguas" };
}
(function () {
var Ib = null, Jb = null, Kb = lb.pecas, Lb = function (Rb) { return Rb.secao ? Rb.secao.h : 0.16; };
(function () {
var Rb = 0; Object.keys(mb.decks).forEach(function (Sb) { var Tb = mb.decks[Sb].pedestalU; if (Tb && Tb.t > Rb) Rb = Tb.t; });
Object.keys(mb.decks).forEach(function (Sb) {
var Tb = mb.decks[Sb], Ub = Tb.pedestalU; if (!Ub || Ub.t >= Rb - 1e-9) return;
var Vb = W * 1e3 * Rb * Rb / 4 * T / f.PADRAO.gamaA1, Wb = f.chapasExternas(0.012, Math.max(Ub.bViga_m, 0.05), 0, Ub._rhok, f.PADRAO.fu, Rb, "conifera"), Xb = Wb * Ub._kmod / 1.4, Yb = (T * Ub.bAcross_m * Rb + 2 * T * 0.12 * Rb) * 7900, Zb = 0;
Tb.pedestais.forEach(function (_b) { var $b = _b.HdU != null ? _b.HdU : _b.Hd; _b.abaU = { t: Rb, L: T, braco: U, Msd: $b * U, Mrd: Vb, eta: $b * U / Vb, apoioAba_eta: _b.abaU.apoioAba_eta }; _b.parafusosViga.Rk = Wb; _b.parafusosViga.Rd = Xb; _b.parafusosViga.eta = (_b.HdU != null ? _b.HdU : _b.Hd) / (2 * Xb); _b.concreto.kgU = Yb; _b.eta = Math.max(_b.apoio.eta, _b.chumbadores.eta, _b.parafusosViga.eta, _b.abaU.eta, _b.abaU.apoioAba_eta, _b.cx ? _b.cx.eta : 0); Zb = Math.max(Zb, _b.eta); });
Ub.t = Rb; Ub.Mrd = Vb; Ub.Msd = Ub.HdMax * U; Ub.eta = Ub.Msd / Vb; Ub.RkParafuso = Wb; Ub.RdParafuso = Xb; Ub.kgU = Yb; Tb.pedestalPior = { eta: Math.max(Zb, 0), id: Tb.pedestalPior && Tb.pedestalPior.id };
mb.grupos[Sb + "/ped"] = { eta: Zb, id: Tb.pedestalPior.id };
});
})();
Object.keys(mb.decks).forEach(function (Rb) {
var Sb = mb.decks[Rb], Tb = Sb.maoFrancesa; if (Tb && !Ib) Ib = Tb; if (Sb.pedestalU && (!Jb || Sb.pedestalU.t > Jb.t + 1e-9 || (Math.abs(Sb.pedestalU.t - Jb.t) < 1e-9 && Sb.pedestalU.kgU > Jb.kgU))) Jb = Sb.pedestalU;
if (!Tb) return;
var Ub = Tb.arranjo;
Kb.forEach(function (Vb) {
if (new RegExp("^" + Rb + "-MF\\d+$").test(Vb.id)) {
var Wb = !!(Sb.travessa && Sb.travessa.porPilar && Sb.travessa.porPilar[Vb.id.replace("-MF", "-P")]); Vb.qtd = Wb ? 4 : 2; Vb.dupla = true; Vb.descricao = "Mãos-francesas DUPLAS do pilarete (uma peça de cada lado do pilarete e da viga; 2 pares, nas duas direções)";
Vb.especificacao = "MLC GL24h tratada " + j(Tb.sec.b * 100, 0) + "×" + j(Tb.sec.h * 100, 0) + " cm, " + j(Ub.Lpeca, 2) + " m (0,9 m entre nós + sobras de " + j(Ub.sobraPilar * 100, 0) + " cm no pilar e " + j(Ub.sobraViga * 100, 0) + " cm na viga), " + Tb.parafusosPorPonta + " parafusos passantes inox A4 Ø" + Math.round(Tb.dParafuso * 1000) + " por ponta em corte duplo (a1 = " + j(Ub.a1 * 1000, 0) + " mm, a2 = " + j(Ub.a2 * 1000, 0) + " mm, a3 = " + j(Ub.a3 * 1000, 0) + " mm; Tab. 14, NBR 7190-1:2022)";
var Xb = Tb.arranjo2, Yb = Tb.Lmf2 + Xb.sobraPilar + Xb.sobraViga;
Vb.especificacao = "MLC GL24h tratada " + j(Tb.sec.b * 100, 0) + "×" + j(Tb.sec.h * 100, 0) + " cm: 2 peças de " + j(Ub.Lpeca, 2) + " m (direção das vigas)" + (Wb ? " + 2 peças de " + j(Yb, 2) + " m (direção perpendicular, nós " + j(Tb.delta * 100, 1) + " cm mais baixos, recebidas pela travessa)" : "; SEM mão-francesa na direção perpendicular (sem vão para a travessa)") + ", " + Tb.parafusosPorPonta + " parafusos passantes inox A4 Ø" + Math.round(Tb.dParafuso * 1000) + " por ponta em corte duplo (a1 = " + j(Ub.a1 * 1000, 0) + " mm, a2 = " + j(Ub.a2 * 1000, 0) + " mm, a3 = " + j(Ub.a3 * 1000, 0) + " mm; Tab. 14, NBR 7190-1:2022)";
Vb.mf = { n: Tb.parafusosPorPonta, d: Tb.dParafuso, Lpeca: Ub.Lpeca, Lpeca2: Yb };
}
if (Sb.travessa && new RegExp("^" + Rb + "-TV\\d+$").test(Vb.id)) {
var Zb = Sb.travessa, _b = Zb.porPilar[Vb.id.replace("-TV", "-P")], $b = Vb.secao ? Vb.secao.h : 0.16, ac = (Vb.p0[2] + Vb.p1[2]) / 2 + ($b - Zb.h) / 2;
Vb.secao = { tipo: "ret", b: Zb.b, h: Zb.h }; Vb.biapoiada = true;
if (_b) {
var bc = _b.xi + _b.sinal * (_b.bP / 2 + 0.025), cc = _b.xj - _b.sinal * (_b.bVig / 2 + 0.025);
Vb.p0 = [Math.min(bc, cc), _b.y, ac]; Vb.p1 = [Math.max(bc, cc), _b.y, ac];
Vb.especificacao = "MLC GL24h tratada " + j(Zb.b * 100, 0) + "×" + j(Zb.h * 100, 0) + " cm, " + j(Math.abs(cc - bc), 2) + " m, BIAPOIADA entre as vigas das linhas x = " + j(_b.xi, 2) + " e " + j(_b.xj, 2) + " m, pendurada por 2 estribos de inox 316 (" + (Zb.estribo.n * (Zb.estribo.nCol || 1)) + " parafusos Ø12 passantes cada); começa a 25 mm da face do pilarete (fora da ligação viga×pilarete) e recebe a 2ª mão-francesa a " + j(Zb.c2, 2) + " m do eixo do pilarete (η flexo-tração " + j(Zb.etaFlexao, 2) + ", flecha " + j(Zb.etaFlecha, 2) + ", estribo " + j(Zb.estribo.eta, 2) + ")";
} else { Vb.p0 = [Vb.p0[0], Vb.p0[1], ac]; Vb.p1 = [Vb.p1[0], Vb.p1[1], ac]; Vb.especificacao = "TRAVESSA SEM VÃO: nenhuma linha de viga a <= 2,0 m que dê lugar à 2ª mão-francesa — BLOQUEADO (R66)"; }
}
});
});
for (var Mb = Kb.length - 1; Mb >= 0; Mb--) { var Nb = /^(.+)-TV(\d+)$/.exec(Kb[Mb].id); if (Nb && mb.decks[Nb[1]] && mb.decks[Nb[1]].travessa && !(mb.decks[Nb[1]].travessa.porPilar || {})[Nb[1] + "-P" + Nb[2]]) Kb.splice(Mb, 1); }
if (Jb) Kb.forEach(function (Rb) { if (/-APOIO$/.test(Rb.id)) Rb.especificacao = "apoio em U de chapa inox 316 t = " + j(Jb.t * 1000, 0) + " mm (base " + j(T * 1000, 0) + " mm ao longo da viga + 2 abas de 120 mm) + 2 parafusos passantes inox Ø12 na viga + 2 chumbadores M12 + calço de neoprene (R60)"; });
if (Ib) { var Ob = "T7: R59 — mão-francesa DUPLA (duas peças 6×12 cm abraçando o pilarete e a viga) com parafusos passantes em CORTE DUPLO: " + Ib.parafusosPorPonta + " Ø" + Math.round(Ib.dParafuso * 1000) + " por ponta; o grupo foi verificado NA SOBREPOSIÇÃO com o pilarete e com a viga (Tab. 14 da NBR 7190-1:2022 no referencial da fibra de cada peça; a regra de par a1 OU a2 em cada peça é adoção usual), nunca só nos 0,9 m da peça; peça de " + j(Ib.arranjo.Lpeca, 2) + " m (sobras para a3,t) — o RT confirma"; jb.push(Ob); mb.premissas = mb.premissas || []; mb.premissas.push({ cod: "R59", texto: Ob, quem: "RT" }); }
if (Jb) { var Pb = "T7: R60 — apoio da viga no pedestal em U de inox 316 t = " + j(Jb.t * 1000, 0) + " mm com 2 parafusos passantes Ø12 na viga: a horizontal passa da viga ao pedestal pelos parafusos (ao longo da viga) e pela aba do U à flexão (transversal); fy do inox 316 = 205 MPa (ASTM A240 316; EN 1.4401 = 220 MPa; o menor) — PREMISSA: conferir com o fornecedor/certificado; concreto, borda e arrancamento são da FUNDAÇÃO (exigências mínimas emitidas: dimensão mínima " + j(Jb.dimMin_m * 1000, 0) + " mm, borda " + j(Jb.cBorda_m * 1000, 0) + " mm, N,d, H,d e M,d por pedestal)"; jb.push(Pb); mb.premissas = mb.premissas || []; mb.premissas.push({ cod: "R60", texto: Pb, quem: "fundação / RT" }); }
var Qb = !!mb.guardaCorpo || Object.keys(mb.decks).some(function (Rb) { var Sb = mb.decks[Rb].base; return Sb && Sb.f90 && Sb.f90.reforco; });
if (Qb && !jb.some(function (Rb) { return /^7\.1\.9/.test(Rb); })) jb.push("7.1.9 (NBR 7190-1:2022, p. 51 impr.): rosca soberba pede d ≥ 9,5 mm; o WT-T-8,2 do deck (bloqueio entre barrotes do guarda-corpo e reforço do fendilhamento da base) tem 8,2 mm e a transcrição da norma não esclarece se o autoatarraxante de rosca total entra nesse mínimo. Resistência pela ETA do fabricante (fonte EN/ETA), com γ_lig = 1,4 (7.1.2); o RT deve confirmar o enquadramento (comprovação experimental, 7.1.2 e 9.2.1) — A CONFIRMAR PELO RT.");
})();
(function () {
var Ib = Object.keys(mb.decks).filter(function (Lb) { return (mb.decks[Lb].pedestais || []).length > 0; }), Jb = kb.decks.filter(function (Lb) { return Lb.deckBaixo === "pilareteX"; });
if (Ib.length) { var Kb = "T7: R67 — deck baixo em PEDESTAL de concreto da fundação (regra de altura mínima do pilarete com mão-francesa ≈ 0,96 m): " + Ib.join(", ") + ". R67 APROVADA pelo Rogério em 27/10/2026; a alternativa \"pilarete curto sem mão-francesa com contraventamento em X\" (opção deckBaixo = pilareteX) fica como alternativa não usada"; jb.push(Kb); mb.premissas = mb.premissas || []; mb.premissas.push({ cod: "R67", texto: Kb, quem: "ROGÉRIO" }); }
})();
(function () {
var Ib = (lb.pecas.filter(function (Tb) { return /-V\d+$/.test(Tb.id) && Tb.material; })[0] || {}).material, Jb = 0, Kb = 0, Lb = 0, Mb = 0, Nb = 0;
Object.keys(mb.decks).forEach(function (Tb) {
var Ub = mb.decks[Tb], Vb = Ub.cx; if (!Vb) return; var Wb = kb.decks.filter(function (Yb) { return Yb.id === Tb; })[0]; Lb += ((Wb && Wb.pedForcado) || []).length;
Vb.linhas.forEach(function (Yb) { if (Yb.escolhidos.length) Mb++; });
var Xb = 0;
Vb.spans.forEach(function (Yb) {
Nb++; var Zb = Yb.a, _b = Yb.b, $b = Zb.y, ac = Vb.sec, bc = ((Zb.b || 0.14) / 2 + ac.b / 2), cc = [];
if (Yb.tipo === "x") { var dc = Yb.diags[0].face || 1, ec = Yb.diags[1].face || -1; cc.push([[Zb.x, $b + dc * bc, Zb.z1 - ma], [_b.x, $b + dc * bc, _b.z0 + (Vb.base != null ? Vb.base : na)]]); cc.push([[Zb.x, $b + ec * bc, Zb.z0 + (Vb.base != null ? Vb.base : na)], [_b.x, $b + ec * bc, _b.z1 - ma]]); }
else { var fc = Zb.tipo === "pil" ? Zb : _b, gc = Zb.tipo === "ped" ? Zb : _b; cc.push([[fc.x, $b + (Yb.diags[0].face || 1) * bc, fc.z0 + (Vb.base != null ? Vb.base : na)], [gc.x, $b + (Yb.diags[0].face || 1) * bc, fc.z1]]); }
if (Yb.tipo === "x") {
var hc = Yb.tc != null ? Yb.tc : 0.5, ic = Zb.x + hc * (_b.x - Zb.x), jc = cc[0][0][2] + hc * (cc[0][1][2] - cc[0][0][2]), kc = Zb.b || 0.14; Jb++;
lb.pecas.push({ id: Tb + "-CXE" + (Jb < 10 ? "0" : "") + Jb, grupo: Tb + " — contraventamento em X (R73)", descricao: "Bloco espaçador do cruzamento das diagonais do X (linha y = " + j(Yb.linha, 2) + " m, vão " + Yb.a.id + "–" + Yb.b.id + "): espessura igual à do pilarete, une as duas diagonais com o parafuso passante", material: Ib, secao: { tipo: "ret", b: ac.h, h: ac.h }, p0: [ic, $b - kc / 2, jc], p1: [ic, $b + kc / 2, jc], up: [1, 0, 0], qtd: 1, unidade: "peça", comprimento_m: Math.round(kc * 1000) / 1000, volume_m3: Math.round(ac.h * ac.h * kc * 1e6) / 1e6,
especificacao: "MLC GL24h tratada " + j(ac.h * 100, 0) + "×" + j(ac.h * 100, 0) + " cm, espessura " + j(kc * 100, 0) + " cm (bloco espaçador entre as duas diagonais, com 1 parafuso inox Ø16 passante pelas 3 peças)", cx: true, espacador: true });
}
var lc = 0;
cc.forEach(function (mc, nc) {
var oc = Yb.diags[nc] || Yb.diags[0]; lc = oc.lig.sobra || 0;
var pc = mc[1][0] - mc[0][0], qc = mc[1][2] - mc[0][2], rc = Math.sqrt(pc * pc + qc * qc) || 1, sc = pc / rc, tc = qc / rc;
mc[0] = [mc[0][0] - sc * lc, mc[0][1], mc[0][2] - tc * lc]; if (Yb.tipo === "x") mc[1] = [mc[1][0] + sc * lc, mc[1][1], mc[1][2] + tc * lc];
Kb++; Xb++;
lb.pecas.push({ id: Tb + "-CX" + (Xb < 10 ? "0" : "") + Xb, grupo: Tb + " — contraventamento em X (R73)", descricao: Yb.tipo === "x" ? "Diagonal do contraventamento em X (cruz de Santo André, " + (nc === 0 ? "do topo de " + Yb.a.id + " à base de " + Yb.b.id : "da base de " + Yb.a.id + " ao topo de " + Yb.b.id) + ") entre pilaretes da linha y = " + j(Yb.linha, 2) + " m" : "Diagonal única do pé do pilarete ao topo do pedestal da linha y = " + j(Yb.linha, 2) + " m (ancoragem em chapa de inox)", material: Ib, secao: { tipo: "ret", b: ac.b, h: ac.h }, p0: mc[0], p1: mc[1], up: [0, 1, 0], qtd: 1, unidade: "peça", comprimento_m: Math.round(Math.sqrt(Math.pow(mc[1][0] - mc[0][0], 2) + Math.pow(mc[1][1] - mc[0][1], 2) + Math.pow(mc[1][2] - mc[0][2], 2)) * 1000) / 1000, volume_m3: Math.round(ac.b * ac.h * Math.sqrt(Math.pow(mc[1][0] - mc[0][0], 2) + Math.pow(mc[1][1] - mc[0][1], 2) + Math.pow(mc[1][2] - mc[0][2], 2)) * 1e4) / 1e4,
especificacao: "MLC GL24h tratada " + j(ac.b * 100, 0) + "×" + j(ac.h * 100, 0) + " cm, " + j(oc.Ld + (Yb.tipo === "x" ? 2 : 1) * lc, 2) + " m (" + j(oc.Ld, 2) + " m entre nós + sobra de " + j(lc * 100, 0) + " cm por ponta no pilarete) a " + j(oc.ang, 1) + " graus; " + oc.lig.n + " parafusos inox Ø" + Math.round(oc.lig.d * 1000) + " passantes em corte simples por ponta" + (Yb.tipo === "x" ? ", amarrada à outra diagonal no cruzamento pelo bloco espaçador de MLC (peça DS-CXE) com 1 parafuso passante" : "") + " (η diagonal " + j(Math.max(oc.etaComp, oc.etaTr), 2) + ", ligação " + j(oc.lig.eta, 2) + ")", cx: true });
});
});
});
var Ob = Object.keys(mb.decks).filter(function (Tb) { return mb.decks[Tb].cx; }).map(function (Tb) { return j(mb.decks[Tb].cx.base != null ? mb.decks[Tb].cx.base : na, 2); }).filter(function (Tb, Ub, Vb) { return Vb.indexOf(Tb) === Ub; }).join(" / ");
Object.keys(mb.decks).forEach(function (Tb) { var Ub = mb.decks[Tb].cx; if (Ub && Ub.baseCortada != null) jb.push("T7: R73 — deck " + Tb + ": a cota do nó de baixo da diagonal informada (" + j(Ub.baseCortada, 2) + " m) está fora de 0,15 a 0,45 m: o motor usou " + j(Ub.base, 2) + " m."); });
if (Nb) { var Pb = "T7: R73 — direção X contraventada por CONTRAVENTAMENTO EM X de madeira entre pilaretes (decidido pelo Rogério em 27/10/2026; substitui a mão-francesa em X e a travessa biapoiada, R66): " + Mb + " linha(s) em X com " + Nb + " vão(s) contraventado(s); premissas declaradas: linha em X = apoios com o mesmo y (tolerância " + j(oa, 2) + " m), altura útil da diagonal = h − " + j(ma, 2) + " − " + Ob + " m, vão <= " + j(pa, 1) + " m entre apoios consecutivos (pilarete ou pedestal), ângulo de " + qa + " a " + ra + " graus (regra de projeto, não de norma), parcela da linha = fração das cargas verticais dela, sem diafragma rígido e sem crédito a pedestal ou a pilarete sem X" + (Lb ? "; " + Lb + " pilarete(s) sem vão possível passaram a PEDESTAL (R57 ESTENDIDA, R73b APROVADA pelo Rogério em 27/10/2026)" : ""); jb.push(Pb); mb.premissas = mb.premissas || []; mb.premissas.push({ cod: "R73", texto: Pb, quem: "ROGÉRIO / RT" });
var Qb = "T7: R73 — o pilarete é verificado à flexocompressão com Mx = Vb·" + j(ma, 2) + " m (horizontal do X no nó) e My = (ΣNd·senθ)·e (vertical da diagonal na face, e = (lado do pilarete + largura da diagonal)/2); a TORÇÃO do pilarete (binário das diagonais em faces opostas do mesmo nó) NÃO é verificada pelo motor: premissa declarada, a conferir pelo RT (NBR 7190-1:2022 sem tratamento direto de torção em peça serrada/MLC)."; jb.push(Qb); mb.premissas.push({ cod: "R73-torção", texto: Qb, quem: "RT" }); }
Object.keys(mb.decks).forEach(function (Tb) { var Ub = mb.decks[Tb].cx; if (Ub && Ub.confPed.length) jb.push("T7: R73y — deck " + Tb + ": o topo do pedestal com X (" + j(Ub.dimX, 2) + " m: U + chapa da diagonal + 2 bordas de chumbador) invade vizinho em " + Ub.confPed.map(function (Wb) { return Wb.id; }).join(", ") + ". NÃO APROVADO."); if (Ub) { var Vb = []; Ub.spans.forEach(function (Wb) { Wb.diags.forEach(function (Xb) { if (Xb.lig.eta > 1 + 1e-9) Vb.push(Wb.a.id + "–" + Wb.b.id + " (diagonal a " + j(Xb.ang, 1) + "°, " + (Xb.lig.naoCabe ? "grupo de parafusos NÃO CABE no pilarete (a3 de 7d até o pé depois da sapata, 5d do grupo da mão-francesa e as peças das outras diagonais)" : "η da ligação = " + j(Xb.lig.eta, 2)) + ")"); }); }); if (Vb.length) jb.push("T7: R73z — deck " + Tb + ": ligação das diagonais do X no pilarete REPROVADA em " + Vb.join("; ") + ". NÃO APROVADO. Saídas: ancorar o deck na edificação, pilarete acima de 24 cm ou pedestal de concreto da fundação (outra empresa); o RT pode ainda testar, por entrada, a diagonal de seção maior (cxSec) e o nó de baixo mais alto (cxBase 0,25 a 0,45 m) — na Casa Mar essa tentativa levou o η de 9,00 a 2,47 e não fechou."); }
if (Ub && Ub.faceConf && Ub.faceConf.length) jb.push("T7: R73w — deck " + Tb + ": " + Ub.faceConf.length + " nó(s) de pilarete recebem duas diagonais na MESMA face (+y e −y já ocupadas): " + Ub.faceConf.map(function (Wb) { return Wb.id + " (nó de " + Wb.nodo + ", linha y = " + j(Wb.linha, 2) + ")"; }).join("; ") + ". NÃO APROVADO."); if (Ub && Ub.bloqueados.length) jb.push("T7: R73x — deck " + Tb + ": " + Ub.bloqueados.length + " pilarete(s) sem vão possível para o contraventamento em X e cuja posição NÃO comporta o pedestal (pegada " + j(sa, 2) + " m): " + Ub.bloqueados.slice(0, 4).map(function (Wb) { return Wb.id + " (linha y = " + j(Wb.y, 2) + ")"; }).join("; ") + ". NÃO APROVADO."); });
var Rb = kb.decks.filter(function (Tb) { return Tb.pilarete && Tb.pilarete.serradoMF; }), Sb = kb.decks.filter(function (Tb) { return Tb.pilarete && Tb.pilarete.aplainado; });
Rb.forEach(function (Tb) { var Ub = "T7: R68 — deck " + Tb.id + ": pilarete ROLIÇO Ø" + j(Math.round(Tb.pilarete.b * 1000) / 10, 0) + " cm com mão-francesa dupla: o corte duplo exige faces planas e o grupo de parafusos NÃO cabe na face aplainada do roliço (4 faces aplainadas, lado 0,8·D); os pilaretes passam a MLC GL24h " + j(Tb.pilarete.b * 100, 0) + "×" + j(Tb.pilarete.b * 100, 0) + " cm (efeito: mais madeira que o roliço, ver o orçamento) — decisão R68 do coordenador, o RT confirma"; jb.push(Ub); mb.premissas = mb.premissas || []; mb.premissas.push({ cod: "R68", texto: Ub, quem: "RT" }); });
Sb.forEach(function (Tb) { var Ub = Tb.pilarete.aplainado, Vb = "T7: R68 — deck " + Tb.id + ": pilarete ROLIÇO com FACES APLAINADAS na região da ligação (lado " + j(Ub.tf * 1000, 0) + " mm, face de " + j(Ub.chord * 1000, 0) + " mm): área " + j(Ub.A / Ub.Afull * 100, 1) + " % e inércia " + j(Ub.I / Ub.Ifull * 100, 1) + " % da seção cheia — a verificação do pilarete usa a seção reduzida (η × max(A/Ar; I/Ir)) — decisão R68 do coordenador, o RT confirma"; jb.push(Vb); mb.premissas = mb.premissas || []; mb.premissas.push({ cod: "R68", texto: Vb, quem: "RT" }); });
})();
mb.escada = ob;
if (mb.escada && mb.escada.tipo === "madeira") mb.grupos["ESC"] = { eta: mb.escada.eta, id: "ESC" };
mb.reacoes = []; Object.keys(mb.decks).forEach(function (Ib) { mb.decks[Ib].pilaretes.forEach(function (Jb) { mb.reacoes.push({ id: Jb.id, deck: Ib, tipo: Jb.tipo, h: Jb.h, Nmax: Math.max(Jb.N1, Jb.N2), Nmin: 1.0 * (Jb.NG + Jb.peso), Hd: Jb.Hd, Md: Jb.eng ? Jb.M2 : 0, engastado: !!Jb.eng }); }); (mb.decks[Ib].pedestais || []).forEach(function (Jb) { mb.reacoes.push({ id: Jb.id, deck: Ib, tipo: "pedestal da fundação (outra empresa)", h: Jb.h, Nmax: Jb.Nd, Nmin: Jb.Nmin, Hd: Jb.Hd, Md: Jb.Md, engastado: true, pedestal: true }); }); });
Object.keys(mb.grupos).forEach(function (Ib) { mb.pior[Ib] = mb.grupos[Ib].eta; });
mb.eta = Object.keys(mb.pior).reduce(function (Ib, Jb) { return Math.max(Ib, mb.pior[Jb]); }, 0);
return mb;
}
function Va(fb, gb) { var hb = r(fb); return Ua(fb, gb || Sa(hb.params)); }
function Wa(fb, gb, hb, ib) {
var jb = /^([^/]+)\/(.+)$/.exec(hb); if (!jb) return false;
var kb = jb[1], lb = jb[2], mb = gb[kb], nb = fb.limites, ob = fb.passo, pb = ib.params.decks.filter(function (Pb) { return Pb.id === kb; })[0];
if (lb === "tabua") { var qb = nb.tabua, rb = qb.indexOf(mb.tabua.e || qb[0]); if (rb < 0) rb = 0; if (rb + 1 >= qb.length) return false; mb.tabua.e = qb[rb + 1]; return true; }
if (lb === "barrote") { if (mb.barrote.h + ob.altura > nb.barrote.hMax + 1e-9) return false; mb.barrote.h = i(mb.barrote.h + ob.altura, 3); return true; }
if (lb === "apoio") { var sb = pb.modo === "retangulo" ? 0.30 : nb.viga.bMax; if (mb.viga.b + ob.lado > sb + 1e-9) return false; mb.viga.b = i(mb.viga.b + ob.lado, 3); return true; }
if (lb === "viga") { if (mb.viga.h + ob.altura > nb.viga.hMax + 1e-9) return false; mb.viga.h = i(mb.viga.h + ob.altura, 3); return true; }
var tb = pb.modo === "retangulo" && pb.pilar && pb.pilar.maosFrancesasTopo, ub = ib.decks[kb] && ib.decks[kb].maoFrancesa, vb = !!ub && (ub.etaLigacao > 1 + 1e-9 || (ub.arranjo && !ub.arranjo.cabe));
function wb() { var Pb = mb.pilarete, Qb = Pb.mfParafusos || (pb.pilar && pb.pilar.mfParafusos) || (pb.pilarete && pb.pilarete.mfParafusos) || 2, Rb = Pb.mfD || (pb.pilar && pb.pilar.mfD) || (pb.pilarete && pb.pilarete.mfD) || 0.012; return { n: Qb, d: Rb, bPil: Pb.d != null ? Pb.d : Pb.b, hViga: mb.viga.h, hMF: Pb.mfH || (pb.pilar && pb.pilar.mfH) || (pb.pilarete && pb.pilarete.mfH) || 0.12 }; }
if (lb === "mf" && (tb || vb)) {
var xb = wb(), yb = pb.modo === "retangulo" ? nb.pilar.max : nb.pilarete.max, zb = tb ? 16 : 8;
var Ab = function (Pb, Qb, Rb) { return J(Pb, 0.9, { d: Qb, bPil: Rb, hViga: xb.hViga, hMF: xb.hMF }).cabe; };
var Bb = function (Pb, Qb) { for (var Rb = xb.bPil + ob.lado; Rb <= yb + 1e-9; Rb += ob.lado) if (Ab(Pb, Qb, Rb)) return true; return false; };
var Cb = function (Pb) { return f.madeiraMadeira(Pb, O(pb).b, Math.max(xb.bPil, 0.1), 0, Math.PI / 4, c.classe2022(fb.classe).rhok, f.PADRAO.fu, false, "conifera"); };
var Db = function () { var Pb = 2 * Math.ceil((xb.n * Cb(xb.d) / Cb(0.016) + 0.5) / 2); if (Pb > zb || !Bb(Pb, 0.016) && !Ab(Pb, 0.016, xb.bPil)) return false; mb.pilarete.mfD = 0.016; mb.pilarete.mfParafusos = Pb; return true; };
if (Ab(xb.n, xb.d, xb.bPil)) {
if (xb.n + 2 <= zb) {
if (Ab(xb.n + 2, xb.d, xb.bPil)) { mb.pilarete.mfParafusos = xb.n + 2; return true; }
if (!Bb(xb.n + 2, xb.d) && xb.d < 0.016 - 1e-9) if (Db()) return true;
} else if (xb.d < 0.016 - 1e-9) if (Db()) return true;
} else if (!Bb(xb.n, xb.d) && xb.d < 0.016 - 1e-9) if (Db()) return true; }
if (lb === "cx") {
if (ib.decks[kb] && ib.decks[kb].cx && ib.decks[kb].cx.precisaPilar) { var Eb = mb.pilarete.d != null ? "d" : "b"; if (mb.pilarete[Eb] + ob.lado <= la + 1e-9) { mb.pilarete[Eb] = i(mb.pilarete[Eb] + ob.lado, 3); return true; }
return false; }
var Fb = mb.pilarete.cxSec != null ? mb.pilarete.cxSec : ((pb.pilar && pb.pilar.cxSec) || (pb.pilarete && pb.pilarete.cxSec) || 0); if (Fb + 1 < ka.length) { mb.pilarete.cxSec = Fb + 1; return true; } return false; }
if (lb === "tv") { var Gb = mb.pilarete.travH || (pb.pilar && pb.pilar.travH) || (pb.pilarete && pb.pilarete.travH) || 0.16; if (Gb + 0.04 <= 0.40 + 1e-9) { mb.pilarete.travH = i(Gb + 0.04, 3); return true; } return false; }
if (lb === "cv" && mb.cv) {
if (mb.cv.d != null) { var Hb = -1; Ma.forEach(function (Pb, Qb) { if (Math.abs(Pb[0] - mb.cv.d) < 1e-6) Hb = Qb; }); if (Hb < 0 || Hb + 1 >= Ma.length) return false; mb.cv.d = Ma[Hb + 1][0]; return true; }
var Ib = -1; La.forEach(function (Pb, Qb) { if (Math.abs(Pb[0] - mb.cv.b) < 1e-6 && Math.abs(Pb[1] - mb.cv.h) < 1e-6) Ib = Qb; }); if (Ib < 0) Ib = 0; if (Ib + 1 >= La.length) return false; mb.cv.b = La[Ib + 1][0]; mb.cv.h = La[Ib + 1][1]; return true; }
if (lb === "pilar") {
var Jb = ib.decks[kb], Kb = Jb && Jb.pilaretes.filter(function (Pb) { return Pb.id === Jb.pior.pilar.id; })[0];
if (Kb && Kb.pmR && !Kb.eng && !tb) { var Lb = wb(); if (Lb.n + 2 <= 8 && J(Lb.n + 2, 0.9, Lb).cabe) { mb.pilarete.mfParafusos = Lb.n + 2; return true; } } }
if (lb === "pilar" || lb === "mf" || lb === "base") { var Mb = pb.modo === "retangulo" ? nb.pilar.max : nb.pilarete.max, Nb = mb.pilarete.d != null ? "d" : "b"; if (mb.pilarete[Nb] + ob.lado > Mb + 1e-9) {
if (lb === "mf") { var Ob = O(pb.pilarete ? k({}, pb, { pilarete: k({}, pb.pilarete, mb.pilarete) }) : pb); if (Ob.h < 0.20 - 1e-9) { mb.pilarete.mfH = i(Ob.h + 0.04, 3); return true; } if (Ob.b < 0.08 - 1e-9) { mb.pilarete.mfB = 0.08; return true; } }
return false; } mb.pilarete[Nb] = i(mb.pilarete[Nb] + ob.lado, 3); return true; }
return false;
}
function Xa(fb, gb, hb) {
var ib = Ya(fb, gb, hb), jb = false;
ib.resultado.params.decks.forEach(function (kb) { var lb = ib.secoes[kb.id] && ib.secoes[kb.id].pilarete; if (kb.modo !== "retangulo" && kb.pilarete && kb.pilarete.serradoMF && lb && lb.d != null) { lb.b = kb.pilarete.b; delete lb.d; jb = true; } });
if (jb) { ib.resultado = Ua(fb, ib.secoes); ib.pior = ib.resultado.pior; ib.semSolucao = Object.keys(ib.resultado.pior).some(function (kb) { return ib.resultado.pior[kb] > 1 + 1e-9; }); }
return ib;
}
function Ya(fb, gb, hb) {
hb = hb || {}; var ib = r(fb);
var jb = l(gb || Sa(ib.params)), kb = [], lb, mb;
for (mb = 0; mb < (hb.maxIter || 40); mb++) {
lb = Ua(fb, jb); kb.push({ it: mb, sec: l(jb), eta: lb.eta });
var nb = Object.keys(lb.pior).filter(function (pb) { return lb.pior[pb] > 1 + 1e-9 && /^[A-Z]+\/(tabua|barrote|viga|pilar|mf|tv|cx|cv|apoio|base)$/.test(pb); });
if (!nb.length) return { secoes: jb, resultado: lb, historico: kb, semSolucao: Object.keys(lb.pior).some(function (pb) { return lb.pior[pb] > 1 + 1e-9; }), pior: lb.pior };
var ob = false; nb.sort(function (pb, qb) { return lb.pior[qb] - lb.pior[pb]; }).forEach(function (pb) { if (Wa(ib, jb, pb, lb)) ob = true; });
if (!ob) return { secoes: jb, resultado: lb, historico: kb, semSolucao: true, pior: lb.pior };
}
return { secoes: jb, resultado: lb, historico: kb, semSolucao: true, pior: lb.pior, motivo: "limite de iterações" };
}
function Za(fb, gb, hb) {
var ib = gb, jb = fb, kb = [], lb = [];
function mb(pb) { var qb = []; Object.keys(pb.pior || {}).forEach(function (rb) { var sb = /^([^/]+)\/(pilar|mf)$/.exec(rb); if (sb && pb.pior[rb] > 1 + 1e-9 && qb.indexOf(sb[1]) < 0) qb.push(sb[1]); }); return qb; }
function nb(pb, qb, rb) { var sb = k({}, pb.params); sb.decks = pb.params.decks.map(function (tb) { if (tb.id !== qb) return tb; var ub = k({}, tb); rb(ub); return ub; }); return k({}, pb, { params: sb }); }
var ob = [
{ nome: "base engastada pela ligação real (chumbadores e Kθ calculados)", vale: function (pb) { return pb.modo === "retangulo" ? !(pb.pilar && pb.pilar.engastado) : !pb.pilarEngastado; },
aplica: function (pb) { if (pb.modo === "retangulo") pb.pilar = k({}, pb.pilar, { engastado: true }); else pb.pilarEngastado = true; } },
{ nome: "contraventamento em X entre os pilares (diagonais de MLC)", vale: function (pb) { return pb.modo === "retangulo" && pb.pilares && pb.pilares.length > 1 && !(pb.pilar && pb.pilar.contraventamento); },
aplica: function (pb) { pb.pilar = k({}, pb.pilar, { engastado: true, contraventamento: { tipo: "madeira" } }); } }];
ob.forEach(function (pb) {
var qb = mb(ib).filter(function (vb) { var wb = jb.params.decks.filter(function (xb) { return xb.id === vb; })[0]; return wb && pb.vale(wb); });
if (!qb.length) return;
var rb = jb; qb.forEach(function (vb) { rb = nb(rb, vb, pb.aplica); });
var sb = Xa(rb, hb.partida, hb), tb = mb(ib).length, ub = mb(sb).length;
lb.push({ passo: pb.nome, decks: qb, falhasAntes: tb, falhasDepois: ub, fechou: !sb.semSolucao });
if (!sb.semSolucao || ub < tb) { jb = rb; ib = sb; qb.forEach(function (vb) { kb.push({ deck: vb, para: pb.nome, fechou: !sb.semSolucao }); }); }
});
return { d: ib, proj: jb, trocas: kb, tentadas: lb };
}
function _a(fb, gb, hb) {
var ib = 0, jb = false;
while (ib++ < 4) {
var kb = gb.resultado, lb = {};
Object.keys(kb.decks).forEach(function (nb) { var ob = kb.decks[nb].geo; if (ob && ob.falhas.length) lb[nb] = Math.max.apply(null, ob.falhas.map(function (pb) { return pb.h; })); });
if (!Object.keys(lb).length) break;
var mb = k({}, fb.params);
mb.decks = fb.params.decks.map(function (nb) {
if (!(nb.id in lb) || nb.deckBaixo === "pilareteX") return nb;
var ob = k({}, nb), pb = lb[nb.id] + 1e-6;
if (nb.modo === "retangulo") ob.pilar = k({}, nb.pilar, { pedestalR57: true, hMinPilar: Math.max(nb.pilar.hMinPilar || 0, pb) });
else { ob.pedestalR57 = true; ob.hMinPilarete = Math.max(nb.hMinPilarete || 0.15, pb); }
return ob;
});
fb = k({}, fb, { params: mb }); gb = Xa(fb, hb.partida, hb); jb = true;
}
return { proj: fb, d: gb, mudou: jb };
}
function $a(fb, gb, hb) {
var ib = 0;
while (ib++ < 6) {
var jb = gb.resultado, kb = false, lb = k({}, fb.params);
lb.decks = fb.params.decks.map(function (mb) {
var nb = jb.decks[mb.id], ob = nb && nb.cx; if (!ob || !ob.semVaoPil.length || mb.modo === "retangulo") return mb;
var pb = k({}, mb), qb = (mb.pedForcado || []).slice();
if (mb.deckBaixo === "pilareteX") return mb;
ob.semVaoPil.forEach(function (rb) { if (rb.comporta && !qb.some(function (sb) { return Math.abs(sb[0] - rb.x) < 0.02 && Math.abs(sb[1] - rb.y) < 0.02; })) { qb.push([Math.round(rb.x * 100) / 100, Math.round(rb.y * 100) / 100]); kb = true; } });
pb.pedForcado = qb; return pb;
});
if (!kb) break;
fb = k({}, fb, { params: lb }); gb = Xa(fb, hb.partida, hb);
}
return { proj: fb, d: gb };
}
function ab(fb, gb) {
gb = gb || {};
var hb = Xa(fb, gb.partida, gb), ib = null;
if (gb.pedestais !== false) { var jb = _a(fb, hb, gb); fb = jb.proj; hb = jb.d; }
if (hb.semSolucao && gb.trocaSistema !== false) { ib = Za(fb, hb, gb); if (ib.trocas.length) { hb = ib.d; fb = ib.proj; if (gb.pedestais !== false) { var kb = _a(fb, hb, gb); fb = kb.proj; hb = kb.d; } } }
if (gb.pedestais !== false) { var lb = $a(fb, hb, gb); fb = lb.proj; hb = lb.d; }
var mb = hb.resultado, nb = mb.q;
if (ib && ib.tentadas.length) { ib.tentadas.forEach(function (pb) { var qb = pb.falhasDepois < pb.falhasAntes || pb.fechou; mb.avisos.push("T7 troca automática de sistema" + (qb ? "" : " (descartada)") + ": " + pb.passo + " no(s) deck(s) " + pb.decks.join(", ") + " (o pilarete/pilar chegou ao limite da seção sem fechar) → " + (pb.fechou ? "FECHOU, com a ligação madeira–chapa da base verificada e a rigidez real da base no pórtico; é decisão de projeto: o RT confirma o sistema (para fixá-lo, marcar a base engastada do deck na entrada e recalcular)" : (pb.falhasDepois < pb.falhasAntes ? "melhorou, mas o deck ainda NÃO fecha (a reprovação que sobra está listada como bloqueante)" : "não resolveu (descartada; o sistema original foi mantido)")) + "."); }); }
var ob = { trocaSistema: ib ? ib.trocas : [], secoes: hb.secoes, resultado: mb, historico: hb.historico, semSolucao: hb.semSolucao, pior: hb.pior, tipologia: "T7", fonte: { pecas: mb.fonte.pecas, volume_por_material_m3: e.volumePorMaterial ? e.volumePorMaterial(mb.fonte.pecas) : null }, avisos: mb.avisos };
ob.ligacoes = bb(nb, mb);
if (h && h.auditarT7 && gb.auditor !== false) ob.auditoria = h.auditarT7({ pecas: mb.fonte.pecas, params: mb.params, deck: mb, ligacoes: ob.ligacoes, terreno: gb.terreno, dim: { semSolucao: hb.semSolucao, pior: hb.pior } });
return ob;
}
function bb(fb, gb) {
var hb = { tipologia: "T7", ligacoes: {}, avisos: [], verificacoes: [] }, ib = s(fb), jb = ib("longa", "mlc"), kb = ib("curta", "mlc"), lb = c.resistencias2022(fb.classe, jb), mb = c.resistencias2022(fb.classe, kb), nb = c.classe2022(fb.classe);
Object.keys(gb.decks).forEach(function (ob) {
var pb = gb.decks[ob], qb = gb.params.decks.filter(function (gc) { return gc.id === ob; })[0];
var rb = 0, sb = qb.barrote.b, tb = qb.modo === "retangulo" ? qb.vigas.b : qb.viga.b;
pb.vigas.forEach(function (gc) { (gc.res && Object.keys(gc.res.reacoes).length) ; });
pb.barrotes.forEach(function (gc) { if (gc.res) Object.keys(gc.res.reacoes).forEach(function (hc) { var ic = gc.res.reacoes[hc]; rb = Math.max(rb, 1.4 * (ic[0] + ic[1])); }); });
var ub = sb * 100, vb = rb / (sb * tb) / 1e3, wb = Math.min(lb.fc90d * f.alfaN(ub), 0.25 * lb.fc0d * f.alfaN(ub)), xb = vb / wb;
var yb = f.PARAFUSOS["WT-T-8,2"], zb = f.roscaRaxd({ Rk_ref: yb.RaxK_cruzado150, lefRef: yb.lefRef, lefA: 100, lefB: 100, kmod: kb.kmod }).Rd, Ab = pb.H.total / Math.max(1, pb.barrotes.length), Bb = f.roscaInclinada({ F: Math.max(Ab * 1.4, 0.01), n: 2, anguloGraus: 45, Rax_d: zb });
hb.ligacoes[ob + "/barroteViga"] = { descricao: "Barrote × viga: apoio por contato (σc,90) e 2 parafusos de rosca total WT-T 8,2 a 45° por barrote contra o deslocamento do diafragma.", eta: Math.max(xb, Bb.eta), ok: xb <= 1 + 1e-9 && Bb.ok, apoio: { Rd: rb, sigma: vb, limite: wb, eta: xb }, parafusos: { n: 2, eta: Bb.eta },
passos: ["Barrote × viga: Rd = " + j(rb, 2) + " kN em " + j(sb * 100, 0) + " × " + j(tb * 100, 0) + " cm → σc,90 = " + j(vb, 3) + " MPa ≤ min(fc90,d; 0,25·fc0,d)·αn = " + j(wb, 3) + " MPa (6.2.4, Tab. 6, p. 17; αn para a' = " + j(ub, 0) + " cm) → η = " + j(xb, 3) + "."].concat(Bb.passos) };
var Cb = pb.pilaretes[0];
if (Cb) {
var Db = qb.modo === "retangulo" ? { b: qb.pilar.d, h: qb.pilar.d } : (qb.pilarete.forma === "circ" ? { b: qb.pilarete.d, h: qb.pilarete.d } : { b: qb.pilarete.b, h: qb.pilarete.b }), Eb = Math.max.apply(null, pb.pilaretes.map(function (gc) { return gc.N1; }));
var Fb = pb.pilaretes.reduce(function (gc, hc) { return hc.apoio && (!gc || hc.apoio.eta > gc.eta) ? hc.apoio : gc; }, null) || { sigma: 0, limite: 1, eta: 0 }, Gb = Fb.sigma, Hb = Fb.limite, Ib = Fb.eta;
var Jb = Y(fb, Ja(pb.H.porPilarete * 1.4, pb.cx ? pb.cx.VbMax : 0, Math.max.apply(null, pb.pilaretes.map(function (gc) { return gc.Tx_d || 0; }))), Db.b, Db.h);
hb.ligacoes[ob + "/vigaPilarete"] = { descricao: "Viga × pilarete: apoio por contato (σc,90) e chapa interna com pinos inox para a horizontal.", eta: Math.max(Ib, Jb.eta || 0), ok: Ib <= 1 + 1e-9 && Jb.ok, apoio: { sigma: Gb, limite: Hb, eta: Ib }, pinos: Jb,
passos: ["Viga × pilarete: Nd = " + j(Eb, 2) + " kN em " + j(Db.b * 100, 0) + " × " + j(tb * 100, 0) + " cm → σc,90 = " + j(Gb, 3) + " MPa ≤ " + j(Hb, 3) + " MPa → η = " + j(Ib, 3) + "."].concat(Jb.passos || []) };
var Kb = Math.max.apply(null, pb.pilaretes.map(function (gc) { return gc.eng ? gc.M2 : 0; })), Lb = Kb > 0, Mb = Math.max(0.1, Db.b - 0.06), Nb = Math.min.apply(null, pb.pilaretes.map(function (gc) { return gc.Nfav; }));
var Ob;
if (pb.contraventamento) {
var Pb = pb.pilaretes.filter(function (gc) { return gc.cv; }).sort(function (gc, hc) { return hc.cv.sel.eta - gc.cv.sel.eta; })[0];
Ob = Pb ? Pb.cv.sel : ja(true, Kb, Mb, Nb, pb.H.porPilarete * 1.4); Kb = Pb ? Pb.cv.MdB : Kb; Nb = Pb ? Pb.cv.NminB : Nb; Mb = Pb ? Pb.cv.zB : Mb;
} else Ob = ja(Lb, Kb, Mb, Nb, pb.H.porPilarete * 1.4 + (pb.cx ? pb.cx.VbMax : 0));
var Qb = Ob.eta;
hb.ligacoes[ob + "/base"] = { descricao: Lb ? "Base engastada: " + Ob.n + " chumbadores M" + Ob.d + " (" + (Ob.n / 2) + " por lado), tração do binário M/z e corte." : "Base rotulada: " + Ob.n + " chumbadores M" + Ob.d + " só ao corte (H/n).", eta: Math.max(Qb, Lb && pb.base ? pb.base.eta : 0), ok: Qb <= 1 + 1e-9 && !(Lb && pb.base && !pb.base.ok), baseMadeira: Lb && pb.base ? pb.base : null, Tch: Ob.Tch, Vch: Ob.Vch, FtRd: Ob.FtRd, FvRd: Ob.FvRd, d: Ob.d / 1000, n: Ob.n,
passos: [(pb.contraventamento ? "Pilar contraventado (X): " : "") + "Base do pilarete: M = " + j(Kb) + " kN·m, z = " + j(Mb * 100, 0) + " cm, N mín = " + j(Nb) + " kN → " + Ob.n + " chumbadores M" + Ob.d + ": tração por chumbador " + j(Ob.Tch, 2) + " kN (Ft,Rd " + j(Ob.FtRd, 2) + "), corte " + j(Ob.Vch, 3) + " kN (Fv,Rd " + j(Ob.FvRd, 2) + ") → interação linear η = " + j(Qb, 3) + " (NBR 8800, 6.3.3; fu 500 MPa adotado, sem fonte — a favor; diâmetro e número crescem até fechar)."].concat(Lb && pb.base ? pb.base.passos : []) };
}
if ((pb.pedestais || []).length) {
var Rb = pb.pedestais, Sb = Rb.reduce(function (gc, hc) { return Math.max(gc, hc.Nd); }, 0), Tb = Rb.reduce(function (gc, hc) { return Math.max(gc, hc.Hd); }, 0), Ub = Rb.reduce(function (gc, hc) { return Math.max(gc, hc.eta); }, 0), Vb = Rb[0], Wb = Math.min.apply(null, Rb.map(function (gc) { return gc.h; })), Xb = Math.max.apply(null, Rb.map(function (gc) { return gc.h; }));
var Yb = pb.pedestalU, Zb = Rb[0];
hb.ligacoes[ob + "/pedestal"] = { descricao: "Apoio da viga em PEDESTAL/bloco da fundação (outra empresa, R57/R60): apoio em U de inox 316 t = " + j(Yb.t * 1000, 0) + " mm com 2 parafusos passantes Ø12 na viga e 2 chumbadores M12; reação, horizontal e momento informados à fundação.", eta: Ub, ok: Ub <= 1 + 1e-9, n: Rb.length, U: Yb, interface: { Nmin_min: Math.min.apply(null, Rb.map(function (gc) { return gc.Nmin; })), dimMinX_m: Math.max.apply(null, Rb.map(function (gc) { return gc.cx ? gc.cx.dimMin : Yb.dimMin_m; })), Nd_max: Sb, Hd_max: Tb, Md_max: Rb.reduce(function (gc, hc) { return Math.max(gc, hc.Md); }, 0), alturas_m: [Wb, Xb], dimMin_m: Yb.dimMin_m, cBorda_m: Yb.cBorda_m },
passos: ["R57: " + Rb.length + " pedestais da fundação (outra empresa) no deck " + ob + ": o pilar de madeira não cabe (ligação da base + do topo + folga " + j(R, 2) + " m, ou mão-francesa + base + folga, > altura livre). Interface (para a FUNDAÇÃO): N,d máx. " + j(Sb, 2) + " kN, H,d máx. " + j(Tb, 2) + " kN, M,d máx. " + j(Rb.reduce(function (gc, hc) { return Math.max(gc, hc.Md); }, 0), 2) + " kN·m (= H,d·(altura + braço do apoio)) por pedestal, altura " + j(Wb, 2) + " a " + j(Xb, 2) + " m do terreno do modelo à face inferior da viga.",
"Horizontal por pedestal (R60): " + Yb.distribuicao + " — adotado o MAIOR, a favor da segurança; sem somar a parcela dos pilaretes de madeira vizinhos (envelope: o pedestal assume a horizontal total do deck).",
"Chapa de base inox 316 (" + j(T * 100, 0) + " cm ao longo da viga de " + j(Zb.apoio.bViga * 100, 0) + " cm) sobre neoprene: σc,90 = " + j(Rb.reduce(function (gc, hc) { return Math.max(gc, hc.apoio.sigma); }, 0), 3) + " MPa ≤ " + j(Zb.apoio.limite, 3) + " MPa (6.2.4, Tab. 6; αn para a' = " + j(T * 100, 0) + " cm) → η = " + j(Rb.reduce(function (gc, hc) { return Math.max(gc, hc.apoio.eta); }, 0), 3) + ". O neoprene NÃO transmite a horizontal (só o atrito, desprezado).",
"Horizontal ao longo da viga: 2 parafusos passantes inox Ø12 atravessam a viga (chapas laterais = as abas do U, NBR 7190-1:2022, 7.3; embutimento paralelo às fibras): Rk = " + j(Yb.RkParafuso, 2) + " kN por parafuso (2 planos), Rd = Rk·kmod/γ = " + j(Yb.RdParafuso, 2) + " kN; Vd = " + j(Tb / 2, 2) + " kN por parafuso → η = " + j(Rb.reduce(function (gc, hc) { return Math.max(gc, hc.parafusosViga.eta); }, 0), 3) + ".",
"Horizontal transversal à viga: a viga empurra a aba do U (balanço de 0,12 m engastado na chapa de base; resultante a " + j(Yb.braco * 100, 0) + " cm da base, adotado): Msd = H,d·braço = " + j(Yb.Msd, 3) + " kN·m contra Mpl,Rd = fy·t²/4·L/γa1 = " + j(Yb.Mrd, 3) + " kN·m (t = " + j(Yb.t * 1000, 0) + " mm, L = " + j(T * 1000, 0) + " mm, fy " + j(W, 0) + " MPa do inox 316 (ASTM A240 316; EN 1.4401 = 220 MPa, o menor das duas referências): PREMISSA, conferir com o fornecedor/certificado) → η = " + j(Yb.eta, 3) + "; a espessura de 6 mm NÃO bastava (Mpl,Rd = " + j(W * 1e3 * 0.006 * 0.006 / 4 * T / f.PADRAO.gamaA1, 3) + " kN·m).",
"2 chumbadores M12 no pedestal (fu 500 MPa adotado): cisalhamento do AÇO Vd = " + j(Tb / 2, 2) + " kN contra Fv,Rd = " + j(Zb.chumbadores.FvRd, 2) + " kN, tração do momento do apoio Td = " + j(Rb.reduce(function (gc, hc) { return Math.max(gc, hc.chumbadores.Td); }, 0), 2) + " kN contra Ft,Rd = " + j(Zb.chumbadores.FtRd, 2) + " kN → interação linear η = " + j(Rb.reduce(function (gc, hc) { return Math.max(gc, hc.chumbadores.eta); }, 0), 3) + ".",
"EXIGÊNCIAS À FUNDAÇÃO (outra empresa; o concreto não é verificado aqui): pedestal com dimensão mínima " + j(Yb.dimMin_m * 1000, 0) + " mm em planta (largura do U " + j(T * 1000, 0) + " mm + 2 × borda mínima " + j(Yb.cBorda_m * 1000, 0) + " mm, ADOÇÃO), chumbadores químicos M12 com distância de borda ao eixo ≥ " + j(Yb.cBorda_m * 1000, 0) + " mm (confirmar com o manual do chumbador), e resistir a N,d = " + j(Sb, 2) + " kN, H,d = " + j(Tb, 2) + " kN e M,d = " + j(Rb.reduce(function (gc, hc) { return Math.max(gc, hc.Md); }, 0), 2) + " kN·m na base de cada pedestal, com arrancamento e ruptura do cone de concreto verificados pela fundação."] };
}
if (pb.amarracao) hb.ligacoes[ob + "/amarracao"] = { descricao: "Amarração do deck à edificação: parafusos/chumbadores Ø" + j(pb.amarracao.d * 1000, 0) + " em linha, chapa de apoio na viga de borda.", eta: pb.amarracao.eta, ok: pb.amarracao.ok, passos: pb.amarracao.passos, chapaApoio_mm: Math.round(pb.amarracao.lado * 1000), n: pb.amarracao.n };
if (pb.contraventamento) {
var _b = pb.contraventamento, $b = _b.gov;
hb.ligacoes[ob + "/contraventamento"] = { descricao: _b.tipo === "tirante" ? "Contraventamento em X de tirantes inox Ø" + j(_b.d * 1000, 0) + " mm com esticador: tração e rigidez." : "Contraventamento em X de diagonais de MLC " + j(_b.b * 100, 0) + "×" + j(_b.h * 100, 0) + " cm: tração na área líquida, chapa interna de aço t = 8 mm e rigidez do quadro.", eta: Math.max(_b.eta, 0), ok: _b.ok, passos: _b.passos, tipo: _b.tipo, nDiag: _b.nDiag, nPinosPorPonta: _b.nPinosPorPonta, dPino: _b.dPino, Fd: $b.Fd, credito: _b.credito };
if ($b.ligDiag) hb.ligacoes[ob + "/cvDiagonal"] = { descricao: "Ponta da diagonal do contraventamento: chapa interna de aço t = 8 mm em fenda + " + $b.ligDiag.n + " pinos inox Ø" + j($b.ligDiag.d * 1000, 0) + " (NBR 7190-1:2022, cap. 7).", eta: $b.ligDiag.eta, ok: $b.ligDiag.ok, passos: $b.ligDiag.passos, n: $b.ligDiag.n, d: $b.ligDiag.d };
if ($b.ligPilar) hb.ligacoes[ob + "/cvPilar"] = { descricao: "Ponta do contraventamento no pilar roliço: chapa/olhal inox 8 mm + " + $b.ligPilar.n + " parafusos passantes Ø" + j($b.ligPilar.d * 1000, 0) + ".", eta: $b.ligPilar.eta, ok: $b.ligPilar.ok, passos: $b.ligPilar.passos, n: $b.ligPilar.n, d: $b.ligPilar.d };
}
if (pb.maoFrancesa) hb.ligacoes[ob + "/maoFrancesa"] = { descricao: "Mão-francesa 6×12: compressão, tração e " + (pb.maoFrancesa.parafusosPorPonta || 2) + " parafusos Ø12 por ponta.", eta: pb.maoFrancesa.eta, ok: pb.maoFrancesa.ok, passos: pb.maoFrancesa.passos, arranjo: pb.maoFrancesa.arranjo, parafusosPorPonta: pb.maoFrancesa.parafusosPorPonta };
if (pb.cx && pb.cx.spans.length) {
var ac = pb.cx, bc = ac.spans.slice().sort(function (gc, hc) { return hc.eta - gc.eta; })[0], cc = ac.spans.filter(function (gc) { return gc.anc; }).sort(function (gc, hc) { return hc.anc.eta - gc.anc.eta; })[0] || null, dc = [];
dc.push("Contraventamento em X de madeira entre pilaretes (R73, decidido pelo Rogério em 27/10/2026; ângulo de 25° a 75°, pedestal na ponta e laço da ligação decididos pela coordenação): diagonais MLC " + j(ac.sec.b * 100, 0) + "×" + j(ac.sec.h * 100, 0) + " cm; H_x tributário por LINHA em X (fração das cargas verticais; sem diafragma rígido; nenhum crédito a pedestal nem a pilarete sem X); a parcela da linha vai aos vãos contraventados, pela rigidez axial das diagonais.");
ac.linhas.forEach(function (gc) { if (!gc.escolhidos.length) return; dc.push("Linha y = " + j(gc.y, 2) + " m: " + gc.apoios.length + " apoios, fração das cargas " + j(gc.frac * 100, 1) + " % → H_x = " + j(gc.H, 2) + " kN; vãos: " + gc.escolhidos.map(function (hc) { return (hc.tipo === "x" ? "cruz" : "diagonal única com ancoragem no pedestal") + " " + j(hc.a.x, 2) + "→" + j(hc.b.x, 2) + " (dx " + j(hc.dx, 2) + " m): H = " + j(hc.H, 2) + " kN; " + hc.diags.map(function (ic) { return "diagonal " + (hc.tipo === "x" ? (ic.i === 0 ? "topo de " + hc.a.id + " → base de " + hc.b.id : "base de " + hc.a.id + " → topo de " + hc.b.id) + " " : "") + j(ic.Ld, 2) + " m a " + j(ic.ang, 1) + "° (parcela " + j(ic.kfrac * 100, 0) + " % do H do vão): N_d = " + j(ic.Nd, 2) + " kN, compressão η = " + j(ic.etaComp, 3) + " (λ " + j(ic.lamOut, 0) + "/" + j(ic.lamIn, 0) + "), tração líquida η = " + j(ic.etaTr, 3) + ", ligação " + ic.lig.n + " Ø" + Math.round(ic.lig.d * 1000) + " η = " + j(ic.lig.eta, 3); }).join("; ") + (hc.anc ? ", ancoragem no pedestal η = " + j(hc.anc.eta, 3) : "") + "; vertical ±" + j(hc.dNd, 2) + " kN no pilarete"; }).join(" | ")); });
if (ac.semVaoPil.length) dc.push(ac.semVaoPil.length + " pilarete(s) sem vão possível (nenhum apoio vizinho a <= 2,5 m com diagonal entre 25° e 75°) passaram a PEDESTAL (R57 ESTENDIDA, R73b APROVADA pelo Rogério em 27/10/2026).");
hb.ligacoes[ob + "/contraventamentoX"] = { descricao: "Contraventamento em X de madeira: " + ac.spans.length + " vão(s) contraventado(s) em " + ac.linhas.filter(function (gc) { return gc.escolhidos.length; }).length + " linha(s) em X; diagonal " + j(ac.sec.b * 100, 0) + "×" + j(ac.sec.h * 100, 0) + " cm, ligação " + bc.lig.n + " Ø" + Math.round(bc.lig.d * 1000) + " na pior ponta.", eta: ac.eta, ok: ac.eta <= 1 + 1e-9, cx: { sec: ac.sec, pior: bc, ped: cc, duplos: ac.duplos, n: ac.spans.length, linhas: ac.linhas.filter(function (gc) { return gc.escolhidos.length; }).length, VbMax: ac.VbMax, dNmax: ac.dNmax }, passos: dc };
}
if (pb.travessa && !pb.travessa.semTravessa && pb.travessa.biapoiada) {
var ec = pb.travessa, fc = ec.estribo;
hb.ligacoes[ob + "/travessa"] = { descricao: "Travessa de MLC " + j(ec.b * 100, 0) + "×" + j(ec.h * 100, 0) + " cm BIAPOIADA entre duas linhas de viga, pendurada por estribos de inox 316 (" + (fc.n * (fc.nCol || 1)) + " parafusos Ø12 passantes por estribo), recebendo a 2ª mão-francesa a " + j(ec.c2, 2) + " m do pilarete.", eta: ec.eta, ok: ec.ok, travessa: ec, n: Object.keys(ec.porPilar).length,
passos: ["Travessa biapoiada (pior vão " + j(ec.Lt, 2) + " m), carga concentrada Fd/√2 = " + j(ec.Fv, 2) + " kN: M = " + j(ec.M, 2) + " kN·m, V = " + j(ec.V, 2) + " kN, axial Fd/√2 = " + j(ec.Fh, 2) + " kN → flexo-tração η = " + j(ec.etaFlexao, 3) + ", cortante η = " + j(ec.etaCortante, 3) + ", flecha (L/300) η = " + j(ec.etaFlecha, 3) + ".",
"Estribo de inox (braço " + j(fc.arm * 100, 0) + " cm): reação máx. " + j(ec.Rmax, 2) + " kN, " + (fc.n * (fc.nCol || 1)) + " parafusos Ø12 passantes na viga, Rd " + j(fc.Rd, 2) + " kN (corte simples ⊥ às fibras), η = " + j(fc.etaCis, 3) + ". A horizontal Fd/√2 = " + j(ec.Fh, 2) + " kN passa ao deck pelo estribo (tração dos parafusos e arruelas, contato na face da viga) η = " + j(fc.etaH, 3) + "; ligação estribo × travessa (chapa interna e pinos, vertical + horizontal) η = " + j(ec.etaLigacao, 3) + ".",
"A travessa fica ao lado do pilarete, a 25 mm da sua face: fora da região da ligação viga×pilarete (a viga continua apoiada no pilarete; a travessa não suporta a viga)."] };
}
});
if (gb.guardaCorpo) hb.ligacoes["GC/fixacao"] = { descricao: "Montante do guarda-corpo × viga de borda: 2 parafusos passantes em prumo + chapa de apoio + bloqueio entre barrotes.", eta: gb.guardaCorpo.fixacao.eta, ok: gb.guardaCorpo.fixacao.ok, passos: gb.guardaCorpo.fixacao.passos, chapaApoio_mm: gb.guardaCorpo.fixacao.lado === "3d" ? null : Math.round(gb.guardaCorpo.fixacao.lado * 1000) };
if (gb.escada && gb.escada.ligacaoTopo) hb.ligacoes["ESC/topo"] = { descricao: "Longarina × deck: parafusos Ø12 em corte duplo.", eta: gb.escada.ligacaoTopo.eta, ok: gb.escada.ligacaoTopo.ok, passos: [] };
hb.verificacoes = Object.keys(hb.ligacoes).map(function (ob) { return { nome: ob, eta: hb.ligacoes[ob].eta, ok: hb.ligacoes[ob].ok !== false && hb.ligacoes[ob].eta <= 1 + 1e-9 }; });
hb.eta = hb.verificacoes.reduce(function (ob, pb) { return Math.max(ob, pb.eta); }, 0); hb.ok = hb.verificacoes.every(function (ob) { return ob.ok; });
return hb;
}
function cb(fb, gb) {
var hb = fb.q, ib = hb.guardaCorpo, jb = (fb.params.guardaCorpo || []), kb = jb.reduce(function (pb, qb) { return pb + Math.ceil(qb.L / ib.montante.passo - 1e-9) + 1; }, 0), lb = fb.guardaCorpo && fb.guardaCorpo.fixacao, mb = fb.params.decks[0];
var nb = mb ? mb.barrote : null, ob = { nMontantes: fb.guardaCorpo ? kb : 0, chapaApoio: null, bloqueio: null, amarracao: [], bases: [] };
Object.keys(fb.decks).forEach(function (pb) { var qb = gb && gb.ligacoes && gb.ligacoes[pb + "/base"]; if (qb && qb.n) ob.bases.push({ deck: pb, n: qb.n * fb.decks[pb].pilaretes.length, d: qb.d, nPorPilar: qb.n, nPilares: fb.decks[pb].pilaretes.length }); });
if (lb && lb.lado !== "3d") ob.chapaApoio = { ladoM: lb.lado, espM: 0.008, kgUn: lb.lado * lb.lado * 0.008 * 7900, n: kb };
if (lb && nb) ob.bloqueio = { n: kb, parafusosPorUn: lb.bloqueio.n, vUnM3: nb.b * nb.h * Math.max(0, nb.passo - nb.b) };
ob.mfExtra = []; ob.mf = []; ob.cx = []; ob.travessas = []; ob.pedestais = []; ob.apoioU = null; ob.basesEng = [];
Object.keys(fb.decks).forEach(function (pb) {
var qb = fb.decks[pb], rb = qb.maoFrancesa, sb = qb.pilaretes.filter(function (Ab) { return Ab.eng; }).length, tb = qb.base;
if (rb) { var ub = rb.arranjo; ob.mf.push({ deck: pb, ids: rb.n, secB: rb.sec.b, secH: rb.sec.h, pecas: rb.nPecas, LpecaM: (2 * rb.n * ub.Lpeca + 2 * rb.nIdsX * (rb.Lmf2 + rb.arranjo2.sobraPilar + rb.arranjo2.sobraViga)) / Math.max(1, rb.nPecas), b: 0.06, h: 0.12, porPonta: rb.parafusosPorPonta, dParafuso: rb.dParafuso, parafusos: rb.nDirs * 2 * rb.parafusosPorPonta }); }
if (qb.travessa && qb.travessa.biapoiada && !qb.travessa.semTravessa) { var vb = qb.travessa, wb = Object.keys(vb.porPilar).length, xb = Object.keys(vb.porPilar).reduce(function (Ab, Bb) { return Ab + Math.abs(vb.porPilar[Bb].xj - vb.porPilar[Bb].xi) - (vb.porPilar[Bb].bP / 2 + 0.025) - (vb.porPilar[Bb].bVig / 2 + 0.025); }, 0); ob.travessas.push({ deck: pb, n: wb, h: vb.h, b: vb.b, compTotalM: xb, estribos: 2 * wb, parafPorEstribo: vb.estribo.n * (vb.estribo.nCol || 1), kgEstribo: (2 * 0.12 * 0.20 + 0.12 * 0.10) * 0.006 * 7900 }); }
if (qb.cx && qb.cx.spans.length) {
var yb = qb.cx, zb = { deck: pb, sec: yb.sec, nDiag: 0, comp: 0, vol: 0, b12: 0, b16: 0, cruzes: 0, chapas: 0, kgChapa: 0.008 * 0.15 * 0.30 * 7900, chumb: 0 };
yb.spans.forEach(function (Ab) { Ab.diags.forEach(function (Bb) { var Cb = (Bb.lig.sobra || 0) * (Ab.tipo === "x" ? 2 : 1); zb.nDiag += 1; zb.comp += Bb.Ld + Cb; zb.vol += (Bb.Ld + Cb) * yb.sec.b * yb.sec.h; var Db = Ab.tipo === "x" ? 2 * Bb.lig.n : Bb.lig.n + Ab.anc.ligacao.n; if (Bb.lig.d > 0.0125) zb.b16 += Db; else zb.b12 += Db; }); if (Ab.tipo === "x") zb.cruzes++; else { zb.chapas++; zb.chumb += 2; } });
ob.cx.push(zb);
}
if (qb.pedestalU) { if (!ob.apoioU || qb.pedestalU.t > ob.apoioU.t + 1e-9 || (Math.abs(qb.pedestalU.t - ob.apoioU.t) < 1e-9 && qb.pedestalU.kgU > ob.apoioU.kgU)) ob.apoioU = { kgU: qb.pedestalU.kgU, t: qb.pedestalU.t, L: qb.pedestalU.L, bViga: qb.pedestalU.bViga_m }; ob.pedestais.push({ deck: pb, bViga: qb.pedestalU.bViga_m, n: qb.pedestais.length, hMin: Math.min.apply(null, qb.pedestais.map(function (Ab) { return Ab.h; })), hMax: Math.max.apply(null, qb.pedestais.map(function (Ab) { return Ab.h; })) }); }
if (sb && tb && tb.grupo) ob.basesEng.push({ deck: pb, nPilares: sb, pinos: 2 * tb.grupo.n * sb, dPino: tb.grupo.d, kgChapa: 2 * 0.016 * ((tb.grupo.chapaLarg_mm || 150) / 1000) * (tb.grupo.comprimento + 0.10) * 7850 * sb, wt: (tb.f90 && tb.f90.reforco ? tb.f90.reforco.parafusos : 0) * sb });
});
ob.cv = []; Object.keys(fb.decks).forEach(function (pb) { var qb = fb.decks[pb].contraventamento; if (!qb) return; var rb = gb && gb.ligacoes || {}, sb = qb.nDiag * 2, tb = (rb[pb + "/cvDiagonal"] || {}).n || 0, ub = (rb[pb + "/cvPilar"] || {}).n || 0, vb = (rb[pb + "/cvDiagonal"] || {}).d || 0.012;
ob.cv.push({ deck: pb, tipo: qb.tipo, nDiag: qb.nDiag, compM: qb.comprimentoTotal_m, b: qb.b, h: qb.h, d: qb.d, nPontas: sb, kgChapaDiagUn: qb.tipo === "madeira" ? 0.008 * Math.max(0.1, qb.h - 0.05) * 0.60 * 7900 : 0, kgChapaPilarUn: 0.008 * 0.20 * 0.30 * 7900, pinosDiag: sb * tb, dPinoDiag: vb, parafPilar: sb * ub, esticadores: qb.tipo === "tirante" ? qb.nDiag : 0 }); });
Object.keys(fb.decks).forEach(function (pb) { var qb = fb.decks[pb].amarracao; if (qb) ob.amarracao.push({ deck: pb, n: qb.n, d: qb.d, ladoM: qb.lado, kgUn: qb.lado * qb.lado * 0.008 * 7900 }); });
return ob;
}
function db(fb) {
var gb = ["T7 — DECK ELEVADO, ESCADA E GUARDA-CORPO: verificação estrutural (classe de umidade " + fb.q.umidade + ", " + fb.q.classe + ")"];
Object.keys(fb.decks).forEach(function (ib) {
var jb = fb.decks[ib]; gb.push("", "Deck " + ib + " — H horizontal (guarda-corpo, NBR 6120 Tab. 12) = " + j(jb.H.total, 2) + " kN" + (jb.pilaretes.length ? ", " + jb.H.nPilaretes + " pilaretes, dos quais " + jb.H.nResistentes + " resistem à horizontal (engastados ou com mão-francesa; rotulado sem travamento não leva nada), repartida pela rigidez lateral → parcela máxima " + j(jb.H.porPilarete, 3) + " kN (uniforme sobre os " + jb.H.nPilaretes + ": " + j(jb.H.parcelaUniforme, 3) + " kN)." : ", sem pilaretes de madeira: os " + jb.pedestais.length + " apoios são pedestais de concreto da fundação, que resistem à horizontal (ver R60)."));
jb.tabua.passos.forEach(function (pb) { gb.push("  " + pb); });
var kb = jb.pior.barrote.id && jb.barrotes.filter(function (pb) { return pb.id === jb.pior.barrote.id; })[0]; if (kb && kb.res) kb.res.passos.forEach(function (pb) { gb.push("  [" + kb.id + "] " + pb); });
var lb = jb.pior.viga.id && jb.vigas.filter(function (pb) { return pb.id === jb.pior.viga.id; })[0]; if (lb && lb.res) lb.res.passos.forEach(function (pb) { gb.push("  [" + lb.id + "] " + pb); });
var mb = jb.pior.pilar.id && jb.pilaretes.filter(function (pb) { return pb.id === jb.pior.pilar.id; })[0]; if (mb) mb.passos.forEach(function (pb) { gb.push("  [" + mb.id + "] " + pb); });
if (jb.maoFrancesa) jb.maoFrancesa.passos.forEach(function (pb) { gb.push("  " + pb); });
if ((jb.pedestais || []).length) {
var nb = jb.pedestalU, ob = Math.max.apply(null, jb.pedestais.map(function (pb) { return pb.Md; }));
gb.push("  R57/R60: " + jb.pedestais.length + " apoio(s) em pedestal da fundação (outra empresa), N,d máx. " + j(Math.max.apply(null, jb.pedestais.map(function (pb) { return pb.Nd; })), 1) + " kN, H,d máx. " + j(Math.max.apply(null, jb.pedestais.map(function (pb) { return pb.Hd; })), 1) + " kN, M,d máx. " + j(ob, 1) + " kN·m, altura " + j(Math.min.apply(null, jb.pedestais.map(function (pb) { return pb.h; })), 2) + " a " + j(Math.max.apply(null, jb.pedestais.map(function (pb) { return pb.h; })), 2) + " m: o pilar de madeira não comporta as ligações (base + topo/mão-francesa + folga).");
gb.push("  Horizontal por pedestal: " + nb.distribuicao + " (adotado o maior, a favor da segurança; envelope: cada pedestal assume a horizontal total do deck sem descontar os pilaretes vizinhos).");
gb.push("  Apoio em U de inox 316 t = " + j(nb.t * 1000, 0) + " mm: aba à flexão Msd = " + j(nb.Msd, 3) + " kN·m ≤ Mpl,Rd = " + j(nb.Mrd, 3) + " kN·m; 2 parafusos passantes Ø12 na viga Rd = " + j(nb.RdParafuso, 2) + " kN (horizontal ao longo da viga); 2 chumbadores M12 ao cisalhamento e à tração do aço.");
gb.push("  EXIGÊNCIAS À FUNDAÇÃO: pedestal com dimensão mínima " + j(nb.dimMin_m * 1000, 0) + " mm em planta (U de " + j(nb.L * 1000, 0) + " mm + 2 × borda " + j(nb.cBorda_m * 1000, 0) + " mm, adoção), distância de borda dos chumbadores ≥ " + j(nb.cBorda_m * 1000, 0) + " mm, resistindo a N,d, H,d e M,d acima na base de cada pedestal; arrancamento e cone de concreto verificados pela fundação.");
}
if (jb.cx && jb.cx.spans.length) {
gb.push("  Contraventamento em X (R73): diagonais " + j(jb.cx.sec.b * 100, 0) + "×" + j(jb.cx.sec.h * 100, 0) + " cm; H_x por linha → vãos:");
jb.cx.linhas.forEach(function (pb) { if (!pb.escolhidos.length) return; gb.push("    y = " + j(pb.y, 2) + " m: " + j(pb.H, 2) + " kN (" + j(pb.frac * 100, 1) + " % das cargas) → " + pb.escolhidos.map(function (qb) { return (qb.tipo === "x" ? "cruz " : "diagonal única ") + j(qb.a.x, 2) + "→" + j(qb.b.x, 2) + " " + j(qb.H, 2) + " kN (η " + j(qb.eta, 2) + ", " + qb.lig.n + " Ø" + Math.round(qb.lig.d * 1000) + ")"; }).join("; ")); });
}
if (jb.contraventamento) jb.contraventamento.passos.forEach(function (pb) { gb.push("  " + pb); });
if (jb.H && jb.H.info) jb.H.info.passos.forEach(function (pb) { gb.push("  " + pb); });
if (jb.amarracao) jb.amarracao.passos.forEach(function (pb) { gb.push("  " + pb); });
(jb.escada || []).forEach(function (pb) { gb.push("  Reação do topo da " + pb.id + " no deck (RG " + j(pb.RG, 2) + " + RQ " + j(pb.RQ, 2) + " kN), repartida por alavanca entre as vigas " + pb.vigas.map(function (qb) { return qb.id + " (" + j(qb.parte * 100, 0) + " %)"; }).join(" e ") + "."); });
});
if (fb.guardaCorpo) { var hb = fb.guardaCorpo; [hb.montante, hb.deslocamento, hb.corrimao, hb.reguas, hb.fixacao].forEach(function (ib) { (ib.passos || []).forEach(function (jb) { gb.push("  " + jb); }); }); }
if (fb.escada) (fb.escada.passos || []).forEach(function (ib) { gb.push("  " + ib); });
gb.push("", "PREMISSAS ADOTADAS (a confirmar pelo RT):"); (fb.premissas || []).forEach(function (ib) { gb.push("  - " + ib.texto + " [confirma: " + ib.quem + "]"); });
return gb;
}
var eb = { ventoNaCota: D, PADRAO: q, TAB1_PRIV: o, cargaGC: p, padrao: r, verificar: Va, dimensionar: Xa, projetar: ab, pacoteLigacoes: bb, memorial: db, paraOrcamento: cb, forcaHoriz: fa, secoesIniciais: Sa, _tabuaVerif: z, _fixacaoVerif: C, _guardaCorpoVerif: B, _guardaCorpoDados: A, _perfilFn: s, _selChumb: ja, caFig6: da, etaFig8: ea, _portico: E, _arranjoMF: J, _cxVao: xa, _cxBuscaPil: Ba, _perfilFn: s, _cxEtaGrupo: Fa, _cxLigPil: Ea, _cxPilMax: function (fb) { var gb = la; if (fb != null) la = fb; return gb; }, _cxAlternativas: Ca, _CX: { TOP: ma, BASE: na, TOL: oa, DXMAX: pa, ANG0: qa, ANG1: ra }, _cxAnalisar: Ka, _cxMomentos: Ia, _cxFtopo: Ja, _cxBaseDe: wa, _travessaForaDoTopo: M, _secaoAplainada: Qa, _mfDuasDir: K, _baseMadeiraVerif: $ };
if (typeof module !== "undefined" && module.exports) module.exports = eb;
else a.MadDeck = eb;
})(typeof window !== "undefined" ? window : this);
