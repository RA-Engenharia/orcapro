/*RA:89fe40c90e42dcd0a2aa050095d46849:9ea4cfe0b6965704ac5a52a1aa45fd1a*/
(function (a) {
"use strict";
var b = Math.PI;
function c(La) { return Array.isArray(La) ? La : []; }
function d(La) { return String(Math.round(La * 1000) / 1000); }
function e(La) { return String(La == null ? "" : La).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f() { return { l: [].slice.call(arguments) }; }
function g() { return { p: [].slice.call(arguments) }; }
function h() { return { v: [].slice.call(arguments) }; }
function i(La, Ma, Na) { return { c: [La, Ma, Na] }; }
function j(La, Ma, Na) { return { cc: [La, Ma, Na] }; }
function k(La, Ma, Na, Oa, Pa) { return { t: [La, Ma, Na, Oa, Pa] }; }
function l(La, Ma, Na, Oa, Pa, Qa) { var Ra = [], Sa; Qa = Qa || 14; for (Sa = 0; Sa <= Qa; Sa++) { var Ta = (Oa + (Pa - Oa) * Sa / Qa) * b / 180; Ra.push([La + Na * Math.cos(Ta), Ma + Na * Math.sin(Ta)]); } return Ra; }
function m(La, Ma, Na, Oa, Pa) { return { l: l(La, Ma, Na, Oa, Pa) }; }
function n(La, Ma, Na, Oa) { return [[La, Ma], [Na, Ma], [Na, Oa], [La, Oa]]; }
function o(La, Ma, Na, Oa) { return { v: n(La, Ma, Na, Oa) }; }
function p(La, Ma, Na, Oa) { return { p: n(La, Ma, Na, Oa) }; }
function q(La, Ma, Na) { var Oa = Na * 0.7071; return [f([La - Oa, Ma - Oa], [La + Oa, Ma + Oa]), f([La - Oa, Ma + Oa], [La + Oa, Ma - Oa])]; }
function r(La, Ma, Na, Oa, Pa) { var Qa = Math.atan2(Oa - Ma, Na - La), Ra = Math.cos(Qa), Sa = Math.sin(Qa); Pa = Pa || 0.12; return [f([La, Ma], [Na - Pa * Ra, Oa - Pa * Sa]), g([Na, Oa], [Na - Pa * Ra - Pa * 0.5 * Sa, Oa - Pa * Sa + Pa * 0.5 * Ra], [Na - Pa * Ra + Pa * 0.5 * Sa, Oa - Pa * Sa - Pa * 0.5 * Ra])]; }
function s() { var La = [], Ma; for (Ma = 0; Ma < arguments.length; Ma++) La = La.concat(Array.isArray(arguments[Ma]) ? arguments[Ma] : [arguments[Ma]]); return La; }
function t(La, Ma, Na, Oa) {
Oa = Oa == null ? 1 : Oa;
function Pa(Qa) { return [Qa[0] * Oa + Ma, Qa[1] * Oa + Na]; }
return La.map(function (Qa) {
var Ra = {}; Object.keys(Qa).forEach(function (Ta) { Ra[Ta] = Qa[Ta]; });
["l", "p", "v"].forEach(function (Ta) { if (Qa[Ta]) Ra[Ta] = Qa[Ta].map(Pa); });
["c", "cc"].forEach(function (Ta) { if (Qa[Ta]) { var Ua = Pa(Qa[Ta]); Ra[Ta] = [Ua[0], Ua[1], Qa[Ta][2] * Oa]; } });
if (Qa.t) { var Sa = Pa(Qa.t); Ra.t = [Sa[0], Sa[1], Qa.t[2] * Oa, Qa.t[3], Qa.t[4] ? Qa.t[4] * Oa : undefined]; }
if (Qa.w) Ra.w = Qa.w * Oa;
return Ra;
});
}
var u = h([0.05, 0.08], [0.95, 0.08], [0.5, 0.92]);
function v(La, Ma) {
var Na = s(u, La); if (!Ma) return Na;
return t(Na, 0.08, 0.1, 0.84).concat([f([0, 0.167], [1, 0.167]), f([0.02, 0.05], [0.02, 0.167]), f([0.98, 0.05], [0.98, 0.167])]);
}
var w = {
agua: s(i(0.5, 0.36, 0.17), q(0.5, 0.36, 0.17)), espuma: [j(0.5, 0.36, 0.17)], co2: [g([0.3, 0.24], [0.7, 0.24], [0.5, 0.6])],
bc: s(o(0.34, 0.2, 0.66, 0.52), f([0.34, 0.2], [0.66, 0.52]), f([0.34, 0.52], [0.66, 0.2])), abc: [p(0.34, 0.2, 0.66, 0.52)], d: [o(0.34, 0.2, 0.66, 0.52)],
k: [h([0.33, 0.24], [0.67, 0.24], [0.5, 0.56])], halon: [h([0.33, 0.24], [0.67, 0.24], [0.5, 0.56]), f([0.5, 0.24], [0.5, 0.56])]
};
function x(La, Ma) {
var Na = s(h([0.08, 0.06], [0.72, 0.06], [0.62, 0.72], [0.18, 0.72]), i(0.4, 0.36, 0.2), Ma || q(0.4, 0.36, 0.2));
if (La > 0) Na = Na.concat(r(0.6, 0.66, 0.95, 0.96, 0.13));
if (La > 1) Na = Na.concat(r(0.66, 0.42, 0.99, 0.62, 0.13));
return Na;
}
function y(La, Ma, Na) { var Oa = [], Pa; for (Pa = 0; Pa <= 12; Pa++) Oa.push([La - Na + 2 * Na * Pa / 12, Ma + Na * 0.45 * Math.sin(2 * b * Pa / 12)]); return { l: Oa }; }
function z(La, Ma, Na) { return h([La - Na, Ma], [La, Ma - Na], [La + Na, Ma], [La, Ma + Na]); }
function A(La, Ma) {
return s(i(0.2, 0.5, 0.17), La, Ma ? [f([0.37, 0.5], [0.46, 0.5]), h([0.46, 0.4], [0.46, 0.6], [0.7, 0.4], [0.7, 0.6]), f([0.7, 0.5], [0.76, 0.5])] : [f([0.37, 0.5], [0.76, 0.5])], r(0.74, 0.5, 1, 0.5, 0.13));
}
function B(La) { return s(i(0.5, 0.36, 0.3), f([0.24, 0.52], [0.5, 0.9], [0.76, 0.52]), La); }
function C(La) { return s(f([0, 0.86], [0.14, 0.76], [0.14, 0.12], [0.86, 0.12], [0.86, 0.76], [1, 0.86]), f([0.14, 0.62], [0.86, 0.62]), La || []); }
var D = {
calor: [f([0.5, 0.42], [0.5, 0.78]), j(0.5, 0.32, 0.09), f([0.42, 0.62], [0.5, 0.62]), f([0.42, 0.72], [0.5, 0.72])],
fumaca: [f([0.28, 0.26], [0.42, 0.42], [0.3, 0.52], [0.68, 0.5], [0.56, 0.62], [0.72, 0.76])],
chama: [f([0.28, 0.34], [0.5, 0.72], [0.72, 0.34])],
gas: [{ l: [[0.76, 0.66], [0.6, 0.6], [0.46, 0.44], [0.34, 0.38], [0.24, 0.5], [0.34, 0.62], [0.46, 0.56], [0.6, 0.4], [0.76, 0.34]] }]
};
function E(La, Ma, Na) {
var Oa = s(o(0.14, 0.12, 0.86, 0.88), La);
if (Ma) Oa = Oa.concat([f([0, 0.5], [0.14, 0.5]), f([0.86, 0.5], [1, 0.5])]);
if (Na === "forro") Oa.push(f([0.04, 0.98], [0.96, 0.98]));
if (Na === "piso") Oa.push(f([0.04, 0.02], [0.96, 0.02]));
if (Na === "armario") Oa.push(f([0.14, 0.12], [0.86, 0.88]));
return Oa;
}
var F = h([0.06, 0.08], [0.94, 0.08], [0.8, 0.88], [0.2, 0.88]);
var G = [o(0.3, 0.38, 0.44, 0.58), h([0.44, 0.38], [0.68, 0.24], [0.68, 0.72], [0.44, 0.58])], H = [p(0.44, 0.2, 0.56, 0.54), j(0.5, 0.68, 0.09)];
function I(La) { return [g([0.08, 0.3], [0.17, 0.3], [0.17, 0.95], [0.08, 0.95]), { l: l(0.12, 0.3, 0.65, 0, 90) }, k(0.55, 0.13, 0.2, La)]; }
function J(La) { return s(La, [f([0.05, 0.5], [0.95, 0.5])]); }
var K = i(0.5, 0.5, 0.46);
var L = {}, M = [];
function N(La, Ma, Na, Oa, Pa, Qa, Ra) { L[La] = { id: La, grupo: Ma, nome: Na, prims: Qa, prop: Ra || 1, fonte: "CBMMG IT 03, 2ª ed. (portarias 83 e 84/2026), Anexo " + Oa + ", p. " + Pa, nivel: "N" }; M.push(La); }
[["agua", "carga d'água"], ["espuma", "carga de espuma mecânica"], ["co2", "carga de dióxido de carbono (CO2)"], ["bc", "carga de pó BC"], ["abc", "carga de pó ABC"], ["d", "carga de pó D"], ["k", "carga classe K"], ["halon", "carga halon"]].forEach(function (La) {
N("ext-" + La[0], "Extintores", "Extintor portátil, " + La[1], "D.1", 39, v(w[La[0]]));
});
[["agua", "carga d'água"], ["espuma", "carga de espuma mecânica"], ["co2", "carga de dióxido de carbono (CO2)"], ["bc", "carga de pó BC"], ["abc", "carga de pó ABC"], ["d", "carga de pó D"]].forEach(function (La) {
N("rod-" + La[0], "Extintores", "Extintor sobre rodas, " + La[1], "D.1", 39, v(w[La[0]], true));
});
N("hid-simples", "Hidrantes e mangotinhos", "Hidrante simples", "D.2", 40, x(1));
N("hid-duplo", "Hidrantes e mangotinhos", "Hidrante duplo", "D.2", 40, x(2));
N("mangotinho", "Hidrantes e mangotinhos", "Mangotinho", "D.2", 40, x(1, [i(0.4, 0.36, 0.1)]));
N("hid-coluna", "Hidrantes e mangotinhos", "Hidrante urbano de coluna", "D.2", 40, s(f([0.5, 0.06], [0.5, 0.94]), r(0.5, 0.62, 0.95, 0.62, 0.13), r(0.5, 0.62, 0.05, 0.62, 0.13), f([0.1, 0.06], [0.28, 0.06]), f([0.4, 0.06], [0.6, 0.06]), f([0.72, 0.06], [0.9, 0.06])));
N("hid-subterraneo", "Hidrantes e mangotinhos", "Hidrante urbano subterrâneo", "D.2", 40, s(r(0.5, 0.06, 0.5, 0.66, 0.15), f([0.06, 0.8], [0.26, 0.8]), f([0.4, 0.8], [0.6, 0.8]), f([0.74, 0.8], [0.94, 0.8])));
N("recalque-ret", "Hidrantes e mangotinhos", "Registro de recalque com válvula de retenção", "D.2", 40, A(s(i(0.2, 0.5, 0.1), q(0.2, 0.5, 0.1)), true));
N("recalque", "Hidrantes e mangotinhos", "Registro de recalque sem válvula de retenção", "D.2", 40, A(s(i(0.2, 0.5, 0.1), q(0.2, 0.5, 0.1)), false));
N("botoeira", "Hidrantes e mangotinhos", "Acionador de bomba de incêndio (botoeira liga e desliga)", "D.2", 40, s(F, i(0.5, 0.46, 0.24), y(0.5, 0.46, 0.14)));
N("bomba", "Hidrantes e mangotinhos", "Bomba de incêndio", "D.2", 40, B(y(0.5, 0.36, 0.18)));
N("reserva", "Hidrantes e mangotinhos", "Reserva de incêndio", "D.2", 40, C());
N("spk", "Chuveiros automáticos", "Ponto (bico de sprinkler)", "D.3", 40, [f([0, 0.5], [0.36, 0.5]), i(0.5, 0.5, 0.14), f([0.64, 0.5], [1, 0.5])]);
N("spk-area", "Chuveiros automáticos", "Área protegida pelo sistema de chuveiros automáticos", "D.3", 40, s(z(0.5, 0.5, 0.46), i(0.5, 0.5, 0.17), q(0.5, 0.5, 0.17)));
N("spk-recalque", "Chuveiros automáticos", "Registro de recalque para chuveiros automáticos", "D.3", 40, A(z(0.2, 0.5, 0.12), true));
N("spk-bomba", "Chuveiros automáticos", "Bomba de incêndio para chuveiros automáticos", "D.3", 40, B(z(0.5, 0.36, 0.18)));
N("spk-reserva", "Chuveiros automáticos", "Reserva de incêndio para chuveiros automáticos", "D.3", 40, C(z(0.5, 0.37, 0.18)));
N("spk-vcc", "Chuveiros automáticos", "Válvula de comando central do sistema de chuveiros automáticos", "D.3", 40, [o(0.04, 0.22, 0.96, 0.78), z(0.5, 0.5, 0.2)]);
N("spk-vga", "Chuveiros automáticos", "Válvula de governo e alarme (VGA) ou comando seccional (CS)", "D.3", 40, [o(0.04, 0.22, 0.96, 0.78), z(0.5, 0.5, 0.2), f([0.04, 0.22], [0.3, 0.5], [0.04, 0.78])]);
N("al-sirene", "Detecção e alarme", "Avisador sonoro tipo sirene", "D.6", 42, s(F, G));
N("al-falante", "Detecção e alarme", "Avisador sonoro tipo alto-falante", "D.6", 42, s(F, G, f([0.56, 0.31], [0.56, 0.65])));
N("al-gongo", "Detecção e alarme", "Avisador sonoro tipo gongo", "D.6", 42, s(F, { l: l(0.5, 0.36, 0.22, 0, 180) }, f([0.26, 0.36], [0.74, 0.36]), j(0.5, 0.28, 0.05)));
N("al-visual", "Detecção e alarme", "Avisador visual", "D.6", 42, s(F, H));
N("al-audiovisual", "Detecção e alarme", "Avisador sonoro e visual", "D.6", 42, s(F, t(G, -0.1, 0.02, 0.95), t(H, 0.24, 0.02, 0.92)));
[["fumaca", "fumaça"], ["calor", "calor"], ["chama", "chama"], ["gas", "gás"]].forEach(function (La) {
var Ma = "Detector de " + La[1];
N("det-" + La[0], "Detecção e alarme", Ma + " tipo pontual", "D.6.2", 44, E(D[La[0]]));
N("det-" + La[0] + "-linear", "Detecção e alarme", Ma + " tipo linear", "D.6.1", 43, E(D[La[0]], true));
N("det-" + La[0] + "-forro", "Detecção e alarme", Ma + " entre forro, tipo pontual", "D.6.2", 44, E(D[La[0]], false, "forro"));
N("det-" + La[0] + "-piso", "Detecção e alarme", Ma + " entre piso, tipo pontual", "D.6.2", 44, E(D[La[0]], false, "piso"));
N("det-" + La[0] + "-armario", "Detecção e alarme", Ma + " em armário, tipo pontual", "D.6.2", 44, E(D[La[0]], false, "armario"));
});
N("acionador", "Detecção e alarme", "Acionador manual do sistema de detecção e alarme", "D.6.4", 45, [o(0.12, 0.12, 0.88, 0.88), f([0.5, 0.24], [0.5, 0.5], [0.28, 0.76]), f([0.5, 0.5], [0.72, 0.76])]);
N("al-central", "Detecção e alarme", "Central de detecção e alarme", "D.6.4", 45, s(o(0.06, 0.06, 0.94, 0.94), G));
N("al-repetidor", "Detecção e alarme", "Painel repetidor do sistema", "D.6.4", 45, s([[0.06, 0.06, 0.94, 0.06], [0.94, 0.06, 0.94, 0.94], [0.94, 0.94, 0.06, 0.94], [0.06, 0.94, 0.06, 0.06]].reduce(function (La, Ma) { var Na; for (Na = 0; Na < 4; Na++) { var Oa = Na / 4, Pa = Oa + 0.15; La.push(f([Ma[0] + (Ma[2] - Ma[0]) * Oa, Ma[1] + (Ma[3] - Ma[1]) * Oa], [Ma[0] + (Ma[2] - Ma[0]) * Pa, Ma[1] + (Ma[3] - Ma[1]) * Pa])); } return La; }, []), G));
N("al-bateria", "Detecção e alarme", "Baterias do sistema de detecção e alarme", "D.6.4", 45, s(o(0.06, 0.2, 0.94, 0.74), p(0.18, 0.74, 0.32, 0.84), p(0.68, 0.74, 0.82, 0.84), f([0.18, 0.5], [0.32, 0.5]), f([0.68, 0.5], [0.82, 0.5]), f([0.75, 0.43], [0.75, 0.57]), t(G, 0.26, 0.24, 0.5)));
N("al-telefone", "Detecção e alarme", "Telefone de emergência ou interfone", "D.6.4", 45, [o(0.06, 0.06, 0.94, 0.94), { p: l(0.62, 0.5, 0.36, 120, 240).concat(l(0.62, 0.5, 0.24, 240, 120)) }, p(0.4, 0.74, 0.62, 0.86), p(0.4, 0.14, 0.62, 0.26)]);
N("ilum", "Iluminação de emergência", "Ponto de iluminação de emergência", "D.7", 46, [p(0.38, 0.06, 0.62, 0.6), j(0.5, 0.8, 0.15)]);
N("ilum-baliza", "Iluminação de emergência", "Ponto de iluminação de emergência tipo balizamento", "D.7", 46, [p(0.08, 0.06, 0.28, 0.6), j(0.18, 0.8, 0.13), h([0.4, 0.42], [0.68, 0.42], [0.68, 0.24], [0.98, 0.52], [0.68, 0.8], [0.68, 0.62], [0.4, 0.62])]);
N("ilum-farol", "Iluminação de emergência", "Ponto de iluminação tipo farol duplo", "D.7", 46, [p(0.2, 0.08, 0.8, 0.5), j(0.28, 0.72, 0.17), j(0.72, 0.72, 0.17)]);
N("ilum-central", "Iluminação de emergência", "Central do sistema de iluminação de emergência", "D.7", 46, s(o(0.04, 0.16, 0.96, 0.84), H));
N("ilum-bateria", "Iluminação de emergência", "Baterias de acumuladores para a iluminação de emergência", "D.7", 46, s(o(0.06, 0.2, 0.94, 0.74), p(0.18, 0.74, 0.32, 0.84), p(0.68, 0.74, 0.82, 0.84), t(H, 0.16, 0.16, 0.68)));
N("ilum-gerador", "Iluminação de emergência", "Grupo gerador de energia", "D.7", 46, [i(0.5, 0.5, 0.44), k(0.5, 0.38, 0.28, "G")]);
N("sin-circular", "Sinalização de emergência", "Sinalização circular (código e dimensão)", "D.8", 46, J([K]));
N("sin-retangular", "Sinalização de emergência", "Sinalização retangular (código e dimensão)", "D.8", 46, J([o(0.05, 0.22, 0.95, 0.78)]));
N("sin-triangular", "Sinalização de emergência", "Sinalização triangular (código e dimensão)", "D.8", 46, [h([0.02, 0.06], [0.98, 0.06], [0.5, 0.94]), f([0.24, 0.42], [0.76, 0.42])]);
N("sin-quadrada", "Sinalização de emergência", "Sinalização quadrada (código e dimensão)", "D.8", 46, J([o(0.05, 0.05, 0.95, 0.95)]));
N("glp", "Vasos e tanques", "Central de GLP", "D.9", 47, s(h.apply(null, l(0.5, 0.5, 0.46, 0, 300, 5)), [0, 60, 120].map(function (La) { var Ma = La * b / 180; return f([0.5 - 0.46 * Math.cos(Ma), 0.5 - 0.46 * Math.sin(Ma)], [0.5 + 0.46 * Math.cos(Ma), 0.5 + 0.46 * Math.sin(Ma)]); })));
N("rota-inicio", "Rotas de fuga", "Início do fluxo da rota de fuga", "D.12", 48, s(j(0.12, 0.5, 0.1), f([0.22, 0.5], [0.4, 0.5]), f([0.48, 0.5], [0.66, 0.5]), g([0.98, 0.5], [0.72, 0.66], [0.72, 0.34])));
N("rota-meio", "Rotas de fuga", "Direção do fluxo da rota de fuga", "D.12", 48, s(f([0.02, 0.5], [0.2, 0.5]), f([0.28, 0.5], [0.46, 0.5]), f([0.54, 0.5], [0.68, 0.5]), g([0.98, 0.5], [0.72, 0.66], [0.72, 0.34])));
N("rota-fim", "Rotas de fuga", "Final da rota de fuga", "D.12", 48, s(f([0.02, 0.5], [0.2, 0.5]), f([0.28, 0.5], [0.46, 0.5]), g([0.8, 0.5], [0.54, 0.66], [0.54, 0.34]), f([0.88, 0.2], [0.88, 0.8]), f([0.96, 0.2], [0.96, 0.8])));
N("chave-principal", "Sistemas elétricos", "Chave elétrica principal", "D.13", 48, [o(0.1, 0.1, 0.9, 0.9), g([0.1, 0.1], [0.9, 0.1], [0.9, 0.9])]);
N("pcf-60", "Compartimentação", "Porta corta-fogo P-60", "D.14", 49, I("P-60"));
N("pcf-90", "Compartimentação", "Porta corta-fogo P-90", "D.14", 49, I("P-90"));
N("pcf-120", "Compartimentação", "Porta corta-fogo P-120", "D.14", 49, I("P-120"));
N("parede-cf", "Compartimentação", "Parede corta-fogo", "D.15", 49, [p(0, 0.34, 1, 0.66)]);
N("parede-comp", "Compartimentação", "Parede de compartimentação", "D.15", 49, s(o(0, 0.34, 1, 0.66), [0.1, 0.3, 0.5, 0.7].map(function (La) { return f([La, 0.34], [La + 0.2, 0.66]); })));
N("damper-cf", "Controle de fumaça", "Dâmper corta-fogo", "D.16", 49, [o(0.05, 0.2, 0.95, 0.8), f([0.05, 0.2], [0.95, 0.8]), j(0.5, 0.5, 0.1)]);
N("elev-emergencia", "Elevadores", "Elevador de emergência", "D.18", 50, [o(0.06, 0.06, 0.94, 0.94), f([0.06, 0.06], [0.94, 0.94]), f([0.06, 0.94], [0.94, 0.06]), g([0.06, 0.06], [0.94, 0.06], [0.5, 0.5]), g([0.06, 0.94], [0.94, 0.94], [0.5, 0.5])]);
N("viatura", "Outros", "Acesso de viatura na edificação e espaço destinado ao uso coletivo", "D.19", 50, [o(0.02, 0.2, 0.98, 0.8), k(0.5, 0.34, 0.32, "CB")]);
N("antipanico", "Outros", "Barra antipânico", "D.19", 50, [f([0.02, 0.36], [0.98, 0.36]), g([0.12, 0.36], [0.3, 0.64], [0.48, 0.36]), g([0.52, 0.36], [0.7, 0.64], [0.88, 0.36])]);
N("shaft", "Outros", "Shafts protegidos", "D.19", 50, s(o(0.06, 0.06, 0.94, 0.94), p(0.06, 0.06, 0.5, 0.5), p(0.5, 0.5, 0.94, 0.94)));
var O = { vermelho: "#FF0017", amarelo: "#FFFF00", verde: "#003D00", preto: "#000000", branco: "#FFFFFF", foto: "#F2F7DC" };
var P = { circ: "circular", tri: "triangular", quad: "quadrada", ret: "retangular" };
function Q(La) { return { l: [].slice.call(arguments, 1), w: La }; }
function R(La, Ma, Na, Oa) { return t(La, Ma, Oa || 0, Na); }
var S = [Q(0.05, [0.16, 0.1], [0.16, 0.92], [0.8, 0.92], [0.8, 0.8]), Q(0.05, [0.8, 0.22], [0.8, 0.1])];
var T = [j(0.56, 0.78, 0.075), Q(0.12, [0.5, 0.62], [0.44, 0.42]), Q(0.065, [0.5, 0.64], [0.66, 0.54], [0.76, 0.62]), Q(0.065, [0.48, 0.64], [0.34, 0.6], [0.28, 0.46]), Q(0.08, [0.44, 0.42], [0.6, 0.34], [0.58, 0.14]), Q(0.08, [0.43, 0.42], [0.36, 0.26], [0.2, 0.22])];
var U = S.concat(T);
function V(La, Ma) { Ma = Ma || 1; return La.map(function (Na) { var Oa = {}; Object.keys(Na).forEach(function (Pa) { Oa[Pa] = Na[Pa]; }); ["l", "p", "v"].forEach(function (Pa) { if (Na[Pa]) Oa[Pa] = Na[Pa].map(function (Qa) { return [Ma - Qa[0], Qa[1]]; }); }); ["c", "cc"].forEach(function (Pa) { if (Na[Pa]) Oa[Pa] = [Ma - Na[Pa][0], Na[Pa][1], Na[Pa][2]]; }); return Oa; }); }
function W(La) {
var Ma = La * b / 180, Na = Math.cos(Ma), Oa = Math.sin(Ma);
function Pa(Qa, Ra) { return [0.5 + Qa * Na - Ra * Oa, 0.5 + Qa * Oa + Ra * Na]; }
return [{ p: [Pa(-0.34, -0.07), Pa(0.08, -0.07), Pa(0.0, -0.2), Pa(0.13, -0.2), Pa(0.36, 0), Pa(0.13, 0.2), Pa(0.0, 0.2), Pa(0.08, 0.07), Pa(-0.34, 0.07)] }];
}
var X = [Q(0.08, [0.08, 0.84], [0.3, 0.84], [0.3, 0.62], [0.52, 0.62], [0.52, 0.4], [0.74, 0.4], [0.74, 0.18], [0.94, 0.18])];
var Y = t(W(-45), 0.42, 0.42, 0.55), Z = t(W(135), 0.42, 0.42, 0.55);
var _ = [j(0.4, 0.86, 0.07), Q(0.08, [0.4, 0.74], [0.42, 0.46], [0.66, 0.44], [0.76, 0.2], [0.86, 0.22]), Q(0.055, [0.42, 0.6], [0.62, 0.6]), { l: l(0.42, 0.3, 0.22, 130, 350), w: 0.055 }];
var $ = { p: [[0.5, 0.94], [0.6, 0.72], [0.7, 0.8], [0.8, 0.5], [0.76, 0.24], [0.6, 0.08], [0.4, 0.08], [0.24, 0.24], [0.22, 0.5], [0.34, 0.66], [0.4, 0.56]] };
var aa = { p: [[0.52, 0.52], [0.62, 0.34], [0.56, 0.16], [0.44, 0.16], [0.38, 0.32]], cor: "fundo" };
function ba(La, Ma, Na, Oa, Pa) { return k(La, Ma, Na, Oa, Pa); }
var ca = [{ p: [[0.36, 0.06], [0.66, 0.06], [0.66, 0.62], [0.6, 0.7], [0.42, 0.7], [0.36, 0.62]] }, p(0.46, 0.7, 0.56, 0.8), Q(0.05, [0.34, 0.9], [0.66, 0.84]), Q(0.05, [0.5, 0.82], [0.34, 0.8], [0.26, 0.62], [0.26, 0.36])];
function da(La) { return T.map(function (Ma) { return Ma; }).concat([Q(0.05, [0.9, 0.08], [0.9, 0.92]), Q(0.05, [0.8, 0.5], [0.8, 0.66])]); }
var ea = [j(0.5, 0.62, 0.22), p(0.4, 0.34, 0.6, 0.5), { cc: [0.42, 0.62, 0.06], cor: "fundo" }, { cc: [0.58, 0.62, 0.06], cor: "fundo" }, Q(0.06, [0.2, 0.06], [0.8, 0.3]), Q(0.06, [0.2, 0.3], [0.8, 0.06])];
var fa = [j(0.5, 0.42, 0.07)].concat([90, 210, 330].map(function (La) { return { p: l(0.5, 0.42, 0.12, La - 30, La + 30, 6).concat(l(0.5, 0.42, 0.36, La + 30, La - 30, 8)) }; }));
var ga = [{ p: [[0.6, 0.92], [0.34, 0.5], [0.48, 0.5], [0.36, 0.06], [0.68, 0.56], [0.52, 0.56], [0.7, 0.92]] }];
var ha = (function () { var La = [], Ma, Na, Oa; for (Ma = 0; Ma <= 60; Ma++) { Na = Ma / 60 * 3 * 2 * b; Oa = 0.08 + 0.27 * Ma / 60; La.push([0.5 + Oa * Math.cos(Na), 0.48 + Oa * Math.sin(Na)]); } La.push([0.85, 0.9]); return { l: La, w: 0.05 }; })();
var ia = {}, ja = [];
function ka(La, Ma, Na, Oa, Pa, Qa, Ra, Sa, Ta) {
var Ua = { cod: La, tipo: Ma, forma: Na, prop: Oa, significado: Pa, aplicacao: Qa, prims: Sa, fonte: "CBMMG IT 15, 1ª ed. (portaria 61/2020), Anexo B, p. " + Ra, nivel: "N" }, Va;
if (Ta) for (Va in Ta) Ua[Va] = Ta[Va];
ia[La] = Ua; ja.push(La);
}
ka("P1", "proibicao", "circ", 1, "Proibido fumar", "Todo local onde fumar pode aumentar o risco de incêndio.", 16, [{ p: [[0.22, 0.42], [0.62, 0.42], [0.62, 0.5], [0.22, 0.5]] }, p(0.65, 0.42, 0.7, 0.5), p(0.73, 0.42, 0.78, 0.5), Q(0.03, [0.68, 0.56], [0.66, 0.64], [0.72, 0.7], [0.7, 0.78])]);
ka("P2", "proibicao", "circ", 1, "Proibido produzir chama", "Todo local onde a utilização de chama pode aumentar o risco de incêndio.", 16, [Q(0.05, [0.3, 0.26], [0.54, 0.56])].concat(t([$], 0.42, 0.44, 0.36)));
ka("P3", "proibicao", "circ", 1, "Proibido utilizar água para apagar o fogo", "Toda situação onde o uso de água for impróprio para extinguir o fogo.", 16, [{ p: [[0.24, 0.62], [0.46, 0.74], [0.58, 0.56], [0.4, 0.44]] }, j(0.6, 0.5, 0.025), j(0.66, 0.42, 0.025), j(0.58, 0.4, 0.025)].concat(t([$], 0.5, 0.18, 0.26)));
ka("P4", "proibicao", "circ", 1, "Proibido utilizar elevador em caso de incêndio", "Nos locais de acesso aos elevadores comuns e monta-cargas.", 16, [Q(0.035, [0.3, 0.24], [0.3, 0.66], [0.7, 0.66], [0.7, 0.24], [0.3, 0.24]), j(0.5, 0.56, 0.045), Q(0.07, [0.5, 0.48], [0.5, 0.32]), g([0.36, 0.72], [0.46, 0.72], [0.41, 0.82]), g([0.54, 0.82], [0.64, 0.82], [0.59, 0.72])]);
ka("P5", "proibicao", "circ", 1, "Proibido obstruir este local", "Locais sujeitos a depósito de mercadorias onde a obstrução prejudica saídas, rotas de fuga ou equipamentos.", 16, [0.24, 0.52].reduce(function (La, Ma) { return La.concat([Q(0.03, [Ma, 0.36], [Ma, 0.66], [Ma + 0.24, 0.66], [Ma + 0.24, 0.36], [Ma, 0.36]), Q(0.03, [Ma + 0.08, 0.36], [Ma + 0.08, 0.66]), Q(0.03, [Ma + 0.16, 0.36], [Ma + 0.16, 0.66])]); }, []));
function la(La) { return t(La, 0.26, 0.1, 0.48); }
ka("A1", "alerta", "tri", 1, "Alerta geral", "Sempre que não houver símbolo específico de alerta; acompanhada de mensagem escrita específica.", 17, la([{ p: [[0.42, 0.94], [0.58, 0.94], [0.55, 0.3], [0.45, 0.3]] }, j(0.5, 0.14, 0.09)]));
ka("A2", "alerta", "tri", 1, "Cuidado, risco de incêndio", "Próximo a locais com materiais altamente inflamáveis.", 17, la([$, aa]));
ka("A3", "alerta", "tri", 1, "Cuidado, risco de explosão", "Próximo a locais com materiais ou gases que oferecem risco de explosão.", 17, la([j(0.5, 0.34, 0.16)].concat([20, 50, 80, 110, 140, 170].map(function (La) { var Ma = La * b / 180; return { p: [[0.5 + 0.2 * Math.cos(Ma - 0.2), 0.34 + 0.2 * Math.sin(Ma - 0.2)], [0.5 + 0.58 * Math.cos(Ma), 0.34 + 0.58 * Math.sin(Ma)], [0.5 + 0.2 * Math.cos(Ma + 0.2), 0.34 + 0.2 * Math.sin(Ma + 0.2)]] }; }))));
ka("A4", "alerta", "tri", 1, "Cuidado, risco de corrosão", "Próximo a locais com materiais corrosivos.", 17, la([p(0.1, 0.06, 0.9, 0.16), { p: [[0.2, 0.86], [0.62, 0.72], [0.6, 0.62], [0.18, 0.76]] }, j(0.6, 0.52, 0.04), j(0.6, 0.4, 0.04), j(0.6, 0.28, 0.04), { p: [[0.3, 0.2], [0.8, 0.2], [0.72, 0.3], [0.5, 0.26], [0.36, 0.3]] }]));
ka("A5", "alerta", "tri", 1, "Cuidado, risco de choque elétrico", "Próximo a instalações elétricas que oferecem risco de choque.", 17, la(ga));
ka("A6", "alerta", "tri", 1, "Cuidado, risco de radiação", "Próximo a locais com materiais radioativos.", 17, la(fa));
ka("A7", "alerta", "tri", 1, "Cuidado, risco de exposição a produtos tóxicos", "Próximo a locais com produtos tóxicos.", 17, la(ea));
var ma = "Saída de emergência", na = "Escada de emergência";
ka("S1", "orientacao", "ret", 1.5, ma, "Sentido (esquerda ou direita) de uma saída, especialmente em colunas. L = 1,5 H.", 18, R(U, 0.02, 0.86, 0.07).concat(R(W(0), 0.84, 0.62, 0.19)));
ka("S2", "orientacao", "ret", 2, ma, "Sentido (esquerda ou direita) de uma saída. L = 2,0 H.", 18, R(U, 0.08, 1).concat(R(W(0), 1.04, 0.86, 0.07)), { espelha: true });
ka("S3", "orientacao", "ret", 2, ma, "Acima da porta, para indicar o seu acesso.", 18, R(U, 0.08, 1).concat(R(W(90), 1.04, 0.86, 0.07)));
ka("S4", "orientacao", "ret", 2, ma, "Sentido do acesso a uma saída que não esteja aparente (subindo à direita).", 18, R(U, 0.08, 1).concat(R(W(45), 1.04, 0.86, 0.07)));
ka("S5", "orientacao", "ret", 2, ma, "Sentido de uma saída por rampa (subindo à esquerda).", 18, R(W(135), 0.06, 0.86, 0.07).concat(R(V(U), 0.94, 1)));
ka("S6", "orientacao", "ret", 2, ma, "Sentido da saída na direção vertical (descendo à direita).", 18, R(U, 0.08, 1).concat(R(W(-45), 1.04, 0.86, 0.07)));
ka("S7", "orientacao", "ret", 2, ma, "Sentido da saída na direção vertical (descendo à esquerda).", 18, R(W(225), 0.06, 0.86, 0.07).concat(R(V(U), 0.94, 1)));
ka("S8", "orientacao", "ret", 2, na, "Sentido de fuga no interior das escadas (desce à direita).", 18, R(U, 0.05, 1).concat(R(X.concat(Y), 0.98, 0.96, 0.02)));
ka("S9", "orientacao", "ret", 2, na, "Sentido de fuga no interior das escadas (desce à esquerda).", 18, V(R(U, 0.05, 1).concat(R(X.concat(Y), 0.98, 0.96, 0.02)), 2));
ka("S10", "orientacao", "ret", 2, na, "Sentido de fuga no interior das escadas (sobe à esquerda).", 18, R(X.concat(Z), 0.05, 0.96, 0.02).concat(R(V(U), 0.97, 1)));
ka("S11", "orientacao", "ret", 2, na, "Sentido de fuga no interior das escadas (sobe à direita).", 18, V(R(X.concat(Z), 0.05, 0.96, 0.02).concat(R(V(U), 0.97, 1)), 2));
ka("S12", "orientacao", "ret", 2, ma, "Saída de emergência, com ou sem complementação do pictograma. Letra sempre > 50 mm.", 19, [ba(1, 0.29, 0.42, "SAÍDA")], { letraMin: 0.05, letra: 0.42 });
ka("S13", "orientacao", "ret", 3, ma, "Saída de emergência com pictograma e seta. Letra sempre > 50 mm.", 19, [ba(0.78, 0.3, 0.4, "SAÍDA", 1.36)].concat(R(U, 1.46, 0.84, 0.08), R(W(0), 2.26, 0.66, 0.17)), { letraMin: 0.05, letra: 0.4 });
ka("S14", "orientacao", "ret", 2, ma, "Saída de emergência com pictograma. Letra sempre > 50 mm.", 19, [ba(0.64, 0.33, 0.34, "SAÍDA", 1.1)].concat(R(U, 1.2, 0.78, 0.11)), { letraMin: 0.05, letra: 0.34 });
ka("S15", "orientacao", "ret", 2, "Saída de emergência acessível", "Saída de emergência, com cadeira de rodas, pictograma e seta.", 19, R(_, 0.02, 0.7, 0.15).concat(R(U, 0.66, 0.72, 0.14), R(W(0), 1.32, 0.62, 0.19)));
ka("S16", "orientacao", "ret", 3.4, "Saída de emergência acessível", "Saída de emergência, com texto, cadeira de rodas e seta. Letra sempre > 50 mm.", 19, [ba(0.78, 0.3, 0.4, "SAÍDA", 1.36)].concat(R(_, 1.44, 0.6, 0.2), R(U, 1.98, 0.7, 0.15), R(W(0), 2.68, 0.64, 0.18)), { letraMin: 0.05, letra: 0.4 });
ka("S17", "orientacao", "quad", 1, "Número do pavimento", "No interior da escada (patamar).", 19, [ba(0.5, 0.26, 0.48, "1º")], { texto: "1º" });
ka("S18", "orientacao", "ret", 2, "Instrução de abertura da porta corta-fogo por barra antipânico", "Sobre a porta corta-fogo com barra antipânico.", 19, R(da(), 0, 0.86, 0.07).concat([ba(1.44, 0.56, 0.2, "APERTE E", 1.0), ba(1.44, 0.24, 0.2, "EMPURRE", 1.0)]));
ka("S19", "orientacao", "quad", 1, "Instrução de abertura da porta corta-fogo por barra antipânico", "Sobre a porta corta-fogo com barra antipânico, abrindo à direita.", 19, da());
ka("S20", "orientacao", "quad", 1, "Instrução de abertura da porta corta-fogo por barra antipânico", "Sobre a porta corta-fogo com barra antipânico, abrindo à esquerda.", 19, V(da()));
ka("S21", "orientacao", "quad", 1, "Acesso a um dispositivo para abertura de uma porta de saída", "Orienta a obter a chave ou o modo de abertura da saída.", 19, [{ p: (function () { var La = [], Ma; for (Ma = 0; Ma < 16; Ma++) { var Na = Ma % 2 ? 0.28 : 0.44, Oa = Ma * b / 8; La.push([0.5 + Na * Math.cos(Oa), 0.52 + Na * Math.sin(Oa)]); } return La; })() }, { p: [[0.36, 0.06], [0.58, 0.06], [0.66, 0.4], [0.62, 0.6], [0.4, 0.62], [0.32, 0.4]], cor: "fundo" }, { p: [[0.4, 0.06], [0.54, 0.06], [0.61, 0.4], [0.58, 0.55], [0.43, 0.57], [0.36, 0.4]] }]);
ka("E1", "equipamento", "quad", 1, "Alarme sonoro", "Local de instalação do alarme de incêndio.", 20, [{ l: [[0.16, 0.38], [0.4, 0.38], [0.4, 0.64], [0.16, 0.64], [0.16, 0.38]], w: 0.05 }, { l: [[0.4, 0.42], [0.84, 0.24], [0.84, 0.78], [0.4, 0.6]], w: 0.05 }]);
function oa(La) { return [p(0.28, 0.42, 0.72, 0.9), { cc: [0.5, 0.66, 0.17], cor: "fundo" }, j(0.5, 0.66, 0.06), ba(0.5, 0.25, 0.1, La), ba(0.5, 0.08, 0.1, "DE INCÊNDIO")]; }
ka("E2", "equipamento", "quad", 1, "Comando manual de alarme de incêndio", "Ponto de acionamento do alarme, acompanhado da mensagem escrita.", 20, oa("ALARME"));
ka("E3", "equipamento", "quad", 1, "Comando manual de bomba de incêndio", "Ponto de acionamento da bomba, acompanhado da mensagem escrita.", 20, oa("BOMBA"));
ka("E4", "equipamento", "quad", 1, "Telefone ou interfone de emergência", "Posição do interfone para comunicação de emergência a uma central.", 20, [Q(0.11, [0.36, 0.78], [0.34, 0.6], [0.46, 0.36], [0.62, 0.24]), Q(0.16, [0.34, 0.8], [0.44, 0.76]), Q(0.16, [0.6, 0.22], [0.68, 0.3])]);
ka("E5", "equipamento", "quad", 1, "Extintor de incêndio", "Localização dos extintores de incêndio.", 20, ca);
ka("E6", "equipamento", "quad", 1, "Extintor de incêndio (com numeração)", "Localização dos extintores com informação complementar, por exemplo a numeração de controle.", 20, ca.concat([ba(0.85, 0.06, 0.12, "1")]), { texto: "1" });
ka("E7", "equipamento", "quad", 1, "Mangotinho", "Localização do mangotinho.", 20, [Q(0.05, [0.26, 0.24], [0.26, 0.8]), Q(0.05, [0.66, 0.24], [0.66, 0.8])].concat([0.34, 0.42, 0.5, 0.58].map(function (La) { return Q(0.04, [La, 0.3], [La, 0.74]); }), [Q(0.045, [0.66, 0.4], [0.8, 0.4], [0.8, 0.16]), Q(0.04, [0.1, 0.52], [0.26, 0.52])]));
ka("E8", "equipamento", "quad", 1, "Abrigo de mangueira e hidrante", "Abrigo da mangueira de incêndio, com ou sem hidrante no interior.", 20, [ha]);
ka("E9", "equipamento", "quad", 1, "Hidrante de incêndio", "Hidrante instalado fora do abrigo de mangueiras.", 20, [p(0.2, 0.12, 0.38, 0.88), p(0.62, 0.12, 0.8, 0.88), p(0.38, 0.42, 0.62, 0.58)]);
ka("E10", "equipamento", "quad", 1, "Coleção de equipamentos de combate a incêndio", "Conjunto de equipamentos (hidrante, alarme e extintores) no mesmo ponto.", 20, [{ p: l(0.5, 0.36, 0.33, 0, 180, 20) }]);
ka("E11", "equipamento", "quad", 1, "Válvula de controle do sistema de chuveiros automáticos", "Localização da válvula de controle do sistema.", 21, [p(0.42, 0.84, 0.58, 0.94), { l: [[0.36, 0.82], [0.4, 0.52], [0.6, 0.52], [0.64, 0.82], [0.36, 0.82]], w: 0.04 }, p(0.46, 0.4, 0.54, 0.52), p(0.3, 0.34, 0.7, 0.4)].concat([0.32, 0.41, 0.5, 0.59, 0.68].map(function (La) { return j(La, 0.24, 0.022); }), [0.28, 0.39, 0.5, 0.61, 0.72].map(function (La) { return j(La, 0.13, 0.022); })));
ka("E12", "equipamento", "quad", 1, "Sinalização de solo para equipamentos de combate a incêndio", "No piso, sob hidrantes e extintores, para evitar a obstrução.", 21, [], { fixaL: 1.0, fixaH: 1.0, borda: 0.15, solo: true });
ka("E13", "equipamento", "quad", 1, "Seta à esquerda para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, W(180));
ka("E14", "equipamento", "quad", 1, "Seta à direita para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, W(0));
ka("E15", "equipamento", "quad", 1, "Seta diagonal à esquerda para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, W(225));
ka("E16", "equipamento", "quad", 1, "Seta diagonal à direita para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, W(-45));
ka("M1", "mensagem", "quad", 1, "Sistemas de proteção contra incêndio existentes na edificação", "Na entrada principal da edificação.", 23, [ba(0.5, 0.82, 0.055, "ESTA EDIFICAÇÃO POSSUI:"), ba(0.5, 0.7, 0.05, "EXTINTORES DE INCÊNDIO"), ba(0.5, 0.62, 0.05, "ILUMINAÇÃO DE EMERGÊNCIA"), ba(0.5, 0.54, 0.05, "SINALIZAÇÃO DE EMERGÊNCIA"), ba(0.5, 0.36, 0.05, "EM CASO DE EMERGÊNCIA:"), ba(0.5, 0.22, 0.07, "BOMBEIROS 193")], { lerModelo: true });
ka("M2", "mensagem", "ret", 2, "Lotação máxima admitida no recinto de reunião de público", "Nas entradas principais dos recintos de reunião de público.", 23, [ba(1, 0.66, 0.16, "LOTAÇÃO MÁXIMA:"), ba(1, 0.4, 0.14, "__ PESSOAS SENTADAS"), ba(1, 0.16, 0.14, "__ PESSOAS EM PÉ")], { lerModelo: true });
ka("M3", "mensagem", "ret", 2, "Aperte e empurre o dispositivo de abertura da porta", "Nas portas de saída com dispositivo antipânico.", 23, [ba(1, 0.56, 0.28, "APERTE E"), ba(1, 0.14, 0.28, "EMPURRE")]);
ka("M4", "mensagem", "ret", 3, "Manter a porta corta-fogo fechada", "Nas portas corta-fogo das saídas de emergência.", 23, [ba(1.5, 0.54, 0.24, "PORTA CORTA-FOGO"), ba(1.5, 0.16, 0.2, "MANTENHA FECHADA")]);
ka("M5", "mensagem", "ret", 2.5, "Saída de emergência e rota de fuga específica", "Rota de fuga específica do plano de abandono.", 23, R(W(225), 0.02, 0.84, 0.08).concat(R(V(U), 0.84, 0.92, 0.04), [ba(2.12, 0.72, 0.13, "ROTA DE", 0.66), ba(2.12, 0.54, 0.13, "FUGA"), i(2.12, 0.27, 0.16), ba(2.12, 0.18, 0.18, "1")]));
ka("C1", "continuada", "ret", 200 / 70, "Direção da rota de saída", "Nas paredes, junto ao piso, ou nos pisos de rotas de saída.", 24, [{ p: [[0.2, 0.4], [2.0, 0.4], [1.86, 0.16], [2.16, 0.16], [2.62, 0.5], [2.16, 0.84], [1.86, 0.84], [2.0, 0.6], [0.2, 0.6]] }], { fixaL: 0.2, fixaH: 0.07 });
[["C2", 0], ["C3", 180], ["C4", 45], ["C5", 135], ["C6", 225], ["C7", -45]].forEach(function (La) { ka(La[0], "continuada", "quad", 1, "Direção da rota de saída", "Complementa uma sinalização básica de orientação e salvamento.", 24, W(La[1])); });
function pa() { var La = [], Ma; for (Ma = -2; Ma < 12; Ma++) { var Na = Ma * 0.5, Oa = [[Na, 0], [Na + 0.25, 0], [Na + 1.25, 1], [Na + 1, 1]]; La.push({ p: Oa, recorta: true }); } return La; }
ka("O1", "obstaculo", "ret", 5, "Obstáculo (há iluminação de emergência)", "Pilares, vigas, muretas e outros obstáculos à circulação.", 25, pa(), { fixaL: 0.5, fixaH: 0.1, cores: ["amarelo", "preto"] });
ka("O2", "obstaculo", "ret", 5, "Obstáculo (sem iluminação de emergência)", "Pilares, vigas, muretas e outros obstáculos à circulação.", 25, pa(), { fixaL: 0.5, fixaH: 0.1, cores: ["foto", "vermelho"] });
var qa = { proibicao: ["branco", "preto", "vermelho"], alerta: ["amarelo", "preto", "preto"], orientacao: ["verde", "foto", null], equipamento: ["vermelho", "foto", null], mensagem: ["verde", "foto", null], continuada: ["verde", "foto", null] };
function ra(La) { return La.cores ? [La.cores[0], La.cores[1], null] : (La.solo ? ["vermelho", "foto", "amarelo"] : qa[La.tipo]); }
var sa = [4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 30];
var ta = {
circ: [101, 151, 202, 252, 303, 353, 404, 454, 505, 606, 706, 757], tri: [136, 204, 272, 340, 408, 476, 544, 612, 680, 816, 951, 1019],
quad: [89, 134, 179, 224, 268, 313, 358, 402, 447, 537, 626, 671], ret: [63, 95, 126, 158, 190, 221, 253, 285, 316, 379, 443, 474]
};
function ua(La, Ma) {
var Na = ia[La]; if (!Na) return null;
if (Na.fixaL) return { larg: Na.fixaL * 1000, alt: Na.fixaH * 1000, fonte: Na.fonte, nivel: "N", fixa: true };
var Oa = Math.max(4, Number(Ma) || 4), Pa = 0;
if (Oa > 30) {
if (Oa >= 50) return { larg: 0, alt: 0, erro: "a instrução só dimensiona placa até 50 m de distância", fonte: "IT 15 5.1.1" };
Pa = -1;
} else while (sa[Pa] < Oa - 1e-9) Pa++;
var Qa = Oa * Oa / 2000, Ra, Sa;
if (Na.forma === "circ") Ra = Sa = Pa < 0 ? Math.sqrt(4 * Qa / b) * 1000 : ta.circ[Pa];
else if (Na.forma === "tri") { Ra = Pa < 0 ? Math.sqrt(4 * Qa / Math.sqrt(3)) * 1000 : ta.tri[Pa]; Sa = Ra * Math.sqrt(3) / 2; }
else if (Na.forma === "quad") Ra = Sa = Pa < 0 ? Math.sqrt(Qa) * 1000 : ta.quad[Pa];
else { Sa = Math.sqrt(Qa / Na.prop) * 1000; if (Pa >= 0 && Math.abs(Na.prop - 2) < 1e-9) Sa = Math.max(Sa, ta.ret[Pa]); Ra = Sa * Na.prop; }
var Ta = "CBMMG IT 15, Anexo A, Tabela 1";
if (Na.letraMin && Na.letra) { var Ua = Math.max(Na.letraMin * 1000 + 1, Oa * 1000 / 125); if (Sa * Na.letra < Ua) { Sa = Ua / Na.letra; Ra = Sa * Na.prop; Ta += " e letra mínima (Tabela 2; SAÍDA com letra maior que 50 mm, Anexo B)"; } }
return { larg: Math.ceil(Ra - 1e-6), alt: Math.ceil(Sa - 1e-6), fonte: Ta, nivel: "N", distancia: Oa };
}
var va = {
A: "00 26 40|1232", B: "00 06 36 45 44 33 03|33 42 41 30 00", C: "45 36 16 05 01 10 30 41", D: "00 06 26 44 42 20 00", E: "40 00 06 46|0333", F: "00 06 46|0333", G: "45 36 16 05 01 10 30 41 43 23", H: "00 06|40 46|0343",
I: "20 26", J: "01 10 20 31 36", K: "00 06|46 03 40", L: "06 00 40", M: "00 06 23 46 40", N: "00 06 40 46", O: "10 01 05 16 36 45 41 30 10", P: "00 06 36 45 44 33 03", Q: "10 01 05 16 36 45 41 30 10|2240", R: "00 06 36 45 44 33 03|2340",
S: "45 36 16 05 04 13 33 42 41 30 10 01", T: "06 46|2620", U: "06 01 10 30 41 46", V: "06 20 46", W: "06 10 23 30 46", X: "00 46|06 40", Y: "06 23 46|2320", Z: "06 46 00 40",
"0": "10 01 05 16 36 45 41 30 10", "1": "05 26 20", "2": "05 16 36 45 44 00 40", "3": "06 46 23 42 41 30 10 01", "4": "30 36 02 42", "5": "46 06 04 34 43 41 30 00", "6": "36 16 05 01 10 30 41 42 33 02", "7": "06 46 10", "8": "13 04 05 16 36 45 44 33 13 02 01 10 30 41 42 33", "9": "10 30 41 45 36 16 05 04 13 43",
":": "22 22|24 24", "-": "0333", "_": "0040", ".": "2020", ",": "2120", "º": "15 26 35 24 15", "/": "0046"
};
var wa = { "Á": "A", "Ã": "A", "Â": "A", "À": "A", "É": "E", "Ê": "E", "Í": "I", "Ó": "O", "Õ": "O", "Ô": "O", "Ú": "U", "Ç": "C" };
function xa(La) { return /[IÍ:.,1]/.test(La) ? 0.42 : (La === " " ? 0.5 : (/[MW]/.test(La) ? 0.92 : 0.84)); }
function ya(La, Ma) { var Na = 0, Oa; for (Oa = 0; Oa < String(La).length; Oa++) Na += xa(String(La).charAt(Oa)); return (Na - 0.18) * Ma; }
function za(La, Ma, Na, Oa, Pa) {
Oa = String(Oa).toUpperCase(); var Qa = ya(Oa, Na), Ra = Pa && Qa > Pa ? Pa / Qa : 1, Sa = La - Qa * Ra / 2, Ta = [], Ua, Va = Na * 0.17;
for (Ua = 0; Ua < Oa.length; Ua++) {
var Wa = Oa.charAt(Ua), Xa = va[wa[Wa] || Wa], Ya = xa(Wa), Za = Ya === 0.92 ? 0.74 : 0.66, _a = Sa + (Ya === 0.42 ? -0.21 * Na * Ra : 0);
if (Xa) Xa.split("|").forEach(function (ab) {
var bb = ab.indexOf(" ") < 0 && ab.length === 4 ? [ab.slice(0, 2), ab.slice(2)] : ab.split(" ");
Ta.push({ l: bb.map(function (cb) { return [_a + Number(cb.charAt(0)) / 4 * Na * Za * Ra, Ma + Number(cb.charAt(1)) / 6 * Na]; }), w: Wa === "º" ? Va * 0.5 : Va });
});
var $a = { "Á": 1, "É": 1, "Í": 1, "Ó": 1, "Ú": 1 }[Wa] ? [[0.3, 1.14], [0.42, 1.28]] : ({ "Ã": 1, "Õ": 1 }[Wa] ? [[0.12, 1.14], [0.26, 1.24], [0.4, 1.14], [0.54, 1.24]] : ({ "Â": 1, "Ê": 1, "Ô": 1 }[Wa] ? [[0.16, 1.14], [0.33, 1.28], [0.5, 1.14]] : (Wa === "À" ? [[0.24, 1.28], [0.36, 1.14]] : (Wa === "Ç" ? [[0.33, 0], [0.36, -0.16], [0.24, -0.2]] : null))));
if ($a) Ta.push({ l: $a.map(function (ab) { return [_a + ab[0] * Na * Ra, Ma + ab[1] * Na]; }), w: Va * 0.8 });
Sa += Ya * Na * Ra;
}
return Ta;
}
function Aa(La, Ma) {
if (La === "circ") return l(0.5, 0.5, 0.5, 0, 352.5, 47);
if (La === "tri") return [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];
return n(0, 0, Ma || 1, 1);
}
function Ba(La) {
var Ma = [], Na = La.w / 2, Oa, Pa = La.l;
for (Oa = 0; Oa + 1 < Pa.length; Oa++) {
var Qa = Pa[Oa], Ra = Pa[Oa + 1], Sa = Math.sqrt((Ra[0] - Qa[0]) * (Ra[0] - Qa[0]) + (Ra[1] - Qa[1]) * (Ra[1] - Qa[1])); if (Sa < 1e-9) continue;
var Ta = -(Ra[1] - Qa[1]) / Sa * Na, Ua = (Ra[0] - Qa[0]) / Sa * Na;
Ma.push([[Qa[0] + Ta, Qa[1] + Ua], [Ra[0] + Ta, Ra[1] + Ua], [Ra[0] - Ta, Ra[1] - Ua], [Qa[0] - Ta, Qa[1] - Ua]]);
}
Pa.forEach(function (Va) { Ma.push(l(Va[0], Va[1], Na, 0, 330, 11)); });
return Ma;
}
function Ca(La, Ma) {
function Na(Qa, Ra, Sa) { var Ta = [], Ua; for (Ua = 0; Ua < Qa.length; Ua++) { var Va = Qa[Ua], Wa = Qa[(Ua + 1) % Qa.length], Xa = Ra(Va), Ya = Ra(Wa); if (Xa) Ta.push(Va); if (Xa !== Ya) Ta.push(Sa(Va, Wa)); } return Ta; }
function Oa(Qa) { return function (Ra, Sa) { var Ta = (Qa - Ra[0]) / (Sa[0] - Ra[0]); return [Qa, Ra[1] + (Sa[1] - Ra[1]) * Ta]; }; }
var Pa = Na(La, function (Qa) { return Qa[0] >= 0; }, Oa(0)); return Pa.length ? Na(Pa, function (Qa) { return Qa[0] <= Ma; }, Oa(Ma)) : Pa;
}
function Da(La, Ma) {
var Na = ia[La]; if (!Na) return []; Ma = Ma || {};
var Oa = ra(Na), Pa = Aa(Na.forma, Na.prop), Qa = [], Ra = Na.prims, Sa;
if (Na.solo) { Qa.push({ cor: "amarelo", camada: 0, polys: [Pa] }, { cor: "vermelho", camada: 1, polys: [n(Na.borda, Na.borda, 1 - Na.borda, 1 - Na.borda)] }); return Qa; }
if (Na.tipo === "proibicao") { Qa.push({ cor: Oa[2], camada: 0, polys: [Pa] }, { cor: Oa[0], camada: 1, polys: [l(0.5, 0.5, 0.4, 0, 352.5, 47)] }); }
else if (Na.tipo === "alerta") { Qa.push({ cor: Oa[2], camada: 0, polys: [Pa] }, { cor: Oa[0], camada: 1, polys: [[[0.11, 0.063], [0.89, 0.063], [0.5, 0.739]]] }); }
else Qa.push({ cor: Oa[0], camada: 0, polys: [Pa] });
if (Ma.texto != null && Na.texto) Ra = Ra.map(function (Xa) { return Xa.t && Xa.t[3] === Na.texto ? { t: [Xa.t[0], Xa.t[1], Xa.t[2], Ma.texto, Xa.t[4]] } : Xa; });
if (Ma.linhas && Ma.linhas.length) { var Ta = Math.min(0.1, 0.8 / Ma.linhas.length / 1.7); Ra = Ma.linhas.map(function (Xa, Ya) { return k((Na.prop || 1) / 2, 0.92 - (Ya + 1) * Ta * 1.6, Ta, Xa); }); }
var Ua = [], Va = [], Wa = [];
Ra.forEach(function (Xa) {
var Ya = Xa.cor === "fundo" ? Va : (Va.length ? Wa : Ua);
if (Xa.p) Ya.push(Xa.recorta ? Ca(Xa.p, Na.prop) : Xa.p);
else if (Xa.cc) Ya.push(l(Xa.cc[0], Xa.cc[1], Xa.cc[2], 0, 345, 23));
else if (Xa.c) Ba({ l: l(Xa.c[0], Xa.c[1], Xa.c[2], 0, 360, 24), w: 0.04 }).forEach(function (Za) { Ya.push(Za); });
else if (Xa.l) Ba({ l: Xa.l, w: Xa.w || 0.04 }).forEach(function (Za) { Ya.push(Za); });
else if (Xa.t) za(Xa.t[0], Xa.t[1], Xa.t[2], Xa.t[3], Xa.t[4] || (Na.prop || 1) * 0.92).forEach(function (Za) { Ba(Za).forEach(function (_a) { Ya.push(_a); }); });
});
Ua = Ua.filter(function (Xa) { return Xa.length > 2; });
if (Ua.length) Qa.push({ cor: Oa[1], camada: 2, polys: Ua });
if (Va.length) Qa.push({ cor: Oa[0], camada: 3, polys: Va });
if (Wa.length) Qa.push({ cor: Oa[1], camada: 4, polys: Wa });
if (Na.tipo === "proibicao") { Sa = 0.42 * Math.SQRT1_2; Qa.push({ cor: Oa[2], camada: 5, polys: [Ba({ l: [[0.5 - Sa, 0.5 + Sa], [0.5 + Sa, 0.5 - Sa]], w: 0.09 })[0]] }); }
return Qa;
}
function Ea(La, Ma, Na) { return La.map(function (Oa) { return d(Oa[0] * Ma) + "," + d(Na - Oa[1] * Ma); }).join(" "); }
function Fa(La, Ma, Na) {
var Oa = ia[La]; if (!Oa) return ""; var Pa = Ma || 100, Qa = Oa.forma === "tri" ? Pa * Math.sqrt(3) / 2 : Pa, Ra = Pa * (Oa.forma === "ret" ? Oa.prop : 1);
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + d(Ra) + " " + d(Qa) + '" width="' + d(Ra) + '" height="' + d(Qa) + '"><title>' + e(La + " " + Oa.significado) + "</title>" + Da(La, Na).map(function (Sa) {
return Sa.polys.map(function (Ta) { return '<polygon points="' + Ea(Ta, Pa, Qa) + '" fill="' + O[Sa.cor] + '"/>'; }).join("");
}).join("") + "</svg>";
}
function Ga(La, Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = L[La]; if (!Sa) return ""; Ra = Ra || {}; Pa = Pa || "#c00000"; Qa = Qa || 0.18;
function Ta(Xa) { return Xa.map(function (Ya) { return d(Ma + Ya[0] * Oa) + "," + d(Na + (1 - Ya[1]) * Oa); }).join(" "); }
var Ua = ' fill="none" stroke="' + Pa + '" stroke-width="' + d(Qa) + '" stroke-linejoin="round" stroke-linecap="round"/>', Va = ' fill="' + Pa + '" stroke="none"/>';
var Wa = Ra.fundo === false ? "" : Sa.prims.filter(function (Xa) { return Xa.v || Xa.c; }).slice(0, 1).map(function (Xa) { return Xa.v ? '<polygon points="' + Ta(Xa.v) + '" fill="#fff" stroke="none"/>' : '<circle cx="' + d(Ma + Xa.c[0] * Oa) + '" cy="' + d(Na + (1 - Xa.c[1]) * Oa) + '" r="' + d(Xa.c[2] * Oa) + '" fill="#fff" stroke="none"/>'; }).join("");
Sa.prims.forEach(function (Xa) {
if (Xa.l) Wa += '<polyline points="' + Ta(Xa.l) + '"' + Ua; else if (Xa.v) Wa += '<polygon points="' + Ta(Xa.v) + '"' + Ua; else if (Xa.p) Wa += '<polygon points="' + Ta(Xa.p) + '"' + Va;
else if (Xa.c || Xa.cc) { var Ya = Xa.c || Xa.cc; Wa += '<circle cx="' + d(Ma + Ya[0] * Oa) + '" cy="' + d(Na + (1 - Ya[1]) * Oa) + '" r="' + d(Ya[2] * Oa) + '"' + (Xa.c ? Ua : Va); }
else if (Xa.t) Wa += '<text x="' + d(Ma + Xa.t[0] * Oa) + '" y="' + d(Na + (1 - Xa.t[1]) * Oa) + '" font-size="' + d(Xa.t[2] * Oa / 0.72) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + Pa + '">' + e(Xa.t[3]) + "</text>";
});
return Wa;
}
function Ha(La, Ma, Na) { Ma = Ma || 40; return L[La] ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + d(-Ma * 0.05) + " " + d(-Ma * 0.05) + " " + d(Ma * 1.1) + " " + d(Ma * 1.1) + '" width="' + d(Ma) + '" height="' + d(Ma) + '"><title>' + e(L[La].nome) + "</title>" + Ga(La, 0, 0, Ma, Na, Ma * 0.03) + "</svg>" : ""; }
var Ia = [[/co2|carb/, "co2"], [/abc/, "abc"], [/p[oó].*\bbc|\bpqs|bc\b/, "bc"], [/espuma/, "espuma"], [/[aá]gua/, "agua"], [/classe k|\bk\b/, "k"], [/p[oó] d|\bd\b/, "d"], [/halon/, "halon"]];
function Ja(La, Ma) {
Ma = Ma || {}; La = String(La || "");
if (Ma.Simbolo_IT03 && L[Ma.Simbolo_IT03]) return { id: Ma.Simbolo_IT03 };
if (/extintor/i.test(La)) { var Na = String(Ma.Agente || "").toLowerCase(), Oa; for (Oa = 0; Oa < Ia.length; Oa++) if (Ia[Oa][0].test(Na)) return { id: (Ma.Sobre_rodas ? "rod-" : "ext-") + Ia[Oa][1] }; return { id: "ext-abc", presumido: true }; }
if (/^inc-placa/.test(La)) { var Pa = ia[String(Ma.Codigo_simbolo || "").toUpperCase()], Qa = Pa ? Pa.forma : "ret"; return { id: { circ: "sin-circular", tri: "sin-triangular", quad: "sin-quadrada", ret: "sin-retangular" }[Qa], codigo: String(Ma.Codigo_simbolo || ""), larg: Number(Ma.Largura) || 0, alt: Number(Ma.Altura) || 0, forma: Qa }; }
if (La === "inc-luminaria" || /ilumina.*emerg|bloco.*emerg/i.test(La)) return { id: "ilum" };
if (/hidrante-abrigo/.test(La)) return { id: "hid-simples" };
if (/sprinkler/.test(La)) return { id: "spk" };
if (/porta-corta-fogo/.test(La)) { var Ra = Number(String(Ma.Classe_fogo || Ma.Tempo_fogo || "").replace(/\D/g, "")) || 0; return { id: Ra >= 120 ? "pcf-120" : (Ra >= 90 ? "pcf-90" : "pcf-60"), presumido: !Ra }; }
return null;
}
var Ka = {
VERSAO: 1, COR: O, FORMA: P, TAB1: ta, DIST: sa,
simbolos: function () { return M.slice(); }, simbolo: function (La) { return L[La] || null; }, grupos: function () { var La = []; M.forEach(function (Ma) { if (La.indexOf(L[Ma].grupo) < 0) La.push(L[Ma].grupo); }); return La; },
placas: function () { return ja.slice(); }, placa: function (La) { return ia[La] || null; }, coresPlaca: function (La) { return ia[La] ? ra(ia[La]) : null; },
dimPlaca: ua, partes: Da, svgPlaca: Fa, svg: Ha, corpo: Ga, deFamilia: Ja, tracosTexto: za, contorno: Aa, pontos: Ba
};
a.IncSimbolos = Ka;
if (typeof module !== "undefined" && module.exports) module.exports = Ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
