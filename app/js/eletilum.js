/*RA:db0fa2241de4e63e073d3253c02285bb:17ca8108e8bf74c80c5f9bd858d4d72b*/
(function (a) {
"use strict";
function b(Ga, Ha) { if (a[Ga]) return a[Ga]; if (typeof require === "function") { try { return require(Ha); } catch (Ia) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimEdit", "./bimedit.js"); }
function e() { return b("FamiliasRA", "./familiasra.js"); }
function f() { return b("SimboloPorta", "./simboloporta.js"); }
function g() { return b("EletIlumDados", "./eletilumdados.js"); }
function h() { return b("EleTabelas", "./eletabelas.js"); }
function i() { return b("EleCircuitos", "./elecircuitos.js"); }
function j() { return b("EleTracado", "./eletracado.js"); }
function k() { return b("EleRegras", "./eleregras.js"); }
function l(Ga) { return Array.isArray(Ga) ? Ga : []; }
function m(Ga, Ha) { if (Ga === null || Ga === undefined || Ga === "") return Ha; var Ia = Number(Ga); return isFinite(Ia) ? Ia : Ha; }
function n(Ga) { return Ga == null ? "" : String(Ga); }
function o(Ga) { return Ga == null ? Ga : JSON.parse(JSON.stringify(Ga)); }
function p(Ga) { return Math.round(Ga * 10000) / 10000; }
function q(Ga) { return (Math.round(Ga * 100) / 100).toFixed(2).replace(".", ","); }
function r(Ga) { return n(Ga).normalize ? n(Ga).normalize("NFD").replace(/[̀-ͯ]/g, "") : n(Ga); }
function s(Ga) { return r(Ga).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "geral"; }
var t = 1e-6;
var u = {
placa: 0.075,
fundoCaixa: 0.03,
lajeTubo: 0.015,
forroTubo: 0.02,
paredeFolga: 0.10,
tetoFolga: 0.10,
pisoTubo: 0.03,
esperaFora: 0.30,
afastCama: 0.20,
cantoMin: 0.02,
mesmoPonto: 0.10,
peDireito: 2.80,
tolColisao: 0.005
};
function v(Ga, Ha) { return Ga && Ga.geo && isFinite(Number(Ga.geo[Ha])) ? Number(Ga.geo[Ha]) : u[Ha]; }
function w(Ga) { var Ha = g(); return Ha && Ha.valores ? Ha.valores[Ga] : null; }
function x(Ga, Ha) { var Ia = Ga.x - Ha.x, Ja = Ga.z - Ha.z; return Math.sqrt(Ia * Ia + Ja * Ja); }
function y(Ga, Ha) { var Ia = false; for (var Ja = 0, Ka = Ha.length - 1; Ja < Ha.length; Ka = Ja++) { var La = Ha[Ja], Ma = Ha[Ka]; if (((La.z > Ga.z) !== (Ma.z > Ga.z)) && (Ga.x < (Ma.x - La.x) * (Ga.z - La.z) / (Ma.z - La.z) + La.x)) Ia = !Ia; } return Ia; }
function z(Ga) { var Ha = 0; for (var Ia = 0, Ja = Ga.length - 1; Ia < Ga.length; Ja = Ia++) Ha += (Ga[Ja].x + Ga[Ia].x) * (Ga[Ja].z - Ga[Ia].z); return Math.abs(Ha) / 2; }
function A(Ga) { var Ha = 0, Ia = 0; Ga.forEach(function (Ja) { Ha += Ja.x; Ia += Ja.z; }); return { x: Ha / Ga.length, z: Ia / Ga.length }; }
function B(Ga, Ha, Ia) { return { x: Ga.x + Ha.x * Ia, z: Ga.z + Ha.z * Ia }; }
function C(Ga, Ha, Ia) { var Ja = Ia.x - Ha.x, Ka = Ia.z - Ha.z, La = Ja * Ja + Ka * Ka, Ma = La > 0 ? ((Ga.x - Ha.x) * Ja + (Ga.z - Ha.z) * Ka) / La : 0; var Na = Math.max(0, Math.min(1, Ma)), Oa = { x: Ha.x + Ja * Na, z: Ha.z + Ka * Na }; return { t: Ma, tc: Na, q: Oa, d: x(Ga, Oa), s: Na * Math.sqrt(La) }; }
function D(Ga) { var Ha = e(); try { return Ha && Ha.obter ? Ha.obter(Ga, true) : null; } catch (Ia) { return null; } }
function E(Ga, Ha) { try { return typeof Ga === "function" ? Ga(Ha.famId, Ha.tipoId, Ha.inst || {}) : null; } catch (Ia) { return null; } }
function F(Ga, Ha) {
var Ia = D(Ga.famId), Ja = Ia && Ia.categoria ? n(Ia.categoria) : "", Ka = n(Ga.famId).toLowerCase();
if (Ha && Ha.mep && Ha.mep.peca) return "mep:" + Ha.mep.peca;
if (Ja) return Ja;
if (/porta|portao/.test(Ka)) return "porta";
if (/janela|vidro-fixo|basculante/.test(Ka)) return "janela";
return "generico";
}
function G(Ga) { return l(Ga && Ga.ambientes).filter(function (Ha) { return Ha && Ha.calc && l(Ha.calc.contorno).length >= 3; }); }
function H(Ga, Ha, Ia) {
return G(Ga).filter(function (Ja) { var Ka = m(Ja.calc.base, 0); return (Ia == null || (Ia >= Ka - 0.5 && Ia <= Ka + m(Ja.calc.altura, 3) + 0.5)) && y(Ha, Ja.calc.contorno); })[0] || null;
}
function I(Ga) { return !!(Ga && Ga.faseDemolida && Ga.faseDemolida !== "Nenhum"); }
function J(Ga) {
return l(Ga && Ga.caixas).filter(function (Ha) { return Ha && Ha.tipo === "parede" && !I(Ha); }).map(function (Ha) {
var Ia = Math.cos(m(Ha.rotY, 0)), Ja = Math.sin(m(Ha.rotY, 0)), Ka = m(Ha.comprimento, 0) / 2, La = m(Ha.altura, 0);
return { id: Ha.id, p1: { x: Ha.cx - Ka * Ia, z: Ha.cz + Ka * Ja }, p2: { x: Ha.cx + Ka * Ia, z: Ha.cz - Ka * Ja }, esp: m(Ha.espessura, 0), base: Ha.cy - La / 2, topo: Ha.cy + La / 2 };
});
}
var K = { est: null, chave: "", T: null };
function L(Ga) {
var Ha = j(); if (!Ha || !Ha.tetos || !Ga) return null;
var Ia = l(Ga.forros).length + "|" + l(Ga.caixas).length + "|" + l(Ga.telhados).length;
if (K.est !== Ga || K.chave !== Ia) { K.est = Ga; K.chave = Ia; K.T = Ha.tetos(Ga); }
return K.T;
}
function M(Ga) { return Ga.tipo !== "forro"; }
function N(Ga, Ha, Ia, Ja) {
var Ka = A(Ha.calc.contorno), La = null, Ma = L(Ga), Na = Ma ? Ma.em(Ka.x, Ka.z, Ia, M) : null;
if (Ma && !Na) { var Oa = Ma.dominante({ id: Ha.id, pts: Ha.calc.contorno }, Ia), Pa = Oa && Oa.tipo !== "forro" && Ma.estende ? Ma.estende(Oa, Ka.x, Ka.z) : null; if (Pa) Na = { y: Pa.y(Ka.x, Ka.z), tipo: Pa.tipo, id: Pa.id }; }
if (Na && Na.tipo === "ambiente" && Na.y > Ia + 1.0) return { y: p(Na.y), origem: "pé-direito do cômodo (teto assumido no topo das paredes: sem laje nem forro no modelo)" };
if (Na && Na.y > Ia + 1.0) return Na.tipo === "telhado" ? { y: p(Na.y), origem: "face de baixo do telhado " + Na.id.split("#")[0], telhado: Na.id } : { y: p(Na.y), origem: "fundo da laje " + Na.id, laje: Na.id };
l(Ga && Ga.caixas).forEach(function (Ra) {
if (!Ra || Ra.tipo !== "laje") return;
var Sa = m(Ra.cy, 0) - m(Ra.altura, 0) / 2, Ta = l(Ra.contorno);
if (Ta.length < 3) {
var Ua = Math.cos(m(Ra.rotY, 0)), Va = Math.sin(m(Ra.rotY, 0)), Wa = m(Ra.comprimento, 0) / 2, Xa = m(Ra.espessura, 0) / 2;
Ta = [[-Wa, -Xa], [Wa, -Xa], [Wa, Xa], [-Wa, Xa]].map(function (Ya) { return { x: Ra.cx + Ya[0] * Ua + Ya[1] * Va, z: Ra.cz - Ya[0] * Va + Ya[1] * Ua }; });
}
if (y(Ka, Ta) && Sa > Ia + 1.0 && (!La || Sa < La.y)) La = { y: p(Sa), origem: "fundo da laje " + Ra.id, laje: Ra.id };
});
if (La) return La;
var Qa = m(Ha.calc.topo, NaN);
if (Qa > Ia + 1.0) return { y: p(Qa), origem: "altura do ambiente (sem laje no modelo)" };
return { y: p(Ia + v(Ja, "peDireito")), origem: "pé-direito assumido de " + q(v(Ja, "peDireito")) + " m (sem laje nem altura no ambiente — informe o do projeto)", assumido: true };
}
function O(Ga, Ha) {
var Ia = l(Ga && Ga.forros).filter(function (Ma) { return Ma && Ma.ok !== false && Ma.ambienteId === Ha.id && isFinite(Number(Ma.cota)); })[0];
if (!Ia) {
var Ja = L(Ga), Ka = A(Ha.calc.contorno), La = Ja ? Ja.em(Ka.x, Ka.z, m(Ha.calc.base, 0)) : null;
if (La && La.tipo === "forro") Ia = l(Ga.forros).filter(function (Ma) { return Ma && String(Ma.id) === La.id; })[0] || null;
}
return Ia ? { id: Ia.id, cota: p(Number(Ia.cota)), esp: m(Ia.espessura, 0.0125) } : null;
}
function P(Ga, Ha) {
var Ia = Ga.calc.contorno, Ja = [];
for (var Ka = 0; Ka < Ia.length; Ka++) {
var La = { x: Ia[Ka].x, z: Ia[Ka].z }, Ma = { x: Ia[(Ka + 1) % Ia.length].x, z: Ia[(Ka + 1) % Ia.length].z }, Na = x(La, Ma);
if (Na < 0.05) continue;
var Oa = { x: (Ma.x - La.x) / Na, z: (Ma.z - La.z) / Na }, Pa = { x: -Oa.z, z: Oa.x }, Qa = { x: (La.x + Ma.x) / 2, z: (La.z + Ma.z) / 2 };
if (!y(B(Qa, Pa, 0.05), Ia)) Pa = { x: Oa.z, z: -Oa.x };
var Ra = null;
Ha.forEach(function (Sa) {
if (Ra) return;
var Ta = C(B(Qa, Pa, -Sa.esp / 2), Sa.p1, Sa.p2), Ua = x(Sa.p1, Sa.p2);
if (!(Ua > 0)) return;
var Va = { x: (Sa.p2.x - Sa.p1.x) / Ua, z: (Sa.p2.z - Sa.p1.z) / Ua };
if (Ta.d <= 0.03 && Math.abs(Va.x * Oa.z - Va.z * Oa.x) < 0.05 && Ta.t > -0.01 && Ta.t < 1.01) Ra = Sa;
});
Ja.push({ i: Ka, a: La, b: Ma, L: Na, u: Oa, n: Pa, parede: Ra });
}
return Ja;
}
function Q(Ga, Ha, Ia) {
var Ja = Ia.calc.contorno, Ka = {}, La = [];
l(Ga && Ga.caixas).forEach(function (Ma) { if (Ma && Ma.id != null) Ka[Ma.id] = Ma; });
l(Ga && Ga.familias).forEach(function (Ma) {
if (!Ma || !Ma.host || Ma.x == null || I(Ma)) return;
var Na = E(Ha, Ma), Oa = F(Ma, Na);
if (Oa !== "porta" && Oa !== "janela") return;
var Pa = Ka[Ma.host.id], Qa = m(Pa && Pa.espessura, m(Ma.inst && Ma.inst.Espessura_parede, 0.15));
var Ra = m(Ma.rotY, m(Pa && Pa.rotY, 0)), Sa = { x: Math.cos(Ra), z: -Math.sin(Ra) }, Ta = { x: Math.sin(Ra), z: Math.cos(Ra) }, Ua = { x: m(Ma.x, 0), z: m(Ma.z, 0) };
var Va = y(B(Ua, Ta, Qa / 2 + 0.15), Ja) ? 1 : (y(B(Ua, Ta, -Qa / 2 - 0.15), Ja) ? -1 : 0);
if (!Va) return;
var Wa = { x: Ta.x * Va, z: Ta.z * Va }, Xa = (Na && Na.valores) || {};
var Ya = Na && Na.abertura && Na.abertura.largura > 0 ? Na.abertura.largura : m(Xa.Largura, Oa === "porta" ? 0.8 : 1.2);
var Za = null; try { Za = f() && f().daFamilia ? f().daFamilia(D(Ma.famId) || { id: Ma.famId }, Na, Ma.inst || {}) : null; } catch (bb) { Za = null; }
var _a = Za ? Za.dobradica : ((Ma.inst && (Ma.inst.Mao_direita === true || Ma.inst.Mao_direita === "true")) ? "fim" : "ini");
var $a = Za ? Za.abre : ((Ma.inst && (Ma.inst.Abre_para_fora === true || Ma.inst.Abre_para_fora === "true")) ? 1 : -1);
var ab = H(Ga, B(Ua, Wa, -(Qa / 2 + 0.3)), m(Ma.y, 0) + 1);
La.push({ id: String(Ma.id), tipo: Oa, famId: Ma.famId, D: Ua, ux: Sa, nR: Wa, esp: Qa, W: Ya, batente: m(Xa.Batente, m(Xa.Marco, 0.05)), peitoril: m(Na && Na.abertura && Na.abertura.peitoril, 0),
topo: m(Ma.y, 0) + m(Na && Na.abertura && Na.abertura.peitoril, 0) + m(Na && Na.abertura && Na.abertura.altura, Oa === "porta" ? 2.1 : 1.0),
dob: _a, abre: $a, abreParaDentro: $a === Va, correr: !!(Za && Za.tipo === "correr") || /correr/.test(n(Ma.famId)), outro: ab ? { id: ab.id, nome: n(ab.nome) } : null, parede: Ma.host.id });
});
return La;
}
function R(Ga, Ha, Ia) {
return Ia.filter(function (Ja) { return !Ja.parede && Ja.L >= 0.6; }).map(function (Ja) {
var Ka = { x: (Ja.a.x + Ja.b.x) / 2, z: (Ja.a.z + Ja.b.z) / 2 }, La = H(Ga, B(Ka, Ja.n, -0.3), m(Ha.calc.base, 0) + 1);
return { id: "passagem-" + Ja.i, tipo: "porta", passagem: true, D: Ka, ux: Ja.u, nR: Ja.n, esp: 0, W: Ja.L, batente: 0, peitoril: 0, topo: m(Ha.calc.base, 0) + 2.1,
dob: "ini", abre: -1, abreParaDentro: false, correr: true, outro: La && La.id !== Ha.id ? { id: La.id, nome: n(La.nome) } : null, parede: null };
});
}
var S = { circ: /circula|corredor|hall|escada|passagem/, social: /estar|sala|living|jantar|varanda|gourmet|copa/, quarto: /quarto|suite|dormit/,
apoio: /banh|wc|lavabo|closet|despensa|deposito|lavanderia|servico/, cozinha: /cozinha/ };
function T(Ga) { var Ha = r(Ga).toLowerCase(); for (var Ia in S) if (S[Ia].test(Ha)) return Ia; return "outro"; }
function U(Ga, Ha) {
var Ia = Ga.outro ? T(Ga.outro.nome) : "fora", Ja = 0;
if (Ia === "circ") Ja = 4; else if (Ia === "social") Ja = 3; else if (Ia === "fora") Ja = (Ha === "social" || Ha === "cozinha" || Ha === "circ") ? 3 : 1;
else if (Ia === "quarto") Ja = (Ha === "apoio") ? 3 : 2; else if (Ia === "cozinha") Ja = 2; else if (Ia === "apoio") Ja = 1; else Ja = 2;
if (Ga.correr && !Ga.passagem && Ia === "fora") Ja -= 0.5;
if (Ga.passagem) Ja += (Ia === "fora" ? -2 : 0.5);
return Ja;
}
function V(Ga, Ha) {
var Ia = T(Ha.nome);
return Ga.slice().sort(function (Ja, Ka) { return (U(Ka, Ia) - U(Ja, Ia)) || (Ka.W - Ja.W) || (Ja.id < Ka.id ? -1 : 1); });
}
function W(Ga, Ha) { return V(Ga, Ha)[0] || null; }
function X(Ga, Ha, Ia) {
var Ja = null;
Ga.arestas.forEach(function (Pa) { var Qa = C(Ha, Pa.a, Pa.b); if (!Ja || Qa.d < Ja.pr.d) Ja = { e: Pa, pr: Qa }; });
if (!Ja) return { ok: false, motivo: "o ambiente não tem paredes" };
var Ka = Ja.e, La = Ja.pr.s, Ma = v(Ia, "placa") / 2 + v(Ia, "cantoMin");
if (Ja.pr.d > 0.08) return { ok: false, motivo: "o ponto não está numa parede do ambiente" };
if (!Ka.parede) return { ok: false, motivo: "não há parede neste lado do ambiente" };
if (La < Ma || La > Ka.L - Ma) return { ok: false, motivo: "não cabe: fica no canto da parede" };
var Na = Ja.pr.q, Oa = Ga.vaos.filter(function (Pa) { var Qa = (Na.x - Pa.D.x) * Pa.ux.x + (Na.z - Pa.D.z) * Pa.ux.z, Ra = Math.abs((Na.x - Pa.D.x) * Pa.nR.x + (Na.z - Pa.D.z) * Pa.nR.z); return Ra < Pa.esp + 0.05 && Math.abs(Qa) < Pa.W / 2 + Pa.batente + v(Ia, "placa") / 2; })[0];
if (Oa) return { ok: false, motivo: "cai no vão " + (Oa.tipo === "porta" ? "da porta " : "da janela ") + Oa.id };
return { ok: true, x: p(Na.x), z: p(Na.z), n: Ka.n, aresta: Ka.i, parede: Ka.parede.id };
}
function Y(Ga, Ha, Ia) {
var Ja = l(Ga && Ga.instalacoes && Ga.instalacoes.pecas), Ka = m(Ha.x, 0), La = m(Ha.z, 0), Ma = String(Ha.id) + "-cx";
var Na = (Ia && Ia.valores) || {}, Oa = m(Ha.y, 0) + m(Ha.inst && Ha.inst.Altura_montagem, m(Na.Altura_montagem, NaN));
var Pa = Ja.filter(function (Qa) { return Qa && String(Qa.id) === Ma; });
if (!Pa.length && isFinite(Oa)) Pa = Ja.filter(function (Qa) {
if (!Qa || !/caixa_4x2/.test(n(Qa.peca)) || (/-cx$/.test(String(Qa.id)) && String(Qa.id) !== Ma)) return false;
var Ra = m(Qa.y, m(Qa.alturaPiso, NaN));
return Math.abs(m(Qa.x, 0) - Ka) <= 0.06 && Math.abs(m(Qa.z, 0) - La) <= 0.06 && isFinite(Ra) && Math.abs(Ra - Oa) <= 0.10;
}).slice(0, 1);
return Pa;
}
function Z(Ga, Ha, Ia, Ja) {
var Ka = Ha.dob === "fim" ? -1 : 1, La = Ka * Ia, Ma = m((w("distBatente") || {}).valor, 0.10);
var Na = Ha.W / 2 + Ha.batente + Ma + v(Ja, "placa") / 2;
var Oa = B(B(Ha.D, Ha.ux, La * Na), Ha.nR, Ha.esp / 2), Pa = X(Ga, Oa, Ja);
if (Pa.ok) return Pa;
var Qa = B(B(Ha.D, Ha.ux, La * (Ha.W / 2 + Ha.batente)), Ha.nR, Ha.esp / 2), Ra = null;
Ga.arestas.forEach(function (Va) { [Va.a, Va.b].forEach(function (Wa) { var Xa = (Wa.x - Qa.x) * Ha.ux.x * La + (Wa.z - Qa.z) * Ha.ux.z * La; if (Xa > -0.02 && Xa < Ma + v(Ja, "placa") + 0.05 && Math.abs((Wa.x - Qa.x) * Ha.nR.x + (Wa.z - Qa.z) * Ha.nR.z) < 0.05 && (!Ra || Xa < Ra.d)) Ra = { q: Wa, d: Xa }; }); });
if (!Ra) return Pa;
var Sa = Ga.arestas.filter(function (Va) { var Wa = x(Va.a, Ra.q) < 1e-3, Xa = x(Va.b, Ra.q) < 1e-3; return (Wa || Xa) && Math.abs(Va.u.x * Ha.ux.x + Va.u.z * Ha.ux.z) < 0.5; })[0];
if (!Sa) return Pa;
var Ta = x(Sa.a, Ra.q) < 1e-3 ? Sa.u : { x: -Sa.u.x, z: -Sa.u.z }, Ua = X(Ga, B(Ra.q, Ta, Ma + v(Ja, "placa") / 2 + v(Ja, "cantoMin")), Ja);
if (Ua.ok) { Ua.virouCanto = true; return Ua; }
return Pa;
}
function _(Ga, Ha, Ia, Ja) {
var Ka = Z(Ga, Ha, 1, Ia);
if (Ka.ok) { Ka.ladoMacaneta = true; return Ka; }
var La = Z(Ga, Ha, -1, Ia);
if (La.ok) {
La.ladoMacaneta = false;
Ja.avisos.push("porta " + Ha.id + ": do lado da maçaneta " + Ka.motivo + "; o interruptor foi para o lado da dobradiça" + (Ha.abreParaDentro && !Ha.correr ? " — fica ATRÁS da folha aberta, confira" : ""));
return La;
}
Ja.pendencias.push({ chave: "interruptor.porta", motivo: "porta " + Ha.id + ": nenhum dos dois lados recebe o interruptor (" + Ka.motivo + "; " + La.motivo + ") — clique o ponto", ids: [Ha.id] });
return null;
}
function $(Ga, Ha, Ia) {
return l(Ga && Ga.familias).filter(function (Ja) { return Ja && !Ja.host && /cama/.test(r(Ja.famId + " " + (Ja.comentarios || "")).toLowerCase()) && !/sofa/.test(n(Ja.famId)) && y({ x: m(Ja.x, 0), z: m(Ja.z, 0) }, Ia.calc.contorno); })
.map(function (Ja) { var Ka = E(Ha, Ja); return { f: Ja, cx: Ka && Ka.caixa ? Ka.caixa : { x0: -0.7, x1: 0.7, z0: 0, z1: 2 } }; });
}
function aa(Ga, Ha, Ia, Ja, Ka) {
var La = Ha.f, Ma = m(La.rotY, 0), Na = { x: Math.cos(Ma), z: -Math.sin(Ma) }, Oa = { x: Math.sin(Ma), z: Math.cos(Ma) }, Pa = { x: m(La.x, 0), z: m(La.z, 0) };
var Qa = (Ha.cx.x0 + Ha.cx.x1) / 2, Ra = (Ha.cx.x1 - Ha.cx.x0) / 2;
var Sa = [Ha.cx.z0, Ha.cx.z1].map(function (Va) { var Wa = B(B(Pa, Na, Qa), Oa, Va), Xa = Infinity; Ga.arestas.forEach(function (Ya) { if (Ya.parede) Xa = Math.min(Xa, C(Wa, Ya.a, Ya.b).d); }); return { P: Wa, d: Xa }; });
var Ta = Sa[0].d <= Sa[1].d ? Sa[0] : Sa[1];
var Ua = [1, -1].map(function (Va) { var Wa = B(Ta.P, Na, Va * (Ra + v(Ja, "afastCama") + v(Ja, "placa") / 2)); return X(Ga, Wa, Ja); }).filter(function (Va) { return Va.ok; });
if (!Ua.length) { Ka.pendencias.push({ chave: "interruptor.cabeceira", motivo: "cama " + La.id + ": a cabeceira não encosta numa parede livre dos dois lados — clique o ponto", ids: [La.id] }); return []; }
if (Ia < 2) { Ua.sort(function (Va, Wa) { return x(Wa, Ga.c) - x(Va, Ga.c); }); return [Ua[Ua.length - 1]]; }
return Ua;
}
var ba = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5 };
function ca(Ga) {
var Ha = " " + r(Ga).toLowerCase().replace(/[.,;:!?]/g, " ").replace(/\s+/g, " ") + " ", Ia = { pontos: [], entendido: [], avisos: [] };
var Ja = /(cada|todas as|nas duas|nas tres|em todas as) portas?|portas? (de|da) cada|um (proximo|perto|junto) (a|de|da) cada|(proximo|perto|junto) (a|de|da)s? (duas|tres|todas)/.test(Ha) || (/cada/.test(Ha) && /porta/.test(Ha));
if (Ja) { Ia.pontos.push({ tipo: "todas_portas" }); Ia.entendido.push("um interruptor em cada porta"); }
var Ka = /janela/.test(Ha), La = /cabeceira|cama/.test(Ha), Ma = /\b(so|somente|apenas)\b/.test(Ha);
var Na = /entrada|porta principal|na porta\b|da porta\b|perto da porta|junto da porta/.test(Ha) && !Ja;
if (Na || (!Ja && !(Ma && (Ka || La)))) {
if (Na || Ka || La) { Ia.pontos.unshift({ tipo: "entrada" }); Ia.entendido.unshift("um na porta de entrada"); }
}
if (Ka) { Ia.pontos.push({ tipo: "janela" }); Ia.entendido.push("um perto da janela"); }
if (La) { var Oa = /dois lados|ambos os lados|cada lado|duas? (lados|cabeceiras)|lados da cama/.test(Ha); Ia.pontos.push({ tipo: "cabeceira", lados: Oa ? 2 : 1 }); Ia.entendido.push(Oa ? "um de cada lado da cabeceira" : "um na cabeceira da cama"); }
var Pa = /\b(\d+|um|uma|dois|duas|tres|quatro|cinco) (pontos|interruptores|lugares)\b/.exec(Ha);
if (Pa) Ia.quantos = ba[Pa[1]] || m(Pa[1], null);
if (!Ia.pontos.length) { Ia.pontos.push({ tipo: "entrada" }); Ia.avisos.push("não reconheci a regra em \"" + n(Ga).slice(0, 80) + "\": usei o padrão (um interruptor na porta de entrada)"); Ia.entendido.push("padrão: um na porta de entrada"); }
return Ia;
}
function da(Ga) { return Ga.passagem ? "passagem" + (Ga.outro ? " para " + Ga.outro.nome : "") : (Ga.tipo === "porta" ? "porta " : "janela ") + Ga.id; }
function ea(Ga) { return { entrada: "porta de entrada", todas_portas: "cada porta", porta: "porta", janela: "janela", cabeceira: "cabeceira da cama", ponto: "ponto clicado" }[Ga.tipo] || Ga.tipo; }
function fa(Ga, Ha, Ia, Ja) {
var Ka = [];
function La(Qa, Ra, Sa) { if (!Qa || !Qa.ok) return; if (Ka.some(function (Ta) { return x(Ta, Qa) < v(Ia, "mesmoPonto"); })) return; Qa.rotulo = Ra; Qa.ref = Sa || null; Ka.push(Qa); }
var Ma = Ga.vaos.filter(function (Qa) { return Qa.tipo === "porta"; }), Na = Ga.vaos.filter(function (Qa) { return Qa.tipo === "janela"; });
l(Ha).forEach(function (Qa) {
if (Qa.tipo === "entrada") {
if (!Ga.entrada) { Ja.pendencias.push({ chave: "interruptor.entrada", motivo: "o ambiente " + Ga.nome + " não tem porta no modelo: clique o ponto do interruptor", ids: [] }); return; }
var Ra = Ga.entradas, Sa = null, Ta = { avisos: [], pendencias: [] };
for (var Ua = 0; Ua < Ra.length && !Sa; Ua++) { var Va = _(Ga, Ra[Ua], Ia, Ua ? Ta : Ja); if (Va) Sa = { p: Va, v: Ra[Ua] }; }
if (Sa) { if (Sa.v !== Ga.entrada) { Ja.avisos.push("a porta de entrada " + Ga.entrada.id + " não recebe o interruptor: ficou na " + da(Sa.v)); Ja.pendencias = Ja.pendencias.filter(function (bb) { return bb.chave !== "interruptor.porta"; }); } La(Sa.p, Sa.v === Ga.entrada ? "porta de entrada (" + da(Sa.v) + ")" : da(Sa.v), Sa.v.id); }
}
else if (Qa.tipo === "todas_portas") { if (!Ma.length) Ja.pendencias.push({ chave: "interruptor.portas", motivo: "o ambiente " + Ga.nome + " não tem porta no modelo", ids: [] }); Ma.slice().sort(function (bb, cb) { return bb === Ga.entrada ? -1 : (cb === Ga.entrada ? 1 : 0); }).forEach(function (bb) { La(_(Ga, bb, Ia, Ja), da(bb) + (bb.passagem ? "" : (bb.outro ? " (para " + bb.outro.nome + ")" : " (para fora)")), bb.id); }); }
else if (Qa.tipo === "porta") { var Wa = Ma.filter(function (bb) { return bb.id === n(Qa.ref); })[0]; if (Wa) La(_(Ga, Wa, Ia, Ja), "porta " + Wa.id, Wa.id); }
else if (Qa.tipo === "janela") {
if (!Na.length) { Ja.avisos.push("o ambiente " + Ga.nome + " não tem janela: o ponto da janela ficou de fora"); return; }
var Xa = Na.slice().sort(function (bb, cb) { return cb.W - bb.W; })[0], Ya = Ka[0] || Ga.c;
var Za = [Z(Ga, Xa, 1, Ia), Z(Ga, Xa, -1, Ia)].filter(function (bb) { return bb.ok; }).sort(function (bb, cb) { return x(bb, Ya) - x(cb, Ya); });
if (Za.length) La(Za[0], "janela " + Xa.id, Xa.id); else Ja.pendencias.push({ chave: "interruptor.janela", motivo: "janela " + Xa.id + ": não há parede livre ao lado dela para o interruptor", ids: [Xa.id] });
} else if (Qa.tipo === "cabeceira") {
var _a = $(Ga.estado, Ga.aval, Ga.amb);
if (!_a.length) { Ja.avisos.push("o ambiente " + Ga.nome + " não tem cama no modelo: o ponto da cabeceira ficou de fora"); return; }
aa(Ga, _a[0], m(Qa.lados, 1), Ia, Ja).forEach(function (bb, cb) { La(bb, "cabeceira da cama" + (m(Qa.lados, 1) > 1 ? (cb ? " (lado 2)" : " (lado 1)") : ""), _a[0].f.id); });
} else if (Qa.tipo === "ponto") {
var $a = X(Ga, { x: m(Qa.x, 0), z: m(Qa.z, 0) }, Ia);
if ($a.ok) La($a, "ponto clicado"); else Ja.pendencias.push({ chave: "interruptor.ponto", motivo: "ponto clicado (" + q(m(Qa.x, 0)) + "; " + q(m(Qa.z, 0)) + "): " + $a.motivo, ids: [] });
} else if (Qa.tipo === "existentes") {
var ab = l(Ga.existentes).slice();
if (Ga.entrada) ab.sort(function (bb, cb) { return x(bb, Ga.entrada.D) - x(cb, Ga.entrada.D); });
ab.forEach(function (bb) { La({ ok: true, x: bb.x, z: bb.z, n: bb.n, aresta: null, parede: null, adota: bb.id, ladoMacaneta: true }, "interruptor existente " + bb.id, null); });
}
});
if (Ka.length > 2) { var Oa = [Ka.shift()]; while (Ka.length) { var Pa = Oa[Oa.length - 1]; Ka.sort(function (Qa, Ra) { return x(Qa, Pa) - x(Ra, Pa); }); Oa.push(Ka.shift()); } Ka = Oa; }
return Ka;
}
function ga(Ga, Ha) {
var Ia = (Ha && Ha.valores) || {}, Ja = r(n(Ga.famId) + " " + n(Ia.Modelo) + " " + n(Ia.Tipo_luz) + " " + n(Ga.tipoId)).toLowerCase();
if (n(Ga.inst && Ga.inst.Ambiente_ligacao)) return "Externa";
if (/sanca|fita/.test(Ja)) return "Sanca";
if (/ventilador/.test(Ja)) return "Ventilador";
if (/arandela/.test(Ja)) return "Arandela";
if (/pendente|lustre/.test(Ja)) return "Pendente";
if (/spot/.test(Ja)) return "Spots";
return "Geral";
}
function ha(Ga, Ha, Ia, Ja, Ka) {
var La = [];
l(Ga && Ga.familias).forEach(function (Ma) {
if (!Ma || Ma.host) return;
var Na = E(Ha, Ma); if (!Na || !Na.mep || Na.mep.peca !== "luminaria") return;
var Oa = n(Ma.inst && Ma.inst.Ambiente_ligacao);
if (Oa ? Oa !== String(Ia.id) : !y({ x: m(Ma.x, 0), z: m(Ma.z, 0) }, Ia.calc.contorno)) return;
if (m(Ma.y, 0) < Ja - 0.5 || m(Ma.y, 0) > Ka) return;
var Pa = c(), Qa = Pa && Pa.conectoresDe ? Pa.conectoresDe(Na, Ma) : [], Ra = Qa.filter(function (Sa) { return Sa.sistema === "eletrica"; })[0];
if (Ra && Ra.y > Ka) return;
La.push({ f: Ma, av: Na, con: Ra || null });
});
return La.sort(function (Ma, Na) { return Ma.f.id < Na.f.id ? -1 : 1; });
}
var ia = 0.02;
function ja(Ga, Ha) {
var Ia = k(); if (!Ia || !Ia.pontoDaSanca) return Ha;
var Ja = {}, Ka = {}; l(Ga && Ga.instalacoes && Ga.instalacoes.pecas).forEach(function (Ma) { if (Ma) Ja[String(Ma.id)] = 1; });
l(Ga && Ga.familias).forEach(function (Ma, Na) { if (Ma) Ka[String(Ma.id)] = Na; });
var La = Ia.pontoDaSanca(Ha.slice().sort(function (Ma, Na) { return Ka[String(Ma.f.id)] - Ka[String(Na.f.id)]; }).filter(function (Ma) { return Ia.FITA.test(n(Ma.f.famId)) && n(Ma.f.inst && Ma.f.inst.Sanca); }).map(function (Ma) { return { id: String(Ma.f.id), sanca: n(Ma.f.inst.Sanca), amb: "" }; }), function (Ma) { return !!Ja[Ma + "-cx"]; });
Ha.forEach(function (Ma) { var Na = String(Ma.f.id); if (La.lados[Na]) Ma.lados = Ha.filter(function (Oa) { return Oa !== Ma && La.dono[String(Oa.f.id)] === Na; }); });
return Ha.filter(function (Ma) { var Na = La.dono[String(Ma.f.id)]; return !Na || Na === String(Ma.f.id); });
}
function ka(Ga, Ha, Ia) {
var Ja = [];
l(Ga && Ga.familias).forEach(function (Ka) {
var La = E(Ha, Ka); if (!La || !La.mep || La.mep.peca !== "quadro") return;
if (Math.abs(m(Ka.y, 0) - Ia) > 1.5) return;
var Ma = c(), Na = Ma && Ma.conectoresDe ? Ma.conectoresDe(La, Ka) : [], Oa = Na.filter(function (Pa) { return Pa.sistema === "eletrica"; })[0];
if (Oa) Ja.push({ f: Ka, con: Oa });
});
return Ja;
}
function la(Ga) { var Ha = w("cargaMinima") || { ateM2: 6, vaBase: 100, passoM2: 4, vaPasso: 60 }; return Ga <= Ha.ateM2 ? Ha.vaBase : Ha.vaBase + Ha.vaPasso * Math.floor((Ga - Ha.ateM2) / Ha.passoM2 + 1e-9); }
function ma(Ga, Ha) {
var Ia = h();
if (Ia && Ia.dnMinimo) { var Ja = Ia.dnMinimo(Ga, Ha != null ? Ha : 1.5); return Ja == null ? 32 : Ja; }
var Ka = (w("dnPorCondutores") || { regra: [[3, 20], [6, 25], [99, 32]] }).regra; for (var La = 0; La < Ka.length; La++) if (Ga <= Ka[La][0]) return Ka[La][1]; return Ka[Ka.length - 1][1];
}
function na(Ga, Ha) { var Ia = i(); if (!Ia || !Ia.quadroDe) return null; try { var Ja = Ia.quadroDe(Ga, Ha); return Ja && Ja.projeto ? Ja.projeto : null; } catch (Ka) { return null; } }
function oa(Ga, Ha, Ia, Ja) {
var Ka = j(); if (!Ka || !Ka.grafo) return null;
var La = { instalacoes: { trechos: l(Ga.instalacoes && Ga.instalacoes.trechos).filter(function (Pa) { return !Ha(Pa.id); }), pecas: l(Ga.instalacoes && Ga.instalacoes.pecas).filter(function (Pa) { return !Ha(Pa.id); }) } };
var Ma = Ka.grafo(La, Ia, l(Ja)), Na = {};
function Oa(Pa) { while (Na[Pa] !== Pa) { Na[Pa] = Na[Na[Pa]]; Pa = Na[Pa]; } return Pa; }
Ma.nos.forEach(function (Pa) { Na[Pa.k] = Pa.k; });
Object.keys(Ma.adj).forEach(function (Pa) { Ma.adj[Pa].forEach(function (Qa) { var Ra = Oa(Number(Pa)), Sa = Oa(Qa.b); if (Ra !== Sa) Na[Sa] = Ra; }); });
return { deCaixa: function (Pa) { var Qa = Ma.noDeCaixa[Pa]; return Qa == null ? null : Oa(Qa); }, dePonto: function (Pa) { var Qa = Ma.noDePonto[Pa]; return Qa == null ? null : Oa(Qa); }, qd: Ma.noQD == null ? null : Oa(Ma.noQD) };
}
function pa(Ga) { return Ga === "laje" || Ga === "piso" ? "elet_corrugado_ref" : "elet_corrugado"; }
function qa(Ga) { return j().obstaculos(Ga); }
function ra(Ga, Ha, Ia, Ja) { return j().cortaCaixa(Ga, Ha, Ia, Ja); }
function sa(Ga, Ha, Ia, Ja) { return Ga.obst.filter(function (Ka) { return ra(Ha, Ia, Ka, v(Ja, "tolColisao")); }); }
function ta(Ga) {
var Ha = Ga.arestas.slice().sort(function (Ia, Ja) { return Ja.L - Ia.L; })[0];
return Ha ? [Ha.u, Ha.n] : [{ x: 1, z: 0 }, { x: 0, z: 1 }];
}
function ua(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = La ? [{ x: -La.z, z: La.x }, La] : Ga.eixos, Na = [[Ha, Ia]];
Ma.forEach(function ($a) {
var ab = (Ia.x - Ha.x) * $a.x + (Ia.z - Ha.z) * $a.z, bb = { x: Ha.x + $a.x * ab, z: Ha.z + $a.z * ab };
Na.push(x(bb, Ha) < 0.01 || x(bb, Ia) < 0.01 ? [Ha, Ia] : [Ha, bb, Ia]);
});
var Oa = function ($a) { return $a.map(function (ab) { return { x: p(ab.x), y: p(Ja), z: p(ab.z) }; }); };
var Pa = j(), Qa = l(Ga.bar).filter(function ($a) { return $a.y0 < Ja && $a.y1 > Ja; }), Ra = x(Ha, Ia);
if (Qa.length && Ra > 0.05 && Pa.batidas([[Ha.x, Ja, Ha.z], [Ia.x, Ja, Ia.z]], Qa).length) {
var Sa = Pa.contorna([Ha.x, Ha.z], [Ia.x, Ia.z], Qa.map(function ($a) { return $a.P; }));
if (Sa && Sa.length > 2 && Sa.slice(1, -1).every(function ($a) { return y({ x: $a[0], z: $a[1] }, Ga.amb.calc.contorno); })) Na.splice(1, 0, Sa.map(function ($a) { return { x: $a[0], z: $a[1] }; }));
}
var Ta = null;
for (var Ua = 0; Ua < Na.length; Ua++) {
var Va = Oa(Na[Ua]), Wa = [], Xa = 0, Ya = 0;
for (var Za = 1; Za < Va.length; Za++) { sa(Ga, Va[Za - 1], Va[Za], Ka).forEach(function ($a) { if (Wa.indexOf($a) < 0) Wa.push($a); }); Xa += va(Ga, Va[Za - 1], Va[Za]); Ya += x(Va[Za - 1], Va[Za]); }
Pa.batidas(Va.map(function ($a) { return [$a.x, $a.y, $a.z]; }), Qa.filter(function ($a) { return $a.tipo === "abertura"; })).forEach(function ($a) { Wa.push($a); });
var _a = Wa.length * 10 + Xa + (Va.length > 2 ? (Na.length > 3 && Ua === 1 ? 0.3 + (Ya - Ra) : 0.5) : 0);
if (!Ta || _a < Ta.nota) Ta = { pts: Va, conflito: Wa.length ? Wa : null, nota: _a, sobreposto: Xa };
}
return Ta;
}
function va(Ga, Ha, Ia) {
var Ja = 0, Ka = Math.sqrt(Math.pow(Ia.x - Ha.x, 2) + Math.pow(Ia.z - Ha.z, 2)); if (Ka < 0.01 || Math.abs(Ha.y - Ia.y) > 0.01) return 0;
var La = { x: (Ia.x - Ha.x) / Ka, z: (Ia.z - Ha.z) / Ka };
l(Ga.feitos).forEach(function (Ma) {
if (!Ma.alheio) [Ma.p1, Ma.p2].forEach(function (Ra) { if (Math.abs(Ra.y - Ha.y) > 0.02) return; var Sa = C(Ra, Ha, Ia); if (Sa.d < 0.01 && Sa.t > 0.01 && Sa.t < 0.99) Ja++; });
if (Math.abs(Ma.p1.y - Ha.y) > 0.01 || Math.abs(Ma.p2.y - Ha.y) > 0.01) return;
var Na = (Ma.p1.x - Ha.x) * La.x + (Ma.p1.z - Ha.z) * La.z, Oa = (Ma.p2.x - Ha.x) * La.x + (Ma.p2.z - Ha.z) * La.z;
var Pa = Math.abs((Ma.p1.x - Ha.x) * La.z - (Ma.p1.z - Ha.z) * La.x), Qa = Math.abs((Ma.p2.x - Ha.x) * La.z - (Ma.p2.z - Ha.z) * La.x);
if (Pa < 0.02 && Qa < 0.02 && Math.min(Ka, Math.max(Na, Oa)) - Math.max(0, Math.min(Na, Oa)) > 0.02) Ja++;
});
return Ja;
}
function wa(Ga) { var Ha = []; l(Ga).forEach(function (Ia) { if (Ia && Ia.op === "lote") l(Ia.ops).forEach(function (Ja) { Ha.push(Ja); }); else if (Ia) Ha.push(Ia); }); return Ha; }
function xa(Ga, Ha) { return l(Ga && Ga.instalacoes && Ga.instalacoes.ligacoes).filter(function (Ia) { return Ia.id === Ha; })[0] || null; }
function ya(Ga) {
Ga = Ga || {};
var Ha = { ok: false, ambiente: null, ops: [], registro: null, comandos: [], pontos: [], esquema: [], fiacao: { porTrecho: {}, totais: {} }, avisos: [], pendencias: [], decisoes: [], normas: [] };
var Ia = c(); if (!Ia) { Ha.pendencias.push({ chave: "motor", motivo: "o motor de instalações (js/biminst.js) não carregou" }); return Ha; }
var Ja = wa(Ga.ops), Ka = Ga.estado || (d() ? d().aplicar(Ja) : null), La = Ga.avaliarFam;
if (!Ka) { Ha.pendencias.push({ chave: "estado", motivo: "sem o estado do modelo" }); return Ha; }
var Ma = null;
if (Ga.ambiente) Ma = G(Ka).filter(function (bd) { return bd.id === Ga.ambiente; })[0] || null;
if (!Ma && Ga.luminaria != null) {
var Na = l(Ka.familias).filter(function (bd) { return bd.id === Ga.luminaria; })[0];
if (Na) Ma = H(Ka, { x: m(Na.x, 0), z: m(Na.z, 0) }, m(Na.y, 0) + 1);
if (Na && !Ma) { Ha.pendencias.push({ chave: "ambiente", motivo: "a luminária " + Ga.luminaria + " não está dentro de um ambiente do modelo: crie o ambiente (Ambiente › clique na sala) para a ligação saber as paredes e as portas", ids: [Ga.luminaria] }); return Ha; }
}
if (!Ma) { Ha.pendencias.push({ chave: "ambiente", motivo: "ambiente não encontrado" }); return Ha; }
var Oa = "lig-" + Ma.id, Pa = xa(Ka, Oa) || {}, Qa = Ga.config || {};
var Ra = Qa.caminho || Pa.caminho || "auto";
var Sa = Qa.regra || (Qa.texto ? ca(Qa.texto) : null) || Pa.regra || { pontos: [{ tipo: "entrada" }] };
if (Sa.avisos) Sa.avisos.forEach(function (bd) { Ha.avisos.push(bd); });
var Ta = m(Ma.calc.base, 0), Ua = N(Ka, Ma, Ta, Qa), Va = O(Ka, Ma);
if (Ua.assumido) Ha.pendencias.push({ chave: "teto", motivo: "teto do ambiente " + Ma.nome + ": " + Ua.origem, ids: [Ma.id] });
var Wa = J(Ka);
var Xa = { feitos: [], estado: Ka, aval: La, amb: Ma, nome: n(Ma.nome) || Ma.id, c: A(Ma.calc.contorno), base: Ta, teto: Ua, forro: Va, arestas: P(Ma, Wa), obst: qa(Ka), bar: j().barreiras(Ka), tubos: j().tubosDe(Ka), encosta: {} };
Xa.vaos = Q(Ka, La, Ma).concat(R(Ka, Ma, Xa.arestas)); Xa.eixos = ta(Xa);
Xa.entradas = V(Xa.vaos.filter(function (bd) { return bd.tipo === "porta"; }), Ma); Xa.entrada = Xa.entradas[0] || null;
var Ya = function (bd) { return n(bd).indexOf(Oa + "-") === 0; };
var Za = {}; l(Ka.instalacoes && Ka.instalacoes.trechos).forEach(function (bd) { if (bd && Ya(bd.id)) Za[bd.id] = bd; });
l(Ka.instalacoes && Ka.instalacoes.trechos).forEach(function (bd) { if (bd && bd.sistema === "eletrica" && !Ya(bd.id) && bd.p1 && bd.p2) Xa.feitos.push({ p1: bd.p1, p2: bd.p2, alheio: !/^lig-/.test(n(bd.id)) }); });
var _a = l(Ka.instalacoes && Ka.instalacoes.pecas).filter(function (bd) { return bd && /^caixa_/.test(n(bd.peca)) && !Ya(bd.id) && !I(bd); });
var $a = {};
function ab(bd, cd, dd, ed, fd, gd) {
var hd = null;
_a.forEach(function (id) {
if ($a[id.id] || (gd && gd.indexOf(id.peca) < 0)) return;
var jd = x({ x: m(id.x, 0), z: m(id.z, 0) }, { x: bd, z: cd }), kd = Math.abs(m(id.y, 0) - dd);
if (jd <= ed + 1e-9 && kd <= fd + 1e-9 && (!hd || jd + kd < hd.d)) hd = { k: id, d: jd + kd };
});
return hd ? hd.k : null;
}
Xa.existentes = [];
l(Ka.familias).forEach(function (bd) {
if (!bd || Ya(bd.id) || I(bd) || bd.host) return;
var cd = E(La, bd); if (!cd || !cd.mep || cd.mep.peca !== "interruptor") return;
var dd = m(bd.rotY, 0), ed = { x: Math.sin(dd), z: Math.cos(dd) }, fd = { x: m(bd.x, 0), z: m(bd.z, 0) };
if (!y(B(fd, ed, 0.05), Ma.calc.contorno) || Math.abs(m(bd.y, 0) - Ta) > 0.5) return;
var gd = m(bd.inst && bd.inst.Altura_montagem, m(cd.valores && cd.valores.Altura_montagem, 1.0));
var hd = ab(fd.x - ed.x * 0.03, fd.z - ed.z * 0.03, m(bd.y, 0) + gd, 0.10, 0.12, ["caixa_4x2", "caixa_4x4"]);
if (hd) $a[hd.id] = 1;
Xa.existentes.push({ id: String(bd.id), f: bd, x: fd.x, z: fd.z, n: ed, h: gd, caixa: hd, auto: /^elei-/.test(String(bd.id)) });
});
var bb = !Qa.regra && !Qa.texto && !Pa.regra && Xa.existentes.length > 0;
if (bb) Sa = { pontos: [{ tipo: "existentes" }] };
var cb = {};
function db(bd) {
var cd = {};
bd.forEach(function (dd) { if (dd.adota) cd[dd.adota] = 1; });
bd.forEach(function (dd) {
if (dd.adota) { cb[dd.adota] = 1; return; }
var ed = null;
Xa.existentes.forEach(function (fd) {
if (cd[fd.id] || (dd.n && fd.n && dd.n.x * fd.n.x + dd.n.z * fd.n.z < 0.7)) return;
var gd = x(dd, fd); if (gd <= 0.60 + 1e-9 && (!ed || gd < ed.d)) ed = { e: fd, d: gd };
});
if (ed) { cd[ed.e.id] = 1; cb[ed.e.id] = 1; dd.adota = ed.e.id; dd.x = ed.e.x; dd.z = ed.e.z; dd.n = ed.e.n; }
});
return bd;
}
Ha.ambiente = { id: Ma.id, nome: Xa.nome, base: Ta, teto: Ua, forro: Va, entrada: Xa.entrada ? Xa.entrada.id : null };
if (Xa.entrada) Ha.decisoes.push("Entrada do " + Xa.nome + ": " + da(Xa.entrada) + (Xa.entrada.passagem ? "" : (Xa.entrada.outro ? " (dá para " + Xa.entrada.outro.nome + ")" : " (dá para fora)")) + ".");
var eb = Ra === "parede" ? "parede" : (Ra === "laje" ? "laje" : (Va ? "forro" : "laje"));
if (Ra === "forro" && !Va) { eb = "laje"; Ha.avisos.push("o ambiente " + Xa.nome + " não tem forro: o eletroduto foi pela laje"); }
var fb = Ra === "piso" ? "piso" : (Ra === "parede" ? "parede" : eb);
var gb = eb === "forro" ? "forro" : "laje";
var hb = Ua.telhado ? -0.02 : v(Qa, "lajeTubo");
var ib = p(eb === "forro" ? Va.cota + Va.esp + v(Qa, "forroTubo") : Ua.y + hb);
if (eb === "parede") ib = p((Va ? Va.cota + Va.esp + v(Qa, "forroTubo") : Ua.y + hb));
var jb = null;
var kb = eb === "laje" ? M : null;
(function () {
var bd = L(Ka); if (!bd || eb === "parede") return;
var cd = Ma.calc.contorno.map(function (dd) { var ed = Xa.c, fd = dd.x + (ed.x - dd.x) * 0.1, gd = dd.z + (ed.z - dd.z) * 0.1; return bd.corre(fd, gd, Ta, kb); }).concat([bd.corre(Xa.c.x, Xa.c.z, Ta, kb)]);
if (cd.some(function (dd) { return dd != null && Math.abs(dd - ib) > 0.01; }) || (Va && bd.sup.some(function (dd) { return dd.faixa && dd.forro === String(Va.id); }))) jb = bd;
})();
var lb = null, mb = null;
function nb(bd, cd) {
if (!Xa.tubos.length) return [bd];
if (!lb) { lb = L(Ka); mb = j().paredesDe(Ka); }
var dd = j().salta([bd[0].x, bd[0].y, bd[0].z], [bd[1].x, bd[1].y, bd[1].z], Xa.tubos, function (ed) { return j().cabeEm(lb, mb, cd, ed, Ta); });
dd.bate.forEach(function (ed) { Xa.encosta[ed.id] = 1; });
return dd.P.slice(1).map(function (ed, fd) { var gd = [fd ? { x: p(dd.P[fd][0]), y: p(dd.P[fd][1]), z: p(dd.P[fd][2]) } : bd[0], fd === dd.P.length - 2 ? bd[1] : { x: p(ed[0]), y: p(ed[1]), z: p(ed[2]) }]; gd.ap = cd; gd.drap = bd.drap; return gd; });
}
function ob(bd) { if (!jb || Math.abs(bd.y - ib) > 1e-4) return bd; var cd = jb.corre(bd.x, bd.z, Ta, kb); return cd == null ? bd : { x: bd.x, y: p(cd), z: bd.z }; }
var pb = Xa.vaos.reduce(function (bd, cd) { return Math.max(bd, cd.topo); }, Ta + 2.1);
var qb = p(Math.min(pb + v(Qa, "paredeFolga"), (Va ? Va.cota : Ua.y) - v(Qa, "tetoFolga")));
if (eb === "parede" && qb <= pb) Ha.avisos.push("pela parede: não há altura livre entre o topo dos vãos (" + q(pb - Ta) + " m) e o teto — o eletroduto cruza a verga, confira");
var rb = p(Ta - v(Qa, "pisoTubo"));
Ha.decisoes.push("Caminho do eletroduto: " + { forro: "sobre o forro", laje: "embutido na laje", parede: "dentro das paredes, acima das portas (" + q(qb - Ta) + " m)" }[eb] +
(fb !== eb ? "; alimentação " + (fb === "piso" ? "pelo piso (contrapiso)" : fb) : "") + (Ra === "auto" ? " (automático: " + (Va ? "o ambiente tem forro" : "sem forro, pela laje") + ")" : "") + ".");
var sb = ja(Ka, ha(Ka, La, Ma, Ta, Ua.y + 0.5));
if (!sb.length) { Ha.pendencias.push({ chave: "luminarias", motivo: "o ambiente " + Xa.nome + " não tem luminária", ids: [Ma.id] }); return Ha; }
var tb = {}; l(Pa.comandos).forEach(function (bd) { tb[bd.id] = bd.nome; });
var ub = {}; l(Qa.comandos).forEach(function (bd) { var cd = "cmd-" + Ma.id + "-" + s(bd.nome); tb[cd] = n(bd.nome); l(bd.luminarias).forEach(function (dd) { ub[dd] = cd; }); if (bd.pontos) ub["@" + cd] = bd.pontos; });
var vb = {}, wb = [];
sb.forEach(function (bd) {
l(bd.lados).forEach(function (fd) { if (!ub[bd.f.id] && ub[fd.f.id]) ub[bd.f.id] = ub[fd.f.id]; });
var cd = n(bd.f.inst && bd.f.inst.Comando), dd = ub[bd.f.id] || (cd.indexOf("cmd-" + Ma.id + "-") === 0 ? cd : null), ed = null;
if (!dd) { ed = ga(bd.f, bd.av); dd = "cmd-" + Ma.id + "-" + s(ed); }
if (!vb[dd]) { vb[dd] = { id: dd, nome: tb[dd] || ed || dd.replace("cmd-" + Ma.id + "-", "").replace(/^./, function (fd) { return fd.toUpperCase(); }), luminarias: [], pontosSpec: ub["@" + dd] || null }; wb.push(dd); }
vb[dd].luminarias.push(bd);
});
wb.sort(function (bd, cd) { return (/-geral$/.test(cd) ? 1 : 0) - (/-geral$/.test(bd) ? 1 : 0) || (bd < cd ? -1 : 1); });
var xb = sb.reduce(function (bd, cd) { return [cd].concat(l(cd.lados)).reduce(function (dd, ed) { return dd + m(String((ed.av.valores || {}).Potencia_W == null ? "" : ed.av.valores.Potencia_W).split("/")[0], 0); }, bd); }, 0);
var yb = m(Ma.calc.area, z(Ma.calc.contorno)), zb = la(yb), Ab = Math.max(xb, zb);
Ha.decisoes.push("Carga de iluminação do " + Xa.nome + ": " + Math.round(Ab) + " VA (" + (Ab === zb ? "a mínima da NBR 5410 9.5.2.1.2 para " + q(yb) + " m²" : "a potência das luminárias, " + Math.round(xb) + " W ≈ VA") + ").");
var Bb = l(Ka.instalacoes && Ka.instalacoes.ligacoes).filter(function (bd) { return bd.id !== Oa; });
var Cb = {}; Bb.forEach(function (bd) { if (bd.circuito) Cb[bd.circuito] = (Cb[bd.circuito] || 0) + m(bd.cargaVA, 0); });
var Db = m((w("limiteCircuito") || {}).va, 1270);
var Eb = na(Ka, La), Fb = null;
if (Eb) l(Eb.circuitos).forEach(function (bd) { if (!Fb && l(bd.pontos).some(function (cd) { return sb.some(function (dd) { return String(dd.f.id) === String(cd); }); })) Fb = bd.id; });
if (!Fb && Qa.circuito) Fb = n(Qa.circuito);
var Gb = null; if (Eb) { try { Gb = i().quadroDe(Ka, La); } catch (bd) { Gb = null; } }
var Hb = Eb ? oa(Ka, Ya, Gb ? { id: Gb.id, p: Gb.p, raio: Gb.raio, u: Gb.u, dir: Gb.dir, largura: Gb.largura, altura: Gb.altura } : null, sb.map(function (bd) { var cd = bd.con || { x: m(bd.f.x, 0), y: m(bd.f.y, 0) + m((bd.av.valores || {}).Altura_montagem, 2.6), z: m(bd.f.z, 0) }; return { id: "L:" + bd.f.id, no: [cd.x, cd.y, cd.z] }; })) : null;
var Ib = db(fa(Xa, Sa.pontos, Qa, Ha));
if (Sa.quantos && Sa.quantos !== Ib.length) Ha.avisos.push("a regra pede " + Sa.quantos + " ponto(s) e saíram " + Ib.length + " (" + Ib.map(function (bd) { return bd.rotulo; }).join(", ") + ")");
var Jb = [];
function Kb(bd) { for (var cd = 0; cd < Jb.length; cd++) if (x(Jb[cd].pt, bd) < v(Qa, "mesmoPonto")) return Jb[cd]; var dd = { pt: bd, mods: [] }; Jb.push(dd); return dd; }
var Lb = 3;
wb.forEach(function (bd) {
var cd = vb[bd], dd = cd.pontosSpec ? db(fa(Xa, cd.pontosSpec, Qa, Ha)) : Ib, ed = dd.length;
cd.esquema = ed <= 1 ? "simples" : (ed === 2 ? "paralelo" : "intermediario");
cd.pontos = [];
dd.forEach(function (fd, gd) {
var hd = ed === 1 ? "simples" : (gd === 0 || gd === ed - 1 ? "paralelo" : "intermediario"), id = Kb(fd);
if (id.mods.length >= Lb) { Ha.pendencias.push({ chave: "interruptor.modulos", motivo: "mais de " + Lb + " comandos no ponto " + fd.rotulo + ": o comando " + cd.nome + " ficou sem interruptor ali — divida em dois pontos", ids: [] }); return; }
id.mods.push({ cmd: bd, esquema: hd, ordem: gd, n: ed }); cd.pontos.push({ caixa: id, ordem: gd, esquema: hd });
});
});
if (!Jb.length) Ha.pendencias.push({ chave: "interruptor", motivo: "o ambiente " + Xa.nome + " ficou sem interruptor (" + (Ib.length ? "" : "nenhum ponto da regra coube") + "): clique o ponto", ids: [Ma.id] });
var Mb = [], Nb = 0, Ob = "lig-" + Ma.id;
function Pb(bd, cd) { bd.lig = Oa; bd.ligParte = cd; Mb.push(bd); return bd; }
var Qb = [];
var Rb = {};
var Sb = Eb ? Xa.feitos.slice() : [];
function Tb(bd, cd) {
var dd = Math.sqrt(Math.pow(cd.x - bd.x, 2) + Math.pow(cd.y - bd.y, 2) + Math.pow(cd.z - bd.z, 2)); if (!Sb.length || dd < 0.01) return [[bd, cd]];
var ed = { x: (cd.x - bd.x) / dd, y: (cd.y - bd.y) / dd, z: (cd.z - bd.z) / dd }, fd = [];
Sb.forEach(function (jd) {
var kd = { x: jd.p2.x - jd.p1.x, y: jd.p2.y - jd.p1.y, z: jd.p2.z - jd.p1.z }, ld = Math.sqrt(kd.x * kd.x + kd.y * kd.y + kd.z * kd.z); if (ld < 0.01) return;
if (Math.abs(Math.abs((ed.x * kd.x + ed.y * kd.y + ed.z * kd.z) / ld) - 1) > 1e-3) return;
function md(rd) { var sd = { x: rd.x - bd.x, y: rd.y - bd.y, z: rd.z - bd.z }, td = sd.x * ed.x + sd.y * ed.y + sd.z * ed.z; return { t: td, d: Math.sqrt(Math.pow(sd.x - ed.x * td, 2) + Math.pow(sd.y - ed.y * td, 2) + Math.pow(sd.z - ed.z * td, 2)) }; }
var nd = md(jd.p1), od = md(jd.p2); if (nd.d > 0.03 || od.d > 0.03) return;
var pd = Math.max(0, Math.min(nd.t, od.t)), qd = Math.min(dd, Math.max(nd.t, od.t)); if (qd - pd > 0.02) fd.push([pd, qd]);
});
if (!fd.length) return [[bd, cd]];
fd.sort(function (jd, kd) { return jd[0] - kd[0]; });
var gd = [], hd = 0;
function id(jd) { return { x: p(bd.x + ed.x * jd), y: p(bd.y + ed.y * jd), z: p(bd.z + ed.z * jd) }; }
fd.forEach(function (jd) { if (jd[0] - hd > 0.005) gd.push([hd ? id(hd) : bd, id(jd[0])]); hd = Math.max(hd, jd[1]); });
if (dd - hd > 0.005) gd.push([hd ? id(hd) : bd, cd]);
return gd;
}
function Ub(bd) { return Math.sqrt(Math.pow(bd[1].x - bd[0].x, 2) + Math.pow(bd[1].y - bd[0].y, 2) + Math.pow(bd[1].z - bd[0].z, 2)); }
function Vb(bd, cd, dd, ed) {
var fd = null;
var gd = {}, hd = {}, id = function (Ad) { return Math.abs(Ad.y - ib) < 1e-4; };
if (jb) for (var jd = 1; jd < bd.length; jd++) {
if (!id(bd[jd - 1]) || !id(bd[jd])) continue;
var kd = jd; while (kd + 1 < bd.length && id(bd[kd + 1])) kd++;
var ld = jb.drapear(bd.slice(jd - 1, kd + 1).map(function (Ad) { return [Ad.x, Ad.z]; }), Ta, ib, { filtro: kb, livre: Wb });
gd[jd] = { D: ld, fim: kd }; hd[jd - 1] = ld.P[0][1]; hd[kd] = ld.P[ld.P.length - 1][1]; jd = kd;
}
function md(Ad) { var Bd = bd[Ad]; return id(Bd) && hd[Ad] != null ? { x: Bd.x, y: p(hd[Ad]), z: Bd.z } : ob(Bd); }
for (var nd = 1; nd < bd.length; nd++) {
if (!gd[nd] && Math.sqrt(Math.pow(bd[nd].x - bd[nd - 1].x, 2) + Math.pow(bd[nd].y - bd[nd - 1].y, 2) + Math.pow(bd[nd].z - bd[nd - 1].z, 2)) < 0.006) continue;
var od = typeof cd === "function" ? cd(bd[nd - 1], bd[nd]) : cd, pd;
if (gd[nd]) {
var qd = gd[nd].D, rd = nd, sd = od;
pd = [];
var td = function (Ad) { return Ad === "degrau" ? "parede" : (Ad && Ad.tipo === "laje" ? "laje" : (Ad && Ad.tipo === "forro" ? "forro" : sd)); };
for (var ud = 1; ud < qd.P.length; ud++) { var vd = { x: p(qd.P[ud - 1][0]), y: p(qd.P[ud - 1][1]), z: p(qd.P[ud - 1][2]) }, wd = { x: p(qd.P[ud][0]), y: p(qd.P[ud][1]), z: p(qd.P[ud][2]) }, xd = td(qd.sup[ud - 1]); pd = pd.concat(Tb(vd, wd).map(function (Ad) { Ad.ap = xd; Ad.drap = true; return Ad; })); }
nd = gd[rd].fim;
for (var yd = rd; yd <= nd; yd++) if (x(bd[yd - 1], bd[yd]) >= 0.006) Xa.feitos.push({ p1: { x: bd[yd - 1].x, y: ib, z: bd[yd - 1].z }, p2: { x: bd[yd].x, y: ib, z: bd[yd].z }, sombra: true });
} else pd = Tb(md(nd - 1), md(nd));
var zd = pd.length;
pd = pd.filter(function (Ad) { return Ub(Ad) >= 0.006; });
pd = pd.reduce(function (Ad, Bd) { return Ad.concat(nb(Bd, Bd.ap || od)); }, []);
if (zd && !pd.length && fd && ed && ed.continua && nd === bd.length - 1) fd.continua = "p2";
pd.forEach(function (Ad, Bd) {
var Cd = Ob + "-el-" + (++Nb);
var Dd = Ad.ap || od, Ed = Pb({ op: "trecho", id: Cd, sistema: "eletrica", material: pa(Dd), dn: 20, p1: Ad[0], p2: Ad[1], aplicacao: Dd, curvaDN: j().curvaDN() }, "eletroduto");
if (!Ad.drap) Xa.feitos.push(Ed);
if (ed && nd === bd.length - 1 && Bd === pd.length - 1 && ed.continua) Ed.continua = "p2";
dd.trechos.push(Ed); fd = Ed;
});
}
}
function Wb(bd, cd) { return !sa(Xa, { x: bd[0], y: bd[1], z: bd[2] }, { x: cd[0], y: cd[1], z: cd[2] }, Qa).length; }
function Xb(bd) { return function (cd, dd) { return Math.abs(cd.y - dd.y) > 0.05 && Math.abs(cd.x - dd.x) < 0.01 && Math.abs(cd.z - dd.z) < 0.01 ? "parede" : bd; }; }
function Yb(bd, cd) { if (bd && bd.conflito) Ha.avisos.push("eletroduto " + cd + " cruza " + bd.conflito.map(function (dd) { return dd.tipo + " " + dd.id; }).join(", ") + " (nem o caminho direto, nem os dois em ângulo reto, nem a volta por dentro do cômodo passam livres) — mude o caminho ou desvie à mão"); }
var Zb = null;
sb.forEach(function (bd, cd) {
var dd = bd.av.valores || {}, ed = m(dd.Altura_montagem, 2.6), fd = Ob + "-cx-l" + (cd + 1);
var gd = bd.con || { x: m(bd.f.x, 0), y: m(bd.f.y, 0) + ed, z: m(bd.f.z, 0) }, hd = gd.y - (m(bd.f.y, 0) + ed);
var id = jb && !Va ? jb.em(gd.x, gd.z, Ta, M) : null, jd = id ? id.y : Ua.y;
var kd = gd.y < (Va ? Va.cota : jd) - 0.30;
var ld = { Comando: null, Circuito: null, Circuito_quadro: null };
bd.no = "L" + (cd + 1);
function md(zd, Ad, Bd, Cd) {
var Dd = ab(zd.x, zd.z, Cd, 0.10, 0.35, Bd);
if (!Dd) { Pb(zd, Ad); return zd.id; }
$a[Dd.id] = 1;
var Ed = l(Ka.instalacoes && Ka.instalacoes.trechos).some(function (Hd) { return Hd && Hd.sistema === "eletrica" && !Ya(Hd.id) && Hd.p1 && Hd.p2 && [Hd.p1, Hd.p2].some(function (Id) { return Math.sqrt(Math.pow(m(Id.x, 0) - m(Dd.x, 0), 2) + Math.pow(m(Id.y, 0) - m(Dd.y, 0), 2) + Math.pow(m(Id.z, 0) - m(Dd.z, 0), 2)) <= 0.12; }); });
if (bd.lados && Math.abs(m(Dd.y, 0) - zd.y) <= 0.03) Ed = false;
if (Ed) { zd.x = p(m(Dd.x, 0)); zd.y = p(m(Dd.y, 0)); zd.z = p(m(Dd.z, 0)); if (zd.alturaPiso != null && Dd.alturaPiso != null) zd.alturaPiso = p(m(Dd.alturaPiso, zd.alturaPiso)); Zb = Dd; }
var Fd =Math.abs(m(Dd.x, 0) - zd.x) > 0.002 || Math.abs(m(Dd.y, 0) - zd.y) > 0.002 || Math.abs(m(Dd.z, 0) - zd.z) > 0.002 || Dd.peca !== zd.peca ||
(zd.aplicacao && zd.peca === "caixa_octogonal" && n(Dd.aplicacao) !== zd.aplicacao) || (zd.alturaPiso != null && Math.abs(m(Dd.alturaPiso, -9) - zd.alturaPiso) > 0.002);
if (Fd) { var Gd = o(zd); Gd.id = Dd.id; Gd.material = Dd.material || zd.material; Gd.ligAdota = Oa; Mb.push(Gd); }
Ha.adotadas = (Ha.adotadas || []).concat([Dd.id]);
return Dd.id;
}
if (kd) {
var nd = [Math.sin(m(bd.f.rotY, 0)), Math.cos(m(bd.f.rotY, 0))], od = { x: gd.x - 0.03 * nd[0], y: gd.y, z: gd.z - 0.03 * nd[1] };
var pd = md({ op: "peca", id: fd, peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: p(od.x), y: p(gd.y), z: p(od.z), rotY: p(m(bd.f.rotY, 0)), alturaPiso: p(gd.y - Ta) }, "ponto_luz", ["caixa_4x2", "caixa_4x4"], gd.y);
Rb[bd.no] = { x: od.x, y: gd.y, z: od.z, parede: true, caixa: pd, lum: bd.f.id };
} else {
var qd = /embutir/.test(r(dd.Instalacao).toLowerCase()) || /spot/.test(n(dd.Modelo));
var rd = ob({ x: gd.x, y: ib, z: gd.z }).y;
var sd = Va ? (qd ? Va.cota - Ta : Va.cota - Ta - hd) : jd - Ta - hd;
var td = !!bd.lados;
if (!td && isFinite(sd) && sd > 1.5 && Math.abs(sd - ed) > 0.001) ld.Altura_montagem = p(sd);
var ud = m(bd.f.y, 0) + (ld.Altura_montagem != null ? ld.Altura_montagem : ed) + hd, vd = Math.abs(ud - rd) <= 0.04 ? p((ud + rd) / 2) : rd;
if (td) { vd = p(gd.y + ia); bd.yCx = vd; }
Zb = null;
var wd = md({ op: "peca", id: fd, peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: p(gd.x), y: vd, z: p(gd.z), aplicacao: Va && Math.abs(vd - rd) < 0.05 && eb !== "laje" ? "forro" : "laje" }, "ponto_luz", ["caixa_octogonal"], vd);
Rb[bd.no] = { x: gd.x, y: ib, z: gd.z, caixa: wd, lum: bd.f.id };
if (Zb) {
var xd = Math.abs(ud - m(Zb.y, ud)) <= 0.015 ? (ld.Altura_montagem != null ? ld.Altura_montagem : ed) : p(m(Zb.y, ud) - hd - m(bd.f.y, 0));
if (isFinite(xd) && xd > 1.5) { if (Math.abs(xd - ed) > 0.001) ld.Altura_montagem = xd; else delete ld.Altura_montagem; }
if (td) delete ld.Altura_montagem;
} else if (!td && vd === rd && Math.abs(ud - rd) > 0.04) { var yd = { a: bd.no, b: bd.no, trechos: [], tipo: "descida" }; Vb([{ x: p(gd.x), y: ib, z: p(gd.z) }, { x: p(gd.x), y: p(ud), z: p(gd.z) }], "forro", yd); }
}
bd.inst = ld;
});
function _b(bd) { if (!Hb || !bd) return []; var cd = []; if (bd.caixa != null) { var dd = Hb.deCaixa(bd.caixa); if (dd != null) cd.push(dd); } if (bd.lum != null) { var ed = Hb.dePonto("L:" + bd.lum); if (ed != null) cd.push(ed); } return cd; }
function $b(bd, cd) { var dd = _b(bd), ed = _b(cd); return dd.some(function (fd) { return ed.indexOf(fd) >= 0; }); }
function ac(bd, cd) { return x(bd, cd); }
var bc = sb.filter(function (bd) { return Rb[bd.no].parede && n(bd.f.inst && bd.f.inst.Ambiente_ligacao); });
if (bc.length === sb.length) bc = [];
var cc = sb.filter(function (bd) { return bc.indexOf(bd) < 0; });
var dc = [cc[0].no], ec = cc.slice(1).map(function (bd) { return bd.no; });
while (ec.length) {
var fc = null;
dc.forEach(function (bd) { ec.forEach(function (cd) { var dd = $b(Rb[bd], Rb[cd]) ? 0 : ac(Rb[bd], Rb[cd]); if (!fc || dd < fc.d) fc = { a: bd, b: cd, d: dd }; }); });
gc(fc.a, fc.b); dc.push(fc.b); ec.splice(ec.indexOf(fc.b), 1);
}
function gc(bd, cd) {
var dd = { a: bd, b: cd, trechos: [], tipo: "luz" }, ed = Rb[bd], fd = Rb[cd];
if ($b(ed, fd)) dd.existente = true;
else if (ed.parede || fd.parede) {
var gd = ed.parede ? [{ x: ed.x, y: ed.y + 0.05, z: ed.z }, { x: ed.x, y: ib, z: ed.z }] : [{ x: ed.x, y: ib, z: ed.z }];
var hd = fd.parede ? [{ x: fd.x, y: ib, z: fd.z }, { x: fd.x, y: fd.y + 0.05, z: fd.z }] : [{ x: fd.x, y: ib, z: fd.z }];
var id = ua(Xa, gd[gd.length - 1], hd[0], ib, Qa); Yb(id, "entre os pontos de luz");
Vb(gd.slice(0, -1).concat(id.pts).concat(hd.slice(1)).map(function (kd) { return { x: p(kd.x), y: p(kd.y), z: p(kd.z) }; }), Xb(gb), dd);
} else { var jd = ua(Xa, ed, fd, ib, Qa); Yb(jd, "entre os pontos de luz"); Vb(jd.pts, gb, dd); }
Qb.push(dd);
}
function hc(bd) { return bd && bd.parede && bd.y < ib - 0.05 ? [{ x: p(bd.x), y: p(bd.y + 0.05), z: p(bd.z) }] : []; }
var ic = m((w("alturaInterruptor") || {}).valor, 1.00);
var jc = Jb.length ? { x: Jb.reduce(function (bd, cd) { return bd + cd.pt.x; }, 0) / Jb.length, z: Jb.reduce(function (bd, cd) { return bd + cd.pt.z; }, 0) / Jb.length } : Xa.c;
var kc = cc.map(function (bd) { return bd.no; }).sort(function (bd, cd) { return (Rb[bd].parede ? 1 : 0) - (Rb[cd].parede ? 1 : 0) || ac(Rb[bd], jc) - ac(Rb[cd], jc); })[0];
function lc(bd, cd) {
var dd = cc.filter(function (fd) { return !Rb[fd.no].parede; }); if (!dd.length) return kc;
var ed = dd.filter(function (fd) { return bd.mods.some(function (gd) { return vb[gd.cmd].luminarias.indexOf(fd) >= 0; }); });
return (ed.length ? ed : dd).map(function (fd) { return { no: fd.no, d: Math.round(ac(Rb[fd.no], cd) * 100) }; }).sort(function (fd, gd) { return fd.d - gd.d || (gd.no === kc ? 1 : 0) - (fd.no === kc ? 1 : 0); })[0].no;
}
var mc = [];
Jb.forEach(function (bd, cd) {
var dd = bd.pt, ed = dd.n, fd = Math.atan2(ed.x, ed.z), gd = bd.mods.map(function (Ad) { return Ad.cmd; }), hd = bd.mods.map(function (Ad) { return Ad.esquema; });
var id = hd.every(function (Ad) { return Ad === hd[0]; }), jd = bd.mods.length;
var kd = (id ? { simples: "s", paralelo: "p", intermediario: "i" }[hd[0]] : "m") + jd;
if (kd === "m1") kd = "s1";
var ld = Ob + "-int-" + (cd + 1), md = B(dd, ed, -v(Qa, "fundoCaixa")), nd = jd > m((w("modulosCaixa4x2") || {}).valor, 3) ? "caixa_4x4" : "caixa_4x2", od = Ob + "-cx-s" + (cd + 1), pd = ic;
var qd = dd.adota ? Xa.existentes.filter(function (Ad) { return Ad.id === dd.adota; })[0] : null;
if (qd) {
ld = qd.id; pd = qd.h;
var rd = qd.f.inst || {};
if (n(qd.f.tipoId) !== kd || n(rd.Comandos) !== gd.join(",") || n(rd.Esquemas) !== hd.join(",")) Mb.push({ op: "instancia", id: ld, tipoId: kd, inst: { Comandos: gd.join(","), Esquemas: hd.join(",") }, lig: Oa, ligParte: "interruptor-adotado" });
if (qd.caixa) {
od = qd.caixa.id; md = { x: m(qd.caixa.x, 0), z: m(qd.caixa.z, 0) };
if (qd.caixa.peca !== nd && nd === "caixa_4x4") Mb.push({ op: "peca", id: od, peca: nd, sistema: "eletrica", material: qd.caixa.material || "pvc", x: p(md.x), y: p(m(qd.caixa.y, Ta + pd)), z: p(md.z), rotY: p(m(qd.caixa.rotY, fd)), alturaPiso: p(m(qd.caixa.alturaPiso, pd)), ligAdota: Oa });
Ha.adotadas = (Ha.adotadas || []).concat([od]);
} else Pb({ op: "peca", id: od, peca: nd, sistema: "eletrica", material: "pvc", x: p(md.x), y: p(Ta + pd), z: p(md.z), rotY: p(fd), alturaPiso: p(pd) }, "caixa_interruptor");
Ha.adotadas = (Ha.adotadas || []).concat([ld]);
} else {
Pb({ op: "familia", id: ld, famId: "ra-interruptor", tipoId: kd, x: p(dd.x), y: p(Ta), z: p(dd.z), rotY: p(fd), inst: { Altura_montagem: p(ic), Comandos: gd.join(","), Esquemas: hd.join(",") } }, "interruptor");
Pb({ op: "peca", id: od, peca: nd, sistema: "eletrica", material: "pvc", x: p(md.x), y: p(Ta + ic), z: p(md.z), rotY: p(fd), alturaPiso: p(ic) }, "caixa_interruptor");
}
bd.no = "S" + (cd + 1); bd.fid = ld; bd.C = md; bd.tipoId = kd; bd.caixaId = od;
Rb[bd.no] = { x: md.x, y: Ta + pd, z: md.z, parede: true, n: ed, caixa: od };
mc.push({ id: ld, ponto: dd.rotulo, tipoId: kd, comandos: gd, esquemas: hd, adotado: !!qd });
var sd = lc(bd, md), td = { a: sd, b: bd.no, trechos: [], tipo: "interruptor" }, ud = Rb[sd], vd = { x: p(md.x), y: ib, z: p(md.z) };
if (Hb && sb.some(function (Ad) { return $b(Rb[Ad.no], Rb[bd.no]); })) td.existente = true;
else if (eb === "parede") {
var wd = Aa(Xa, { x: ud.x, z: ud.z }, { x: md.x, z: md.z }, Qa);
var xd = hc(ud).concat([{ x: ud.x, y: ib, z: ud.z }, { x: wd[0].x, y: ib, z: wd[0].z }, { x: wd[0].x, y: qb, z: wd[0].z }]).concat(wd.slice(1).map(function (Ad) { return { x: Ad.x, y: qb, z: Ad.z }; })).concat([{ x: md.x, y: p(Ta + pd + 0.05), z: md.z }]);
Vb(xd.map(function (Ad) { return { x: p(Ad.x), y: p(Ad.y), z: p(Ad.z) }; }), function (Ad, Bd) { return Math.abs(Ad.y - Bd.y) > 0.05 ? "parede" : (Ad.y === ib && Bd.y === ib ? gb : "parede"); }, td);
} else {
var yd = ua(Xa, ud, vd, ib, Qa, ed); Yb(yd, "até o interruptor " + dd.rotulo);
var zd = [vd, { x: p(md.x), y: p(Ta + pd + 0.05), z: p(md.z) }];
sa(Xa, zd[0], zd[1], Qa).forEach(function (Ad) { Ha.avisos.push("a descida do interruptor " + dd.rotulo + " cruza " + Ad.tipo + " " + Ad.id + " — mude o ponto"); });
Vb(hc(ud).concat(yd.pts).concat(zd.slice(1)), Xb(gb), td);
}
Qb.push(td);
});
function nc(bd, cd) { for (var dd = 0.15; dd <= 0.851; dd += 0.1) if (oc(bd.x + (cd.x - bd.x) * dd, bd.z + (cd.z - bd.z) * dd)) return true; return false; }
function oc(bd, cd) { return Xa.vaos.some(function (dd) { var ed = (bd - dd.D.x) * dd.ux.x + (cd - dd.D.z) * dd.ux.z, fd = Math.abs((bd - dd.D.x) * dd.nR.x + (cd - dd.D.z) * dd.nR.z); return fd < dd.esp + 0.05 && Math.abs(ed) < dd.W / 2 + m(dd.batente, 0) + 0.03; }); }
bc.forEach(function (bd) {
var cd = Rb[bd.no], dd = wb.filter(function (nd) { return vb[nd].luminarias.indexOf(bd) >= 0; })[0];
var ed = Jb.filter(function (nd) { return nd.no && nd.mods.some(function (od) { return od.cmd === dd && od.esquema === "simples"; }); })
.map(function (nd) { var od = Rb[nd.no]; return { cx: nd, S: od, d: Math.sqrt(Math.pow(od.x - cd.x, 2) + Math.pow(od.z - cd.z, 2)) }; })
.filter(function (nd) { return nd.d <= 1.5 && cd.y > nd.S.y + 0.15 && !oc(cd.x, cd.z) && !nc(nd.S, cd); }).sort(function (nd, od) { return nd.d - od.d; })[0];
if (!ed) {
var fd = null; dc.forEach(function (nd) { var od = $b(Rb[nd], cd) ? 0 : ac(Rb[nd], cd); if (!fd || od < fd.d) fd = { a: nd, d: od }; });
gc(fd.a, bd.no); dc.push(bd.no); return;
}
bd.viaInt = ed.cx.no;
var gd = ed.S, hd = { a: ed.cx.no, b: bd.no, trechos: [], tipo: "luz", viaInt: true };
if ($b(gd, cd)) hd.existente = true;
else {
var id = gd.n || { x: 0, z: 1 }, jd = { x: id.z, z: -id.x }, kd = (cd.x - gd.x) * jd.x + (cd.z - gd.z) * jd.z < 0 ? -1 : 1;
var ld = { x: gd.x + kd * jd.x * 0.03, y: gd.y, z: gd.z + kd * jd.z * 0.03 };
var md = Math.sqrt(Math.pow(cd.x - ld.x, 2) + Math.pow(cd.z - ld.z, 2)) < 0.25 && cd.y - gd.y > 0.60;
Vb([ld, { x: cd.x, y: md ? gd.y + 0.25 : gd.y, z: cd.z }, { x: cd.x, y: cd.y - 0.05, z: cd.z }].map(function (nd) { return { x: p(nd.x), y: p(nd.y), z: p(nd.z) }; }), "parede", hd);
}
Qb.push(hd);
});
if (!bb) Xa.existentes.forEach(function (bd) {
if (cb[bd.id]) return;
if (bd.auto) {
Mb.push({ op: "apagar", id: bd.id, lig: Oa, ligParte: "substituido" });
if (bd.caixa) Mb.push({ op: "apagar", id: bd.caixa.id, lig: Oa, ligParte: "substituido" });
Ha.avisos.push("o interruptor " + bd.id + " (do \"Lançar pontos elétricos\") não entra na regra escolhida: saiu, com a caixa");
} else Ha.avisos.push("o interruptor " + bd.id + " (posto à mão) ficou fora da regra escolhida e sem comando: apague-o, ou religue com a regra \"os que existem\"");
});
var pc = [], qc = null;
ka(Ka, La, Ta).forEach(function (bd) { pc.push({ tipo: "quadro", id: bd.f.id, p: { x: bd.con.x, y: bd.con.y, z: bd.con.z } }); });
if (fb !== "piso") Bb.forEach(function (bd) { if (bd.entrada && Math.abs(m(bd.entrada.y, 0) - ib) < 1.0 && bd.circuito && (Fb ? bd.circuito === Fb : (Cb[bd.circuito] || 0) + Ab <= Db)) pc.push({ tipo: "ligacao", id: bd.id, circuito: bd.circuito, nome: bd.nomeAmb, p: bd.entrada }); });
var rc = fb === "piso" && Jb.length ? Jb[0].no : null, sc = null;
pc.forEach(function (bd) { var cd = rc ? Rb[rc] : cc.map(function (ed) { return Rb[ed.no]; }).sort(function (ed, fd) { return x(ed, bd.p) - x(fd, bd.p); })[0]; var dd = x(cd, bd.p); if (!sc || dd < sc.d - 1e-6 || (Math.abs(dd - sc.d) < 1e-6 && bd.tipo === "ligacao")) sc = { F: bd, d: dd, de: cd }; });
if (!rc) rc = sc ? cc.map(function (bd) { return bd.no; }).sort(function (bd, cd) { return x(Rb[bd], sc.F.p) - x(Rb[cd], sc.F.p); })[0] : (Xa.entrada ? cc.map(function (bd) { return bd.no; }).sort(function (bd, cd) { return x(Rb[bd], Xa.entrada.D) - x(Rb[cd], Xa.entrada.D); })[0] : sb[0].no);
var tc = Rb[rc], uc = { a: rc, b: "SRC", trechos: [], tipo: "alimentacao" };
if (sc && sc.F.tipo === "ligacao") qc = sc.F.circuito;
else { var vc = Object.keys(Cb).filter(function (bd) { return Cb[bd] + Ab <= Db; }).sort(); qc = vc[0] || ("C" + (Object.keys(Cb).reduce(function (bd, cd) { return Math.max(bd, m(cd.replace(/\D/g, ""), 0)); }, 0) + 1)); }
if (Fb) qc = Fb;
var wc = { tipo: sc ? sc.F.tipo : "espera", alvo: sc ? sc.F.id : null };
var xc = !!(Hb && Hb.qd != null && sb.some(function (bd) { return _b(Rb[bd.no]).indexOf(Hb.qd) >= 0; }));
var yc = Qa.alimentacao === "projeto" || (!Qa.alimentacao && !!Eb && !!(Pa.alimentacao && Pa.alimentacao.tipo === "projeto"));
if (xc || yc) {
wc = { tipo: xc ? "existente" : "projeto", alvo: Gb ? Gb.id : null }; uc.existente = true;
Ha.decisoes.push(xc ? "Alimentação: a sala já chega ao quadro pelo eletroduto do projeto dos circuitos (circuito " + qc + ") — nada novo traçado." :
"Alimentação: o tronco do quadro até esta sala é do projeto dos circuitos (Instalações › Circuitos e quadro, circuito " + qc + ").");
} else if (fb === "piso") {
var zc = sc && sc.F.tipo === "quadro" ? sc.F.p : (Xa.entrada ? B(B(Xa.entrada.D, Xa.entrada.nR, -(Xa.entrada.esp / 2 + v(Qa, "esperaFora"))), Xa.entrada.ux, 0) : null);
if (!zc) Ha.pendencias.push({ chave: "alimentacao", motivo: "sem quadro e sem porta de entrada: não há para onde levar a alimentação pelo piso", ids: [Ma.id] });
else {
var Ac = ua(Xa, { x: tc.x, z: tc.z }, { x: zc.x, z: zc.z }, rb, Qa);
var Bc = [{ x: p(tc.x), y: p(tc.y - 0.05), z: p(tc.z) }].concat(Ac.pts);
if (sc) Bc.push({ x: p(zc.x), y: p(zc.y), z: p(zc.z) });
Vb(Bc, function (bd, cd) { return Math.abs(bd.y - cd.y) > 0.05 ? "parede" : "piso"; }, uc, { continua: !sc });
}
} else if (sc) {
var Cc = sc.F.p, Dc = { x: p(Cc.x), y: ib, z: p(Cc.z) }, Ec = ua(Xa, tc, Dc, ib, Qa); Yb(Ec, "da alimentação");
var Fc = fb === "parede" ? null : hc(tc).concat(Ec.pts);
if (fb === "parede") { var Gc = Aa(Xa, { x: tc.x, z: tc.z }, { x: Cc.x, z: Cc.z }, Qa); Fc = [{ x: tc.x, y: ib, z: tc.z }, { x: Gc[0].x, y: ib, z: Gc[0].z }, { x: Gc[0].x, y: qb, z: Gc[0].z }].concat(Gc.slice(1).map(function (bd) { return { x: bd.x, y: qb, z: bd.z }; })).concat([{ x: Cc.x, y: qb, z: Cc.z }]).map(function (bd) { return { x: p(bd.x), y: p(bd.y), z: p(bd.z) }; }); }
if (Math.abs(Cc.y - Fc[Fc.length - 1].y) > 0.01) Fc.push({ x: p(Cc.x), y: p(Cc.y), z: p(Cc.z) });
Vb(Fc, function (bd, cd) { return Math.abs(bd.y - cd.y) > 0.05 && Math.abs(bd.x - cd.x) < 0.01 && Math.abs(bd.z - cd.z) < 0.01 ? (sc.F.tipo === "ligacao" ? gb : "parede") : (bd.y === ib ? gb : "parede"); }, uc);
Ha.decisoes.push(sc.F.tipo === "quadro" ? "Alimentação: do quadro " + sc.F.id + " (circuito " + qc + ")." : "Alimentação: do ponto de luz do " + sc.F.nome + " (mesmo circuito " + qc + ", a carga somada cabe em " + Db + " VA).");
} else if (Xa.entrada) {
var Hc = B(Xa.entrada.D, Xa.entrada.nR, -(Xa.entrada.esp / 2 + v(Qa, "esperaFora"))), Ic = ua(Xa, tc, Hc, ib, Qa); Yb(Ic, "da espera");
Vb(hc(tc).concat(Ic.pts), Xb(gb), uc, { continua: true });
Ha.decisoes.push("Sem quadro no modelo: a alimentação do circuito " + qc + " ficou em ESPERA logo depois da porta de entrada (" + Xa.entrada.id + "), \"continua\" até o quadro. Ponha o quadro e religue para ela ir até ele.");
} else Ha.pendencias.push({ chave: "alimentacao", motivo: "sem quadro no modelo e sem porta de entrada: a alimentação do " + Xa.nome + " ficou sem destino — ponha o quadro de distribuição", ids: [Ma.id] });
Qb.push(uc);
var Jc = {}; Qb.forEach(function (bd, cd) { if (bd.a === bd.b) return; (Jc[bd.a] = Jc[bd.a] || []).push({ to: bd.b, i: cd }); (Jc[bd.b] = Jc[bd.b] || []).push({ to: bd.a, i: cd }); });
var Kc = { SRC: null }, Lc = ["SRC"], Mc = {};
while (Lc.length) { var Nc = Lc.shift(); l(Jc[Nc]).forEach(function (bd) { if (Kc[bd.to] === undefined) { Kc[bd.to] = Nc; Mc[bd.to] = bd.i; Lc.push(bd.to); } }); }
function Oc(bd, cd) { var dd = [], ed = bd; while (ed != null) { dd.push(ed); ed = Kc[ed]; } var fd = [], gd = cd; while (gd != null && dd.indexOf(gd) < 0) { fd.push(gd); gd = Kc[gd]; } var hd = gd, id = []; ed = bd; while (ed !== hd && ed != null) { id.push(Mc[ed]); ed = Kc[ed]; } fd.forEach(function (jd) { id.push(Mc[jd]); }); return id; }
var Pc = Qb.map(function () { return []; });
function Qc(bd, cd, dd) { if (Kc[bd] === undefined || Kc[cd] === undefined) return; Oc(bd, cd).forEach(function (ed) { if (ed != null && Pc[ed].indexOf(dd) < 0) Pc[ed].push(dd); }); }
Jb.forEach(function (bd) { if (bd.mods.some(function (cd) { return cd.esquema === "simples" || (cd.esquema === "paralelo" && cd.ordem === 0); })) Qc("SRC", bd.no, "F"); });
sb.forEach(function (bd) { Qc("SRC", bd.no, "N"); Qc("SRC", bd.no, "T"); });
wb.forEach(function (bd, cd) {
var dd = vb[bd], ed = null; dd.rot = "R" + (cd + 1);
Jb.reduce(function (fd, gd) { return fd.concat(gd.mods.filter(function (hd) { return hd.cmd === bd; }).map(function (hd) { return { no: gd.no, j: m(hd.ordem, 0) }; })); }, []).sort(function (fd, gd) { return fd.j - gd.j; }).forEach(function (fd) {
if (ed) { Qc(ed.no, fd.no, dd.rot + "a" + fd.j); Qc(ed.no, fd.no, dd.rot + "b" + fd.j); }
ed = fd;
});
if (ed) dd.luminarias.forEach(function (fd) { Qc(ed.no, fd.no, dd.rot); });
});
var Rc = Object.keys(Xa.encosta).sort();
if (Rc.length) Ha.avisos.push("o eletroduto encosta em " + (Rc.length === 1 ? "tubo de outra instalação (" : Rc.length + " tubos de outra instalação (") + Rc.slice(0, 3).join(", ") + (Rc.length > 3 ? "…" : "") + ") e não há folga para passar por cima nem por baixo — desvie um dos dois");
var Sc = j(); if (Sc && Sc.pontaNaSanca) sb.forEach(function (bd) { if (bd.yCx != null) Sc.pontaNaSanca(Mb, [Rb[bd.no].x, bd.yCx, Rb[bd.no].z]); });
var Tc = m((w("secaoIluminacao") || {}).valor, 1.5), Uc = {}, Vc = { fase: 0, neutro: 0, retorno: 0, terra: 0 };
function Wc(bd) { return bd === "F" ? "fase" : (bd === "N" ? "neutro" : (bd === "T" ? "terra" : "retorno")); }
Qb.forEach(function (bd, cd) {
var dd = Pc[cd].slice(); if (bd.tipo === "descida") dd = (function () { var hd = sb.filter(function (jd) { return jd.no === bd.a; })[0], id = hd ? vb[wb.filter(function (jd) { return vb[jd].luminarias.indexOf(hd) >= 0; })[0]] : null; return ["N", "T"].concat(id ? [id.rot] : []); })();
var ed = dd.length, fd = ma(ed, Tc);
var gd = bd.trechos.some(function (hd) { return hd.aplicacao === "laje" || hd.aplicacao === "piso"; });
bd.trechos.forEach(function (hd) {
var id = Za[hd.id], jd = id && Math.abs(id.p1.x - hd.p1.x) + Math.abs(id.p1.y - hd.p1.y) + Math.abs(id.p1.z - hd.p1.z) + Math.abs(id.p2.x - hd.p2.x) + Math.abs(id.p2.y - hd.p2.y) + Math.abs(id.p2.z - hd.p2.z) < 0.003 ? m(id.dn, 0) : 0;
hd.dn = Math.max(fd, jd); hd.material = gd ? "elet_corrugado_ref" : "elet_corrugado"; var kd = Math.sqrt(Math.pow(hd.p2.x - hd.p1.x, 2) + Math.pow(hd.p2.y - hd.p1.y, 2) + Math.pow(hd.p2.z - hd.p1.z, 2));
var ld = {}; dd.forEach(function (md) { var nd = Wc(md); ld[nd] = (ld[nd] || 0) + 1; Vc[nd] += kd; });
Uc[hd.id] = { secao: Tc, condutores: dd, porFuncao: ld, n: ed };
});
});
Object.keys(Vc).forEach(function (bd) { Vc[bd] = p(Vc[bd]); });
Ha.fiacao = { porTrecho: Uc, totais: Vc, secao: Tc, metrosCabo: p(Vc.fase + Vc.neutro + Vc.retorno + Vc.terra) };
sb.forEach(function (bd) {
var cd = wb.filter(function (id) { return vb[id].luminarias.indexOf(bd) >= 0; })[0], dd = { Comando: cd, Circuito: cd, Circuito_quadro: qc };
if (bd.inst.Altura_montagem != null) dd.Altura_montagem = bd.inst.Altura_montagem;
var ed = bd.f.inst || {};
if (!Fb) {
var fd = n(ed.Circuito_quadro), gd = n(ed.Circuito);
if (fd && fd !== n(Pa.circuito)) dd.Circuito_quadro = fd;
else if (!fd && gd && !/^cmd-/.test(gd) && gd !== n(ed.Comando)) dd.Circuito_quadro = gd;
}
var hd = Object.keys(dd).some(function (id) { return ed[id] !== dd[id]; });
if (hd) Mb.unshift({ op: "instancia", id: bd.f.id, inst: dd, lig: Oa, ligParte: "luminaria" });
l(bd.lados).forEach(function (id) {
var jd = id.f.inst || {}, kd = { Comando: dd.Comando, Circuito: dd.Circuito, Circuito_quadro: dd.Circuito_quadro };
if (Object.keys(kd).some(function (ld) { return jd[ld] !== kd[ld]; })) Mb.unshift({ op: "instancia", id: id.f.id, inst: kd, lig: Oa, ligParte: "luminaria" });
});
});
var Xc = wb.map(function (bd) { var cd = vb[bd]; return { id: bd, nome: cd.nome, esquema: cd.esquema, interruptores: cd.pontos.map(function (dd) { return dd.caixa.fid; }).filter(Boolean), retorno: cd.rot }; });
var Yc = { op: "ligEletrica", id: Oa, amb: Ma.id, nomeAmb: Xa.nome, caminho: Ra, regra: { pontos: o(Sa.pontos) }, comandos: Xc, circuito: qc, circuitoOrigem: Fb ? "projeto" : "provisorio", cargaVA: Math.round(Ab),
alimentacao: wc, entrada: { x: p(tc.x), y: p(tc.y), z: p(tc.z), no: rc }, secao: Tc, fiacao: {}, versao: 1 };
if (Sa.texto || Qa.texto) Yc.regra.texto = n(Sa.texto || Qa.texto).slice(0, 200);
Object.keys(Uc).forEach(function (bd) { Yc.fiacao[bd] = { n: Uc[bd].n, c: Uc[bd].condutores.join(" ") }; });
Ha.registro = Yc;
var Zc = {};
l(Ka.instalacoes && Ka.instalacoes.trechos).forEach(function (bd) { Zc[bd.id] = 1; });
l(Ka.instalacoes && Ka.instalacoes.pecas).forEach(function (bd) { Zc[bd.id] = 1; });
l(Ka.familias).forEach(function (bd) { Zc[bd.id] = 1; });
var _c = [], $c = {};
Ja.forEach(function (bd) { if (bd && bd.lig === Oa && bd.id != null && (bd.op === "trecho" || bd.op === "peca" || bd.op === "familia") && Zc[bd.id] && !$c[bd.id]) { $c[bd.id] = 1; _c.push({ op: "apagar", id: bd.id, lig: Oa, ligParte: "religar" }); } });
Object.keys(Zc).forEach(function (bd) { if (Ya(bd) && !$c[bd]) { $c[bd] = 1; _c.push({ op: "apagar", id: bd, lig: Oa, ligParte: "religar" }); } });
Ha.ops = _c.concat(Mb).concat([Yc]);
Ha.ok = true;
Ha.comandos = Xc.map(function (bd) { var cd = vb[bd.id]; return { id: bd.id, nome: bd.nome, esquema: bd.esquema, luminarias: cd.luminarias.map(function (dd) { return dd.f.id; }), interruptores: bd.interruptores, retorno: cd.rot }; });
Ha.pontos = Jb.map(function (bd) { return { id: bd.fid, rotulo: bd.pt.rotulo, x: bd.pt.x, z: bd.pt.z, tipoId: bd.tipoId, ladoMacaneta: bd.pt.ladoMacaneta !== false, modulos: bd.mods.map(function (cd) { return { comando: cd.cmd, nome: vb[cd.cmd].nome, esquema: cd.esquema }; }) }; });
Ha.interruptores = mc;
var ad = { simples: "simples (1 interruptor)", paralelo: "paralelo / three-way (2 interruptores)", intermediario: "paralelo + intermediário / four-way (" };
Ha.comandos.forEach(function (bd) {
var cd = vb[bd.id].pontos.length;
Ha.esquema.push(bd.nome + " — " + (bd.esquema === "intermediario" ? ad.intermediario + cd + " interruptores)" : ad[bd.esquema]) + ": " + bd.luminarias.length + " luminária(s); comandada de " +
vb[bd.id].pontos.map(function (dd) { return dd.caixa.pt.rotulo + " [" + dd.esquema + "]"; }).join(" ↔ ") + ". " + za(bd.esquema, cd));
});
Ha.esquema.push("Circuito " + qc + " (iluminação, " + String(Tc).replace(".", ",") + " mm²): fase, neutro e terra da " + (wc.tipo === "quadro" ? "saída do quadro" : (wc.tipo === "ligacao" ? "caixa do ponto de luz vizinho" : "espera")) + " até a caixa de entrada; neutro e terra seguem a cada ponto de luz.");
["alturaInterruptor", "distBatente", "secaoIluminacao", "dnPorCondutores", "cargaMinima", "limiteCircuito"].forEach(function (bd) { var cd = w(bd); if (cd) Ha.normas.push({ id: bd, valor: cd.valor != null ? cd.valor : (cd.va || null), tipo: cd.tipo, item: cd.item, fonte: cd.fonte }); });
Ha.normas.filter(function (bd) { return bd.tipo === "sem-fonte-conferir"; }).forEach(function (bd) { Ha.pendencias.push({ chave: "norma." + bd.id, motivo: "valor sem fonte normativa conferida: " + bd.item + " — conferir na edição vigente da NBR 5410 antes de memorial assinado", conferir: true }); });
return Ha;
}
function za(Ga, Ha) {
if (Ga === "simples") return "Fase no interruptor; o retorno volta à luminária.";
if (Ga === "paralelo") return "Fase no comum do 1º interruptor; 2 retornos de paralelo entre os dois; o comum do 2º devolve o retorno à luminária.";
return "Fase no comum do 1º paralelo; os " + (Ha - 2) + " intermediário(s) cruzam os 2 retornos de paralelo; o comum do último paralelo devolve o retorno à luminária.";
}
function Aa(Ga, Ha, Ia, Ja) {
var Ka = Ga.amb.calc.contorno.map(function (Za) { return { x: Za.x, z: Za.z }; }), La = Ka.length;
function Ma(Za) { var _a = null, $a = 0; for (var ab = 0; ab < La; ab++) { var bb = Ka[ab], cb = Ka[(ab + 1) % La], db = C(Za, bb, cb); if (!_a || db.d < _a.d) _a = { d: db.d, i: ab, s: $a + db.s, q: db.q }; $a += x(bb, cb); } _a.tot = $a; return _a; }
var Na = Ma(Ha), Oa = Ma(Ia), Pa = Na.tot, Qa = [0]; for (var Ra = 1; Ra < La; Ra++) Qa.push(Qa[Ra - 1] + x(Ka[Ra - 1], Ka[Ra]));
var Sa = ((Oa.s - Na.s) % Pa + Pa) % Pa, Ta = [Na.q], Ua, Va, Wa;
if (Sa <= Pa / 2) { for (Ua = 1; Ua <= La; Ua++) { Va = (Na.i + Ua) % La; Wa = ((Qa[Va] - Na.s) % Pa + Pa) % Pa; if (Wa >= Sa - 1e-9) break; Ta.push(Ka[Va]); } }
else { var Xa = Pa - Sa; for (Ua = 0; Ua < La; Ua++) { Va = ((Na.i - Ua) % La + La) % La; Wa = ((Na.s - Qa[Va]) % Pa + Pa) % Pa; if (Wa >= Xa - 1e-9) break; Ta.push(Ka[Va]); } }
Ta.push(Oa.q);
var Ya = v(Ja, "fundoCaixa");
return Ta.map(function (Za) { var _a = { x: 0, z: 0 }; Ga.arestas.forEach(function ($a) { if (C(Za, $a.a, $a.b).d < 0.01) { _a.x -= $a.n.x * Ya; _a.z -= $a.n.z * Ya; } }); return { x: p(Za.x + _a.x), z: p(Za.z + _a.z) }; });
}
function Ba(Ga, Ha) {
var Ia = l(Ga && Ga.instalacoes && Ga.instalacoes.ligacoes), Ja = {}, Ka = [];
function La(Ma) { if (!Ja[Ma]) { Ja[Ma] = { id: Ma, nome: Ma, ambiente: null, esquema: null, luminarias: [], interruptores: [] }; Ka.push(Ja[Ma]); } return Ja[Ma]; }
Ia.forEach(function (Ma) { l(Ma.comandos).forEach(function (Na) { var Oa = La(Na.id); Oa.nome = Na.nome || Na.id; Oa.ambiente = Ma.amb; Oa.esquema = Na.esquema; }); });
l(Ga && Ga.familias).forEach(function (Ma) {
var Na = Ma.inst || {}, Oa = null, Pa = null;
if (Na.Comando || Na.Circuito) { Oa = E(Ha, Ma); Pa = Oa && Oa.mep ? Oa.mep.peca : (/lumin/.test(n(Ma.famId)) ? "luminaria" : null); }
if ((Pa === "luminaria") && (Na.Comando || Na.Circuito)) La(n(Na.Comando || Na.Circuito)).luminarias.push(Ma.id);
if (Na.Comandos) n(Na.Comandos).split(",").forEach(function (Qa, Ra) { Qa = Qa.trim(); if (Qa) La(Qa).interruptores.push({ id: Ma.id, modulo: Ra }); });
});
return Ka;
}
function Ca(Ga) {
var Ha = l(Ga && Ga.instalacoes && Ga.instalacoes.ligacoes), Ia = {}, Ja = {};
l(Ga && Ga.instalacoes && Ga.instalacoes.trechos).forEach(function (Ka) { Ia[Ka.id] = Ka; });
Ha.forEach(function (Ka) {
Object.keys(Ka.fiacao || {}).forEach(function (La) {
var Ma = Ia[La], Na = Ka.fiacao[La]; if (!Ma || !Na) return;
var Oa = String(m(Ka.secao, 1.5)), Pa = m(Ma.comprimentoReal, m(Ma.comprimento, 0)), Qa = Ja[Oa] || (Ja[Oa] = { secao: m(Oa, 1.5), material: "cobre_450_750", metros: 0, porFuncao: { fase: 0, neutro: 0, retorno: 0, terra: 0 }, trechos: [], ligacoes: [] });
n(Na.c).split(" ").forEach(function (Ra) { if (!Ra) return; var Sa = Ra === "F" ? "fase" : (Ra === "N" ? "neutro" : (Ra === "T" ? "terra" : "retorno")); Ja[Oa].porFuncao[Sa] = p(Ja[Oa].porFuncao[Sa] + Pa); });
Qa.metros = p(Qa.metros + Pa * m(Na.n, 0)); Qa.trechos.push(La); if (Qa.ligacoes.indexOf(Ka.id) < 0) Qa.ligacoes.push(Ka.id);
});
});
return Object.keys(Ja).sort().map(function (Ka) { return Ja[Ka]; });
}
function Da(Ga, Ha, Ia) {
var Ja = "lig-" + Ia, Ka = {}, La = [], Ma = {};
l(Ga.instalacoes && Ga.instalacoes.trechos).concat(l(Ga.instalacoes && Ga.instalacoes.pecas)).concat(l(Ga.familias)).forEach(function (Pa) { Ka[Pa.id] = 1; });
wa(Ha).forEach(function (Pa) { if (Pa && Pa.lig === Ja && Pa.id != null && (Pa.op === "trecho" || Pa.op === "peca" || Pa.op === "familia") && Ka[Pa.id] && !Ma[Pa.id]) { Ma[Pa.id] = 1; La.push({ op: "apagar", id: Pa.id }); } });
Object.keys(Ka).forEach(function (Pa) { if (Pa.indexOf(Ja + "-") === 0 && !Ma[Pa]) { Ma[Pa] = 1; La.push({ op: "apagar", id: Pa }); } });
var Na = wa(Ha), Oa = {};
Na.forEach(function (Pa, Qa) {
if (!Pa || Pa.op !== "apagar" || Pa.lig !== Ja || Pa.ligParte !== "substituido" || Pa.id == null || Ka[Pa.id] || Oa[Pa.id]) return;
var Ra = null, Sa;
for (Sa = Qa - 1; Sa >= 0 && !Ra; Sa--) { var Ta = Na[Sa]; if (Ta && String(Ta.id) === String(Pa.id) && (Ta.op === "familia" || Ta.op === "peca") && !Ta.lig) Ra = { op: o(Ta), j: Sa }; }
if (!Ra) return;
for (Sa = Ra.j + 1; Sa < Qa; Sa++) { var Ua = Na[Sa]; if (Ua && Ua.op === "instancia" && String(Ua.id) === String(Pa.id) && !Ua.lig) { if (Ua.tipoId != null) Ra.op.tipoId = Ua.tipoId; Ra.op.inst = Ra.op.inst || {}; Object.keys(Ua.inst || {}).forEach(function (Va) { Ra.op.inst[Va] = Ua.inst[Va]; }); } }
delete Ra.op.ligAdota; Oa[Pa.id] = 1; La.push(Ra.op);
});
La.push({ op: "apagar", id: Ja });
return { id: "desligar", texto: "Tirar a ligação elétrica do ambiente (interruptores, caixas e eletrodutos dela)", ops: La };
}
function Ea(Ga, Ha, Ia) {
var Ja = [], Ka = c();
var La = Ka && Ka.rede ? Ka.rede(Ga, Ha) : null;
function Ma(Xa, Ya, Za, _a, $a, ab) { Ja.push({ id: Xa + ":" + _a.join(","), tipo: Xa, gravidade: Ya, texto: Za, ids: _a, ponto: $a ? { x: p($a.x), y: p($a.y), z: p($a.z) } : null, solucoes: ab || [] }); }
function Na(Xa, Ya) { var Za = ya({ ops: Ia, estado: Ga, avaliarFam: Ha, ambiente: Xa, config: Ya }); return Za.ok ? { id: "religar", texto: "Refazer a ligação do ambiente" + (Ya && Ya.caminho ? " (" + Ya.caminho + ")" : ""), ops: Za.ops } : null; }
var Oa = l(Ga && Ga.instalacoes && Ga.instalacoes.ligacoes), Pa = Ba(Ga, Ha);
var Qa = {}; if (La) La.ligacoes.forEach(function (Xa) { if (Xa.famInst != null) Qa[Xa.famInst] = 1; });
function Ra(Xa, Ya) {
var Za = (Ka && Ka.conectoresDe ? Ka.conectoresDe(Ya, Xa) : []).filter(function (eb) { return eb.sistema === "eletrica"; })[0], _a = m(Xa.y, 0), $a = null;
if (!Za) return null;
var ab = null;
G(Ga).forEach(function (eb) {
if (!y({ x: m(Xa.x, 0), z: m(Xa.z, 0) }, eb.calc.contorno)) return;
var fb = m(eb.calc.base, 0); if (_a < fb - 0.5) return;
if (!ab || fb > m(ab.calc.base, 0)) ab = eb;
});
if (ab) {
var bb = m(ab.calc.base, 0), cb = N(Ga, ab, bb, {});
if (_a <= cb.y + 0.5 && Za.y > cb.y + 0.5) { var db = O(Ga, ab); $a = { amb: ab, nome: n(ab.nome) || ab.id, teto: cb.y, alvo: db && db.cota < cb.y && db.cota > bb ? db.cota : cb.y, ponto: Za.y }; }
}
return $a;
}
var Sa = k(), Ta = {}, Ua = {}; l(Ga && Ga.instalacoes && Ga.instalacoes.pecas).forEach(function (Xa) { if (Xa) Ta[String(Xa.id)] = 1; });
if (Sa && Sa.pontoDaSanca) {
var Va = l(Ga && Ga.familias).filter(function (Xa) { return Xa && Sa.FITA.test(n(Xa.famId)) && n(Xa.inst && Xa.inst.Sanca); });
Ua = Sa.pontoDaSanca(Va.map(function (Xa) { var Ya = H(Ga, { x: m(Xa.x, 0), z: m(Xa.z, 0) }, m(Xa.y, 0) + 1); return { id: String(Xa.id), sanca: n(Xa.inst.Sanca), amb: Ya ? Ya.id : "" }; }), function (Xa) { return !!Ta[Xa + "-cx"]; }).dono;
}
l(Ga && Ga.familias).forEach(function (Xa) {
var Ya = E(Ha, Xa); if (!Ya || !Ya.mep) return;
if (Ua[String(Xa.id)] && Ua[String(Xa.id)] !== String(Xa.id)) return;
var Za = m(Xa.rotY, 0), _a = Ya.mep.peca === "luminaria" ? { x: m(Xa.x, 0), z: m(Xa.z, 0) } : { x: m(Xa.x, 0) + Math.sin(Za) * 0.05, z: m(Xa.z, 0) + Math.cos(Za) * 0.05 };
var $a = H(Ga, _a, m(Xa.y, 0) + 1);
if (Ya.mep.peca === "luminaria") {
var ab = !Qa[Xa.id] ? Ra(Xa, Ya) : null, bb = m(Xa.y, 0);
if (ab) Ma("luminaria_sem_ponto", "erro", "Luminária " + Xa.id + " sem ponto de luz: o ponto dela está a " + q(ab.ponto) + " m, acima do teto do " + ab.nome + " (" + q(ab.teto) + " m), e a ligação do ambiente não sobe até lá — ela não acende. " +
(bb < ab.alvo ? "A cota da família já é " + q(bb) + " m e a altura de montagem soma por cima: use o Corrigir (ponto a " + q(ab.alvo) + " m) e depois refaça a ligação." : "A cota dela (" + q(bb) + " m) passa do teto: se ela é do pavimento de cima, crie o ambiente desse pavimento para a ligação dele a pegar."),
[Xa.id], { x: Xa.x, y: ab.ponto, z: Xa.z }, bb < ab.alvo ? [{ id: "altura-no-teto", texto: "Pôr o ponto da luminária a " + q(ab.alvo) + " m (altura de montagem " + q(ab.alvo - bb) + " m sobre a cota " + q(bb) + " m)", ops: [{ op: "instancia", id: Xa.id, inst: { Altura_montagem: p(ab.alvo - bb) } }] }] : []);
else if (!Qa[Xa.id]) Ma("luminaria_sem_ponto", "erro", "Luminária " + Xa.id + " sem ponto de luz: nenhuma caixa nem eletroduto chega nela — ela não acende.", [Xa.id], { x: Xa.x, y: m(Xa.y, 0) + 2.5, z: Xa.z }, $a ? [Na($a.id)].filter(Boolean) : []);
else if (!n(Xa.inst && (Xa.inst.Comando || Xa.inst.Circuito))) Ma("luminaria_sem_comando", "aviso", "Luminária " + Xa.id + " sem comando: nenhum interruptor a acende.", [Xa.id], { x: Xa.x, y: m(Xa.y, 0) + 2.5, z: Xa.z }, $a ? [Na($a.id)].filter(Boolean) : []);
}
if (Ya.mep.peca === "interruptor" && $a) {
var cb = Q(Ga, Ha, $a).filter(function (eb) { return eb.tipo === "porta" && !eb.correr && eb.abreParaDentro; }), db = { x: m(Xa.x, 0), z: m(Xa.z, 0) };
cb.forEach(function (eb) {
var fb = (db.x - eb.D.x) * eb.ux.x + (db.z - eb.D.z) * eb.ux.z, gb = (db.x - eb.D.x) * eb.nR.x + (db.z - eb.D.z) * eb.nR.z, hb = eb.dob === "fim" ? -1 : 1;
if (gb > eb.esp / 2 + 0.02 || gb < 0) return;
if (fb * hb < 0 && Math.abs(fb) > eb.W / 2 && Math.abs(fb) < eb.W / 2 + eb.W + 0.05) {
var ib = [], jb = Oa.filter(function (pb) { return pb.amb === $a.id; })[0];
if (jb && /^lig-/.test(String(Xa.id))) { var kb = Na($a.id); if (kb) { kb.texto = "Refazer a ligação (o interruptor volta para o lado da maçaneta)"; ib.push(kb); } }
var lb = { arestas: P($a, J(Ga)), vaos: Q(Ga, Ha, $a) }, mb = Z(lb, eb, 1, null);
if (mb.ok) {
var nb = p(Math.atan2(mb.n.x, mb.n.z)), ob = [{ op: "mover", id: Xa.id, cx: mb.x, cz: mb.z }, { op: "instancia", id: Xa.id, rotY: nb }];
Y(Ga, Xa, Ya).forEach(function (pb) {
var qb = {}; Object.keys(pb).forEach(function (rb) { if (rb !== "op") qb[rb] = pb[rb]; });
qb.op = "peca"; qb.x = p(mb.x - mb.n.x * 0.03); qb.z = p(mb.z - mb.n.z * 0.03); qb.rotY = nb;
ob.push({ op: "apagar", id: pb.id }); ob.push(qb);
});
ib.push({ id: "mover", texto: "Mover o interruptor (e a caixa) para o lado da maçaneta — depois rode Circuitos e quadro de novo para o eletroduto chegar nele", ops: ob });
}
Ma("interruptor_atras_porta", "erro", "Interruptor " + Xa.id + " atrás da porta " + eb.id + ": fica do lado da dobradiça, coberto pela folha aberta.", [Xa.id, eb.id], { x: db.x, y: m(Xa.y, 0) + 1.2, z: db.z }, ib);
}
});
}
});
Pa.forEach(function (Xa) {
var Ya = Oa.filter(function (bb) { return bb.amb === Xa.ambiente; })[0];
if (!Xa.luminarias.length && Xa.interruptores.length) Ma("comando_sem_luminaria", "aviso", "Comando \"" + Xa.nome + "\" sem luminária: o interruptor " + Xa.interruptores.map(function (bb) { return bb.id; }).join(", ") + " não acende nada.", Xa.interruptores.map(function (bb) { return bb.id; }), null, Ya ? [Na(Ya.amb), Da(Ga, Ia, Ya.amb)].filter(Boolean) : []);
if (Xa.luminarias.length && !Xa.interruptores.length) {
var Za = Xa.ambiente ? G(Ga).filter(function (bb) { return bb.id === Xa.ambiente; })[0] : null, _a = false;
if (Za) { var $a = P(Za, J(Ga)); _a = !Q(Ga, Ha, Za).concat(R(Ga, Za, $a)).some(function (bb) { return bb.tipo === "porta"; }); }
var ab = Ya && !_a ? [Na(Ya.amb)].filter(Boolean) : [];
if (_a) ab.push({ id: "nota-sem-porta", texto: "O ambiente não tem porta no modelo: lance as portas (Portas e janelas automáticas) e religue, ou clique o ponto do interruptor em Instalações › Ligação da iluminação." });
Ma("comando_sem_interruptor", "erro", "Comando \"" + Xa.nome + "\" sem interruptor: " + Xa.luminarias.length + " luminária(s) sem onde acender" + (_a ? " (o ambiente não tem porta no modelo)" : "") + ".", Xa.luminarias, null, ab);
}
});
var Wa = qa(Ga);
if (Wa.length) l(Ga && Ga.instalacoes && Ga.instalacoes.trechos).forEach(function (Xa) {
if (Xa.sistema !== "eletrica") return;
Wa.forEach(function (Ya) {
if (!ra(Xa.p1, Xa.p2, Ya, u.tolColisao)) return;
var Za = Oa.filter(function (ab) { return ab.fiacao && ab.fiacao[Xa.id]; })[0], _a = [];
if (Za) { ["forro", "parede"].forEach(function (ab) { if (Za.caminho !== ab) { var bb = Na(Za.amb, { caminho: ab }); if (bb) _a.push(bb); } }); var $a = Na(Za.amb); if ($a) _a.unshift($a); }
Ma("eletroduto_cruza_" + Ya.tipo, "erro", "Eletroduto " + Xa.id + " cruza " + (Ya.tipo === "pilar" ? "o pilar " : "a viga ") + Ya.id + ": furo em peça estrutural — desvie ou passe por outro caminho.", [Xa.id, Ya.id], { x: (Xa.p1.x + Xa.p2.x) / 2, y: (Xa.p1.y + Xa.p2.y) / 2, z: (Xa.p1.z + Xa.p2.z) / 2 }, _a);
});
});
return { itens: Ja, total: Ja.length, erros: Ja.filter(function (Xa) { return Xa.gravidade === "erro"; }).length };
}
var Fa = { VERSAO: 1, GEO: u, ligar: ya, desligar: Da, interpretar: ca, comandos: Ba, cabos: Ca, auditar: Ea, rotuloRegra: ea, textoEsquema: za,
_int: { contexto: null, vaos: Q, arestas: P, entradaDe: W, tetoDe: N, forroDe: O, obstaculos: qa, cortaCaixa: ra, cargaMinima: la, dnPara: ma, classe: T, caminhoParede: Aa } };
a.EletIlum = Fa;
if (typeof module !== "undefined" && module.exports) module.exports = Fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
