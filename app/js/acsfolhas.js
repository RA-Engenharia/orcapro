/*RA:dbbeeddf300f41e3f4cb82e0227f9731:039fc20ddba5bc1b49f1b8f5e6f891e2*/
(function (a) {
"use strict";
function b(qa, ra) { if (a[qa]) return a[qa]; if (typeof require === "function") { try { return require(ra); } catch (sa) { } } return null; }
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqDiagrama", "./arqdiagrama.js"); }
function e() { return b("LegalMun", "./legalmun.js"); }
function f() { return b("Pscip", "./pscip.js"); }
function g() { return b("ArqEstilo", "./arqestilo.js"); }
function h() { return b("IncAuto", "./incauto.js"); }
function i() { return b("IncRegras", "./incregras.js"); }
function j() { return b("AcsRota", "./acsrota.js"); }
function k() { return b("AcsBanheiro", "./acsbanheiro.js"); }
function l() { return b("AcsAuditor", "./acsauditor.js"); }
function m() { return b("HidPecaReal", "./hidpecareal.js"); }
function n() { return b("EscadaPlanta", "./escadaplanta.js"); }
function o() { return b("FamiliasMob", "./familiasmob.js"); }
function p() { return b("ArqGeo", "./arqgeo.js"); }
function q(qa) { return Array.isArray(qa) ? qa : []; }
function r(qa) { return qa == null ? "" : String(qa); }
function s(qa, ra) { var sa = Number(typeof qa === "string" ? qa.replace(",", ".") : qa); return qa != null && qa !== "" && typeof qa !== "boolean" && isFinite(sa) ? sa : ra; }
function t(qa) { return String(Math.round(qa * 1000) / 1000); }
function u(qa) { return r(qa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function v(qa, ra) { return (Math.round(qa * Math.pow(10, ra)) / Math.pow(10, ra)).toFixed(ra).replace(".", ","); }
function w(qa) { return ("0" + qa).slice(-2); }
function x(qa) { var ra = {}; Object.keys(qa).forEach(function (sa) { ra[sa] = qa[sa]; }); return ra; }
function y(qa, ra) { return qa[0] * ra[0] + qa[1] * ra[1]; }
function z(qa, ra) { return [qa[0] - ra[0], qa[1] - ra[1]]; }
var A = "#1a5fb4", B = "#d11a1a", C = "NBR 9050:2020 ";
var D = [50, 75, 100, 125], E = [25, 20];
var F = ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro", "data", "art", "nota"];
function G(qa) {
qa = qa && typeof qa === "object" ? qa : {}; var ra = { dados: qa.dados && typeof qa.dados === "object" ? qa.dados : {}, escalaPlanta: s(qa.escalaPlanta, null), escalaBanheiro: s(qa.escalaBanheiro, 25) };
F.forEach(function (sa) { ra[sa] = r(qa[sa]).trim().slice(0, 300); }); if (D.indexOf(ra.escalaPlanta) < 0) ra.escalaPlanta = null; if (E.indexOf(ra.escalaBanheiro) < 0) ra.escalaBanheiro = 25; return ra;
}
function H(qa) {
var ra = e().estilo(qa); function sa(ta, ua, va, wa) { ra.camadas[ta] = { mm: ua, dash: va || null, cor: wa }; }
sa("ACS-ROTA", 0.4, "4 1.6", A); sa("ACS-GIRO", 0.2, "2.4 1.2", A); sa("ACS-AZUL", 0.2, null, A); sa("ACS-RUIM", 0.55, null, B); sa("ACS-LIDER", 0.1, null, A); sa("ACS-LINHA", 0.18, null, "#000"); sa("ACS-FINA", 0.1, null, "#5b6470"); sa("ACS-CHAMA", 0.09, "1.2 0.8", "#8a93a0");
sa("ACS-PISO", 0.5, null, "#000"); sa("INC-QUADRO", 0.35, null, "#000"); sa("INC-MEDIDA", 0.25, null, A); sa("ARQ-LIDER-INC", 0.13, null, A); return ra;
}
var I = { "Inox": "#c4cad0", "inox escovado": "#c4cad0" };
function J(qa) { var ra = o(), sa = qa.cor || I[qa.material] || (ra && ra.CORES && ra.CORES[qa.material]); if (typeof sa === "number") return "#" + ("000000" + sa.toString(16)).slice(-6); return /^#[0-9a-f]{6}$/i.test(r(sa)) ? sa : "#dfe3e7"; }
function K(qa) {
var ra = [], sa = [], ta, ua = s(qa.x, 0), va = s(qa.y, 0), wa = s(qa.z, 0);
if (qa.v && qa.f) return { v: qa.v, f: qa.f, o: [ua, va, wa] };
if (qa.forma === "caixa" && qa.dx > 0 && qa.dz > 0) { var xa = qa.dx / 2, ya = qa.dz / 2, za = s(qa.dy, 0.01), Aa = s(qa.rot, 0), Ba = Math.cos(Aa), Ca = Math.sin(Aa); [[-xa, -ya], [xa, -ya], [xa, ya], [-xa, ya]].forEach(function (Ka) { ra.push(Ka[0] * Ba + Ka[1] * Ca, 0, -Ka[0] * Ca + Ka[1] * Ba); }); for (ta = 0; ta < 12; ta += 3) ra.push(ra[ta], za, ra[ta + 2]); sa = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6]; for (ta = 0; ta < 4; ta++) { var Da = (ta + 1) % 4; sa.push(ta, 4 + Da, Da, ta, 4 + ta, 4 + Da); } return { v: ra, f: sa, o: [ua, va, wa] }; }
if (qa.forma === "cilindro" && qa.raio > 0) { var Ea = 20, Fa = s(qa.altura, 0.1), Ga = qa.eixo || "y"; function P(Ka, La) { var Ma = qa.raio * Math.cos(Ka), Na = qa.raio * Math.sin(Ka), Oa = La; return Ga === "x" ? [Oa, Ma, Na] : Ga === "z" ? [Ma, Na, Oa] : [Ma, Oa, Na]; } for (var Ha = 0; Ha < 2; Ha++) for (ta = 0; ta < Ea; ta++) { var Ia = P(ta / Ea * 2 * Math.PI, Ha * Fa); ra.push(Ia[0], Ia[1], Ia[2]); } ra.push.apply(ra, P(0, 0).map(function (Ka, La) { return "xyz"[La] === Ga ? 0 : 0 * Ka; })); ra.push.apply(ra, "xyz".split("").map(function (Ka) { return Ka === Ga ? Fa : 0; })); for (ta = 0; ta < Ea; ta++) { var Ja = (ta + 1) % Ea; sa.push(ta, Ja, Ea + Ja, ta, Ea + Ja, Ea + ta, 2 * Ea, Ja, ta, 2 * Ea + 1, Ea + ta, Ea + Ja); } return { v: ra, f: sa, o: [ua, va, wa] }; }
return null;
}
function L(qa, ra, sa) {
var ta = q(qa && qa.solidos).map(function (ua) { var va = K(ua); return va ? { id: ua.id || ua.nome, material: ua.material, v: va.v, f: va.f, x: va.o[0], y: va.o[1], z: va.o[2], cor: J(ua) } : null; }).filter(Boolean);
return m().daFamilia({ solidos: ta }, ra).filter(function (ua) { return ua.pos.length && !/^gravação/.test(r(ua.material)); }).map(function (ua) { ua.cor = ta.filter(function (va) { return va.id === ua.id; })[0].cor; ua.contraste = 0.45; ua.inteiro = true; void sa; return ua; });
}
function M(qa, ra, sa, ta, ua) {
if (!ra.length) return null; var va = m().vista(ra, { base: sa.base, eixo: sa.eixo, corteD: sa.corteD, k: sa.k, janela: sa.janela, px: sa.px || 6 });
function wa(xa) { var ya = 0; return xa.replace(/-?\d+(?:\.\d+)?/g, function (za) { return t(+za + (ya++ % 2 ? ua : ta)); }); }
va.cheios.forEach(function (xa) { qa.add('<path d="' + wa(xa.d) + '" fill="' + xa.cor + '" fill-rule="evenodd" stroke="none"/>'); });
[["silhueta", 0.13], ["vinco", 0.06]].forEach(function (xa) { var ya = va.linhas.filter(function (za) { return za[4] === xa[0]; }); if (ya.length) qa.add('<path d="' + ya.map(function (za) { return "M" + t(za[0] + ta) + " " + t(za[1] + ua) + "L" + t(za[2] + ta) + " " + t(za[3] + ua); }).join("") + '" fill="none" stroke="#39424e" stroke-width="' + xa[1] + '" stroke-linecap="round" data-cam="ACS-FINA"/>'); });
return va;
}
function N(qa, ra) {
var sa = (ra && ra.valores) || {}, ta = s(qa.y, 0), ua = r(qa.famId), va = [];
function wa(xa, ya) { xa = s(xa, null); if (xa != null) va.push({ h: xa + ta, t: ya }); }
if (ua === "acs-barra") { wa(sa.Altura_eixo, "Barra de apoio"); if (sa.Vertical) wa(s(sa.Altura_eixo, 0) + s(sa.Comprimento, 0), ""); }
else if (/bacia|vaso/.test(ua)) wa(sa.Altura_borda, "Borda da bacia"); else if (/lavatorio|cuba/.test(ua)) wa(sa.Altura_borda, "Borda do lavatório");
else if (ua === "acs-espelho") { wa(sa.Altura_base, "Base do espelho"); wa(s(sa.Altura_base, 0) + s(sa.Altura, 0), "Topo do espelho"); } else if (ua === "acs-placa") { wa(sa.Altura_base, "Base da placa"); }
else wa(s(sa.Altura_montagem, s(sa.Altura_base, s(sa.Altura_eixo, null))), r(ra && ra.nome) || ua);
return va;
}
function O(qa, ra, sa, ta, ua) {
ua = ua || {}; var va = ra.k, wa = Math.sqrt(y(ta, ta)) || 1, xa = [ta[0] / wa, ta[1] / wa], ya = [-xa[1], xa[0]], za = ra.Pp(sa), Aa = ua.cam || "ACS-AZUL";
function Ba(Ea, Fa) { return [za[0] + (ya[0] * Ea + xa[0] * Fa) * va, za[1] + (ya[1] * Ea + xa[1] * Fa) * va]; } function Ca(Ea, Fa, Ga, Ha, Ia) { qa.poli([Ba(Ea, Fa), Ba(Ga, Fa), Ba(Ga, Ha), Ba(Ea, Ha)], Ia || Aa, true); }
if (ua.modulo !== false) { qa.add('<polygon points="' + [Ba(-0.4, -0.6), Ba(0.4, -0.6), Ba(0.4, 0.6), Ba(-0.4, 0.6)].map(function (Ea) { return t(Ea[0]) + "," + t(Ea[1]); }).join(" ") + '" fill="#e8f0fb" stroke="none"/>'); Ca(-0.4, -0.6, 0.4, 0.6, "ACS-GIRO"); }
Ca(-0.315, -0.42, -0.275, 0.16); Ca(0.275, -0.42, 0.315, 0.16);
Ca(-0.24, -0.34, 0.24, 0.10); Ca(-0.24, -0.38, 0.24, -0.34);
Ca(-0.24, 0.20, -0.20, 0.32); Ca(0.20, 0.20, 0.24, 0.32);
Ca(-0.17, 0.34, -0.03, 0.50); Ca(0.03, 0.34, 0.17, 0.50); qa.linha(Ba(-0.2, 0.1)[0], Ba(-0.2, 0.1)[1], Ba(-0.15, 0.34)[0], Ba(-0.15, 0.34)[1], Aa); qa.linha(Ba(0.2, 0.1)[0], Ba(0.2, 0.1)[1], Ba(0.15, 0.34)[0], Ba(0.15, 0.34)[1], Aa);
var Da = Ba(0, -0.2); qa.circ(Da[0], Da[1], 0.10 * va, Aa);
qa.poli([-1, -0.8, -0.4, 0, 0.4, 0.8, 1].map(function (Ea) { return Ba(Ea * 0.23, -0.2 - 0.11 * Math.sqrt(Math.max(0, 1 - Ea * Ea)) + 0.02); }), Aa, false);
}
function Q(qa, ra, sa, ta) { var ua = ra.Pp(sa), va = 0.75 * ra.k, wa; ta = ta || {}; qa.circ(ua[0], ua[1], va, "ACS-GIRO"); [30, 150, 270].forEach(function (xa) { var ya = xa * Math.PI / 180, za = ua[0] + va * Math.cos(ya), Aa = ua[1] + va * Math.sin(ya), Ba = -Math.sin(ya), Ca = Math.cos(ya), Da = ta.seta || 1.8; qa.cheio([[za + Ba * Da / 2, Aa + Ca * Da / 2], [za - Ba * Da / 2 - Ca * Da * 0.36, Aa - Ca * Da / 2 + Ba * Da * 0.36], [za - Ba * Da / 2 + Ca * Da * 0.36, Aa - Ca * Da / 2 - Ba * Da * 0.36]], A); }); void wa; }
function R(qa, ra, sa) {
var ta = qa.D, ua = c(), va = f()._int, wa = p(), xa = ra.escala, ya = va.listasDoPav(qa, sa), za = va.caixa(ya.paredes, []), Aa = ua.mapa(za, 0, 0, 1000 / xa), Ba = ra.rotas[sa], Ca = ra.L.pavs[sa], Da = s(Ca && Ca.cota, 0), Ea = {}, Fa = []; Aa.den = xa; ya.paredes.forEach(function (Oa) { Ea[Oa.id] = Oa; }); ra.mapa[sa] = { M: Aa, cx: za };
ua.paredesPlanta(ta, Aa, ya.paredes, "layout", ya.vaos); ua.pilaresPlanta(ta, Aa, ya.pilares, "layout"); ua.moveisPlanta(ta, Aa, ya.moveis.filter(function (Oa) { return !/^(inc-|acs-|hid-)/.test(r(Oa.famId)); })); ua.vaosPlanta(ta, Aa, ya.vaos, Ea, "layout");
ra.pecas.forEach(function (Oa) { if (Oa.pav === sa && !Oa.fora && /^acs-(piso-tatil|vaga|rebaixo|resgate|balcao|bebedouro|plataforma|barra)/.test(Oa.f.famId)) U(ta, Aa, ra, Oa); });
ra.familias.forEach(function (Oa) { if (Oa.pav === sa && Oa.av && !Oa.fora && /^hid-.*(bacia|vaso|lavatorio|cuba|bide|tanque|pia|banheira|mictorio)/.test(Oa.f.famId)) U(ta, Aa, ra, Oa); });
var Ga = n() ? n().doPavimento(ra.estado, Da) : { sobe: [], desce: [] }, Ha = n() ? n().doPavimento(ra.estado, Da, "rampa") : { sobe: [], desce: [] }, Ia = [];
Ga.sobe.concat(Ga.desce).forEach(function (Oa) { var Pa = n().escada(ta, Aa, Oa, { cota: Da }); if (Pa) Ia.push(Pa); }); Ha.sobe.concat(Ha.desce).forEach(function (Oa) { var Pa = n().rampa(ta, Aa, Oa, { cota: Da }); if (Pa) Ia.push(Pa); });
var Ja = []; if (Ba && Ba.ok) {
Ba.destinos.forEach(function (Oa) { if (Oa.giro) Q(ta, Aa, S(ra, Oa)); });
Ba.linhas.forEach(function (Oa) {
Oa.trechos.forEach(function (Va) { var Wa = Aa.Pp(Va.a), Xa = Aa.Pp(Va.b); ta.linha(Wa[0], Wa[1], Xa[0], Xa[1], Va.bom ? "ACS-ROTA" : "ACS-RUIM"); });
var Pa = Oa.pts[Oa.pts.length - 1], Qa = Oa.pts[Oa.pts.length - 2], Ra = Aa.Pp(Qa), Sa = Aa.Pp(Pa), Ta = Math.sqrt(y(z(Sa, Ra), z(Sa, Ra))) || 1, Ua = [(Sa[0] - Ra[0]) / Ta, (Sa[1] - Ra[1]) / Ta]; ta.cheio([[Sa[0], Sa[1]], [Sa[0] - Ua[0] * 2.6 - Ua[1] * 1.05, Sa[1] - Ua[1] * 2.6 + Ua[0] * 1.05], [Sa[0] - Ua[0] * 2.6 + Ua[1] * 1.05, Sa[1] - Ua[1] * 2.6 - Ua[0] * 1.05]], A); });
if (Ba.inicio) { var Ka = Ba.linhas.filter(function (Oa) { return !Oa.ramo; })[0], La = Ka ? z(Ka.pts[1], Ka.pts[0]) : [0, 1], Ma = [Ba.inicio.p[0] - La[0] / Math.sqrt(y(La, La)) * 0.75, Ba.inicio.p[1] - La[1] / Math.sqrt(y(La, La)) * 0.75]; O(ta, Aa, Ma, La); var Na = Aa.Pp(Ma); Ja.push(function () { T(ta, "INÍCIO DA ROTA ACESSÍVEL", [Na[0] + 0.5 * Aa.k + 22, Na[1]], 2.4, 70, A); }); }
}
ua.cotasExternas(ta, Aa, ya.paredes, ya.vaos, { ambientes: ya.ambientes });
if (Ba && Ba.ok) {
Ba.estreitos.forEach(function (Oa) { Ja.push(function () { var Pa = Aa.Pp(Oa.p), Qa = "NÃO PASSA: " + v(Oa.largura, 2) + " m"; ta.circ(Pa[0], Pa[1], 2.2, "ACS-RUIM"); T(ta, Qa, [Pa[0], Pa[1] - 5], 2.4, 40, B, Pa); }); });
ra.L.vaos.forEach(function (Oa) { if (Oa.pav !== sa || Oa.tipo !== "porta") return; var Pa = j()._int.portas({ vaos: [Oa], porParede: ra.L.porParede }, sa)[0]; if (!Pa) return; Ja.push(function () { var Qa = Aa.Pp(Pa.c); if (!T(ta, "VÃO " + v(Pa.vl, 2), [Qa[0] + Pa.n[0] * 5 + Pa.u[0] * (Oa.largura / 2 * Aa.k + 7), Qa[1] + Pa.n[1] * 5], 2, 14, A)) Fa.push("vão da porta " + Oa.id); }); });
Ja.forEach(function (Oa) { Oa(); });
}
ya.ambientes.forEach(function (Oa) {
var Pa = wa.bbox(Oa.pts), Qa = Aa.P(Pa[0], Pa[1]), Ra = Aa.P(Pa[2], Pa[3]), Sa = [Qa[0] + 0.6, Qa[1] + 0.6, Ra[0] - 0.6, Ra[1] - 0.6], Ta = Aa.P(s(Oa.cx, (Pa[0] + Pa[2]) / 2), s(Oa.cz, (Pa[1] + Pa[3]) / 2)), Ua = { t: r(Oa.nome).toUpperCase(), h: 2.6 }, Va = { t: "A = " + v(Oa.area, 2) + " m²", h: 2.2 };
if (!ua.rotuloBloco(ta, Ta, null, Sa, { jogos: [[Ua, Va], [Ua]], h: 2.4 }) && !ua.rotuloLivre(ta, Ta, Ua.t, 2.2, Oa.pts.map(function (Wa) { return Aa.Pp(Wa); }))) Fa.push(Oa.nome);
});
ua.cotasInternas(ta, Aa, ya.ambientes, { moveis: [], semLugar: [], cruza: [] }); va.nivel(ta, Aa, ra, sa, Da, ya);
Ia.forEach(function (Oa) { var Pa = Aa.P(Oa.caixa.cx, Oa.caixa.cz); Oa.texto.forEach(function (Qa, Ra) { T(ta, Qa, [Pa[0], Pa[1] + Ra * 3], 2.2, 40, "#000"); }); });
if (Fa.length) qa.avisos.push("Planta " + (Ca ? Ca.nome : sa + 1) + ": sem lugar livre para " + Fa.length + (Fa.length > 1 ? " textos" : " texto") + " (" + Fa.slice(0, 4).join(", ") + ").");
}
function S(qa, ra) { var sa = qa.banheiros.filter(function (ta) { return ta.a.id === ra.amb; })[0]; return sa && sa.conf && sa.conf.desenho.giro ? sa.conf.desenho.giro : ra.p; }
function T(qa, ra, sa, ta, ua, va, wa) {
var xa = c().largTexto(ra, ta) + 0.6, ya = qa.procura(sa, xa, ta * 1.2, [sa[0] - ua, sa[1] - ua, sa[0] + ua, sa[1] + ua], { passo: 0.8, folga: 0.2 }); if (!ya) return false; qa.texto(ya[0], ya[1] + ta * 0.36, ra, ta, { al: "C", cor: va });
if (wa) { var za = ya[0] - wa[0], Aa = ya[1] - wa[1], Ba = Math.sqrt(za * za + Aa * Aa); if (Ba > 9) qa.linha(wa[0], wa[1], ya[0] - (Math.abs(za) > xa / 2 ? (za > 0 ? 1 : -1) * xa / 2 : 0), ya[1] - (Aa > 0 ? 1 : -1) * ta * 0.7, "ACS-LIDER"); } return true;
}
function U(qa, ra, sa, ta) {
var ua = L(ta.av, ta.f), va; if (!ua.length) return; va = m().janelaDe(ua, { eixo: "cima" }, 0.02); if ((va.u1 - va.u0) * ra.k < 0.6 || (va.v1 - va.v0) * ra.k < 0.3) return; var wa = ra.P(va.u0, va.v0); M(qa, ua, { eixo: "cima", k: ra.k, janela: va }, wa[0], wa[1]);
}
function V(qa, ra) { return qa.familias.filter(function (sa) { return sa.amb === ra.a.id && !/^(ra-porta|ra-janela)/.test(sa.f.famId); }); }
function W(qa, ra, sa) {
var ta = qa.D, ua = c(), va = sa.a, wa = ra.B.escalaBanheiro, xa = 1000 / wa, ya = p().bbox(va.pts), za = ua.mapa(ya, 0, 0, xa), Aa = f()._int, Ba = {}, Ca, Da = sa.conf && sa.conf.desenho, Ea = 0.15; za.den = wa; ua.escalaCota(ta, wa);
Aa.listasDoPav(qa, va.pav).paredes.forEach(function (Qa) { Ba[Qa.id] = Qa; });
sa.lados.forEach(function (Qa) { Ea = Qa.parede && Ba[Qa.parede] ? s(Ba[Qa.parede].espessura, 0.15) : 0.15; var Ra = [[-0.15, -Ea], [Qa.c + 0.15, -Ea], [Qa.c + 0.15, 0], [-0.15, 0]].map(function (Sa) { return za.P(Qa.p[0] + Qa.d[0] * Sa[0] + Qa.n[0] * Sa[1], Qa.p[1] + Qa.d[1] * Sa[0] + Qa.n[1] * Sa[1]); }); ta.add('<polygon points="' + Ra.map(function (Sa) { return t(Sa[0]) + "," + t(Sa[1]); }).join(" ") + '" fill="#d5d9de" stroke="none"/>'); });
var Fa = [], Ga = {}; sa.lados.forEach(function (Qa) { Qa.vaos.forEach(function (Ra) { if (Ga[Ra.v.id]) return; Ga[Ra.v.id] = 1; Fa.push(Ra.v.id); }); }); var Ha = Aa.listasDoPav(qa, va.pav).vaos.filter(function (Qa) { return Fa.indexOf(Qa.id) >= 0; });
for (Ca = 0; Ca < va.pts.length; Ca++) { var Ia = za.Pp(va.pts[Ca]), Ja = za.Pp(va.pts[(Ca + 1) % va.pts.length]); ta.linha(Ia[0], Ia[1], Ja[0], Ja[1], "ACS-PISO"); }
ua.vaosPlanta(ta, za, Ha, Ba, "layout");
if (Da && Da.transf) X(ta, Da.transf.map(za.Pp), "#e8f0fb", "ACS-GIRO"); if (Da && Da.aprox) X(ta, Da.aprox.map(za.Pp), "none", "ACS-GIRO");
var Ka = []; sa.pecas.forEach(function (Qa) { if (s(Qa.f.y, 0) < sa.piso + 2 && !/avisador/.test(Qa.f.tipoId)) Ka = Ka.concat(L(Qa.av, Qa.f)); }); if (Ka.length) { var La = { u0: ya[0] - 0.02, u1: ya[2] + 0.02, v0: ya[1] - 0.02, v1: ya[3] + 0.02 }, Ma = za.P(La.u0, La.v0); M(ta, Ka, { eixo: "cima", k: xa, janela: La }, Ma[0], Ma[1]); }
if (Da && Da.giro) { Q(ta, za, Da.giro, { seta: 2.6 }); var Na = za.Pp(Da.giro); ta.fundo(Na[0] - 14, Na[1] - 3.9, 28, 7.4, "#fff"); ta.texto(Na[0], Na[1] - 0.6, "GIRO DE 360°", 2.4, { al: "C", cor: A }); ta.texto(Na[0], Na[1] + 2.8, "Ø 1,50 m", 2.4, { al: "C", cor: A }); }
if (Da && Da.transf) { var Oa = za.P((Da.transf[0][0] + Da.transf[2][0]) / 2, (Da.transf[0][1] + Da.transf[2][1]) / 2); T(ta, "TRANSFERÊNCIA 0,80 x 1,20", Oa, 2, 26, A, Oa) ; }
if (Da && Da.aprox) { var Pa = za.P((Da.aprox[0][0] + Da.aprox[2][0]) / 2, (Da.aprox[0][1] + Da.aprox[2][1]) / 2); T(ta, "APROXIMAÇÃO 0,80 x 1,20", Pa, 2, 26, A, Pa); }
sa.lados.forEach(function (Qa, Ra) {
if (Qa.c < 0.3) return; var Sa = [0, Qa.c], Ta = Qa.parede && Ba[Qa.parede] ? s(Ba[Qa.parede].espessura, 0.15) : 0.15, Ua = Ta * xa; sa.pecas.forEach(function (Za) { if (Za.lado !== Ra || !/bacia|vaso|lavatorio|cuba|banco|ducha|maca/.test(Za.f.famId)) return; Sa.push(Za.s); }); Qa.vaos.forEach(function (Za) { Sa.push(Za.s0, Za.s1); });
Sa.sort(function (Za, _a) { return Za - _a; }); Sa = Sa.filter(function (Za, _a) { return Za >= -0.01 && Za <= Qa.c + 0.01 && (!_a || Za - Sa[_a - 1] > 0.02); }); var Va = Sa.map(function (Za) { return za.P(Qa.p[0] + Qa.d[0] * Za, Qa.p[1] + Qa.d[1] * Za); }), Wa = [Va[Va.length - 1][0] - Va[0][0], Va[Va.length - 1][1] - Va[0][1]], Xa = [-Qa.n[0], -Qa.n[1]], Ya = Wa[1] * Xa[0] - Wa[0] * Xa[1] > 0 ? 1 : -1;
if (Sa.length > 2) ta.cadeia(Va, Ya * (Ua + 5), Sa.slice(1).map(function (Za, _a) { return ua.cotaTxt(Za - Sa[_a]); }), { desde: Va.map(function () { return Ua + 0.8; }) });
ta.cadeia([Va[0], Va[Va.length - 1]], Ya * (Ua + (Sa.length > 2 ? 11.5 : 5)), [ua.cotaTxt(Qa.c)], { desde: [Ua + 0.8, Ua + 0.8] });
});
sa.vistas.forEach(function (Qa) { var Ra = Qa.l, Sa = za.P(Ra.p[0] + Ra.d[0] * Ra.c / 2 + Ra.n[0] * Math.min(1.0, sa.prof(Ra) * 0.3), Ra.p[1] + Ra.d[1] * Ra.c / 2 + Ra.n[1] * Math.min(1.0, sa.prof(Ra) * 0.3)), Ta = ta.procura(Sa, 8, 8, [Sa[0] - 26, Sa[1] - 26, Sa[0] + 26, Sa[1] + 26], { passo: 1, folga: 0.3 }); if (!Ta) return; ta.circ(Ta[0], Ta[1], 2.6, "ACS-LINHA"); var Ua = [-Ra.n[0], -Ra.n[1]]; ta.cheio([[Ta[0] + Ua[0] * 4.3, Ta[1] + Ua[1] * 4.3], [Ta[0] + Ua[0] * 2.7 - Ua[1] * 1.7, Ta[1] + Ua[1] * 2.7 + Ua[0] * 1.7], [Ta[0] + Ua[0] * 2.7 + Ua[1] * 1.7, Ta[1] + Ua[1] * 2.7 - Ua[0] * 1.7]], "#000"); ta.texto(Ta[0], Ta[1] + 0.95, Qa.letra, 2.6, { al: "C", peso: 0.12 }); });
}
function X(qa, ra, sa, ta) { if (sa !== "none") qa.add('<polygon points="' + ra.map(function (ua) { return t(ua[0]) + "," + t(ua[1]); }).join(" ") + '" fill="' + sa + '" stroke="none"/>'); qa.poli(ra, ta, true); }
function Y(qa, ra, sa, ta) {
var ua = qa.D, va = c(), wa = ta.l, xa = ra.B.escalaBanheiro, ya = 1000 / xa, za = { u: [wa.n[1], 0, -wa.n[0]], v: [0, -1, 0], d: [wa.n[0], 0, wa.n[1]] }, Aa = y([za.u[0], za.u[2]], wa.p), Ba = Aa + wa.c * y([za.u[0], za.u[2]], wa.d), Ca = Math.min(Aa, Ba), Da = Math.max(Aa, Ba), Ea = sa.pe, Fa = sa.piso, Ga = (Da - Ca) * ya, Ha = Ea * ya; va.escalaCota(ua, xa);
function Ia(Oa) { return Ha - (Oa - Fa) * ya; } function Ja(Oa) { return (Aa + Oa * y([za.u[0], za.u[2]], wa.d) - Ca) * ya; }
wa.vaos.forEach(function (Oa) { var Pa = Math.min(Ja(Oa.s0), Ja(Oa.s1)), Qa = Math.max(Ja(Oa.s0), Ja(Oa.s1)), Ra = Ia(Fa + Oa.y1), Sa = Ia(Fa + Oa.y0), Ta = Oa.v.tipo === "porta"; ua.fundo(Pa, Ra, Qa - Pa, Sa - Ra, "#f3f4f6"); ua.ret(Pa, Ra, Qa - Pa, Sa - Ra, "ACS-LINHA"); ua.ret(Pa + 1.4, Ra + 1.4, Qa - Pa - 2.8, Sa - Ra - (Ta ? 1.4 : 2.8), "ACS-FINA"); });
var Ka = [], La = []; sa.pecas.forEach(function (Oa) {
if (Oa.f.host) return; var Pa = sa.lados[Oa.lado]; if (!Pa) return; var Qa = y(Pa.n, wa.n); if (Qa < -0.5) return;
if (Qa < 0.5 && Oa.fundo(wa) > 1.6) return; if (/avisador/.test(Oa.f.tipoId)) return; Ka = Ka.concat(L(Oa.av, Oa.f)); if (Qa > 0.9 && Oa.lado === ta.i) La.push(Oa);
});
if (Ka.length) M(ua, Ka, { base: za, k: ya, janela: { u0: Ca, u1: Da, v0: Fa - 0.01, v1: Fa + Ea } }, 0, 0);
ua.linha(0, 0, 0, Ha, "ACS-LINHA"); ua.linha(Ga, 0, Ga, Ha, "ACS-LINHA"); ua.linha(0, 0, Ga, 0, "ACS-LINHA"); ua.linha(-3, Ha, Ga + 3, Ha, "ACS-PISO");
var Ma = [[], []]; La.forEach(function (Oa) { var Pa = Ja(Oa.s); N(Oa.f, Oa.av).forEach(function (Qa) { var Ra = Ma[Pa < Ga / 2 ? 0 : 1], Sa = Ra.filter(function (Ta) { return Math.abs(Ta.h - Qa.h) < 0.012; })[0]; if (Sa) { Sa.x = Pa < Ga / 2 ? Math.max(Sa.x, Pa) : Math.min(Sa.x, Pa); return; } if (Qa.h - Fa > 0.05) Ra.push({ h: Qa.h, x: Pa }); }); });
Ma.forEach(function (Oa, Pa) { Oa.sort(function (Qa, Ra) { return Qa.h - Ra.h; }).forEach(function (Qa, Ra) { var Sa = Pa ? Ga : 0, Ta = 5 + Ra * 5.2; ua.linha(Qa.x, Ia(Qa.h), Sa + (Pa ? Ta + 1 : -Ta - 1), Ia(Qa.h), "ACS-CHAMA"); ua.cadeia([[Sa, Ha], [Sa, Ia(Qa.h)]], Pa ? -Ta : Ta, [va.cotaTxt(Qa.h - Fa)], { semExt: true }); }); });
var Na = [0, Ga]; La.forEach(function (Oa) { if (/bacia|vaso|lavatorio|cuba|banco|ducha|barra|alarme|papeleira/.test(Oa.f.famId + Oa.f.tipoId)) Na.push(Ja(Oa.s)); }); wa.vaos.forEach(function (Oa) { Na.push(Ja(Oa.s0), Ja(Oa.s1)); }); Na.sort(function (Oa, Pa) { return Oa - Pa; }); Na = Na.filter(function (Oa, Pa) { return !Pa || Oa - Na[Pa - 1] > 1.6; }); if (Na[Na.length - 1] < Ga - 0.01) Na[Na.length - 1] = Ga;
if (Na.length > 2) ua.cadeia(Na.map(function (Oa) { return [Oa, Ha]; }), -5.5, Na.slice(1).map(function (Oa, Pa) { return va.cotaTxt((Oa - Na[Pa]) / ya); }), {}); ua.cadeia([[0, Ha], [Ga, Ha]], Na.length > 2 ? -12.5 : -5.5, [va.cotaTxt((Da - Ca))], Na.length > 2 ? { semExt: true } : {});
if (!La.length && !wa.vaos.length) void 0;
}
function Z(qa, ra, sa) {
var ta = qa.D, ua = sa.q, va = { famId: ua.f.famId, tipoId: ua.f.tipoId, x: 0, y: 0, z: 0, rotY: 0 }, wa = L(ua.av, va), xa = ua.av.valores || {}, ya = c(), za = m().caixaDe(wa), Aa = za.x1 - za.x0, Ba = za.y1 - za.y0, Ca = za.z1 - za.z0, Da = /piso-tatil|vaga|rebaixo|resgate/.test(va.famId), Ea, Fa = 0, Ga = 0;
var Ha = [2, 5, 10, 20, 25, 50, 100]; Ea = Ha.filter(function (Qa) { return (Aa + (Da ? 0 : Ca)) * 1000 / Qa <= 62 && (Da ? Ca : Ba) * 1000 / Qa <= 56; })[0] || 100; var Ia = 1000 / Ea; ya.escalaCota(ta, 25);
function Ja(Qa, Ra, Sa, Ta) { M(ta, wa, { eixo: Qa, k: Ia, janela: Ta, px: 8 }, Fa, Ga); return [Ra * Ia, Sa * Ia]; }
if (Da) { Ja("cima", Aa, Ca, { u0: za.x0, u1: za.x1, v0: za.z0, v1: za.z1 }); ta.cadeia([[0, Ca * Ia], [Aa * Ia, Ca * Ia]], -5, [_(Aa)], {}); ta.cadeia([[0, Ca * Ia], [0, 0]], 5, [_(Ca)], {}); }
else {
Ja("z", Aa, Ba, { u0: za.x0, u1: za.x1, v0: za.y0, v1: za.y1 }); ta.cadeia([[0, Ba * Ia], [Aa * Ia, Ba * Ia]], -5, [_(Aa)], {}); ta.cadeia([[0, Ba * Ia], [0, 0]], 5, [_(Ba)], {});
Fa = Aa * Ia + 15; ta.linha(Fa, -2, Fa, Ba * Ia + 2, "ACS-PISO"); ta.add('<rect x="' + t(Fa - 2.2) + '" y="-2" width="2.2" height="' + t(Ba * Ia + 4) + '" fill="#d5d9de" stroke="none"/>');
var Ka = Math.min(0, za.z0); Ja("-x", za.z1 - Ka, Ba, { u0: Ka, u1: za.z1, v0: za.y0, v1: za.y1 }); ta.cadeia([[Fa, Ba * Ia], [Fa + (za.z1 - Ka) * Ia, Ba * Ia]], -5, [_(za.z1 - Ka)], {});
if (va.famId === "acs-barra" && xa.Afastamento) ta.texto(Fa + Ca * Ia + 3, Ba * Ia / 2, "Ø " + _(xa.Diametro) + " · livre " + _(xa.Afastamento), 2.2, {});
}
var La = (Da ? Ca : Ba) * Ia + 12, Ma = [], Na = N({ famId: va.famId, y: 0 }, ua.av).filter(function (Qa) { return Qa.h > 0.02 && Qa.t; })[0];
Ma.push("Quantidade: " + sa.qtd); if (Na && !Da) Ma.push((/acs-(espelho|placa)/.test(va.famId) ? Na.t : "Altura de instalação") + ": " + v(Na.h, 2) + " m do piso"); if (xa.Fabricante) Ma.push("Fabricante: " + xa.Fabricante + (xa.Modelo ? ", " + xa.Modelo : "")); var Oa = r(xa.Medida_fonte).split(";").filter(function (Qa) { return !/pendente|conferir/i.test(Qa); }).join(";").trim(); if (Oa) Ma.push("Medida: " + Oa); if (va.famId === "acs-barra") Ma.push("Carga de 150 kg em qualquer sentido (" + C + "7.6)");
var Pa = La; Ma.forEach(function (Qa) { g().quebrar(Qa, 2.2, 78).forEach(function (Ra) { ta.texto(0, Pa, Ra, 2.2, {}); Pa += 3.2; }); }); ta.texto(0, Pa + 2.6, sa.nome, 3, { peso: 0.12 }); ta.texto(0, Pa + 6.4, "ESCALA: 1/" + Ea + " (medidas em mm)", 2.2, {});
}
function _(qa) { return v(qa * 1000, 0); }
function $(qa) {
var ra = c(), sa = 1000 / 50, ta = { k: sa, Pp: function (wa) { return [wa[0] * sa, wa[1] * sa]; }, P: function (wa, xa) { return [wa * sa, xa * sa]; } }, ua = 0; ra.escalaCota(qa, 50);
function va(wa, xa, ya, za, Aa) { Aa(ua); qa.cadeia([ta.P(ua, 1.5), ta.P(ua + wa, 1.5)], -4.5, [ra.cotaTxt(wa)], {}); qa.cadeia([ta.P(ua, 1.5), ta.P(ua, 1.5 - xa)], 4.5, [ra.cotaTxt(xa)], {}); g().quebrar(ya, 2.3, 34).concat([za]).forEach(function (Ba, Ca) { qa.texto((ua + wa / 2) * sa, 1.5 * sa + 11 + Ca * 3.3, Ba, 2.3, { al: "C" }); }); ua += Math.max(wa, 1.2) + 0.85; }
va(0.8, 1.2, "Módulo de referência", "(4.2.2)", function (wa) { O(qa, ta, [wa + 0.4, 0.9], [0, -1]); });
va(1.2, 1.2, "Giro de 90°", "(4.3.4)", function (wa) { O(qa, ta, [wa + 0.6, 0.9], [0, -1], { modulo: false }); qa.poli([[wa, 0.3], [wa + 1.2, 0.3], [wa + 1.2, 1.5], [wa, 1.5]].map(ta.Pp), "ACS-GIRO", true); aa(qa, ta, [wa + 0.6, 0.9], 0.52, -90, 0); });
va(1.5, 1.2, "Giro de 180°", "(4.3.4)", function (wa) { O(qa, ta, [wa + 0.75, 0.9], [0, -1], { modulo: false }); qa.poli([[wa, 0.3], [wa + 1.5, 0.3], [wa + 1.5, 1.5], [wa, 1.5]].map(ta.Pp), "ACS-GIRO", true); aa(qa, ta, [wa + 0.75, 0.9], 0.54, -90, 90); });
va(1.5, 1.5, "Giro de 360°", "(4.3.4)", function (wa) { O(qa, ta, [wa + 0.75, 0.75], [0, -1], { modulo: false }); Q(qa, ta, [wa + 0.75, 0.75]); });
}
function aa(qa, ra, sa, ta, ua, va) { var wa = [], xa, ya = 16; for (xa = 0; xa <= ya; xa++) { var za = (ua + (va - ua) * xa / ya) * Math.PI / 180; wa.push(ra.Pp([sa[0] + ta * Math.cos(za), sa[1] + ta * Math.sin(za)])); } qa.poli(wa, "ACS-AZUL", false); var Aa = wa[ya], Ba = wa[ya - 2], Ca = Math.sqrt(y(z(Aa, Ba), z(Aa, Ba))) || 1, Da = [(Aa[0] - Ba[0]) / Ca, (Aa[1] - Ba[1]) / Ca]; qa.cheio([[Aa[0] + Da[0], Aa[1] + Da[1]], [Aa[0] - Da[0] - Da[1] * 0.7, Aa[1] - Da[1] + Da[0] * 0.7], [Aa[0] - Da[0] + Da[1] * 0.7, Aa[1] - Da[1] - Da[0] * 0.7]], A); }
function ba(qa) {
var ra = i().ACS, sa = [], ta = ra.vaoLivre(); function ua(va, wa, xa, ya) { sa.push([va, wa, xa, ya]); }
qa.pavs.forEach(function (va) {
var wa = qa.rotas[va], xa = qa.L.pavs[va] ? qa.L.pavs[va].nome : "Pavimento " + (va + 1), ya = j()._int.portas(qa.L, va).filter(function (Aa) { return Aa.porta; }); if (!wa || !wa.ok) return;
var za = wa.linhas.length ? wa.estreitos.filter(function (Aa) { return Aa.tipo === "passagem"; }).reduce(function (Aa, Ba) { return Math.min(Aa, Ba.largura); }, Infinity) : Infinity;
ua("Rota acessível, largura livre - " + xa, "≥ " + v(j().ROTA, 2) + " m", za === Infinity ? "≥ " + v(j().ROTA, 2) + " m" : v(za, 2) + " m", "6.11.1");
if (ya.length) ua("Porta da rota, menor vão livre - " + xa, "≥ " + v(ta.valor, 2) + " m", v(Math.min.apply(null, ya.map(function (Aa) { return Aa.vl; })), 2) + " m", "6.11.2.4");
ua("Área de giro de 360° - " + xa, "Ø 1,50 m", wa.destinos.filter(function (Aa) { return Aa.giro; }).length + " de " + wa.destinos.length + " ambientes", "4.3.4");
});
qa.banheiros.forEach(function (va) {
var wa = r(va.a.nome), xa = function (Ea, Fa) { return va.pecas.filter(function (Ga) { return Ea.test(Ga.f.famId) && (!Fa || Fa(Ga)); })[0]; }, ya = xa(/bacia|vaso/), za = xa(/lavatorio|cuba/), Aa = xa(/acs-alarme/, function (Ea) { return Ea.f.tipoId === "botao"; }), Ba = xa(/acs-espelho/), Ca = va.pecas.filter(function (Ea) { return Ea.f.famId === "acs-barra"; }); function Da(Ea, Fa) { var Ga = Ea && N(Ea.f, Ea.av)[Fa || 0]; return Ga ? v(Ga.h - va.piso, 2) + " m" : "não há"; }
ua("Bacia, altura da borda - " + wa, "0,43 a 0,45 m", Da(ya), "7.7.2.1"); ua("Lavatório, altura da borda - " + wa, "0,78 a 0,80 m", Da(za), "7.8"); ua("Transferência lateral - " + wa, "0,80 x 1,20 m", va.conf && va.conf.desenho.transf ? "0,80 x 1,20 m" : "não há", "7.5 b"); ua("Giro - " + wa, "Ø 1,50 m", va.conf && va.conf.desenho.giro ? "Ø 1,50 m" : "não há", "7.5");
ua("Barras de apoio da bacia - " + wa, "3", String(Ca.filter(function (Ea) { return !/barra-lav/.test(Ea.f.id); }).length), "7.7.2.2"); ua("Botão de alarme, altura - " + wa, "0,40 m", Da(Aa), "5.6.4.1"); if (Ba) ua("Espelho, altura da base - " + wa, "≤ 0,90 m", Da(Ba), "7.11");
});
return sa;
}
function ca(qa) {
var ra = {}, sa = []; qa.familias.forEach(function (ta) { if (!/^acs-/.test(ta.f.famId) || ta.f.famId === "acs-cadeira") return; var ua = ta.f.famId + "|" + ta.f.tipoId + "|" + JSON.stringify(ta.f.inst && ta.f.inst.Comprimento || ""); if (!ra[ua]) { ra[ua] = { q: ta, qtd: 0, nome: da(qa, ta) }; sa.push(ra[ua]); } ra[ua].qtd++; });
return sa.sort(function (ta, ua) { return ta.nome.localeCompare(ua.nome, "pt", { numeric: true }); });
}
function da(qa, ra) { var sa = qa.def(ra.f.famId), ta = sa && q(sa.tipos).filter(function (wa) { return wa.id === ra.f.tipoId; })[0], ua = sa ? r(sa.nome).replace(/\s*\(.*\)$/, "") : ra.f.famId, va = ta ? r(ta.nome).replace(/\s*\((NBR|SINAPI)[^)]*\)/g, "") : ""; return va && va.toLowerCase().indexOf(ua.toLowerCase().slice(0, 12)) === 0 ? va : ua + (va ? ": " + va.charAt(0).toLowerCase() + va.slice(1) : ""); }
function ea(qa) {
var ra = [], sa = i().ACS, ta = function (ua) { return qa.familias.some(function (va) { return ua.test(va.f.famId + "|" + va.f.tipoId); }); };
ra.push("Medidas em metros, salvo indicação. Alturas contadas do piso acabado.");
ra.push("Linha azul tracejada: rota acessível, com largura livre mínima de " + v(j().ROTA, 2) + " m, piso firme, regular e antiderrapante (" + C + "6.3.2 e 6.11.1).");
ra.push("Portas da rota com vão livre mínimo de " + v(sa.vaoLivre().valor, 2) + " m por 2,10 m e maçaneta de alavanca (" + C + "6.11.2).");
ra.push("Desnível de até 5 mm dispensa tratamento; de 5 a 20 mm recebe chanfro de 1:2; acima disso, rampa (" + C + "6.3.4).");
if (ta(/acs-barra/)) ra.push("Barras de apoio resistentes a 150 kg em qualquer sentido, com 30 a 45 mm de diâmetro e no mínimo 40 mm livres até a parede. Reforçar a parede no ponto de fixação (" + C + "7.6).");
if (ta(/lavatorio/)) ra.push("Lavatório sem coluna até o piso, com sifão e tubulação afastados ou protegidos, e torneira de alavanca, sensor ou equivalente (" + C + "7.8).");
if (ta(/acs-alarme/)) ra.push("Alarme do sanitário com botão a 0,40 m do piso e aviso sonoro e luminoso do lado de fora (" + C + "5.6.4.1).");
if (ta(/acs-piso-tatil/)) ra.push("Piso tátil com contraste de luminância de no mínimo 30 pontos em relação ao piso ao redor (NBR 16537:2024).");
if (ta(/acs-vaga/)) ra.push("Vaga reservada com faixa adicional de circulação de 1,20 m e sinalização horizontal e vertical (Resolução Contran 965/2022, Anexo I).");
return ra;
}
function fa(qa) {
var ra = [], sa = qa.campos; function ta(va, wa, xa, ya) { ra.push({ nivel: va, texto: wa, fonte: xa || "", ids: ya || [] }); }
qa.pavs.forEach(function (va) { var wa = qa.rotas[va], xa = qa.L.pavs[va] ? qa.L.pavs[va].nome : "Pavimento " + (va + 1); if (!wa) return; if (!wa.ok) { ta("erro", xa + ": " + wa.motivo, C + "6.1.1.2"); return; } wa.estreitos.forEach(function (ya) { ta("erro", xa + ": " + ya.texto, ya.fonte, ya.tipo === "porta" ? [ya.id] : [r(ya.id).replace(/^amb:/, "")]); }); wa.semCaminho.forEach(function (ya) { ta("erro", xa + ": a cadeira de rodas não chega em " + ya.nome + ". Confira a porta.", C + "6.1.1.2", [ya.id]); }); wa.destinos.forEach(function (ya) { if (!ya.giro) ta("aviso", xa + ": não achei giro de 1,50 m em " + ya.nome + ". Tire ou afaste um móvel.", j().FONTE_GIRO, [ya.amb]); }); });
if (!qa.banheiros.length) ta("erro", "Não há banheiro acessível no modelo. Use o comando Banheiro acessível.", C + "7.4.3"); qa.banheiros.forEach(function (va) { q(va.conf && va.conf.faltas).forEach(function (wa) { ta("erro", va.a.nome + ": " + wa.texto + ".", wa.fonte, [va.a.id]); }); if (va.conf && !va.conf.desenho.giro) ta("erro", va.a.nome + ": não cabe o giro de 1,50 m.", C + "7.5", [va.a.id]); });
var ua = null; try { ua = l() ? l().auditar({ estado: qa.estado, avaliarFam: qa.aval, dados: qa.dados }) : null; } catch (va) { ua = null; } q(ua && ua.problemas).forEach(function (va) { if (va.peso === "info" || va.codigo === "ACS_PENDENCIAS" || /^ACS_(PORTA_VAO|SANIT_(BORDA|LAVATORIO|TRANSFERENCIA|GIRO))$/.test(va.codigo)) return; ta(va.gravidade === "erro" ? "erro" : (va.peso === "pendente" ? "conferir" : "aviso"), va.titulo + ". " + (va.solucoes[0] ? va.solucoes[0].texto : ""), va.fonte, va.pecas); });
qa.usadas.forEach(function (va) { if (va.q.av && va.q.av.valores && va.q.av.valores.Medida_pendente) ta("conferir", va.nome + ": medida sem ficha do fabricante. Confira com o produto que vai comprar.", "", [va.q.f.id]); });
[["proprietario", "o proprietário"], ["rt", "o responsável técnico"], ["local", "o endereço"], ["municipio", "o município"]].forEach(function (va) { if (!sa[va[0]]) ta("falta", "Preencha " + va[1] + ": o campo saiu em branco no carimbo."); });
ta("conferir", "Calçada e caminho da rua até a entrada: a rota desenhada começa na porta. Confira inclinação, rebaixo e piso tátil do lado de fora.", C + "6.12"); return ra;
}
function ga(qa, ra, sa) {
var ta = h().leitura(qa.estado, qa.avaliarFam, ra.dados), ua = { L: ta, B: ra, dados: ra.dados, estado: qa.estado, aval: qa.avaliarFam, rotas: {}, mapa: {}, pavs: [], banheiros: [] };
ua.def = function (va) { var wa = a.FamiliasRA, xa = a.HidFamilias || null, ya = wa && wa.obter ? wa.obter(va, true) : null; return ya || (xa && xa.porId ? xa.porId(va) : null); };
ta.ambientes.forEach(function (va) { if (ua.pavs.indexOf(va.pav) < 0) ua.pavs.push(va.pav); }); ua.pavs.sort(function (va, wa) { return va - wa; });
ua.familias = q(qa.estado && qa.estado.familias).filter(function (va) { return va && va.id != null; }).map(function (va) { var wa = null; try { wa = qa.avaliarFam(va.famId, va.tipoId, va.inst); } catch (za) { wa = null; } var xa = [s(va.x, 0) + Math.sin(s(va.rotY, 0)) * 0.05, s(va.z, 0) + Math.cos(s(va.rotY, 0)) * 0.05], ya = va.host && !/^acs-/.test(va.famId) ? null : ta.ambientes.filter(function (za) { return za.pav === ta.pavDe(s(va.y, 0)) && ha(xa, za.pts); })[0]; return { f: va, av: wa, amb: ya ? ya.id : null, pav: ta.pavDe(s(va.y, 0)), fora: !ya, p: xa }; });
ua.pecas = ua.familias.filter(function (va) { return /^acs-/.test(va.f.famId) && va.av; });
ua.pavs.forEach(function (va) { ua.rotas[va] = j().simular({ L: ta, ip: va }); });
ta.ambientes.forEach(function (va) { if (va.tipo.id !== "banheiro" && va.tipo.id !== "lavabo") return; var wa = ua.familias.filter(function (ya) { return ya.amb === va.id && ya.av; }), xa = wa.some(function (ya) { return ya.f.famId === "acs-barra"; }); if (!xa && !va.acessivel) return; ua.banheiros.push(ia(ua, va, wa)); });
ua.usadas = ca(ua); void sa; return ua;
}
function ha(qa, ra) { var sa = false; for (var ta = 0, ua = ra.length - 1; ta < ra.length; ua = ta++) if ((ra[ta][1] > qa[1]) !== (ra[ua][1] > qa[1]) && qa[0] < (ra[ua][0] - ra[ta][0]) * (qa[1] - ra[ta][1]) / (ra[ua][1] - ra[ta][1]) + ra[ta][0]) sa = !sa; return sa; }
function ia(qa, ra, sa) {
var ta = k()._int.lados(qa.L, ra, ra.pts), ua = { a: ra, piso: s(ra.base, 0), pe: Math.min(s(ra.pe, 2.6), 3.2), lados: ta, conf: null, vistas: [], pecas: [] }; try { ua.conf = k().conferir({ estado: qa.estado, avaliarFam: qa.aval, dados: qa.dados, ambienteId: ra.id }); } catch (za) { ua.conf = null; }
ua.prof = function (za) { return Math.max.apply(null, ra.pts.map(function (Aa) { return y(z(Aa, za.p), za.n); })); };
sa.forEach(function (za) { var Aa = za.f, Ba = [Math.sin(s(Aa.rotY, 0)), Math.cos(s(Aa.rotY, 0))], Ca = [s(Aa.x, 0), s(Aa.z, 0)], Da = null; ta.forEach(function (Ea, Fa) { if (y(Ea.n, Ba) < 0.9) return; var Ga = y(z(Ca, Ea.p), Ea.d), Ha = Math.abs(y(z(Ca, Ea.p), Ea.n)); if (Ga < -0.1 || Ga > Ea.c + 0.1) return; if (!Da || Ha < Da.z) Da = { i: Fa, z: Ha, s: Ga }; }); ua.pecas.push({ f: Aa, av: za.av, lado: Da ? Da.i : -1, s: Da ? Da.s : 0, fundo: function (Ea) { return y(z(Ca, Ea.p), Ea.n); } }); });
var va = 0; ua.pecas.forEach(function (za) { if (/bacia|vaso/.test(za.f.famId) && za.lado >= 0) va = za.lado; }); for (var wa = 0, xa = 0; wa < ta.length; wa++) { var ya = (va + wa) % ta.length; if (ta[ya].c >= 0.6) ua.vistas.push({ i: ya, l: ta[ya], letra: "ABCDEFGH".charAt(xa++) }); } ua.vistas = ua.vistas.slice(0, 8); return ua;
}
var ja = [{ id: "A1", w: 841, h: 594 }, { id: "A0", w: 1189, h: 841 }], ka = { e: 25, o: 10 };
function la(qa) { return { ok: false, folhas: [], avisos: [qa], motivo: qa }; }
function ma(qa, ra) {
var sa = ra || {}, ta = G(sa.acessibilidade), ua = b("ArqPranchas", "./arqpranchas.js"); if (!ua || !ua._cad || !c() || !d() || !e() || !f() || !h() || !j() || !k() || !m()) return la("Os motores das folhas de acessibilidade não carregaram. Feche e abra o programa de novo.");
var va = null, wa = ua._cad(qa, sa, { area: { x: 0, y: 0, w: 1140, h: 800 } }, function (xa) { va = na(xa, qa, sa, ta); return va; }); if (!va) return { ok: false, folhas: [], avisos: q(wa && wa.avisos), motivo: q(wa && wa.avisos)[0] || "" };
va.avisos = q(wa.avisos).filter(function (xa) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao|taxa de ocupa/i.test(xa); }).filter(function (xa, ya, za) { return za.indexOf(xa) === ya; });
va.imagensPorChave = wa.imagensPorChave || {}; va.jogo = "acessibilidade"; va.tituloPdf = "Projeto de acessibilidade"; va.cliente = r(sa.proprietario || sa.contratante); return va;
}
function na(qa, ra, sa, ta) {
var ua = d(), va = f()._int, wa = H(sa.padrao), xa = [], ya = ga(ra, ta, qa), za = va.CAR.w + 2, Aa = va.CAR.h + 2; qa.E = wa;
var Ba = ya.campos = { obra: r(sa.obra), ocupacao: oa(ta), local: ta.local || r(sa.local), bairro: ta.bairro, municipio: ta.municipio, uf: ta.uf, proprietario: ta.proprietario || r(sa.proprietario), rt: ta.rt || r(sa.responsavel), registro: ta.registro || r(sa.registro), art: ta.art, data: ta.data || r(sa.data) || va.dataHoje() };
var Ca = [0, 0]; ya.pavs.forEach(function (Sa) { var Ta = va.caixa(va.listasDoPav(qa, Sa).paredes, []); if (Ta[0] < Ta[2]) { Ca[0] = Math.max(Ca[0], Ta[2] - Ta[0]); Ca[1] = Math.max(Ca[1], Ta[3] - Ta[1]); } });
ya.escala = ta.escalaPlanta || D.filter(function (Sa) { return Ca[0] * 1000 / Sa + 60 <= 560 && Ca[1] * 1000 / Sa + 70 <= 460; })[0] || 100; ya.conferencia = fa(ya);
function Da(Sa, Ta, Ua, Va) { var Wa = c().novo(wa, true), Xa; qa.D = Wa; qa.def = { id: Sa, pav: 0, numero: "" }; try { Xa = ua.capturar(Wa, Va); } catch (Ya) { qa.avisos.push(Ua + ": " + (Ya && Ya.message ? Ya.message : String(Ya))); if (sa.depurar) throw Ya; return; } if (Xa.box) xa.push({ id: Sa, g: Ta, titulo: Ua, w: Xa.box[2] - Xa.box[0], h: Xa.box[3] - Xa.box[1], bloco: Xa, esc: "" }); }
function Ea(Sa, Ta, Ua) { var Va = qa.D, Wa = ua.marca(Va); Ua(); var Xa = ua.recorte(Va, Wa, ua.marca(Va)); if (Xa.box) { var Ya = Xa.box[0], Za = Xa.box[3] + 5; Va.texto(Ya, Za + 4, Sa, 4, { peso: 0.12 }); Va.texto(Ya, Za + 8.4, Ta ? "ESCALA: 1/" + Ta : "SEM ESCALA", 2.5); } }
function Fa(Sa) { if (xa.length) xa[xa.length - 1].esc = "1:" + Sa; }
ya.pavs.forEach(function (Sa) { var Ta = va.nomePav(ya, Sa); Da("planta-" + (Sa + 1), "planta", "ROTA ACESSÍVEL " + Ta, function () { Ea("Rota acessível: " + va.frase(Ta), ya.escala, function () { R(qa, ya, Sa); }); }); Fa(ya.escala); });
ya.banheiros.forEach(function (Sa, Ta) {
var Ua = r(Sa.a.nome).toUpperCase(); Da("banheiro-" + (Ta + 1), "banheiro", Ua, function () { Ea(r(Sa.a.nome) + ": planta", ta.escalaBanheiro, function () { W(qa, ya, Sa); }); }); Fa(ta.escalaBanheiro);
Sa.vistas.forEach(function (Va) { Da("banheiro-" + (Ta + 1) + "-vista-" + Va.letra, "banheiro", Ua, function () { Ea(r(Sa.a.nome) + ": vista " + Va.letra, ta.escalaBanheiro, function () { Y(qa, ya, Sa, Va); }); }); Fa(ta.escalaBanheiro); });
});
Da("modulos", "quadro", "MÓDULO DE REFERÊNCIA E GIROS", function () { Ea("Módulo de referência e giros", 50, function () { $(qa.D); }); }); Fa(50);
ya.quadro = ba(ya); if (ya.quadro.length) Da("quadro", "quadro", "QUADRO DE MEDIDAS", function () { f().tabela(qa.D, 0, 0, [84, 30, 34, 22], [{ cels: ["ITEM", "EXIGIDO", "PROJETO", "NBR 9050"], cab: true }].concat(ya.quadro), { titulo: "ACESSIBILIDADE: EXIGIDO E PROJETO", h: 2.3, al: ["E", "C", "C", "C"] }); });
if (ya.usadas.length) Da("pecas", "quadro", "RELAÇÃO DE PEÇAS", function () { f().tabela(qa.D, 0, 0, [92, 52, 16], [{ cels: ["PEÇA", "FABRICANTE E MODELO", "QTD"], cab: true }].concat(ya.usadas.map(function (Sa) { var Ta = Sa.q.av.valores || {}; return [Sa.nome, [Ta.Fabricante, Ta.Modelo].filter(Boolean).join(", ") || "a definir na compra", String(Sa.qtd)]; })), { titulo: "PEÇAS DE ACESSIBILIDADE", h: 2.3, al: ["E", "E", "C"] }); });
Da("notas", "quadro", "NOTAS", function () { va.notas(qa.D, 0, 0, 160, "NOTAS GERAIS", ea(ya)); });
ya.usadas.forEach(function (Sa, Ta) { Da("det-" + (Ta + 1), "detalhe", "DETALHE", function () { Z(qa, ya, Sa); }); });
var Ga = { planta: 0, banheiro: 1, quadro: 2, detalhe: 3 }; xa.forEach(function (Sa, Ta) { Sa.ord = Ga[Sa.g] * 1000 + Ta; }); xa.sort(function (Sa, Ta) { return Sa.ord - Ta.ord; });
var Ha = [Math.max.apply(null, xa.map(function (Sa) { return Sa.w; })), Math.max.apply(null, xa.map(function (Sa) { return Sa.h; }))], Ia = null; ja.some(function (Sa) { if (Ha[0] <= Sa.w - ka.e - ka.o - 8 && Ha[1] <= Sa.h - 2 * ka.o - 8) { Ia = Sa; return true; } return false; });
if (!Ia) { Ia = { id: "ESPECIAL", w: Math.ceil(Math.max(1189, Ha[0] + ka.e + ka.o + 12)), h: Math.ceil(Math.max(841, Ha[1] + 2 * ka.o + 12)) }; qa.avisos.push("A planta é maior que a A0 em 1/" + ya.escala + ": a folha saiu com " + Ia.w + " x " + Ia.h + " mm para não dividir o desenho."); }
var Ja = Ia.w - ka.e - ka.o - 8, Ka = Ia.h - 2 * ka.o - 8, La = va.arrumar(xa, Ja, Ka, za, Aa), Ma = []; La.forEach(function (Sa) { Ma = Ma.concat(e()._int.cobertos(Sa, Ja, Ka, za, Aa)); }); if (Ma.length) ya.conferencia.push({ nivel: "erro", texto: "Desenho encoberto na folha: " + Ma.join(", ") + ".", fonte: "", ids: [] });
var Na = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: Ma.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] }, Oa = ka.e + 4, Pa = ka.o + 4, Qa = "ACS";
var Ra = La.map(function (Sa, Ta) {
var Ua = c().novo(wa, true), Va = w(Ta + 1), Wa = Qa + "-" + Va, Xa = {}, Ya = {}; Sa.forEach(function (db) { Xa[db.b.id] = db.b.bloco; Ya[db.b.id] = db.b.esc || "SEM ESCALA"; }); ua.compor(Ua, { itens: Sa.map(function (db) { return { id: db.b.id, x: db.x, y: db.y, w: db.b.w, h: db.b.h }; }) }, Xa, { x: Oa, y: Pa }, { escalas: Ya, numerar: false });
var Za = c().conferir(Ua, [ka.e, ka.o, Ia.w - ka.o, Ia.h - ka.o]); Na.textoTexto += Za.textoTexto.length; Na.textoLinha += Za.textoLinha.length; Na.foraJanela += Za.foraJanela.length; Na.total += Za.total; Na.porFolha.push({ numero: Wa, textoTexto: Za.textoTexto, textoLinha: Za.textoLinha, foraJanela: Za.foraJanela });
var _a = c().novo(wa, false), $a = x(Ba), ab = Sa.map(function (db) { return db.b.titulo; }), bb = ab.indexOf("DETALHE") >= 0; ab = ab.filter(function (db, eb, fb) { return fb.indexOf(db) === eb && db !== "DETALHE"; }); if (bb) ab.push("DETALHES DAS PEÇAS");
_a.ret(ka.e, ka.o, Ia.w - ka.e - ka.o, Ia.h - 2 * ka.o, "INC-QUADRO"); $a.conteudo = ab.join(", "); $a.escala = "INDICADA"; $a.folha = Va + "/" + w(La.length); va.carimbo(_a, Ia.w - ka.o - va.CAR.w, Ia.h - ka.o - va.CAR.h, $a, { tituloProjeto: "PROJETO DE ACESSIBILIDADE" }); if (ta.nota) _a.texto(ka.e + 4, Ia.h - ka.o - 3, ta.nota, 2.5);
var cb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + t(Ia.w) + 'mm" height="' + t(Ia.h) + 'mm" viewBox="0 0 ' + t(Ia.w) + " " + t(Ia.h) + '" font-family="' + u(g().FONTE.css) + '" data-folha="acessibilidade-' + Va + '" data-numero="' + Wa + '"><title>' + u(Wa + " - " + ab.slice(0, 3).join(", ")) + '</title><rect x="0" y="0" width="' + t(Ia.w) + '" height="' + t(Ia.h) + '" fill="#fff"/><g data-corpo="1">' + Ua.svg() + '</g><g data-folha-moldura="1">' + _a.svg() + "</g></svg>"; if (/NaN|undefined/.test(cb)) qa.avisos.push("Folha " + Wa + ": há valor inválido no desenho.");
return { id: "acessibilidade-" + Va, tipo: "acessibilidade", tipos: ["acessibilidade"], rotulo: Va, numero: Wa, titulo: ab.slice(0, 3).join(", "), formato: Ia.id, escala: "INDICADA", svg: cb, blocos: Sa.map(function (db) { return db.b.id; }) };
});
return { ok: Ra.length > 0, folhas: Ra, formato: Ia.id, escalaPlanta: ya.escala, indices: qa.idx, lista: Ra.map(function (Sa) { return { numero: Sa.numero, titulo: Sa.titulo, formato: Sa.formato, escala: Sa.escala }; }), verificacao: Na, prefixo: Qa, revisao: r(sa.revisao) || "R00",
acessibilidade: { rotas: ya.pavs.map(function (Sa) { return ya.rotas[Sa]; }), banheiros: ya.banheiros.map(function (Sa) { return { id: Sa.a.id, nome: Sa.a.nome, vistas: Sa.vistas.length, faltas: q(Sa.conf && Sa.conf.faltas) }; }), quadro: ya.quadro, pecas: ya.usadas.map(function (Sa) { return { nome: Sa.nome, qtd: Sa.qtd, famId: Sa.q.f.famId, tipoId: Sa.q.f.tipoId }; }), conferencia: ya.conferencia, campos: Ba } };
}
function oa(qa) { var ra = r(qa.dados.divisao).toUpperCase(); if (!ra) return ""; var sa = q(i().divisoes && i().divisoes()).filter(function (ta) { return ta.divisao === ra; })[0]; return g().quebrar(ra + (sa ? " - " + r(sa.descricao) : ""), 2.3, 64).slice(0, 2).join("\n"); }
var pa = { VERSAO: 1, gerar: ma, normalizar: G, ESC_PLANTA: D, ESC_BANHO: E, _int: { malhas: L, real: M, malhaDe: K, alturas: N, cadeira: O, modulos: $, preparar: ga } };
a.AcsFolhas = pa;
if (typeof module !== "undefined" && module.exports) module.exports = pa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
