/*RA:2558cc12df1bed527c8cebf399f07a6a:a0038fd256fe5f644dd6ae64a8f890b1*/
(function (a) {
"use strict";
function b(Ga, Ha) {
if (a[Ga]) return a[Ga];
if (typeof require === "function") { try { return require("./" + Ha); } catch (Ia) { return null; } }
return null;
}
function c() { return b("MarmorariaDados", "marmorariadados.js") || { cubas: [], torneiras: [], pedras: [], chapas: [], precosMarmoraria: [], sinapi: {}, acessorios: [] }; }
function d() { return b("Mob", "mobgeo.js"); }
function e() { return b("HidLouca", "hidlouca.js"); }
function f() { return b("Marcenaria", "marcenaria.js"); }
function g(Ga) { return Array.isArray(Ga) ? Ga : []; }
function h(Ga) { return Ga == null ? "" : String(Ga); }
function i(Ga, Ha) { var Ia = typeof Ga === "number" ? Ga : parseFloat(h(Ga).replace(",", ".")); return isFinite(Ia) ? Ia : Ha; }
function j(Ga) { return Math.round(Ga * 10) / 10; }
function k(Ga) { return Math.round(Ga * 100) / 100; }
function l(Ga) { return Math.round(Ga * 10000) / 10000; }
function m(Ga) { return Math.round(Ga * 1000); }
function n(Ga) { Ga = h(Ga).toLowerCase(); return Ga.normalize ? Ga.normalize("NFD").replace(/[̀-ͯ]/g, "") : Ga; }
function o(Ga) { return JSON.parse(JSON.stringify(Ga)); }
var p = Math.PI * 2;
var q = "Deca — Linha de Produtos (AECweb), p.115-116 (sugestão de medidas de instalação de cubas)";
var r = "Tigre — Manual Técnico Instalações Hidráulicas Prediais 2025, p.40 (alturas dos pontos)";
var s = {
aguaAbaixoTampo: 0.22,
entrePontosAgua: 0.20,
metalParedeAcimaTampo: 0.22,
piaParede: 1.10,
esgoto: { sobrepor: 0.46, embutir: 0.35, undermount: 0.35, semi_encaixe: 0.345, apoio: 0.35, esculpida: 0.35 },
esgotoAbaixoFundo: 0.06,
alturaBanho: 0.85, alturaCozinha: 0.90,
afastAguaEsgoto: 0.10,
dnAguaCuba: 20,
dnEsgotoCuba: { cozinha: 50, banheiro: 40 }
};
function t(Ga) {
var Ha = b("HidRota", "./hidrota.js"), Ia = b("HidNormas", "./hidnormas.js"), Ja = Ga === "cozinha" ? "pia_cozinha" : "lavatorio";
var Ka = Ha && Ha.GEO && isFinite(Ha.GEO.afastamento) ? Ha.GEO.afastamento : s.afastAguaEsgoto, La = s.dnAguaCuba, Ma = s.dnEsgotoCuba[Ga === "cozinha" ? "cozinha" : "banheiro"];
try { if (Ia && Ia.valor) { var Na = Number(Ia.valor("af.aparelhos.dn_min", { aparelho: Ja }, "dn_min")), Oa = Number(Ia.valor("es.aparelhos", { aparelho: Ja }, "dn_min")); if (Na > 0) La = Na; if (Oa > 0) Ma = Oa; } } catch (Pa) {}
return Math.max(s.entrePontosAgua, 2 * (Ka + La / 2000 + Ma / 2000));
}
var u = {
recuoMin: 0.05,
margemLateral: 0.05,
folgaFuro: 0.015,
furoValvulaApoio: 0.045,
furoTorneiraPadrao: 0.035,
entreFurosMisturador: 0.20,
kerf: 4, refilo: 20,
juntaRodabanca: 0
};
var v = { id: "", instalacao: "mesa", aguaQuente: false, assumida: true };
var w = ["Reta", "Meia-cana", "Boleado", "Chanfro"];
var x = ["Polido", "Levigado", "Escovado"];
var y = ["Mão-francesa", "Gabinete", "Alvenaria"];
var z = ["Frente", "Frente e laterais", "Frente e esquerda", "Frente e direita"];
var A = ["Fundo", "Fundo e laterais", "Fundo e esquerda", "Fundo e direita", "Nenhum"];
function B(Ga) {
var Ha = { sobrepor: "sobrepor", embutir: "embutir", undermount: "por baixo", semi_encaixe: "semi-encaixe", apoio: "apoio", esculpida: "esculpida na pedra", tanque: "tanque" };
return [Ga.fabricante, Ga.linha, h(Ga.codigo) || ""].filter(Boolean).join(" ") + " — " + Ha[Ga.instalacao] + " " + Math.round(i(Ga.externo.L, 0) / 10) + "×" + Math.round(i(Ga.externo.P, 0) / 10) + " cm" + (Ga.n_cubas > 1 ? " dupla" : "");
}
function C(Ga) {
var Ha = { cromado: "cromado", preto_fosco: "preto fosco", gold: "gold", rose_gold: "rose gold", inox_escovado: "inox escovado" };
return [Ga.fabricante, Ga.linha, h(Ga.codigo)].filter(Boolean).join(" ") + " — " + (Ga.instalacao === "parede" ? "parede" : "mesa") + (Ga.bica ? " bica " + Ga.bica : "") + ", " + (Ha[Ga.acabamento] || Ga.acabamento);
}
var D = null, E = null;
function F() {
if (D) return;
D = {}; E = {};
g(c().cubas).forEach(function (Ga) { D[B(Ga)] = Ga; D[Ga.id] = Ga; });
g(c().torneiras).forEach(function (Ga) { E[C(Ga)] = Ga; E[Ga.id] = Ga; });
}
function G(Ga) { F(); return D[h(Ga)] || null; }
function H(Ga) { F(); return E[h(Ga)] || null; }
var I = [];
function J() { return g(c().pedras).concat(I); }
function K(Ga) {
var Ha = n(Ga), Ia = J();
for (var Ja = 0; Ja < Ia.length; Ja++) if (Ia[Ja].id === Ga || n(Ia[Ja].nome) === Ha) return Ia[Ja];
return null;
}
function L(Ga) {
var Ha = g(Ga).filter(function (Ia) { return Ia && Ia.id && Ia.nome; });
if (JSON.stringify(Ha) === JSON.stringify(I)) return false;
I = JSON.parse(JSON.stringify(Ha)); Aa = null; Ca();
return true;
}
function M(Ga, Ha) { return (Ga.fabricante + Ga.linha + Ga.modelo < Ha.fabricante + Ha.linha + Ha.modelo) ? -1 : 1; }
function N(Ga) {
var Ha = Ga === "cozinha" ? { cozinha: 1, lavanderia: 1 } : { banheiro: 1 };
return g(c().cubas).filter(function (Ia) { return !!Ha[Ia.ambiente]; }).sort(M);
}
function O(Ga) { return g(c().torneiras).filter(function (Ha) { return Ha.ambiente === (Ga === "cozinha" ? "cozinha" : "banheiro"); }).sort(M); }
function P(Ga) {
var Ha = g(Ga.alternativas).filter(function (Ja) { return G(Ja); });
var Ia = g(c().cubas).filter(function (Ja) { return Ja.id !== Ga.id && Ja.ambiente === Ga.ambiente && Ja.instalacao === Ga.instalacao && Ha.indexOf(Ja.id) < 0; })
.sort(function (Ja, Ka) { return Math.abs(Ja.externo.L - Ga.externo.L) + Math.abs(Ja.externo.P - Ga.externo.P) - Math.abs(Ka.externo.L - Ga.externo.L) - Math.abs(Ka.externo.P - Ga.externo.P); });
Ia.forEach(function (Ja) { if (Ha.length < 8) Ha.push(Ja.id); });
if (Ha.length < 5) g(c().cubas).filter(function (Ja) { return Ja.id !== Ga.id && Ja.ambiente === Ga.ambiente && Ha.indexOf(Ja.id) < 0; })
.sort(function (Ja, Ka) { return Math.abs(Ja.externo.L - Ga.externo.L) - Math.abs(Ka.externo.L - Ga.externo.L); }).forEach(function (Ja) { if (Ha.length < 6) Ha.push(Ja.id); });
return Ha;
}
function Q(Ga) {
var Ha = g(Ga.alternativas).filter(function (Ia) { return H(Ia); });
g(c().torneiras).filter(function (Ia) { return Ia.id !== Ga.id && Ia.ambiente === Ga.ambiente && Ia.instalacao === Ga.instalacao && Ha.indexOf(Ia.id) < 0; }).forEach(function (Ia) { if (Ha.length < 8) Ha.push(Ia.id); });
return Ha;
}
function R(Ga) {
if (!Ga) return null;
var Ha = Ga.externo, Ia = Ga.instalacao;
if (Ia === "apoio") return { forma: "redondo", L: u.furoValvulaApoio, P: u.furoValvulaApoio, raio: u.furoValvulaApoio / 2, fonte: "regra", aConferir: true, furoValvula: true,
texto: "furo da válvula da cuba de apoio Ø " + m(u.furoValvulaApoio) + " mm (folga de desenho; confira na ficha da válvula)" };
if (Ga.recorte) {
var Ja = Ga.recorte.forma || Ga.formato, Ka = i(Ga.recorte.L, 0) / 1000, La = i(Ga.recorte.P, 0) / 1000;
return { forma: /oval|elip/.test(n(Ja)) ? "oval" : (/redond|circ/.test(n(Ja)) ? "redondo" : "retangular"), L: Ka, P: La, raio: Math.min(i(Ga.recorte.raio, 0) / 1000, Math.min(Ka, La) / 2),
fonte: Ga.recorteFonte === "loja" ? "loja" : "fabricante", aConferir: false, texto: Ga.recorteTrecho || "gabarito do fabricante" };
}
var Ma = /oval/.test(n(Ga.formato)) ? "oval" : (/redond/.test(n(Ga.formato)) ? "redondo" : "retangular");
if (i(Ga.aba, 0) > 0 && (Ia === "sobrepor" || Ia === "embutir")) {
var Na = i(Ga.aba, 0) / 1000;
return { forma: Ma, L: i(Ha.L, 0) / 1000 - 2 * Na, P: i(Ha.P, 0) / 1000 - 2 * Na, raio: i(Ga.raio, 0) / 1000, fonte: "regra", aConferir: true, texto: "externo − 2 × aba (" + i(Ga.aba, 0) + " mm): sem gabarito do fabricante — a conferir" };
}
if (Ga.bojo && i(Ga.bojo.L, 0) > 0) return { forma: Ma, L: i(Ga.bojo.L, 0) / 1000, P: i(Ga.bojo.P, 0) / 1000, raio: i(Ga.raio, 0) / 1000, fonte: "regra", aConferir: true, texto: "abertura do bojo (sem gabarito do fabricante) — a conferir" };
return { forma: Ma, L: i(Ha.L, 0) / 1000 - 0.03, P: i(Ha.P, 0) / 1000 - 0.03, raio: i(Ga.raio, 0) / 1000, fonte: "regra", aConferir: true, texto: "externo − 15 mm por lado (sem gabarito nem aba na ficha) — a conferir com a cuba na mão" };
}
function S(Ga, Ha) {
var Ia = [], Ja, Ka = Ga.L / 2, La = Ga.P / 2;
if (Ga.forma === "redondo" || Ga.forma === "oval") { Ha = Ha || 32; for (Ja = 0; Ja < Ha; Ja++) { var Ma = p * Ja / Ha; Ia.push([Math.cos(Ma) * Ka, Math.sin(Ma) * La]); } return Ia; }
var Na = Math.min(Math.max(0, Ga.raio || 0), Ka, La), Oa = Na > 0.002 ? 4 : 0;
[[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(function (Pa, Qa) {
var Ra = Pa[0] * (Ka - Na), Sa = Pa[1] * (La - Na);
if (!Oa) { Ia.push([Pa[0] * Ka, Pa[1] * La]); return; }
for (Ja = 0; Ja <= Oa; Ja++) { var Ta = Qa * Math.PI / 2 + (Math.PI / 2) * Ja / Oa; Ia.push([Ra + Math.cos(Ta) * Na, Sa + Math.sin(Ta) * Na]); }
});
return Ia;
}
function T(Ga, Ha) { var Ia = n(Ga); return { fundo: Ha === "rb" ? Ia !== "nenhum" : false, frente: Ha === "saia", esq: /lateral|esquerda/.test(Ia), dir: /lateral|direita/.test(Ia) }; }
function U(Ga, Ha) {
Ha = Ha || {};
var Ia = Ha.ambiente || Ga.Ambiente || "banheiro", Ja = [], Ka = [];
var La = i(Ga.Comprimento, 1.2), Ma = i(Ga.Profundidade, 0.55), Na = i(Ga.Altura, Ia === "cozinha" ? s.alturaCozinha : s.alturaBanho), Oa = i(Ga.Espessura, 0.02);
if (Oa !== 0.02 && Oa !== 0.03) { Ja.push("espessura " + m(Oa) + " mm fora das chapas usuais (20 e 30 mm)"); }
var Pa = K(Ga.Pedra) || g(c().pedras)[0] || { id: "?", nome: h(Ga.Pedra) || "Pedra", tipo: "granito", render: { cor: "#888", slug: "", rug: 0.2 } };
if (!K(Ga.Pedra)) Ja.push("pedra \"" + h(Ga.Pedra) + "\" fora do catálogo — usada " + Pa.nome);
var Qa = x.indexOf(h(Ga.Acabamento_superficie)) >= 0 ? h(Ga.Acabamento_superficie) : "Polido";
var Ra = w.indexOf(h(Ga.Borda)) >= 0 ? h(Ga.Borda) : "Reta";
var Sa = Math.max(0, i(Ga.Saia_altura, 0)), Ta = T(Ga.Saia_lados || "Frente", "saia");
var Ua = Math.max(0, i(Ga.Rodabanca_altura, 0)), Va = T(Ga.Rodabanca_lados || "Fundo", "rb");
if (!(Ua > 0)) Va = { fundo: false, esq: false, dir: false };
var Wa = y.indexOf(h(Ga.Apoio)) >= 0 ? h(Ga.Apoio) : "Mão-francesa";
var Xa = { ambiente: Ia, L: La, P: Ma, H: Na, e: Oa, pedra: Pa, superficie: Qa, borda: Ra, saia: { h: Sa, lados: Ta }, rodabanca: { h: Ua, lados: Va }, apoio: Wa,
cubas: [], furos: [], pecas: [], conectores: [], avisos: Ja, pendencias: Ka, escolhas: [], metais3d: Ga.Metais_3D !== false,
padraoMetais: ea(Ga.Padrao_metais), padraoInformado: Ga.Padrao_metais != null && h(Ga.Padrao_metais) !== "" };
if (Sa > 0 && Sa <= Oa) { Ja.push("saia de " + m(Sa) + " mm não passa da espessura da pedra — sem saia"); Xa.saia.h = Sa = 0; }
var Ya = Va.fundo ? Oa : 0;
var Za = Math.max(0, Math.min(2, Math.round(i(Ga.Cubas, 1))));
var _a = [Ga.Cuba, Ga.Cuba_2], $a = [i(Ga.Posicao_cuba, 0), i(Ga.Posicao_cuba_2, 0)], ab = [Ga.Torneira, Ga.Torneira_2];
for (var bb = 0; bb < Za; bb++) {
var cb = G(_a[bb]) || G(_a[0]);
if (!cb) { Ka.push("cuba " + (bb + 1) + ": modelo \"" + h(_a[bb]) + "\" fora do catálogo"); continue; }
var db = R(cb), eb = { L: i(cb.externo.L, 0) / 1000, P: i(cb.externo.P, 0) / 1000, H: i(cb.externo.H, 150) / 1000 };
var fb = cb.instalacao === "semi_encaixe", gb = cb.instalacao === "apoio";
var hb = !($a[bb] > 0), ib = hb ? (Za === 1 ? La / 2 : La * (bb === 0 ? 0.25 : 0.75)) : $a[bb];
var jb = Math.max(db.L, gb ? eb.L : 0) / 2, kb = jb + u.margemLateral, lb = La - jb - u.margemLateral;
if (lb < kb) { Ka.push("cuba " + (bb + 1) + " (" + m(db.L) + " mm) não cabe na bancada de " + m(La) + " mm"); ib = La / 2; }
else if (ib < kb || ib > lb) { Ja.push("cuba " + (bb + 1) + ": posição ajustada para caber (" + m(ib) + " → " + m(Math.min(lb, Math.max(kb, ib))) + " mm da ponta esquerda)"); ib = Math.min(lb, Math.max(kb, ib)); }
var mb = ab[bb] === "Sem torneira" ? null : (H(ab[bb]) || (bb > 0 ? H(ab[0]) : null));
var nb = mb || v;
if (!mb) Xa.escolhas.push({ campo: bb ? "Torneira_2" : "Torneira", cuba: bb, texto: "Escolha a torneira da cuba " + (bb + 1) + ": o ponto de água foi lançado pela torneira padrão de mesa do ambiente (só água fria, 220 mm abaixo do tampo — Deca p.116); com um misturador ou uma torneira de parede, o ponto muda." });
if (ab[bb] && ab[bb] !== "Sem torneira" && !mb) Ja.push("torneira \"" + h(ab[bb]) + "\" fora do catálogo");
var ob = !!(mb && mb.instalacao === "mesa"), pb = ob ? (i(mb.furo, 0) > 0 ? i(mb.furo, 0) / 1000 : u.furoTorneiraPadrao) : 0;
if (ob && !(i(mb.furo, 0) > 0)) Ja.push("torneira " + C(mb) + ": a ficha não dá o Ø do furo — Ø " + m(u.furoTorneiraPadrao) + " mm a conferir");
var qb = Ma - Ya, rb = ob && !cb.furoNaCuba ? pb + 2 * u.folgaFuro : 0;
var sb = gb ? eb.P : db.P, tb = i(Ga.Recuo_cuba, 0);
if (fb) tb = -Math.max(0, eb.P - db.P);
else if (!(tb > 0)) { tb = Math.max(u.recuoMin, (qb - sb - rb) / 2); }
var ub = qb - tb - sb;
if (!fb && ub < rb - 1e-6) {
var vb = Math.max(u.recuoMin, qb - sb - rb);
if (vb < tb) { Ja.push("cuba " + (bb + 1) + ": recuo frontal reduzido para caber o furo de torneira atrás (" + m(tb) + " → " + m(vb) + " mm)"); tb = vb; ub = qb - tb - sb; }
if (ub < rb - 1e-6) Ka.push("cuba " + (bb + 1) + ": sem espaço para o furo da torneira de mesa atrás da cuba (sobram " + m(Math.max(0, ub)) + " mm) — use torneira de parede ou bancada mais funda");
}
if (!fb && ub < -1e-6) Ka.push("cuba " + (bb + 1) + " mais funda que a bancada (" + m(sb) + " mm em " + m(qb) + " mm úteis)");
var wb = fb ? (db.P / 2) : tb + sb / 2;
var xb = ib - La / 2, yb = Ma - wb;
var zb = { i: bb, suf: bb ? "_" + (bb + 1) : "", cat: cb, rotulo: B(cb), instalacao: cb.instalacao, rec: db, ext: eb, xL: ib, zFrente: wb, xc: xb, zc: yb, recuo: tb, torneira: mb, furosTorneira: [] };
if (db.aConferir) Ja.push("cuba " + (bb + 1) + " " + zb.rotulo + ": recorte por " + db.texto);
if (ob && !cb.furoNaCuba) {
var Ab = yb - (gb ? eb.P : db.P) / 2, Bb = (Ya + Ab) / 2;
var Cb = Math.max(1, Math.round(i(mb.nFuros, 1))), Db = Cb >= 3 ? [-u.entreFurosMisturador, 0, u.entreFurosMisturador] : (Cb === 2 ? [-u.entreFurosMisturador / 2, u.entreFurosMisturador / 2] : [0]);
Db.forEach(function (Rb) { zb.furosTorneira.push({ x: xb + Rb, z: Bb, d: pb }); Xa.furos.push({ tipo: "torneira", cuba: bb, x: xb + Rb, z: Bb, d: pb, xL: ib + Rb, zFrente: Ma - Bb }); });
}
if (gb) Xa.furos.push({ tipo: "valvula", cuba: bb, x: xb, z: yb, d: db.L, xL: ib, zFrente: wb });
var Eb = /inox|aço|aco/.test(n(cb.material)) || Ia === "cozinha";
var Fb = cb.instalacao === "tanque" || (Eb && !/lou[cç]a|cer[aâ]m|porcel/.test(n(cb.material))) ? eb.H + s.esgotoAbaixoFundo + (cb.instalacao === "undermount" ? Oa : 0) : (s.esgoto[cb.instalacao] || s.esgoto.embutir);
if (gb) Fb = Math.min(Fb, s.esgoto.apoio);
zb.Ea = Fb; zb.inox = Eb;
var Gb, Hb;
if (nb.instalacao === "parede") {
var Ib = nb.pontoParede || {}, Jb = i(Ib.altura_sugerida_mm, 0) / 1000;
if (Jb > 0) { Gb = Jb > 0.6 ? Jb : Na + Jb; Hb = "ficha da torneira"; }
else if (Ia === "cozinha") { Gb = s.piaParede; Hb = r + " (PIA 110 cm)"; }
else { Gb = Na + s.metalParedeAcimaTampo; Hb = q + " (metais de parede 170 a 220 mm acima do tampo; adotado 220)"; }
} else { Gb = Na - s.aguaAbaixoTampo; Hb = q + " (220 mm abaixo da face do tampo)"; }
var Kb = nb.pontoParede && i(nb.pontoParede.entre_eixos_mm, 0) > 0 ? i(nb.pontoParede.entre_eixos_mm, 0) / 1000 : (nb.instalacao !== "parede" ? t(Ia) : s.entrePontosAgua);
zb.yAgua = Gb; zb.fonteAgua = Hb; zb.torneiraAssumida = !mb;
Xa.conectores.push({ id: "esgoto" + zb.suf, nome: "Esgoto (saída do sifão, cuba " + (bb + 1) + ")", sistema: "esgoto", dn: 0, x: l(xb), y: l(Na - Fb), z: 0 });
if (nb) {
var Lb = nb.aguaQuente !== false;
var Mb = mb ? { vazao_L_min: mb.vazao, pressaoMin_kPa: mb.pressaoMin, pressaoMax_kPa: mb.pressaoMax, torneira: C(mb) } : { torneira: "padrão de mesa (a escolher)", torneiraAssumida: true };
Xa.conectores.push(Object.assign({ id: "af" + zb.suf, nome: "Água fria (cuba " + (bb + 1) + ")", sistema: "agua_fria", dn: 0, x: l(xb + (Lb || !mb ? Kb / 2 : 0)), y: l(Gb), z: 0 }, Mb));
if (Lb) Xa.conectores.push(Object.assign({ id: "aq" + zb.suf, nome: "Água quente (cuba " + (bb + 1) + ")", sistema: "agua_quente", dn: 0, x: l(xb - Kb / 2), y: l(Gb), z: 0 }, Mb));
}
Xa.cubas.push(zb);
}
if (Xa.cubas.length === 2) {
var Nb = Xa.cubas[0], Ob = Xa.cubas[1], Pb = Math.max(Nb.rec.L, Nb.instalacao === "apoio" ? Nb.ext.L : 0) / 2, Qb = Math.max(Ob.rec.L, Ob.instalacao === "apoio" ? Ob.ext.L : 0) / 2;
if (Math.abs(Ob.xL - Nb.xL) < Pb + Qb + u.margemLateral) Ka.push("as duas cubas se sobrepõem (eixos a " + m(Math.abs(Ob.xL - Nb.xL)) + " mm) — afaste as posições ou aumente o comprimento");
}
V(Xa);
return Xa;
}
function V(Ga) {
var Ha = Ga.L, Ia = Ga.P, Ja = Ga.e, Ka = Ga.saia, La = Ga.rodabanca, Ma = [];
function Na(Qa, Ra, Sa, Ta, Ua) { var Va = { codigo: Qa, nome: Ra, comprimento: m(Sa), largura: m(Ta), espessura: m(Ja), area: l(Sa * Ta) }; Object.keys(Ua || {}).forEach(function (Wa) { Va[Wa] = Ua[Wa]; }); Ma.push(Va); return Va; }
var Oa = Ga.cubas.filter(function (Qa) { return Qa.instalacao !== "apoio"; }).length, Pa = Ga.furos.length;
Na("P1", "Tampo", Ha, Ia, { recortes: Oa, furos: Pa });
if (Ka.h > 0) {
Na("P2", "Saia frontal", Ha, Ka.h, { meiaEsquadria: Ha });
if (Ka.lados.esq) Na("P3", "Saia lateral esquerda", Ia, Ka.h, { meiaEsquadria: Ia });
if (Ka.lados.dir) Na("P4", "Saia lateral direita", Ia, Ka.h, { meiaEsquadria: Ia });
}
if (La.h > 0 && La.lados.fundo) Na("P5", "Rodabanca de fundo", Ha, La.h);
if (La.h > 0 && La.lados.esq) Na("P6", "Rodabanca lateral esquerda", Ia - (La.lados.fundo ? Ja : 0), La.h);
if (La.h > 0 && La.lados.dir) Na("P7", "Rodabanca lateral direita", Ia - (La.lados.fundo ? Ja : 0), La.h);
Ga.cubas.forEach(function (Qa) { if (Qa.instalacao === "esculpida") { var Ra = Qa.ext; Na("E" + (Qa.i + 1), "Cuba esculpida " + (Qa.i + 1) + " (fundo e paredes)", Ra.L + 2 * Ra.H, Ra.P + 2 * Ra.H, { esculpida: true }); } });
Ga.pecas = Ma;
return Ma;
}
function W(Ga) {
var Ha = Ga.L, Ia = Ga.P, Ja = Ga.rodabanca, Ka = Ga.saia, La = { m2: 0, m2Tampo: 0, m2Saia: 0, m2Rodabanca: 0, m2Esculpida: 0, mlBorda: 0, borda: Ga.borda, mlPolimentoReto: 0, mlMeiaEsquadria: 0,
mlPolidoRecorte: 0, unRecorte: 0, unRecorteUndermount: 0, unFuro: 0, unEsculpida: 0, maosFrancesas: 0 };
Ga.pecas.forEach(function (Ma) {
La.m2 += Ma.area;
if (Ma.codigo === "P1") La.m2Tampo += Ma.area; else if (/^P[234]$/.test(Ma.codigo)) La.m2Saia += Ma.area; else if (/^P[567]$/.test(Ma.codigo)) La.m2Rodabanca += Ma.area; else if (Ma.esculpida) La.m2Esculpida += Ma.area;
La.mlMeiaEsquadria += i(Ma.meiaEsquadria, 0);
});
La.mlBorda = Ha + (Ja.lados.esq ? 0 : Ia) + (Ja.lados.dir ? 0 : Ia);
if (Ja.h > 0) { if (Ja.lados.fundo) La.mlPolimentoReto += Ha + 2 * Ja.h; if (Ja.lados.esq) La.mlPolimentoReto += Ia + Ja.h; if (Ja.lados.dir) La.mlPolimentoReto += Ia + Ja.h; }
if (Ka.h > 0) La.mlPolimentoReto += 2 * Ka.h;
Ga.cubas.forEach(function (Ma) {
if (Ma.instalacao === "apoio") { La.unFuro++; return; }
if (Ma.instalacao === "undermount" || Ma.instalacao === "esculpida") { La.unRecorteUndermount++; La.mlPolidoRecorte += X(Ma.rec); }
else La.unRecorte++;
if (Ma.instalacao === "esculpida") La.unEsculpida++;
});
La.unFuro += Ga.furos.filter(function (Ma) { return Ma.tipo === "torneira"; }).length;
if (Ga.apoio === "Mão-francesa") La.maosFrancesas = Y(Ha);
["m2", "m2Tampo", "m2Saia", "m2Rodabanca", "m2Esculpida"].forEach(function (Ma) { La[Ma] = l(La[Ma]); });
["mlBorda", "mlPolimentoReto", "mlMeiaEsquadria", "mlPolidoRecorte"].forEach(function (Ma) { La[Ma] = k(La[Ma]); });
return La;
}
function X(Ga) { var Ha = S(Ga, 48), Ia = 0; for (var Ja = 0; Ja < Ha.length; Ja++) { var Ka = Ha[Ja], La = Ha[(Ja + 1) % Ha.length]; Ia += Math.sqrt((La[0] - Ka[0]) * (La[0] - Ka[0]) + (La[1] - Ka[1]) * (La[1] - Ka[1])); } return Ia; }
function Y(Ga) { return Math.max(2, Math.ceil(Ga / 0.75 - 1e-9)); }
function Z(Ga) { return (c().sinapi || {})[Ga] || null; }
function _(Ga) {
var Ha = c().sinapi || {}, Ia = Object.keys(Ha);
for (var Ja = 0; Ja < Ia.length; Ja++) { var Ka = g(Ha[Ia[Ja]].insumos); for (var La = 0; La < Ka.length; La++) if (Ka[La].codigo === Ga) return { codigo: Ga, descricao: Ka[La].descricao, unidade: Ka[La].unidade, custo: Ka[La].custo }; }
return null;
}
function $(Ga) {
var Ha = g(c().precosMarmoraria).filter(function (Ia) { return Ga.test(n(Ia.item)) && i(Ia.valor, 0) > 0; }).sort(function (Ia, Ja) { return i(Ja.valor, 0) - i(Ia.valor, 0); });
return Ha[0] || null;
}
var aa = /cinza|corumba|castelo|andorinha|quartz(?!o)/;
function ba(Ga) {
var Ha = [], Ia;
if (Ga.tipo === "granito" && (Ia = Z("11795"))) Ha.push({ valor: Ia.custo, fonte: "SINAPI " + Ia.codigo + " (" + c().sinapiUf + " " + c().sinapiMes + ")", codigo: Ia.codigo });
if (Ga.tipo === "marmore" && (Ia = Z("11692"))) Ha.push({ valor: Ia.custo, fonte: "SINAPI " + Ia.codigo + " (" + c().sinapiUf + " " + c().sinapiMes + ")", codigo: Ia.codigo });
var Ja = Ga.preco && i(Ga.preco.valor, 0) > 0;
if (Ja) Ha.push({ valor: i(Ga.preco.valor, 0), fonte: (Ga.preco.loja || "preço público") + " " + h(Ga.preco.data) + " " + h(Ga.preco.url), codigo: "" });
var Ka = (Ga.tipo === "granito" && aa.test(n(Ga.nome))) || (Ga.tipo === "marmore" && /branco (comum|extra|moura)|marmore branco/.test(n(Ga.nome)));
if (!Ja && !Ka) {
Ha.forEach(function (Na) { Na.provisorio = true; });
g(c().pedras).forEach(function (Na) { if (Na.tipo === Ga.tipo && Na.preco && i(Na.preco.valor, 0) > 0) Ha.push({ valor: i(Na.preco.valor, 0), fonte: "maior preço conhecido da classe (" + Na.nome + ")", codigo: "", provisorio: true }); });
var La = Ga.tipo === "quartzo" ? /quartzo/ : (Ga.tipo === "marmore" ? /marmore importado/ : null), Ma = La ? $(La) : null;
if (Ma) Ha.push({ valor: i(Ma.valor, 0), fonte: "referência pública da classe: " + Ma.item + " (" + h(Ma.data) + ")", codigo: "", provisorio: true });
}
if (!Ha.length) {
g(c().pedras).forEach(function (Na) { if (Na.tipo === Ga.tipo && Na.preco && i(Na.preco.valor, 0) > 0) Ha.push({ valor: i(Na.preco.valor, 0), fonte: "maior preço conhecido da classe (" + Na.nome + ")", codigo: "", provisorio: true }); });
if (!Ha.length && (Ia = Z("11795"))) Ha.push({ valor: Ia.custo, fonte: "SINAPI 11795 (sem preço próprio da pedra — provisório)", codigo: "11795", provisorio: true });
}
return Ha.sort(function (Na, Oa) { return Oa.valor - Na.valor; })[0] || null;
}
var ca = { economico: "Econômico", medio: "Médio", alto: "Alto" };
var da = ["Econômico", "Médio", "Alto"];
function ea(Ga) { var Ha = n(Ga); return /^eco|popular|baixo/.test(Ha) ? "economico" : (/^alto|luxo|premium/.test(Ha) ? "alto" : "medio"); }
var fa = { banheiro: { economico: ["86906"], medio: ["86915"], alto: [] }, cozinha: { economico: ["86909"], medio: [], alto: [] } };
function ga(Ga, Ha) {
Ga = Ga === "cozinha" ? "cozinha" : "banheiro"; Ha = ca[Ha] ? Ha : "medio";
var Ia = ha(Ga === "cozinha" ? "86909" : "100853"), Ja = [];
g(fa[Ga][Ha]).forEach(function (Na) { var Oa = Z(Na); if (Oa && i(Oa.custo, 0) > 0) Ja.push({ valor: k(Oa.custo), codigo: Oa.codigo, fonte: "SINAPI", criterio: "SINAPI " + Oa.codigo + " — " + Oa.descricao }); });
if (Ha !== "economico") {
var Ka = g(c().torneiras).filter(function (Na) { return Na.preco && i(Na.preco.valor, 0) > 0 && Na.ambiente === Ga && Na.instalacao === "mesa"; }).sort(function (Na, Oa) { return Na.preco.valor - Oa.preco.valor; });
var La = Ha === "medio" ? Ka.slice(0, Math.floor((Ka.length - 1) / 2) + 1) : Ka;
La.forEach(function (Na) { Ja.push({ valor: k(Na.preco.valor + Ia), codigo: h(Na.codigo), fonte: Na.fabricante + " (" + (Na.preco.loja || "preço público") + " " + h(Na.preco.data) + ")", criterio: C(Na) + " " + k(Na.preco.valor) + " + instalação " + k(Ia) + " (MO da SINAPI); " + h(Na.preco.url), t: Na }); });
}
if (!Ja.length) { var Ma = Z(Ga === "cozinha" ? "86909" : "100853"); if (Ma) Ja.push({ valor: k(Ma.custo), codigo: Ma.codigo, fonte: "SINAPI", criterio: "SINAPI " + Ma.codigo + " (sem faixa do padrão)" }); }
Ja.sort(function (Na, Oa) { return Oa.valor - Na.valor; });
return Ja[0] || null;
}
function ha(Ga) { var Ha = Z(Ga); return Ha && Ha.custoMO != null ? Ha.custoMO : 0; }
function ia(Ga) {
var Ha = W(Ga), Ia = [], Ja = [], Ka = Ga.pedra;
function La(fb) { fb.total = k(i(fb.quantidade, 0) * i(fb.unitario, 0)); Ia.push(fb); return fb; }
var Ma = { "0.5": "86895", "1.5": "86889", "2": "106780", "3": "106781" }, Na = String(Math.round(Ga.L * 100) / 100), Oa = Ma[Na];
var Pa = Ga.rodabanca.h > 0 && (Ga.rodabanca.lados.fundo || Ga.rodabanca.lados.esq || Ga.rodabanca.lados.dir);
var Qa = !(Ga.saia.h > 0) && !Pa && !Ga.cubas.some(function (fb) { return fb.instalacao === "esculpida"; });
if (Ka.tipo === "granito" && aa.test(n(Ka.nome)) && Math.abs(Ga.P - 0.6) < 0.005 && Oa && Z(Oa) && Qa && Ga.apoio === "Mão-francesa") {
var Ra = Z(Oa);
La({ grupo: "Bancada", codigo: Ra.codigo, fonte: "SINAPI", descricao: Ra.descricao, unidade: "un", quantidade: 1, unitario: Ra.custo, obs: "composição SINAPI sem cuba, válvula, sifão e abertura (entram à parte)" });
} else {
var Sa = ba(Ka), Ta = Z("86889"), Ua = 0.9;
var Va = function (fb) { var gb = Ta ? g(Ta.insumos).filter(function (hb) { return hb.codigo === fb; })[0] : null; return gb ? gb.coeficiente / Ua : 0; };
var Wa = function (fb) { var gb = Ta ? g(Ta.insumos).filter(function (hb) { return hb.codigo === fb; })[0] : null; return gb ? gb.custo : 0; };
var Xa = Va("11795") || 1.1167;
var Ya = Va("88274") * Wa("88274") + Va("88316") * Wa("88316"), Za = Xa * (Sa ? Sa.valor : 0) + Va("37329") * Wa("37329") + Va("7568") * Wa("7568") + Va("4823") * Wa("4823");
var _a = k(Ya + Za);
La({ grupo: "Bancada", codigo: "PROP-MOB-9020", fonte: "PRÓPRIA (coeficientes da SINAPI 86889 por m²)", descricao: "BANCADA/SAIA/RODABANCA EM " + Ka.nome.toUpperCase() + " " + Ga.superficie.toUpperCase() + ", E = " + m(Ga.e) / 10 + " CM - FORNECIMENTO E INSTALAÇÃO (por m² de peça)",
unidade: "m²", quantidade: l(Ha.m2), unitario: _a, composicao: { chapa: { coef: l(Xa), preco: Sa ? Sa.valor : 0, fonte: Sa ? Sa.fonte : "" }, mo: k(Ya), mat: k(Za) }, provisorio: !!(Sa && Sa.provisorio), obs: Sa && Sa.provisorio ? "PREÇO PROVISÓRIO da pedra: " + Sa.fonte + " (o maior conhecido; confirmar com a marmoraria)" : "" });
if (Sa && Sa.provisorio) Ja.push("Pedra " + Ka.nome + ": sem preço público lido — adotado " + Sa.fonte + " (o maior da classe). Cotar com a marmoraria.");
if (Ga.superficie !== "Polido") Ja.push("Acabamento " + Ga.superficie + " da " + Ka.nome + ": preço do m² igual ao polido (nenhuma fonte separa) — confirmar com a marmoraria.");
}
if (Ga.apoio === "Mão-francesa" && !(Ia[0] && Ia[0].fonte === "SINAPI")) {
var $a = _(Ga.P > 0.5 ? "37591" : "37590");
if ($a) La({ grupo: "Bancada", codigo: $a.codigo, fonte: "SINAPI (insumo)", descricao: $a.descricao, unidade: "un", quantidade: Ha.maosFrancesas, unitario: $a.custo, obs: "uma a cada 0,75 m, mínimo 2 (contagem das composições 86895/86889/106780/106781)" });
}
function ab(fb, gb, hb, ib) {
if (!(hb > 0)) return;
var jb = Z(fb), kb = $(gb), lb = kb && (!jb || i(kb.valor, 0) > jb.custo);
if (!jb && !kb) { Ja.push(ib + ": sem preço"); return; }
La({ grupo: "Marmoraria", codigo: lb ? (fb === "45333" ? "PROP-9326" : "PROP-9327") : jb.codigo, fonte: lb ? "PRÓPRIA (preço público " + h(kb.data) + "; SINAPI " + fb + " = " + (jb ? k(jb.custo) : "-") + ")" : "SINAPI (insumo)",
descricao: jb ? jb.descricao : ib.toUpperCase(), unidade: "un", quantidade: hb, unitario: lb ? i(kb.valor, 0) : jb.custo, obs: lb ? h(kb.url) : "" });
}
ab("45333", /recorte de cuba/, Ha.unRecorte + Ha.unRecorteUndermount, "Recorte de cuba");
ab("45334", /^furo/, Ha.unFuro, "Furo de torneira/válvula");
function bb(fb, gb, hb, ib) {
if (!(gb > 0)) return;
var jb = $(hb) || $(/acabamento|borda|polimento/);
if (!jb) { Ja.push(fb + ": sem preço público lido — item sem valor até cotar"); return; }
var kb = !hb.test(n(jb.item));
La({ grupo: "Marmoraria", codigo: ib, fonte: "PRÓPRIA (preço público " + h(jb.data) + ")", descricao: fb.toUpperCase(), unidade: "m", quantidade: gb, unitario: i(jb.valor, 0), provisorio: kb, obs: kb ? "PREÇO PROVISÓRIO: sem preço próprio; adotado o de \"" + jb.item + "\" (o maior lido)" : h(jb.url) });
if (kb) Ja.push(fb + ": sem preço próprio — adotado o de \"" + jb.item + "\".");
}
var cb = { "Reta": /reto|reta|polimento/, "Meia-cana": /meia.?cana/, "Boleado": /bolead/, "Chanfro": /chanfr/ }[Ga.borda];
bb("Acabamento de borda " + Ga.borda.toLowerCase(), Ha.mlBorda, cb, "PROP-9321");
bb("Polimento reto de topo (rodabanca e pontas)", Ha.mlPolimentoReto, /reto|reta|polimento/, "PROP-9322");
bb("Colagem em meia-esquadria (saia)", Ha.mlMeiaEsquadria, /esquadria|saia dupla|espessado/, "PROP-9323");
bb("Polimento da borda do recorte (cuba por baixo/esculpida)", Ha.mlPolidoRecorte, /undermount|recorte polido|por baixo|polimento/, "PROP-9324");
if (Ha.unEsculpida > 0) { var db = $(/esculpid/); if (db) La({ grupo: "Marmoraria", codigo: "PROP-9325", fonte: "PRÓPRIA (preço público " + h(db.data) + ")", descricao: "CUBA ESCULPIDA NA PEDRA (MÃO DE OBRA)", unidade: h(db.unidade) || "un", quantidade: Ha.unEsculpida, unitario: i(db.valor, 0), obs: h(db.url) }); else Ja.push("Cuba esculpida: sem preço público de mão de obra lido."); }
Ga.cubas.forEach(function (fb) {
var gb = fb.cat, hb = false;
if (gb.instalacao !== "esculpida") {
var ib = ha(/lou[cç]a|cer[aâ]m|porcel/.test(n(gb.material)) ? "86901" : (gb.externo.L >= 500 ? "100852" : "86900"));
if (gb.preco) La({ grupo: "Louças e metais", codigo: h(gb.codigo), fonte: gb.fabricante + " (" + (gb.preco.loja || "preço público") + " " + h(gb.preco.data) + ")", descricao: "CUBA " + fb.rotulo.toUpperCase(), unidade: "un", quantidade: 1, unitario: k(gb.preco.valor + ib), obs: "preço " + k(gb.preco.valor) + " + instalação " + k(ib) + " (MO da SINAPI " + (/lou/.test(n(gb.material)) ? "86901" : "86900/100852") + "); " + h(gb.preco.url) });
else {
var jb = /inox|aço|aco/.test(n(gb.material)), kb = Z(jb ? (gb.externo.L >= 500 ? "100852" : "86900") : "86901");
var lb = /lou[cç]a|cer[aâ]m|porcel/.test(n(gb.material)), mb = function (Ab) { return Ab.preco && i(Ab.preco.valor, 0) > 0 && Ab.ambiente === gb.ambiente && /lou[cç]a|cer[aâ]m|porcel/.test(n(Ab.material)) === lb; };
var nb = g(c().cubas).filter(function (Ab) { return mb(Ab) && Ab.instalacao === gb.instalacao; }).sort(function (Ab, Bb) { return Bb.preco.valor - Ab.preco.valor; })[0] ||
g(c().cubas).filter(mb).sort(function (Ab, Bb) { return Bb.preco.valor - Ab.preco.valor; })[0];
var ob = nb ? k(nb.preco.valor + ib) : 0;
if (nb && (!kb || ob > kb.custo)) La({ grupo: "Louças e metais", codigo: h(gb.codigo), fonte: "maior preço do catálogo da classe (" + nb.fabricante + " " + h(nb.codigo) + ")", descricao: "CUBA " + fb.rotulo.toUpperCase(), unidade: "un", quantidade: 1, unitario: ob, provisorio: true, obs: "PREÇO PROVISÓRIO: o modelo não tem preço público; adotado o maior da classe " + k(nb.preco.valor) + " + instalação " + k(ib) + " (confirmar com o fornecedor)" });
else if (kb) { La({ grupo: "Louças e metais", codigo: kb.codigo, fonte: "SINAPI", descricao: kb.descricao, unidade: "un", quantidade: 1, unitario: kb.custo, provisorio: true, obs: "PREÇO PROVISÓRIO: cuba sem preço público lido — SINAPI equivalente" + (jb ? " (a cuba SINAPI já inclui a válvula)" : "") }); if (jb) hb = true; }
Ja.push("Cuba " + fb.rotulo + ": sem preço público — adotado o maior entre a SINAPI equivalente e o catálogo da classe. Cotar o modelo.");
}
}
var pb = hb || /v[aá]lvula inclu|acompanha v[aá]lvula|com v[aá]lvula/.test(n(gb.obs + " " + (gb.valvula && gb.valvula.obs)));
var qb = Z(fb.inox ? "86878" : "86877");
var rb = Math.max(1, Math.round(i(gb.n_cubas, 1)));
if (!pb && qb) La({ grupo: "Louças e metais", codigo: qb.codigo, fonte: "SINAPI", descricao: qb.descricao, unidade: "un", quantidade: rb, unitario: qb.custo, obs: rb > 1 ? "cuba dupla: uma válvula por bojo" : "" });
var sb = Z("86883"); if (sb) La({ grupo: "Louças e metais", codigo: sb.codigo, fonte: "SINAPI", descricao: sb.descricao, unidade: "un", quantidade: 1, unitario: sb.custo });
var tb = fb.torneira;
if (tb) {
var ub = ha(tb.ambiente === "cozinha" ? (tb.instalacao === "parede" ? "86910" : "86909") : "100853");
if (tb.preco) La({ grupo: "Louças e metais", codigo: h(tb.codigo), fonte: tb.fabricante + " (" + (tb.preco.loja || "preço público") + " " + h(tb.preco.data) + ")", descricao: "TORNEIRA " + C(tb).toUpperCase(), unidade: "un", quantidade: 1, unitario: k(tb.preco.valor + ub), obs: "preço " + k(tb.preco.valor) + " + instalação " + k(ub) + "; " + h(tb.preco.url) });
else {
var vb = g(c().torneiras).filter(function (Ab) { return Ab.preco && i(Ab.preco.valor, 0) > 0 && Ab.ambiente === tb.ambiente && Ab.instalacao === tb.instalacao; }).sort(function (Ab, Bb) { return Bb.preco.valor - Ab.preco.valor; })[0];
var wb = Z(tb.ambiente === "cozinha" ? (tb.instalacao === "parede" ? "86910" : "86909") : "100853");
if (vb && (!wb || vb.preco.valor + ub > wb.custo)) La({ grupo: "Louças e metais", codigo: h(tb.codigo), fonte: "maior preço do catálogo da classe (" + vb.fabricante + " " + h(vb.codigo) + ")", descricao: "TORNEIRA " + C(tb).toUpperCase(), unidade: "un", quantidade: 1, unitario: k(vb.preco.valor + ub), provisorio: true, obs: "PREÇO PROVISÓRIO: o modelo não tem preço público; adotado o maior da classe (confirmar com o fornecedor)" });
else if (wb) La({ grupo: "Louças e metais", codigo: wb.codigo, fonte: "SINAPI", descricao: wb.descricao, unidade: "un", quantidade: 1, unitario: wb.custo, provisorio: true, obs: "PREÇO PROVISÓRIO: torneira sem preço público lido — SINAPI equivalente" });
Ja.push("Torneira " + C(tb) + ": sem preço público lido — adotado o maior da classe/SINAPI.");
}
var xb = Z("86887"); if (xb && tb.instalacao === "mesa") La({ grupo: "Louças e metais", codigo: xb.codigo, fonte: "SINAPI", descricao: xb.descricao, unidade: "un", quantidade: tb.aguaQuente !== false ? 2 : 1, unitario: xb.custo });
} else if (fb.torneiraAssumida) {
var yb = ga(Ga.ambiente === "cozinha" ? "cozinha" : "banheiro", Ga.padraoMetais);
if (yb) La({ grupo: "Louças e metais", codigo: yb.codigo, fonte: yb.fonte, descricao: "TORNEIRA DE MESA (A ESCOLHER) — CUBA " + (fb.i + 1) + " — PADRÃO " + ca[Ga.padraoMetais].toUpperCase(), unidade: "un", quantidade: 1, unitario: yb.valor, provisorio: true,
obs: "PREÇO PROVISÓRIO: a torneira não foi escolhida — adotado o maior preço público do padrão " + ca[Ga.padraoMetais].toLowerCase() + " (" + yb.criterio + "); cotar com o fornecedor" + (Ga.padraoInformado ? "" : ". Padrão não informado na bancada: adotado o médio (troque em Propriedades › Padrão dos metais)") });
var zb = Z("86887"); if (zb) La({ grupo: "Louças e metais", codigo: zb.codigo, fonte: "SINAPI", descricao: zb.descricao, unidade: "un", quantidade: 1, unitario: zb.custo, provisorio: true });
Ja.push("Cuba " + (fb.i + 1) + ": torneira não escolhida — o ponto é o da torneira padrão de mesa e o preço é o maior do padrão " + ca[Ga.padraoMetais].toLowerCase() + " (provisório)" + (Ga.padraoInformado ? "" : "; padrão não informado: médio") + ".");
}
});
var eb = 0; Ia.forEach(function (fb) { eb += fb.total; });
return { itens: Ia, total: k(eb), quantitativo: Ha, duvidas: Ja, provisorios: Ia.filter(function (fb) { return fb.provisorio; }).length, fonteSinapi: "SINAPI " + c().sinapiUf + " " + c().sinapiMes + " não desonerada" };
}
function ja(Ga) {
var Ha = W(Ga), Ia = [], Ja = Ga.pedra;
function Ka(Na, Oa, Pa, Qa, Ra, Sa) { if (Ra > 0) Ia.push({ chave: Na, grupo: Oa, descricao: Pa, unidade: Qa, quantidade: Math.round(Ra * 10000) / 10000, ref: Sa || null }); }
Ka("pedra:" + Ja.id + ":" + m(Ga.e), "Pedra", Ja.nome + " " + Ga.superficie.toLowerCase() + ", e = " + m(Ga.e) + " mm (tampo, saia e rodabanca)", "m2", Ha.m2, { pedra: Ja.id, superficie: Ga.superficie });
Ka("borda:" + n(Ga.borda).replace(/[^a-z]+/g, "-"), "Marmoraria", "Acabamento de borda " + Ga.borda.toLowerCase(), "m", Ha.mlBorda);
Ka("polimento:reto", "Marmoraria", "Polimento reto de topo", "m", Ha.mlPolimentoReto);
Ka("polimento:recorte", "Marmoraria", "Polimento da borda do recorte (por baixo / esculpida)", "m", Ha.mlPolidoRecorte);
Ka("meia-esquadria", "Marmoraria", "Colagem em meia-esquadria (saia)", "m", Ha.mlMeiaEsquadria);
Ka("recorte:cuba", "Marmoraria", "Recorte de cuba (sobrepor/embutir/semi-encaixe)", "un", Ha.unRecorte);
Ka("recorte:por-baixo", "Marmoraria", "Recorte de cuba por baixo / esculpida", "un", Ha.unRecorteUndermount);
Ka("furo", "Marmoraria", "Furo (torneira/válvula)", "un", Ha.unFuro);
Ka("cuba-esculpida", "Marmoraria", "Cuba esculpida na pedra (mão de obra)", "un", Ha.unEsculpida);
Ka("mao-francesa", "Bancada", "Mão-francesa", "un", Ha.maosFrancesas);
Ga.cubas.forEach(function (Na) {
if (Na.instalacao !== "esculpida") Ka("cuba:" + Na.cat.id, "Louças e metais", "Cuba " + Na.rotulo, "un", 1, { cuba: Na.cat.id });
Ka("valvula:" + (Na.inox ? "pia" : "lavatorio"), "Louças e metais", "Válvula de escoamento", "un", Math.max(1, Math.round(i(Na.cat.n_cubas, 1))));
Ka("sifao", "Louças e metais", "Sifão", "un", 1);
if (Na.torneira) { Ka("torneira:" + Na.torneira.id, "Louças e metais", "Torneira " + C(Na.torneira), "un", 1, { torneira: Na.torneira.id }); if (Na.torneira.instalacao === "mesa") Ka("flexivel", "Louças e metais", "Engate flexível", "un", Na.torneira.aguaQuente !== false ? 2 : 1); }
});
Ka("instalacao:bancada", "Serviços", "Instalação da bancada", "un", 1);
Ka("frete:bancada", "Serviços", "Frete da bancada", "un", 1);
var La = {}, Ma = [];
Ia.forEach(function (Na) { if (La[Na.chave]) La[Na.chave].quantidade += Na.quantidade; else { La[Na.chave] = Na; Ma.push(Na); } });
return Ma;
}
function ka(Ga, Ha) {
Ha = Ha || {}; var Ia = [], Ja = [], Ka = 0;
function La(Ma) { if (Ha[Ma] != null) return i(Ha[Ma], null); var Na = Object.keys(Ha).filter(function (Oa) { return /\*$/.test(Oa) && Ma.indexOf(Oa.slice(0, -1)) === 0; }).sort(function (Oa, Pa) { return Pa.length - Oa.length; }); return Na.length ? i(Ha[Na[0]], null) : null; }
ja(Ga).forEach(function (Ma) {
var Na = La(Ma.chave); if (Na == null) { Ja.push(Ma.chave); return; }
var Oa = k(Na * Ma.quantidade); Ka += Oa; Ia.push({ chave: Ma.chave, grupo: Ma.grupo, descricao: Ma.descricao, unidade: Ma.unidade, quantidade: Ma.quantidade, unitario: Na, total: Oa, fonte: "tabela do usuário" });
});
return { itens: Ia, total: k(Ka), semPreco: Ja };
}
function la(Ga) {
if (Ga.chapa_mm && i(Ga.chapa_mm.L, 0) > 0) return { comprimento: i(Ga.chapa_mm.L, 0), largura: i(Ga.chapa_mm.P, 0), fonte: Ga.fonte && Ga.fonte.url || "ficha da pedra" };
var Ha = g(c().chapas).filter(function (Ka) { return n(Ka.tipo) === Ga.tipo || (Ga.tipo === "sinterizado" && /sinter|porcel/.test(n(Ka.tipo))); });
var Ia = Ha.filter(function (Ka) { return n(Ka.exemplo).indexOf(n(Ga.nome)) >= 0; })[0];
if (!Ha.length) Ha = g(c().chapas).filter(function (Ka) { return n(Ka.tipo) === "granito"; });
var Ja = Ia || Ha.filter(function (Ka) { return i(Ka.L_mm, 0) > 0; }).sort(function (Ka, La) { return Ka.L_mm * Ka.P_mm - La.L_mm * La.P_mm; })[0];
return Ja ? { comprimento: i(Ja.L_mm, 0), largura: i(Ja.P_mm, 0), fonte: (Ja.fonte && Ja.fonte.url) || "", exemplo: Ja.exemplo || "", generica: !Ia } : null;
}
function ma(Ga) {
var Ha = f(), Ia = {}, Ja = [];
g(Ga).forEach(function (Ka, La) { var Ma = Ka.pedra.id + "|" + m(Ka.e); (Ia[Ma] = Ia[Ma] || { pedra: Ka.pedra, e: Ka.e, pecas: [] }).pecas.push.apply(Ia[Ma].pecas, Ka.pecas.map(function (Na) { var Oa = o(Na); Oa.codigo = (Ka.rotulo || ("B" + (La + 1))) + "-" + Na.codigo; return Oa; })); });
Object.keys(Ia).forEach(function (Ka) {
var La = Ia[Ka], Ma = la(La.pedra);
if (!Ma || !Ha || !Ha.otimizar) { Ja.push({ pedra: La.pedra.nome, ok: false, motivo: Ma ? "otimizador indisponível" : "tamanho de chapa da pedra sem fonte", pecas: La.pecas }); return; }
var Na = La.pedra.tipo === "marmore" || La.pedra.tipo === "quartzo" || La.pedra.tipo === "sinterizado";
var Oa = { chapas: [{ id: "chapa", nome: La.pedra.nome, comprimento: Ma.comprimento, largura: Ma.largura, espessura: m(La.e), veio: Na }], fitas: [], corte: { kerf: u.kerf, refilo: u.refilo, retalhoMin: 100, sobraFita: 0 } };
var Pa = Ha.otimizar(La.pecas.map(function (Ra) { return { codigo: Ra.codigo, nome: Ra.nome, comprimento: Ra.comprimento, largura: Ra.largura, quantidade: 1, chapa: "chapa", veio: Na }; }), Oa, {});
var Qa = Pa.grupos[0] || { chapas: [], nChapas: 0, aproveitamento: 0 };
Ja.push({ pedra: La.pedra.nome, espessura: m(La.e), ok: Pa.ok, chapa: Ma, veio: Na, chapas: Qa.chapas, nChapas: Qa.nChapas, aproveitamento: Qa.aproveitamento, naoCouberam: Pa.naoCouberam, avisos: Pa.avisos, kerf: u.kerf, refilo: u.refilo });
});
return Ja;
}
function na(Ga, Ha, Ia, Ja, Ka, La, Ma, Na) {
var Oa = [], Pa = [];
function Qa(pb, qb, rb) { Oa.push(l(pb), l(qb), l(rb)); return Oa.length / 3 - 1; }
function Ra(pb, qb, rb, sb, tb, ub) {
var vb = pb * 3, wb = qb * 3, xb = rb * 3, yb = Oa[wb] - Oa[vb], zb = Oa[wb + 1] - Oa[vb + 1], Ab = Oa[wb + 2] - Oa[vb + 2], Bb = Oa[xb] - Oa[vb], Cb = Oa[xb + 1] - Oa[vb + 1], Db = Oa[xb + 2] - Oa[vb + 2];
var Eb = zb * Db - Ab * Cb, Fb = Ab * Bb - yb * Db, Gb = yb * Cb - zb * Bb;
if (Eb * Eb + Fb * Fb + Gb * Gb < 1e-18) return;
if (Eb * sb + Fb * tb + Gb * ub >= 0) Pa.push(pb, qb, rb); else Pa.push(pb, rb, qb);
}
function Sa(pb, qb, rb, sb, tb, ub) { var vb = Qa(pb, tb, qb), wb = Qa(rb, tb, qb), xb = Qa(rb, tb, sb), yb = Qa(pb, tb, sb), zb = ub ? 1 : -1; Ra(vb, wb, xb, 0, zb, 0); Ra(vb, xb, yb, 0, zb, 0); }
function Ta(pb, qb, rb, sb, tb, ub) { var vb = Qa(pb, Ka, qb), wb = Qa(rb, Ka, sb), xb = Qa(rb, La, sb), yb = Qa(pb, La, qb); Ra(vb, wb, xb, tb, 0, ub); Ra(vb, xb, yb, tb, 0, ub); }
var Ua = Ma.map(function (pb) {
var qb = pb.pts.map(function (sb) { return sb[0]; }), rb = pb.pts.map(function (sb) { return sb[1]; });
return { h: pb, x0: Math.min.apply(null, qb), x1: Math.max.apply(null, qb), z0: Math.min.apply(null, rb), z1: Math.max.apply(null, rb) };
});
Ua.forEach(function (pb) { var qb = 0.006; pb.x0 = Math.max(Ga, pb.x0 - qb); pb.x1 = Math.min(Ha, pb.x1 + qb); pb.z0 = Math.max(Ia, pb.z0 - qb); pb.z1 = Math.min(Ja, pb.z1 + qb); });
for (var Va = 0; Va < Ua.length; Va++) for (var Wa = Va + 1; Wa < Ua.length; Wa++) {
var Xa = Ua[Va], Ya = Ua[Wa];
if (Xa.x0 < Ya.x1 && Ya.x0 < Xa.x1 && Xa.z0 < Ya.z1 && Ya.z0 < Xa.z1) {
var Za = Math.min(Xa.x1, Ya.x1) - Math.max(Xa.x0, Ya.x0), _a = Math.min(Xa.z1, Ya.z1) - Math.max(Xa.z0, Ya.z0);
if (_a <= Za) { if (Xa.z0 < Ya.z0) { var $a = (Xa.h.zmax + Ya.h.zmin) / 2; Xa.z1 = Math.min(Xa.z1, $a); Ya.z0 = Math.max(Ya.z0, $a); } else { var ab = (Ya.h.zmax + Xa.h.zmin) / 2; Ya.z1 = Math.min(Ya.z1, ab); Xa.z0 = Math.max(Xa.z0, ab); } }
else { if (Xa.x0 < Ya.x0) { var bb = (Xa.h.xmax + Ya.h.xmin) / 2; Xa.x1 = Math.min(Xa.x1, bb); Ya.x0 = Math.max(Ya.x0, bb); } else { var cb = (Ya.h.xmax + Xa.h.xmin) / 2; Ya.x1 = Math.min(Ya.x1, cb); Xa.x0 = Math.max(Xa.x0, cb); } }
}
}
var db = Ua.map(function (pb) { return { x0: pb.x0, x1: pb.x1, z0: pb.z0, z1: pb.z1 }; }).concat(g(Na).map(function (pb) { return { x0: pb.x0, x1: pb.x1, z0: pb.z0, z1: Ja, vazio: true }; }));
var eb = [Ga, Ha], fb = [Ia, Ja];
db.forEach(function (pb) { eb.push(pb.x0, pb.x1); fb.push(pb.z0, pb.z1); });
function gb(pb) { pb.sort(function (rb, sb) { return rb - sb; }); var qb = []; pb.forEach(function (rb) { if (!qb.length || rb - qb[qb.length - 1] > 1e-6) qb.push(rb); }); return qb; }
eb = gb(eb); fb = gb(fb);
for (var hb = 0; hb + 1 < eb.length; hb++) for (var ib = 0; ib + 1 < fb.length; ib++) {
var jb = (eb[hb] + eb[hb + 1]) / 2, kb = (fb[ib] + fb[ib + 1]) / 2;
if (db.some(function (pb) { return jb > pb.x0 && jb < pb.x1 && kb > pb.z0 && kb < pb.z1; })) continue;
Sa(eb[hb], fb[ib], eb[hb + 1], fb[ib + 1], La, true); Sa(eb[hb], fb[ib], eb[hb + 1], fb[ib + 1], Ka, false);
}
Ua.forEach(function (pb) {
var qb = pb.h, rb = qb.c, sb = [];
qb.pts.forEach(function (Db) { sb.push(Math.atan2(Db[1] - rb[1], Db[0] - rb[0])); });
[[pb.x0, pb.z0], [pb.x1, pb.z0], [pb.x1, pb.z1], [pb.x0, pb.z1]].forEach(function (Db) { sb.push(Math.atan2(Db[1] - rb[1], Db[0] - rb[0])); });
sb = gb(sb.map(function (Db) { return Db < 0 ? Db + p : Db; }));
function tb(Db) {
var Eb = Math.cos(Db), Fb = Math.sin(Db), Gb = null;
for (var Hb = 0; Hb < qb.pts.length; Hb++) {
var Ib = qb.pts[Hb], Jb = qb.pts[(Hb + 1) % qb.pts.length], Kb = Jb[0] - Ib[0], Lb = Jb[1] - Ib[1], Mb = Eb * Lb - Fb * Kb;
if (Math.abs(Mb) < 1e-12) continue;
var Nb = ((Ib[0] - rb[0]) * Lb - (Ib[1] - rb[1]) * Kb) / Mb, Ob = ((Ib[0] - rb[0]) * Fb - (Ib[1] - rb[1]) * Eb) / Mb;
if (Nb > 0 && Ob >= -1e-9 && Ob <= 1 + 1e-9 && (Gb == null || Nb < Gb)) Gb = Nb;
}
return [rb[0] + Eb * Gb, rb[1] + Fb * Gb];
}
function ub(Db) {
var Eb = Math.cos(Db), Fb = Math.sin(Db), Gb = Infinity;
if (Eb > 1e-12) Gb = Math.min(Gb, (pb.x1 - rb[0]) / Eb); if (Eb < -1e-12) Gb = Math.min(Gb, (pb.x0 - rb[0]) / Eb);
if (Fb > 1e-12) Gb = Math.min(Gb, (pb.z1 - rb[1]) / Fb); if (Fb < -1e-12) Gb = Math.min(Gb, (pb.z0 - rb[1]) / Fb);
return [rb[0] + Eb * Gb, rb[1] + Fb * Gb];
}
var vb = sb.map(tb), wb = sb.map(ub), xb = sb.length;
[[La, 1], [Ka, -1]].forEach(function (Db) {
for (var Eb = 0; Eb < xb; Eb++) {
var Fb = (Eb + 1) % xb, Gb = Qa(vb[Eb][0], Db[0], vb[Eb][1]), Hb = Qa(wb[Eb][0], Db[0], wb[Eb][1]), Ib = Qa(wb[Fb][0], Db[0], wb[Fb][1]), Jb = Qa(vb[Fb][0], Db[0], vb[Fb][1]);
Ra(Gb, Hb, Ib, 0, Db[1], 0); Ra(Gb, Ib, Jb, 0, Db[1], 0);
}
});
for (var yb = 0; yb < qb.pts.length; yb++) {
var zb = qb.pts[yb], Ab = qb.pts[(yb + 1) % qb.pts.length], Bb = (zb[0] + Ab[0]) / 2 - rb[0], Cb = (zb[1] + Ab[1]) / 2 - rb[1];
Ta(zb[0], zb[1], Ab[0], Ab[1], -Bb, -Cb);
}
});
var lb = g(Na).slice().sort(function (pb, qb) { return pb.x0 - qb.x0; });
Ta(Ga, Ia, Ha, Ia, 0, -1); Ta(Ha, Ia, Ha, Ja, 1, 0); Ta(Ga, Ja, Ga, Ia, -1, 0);
var mb = Ha;
for (var nb = lb.length - 1; nb >= 0; nb--) { var ob = lb[nb]; Ta(mb, Ja, ob.x1, Ja, 0, 1); Ta(ob.x1, Ja, ob.x1, ob.z0, -1, 0); Ta(ob.x1, ob.z0, ob.x0, ob.z0, 0, 1); Ta(ob.x0, ob.z0, ob.x0, Ja, 1, 0); mb = ob.x0; }
Ta(mb, Ja, Ga, Ja, 0, 1);
return { v: Oa, f: Pa };
}
function oa(Ga, Ha, Ia, Ja, Ka) {
var La = e()._f, Ma = La.Malha(), Na = function (Wa, Xa, Ya, Za) { return La.anelRR(Wa, 0, 0, Xa, Ya, Za, Ka); };
var Oa = Ga.L / 2, Pa = Ga.P / 2, Qa = Math.max(0.05, (Ha ? Ha.L : Ga.L - 0.02) / 2 - 0.004), Ra = Math.max(0.05, (Ha ? Ha.P : Ga.P - 0.02) / 2 - 0.004), Sa = Math.min(0.03, Qa * 0.3), Ta = 0.0012, Ua = Ja ? 0.0015 : 0;
var Va = [];
if (Ja) Va.push(Na(Ua, Oa, Pa, 0.01), Na(Ua, Qa + 0.006, Ra + 0.006, Sa + 0.006));
Va.push(Na(0, Qa, Ra, Sa), Na(-Ia * 0.5, Qa - 0.004, Ra - 0.004, Sa), Na(-Ia + 0.02, Qa - 0.008, Ra - 0.008, Sa), Na(-Ia, Qa - 0.03, Ra - 0.03, Math.max(0.005, Sa - 0.02)),
Na(-Ia - Ta, Qa - 0.03, Ra - 0.03, Math.max(0.005, Sa - 0.02)), Na(-Ia + 0.02 - Ta, Qa - 0.008 + Ta, Ra - 0.008 + Ta, Sa), Na(-Ta, Qa + Ta, Ra + Ta, Sa));
if (Ja) Va.push(Na(-Ta, Oa, Pa, 0.01));
La.loft(Ma, Va, { fechado: true });
return Ma;
}
function pa(Ga, Ha, Ia) {
var Ja = e()._f, Ka = Ja.Malha(), La = Ga.L / 2, Ma = Ga.P / 2, Na = 1;
var Oa = function (Xa, Ya, Za, _a, $a) { return Ja.anelRR(Xa, Ya, Za, _a, $a, 0.004, Na); };
Ja.loft(Ka, [Oa(0, 0, 0, La, Ma), Oa(-Ha, 0, 0, La, Ma), Oa(-Ha - Ia, 0, 0, La + Ia, Ma + Ia), Oa(0, 0, 0, La + Ia, Ma + Ia)], { fechado: true });
var Pa = Ja.Malha(), Qa = Ma, Ra = -Ma + 0.04, Sa = -Ha * 0.35, Ta = -Ha * 0.9, Ua = Ia;
var Va = [[-La, Sa, Qa], [La, Sa, Qa], [La, Ta, Ra], [-La, Ta, Ra]];
var Wa = []; Va.forEach(function (Xa) { Wa.push(Xa[0], Xa[1], Xa[2]); }); Va.forEach(function (Xa) { Wa.push(Xa[0], Xa[1] - Ua, Xa[2]); });
Pa.v = Wa; Pa.f = [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7];
return { cuba: Ka, rampa: Pa };
}
function qa(Ga, Ha, Ia, Ja) {
var Ka = e()._f, La = Ka.Malha(), Ma = 14;
var Na = i(Ga && Ga.altura, Ia ? 160 : 0) / 1000 || 0.16, Oa = i(Ga && Ga.alcance, 0) / 1000 || (Ia ? 0.12 : 0.2), Pa = Ha[0], Qa = Ha[1], Ra = Ha[2];
if (Ia) {
var Sa = 0.025, Ta = 0.018, Ua = Math.max(0.06, Na * 0.55);
Ka.torno(La, [[Sa, 0], [Sa, 0.006], [Ta * 1.05, 0.014], [Ta, Ua], [Ta * 0.9, Ua + 0.01], [0, Ua + 0.012]], Ma, { c: [Pa, Qa, Ra] });
var Va = Math.max(Ua, Na - 0.012);
Ka.tubo(La, [[Pa, Qa + Ua * 0.8, Ra], [Pa, Qa + Va, Ra + 0.004], [Pa, Qa + Va, Ra + Oa], [Pa, Qa + Va - 0.04, Ra + Oa]], 0.011, 12, { rc: Math.min(0.05, Oa * 0.35), arco: 4, fim: true });
Ka.tubo(La, [[Pa, Qa + Ua + 0.006, Ra - 0.004], [Pa, Qa + Ua + 0.028, Ra - 0.06]], 0.0055, 8, { rc: 0 });
} else {
Ka.torno(La, [[0.028, 0], [0.028, 0.008], [0.016, 0.012], [0.016, 0.06], [0, 0.062]], Ma, { c: [Pa, Qa, Ra], eixo: [0, 0, 1] });
Ka.tubo(La, [[Pa, Qa, Ra + 0.05], [Pa, Qa, Ra + Oa], [Pa, Qa - 0.05, Ra + Oa]], 0.011, 12, { rc: 0.03, arco: 4, fim: true });
Ka.tubo(La, [[Pa, Qa + 0.02, Ra + 0.04], [Pa, Qa + 0.07, Ra + 0.06]], 0.0055, 8, { rc: 0 });
}
return La;
}
var ra = { cromado: "Metal cromado", preto_fosco: "metal preto", gold: "latão", rose_gold: "Metal rose gold", inox_escovado: "Inox escovado" };
function sa(Ga) { return Ga.pedra.nome + (Ga.superficie !== "Polido" ? " — " + Ga.superficie.toLowerCase() : ""); }
var ta = {};
function ua(Ga) {
var Ha = a.BimAcabVis; if (!Ha || !Ha.registrar) return;
var Ia = sa(Ga); if (ta[Ia]) return; ta[Ia] = 1;
var Ja = Ga.pedra.render || {}, Ka = i(Ja.rug, 0.2) + (Ga.superficie === "Levigado" ? 0.45 : (Ga.superficie === "Escovado" ? 0.35 : 0));
Ha.registrar([{ id: "marm-" + n(Ia).replace(/[^a-z0-9]+/g, "-"), rotulo: Ia, grupo: "pedra", cor: Ja.cor || "#cccccc", slug: Ja.slug || "", rug: Math.min(0.95, Ka), met: 0 },
{ id: "marm-metal-rose-gold", rotulo: "Metal rose gold", grupo: "metal", cor: "#c9907a", slug: "", rug: 0.25, met: 0.9 },
{ id: "marm-inox-escovado", rotulo: "Inox escovado", grupo: "metal", cor: "#c4c8cc", slug: "", rug: 0.38, met: 0.85 }]);
}
function va(Ga, Ha) {
var Ia = Ga.L, Ja = Ga.P, Ka = Ga.H, La = Ga.e, Ma = sa(Ga), Na = -Ia / 2, Oa = Ia / 2;
ua(Ga);
var Pa = [], Qa = [];
Ga.cubas.forEach(function (ib) {
if (ib.instalacao === "apoio") return;
if (ib.instalacao === "semi_encaixe") { Qa.push({ x0: ib.xc - ib.rec.L / 2, x1: ib.xc + ib.rec.L / 2, z0: Ja - ib.rec.P }); return; }
var jb = S(ib.rec).map(function (kb) { return [ib.xc + kb[0], ib.zc + kb[1]]; });
Pa.push(Ra(jb, [ib.xc, ib.zc]));
});
Ga.furos.forEach(function (ib) { var jb = S({ forma: "redondo", L: ib.d, P: ib.d }, 20).map(function (kb) { return [ib.x + kb[0], ib.z + kb[1]]; }); Pa.push(Ra(jb, [ib.x, ib.z])); });
function Ra(ib, jb) { var kb = ib.map(function (mb) { return mb[0]; }), lb = ib.map(function (mb) { return mb[1]; }); return { pts: ib, c: jb, xmin: Math.min.apply(null, kb), xmax: Math.max.apply(null, kb), zmin: Math.min.apply(null, lb), zmax: Math.max.apply(null, lb) }; }
var Sa = na(Na, Oa, 0, Ja, Ka - La, Ka, Pa, Qa);
Ha._add(Ma, Sa.v, Sa.f, {});
var Ta = Ga.saia;
if (Ta.h > 0) {
var Ua = [[Na, Oa]];
Qa.forEach(function (ib) { var jb = []; Ua.forEach(function (kb) { if (ib.x1 <= kb[0] || ib.x0 >= kb[1]) jb.push(kb); else { if (ib.x0 > kb[0]) jb.push([kb[0], ib.x0]); if (ib.x1 < kb[1]) jb.push([ib.x1, kb[1]]); } }); Ua = jb; });
Ua.forEach(function (ib) { if (ib[1] - ib[0] > 0.005) Ha.caixa(Ma, (ib[0] + ib[1]) / 2, Ka - Ta.h, Ja - La / 2, ib[1] - ib[0], Ta.h - La, La); });
if (Ta.lados.esq) Ha.caixa(Ma, Na + La / 2, Ka - Ta.h, Ja / 2, La, Ta.h - La, Ja - 2 * La);
if (Ta.lados.dir) Ha.caixa(Ma, Oa - La / 2, Ka - Ta.h, Ja / 2, La, Ta.h - La, Ja - 2 * La);
}
var Va = Ga.rodabanca;
if (Va.h > 0) {
if (Va.lados.fundo) Ha.caixa(Ma, 0, Ka, La / 2, Ia, Va.h, La);
var Wa = Va.lados.fundo ? La : 0, Xa = Ja - Wa;
if (Va.lados.esq) Ha.caixa(Ma, Na + La / 2, Ka, Wa + Xa / 2, La, Va.h, Xa);
if (Va.lados.dir) Ha.caixa(Ma, Oa - La / 2, Ka, Wa + Xa / 2, La, Va.h, Xa);
}
var Ya = Ka - La - (Ta.h > 0 ? Ta.h - La : 0);
if (Ga.apoio === "Mão-francesa") {
var Za = Y(Ia), _a = Math.min(0.4, Ja * 0.7);
for (var $a = 0; $a < Za; $a++) {
var ab = Na + 0.1 + (Ia - 0.2) * (Za === 1 ? 0.5 : $a / (Za - 1));
Ha.caixa("Branco", ab, Ka - La - 0.004, _a / 2, 0.025, 0.004, _a); Ha.caixa("Branco", ab, Ka - La - _a, 0.002, 0.025, _a, 0.004);
Ha.caixa("Branco", ab, Ka - La - _a * 0.5 - 0.01, _a * 0.5 * 0.7, 0.02, 0.004, _a * 0.95, { rotX: -45 });
}
} else if (Ga.apoio === "Gabinete") {
var bb = Math.max(0.3, Ya - 0.15);
Ha.caixa("laca branca", 0, 0.15, Ja / 2 - 0.02, Ia - 0.02, bb, Ja - 0.06); Ha.caixa("metal preto", 0, 0.15 - 0.008, Ja / 2 - 0.05, Ia - 0.06, 0.008, Ja - 0.12);
var cb = Math.max(1, Math.round(Ia / 0.5)), db = (Ia - 0.02) / cb;
for (var eb = 1; eb < cb; eb++) Ha.caixa("metal preto", -Ia / 2 + 0.01 + db * eb, 0.16, Ja - 0.05 + 0.001, 0.003, bb - 0.02, 0.002);
} else {
[Na + 0.05, Oa - 0.05].forEach(function (ib) { Ha.caixa("Pintura branca", ib, 0, Ja / 2, 0.1, Ya, Ja); });
}
var fb = e(), gb = fb && fb._f, hb = 3;
Ga.cubas.forEach(function (ib) {
var jb = ib.ext, kb = ib.instalacao, lb = !ib.inox, mb;
if (!gb) return;
if (kb === "esculpida") {
var nb = pa(ib.rec, Math.max(0.08, jb.H), La);
Ha._add(Ma, nb.cuba.v, nb.cuba.f, { x: ib.xc, y: Ka, z: ib.zc }); Ha._add(Ma, nb.rampa.v, nb.rampa.f, { x: ib.xc, y: Ka, z: ib.zc });
mb = Ka - Math.max(0.08, jb.H);
} else if (lb) {
var ob = kb === "apoio" ? 0 : 1, pb = fb.gerar("cuba", { W: jb.L, P: jb.P, Hc: jb.H, Ea: Math.max(0.1, ib.Ea), modelo: ob, ret: /retang|quadrad/.test(n(ib.cat.formato)) ? 1 : 0, metais: 0 }, { nivel: 0 });
var qb = kb === "undermount" ? Ka - La - 0.009 : (kb === "apoio" ? Ka : Ka);
if (pb.ok) pb.partes.forEach(function (Hb) { Ha._add(Hb.material === "@" ? "Louça branca" : Hb.material, Hb.v, Hb.f, { x: ib.xc, y: qb, z: ib.zc }); });
mb = kb === "apoio" ? Ka + 0.01 : qb - jb.H + 0.012;
} else {
var rb = kb === "sobrepor" || kb === "embutir" || kb === "tanque";
var sb = oa(jb, kb === "undermount" ? null : ib.rec, jb.H, rb, hb);
Ha._add("Inox", sb.v, sb.f, { x: ib.xc, y: kb === "undermount" ? Ka - La - 0.002 : Ka, z: ib.zc });
mb = (kb === "undermount" ? Ka - La - 0.002 : Ka) - jb.H;
}
if (!Ga.metais3d) return;
var tb = ra[(ib.torneira && ib.torneira.acabamento) || "cromado"] || "Metal cromado", ub = gb.Malha(), vb = 12;
var wb = Ka - ib.Ea, xb = ib.xc, yb = ib.zc, zb = ib.inox ? 0.045 : 0.021;
gb.torno(ub, [[zb * 0.3, 0.004], [zb, 0.002], [zb * 1.05, 0], [zb * 0.98, -0.004], [zb * 0.6, -0.006]], vb, { c: [xb, mb + 0.003, yb] });
var Ab = Math.min(mb - 0.06, wb + 0.08);
gb.tubo(ub, [[xb, mb - 0.004, yb], [xb, Ab, yb]], 0.016, vb, { rc: 0 });
gb.torno(ub, [[0.02, 0], [0.033, 0.006], [0.034, 0.03], [0.034, 0.1], [0.03, 0.11], [0.018, 0.12], [0, 0.121]], vb, { c: [xb, Ab - 0.12, yb] });
gb.tubo(ub, [[xb, wb + 0.0, yb - 0.02], [xb, wb, Math.max(0.03, yb - 0.06)], [xb, wb, 0.0]], 0.016, vb, { rc: 0.02, arco: 3 });
Ha._add(tb === "Metal cromado" ? "Metal cromado" : tb, ub.v, ub.f, {});
var Bb = ib.torneira;
if (Bb) {
var Cb = Bb.instalacao === "mesa", Db = ib.furosTorneira[ib.furosTorneira.length > 1 ? 1 : 0];
var Eb = Cb ? (Db ? [Db.x, Ka, Db.z] : [ib.xc, kb === "apoio" ? Ka : Ka, ib.zc - ib.rec.P / 2 - 0.03]) : [ib.xc, ib.yAgua, 0];
var Fb = qa(Bb, Eb, Cb, hb);
Ha._add(tb, Fb.v, Fb.f, {});
if (Cb) {
var Gb = gb.Malha();
Ga.conectores.filter(function (Hb) { return (Hb.id === "af" + ib.suf || Hb.id === "aq" + ib.suf); }).forEach(function (Hb) {
var Ib = Ka - La - 0.02;
gb.tubo(Gb, [[Eb[0], Ib, Eb[2]], [Eb[0], Ib - 0.06, Eb[2]], [Hb.x, Hb.y + 0.03, Math.max(0.03, Eb[2] * 0.5)], [Hb.x, Hb.y, 0.03], [Hb.x, Hb.y, 0]], 0.0045, 8, { rc: 0.03, arco: 3 });
});
if (Gb.f.length) Ha._add("Inox escovado", Gb.v, Gb.f, {});
}
}
});
return Ha;
}
function wa(Ga, Ha, Ia, Ja) {
var Ka = d();
if (!Ka) { Ja.ok = false; Ja.erros = (Ja.erros || []).concat(["o gerador de geometria (js/mobgeo.js) não carregou"]); return Ja; }
var La = Ja.valores || {}, Ma;
try { Ma = U(La, { ambiente: Ga.ambiente }); } catch (Pa) { Ja.ok = false; Ja.erros = (Ja.erros || []).concat(["bancada: " + Pa.message]); return Ja; }
var Na = Ka.cena();
try { va(Ma, Na); } catch (Pa) { Ja.ok = false; Ja.erros = (Ja.erros || []).concat(["bancada (3D): " + Pa.message]); return Ja; }
Ja.solidos = Na.solidos("marm:");
Ja.caixa = Na.env ? { x0: Na.env.x0, y0: Na.env.y0, z0: Math.max(0, Na.env.z0), x1: Na.env.x1, y1: Na.env.y1, z1: Na.env.z1 } : null;
if (Ja.caixa) Ja.caixa.z0 = 0;
Ja.conectores = Ma.conectores.map(function (Pa) { var Qa = { id: Pa.id, nome: Pa.nome, sistema: Pa.sistema, dn: Pa.dn, x: Pa.x, y: Pa.y, z: Pa.z }; if (Pa.torneira) { Qa.vazao_L_min = Pa.vazao_L_min; Qa.pressaoMin_kPa = Pa.pressaoMin_kPa; Qa.pressaoMax_kPa = Pa.pressaoMax_kPa; Qa.torneira = Pa.torneira; } return Qa; });
var Oa = W(Ma);
Ja.quantitativo = { unidade: "m2", quantidade: Oa.m2, codigo: "", codigoOrigem: "", fonte: "", descricao: "Bancada em " + Ma.pedra.nome + " (marmoraria: ver orçamento da bancada)" };
Ja.marmoraria = { def: xa(Ma), quantitativo: Oa };
Ja.avisosFamilia = Ma.avisos.concat(Ma.pendencias).concat(Ma.escolhas.map(function (Pa) { return Pa.texto; }));
Ja.escolhas = Ma.escolhas.slice();
return Ja;
}
function xa(Ga) {
return { ambiente: Ga.ambiente, L: Ga.L, P: Ga.P, H: Ga.H, e: Ga.e, pedra: Ga.pedra.nome, superficie: Ga.superficie, borda: Ga.borda, saia: Ga.saia, rodabanca: Ga.rodabanca, apoio: Ga.apoio,
cubas: Ga.cubas.map(function (Ha) { return { rotulo: Ha.rotulo, instalacao: Ha.instalacao, recorte: { forma: Ha.rec.forma, L: m(Ha.rec.L), P: m(Ha.rec.P), raio: m(Ha.rec.raio), fonte: Ha.rec.fonte }, xL: m(Ha.xL), zFrente: m(Ha.zFrente), torneira: Ha.torneira ? C(Ha.torneira) : "" }; }),
furos: Ga.furos.map(function (Ha) { return { tipo: Ha.tipo, d: m(Ha.d), xL: m(Ha.xL), zFrente: m(Ha.zFrente) }; }), pecas: Ga.pecas, avisos: Ga.avisos, pendencias: Ga.pendencias };
}
function ya(Ga, Ha, Ia, Ja, Ka, La, Ma) {
var Na = { nome: Ga, tipoDado: Ha, escopo: La || "instancia", valor: Ia, grupo: Ja };
if (Ka) Na.descricao = Ka; if (Ma) Na.opcoes = Ma;
return Na;
}
function za(Ga) {
var Ha = N(Ga), Ia = O(Ga), Ja = J().map(function (Ua) { return Ua.nome; });
var Ka = Ha.map(B), La = ["Sem torneira"].concat(Ia.map(C));
var Ma = function (Ua) { return Ua.recorte && (Ua.recorteFonte === "fabricante" || Ua.recorteFonte === "loja") && (Ua.n_cubas || 1) === 1; };
var Na = Ha.filter(function (Ua) { return Ma(Ua) && (Ga === "cozinha" ? Ua.instalacao === "embutir" : Ua.instalacao === "embutir" || Ua.instalacao === "sobrepor"); })[0] ||
Ha.filter(function (Ua) { return Ma(Ua) && Ua.instalacao !== "tanque"; })[0] || Ha[0];
var Oa = Ia.filter(function (Ua) { return Ua.instalacao === "mesa"; })[0] || Ia[0];
var Pa = Ja.filter(function (Ua) { return Ga === "cozinha" ? /preto s[aã]o gabriel/i.test(Ua) : /branco|dallas|siena/i.test(Ua); })[0] || Ja[0] || "";
var Qa = Ga === "cozinha" ? s.alturaCozinha : s.alturaBanho, Ra = Ga === "cozinha" ? 1.6 : 1.2, Sa = Ga === "cozinha" ? 0.6 : 0.55;
var Ta = Ga === "cozinha" ? "Bancada de cozinha em pedra com cuba e torneira" : "Bancada de banheiro em pedra com cuba e torneira";
return {
id: "ra-marm-bancada-" + (Ga === "cozinha" ? "cozinha" : "banho"), nome: Ta, categoria: Ga === "cozinha" ? "cozinha" : "banho", hospedagem: "livre", geometria: "marmoraria", ambiente: Ga, disciplina: "mobiliario", previa: "modelador",
descricao: "Conjunto da marmoraria: tampo de pedra recortado de verdade (sobrepor → furo pelo gabarito; por baixo → corte com borda polida; esculpida → rebaixo com caimento), saia, rodabanca, apoio, cuba do catálogo, torneira (furo de mesa pela ficha; de parede sem furo) e os pontos de água e esgoto de cada cuba na parede. Troque a pedra, a cuba e a torneira nas Propriedades. Origem: no piso, no meio do comprimento, com o fundo na parede (Z = 0).",
parametros: [
ya("Comprimento", "comprimento", Ra, "Dimensões", "Comprimento total da pedra"), ya("Profundidade", "comprimento", Sa, "Dimensões", "Da parede à frente da pedra"),
ya("Altura", "comprimento", Qa, "Dimensões", "Do piso ao topo do tampo (Deca p.116: 850 a 900 mm; PNE 780 a 800 mm)"),
ya("Espessura", "comprimento", 0.02, "Pedra", "Espessura da chapa: 0,02 ou 0,03 m", "instancia", ["0,02", "0,03"]),
ya("Pedra", "texto", Pa, "Pedra", "Tipo de pedra (nome comercial, com fonte no catálogo)", "instancia", Ja),
ya("Acabamento_superficie", "texto", "Polido", "Pedra", "Polido, levigado ou escovado", "instancia", x),
ya("Borda", "texto", "Reta", "Pedra", "Acabamento da borda aparente", "instancia", w),
ya("Saia_altura", "comprimento", Ga === "cozinha" ? 0.04 : 0.10, "Saia e rodabanca", "Altura aparente da frente (0 = sem saia); peça em meia-esquadria"),
ya("Saia_lados", "texto", "Frente", "Saia e rodabanca", "", "instancia", z),
ya("Rodabanca_altura", "comprimento", 0.10, "Saia e rodabanca", "Altura do frontão sobre o tampo (0 = sem)"),
ya("Rodabanca_lados", "texto", "Fundo", "Saia e rodabanca", "", "instancia", A),
ya("Apoio", "texto", Ga === "cozinha" ? "Gabinete" : "Mão-francesa", "Construção", "", "instancia", y),
ya("Cubas", "inteiro", 1, "Cuba", "0, 1 ou 2 cubas"),
ya("Cuba", "texto", Na ? B(Na) : "", "Cuba", "Fabricante — instalação e medida (o recorte segue o gabarito do fabricante)", "instancia", Ka),
ya("Posicao_cuba", "comprimento", 0, "Cuba", "Da ponta ESQUERDA ao eixo da cuba (0 = automática: centrada)"),
ya("Recuo_cuba", "comprimento", 0, "Cuba", "Da borda frontal da pedra à frente do recorte (0 = automático)"),
ya("Cuba_2", "texto", Na ? B(Na) : "", "Cuba", "Segunda cuba (com Cubas = 2)", "instancia", Ka),
ya("Posicao_cuba_2", "comprimento", 0, "Cuba", "Da ponta esquerda ao eixo da 2ª cuba (0 = automática: a 3/4)"),
ya("Torneira", "texto", Oa ? C(Oa) : "Sem torneira", "Torneira", "Mesa (furo pela ficha) ou parede (sem furo; o ponto vai para a parede)", "instancia", La),
ya("Torneira_2", "texto", Oa ? C(Oa) : "Sem torneira", "Torneira", "Torneira da 2ª cuba", "instancia", La),
ya("Padrao_metais", "texto", "Médio", "Torneira", "Padrão dos metais (econômico, médio, alto): com a cuba \"Sem torneira\", o orçamento leva a torneira provisória deste padrão — o maior preço público dele", "instancia", da),
ya("Metais_3D", "simnao", true, "Construção", "Desenhar válvula, sifão e flexíveis no 3D")
],
tipos: Ga === "cozinha"
? [{ id: "c160", nome: "1,60 m — 1 cuba", valores: {} }, { id: "c200", nome: "2,00 m — 1 cuba", valores: { Comprimento: 2.0 } }, { id: "c240", nome: "2,40 m — 2 cubas", valores: { Comprimento: 2.4, Cubas: 2 } }]
: [{ id: "b80", nome: "0,80 m — 1 cuba", valores: { Comprimento: 0.8 } }, { id: "b120", nome: "1,20 m — 1 cuba", valores: {} }, { id: "b160", nome: "1,60 m — 2 cubas", valores: { Comprimento: 1.6, Cubas: 2 } }],
quantitativo: { unidade: "m2", quantidade: "1", codigo: "", fonte: "", descricao: Ta }
};
}
var Aa = null;
function Ba() { if (!Aa) Aa = [za("banho"), za("cozinha")]; return o(Aa); }
function Ca() { var Ga = a.FamiliasRA || b("FamiliasRA", "familiasra.js"); if (Ga && Ga.registrar) Ga.registrar(Ba()); }
function Da(Ga) { return /^ra-marm-/.test(h(Ga)); }
function Ea(Ga, Ha, Ia) {
var Ja = a.Familia || b("Familia", "familia.js"); if (!Ja) return null;
var Ka = Ja.avaliar(Ga, Ia, Ha || {}); if (!Ka || !Ka.valores) return null;
return U(Ka.valores, { ambiente: Ga.ambiente });
}
var Fa = {
REGRA: s, DES: u, BORDAS: w, SUPERFICIES: x, APOIOS: y, FONTE_DECA: q, FONTE_TIGRE: r,
dados: c, cuba: G, torneira: H, pedra: K, pedrasExtras: L, cubasDe: N, torneirasDe: O, rotuloCuba: B, rotuloTorneira: C,
alternativasCuba: P, alternativasTorneira: Q,
recorteDe: R, contorno: S, montar: U, quantitativo: W, orcamento: ia, itensQuantitativo: ja, orcamentoTabela: ka, planoChapa: ma, chapaDe: la, maosFrancesas: Y,
malha: va, placaFurada: na, completar: wa, familia: za, lista: Ba, registrar: Ca, ehMarmoraria: Da, deInstancia: Ea, resumo: xa,
materialPedra: sa, entreMesa: t, torneiraDoPadrao: ga, padraoDe: ea, _limpar: function () { D = E = null; Aa = null; }
};
a.Marmoraria = Fa;
Ca();
if (typeof module !== "undefined" && module.exports) module.exports = Fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
