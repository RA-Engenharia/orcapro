/*RA:013602c8ecaaddd0d4cc4977ab1998d2:918850811488b9f3e6c3d2edcdb8fb05*/
(function (a) {
"use strict";
function b(Ca, Da) { if (a[Ca]) return a[Ca]; if (typeof require === "function") { try { return require(Da); } catch (Ea) { } } return null; }
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqDiagrama", "./arqdiagrama.js"); }
function e() { return b("LegalMun", "./legalmun.js"); }
function f() { return b("Pscip", "./pscip.js"); }
function g() { return b("ArqEstilo", "./arqestilo.js"); }
function h() { return b("AcsFolhas", "./acsfolhas.js"); }
function i() { return b("EscadaAuto", "./escauto.js"); }
function j() { return b("EscadaPlanta", "./escadaplanta.js"); }
function k() { return b("HidPecaReal", "./hidpecareal.js"); }
function l() { return b("BimRender", "./bimrender.js"); }
function m(Ca) { return Array.isArray(Ca) ? Ca : []; }
function n(Ca) { return Ca == null ? "" : String(Ca); }
function o(Ca, Da) { var Ea = Number(typeof Ca === "string" ? Ca.replace(",", ".") : Ca); return Ca != null && Ca !== "" && typeof Ca !== "boolean" && isFinite(Ea) ? Ea : Da; }
function p(Ca) { return String(Math.round(Ca * 1000) / 1000); }
function q(Ca) { return n(Ca).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function r(Ca, Da) { return (Math.round(Ca * Math.pow(10, Da)) / Math.pow(10, Da)).toFixed(Da).replace(".", ","); }
function s(Ca) { return r(Ca * 100, Math.abs(Ca * 100 - Math.round(Ca * 100)) < 0.05 ? 0 : 1); }
function t(Ca) { return s(Ca).replace(",", "."); }
function u(Ca) { return r(Ca * 1000, 0); }
function v(Ca) { return ("0" + Ca).slice(-2); }
function w(Ca, Da) { return Ca[0] * Da[0] + Ca[1] * Da[1]; }
function x(Ca, Da) { return Math.sqrt(Ca * Ca + Da * Da); }
var y = [20, 25, 50], z = "NBR 9050:2020 ", A = { concreto: "#eef0f3", aco: "#d3dae1", madeira: "#ead6b8", guarda: "#a9b3bd", parede: "#f3f4f6" }, B = { concreto: "#b4bcc5", aco: "#59636f", madeira: "#c9a877", parede: "#d5d9de" };
var C = ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro", "data", "art", "nota"];
function D(Ca) {
Ca = Ca && typeof Ca === "object" ? Ca : {}; var Da = { escala: o(Ca.escala, null), ids: m(Ca.ids).map(String) }; if (y.indexOf(Da.escala) < 0) Da.escala = null;
C.forEach(function (Ea) { Da[Ea] = n(Ca[Ea]).trim().slice(0, 300); }); return Da;
}
function E(Ca) {
var Da = e().estilo(Ca); function Ea(Fa, Ga, Ha, Ia) { Da.camadas[Fa] = { mm: Ga, dash: Ha || null, cor: Ia }; }
Ea("ESC-FORTE", 0.35, null, "#000"); Ea("ESC-LINHA", 0.18, null, "#000"); Ea("ESC-FINA", 0.1, null, "#5b6470"); Ea("ESC-OCULTA", 0.13, "1.6 0.9", "#5b6470"); Ea("ESC-CORRIMAO", 0.18, null, "#1a5fb4"); Ea("ESC-CORRIMAO-ALTO", 0.13, "1.6 0.9", "#1a5fb4"); Ea("ESC-CHAMA", 0.09, "1.2 0.8", "#8a93a0");
Ea("ACS-FINA", 0.1, null, "#5b6470"); Ea("INC-QUADRO", 0.35, null, "#000"); return Da;
}
function F(Ca, Da) { var Ea = 0, Fa; for (Fa = 0; Fa < Ca.length; Fa++) { var Ga = Ca[Fa], Ha = Ca[(Fa + 1) % Ca.length]; Ea += Ga[0] * Ha[1] - Ha[0] * Ga[1]; } return Ea * Da < 0 ? Ca.slice().reverse() : Ca; }
function G(Ca, Da, Ea, Fa, Ga) {
Ca = F(Ca, 1); Da = m(Da).map(function (La) { return F(La, -1); });
var Ha = l()._triangular(Ca, Da || []), Ia = [], Ja = []; if (!Ha) return null; function Ka(La, Ma) { var Na = Ga(La[0], La[1], Ma); Ia.push(Na[0], Na[1], Na[2]); return Ia.length / 3 - 1; }
[Ea, Fa].forEach(function (La, Ma) { var Na = Ia.length / 3; Ha.pts.forEach(function (Pa) { Ka(Pa, La); }); for (var Oa = 0; Oa < Ha.idx.length; Oa += 3) Ja.push(Na + Ha.idx[Oa], Na + Ha.idx[Oa + (Ma ? 2 : 1)], Na + Ha.idx[Oa + (Ma ? 1 : 2)]); });
[Ca].concat(Da || []).forEach(function (La) { var Ma = Ia.length / 3, Na = La.length; La.forEach(function (Qa) { Ka(Qa, Ea); }); La.forEach(function (Qa) { Ka(Qa, Fa); }); for (var Oa = 0; Oa < Na; Oa++) { var Pa = (Oa + 1) % Na; Ja.push(Ma + Oa, Ma + Pa, Ma + Na + Pa, Ma + Oa, Ma + Na + Pa, Ma + Na + Oa); } });
return { pos: Ia, idx: Ja };
}
function H(Ca) { var Da = [Math.cos(Ca.ang), Math.sin(Ca.ang)], Ea = [-Da[1], Da[0]]; return G(Ca.perfil.map(function (Fa) { return [Fa.u, Fa.y]; }), null, -Ca.largura / 2, Ca.largura / 2, function (Fa, Ga, Ha) { return [Ca.x + Fa * Da[0] + Ha * Ea[0], Ca.y + Ga, Ca.z + Fa * Da[1] + Ha * Ea[1]]; }); }
function I(Ca, Da, Ea, Fa) { return G(Ca, Da, Ea, Fa, function (Ga, Ha, Ia) { return [Ga, Ia, Ha]; }); }
function J(Ca, Da, Ea) {
var Fa = [Da.x - Ca.x, Da.y - Ca.y, Da.z - Ca.z], Ga = Math.sqrt(Fa[0] * Fa[0] + Fa[1] * Fa[1] + Fa[2] * Fa[2]); if (Ga < 1e-4) return null; Fa = Fa.map(function (Ka) { return Ka / Ga; }); var Ha = Math.abs(Fa[1]) > 0.98 ? [1, 0, 0] : [-Fa[2] / x(Fa[0], Fa[2]), 0, Fa[0] / x(Fa[0], Fa[2])], Ia = [Fa[1] * Ha[2] - Fa[2] * Ha[1], Fa[2] * Ha[0] - Fa[0] * Ha[2], Fa[0] * Ha[1] - Fa[1] * Ha[0]], Ja = Ea / 2;
return G([[-Ja, -Ja], [Ja, -Ja], [Ja, Ja], [-Ja, Ja]], null, 0, Ga, function (Ka, La, Ma) { return [Ca.x + Fa[0] * Ma + Ha[0] * Ka + Ia[0] * La, Ca.y + Fa[1] * Ma + Ha[1] * Ka + Ia[1] * La, Ca.z + Fa[2] * Ma + Ha[2] * Ka + Ia[2] * La]; });
}
function K(Ca, Da) { if (!Ca) return null; for (var Ea in Da) Ca[Ea] = Da[Ea]; return Ca; }
function L(Ca) {
var Da = Ca.escada || Ca.rampa, Ea = Da.par.material === "aco" || Da.par.material === "madeira" ? Da.par.material : "concreto", Fa = { cor: A[Ea], corCorte: B[Ea], material: Ea, contraste: 0.3 }, Ga = [];
m(Da.prismas).forEach(function (Ha) { Ga.push(K(I(Ha.pts.map(function (Ia) { return [Ia.x, Ia.z]; }), null, Ha.y0, Ha.y1), Fa)); });
(Da.pecas || m(Da.lances)).forEach(function (Ha) { if (Ha.malha) { var Ia = [], Ja = []; Ha.malha.forEach(function (Ka) { Ka.forEach(function (La) { Ja.push(Ia.length / 3); Ia.push(La[0], La[1], La[2]); }); }); Ga.push(K({ pos: Ia, idx: Ja }, Fa)); } else Ga.push(K(H(Ha), Fa)); });
m(Da.patamares).concat(Da.patamar ? [Da.patamar] : []).forEach(function (Ha) { Ga.push(K(I(Ha.pts.map(function (Ia) { return [Ia.x, Ia.z]; }), null, Ha.y0, Ha.y1), Fa)); }); return Ga.filter(Boolean);
}
function M(Ca, Da) {
var Ea = Ca.guarda, Fa = Ea.par, Ga = [], Ha = { cor: A.guarda, inteiro: true, contraste: 0.4 }; Da = Da || function () { return true; };
function Ia(La) { return [(La.a.x + La.b.x) / 2, (La.a.z + La.b.z) / 2, (La.a.y + La.b.y) / 2]; } function Ja(La, Ma) { m(La).forEach(function (Na) { if (Da(Ia(Na), Na)) Ga.push(K(J(Na.a, Na.b, Ma), Ha)); }); }
function Ka(La, Ma, Na, Oa) { if (Da([La.x, La.z, Ma])) Ga.push(K(J({ x: La.x, y: Ma, z: La.z }, { x: La.x, y: Ma + Na, z: La.z }, Oa), Ha)); }
m(Ea.montantes).forEach(function (La) { Ka(La, La.y, Fa.altura, Fa.secMontante || 0.04); }); m(Ea.balaustres).forEach(function (La) { Ka(La, La.y, Fa.altura - 0.10, 0.0127); });
Ja(Ea.corrimao, Fa.secCorrimao || 0.05); Ja(Ea.corrimaos, 0.04); Ja(Ea.travessas, 0.03); Ja(Ea.guias, Fa.guia || 0.05); Ja(Ea.suportes, 0.014); return Ga.filter(Boolean);
}
function N(Ca, Da) {
[[0, Da[0], 1], [0, Da[2], -1], [1, Da[1], 1], [1, Da[3], -1]].forEach(function (Ea) { var Fa = [], Ga; for (Ga = 0; Ga < Ca.length; Ga++) { var Ha = Ca[Ga], Ia = Ca[(Ga + 1) % Ca.length], Ja = (Ha[Ea[0]] - Ea[1]) * Ea[2], Ka = (Ia[Ea[0]] - Ea[1]) * Ea[2]; if (Ja >= 0) Fa.push(Ha); if ((Ja >= 0) !== (Ka >= 0)) { var La = Ja / (Ja - Ka); Fa.push([Ha[0] + (Ia[0] - Ha[0]) * La, Ha[1] + (Ia[1] - Ha[1]) * La]); } } Ca = Fa; });
return Ca.filter(function (Ea, Fa) { var Ga = Ca[(Fa + 1) % Ca.length]; return x(Ea[0] - Ga[0], Ea[1] - Ga[1]) > 1e-5; });
}
function O(Ca) { var Da = o(Ca.rotY, 0), Ea = Math.cos(Da), Fa = Math.sin(Da), Ga = o(Ca.comprimento, 0) / 2, Ha = o(Ca.espessura, 0) / 2; return [[-Ga, -Ha], [Ga, -Ha], [Ga, Ha], [-Ga, Ha]].map(function (Ia) { return [Ca.cx + Ia[0] * Ea + Ia[1] * Fa, Ca.cz - Ia[0] * Fa + Ia[1] * Ea]; }); }
function P(Ca) { return o(Ca.cy, 0) - o(Ca.altura, 0) / 2; } function Q(Ca) { return o(Ca.cy, 0) + o(Ca.altura, 0) / 2; }
function R(Ca, Da, Ea, Fa) {
var Ga = [], Ha = [Da[0] + 0.001, Da[1] + 0.001, Da[2] - 0.001, Da[3] - 0.001];
m(Ca.estado.caixas).forEach(function (Ia) {
if (!Ia || (Ia.tipo !== "laje" && Ia.tipo !== "viga") || Q(Ia) < Ea || P(Ia) > Fa) return; var Ja = N(Ia.contorno ? Ia.contorno.map(function (La) { return [La.x, La.z]; }) : O(Ia), Da); if (Ja.length < 3) return;
var Ka = m(Ia.furos).map(function (La) { return N(m(La.pts || La).map(function (Ma) { return [Ma.x, Ma.z]; }), Ha); }).filter(function (La) { return La.length > 2; }); Ga.push(K(I(Ja, Ka, Math.max(P(Ia), Ea), Math.min(Q(Ia), Fa)), { cor: "#f6f7f8", corCorte: B.concreto, contraste: 0.2, soCorte: Ia.tipo === "viga" }));
});
S(Ca, Da).forEach(function (Ia) { if (Ia.y1 <= Ea || Ia.y0 >= Fa) return; Ga.push(K(I(Ia.pts, null, Math.max(Ia.y0, Ea), Math.min(Ia.y1, Fa)), { cor: A.parede, corCorte: B.parede, soCorte: true })); }); return Ga.filter(Boolean);
}
function S(Ca, Da) {
var Ea = [];
m(Ca.L.paredes).forEach(function (Fa) {
if (Fa.muro) return; var Ga = Math.cos(o(Fa.rotY, 0)), Ha = Math.sin(o(Fa.rotY, 0)), Ia = Fa.comprimento / 2, Ja = Fa.espessura / 2, Ka = Ca.L.vaos.filter(function (Na) { return Na.parede === Fa.id; }).sort(function (Na, Oa) { return Na.t - Oa.t; }), La = -Ia;
function Ma(Na, Oa, Pa, Qa, Ra) { if (Oa - Na < 0.005 || Qa - Pa < 0.005) return; var Sa = N([[Na, -Ja], [Oa, -Ja], [Oa, Ja], [Na, Ja]].map(function (Ta) { return [Fa.cx + Ta[0] * Ga + Ta[1] * Ha, Fa.cz - Ta[0] * Ha + Ta[1] * Ga]; }), Da); if (Sa.length > 2) Ea.push({ pts: Sa, y0: Pa, y1: Qa, vao: Ra || null, parede: Fa.id, pav: Fa.pav }); }
Ka.forEach(function (Na) { var Oa = Math.max(-Ia, Na.t - Na.largura / 2), Pa = Math.min(Ia, Na.t + Na.largura / 2); Ma(La, Oa, Fa.base, Fa.topo); Ma(Oa, Pa, Fa.base, Fa.base + o(Na.peitoril, 0), Na); Ma(Oa, Pa, Fa.base + o(Na.topo, o(Na.peitoril, 0) + Na.altura), Fa.topo, Na); La = Math.max(La, Pa); }); Ma(La, Ia, Fa.base, Fa.topo);
});
return Ea;
}
function T(Ca, Da) {
var Ea = Da.escada || Da.rampa, Fa = Ea.par, Ga = String(Da.id), Ha = [Math.cos(o(Fa.ang, 0)), Math.sin(o(Fa.ang, 0))], Ia = m(Ca.estado.caixas).filter(function (La) { return La && La.tipo === "guarda" && La.guarda && La.guarda.host && String(La.guarda.host.id) === Ga; });
var Ja = { c: Da, I: Ea, par: Fa, K: Ea.calc || {}, id: Ga, rampa: !!Da.rampa, d: Ha, r: [-Ha[1], Ha[0]], g: Fa.giro === "esquerda" ? -1 : 1, base: o(Fa.base, 0), topo: o(Fa.base, 0) + o(Fa.desnivel, 0), modelo: i().modelo(Fa.modelo) };
Ja.mat = /^(aco|madeira)$/.test(n(Fa.material)) ? Fa.material : "";
Ja.guardas = Ia.filter(function (La) { return !/^vao/.test(La.guarda.host.lado); }); Ja.doVao = Ia.filter(function (La) { return /^vao/.test(La.guarda.host.lado); }); Ja.tatil = m(Ca.estado.familias).filter(function (La) { return La && (La.segue && String(La.segue.id) === Ga || String(La.id).indexOf(Ga + "-") === 0); });
Ja.altG = Ia.reduce(function (La, Ma) { return Math.max(La, o(Ma.guarda.par.altura, 0)); }, 0); Ja.pegada = i().pegada(Da); var Ka = [Infinity, Infinity, -Infinity, -Infinity]; Ja.pegada.forEach(function (La) { La.forEach(function (Ma) { Ka[0] = Math.min(Ka[0], Ma[0]); Ka[1] = Math.min(Ka[1], Ma[1]); Ka[2] = Math.max(Ka[2], Ma[0]); Ka[3] = Math.max(Ka[3], Ma[1]); }); }); Ja.bb = Ka;
Ja.nome = (Ja.modelo ? Ja.modelo.nome : Ja.rampa ? "Rampa" : "Escada") + ""; Ja.titulo = (Ja.rampa ? (/^rampa/i.test(Ja.nome) ? Ja.nome : "Rampa " + Ja.nome) : (/^escada/i.test(Ja.nome) ? Ja.nome : "Escada " + Ja.nome.charAt(0).toLowerCase() + Ja.nome.slice(1)));
Ja.quadro = i().quadro(Da, Ca.estado); Ja.chave = JSON.stringify([Ja.rampa, Fa.forma, Fa.modelo, Fa.largura, Fa.desnivel, Ja.K.n, Ja.K.e, Ja.K.p, Ja.K.inclinacao, Ja.K.segmentos, Fa.material, Fa.giro, Fa.vao, Ja.guardas.length]); return Ja;
}
function U(Ca, Da) { return Math.abs(w(Ca, Da)) > 0.995; }
function V(Ca) { return [Math.cos(Ca.ang), Math.sin(Ca.ang)]; }
function W(Ca, Da, Ea, Fa) {
var Ga = Ca.D, Ha = c(), Ia = 1000 / Ea.escala, Ja = 0.75, Ka = [Ea.bb[0] - Ja, Ea.bb[1] - Ja, Ea.bb[2] + Ja, Ea.bb[3] + Ja], La = Ha.mapa(Ka, 0, 0, Ia), Ma = Fa ? Ea.topo : Ea.base, Na = Ma + 1.2, Oa; La.den = Ea.escala; Ha.escalaCota(Ga, Ea.escala);
function Pa($a) { return La.P($a.x, $a.z); } function Qa($a, ab) { Ga.add('<polygon points="' + $a.map(function (bb) { return p(bb[0]) + "," + p(bb[1]); }).join(" ") + '" fill="' + ab + '" stroke="none"/>'); }
S(Da, Ka).forEach(function ($a) { if ($a.vao || $a.y0 > Na - 0.3 || $a.y1 < Na - 0.2) return; var ab = $a.pts.map(La.Pp); Qa(ab, B.parede); for (Oa = 0; Oa < $a.pts.length; Oa++) { var bb = $a.pts[Oa], cb = $a.pts[(Oa + 1) % $a.pts.length]; if (Y(bb, cb, Ka)) continue; Ga.linha(La.Pp(bb)[0], La.Pp(bb)[1], La.Pp(cb)[0], La.Pp(cb)[1], "ESC-FORTE"); } });
var Ra = {}, Sa = f()._int.listasDoPav(Ca, Da.L.pavDe(Ma + 0.05)); Sa.paredes.forEach(function ($a) { Ra[$a.id] = $a; }); Ha.vaosPlanta(Ga, La, Sa.vaos.filter(function ($a) { return $a.x > Ka[0] + 0.1 && $a.x < Ka[2] - 0.1 && $a.z > Ka[1] + 0.1 && $a.z < Ka[3] - 0.1; }), Ra, "layout");
if (Fa && Ea.I.vao) Ga.poli(Ea.I.vao.map(Pa), "ESC-LINHA", true);
Ea.tatil.forEach(function ($a) { if (Math.abs(o($a.y, 0) - Ma) > 0.2 && !(Ea.rampa && Math.abs(o($a.y, 0) - Ea.topo) < 0.2)) return; var ab = null; try { ab = Da.aval($a.famId, $a.tipoId, $a.inst); } catch (eb) { ab = null; } var bb = ab ? h()._int.malhas(ab, $a) : [], cb; if (!bb.length || !/piso-tatil/.test($a.famId)) return; cb = k().janelaDe(bb, { eixo: "cima" }, 0.005); var db = La.P(cb.u0, cb.v0); h()._int.real(Ga, bb, { eixo: "cima", k: Ia, janela: cb }, db[0], db[1]); ca(Ga, db[0], db[1], (cb.u1 - cb.u0) * Ia, (cb.v1 - cb.v0) * Ia); });
var Ta = Ea.rampa ? j().rampa(Ga, La, Ea.c, { cota: Ma }) : j().escada(Ga, La, Ea.c, { cota: Ma, numeroEm: 0.45, numerosTodos: true });
Ea.guardas.concat(Fa ? Ea.doVao : []).forEach(function ($a) {
var ab = $a.guarda, bb = ab.par, cb = (bb.secMontante || 0.04) / 2, db = /^vao/.test(ab.host.lado);
function eb(fb, gb, hb) { var ib = fb.a.y, jb = fb.b.y, kb = Pa(fb.a), lb = Pa(fb.b), mb = Na; if (Fa || Math.max(ib, jb) <= mb) { Ga.linha(kb[0], kb[1], lb[0], lb[1], gb); return; } if (Math.min(ib, jb) >= mb) { Ga.linha(kb[0], kb[1], lb[0], lb[1], hb); return; } var nb = (mb - ib) / (jb - ib), ob = [kb[0] + (lb[0] - kb[0]) * nb, kb[1] + (lb[1] - kb[1]) * nb]; Ga.linha(kb[0], kb[1], ob[0], ob[1], ib < jb ? gb : hb); Ga.linha(ob[0], ob[1], lb[0], lb[1], ib < jb ? hb : gb); }
m(ab.corrimao).forEach(function (fb) { eb(fb, "ESC-LINHA", "ESC-OCULTA"); }); m(ab.corrimaos).forEach(function (fb) { if (fb.n !== 2) eb(fb, "ESC-CORRIMAO", "ESC-CORRIMAO-ALTO"); });
m(ab.montantes).forEach(function (fb) { if (!Fa && fb.y > Na && !db) return; var gb = Pa(fb); Ga.fundo(gb[0] - cb * Ia, gb[1] - cb * Ia, 2 * cb * Ia, 2 * cb * Ia, "#000"); });
});
function Ua($a) { var ab = (Ea.bb[0] + Ea.bb[2]) / 2, bb = (Ea.bb[1] + Ea.bb[3]) / 2; return x($a.x - $a.dz * Ya - ab, $a.z + $a.dx * Ya - bb) >= x($a.x + $a.dz * Ya - ab, $a.z - $a.dx * Ya - bb) - 1e-6 ? Ya : -Ya; }
_(Ga, La, Ea, Ka); if (!Ea.semCorte) Ea.cortes.forEach(function ($a) { var ab = La.Pp($a.a), bb = La.Pp($a.b), cb = x(bb[0] - ab[0], bb[1] - ab[1]), db = -(bb[1] - ab[1]) / cb, eb = (bb[0] - ab[0]) / cb, fb = db * -$a.olho[0] + eb * -$a.olho[1] > 0 ? 1 : -1; Ha.marcaCorte(Ga, ab, bb, $a.letra, fb); });
var Va = X().pontas(Ea.c), Wa = Fa ? Va.fim : Va.ini, Xa = Fa ? 0.45 : -0.45, Ya = o(Ea.par.largura, 1) / 2 + 0.22, Za = Ua(Wa), _a = La.P(Wa.x + Wa.dx * Xa - Wa.dz * Za, Wa.z + Wa.dz * Xa + Wa.dx * Za); Z(Ga, _a, Ha.nivelTxt(Ma)); if (Ea.rampa) { Wa = Va.fim; Za = Ua(Wa); Z(Ga, La.P(Wa.x + Wa.dx * 0.45 - Wa.dz * Za, Wa.z + Wa.dz * 0.45 + Wa.dx * Za), Ha.nivelTxt(Ea.topo)); } return Ta;
}
function X() { return b("EscadaFormas", "./escadaformas.js"); }
function Y(Ca, Da, Ea) { var Fa = 1e-4; return Math.abs(Ca[0] - Da[0]) < Fa && (Math.abs(Ca[0] - Ea[0]) < Fa || Math.abs(Ca[0] - Ea[2]) < Fa) || Math.abs(Ca[1] - Da[1]) < Fa && (Math.abs(Ca[1] - Ea[1]) < Fa || Math.abs(Ca[1] - Ea[3]) < Fa); }
function Z(Ca, Da, Ea) {
var Fa = 2.4, Ga = c().largTexto(Ea, Fa) + 5.4, Ha = Ca.procura(Da, Ga, 4.6, [Da[0] - 40, Da[1] - 40, Da[0] + 40, Da[1] + 40], { passo: 1, folga: 0.4 }) || Da, Ia = Ha[0] - Ga / 2 + 1.8, Ja = Ha[1]; Ca.circ(Ia, Ja, 1.5, "ESC-FINA"); Ca.cheio([[Ia, Ja], [Ia + 1.5, Ja], [Ia, Ja - 1.5]], "#000"); Ca.cheio([[Ia, Ja], [Ia - 1.5, Ja], [Ia, Ja + 1.5]], "#000"); Ca.texto(Ia + 2.6, Ja + 0.9, Ea, Fa);
}
function _(Ca, Da, Ea, Fa) {
var Ga = c(), Ha = /^(caracol|helicoidal|leque|curva)$/.test(n(Ea.par.forma)); [Ea.d, Ea.r].forEach(function (Ia, Ja) {
var Ka = Ja ? Ea.d : Ea.r, La = [], Ma = Infinity, Na = -Infinity, Oa = Infinity, Pa = -Infinity; Ea.pegada.forEach(function ($a) { var ab = Infinity, bb = -Infinity; $a.forEach(function (cb) { var db = w(cb, Ia), eb = w(cb, Ka); ab = Math.min(ab, db); bb = Math.max(bb, db); Oa = Math.min(Oa, eb); Pa = Math.max(Pa, eb); }); Ma = Math.min(Ma, ab); Na = Math.max(Na, bb); if (!Ha) La.push(ab, bb); });
La.sort(function ($a, ab) { return $a - ab; }); La = La.filter(function ($a, ab) { return !ab || $a - La[ab - 1] > 0.015; }); var Qa = Ea.I.geo && Ea.I.geo.centro && /^(caracol|helicoidal)$/.test(Ea.par.forma) ? w([Ea.I.geo.centro.x, Ea.I.geo.centro.z], Ia) : null; if (!La.length) La = Qa != null && Qa > Ma && Qa < Na ? [Ma, Qa, Na] : [Ma, Na];
var Ra = [Da.Pp([Ia[0], Ia[1]]), Da.Pp([0, 0])], Sa = [Ra[0][0] - Ra[1][0], Ra[0][1] - Ra[1][1]], Ta = x(Sa[0], Sa[1]), Ua = Math.abs(Sa[0]) >= Math.abs(Sa[1]), Va = Ua ? [0, 1] : [-1, 0], Wa = (Ka[0] * Va[0] + Ka[1] * Va[1]) >= 0 ? Pa : Oa, Xa = Ua ? 13 : 13, Ya;
function Za($a) { return Da.Pp([Ia[0] * $a + Ka[0] * Wa, Ia[1] * $a + Ka[1] * Wa]); } Sa = [Sa[0] / Ta, Sa[1] / Ta]; Ya = (Sa[1] * Va[0] - Sa[0] * Va[1]) > 0 ? 1 : -1; var _a = 0.75 * Da.k;
if (La.length > 2) Ca.cadeia(La.map(Za), Ya * (_a + 4), La.slice(1).map(function ($a, ab) { return Ga.cotaTxt($a - La[ab]); }), { desde: La.map(function () { return _a - 4; }) });
if (Qa == null || Ua) Ca.cadeia([Za(Ma), Za(Na)], Ya * (_a + (La.length > 2 ? 10.5 : 4)), [Ga.cotaTxt(Na - Ma)], { desde: [_a - 4, _a - 4] }); void Xa;
}); void Fa;
}
function $(Ca) {
var Da = Ca.I, Ea = Ca.c, Fa = m(Da.lances), Ga = Fa[0], Ha = [], Ia = Ca.bb, Ja = 0.75;
function Ka(_a, $a, ab, bb) { var cb = [], db = [-ab[1], ab[0]]; void db; [[Ia[0] - Ja, Ia[1] - Ja], [Ia[2] + Ja, Ia[1] - Ja], [Ia[2] + Ja, Ia[3] + Ja], [Ia[0] - Ja, Ia[3] + Ja]].forEach(function (gb) { cb.push(w([gb[0] - $a[0], gb[1] - $a[1]], ab)); }); var eb = Math.min.apply(null, cb), fb = Math.max.apply(null, cb); Ha.push({ letra: _a, p: $a, e: ab, olho: bb, a: [$a[0] + ab[0] * eb, $a[1] + ab[1] * eb], b: [$a[0] + ab[0] * fb, $a[1] + ab[1] * fb] }); }
if (/^(caracol|helicoidal)$/.test(n(Ca.par.forma))) { var La = Da.geo.centro; Ka("A", [La.x, La.z], Ca.d, [Ca.r[0] * -Ca.g, Ca.r[1] * -Ca.g]); return Ha; }
if (Ca.rampa) { var Ma = o(Ca.K.comprimentoSegmento, 1) * 0.35; if (Ga.curvo) { var Na = Ca.K.centro, Oa = Ga.a0 + Ga.da * 0.35, Pa = [Math.cos(Oa) * Ca.K.ex[0] + Math.sin(Oa) * Ca.K.ey[0], Math.cos(Oa) * Ca.K.ex[1] + Math.sin(Oa) * Ca.K.ey[1]], Qa = Ga.da < 0 ? -1 : 1, Ra = [Qa * (-Math.sin(Oa) * Ca.K.ex[0] + Math.cos(Oa) * Ca.K.ey[0]), Qa * (-Math.sin(Oa) * Ca.K.ex[1] + Math.cos(Oa) * Ca.K.ey[1])], Sa = Ca.K.raio + Ga.largura / 2; Ka("A", [Na.x + Pa[0] * Sa, Na.z + Pa[1] * Sa], Pa, [-Ra[0], -Ra[1]]); return Ha; } Ka("B", [Ga.x + Ca.d[0] * Ma, Ga.z + Ca.d[1] * Ma], Ca.r, [-Ca.d[0], -Ca.d[1]]); Ha[0].letra = "A"; return Ha; }
var Ta = o(Ca.K.p, 0.28), Ua = Fa.length < 2 || Fa.every(function (_a) { return Math.abs(w([_a.x - Ga.x, _a.z - Ga.z], Ca.r)) < 0.05; }), Va = Ua ? -1 : Ca.g, Wa = [Ca.r[0] * -Va, Ca.r[1] * -Va]; Ka("A", [Ga.x + Ca.r[0] * -0.25 * Ga.largura, Ga.z + Ca.r[1] * -0.25 * Ga.largura], Ca.d, Wa);
var Xa = Fa.filter(function (_a) { return !U(V(_a), Ca.d); })[0]; if (Xa) { var Ya = V(Xa); Ka("B", [Xa.x + Ca.d[0] * 0.25 * Xa.largura, Xa.z + Ca.d[1] * 0.25 * Xa.largura], Ya, Ca.d); } else { var Za = Math.max(1, Math.floor((Ga.k - 1) / 2)) - 0.42; Ka("B", [Ga.x + Ca.d[0] * Za * Ta, Ga.z + Ca.d[1] * Za * Ta], Ca.r, [-Ca.d[0], -Ca.d[1]]); }
return Ha;
}
function aa(Ca) { return { u: [Ca.olho[1], 0, -Ca.olho[0]], v: [0, -1, 0], d: [Ca.olho[0], 0, Ca.olho[1]] }; }
function ba(Ca, Da) { var Ea = aa(Da), Fa = [Da.a, Da.b].map(function (Ga) { return Ga[0] * Ea.u[0] + Ga[1] * Ea.u[2]; }); return { B: Ea, u0: Math.min(Fa[0], Fa[1]), u1: Math.max(Fa[0], Fa[1]), D: w(Da.p, Da.olho), R: [Ca.bb[0] - 0.75, Ca.bb[1] - 0.75, Ca.bb[2] + 0.75, Ca.bb[3] + 0.75] }; }
function ca(Ca, Da, Ea, Fa, Ga) { [[Da, Ea], [Da + Fa, Ea], [Da, Ea + Ga], [Da + Fa, Ea + Ga]].forEach(function (Ha) { Ca.traco([[Ha[0] - 0.01, Ha[1]], [Ha[0] + 0.01, Ha[1]]], false); }); }
function da(Ca, Da, Ea, Fa, Ga) {
var Ha = h()._int.real(Ca, Da, Ea, Fa, Ga); if (!Ha) return null; var Ia = Ha.w, Ja = Ha.h;
function Ka(Oa) { var Pa = 0; return Oa.replace(/-?\d+(?:\.\d+)?/g, function (Qa) { return p(+Qa + (Pa++ % 2 ? Ga : Fa)); }); }
function La(Oa) { return Oa.split("M").slice(1).map(function (Pa) { var Qa = (Pa.match(/-?\d+(?:\.\d+)?/g) || []).map(Number), Ra = [], Sa; for (Sa = 0; Sa + 1 < Qa.length; Sa += 2) Ra.push([Qa[Sa], Qa[Sa + 1]]); Ra = N(Ra, [0, 0, Ia, Ja]); return Ra.length > 2 ? "M" + Ra.map(function (Ta) { return p(Ta[0]) + " " + p(Ta[1]); }).join("L") + "Z" : ""; }).join(""); }
function Ma(Oa) { var Pa = 0, Qa = 1, Ra = Oa[2] - Oa[0], Sa = Oa[3] - Oa[1], Ta = [[-Ra, Oa[0]], [Ra, Ia - Oa[0]], [-Sa, Oa[1]], [Sa, Ja - Oa[1]]].every(function (Ua) { if (Math.abs(Ua[0]) < 1e-9) return Ua[1] >= -1e-6; var Va = Ua[1] / Ua[0]; if (Ua[0] < 0) Pa = Math.max(Pa, Va); else Qa = Math.min(Qa, Va); return Pa <= Qa; }); return Ta ? [Oa[0] + Ra * Pa, Oa[1] + Sa * Pa, Oa[0] + Ra * Qa, Oa[1] + Sa * Qa] : null; }
Ha.cortes.forEach(function (Oa) { Oa.d = La(Oa.d); Oa.bordas = Oa.bordas.map(Ma).filter(Boolean); });
Ha.cortes.forEach(function (Oa) { if (Oa.d) Ca.add('<path d="' + Ka(Oa.d) + '" fill="' + Oa.cor + '" fill-rule="evenodd" stroke="none"/>'); }); var Na = [];
Ha.cortes.forEach(function (Oa) { Oa.bordas.forEach(function (Pa) { var Qa = [[0, 0], [0, Ia], [1, 0], [1, Ja]].some(function (Ra) { return Math.abs(Pa[Ra[0]] - Ra[1]) < 0.06 && Math.abs(Pa[Ra[0] + 2] - Ra[1]) < 0.06; }); if (!Qa) Na.push(Pa); }); });
ca(Ca, Fa, Ga, Ia, Ja); if (Na.length) Ca.add('<path d="' + Na.map(function (Oa) { return "M" + p(Oa[0] + Fa) + " " + p(Oa[1] + Ga) + "L" + p(Oa[2] + Fa) + " " + p(Oa[3] + Ga); }).join("") + '" fill="none" stroke="#000" stroke-width="0.35" stroke-linecap="round" data-cam="ESC-FORTE"/>'); return Ha;
}
function ea(Ca, Da, Ea, Fa) {
var Ga = Ca.D, Ha = c(), Ia = 1000 / Ea.escala, Ja = ba(Ea, Fa), Ka = Ea.base - 0.32, La = Ea.topo + Math.max(1.25, Ea.altG + 0.15), Ma = Ja.B, Na = Ea.I, Oa = o(Ea.K.p, 0.28), Pa = o(Ea.K.e, 0.17); Ha.escalaCota(Ga, Ea.escala);
function Qa(jb) { return (jb[0] * Ma.u[0] + jb[1] * Ma.u[2] - Ja.u0) * Ia; } function Ra(jb) { return (La - jb) * Ia; }
var Sa = L(Ea.c).concat(R(Da, Ja.R, Ka, La)); Ea.guardas.concat(Ea.doVao).forEach(function (jb) { if (Ea.guardaDoCorte && Ea.guardaDoCorte(jb, Fa)) return; Sa = Sa.concat(M(jb, function (kb) { return w(kb, Fa.olho) <= Ja.D + 0.01; })); });
da(Ga, Sa, { base: Ma, k: Ia, corteD: Ja.D, janela: { u0: Ja.u0, u1: Ja.u1, v0: Ka, v1: La } }, 0, 0);
var Ta = (Ja.u1 - Ja.u0) * Ia, Ua = [{ y: Ea.base }, { y: Ea.topo }], Va = [], Wa = [], Xa = 0;
if (!Ea.rampa) m(Na.lances).forEach(function (jb) {
var kb = V(jb), lb = U(kb, Fa.e), mb = Math.abs(w([jb.x - Fa.p[0], jb.z - Fa.p[1]], Fa.olho)), nb = lb && mb < jb.largura / 2 - 0.01, ob, pb = fa(Ea, jb, Pa); Xa++;
if (!lb) return; for (ob = 1; ob < jb.k; ob++) { var qb = (ob - 0.5) * Oa, rb = [jb.x + qb * kb[0], jb.z + qb * kb[1]], sb = Math.min(2.2, Pa * Ia * 0.38); Ga.texto(Qa(rb), Ra(jb.y + ob * Pa) + (Ea.mat ? -0.8 : sb + 0.9), String(pb + ob), sb, { al: "C", semCaixa: true, peso: nb ? 0.08 : 0 }); }
Va.push({ y0: jb.y, y1: jb.y + jb.k * Pa, k: jb.k, x: Qa([jb.x, jb.z]) }); if (nb) Wa.push([Qa([jb.x, jb.z]), Qa([jb.x + (jb.k - 1) * Oa * kb[0], jb.z + (jb.k - 1) * Oa * kb[1]]), jb.k - 1]); Ua.push({ y: jb.y });
});
m(Na.prismas).forEach(function (jb) { if (jb.papel === "patamar") Ua.push({ y: jb.y1 }); if (jb.papel !== "degrau") return; var kb = [0, 0]; jb.pts.forEach(function (mb) { kb[0] += mb.x / jb.pts.length; kb[1] += mb.z / jb.pts.length; }); var lb = ga(jb.pts.map(function (mb) { return [mb.x, mb.z]; }), Fa); if (lb.length > 1) { Ga.texto((Qa(lb[0]) + Qa(lb[1])) / 2, Ra(jb.y1) + (jb.y1 - jb.y0 > 0.1 ? 2.8 : -0.7), String(jb.n), 2, { al: "C", semCaixa: true, peso: 0.08 }); return; } if (w(kb, Fa.olho) > Ja.D - 0.12 || /leque/.test(Ea.par.forma) || Na.geo && Na.geo.centro && Math.abs(w([kb[0] - Na.geo.centro.x, kb[1] - Na.geo.centro.z], Fa.e)) < Na.geo.ri + 0.08) return; Ga.texto(Qa(kb), Ra(jb.y1) - 0.7, String(jb.n), 1.8, { al: "C", semCaixa: true }); });
m(Na.patamares).concat(Na.patamar ? [Na.patamar] : []).forEach(function (jb) { Ua.push({ y: jb.y1 }); });
if (!Ea.rampa) {
Va.sort(function (jb, kb) { return jb.y0 - kb.y0; }); var Ya = [Ea.base], Za = []; Va.forEach(function (jb) { if (Math.abs(jb.y0 - Ya[Ya.length - 1]) > 0.02) { Za.push(Ha.cotaTxt(jb.y0 - Ya[Ya.length - 1])); Ya.push(jb.y0); } Ya.push(jb.y1); Za.push(jb.k + " x " + t(Pa) + " = " + Ha.cotaTxt(jb.y1 - jb.y0)); }); if (Ea.topo - Ya[Ya.length - 1] > 0.02) { Za.push(Ha.cotaTxt(Ea.topo - Ya[Ya.length - 1])); Ya.push(Ea.topo); }
if (Va.length) { Ga.cadeia(Ya.map(function (jb) { return [0, Ra(jb)]; }), 6, Za, { desde: Ya.map(function () { return 1; }) }); Ga.cadeia([[0, Ra(Ea.base)], [0, Ra(Ea.topo)]], 13, [Ha.cotaTxt(Ea.topo - Ea.base)], { desde: [7, 7] }); } else Ga.cadeia([[0, Ra(Ea.base)], [0, Ra(Ea.topo)]], 6, [(o(Ea.K.n, 0)) + " x " + t(Pa) + " = " + Ha.cotaTxt(Ea.topo - Ea.base)], { desde: [1, 1] });
if (Wa.length) { var _a = ha(Ea, Fa, Qa), $a = [], ab = []; Wa.forEach(function (jb) { $a.push(jb[0], jb[1]); }); _a.forEach(function (jb) { $a.push(jb[0], jb[1]); }); $a = $a.sort(function (jb, kb) { return jb - kb; }).filter(function (jb, kb, lb) { return !kb || jb - lb[kb - 1] > 0.6; }); for (var bb = 0; bb + 1 < $a.length; bb++) { var cb = Wa.filter(function (jb) { return Math.abs(Math.min(jb[0], jb[1]) - $a[bb]) < 0.7 && Math.abs(Math.max(jb[0], jb[1]) - $a[bb + 1]) < 0.7; })[0]; ab.push(cb ? cb[2] + " x " + t(Oa) + " = " + Ha.cotaTxt(($a[bb + 1] - $a[bb]) / Ia) : Ha.cotaTxt(($a[bb + 1] - $a[bb]) / Ia)); } Ga.cadeia($a.map(function (jb) { return [jb, Ra(Ka)]; }), -5.5, ab, {}); }
else { var db = ha(Ea, Fa, Qa); db = [Math.min.apply(null, db.map(function (jb) { return jb[0]; })), Math.max.apply(null, db.map(function (jb) { return jb[1]; }))]; if (isFinite(db[0]) && isFinite(db[1])) Ga.cadeia([[db[0], Ra(Ka)], [db[1], Ra(Ka)]], -5.5, [Ha.cotaTxt((db[1] - db[0]) / Ia)], {}); }
var eb = ja(Da, Ea, Fa); if (eb) { var fb = Qa(eb.p); Ga.cadeia([[fb, Ra(eb.y0)], [fb, Ra(eb.y1)]], 0, [""], {}); var gb = "livre " + Ha.cotaTxt(eb.y1 - eb.y0), hb = Ha.largTexto(gb, 2.2) + 1.4, ib = Ra(eb.y0 + (eb.y1 - eb.y0) * 0.62); Ga.fundo(fb - hb / 2, ib - 2.6, hb, 3.6, "#fff"); Ga.texto(fb, ib, gb, 2.2, { al: "C", semCaixa: true }); }
} else ia(Ga, Ea, Fa, Qa, Ra, Ka, Ia);
if (!Ea.rampa && !Wa.length && !m(Na.prismas).some(function (jb) { return jb.papel === "degrau"; })) ia(Ga, Ea, Fa, Qa, Ra, Ka, Ia);
Ua = Ua.sort(function (jb, kb) { return jb.y - kb.y; }).filter(function (jb, kb, lb) { return !kb || jb.y - lb[kb - 1].y > 0.05; }); Ua.forEach(function (jb) { Ga.linha(Ta, Ra(jb.y), Ta + 4, Ra(jb.y), "ESC-FINA"); Ga.nivel(Ta + 5.5, Ra(jb.y), Ha.nivelTxt(jb.y), 1); });
}
function fa(Ca, Da, Ea) { return Math.round((Da.y - Ca.base) / Ea); }
function ga(Ca, Da) { var Ea = [], Fa; for (Fa = 0; Fa < Ca.length; Fa++) { var Ga = Ca[Fa], Ha = Ca[(Fa + 1) % Ca.length], Ia = w([Ga[0] - Da.p[0], Ga[1] - Da.p[1]], Da.olho), Ja = w([Ha[0] - Da.p[0], Ha[1] - Da.p[1]], Da.olho); if ((Ia > 0) !== (Ja > 0)) { var Ka = Ia / (Ia - Ja); Ea.push([Ga[0] + (Ha[0] - Ga[0]) * Ka, Ga[1] + (Ha[1] - Ga[1]) * Ka]); } } return Ea; }
function ha(Ca, Da, Ea) { var Fa = [], Ga = Ca.I; function Ha(Ia) { var Ja = ga(Ia.map(function (La) { return [La.x, La.z]; }), Da); if (Ja.length > 1) { var Ka = Ja.map(Ea); Fa.push([Math.min.apply(null, Ka), Math.max.apply(null, Ka)]); } } m(Ga.prismas).forEach(function (Ia) { if (Ia.papel === "patamar" || Ia.papel === "degrau") Ha(Ia.pts); }); m(Ga.patamares).concat(Ga.patamar ? [Ga.patamar] : []).forEach(function (Ia) { Ha(Ia.pts); }); return Fa; }
function ia(Ca, Da, Ea, Fa, Ga, Ha, Ia) {
var Ja = c(), Ka = []; Da.pegada.forEach(function (La) { var Ma = ga(La, Ea); if (Ma.length > 1) Ma.forEach(function (Na) { Ka.push(Fa(Na)); }); }); Ka = Ka.sort(function (La, Ma) { return La - Ma; }).filter(function (La, Ma, Na) { return !Ma || La - Na[Ma - 1] > 0.4; }); if (Ka.length < 2) return;
Ca.cadeia(Ka.map(function (La) { return [La, Ga(Ha)]; }), -5.5, Ka.slice(1).map(function (La, Ma) { var Na = (La - Ka[Ma]) / Ia, Oa = o(Da.par.largura, 0); return Ja.cotaTxt(Math.abs(Na - Oa) < 0.02 ? Oa : Na); }), {});
}
function ja(Ca, Da, Ea) {
var Fa = null, Ga = o(Da.K.p, 0.28), Ha = o(Da.K.e, 0.17), Ia = m(Ca.estado.caixas).filter(function (Ka) { return Ka && Ka.tipo === "laje" && P(Ka) > Da.base + 1 && P(Ka) < Da.topo + 0.01; }), Ja = i()._int.dentro;
m(Da.I.lances).forEach(function (Ka) { var La = V(Ka); if (!U(La, Ea.e) || Math.abs(w([Ka.x - Ea.p[0], Ka.z - Ea.p[1]], Ea.olho)) > Ka.largura / 2 - 0.01) return; for (var Ma = 1; Ma < Ka.k; Ma++) { var Na = (Ma - 0.5) * Ga, Oa = [Ka.x + Na * La[0], Ka.z + Na * La[1]], Pa = Ka.y + Ma * Ha; Ia.forEach(function (Qa) { var Ra = Qa.contorno ? Qa.contorno.map(function (Ta) { return [Ta.x, Ta.z]; }) : O(Qa); if (!Ja(Oa, Ra) || m(Qa.furos).some(function (Ta) { return Ja(Oa, m(Ta.pts || Ta).map(function (Ua) { return [Ua.x, Ua.z]; })); })) return; var Sa = P(Qa); if (Sa > Pa && (!Fa || Sa - Pa < Fa.y1 - Fa.y0)) Fa = { p: Oa, y0: Pa, y1: Sa }; }); } });
return Fa;
}
function ka(Ca, Da, Ea) {
var Fa = Ca.D, Ga = c(), Ha = 1000 / Ea.escala, Ia = Ea.I, Ja = o(Ea.K.comprimentoSegmento, 0), Ka = o(Ea.K.h, 0), La = 0, Ma = [], Na = 0.8, Oa = [], Pa = m(Ia.patamares), Qa = Ea.topo + 1.35, Ra = Ea.base - 0.3, Sa = [], Ta = o(Ea.par.espessura, 0.12); Ga.escalaCota(Fa, Ea.escala); function Ua(db) { return (db + Na) * Ha; } function Va(db) { return (Qa - db) * Ha; }
function Wa(db) { Fa.add('<polygon points="' + db.map(function (eb) { return p(eb[0]) + "," + p(eb[1]); }).join(" ") + '" fill="' + B[Ea.par.material === "aco" ? "aco" : "concreto"] + '" stroke="none"/>'); }
m(Ia.lances).forEach(function (db, eb) {
var fb = o(db.y, Ea.base + eb * Ka), gb = db.perfil && !db.curvo ? db.perfil.map(function (ob) { return [Ua(La + ob.u), Va(fb + ob.y)]; }) : [[Ua(La), Va(fb)], [Ua(La + Ja), Va(fb + Ka)], [Ua(La + Ja), Va(fb + Ka - Ta)]].concat(fb - Ta < Ea.base && Ka > 0 ? [[Ua(La + Ja * Math.max(0, Math.min(1, (Ta - (fb - Ea.base)) / Ka))), Va(Ea.base)], [Ua(La), Va(Ea.base)]] : [[Ua(La), Va(fb - Ta)]]); Wa(gb); Fa.poli(gb, "ESC-FORTE", true); Ma.push({ s: La, y: fb, l: db }); Oa.push(La, La + Ja); Sa.push(Ga.cotaTxt(Ja));
var hb = Va(fb + Ka / 2) + Ta * Ha + 5.4; if (Math.abs(hb - 1 - Va(Ea.base)) < 3) hb = Va(Ea.base) + 4; Fa.texto(Ua(La + Ja / 2), hb, "i = " + r(o(Ea.K.inclinacao, 0), 2) + "%", 2.5, { al: "C", peso: 0.1 }); La += Ja;
var ib = Pa[eb]; if (eb < Ia.lances.length - 1) { var jb = db.curvo ? null : V(db), kb = o(Ea.par.patamar, 1.2); if (ib && jb) { var lb = ib.pts.map(function (ob) { return w([ob.x, ob.z], jb); }); kb = Math.max.apply(null, lb) - Math.min.apply(null, lb); } var mb = fb + Ka, nb = [[Ua(La), Va(mb)], [Ua(La + kb), Va(mb)], [Ua(La + kb), Va(mb - Ta)], [Ua(La), Va(mb - Ta)]]; Wa(nb); Fa.poli(nb, "ESC-FORTE", true); Sa.push(Ga.cotaTxt(kb)); La += kb; }
});
var Xa = La; Oa.push(Xa); Fa.linha(Ua(-Na), Va(Ea.base), Ua(0), Va(Ea.base), "ESC-FORTE"); Fa.linha(Ua(Xa), Va(Ea.topo), Ua(Xa + Na), Va(Ea.topo), "ESC-FORTE"); Fa.linha(Ua(0), Va(Ea.base), Ua(Xa + Na), Va(Ea.base), "ESC-OCULTA");
function Ya(db) { var eb = null; Ma.forEach(function (fb) { if (fb.l.curvo || eb != null) return; var gb = V(fb.l), hb = [db.x - fb.l.x, db.z - fb.l.z], ib = w(hb, gb), jb = Math.abs(w(hb, [-gb[1], gb[0]])); if (ib > -0.35 && ib < Ja + 0.35 && jb < fb.l.largura / 2 + 0.2) eb = { s: fb.s + ib, i: Ma.indexOf(fb) }; }); return eb; }
var Za = Ea.guardas.filter(function (db) { return !db.guarda.par.soCorrimao; })[0] || Ea.guardas[0], _a = Za ? Za.guarda.par : null;
if (_a) { Ma.forEach(function (db, eb) { var fb = db.y, gb = eb === Ma.length - 1; [[_a.soCorrimao ? 0 : _a.altura, "ESC-LINHA"], [o(_a.c1Altura, 0), "ESC-CORRIMAO"], [o(_a.c2Altura, 0), "ESC-CORRIMAO"]].forEach(function (hb) { if (!(hb[0] > 0)) return; var ib = hb[1] === "ESC-CORRIMAO" && !eb ? o(_a.cProlonga, 0) : 0, jb = hb[1] === "ESC-CORRIMAO" && gb ? o(_a.cProlonga, 0) : 0; if (ib) Fa.linha(Ua(db.s - ib), Va(fb + hb[0]), Ua(db.s), Va(fb + hb[0]), hb[1]); Fa.linha(Ua(db.s), Va(fb + hb[0]), Ua(db.s + Ja), Va(fb + Ka + hb[0]), hb[1]); if (jb) Fa.linha(Ua(db.s + Ja), Va(fb + Ka + hb[0]), Ua(db.s + Ja + jb), Va(fb + Ka + hb[0]), hb[1]); if (!gb) Fa.linha(Ua(db.s + Ja), Va(fb + Ka + hb[0]), Ua(Ma[eb + 1].s), Va(fb + Ka + hb[0]), hb[1]); }); });
var $a = []; Ea.guardas.forEach(function (db) { if (_a.soCorrimao) return; m(db.guarda.montantes).forEach(function (eb) { var fb = Ya(eb); if (!fb || fb.s < -0.02 || fb.s > Xa + 0.02 || $a.some(function (gb) { return Math.abs(gb - fb.s) < 0.25; })) return; $a.push(fb.s); Fa.linha(Ua(fb.s), Va(eb.y), Ua(fb.s), Va(eb.y + _a.altura), "ESC-FINA"); }); }); }
var ab = Oa.filter(function (db, eb) { return !eb || db - Oa[eb - 1] > 0.01; }); Fa.cadeia(ab.map(function (db) { return [Ua(db), Va(Ra)]; }), -5.5, Sa, {}); if (ab.length > 2) Fa.cadeia([[Ua(0), Va(Ra)], [Ua(Xa), Va(Ra)]], -12, [Ga.cotaTxt(Sa.reduce(function (db, eb) { return db + o(/^\./.test(eb) ? "0" + eb : eb, 0); }, 0))], { desde: [6.5, 6.5] });
var bb = Ma.map(function (db) { return db.y; }).concat([Ea.topo]); Fa.cadeia(bb.map(function (db) { return [0, Va(db)]; }), 6, bb.slice(1).map(function (db, eb) { return Ga.cotaTxt(db - bb[eb]); }), {}); if (bb.length > 2) Fa.cadeia([[0, Va(Ea.base)], [0, Va(Ea.topo)]], 12.5, [Ga.cotaTxt(Ea.topo - Ea.base)], { desde: [7, 7] });
var cb = null; bb.slice().sort(function (db, eb) { return db - eb; }).forEach(function (db) { var eb = Va(db); if (cb != null && cb - eb < 5.5) return; cb = eb; Fa.linha(Ua(Xa + Na), eb, Ua(Xa + Na) + 4, eb, "ESC-FINA"); Fa.nivel(Ua(Xa + Na) + 5.5, eb, Ga.nivelTxt(db), 1); });
}
function la(Ca) { return Ca.guardas.filter(function (Da) { return !Da.guarda.par.soCorrimao && m(Da.guarda.balaustres).length; })[0] || Ca.guardas[0] || null; }
function ma(Ca) { var Da = Ca.guarda.pts, Ea; for (Ea = 0; Ea + 1 < Da.length; Ea++) { var Fa = x(Da[Ea + 1].x - Da[Ea].x, Da[Ea + 1].z - Da[Ea].z); if (Fa > 0.4) return { a: Da[Ea], b: Da[Ea + 1], L: Fa, e: [(Da[Ea + 1].x - Da[Ea].x) / Fa, (Da[Ea + 1].z - Da[Ea].z) / Fa] }; } var Ga = Da[0], Ha = Da[Da.length - 1], Ia = x(Ha.x - Ga.x, Ha.z - Ga.z) || 1; return { a: Ga, b: Da[1], L: x(Da[1].x - Ga.x, Da[1].z - Ga.z) || 0.3, e: [(Da[1].x - Ga.x) / (x(Da[1].x - Ga.x, Da[1].z - Ga.z) || 1), (Da[1].z - Ga.z) / (x(Da[1].x - Ga.x, Da[1].z - Ga.z) || 1)], M: Ia }; }
function na(Ca, Da) { var Ea = [-Da.e[1], Da.e[0]], Fa = m(Ca.guarda.corrimaos).filter(function (Ha) { return x(Ha.b.x - Ha.a.x, Ha.b.z - Ha.a.z) > 0.2; })[0]; if (!Fa) return Ea; var Ga = w([(Fa.a.x + Fa.b.x) / 2 - Da.a.x, (Fa.a.z + Fa.b.z) / 2 - Da.a.z], Ea); return Ga < 0 ? [-Ea[0], -Ea[1]] : Ea; }
function oa(Ca, Da, Ea) {
var Fa = Ca.D, Ga = c(), Ha = la(Ea), Ia = Ha.guarda, Ja = Ia.par, Ka = ma(Ha), La = na(Ha, Ka), Ma = 1000 / 20, Na = { u: [La[1], 0, -La[0]], v: [0, -1, 0], d: [La[0], 0, La[1]] }, Oa = Ka.e[0] * Na.u[0] + Ka.e[1] * Na.u[2] > 0 ? 1 : -1; Ga.escalaCota(Fa, 20);
var Pa = o(Ja.cProlonga, 0), Qa = Math.min(Ka.L + 0.15, Math.max(1.35, o(Ja.espac, 1.2) + 0.15)), Ra = (Ka.b.y - Ka.a.y) / Ka.L, Sa = Ka.a.x * Na.u[0] + Ka.a.z * Na.u[2], Ta = Oa > 0 ? Sa - Pa - 0.12 : Sa - Qa, Ua = Oa > 0 ? Sa + Qa : Sa + Pa + 0.12, Va = Ka.a.y - o(Ea.K.e, 0.05) - 0.12, Wa = Ka.a.y + Math.max(0, Ra) * Qa + o(Ja.altura, 1) + 0.10;
function Xa(kb) { return (Sa + Oa * kb - Ta) * Ma; } function Ya(kb) { return (Wa - kb) * Ma; } function Za(kb, lb) { var mb = [kb - Ka.a.x, lb - Ka.a.z], nb = w(mb, Ka.e); return nb > -Pa - 0.1 && nb < Ka.L + 0.03 && Math.abs(w(mb, [-Ka.e[1], Ka.e[0]])) < 0.14 ? nb : null; }
var _a = L(Ea.c).concat(M(Ha, function (kb, lb) { return Za(kb[0], kb[1]) != null && (!lb || Za(lb.a.x, lb.a.z) != null && Za(lb.b.x, lb.b.z) != null); })), $a = w([Ka.a.x, Ka.a.z], La) + Math.min(0.05, o(Ea.par.largura, 1) / 4);
da(Fa, _a, { base: Na, k: Ma, corteD: $a, janela: { u0: Ta, u1: Ua, v0: Va, v1: Wa } }, 0, 0);
var ab = Oa > 0 ? 0 : (Ua - Ta) * Ma, bb = Oa > 0 ? 1 : -1, cb = []; if (Ja.c2Altura) cb.push(Ja.c2Altura); if (Ja.c1Altura) cb.push(Ja.c1Altura); if (!Ja.soCorrimao) cb.push(Ja.altura); cb.sort(function (kb, lb) { return kb - lb; });
cb.forEach(function (kb, lb) { Fa.linha(ab, Ya(Ka.a.y + kb), ab - bb * (6 + lb * 6), Ya(Ka.a.y + kb), "ESC-CHAMA"); Fa.cadeia([[ab, Ya(Ka.a.y)], [ab, Ya(Ka.a.y + kb)]], bb * -(5 + lb * 6) * -1, [Ga.cotaTxt(kb)], { semExt: true }); }); Fa.linha(ab, Ya(Ka.a.y), ab - bb * (6 + (cb.length - 1) * 6), Ya(Ka.a.y), "ESC-CHAMA");
if (Pa) { var db = Xa(-Pa), eb = Xa(0), fb = Ya(Ka.a.y + o(Ja.c1Altura, 0.92)); Fa.cadeia([[Math.min(db, eb), fb], [Math.max(db, eb), fb]], 5, [Ga.cotaTxt(Pa)], {}); }
var gb = m(Ia.montantes).map(function (kb) { return Za(kb.x, kb.z); }).filter(function (kb) { return kb != null && kb > -0.01 && kb <= Math.min(Ka.L, Qa) + 0.01; }).sort(function (kb, lb) { return kb - lb; }); if (gb.length > 1) Fa.cadeia([gb[0], gb[1]].map(Xa).sort(function (kb, lb) { return kb - lb; }).map(function (kb) { return [kb, Ya(Va)]; }), -5.5, [Ga.cotaTxt(gb[1] - gb[0])], {});
var hb = m(Ia.balaustres).map(function (kb) { return Za(kb.x, kb.z); }).filter(function (kb) { return kb != null && kb > 0 && kb < Ka.L; }).sort(function (kb, lb) { return kb - lb; }), ib = [];
if (!Ja.soCorrimao) ib.push("Montante de " + u(Ja.secMontante) + " x " + u(Ja.secMontante) + " mm a cada " + r(o(gb.length > 1 ? gb[1] - gb[0] : Ja.espac, 1.2), 2) + " m"); if (hb.length > 1) ib.push("Balaústre de 12,7 mm, vão livre de " + s(Math.max(hb[1] - hb[0] - 0.0127, 0)) + " cm (no máximo " + s(Ja.balaustre) + " cm, NBR 14718)"); if (Ja.c1Altura) ib.push("Corrimão duplo de 40 mm, contínuo, com " + s(Pa) + " cm além do primeiro e do último degrau (" + z + "6.9.3.2)"); if (Ja.guia) ib.push("Guia de balizamento de " + s(Ja.guia) + " cm (" + z + "6.6.3)");
var jb = (Wa - Va) * Ma + 13; ib.forEach(function (kb) { g().quebrar(kb, 2.2, Math.max(78, (Ua - Ta) * Ma)).forEach(function (lb) { Fa.texto(0, jb, lb, 2.2, {}); jb += 3.2; }); });
}
function pa(Ca, Da, Ea) {
var Fa = Ca.D, Ga = c(), Ha = la(Ea), Ia = Ha.guarda.par, Ja = 100, Ka = Math.max(o(Ia.soCorrimao ? 0 : Ia.altura, 0), o(Ia.c1Altura, 0)) + 0.08, La = o(Ia.secMontante, 0.04), Ma = o(Ia.secCorrimao, 0.05), Na = Math.abs(o(Ia.c1Desloc, 0.08)), Oa = !!Ia.soCorrimao, Pa = Oa ? o(null, 0.10) : Na, Qa = 0.30, Ra = 0.02; Ga.escalaCota(Fa, 10);
function Sa(ab) { return (Qa + ab) * Ja; } function Ta(ab) { return (Ka - ab) * Ja; } function Ua(ab, bb, cb, db, eb, fb) { Fa.fundo(Sa(ab), Ta(db), (bb - ab) * Ja, (db - cb) * Ja, eb); Fa.ret(Sa(ab), Ta(db), (bb - ab) * Ja, (db - cb) * Ja, fb || "ESC-LINHA"); }
Ua(-0.12, 0.42, -0.10, 0, B[Ea.par.material === "aco" ? "aco" : Ea.par.material === "madeira" ? "madeira" : "concreto"], "ESC-FORTE");
if (Oa) { Ua(-0.15, 0, 0, Ka - 0.02, B.parede, "ESC-FORTE"); } else { Ua(-La / 2, La / 2, 0, Ia.altura - Ma / 2, "#e4e8ec"); Ua(-Ma / 2, Ma / 2, Ia.altura - Ma / 2, Ia.altura + Ma / 2, "#aab4bf", "ESC-FORTE"); }
if (Ia.guia) Ua(-Ia.guia / 2, Ia.guia / 2, 0, Ia.guia, B.concreto, "ESC-FORTE");
var Va = Oa ? 0 : La / 2, Wa = [Ia.c1Altura, Ia.c2Altura].filter(function (ab) { return ab > 0; });
Wa.forEach(function (ab) { Fa.poli([[Sa(Va), Ta(ab - 0.05)], [Sa(Pa), Ta(ab - 0.05)], [Sa(Pa), Ta(ab - Ra)]], "ESC-FORTE", false); Fa.add('<circle cx="' + p(Sa(Pa)) + '" cy="' + p(Ta(ab)) + '" r="' + p(Ra * Ja) + '" fill="#aab4bf"/>'); Fa.circ(Sa(Pa), Ta(ab), Ra * Ja, "ESC-FORTE"); });
var Xa = Sa(0.42); Wa.slice().reverse().concat(Oa ? [] : [Ia.altura]).forEach(function (ab, bb) { Fa.linha(Sa(ab === Ia.altura ? Ma / 2 : Pa + Ra), Ta(ab), Xa + 6 + bb * 6.5, Ta(ab), "ESC-CHAMA"); Fa.cadeia([[Xa, Ta(0)], [Xa, Ta(ab)]], -(5 + bb * 6.5), [Ga.cotaTxt(ab)], { semExt: true }); });
if (Wa.length) { var Ya = Wa[0], Za = Ta(Ya); Fa.cadeia([[Sa(Va), Za], [Sa(Pa - Ra), Za], [Sa(Pa + Ra), Za]], 9 + (Ka - Ya) * Ja, [u(Pa - Ra - Va), u(2 * Ra)], {}); }
var _a = ["Tubo de " + u(2 * Ra) + " mm, com " + u(Pa - Ra - Va) + " mm livres até " + (Oa ? "a parede" : "o guarda-corpo") + " (" + z + "4.6.5)", "Suporte por baixo do tubo: a mão corre sem interrupção", "Medidas do tubo e da folga em mm"], $a = Ta(-0.10) + 6; _a.forEach(function (ab) { g().quebrar(ab, 2.2, 74).forEach(function (bb) { Fa.texto(0, $a, bb, 2.2, {}); $a += 3.2; }); });
}
function qa(Ca, Da, Ea) {
var Fa = Ca.D, Ga = c(), Ha = Ea.K, Ia = o(Ha.e, 0.17), Ja = o(Ha.p, 0.28), Ka = 100, La = o(Ea.par.espessura, 0.12), Ma = Ea.par.material === "aco", Na = Ea.par.material === "madeira", Oa = o(Ea.par.revPiso, 0), Pa = o(Ea.par.revEspelho, 0), Qa = 2 * Ia + 0.02, Ra; Ga.escalaCota(Fa, 10); function Sa(mb) { return mb * Ka; } function Ta(mb) { return (Qa - mb) * Ka; }
var Ua = Ma || Na, Va = Ea.par.forma === "caracol";
if (!Ua) {
var Wa = Math.sqrt(Ia * Ia + Ja * Ja), Xa = La * Wa / Ja, Ya = [[0, 0], [0, Ia], [Ja, Ia], [Ja, 2 * Ia], [2 * Ja, 2 * Ia], [2 * Ja, 2 * Ia - Ia - Xa + Ia], [0, -Xa]]; Ya[5] = [2 * Ja, Ia * 2 - Ia - Xa + 0]; Ya[5][1] = Ia * 2 - Xa - 0; Ya[6] = [0, -Xa]; Ya[5][1] = -Xa + 2 * Ia; var Za = Ya.map(function (mb) { return [Sa(mb[0]), Ta(mb[1])]; });
Fa.add('<polygon points="' + Za.map(function (mb) { return p(mb[0]) + "," + p(mb[1]); }).join(" ") + '" fill="' + B.concreto + '" stroke="none"/>'); Fa.poli(Za.slice(0, 5), "ESC-FORTE", false); Fa.linha(Za[5][0], Za[5][1], Za[6][0], Za[6][1], "ESC-FORTE");
[[Za[4], Za[5]], [Za[6], Za[0]]].forEach(function (mb) { Fa.linha(mb[0][0], mb[0][1], mb[1][0], mb[1][1], "ESC-OCULTA"); });
var _a = Ia / Wa, $a = -Ja / Wa, ab = [Ja * 0.62, Ia * 0.62 - 0], bb = [ab[0], ab[1]], cb = [ab[0] + _a * La, ab[1] + $a * La]; void bb; var db = [Ja, Ia], eb = [Ja + _a * La, Ia + $a * La]; Fa.cadeia([[Sa(db[0]), Ta(db[1])], [Sa(eb[0]), Ta(eb[1])]], 0, [s(La)], {}); void cb;
} else for (Ra = 0; Ra < 2; Ra++) { var fb = 0.0063, gb = Na ? 0.04 : fb, hb = Ra * Ja, ib = (Ra + 1) * Ia; Fa.fundo(Sa(hb - (Na ? 0.02 : 0)), Ta(ib), (Ja + 0.02) * Ka, Math.max(0.5, gb * Ka), B[Ma ? "aco" : "madeira"]); Fa.ret(Sa(hb - (Na ? 0.02 : 0)), Ta(ib), (Ja + 0.02) * Ka, Math.max(0.5, gb * Ka), "ESC-LINHA"); if (!Va) { Fa.fundo(Sa(hb), Ta(ib - gb), Math.max(0.5, gb * Ka), (Ia - gb) * Ka, B[Ma ? "aco" : "madeira"]); Fa.ret(Sa(hb), Ta(ib - gb), Math.max(0.5, gb * Ka), (Ia - gb) * Ka, "ESC-LINHA"); } }
if (Oa) for (Ra = 0; Ra < 2; Ra++) { Fa.fundo(Sa(Ra * Ja), Ta((Ra + 1) * Ia + Oa), Ja * Ka, Oa * Ka, "#efe6d6"); Fa.ret(Sa(Ra * Ja), Ta((Ra + 1) * Ia + Oa), Ja * Ka, Oa * Ka, "ESC-LINHA"); } if (Pa) for (Ra = 0; Ra < 2; Ra++) { Fa.fundo(Sa(Ra * Ja - Pa), Ta((Ra + 1) * Ia), Pa * Ka, Ia * Ka, "#efe6d6"); Fa.ret(Sa(Ra * Ja - Pa), Ta((Ra + 1) * Ia), Pa * Ka, Ia * Ka, "ESC-LINHA"); }
for (Ra = 0; Ra < 2; Ra++) Fa.fundo(Sa(Ra * Ja), Ta((Ra + 1) * Ia + Oa) - 0.9, 3, 0.9, "#111");
var jb = Ta(2 * Ia) - 6; Fa.cadeia([[Sa(0), Ta(2 * Ia)], [Sa(Ja), Ta(2 * Ia)], [Sa(2 * Ja), Ta(2 * Ia)]], 7, [s(Ja), s(Ja)], { desde: [1, 1, 1] }); void jb; Fa.cadeia([[0, Ta(0)], [0, Ta(Ia)], [0, Ta(2 * Ia)]], 7, [s(Ia), s(Ia)], {});
var kb = ["2 espelhos + 1 piso = " + r((2 * Ia + Ja) * 100, 1) + " cm", "Faixa antiderrapante e contrastante na borda de cada degrau"]; if (!Ua) kb.push("Espessura da laje da escada: " + s(La) + " cm"); if (Ma) kb.push("Piso em chapa dobrada" + (Va ? ", sem espelho" : ", com espelho fechado")); if (Oa) kb.push("Revestimento do piso: " + s(Oa) + " cm" + (Ea.par.matPiso ? ", " + Ea.par.matPiso : "")); kb.push("Medidas em cm"); var lb = Ta(Ua ? -0.02 : -La * Math.sqrt(Ia * Ia + Ja * Ja) / Ja) + 6; kb.forEach(function (mb) { Fa.texto(0, lb, mb, 2.2, {}); lb += 3.2; });
}
function ra(Ca, Da, Ea) {
var Fa = Ca.D, Ga = Math.atan2(-Ea.d[0] * 0.75 - Ea.r[0] * Ea.g * 0.8, -Ea.d[1] * 0.75 - Ea.r[1] * Ea.g * 0.8), Ha = k().axono(Ga, 0.5), Ia = L(Ea.c); Ea.guardas.forEach(function (La) { Ia = Ia.concat(M(La)); }); var Ja = k().janelaDe(Ia, { base: Ha }, 0.03), Ka = Math.min(115 / (Ja.u1 - Ja.u0), 115 / (Ja.v1 - Ja.v0), 40); h()._int.real(Fa, Ia, { base: Ha, k: Ka, janela: Ja, px: 7 }, 0, 0); ca(Fa, 0, 0, (Ja.u1 - Ja.u0) * Ka, (Ja.v1 - Ja.v0) * Ka);
}
function sa(Ca, Da) {
var Ea = [], Fa = Da.c.medidas || {}, Ga = Da.nomes.length, Ha = Da.I; function Ia(Ta, Ua, Va, Wa) { if (!(Va > 0)) return; Ea.push([Ta, Ua, r(Va * Ga, Wa == null ? 2 : Wa)]); } var Ja = Da.mat;
if (Da.rampa) { Ia("Concreto da rampa", "m³", Ja === "aco" ? 0 : o(Fa.volume, 0)); Ia("Piso da rampa e dos patamares", "m²", o(Fa.area, 0)); } else { Ia("Espelhos", "un", o(Fa.espelhos, Da.K.n), 0); if (!Ja) { Ia("Concreto da escada", "m³", o(Fa.volume, 0)); Ia("Forma", "m²", o(Fa.areaForma, 0)); } Ia("Piso dos degraus e patamares", "m²", o(Fa.area, 0)); if (Da.par.forma !== "caracol") Ia("Espelhos, área", "m²", o(Fa.areaEspelho, 0)); }
if (Ja === "aco" && o(Fa.massa, o(Ha.massa, 0))) Ia("Aço do corpo", "kg", o(Fa.massa, o(Ha.massa, 0)), 0);
var Ka = 0, La = 0, Ma = 0; Da.guardas.forEach(function (Ta) { var Ua = o(Ta.medidas && Ta.medidas.comprimento, 0); if (!Ta.guarda.par.soCorrimao) Ka += Ua; m(Ta.guarda.corrimaos).forEach(function (Va) { La += Math.sqrt(Math.pow(Va.b.x - Va.a.x, 2) + Math.pow(Va.b.y - Va.a.y, 2) + Math.pow(Va.b.z - Va.a.z, 2)); }); }); Da.doVao.forEach(function (Ta) { Ma += o(Ta.medidas && Ta.medidas.comprimento, 0); });
Ia("Guarda-corpo ao longo da subida", "m", Ka); Ia("Guarda-corpo em volta do vão", "m", Ma); Ia("Corrimão, tubo de 40 mm", "m", La); if (Ha.vao) { var Na = 0, Oa = Ha.vao; for (var Pa = 0; Pa < Oa.length; Pa++) { var Qa = Oa[Pa], Ra = Oa[(Pa + 1) % Oa.length]; Na += Qa.x * Ra.z - Ra.x * Qa.z; } Ia("Vão aberto na laje", "m²", Math.abs(Na / 2)); } var Sa = Da.tatil.filter(function (Ta) { return /piso-tatil/.test(Ta.famId); }).length; if (Sa) Ia("Faixa de piso tátil de alerta", "un", Sa, 0);
return Ea;
}
function ta(Ca) {
var Da = ["Medidas em metros, salvo indicação. Níveis e alturas contados do piso acabado."], Ea = Ca.S.filter(function (Ga) { return !Ga.rampa; }), Fa = Ca.S.filter(function (Ga) { return Ga.rampa; });
if (Ea.length) Da.push("Todos os espelhos e pisos da mesma escada têm a mesma medida. Conferir o desnível acabado na obra antes da forma.");
Da.push("Corrimão duplo a 0,92 m e 0,70 m do piso, dos dois lados, contínuo e com 30 cm além das pontas (" + z + "6.9.3.2)."); if (Ca.S.some(function (Ga) { return Ga.guardas.some(function (Ha) { return !Ha.guarda.par.soCorrimao; }); })) Da.push("Guarda-corpo com vão livre entre elementos de no máximo 11 cm (NBR 14718). O fabricante apresenta o cálculo e o ensaio da peça.");
if (Ca.S.some(function (Ga) { return Ga.tatil.length; })) Da.push("Piso tátil de alerta no começo e no fim, em cor contrastante (NBR 16537:2024)."); if (Fa.length) Da.push("Piso da rampa firme, regular e antiderrapante, com inclinação transversal de no máximo 2% (3% fora do prédio) (" + z + "6.6.2.3).");
if (Ca.S.some(function (Ga) { return Ga.par.material === "aco"; })) Da.push("Estrutura de aço: seção do perfil definida no projeto estrutural."); if (Ca.S.some(function (Ga) { return !Ga.mat; })) Da.push("Armadura e apoios conforme o projeto estrutural."); return Da;
}
function ua(Ca) {
var Da = [], Ea = Ca.campos; function Fa(Ga, Ha, Ia, Ja) { Da.push({ nivel: Ga, texto: Ha, fonte: Ia || "", ids: Ja || [] }); }
Ca.todas.forEach(function (Ga) { Ga.quadro.forEach(function (Ha) { if (Ha.ok === false) Fa("erro", Ga.titulo + " (" + Ga.id + "): " + Ha.item.charAt(0).toLowerCase() + Ha.item.slice(1) + " de " + Ha.projeto + ", exigido " + Ha.exigido + ".", Ha.fonte, [Ga.id]); }); if (Ga.modelo && Ga.modelo.rota === false) Fa("aviso", Ga.titulo + " (" + Ga.id + "): não serve como rota acessível. " + n(Ga.modelo.saida), "", [Ga.id]); if (!Ga.guardas.length && o(Ga.par.desnivel, 0) > 0.19) Fa("erro", Ga.titulo + " (" + Ga.id + "): está sem corrimão. Refaça pela tela Escadas e rampas.", z + "6.9", [Ga.id]); i().exigencias(Ga.modelo).forEach(function (Ha) { if (Ha[3] == null) Fa("conferir", Ga.titulo + " (" + Ga.id + "): " + Ha[0].charAt(0).toLowerCase() + Ha[0].slice(1) + ", exigido " + Ha[1] + ": " + Ha[2] + ".", Ha[4], [Ga.id]); }); if (Ga.par.material === "aco") Fa("conferir", Ga.titulo + " (" + Ga.id + "): a bitola do aço é de partida. Peça o cálculo da estrutura.", "", [Ga.id]); });
if (Ca.todas.some(function (Ga) { return !Ga.rampa; })) Fa("conferir", "Altura livre de 2,10 m sobre os degraus: critério da casa. Confira o código de obras do município.");
Fa("conferir", "Faixa contrastante na borda do degrau: a largura da NBR 9050, 5.4.4, precisa ser conferida na norma."); [["proprietario", "o proprietário"], ["rt", "o responsável técnico"], ["local", "o endereço"], ["municipio", "o município"]].forEach(function (Ga) { if (!Ea[Ga[0]]) Fa("falta", "Preencha " + Ga[1] + ": o campo saiu em branco no carimbo."); }); return Da;
}
var va = [{ id: "A1", w: 841, h: 594 }, { id: "A0", w: 1189, h: 841 }], wa = { e: 25, o: 10 };
function xa(Ca) { return { ok: false, folhas: [], avisos: [Ca], motivo: Ca }; }
function ya(Ca, Da) {
var Ea = Da || {}, Fa = D(Ea.escadas), Ga = b("ArqPranchas", "./arqpranchas.js"); if (!Ga || !Ga._cad || !c() || !d() || !e() || !f() || !h() || !i() || !j() || !k() || !l() || !X()) return xa("Os motores das folhas de escada não carregaram. Feche e abra o programa de novo.");
var Ha = m(Ca && Ca.estado && Ca.estado.caixas).filter(function (Ka) { return Ka && ((Ka.tipo === "escada" && Ka.escada && Ka.escada.calc) || (Ka.tipo === "rampa" && Ka.rampa && Ka.rampa.calc)) && (!Fa.ids.length || Fa.ids.indexOf(String(Ka.id)) >= 0); }); if (!Ha.length) return xa("Não há escada nem rampa no modelo. Coloque uma pela tela Escadas e rampas.");
var Ia = null, Ja = Ga._cad(Ca, Ea, { area: { x: 0, y: 0, w: 1140, h: 800 } }, function (Ka) { Ia = Aa(Ka, Ca, Ea, Fa, Ha); return Ia; }); if (!Ia) return { ok: false, folhas: [], avisos: m(Ja && Ja.avisos), motivo: m(Ja && Ja.avisos)[0] || "" };
Ia.avisos = m(Ja.avisos).filter(function (Ka) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao|taxa de ocupa|divisa do lote|as taxas e os recuos/i.test(Ka); }).filter(function (Ka, La, Ma) { return Ma.indexOf(Ka) === La; });
Ia.imagensPorChave = Ja.imagensPorChave || {}; Ia.jogo = "escadas"; Ia.tituloPdf = "Detalhe de escadas e rampas"; Ia.cliente = n(Ea.proprietario || Ea.contratante); return Ia;
}
function za(Ca, Da) {
if (Da.escala) return Da.escala; var Ea = Math.max(Ca.bb[2] - Ca.bb[0], Ca.bb[3] - Ca.bb[1]) + 1.5; if (Ca.rampa) Ea = Math.max(Ea, m(Ca.I.lances).length * (o(Ca.K.comprimentoSegmento, 0) + o(Ca.par.patamar, 0)) + 1.6); return y.filter(function (Fa) { return Fa !== 20 && Ea * 1000 / Fa <= (Ca.rampa ? 330 : 300); })[0] || [75, 100].filter(function (Fa) { return Ea * 1000 / Fa <= 760; })[0] || 100;
}
function Aa(Ca, Da, Ea, Fa, Ga) {
var Ha = d(), Ia = f()._int, Ja = E(Ea.padrao), Ka = [], La = Ia.CAR.w + 2, Ma = Ia.CAR.h + 2, Na = { estado: Da.estado, aval: Da.avaliarFam, B: Fa, L: b("IncAuto", "./incauto.js").leitura(Da.estado, Da.avaliarFam, {}) }; Ca.E = Ja;
var Oa = Na.campos = { obra: n(Ea.obra), ocupacao: "", local: Fa.local || n(Ea.local), bairro: Fa.bairro, municipio: Fa.municipio, uf: Fa.uf, proprietario: Fa.proprietario || n(Ea.proprietario), rt: Fa.rt || n(Ea.responsavel), registro: Fa.registro || n(Ea.registro), art: Fa.art, data: Fa.data || n(Ea.data) || Ia.dataHoje() };
Na.todas = Ga.map(function (cb) { return T(Na, cb); }); Na.S = []; Na.todas.forEach(function (cb) { var db = Na.S.filter(function (eb) { return eb.chave === cb.chave; })[0]; if (db) { db.nomes.push(cb.id); return; } cb.nomes = [cb.id]; Na.S.push(cb); }); Na.conferencia = ua(Na);
function Pa(cb, db, eb, fb) { var gb = c().novo(Ja, true), hb; Ca.D = gb; Ca.def = { id: cb, pav: 0, numero: "" }; try { hb = Ha.capturar(gb, fb); } catch (ib) { Ca.avisos.push(eb + ": " + (ib && ib.message ? ib.message : String(ib))); if (Ea.depurar) throw ib; return; } if (hb.box) Ka.push({ id: cb, g: "s" + db, titulo: eb, w: hb.box[2] - hb.box[0], h: hb.box[3] - hb.box[1], bloco: hb, esc: "", ord: db * 1000 + Ka.length }); }
function Qa(cb, db, eb) { var fb = Ca.D, gb = Ha.marca(fb), hb = eb(); var ib = Ha.recorte(fb, gb, Ha.marca(fb)); if (ib.box) { var jb = ib.box[0], kb = ib.box[3] + 5; fb.texto(jb, kb + 4, cb, 4, { peso: 0.12 }); fb.texto(jb, kb + 8.4, (db ? "ESCALA: 1/" + db : "SEM ESCALA"), 2.5); if (typeof hb === "string" && hb) fb.texto(jb, kb + 12.6, hb, 2.5); } }
function Ra(cb) { if (Ka.length) Ka[Ka.length - 1].esc = cb ? "1:" + cb : "SEM ESCALA"; }
Na.S.forEach(function (cb, db) {
cb.escala = za(cb, Fa); cb.cortes = $(cb); cb.k = db; var eb = cb.titulo + (Na.S.length > 1 || cb.nomes.length > 1 ? " (" + cb.nomes.join(", ") + ")" : ""), fb = eb.toUpperCase(), gb = cb.id;
function hb(ib) { Pa("planta-" + (ib ? "cima-" : "baixo-") + gb, db, fb, function () { Qa((cb.rampa && !cb.dupla ? "Planta" : ib ? "Planta do piso de cima" : "Planta do piso de baixo"), cb.escala, function () { var jb = W(Ca, Na, cb, ib); return jb && jb.texto ? jb.texto.join(" · ") : ""; }); }); Ra(cb.escala); }
hb(false); if (!cb.rampa) hb(true);
if (cb.rampa) { Pa("perfil-" + gb, db, fb, function () { Qa("Perfil da rampa" + (cb.I.lances.length > 1 || cb.par.forma === "curva" ? " (desenvolvido)" : ""), cb.escala, function () { ka(Ca, Na, cb); }); }); Ra(cb.escala); }
cb.cortes.forEach(function (ib) { var jb = cb.escala; if (cb.rampa) cb.escala = 25; Pa("corte-" + ib.letra.toLowerCase() + "-" + gb, db, fb, function () { Qa("Corte " + ib.letra + ib.letra, cb.escala, function () { ea(Ca, Na, cb, ib); }); }); Ra(cb.escala); cb.escala = jb; });
if (la(cb)) { if (ma(la(cb)).L > 0.6) { Pa("guarda-" + gb, db, fb, function () { Qa(la(cb).guarda.par.soCorrimao ? "Corrimão: vista" : "Guarda-corpo e corrimão: vista", 20, function () { oa(Ca, Na, cb); }); }); Ra(20); } Pa("corrimao-" + gb, db, fb, function () { Qa("Corrimão: corte", 10, function () { pa(Ca, Na, cb); }); }); Ra(10); }
if (!cb.rampa) { Pa("degrau-" + gb, db, fb, function () { Qa("Degrau", 10, function () { qa(Ca, Na, cb); }); }); Ra(10); }
Pa("perspectiva-" + gb, db, fb, function () { Qa("Perspectiva", null, function () { ra(Ca, Na, cb); }); }); Ra(null);
Pa("quadro-" + gb, db, fb, function () { f().tabela(Ca.D, 0, 0, [46, 36, 38, 62], [{ cels: ["ITEM", "EXIGIDO", "PROJETO", "NORMA"], cab: true }].concat(cb.quadro.filter(function (ib) { return ib.exigido || ib.projeto !== "serve"; }).map(function (ib) { return [ib.item, ib.exigido || "", ib.projeto, ib.fonte]; })), { titulo: "EXIGIDO E PROJETO: " + fb, h: 2.2, al: ["E", "C", "C", "E"] }); });
cb.quant = sa(Na, cb); Pa("quantitativo-" + gb, db, fb, function () { f().tabela(Ca.D, 0, 0, [74, 14, 22], [{ cels: ["ITEM", "UN", "QTD"], cab: true }].concat(cb.quant), { titulo: "QUANTITATIVO" + (cb.nomes.length > 1 ? " (" + cb.nomes.length + " iguais)" : ""), h: 2.2, al: ["E", "C", "D"] }); });
});
Pa("notas", Na.S.length - 1, "NOTAS", function () { Ia.notas(Ca.D, 0, 0, 150, "NOTAS GERAIS", ta(Na)); });
var Sa = [Math.max.apply(null, Ka.map(function (cb) { return cb.w; })), Math.max.apply(null, Ka.map(function (cb) { return cb.h; }))], Ta = null; va.some(function (cb) { if (Sa[0] <= cb.w - wa.e - wa.o - 8 && Sa[1] <= cb.h - 2 * wa.o - 8) { Ta = cb; return true; } return false; });
if (!Ta) { Ta = { id: "ESPECIAL", w: Math.ceil(Math.max(1189, Sa[0] + wa.e + wa.o + 12)), h: Math.ceil(Math.max(841, Sa[1] + 2 * wa.o + 12)) }; Ca.avisos.push("O desenho é maior que a A0: a folha saiu com " + Ta.w + " x " + Ta.h + " mm."); }
var Ua = Ta.w - wa.e - wa.o - 8, Va = Ta.h - 2 * wa.o - 8, Wa = Ia.arrumar(Ka, Ua, Va, La, Ma), Xa = []; Wa.forEach(function (cb) { Xa = Xa.concat(e()._int.cobertos(cb, Ua, Va, La, Ma)); }); if (Xa.length) Na.conferencia.push({ nivel: "erro", texto: "Desenho encoberto na folha: " + Xa.join(", ") + ".", fonte: "", ids: [] });
var Ya = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: Xa.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] }, Za = wa.e + 4, _a = wa.o + 4, $a = "ESC";
var ab = Wa.map(function (cb, db) {
var eb = c().novo(Ja, true), fb = v(db + 1), gb = $a + "-" + fb, hb = {}, ib = {}; cb.forEach(function (ob) { hb[ob.b.id] = ob.b.bloco; ib[ob.b.id] = ob.b.esc || "SEM ESCALA"; }); Ha.compor(eb, { itens: cb.map(function (ob) { return { id: ob.b.id, x: ob.x, y: ob.y, w: ob.b.w, h: ob.b.h }; }) }, hb, { x: Za, y: _a }, { escalas: ib, numerar: false });
var jb = c().conferir(eb, [wa.e, wa.o, Ta.w - wa.o, Ta.h - wa.o]); Ya.textoTexto += jb.textoTexto.length; Ya.textoLinha += jb.textoLinha.length; Ya.foraJanela += jb.foraJanela.length; Ya.total += jb.total; Ya.porFolha.push({ numero: gb, textoTexto: jb.textoTexto, textoLinha: jb.textoLinha, foraJanela: jb.foraJanela });
var kb = c().novo(Ja, false), lb = {}, mb = cb.map(function (ob) { return ob.b.titulo; }).filter(function (ob, pb, qb) { return qb.indexOf(ob) === pb && ob !== "NOTAS"; }); Object.keys(Oa).forEach(function (ob) { lb[ob] = Oa[ob]; }); if (!mb.length) mb = ["NOTAS"];
kb.ret(wa.e, wa.o, Ta.w - wa.e - wa.o, Ta.h - 2 * wa.o, "INC-QUADRO"); lb.conteudo = mb.join(", ") + ": PLANTAS, CORTES E DETALHES"; lb.escala = "INDICADA"; lb.folha = fb + "/" + v(Wa.length); Ia.carimbo(kb, Ta.w - wa.o - Ia.CAR.w, Ta.h - wa.o - Ia.CAR.h, lb, { tituloProjeto: "DETALHE DE ESCADAS E RAMPAS" }); if (Fa.nota) kb.texto(wa.e + 4, Ta.h - wa.o - 3, Fa.nota, 2.5);
var nb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + p(Ta.w) + 'mm" height="' + p(Ta.h) + 'mm" viewBox="0 0 ' + p(Ta.w) + " " + p(Ta.h) + '" font-family="' + q(g().FONTE.css) + '" data-folha="escadas-' + fb + '" data-numero="' + gb + '"><title>' + q(gb + " - " + mb.slice(0, 3).join(", ")) + '</title><rect x="0" y="0" width="' + p(Ta.w) + '" height="' + p(Ta.h) + '" fill="#fff"/><g data-corpo="1">' + eb.svg() + '</g><g data-folha-moldura="1">' + kb.svg() + "</g></svg>"; if (/NaN|undefined/.test(nb)) Ca.avisos.push("Folha " + gb + ": há valor inválido no desenho.");
return { id: "escadas-" + fb, tipo: "escadas", tipos: ["escadas"], rotulo: fb, numero: gb, titulo: mb.slice(0, 3).join(", "), formato: Ta.id, escala: "INDICADA", svg: nb, blocos: cb.map(function (ob) { return ob.b.id; }) };
});
var bb = []; Na.S.forEach(function (cb) { cb.quadro.forEach(function (db) { bb.push([cb.nomes.join(", ") + ": " + db.item, db.exigido, db.projeto, db.fonte]); }); });
return { ok: ab.length > 0, folhas: ab, formato: Ta.id, indices: Ca.idx, lista: ab.map(function (cb) { return { numero: cb.numero, titulo: cb.titulo, formato: cb.formato, escala: cb.escala }; }), verificacao: Ya, prefixo: $a, revisao: n(Ea.revisao) || "R00",
escadas: { conjuntos: Na.S.map(function (cb) { return { id: cb.id, nomes: cb.nomes, titulo: cb.titulo, rampa: cb.rampa, escala: cb.escala, quantitativo: cb.quant, cortes: cb.cortes.length }; }), quadro: bb, conferencia: Na.conferencia, campos: Oa } };
}
var Ba = { VERSAO: 1, gerar: ya, normalizar: D, ESCALAS: y, CAMPOS: C, _int: { conjunto: T, planos: $, malhasDaPeca: L, malhasDaGuarda: M, pedacos: S, aparar: N, emVolta: R } };
a.EscFolhas = Ba;
if (typeof module !== "undefined" && module.exports) module.exports = Ba;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
