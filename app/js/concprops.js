/*RA:e26d76b6a90c583f13d9890158a974f9:fc98e863c2d201db608a7c9439f03665*/
(function (a) {
"use strict";
var b = 9.80665;
var c = "ABNT NBR 6120:2019, Tab. 1 (p. 15 do PDF), item 3 Argamassas e concretos — estado endurecido";
var d = 25, e = 24, f = 100;
var g = 1, h = 100;
function i(F, G) { if (a[F]) return a[F]; if (typeof require === "function") { try { return require(G); } catch (H) { } } return null; }
function j(F) { return typeof F === "number" && isFinite(F); }
function k(F, G) { var H = Number(F); return F != null && F !== "" && isFinite(H) ? H : G; }
function l(F) { return Array.isArray(F) ? F : []; }
function m(F) { F = String(F == null ? "" : F).toLowerCase(); return F.normalize ? F.normalize("NFD").replace(/[̀-ͯ]/g, "") : F; }
function n(F, G) { var H = i("ConcDadosCalc", "./concdadoscalc.js"); try { return H && typeof H.v === "function" ? k(H.v(F, G), G) : G; } catch (I) { return G; } }
function o() { return n("pesoConcretoArmado", d); }
function p() { return n("pesoConcretoSimples", e); }
function q() {
var F = i("ConcDados", "./concdados.js"), G = F && F.criterios && F.criterios.taxaAcoKgM3;
return G && j(G.valor) && G.valor > 0 ? G.valor : f;
}
function r() { var F = i("ConcDadosCalc", "./concdadoscalc.js"); try { return F && typeof F.v === "function" ? k(F.v("acoPerdaFracao", 0.10), 0.10) : 0.10; } catch (G) { return 0.10; } }
function s(F) {
var G = m(F);
return /(^|[^a-z])concreto (simples|magro|nao armado)/.test(G) || /plain concrete|lean concrete/.test(G);
}
function t(F, G) {
if (!F || typeof F !== "object") return null;
var H = F.tipo;
if (H === "viga" || H === "pilar") {
if ((F.material || "concreto") !== "concreto") return null;
if (F.perfil && F.perfil.cat) return null;
} else if (H !== "laje" && H !== "fundacao") return null;
var I = F.concretoSimples === true || s(G && G.nomeMaterial);
return { papel: H, simples: I, rotulo: I ? "Concreto simples" : "Concreto armado" };
}
function u(F) { var G = k(F, null); return G != null && G >= g && G <= h ? G : null; }
function v(F, G, H) {
H = H || {};
var I = u(F && F.params && F.params.pesoEsp);
if (I != null) return { kNm3: I, origem: "peça", ref: "informado para esta peça" };
var J = u(H.tipoValores && H.tipoValores.pesoEsp);
if (J != null) return { kNm3: J, origem: "tipo", ref: "informado no tipo da peça" };
var K = H.usuario && u(H.usuario.kNm3);
if (K != null) return { kNm3: K, origem: "material", ref: (H.usuario.ref ? String(H.usuario.ref) : "informado para o material \"" + G.rotulo + "\" (painel Peso das peças)") };
return { kNm3: G.simples ? p() : o(), origem: "norma", ref: c + (G.simples ? " — concreto simples" : " — concreto armado") };
}
function w(F) { return F * 1000 / b; }
function x(F, G, H) {
if ((F.tipo === "viga" || F.tipo === "pilar") && G.sec && G.sec.ok && j(G.sec.area) && G.m && j(G.m.comprimento) && G.m.comprimento > 0) return G.sec.area * G.m.comprimento;
return H;
}
function y(F) {
var G = l(F && F.uniaoGeo).filter(function (H) { return H && k(H.volume, 0) > 1e-9; });
return G.length ? " Peça unida a " + G.length + " peça(s) (" + G.map(function (H) { return String(H.com); }).join(", ") + "): a união desconta o volume, não a face — área a maior." : "";
}
var z = {
viga: "2 laterais + fundo (o topo fica sob a laje ou o contrapiso)",
pilar: "todas as laterais (perímetro da seção × comprimento)",
laje: "o fundo (o forro); o topo leva contrapiso ou impermeabilização",
fundacao: "as laterais moldadas (enterradas: não se pinta; vale para a fôrma)"
};
function A(F, G, H, I) {
var J = I.m || {};
if (G.simples) return { kg: 0, taxa: 0, calculado: false, estimado: false, texto: "concreto simples: sem armadura" };
if (F.tipo === "fundacao") {
var K = j(J.aco) ? J.aco : null, L = k(F.taxaAco, null);
if (K != null && H > 0) return { kg: K, taxa: K / H, calculado: false, estimado: true, texto: "estimativa pela taxa de aço da fundação (" + B(L != null ? L : K / H, 1) + " kg/m³) — a fundação não passa pelo Calcular" };
}
var M = I.concAco;
if (M && j(M.kg) && M.kg >= 0 && H > 0) {
return { kg: M.kg, taxa: M.kg / H, calculado: true, estimado: false,
texto: "calculado (Calcular + detalhamento " + (M.rotulo ? M.rotulo + ", " : "") + B(M.posicoes || 0, 0) + " posições, líquido, sem a perda de " + B(r() * 100, 0) + " %)" };
}
var N = j(I.concTaxa) && I.concTaxa > 0 ? I.concTaxa : q(), O = M && M.motivo ? " — " + M.motivo : "";
if (F.tipo === "fundacao") return { kg: H * N, taxa: N, calculado: false, estimado: true,
texto: "Aço estimado pela taxa " + B(N, 0) + " kg/m³ (estimativa — a fundação não passa pelo Calcular; informe a taxa de aço da fundação)" };
return { kg: H * N, taxa: N, calculado: false, estimado: true,
texto: "Aço estimado pela taxa " + B(N, 0) + " kg/m³ (estimativa — calcule a estrutura)" + O };
}
function B(F, G) { return (+F).toFixed(G == null ? 2 : G).replace(".", ","); }
function C(F) {
if (!F || !F.el) return null;
var G = F.el, H = t(G, { nomeMaterial: F.materialNome });
if (!H) return null;
var I = F.m || {}, J = j(I.volume) ? I.volume : null;
var K = F.gamaUsuario;
if (K === undefined && typeof F.pesoUsuarioDe === "function") { try { K = F.pesoUsuarioDe(H.rotulo); } catch (O) { K = null; } }
var L = v(G, H, { tipoValores: F.tipo && F.tipo.valores, usuario: K });
var M = { papel: H.papel, simples: H.simples, material: H.rotulo, gama: L, volume: J, volumeNominal: null,
pesoKN: null, pesoKg: null, pesoT: null, pesoNominalKg: null, pesoNominalKN: null,
areaForma: j(I.areaForma) ? I.areaForma : null, areaPintura: null, basePintura: null, aco: null, totalKg: null, totalKN: null };
if (J == null) return M;
var N = x(G, F, J);
M.volumeNominal = N;
M.pesoKN = J * L.kNm3; M.pesoKg = w(M.pesoKN); M.pesoT = M.pesoKg / 1000;
M.pesoNominalKN = N * L.kNm3; M.pesoNominalKg = w(M.pesoNominalKN);
if (G.tipo !== "fundacao") { M.areaPintura = M.areaForma; M.basePintura = "Superfície exposta = " + z[G.tipo] + "." + y(G); }
M.aco = A(G, H, J, F);
M.totalKN = J * (H.simples ? L.kNm3 : p()) + M.aco.kg * b / 1000;
M.totalKg = w(J * (H.simples ? L.kNm3 : p())) + M.aco.kg;
return M;
}
function D(F, G) {
G = G || i("ConcDetalhe", "./concdetalhe.js");
if (!F || !F.an || !G || typeof G.detalharDeAnalise !== "function") return null;
var H = l(F.lajes).map(function (N) { return { res: N.res, g: N.lm && G.gDeLajeModelo ? G.gDeLajeModelo(F.an, N.lm) : null }; }).filter(function (N) { return N.g; });
var I = null;
try { I = G.detalharDeAnalise(F.an, F.dv, F.dp, H, { caa: F.projeto && F.projeto.caa }); } catch (N) { I = null; }
if (!I || !I.ok) return null;
var J = {}, K = 0;
function L(N, O) {
var P = 0, Q = 0; l(O && O.posicoes).forEach(function (T) { if (j(T.kg)) { P += T.kg; Q++; } });
var R = String(N), S = J[R] || (J[R] = { kg: 0, posicoes: 0 });
S.kg += P; S.posicoes += Q; K += P;
}
var M = {};
l(F.dv && F.dv.vigas).forEach(function (N) { l(N.tramos).forEach(function (O) { M[String(O.id)] = String(N.id); }); });
l(I.vigas).forEach(function (N) { L(M[String(N.id)] != null ? M[String(N.id)] : N.id, N); });
l(I.pilares).forEach(function (N) { L(N.id, N); });
l(I.lajes).forEach(function (N) { L(N.id, N); });
return { porId: J, totalKg: K, ok: true };
}
var E = {
G: b, REF_NORMA: c, G_ARMADO: d, G_SIMPLES: e, TAXA_PADRAO: f, GAMA_MIN: g, GAMA_MAX: h,
reconhecer: t, gamaDe: v, gamaValido: u, fisica: C, acoPorPeca: D, nomeSimples: s
};
a.ConcProps = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
