/*RA:a63bbe6d7c40daab596e224a8fa36ef8:7238fae46c224dc66b26fb1b5952ca00*/
(function (a) {
"use strict";
function b(Ha, Ia) { if (a[Ha]) return a[Ha]; if (typeof require === "function") { try { return require(Ia); } catch (Ja) { } } return null; }
function c() { return b("PscipDados", "./pscipdados.js"); }
function d() { return b("ArqDesenho", "./arqdesenho.js"); }
function e() { return b("ArqDiagrama", "./arqdiagrama.js"); }
function f() { return b("LegalMun", "./legalmun.js"); }
function g() { return b("ArqGeo", "./arqgeo.js"); }
function h() { return b("IncAuto", "./incauto.js"); }
function i() { return b("IncGeo", "./incgeo.js"); }
function j() { return b("IncRegras", "./incregras.js"); }
function k() { return b("IncSimbolos", "./incsimbolos.js"); }
function l() { return b("ArqEstilo", "./arqestilo.js"); }
function m() { return b("EscadaPlanta", "./escadaplanta.js"); }
function n() { return b("PscipDetalhes", "./pscipdetalhes.js"); }
function o(Ha) { return Array.isArray(Ha) ? Ha : []; }
function p(Ha) { return Ha == null ? "" : String(Ha); }
function q(Ha, Ia) { var Ja = Number(typeof Ha === "string" ? Ha.replace(",", ".") : Ha); return Ha != null && Ha !== "" && isFinite(Ja) ? Ja : Ia; }
function r(Ha) { return String(Math.round(Ha * 1000) / 1000); }
function s(Ha) { return p(Ha).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function t(Ha, Ia) { return Ha == null || !isFinite(Ha) ? "" : (Math.round(Ha * Math.pow(10, Ia)) / Math.pow(10, Ia)).toFixed(Ia).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function u(Ha) { return t(Ha, 2) + " m²"; }
function v(Ha) { return ("0" + Ha).slice(-2); }
function w(Ha, Ia) { return Math.sqrt((Ha[0] - Ia[0]) * (Ha[0] - Ia[0]) + (Ha[1] - Ia[1]) * (Ha[1] - Ia[1])); }
function x(Ha) { var Ia = {}; Object.keys(Ha).forEach(function (Ja) { Ia[Ja] = Ha[Ja]; }); return Ia; }
function y(Ha) { var Ia = c(); return Ia && Object.prototype.hasOwnProperty.call(Ia.PERFIS, p(Ha).toUpperCase()) ? Ia.PERFIS[p(Ha).toUpperCase()] : null; }
var z = "#ff0000";
var A = ["obra", "local", "bairro", "municipio", "proprietario", "rt", "registro", "data", "art", "nota"];
function B(Ha) {
Ha = Ha && typeof Ha === "object" ? Ha : {};
var Ia = { uf: p(Ha.uf || "MG").toUpperCase(), dados: Ha.dados && typeof Ha.dados === "object" ? Ha.dados : {}, situacao: p(Ha.situacao) || "nova", escalaPlanta: q(Ha.escalaPlanta, null), escalaImplantacao: q(Ha.escalaImplantacao, null), escalaSituacao: q(Ha.escalaSituacao, null) };
A.forEach(function (Ja) { Ia[Ja] = p(Ha[Ja]).trim().slice(0, 300); });
Ia.semDetalhes = Ha.semDetalhes === true;
return Ia;
}
function C(Ha, Ia) {
var Ja = [];
function Ka(La, Ma, Na) { if (La == null) return; var Oa = Array.isArray(Ma) ? Ma : [Ma]; if (La !== 1 && Oa.indexOf(La) < 0) Ja.push(Na + " em 1/" + t(La, 0) + " (pode: " + Oa.map(function (Pa) { return "1/" + t(Pa, 0); }).join(", ") + ")"); }
Ka(Ia.escalaPlanta, Ha.escalas.planta, "planta"); Ka(Ia.escalaImplantacao, Ha.escalas.implantacao, "implantação"); Ka(Ia.escalaSituacao, Ha.escalas.situacao, "situação");
return Ja.length ? "Escala que o Bombeiro não aceita: " + Ja.join("; ") + ". " + Ha.escalas.fonte + "." : "";
}
function D(Ha) {
var Ia = /^#([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(p(Ha)); if (!Ia) return "#000";
var Ja = Ia[1].length === 3 ? Ia[1].replace(/./g, "$&$&") : Ia[1], Ka = parseInt(Ja.slice(0, 2), 16), La = parseInt(Ja.slice(2, 4), 16), Ma = parseInt(Ja.slice(4), 16);
if (Math.max(Ka, La, Ma) - Math.min(Ka, La, Ma) < 8) return "#" + Ja;
var Na = Math.round(0.3 * Ka + 0.59 * La + 0.11 * Ma), Oa = ("0" + Math.min(150, Na).toString(16)).slice(-2); return "#" + Oa + Oa + Oa;
}
function E(Ha) {
var Ia = f().estilo(Ha);
Object.keys(Ia.camadas).forEach(function (Ka) { var La = Ia.camadas[Ka]; if (La) Ia.camadas[Ka] = { mm: La.mm, dash: La.dash, cor: D(La.cor || "#000") }; });
function Ja(Ka, La, Ma, Na) { Ia.camadas[Ka] = { mm: La, dash: Ma || null, cor: Na || z }; }
["ARQ-VAO-NOVO", "ARQ-ARCO-NOVO", "ARQ-BATENTE-NOVO"].forEach(function (Ka) { if (Ia.camadas[Ka]) Ia.camadas[Ka].cor = "#000"; });
Ja("INC-MEDIDA", 0.25); Ja("INC-ROTA", 0.35, "3 1.4"); Ja("ARQ-LIDER-INC", 0.13); Ja("INC-DET", 0.25, null, "#000"); Ja("INC-DET-FINO", 0.13, null, "#000"); Ja("INC-QUADRO", 0.35, null, "#000");
return Ia;
}
function F(Ha, Ia, Ja, Ka, La, Ma) {
var Na = k().simbolo(Ia); if (!Na) return false; Ma = Ma || {}; var Oa = Ma.cor || z, Pa = (Ma.rot || 0) * Math.PI / 180, Qa = Math.cos(Pa), Ra = Math.sin(Pa), Sa = Ma.cam || "INC-MEDIDA";
function Ta(Wa) { var Xa = (Wa[0] - 0.5) * La, Ya = (0.5 - Wa[1]) * La; return [Ja + Xa * Qa - Ya * Ra, Ka + Xa * Ra + Ya * Qa]; }
if (Ma.fundo !== false) { var Ua = Na.prims.filter(function (Wa) { return Wa.v || Wa.c; })[0]; if (Ua && Ua.v) Ha.add('<polygon points="' + Ua.v.map(Ta).map(function (Wa) { return r(Wa[0]) + "," + r(Wa[1]); }).join(" ") + '" fill="#fff" stroke="none"/>'); else if (Ua) { var Va = Ta(Ua.c); Ha.add('<circle cx="' + r(Va[0]) + '" cy="' + r(Va[1]) + '" r="' + r(Ua.c[2] * La) + '" fill="#fff" stroke="none"/>'); } }
Na.prims.forEach(function (Wa) {
if (Wa.l) Ha.poli(Wa.l.map(Ta), Sa, false); else if (Wa.v) Ha.poli(Wa.v.map(Ta), Sa, true); else if (Wa.p) Ha.cheio(Wa.p.map(Ta), Oa);
else if (Wa.c) { var Xa = Ta(Wa.c); Ha.circ(Xa[0], Xa[1], Wa.c[2] * La, Sa); } else if (Wa.cc) { var Ya = Ta(Wa.cc); Ha.ponto(Ya[0], Ya[1], Wa.cc[2] * La, Oa); }
else if (Wa.t) { var Za = Ta(Wa.t); Ha.texto(Za[0], Za[1], Wa.t[3], Math.max(1.8, Wa.t[2] * La / 0.72), { al: "C", cor: Oa, semCaixa: true }); }
});
return true;
}
var G = { "sin-retangular": [9.4, 5.4], "sin-quadrada": [7.2, 5.4], "sin-circular": [7.2, 7.2], "sin-triangular": [9.4, 7.6] };
function H(Ha) { return Ha.forma === "circ" || Ha.forma === "quad" || !Ha.alt || Math.abs(Ha.alt - Ha.larg) < 1 ? t(Ha.larg, 0) : t(Ha.larg, 0) + "x" + t(Ha.alt, 0); }
function I(Ha, Ia, Ja, Ka) {
var La = G[Ia.id] || G["sin-retangular"], Ma = La[0], Na = La[1], Oa = Ja - Ma / 2, Pa = Ka - Na / 2;
if (Ia.id === "sin-circular") { Ha.add('<circle cx="' + r(Ja) + '" cy="' + r(Ka) + '" r="' + r(Ma / 2) + '" fill="#fff"/>'); Ha.circ(Ja, Ka, Ma / 2, "INC-MEDIDA"); }
else if (Ia.id === "sin-triangular") { Ha.add('<polygon points="' + r(Oa) + "," + r(Pa + Na) + " " + r(Oa + Ma) + "," + r(Pa + Na) + " " + r(Ja) + "," + r(Pa) + '" fill="#fff"/>'); Ha.poli([[Oa, Pa + Na], [Oa + Ma, Pa + Na], [Ja, Pa]], "INC-MEDIDA", true); }
else { Ha.fundo(Oa, Pa, Ma, Na, "#fff"); Ha.ret(Oa, Pa, Ma, Na, "INC-MEDIDA"); }
if (Ia.id !== "sin-triangular") Ha.linha(Oa, Ka, Oa + Ma, Ka, "INC-MEDIDA");
var Qa = Ia.id === "sin-triangular" ? 1.6 : 0; Ha.texto(Ja, Ka - 0.65 + Qa, Ia.codigo, 1.9, { al: "C", cor: z, semCaixa: true }); if (Ia.larg) { var Ra = H(Ia), Sa = 1.8; Ha.texto(Ja, Ka + 2.05 + Qa * 0.6, Ra, Sa, { al: "C", cor: z, semCaixa: true }); }
}
function J(Ha, Ia, Ja, Ka, La, Ma) {
Ma = Ma || {}; var Na = l(), Oa = Ma.h || 2.5, Pa = 1.3, Qa = "ARQ-TABELA", Ra = Ja;
var Sa = Ka, Ta = Sa.reduce(function (Ua, Va) { return Ua + Va; }, 0);
if (Ma.titulo) { Ha.ret(Ia, Ja, Ta, 8, Qa); Ha.texto(Ia + Ta / 2, Ja + 5.3, Ma.titulo, 3.2, { al: "C", peso: 0.12 }); Ja += 8; }
La.forEach(function (Ua) {
var Va = Ua.cab, Wa = Ua.cels || Ua, Xa = Ua.uniao, Ya = Xa ? [Ta] : Sa, Za = Wa.map(function (ab, bb) { return p(ab && ab.t != null ? ab.t : ab).split("\n").reduce(function (cb, db) { return cb.concat(db ? Na.quebrar(db, Oa, Ya[bb] - 2 * Pa) : [""]); }, []); });
var _a = Math.max.apply(null, Za.map(function (ab) { return ab.length; })) * Oa * 1.36 + 2 * Pa + 0.2, $a = Ia; if (Ua.min) _a = Math.max(_a, Ua.min);
Za.forEach(function (ab, bb) {
var cb = Ya[bb]; if (Va || Ua.fundo) Ha.fundo($a, Ja, cb, _a, Va ? "#e6e6e6" : Ua.fundo); Ha.ret($a, Ja, cb, _a, Qa);
var db = Xa ? (Ua.al || "C") : (Va ? "C" : o(Ma.al)[bb] || "E"), eb = Ja + (_a - ab.length * Oa * 1.36) / 2 + Oa * 1.02;
ab.forEach(function (fb) { Ha.texto(db === "C" ? $a + cb / 2 : (db === "D" ? $a + cb - Pa : $a + Pa), eb, fb, Oa, { al: db, peso: Va || Ua.negrito ? 0.1 : 0.03, cor: Wa[bb] && Wa[bb].cor }); eb += Oa * 1.36; });
$a += cb;
});
Ja += _a;
});
return { w: Ta, h: Ja - Ra, y: Ja };
}
function K(Ha, Ia, Ja, Ka, La, Ma, Na) {
var Oa = l(); Na = Na || 2.5; Ha.texto(Ia, Ja + 3.2, La, 3.2, { peso: 0.12 }); Ja += 7.4;
Ma.forEach(function (Pa, Qa) { var Ra = (Qa + 1) + ". ", Sa = 5.4; Oa.quebrar(Pa, Na, Ka - Sa).forEach(function (Ta, Ua) { if (!Ua) Ha.texto(Ia, Ja + Na * 0.8, Ra, Na); Ha.texto(Ia + Sa, Ja + Na * 0.8, Ta, Na); Ja += Na * 1.42; }); Ja += 0.9; });
return Ja;
}
function L(Ha, Ia, Ja) {
var Ka = k(), La = [];
o(Ia && Ia.familias).forEach(function (Na) {
if (!Na || Na.id == null) return; var Oa = p(Na.famId); if (!/^inc-|extintor|corta-fogo|antipanico/i.test(Oa)) return;
var Pa = null; try { Pa = Ja ? Ja(Na.famId, Na.tipoId, Na.inst) : null; } catch (Wa) { Pa = null; }
var Qa = (Pa && Pa.valores) || {}, Ra = Qa.Codigo_simbolo, Sa = null;
if (Oa === "inc-extintor-apoio") return;
if (Oa === "inc-placa" && !Ra) return; Sa = Ka.deFamilia(Oa, Qa); if (!Sa) return;
if (Sa.codigo) { Sa.larg *= 1000; Sa.alt *= 1000; if (Sa.codigo === "S1/S2") { Sa.codigo = Sa.alt && Sa.larg / Sa.alt > 1.75 ? "S2" : "S1"; Sa.id = "sin-retangular"; Sa.forma = "ret"; } }
var Ta = q(Na.y, 0), Ua = q(Na.rotY, 0), Va = [q(Na.x, 0), q(Na.z, 0)];
La.push({ id: String(Na.id), famId: Oa, simb: Sa.id, codigo: Sa.codigo || "", larg: Sa.larg || 0, alt: Sa.alt || 0, forma: Sa.forma || "", p: Va, dir: [Math.sin(Ua), Math.cos(Ua)], y: Ta, pav: Ha.pavDe(Ta), va: Qa, host: Na.host || null, h: q(Qa.Altura_montagem, q(Qa.Altura_base, q(Qa.Altura_alca, null))) });
});
var Ma = { extintor: "ext-abc", hidrante_abrigo: "hid-simples", chuveiro_automatico: "spk", registro_recalque: "recalque-ret" };
o(Ia && Ia.instalacoes && Ia.instalacoes.pecas).forEach(function (Na) {
var Oa = Na && Ma[Na.peca]; if (!Oa) return; var Pa = q(Na.rotY, 0), Qa = q(Na.y, 0);
La.push({ id: String(Na.id), famId: "peca:" + Na.peca, simb: Oa, codigo: "", p: [q(Na.x, 0), q(Na.z, 0)], dir: [Math.sin(Pa), Math.cos(Pa)], y: Qa, pav: Ha.pavDe(Qa), va: { Capacidade_extintora: Na.capacidade || "", Dn: Na.dn }, h: null, tubo: true });
});
return La;
}
var M = { extintor: /^(ext|rod)-/, hidrante: /^(hid-simples|hid-duplo|mangotinho)$/, recalque: /^recalque/, placa: /^sin-/, ilum: /^ilum/, acionador: /^acionador$/, central: /^al-central$/, avisador: /^al-(sirene|falante|gongo|visual|audiovisual)$/, detector: /^det-/, spk: /^spk/, pcf: /^pcf-/, antipanico: /^antipanico$/, botoeira: /^botoeira$/, glp: /^glp$/ };
function N(Ha, Ia) { return Ha.filter(function (Ja) { return M[Ia].test(Ja.simb); }); }
function O(Ha, Ia, Ja) {
var Ka = i(), La = w(Ia, Ja); if (La < 1e-6) return true; var Ma = -(Ja[1] - Ia[1]) / La, Na = (Ja[0] - Ia[0]) / La;
return [0, 0.32, -0.32].every(function (Oa) { return !Ka.bloqueado(Ha, [Ia[0] + Ma * Oa, Ia[1] + Na * Oa], [Ja[0] + Ma * Oa, Ja[1] + Na * Oa]); });
}
function P(Ha, Ia) {
var Ja = [Ia[0]], Ka = 0, La = i();
while (Ka < Ia.length - 1) {
var Ma = Ia.length - 1; while (Ma > Ka + 1 && !O(Ha, Ia[Ka], Ia[Ma])) Ma--;
if (Ma === Ka + 1) { var Na = Math.min(Ia.length - 1, Ka + 2); while (Na < Ia.length - 1 && Na - Ka < 14 && !La.bloqueado(Ha, Ia[Ka], Ia[Na + 1])) Na++; Ma = La.bloqueado(Ha, Ia[Ka], Ia[Na]) ? Ka + 1 : Na; }
Ja.push(Ia[Ma]); Ka = Ma;
}
for (var Oa = 1; Oa < Ja.length - 1;) { var Pa = Ja[Oa - 1], Qa = Ja[Oa], Ra = Ja[Oa + 1], Sa = Math.abs((Qa[0] - Pa[0]) * (Ra[1] - Pa[1]) - (Qa[1] - Pa[1]) * (Ra[0] - Pa[0])) / (w(Pa, Ra) || 1); if (Sa < 0.06 && !La.bloqueado(Ha, Pa, Ra)) Ja.splice(Oa, 1); else Oa++; }
return Ja;
}
function Q(Ha, Ia, Ja, Ka) {
var La = [], Ma = [], Na, Oa = -1; Ha.vaos.forEach(function (Ta) { if (Ta.pav !== Ia || Ta.tipo === "janela") return; var Ua = Ha.porParede[Ta.parede], Va = b("EsqAuto", "./esqauto.js"); if (!Ua || !Va) return; var Wa = Va.ptParede(Ua, Ta.t, 0), Xa = Va.ptParede(Ua, Ta.t + 1, 0); La.push({ c: Wa, ux: Xa[0] - Wa[0], uz: Xa[1] - Wa[1], m: Ta.largura / 2 }); });
for (Na = 0; Na < Ka.length; Na++) { var Pa = Ka[Na], Qa = Ka[Na + 1]; if (!Qa) break; La.forEach(function (Ta) { var Ua = -(Pa[0] - Ta.c[0]) * Ta.uz + (Pa[1] - Ta.c[1]) * Ta.ux, Va = -(Qa[0] - Ta.c[0]) * Ta.uz + (Qa[1] - Ta.c[1]) * Ta.ux; if (Ua * Va > 0 || Math.abs(Ua - Va) < 1e-9) return; var Wa = Ua / (Ua - Va), Xa = Pa[0] + (Qa[0] - Pa[0]) * Wa, Ya = Pa[1] + (Qa[1] - Pa[1]) * Wa; if (Math.abs((Xa - Ta.c[0]) * Ta.ux + (Ya - Ta.c[1]) * Ta.uz) <= Ta.m + 0.05 && Ma[Ma.length - 1] !== Ta) { Ta.i = Na; Ma.push(Ta); } }); }
if (!Ma.length) return P(Ja, Ka); var Ra = [];
Ma.forEach(function (Ta) { var Ua = Ka.slice(Oa + 1, Ta.i + 1).filter(function (Va) { return w(Va, Ta.c) > 0.45; }); Ra = Ra.concat(Ua.length ? P(Ja, Ua.concat([Ta.c])).slice(0, -1) : [], [Ta.c]); Oa = Ta.i; });
var Sa = Ka.slice(Oa + 1).filter(function (Ta) { return w(Ta, Ma[Ma.length - 1].c) > 0.45; }); if (Sa.length) Ra = Ra.concat(P(Ja, [Ra[Ra.length - 1]].concat(Sa)).slice(1)); return Ra;
}
function R(Ha, Ia) {
var Ja = Ha.rede(Ia), Ka = i(), La = o(Ha.saidas[Ia]).filter(function (Ra) { return Ra.interno; }); if (!Ja || !La.length) return { linhas: [], amb: {}, saidas: La };
var Ma = Ka.distancias(Ja, La.map(function (Ra) { return Ra.interno; })), Na = {}, Oa = [], Pa = [];
Ha.ambientes.forEach(function (Ra) {
if (Ra.pav !== Ia) return; var Sa = Ka.maisLonge(Ja, Ma, function (Ta) { return Ja.amb[Ta] === Ra.id; });
if (!Sa) { Na[Ra.id] = { d: null }; return; } Na[Ra.id] = { d: Sa.d, p: Sa.p, i: Sa.i };
if (!/^(poco|tecnico)$/.test(Ra.tipo.id)) Pa.push({ a: Ra, m: Sa });
});
Pa.sort(function (Ra, Sa) { return Sa.m.d - Ra.m.d; });
var Qa = S(Ja, La);
Pa.forEach(function (Ra) {
var Sa = T(Ja, Qa, Ra.m.i), Ta = Sa[Sa.length - 1], Ua = La[0], Va = null, Wa, Xa; La.forEach(function (cb) { if (w(cb.interno, Ta) < w(Ua.interno, Ta)) Ua = cb; }); Ra.s = Ua;
for (Wa = 0; Wa < Sa.length && !Va; Wa++) for (Xa = 0; Xa < Oa.length && !Va; Xa++) {
if (Oa[Xa].saida !== Ua) continue; var Ya = Oa[Xa].pts;
for (var Za = 0; Za + 1 < Ya.length; Za++) { var _a = U(Sa[Wa], Ya[Za], Ya[Za + 1]); if (w(Sa[Wa], _a) < 1.1 && !Ka.bloqueado(Ja, Sa[Wa], _a)) { Va = { i: Wa, p: _a }; break; } }
}
var $a; if (Va) { $a = Q(Ha, Ia, Ja, Sa.slice(0, Math.max(1, Va.i + 1)).concat([Va.p])); if (w($a[$a.length - 1], Va.p) > 0.01) $a.push(Va.p); }
else { $a = Q(Ha, Ia, Ja, Sa); $a.push(Ua.interno); if (Ua.centro) { var ab = [Ua.centro[0] - Ua.interno[0], Ua.centro[1] - Ua.interno[1]], bb = Math.sqrt(ab[0] * ab[0] + ab[1] * ab[1]) || 1; $a.push([Ua.centro[0] + ab[0] / bb * 0.9, Ua.centro[1] + ab[1] / bb * 0.9]); } }
Oa.push({ amb: Ra.a, d: Ra.m.d, pts: $a, saida: Ua, ramo: !!Va });
});
La.forEach(function (Ra) { if (!Ra.centro || Oa.some(function (Wa) { return Wa.saida === Ra; })) return; var Sa = [Ra.interno[0] - Ra.centro[0], Ra.interno[1] - Ra.centro[1]], Ta = Math.sqrt(Sa[0] * Sa[0] + Sa[1] * Sa[1]) || 1, Ua = [Sa[0] / Ta, Sa[1] / Ta], Va = 2.6; while (Va > 0.7 && Ka.bloqueado(Ja, Ra.interno, [Ra.centro[0] + Ua[0] * Va, Ra.centro[1] + Ua[1] * Va])) Va -= 0.3; Oa.push({ amb: Ra.amb, d: null, pts: [[Ra.centro[0] + Ua[0] * Va, Ra.centro[1] + Ua[1] * Va], Ra.interno, [Ra.centro[0] - Ua[0] * 0.9, Ra.centro[1] - Ua[1] * 0.9]], saida: Ra, ramo: false }); });
return { linhas: Oa, amb: Na, saidas: La, dist: Ma };
}
function S(Ha, Ia) {
var Ja = i(), Ka = Ha.adj, La = Ha.nx * Ha.nz, Ma = new Float64Array(La), Na = [], Oa, Pa, Qa = new Float64Array(La), Ra = 0.9, Sa = new Int32Array(La);
for (Oa = 0; Oa < La; Oa++) { Ma[Oa] = Infinity; Qa[Oa] = Infinity; Sa[Oa] = -1; }
Ha.lista.forEach(function (_a) { if ((Ka[_a] || []).length < 32) { Ma[_a] = 0; Na.push(_a); } });
for (Pa = 0; Pa < Na.length; Pa++) { var Ta = Ka[Na[Pa]] || []; for (Oa = 0; Oa < Ta.length; Oa += 2) if (Ma[Na[Pa]] + Ta[Oa + 1] < Ma[Ta[Oa]] - 1e-9 && Ma[Na[Pa]] < Ra) { Ma[Ta[Oa]] = Ma[Na[Pa]] + Ta[Oa + 1]; Na.push(Ta[Oa]); } }
var Ua = []; function Va(_a) { Ua.push(_a); var $a = Ua.length - 1; while ($a > 0) { var ab = ($a - 1) >> 1; if (Ua[ab][0] <= Ua[$a][0]) break; var bb = Ua[ab]; Ua[ab] = Ua[$a]; Ua[$a] = bb; $a = ab; } }
function Wa() { var _a = Ua[0], $a = Ua.pop(); if (Ua.length) { Ua[0] = $a; var ab = 0; for (;;) { var bb = 2 * ab + 1, cb = ab; if (bb < Ua.length && Ua[bb][0] < Ua[cb][0]) cb = bb; if (bb + 1 < Ua.length && Ua[bb + 1][0] < Ua[cb][0]) cb = bb + 1; if (cb === ab) break; var db = Ua[cb]; Ua[cb] = Ua[ab]; Ua[ab] = db; ab = cb; } } return _a; }
Ia.forEach(function (_a) { var $a = Ja.celula(Ha, _a.interno); if ($a) { Qa[$a.i] = $a.d; Va([$a.d, $a.i]); } });
while (Ua.length) { var Xa = Wa(); if (Xa[0] > Qa[Xa[1]]) continue; var Ya = Ka[Xa[1]] || []; for (Oa = 0; Oa < Ya.length; Oa += 2) { var Za = Xa[0] + Ya[Oa + 1] * (1 + 2.5 * Math.max(0, 1 - Math.min(Ra, Ma[Ya[Oa]]) / Ra)); if (Za < Qa[Ya[Oa]]) { Qa[Ya[Oa]] = Za; Sa[Ya[Oa]] = Xa[1]; Va([Za, Ya[Oa]]); } } }
return { d: Qa, pred: Sa };
}
function T(Ha, Ia, Ja) { var Ka = i(), La = [Ka.centro(Ha, Ja)], Ma = 0; while (Ia.pred[Ja] >= 0 && Ma++ < 5000) { Ja = Ia.pred[Ja]; La.push(Ka.centro(Ha, Ja)); } return La; }
function U(Ha, Ia, Ja) { var Ka = Ja[0] - Ia[0], La = Ja[1] - Ia[1], Ma = Ka * Ka + La * La, Na = Ma > 0 ? Math.max(0, Math.min(1, ((Ha[0] - Ia[0]) * Ka + (Ha[1] - Ia[1]) * La) / Ma)) : 0; return [Ia[0] + Ka * Na, Ia[1] + La * Na]; }
function V(Ha) { var Ia = b("EsqRegras", "./esqregras.js"), Ja = Ia && Ia.CRITERIOS && Ia.CRITERIOS.descontoVaoLivre ? Ia.CRITERIOS.descontoVaoLivre.valor : 0.05; return (Ha.correr ? q(Ha.largura, 0) : q(Ha.folha, Ha.largura)) - Ja; }
function W(Ha, Ia, Ja, Ka, La) {
var Ma = j(), Na = [], Oa = Ma.capacidade(Ja.divisao) || {}, Pa = Ma.regraPopulacao(Ja.divisao), Qa = Ma.UP().valor;
Ia.pavimentos.forEach(function (Ra) {
var Sa = { pav: Ra, nome: Ha.pavs[Ra] ? Ha.pavs[Ra].nome : "Pavimento " + (Ra + 1), linhas: [], total: 0, pendente: false, regra: Pa.tipo === "area" ? "1 pessoa / " + t(Pa.m2, Pa.m2 % 1 ? 1 : 0) + " m²" : (Pa.tipo === "dormitorio" ? Pa.porDorm + " pessoas / dormitório" : ""), fonte: Pa.fonte }, Ta = 0, Ua = o(Ha.saidas[Ra]), Va = Ka[Ra];
Ha.ambientes.forEach(function (_a) { if (_a.pav !== Ra) return; var $a = Ia.porAmb[_a.id] || {}; if ($a.p == null) Sa.pendente = true; else Ta += $a.p; Sa.linhas.push({ id: _a.id, nome: _a.nome, area: _a.area, p: $a.p, lotacao: $a.p == null ? null : Math.ceil($a.p - 1e-9), conta: $a.p == null || $a.p > 0 || !/não conta/.test(p($a.regra)) }); });
Sa.total = Math.ceil(Ta - 1e-9);
if (Pa.tipo === "dormitorio" && !(Sa.total > 0) && Sa.linhas.length) { Sa.pendente = true; Sa.semDorm = true; }
if (!Sa.pendente) { Sa.acessosUP = Oa.acessos ? Ma.unidades(Sa.total, Oa.acessos) : null; Sa.portasUP = Oa.portas ? Ma.unidades(Sa.total, Oa.portas) : null; }
var Wa = !Sa.pendente && Sa.total <= 20 ? Ma.larguraRestrita() : Ma.larguraMinima(Ja.divisao); Sa.larguraAcesso = Sa.acessosUP ? Math.max(Wa.valor, Sa.acessosUP * Qa) : Wa.valor; Sa.larguraAcessoFonte = Wa.fonte; Sa.larguraEscada = null;
var Xa = Ua.filter(function (_a) { return _a.v; }); Sa.portas = Xa.map(function (_a) { return { id: _a.id, largura: V(_a.v) }; }); Sa.portasLargura = Sa.portas.reduce(function (_a, $a) { return _a + $a.largura; }, 0);
Sa.portaExigida = Sa.portasUP ? Ma.portaVao(Sa.portasUP).valor : null;
var Ya = Ma.distanciaMaxima({ tipo: Ja.tipo.tipo, divisao: Ja.divisao, terreo: Ra === q(Ha.acesso, 0), varias: Ua.length >= 2, chuveiros: Ja.chuveiros, deteccao: Ja.deteccao }); Sa.distMax = Ya && q(Ya.valor, null); Sa.distFonte = Ya && Ya.fonte;
Sa.distReal = Va && Va.linhas.length ? Va.linhas[0].d : null; Sa.saidas = Ua.length; Sa.capacidade = Oa;
Sa.corredor = null; Ha.ambientes.forEach(function (_a) { if (_a.pav !== Ra || _a.tipo.id !== "circulacao" || o(_a.pts).length !== 4) return; var $a = Math.min(w(_a.pts[0], _a.pts[1]), w(_a.pts[1], _a.pts[2])); if (Sa.corredor == null || $a < Sa.corredor) Sa.corredor = $a; });
var Za = q(Ha.pavs[Ra] && Ha.pavs[Ra].cota, 0); Sa.escadaLargura = null; o(La && La.caixas).forEach(function (_a) { if (_a && _a.tipo === "escada" && _a.escada && _a.escada.lances) {
var $a = _a.escada.par || {}, ab = q($a.base, 0) + (Ra > q(Ha.acesso, 0) ? q($a.desnivel, 0) : 0); if (Ra === q(Ha.acesso, 0) || Math.abs(ab - Za) > 0.35) return; var bb = Math.min.apply(null, _a.escada.lances.map(function (cb) { return cb.largura; })); if (Sa.escadaLargura == null || bb < Sa.escadaLargura) Sa.escadaLargura = bb; } });
Na.push(Sa);
});
Na.forEach(function (Ra) {
Ra.escadasUP = null; if (Ra.pav === q(Ha.acesso, 0) || !Oa.escadas) return; var Sa = Ra.pav > q(Ha.acesso, 0), Ta = Na.filter(function (Wa) { return Sa ? Wa.pav >= Ra.pav : Wa.pav <= Ra.pav; }); if (Ta.some(function (Wa) { return Wa.pendente; })) return;
var Ua = Math.max.apply(null, Ta.map(function (Wa) { return Wa.total; })), Va = Ma.larguraEscada(Ja.divisao, Ja.altura, Ua); Ra.escadasUP = Va.up; Ra.larguraEscada = Va.valor; Ra.escadaFonte = Va.fonte; Ra.escadaPessoas = Ua;
});
return Na;
}
function X(Ha, Ia) {
var Ja = Ha.dados; function Ka(La) { return La && La.status !== "demolido" && La.pav === Ia; }
return { paredes: o(Ja.paredes).filter(function (La) { return Ka(La) && !La.muro; }), pilares: o(Ja.pilares).filter(Ka), vaos: o(Ja.vaos).filter(Ka), moveis: o(Ja.moveis).filter(Ka), ambientes: o((Ha.depois || Ja).ambientes).filter(Ka) };
}
function Y(Ha, Ia, Ja, Ka) {
var La = Ha.D, Ma = d(), Na = g(), Oa = Ha.pf.escalas.planta, Pa = X(Ha, Ja), Qa = Z(Pa.paredes, Ia.eq.filter(function (fb) { return fb.pav === Ja && !fb.fora; })), Ra = Ma.mapa(Qa, 0, 0, 1000 / Oa), Sa = Ra.k, Ta = Ia.L.pavs[Ja], Ua = q(Ta && Ta.cota, 0), Va = {}, Wa = Ia.mem.filter(function (fb) { return fb.pav === Ja; })[0], Xa = Ia.areaPav[Ja], Ya = [];
Ra.den = Oa; Pa.paredes.forEach(function (fb) { Va[fb.id] = fb; });
Ma.paredesPlanta(La, Ra, Pa.paredes, "layout", Pa.vaos); Ma.pilaresPlanta(La, Ra, Pa.pilares, "layout");
if (/^F/.test(Ia.K.divisao)) Ma.moveisPlanta(La, Ra, Pa.moveis.filter(function (fb) { return !/^inc-/.test(p(fb.famId)); }));
Ma.vaosPlanta(La, Ra, Pa.vaos, Va, "layout");
var Za = m() ? m().doPavimento(Ia.estado, Ua) : { sobe: [], desce: [] }, _a = [];
Za.sobe.concat(Za.desce).forEach(function (fb) { var gb = m().escada(La, Ra, fb, { cota: Ua }); if (gb) _a.push(gb); });
var $a = m() ? m().doPavimento(Ia.estado, Ua, "rampa") : { sobe: [], desce: [] }; $a.sobe.concat($a.desce).forEach(function (fb) { var gb = m().rampa(La, Ra, fb, { cota: Ua }); if (gb) _a.push(gb); });
var ab = La.sg.length; Ma.cotasExternas(La, Ra, Pa.paredes, Pa.vaos, { ambientes: Pa.ambientes }); void ab;
if (!Ka) aa(La, Ra, Ia, Ja);
var bb = Ia.eq.filter(function (fb) { return fb.pav === Ja && !fb.fora && (Ka ? M.spk.test(fb.simb) : !M.spk.test(fb.simb)); }), cb = ["pcf", "extintor", "hidrante", "central", "acionador", "avisador", "ilum", "placa"];
function db(fb) { for (var gb = 0; gb < cb.length; gb++) if (M[cb[gb]].test(fb.simb)) return gb; return cb.length; }
bb.sort(function (fb, gb) { return db(fb) - db(gb); }).forEach(function (fb) { if (!ba(La, Ra, fb)) Ya.push(fb.id); });
var eb = {}; if (Wa) Wa.linhas.forEach(function (fb) { eb[fb.id] = fb; });
Pa.ambientes.forEach(function (fb) {
var gb = Na.bbox(fb.pts), hb = Ra.P(gb[0], gb[1]), ib = Ra.P(gb[2], gb[3]), jb = [hb[0] + 0.6, hb[1] + 0.6, ib[0] - 0.6, ib[1] - 0.6], kb = Ra.P(q(fb.cx, (gb[0] + gb[2]) / 2), q(fb.cz, (gb[1] + gb[3]) / 2)), lb = eb[fb.id], mb = { t: p(fb.nome).toUpperCase(), h: 2.5 }, nb = { t: "A = " + u(fb.area), h: 2.2 }, ob = lb && lb.lotacao > 0 ? { t: "LOTAÇÃO: " + lb.lotacao + (lb.lotacao > 1 ? " PESSOAS" : " PESSOA"), h: 2.2 } : null;
if (Ka) ob = null;
var pb = [[mb, nb, ob], [mb, nb], [mb]].map(function (rb) { return rb.filter(Boolean); }), qb = Ma.rotuloBloco(La, kb, null, jb, { jogos: pb, h: 2.4 });
if (!qb && !Ma.rotuloLivre(La, kb, mb.t, 2.2, fb.pts.map(function (rb) { return Ra.Pp(rb); }))) Ya.push(fb.nome);
});
Ma.cotasInternas(La, Ra, Pa.ambientes, { moveis: [], semLugar: [], cruza: [] });
if (!Ka) _(La, Ra, Ia, Ja, Ua, Pa);
_a.forEach(function (fb) {
var gb = fb.caixa, hb = 2.2, ib = Math.max.apply(null, fb.texto.map(function (sb) { return Ma.largTexto(sb, hb); })), jb = fb.texto.length * 3, kb = Ra.P(gb.cx, gb.cz), lb = Pa.ambientes.filter(function (sb) { return Na.pontoEmPol([gb.cx, gb.cz], sb.pts); })[0], mb = lb ? Na.bbox(lb.pts.map(Ra.Pp)) : null, nb = Ra.P(Qa[0], Qa[1]), ob = Ra.P(Qa[2], Qa[3]);
var pb = mb ? La.procura([kb[0], mb[1] + jb / 2 + 1], ib, jb, [mb[0] + 0.6, mb[1] + 0.6, mb[2] - 0.6, mb[3] - 0.6], { passo: 0.8, folga: 0.2 }) : null, qb = !pb;
if (!pb) { var rb = kb[0] - nb[0] < ob[0] - kb[0]; pb = La.procura([rb ? nb[0] - ib / 2 - 28 : ob[0] + ib / 2 + 28, kb[1]], ib, jb, [nb[0] - 90, nb[1] - 40, ob[0] + 90, ob[1] + 40], { passo: 1.5 }); }
if (!pb) return; fb.texto.forEach(function (sb, tb) { La.texto(pb[0] - ib / 2, pb[1] - jb / 2 + 2.2 + tb * 3, sb, hb); }); if (qb) { La.linha(pb[0] + (pb[0] < kb[0] ? ib / 2 + 1 : -ib / 2 - 1), pb[1], kb[0], kb[1], "ARQ-LIDER-INC"); La.ponto(kb[0], kb[1], 0.45, z); }
});
if (Ya.length) Ha.avisos.push("Planta " + (Ta ? Ta.nome : Ja + 1) + ": sem lugar livre para " + Ya.length + (Ya.length > 1 ? " itens" : " item") + " (" + Ya.slice(0, 4).join(", ") + ").");
void Xa; return Ra;
}
function Z(Ha, Ia) {
var Ja = [1e9, 1e9, -1e9, -1e9]; Ha.forEach(function (Ka) { o(Ka.pts).forEach(function (La) { Ja[0] = Math.min(Ja[0], La[0]); Ja[1] = Math.min(Ja[1], La[1]); Ja[2] = Math.max(Ja[2], La[0]); Ja[3] = Math.max(Ja[3], La[1]); }); });
if (Ja[0] > Ja[2]) Ia.forEach(function (Ka) { Ja = [Math.min(Ja[0], Ka.p[0]), Math.min(Ja[1], Ka.p[1]), Math.max(Ja[2], Ka.p[0]), Math.max(Ja[3], Ka.p[1])]; });
return Ja;
}
function _(Ha, Ia, Ja, Ka, La, Ma) {
var Na = Ma.ambientes.slice().sort(function (Ua, Va) { return Va.area - Ua.area; })[0]; if (!Na) return; var Oa = d().nivelTxt(q(Na.base, La)), Pa = d().largTexto(Oa, 2.2) + 5, Qa = g().bbox(Na.pts.map(Ia.Pp)), Ra = Ha.procura([Qa[0] + 8, Qa[3] - 6], Pa, 4.4, [Qa[0] + 1, Qa[1] + 1, Qa[2] - 1, Qa[3] - 1]);
if (!Ra) return; var Sa = Ra[0] - Pa / 2 + 1.6, Ta = Ra[1]; Ha.circ(Sa, Ta, 1.4, "ARQ-FINA"); Ha.linha(Sa - 1.4, Ta, Sa + 1.4, Ta, "ARQ-FINA"); Ha.linha(Sa, Ta - 1.4, Sa, Ta + 1.4, "ARQ-FINA"); Ha.cheio([[Sa, Ta], [Sa + 1.4, Ta], [Sa, Ta - 1.4]], "#000"); Ha.cheio([[Sa, Ta], [Sa - 1.4, Ta], [Sa, Ta + 1.4]], "#000"); Ha.texto(Sa + 2.4, Ta + 0.9, Oa, 2.2);
}
function $(Ha, Ia, Ja, Ka, La) { La = La || 2.6; Ha.cheio([[Ia[0] + Ja * La / 2, Ia[1] + Ka * La / 2], [Ia[0] - Ja * La / 2 - Ka * La * 0.42, Ia[1] - Ka * La / 2 + Ja * La * 0.42], [Ia[0] - Ja * La / 2 + Ka * La * 0.42, Ia[1] - Ka * La / 2 - Ja * La * 0.42]], z); }
function aa(Ha, Ia, Ja, Ka) {
var La = Ja.rt[Ka], Ma = Ja.mem.filter(function (Qa) { return Qa.pav === Ka; })[0], Na = d(), Oa = [], Pa = []; if (!La) return;
La.linhas.forEach(function (Qa, Ra) {
var Sa = Qa.pts.map(Ia.Pp), Ta, Ua = 14; if (Sa.length < 2) return;
for (Ta = 0; Ta + 1 < Sa.length; Ta++) {
var Va = Sa[Ta], Wa = Sa[Ta + 1], Xa = w(Va, Wa); if (Xa < 0.05) continue; var Ya = (Wa[0] - Va[0]) / Xa, Za = (Wa[1] - Va[1]) / Xa; Ha.linha(Va[0], Va[1], Wa[0], Wa[1], "INC-ROTA");
for (var _a = Ua; _a < Xa - 2; _a += 24) $(Ha, [Va[0] + Ya * _a, Va[1] + Za * _a], Ya, Za); Ua = Math.max(6, (_a - Xa));
if (Ta === Sa.length - 2 && !Qa.ramo && Oa.indexOf(Qa.saida.id) < 0) {
Oa.push(Qa.saida.id); $(Ha, [Wa[0] - Ya * 1.6, Wa[1] - Za * 1.6], Ya, Za, 3.2); [0.6, 1.5].forEach(function ($a) { Ha.linha(Wa[0] + Ya * $a - Za * 2, Wa[1] + Za * $a + Ya * 2, Wa[0] + Ya * $a + Za * 2, Wa[1] + Za * $a - Ya * 2, "INC-MEDIDA"); });
Pa.push((function ($a, ab, bb, cb) { return function () { var db = cb.v ? V(cb.v) : null, eb = (cb.escada ? "ACESSO À ESCADA" : "SAÍDA") + (db ? " " + t(db, 2) + " m" : ""), fb = Ma && !Ma.pendente && La.saidas.length === 1 ? "FLUXO: " + Ma.total + " PESSOAS" : "", gb = Math.max(Na.largTexto(eb, 2.4), Na.largTexto(fb, 2.2)), hb = Ha.procura([$a[0] + ab * 8 + (Math.abs(ab) < 0.5 ? gb / 2 + 5 : ab * gb / 2), $a[1] + bb * 5], gb, fb ? 6.2 : 3, [$a[0] - 45, $a[1] - 25, $a[0] + 45, $a[1] + 25], { passo: 1.5 });
if (hb) { Ha.texto(hb[0], hb[1] + (fb ? -0.6 : 1), eb, 2.4, { al: "C", cor: z }); if (fb) Ha.texto(hb[0], hb[1] + 2.8, fb, 2.2, { al: "C", cor: z }); }
}; })(Wa, Ya, Za, Qa.saida));
}
}
Ha.ponto(Sa[0][0], Sa[0][1], 0.8, z);
if (Qa.d != null) Pa.push(function () { var $a = t(Qa.d, 1) + " m", ab = Na.largTexto($a, 2.2) + 0.6, bb = g().bbox(o(Qa.amb.pts).map(Ia.Pp)), cb = Ha.procura([Sa[0][0] + (Sa[1][0] > Sa[0][0] ? 1 : -1) * (ab / 2 + 1.6), Sa[0][1]], ab, 2.6, [Math.max(bb[0], Sa[0][0] - 18), Math.max(bb[1], Sa[0][1] - 14), Math.min(bb[2], Sa[0][0] + 18), Math.min(bb[3], Sa[0][1] + 14)], { passo: 0.8, folga: 0.25 });
if (cb) Ha.texto(cb[0], cb[1] + 0.8, $a, 2.2, { al: "C", cor: z }); void Ra; });
});
Pa.forEach(function (Qa) { Qa(); });
}
function ba(Ha, Ia, Ja) {
var Ka = 5, La = /^sin-/.test(Ja.simb), Ma = La ? (G[Ja.simb] || [9.4, 5.4]) : [Ka, Ka], Na = Ma[0], Oa = Ma[1], Pa = Ia.Pp(Ja.p), Qa = Ja.dir[0], Ra = Ja.dir[1], Sa = "", Ta = d();
if (M.pcf.test(Ja.simb)) { Sa = Ja.simb.replace("pcf-", "PCF P-"); var Ua = Ha.procura([Pa[0] + Qa * 5, Pa[1] + Ra * 5], Ta.largTexto(Sa, 2.2), 2.6, [Pa[0] - 20, Pa[1] - 20, Pa[0] + 20, Pa[1] + 20]); if (!Ua) return false; Ha.texto(Ua[0], Ua[1] + 0.8, Sa, 2.2, { al: "C", cor: z }); return true; }
if (M.extintor.test(Ja.simb)) Sa = p(Ja.va.Capacidade_extintora); if (M.spk.test(Ja.simb)) { Na = Oa = Ka = 4; }
var Va = [Pa[0] + Qa * (Math.abs(Qa) * Na / 2 + Math.abs(Ra) * Oa / 2 + 0.7), Pa[1] + Ra * (Math.abs(Qa) * Na / 2 + Math.abs(Ra) * Oa / 2 + 0.7)], Wa = -Ra, Xa = Qa, Ya = null, Za, _a;
if (Ja.tubo && M.spk.test(Ja.simb)) Va = Pa;
for (_a = 0; _a < 14 && !Ya; _a++) for (Za = 0; Za < 17; Za++) { var $a = (Za % 2 ? 1 : -1) * Math.ceil(Za / 2) * 1.2, ab = Va[0] + Wa * $a + Qa * _a * 1.3, bb = Va[1] + Xa * $a + Ra * _a * 1.3; if (Ha.livre([ab - Na / 2, bb - Oa / 2, ab + Na / 2, bb + Oa / 2], 0.25)) { var cb = Math.abs($a) + _a * 1.3; if (!Ya || cb < Ya.c) Ya = { x: ab, y: bb, c: cb }; } }
if (!Ya) for (_a = 0; _a < 14 && !Ya; _a++) for (Za = 0; Za < 17; Za++) { ab = Va[0] + Wa * ((Za % 2 ? 1 : -1) * Math.ceil(Za / 2) * 1.2) - Qa * (_a * 1.3 + 2 * Na); bb = Va[1] + Xa * ((Za % 2 ? 1 : -1) * Math.ceil(Za / 2) * 1.2) - Ra * (_a * 1.3 + 2 * Oa); if (Ha.livre([ab - Na / 2, bb - Oa / 2, ab + Na / 2, bb + Oa / 2], 0.25)) { Ya = { x: ab, y: bb, c: 30 }; break; } }
if (!Ya) return false;
if (Ya.c > 2.2) { Ha.ponto(Pa[0], Pa[1], 0.45, z); var db = Ya.x - Pa[0], eb = Ya.y - Pa[1], fb = Math.sqrt(db * db + eb * eb) || 1, gb = Math.min(Na / 2 / Math.max(1e-6, Math.abs(db / fb)), Oa / 2 / Math.max(1e-6, Math.abs(eb / fb))); if (fb > gb + 0.3) Ha.linha(Pa[0], Pa[1], Ya.x - db / fb * gb, Ya.y - eb / fb * gb, "ARQ-LIDER-INC"); }
if (La) { I(Ha, Ja, Ya.x, Ya.y); return true; }
F(Ha, Ja.simb, Ya.x, Ya.y, Ka);
if (Sa) { var hb = Ta.largTexto(Sa, 2), ib = Ha.procura([Ya.x + Na / 2 + hb / 2 + 0.7, Ya.y], hb, 2.3, [Ya.x - 16, Ya.y - 9, Ya.x + 16 + hb, Ya.y + 9], { passo: 0.8, folga: 0.2 }); if (ib) Ha.texto(ib[0], ib[1] + 0.75, Sa, 2, { al: "C", cor: z }); }
return true;
}
function ca(Ha, Ia) {
var Ja = Ha.D, Ka = Ha.pf, La = Ia.K, Ma = Ka.situacoes, Na = 180, Oa = 0, Pa = [], Qa = j(), Ra = Ia.K.grupo;
var Sa = J(Ja, 0, Oa, [Na], [{ cels: ["LEGISLAÇÃO"], cab: true }], { titulo: Ka.quadro.titulo }); Oa = Sa.y;
Sa = J(Ja, 0, Oa, [70, 110], [["Norma adotada", Ka.legislacao], ["Tabela", p(Ia.tabela) + (Ia.tabela ? " " : "") + Ka.tabelas]].concat([["Situação da edificação", Ma.map(function (Ua) { return (Ua.id === Ia.B.situacao ? "(X) " : "(  ) ") + Ua.nome; }).join("\n")]])); Oa = Sa.y;
Ia.medidas.forEach(function (Ua) { if (Ua.exige || Ua.projetada) Pa.push([Ua.nome, Ua.ref + (Ua.obs ? ". " + Ua.obs : "")]); });
Sa = J(Ja, 0, Oa, [90, 90], [{ cels: ["MEDIDAS DE SEGURANÇA CONTRA INCÊNDIO", "REFERÊNCIAS NORMATIVAS E OBSERVAÇÕES"], cab: true }].concat(Pa)); Oa = Sa.y;
Sa = J(Ja, 0, Oa, [Na], [{ cels: ["CLASSIFICAÇÃO DA OCUPAÇÃO E CARGA DE INCÊNDIO"], cab: true }]); Oa = Sa.y;
var Ta = Qa.divisoes ? Qa.divisoes().filter(function (Ua) { return Ua.divisao === La.divisao; })[0] : null;
J(Ja, 0, Oa, [18, 46, 20, 60, 36], [{ cels: ["GRUPO", "OCUPAÇÃO", "DIVISÃO", "DESCRIÇÃO", "CARGA (MJ/m²)"], cab: true }, [Ra, p(Ta && (Ta.ocupacao || Ta.uso || Ta.grupoNome)).replace(/^[A-M] /, ""), La.divisao, p(Ia.atividade || La.descricao), La.qfi != null ? t(La.qfi, 0) : ""]], { al: ["C", "C", "C", "E", "C"] });
}
function da(Ha, Ia) {
var Ja = Ia.ar.pavimentos.filter(function (Ma) { return Ma.total > 0; }).map(function (Ma) { return [Ma.nome, t(Ma.fechada, 2), t(Ma.total - Ma.fechada, 2), t(Ma.total, 2)]; }), Ka = Ia.ar;
var La = J(Ha.D, 0, 0, [56, 34, 34, 34], [{ cels: ["PAVIMENTO", "FECHADA (m²)", "ABERTA (m²)", "TOTAL (m²)"], cab: true }].concat(Ja, [{ cels: ["TOTAL", t(Ka.fechada, 2), t(Ka.aberta, 2), t(Ka.total, 2)], negrito: true }]), { titulo: "QUADRO DE ÁREAS", al: ["E", "D", "D", "D"] });
J(Ha.D, 0, La.y, [90, 68], [["Área do terreno", Ka.terreno != null ? u(Ka.terreno) : ""], ["Altura da edificação (IT 01)", t(Ia.K.altura, 2) + " m"], ["Número de pavimentos", String(Ia.med.pavimentos.length)]], { al: ["E", "D"] });
}
function ea(Ha) {
var Ia = k(), Ja = {}, Ka = [];
Ha.eq.forEach(function (La) { if (M.placa.test(La.simb)) return; Ja[La.simb] = (Ja[La.simb] || 0) + 1; });
if (Ha.rt.some(function (La) { return La && La.linhas.length; })) ["rota-inicio", "rota-meio", "rota-fim"].forEach(function (La) { Ja[La] = null; });
Ia.simbolos().forEach(function (La) { if (Object.prototype.hasOwnProperty.call(Ja, La)) Ka.push({ id: La, nome: Ia.simbolo(La).nome, qtd: Ja[La] }); });
return Ka;
}
function fa(Ha) {
var Ia = {}, Ja = []; Ha.eq.forEach(function (Ka) { if (!M.placa.test(Ka.simb) || !Ka.codigo) return; var La = Ka.codigo + "|" + H(Ka); (Ia[La] = Ia[La] || { codigo: Ka.codigo, medida: H(Ka), forma: Ka.forma, qtd: 0, h: Ka.h, texto: Ka.va.Texto || "" }).qtd++; });
Object.keys(Ia).sort(function (Ka, La) { return Ka.localeCompare(La, "pt", { numeric: true }); }).forEach(function (Ka) { Ja.push(Ia[Ka]); }); return Ja;
}
function ga(Ha, Ia) {
var Ja = Ha.D, Ka = Ia.legenda, La = 120, Ma = 8; Ja.ret(0, 0, La, 8, "ARQ-TABELA"); Ja.texto(La / 2, 5.3, "LEGENDA", 3.2, { al: "C", peso: 0.12 });
Ka.forEach(function (Na) {
var Oa = l().quebrar(Na.nome, 2.5, La - 34), Pa = Math.max(7.4, Oa.length * 3.4 + 2); Ja.ret(0, Ma, 16, Pa, "ARQ-TABELA"); Ja.ret(16, Ma, La - 32, Pa, "ARQ-TABELA"); Ja.ret(La - 16, Ma, 16, Pa, "ARQ-TABELA");
F(Ja, Na.id, 8, Ma + Pa / 2, 6, { fundo: false }); Oa.forEach(function (Qa, Ra) { Ja.texto(17.6, Ma + Pa / 2 - (Oa.length - 1) * 1.7 + Ra * 3.4 + 0.95, Qa, 2.5); }); if (Na.qtd != null) Ja.texto(La - 8, Ma + Pa / 2 + 0.95, Na.qtd + " un", 2.5, { al: "C" }); Ma += Pa;
});
}
function ha(Ha, Ia) {
var Ja = Ha.D, Ka = k(), La = [34, 16, 24, 74, 14], Ma = 162, Na = 8, Oa = 13; Ja.ret(0, 0, Ma, 8, "ARQ-TABELA"); Ja.texto(Ma / 2, 5.3, "SINALIZAÇÃO DE EMERGÊNCIA (IT 15)", 3.2, { al: "C", peso: 0.12 });
Na = J(Ja, 0, Na, La, [{ cels: ["PLACA", "CÓDIGO", "MEDIDA (mm)", "SIGNIFICADO", "QTD"], cab: true }]).y;
Ia.placas.forEach(function (Pa) {
var Qa = Ka.placa(Pa.codigo), Ra = 0; if (!Qa) return; var Sa = l().quebrar(p(Qa.significado), 2.3, La[3] - 2.6).slice(0, 4), Ta = Math.max(Oa, Sa.length * 3.1 + 2); La.forEach(function (Za) { Ja.ret(Ra, Na, Za, Ta, "ARQ-TABELA"); Ra += Za; });
var Ua = Math.min(9.6, 30 / (Qa.forma === "ret" ? Qa.prop : 1)), Va = Ua * (Qa.forma === "ret" ? Qa.prop : 1), Wa = Qa.forma === "tri" ? Ua * 0.866 : Ua, Xa = 17 - Va / 2, Ya = Na + (Ta + Wa) / 2;
Ka.partes(Pa.codigo, Pa.texto ? { texto: Pa.texto } : {}).forEach(function (Za) { Za.polys.forEach(function (_a) { Ja.add('<polygon points="' + _a.map(function ($a) { return r(Xa + $a[0] * Ua) + "," + r(Ya - $a[1] * Ua); }).join(" ") + '" fill="' + Ka.COR[Za.cor] + '"/>'); }); });
Ja.ret(Xa, Ya - Wa, Va, Wa, "INC-DET-FINO");
Ja.texto(42, Na + Ta / 2 + 0.95, Pa.codigo, 2.5, { al: "C" }); Ja.texto(62, Na + Ta / 2 + 0.95, Pa.medida, 2.5, { al: "C" }); Sa.forEach(function (Za, _a) { Ja.texto(75.3, Na + Ta / 2 - (Sa.length - 1) * 1.55 + _a * 3.1 + 0.85, Za, 2.3); }); Ja.texto(155, Na + Ta / 2 + 0.95, String(Pa.qtd), 2.5, { al: "C" }); Na += Ta;
});
}
function ia(Ha, Ia, Ja) {
var Ka = Ha.D, La = Ja.linhas.filter(function (Qa) { return Qa.conta && !(Qa.p === 0 && !Qa.lotacao) || Qa.lotacao; }), Ma = [52, 28, 40, 22];
var Na = J(Ka, 0, 0, Ma, [{ cels: ["AMBIENTE", "ÁREA (m²)", "CRITÉRIO", "PESSOAS"], cab: true }].concat(La.map(function (Qa) { return [Qa.nome, t(Qa.area, 2), Ja.regra, Qa.p == null ? "" : t(Qa.p, 2)]; }), [{ cels: ["POPULAÇÃO DO PAVIMENTO", t(La.reduce(function (Qa, Ra) { return Qa + Ra.area; }, 0), 2), "", Ja.pendente ? "" : String(Ja.total)], negrito: true }]), { titulo: "POPULAÇÃO E SAÍDAS - " + Ja.nome.toUpperCase(), al: ["E", "D", "C", "D"] });
var Oa = Ja.capacidade, Pa = [{ cels: ["SAÍDA (N = P / C)", "C (pessoas/UP)", "EXIGIDO", "PROJETO"], cab: true }];
if (!Ja.pendente && Ja.acessosUP) Pa.push(["Acessos e descargas", String(Oa.acessos), Ja.acessosUP + " UP = " + t(Ja.larguraAcesso, 2) + " m", Ja.corredor != null ? t(Ja.corredor, 2) + " m" : ""]);
if (Ja.escadasUP) Pa.push(["Escadas e rampas", String(Oa.escadas), Ja.escadasUP + " UP = " + t(Ja.larguraEscada, 2) + " m", Ja.escadaLargura != null ? t(Ja.escadaLargura, 2) + " m" : ""]);
if (!Ja.pendente && Ja.portasUP) Pa.push(["Portas", String(Oa.portas), Ja.portasUP + " UP = " + t(Ja.portaExigida, 2) + " m", Ja.portas.length ? Ja.portas.map(function (Qa) { return t(Qa.largura, 2); }).join(" + ") + " m" : ""]);
Pa.push(["Distância a percorrer", "", Ja.distMax != null ? "até " + t(Ja.distMax, 0) + " m" : "", Ja.distReal != null ? t(Ja.distReal, 1) + " m" : ""]);
Pa.push({ cels: ["População e capacidade: IT 08, Tabela 4. Distância: IT 08, Tabela 5. Unidade de passagem (UP) = 0,55 m. Porta: vão livre."], uniao: true, al: "E" });
J(Ka, 0, Na.y, Ma, Pa, { al: ["E", "C", "C", "C"] });
}
function ja(Ha) {
var Ia = [], Ja = function (Ma) { return N(Ha.eq, Ma).length; }, Ka = j(), La = function (Ma) { return t(Ma, 2) + " m"; };
Ia.push("Edificação classificada como " + Ha.K.divisao + " (" + p(Ha.K.descricao).toLowerCase() + "), risco " + Ha.K.risco.rotulo.toLowerCase() + ", altura " + La(Ha.K.altura) + ", população " + (Ha.K.populacao != null ? Math.ceil(Ha.K.populacao - 1e-9) + " pessoas" : "conforme quadro") + ".");
if (Ja("extintor")) Ia.push("Extintores portáteis com a alça a no máximo " + La(q(Ka.EXT.alca && Ka.EXT.alca().valor, 1.6)) + " do piso e a base a no mínimo " + La(q(Ka.EXT.base && Ka.EXT.base().valor, 0.2)) + ", sinalizados e desobstruídos (IT 16).");
if (Ja("placa")) Ia.push("Placas em material fotoluminescente quando a IT 15 pede, com a base a no mínimo 1,80 m do piso; as de saída sobre a porta, a até 0,10 m da verga (IT 15).");
if (Ja("ilum")) Ia.push("Iluminação de emergência por blocos autônomos, com a altura de instalação indicada no detalhe (IT 13).");
if (Ja("acionador")) Ia.push("Acionadores manuais entre 0,90 m e 1,35 m do piso, com percurso de até 30 m até o mais próximo (IT 14).");
if (Ja("central")) Ia.push("Central de alarme em local de fácil acesso, com o painel entre 1,40 m e 1,60 m do piso e 1,00 m² livre à frente (IT 14).");
if (Ja("hidrante")) Ia.push("Tomada de água dos hidrantes entre 1,00 m e 1,50 m do piso (IT 17).");
if (Ja("pcf")) Ia.push("Portas corta-fogo com fechamento automático e sinalizadas, mantidas destrancadas no sentido da fuga.");
Ia.push("As portas das rotas de saída permanecem destrancadas durante o funcionamento e abrem no sentido da fuga quando a IT 08 exige.");
Ia.push("Linha vermelha tracejada com setas: fluxo da rota de fuga. O número no início é a distância a percorrer até a saída.");
return Ia;
}
function ka(Ha, Ia, Ja, Ka, La) {
var Ma = j(), Na = { iluminacao: "ilum", alarme: "acionador", deteccao: "detector", sinalizacao: "placa", extintores: "extintor", hidrantes: "hidrante", chuveiros: "spk" }, Oa = {};
void Ja; return Ha.medidas.map(function (Pa) {
var Qa = Ma.medida(Ia.divisao, Ia.altura, Pa.nome, { area: Ia.area, populacao: Ia.populacao, ate2005: !!La.ate2005 }) || {}, Ra = !!Qa.exige;
if (Pa.id === "iluminacao" && Ia.iluminacaoIsenta) Ra = false;
return { id: Pa.id, nome: Pa.nome, ref: Pa.ref, sem: !!Pa.sem, exige: Ra, conferir: !!Qa.conferir || !!Qa.pendente, nota: p(Qa.nota), fonte: p(Qa.fonte), projetada: Na[Pa.id] ? N(Ka, Na[Pa.id]).length > 0 : (Pa.id === "saidas"), qtd: Na[Pa.id] ? N(Ka, Na[Pa.id]).length : null, obs: Oa[Pa.id] || "" };
});
}
function la(Ha) { var Ia = null; Ha.forEach(function (Ja) { var Ka = /Tabela\s+([\w.\-]+)/.exec(Ja.fonte); if (Ka && !Ia) Ia = Ka[1]; }); return Ia ? "Tabela " + Ia : ""; }
function ma(Ha, Ia) {
var Ja = [], Ka = Ha.K; function La(Ra, Sa, Ta, Ua) { Ja.push({ nivel: Ra, texto: Sa, fonte: Ta || "", ids: Ua || [] }); }
Ha.medidas.forEach(function (Ra) {
if (Ra.exige && !Ra.projetada) La(Ra.sem ? "conferir" : "erro", Ra.nome + ": exigida e " + (Ra.sem ? "ainda sem projeto automático aqui. Anexe o projeto ou o memorial dela." : "não há nenhuma peça no modelo. Lance e gere de novo."), Ra.fonte);
else if (Ra.exige && Ra.conferir) La("conferir", Ra.nome + ": a tabela tem uma condição para conferir. " + Ra.nota, Ra.fonte);
});
Ha.mem.forEach(function (Ra) {
if (Ra.semDorm) La("falta", Ra.nome + ": a conta é por dormitório e não achei nenhum. Dê nome aos quartos (Quarto, Suíte, Dormitório) ou separe os ambientes do apartamento.", Ra.fonte); else if (Ra.pendente) La("falta", Ra.nome + ": a população depende de você (assentos, leitos ou lotação declarada). Informe nos Dados da edificação.", Ra.fonte);
if (Ra.distMax != null && Ra.distReal != null && Ra.distReal > Ra.distMax + 1e-6) La("erro", Ra.nome + ": o maior percurso até a saída tem " + t(Ra.distReal, 1) + " m e o limite é " + t(Ra.distMax, 0) + " m.", Ra.distFonte);
if (Ra.distMax != null && Ra.distReal != null && Ra.distReal <= Ra.distMax + 1e-6 && Ra.distReal > Ra.distMax * 0.7) La("conferir", Ra.nome + ": o maior percurso tem " + t(Ra.distReal, 1) + " m. Se houver salão ou galpão sem o arranjo dos móveis desenhado, o limite cai 30 %, para " + t(Ra.distMax * 0.7, 0) + " m, e não passa.", "CBMMG IT 08 5.5.2.3 e Tabela 5, nota a");
if (!Ra.pendente && Ra.corredor != null && Ra.corredor < Ra.larguraAcesso - 0.005) La("erro", Ra.nome + ": o corredor mais estreito tem " + t(Ra.corredor, 2) + " m e a conta pede " + t(Ra.larguraAcesso, 2) + " m.", Ra.larguraAcessoFonte);
if (Ra.larguraEscada && Ra.escadaLargura != null && Ra.escadaLargura < Ra.larguraEscada - 0.005) La("erro", Ra.nome + ": a escada tem " + t(Ra.escadaLargura, 2) + " m e a conta pede " + t(Ra.larguraEscada, 2) + " m, para " + Ra.escadaPessoas + " pessoas do pavimento mais cheio que ela serve.", Ra.escadaFonte);
Ra.portas.forEach(function (Ta) { var Ua = j().portaVao(1); if (Ta.largura < Ua.valor - 0.005) La("erro", Ra.nome + ": a porta de saída " + Ta.id + " tem vão livre de " + t(Ta.largura, 2) + " m e o mínimo é " + t(Ua.valor, 2) + " m.", Ua.fonte, [Ta.id]); });
if (Ra.portaExigida && Ra.portas.length && Ra.portasLargura < Ra.portaExigida - 1e-6) La("erro", Ra.nome + ": as portas de saída somam " + t(Ra.portasLargura, 2) + " m e a conta pede " + t(Ra.portaExigida, 2) + " m.", "CBMMG IT 08 5.4.1");
if (!Ra.saidas) La("erro", Ra.nome + ": não achei saída (" + (Ra.pav > q(Ha.L.acesso, 0) ? "escada que desça daqui; porta de sacada não conta" : "porta para fora") + ").", "CBMMG IT 08");
var Sa = Ha.rt[Ra.pav]; if (Sa) Object.keys(Sa.amb).forEach(function (Ta) { if (Sa.amb[Ta].d == null) { var Ua = Ha.L.ambientes.filter(function (Va) { return Va.id === Ta; })[0]; La("erro", (Ua ? Ua.nome : Ta) + ": sem caminho até a saída. Confira a porta.", "CBMMG IT 08", [Ta]); } });
});
var Ma = b("PscipDetalhes", "./pscipdetalhes.js"), Na = Ia.hidrante; if (Ma && Ma.tomada && Na) N(Ha.eq, "hidrante").forEach(function (Ra) { if (!Ra.va || Ra.va.Altura_base == null) return; var Sa = Ma.tomada(Ra.va); if (Sa < Na.min - 0.005 || Sa > Na.max + 0.005) La("erro", "Hidrante " + Ra.id + ": a tomada de água está a " + t(Sa, 2) + " m do piso e a IT 17 pede de " + t(Na.min, 2) + " a " + t(Na.max, 2) + " m. Mude a altura do abrigo.", "CBMMG IT 17", [Ra.id]); });
var Oa = b("IncAlarme", "./incalarme.js"); if (Oa && Oa.conferir) Oa.conferir({ L: Ha.L, estado: Ha.estado, avaliarFam: Ha.avaliarFam }).forEach(function (Ra) { La(Ra.gravidade === "erro" ? "erro" : "conferir", Ra.texto, Ra.fonte, Ra.ids); });
if (N(Ha.eq, "spk").length) La("conferir", "Chuveiros automáticos: a folha mostra os pontos do modelo. Espaçamento, vazão e rede não são calculados aqui.", "CBMMG IT 18");
var Pa = Ka.divisao ? j().saidas(Ka.divisao, Ka.altura) : null; if (Pa && Pa.n > 1) Ha.mem.forEach(function (Ra) { if (Ra.saidas < Pa.n) La("erro", Ra.nome + ": a tabela pede " + Pa.n + " saídas e o modelo tem " + Ra.saidas + ".", Pa.fonte); });
var Qa = Ha.eq.filter(function (Ra) { return Ra.codigo; }).map(function (Ra) { return Ra.codigo; });
if (Ha.medidas.some(function (Ra) { return Ra.id === "sinalizacao" && Ra.exige; })) { if (Qa.indexOf("M1") < 0) La("falta", "Placa M1 (sistemas instalados na edificação): ponha uma na entrada principal.", "CBMMG IT 15 e IT 03 A.11"); if (/^F/.test(Ka.divisao) && Qa.indexOf("M2") < 0) La("falta", "Placa M2 (lotação máxima): obrigatória nos locais de reunião de público.", "CBMMG IT 15"); }
Ka.pendencias.forEach(function (Ra) { La("falta", Ra.texto, Ra.fonte); });
if (Ha.K.cargaAssumida) La("conferir", "Carga de incêndio: usei a maior da divisão (" + t(Ka.qfi, 0) + " MJ/m²). Escolha a atividade certa nos Dados da edificação.", Ka.qfiFonte);
if (Ha.semLote) La("falta", "Sem a divisa do lote no modelo não há implantação nem situação. Desenhe a divisa e gere de novo.", Ia.escalas.fonte);
[["proprietario", "o proprietário"], ["rt", "o responsável técnico"], ["local", "o endereço"], ["municipio", "o município"]].forEach(function (Ra) { if (!Ha.campos[Ra[0]]) La("falta", "Preencha " + Ra[1] + ": o campo saiu em branco no carimbo."); });
if (N(Ha.eq, "ilum").length) La("conferir", "Iluminação: nível de luz (lux) e autonomia são da NBR 10898, que não foi lida. Confira com o fabricante.", "NBR 10898 (não lida)");
if (Ha.medidas.some(function (Ra) { return Ra.id === "brigada" && Ra.exige; })) La("conferir", "Brigada: o número de brigadistas é da IT 12, que não foi lida. O quadro-resumo sai com esse campo em branco.", "CBMMG IT 12 (não lida)");
return Ja;
}
var na = { w: 180, h: 92 };
function oa(Ha, Ia, Ja, Ka, La) {
var Ma = d(), Na = "ARQ-TABELA"; function Oa(Sa, Ta, Ua) { Sa = p(Sa); while (Ta > 1.8 && Ma.largTexto(Sa, Ta) > Ua) Ta -= 0.1; return Ta; }
function Pa(Sa, Ta, Ua, Va, Wa, Xa, Ya) { Ha.ret(Ia + Sa, Ja + Ta, Ua, Va, Na); Ha.texto(Ia + Sa + 1.5, Ja + Ta + 3, Wa, 2); if (p(Xa)) { var Za = p(Xa).split("\n"), _a = Math.min.apply(null, Za.map(function (ab) { return Oa(ab, Ya || 2.8, Ua - 3); })), $a = Ja + Ta + 3 + (Va - 3) / 2 - (Za.length - 1) * _a * 0.7 + _a * 0.42; Za.forEach(function (ab, bb) { Ha.texto(Ia + Sa + 1.5, $a + bb * _a * 1.4, ab, _a); }); } }
Ha.fundo(Ia, Ja, na.w, na.h, "#fff"); Ha.ret(Ia, Ja, na.w, na.h, "INC-QUADRO"); Ha.ret(Ia, Ja, na.w, 13, Na);
Ha.texto(Ia + na.w / 2, Ja + 8.6, La.tituloProjeto, Oa(La.tituloProjeto, 4.6, na.w - 6), { al: "C", peso: 0.14 });
Pa(0, 13, 110, 12, "OBRA", Ka.obra); Pa(110, 13, 70, 12, "OCUPAÇÃO", Ka.ocupacao); Pa(0, 25, 110, 12, "ENDEREÇO", Ka.local + (Ka.bairro ? " - " + Ka.bairro : "")); Pa(110, 25, 70, 12, "MUNICÍPIO", Ka.municipio + (Ka.municipio && Ka.uf && Ka.municipio.indexOf("/") < 0 ? "/" + Ka.uf : ""));
Pa(0, 37, 90, 17, "PROPRIETÁRIO OU RESPONSÁVEL PELO USO (ASSINATURA)", ""); Pa(90, 37, 90, 17, "RESPONSÁVEL TÉCNICO (ASSINATURA)", "");
Ha.texto(Ia + 45, Ja + 52.4, Ka.proprietario, Oa(Ka.proprietario, 2.5, 86), { al: "C" }); var Qa = [Ka.rt, Ka.registro].filter(Boolean).join(" - "); Ha.texto(Ia + 135, Ja + 52.4, Qa, Oa(Qa, 2.5, 86), { al: "C" });
Ha.ret(Ia, Ja + 54, 130, 24, Na); Ha.texto(Ia + 1.5, Ja + 57, "CONTEÚDO", 2); var Ra = l().quebrar(Ka.conteudo, 2.6, 126).slice(0, 5); Ra.forEach(function (Sa, Ta) { Ha.texto(Ia + 1.5, Ja + 61.4 + Ta * 3.8, Sa, 2.6); });
Ha.ret(Ia + 130, Ja + 54, 50, 24, Na); Ha.texto(Ia + 131.5, Ja + 57, "FOLHA", 2); Ha.texto(Ia + 155, Ja + 70.5, Ka.folha, 9, { al: "C", peso: 0.2 });
Pa(0, 78, 60, 14, "ESCALA", Ka.escala); Pa(60, 78, 40, 14, "DATA", Ka.data); Pa(100, 78, 80, 14, "ART / RRT", Ka.art);
}
var pa = [{ id: "A1", w: 841, h: 594 }, { id: "A0", w: 1189, h: 841 }], qa = { e: 25, o: 10 };
function ra(Ha) { return { ok: false, folhas: [], avisos: [Ha], motivo: Ha }; }
function sa(Ha, Ia) {
var Ja = Ia || {}, Ka = B(Ja.bombeiro), La = y(Ka.uf), Ma = b("ArqPranchas", "./arqpranchas.js");
if (!La) return ra("As folhas do Corpo de Bombeiros de " + (Ka.uf || "seu estado") + " estão em preparação: ainda não temos as regras completas desse estado. Escolha Minas Gerais ou use as folhas comuns.");
if (!Ma || !Ma._cad || !d() || !e() || !f() || !h() || !i() || !j() || !k()) return ra("Os motores das folhas do Bombeiro não carregaram. Feche e abra o programa de novo.");
var Na = C(La, Ka); if (Na) return ra(Na);
var Oa = p(Ka.dados.divisao).toUpperCase(); if (!Oa) return ra("Escolha a ocupação da edificação em Dados da edificação: sem ela não há como saber o que o Bombeiro exige.");
if (Oa === "A-1") return ra("Casa de uma família só (A-1) é isenta das medidas do Corpo de Bombeiros em Minas Gerais (IT 01 A.4.1): não há projeto para protocolar.");
var Pa = null, Qa = Ma._cad(Ha, Ja, { area: { x: 0, y: 0, w: 1140, h: 800 } }, function (Ra) { Pa = wa(Ra, Ha, Ja, Ka, La, Oa); return Pa; });
if (!Pa) return { ok: false, folhas: [], avisos: o(Qa && Qa.avisos) };
Pa.avisos = o(Qa.avisos).filter(function (Ra) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao|taxa de ocupa/i.test(Ra); }).filter(function (Ra, Sa, Ta) { return Ta.indexOf(Ra) === Sa; });
Pa.imagensPorChave = Qa.imagensPorChave || {}; Pa.jogo = "bombeiro"; Pa.tituloPdf = "Projeto de prevenção e combate a incêndio e pânico"; Pa.cliente = p(Ja.proprietario || Ja.contratante); return Pa;
}
function ta(Ha, Ia, Ja, Ka) {
var La = h(), Ma = x(Ia.dados); Ma.divisao = Ja; var Na = La.leitura(Ha.estado, Ha.avaliarFam, Ma), Oa = La.medidasDoModelo(Na, Ja), Pa = j().classificar(Ma, Oa), Qa = { L: Na, med: Oa, K: Pa, B: Ia, dados: Ma, estado: Ha.estado, avaliarFam: Ha.avaliarFam, rt: [] };
Oa.pavimentos.forEach(function (Ra) { Qa.rt[Ra] = R(Na, Ra); });
Qa.eq = L(Na, Ha.estado, Ha.avaliarFam); Qa.mem = W(Na, Oa, Pa, Qa.rt, Ha.estado); Qa.medidas = ka(Ka, Pa, Oa, Qa.eq, Ma); Qa.tabela = la(Qa.medidas);
Qa.legenda = ea(Qa); Qa.placas = fa(Qa); return Qa;
}
function ua(Ha, Ia) { var Ja = o(Ia && Ia.contorno), Ka = [1e9, 1e9, -1e9, -1e9], La; Ja.forEach(function (Na) { Ka = [Math.min(Ka[0], Na[0]), Math.min(Ka[1], Na[1]), Math.max(Ka[2], Na[0]), Math.max(Ka[3], Na[1])]; }); if (!Ja.length) return Ha[0]; var Ma = Math.max(Ka[2] - Ka[0], Ka[3] - Ka[1]) * 1000; for (La = 0; La < Ha.length - 1; La++) if (Ma / Ha[La] <= 200) return Ha[La]; return Ha[Ha.length - 1]; }
function va(Ha, Ia) { var Ja = Z(o((Ia.depois || Ia.dados).paredes).filter(function (Ka) { return !Ka.muro; }), []); if (Ha.semLote || Ja[0] > Ja[2]) return; Ha.eq.forEach(function (Ka) { Ka.fora = Ka.p[0] < Ja[0] - 1.5 || Ka.p[0] > Ja[2] + 1.5 || Ka.p[1] < Ja[1] - 1.5 || Ka.p[1] > Ja[3] + 1.5; }); }
function wa(Ha, Ia, Ja, Ka, La, Ma) {
var Na = e(), Oa = E(Ja.padrao), Pa = [], Qa = f()._int, Ra = ta(Ia, Ka, Ma, La), Sa = Ha.idx, Ta = !!(Sa.terreno && Sa.terreno.contorno), Ua;
Ha.E = Oa; Ha.pf = { escalas: { planta: La.escalas.planta, corte: La.escalas.corte, fachada: La.escalas.fachada, implantacao: Ka.escalaImplantacao || ua(La.escalas.implantacao, Sa.terreno), situacao: Ka.escalaSituacao || 1000 }, situacoes: La.situacoes, quadro: La.quadro, legislacao: La.legislacao, tabelas: La.tabelas };
Ha.legal = f().normalizar(Ja.legal || {}); if (!Ha.legal.rua && Ja.rua) Ha.legal.rua = p(Ja.rua).trim(); Ha.legalFeito = {}; Ha.simples = true; Ha.numeroDe = function () { return "(não gerada)"; }; if (Ta) Ha.op.passeio = Qa.larguraCalcada(Ha);
var Va = Ra.ar = f().areas(Ha); Ra.areaPav = {}; Va.pavimentos.forEach(function (ob, pb) { Ra.areaPav[pb] = ob; }); Ra.semLote = !Ta; va(Ra, Ha);
var Wa = Ja.empresa, Xa = Ra.campos = { obra: Ka.obra || p(Ja.obra), ocupacao: l().quebrar(Ma + " - " + p(Ra.K.descricao), 2.3, 64).slice(0, 2).join("\n"), local: Ka.local || Ha.legal.local || p(Ja.local), bairro: Ka.bairro || Ha.legal.bairro, municipio: Ka.municipio, uf: La.id, proprietario: Ka.proprietario || p(Ja.proprietario) || Ha.legal.proprietario, rt: Ka.rt || p(Ja.responsavel), registro: Ka.registro || p(Ja.registro), art: Ka.art, data: Ka.data || p(Ja.data) || ya() }; void Wa;
Ra.conferencia = ma(Ra, La);
function Ya(ob, pb, qb, rb) {
var sb = d().novo(Oa, true), tb; Ha.D = sb; Ha.def = { id: ob, pav: 0, numero: "" };
try { tb = Na.capturar(sb, rb); } catch (ub) { Ha.avisos.push(qb + ": " + (ub && ub.message ? ub.message : String(ub))); if (Ja.depurar) throw ub; return; }
if (tb.box) Pa.push({ id: ob, g: pb, titulo: qb, w: tb.box[2] - tb.box[0], h: tb.box[3] - tb.box[1], bloco: tb });
}
function Za(ob, pb, qb, rb) { var sb = Ha.D, tb = Na.marca(sb), ub = rb(), vb = Na.recorte(sb, tb, Na.marca(sb)); if (vb.box) { var wb = vb.box[0], xb = vb.box[3] + 5; sb.texto(wb, xb + 4, ob, 4, { peso: 0.12 }); sb.texto(wb, xb + 8.4, pb ? "ESCALA: 1/" + pb : "SEM ESCALA", 2.5); if (qb) sb.texto(wb, xb + 12.4, "ÁREA: " + qb, 2.5); } return ub; }
Ra.med.pavimentos.forEach(function (ob) {
var pb = za(Ra, ob), qb = Ra.areaPav[Aa(Ha, Ra, ob)];
Ya("planta-" + (ob + 1), "planta", "PLANTA " + pb, function () { var sb = Ha.D, tb = Ra.mem.filter(function (ub) { return ub.pav === ob; })[0]; Za("Planta " + xa(pb), La.escalas.planta, qb ? u(qb.total) : "", function () { Y(Ha, Ra, ob, false); }); void sb; void tb; });
var rb = Ra.mem.filter(function (sb) { return sb.pav === ob; })[0]; if (rb) Ya("memoria-" + (ob + 1), "planta", "POPULAÇÃO E SAÍDAS", function () { ia(Ha, Ra, rb); });
if (Ra.eq.some(function (sb) { return sb.pav === ob && M.spk.test(sb.simb); })) Ya("chuveiros-" + (ob + 1), "planta", "CHUVEIROS AUTOMÁTICOS " + pb, function () { Za("Chuveiros automáticos: " + xa(pb), La.escalas.planta, "", function () { Y(Ha, Ra, ob, true); }); });
});
if (Ta) {
Ya("implantacao", "lote", "IMPLANTAÇÃO", function () { Qa.implantacao(Ha, Va); var ob = Qa.mapa(Ha, Ha.pf.escalas.implantacao); Ra.eq.forEach(function (pb) { if (pb.fora) ba(Ha.D, ob, pb); }); }); Ya("situacao", "lote", "SITUAÇÃO", function () { Qa.situacao(Ha); });
}
var _a = o(Ha.cortes); if (_a.length) Ya("corte-a", "vista", "CORTE A-A", function () { var ob = x(_a[0]); ob.letra = "A"; Qa.corte(Ha, ob, "Corte A - A"); });
Ya("fachada", "vista", "FACHADA", function () { Qa.fachada(Ha, 0, "Fachada"); });
Ya("quadro-e2", "quadro", "QUADRO INFORMATIVO", function () { ca(Ha, Ra); });
Ya("quadro-areas", "quadro", "QUADRO DE ÁREAS", function () { da(Ha, Ra); });
if (Ra.legenda.length) Ya("legenda", "quadro", "LEGENDA", function () { ga(Ha, Ra); });
if (Ra.placas.length) Ya("placas", "quadro", "SINALIZAÇÃO", function () { ha(Ha, Ra); });
Ya("notas", "quadro", "NOTAS", function () { K(Ha.D, 0, 0, 160, "NOTAS GERAIS", ja(Ra)); });
if (!Ka.semDetalhes && n()) n().lista(Ra, La).forEach(function (ob) { Ya("det-" + ob.id, "detalhe", "DETALHE: " + ob.titulo, function () { ob.desenhar(Ha.D, { titulo: function (pb, qb, rb) { Ha.D.texto(qb, rb + 3.4, pb, 3.2, { peso: 0.12 }); Ha.D.texto(qb, rb + 7.2, "SEM ESCALA", 2.5); }, simbolo: F, cor: z }); }); });
var $a = { "quadro-e2": 0, "quadro-areas": 1, legenda: 2, placas: 3, notas: 4, implantacao: 5, situacao: 6 };
function ab(ob) { return $a[ob.id] != null ? 0 : (/^(planta|memoria)/.test(ob.id) ? 1 : (ob.g === "vista" ? 2 : (/^chuveiros/.test(ob.id) ? 3 : 4))); }
Pa.forEach(function (ob, pb) { ob.ord = ab(ob) * 1000 + ($a[ob.id] != null ? $a[ob.id] : pb); }); Pa.sort(function (ob, pb) { return ob.ord - pb.ord; });
var bb = [Math.max.apply(null, Pa.map(function (ob) { return ob.w; })), Math.max.apply(null, Pa.map(function (ob) { return ob.h; }))], cb = null, db = na.w + 2, eb = na.h + 2;
pa.some(function (ob) { var pb = ob.w - qa.e - qa.o - 8, qb = ob.h - 2 * qa.o - 8; if (bb[0] <= pb && bb[1] <= qb) { cb = ob; return true; } return false; });
if (!cb) { cb = { id: "ESPECIAL", w: Math.ceil(Math.max(1189, bb[0] + qa.e + qa.o + 12)), h: Math.ceil(Math.max(841, bb[1] + 2 * qa.o + 12)) }; Ha.avisos.push("A planta é maior que a A0 em 1/100: a folha saiu com " + cb.w + " x " + cb.h + " mm para não dividir o desenho (a IT 03 não obriga formato de papel)."); }
var fb = cb.w - qa.e - qa.o - 8, gb = cb.h - 2 * qa.o - 8, hb = Da(Pa, fb, gb, db, eb), ib = []; hb.forEach(function (ob) { ib = ib.concat(Qa.cobertos(ob, fb, gb, db, eb)); }); if (ib.length) Ra.conferencia.push({ nivel: "erro", texto: "Desenho encoberto na folha: " + ib.join(", ") + ".", fonte: "", ids: [] });
var jb = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: ib.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] }, kb = qa.e + 4, lb = qa.o + 4, mb = "INC";
var nb = hb.map(function (ob, pb) {
var qb = d().novo(Oa, true), rb = v(pb + 1), sb = mb + "-" + rb, tb = {}, ub = {}; ob.forEach(function (Bb) { tb[Bb.b.id] = Bb.b.bloco; var Cb = Bb.b.id; ub[Cb] = /^(planta|chuveiros|corte|fachada)/.test(Cb) ? "1:" + La.escalas.planta : (Cb === "implantacao" ? "1:" + Ha.pf.escalas.implantacao : (Cb === "situacao" ? "1:" + Ha.pf.escalas.situacao : "SEM ESCALA")); });
Na.compor(qb, { itens: ob.map(function (Bb) { return { id: Bb.b.id, x: Bb.x, y: Bb.y, w: Bb.b.w, h: Bb.b.h }; }) }, tb, { x: kb, y: lb }, { escalas: ub, numerar: false });
var vb = d().conferir(qb, [qa.e, qa.o, cb.w - qa.o, cb.h - qa.o]); jb.textoTexto += vb.textoTexto.length; jb.textoLinha += vb.textoLinha.length; jb.foraJanela += vb.foraJanela.length; jb.total += vb.total; jb.porFolha.push({ numero: sb, textoTexto: vb.textoTexto, textoLinha: vb.textoLinha, foraJanela: vb.foraJanela });
var wb = d().novo(Oa, false), xb = x(Xa), yb = ob.map(function (Bb) { return Bb.b; }).sort(function (Bb, Cb) { return Bb.ord - Cb.ord; }).map(function (Bb) { return Bb.titulo; }), zb = yb.filter(function (Bb) { return /^DETALHE/.test(Bb); }).length; yb = yb.filter(function (Bb, Cb, Db) { return Db.indexOf(Bb) === Cb && !/^DETALHE/.test(Bb); }); if (zb) yb.push("DETALHES DE INSTALAÇÃO");
wb.ret(qa.e, qa.o, cb.w - qa.e - qa.o, cb.h - 2 * qa.o, "INC-QUADRO"); xb.conteudo = yb.join(", "); xb.escala = "INDICADA"; xb.folha = rb + "/" + v(hb.length); oa(wb, cb.w - qa.o - na.w, cb.h - qa.o - na.h, xb, La);
if (Ka.nota) wb.texto(qa.e + 4, cb.h - qa.o - 3, Ka.nota, 2.5);
var Ab = '<svg xmlns="http://www.w3.org/2000/svg" width="' + r(cb.w) + 'mm" height="' + r(cb.h) + 'mm" viewBox="0 0 ' + r(cb.w) + " " + r(cb.h) + '" font-family="' + s(l().FONTE.css) + '" data-folha="bombeiro-' + rb + '" data-numero="' + sb + '"><title>' + s(sb + " - " + yb.slice(0, 3).join(", ")) + '</title><rect x="0" y="0" width="' + r(cb.w) + '" height="' + r(cb.h) + '" fill="#fff"/><g data-corpo="1">' + Ba(qb.svg()) + '</g><g data-folha-moldura="1">' + wb.svg() + "</g></svg>";
if (/NaN|undefined/.test(Ab)) Ha.avisos.push("Folha " + sb + ": há valor inválido no desenho.");
return { id: "bombeiro-" + rb, tipo: "bombeiro", tipos: ["bombeiro"], rotulo: rb, numero: sb, titulo: yb.slice(0, 3).join(", "), formato: cb.id, escala: "INDICADA", svg: Ab, blocos: ob.map(function (Bb) { return Bb.b.id; }) };
});
return { ok: nb.length > 0, folhas: nb, formato: cb.id, escalaPlanta: La.escalas.planta, indices: Sa, lista: nb.map(function (ob) { return { numero: ob.numero, titulo: ob.titulo, formato: ob.formato, escala: ob.escala }; }), verificacao: jb, prefixo: mb, revisao: p(Ja.revisao) || "R00",
bombeiro: { perfil: La.id, classe: Ra.K, medidas: Ra.medidas, memoria: Ra.mem, legenda: Ra.legenda, placas: Ra.placas, rotas: Ra.rt, areas: Va, campos: Xa, conferencia: Ra.conferencia, quadros: Ea(Ra), equipamentos: Ra.eq } };
}
function xa(Ha) { Ha = p(Ha).replace(/^- /, "").toLowerCase(); return Ha.charAt(0).toUpperCase() + Ha.slice(1); }
function ya() { var Ha = new Date(); return v(Ha.getDate()) + "/" + v(Ha.getMonth() + 1) + "/" + Ha.getFullYear(); }
function za(Ha, Ia) { var Ja = p(Ha.L.pavs[Ia] && Ha.L.pavs[Ia].nome).toUpperCase() || "PAVIMENTO " + (Ia + 1); return /PAV|T[ÉE]RREO|SUPERIOR|SUBSOLO/.test(Ja) ? Ja : "- " + Ja; }
function Aa(Ha, Ia, Ja) { var Ka = q(Ia.L.pavs[Ja] && Ia.L.pavs[Ja].cota, 0), La = Ja, Ma = 1e9; o(Ha.dados.pavimentos).forEach(function (Na, Oa) { var Pa = Math.abs(q(Na.cota, 0) - Ka); if (Pa < Ma) { Ma = Pa; La = Oa; } }); return La; }
function Ba(Ha) { var Ia = k().COR, Ja = { "#ff0000": 1, "#ffd9d9": 1 }; Object.keys(Ia).forEach(function (Ka) { Ja[p(Ia[Ka]).toLowerCase()] = 1; }); return Ha.replace(/(fill|stroke)="(#[0-9a-fA-F]{6})"/g, function (Ka, La, Ma) { if (Ja[Ma.toLowerCase()]) return Ka; if (La === "stroke") return 'stroke="' + D(Ma) + '"'; var Na = [1, 3, 5].map(function (Pa) { return parseInt(Ma.slice(Pa, Pa + 2), 16); }), Oa = ("0" + Math.round(0.3 * Na[0] + 0.59 * Na[1] + 0.11 * Na[2]).toString(16)).slice(-2); return 'fill="#' + Oa + Oa + Oa + '"'; }); }
var Ca = 11;
function Da(Ha, Ia, Ja, Ka, La) {
var Ma = [], Na = {};
function Oa(Pa, Qa) {
var Ra = Pa.map(function (Va) { return [Va.x, Va.y, Va.x + Va.b.w + Ca, Va.y + Va.b.h + Ca]; }).concat([[Ia - Ka - Ca, Ja - La - Ca, Ia + Ca * 2, Ja + Ca * 2]]), Sa = [0], Ta = [0], Ua = null; Pa.forEach(function (Va) { Sa.push(Va.x + Va.b.w + Ca, Va.x); Ta.push(Va.y + Va.b.h + Ca, Va.y); });
Sa.forEach(function (Va) { Ta.forEach(function (Wa) { if (Va + Qa.w > Ia + 0.01 || Wa + Qa.h > Ja + 0.01) return; if (Ra.some(function (Ya, Za) { var _a = Za === Pa.length ? Ca : 0; return Va < Ya[2] - 0.01 && Va + Qa.w > Ya[0] + (_a ? 0 : -Ca) + 0.01 && Wa < Ya[3] - 0.01 && Wa + Qa.h > Ya[1] + (_a ? 0 : -Ca) + 0.01; })) return; var Xa = Va + Wa * 0.55; if (!Ua || Xa < Ua.c - 0.01) Ua = { x: Va, y: Wa, c: Xa }; }); }); return Ua;
}
Ha.forEach(function (Pa) {
var Qa = Math.floor(Pa.ord / 1000), Ra = Na[Qa] != null ? Na[Qa] : Math.max(0, Qa === 1 ? 0 : 0), Sa = null;
for (; !Sa; Ra++) { if (!Ma[Ra]) { Ma[Ra] = []; Sa = Oa(Ma[Ra], Pa) || { x: 0, y: 0 }; } else Sa = Oa(Ma[Ra], Pa); if (Sa) { Ma[Ra].push({ b: Pa, x: Sa.x, y: Sa.y }); if (Na[Qa] == null) Na[Qa] = Ra; } }
});
return Ma;
}
function Ea(Ha) {
var Ia = [], Ja, Ka = Ha.med.pavimentos.map(function (Ma) { return Ha.mem.filter(function (Na) { return Na.pav === Ma; })[0]; });
function La(Ma) { return Ha.medidas.some(function (Na) { return Na.id === Ma && (Na.exige || Na.projetada); }); }
if (La("brigada")) { Ja = { id: "E.3.1", titulo: "QUADRO-RESUMO DA BRIGADA DE INCÊNDIO", colunas: ["Pavimento", "População fixa", "Nº de brigadistas", "Nível de treinamento"], linhas: Ka.map(function (Ma) { return [Ma.nome, "", "", ""]; }), pendente: "População fixa e brigadistas: IT 12 não lida." }; Ja.linhas.push(["TOTAL", "", "", ""]); Ia.push(Ja); }
if (La("hidrantes")) Ia.push({ id: "E.3.2", titulo: "QUADRO-RESUMO DO SISTEMA DE HIDRANTES", colunas: ["Item", "Valor"], linhas: [["Tipo do sistema", ""], ["Reserva técnica de incêndio (m³)", ""], ["Tipo de reservatório", ""], ["Vazão e pressão no hidrante mais desfavorável", ""], ["Pressão no hidrante mais favorável", ""], ["Potência da bomba principal", ""], ["Bomba de pressurização (jockey)", ""], ["Mangueiras: tipo, diâmetro e comprimento", ""], ["Quantidade de hidrantes", String(N(Ha.eq, "hidrante").length)], ["Outras informações", ""]], pendente: "Os valores do cálculo hidráulico vêm do módulo de incêndio do hidrossanitário: transcreva e assine." });
if (La("chuveiros")) Ia.push({ id: "E.3.3", titulo: "QUADRO-RESUMO DO SISTEMA DE CHUVEIROS AUTOMÁTICOS", colunas: ["Item", "Valor"], linhas: [["Classificação do risco", ""], ["Quantidade de chuveiros", String(N(Ha.eq, "spk").length)], ["Área de operação (m²)", ""], ["Densidade (mm/min)", ""], ["Reserva técnica (m³)", ""], ["Vazão e pressão da bomba", ""]], pendente: "Dados do cálculo dos chuveiros: preencha pelo memorial." });
if (N(Ha.eq, "glp").length) Ia.push({ id: "E.3.4", titulo: "QUADRO-RESUMO DE GASES INFLAMÁVEIS", colunas: ["Item", "Valor"], linhas: [["Tipo de gás", "GLP"], ["Quantidade de centrais", String(N(Ha.eq, "glp").length)], ["Capacidade total (kg)", ""], ["Local da central", ""]], pendente: "Capacidade e afastamentos: a IT de GLP não foi lida." });
return Ia;
}
function Fa(Ha) {
var Ia = Ha && Ha.bombeiro; if (!Ia || !o(Ia.quadros).length) return null; var Ja = E();
return { ok: true, jogo: "bombeiro", tituloPdf: "Quadros-resumo - IT 03, Anexo E.3", folhas: Ia.quadros.map(function (Ka, La) {
var Ma = d().novo(Ja, false), Na = Ia.campos, Oa = 170, Pa = Ka.colunas.length, Qa = Pa === 2 ? [100, 70] : Ka.colunas.map(function () { return Oa / Pa; }), Ra = 28;
Ma.texto(25, Ra, p(Na.obra), 3.5, { peso: 0.12 }); Ma.texto(25, Ra + 5.5, [Na.ocupacao.replace(/\n/g, " "), Na.local, Na.municipio ? Na.municipio + "/" + Na.uf : ""].filter(Boolean).join(" · ").slice(0, 110), 2.5); Ra += 14;
var Sa = J(Ma, 25, Ra, Qa, [{ cels: Ka.colunas, cab: true }].concat(Ka.linhas.map(function (Ta) { return { cels: Ta, min: 9 }; })), { titulo: Ka.titulo, h: 2.8, al: ["E", "C", "C", "C", "C"] }); Ra = Sa.y + 34;
Ma.linha(65, Ra, 155, Ra, "ARQ-FINA"); Ma.texto(110, Ra + 4.5, [Na.rt, Na.registro].filter(Boolean).join(" - "), 2.8, { al: "C" }); Ma.texto(110, Ra + 8.6, "Responsável técnico", 2.5, { al: "C" });
return { id: "quadro-" + (La + 1), numero: Ka.id, titulo: Ka.titulo, formato: "A4", escala: "", blocos: [], svg: '<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 210 297" font-family="' + s(l().FONTE.css) + '"><title>' + s(Ka.titulo) + '</title><rect x="0" y="0" width="210" height="297" fill="#fff"/>' + Ma.svg() + "</svg>" };
}) };
}
var Ga = { VERSAO: 1, gerar: sa, anexos: Fa, normalizar: B, perfil: y, recusaEscala: C, preparar: ta, rotas: R, equipamentos: L, memoria: W, conferir: ma, simbolo: F, tabela: J, estilo: E, COR: z, _int: { cinza: D, simplificar: P, arrumar: Da, tem: N, EH: M, notas: K, carimbo: oa, CAR: na, listasDoPav: X, caixa: Z, frase: xa, dataHoje: ya, nomePav: za, nivel: _, escalaLote: ua, pavDoDesenho: Aa } };
a.Pscip = Ga;
if (typeof module !== "undefined" && module.exports) module.exports = Ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
