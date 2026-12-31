/*RA:26055c26da156ef9aefe515fd769fda3:b971e97797398fe84a89fe6aa8c102d4*/
(function (a) {
"use strict";
function b(P, Q) { if (a[P]) return a[P]; if (typeof require === "function") { try { return require(Q); } catch (R) {} } return null; }
function c() { return b("InfLoteRegiao", "./infloteregiao.js"); }
function d() { return b("InfEixo", "./infeixo.js"); }
function e() { return b("InfViaSecao", "./infviasecao.js"); }
function f(P) { return Array.isArray(P) ? P : []; }
function g(P) { return P == null ? "" : String(P); }
function h(P) { return typeof P === "number" && isFinite(P); }
function i(P, Q) { if (P == null || P === "") return Q; var R = Number(String(P).replace(",", ".")); return isFinite(R) ? R : Q; }
function j(P) { return Math.round(P * 100) / 100; }
function k(P) { return Math.round(P * 1e4) / 1e4; }
function l(P, Q) { return h(Number(P)) && P != null ? (Math.round(Number(P) * Math.pow(10, Q)) / Math.pow(10, Q)).toFixed(Q).replace(".", ",") : "—"; }
function m(P) { return (P < 10 ? "0" : "") + P; }
var n = {
l6766: "https://www.planalto.gov.br/ccivil_03/leis/l6766compilado.htm",
l12651: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651compilado.htm"
};
var o = {
app: "Lei 12.651/2012, art. 4º, I, alíneas a a e (faixa marginal de curso d'água natural perene ou intermitente, medida da borda da calha do leito regular)",
appUrbana: "Lei 12.651/2012, art. 4º, §10 (área urbana consolidada: faixa marginal definida por lei municipal, ouvidos os conselhos de meio ambiente) e Lei 6.766/1979, art. 4º, III-B",
rodovia: "Lei 6.766/1979, art. 4º, III (redação da Lei 13.913/2019): faixa não edificável de, no mínimo, 15 m de cada lado da faixa de domínio, que lei municipal ou distrital pode reduzir até 5 m",
ferrovia: "Lei 6.766/1979, art. 4º, III-A (redação da Lei 14.285/2021): faixa não edificável de, no mínimo, 15 m de cada lado da faixa de domínio",
nascente: "Lei 12.651/2012, art. 4º, IV: área no entorno das nascentes e dos olhos d'água perenes, qualquer que seja a situação topográfica, no raio mínimo de 50 m",
decl: "Lei 6.766/1979, art. 3º, parágrafo único, III: terreno com declividade igual ou superior a 30 %, salvo exigências específicas das autoridades competentes",
lote: "Lei 6.766/1979, art. 4º, II: lote de, no mínimo, 125 m² e frente de 5 m, salvo urbanização específica ou conjunto habitacional de interesse social aprovado (e legislação estadual ou municipal mais restritiva)",
publicas: "Lei 6.766/1979, art. 4º, I: áreas para sistema viário, equipamentos urbanos e comunitários e espaços livres de uso público proporcionais à densidade prevista pelo plano diretor ou por lei municipal (os percentuais são do município)",
comunitarios: "Lei 6.766/1979, art. 4º, §2º: equipamentos comunitários são os públicos de educação, cultura, saúde, lazer e similares",
zona: "Lei 6.766/1979, art. 4º, §1º: usos permitidos e índices urbanísticos (lotes, coeficientes) são da legislação municipal de cada zona"
};
var p = { area: 125, frente: 5 };
var q = [
{ k: "loteMinM2", rot: "Lote mínimo do município (m²)", dica: "Legislação municipal ou estadual mais restritiva que os 125 m² da Lei 6.766, art. 4º, II" },
{ k: "frenteMinM", rot: "Frente mínima do município (m)", dica: "Idem, mais restritiva que os 5 m do art. 4º, II" },
{ k: "pctAreaPublica", rot: "Áreas públicas total — mínimo (%)", dica: "Plano diretor ou lei municipal (art. 4º, I)" },
{ k: "pctViario", rot: "Sistema viário (%)", dica: "Se a lei municipal fixar" },
{ k: "pctVerde", rot: "Área verde / espaço livre — mínimo (%)", dica: "Se a lei municipal fixar" },
{ k: "pctInstitucional", rot: "Institucional / equipamento comunitário — mínimo (%)", dica: "Se a lei municipal fixar" },
{ k: "recuoFrontal", rot: "Recuo frontal (m)", dica: "Lei de uso e ocupação do município" },
{ k: "recuoLateral", rot: "Recuo lateral (m)", dica: "Idem" },
{ k: "recuoFundos", rot: "Recuo de fundos (m)", dica: "Idem" },
{ k: "taxaOcupacao", rot: "Taxa de ocupação máxima (%)", dica: "Idem" },
{ k: "coefAproveitamento", rot: "Coeficiente de aproveitamento máximo", dica: "Idem" },
{ k: "acrescimoEsquina", rot: "Acréscimo de frente em lote de esquina (m)", dica: "Se a lei municipal exigir lote de esquina maior" },
{ k: "faixaMarginalUrbana", rot: "Faixa marginal de curso d'água em área urbana consolidada (m)", dica: "Lei municipal — Lei 12.651, art. 4º, §10; Lei 6.766, art. 4º, III-B" },
{ k: "reducaoRodovia", rot: "Faixa não edificável de rodovia reduzida por lei municipal (m, 5 a 15)", dica: "Lei 6.766, art. 4º, III (Lei 13.913/2019)" }
];
var r = { viario: "Sistema viário", verde: "Área verde / espaço livre", institucional: "Institucional (equipamento comunitário)", app: "APP" };
function s(P) {
var Q = i(P, NaN);
if (!h(Q) || Q <= 0) return null;
if (Q < 10) return { m: 30, alinea: "a", regra: "menos de 10 m de largura" };
if (Q < 50) return { m: 50, alinea: "b", regra: "de 10 a 50 m de largura" };
if (Q < 200) return { m: 100, alinea: "c", regra: "de 50 a 200 m de largura" };
if (Q <= 600) return { m: 200, alinea: "d", regra: "de 200 a 600 m de largura" };
return { m: 500, alinea: "e", regra: "mais de 600 m de largura" };
}
function t(P) {
var Q = i(P, NaN), R = s(Q);
if (R && (Q === 10 || Q === 50 || Q === 200)) { R = s(Q + 1e-9); R.regra += " (largura exatamente no limite: adotada a faixa maior, a da alínea seguinte)"; }
return R;
}
function u(P) { return { x: k(i(P && P.x, 0)), z: k(i(P && P.z, 0)) }; }
function v(P) {
P = P || {};
var Q = P.parcelamento || {}, R = P.municipio || {}, S = {};
q.forEach(function (T) { S[T.k] = i(R[T.k], null); });
S.base = R.base === "loteavel" ? "loteavel" : "gleba";
return {
id: g(P.id), nome: g(P.nome) || "Loteamento",
gleba: f(P.gleba).map(u),
cursos: f(P.cursos).map(function (T, U) { return { id: g(T.id) || ("c" + (U + 1)), nome: g(T.nome) || ("Curso d'água " + (U + 1)), largura: i(T.largura, null), regime: T.regime === "efemero" ? "efemero" : (T.regime === "intermitente" ? "intermitente" : "perene"), nasce: T.nasce === true, pts: f(T.pts).map(u) }; }),
faixas: f(P.faixas).map(function (T, U) { return { id: g(T.id) || ("f" + (U + 1)), nome: g(T.nome) || ("Faixa " + (U + 1)), tipo: T.tipo === "ferrovia" ? "ferrovia" : "rodovia", dominio: i(T.dominio, null), pts: f(T.pts).map(u) }; }),
areas: f(P.areas).map(function (T, U) { return { id: g(T.id) || ("a" + (U + 1)), tipo: r[T.tipo] ? T.tipo : "verde", nome: g(T.nome) || ("Área " + (U + 1)), pts: f(T.pts).map(u) }; }),
ruas: f(P.ruas).map(function (T, U) { return { eixoId: g(T.eixoId), nome: g(T.nome), secaoId: g(T.secaoId), largura: i(T.largura, null) }; }),
urbanaConsolidada: P.urbanaConsolidada === true,
declividade: { ativa: !(P.declividade && P.declividade.ativa === false), limite: i(P.declividade && P.declividade.limite, 30), ilhaMin: i(P.declividade && P.declividade.ilhaMin, 100) },
parcelamento: { modo: Q.modo === "numero" ? "numero" : "frente", frente: i(Q.frente, null), prof: i(Q.prof, null), n: i(Q.n, null) },
municipio: S
};
}
function w(P, Q) {
var R = d(), S = [], T = P.length, U;
for (U = 0; U < T; U++) {
var V = P[U], W = P[(U + 1) % T], X = W[0] - V[0], Y = W[1] - V[1], Z = Math.sqrt(X * X + Y * Y), _ = Math.atan2(X, -Y); if (_ < 0) _ += 2 * Math.PI;
var $ = ((_ * 180 / Math.PI + i(Q, 0)) % 360 + 360) % 360;
S.push({ de: U + 1, para: (U + 1) % T + 1, dist: j(Z), distExata: Z, azimute: $, az: R ? R.azTxt(_, Q) : l($, 4), rumo: R ? R.rumoTxt(_, Q) : "" });
}
return S;
}
function x(P, Q, R, S) {
var T = Math.atan2(Q[1] - P[1], Q[0] - P[0]), U = Math.atan2(S[1] - R[1], S[0] - R[0]), V = U - T;
while (V > Math.PI) V -= 2 * Math.PI; while (V < -Math.PI) V += 2 * Math.PI;
return Math.abs(V) * 180 / Math.PI;
}
function y(P, Q, R) {
Q = Q || "via"; R = R == null ? 20 : R;
var S = P.p, T = P.t, U = S.length, V, W = [], X = [];
function Y(_) { return T[(_ + U) % U] === Q; }
function Z(_) { return !Y(_ - 1) || x(S[(_ - 1 + U) % U], S[_], S[_], S[(_ + 1) % U]) > R; }
for (V = 0; V < U; V++) if (Y(V) && Z(V)) W.push(V);
if (!W.length && U && Y(0)) W.push(0);
W.forEach(function (_) {
var $ = [S[_].slice()], aa = _, ba = 0, ca = 0;
while (ca++ <= U) {
var da = S[aa % U], ea = S[(aa + 1) % U]; $.push(ea.slice()); ba += Math.sqrt(Math.pow(ea[0] - da[0], 2) + Math.pow(ea[1] - da[1], 2));
var fa = (aa + 1) % U;
if (!Y(fa) || fa === _ || x(da, ea, ea, S[(fa + 1) % U]) > R) break;
aa++;
}
var ga = (_ - 1 + U) % U, ha = (aa + 1) % U;
X.push({ pts: $, comp: ba, i0: _, iN: aa % U, cantoIni: Y(ga), cantoFim: Y(ha) });
});
return X;
}
function z(P, Q, R) { return [P[0] + (Q[0] - P[0]) * R, P[1] + (Q[1] - P[1]) * R]; }
function A(P, Q) {
var R = P.pts, S = 0, T;
for (T = 0; T + 1 < R.length; T++) {
var U = R[T + 1][0] - R[T][0], V = R[T + 1][1] - R[T][1], W = Math.sqrt(U * U + V * V);
if (Q <= S + W + 1e-9 || T + 2 === R.length) { var X = W > 0 ? Math.max(0, Math.min(1, (Q - S) / W)) : 0; return { p: z(R[T], R[T + 1], X), n: [-V / W, U / W], i: T }; }
S += W;
}
return null;
}
function B(P, Q, R, S) {
var T = P.pts, U = [0], V, W = A(P, Q), X = A(P, R), Y = [W], Z = [W.n];
for (V = 1; V < T.length; V++) U.push(U[V - 1] + Math.sqrt(Math.pow(T[V][0] - T[V - 1][0], 2) + Math.pow(T[V][1] - T[V - 1][1], 2)));
for (V = 1; V + 1 < T.length; V++) {
if (U[V] > Q + 1e-9 && U[V] < R - 1e-9) {
var _ = [T[V][0] - T[V - 1][0], T[V][1] - T[V - 1][1]], $ = [T[V + 1][0] - T[V][0], T[V + 1][1] - T[V][1]], aa = Math.sqrt(_[0] * _[0] + _[1] * _[1]), ba = Math.sqrt($[0] * $[0] + $[1] * $[1]);
var ca = [-_[1] / aa, _[0] / aa], da = [-$[1] / ba, $[0] / ba], ea = ca[0] + da[0], fa = ca[1] + da[1], ga = Math.sqrt(ea * ea + fa * fa) || 1, ha = Math.max(0.5, ga / 2);
Y.push(T[V].slice()); Z.push([ea / ga / ha, fa / ga / ha]);
}
}
Y.push(X); Z.push(X.n);
var ia = Y.map(function (na) { return na.p || na; });
var ja = [], ka;
for (ka = Y.length - 1; ka >= 0; ka--) { var la = Y[ka].p || Y[ka], ma = Z[ka]; ja.push([la[0] + ma[0] * S, la[1] + ma[1] * S]); }
return ia.concat(ja);
}
function C(P, Q, R) {
var S = y(P, "via", 20).filter(function (ba) { return ba.comp >= 1; }).sort(function (ba, ca) { return ca.comp - ba.comp; });
var T = Q.areaPts(P.p), U = Q.perimetroPts(P.p), V = S.length ? S[0].comp : 0;
if (R && R.pts && S.length) {
var W = 0, X = P.p.length, Y;
for (Y = 0; Y < X; Y++) {
if (P.t[Y] !== "via") continue;
var Z = P.p[Y], _ = P.p[(Y + 1) % X], $ = (Z[0] + _[0]) / 2, aa = (Z[1] + _[1]) / 2;
if (Q.distPolilinha($, aa, R.pts) < 1e-3) W += Math.sqrt(Math.pow(_[0] - Z[0], 2) + Math.pow(_[1] - Z[1], 2));
}
V = W;
}
return { area: T, perimetro: U, frente: V, nFrentes: S.length, esquina: S.length >= 2, fundoMedio: V > 0 ? T / V : 0 };
}
function D(P, Q) {
var R = [];
if (P.frente <= 0) R.push("sem frente para via pública (nenhum lado dá para a rua)");
if (P.area + 1e-9 < Q.area) R.push("área de " + l(P.area, 2) + " m² abaixo do mínimo de " + l(Q.area, 2) + " m² (" + Q.fonteArea + ")");
if (P.frente > 0 && P.frente + 1e-9 < Q.frente) R.push("frente de " + l(P.frente, 2) + " m abaixo do mínimo de " + l(Q.frente, 2) + " m (" + Q.fonteFrente + ")");
return R;
}
function E(P) {
var Q = p.area, R = p.frente, S = "Lei 6.766/1979, art. 4º, II", T = "Lei 6.766/1979, art. 4º, II";
if (h(P.loteMinM2) && P.loteMinM2 > Q) { Q = P.loteMinM2; S = "mínimo do município"; }
if (h(P.frenteMinM) && P.frenteMinM > R) { R = P.frenteMinM; T = "mínimo do município"; }
return { area: Q, frente: R, fonteArea: S, fonteFrente: T };
}
function F(P, Q, R, S, T) {
var U = P.regiao, V = [], W = [];
var X = P.regiao.filter(function (Z) { return R.areaPts(Z.p) > 0; });
X.forEach(function (Z) { y(Z, "via", 20).forEach(function (_) { if (_.comp >= 1) W.push(_); }); });
W.sort(function (Z, _) { return _.comp - Z.comp; });
if (!(Q.prof > 0) || (Q.modo === "frente" && !(Q.frente > 0)) || (Q.modo === "numero" && !(Q.n > 0)) || !W.length) return { lotes: [], resto: U };
var Y = W.reduce(function (Z, _) { return Z + _.comp; }, 0);
W.forEach(function (Z) {
var _ = Q.modo === "numero" ? Math.max(1, Math.round(Q.n * Z.comp / Y)) : Math.max(1, Math.round(Z.comp / Q.frente)), $ = [], aa;
var ba = h(T) && T > 0 ? T : 0, ca = Z.comp / _, da = (Z.cantoIni ? 1 : 0) + (Z.cantoFim ? 1 : 0);
if (ba > 0 && da > 0 && _ > da) { var ea = (Z.comp - da * (ca + ba)) / (_ - da); for (aa = 0; aa < _; aa++) $.push((aa === 0 && Z.cantoIni) || (aa === _ - 1 && Z.cantoFim) ? ca + ba : ea); }
else for (aa = 0; aa < _; aa++) $.push(ca);
var fa = 0;
for (aa = 0; aa < _; aa++) {
var ga = aa === _ - 1 ? Z.comp : fa + $[aa], ha = R.regiao(B(Z, fa, ga, Q.prof), "");
fa = ga;
if (!ha.length) continue;
var ia = R.intersecao(U, ha).filter(function (la) { return R.areaPts(la.p) > 1e-6; });
if (!ia.length) continue;
ia.sort(function (la, ma) { return R.areaPts(ma.p) - R.areaPts(la.p); });
var ja = ia[0], ka = R.areaPts(ja.p);
if (ka < 0.5) continue;
V.push({ anel: ja, ordem: V.length, cadeia: Z });
U = R.diferenca(U, [ja]);
}
});
return { lotes: V, resto: U };
}
function G(P, Q, R, S, T, U) {
var V = P.map(function ($) { return [$[0], $[1]]; }), W = V.length;
if (W < 2 || !(Q > 0)) return V;
function X($) { return !(T.contem(S, $[0], $[1]) && T.distPolilinha($[0], $[1], R) > 0.5); }
function Y($, aa) { var ba = aa[0] - $[0], ca = aa[1] - $[1], da = Math.sqrt(ba * ba + ca * ca); return da > 1e-9 ? [aa[0] + ba / da * Q, aa[1] + ca / da * Q] : null; }
var Z = X(V[W - 1]) ? Y(V[W - 2], V[W - 1]) : null, _ = !U && X(V[0]) ? Y(V[1], V[0]) : null;
V.capFim = !Z; V.capIni = !_;
if (Z) V.push(Z);
if (_) V.unshift(_);
return V;
}
function H(P, Q, R, S) {
var T = 128, U = Q / Math.cos(Math.PI / T), V = [], W;
for (W = 0; W < T; W++) V.push([P[0] + U * Math.cos(2 * Math.PI * W / T), P[1] + U * Math.sin(2 * Math.PI * W / T)]);
return S.regiao(V, R);
}
function I(P, Q) {
var R = c(), S = v(P), T = Q || {}, U = [], V = [];
var W = { ok: false, def: S, avisos: U, pendencias: V, fontes: [], leis: n, norte: i(T.anguloNorte, 0) };
if (!R) { W.motivo = "O motor de geometria (js/infloteregiao.js) não carregou."; return W; }
if (S.gleba.length < 3) { W.motivo = "Desenhe a gleba (polígono com 3 vértices ou mais) ou traga a divisa do terreno."; return W; }
var X = S.gleba.map(function (ob) { return [ob.x, ob.z]; }), Y = R.regiao(X, "gleba");
if (L(X)) { W.motivo = "O contorno da gleba se cruza: redesenhe sem cruzar as linhas."; return W; }
if (!Y.length) { W.motivo = "A gleba tem área nula."; return W; }
var Z = R.area(Y), _ = S.municipio, $ = E(_);
W.gleba = { anel: Y[0], area: Z, perimetro: R.perimetro(Y), lados: w(Y[0].p, W.norte), vertices: Y[0].p.length };
var aa = Y[0].p.concat([Y[0].p[0]]);
var ba = [], ca = [], da = [], ea = [], fa = [];
S.cursos.forEach(function (ob) {
if (ob.pts.length < 2) return;
var pb = R.simplificar(ob.pts.map(function (Bb) { return [Bb.x, Bb.z]; }), 0.05);
if (ob.regime === "efemero") { U.push(ob.nome + ": curso EFÊMERO não gera APP (Lei 12.651, art. 4º, I: só perenes e intermitentes) — nada foi descontado."); fa.push({ id: ob.id, nome: ob.nome, tipo: "app", descontado: false, fonte: o.app }); return; }
var qb = ob.largura, rb = t(qb), sb = S.urbanaConsolidada && h(_.faixaMarginalUrbana) && _.faixaMarginalUrbana >= 0, tb, ub, vb;
if (!rb) { V.push(ob.nome + ": largura do curso d'água não informada — usada a faixa MÍNIMA da lei (30 m, alínea a). Informe a largura: se o curso tiver 10 m ou mais a faixa é maior."); qb = 0; rb = s(1); }
if (sb) { tb = _.faixaMarginalUrbana; ub = o.appUrbana; vb = "faixa"; }
else { tb = rb.m; ub = o.app + " — " + rb.regra + ": " + rb.m + " m"; vb = "app"; }
if (S.urbanaConsolidada && !sb) V.push("Área urbana consolidada marcada, mas a faixa marginal do município não foi informada: vale a APP do Código Florestal (" + rb.m + " m). Informe o parâmetro do município (Lei 12.651, art. 4º, §10).");
var wb = (qb || 0) / 2 + tb, xb = ob.nasce === true && ob.regime === "perene";
if (ob.nasce === true && !xb) U.push(ob.nome + ": só nascente PERENE gera o raio de 50 m (Lei 12.651, art. 4º, IV); o curso é intermitente — nascente ignorada.");
var yb = G(pb, wb, aa, Y, R, xb);
var zb = ga(vb), Ab = [yb.capIni ? yb[0] : null, yb.capFim ? yb[yb.length - 1] : null];
zb.push(R.buffer(yb, wb, { tag: vb, juncao: "redondo" }));
if (qb > 0) ba.push(R.buffer(yb, qb / 2, { tag: "leito", juncao: "redondo" }));
Ab.forEach(function (Bb) { if (Bb) { zb.push(H(Bb, wb, vb, R)); if (qb > 0) ba.push(H(Bb, qb / 2, "leito", R)); } });
if (xb) { da.push(H(pb[0], 50, "app", R)); fa.push({ id: ob.id + "-nasc", nome: ob.nome + " (nascente)", tipo: "app", raio: 50, descontado: true, fonte: o.nascente }); }
fa.push({ id: ob.id, nome: ob.nome, tipo: vb, largura: qb, faixa: tb, meia: wb, fonte: ub, descontado: true, regime: ob.regime, regra: rb.regra });
});
function ga(ob) { return ob === "app" ? da : ea; }
S.areas.filter(function (ob) { return ob.tipo === "app"; }).forEach(function (ob) { var pb = R.regiao(ob.pts.map(function (qb) { return [qb.x, qb.z]; }), "app"); if (pb.length) { da.push(pb); fa.push({ id: ob.id, nome: ob.nome, tipo: "app", descontado: true, fonte: "polígono de APP desenhado (a fonte é da pessoa que o desenhou)" }); } });
S.faixas.forEach(function (ob) {
if (ob.pts.length < 2) return;
var pb = ob.dominio, qb = ob.tipo === "ferrovia", rb = 15, sb = qb ? o.ferrovia : o.rodovia;
if (!h(pb) || pb < 0) { V.push(ob.nome + ": largura da faixa de domínio não informada — a faixa não edificável foi medida a partir do EIXO. Informe a faixa de domínio."); pb = 0; }
if (!qb && h(_.reducaoRodovia)) { if (_.reducaoRodovia >= 5 && _.reducaoRodovia <= 15) { rb = _.reducaoRodovia; sb += " — reduzida pelo município para " + l(rb, 2) + " m"; } else V.push("Redução de rodovia fora do intervalo da lei (5 a 15 m): ignorada, vale 15 m."); }
var tb = G(R.simplificar(ob.pts.map(function (ub) { return [ub.x, ub.z]; }), 0.05), pb / 2 + rb, aa, Y, R, false);
if (pb > 0) ca.push(R.buffer(tb, pb / 2, { tag: "dominio", juncao: "redondo" }));
ea.push(R.buffer(tb, pb / 2 + rb, { tag: "faixa", juncao: "redondo" })); fa.push({ id: ob.id, nome: ob.nome, tipo: "faixa", faixa: rb, dominio: pb, meia: pb / 2 + rb, fonte: sb, descontado: true });
});
var ha = R.uniaoLista(ba), ia = R.uniaoLista(ca), ja = R.uniaoLista(da), ka = R.uniaoLista(ea);
var la = R.intersecao(Y, ha), ma = R.diferenca(Y, ha), na = R.area(la);
var oa = R.intersecao(ma, ia), pa = R.diferenca(ma, ia), qa = R.area(oa);
if (qa > 0.01) U.push("A faixa de domínio (" + l(qa, 2) + " m²) está DENTRO da gleba desenhada: ela é do órgão (DNIT, DER, concessionária) e normalmente não faz parte da matrícula. Confira a gleba; se ela já exclui o domínio, apague a faixa de domínio daqui e informe só a não edificável.");
var ra = R.intersecao(pa, ja), sa = R.diferenca(pa, ja), ta = R.area(ra);
var ua = R.intersecao(sa, ka), va = R.diferenca(sa, ka), wa = R.area(ua);
var xa = null, ya = va, za = 0, Aa = [], Ba = { verificada: false };
if (S.declividade.ativa) {
var Ca = T.declividade;
if (Ca && f(Ca.tris).length) {
var Da = S.declividade.limite, Ea = [], Fa;
for (Fa = 0; Fa < Ca.tris.length; Fa++) if (Ca.pct[Fa] >= Da - 1e-9) Ea.push(Ca.tris[Fa]);
var Ga = R.deTriangulos(Ea, "decl"), Ha = 0, Ia = 0, Ja = [];
Ga.forEach(function (ob) { var pb = R.areaPts(ob.p); if (pb > 0 && pb < S.declividade.ilhaMin) { Ha++; Ia += pb; Ja.push(ob); } });
xa = Ga.filter(function (ob) { var pb = R.areaPts(ob.p); if (pb > 0) return Ja.indexOf(ob) < 0; return !Ja.some(function (qb) { return R.contem([qb], ob.p[0][0], ob.p[0][1]); }); });
Aa = R.intersecao(va, R.uniaoLista([xa]));
ya = R.diferenca(va, xa); za = R.area(Aa);
Ba = { verificada: true, limite: Da, trianguloAcima: Ea.length, triangulosTotal: Ca.tris.length, ilhasIgnoradas: Ha, areaIlhas: Ia, ilhaMin: S.declividade.ilhaMin, anel: xa };
if (Ha) U.push(Ha + " mancha(s) isolada(s) com declividade ≥ " + Da + " % e menos de " + S.declividade.ilhaMin + " m² (soma " + l(Ia, 1) + " m²) NÃO foram descontadas da área loteável: pequenas demais para tirar um lote; o projetista decide.");
} else V.push("Sem superfície do terreno: a declividade ≥ " + S.declividade.limite + " % (Lei 6.766, art. 3º, parágrafo único, III) NÃO foi verificada. Importe ou crie a superfície (Terreno pelo mapa ou levantamento).");
}
var Ka = [], La = [], Ma = [];
S.ruas.forEach(function (ob, pb) {
var qb = T.eixos && T.eixos[ob.eixoId], rb = T.secoes && T.secoes[ob.secaoId], sb = h(ob.largura) && ob.largura > 0 ? ob.largura : (rb ? rb.largura : null);
if (!qb || f(qb.pts).length < 2) { V.push("Rua " + (ob.nome || ob.eixoId) + ": o eixo não existe mais ou não tem 2 pontos."); return; }
if (!(sb > 0)) { V.push("Rua " + (ob.nome || qb.nome || ob.eixoId) + ": informe a seção-tipo (ou a largura total da via)."); return; }
var tb = ob.nome || qb.nome || ("Rua " + (pb + 1)), ub = R.simplificar(qb.pts.map(function (vb) { return [vb.x, vb.z]; }), 0.05);
Ka.push(R.buffer(ub, sb / 2, { tag: "via", juncao: "bisel" }));
La.push({ eixoId: ob.eixoId, nome: tb, largura: sb, secao: rb ? rb.nome : "largura informada", pts: ub, comprimento: K(ub) });
});
S.areas.filter(function (ob) { return ob.tipo === "viario"; }).forEach(function (ob) { var pb = R.regiao(ob.pts.map(function (qb) { return [qb.x, qb.z]; }), "via"); if (pb.length) Ma.push(pb); });
var Na = R.uniaoLista(Ka.concat(Ma)), Oa = R.intersecao(ya, Na), Pa = R.diferenca(ya, Na), Qa = R.area(Oa);
var Ra = R.intersecao(Y, Na), Sa = { leito: R.area(R.intersecao(Ra, ha)), dominio: R.area(R.intersecao(Ra, ia)), app: R.area(R.intersecao(Ra, R.diferenca(R.diferenca(ja, ha), ia))), faixa: R.area(R.intersecao(Ra, R.diferenca(R.diferenca(ka, ia), R.uniaoLista([ha, ja])))), decl: xa ? R.area(R.intersecao(Ra, R.uniaoLista([xa]))) : 0 };
if (Sa.leito > 0.01 || Sa.app > 0.01) U.push("Rua sobre curso d'água/APP: " + l(Sa.leito + Sa.app, 2) + " m² do traçado caem no leito ou na APP e estão contados lá, NÃO no sistema viário (o % de viário do quadro não os inclui). Intervenção em APP só nos casos de utilidade pública, interesse social ou baixo impacto, com autorização do órgão ambiental (Lei 12.651/2012, art. 8º).");
if (Sa.decl > 0.01) U.push("Rua sobre declividade ≥ " + S.declividade.limite + " %: " + l(Sa.decl, 2) + " m² do traçado estão contados como declividade, NÃO no sistema viário (Lei 6.766/1979, art. 3º, parágrafo único, III: só com exigências específicas das autoridades).");
if (Sa.faixa > 0.01) U.push("Rua sobre faixa não edificável: " + l(Sa.faixa, 2) + " m² do traçado estão contados na faixa, NÃO no sistema viário.");
var Ta = [], Ua = Pa, Va = 0, Wa = 0;
["verde", "institucional"].forEach(function (ob) {
var pb = [], qb = [];
S.areas.filter(function (ub) { return ub.tipo === ob; }).forEach(function (ub) {
var vb = R.regiao(ub.pts.map(function (yb) { return [yb.x, yb.z]; }), ob === "verde" ? "verde" : "inst"); if (!vb.length) return;
var wb = R.area(R.intersecao(Ua, vb)), xb = R.area(vb);
qb.push({ id: ub.id, nome: ub.nome, area: wb, desenhada: xb });
if (xb - wb > 0.01) U.push("Área \"" + ub.nome + "\": " + l(xb - wb, 1) + " m² do polígono caem sobre a gleba excluída, a APP, a faixa, a declividade ou a rua e foram contados lá, não aqui.");
pb.push(vb);
});
if (!pb.length) return;
var rb = R.uniaoLista(pb), sb = R.intersecao(Ua, rb), tb = R.area(sb); Ua = R.diferenca(Ua, rb);
if (ob === "verde") Va = tb; else Wa = tb;
Ta.push({ tipo: ob, regiao: sb, itens: qb, area: tb });
});
var Xa = Ua.filter(function (ob) { return R.areaPts(ob.p) > 0; }), Ya = Ua.filter(function (ob) { return R.areaPts(ob.p) < 0; });
var Za = Xa.map(function (ob) {
var pb = Ya.filter(function (qb) { return R.contem([ob], qb.p[0][0], qb.p[0][1]); });
return { anel: ob, regiao: [ob].concat(pb), area: R.area([ob].concat(pb)), centro: R.centroide(ob.p) };
});
Za.sort(function (ob, pb) { var qb = Math.round(ob.centro[1] / 80), rb = Math.round(pb.centro[1] / 80); return qb !== rb ? qb - rb : ob.centro[0] - pb.centro[0]; });
Za.forEach(function (ob, pb) { ob.num = pb + 1; ob.id = "Q" + m(pb + 1); ob.nome = "Quadra " + m(pb + 1); });
var _a = [], $a = [], ab = S.parcelamento, bb = _.acrescimoEsquina;
if (!(ab.prof > 0) || (ab.modo === "frente" ? !(ab.frente > 0) : !(ab.n > 0))) V.push("Parcelamento não definido: informe a profundidade e a " + (ab.modo === "frente" ? "frente-alvo" : "quantidade de lotes") + " — as quadras ficam sem lotes e a área toda vai para \"remanescente de quadra\".");
Za.forEach(function (ob) {
var pb = F(ob, ab, R, $, bb), qb = 0;
ob.lotes = pb.lotes.map(function (rb) {
qb++;
var sb = C(rb.anel, R, rb.cadeia), tb = { id: ob.id + "-L" + m(qb), quadra: ob.id, quadraNum: ob.num, num: qb, anel: rb.anel, area: sb.area, perimetro: sb.perimetro, frente: sb.frente, esquina: sb.esquina, nFrentes: sb.nFrentes, fundoMedio: sb.fundoMedio };
tb.motivos = D(tb, $); tb.ok = tb.motivos.length === 0;
_a.push(tb); return tb;
});
ob.resto = pb.resto.filter(function (rb) { return Math.abs(R.areaPts(rb.p)) > 1e-6; });
ob.areaLotes = ob.lotes.reduce(function (rb, sb) { return rb + sb.area; }, 0); ob.areaResto = R.area(ob.resto);
$a = $a.concat(ob.resto);
});
var cb = _a.reduce(function (ob, pb) { return ob + pb.area; }, 0), db = R.area($a);
var eb = [];
_a.forEach(function (ob) { ob.anel.p.forEach(function (pb, qb) { eb.push({ lote: ob, a: pb, b: ob.anel.p[(qb + 1) % ob.anel.p.length] }); }); });
function fb(ob) {
var pb = null, qb = Infinity; La.forEach(function (rb) { var sb = R.distPolilinha(ob[0], ob[1], rb.pts) - rb.largura / 2; if (sb < qb) { qb = sb; pb = rb; } });
return pb && qb < 2 ? pb.nome : "via pública";
}
_a.forEach(function (ob) {
ob.lados = w(ob.anel.p, W.norte);
ob.lados.forEach(function (pb, qb) {
var rb = ob.anel.p[qb], sb = ob.anel.p[(qb + 1) % ob.anel.p.length], tb = ob.anel.t[qb], ub = [(rb[0] + sb[0]) / 2, (rb[1] + sb[1]) / 2], vb = "";
if (tb === "via") vb = "frente para " + fb(ub);
else if (tb === "gleba") vb = "divisa da gleba (confrontante: [informar])";
else if (tb === "app") vb = "Área de Preservação Permanente";
else if (tb === "faixa") vb = "faixa não edificável";
else if (tb === "decl") vb = "área de declividade igual ou superior a " + S.declividade.limite + " %";
else if (tb === "verde") vb = "área verde / espaço livre";
else if (tb === "inst") vb = "área institucional";
else {
var wb = null; eb.forEach(function (xb) { if (!wb && xb.lote !== ob && R.distSeg(ub[0], ub[1], xb.a, xb.b) < 1e-4) wb = xb.lote; });
vb = wb ? "Lote " + m(wb.num) + " da Quadra " + m(wb.quadraNum) : "remanescente da quadra (área não parcelada)";
}
pb.confrontante = vb; pb.rotulo = tb;
});
});
Za.forEach(function (ob) { ob.lados = w(ob.anel.p, W.norte); });
var gb = Z - na - qa - ta - wa - za;
var hb = [
{ id: "gleba", nome: "Gleba (área total)", area: Z, grupo: "total" },
{ id: "leito", nome: "Curso d'água (leito)", area: na, grupo: "restricao", fonte: "a APP é medida desde a borda da calha do leito regular (Lei 12.651/2012, art. 4º, I): o leito não é APP, mas também não é lotável" },
{ id: "dominio", nome: "Faixa de domínio (área do órgão)", area: qa, grupo: "restricao", fonte: "faixa de domínio de rodovia/ferrovia: pertence ao órgão (a faixa não edificável de 15 m começa na borda dela)" },
{ id: "app", nome: "APP — curso d'água, nascente e polígonos de APP", area: ta, grupo: "restricao", fonte: o.app },
{ id: "faixa", nome: "Faixa não edificável", area: wa, grupo: "restricao", fonte: fa.some(function (ob) { return ob.tipo === "faixa" && /Lei 12/.test(ob.fonte || ""); }) ? o.appUrbana + "; " + o.rodovia + "; " + o.ferrovia : o.rodovia + "; " + o.ferrovia },
{ id: "decl", nome: "Declividade igual ou superior a " + S.declividade.limite + " %", area: za, grupo: "restricao", fonte: o.decl },
{ id: "viario", nome: "Sistema viário", area: Qa, grupo: "publica", fonte: o.publicas },
{ id: "verde", nome: "Áreas verdes / espaços livres de uso público", area: Va, grupo: "publica", fonte: o.publicas },
{ id: "inst", nome: "Áreas institucionais (equipamentos comunitários)", area: Wa, grupo: "publica", fonte: o.comunitarios },
{ id: "lotes", nome: "Lotes (" + _a.length + ")", area: cb, grupo: "lotes" },
{ id: "resto", nome: "Remanescente de quadra (não parcelado)", area: db, grupo: "resto" }
];
var ib = hb.reduce(function (ob, pb) { return pb.id === "gleba" ? ob : ob + pb.area; }, 0), jb = Math.max(0.01, Z * 1e-7), kb = Z - ib;
hb.forEach(function (ob) { ob.pctGleba = Z > 0 ? 100 * ob.area / Z : 0; ob.pctLoteavel = gb > 0 && ob.grupo !== "restricao" && ob.id !== "gleba" ? 100 * ob.area / gb : null; });
var lb = Qa + Va + Wa;
var mb = M(_, { gleba: Z, loteavel: gb, viario: Qa, verde: Va, inst: Wa, publica: lb });
var nb = ["Azimutes e rumos referidos ao norte verdadeiro, pela implantação da obra (ângulo do norte: " + l(W.norte, 4) + "°). Vértices numerados no sentido horário (visto na planta, com o norte para cima), a partir do vértice 1.", "Distâncias e áreas medidas no plano topográfico local do modelo, sem projeção UTM e sem correção de convergência meridiana. Memorial para REGISTRO exige levantamento topográfico e georreferenciamento feitos por profissional habilitado: este memorial é de estudo/projeto."];
W.notasTecnicas = nb;
W.quadro = { viarioEmRestricao: Sa, linhas: hb, soma: ib, erro: kb, tolerancia: jb, fecha: Math.abs(kb) <= jb, areaLoteavel: gb, areaPublica: lb, comparacao: mb, base: _.base };
if (!W.quadro.fecha) U.push("O QUADRO DE ÁREAS NÃO FECHA: sobram " + l(kb, 4) + " m² entre a gleba e a soma das parcelas. Não emita o memorial até achar a diferença.");
W.ok = true; W.restricoes = fa; W.declividadeInfo = Ba; W.ruas = La; W.quadras = Za; W.lotes = _a; W.minimos = $; W.publicas = Ta;
W.regioes = { gleba: Y, leito: la, dominio: oa, app: ra, faixa: ua, decl: Aa, via: Oa, loteavel: ya, resto: $a };
W.resumo = { gleba: Z, lotes: _a.length, lotesFora: _a.filter(function (ob) { return !ob.ok; }).length, quadras: Za.length, ruas: La.length, comprimentoRuas: La.reduce(function (ob, pb) { return ob + pb.comprimento; }, 0) };
J(W, S);
return W;
}
function J(P, Q) {
var R = [o.lote, o.publicas, o.zona];
if (Q.cursos.length || Q.areas.some(function (S) { return S.tipo === "app"; })) R.push(o.app);
if (Q.urbanaConsolidada) R.push(o.appUrbana);
if (Q.faixas.some(function (S) { return S.tipo === "rodovia"; })) R.push(o.rodovia);
if (Q.faixas.some(function (S) { return S.tipo === "ferrovia"; })) R.push(o.ferrovia);
if (Q.declividade.ativa) R.push(o.decl);
P.fontes = R;
}
function K(P) { var Q = 0, R; for (R = 0; R + 1 < P.length; R++) Q += Math.sqrt(Math.pow(P[R + 1][0] - P[R][0], 2) + Math.pow(P[R + 1][1] - P[R][1], 2)); return Q; }
function L(P) {
function Q(Y, Z, _) { return (Z[0] - Y[0]) * (_[1] - Y[1]) - (Z[1] - Y[1]) * (_[0] - Y[0]); }
var R = P.length, S, T;
for (S = 0; S < R; S++) for (T = S + 1; T < R; T++) {
if (Math.abs(S - T) === 1 || (S === 0 && T === R - 1)) continue;
var U = P[S], V = P[(S + 1) % R], W = P[T], X = P[(T + 1) % R];
if (Q(U, V, W) * Q(U, V, X) < 0 && Q(W, X, U) * Q(W, X, V) < 0) return true;
}
return false;
}
function M(P, Q) {
var R = P.base === "loteavel" ? Q.loteavel : Q.gleba, S = P.base === "loteavel" ? "da área loteável" : "da gleba", T = [];
function U(V, W, X, Y) {
var Z = P[V], _ = R > 0 ? 100 * X / R : 0;
if (!h(Z)) { T.push({ k: V, nome: W, pct: _, ref: null, situacao: "parâmetro do município — informe", ok: null }); return; }
var $ = Y === "min" ? _ + 1e-9 >= Z : _ <= Z + 1e-9;
T.push({ k: V, nome: W, pct: _, ref: Z, situacao: ($ ? "atende" : "NÃO ATENDE") + ": " + l(_, 2) + " % " + S + (Y === "min" ? " (mínimo " : " (máximo ") + l(Z, 2) + " %)", ok: $ });
}
U("pctAreaPublica", "Áreas públicas (viário + verde + institucional)", Q.publica, "min");
U("pctViario", "Sistema viário", Q.viario, "max");
U("pctVerde", "Área verde / espaço livre", Q.verde, "min");
U("pctInstitucional", "Institucional", Q.inst, "min");
return T;
}
function N(P) {
var Q = e(); if (!Q || !P) return null;
var R = Q.normalizar(P), S = Q.larguraLado(R.ladoE) + Q.larguraLado(R.lado), T = Q.larguraPista(R.ladoE) + Q.larguraPista(R.lado);
return { id: R.id, nome: R.nome, largura: k(S), pista: k(T) };
}
var O = { VERSAO: 1, LEIS: n, FONTES: o, MIN_FEDERAL: p, PARAM_MUNICIPIO: q, TIPOS_AREA: r, normalizar: v, calcular: I, faixaApp: t, ladosDe: w,
cadeiasDeFrente: y, celulaDe: B, dividirQuadra: F, medirLote: C, verificarLote: D, minimos: E, comparar: M, resumoSecao: N, seCruza: L };
a.InfLote = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
