/*RA:f9c6a0d48abba6d295de6d1d309c0053:3fc314cbb5a2d9c082f56612cc184e4c*/
(function (a) {
"use strict";
function b(ia) { return Array.isArray(ia) ? ia : []; }
function c(ia) { return ia == null ? "" : String(ia); }
function d(ia, ja) { var ka = typeof ia === "number" ? ia : parseFloat(c(ia).replace(",", ".")); return isFinite(ka) ? ka : ja; }
function e(ia) { return Math.round(ia * 10) / 10; }
function f(ia) { return Math.round(ia * 100) / 100; }
function g(ia) { return JSON.parse(JSON.stringify(ia)); }
function h(ia) { return c(ia).toLowerCase().normalize ? c(ia).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : c(ia).toLowerCase(); }
var i = {
versao: 1,
chapas: [
{ id: "mdf-branco-15", nome: "MDF Branco TX 15 mm", tipo: "MDF", espessura: 15, comprimento: 2750, largura: 1850, veio: false, cor: "#f1f1ef", fita: "pvc-branco-045-22" },
{ id: "mdf-branco-18", nome: "MDF Branco TX 18 mm", tipo: "MDF", espessura: 18, comprimento: 2750, largura: 1850, veio: false, cor: "#f1f1ef", fita: "pvc-branco-1-22" },
{ id: "mdf-branco-25", nome: "MDF Branco TX 25 mm", tipo: "MDF", espessura: 25, comprimento: 2750, largura: 1850, veio: false, cor: "#f1f1ef", fita: "pvc-branco-1-35" },
{ id: "mdf-carvalho-18", nome: "MDF Madeirado Carvalho 18 mm", tipo: "MDF", espessura: 18, comprimento: 2750, largura: 1850, veio: true, cor: "#b98b5b", fita: "pvc-carvalho-1-22" },
{ id: "mdp-branco-15", nome: "MDP Branco 15 mm", tipo: "MDP", espessura: 15, comprimento: 2750, largura: 1830, veio: false, cor: "#f4f4f2", fita: "pvc-branco-045-22" },
{ id: "mdp-branco-18", nome: "MDP Branco 18 mm", tipo: "MDP", espessura: 18, comprimento: 2750, largura: 1830, veio: false, cor: "#f4f4f2", fita: "pvc-branco-1-22" },
{ id: "hdf-branco-3", nome: "HDF Branco 3 mm (fundo)", tipo: "HDF", espessura: 3, comprimento: 2750, largura: 1850, veio: false, cor: "#ececea", fita: "" },
{ id: "mdf-branco-6", nome: "MDF Branco 6 mm (fundo)", tipo: "MDF", espessura: 6, comprimento: 2750, largura: 1850, veio: false, cor: "#ececea", fita: "" },
{ id: "compensado-18", nome: "Compensado multilaminado 18 mm", tipo: "Compensado", espessura: 18, comprimento: 2200, largura: 1600, veio: true, cor: "#c9a26b", fita: "pvc-carvalho-1-22" }
],
fitas: [
{ id: "pvc-branco-045-22", nome: "Fita PVC Branco 22 × 0,45 mm", espessura: 0.45, largura: 22, cor: "#f1f1ef" },
{ id: "pvc-branco-1-22", nome: "Fita PVC Branco 22 × 1 mm", espessura: 1, largura: 22, cor: "#f1f1ef" },
{ id: "pvc-branco-1-35", nome: "Fita PVC Branco 35 × 1 mm", espessura: 1, largura: 35, cor: "#f1f1ef" },
{ id: "pvc-carvalho-1-22", nome: "Fita PVC Carvalho 22 × 1 mm", espessura: 1, largura: 22, cor: "#b98b5b" }
],
corte: { kerf: 4, refilo: 10, sobraFita: 30, retalhoMin: 100, barra: 4000 },
furacao: {
dobradica: { d: 35, prof: 12, borda: 21.5, ponta: 100, placaRecuo: 37, placaPasso: 32, placaD: 5, placaProf: 12 },
cavilha: { d: 8, profFace: 12, profTopo: 20, afasta: 32 },
minifix: { dCorpo: 15, profCorpo: 13, dist: 34, dTopo: 8, profTopo: 34, dPino: 5, profPino: 11 },
parafuso: { dFace: 5, dTopo: 3, profTopo: 40 },
ligacao: { recuo: 37, meio: 600 },
suporte: { d: 5, prof: 10, recuo: 37, passo: 32 },
corredica: { d: 3, prof: 10, inicio: 37, passo: 128, centro: 22, folga: 12.5, comprimentos: [250, 300, 350, 400, 450, 500, 550] },
puxador: { d: 5, borda: 35 },
canal: { prof: 8, folga: 0.5, entra: 7 },
gaveta: { folgaTopo: 25, folgaBase: 15, minAltura: 60, folgaFundoCaixa: 10 },
correr: { trilho: 50, transpasse: 30, folgaAltura: 25 }
},
dobradicasPorAltura: [[900, 2], [1600, 3], [2000, 4], [99999, 5]]
};
var j = g(i);
function k(ia, ja) {
if (!ja || typeof ja !== "object") return ia;
Object.keys(ja).forEach(function (ka) {
if (Array.isArray(ja[ka])) ia[ka] = g(ja[ka]);
else if (ja[ka] && typeof ja[ka] === "object" && ia[ka] && typeof ia[ka] === "object" && !Array.isArray(ia[ka])) k(ia[ka], ja[ka]);
else if (ja[ka] !== undefined) ia[ka] = ja[ka];
});
return ia;
}
function l(ia) {
var ja = [];
if (!ia || !b(ia.chapas).length) ja.push("o catálogo precisa de pelo menos uma chapa");
var ka = {};
b(ia && ia.chapas).forEach(function (ma, na) {
var oa = "chapa " + (ma && ma.nome ? "\"" + ma.nome + "\"" : na + 1);
if (!ma || !c(ma.id).trim()) { ja.push(oa + ": sem identificador"); return; }
if (ka[ma.id]) ja.push(oa + ": identificador repetido"); ka[ma.id] = 1;
if (!(d(ma.espessura, 0) > 0)) ja.push(oa + ": espessura inválida");
if (!(d(ma.comprimento, 0) > 0) || !(d(ma.largura, 0) > 0)) ja.push(oa + ": tamanho da chapa inválido");
});
b(ia && ia.fitas).forEach(function (ma, na) { if (!ma || !c(ma.id).trim()) ja.push("fita " + (na + 1) + ": sem identificador"); else if (!(d(ma.largura, 0) > 0)) ja.push("fita \"" + ma.nome + "\": largura inválida"); });
var la = ia && ia.corte ? ia.corte : {};
if (!(d(la.kerf, -1) >= 0)) ja.push("espessura da serra inválida");
if (!(d(la.refilo, -1) >= 0)) ja.push("refilo inválido");
return { ok: !ja.length, erros: ja };
}
function m(ia, ja) {
var ka = h(ja), la = b(ia.chapas);
for (var ma = 0; ma < la.length; ma++) if (la[ma].id === ja || h(la[ma].nome) === ka) return la[ma];
return null;
}
function n(ia, ja) {
if (!ja) return null;
var ka = h(ja), la = b(ia.fitas);
for (var ma = 0; ma < la.length; ma++) if (la[ma].id === ja || h(la[ma].nome) === ka) return la[ma];
return null;
}
var o = {
aereo: "Armário aéreo", balcao: "Balcão / gabinete", gaveteiro: "Gaveteiro", roupeiro: "Roupeiro",
prateleira: "Prateleira", painel_ripado: "Painel ripado", nicho: "Nicho"
};
var p = {
nome: "", ambiente: "", L: 800, H: 700, P: 350, cota: 0,
chapa: "mdf-branco-18", chapaFrente: "mdf-branco-18", chapaFundo: "hdf-branco-3", chapaGaveta: "mdf-branco-15", chapaRipa: "mdf-carvalho-18",
fita: "", fitaFrente: "",
fundo: "encaixado", recuoFundo: 10, montagem: "lateral_passante", tampo: "inteiro", travessa: 100,
rodape: "sem", alturaRodape: 100, recuoRodape: 50,
prateleiras: 1, prateleiraMovel: true, divisorias: 0,
portas: 2, tipoPorta: "giro", abertura: "esquerda", folga: 3,
gavetas: 0, alturaFrenteGaveta: 180,
puxador: "barra", entreFuros: 128, ligacao: "minifix", cabideiro: false,
ripaLargura: 40, ripaEspaco: 15
};
var q = {
aereo: { L: 800, H: 700, P: 350, cota: 1500, portas: 2, prateleiras: 1, rodape: "sem", montagem: "lateral_passante" },
balcao: { L: 800, H: 850, P: 550, cota: 0, portas: 2, prateleiras: 1, rodape: "soculo", tampo: "travessas", montagem: "lateral_passante" },
gaveteiro: { L: 500, H: 850, P: 550, cota: 0, portas: 0, prateleiras: 0, gavetas: 4, rodape: "soculo", tampo: "travessas" },
roupeiro: { L: 1200, H: 2200, P: 550, cota: 0, portas: 2, prateleiras: 2, divisorias: 1, rodape: "soculo", cabideiro: true, montagem: "tampo_passante" },
prateleira: { L: 800, H: 18, P: 250, cota: 1500, portas: 0, prateleiras: 0, fundo: "sem" },
painel_ripado: { L: 1200, H: 2400, P: 0, cota: 0, portas: 0, prateleiras: 0, fundo: "sem", chapa: "mdf-branco-15" },
nicho: { L: 600, H: 300, P: 300, cota: 1500, portas: 0, prateleiras: 0, montagem: "tampo_passante", chapa: "mdf-carvalho-18", fundo: "sobreposto" }
};
function r(ia, ja) {
var ka = g(p);
ka.tipo = o[ia] ? ia : "aereo";
k(ka, q[ka.tipo]);
ka.nome = o[ka.tipo];
if (ja) Object.keys(ja).forEach(function (la) { if (ja[la] !== undefined && ja[la] !== null && ja[la] !== "") ka[la] = ja[la]; });
return ka;
}
function s(ia) {
return { id: ia.id, nome: ia.nome, funcao: ia.funcao || ia.id, comprimento: e(ia.c), largura: e(ia.l), espessura: ia.chapa.espessura,
chapa: ia.chapa.id, material: ia.chapa.nome, veio: !!ia.chapa.veio,
fita: { C1: ia.fita && ia.fita.C1 || null, C2: ia.fita && ia.fita.C2 || null, L1: ia.fita && ia.fita.L1 || null, L2: ia.fita && ia.fita.L2 || null },
furos: [], furosTopo: [], usinagens: [], obs: ia.obs || "", grupo: ia.grupo || "caixa",
box: ia.box ? { x0: e(ia.box[0]), x1: e(ia.box[1]), y0: e(ia.box[2]), y1: e(ia.box[3]), z0: e(ia.box[4]), z1: e(ia.box[5]) } : null };
}
function t(ia, ja, ka, la, ma, na, oa) { ia.furos.push({ u: e(ja), v: e(ka), d: la, prof: ma, face: na || "A", tipo: oa }); }
function u(ia, ja, ka, la, ma, na) { ia.furosTopo.push({ lado: ja, pos: e(ka), d: la, prof: ma, tipo: na }); }
function v(ia, ja) {
var ka = ja.furacao.ligacao, la = d(ka.recuo, 37);
if (ia < 3 * la) return [ia / 2];
var ma = [la, ia - la];
if (ia > d(ka.meio, 600)) ma.splice(1, 0, ia / 2);
return ma;
}
function w(ia, ja, ka, la, ma, na, oa, pa, qa, ra) {
var sa = pa.furacao, ta = v(oa, pa), ua = sa.minifix, va = sa.cavilha, wa = sa.parafuso;
var xa = ja === "L1" ? d(ua.dist, 34) : ia.comprimento - d(ua.dist, 34);
function ya(za) {
u(ia, ja, za, va.d, va.profTopo, "cavilha");
t(ka, ma, na + za, va.d, va.profFace, la, "cavilha");
qa("cavilha", 1);
}
ta.forEach(function (za, Aa) {
if (ra === "cavilha") { ya(za); return; }
if (ra === "parafuso") {
t(ka, ma, na + za, wa.dFace, ka.espessura, la === "A" ? "B" : "A", "parafuso");
u(ia, ja, za, wa.dTopo, wa.profTopo, "parafuso");
qa("parafuso40", 1);
return;
}
t(ia, xa, za, ua.dCorpo, ua.profCorpo, "A", "minifix");
u(ia, ja, za, ua.dTopo, ua.profTopo, "minifix");
t(ka, ma, na + za, ua.dPino, ua.profPino, la, "minifix_pino");
qa("minifix", 1);
if (ta.length > 1 && oa >= 4 * d(va.afasta, 32)) ya(Aa === ta.length - 1 ? za - va.afasta : za + va.afasta);
});
}
function x(ia, ja) {
var ka = b(ja.dobradicasPorAltura);
for (var la = 0; la < ka.length; la++) if (ia <= ka[la][0]) return ka[la][1];
return 5;
}
function y(ia, ja) {
var ka = ja || j, la = r(ia && ia.tipo, ia), ma = [], na = [], oa = [], pa = {};
var qa = {};
function ra(gd, hd, id, jd) { if (!hd) return; pa[gd] = (pa[gd] || 0) + hd; if (id) qa[gd] = { nome: id, un: jd || "un" }; }
var sa = m(ka, la.chapa), ta = m(ka, la.chapaFrente) || sa, ua = m(ka, la.chapaFundo), va = m(ka, la.chapaGaveta) || sa;
if (!sa) return { ok: false, erros: ["a chapa \"" + la.chapa + "\" não está no catálogo"], avisos: [], pecas: [], ferragens: [], modulo: la };
var wa = n(ka, la.fita || sa.fita), xa = n(ka, la.fitaFrente || ta.fita);
var ya = wa ? wa.id : null, za = xa ? xa.id : null;
[[wa, sa], [xa, ta]].forEach(function (gd) { if (gd[0] && gd[0].largura < gd[1].espessura + 2) na.push("a fita \"" + gd[0].nome + "\" (" + gd[0].largura + " mm) é estreita para a chapa de " + gd[1].espessura + " mm"); });
var Aa = d(la.L, 0), Ba = d(la.H, 0), Ca = d(la.P, 0), Da = sa.espessura, Ea = ka.furacao;
var Fa = 0;
function Ga(gd) { var hd = s(gd); hd.id = gd.id || ("p" + (++Fa)); oa.push(hd); return hd; }
if (la.tipo === "prateleira") {
if (!(Aa > 50 && Ca > 50)) return ed("largura e profundidade da prateleira precisam passar de 50 mm");
Ga({ id: "prat", nome: "Prateleira", funcao: "prateleira", c: Aa, l: Ca, chapa: sa, fita: { C1: ya, L1: ya, L2: ya }, box: [-Aa / 2, Aa / 2, 0, Da, 0, Ca] });
ra("suporteParede", Aa > 900 ? 3 : 2);
return fd();
}
if (la.tipo === "painel_ripado") {
var Ha = m(ka, la.chapaRipa) || sa, Ia = d(la.ripaLargura, 40), Ja = d(la.ripaEspaco, 15);
if (!(Aa >= Ia && Ba > 100)) return ed("o painel precisa de pelo menos uma ripa de largura e 100 mm de altura");
var Ka = n(ka, Ha.fita);
Ga({ id: "base", nome: "Painel de fundo", funcao: "painel", c: Ba, l: Aa, chapa: sa, box: [-Aa / 2, Aa / 2, 0, Ba, 0, Da], grupo: "painel" });
var La = Math.floor((Aa + Ja) / (Ia + Ja)), Ma = (Aa - La * Ia - (La - 1) * Ja) / 2;
for (var Na = 0; Na < La; Na++) {
var Oa = -Aa / 2 + Ma + Na * (Ia + Ja);
Ga({ id: "ripa" + (Na + 1), nome: "Ripa", funcao: "ripa", c: Ba, l: Ia, chapa: Ha, fita: { C1: Ka ? Ka.id : null, C2: Ka ? Ka.id : null, L2: Ka ? Ka.id : null }, box: [Oa, Oa + Ia, 0, Ba, Da, Da + Ha.espessura], grupo: "ripa" });
}
ra("parafuso30", 2 * La);
if (La * Ia + (La - 1) * Ja < Aa - 0.05) na.push("sobram " + e(2 * Ma) + " mm divididos nas duas pontas do painel (" + e(Ma) + " mm de cada lado)");
return fd();
}
var Pa = la.fundo === "sobreposto" || la.fundo === "sem" ? la.fundo : "encaixado";
if (Pa !== "sem" && !ua) { na.push("chapa do fundo \"" + la.chapaFundo + "\" fora do catálogo — módulo sem fundo"); Pa = "sem"; }
var Qa = Pa === "sem" ? 0 : ua.espessura, Ra = ta.espessura;
var Sa = la.rodape === "soculo" || la.rodape === "pes" ? la.rodape : "sem";
var Ta = Sa === "sem" ? 0 : d(la.alturaRodape, 100);
var Ua = Ta, Va = Ba - Ta, Wa = Pa === "sobreposto" ? Qa : 0;
var Xa = la.ligacao === "cavilha" || la.ligacao === "parafuso" ? la.ligacao : "minifix";
var Ya = la.tampo === "travessas", Za = la.montagem === "tampo_passante";
if (Aa < 2 * Da + 60) ma.push("largura " + Aa + " mm é pequena para a chapa de " + Da + " mm");
if (Va < 2 * Da + 60) ma.push("altura da caixa " + Va + " mm é pequena (altura " + Ba + " − rodapé " + Ta + ")");
if (Ca - Wa < 80) ma.push("profundidade " + Ca + " mm é pequena");
if (ma.length) return ed();
var _a = Aa - 2 * Da, $a = -Aa / 2, ab = Aa / 2;
var bb = Ua + Va, cb = Ua + Da, db = bb - Da;
var eb = d(la.recuoFundo, 10), fb = Ea.canal, gb = Qa + 2 * d(fb.folga, 0.5);
var hb = Pa === "encaixado" ? eb + Qa : Wa;
var ib = la.tipoPorta === "correr" && d(la.portas, 0) > 0;
if (ib && d(la.gavetas, 0) > 0) { na.push("porta de correr com gaveta não entra neste módulo: as gavetas ficaram de fora"); la.gavetas = 0; }
var jb = Ca - (ib ? Math.max(d(Ea.correr.trilho, 50), 10 + 2 * Ra + 5 + 2) : 0);
var kb = { C1: ya, L1: ya, L2: ya };
var lb = Ua, mb = Za ? bb - Da : bb;
var nb = Ga({ id: "lat-e", nome: "Lateral esquerda", funcao: "lateral", c: mb - lb, l: Ca - Wa, chapa: sa, fita: Za ? { C1: ya, L1: Sa === "sem" ? ya : null } : kb, box: [$a, $a + Da, lb, mb, Wa, Ca] });
var ob = Ga({ id: "lat-d", nome: "Lateral direita", funcao: "lateral", c: mb - lb, l: Ca - Wa, chapa: sa, fita: Za ? { C1: ya, L1: Sa === "sem" ? ya : null } : kb, box: [ab - Da, ab, lb, mb, Wa, Ca] });
var pb = Ga({ id: "base", nome: "Base", funcao: "base", c: _a, l: Ca - Wa, chapa: sa, fita: { C1: ya }, box: [$a + Da, ab - Da, Ua, Ua + Da, Wa, Ca] });
w(pb, "L1", nb, "A", Ua + Da / 2 - lb, 0, pb.largura, ka, ra, Xa);
w(pb, "L2", ob, "A", Ua + Da / 2 - lb, 0, pb.largura, ka, ra, Xa);
var qb = [];
if (Ya) {
var rb = Math.min(d(la.travessa, 100), (Ca - hb) / 2);
var sb = Ga({ id: "trav-f", nome: "Travessa da frente", funcao: "travessa", c: _a, l: rb, chapa: sa, fita: { C1: ya }, box: [$a + Da, ab - Da, db, bb, Ca - rb, Ca] });
var tb = Ga({ id: "trav-t", nome: "Travessa de trás", funcao: "travessa", c: _a, l: rb, chapa: sa, box: [$a + Da, ab - Da, db, bb, hb, hb + rb] });
[[sb, 0], [tb, Ca - hb - rb]].forEach(function (gd) {
w(gd[0], "L1", nb, "A", db + Da / 2 - lb, gd[1], rb, ka, ra, Xa);
w(gd[0], "L2", ob, "A", db + Da / 2 - lb, gd[1], rb, ka, ra, Xa);
});
qb = [sb, tb];
if (Za) na.push("com travessas no lugar do tampo, a montagem é com as laterais até em cima");
} else if (Za) {
var ub = Ga({ id: "tampo", nome: "Tampo", funcao: "tampo", c: Aa, l: Ca - Wa, chapa: sa, fita: { C1: ya, L1: ya, L2: ya }, box: [$a, ab, bb - Da, bb, Wa, Ca] });
w(nb, "L2", ub, "A", Da / 2, 0, nb.largura, ka, ra, Xa);
w(ob, "L2", ub, "A", Aa - Da / 2, 0, ob.largura, ka, ra, Xa);
qb = [ub];
} else {
var vb = Ga({ id: "tampo", nome: "Tampo", funcao: "tampo", c: _a, l: Ca - Wa, chapa: sa, fita: { C1: ya }, box: [$a + Da, ab - Da, db, bb, Wa, Ca] });
w(vb, "L1", nb, "A", db + Da / 2 - lb, 0, vb.largura, ka, ra, Xa);
w(vb, "L2", ob, "A", db + Da / 2 - lb, 0, vb.largura, ka, ra, Xa);
qb = [vb];
}
if (Ya && Za) { nb.comprimento = e(bb - Ua); ob.comprimento = nb.comprimento; nb.box.y1 = e(bb); ob.box.y1 = e(bb); }
if (Pa === "encaixado") {
var wb = d(fb.entra, 7);
var xb = !Ya;
var yb = (db - cb) + wb + (xb ? wb : 0), zb = _a + 2 * wb;
var Ab = Ca - Wa - eb - Qa - d(fb.folga, 0.5);
[nb, ob].forEach(function (gd) { gd.usinagens.push({ tipo: "canal_fundo", u0: 0, v0: e(Ab), u1: gd.comprimento, v1: e(Ab + gb), larg: e(gb), prof: d(fb.prof, 8), face: "A" }); });
var Bb = [pb].concat(xb ? qb : []);
Bb.forEach(function (gd) { gd.usinagens.push({ tipo: "canal_fundo", u0: 0, v0: e(Ab), u1: gd.comprimento, v1: e(Ab + gb), larg: e(gb), prof: d(fb.prof, 8), face: "A" }); });
Ga({ id: "fundo", nome: "Fundo", funcao: "fundo", c: yb, l: zb, chapa: ua, box: [-zb / 2, zb / 2, cb - wb, cb - wb + yb, eb, eb + Qa], grupo: "fundo", obs: "encaixado no canal de " + e(gb) + " × " + d(fb.prof, 8) + " mm" });
} else if (Pa === "sobreposto") {
Ga({ id: "fundo", nome: "Fundo", funcao: "fundo", c: Va, l: Aa, chapa: ua, box: [$a, ab, Ua, bb, 0, Qa], grupo: "fundo", obs: "sobreposto, pregado ou grampeado atrás" });
ra("grampo", Math.ceil(2 * (Aa + Va) / 150));
}
var Cb = Math.max(0, Math.round(d(la.gavetas, 0))), Db = Math.max(0, Math.round(d(la.portas, 0)));
var Eb = d(la.folga, 3), Fb = Eb / 2;
var Gb = Ua + Fb, Hb = bb - Fb, Ib = Hb;
var Jb = Math.max(0, Math.round(d(la.divisorias, 0)));
if (Cb && Jb) { na.push("as gavetas ocupam a largura toda: as divisórias não entram neste módulo"); Jb = 0; }
var Kb = (_a - Jb * Da) / (Jb + 1);
if (Kb < 100) { ma.push("os vãos ficaram com " + e(Kb) + " mm (menos de 100) — tire divisórias"); return ed(); }
var Lb = [{ p: nb, face: "A", x: $a + Da }];
var Mb = Ya ? db : db;
var Nb = jb - hb;
for (var Ob = 0; Ob < Jb; Ob++) {
var Pb = $a + Da + (Ob + 1) * Kb + Ob * Da;
var Qb = Ga({ id: "div" + (Ob + 1), nome: "Divisória", funcao: "divisoria", c: Mb - cb, l: Nb, chapa: sa, fita: { C1: ya }, box: [Pb, Pb + Da, cb, Mb, hb, jb] });
w(Qb, "L1", pb, "A", Pb + Da / 2 - ($a + Da), Ca - jb, Qb.largura, ka, ra, Xa);
if (!Ya) w(Qb, "L2", qb[0], "A", Pb + Da / 2 - (Za ? $a : $a + Da), Ca - jb, Qb.largura, ka, ra, Xa);
else w(Qb, "L2", qb[0], "A", Pb + Da / 2 - ($a + Da), Ca - jb, Math.min(Qb.largura, qb[0].largura), ka, ra, Xa);
Lb.push({ p: Qb, face: "B", x: Pb, dir: true });
Lb.push({ p: Qb, face: "A", x: Pb + Da });
}
Lb.push({ p: ob, face: "A", x: ab - Da });
if (Cb) {
var Rb = d(la.alturaFrenteGaveta, 180);
var Sb = Ea.gaveta, Tb = Ea.corredica, Ub = va.espessura;
var Vb = Ca - Wa - (Pa === "encaixado" ? eb + Qa - Wa : 0) - d(Sb.folgaFundoCaixa, 10);
var Wb = b(Tb.comprimentos).slice().sort(function (gd, hd) { return hd - gd; }), Xb = 0;
for (var Yb = 0; Yb < Wb.length; Yb++) if (Wb[Yb] <= Vb) { Xb = Wb[Yb]; break; }
if (!Xb) { ma.push("profundidade útil " + e(Vb) + " mm não cabe a menor corrediça (" + Wb[Wb.length - 1] + " mm)"); return ed(); }
var Zb = _a - 2 * d(Tb.folga, 12.5);
var _b = Db ? Rb - Eb : (Hb - Gb - (Cb - 1) * Eb) / Cb;
var $b = Hb;
for (var ac = 0; ac < Cb; ac++) {
var bc = $b - ac * (_b + Eb), cc = bc - _b;
var dc = Ga({ id: "gfr" + (ac + 1), nome: "Frente de gaveta", funcao: "frente_gaveta", c: Aa - 2 * Fb, l: _b, chapa: ta, fita: { C1: za, C2: za, L1: za, L2: za }, box: [$a + Fb, ab - Fb, cc, bc, Ca, Ca + Ra], grupo: "frente" });
dd(dc, "gaveta");
var ec = (ua || va).espessura, fc = Math.max(cc + d(Sb.folgaBase, 15), cb + ec + 2);
var gc = ac === 0 ? db - 10 : bc;
var hc = Math.min(bc - d(Sb.folgaTopo, 25), gc) - fc;
hc = Math.floor(hc);
if (hc < d(Sb.minAltura, 60)) { ma.push("a gaveta " + (ac + 1) + " ficou com " + hc + " mm de altura (mínimo " + Sb.minAltura + ")"); return ed(); }
var ic = Ca - Xb, jc = -Zb / 2;
Ga({ id: "glat-e" + (ac + 1), nome: "Lateral da gaveta", funcao: "gaveta_lateral", c: Xb, l: hc, chapa: va, fita: { C1: n(ka, va.fita) ? va.fita : ya }, box: [jc, jc + Ub, fc, fc + hc, ic, Ca], grupo: "gaveta" });
Ga({ id: "glat-d" + (ac + 1), nome: "Lateral da gaveta", funcao: "gaveta_lateral", c: Xb, l: hc, chapa: va, fita: { C1: n(ka, va.fita) ? va.fita : ya }, box: [-jc - Ub, -jc, fc, fc + hc, ic, Ca], grupo: "gaveta" });
Ga({ id: "gfi" + (ac + 1), nome: "Contrafrente da gaveta", funcao: "gaveta_contrafrente", c: Zb - 2 * Ub, l: hc, chapa: va, fita: { C1: n(ka, va.fita) ? va.fita : ya }, box: [jc + Ub, -jc - Ub, fc, fc + hc, Ca - Ub, Ca], grupo: "gaveta" });
Ga({ id: "gtr" + (ac + 1), nome: "Traseira da gaveta", funcao: "gaveta_traseira", c: Zb - 2 * Ub, l: hc, chapa: va, fita: { C1: n(ka, va.fita) ? va.fita : ya }, box: [jc + Ub, -jc - Ub, fc, fc + hc, ic, ic + Ub], grupo: "gaveta" });
Ga({ id: "gfu" + (ac + 1), nome: "Fundo da gaveta", funcao: "gaveta_fundo", c: Xb, l: Zb, chapa: ua || va, box: [jc, -jc, fc - (ua || va).espessura, fc, ic, Ca], grupo: "gaveta", obs: "pregado por baixo da caixa da gaveta" });
var kc = fc + d(Tb.centro, 22) - lb;
for (var lc = d(Tb.inicio, 37); lc <= Xb - 10; lc += d(Tb.passo, 128)) { t(nb, kc, lc, Tb.d, Tb.prof, "A", "corredica"); t(ob, kc, lc, Tb.d, Tb.prof, "A", "corredica"); }
ra("corredica" + Xb, 1, "Corrediça telescópica " + Xb + " mm (par)", "par");
ra("parafuso40", 8); ra("parafuso16", 12);
}
Ib = $b - Cb * (_b + Eb);
if (!Db && Ib < Gb - Eb - 0.5) na.push("as frentes de gaveta passaram da altura");
}
var mc = Math.max(0, Math.round(d(la.prateleiras, 0))), nc = la.prateleiraMovel !== false && la.prateleiraMovel !== "nao" && la.prateleiraMovel !== 0;
var oc = Cb ? Math.min(db, Ib - Eb / 2 - 2) : db;
if (Cb && mc && oc - cb < 150) { na.push("não sobra altura para prateleira abaixo das gavetas"); mc = 0; }
if (mc) {
var pc = oc - cb, qc = (pc - mc * Da) / (mc + 1);
if (qc < 80) { na.push("prateleiras demais para a altura: ficaram " + e(qc) + " mm entre elas"); }
var rc = Ea.suporte, sc = jb - hb - (nc ? 2 : 0);
for (var tc = 0; tc <= Jb; tc++) {
var uc = Lb[tc * 2], vc = Lb[tc * 2 + 1], wc = uc.x, xc = vc.x;
for (var yc = 0; yc < mc; yc++) {
var zc = cb + (yc + 1) * qc + yc * Da;
var Ac = nc ? (xc - wc) - 2 : (xc - wc);
var Bc = Ga({ id: "prat" + (tc + 1) + "-" + (yc + 1), nome: "Prateleira", funcao: "prateleira", c: Ac, l: sc, chapa: sa, fita: { C1: ya }, box: [wc + (nc ? 1 : 0), xc - (nc ? 1 : 0), zc, zc + Da, hb + (nc ? 2 : 0), jb], obs: nc ? "regulável (pino de 5 mm)" : "fixa" });
var Cc = Ca - jb;
if (nc) {
[uc, vc].forEach(function (gd) {
var hd = zc - (gd.p.box.y0);
[-d(rc.passo, 32), 0, d(rc.passo, 32)].forEach(function (id) {
[d(rc.recuo, 37), sc - d(rc.recuo, 37)].forEach(function (jd) { t(gd.p, hd + id, (gd.p === nb || gd.p === ob ? Cc : 0) + jd, rc.d, rc.prof, gd.face, "suporte"); });
});
});
ra("suporte", 4);
} else {
w(Bc, "L1", uc.p, uc.face, zc + Da / 2 - uc.p.box.y0, uc.p === nb ? Cc : 0, Bc.largura, ka, ra, Xa);
w(Bc, "L2", vc.p, vc.face, zc + Da / 2 - vc.p.box.y0, vc.p === ob ? Cc : 0, Bc.largura, ka, ra, Xa);
}
}
}
}
if (la.cabideiro === true || la.cabideiro === "sim" || la.cabideiro === 1) {
for (var Dc = 0; Dc <= Jb; Dc++) { var Ec = Lb[Dc * 2 + 1].x - Lb[Dc * 2].x - 4; ra("cabideiro", f(Ec / 1000), "Tubo cabideiro oval", "m"); ra("suporteCabideiro", 2); }
}
if (Db) {
var Fc = Gb, Gc = Cb ? Ib : Hb;
if (Gc - Fc < 100) { ma.push("não sobra altura para as portas"); return ed(); }
if (ib) {
var Hc = Ea.correr, Ic = (_a + d(Hc.transpasse, 30) * (Db - 1)) / Db, Jc = (db - cb) - d(Hc.folgaAltura, 25);
for (var Kc = 0; Kc < Db; Kc++) {
var Lc = $a + Da + Kc * (Ic - d(Hc.transpasse, 30)), Mc = Ca - 10 - (Kc % 2) * (Ra + 5);
var Nc = Ga({ id: "porta" + (Kc + 1), nome: "Porta de correr", funcao: "porta_correr", c: Jc, l: Ic, chapa: ta, fita: { C1: za, C2: za, L1: za, L2: za }, box: [Lc, Lc + Ic, cb + d(Hc.folgaAltura, 25) / 2, cb + d(Hc.folgaAltura, 25) / 2 + Jc, Mc - Ra, Mc], grupo: "frente" });
dd(Nc, "correr");
ra("roldanas", 1, "Kit de roldanas para porta de correr", "kit");
}
ra("trilhoSup", f(_a / 1000), "Trilho superior de porta de correr", "m");
ra("trilhoInf", f(_a / 1000), "Trilho inferior de porta de correr", "m");
} else {
var Oc = (Aa - 2 * Fb - (Db - 1) * Eb) / Db, Pc = Gc - Fc, Qc = Ea.dobradica, Rc = x(Pc, ka);
for (var Sc = 0; Sc < Db; Sc++) {
var Tc = $a + Fb + Sc * (Oc + Eb);
var Uc = Db === 1 ? (la.abertura === "direita" ? "dir" : "esq") : (Sc < Db / 2 ? "esq" : "dir");
var Vc = Ga({ id: "porta" + (Sc + 1), nome: "Porta", funcao: "porta", c: Pc, l: Oc, chapa: ta, fita: { C1: za, C2: za, L1: za, L2: za }, box: [Tc, Tc + Oc, Fc, Gc, Ca, Ca + Ra], grupo: "frente", obs: "dobradiças do lado " + (Uc === "esq" ? "esquerdo" : "direito") });
var Wc = d(Qc.ponta, 100), Xc = [];
for (var Yc = 0; Yc < Rc; Yc++) Xc.push(Rc === 1 ? Pc / 2 : Wc + Yc * (Pc - 2 * Wc) / (Rc - 1));
var Zc = (Uc === "esq" && Sc === 0) || (Uc === "dir" && Sc === Db - 1);
if (!Zc) na.push("a porta " + (Sc + 1) + " abre no meio do módulo: as dobradiças precisam de uma divisória atrás");
var _c = Uc === "esq" ? nb : ob;
Xc.forEach(function (gd) {
t(Vc, gd, d(Qc.borda, 21.5), Qc.d, Qc.prof, "A", "dobradica");
if (Zc) { var hd = Fc + gd - lb; [-Qc.placaPasso / 2, Qc.placaPasso / 2].forEach(function (id) { t(_c, hd + id, d(Qc.placaRecuo, 37), Qc.placaD, Qc.placaProf, "A", "dobradica_placa"); }); }
});
ra("dobradica", Rc); ra("parafuso16", 4 * Rc);
dd(Vc, "porta");
}
}
}
if (Sa === "soculo") {
var $c = Math.min(d(la.recuoRodape, 50), Ca - Wa - 2 * Da - 20), ad = Wa, bd = Ca - $c;
Ga({ id: "soc-f", nome: "Rodapé da frente", funcao: "rodape", c: Aa, l: Ta, chapa: sa, fita: { C1: null }, box: [$a, ab, 0, Ta, bd - Da, bd], grupo: "rodape" });
Ga({ id: "soc-t", nome: "Rodapé de trás", funcao: "rodape", c: Aa, l: Ta, chapa: sa, box: [$a, ab, 0, Ta, ad, ad + Da], grupo: "rodape" });
var cd = bd - ad - 2 * Da;
if (cd > 20) {
Ga({ id: "soc-te", nome: "Travessa do rodapé", funcao: "rodape", c: cd, l: Ta, chapa: sa, box: [$a, $a + Da, 0, Ta, ad + Da, bd - Da], grupo: "rodape" });
Ga({ id: "soc-td", nome: "Travessa do rodapé", funcao: "rodape", c: cd, l: Ta, chapa: sa, box: [ab - Da, ab, 0, Ta, ad + Da, bd - Da], grupo: "rodape" });
}
ra("parafuso40", 8);
} else if (Sa === "pes") ra("pe", Aa > 1000 ? 6 : 4);
return fd();
function dd(gd, hd) {
var id = la.puxador, jd = Ea.puxador, kd = d(la.entreFuros, 128);
if (id === "sem" || !id) return;
if (id === "perfil") { ra("perfil", f((hd === "gaveta" ? gd.comprimento : gd.largura) / 1000), "Perfil puxador de alumínio", "m"); return; }
var ld = [];
if (hd === "gaveta") { ld = id === "botao" ? [[gd.comprimento / 2, gd.largura / 2]] : [[gd.comprimento / 2 - kd / 2, gd.largura / 2], [gd.comprimento / 2 + kd / 2, gd.largura / 2]]; }
else {
var md = la.tipo === "aereo" ? 50 + kd / 2 : (la.tipo === "balcao" || la.tipo === "gaveteiro" ? gd.comprimento - 50 - kd / 2 : Math.min(gd.comprimento / 2, 1000 - gd.box.y0));
if (md < kd / 2 + 20) md = gd.comprimento / 2;
var nd = hd === "correr" ? d(jd.borda, 35) + 15 : gd.largura - d(jd.borda, 35);
ld = id === "botao" ? [[md, nd]] : [[md - kd / 2, nd], [md + kd / 2, nd]];
}
ld.forEach(function (od) { t(gd, od[0], od[1], jd.d, gd.espessura, "A", "puxador"); });
if (id === "botao") ra("botao", 1, "Puxador botão", "un");
else ra("puxador" + kd, 1, "Puxador barra " + kd + " mm (entre furos)", "un");
ra("parafusoPux", ld.length);
}
function ed(gd) { if (gd) ma.push(gd); return { ok: false, erros: ma, avisos: na, pecas: [], ferragens: [], modulo: la }; }
function fd() {
return { ok: !ma.length, erros: ma, avisos: na, pecas: oa, ferragens: A(pa, qa), modulo: la,
dimensoes: { L: Aa, H: Ba, P: Ca } };
}
}
var z = {
dobradica: { nome: "Dobradiça de caneco 35 mm com amortecedor (reta)", un: "un" },
minifix: { nome: "Minifix 15 mm (corpo + pino)", un: "un" },
cavilha: { nome: "Cavilha 8 × 30 mm", un: "un" },
parafuso40: { nome: "Parafuso 4,0 × 40 mm", un: "un" },
parafuso30: { nome: "Parafuso 4,0 × 30 mm", un: "un" },
parafuso16: { nome: "Parafuso 3,5 × 16 mm (ferragens)", un: "un" },
parafusoPux: { nome: "Parafuso de puxador M4", un: "un" },
suporte: { nome: "Suporte de prateleira (pino 5 mm)", un: "un" },
suporteParede: { nome: "Suporte de prateleira de parede (mão-francesa ou invisível)", un: "un" },
pe: { nome: "Pé regulável", un: "un" },
grampo: { nome: "Grampo/prego para o fundo", un: "un" },
suporteCabideiro: { nome: "Suporte de tubo cabideiro", un: "un" }
};
function A(ia, ja) {
return Object.keys(ia).sort().map(function (ka) {
var la = (ja && ja[ka]) || z[ka] || { nome: ka, un: "un" };
return { id: ka, nome: la.nome, unidade: la.un, quantidade: la.un === "m" ? f(ia[ka]) : ia[ka] };
});
}
function B(ia) {
var ja = {}, ka = {};
b(ia).forEach(function (la) { b(la).forEach(function (ma) { ja[ma.id] = (ja[ma.id] || 0) + ma.quantidade; ka[ma.id] = { nome: ma.nome, un: ma.unidade }; }); });
return A(ja, ka);
}
function C(ia, ja) {
var ka = { modulos: [], pecas: [], ferragens: [], avisos: [], erros: [], serradas: [] };
b(ia).forEach(function (la, ma) {
var na = c(la && la.marca) || ("M" + (ma < 9 ? "0" : "") + (ma + 1));
var oa = la && la.serradas ? null : y(la, ja);
if (la && la.serradas) {
var pa = b(la.serradas).map(function (ra, sa) { var ta = g(ra); ta.codigo = na + "-S" + (sa < 9 ? "0" : "") + (sa + 1); ta.modulo = na; ta.ambiente = c(la.ambiente); ta.nomeModulo = c(la.nome); return ta; });
ka.serradas = ka.serradas.concat(pa);
ka.modulos.push({ marca: na, nome: c(la.nome), ambiente: c(la.ambiente), tipo: la.tipo, pecas: [], serradas: pa, ferragens: b(la.ferragens) });
return;
}
if (!oa.ok) { ka.erros.push(na + " (" + (la && la.nome || "") + "): " + oa.erros.join("; ")); return; }
oa.avisos.forEach(function (ra) { ka.avisos.push(na + ": " + ra); });
var qa = oa.pecas.map(function (ra, sa) {
ra.codigo = na + "-P" + (sa < 9 ? "0" : "") + (sa + 1);
ra.modulo = na; ra.nomeModulo = c(la.nome) || o[oa.modulo.tipo]; ra.ambiente = c(la.ambiente);
return ra;
});
ka.modulos.push({ marca: na, nome: c(la.nome) || o[oa.modulo.tipo], ambiente: c(la.ambiente), tipo: oa.modulo.tipo, pecas: qa, ferragens: oa.ferragens, dimensoes: oa.dimensoes });
ka.pecas = ka.pecas.concat(qa);
});
ka.ferragens = B(ka.modulos.map(function (la) { return la.ferragens; }));
return ka;
}
function D(ia, ja, ka) {
var la = ja || j, ma = ka || {}, na = d(ma.kerf, d(la.corte.kerf, 4)), oa = d(ma.refilo, d(la.corte.refilo, 10));
var pa = {}, qa = [], ra = [], sa = [];
b(ia).forEach(function (va) {
var wa = Math.max(1, Math.round(d(va.quantidade, 1)));
for (var xa = 0; xa < wa; xa++) {
var ya = va.chapa;
if (!pa[ya]) { pa[ya] = []; qa.push(ya); }
pa[ya].push({ codigo: va.codigo + (wa > 1 ? "#" + (xa + 1) : ""), nome: va.nome, c: d(va.comprimento, 0), l: d(va.largura, 0), veio: !!va.veio, ref: va });
}
});
var ta = [];
qa.forEach(function (va) {
var wa = m(la, va);
if (!wa) { sa.push("chapa \"" + va + "\" fora do catálogo — peças sem plano"); pa[va].forEach(function (Ia) { ra.push(Ia.codigo); }); return; }
var xa = d(wa.comprimento, 2750), ya = d(wa.largura, 1850), za = xa - 2 * oa, Aa = ya - 2 * oa;
var Ba = pa[va].slice().sort(function (Ia, Ja) {
return Math.max(Ja.c, Ja.l) - Math.max(Ia.c, Ia.l) || Ja.c * Ja.l - Ia.c * Ia.l || (Ia.codigo < Ja.codigo ? -1 : Ia.codigo > Ja.codigo ? 1 : 0);
});
var Ca = [];
function Da() { var Ia = { indice: Ca.length + 1, livres: [{ x: oa, y: oa, w: za, h: Aa }], pecas: [] }; Ca.push(Ia); return Ia; }
function Ea(Ia, Ja) {
var Ka = [];
if (Ia.c <= Ja.w + 1e-6 && Ia.l <= Ja.h + 1e-6) Ka.push({ w: Ia.c, h: Ia.l, girada: false });
if (!Ia.veio && Ia.l <= Ja.w + 1e-6 && Ia.c <= Ja.h + 1e-6 && Math.abs(Ia.c - Ia.l) > 1e-6) Ka.push({ w: Ia.l, h: Ia.c, girada: true });
return Ka;
}
Ba.forEach(function (Ia) {
if (Ia.c <= 0 || Ia.l <= 0) { ra.push(Ia.codigo); return; }
var Ja = null;
Ca.forEach(function (Na, Oa) {
Na.livres.forEach(function (Pa, Qa) {
Ea(Ia, Pa).forEach(function (Ra) {
var Sa = [Math.min(Pa.w - Ra.w, Pa.h - Ra.h), Math.max(Pa.w - Ra.w, Pa.h - Ra.h), Oa, Qa, Ra.girada ? 1 : 0];
if (!Ja || E(Sa, Ja.sc)) Ja = { sc: Sa, s: Na, fi: Qa, q: Ra };
});
});
});
if (!Ja) {
var Ka = Da(), La = Ka.livres[0], Ma = Ea(Ia, La);
if (!Ma.length) { Ca.pop(); ra.push(Ia.codigo); sa.push("a peça " + Ia.codigo + " (" + Ia.c + " × " + Ia.l + (Ia.veio ? ", com veio" : "") + ") não cabe na chapa " + xa + " × " + ya + " com refilo de " + oa + " mm"); return; }
Ja = { s: Ka, fi: 0, q: Ma[0] };
}
Fa(Ja.s, Ja.fi, Ia, Ja.q);
});
function Fa(Ia, Ja, Ka, La) {
var Ma = Ia.livres.splice(Ja, 1)[0];
Ia.pecas.push({ codigo: Ka.codigo, nome: Ka.nome, x: e(Ma.x), y: e(Ma.y), w: La.w, h: La.h, girada: La.girada, comprimento: Ka.c, largura: Ka.l, veio: Ka.veio });
var Na = Ma.w - La.w - na, Oa = Ma.h - La.h - na, Pa;
if (Ma.w - La.w < Ma.h - La.h) Pa = [{ x: Ma.x + La.w + na, y: Ma.y, w: Na, h: La.h }, { x: Ma.x, y: Ma.y + La.h + na, w: Ma.w, h: Oa }];
else Pa = [{ x: Ma.x + La.w + na, y: Ma.y, w: Na, h: Ma.h }, { x: Ma.x, y: Ma.y + La.h + na, w: La.w, h: Oa }];
Pa.forEach(function (Qa) { if (Qa.w > 0.05 && Qa.h > 0.05) Ia.livres.push(Qa); });
}
var Ga = 0, Ha = xa * ya;
Ca.forEach(function (Ia) {
var Ja = 0; Ia.pecas.forEach(function (Ka) { Ja += Ka.w * Ka.h; });
Ia.areaPecas = Ja; Ia.aproveitamento = e(100 * Ja / Ha); Ga += Ja;
Ia.largura = xa; Ia.altura = ya;
Ia.sobras = Ia.livres.filter(function (Ka) { return Math.min(Ka.w, Ka.h) >= d(la.corte.retalhoMin, 100); }).map(function (Ka) { return { x: e(Ka.x), y: e(Ka.y), w: e(Ka.w), h: e(Ka.h) }; });
delete Ia.livres;
});
ta.push({ chapa: wa.id, material: wa.nome, espessura: wa.espessura, comprimento: xa, largura: ya, veio: !!wa.veio, chapas: Ca, nChapas: Ca.length,
pecas: pa[va].length, areaPecasM2: f(Ga / 1e6), aproveitamento: Ca.length ? e(100 * Ga / (Ha * Ca.length)) : 0 });
});
var ua = F(ia, la);
return { ok: !ra.length, grupos: ta, naoCouberam: ra, avisos: sa, fitas: ua, kerf: na, refilo: oa,
totalChapas: ta.reduce(function (va, wa) { return va + wa.nChapas; }, 0) };
}
function E(ia, ja) { for (var ka = 0; ka < ia.length; ka++) { if (ia[ka] < ja[ka] - 1e-9) return true; if (ia[ka] > ja[ka] + 1e-9) return false; } return false; }
function F(ia, ja) {
var ka = ja || j, la = {}, ma = d(ka.corte.sobraFita, 30);
b(ia).forEach(function (na) {
var oa = Math.max(1, Math.round(d(na.quantidade, 1)));
["C1", "C2", "L1", "L2"].forEach(function (pa) {
var qa = na.fita && na.fita[pa]; if (!qa) return;
var ra = pa.charAt(0) === "C" ? na.comprimento : na.largura;
var sa = la[qa] || (la[qa] = { fita: qa, nome: (n(ka, qa) || { nome: qa }).nome, mm: 0, arestas: 0 });
sa.mm += ra * oa; sa.arestas += oa;
});
});
return Object.keys(la).sort().map(function (na) { var oa = la[na]; return { fita: oa.fita, nome: oa.nome, arestas: oa.arestas, metros: f(oa.mm / 1000), metrosComSobra: f((oa.mm + oa.arestas * ma) / 1000) }; });
}
var G = {
tatajuba: { nome: "Tatajuba (Bagassa guianensis)", massa: 1000, fonte: "NBR 6120:2019 Tab. 1 — 10 kN/m³" },
pinus: { nome: "Pinus elliottii tratado em autoclave (CCA)", massa: 600, fonte: "NBR 6120:2019 Tab. 1 — coníferas C30, 6 kN/m³ (maior da classe)" }
};
var H = "seções e vãos são valor de partida — conferir pela NBR 7190 no projeto estrutural";
function I(ia, ja, ka, la, ma) {
var na = ja[0] - ia[0], oa = ja[1] - ia[1], pa = Math.sqrt(na * na + oa * oa), qa = na / pa, ra = oa / pa, sa = -ra, ta = qa;
function ua(Ha, Ia, Ja) {
var Ka = Ia[0] * Ja.d[1] - Ia[1] * Ja.d[0]; if (Math.abs(Ka) < 1e-12) return null;
var La = ((Ja.p[0] - Ha[0]) * Ja.d[1] - (Ja.p[1] - Ha[1]) * Ja.d[0]) / Ka; return [Ha[0] + La * Ia[0], Ha[1] + La * Ia[1]];
}
var va = [ia[0] - sa * ka / 2, ia[1] - ta * ka / 2], wa = [ia[0] + sa * ka / 2, ia[1] + ta * ka / 2], xa = [qa, ra];
var ya = ua(va, xa, la), za = ua(wa, xa, la), Aa = ua(va, xa, ma), Ba = ua(wa, xa, ma);
var Ca = [ya, Aa, Ba, za];
function Da(Ha, Ia) { return Math.sqrt((Ha[0] - Ia[0]) * (Ha[0] - Ia[0]) + (Ha[1] - Ia[1]) * (Ha[1] - Ia[1])); }
function Ea(Ha) { var Ia = Math.sqrt(Ha.d[0] * Ha.d[0] + Ha.d[1] * Ha.d[1]), Ja = Math.abs((Ha.d[0] * qa + Ha.d[1] * ra) / Ia); return e(Math.asin(Math.min(1, Ja)) * 180 / Math.PI); }
var Fa = Math.max(Da(ya, Aa), Da(za, Ba));
var Ga = Math.abs((Ca[0][0] * Ca[1][1] - Ca[1][0] * Ca[0][1]) + (Ca[1][0] * Ca[2][1] - Ca[2][0] * Ca[1][1]) + (Ca[2][0] * Ca[3][1] - Ca[3][0] * Ca[2][1]) + (Ca[3][0] * Ca[0][1] - Ca[0][0] * Ca[3][1])) / 2;
return { pts: Ca.map(function (Ha) { return [e(Ha[0]), e(Ha[1])]; }), comprimento: Math.ceil(Fa), corte1: Ea(la), corte2: Ea(ma), area: Ga };
}
function J(ia) { return ia < 0.05 ? "reto (esquadro)" : (Math.abs(ia - 45) < 0.05 ? "45° (meia-esquadria)" : e(ia).toString().replace(".", ",") + "° do esquadro"); }
function K(ia) {
var ja = G[ia.especie] || G.tatajuba, ka = ia.area != null ? ia.area * ia.b / 1e9 : ia.b * ia.h * ia.comprimento / 1e9;
return { nome: ia.nome, funcao: ia.funcao, b: ia.b, h: ia.h, comprimento: Math.ceil(ia.comprimento), quantidade: ia.quantidade || 1, especie: ja.nome, especieId: ia.especie || "tatajuba",
corte1: { graus: ia.corte1 || 0, descricao: J(ia.corte1 || 0) }, corte2: { graus: ia.corte2 || 0, descricao: J(ia.corte2 || 0) },
volume: Math.round(ka * 1e6) / 1e6, massa: Math.round(ka * ja.massa * 10) / 10, obs: ia.obs || "",
box: ia.box ? { x0: e(ia.box[0]), x1: e(ia.box[1]), y0: e(ia.box[2]), y1: e(ia.box[3]), z0: e(ia.box[4]), z1: e(ia.box[5]) } : null, poly: ia.poly || null, ifc: ia.ifc || "MEMBER" };
}
var L = {
pergolado: { L: 3000, P: 3000, H: 2600, pilarB: 160, pilarH: 160, vigaB: 70, vigaH: 200, caibroB: 50, caibroH: 160, espacamento: 500, balanco: 300, chanfro: 0, especie: "tatajuba" },
deck: { L: 3000, P: 2000, barroteB: 50, barroteH: 100, espacamento: 400, tabuaB: 100, tabuaH: 20, junta: 5, barra: 4000, especie: "pinus" },
tesoura: { vao: 6000, inclinacao: 30, b: 70, linhaH: 200, pernaH: 200, penduralH: 200, escoraH: 160, especie: "tatajuba" }
};
function M(ia, ja) {
var ka = g(L[ia] || {}); k(ka, ja || {});
var la = [], ma = [H], na = [];
if (ia === "pergolado") {
var oa = d(ka.L, 0), pa = d(ka.P, 0), qa = d(ka.H, 0), ra = d(ka.balanco, 0);
if (!(oa > 2 * ka.pilarB && pa > 2 * ka.pilarH && qa > 500)) return { ok: false, erros: ["medidas do pergolado inválidas"], avisos: [], pecas: [] };
var sa = d(ka.chanfro, 0);
[[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (hb, ib) {
var jb = hb[0] * (oa / 2 - ka.pilarB / 2), kb = hb[1] ? pa - ka.pilarH / 2 : ka.pilarH / 2;
la.push(K({ nome: "Pilar", funcao: "pilar", b: ka.pilarB, h: ka.pilarH, comprimento: qa, especie: ka.especie, ifc: "COLUMN", box: [jb - ka.pilarB / 2, jb + ka.pilarB / 2, 0, qa, kb - ka.pilarH / 2, kb + ka.pilarH / 2] }));
});
[ka.pilarH / 2, pa - ka.pilarH / 2].forEach(function (hb) {
la.push(K({ nome: "Viga", funcao: "viga", b: ka.vigaB, h: ka.vigaH, comprimento: oa + 2 * ra, especie: ka.especie, corte1: sa, corte2: sa, ifc: "BEAM", box: [-oa / 2 - ra, oa / 2 + ra, qa, qa + ka.vigaH, hb - ka.vigaB / 2, hb + ka.vigaB / 2] }));
});
var ta = oa + 2 * ra - ka.caibroB, ua = Math.max(2, Math.floor(ta / d(ka.espacamento, 500)) + 1), va = ta / (ua - 1);
for (var wa = 0; wa < ua; wa++) {
var xa = -oa / 2 - ra + ka.caibroB / 2 + wa * va;
la.push(K({ nome: "Caibro", funcao: "caibro", b: ka.caibroB, h: ka.caibroH, comprimento: pa + 2 * ra, especie: ka.especie, corte1: sa, corte2: sa, ifc: "RAFTER", box: [xa - ka.caibroB / 2, xa + ka.caibroB / 2, qa + ka.vigaH, qa + ka.vigaH + ka.caibroH, -ra, pa + ra] }));
}
return gb([{ id: "parafusoPilar", nome: "Parafuso passante de ligação viga-pilar (com porca e arruelas)", unidade: "un", quantidade: 8 },
{ id: "parafusoCaibro", nome: "Parafuso de ligação caibro-viga", unidade: "un", quantidade: 2 * ua }]);
}
if (ia === "deck") {
var ya = d(ka.L, 0), za = d(ka.P, 0), Aa = d(ka.barra, 4000);
if (!(ya > 300 && za > 300)) return { ok: false, erros: ["medidas do deck inválidas"], avisos: [], pecas: [] };
var Ba = Math.max(2, Math.ceil((ya - ka.barroteB) / d(ka.espacamento, 400)) + 1), Ca = (ya - ka.barroteB) / (Ba - 1);
for (var Da = 0; Da < Ba; Da++) {
var Ea = -ya / 2 + ka.barroteB / 2 + Da * Ca;
la.push(K({ nome: "Barrote", funcao: "barrote", b: ka.barroteB, h: ka.barroteH, comprimento: za, especie: ka.especie, ifc: "BEAM", box: [Ea - ka.barroteB / 2, Ea + ka.barroteB / 2, 0, ka.barroteH, 0, za] }));
}
var Fa = Math.ceil((za + ka.junta) / (ka.tabuaB + ka.junta));
for (var Ga = 0; Ga < Fa; Ga++) {
var Ha = Ga * (ka.tabuaB + ka.junta), Ia = Math.min(za, Ha + ka.tabuaB), Ja = Ia - Ha;
if (Ja < 20) continue;
var Ka = -ya / 2, La = ya / 2;
while (Ka < La - 1) {
var Ma = La;
if (Ma - Ka > Aa) { var Na = Ka + Aa, Oa = null; for (var Pa = 0; Pa < Ba; Pa++) { var Qa = -ya / 2 + ka.barroteB / 2 + Pa * Ca; if (Qa > Ka + 1 && Qa <= Na) Oa = Qa; } Ma = Oa != null ? Oa : Na; if (Oa == null) ma.push("a tábua passa da barra de " + Aa + " mm sem barrote para emendar — aumente a barra ou diminua o espaçamento"); }
la.push(K({ nome: "Tábua do deck", funcao: "tabua", b: Ja, h: ka.tabuaH, comprimento: Ma - Ka, especie: ka.especie, ifc: "PLATE", box: [Ka, Ma, ka.barroteH, ka.barroteH + ka.tabuaH, Ha, Ia], obs: Ma < La ? "emenda sobre o barrote" : "" }));
Ka = Ma;
}
}
return gb([{ id: "parafusoDeck", nome: "Parafuso inox para deck (2 por tábua por barrote)", unidade: "un", quantidade: 2 * Ba * Fa }]);
}
if (ia === "tesoura") {
var Ra = d(ka.vao, 0), Sa = Math.atan(d(ka.inclinacao, 30) / 100), Ta = Math.tan(Sa), Ua = d(ka.b, 70);
if (!(Ra > 1000 && Sa > 0.05)) return { ok: false, erros: ["vão ou inclinação da tesoura inválidos"], avisos: [], pecas: [] };
var Va = ka.linhaH, Wa = ka.pernaH, Xa = ka.penduralH, Ya = ka.escoraH, Za = Math.cos(Sa), _a = Math.sin(Sa);
var $a = Va + (Ra / 2 - Xa / 2) * Ta, ab = $a + Wa / Za;
var bb = Ra + 2 * (Wa / _a + 50);
var cb = [0, 1], db = [1, 0];
var eb = I([-bb / 2, Va / 2], [bb / 2, Va / 2], Va, { p: [-bb / 2, 0], d: cb }, { p: [bb / 2, 0], d: cb });
la.push(K({ nome: "Linha (banzo inferior)", funcao: "linha", b: Ua, h: Va, comprimento: eb.comprimento, especie: ka.especie, corte1: eb.corte1, corte2: eb.corte2, area: eb.area, ifc: "CHORD", poly: { pts: eb.pts, z0: -Ua / 2, z1: Ua / 2 } }));
[-1, 1].forEach(function (hb) {
var ib = [hb * (Ra / 2 + (Wa / 2) * _a), Va + (Wa / 2) * Za], jb = [-hb * Za, _a], kb = [ib[0] + jb[0] * Ra / 2, ib[1] + jb[1] * Ra / 2];
var lb = I(ib, kb, Wa, { p: [0, Va], d: db }, { p: [hb * Xa / 2, 0], d: cb });
la.push(K({ nome: "Perna " + (hb < 0 ? "esquerda" : "direita"), funcao: "perna", b: Ua, h: Wa, comprimento: lb.comprimento, especie: ka.especie, corte1: lb.corte1, corte2: lb.corte2, area: lb.area, ifc: "RAFTER", poly: { pts: lb.pts, z0: -Ua / 2, z1: Ua / 2 }, obs: "pé: corte de nível sobre a linha; topo: corte de prumo contra o pendural" }));
});
var fb = I([0, Va], [0, ab], Xa, { p: [0, Va], d: db }, { p: [0, ab], d: db });
la.push(K({ nome: "Pendural", funcao: "pendural", b: Ua, h: Xa, comprimento: fb.comprimento, especie: ka.especie, corte1: fb.corte1, corte2: fb.corte2, area: fb.area, ifc: "POST", poly: { pts: fb.pts, z0: -Ua / 2, z1: Ua / 2 } }));
[-1, 1].forEach(function (hb) {
var ib = [hb * Xa / 2, Va + Ya], jb = [hb * Ra / 4, Va + (Ra / 4) * Ta];
var kb = I(ib, jb, Ya, { p: [hb * Xa / 2, 0], d: cb }, { p: [hb * Ra / 2, Va], d: [1, -hb * Ta] });
la.push(K({ nome: "Escora " + (hb < 0 ? "esquerda" : "direita"), funcao: "escora", b: Ua, h: Ya, comprimento: kb.comprimento, especie: ka.especie, corte1: kb.corte1, corte2: kb.corte2, area: kb.area, ifc: "STRUT", poly: { pts: kb.pts, z0: -Ua / 2, z1: Ua / 2 }, obs: "pé contra o pendural; cabeça contra a face de baixo da perna" }));
});
return gb([{ id: "chapaTesoura", nome: "Chapa/parafuso de ligação dos nós (conforme o projeto)", unidade: "nó", quantidade: 5 }], { yApex: ab, linha: bb });
}
return { ok: false, erros: ["tipo de carpintaria desconhecido: " + ia], avisos: [], pecas: [] };
function gb(hb, ib) { var jb = { ok: !na.length, erros: na, avisos: ma, pecas: la, ferragens: hb, parametros: ka, tipo: ia }; if (ib) jb.extra = ib; return jb; }
}
function N(ia) {
var ja = {}, ka = [];
b(ia).forEach(function (la) {
var ma = [la.nome.replace(/ (esquerda|direita)$/, ""), la.b, la.h, la.comprimento, la.corte1.graus, la.corte2.graus, la.especieId, la.modulo || ""].join("|");
if (!ja[ma]) { ja[ma] = g(la); ja[ma].nome = la.nome.replace(/ (esquerda|direita)$/, ""); ja[ma].quantidade = 0; ja[ma].codigos = []; ja[ma].volume = 0; ja[ma].massa = 0; ka.push(ma); }
ja[ma].quantidade += la.quantidade || 1; if (la.codigo) ja[ma].codigos.push(la.codigo);
ja[ma].volume = Math.round((ja[ma].volume + la.volume) * 1e6) / 1e6; ja[ma].massa = Math.round((ja[ma].massa + la.massa) * 10) / 10;
});
return ka.map(function (la) { var ma = ja[la]; delete ma.box; delete ma.poly; return ma; });
}
function O(ia, ja) {
var ka = ja || {}, la = d(ka.barra, d(j.corte.barra, 4000)), ma = d(ka.kerf, d(j.corte.kerf, 4));
var na = {}, oa = [], pa = [];
b(ia).forEach(function (qa) {
var ra = qa.b + "×" + qa.h + "|" + qa.especieId;
if (!na[ra]) { na[ra] = { secao: qa.b + " × " + qa.h + " mm", especie: qa.especie, pecas: [] }; oa.push(ra); }
for (var sa = 0; sa < (qa.quantidade || 1); sa++) na[ra].pecas.push({ codigo: qa.codigo || qa.nome, nome: qa.nome, c: qa.comprimento });
});
return { barra: la, kerf: ma, grupos: oa.map(function (qa) {
var ra = na[qa], sa = [];
ra.pecas.sort(function (ta, ua) { return ua.c - ta.c || (ta.codigo < ua.codigo ? -1 : 1); }).forEach(function (ta) {
if (ta.c > la) { pa.push(ta.codigo); return; }
for (var ua = 0; ua < sa.length; ua++) { var va = sa[ua].usado + (sa[ua].cortes.length ? ma : 0); if (va + ta.c <= la + 1e-6) { sa[ua].cortes.push(ta); sa[ua].usado = va + ta.c; return; } }
sa.push({ cortes: [ta], usado: ta.c });
});
sa.forEach(function (ta) { ta.sobra = e(la - ta.usado); ta.aproveitamento = e(100 * ta.cortes.reduce(function (ua, va) { return ua + va.c; }, 0) / la); });
return { secao: ra.secao, especie: ra.especie, barras: sa, nBarras: sa.length };
}), maioresQueABarra: pa };
}
function P(ia, ja, ka, la, ma, na) { var oa = { nome: ia, tipoDado: ja, escopo: na || "instancia", valor: ka, grupo: la }; if (ma) oa.descricao = ma; return oa; }
var Q = "sim/não";
function R(ia) {
var ja = r(ia), ka = [
P("Modulo", "texto", ia, "Marcenaria", "Tipo do módulo (" + Object.keys(o).join(", ") + ")", "tipo"),
P("Largura", "comprimento", ja.L / 1000, "Dimensões", "Largura total (m)"),
P("Altura", "comprimento", ja.H / 1000, "Dimensões", ia === "prateleira" ? "Espessura (a da chapa vale)" : "Altura total, com o rodapé (m)"),
P("Profundidade", "comprimento", ja.P / 1000, "Dimensões", "Profundidade da caixa, sem a porta (m)"),
P("Cota_base", "comprimento", ja.cota / 1000, "Restrições", "Altura da base do módulo em relação ao nível (aéreo: valor de partida 1,50 m)"),
P("Ambiente", "texto", "", "Dados de identidade", "Vai na planilha e na etiqueta"),
P("Chapa_caixa", "texto", ja.chapa, "Chapas e fitas", "Identificador ou nome da chapa no catálogo (Chapas e fitas)"),
P("Chapa_frente", "texto", ja.chapaFrente, "Chapas e fitas", "Chapa das portas e frentes"),
P("Chapa_fundo", "texto", ja.chapaFundo, "Chapas e fitas"),
P("Chapa_gaveta", "texto", ja.chapaGaveta, "Chapas e fitas", "Chapa da caixa das gavetas"),
P("Fita_caixa", "texto", "", "Chapas e fitas", "Vazio = a fita padrão da chapa"),
P("Fita_frente", "texto", "", "Chapas e fitas", "Vazio = a fita padrão da chapa da frente")
];
if (ia === "painel_ripado") ka.push(P("Chapa_ripa", "texto", ja.chapaRipa, "Chapas e fitas"), P("Ripa_largura_mm", "numero", ja.ripaLargura, "Ripas", "valor de partida, editável"), P("Ripa_espaco_mm", "numero", ja.ripaEspaco, "Ripas", "valor de partida, editável"));
if (ia !== "prateleira" && ia !== "painel_ripado") ka.push(
P("Fundo", "texto", ja.fundo, "Construção", "encaixado, sobreposto ou sem"),
P("Recuo_fundo_mm", "numero", ja.recuoFundo, "Construção", "Do fundo até a borda de trás (valor de partida 10 mm)"),
P("Montagem", "texto", ja.montagem, "Construção", "lateral_passante ou tampo_passante"),
P("Tampo", "texto", ja.tampo, "Construção", "inteiro ou travessas (2 travessas de 100 mm, para bancada por cima)"),
P("Rodape", "texto", ja.rodape, "Construção", "sem, soculo ou pes"),
P("Altura_rodape_mm", "numero", ja.alturaRodape, "Construção", "valor de partida 100 mm"),
P("Recuo_rodape_mm", "numero", ja.recuoRodape, "Construção", "valor de partida 50 mm"),
P("Ligacao", "texto", ja.ligacao, "Construção", "minifix, cavilha ou parafuso"),
P("Prateleiras", "inteiro", ja.prateleiras, "Interno", "Por vão"),
P("Prateleira_movel", "simnao", ja.prateleiraMovel, "Interno", "Regulável no pino (" + Q + ")"),
P("Divisorias", "inteiro", ja.divisorias, "Interno"),
P("Cabideiro", "simnao", ja.cabideiro, "Interno"),
P("Portas", "inteiro", ja.portas, "Frentes"),
P("Tipo_porta", "texto", ja.tipoPorta, "Frentes", "giro ou correr"),
P("Abertura", "texto", ja.abertura, "Frentes", "Uma porta: dobradiças à esquerda ou à direita"),
P("Gavetas", "inteiro", ja.gavetas, "Frentes"),
P("Altura_frente_gaveta_mm", "numero", ja.alturaFrenteGaveta, "Frentes", "Com portas embaixo (valor de partida 180 mm)"),
P("Folga_mm", "numero", ja.folga, "Frentes", "Entre portas/frentes (valor de partida 3 mm)"),
P("Puxador", "texto", ja.puxador, "Frentes", "barra, botao, perfil ou sem"),
P("Puxador_entre_furos_mm", "numero", ja.entreFuros, "Frentes", "valor de partida 128 mm")
);
return ka;
}
function S(ia) {
function ja(oa, pa) { return ia && ia[oa] !== undefined && ia[oa] !== "" ? ia[oa] : pa; }
function ka(oa, pa) { return Math.round(d(ja(oa, pa / 1000), pa / 1000) * 10000) / 10; }
var la = c(ja("Modulo", "aereo")); if (!o[la]) la = "aereo";
var ma = r(la);
var na = r(la, {
L: ka("Largura", ma.L), H: ka("Altura", ma.H), P: ka("Profundidade", ma.P), cota: ka("Cota_base", ma.cota), ambiente: c(ja("Ambiente", "")),
chapa: c(ja("Chapa_caixa", ma.chapa)), chapaFrente: c(ja("Chapa_frente", ma.chapaFrente)), chapaFundo: c(ja("Chapa_fundo", ma.chapaFundo)), chapaGaveta: c(ja("Chapa_gaveta", ma.chapaGaveta)),
chapaRipa: c(ja("Chapa_ripa", ma.chapaRipa)), fita: c(ja("Fita_caixa", "")), fitaFrente: c(ja("Fita_frente", "")),
fundo: c(ja("Fundo", ma.fundo)), recuoFundo: d(ja("Recuo_fundo_mm", ma.recuoFundo), ma.recuoFundo), montagem: c(ja("Montagem", ma.montagem)), tampo: c(ja("Tampo", ma.tampo)),
rodape: c(ja("Rodape", ma.rodape)), alturaRodape: d(ja("Altura_rodape_mm", ma.alturaRodape), 100), recuoRodape: d(ja("Recuo_rodape_mm", ma.recuoRodape), 50), ligacao: c(ja("Ligacao", ma.ligacao)),
prateleiras: d(ja("Prateleiras", ma.prateleiras), 0), prateleiraMovel: ja("Prateleira_movel", ma.prateleiraMovel), divisorias: d(ja("Divisorias", ma.divisorias), 0), cabideiro: ja("Cabideiro", ma.cabideiro),
portas: d(ja("Portas", ma.portas), 0), tipoPorta: c(ja("Tipo_porta", ma.tipoPorta)), abertura: c(ja("Abertura", ma.abertura)), gavetas: d(ja("Gavetas", ma.gavetas), 0),
alturaFrenteGaveta: d(ja("Altura_frente_gaveta_mm", ma.alturaFrenteGaveta), 180), folga: d(ja("Folga_mm", ma.folga), 3),
puxador: c(ja("Puxador", ma.puxador)), entreFuros: d(ja("Puxador_entre_furos_mm", ma.entreFuros), 128),
ripaLargura: d(ja("Ripa_largura_mm", ma.ripaLargura), 40), ripaEspaco: d(ja("Ripa_espaco_mm", ma.ripaEspaco), 15)
});
return na;
}
function T(ia) {
var ja = { Largura: d(ia.L, 0) / 1000, Altura: d(ia.H, 0) / 1000, Profundidade: d(ia.P, 0) / 1000, Cota_base: d(ia.cota, 0) / 1000, Ambiente: c(ia.ambiente),
Chapa_caixa: c(ia.chapa), Chapa_frente: c(ia.chapaFrente), Chapa_fundo: c(ia.chapaFundo), Chapa_gaveta: c(ia.chapaGaveta), Fita_caixa: c(ia.fita), Fita_frente: c(ia.fitaFrente) };
if (ia.tipo === "painel_ripado") { ja.Chapa_ripa = c(ia.chapaRipa); ja.Ripa_largura_mm = d(ia.ripaLargura, 40); ja.Ripa_espaco_mm = d(ia.ripaEspaco, 15); }
if (ia.tipo !== "prateleira" && ia.tipo !== "painel_ripado") {
ja.Fundo = c(ia.fundo); ja.Recuo_fundo_mm = d(ia.recuoFundo, 10); ja.Montagem = c(ia.montagem); ja.Tampo = c(ia.tampo); ja.Rodape = c(ia.rodape);
ja.Altura_rodape_mm = d(ia.alturaRodape, 100); ja.Recuo_rodape_mm = d(ia.recuoRodape, 50); ja.Ligacao = c(ia.ligacao);
ja.Prateleiras = Math.round(d(ia.prateleiras, 0)); ja.Prateleira_movel = !(ia.prateleiraMovel === false || ia.prateleiraMovel === "nao"); ja.Divisorias = Math.round(d(ia.divisorias, 0));
ja.Cabideiro = ia.cabideiro === true || ia.cabideiro === "sim"; ja.Portas = Math.round(d(ia.portas, 0)); ja.Tipo_porta = c(ia.tipoPorta); ja.Abertura = c(ia.abertura);
ja.Gavetas = Math.round(d(ia.gavetas, 0)); ja.Altura_frente_gaveta_mm = d(ia.alturaFrenteGaveta, 180); ja.Folga_mm = d(ia.folga, 3); ja.Puxador = c(ia.puxador); ja.Puxador_entre_furos_mm = d(ia.entreFuros, 128);
}
return ja;
}
function U(ia, ja) {
return { id: "ra-marc-" + ia.replace("_", "-"), previa: "modelador", disciplina: "marcenaria", nome: o[ia] + " (marcenaria)", categoria: "mobiliario", hospedagem: "livre",
geometria: "marcenaria",
descricao: "Módulo em chapa que se EXPLODE em peças para o corte: chapa, fita de borda por lado, furação (dobradiça, minifix, cavilha, corrediça) e ferragens. Medidas e folgas são valores de partida, editáveis nas Propriedades.",
parametros: R(ia),
tipos: ja,
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: o[ia] + " de marcenaria" } };
}
function V(ia, ja, ka) { return { id: ia, nome: ja, valores: ka || {} }; }
var W = [
U("aereo", [V("a60", "60 × 70 × 35 cm, 1 porta", { Largura: 0.6, Portas: 1 }), V("a80", "80 × 70 × 35 cm, 2 portas", {}), V("a120", "120 × 70 × 35 cm, 2 portas", { Largura: 1.2 })]),
U("balcao", [V("b40", "40 × 85 × 55 cm, 1 porta", { Largura: 0.4, Portas: 1 }), V("b80", "80 × 85 × 55 cm, 2 portas", {}), V("b80g", "80 × 85 × 55 cm, 1 gaveta + 2 portas", { Gavetas: 1, Prateleiras: 0 })]),
U("gaveteiro", [V("g3", "50 × 85 × 55 cm, 3 gavetas", { Gavetas: 3 }), V("g4", "50 × 85 × 55 cm, 4 gavetas", {})]),
U("roupeiro", [V("r120", "120 × 220 × 55 cm, 2 portas de giro", {}), V("r180c", "180 × 220 × 60 cm, 2 portas de correr", { Largura: 1.8, Profundidade: 0.6, Tipo_porta: "correr" })]),
U("prateleira", [V("p80", "80 × 25 cm", {}), V("p120", "120 × 30 cm", { Largura: 1.2, Profundidade: 0.3 })]),
U("painel_ripado", [V("pr120", "120 × 240 cm, ripa 4 cm", {})]),
U("nicho", [V("n60", "60 × 30 × 30 cm", {}), V("n30", "30 × 30 × 30 cm", { Largura: 0.3 })])
];
function X(ia) {
var ja = L[ia], ka = [P("Estrutura", "texto", ia, "Carpintaria", "pergolado, deck ou tesoura", "tipo"), P("Ambiente", "texto", "", "Dados de identidade"),
P("Especie", "texto", ja.especie, "Material", "tatajuba ou pinus")];
Object.keys(ja).forEach(function (la) { if (la === "especie") return; ka.push(P("C_" + la, "numero", ja[la], "Medidas (mm)", "valor de partida, editável — " + H)); });
return ka;
}
var Y = { L: "Largura (mm)", P: "Profundidade (mm)", H: "Altura dos pilares (mm)", pilarB: "Pilar: base b (mm)", pilarH: "Pilar: altura h (mm)", vigaB: "Viga: base b (mm)", vigaH: "Viga: altura h (mm)",
caibroB: "Caibro: base b (mm)", caibroH: "Caibro: altura h (mm)", espacamento: "Espaçamento (mm)", balanco: "Balanço das pontas (mm)", chanfro: "Chanfro das pontas (graus; 0 = reto)",
barroteB: "Barrote: base b (mm)", barroteH: "Barrote: altura h (mm)", tabuaB: "Tábua: largura (mm)", tabuaH: "Tábua: espessura (mm)", junta: "Junta entre tábuas (mm)", barra: "Barra comercial (mm)",
vao: "Vão entre apoios (mm)", inclinacao: "Inclinação do telhado (%)", b: "Espessura das peças b (mm)", linhaH: "Linha: altura (mm)", pernaH: "Perna: altura (mm)", penduralH: "Pendural: largura (mm)", escoraH: "Escora: altura (mm)" };
var Z = { pergolado: "Pergolado de madeira", deck: "Deck de madeira", tesoura: "Tesoura simples de madeira" };
["pergolado", "deck", "tesoura"].forEach(function (ia) {
W.push({ id: "ra-carp-" + ia, previa: "modelador", disciplina: "marcenaria", nome: Z[ia] + " (carpintaria)", categoria: "estrutural", hospedagem: "livre", geometria: "marcenaria",
descricao: "Estrutura de madeira serrada que vira LISTA DE CORTE: cada peça com seção, comprimento e o ângulo de corte das pontas. " + H + ".",
parametros: X(ia), tipos: [V(ia + "-1", Z[ia] + " (partida)", {})],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: Z[ia] } });
});
function _(ia) {
var ja = c(ia && ia.Estrutura) || "pergolado", ka = {};
Object.keys(L[ja] || {}).forEach(function (la) { if (la === "especie") ka.especie = c(ia && ia.Especie) || L[ja].especie; else ka[la] = d(ia && ia["C_" + la], L[ja][la]); });
return { tipo: ja, o: ka };
}
function $(ia, ja, ka, la) {
var ma = la.valores || {}, na = [], oa = 0;
if (/^ra-carp-/.test(ia.id) || ma.Estrutura) {
var pa = _(ma), qa = M(pa.tipo, pa.o);
if (!qa.ok) { la.ok = false; la.erros = la.erros.concat(qa.erros); return la; }
qa.pecas.forEach(function (ta, ua) { na.push(aa(ta, "Madeira", "#b88a5a", ua, 0)); });
la.marcenaria = { carpintaria: pa.tipo, serradas: qa.pecas, ferragens: qa.ferragens, avisos: qa.avisos, parametros: pa.o, ambiente: c(ma.Ambiente) };
} else {
var ra = S(ma), sa = y(ra);
if (!sa.ok) { la.ok = false; la.erros = la.erros.concat(sa.erros); return la; }
oa = ra.cota;
sa.pecas.forEach(function (ta, ua) { var va = m(j, ta.chapa); na.push(aa(ta, ta.material, va ? va.cor : "", ua, oa)); });
la.marcenaria = { modulo: ra, pecas: sa.pecas.length, ferragens: sa.ferragens, avisos: sa.avisos };
}
la.solidos = na;
la.caixa = ba(na);
return la;
}
function aa(ia, ja, ka, la, ma) {
var na = ia.fita ? { funcao: ia.funcao, ifc: null, medidas: ia.comprimento + " × " + ia.largura + " × " + ia.espessura + " mm", veio: !!ia.veio,
fitas: ["C1", "C2", "L1", "L2"].filter(function (qa) { return ia.fita[qa]; }).join(" ") || "sem fita" }
: { funcao: ia.funcao, ifc: ia.ifc || null, secao: ia.b + " × " + ia.h + " mm", medidas: ia.comprimento + " mm", corte1: ia.corte1 && ia.corte1.descricao, corte2: ia.corte2 && ia.corte2.descricao, especie: ia.especie };
var oa = { id: "pc" + (la + 1), nome: ia.nome, material: ja, cor: ka || "", rot: 0, peca: na };
if (ia.box) {
var pa = ia.box;
oa.forma = "caixa"; oa.x = (pa.x0 + pa.x1) / 2000; oa.y = (pa.y0 + ma) / 1000; oa.z = (pa.z0 + pa.z1) / 2000;
oa.dx = (pa.x1 - pa.x0) / 1000; oa.dy = (pa.y1 - pa.y0) / 1000; oa.dz = (pa.z1 - pa.z0) / 1000;
} else if (ia.poly) {
oa.forma = "extrusao"; oa.plano = "frente"; oa.x = 0; oa.y = ma / 1000; oa.z = ia.poly.z0 / 1000; oa.altura = (ia.poly.z1 - ia.poly.z0) / 1000;
oa.contorno = ia.poly.pts.map(function (qa) { return [qa[0] / 1000, qa[1] / 1000]; });
}
return oa;
}
function ba(ia) {
var ja = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity };
ia.forEach(function (ka) {
if (ka.forma === "caixa") { ja.x0 = Math.min(ja.x0, ka.x - ka.dx / 2); ja.x1 = Math.max(ja.x1, ka.x + ka.dx / 2); ja.y0 = Math.min(ja.y0, ka.y); ja.y1 = Math.max(ja.y1, ka.y + ka.dy); ja.z0 = Math.min(ja.z0, ka.z - ka.dz / 2); ja.z1 = Math.max(ja.z1, ka.z + ka.dz / 2); }
else b(ka.contorno).forEach(function (la) { ja.x0 = Math.min(ja.x0, la[0]); ja.x1 = Math.max(ja.x1, la[0]); ja.y0 = Math.min(ja.y0, ka.y + la[1]); ja.y1 = Math.max(ja.y1, ka.y + la[1]); ja.z0 = Math.min(ja.z0, ka.z); ja.z1 = Math.max(ja.z1, ka.z + ka.altura); });
});
return ja.x0 === Infinity ? null : ja;
}
function ca(ia) {
if (!ia || !ia.marcenaria) return null;
if (ia.marcenaria.modulo) return g(ia.marcenaria.modulo);
return { serradas: ia.marcenaria.serradas, ferragens: ia.marcenaria.ferragens, tipo: ia.marcenaria.carpintaria, nome: Z[ia.marcenaria.carpintaria], ambiente: ia.marcenaria.ambiente };
}
function da(ia, ja, ka) {
var la = ia && ia.valores; if (!la) return null;
if (ja !== "ra-madeira-viga" && ja !== "ra-madeira-pilar") return null;
var ma = /pinus/i.test(c(la.Especie || ka)) ? "pinus" : "tatajuba";
return K({ nome: ja === "ra-madeira-pilar" ? "Pilar" : "Peça serrada", funcao: ja === "ra-madeira-pilar" ? "pilar" : "viga", b: Math.round(d(la.Base, 0) * 1000), h: Math.round(d(la.Altura, 0) * 1000),
comprimento: Math.round(d(la.Comprimento, 0) * 1000), especie: ma, ifc: ja === "ra-madeira-pilar" ? "COLUMN" : "BEAM" });
}
function ea(ia, ja, ka) {
var la = [], ma = [], na = [];
b(ia).forEach(function (pa) {
var qa = null; try { qa = ja(pa.famId, pa.tipoId, pa.inst); } catch (ta) { qa = null; }
if (!qa) return;
var ra = ca(qa);
if (ra) { ra.idModelo = pa.id; la.push(ra); na.push(pa.id); return; }
var sa = da(qa, pa.famId); if (sa) { sa.idModelo = pa.id; ma.push(sa); }
});
if (ma.length) la.push({ serradas: ma, nome: "Peças de madeira do modelo", tipo: "serradas" });
var oa = C(la, ka);
oa.idsModelo = na;
return oa;
}
function fa() {
try {
var ia = a.BimPrevia;
if (!ia || !ia.modelador || !ia.modelador()) return false;
if (typeof ia.disciplina === "function") return !!ia.disciplina("marcenaria");
return true;
} catch (ja) { return false; }
}
var ga = {
lista: function (ia) { return ia || fa() ? g(W) : []; },
obter: function (ia, ja) { if (!ja && !fa()) return null; for (var ka = 0; ka < W.length; ka++) if (W[ka].id === ia) return g(W[ka]); return null; },
ehMarcenaria: function (ia) { return /^ra-(marc|carp)-/.test(c(ia)); }
};
var ha = {
CATALOGO_PADRAO: i, TIPOS_MODULO: o, PRESETS: q, ESPECIES: G, PADRAO_CARP: L, FERRAGENS: z, AVISO_NBR: H,
catalogo: function () { return j; },
definirCatalogo: function (ia) {
var ja = k(g(i), ia || {}), ka = l(ja);
if (!ka.ok) return ka;
j = ja; return { ok: true, erros: [] };
},
restaurarCatalogo: function () { j = g(i); return j; },
validarCatalogo: l, chapaDe: m, fitaDe: n,
modulo: r, explodir: y, projeto: C, otimizar: D, metrosFita: F,
posicoesLigacao: v, nDobradicas: x, somarFerragens: B,
carpintaria: M, membro: I, agruparSerradas: N, otimizarBarras: O, serradasDeFamilia: da,
moduloDeValores: S, completar: $, deInstancia: ca, disciplinaLigada: fa, doModelo: ea, NOMES_CARP: Z, instDeModulo: T, PARAMS_CARP: Y
};
a.Marcenaria = ha;
a.FamiliasMarcenaria = ga;
if (typeof module !== "undefined" && module.exports) { module.exports = ha; module.exports.FamiliasMarcenaria = ga; }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
