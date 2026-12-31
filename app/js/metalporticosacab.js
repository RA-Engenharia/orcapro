/*RA:e7a3b7db965a85ae22a93c52cd26ebfe:2081042dace9fbcdc4d4579423a832be*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimMetalLig", "./metalligacao.js"); }
function e() { return b("AcoVedacao", "./acovedacao.js"); }
function f() { return b("PerfisAco", "./perfisaco.js"); }
function g(r) { return Array.isArray(r) ? r : []; }
function h(r, s) { if (r == null || r === "") return s; var t = Number(r); return isFinite(t) ? t : s; }
function i(r) { return r == null ? r : JSON.parse(JSON.stringify(r)); }
function j(r, s) { s = s == null ? 2 : s; return (Math.round(r * Math.pow(10, s)) / Math.pow(10, s)).toFixed(s).replace(".", ","); }
var k = { tipo: "pintura", cor: "#3e5b74", brilho: "acetinado", sistema: null };
var l = { tipo: "galvanizado" };
var m = { "tesoura-leve": 1, "tesoura": 1, "trelica-paralelos": 1, "trelica-trapezoidal": 1, "coluna-trelicada": 1, "ponte": 1, "mezanino": 1, "misula": 1, "atirantado": 1 };
var n = 0.025;
function o(r) {
var s = c(), t = []; if (!s || !r || !r.metal) return t;
var u; try { u = s.solidos(r); } catch (v) { return t; }
u.forEach(function (v) { g(v.poli).forEach(function (w) { t.push(v.ponto(w[0], w[1], v.z0)); t.push(v.ponto(w[0], w[1], v.z1)); }); });
return t;
}
function p(r, s, t, u, v) {
v = v || {};
var w = [], x = [], y = [], z = [], A = { placaBase: 0, clipTerca: 0, barraRedonda: 0, vedacao: 0 };
if (!t || !t.ok || t.motor !== "livre" || !t.modelo) return { ok: false, motivo: "Sem o pórtico gerado (estrutura desenhada)." };
if (typeof u !== "function") return { ok: false, motivo: "Sem gerador de id." };
var B = t.modelo, C = B.nos, D = t.porticoId, E = {};
t.pecas.forEach(function (ya) { E[ya.id] = ya; });
var F = function (ya) { return ya ? E[t.mapa[ya.id]] : null; };
var G = v.ligDim || null;
function H(ya, za) { var Aa = G && G.placas && G.placas[ya]; if (!Aa) return za; za.t = Aa.t; za.parafuso = Aa.parafuso; za.ancoragem = Aa.ancoragem; return za; }
function I(ya, za) { var Aa = G && G.placas && G.placas[ya]; return Aa ? { tipo: "placa", chave: ya, t: za.t, parafuso: za.parafuso, nChumb: Aa.nChumb, ancoragem: za.ancoragem } : null; }
function J(ya, za) { var Aa = [ya, za].map(function (Ba) { return Ba && G && G.porBarra ? G.porBarra[Ba.id] : null; }).filter(Boolean); if (!Aa.length) return null; Aa.sort(function (Ba, Ca) { var Da = parseFloat(String(Ba.id).replace(/^M/, "")) || 0, Ea = parseFloat(String(Ca.id).replace(/^M/, "")) || 0; return Ea - Da || Ca.n - Ba.n; }); return Aa[0]; }
var K = v.acab === null ? null : i(v.acab || k);
if (K) t.pecas.forEach(function (ya) { if (!ya.acab) ya.acab = i(K); });
if (v.ligacoes !== false) {
var L = d();
if (!L) w.push("Ligações: o motor das ligações (js/metalligacao.js) não carregou — o pórtico saiu sem placas e clips.");
else {
var M = {}; t.pecas.forEach(function (ya) { M[ya.id] = ya; });
var N = function (ya) { return ya && M[ya.id] ? M[ya.id] : ya; };
var O = function (ya, za, Aa, Ba) {
var Ca = i(Aa || {}); if (Ca.terca2) Ca.terca2 = N(Aa.terca2); Ca.lig = String(u());
var Da; try { Da = L.aplicar(ya, za.map(N), Ca); } catch (Fa) { Da = { ok: false, motivo: String(Fa && Fa.message || Fa) }; }
z.push({ tipo: ya, ok: !!Da.ok, motivo: Da.ok ? "" : Da.motivo });
if (!Da.ok) return false;
var Ea = L.ops(Da, u);
Ea.ops.forEach(function (Fa) {
if (Fa.op === "criar" && Fa.caixa) {
if (M[Fa.id]) { Fa.caixa.id = Fa.id; M[Fa.id] = i(Fa.caixa); }
else { Fa.caixa.id = Fa.id; Fa.caixa.portico = D; if (Ba) Fa.caixa.ligInfo = { nome: "Ligação dimensionada no cálculo (NBR 8800:2008)", ligDim: i(Ba) }; var Ga = za[0] && N(za[0]); if (Ga && Ga.elemMetal) { Fa.caixa.elemMetal = i(Ga.elemMetal); Fa.caixa.elemMetal.anexo = true; Fa.caixa.elemMetal.slot = "lig:" + ya; delete Fa.caixa.elemMetal.mud; } if (K) Fa.caixa.acab = i(Fa.caixa.metal && Fa.caixa.metal.kind === "parafuso" ? l : K); y.push(Fa.caixa); }
}
if (Fa.op === "metalFuros" && M[Fa.id]) { var Ha = M[Fa.id]; Ha.metalFuros = g(Ha.metalFuros).filter(function (Ia) { return Ia.lig !== Fa.lig; }).concat(Fa.furos.map(function (Ia) { var Ja = i(Ia); Ja.lig = Fa.lig; return Ja; })); }
x.push(Fa);
});
A[ya] = (A[ya] || 0) + 1;
return true;
};
var P = h(s.cota, 0);
var Q = {}, R = [];
B.barras.forEach(function (ya) {
if (ya.ferr !== "pilar") return;
var za = C[ya.a], Aa = C[ya.b]; if (!za || !Aa || Math.abs(za[1] - P) > 1e-6) return;
if (ya.coluna) { if (!Q[ya.coluna]) { Q[ya.coluna] = []; R.push(ya.coluna); } Q[ya.coluna].push(ya); return; }
var Ba = H("b:" + ya.id, { nChumb: 4 }); O("placaBase", [F(ya)], Ba, I("b:" + ya.id, Ba));
});
R.forEach(function (ya) { var za = Q[ya]; if (za.length < 2) { var Aa = H(ya, { nChumb: 4 }); O("placaBase", [F(za[0])], Aa, I(ya, Aa)); return; } if (O("placaBaseColuna", za.map(F), H(ya, {}), I(ya, H(ya, {})))) { A.placaBase = (A.placaBase || 0) + 1; A.placaBaseColuna -= 1; } });
var S = {}, T = function (ya) { var za = /^t(\d+):(\d+)'?$/.exec(ya); return za ? { k: +za[1], j: +za[2] } : null; };
var U = {}, V = 0;
B.barras.forEach(function (ya) {
if (ya.grupo === "banzoSup" || ya.grupo === "viga" || ya.grupo === "misula") { var za = +String(ya.a).split(":")[0]; (U[za] = U[za] || []).push(ya); }
if (ya.grupo !== "terca") return;
var Aa = T(ya.a), Ba = T(ya.b); if (!Aa || !Ba) return;
(S[Aa.k] = S[Aa.k] || {})[Aa.j] = (S[Aa.k] || {})[Aa.j] || {}; S[Aa.k][Aa.j].depois = ya;
(S[Ba.k] = S[Ba.k] || {})[Ba.j] = (S[Ba.k] || {})[Ba.j] || {}; S[Ba.k][Ba.j].antes = ya;
});
Object.keys(S).forEach(function (ya) {
Object.keys(S[ya]).forEach(function (za) {
var Aa = S[ya][za], Ba = Aa.antes || Aa.depois, Ca = Aa.antes && Aa.depois ? Aa.depois : null, Da = C[Aa.depois ? Aa.depois.a : Aa.antes.b];
var Ea = g(U[ya]), Fa = null, Ga = 1e9, Ha = 0, Ia = 0;
Ea.forEach(function (Ka) {
var La = C[Ka.a], Ma = C[Ka.b], Na = Ma[0] - La[0], Oa = Ma[1] - La[1], Pa = Na * Na + Oa * Oa || 1, Qa = ((Da[0] - La[0]) * Na + (Da[1] - La[1]) * Oa) / Pa;
if (Qa < -0.02 || Qa > 1.02) return;
var Ra = La[0] + Qa * Na - Da[0], Sa = La[1] + Qa * Oa - Da[1], Ta = Math.sqrt(Ra * Ra + Sa * Sa);
if (Ta < Ga) { Ga = Ta; Fa = Ka; Ha = Qa; Ia = Math.sqrt(Pa); }
});
if (!Fa || Ga > 0.5) return;
if (Ha * Ia < 0.10 || (1 - Ha) * Ia < 0.10) { V++; return; }
var Ja = J(Ba, Ca);
O("clipTerca", [F(Ba), F(Fa)], { terca2: Ca ? F(Ca) : null, parafuso: Ja ? Ja.id : "M12", parafusos: Ja ? Ja.n : 2, cat: Ja && Ja.clip ? Ja.clip : undefined },
Ja ? { tipo: "clip", barras: [Ba.id].concat(Ca ? [Ca.id] : []), n: Ja.n, parafuso: Ja.id, clip: Ja.clip || null } : null);
});
});
var W = B.barras.filter(function (ya) { return ya.grupo !== "contravento" && ya.grupo !== "corrente" && ya.grupo !== "maoFrancesa" && ya.ferr !== "diagonal"; });
var X = function (ya, za) {
var Aa = null, Ba = 0.03;
W.forEach(function (Ca) {
if (Ca === za) return;
var Da = C[Ca.a], Ea = C[Ca.b], Fa = [Ea[0] - Da[0], Ea[1] - Da[1], Ea[2] - Da[2]], Ga = Fa[0] * Fa[0] + Fa[1] * Fa[1] + Fa[2] * Fa[2] || 1;
var Ha = ((ya[0] - Da[0]) * Fa[0] + (ya[1] - Da[1]) * Fa[1] + (ya[2] - Da[2]) * Fa[2]) / Ga; if (Ha < -1e-6 || Ha > 1 + 1e-6) return;
var Ia = [Da[0] + Ha * Fa[0] - ya[0], Da[1] + Ha * Fa[1] - ya[1], Da[2] + Ha * Fa[2] - ya[2]], Ja = Math.sqrt(Ia[0] * Ia[0] + Ia[1] * Ia[1] + Ia[2] * Ia[2]);
if (Ja < Ba) { Ba = Ja; Aa = Ca; }
});
return Aa;
};
B.barras.forEach(function (ya) {
if (ya.grupo !== "contravento") return;
var za = F(ya); if (!za || !za.metal || !za.metal.perfil || za.metal.perfil.forma !== "circ") return;
var Aa = C[ya.a], Ba = C[ya.b], Ca = X(Aa[1] <= Ba[1] ? Aa : Ba) || X(Aa[1] <= Ba[1] ? Ba : Aa);
if (Ca) O("barraRedonda", [za, F(Ca)], { ajustar: false });
});
if (V) w.push("Clip de terça: " + V + " terça(s) na ponta do banzo (beiral/cumeeira) sem clip — o apoio no nó da treliça é detalhe da serralheria (um clip ali mudaria a ponta contínua do banzo no cálculo).");
var Y = z.filter(function (ya) { return !ya.ok; });
if (Y.length) w.push("Ligações: " + Y.length + " não couberam (" + Y.slice(0, 3).map(function (ya) { return ya.tipo + ": " + ya.motivo; }).join("; ") + (Y.length > 3 ? "…" : "") + ") — detalhe à mão.");
t.pecas.forEach(function (ya, za) { if (M[ya.id] !== ya) t.pecas[za] = M[ya.id]; });
}
}
var Z = null, _ = null;
if (v.vedacao !== false) {
var $ = e();
if (!$) w.push("Vedação: o motor das telhas (js/acovedacao.js) não carregou — o pórtico saiu sem telhas.");
else if (!m[r]) w.push("Vedação: a tipologia " + r + " (telhado múltiplo/geminado) ainda não desenha as telhas — lance pelo Telhado.");
else {
var aa = h(s.vao, 0), ba = h(s.peDireito, 0), ca = h(s.inclinacao, 0) / 100, da = Math.atan(ca), ea = Math.cos(da);
var fa = h(s.x0, 0), ga = h(s.z0, 0), ha = h(s.cota, 0), ia = s.posicoes ? h(s.posicoes[s.posicoes.length - 1], 0) : (h(s.nPorticos, 2) - 1) * h(s.espacamento, 6);
var ja = function (ya) { return ha + ba + ca * Math.min(ya, aa - ya); };
var ka = 0, la = 1e9, ma = -1e9, na = 1e9, oa = -1e9;
t.pecas.concat(y).forEach(function (ya) {
o(ya).forEach(function (za) {
var Aa = za[0] - fa;
if (Aa > -1 && Aa < aa + 1) { var Ba = (za[1] - ja(Aa)) * ea; if (Ba > ka) ka = Ba; }
if (za[0] < la) la = za[0]; if (za[0] > ma) ma = za[0]; if (za[2] < na) na = za[2]; if (za[2] > oa) oa = za[2];
});
});
var pa = s.fechamento === "fechado", qa = v.telhaFechamento || v.telhaId || null, ra = {};
["esquerda", "direita", "frente", "fundo"].forEach(function (ya) { ra[ya] = pa ? { tipo: "telha", telhaId: qa || "" } : { tipo: "aberto" }; });
Z = $.galpao({ vao: aa, comprimento: ia, peDireito: ba, inclinacao: h(s.inclinacao, 0), aguas: 2, base: ha, x0: fa, z0: ga,
apoio: { telha: ka + n, lateral: { esquerda: Math.max(0, fa - la) + n, direita: Math.max(0, ma - fa - aa) + n }, oitao: { frente: Math.max(0, ga - na) + n, fundo: Math.max(0, oa - ga - ia) + n } },
cobertura: { telhaId: v.telhaId || "" }, faces: ra, beiral: v.beiral, beiralOitao: v.beiralOitao, calha: false });
if (!Z.ok) w.push("Vedação: " + Z.motivo);
else {
Z.pecas.forEach(function (ya) {
var za = $.caixa(ya); if (za.erro) { w.push("Vedação (" + ya.nome + "): " + za.erro); return; }
za.id = String(u()); za.portico = D; if (v.corTelha && za.vedacao && za.vedacao.material === "telha") za.vedacao.cor = String(v.corTelha); y.push(za); x.push({ op: "criar", id: za.id, caixa: za }); A.vedacao++;
});
Z.avisos.forEach(function (ya) { w.push("Vedação: " + ya); });
_ = { cobertura: [], fechamento: [] };
var sa = Z.telhas && Z.telhas.cobertura;
Z.pecas.forEach(function (ya) {
if (ya.papel === "Telha de cobertura" && ya.nPecas) _.cobertura.push({ agua: ya.chave, n: ya.nPecas, comprimento: ya.comprimentoPeca, telha: sa && sa.nome });
if (ya.papel === "Telha de fechamento" && ya.telha && ya.telha.larguraUtil > 0 && ya.chapa) {
var za = g(ya.chapa.contorno).map(function (Da) { return Array.isArray(Da) ? Da[0] : Da.u; }), Aa = g(ya.chapa.contorno).map(function (Da) { return Array.isArray(Da) ? Da[1] : Da.v; });
var Ba = Math.max.apply(null, za) - Math.min.apply(null, za), Ca = Math.max.apply(null, Aa) - Math.min.apply(null, Aa);
_.fechamento.push({ face: ya.face, n: Math.ceil(Ba / ya.telha.larguraUtil - 1e-6), comprimento: Math.round(Ca * 1000) / 1000, telha: ya.telha.nome });
}
});
}
}
}
var ta = Z && Z.ok ? Z.quantidades : null, ua = _ ? _.cobertura.reduce(function (ya, za) { return ya + za.n; }, 0) : 0, va = _ ? _.fechamento.reduce(function (ya, za) { return ya + za.n; }, 0) : 0;
var wa = z.filter(function (ya) { return ya.ok; }).length;
var xa = (wa ? wa + " ligações (" + A.placaBase + " placas de base, " + A.clipTerca + " clips de terça, " + A.barraRedonda + " contraventos em barra redonda)" : "") +
(ta ? (wa ? "; " : "") + "telhas: " + ua + " na cobertura" + (va ? ", " + va + " no fechamento" : "") : "");
return { ok: true, ops: x, pecas: y, vedacao: ta, chapas: _, ligacoes: z, contagem: A, avisos: w, resumo: xa };
}
var q = { completar: p, vertices: o, ACAB_PADRAO: k, DUAS_AGUAS: m };
a.MetalPorticosAcab = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
