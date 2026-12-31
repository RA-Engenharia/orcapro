/*RA:75bf631df1a18e14b019daa784c404a9:7a02ab10fa2a981d45c76b02ca5f6b63*/
(function (a) {
"use strict";
function b(Aa, Ba) {
if (a[Aa]) return a[Aa];
if (typeof require === "function") { try { return require(Ba); } catch (Ca) {} }
return null;
}
function c(Aa, Ba) { if (Aa == null || Aa === "") return Ba; var Ca = Number(Aa); return isFinite(Ca) ? Ca : Ba; }
function d(Aa) { return typeof Aa === "number" && isFinite(Aa); }
function e(Aa) { return Array.isArray(Aa) ? Aa : []; }
function f(Aa) { return Aa == null ? "" : String(Aa); }
function g(Aa) { return Math.round(Aa * 1e3) / 1e3; }
function h(Aa) { return Math.round(Aa * 1e4) / 1e4; }
function i(Aa) { return Math.round(Aa * 1e6) / 1e6; }
function j() { return b("Paginacao", "./paginacao.js"); }
function k() { return b("BimAmbiente", "./bimambiente.js"); }
function l() { return b("BimArq", "./bimarq.js"); }
function m() { return b("BimEdit", "./bimedit.js"); }
function n() { return b("BimCurva", "./bimcurva.js"); }
var o = 1;
var p = "pagPiso", q = "pagPar:";
var r = 0.2;
var s = 0.05;
var t = 300;
var u = ["canto", "central", "porta", "otimizada"];
var v = [
["v", "n"], ["fmt", "s"], ["L", "n"], ["C", "n"], ["j", "n"], ["as", "s"], ["sen", "s"], ["ang", "n"], ["th", "n"],
["ax", "n"], ["az", "n"], ["est", "s"], ["rs", "n"], ["rm", "n"], ["esp", "n"],
["ori", "s"], ["hm", "s"], ["H", "n"], ["pw", "n"], ["ph", "n"], ["ox", "n"], ["oy", "n"], ["hd", "n"], ["ps", "s"], ["sig", "s"],
["pe", "n"], ["pd", "n"], ["ct", "n"], ["mr", "n"], ["in", "n"], ["bo", "n"]
];
var w = { pe: 1, pd: 1, ct: 1, mr: 1, "in": 1, bo: 1 };
function x(Aa) { var Ba = Math.round(Number(Aa) * 1e5) / 1e5; return String(Ba === 0 ? 0 : Ba); }
function y(Aa) { return f(Aa).replace(/[^A-Za-z0-9._\-]/g, "").slice(0, 24); }
function z(Aa, Ba) {
if (!Aa) return "";
var Ca = [];
v.forEach(function (Ea) {
var Fa = Ea[0], Ga = Aa[Fa];
if (Ga == null || Ga === "") return;
if (Ba && w[Fa]) return;
if (Ea[1] === "n") { if (!d(Number(Ga))) return; Ca.push(Fa + "=" + x(Ga)); }
else { var Ha = y(Ga); if (Ha) Ca.push(Fa + "=" + Ha); }
});
var Da = Ca.join(";");
if (Da.length > t && !Ba) return z(Aa, true);
return Da.length > t ? "" : Da;
}
function A(Aa) {
if (typeof Aa !== "string" || !Aa) return null;
var Ba = {}; v.forEach(function (Da) { Ba[Da[0]] = Da[1]; });
var Ca = {};
Aa.split(";").forEach(function (Da) {
var Ea = Da.indexOf("="); if (Ea <= 0) return;
var Fa = Da.slice(0, Ea), Ga = Da.slice(Ea + 1);
if (!Ba[Fa]) return;
if (Ba[Fa] === "n") { var Ha = Number(Ga); if (d(Ha)) Ca[Fa] = Ha; }
else Ca[Fa] = Ga;
});
return d(Ca.v) && Ca.v >= 1 ? Ca : null;
}
function B(Aa) { var Ba = 5381; Aa = String(Aa); for (var Ca = 0; Ca < Aa.length; Ca++) Ba = ((Ba << 5) + Ba + Aa.charCodeAt(Ca)) | 0; return (Ba >>> 0).toString(36); }
function C(Aa) { var Ba = 0; for (var Ca = 0, Da = Aa.length; Ca < Da; Ca++) { var Ea = Aa[Ca], Fa = Aa[(Ca + 1) % Da]; Ba += Ea[0] * Fa[1] - Fa[0] * Ea[1]; } return Ba / 2; }
function D(Aa) {
var Ba = e(Aa).map(function (Ka) { return [Math.round(Ka[0] * 1e4), Math.round(Ka[1] * 1e4)]; });
var Ca = true;
while (Ca && Ba.length > 3) {
Ca = false;
for (var Da = 0; Da < Ba.length; Da++) {
var Ea = Ba[(Da - 1 + Ba.length) % Ba.length], Fa = Ba[Da], Ga = Ba[(Da + 1) % Ba.length];
var Ha = (Fa[0] - Ea[0]) * (Ga[1] - Fa[1]) - (Fa[1] - Ea[1]) * (Ga[0] - Fa[0]);
if ((Ea[0] === Fa[0] && Ea[1] === Fa[1]) || Math.abs(Ha) <= Math.max(Math.abs(Ga[0] - Ea[0]), Math.abs(Ga[1] - Ea[1]))) { Ba.splice(Da, 1); Ca = true; break; }
}
}
if (C(Ba) < 0) Ba.reverse();
var Ia = 0;
for (var Ja = 1; Ja < Ba.length; Ja++) if (Ba[Ja][0] < Ba[Ia][0] || (Ba[Ja][0] === Ba[Ia][0] && Ba[Ja][1] < Ba[Ia][1])) Ia = Ja;
return Ba.slice(Ia).concat(Ba.slice(0, Ia)).map(function (Ka) { return Ka[0] + "," + Ka[1]; }).join(" ");
}
function E(Aa, Ba) {
var Ca = e(Aa).filter(function (Ea) { return e(Ea).length >= 3; }).map(D);
var Da = Ca.shift() || "";
Ca.sort();
return B(Da + "|" + Ca.join("|") + (Ba ? "#" + Ba : ""));
}
function F(Aa) {
var Ba = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
e(Aa).forEach(function (Ca) { if (Ca[0] < Ba.x0) Ba.x0 = Ca[0]; if (Ca[0] > Ba.x1) Ba.x1 = Ca[0]; if (Ca[1] < Ba.y0) Ba.y0 = Ca[1]; if (Ca[1] > Ba.y1) Ba.y1 = Ca[1]; });
return Ba;
}
function G(Aa) { var Ba = F(Aa); return [(Ba.x0 + Ba.x1) / 2, (Ba.y0 + Ba.y1) / 2]; }
function H(Aa, Ba, Ca) {
var Da = Ba * Math.PI / 180, Ea = Math.cos(Da), Fa = Math.sin(Da), Ga = Aa[0] - Ca[0], Ha = Aa[1] - Ca[1];
return [Ca[0] + Ga * Ea - Ha * Fa, Ca[1] + Ga * Fa + Ha * Ea];
}
function I(Aa, Ba) {
var Ca = Aa[0], Da = Aa[1], Ea = false;
for (var Fa = 0, Ga = Ba.length - 1; Fa < Ba.length; Ga = Fa++) {
var Ha = Ba[Fa], Ia = Ba[Ga];
if (((Ha[1] > Da) !== (Ia[1] > Da)) && (Ca < (Ia[0] - Ha[0]) * (Da - Ha[1]) / (Ia[1] - Ha[1]) + Ha[0])) Ea = !Ea;
}
return Ea;
}
function J(Aa, Ba, Ca) {
if (!I(Aa, Ba)) return false;
for (var Da = 0; Da < Ca.length; Da++) if (I(Aa, Ca[Da])) return false;
return true;
}
function K(Aa, Ba) {
var Ca = Math.atan2(Ba, Aa) * 180 / Math.PI;
Ca = ((Ca % 180) + 180) % 180;
if (Ca > 90) Ca -= 180;
return i(Ca);
}
function L(Aa, Ba) { var Ca = ((Aa - Ba) % 180 + 180) % 180; return Ca; }
function M(Aa) {
if (Aa === "parede") return { fmt: "30x60", L: 0.30, C: 0.60, j: 0.002, as: "reto", ori: "deitada", hm: "auto", H: null, rs: 10, rm: null, esp: 0.008 };
return { fmt: "60x60", L: 0.60, C: 0.60, j: 0.002, as: "reto", sen: "longo", ang: 0, rs: 10, rm: null, esp: 0.009 };
}
function N(Aa, Ba) { return Math.round(c(Aa, 0) * 1000) / 10 + " × " + Math.round(c(Ba, 0) * 1000) / 10 + " cm"; }
function O(Aa, Ba) {
var Ca = c(Aa.L, 0), Da = c(Aa.C, 0), Ea = c(Ba.L, 0), Fa = c(Ba.C, 0), Ga = 5e-4;
var Ha = (Math.abs(Ca - Ea) < Ga && Math.abs(Da - Fa) < Ga) || (Math.abs(Ca - Fa) < Ga && Math.abs(Da - Ea) < Ga);
return { peca: Ha, junta: Math.abs(c(Aa.j, 0) - c(Ba.j, 0)) < 1e-4 };
}
function P(Aa) {
var Ba = c(Aa.L, 0), Ca = c(Aa.C, 0);
return Aa.sen === "atravessado" ? { l: Ba, c: Ca } : { l: Ca, c: Ba };
}
function Q(Aa) {
var Ba = c(Aa.L, 0), Ca = c(Aa.C, 0), Da = Math.max(Ba, Ca), Ea = Math.min(Ba, Ca);
return Aa.ori === "em-pe" ? { l: Ea, c: Da } : { l: Da, c: Ea };
}
function R(Aa) { var Ba = j(), Ca = Ba ? Ba.assentamento(Aa) : null; return Ca ? c(Ca.angulo, 0) : 0; }
function S(Aa, Ba, Ca) {
var Da = Ba && Ba.calc;
if (!Da || Da.estado !== "delimitado") return Da || null;
if (!Da.regra || Da.regra === "face") return Da;
var Ea = k(), Fa = Ea && Ea.medir ? Ea.medir(Aa, Ba.id, "face", Ca) : null;
return Fa || Da;
}
function T(Aa) {
if (!Aa) return "Ambiente sem cálculo: refaça o modelo.";
if (Aa.estado === "redundante") return "Ambiente redundante: a região já é de outro ambiente.";
return "Ambiente não delimitado: feche o cômodo com paredes, pilares ou separador de ambiente antes de paginar.";
}
function U(Aa) { var Ba = {}; e(Aa && Aa.caixas).forEach(function (Ca) { if (Ca && Ca.id != null) Ba[String(Ca.id)] = Ca; }); return Ba; }
function V(Aa, Ba) {
if (Ba && Ba.vaos) return Ba.vaos;
var Ca = m();
return Ca && Ca.vaosDasParedes && Ba && typeof Ba.avaliarFam === "function" ? Ca.vaosDasParedes(Aa, Ba.avaliarFam) : {};
}
function W(Aa) { var Ba = n(); return !!(Aa && (Aa.arco || (Ba && Ba.ehCurva && Ba.ehCurva(Aa)))); }
function X(Aa, Ba, Ca) {
Ca = Ca || {};
if (!Ba) return { ok: false, motivo: "Escolha um ambiente." };
var Da = S(Aa, Ba, Ca.niveis);
if (!Da || Da.estado !== "delimitado") return { ok: false, motivo: T(Da) };
var Ea = e(Da.contorno).map(function (Va) { return [c(Va.x, NaN), c(Va.z, NaN)]; });
var Fa = e(Da.furos).map(function (Va) { return e(Va).map(function (Wa) { return [c(Wa.x, NaN), c(Wa.z, NaN)]; }); }).filter(function (Va) { return Va.length >= 3; });
function Ga(Va) { return Va.some(function (Wa) { return !d(Wa[0]) || !d(Wa[1]); }); }
if (Ea.length < 3 || Ga(Ea) || Fa.some(Ga)) return { ok: false, motivo: "O contorno do ambiente não fecha: refaça o modelo." };
if (C(Ea) < 0) Ea.reverse();
var Ha = e(Da.lados), Ia = null;
Ha.forEach(function (Va) {
if (!Va || !Va.fonte || Va.fonte.tipo !== "parede" || Va.arco) return;
if (!Ia || c(Va.comprimento, 0) > c(Ia.comprimento, 0)) Ia = Va;
});
var Ja;
if (Ia) Ja = K(Ia.x1 - Ia.x0, Ia.z1 - Ia.z0);
else {
var Ka = -1, La = 0;
for (var Ma = 0; Ma < Ea.length; Ma++) {
var Na = Ea[Ma], Oa = Ea[(Ma + 1) % Ea.length], Pa = Math.sqrt(Math.pow(Oa[0] - Na[0], 2) + Math.pow(Oa[1] - Na[1], 2));
if (Pa > Ka) { Ka = Pa; La = K(Oa[0] - Na[0], Oa[1] - Na[1]); }
}
Ja = La;
}
var Qa = [], Ra = l(), Sa = U(Aa), Ta = V(Aa, Ca), Ua = c(Da.base, 0);
Ha.forEach(function (Va, Wa) {
var Xa = Va && Va.fonte; if (!Xa || Xa.tipo !== "parede" || (Xa.face !== "fora" && Xa.face !== "dentro") || Va.arco) return;
var Ya = Sa[String(Xa.id)], Za = Ta[String(Xa.id)];
if (!Ya || !Ra || !Ra.frameDe || !Za || !e(Za.aceitos).length || W(Ya)) return;
var _a = Ra.frameDe(Ya); if (!_a) return;
var $a = Ra.aLocal(_a, Va.x0, Va.z0)[0], ab = Ra.aLocal(_a, Va.x1, Va.z1)[0]; if (Math.abs(ab - $a) < 1e-6) return;
Za.aceitos.forEach(function (bb) {
if (_a.y0 + c(bb.y0, 0) > Ua + s) return;
var cb = Math.max(Math.min($a, ab), c(bb.x0, 0)), db = Math.min(Math.max($a, ab), c(bb.x1, 0));
if (!(db - cb > 0.05)) return;
var eb = (cb - $a) / (ab - $a), fb = (db - $a) / (ab - $a); if (eb > fb) { var gb = eb; eb = fb; fb = gb; }
var hb = [Va.x0 + eb * (Va.x1 - Va.x0), Va.z0 + eb * (Va.z1 - Va.z0)], ib = [Va.x0 + fb * (Va.x1 - Va.x0), Va.z0 + fb * (Va.z1 - Va.z0)];
var jb = ib[0] - hb[0], kb = ib[1] - hb[1], lb = Math.sqrt(jb * jb + kb * kb), mb = [-kb / lb, jb / lb];
var nb = [(hb[0] + ib[0]) / 2, (hb[1] + ib[1]) / 2];
if (!J([nb[0] + mb[0] * 0.02, nb[1] + mb[1] * 0.02], Ea, Fa)) mb = [-mb[0], -mb[1]];
Qa.push({ id: bb.id != null ? String(bb.id) : null, paredeId: String(Xa.id), a: hb, b: ib, meio: nb, largura: h(lb), n: mb, lado: Wa });
});
});
Qa.sort(function (Va, Wa) { return Wa.largura - Va.largura; });
return {
ok: true, ambId: String(Ba.id), nome: f(Ba.nome) || "Ambiente", contorno: Ea, furos: Fa,
area: c(Da.areaFace, c(Da.area, 0)), perimetro: c(Da.perimetroFace, 0), ref: Ja, portas: Qa,
base: Ua, topo: c(Da.topo, Ua), calc: Da,
sig: E([Ea].concat(Fa))
};
}
function Y(Aa, Ba, Ca) {
var Da = Ca != null ? Ca : i(c(Aa.ref, 0) + c(Ba.ang, 0) + R(Ba.as));
var Ea = { ambiente: Aa.contorno, furos: Aa.furos, peca: P(Ba), junta: c(Ba.j, 0.002), assentamento: Ba.as || "reto", angulo: Da };
if (Ba.rm != null && d(Number(Ba.rm))) Ea.recorteMin = Number(Ba.rm);
return Ea;
}
function Z(Aa, Ba) { var Ca = {}; Object.keys(Aa).forEach(function (Da) { Ca[Da] = Aa[Da]; }); Object.keys(Ba || {}).forEach(function (Da) { Ca[Da] = Ba[Da]; }); return Ca; }
function _(Aa, Ba) {
var Ca = j();
var Da = Ca.quantitativo(Aa, { reserva: 0, girarRecorte: true });
var Ea = Ca.quantitativo(Aa, { reserva: c(Ba.rs, 0), girarRecorte: true });
return {
menorRecorte: Aa.menorRecorte, inteiras: Aa.inteiras, cortadas: Aa.recortes, bolachas: Aa.bolachas, rentes: Aa.rentes || 0,
pecas: Ea.semAproveitamento.pecas, pecasAprov: Ea.comAproveitamento.pecas,
perdaPct: Da.semAproveitamento.perdaPct, reservaPct: c(Ba.rs, 0),
m2Compra: Ea.semAproveitamento.m2, areaCoberta: Aa.areaCoberta, grupos: Ea.grupos
};
}
function $(Aa, Ba) {
var Ca = j(), Da = Aa.portas && Aa.portas[0]; if (!Da || !Ca) return null;
var Ea = Ba.angulo, Fa = G(Ba.ambiente), Ga = Ba.peca.l, Ha = Ba.peca.c;
var Ia = K(Da.b[0] - Da.a[0], Da.b[1] - Da.a[1]), Ja = L(Ia, Ea);
var Ka = H(Da.a, -Ea, Fa), La = H(Da.meio, -Ea, Fa), Ma = H([Fa[0] + Da.n[0], Fa[1] + Da.n[1]], -Ea, Fa);
Ma = [Ma[0] - Fa[0], Ma[1] - Fa[1]];
var Na, Oa;
if (Ja < r || Ja > 180 - r) {
Oa = Ma[1] > 0 ? Ka[1] : Ka[1] - Ha;
Na = La[0] - Ga / 2;
} else if (Math.abs(Ja - 90) < r) {
Na = Ma[0] > 0 ? Ka[0] : Ka[0] - Ga;
Oa = La[1] - Ha / 2;
} else return null;
var Pa = Ca.paginar(Z(Ba, { offX: Na, offY: Oa }));
if (!Pa || !Pa.ok) return null;
return { id: "porta", rotulo: "Peça inteira na porta", res: Pa, nota: Ca._nota(Pa, Ga, Ha),
quando: "A primeira fiada começa cheia na soleira e centrada no vão da porta: é o que o olho vê ao entrar." };
}
function aa(Aa, Ba) {
var Ca = j();
if (!Ca) return { ok: false, motivo: "O motor de paginação não carregou." };
if (!Aa || !Aa.ok) return { ok: false, motivo: (Aa && Aa.motivo) || "Escolha um ambiente delimitado." };
var Da = Y(Aa, Ba);
var Ea = Ca.melhorPartida(Da);
if (!Ea.ok) return { ok: false, motivo: Ea.motivo };
var Fa = Ea.opcoes.slice(), Ga = Ea.escolhida;
var Ha = $(Aa, Da);
if (Ha) { Fa.push(Ha); if (Ha.nota > Ga.nota) Ga = Ha; }
var Ia = [];
u.forEach(function (Ja) { Fa.forEach(function (Ka) { if (Ka.id === Ja) Ia.push(Ka); }); });
Ia.forEach(function (Ja) { Ja.numeros = _(Ja.res, Ba); Ja.melhor = Ja.id === Ga.id; });
return { ok: true, opcoes: Ia, melhor: Ga.id, escolhidaMotor: Ea.escolhida.id, motor: Da };
}
function ba(Aa, Ba, Ca, Da) {
var Ea = c(Aa.angulo, 0), Fa = G(Ba.ambiente), Ga = Aa.peca.l + Aa.junta, Ha = Aa.peca.c + Aa.junta;
var Ia = F(Ba.ambiente.map(function (Pa) { return H(Pa, -Ea, Fa); }));
var Ja;
if (Ca === "porta" && Da && Da.portas && Da.portas[0]) Ja = H(Da.portas[0].meio, -Ea, Fa);
else if (Ca === "canto") Ja = [Ia.x0, Ia.y0];
else Ja = [(Ia.x0 + Ia.x1) / 2, (Ia.y0 + Ia.y1) / 2];
var Ka = Math.round((Ja[1] - Aa.offY) / Ha), La = c(Aa.defasagem, 0);
var Ma = La ? (((Ka * La) % 1) + 1) % 1 : 0, Na = Aa.offX + Ma * Ga;
var Oa = Math.round((Ja[0] - Na) / Ga);
return H([Na + Oa * Ga, Aa.offY + Ka * Ha], Ea, Fa);
}
function ca(Aa, Ba, Ca, Da) {
var Ea = Ca.res, Fa = c(Ea.angulo, 0), Ga = G(Da.ambiente), Ha = H([Ea.offX, Ea.offY], Fa, Ga), Ia = Ca.numeros || _(Ea, Ba);
return {
v: o, fmt: Ba.fmt || "custom", L: c(Ba.L, 0), C: c(Ba.C, 0), j: c(Ba.j, 0.002), as: Ba.as || "reto", sen: Ba.sen || "longo",
ang: c(Ba.ang, 0), th: Fa, ax: i(Ha[0]), az: i(Ha[1]), est: Ca.id, rs: c(Ba.rs, 0), rm: Ba.rm != null ? c(Ba.rm, null) : null, esp: c(Ba.esp, null),
sig: Aa.sig, pe: Ia.pecas, pd: Ia.perdaPct, ct: Ia.cortadas, mr: Ia.menorRecorte, "in": Ia.inteiras, bo: Ia.bolachas
};
}
function da(Aa, Ba) { var Ca = Aa && Aa.params; return Ca && typeof Ca[Ba] === "string" ? A(Ca[Ba]) : null; }
function ea(Aa) { return { fmt: Aa.fmt, L: Aa.L, C: Aa.C, j: Aa.j, as: Aa.as, sen: Aa.sen, ang: Aa.ang, rs: Aa.rs, rm: Aa.rm, esp: Aa.esp, ori: Aa.ori, hm: Aa.hm, H: Aa.H }; }
function fa(Aa, Ba, Ca) {
var Da = da(Ba, p); if (!Da) return null;
var Ea = j(); if (!Ea) return null;
var Fa = X(Aa, Ba, Ca);
var Ga = { reg: Da, geo: Fa, rotulo: N(Da.L, Da.C), estado: "ok", motivo: "" };
if (!Fa.ok) { Ga.estado = "semContorno"; Ga.motivo = Fa.motivo; return Ga; }
var Ha = ea(Da), Ia = Y(Fa, Ha, c(Da.th, 0)), Ja = G(Ia.ambiente);
var Ka = H([c(Da.ax, 0), c(Da.az, 0)], -Ia.angulo, Ja);
var La = Ea.paginar(Z(Ia, { offX: Ka[0], offY: Ka[1] }));
if (!La.ok) { Ga.estado = "semContorno"; Ga.motivo = La.motivo; return Ga; }
Ga.res = La; Ga.motor = Ia; Ga.numeros = _(La, Ha); Ga.partida = ba(La, Ia, Da.est, Fa);
if (Da.sig !== Fa.sig) { Ga.estado = "desatualizada"; Ga.motivo = "O contorno do ambiente mudou depois da paginação (parede, pilar ou separador mexeu): repagine."; }
return Ga;
}
function ga(Aa, Ba, Ca, Da) {
Ca = Ca || {};
var Ea = [], Fa = S(Aa, Ba, Ca.niveis);
if (!Fa || Fa.estado !== "delimitado") return Ea;
var Ga = l(), Ha = U(Aa), Ia = V(Aa, Ca);
var Ja = e(Fa.contorno).map(function (Pa) { return [Pa.x, Pa.z]; }), Ka = e(Fa.furos).map(function (Pa) { return e(Pa).map(function (Qa) { return [Qa.x, Qa.z]; }); });
var La = c(Fa.base, 0), Ma = c(Fa.topo, La), Na = {};
var Oa = null;
e(Fa.forrosVolume).forEach(function (Pa) { if (Pa && d(Pa.altura) && (Oa == null || Pa.altura < Oa)) Oa = Pa.altura; });
e(Fa.lados).forEach(function (Pa) {
var Qa = Pa && Pa.fonte;
if (!Qa || Qa.tipo !== "parede" || (Qa.face !== "fora" && Qa.face !== "dentro")) return;
var Ra = String(Qa.id);
if (Da && Da.paredes && Da.paredes.indexOf(Ra) < 0) return;
var Sa = Ra + ":" + Qa.face, Ta = Na[Sa] || 0; Na[Sa] = Ta + 1;
var Ua = Sa + (Ta ? ":" + Ta : "");
var Va = { ambId: String(Ba.id), ambNome: f(Ba.nome) || "Ambiente", paredeId: Ra, face: Qa.face, chave: Ua, ok: true, motivo: "" };
var Wa = Ha[Ra];
if (!Wa || !Ga || !Ga.frameDe) { Va.ok = false; Va.motivo = "A parede não está no modelo."; Ea.push(Va); return; }
if (Pa.arco || W(Wa)) { Va.ok = false; Va.motivo = "Parede curva: a paginação de revestimento é só de face plana."; Ea.push(Va); return; }
var Xa = [Pa.x0, Pa.z0], Ya = [Pa.x1, Pa.z1], Za = Ya[0] - Xa[0], _a = Ya[1] - Xa[1], $a = Math.sqrt(Za * Za + _a * _a);
if (!($a > 0.05)) return;
var ab = [Za / $a, _a / $a], bb = [-ab[1], ab[0]];
var cb = [(Xa[0] + Ya[0]) / 2, (Xa[1] + Ya[1]) / 2];
if (!J([cb[0] + bb[0] * 0.01, cb[1] + bb[1] * 0.01], Ja, Ka)) bb = [-bb[0], -bb[1]];
var db = [bb[1], -bb[0]];
if (ab[0] * db[0] + ab[1] * db[1] < 0) { var eb = Xa; Xa = Ya; Ya = eb; }
var fb = Ga.frameDe(Wa);
var gb = Math.max(0, c(fb.y0, La) - La), hb = Math.min(Ma, c(fb.y1, Ma)) - La;
if (Oa != null) hb = Math.min(hb, Oa);
var ib = Ca.alturaInf != null ? c(Ca.alturaInf, null) : null;
if (ib != null && ib > 0) hb = Math.min(hb, ib);
if (!(hb - gb > 0.05)) { Va.ok = false; Va.motivo = "A face não tem altura a revestir (parede abaixo do piso ou altura zero)."; Ea.push(Va); return; }
var jb = Ga.aLocal(fb, Xa[0], Xa[1])[0], kb = Ga.aLocal(fb, Ya[0], Ya[1])[0], lb = [];
var mb = Ia[Ra];
if (mb && Math.abs(kb - jb) > 1e-6) e(mb.aceitos).forEach(function (nb) {
var ob = (c(nb.x0, 0) - jb) / (kb - jb) * $a, pb = (c(nb.x1, 0) - jb) / (kb - jb) * $a;
var qb = Math.max(0, Math.min(ob, pb)), rb = Math.min($a, Math.max(ob, pb));
var sb = Math.max(gb, c(fb.y0, 0) + c(nb.y0, 0) - La), tb = Math.min(hb, c(fb.y0, 0) + c(nb.y1, 0) - La);
if (!(rb - qb > 1e-3) || !(tb - sb > 1e-3)) return;
lb.push({ id: nb.id != null ? String(nb.id) : null, x: i(qb), y: i(sb), l: i(rb - qb), c: i(tb - sb), piso: sb <= gb + s });
});
Va.F0 = Xa; Va.F1 = Ya; Va.L = i($a); Va.n = bb; Va.s = db; Va.base = La;
Va.vb = i(gb); Va.vt = i(hb); Va.H = i(hb - gb); Va.vaos = lb; Va.forro = Oa;
Va.sig = E([[Xa, Ya, [Xa[0] + bb[0], Xa[1] + bb[1]]]], [h(gb), h(hb)].concat(lb.map(function (nb) { return [h(nb.x), h(nb.y), h(nb.l), h(nb.c)].join(","); })).join("/"));
Ea.push(Va);
});
return Ea;
}
function ha(Aa, Ba, Ca) {
var Da = [], Ea = Ba ? e(Ba).map(String) : null;
e(Aa && Aa.ambientes).forEach(function (Fa) {
if (!Fa || !Fa.calc || Fa.calc.estado !== "delimitado") return;
ga(Aa, Fa, Ca, Ea ? { paredes: Ea } : null).forEach(function (Ga) { Da.push(Ga); });
});
return Da;
}
function ia(Aa) { return [[0, Aa.vb], [Aa.L, Aa.vb], [Aa.L, Aa.vt], [0, Aa.vt]]; }
function ja(Aa, Ba, Ca, Da) {
var Ea = { ambiente: ia(Aa), vaos: e(Aa.vaos).map(function (Fa) { return { x: Fa.x, y: Fa.y, l: Fa.l, c: Fa.c }; }), peca: Ba, junta: Ca,
assentamento: Da.as || "reto", angulo: R(Da.as) };
if (Da.rm != null && d(Number(Da.rm))) Ea.recorteMin = Number(Da.rm);
return Ea;
}
function ka(Aa) { return Aa ? B(z(Aa, true)) : null; }
function la(Aa, Ba, Ca) {
if (!Ba || !Ba.ok) return { herda: false, motivo: (Ba && Ba.motivo) || "Face inválida." };
if (!Aa || !Aa.res || !Aa.res.ok) return { herda: false, motivo: "O piso deste ambiente ainda não foi paginado: pagine o piso primeiro para a parede herdar a grade dele." };
var Da = Aa.reg, Ea = O(Da, Ca);
if (!Ea.peca) return { herda: false, motivo: "Peça diferente da do piso (" + N(Ca.L, Ca.C) + " na parede, " + N(Da.L, Da.C) + " no piso): as juntas não têm como se encontrar. A parede é paginada sozinha." };
if (!Ea.junta) return { herda: false, motivo: "Mesma peça, junta diferente (" + g(c(Ca.j, 0) * 1000) + " mm na parede, " + g(c(Da.j, 0) * 1000) + " mm no piso): o passo da grade não bate. Use a junta do piso para herdar." };
if (R(Ca.as) !== 0) return { herda: false, motivo: "Revestimento em diagonal não continua a junta do piso." };
var Fa = Aa.res, Ga = c(Fa.angulo, 0), Ha = K(Ba.s[0], Ba.s[1]), Ia = L(Ha, Ga);
var Ja = (Ia < r || Ia > 180 - r) ? "x" : (Math.abs(Ia - 90) < r ? "y" : null);
if (!Ja) return { herda: false, motivo: "A grade do piso está a " + g(Math.min(Ia, 180 - Ia)) + "° desta parede: a junta do piso chega inclinada e não continua na parede." };
var Ka = Fa.peca, La = Fa.junta, Ma = Ka.l + La, Na = Ka.c + La, Oa = G(Aa.motor.ambiente);
var Pa = [(Ba.F0[0] + Ba.F1[0]) / 2, (Ba.F0[1] + Ba.F1[1]) / 2];
var Qa = H([Pa[0] + Ba.n[0] * 0.005, Pa[1] + Ba.n[1] * 0.005], -Ga, Oa), Ra, Sa, Ta, Ua;
if (Ja === "x") {
var Va = Math.floor((Qa[1] - Fa.offY) / Na), Wa = c(Fa.defasagem, 0);
var Xa = Wa ? (((Va * Wa) % 1) + 1) % 1 : 0;
Ra = [Fa.offX + Xa * Ma + Ka.l + La / 2, Qa[1]]; Sa = Ka.l; Ta = Ka.c; Ua = Ma;
} else {
Ra = [Qa[0], Fa.offY + Ka.c + La / 2]; Sa = Ka.c; Ta = Ka.l; Ua = Na;
}
var Ya = H(Ra, Ga, Oa);
var Za = (Ya[0] - Ba.F0[0]) * Ba.s[0] + (Ya[1] - Ba.F0[1]) * Ba.s[1];
var _a = Za - Sa - La / 2; _a = _a - Math.floor(_a / Ua) * Ua;
var $a = [], ab = Za - Math.ceil(Za / Ua) * Ua;
for (var bb = 0; bb < 100000 && ab < Ba.L; bb++, ab += Ua) if (ab > 0) $a.push(i(ab));
return { herda: true, eixo: Ja, w: Sa, h: Ta, junta: La, mod: Ua, offX: i(_a), s0: i(Za), juntasPiso: $a, ps: ka(Da),
motivo: "Mesma peça e mesma junta do piso: a junta vertical da parede continua a junta do piso na aresta de encontro." };
}
var ma = { canto: "Peça inteira no piso", central: "Centralizada na altura", otimizada: "Otimizada (menor recorte máximo)" };
var na = { canto: "Peça inteira no canto do piso", central: "Centralizada", otimizada: "Otimizada (menor recorte máximo)" };
function oa(Aa, Ba, Ca) {
var Da = j();
if (!Da) return { ok: false, motivo: "O motor de paginação não carregou." };
if (!Aa || !Aa.ok) return { ok: false, motivo: (Aa && Aa.motivo) || "Face inválida." };
var Ea = !!(Ca && Ca.herda);
var Fa = Ea ? { l: Ca.w, c: Ca.h } : Q(Ba), Ga = Ea ? Ca.junta : c(Ba.j, 0.002);
var Ha = ja(Aa, Fa, Ga, Ba);
if (Ea) Ha.fixoX = Ca.offX;
var Ia = Da.melhorPartida(Ha);
if (!Ia.ok) return { ok: false, motivo: Ia.motivo };
var Ja = Ea ? ma : na;
var Ka = Ia.opcoes.map(function (La) { return { id: La.id, rotulo: Ja[La.id] || La.rotulo, quando: La.quando, res: La.res, nota: La.nota }; });
Ka.sort(function (La, Ma) { return u.indexOf(La.id) - u.indexOf(Ma.id); });
Ka.forEach(function (La) { La.numeros = _(La.res, Ba); La.melhor = La.id === Ia.escolhida.id; });
return { ok: true, opcoes: Ka, melhor: Ia.escolhida.id, motor: Ha, her: Ca || { herda: false } };
}
function pa(Aa, Ba, Ca, Da, Ea) {
var Fa = Ca.res, Ga = Ca.numeros || _(Fa, Ba), Ha = !!(Da && Da.herda);
return {
v: o, fmt: Ba.fmt || "custom", L: c(Ba.L, 0), C: c(Ba.C, 0), j: Ea.junta, as: Ba.as || "reto", ori: Ba.ori || "deitada",
hm: Ba.hm === "info" ? "info" : "auto", H: Ba.hm === "info" ? c(Ba.H, null) : null,
pw: Ea.peca.l, ph: Ea.peca.c, ox: i(Fa.offX), oy: i(Fa.offY), est: Ca.id, hd: Ha ? 1 : 0, ps: Ha ? Da.ps : null,
rs: c(Ba.rs, 0), rm: Ba.rm != null ? c(Ba.rm, null) : null, esp: c(Ba.esp, null), sig: Aa.sig,
pe: Ga.pecas, pd: Ga.perdaPct, ct: Ga.cortadas, mr: Ga.menorRecorte, "in": Ga.inteiras, bo: Ga.bolachas
};
}
function qa(Aa) {
var Ba = Aa && Aa.params; if (!Ba) return [];
return Object.keys(Ba).filter(function (Ca) { return Ca.indexOf(q) === 0 && typeof Ba[Ca] === "string"; }).sort();
}
function ra(Aa, Ba, Ca, Da, Ea) {
var Fa = da(Ba, q + Ca); if (!Fa) return null;
var Ga = j(); if (!Ga) return null;
var Ha = Z(Da || {}, { alturaInf: Fa.hm === "info" ? Fa.H : null });
var Ia = ga(Aa, Ba, Ha), Ja = null;
Ia.forEach(function (Pa) { if (Pa.chave === Ca) Ja = Pa; });
var Ka = { chave: Ca, reg: Fa, rotulo: N(Fa.L, Fa.C), estado: "ok", motivo: "", herda: !!Fa.hd };
if (!Ja || !Ja.ok) { Ka.estado = "semFace"; Ka.motivo = Ja ? Ja.motivo : "A face desta parede não existe mais neste ambiente (parede apagada, trocada ou o ambiente mudou)."; return Ka; }
var La = ea(Fa), Ma = ja(Ja, { l: c(Fa.pw, 0), c: c(Fa.ph, 0) }, c(Fa.j, 0.002), La);
var Na = Ga.paginar(Z(Ma, { offX: c(Fa.ox, 0), offY: c(Fa.oy, 0) }));
Ka.face = Ja;
if (!Na.ok) { Ka.estado = "semFace"; Ka.motivo = Na.motivo; return Ka; }
Ka.res = Na; Ka.motor = Ma; Ka.numeros = _(Na, La);
if (Fa.sig !== Ja.sig) { Ka.estado = "desatualizada"; Ka.motivo = "A parede mudou depois da paginação (comprimento, altura ou vão): repagine."; }
else if (Fa.hd) {
var Oa = Ea !== undefined ? Ea : fa(Aa, Ba, Da);
if (!Oa || ka(Oa.reg) !== Fa.ps) { Ka.estado = "desatualizada"; Ka.motivo = "O piso deste ambiente foi repaginado (ou removido): a junta da parede não bate mais com a dele. Repagine a parede."; }
else if (Oa.estado === "desatualizada") { Ka.estado = "desatualizada"; Ka.motivo = "O piso deste ambiente está desatualizado: repagine o piso e depois a parede."; }
}
return Ka;
}
function sa(Aa, Ba, Ca) {
var Da = Aa.L, Ea = 1e-3, Fa = [], Ga = [];
function Ha(Ma) {
var Na = Ma[0] - Aa.F0[0], Oa = Ma[1] - Aa.F0[1];
var Pa = Na * Aa.s[0] + Oa * Aa.s[1], Qa = Math.abs(Na * Aa.n[0] + Oa * Aa.n[1]);
return Qa < Ea ? Pa : null;
}
function Ia(Ma) { return e(Aa.vaos).some(function (Na) { return Na.piso && Ma > Na.x - 0.003 && Ma < Na.x + Na.l + 0.003; }); }
function Ja(Ma, Na) { if (Na < 0.003 || Na > Da - 0.003 || Ia(Na)) return; for (var Oa = 0; Oa < Ma.length; Oa++) if (Math.abs(Ma[Oa] - Na) < 5e-5) return; Ma.push(Na); }
e(Ca && Ca.pecas).forEach(function (Ma) { e(Ma.poli).forEach(function (Na) { var Oa = Ha(Na); if (Oa != null) Ja(Fa, Oa); }); });
e(Ba && Ba.pecas).forEach(function (Ma) { e(Ma.poli).forEach(function (Na) { if (Math.abs(Na[1] - Aa.vb) < Ea) Ja(Ga, Na[0]); }); });
var Ka = Fa.map(function (Ma) {
var Na = Infinity; Ga.forEach(function (Oa) { var Pa = Math.abs(Oa - Ma); if (Pa < Na) Na = Pa; });
return { s: h(Ma), erro: Na };
});
var La = 0; Ka.forEach(function (Ma) { if (Ma.erro > La) La = Ma.erro; });
return { n: Ka.length, erroMax: Ka.length ? i(La) : null, pares: Ka, bordasParede: Ga.length };
}
function ta(Aa) { var Ba = m(); return !Ba || !Ba.opAmbienteValida || Ba.opAmbienteValida(Aa); }
function ua(Aa, Ba) {
if (Aa == null || Aa === "") return { ok: false, motivo: "Escolha um ambiente." };
var Ca = { op: "ajustarAmbiente", id: String(Aa), campos: { params: Ba } };
if (!ta(Ca)) return { ok: false, motivo: "A paginação não coube no formato do ambiente." };
return { ok: true, op: Ca };
}
function va(Aa, Ba) {
var Ca = z(Ba); if (!Ca) return { ok: false, motivo: "A paginação não coube no formato do ambiente." };
var Da = {}; Da[p] = Ca; return ua(Aa, Da);
}
function wa(Aa) { var Ba = {}; Ba[p] = null; return ua(Aa, Ba); }
function xa(Aa) {
var Ba = {}, Ca = [], Da = [];
e(Aa).forEach(function (Ga) {
if (!Ga || Ga.ambId == null || !Ga.chave) return;
var Ha = Ga.reg === null ? null : z(Ga.reg); if (Ha === "") return;
var Ia = String(Ga.ambId); if (!Ba[Ia]) { Ba[Ia] = {}; Ca.push(Ia); }
Ba[Ia][q + Ga.chave] = Ha;
});
for (var Ea = 0; Ea < Ca.length; Ea++) {
var Fa = ua(Ca[Ea], Ba[Ca[Ea]]);
if (!Fa.ok) return Fa;
Da.push(Fa.op);
}
return { ok: Da.length > 0, ops: Da, motivo: Da.length ? "" : "Nenhuma face para gravar." };
}
function ya(Aa, Ba, Ca) {
if (!Ba || !Ba.params) return null;
var Da = typeof Ba.params[p] === "string", Ea = qa(Ba);
if (!Da && !Ea.length) return null;
var Fa = Da ? fa(Aa, Ba, Ca) : null, Ga = { piso: null, paredes: [], pecasPiso: 0, pecasParede: 0, desatualizadas: 0, avisos: [] };
function Ha(Ia) {
var Ja = Ia.numeros || {};
return { estado: Ia.estado, motivo: Ia.motivo || "", peca: Ia.rotulo, pecas: Ja.pecas != null ? Ja.pecas : null, perdaPct: Ja.perdaPct != null ? Ja.perdaPct : null,
cortadas: Ja.cortadas != null ? Ja.cortadas : null, inteiras: Ja.inteiras != null ? Ja.inteiras : null, m2Compra: Ja.m2Compra != null ? Ja.m2Compra : null,
reservaPct: Ja.reservaPct != null ? Ja.reservaPct : null };
}
if (Fa) {
Ga.piso = Ha(Fa);
if (Fa.numeros) Ga.pecasPiso = Fa.numeros.pecas;
if (Fa.estado !== "ok") { Ga.desatualizadas++; Ga.avisos.push("paginação do piso " + (Fa.estado === "desatualizada" ? "desatualizada — repaginar" : "sem contorno") + ": " + Fa.motivo); }
}
Ea.forEach(function (Ia) {
var Ja = ra(Aa, Ba, Ia.slice(q.length), Ca, Fa); if (!Ja) return;
var Ka = Ha(Ja); Ka.chave = Ja.chave; Ka.herda = Ja.herda; Ga.paredes.push(Ka);
if (Ja.numeros && Ja.estado !== "semFace") Ga.pecasParede += Ja.numeros.pecas;
if (Ja.estado !== "ok") { Ga.desatualizadas++; Ga.avisos.push("paginação da parede " + Ja.chave + " " + (Ja.estado === "desatualizada" ? "desatualizada — repaginar" : "sem face") + ": " + Ja.motivo); }
});
return Ga;
}
var za = {
VERSAO: o, CHAVE_PISO: p, PREF_PAREDE: q, TOL_ANG: r, ORDEM: u,
codificar: z, decodificar: A, assinatura: E, assinaturaPiso: ka,
paramsPadrao: M, rotuloPeca: N, mesmaPeca: O, pecaPiso: P, pecaParede: Q,
geometriaPiso: X, motorPiso: Y, opcoesPiso: aa, registroPiso: ca, pisoAplicado: fa,
facesDoAmbiente: ga, facesDasParedes: ha, herancaPiso: la, opcoesFace: oa,
registroParede: pa, paredeAplicada: ra, chavesParede: qa, conferirJuntas: sa,
opAplicarPiso: va, opRemoverPiso: wa, opsAplicarParedes: xa, resumoAmbiente: ya,
lerParams: da, prmDoRegistro: ea, partidaDe: ba,
_geo: { rot: H, centro: G, caixa: F, angReta: K, difReta: L, naRegiao: J, canon: D }
};
a.BimPaginacao = za;
if (typeof module !== "undefined" && module.exports) module.exports = za;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
