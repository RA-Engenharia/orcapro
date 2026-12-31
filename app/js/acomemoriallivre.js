/*RA:9189b8ac22572efd90731485ef0289ec:d786014bb2e9bb9fb8c84ca2000f2dd8*/
(function (a) {
"use strict";
function b() { var L = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (M) { return null; } })() : null); return L && L.ed8800 ? L.ed8800() : "2008"; }
function c(L, M) { if (a[L]) return a[L]; if (typeof require === "function") { try { return require(M); } catch (N) {} } return null; }
function d(L) { return typeof L === "number" && isFinite(L); }
function e(L, M) { if (L == null || L === "") return M; var N = Number(L); return isFinite(N) ? N : M; }
function f(L) { return Array.isArray(L) ? L : []; }
function g(L) { return L && typeof L === "object" && !Array.isArray(L) ? L : {}; }
var h = String.fromCharCode(160), i = "−", j = [];
function k(L, M) {
if (!d(L)) return "—";
M = M == null ? 2 : M;
var N = Math.abs(L).toFixed(M), O = N.split("."), P = O[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
var Q = Number(N) === 0;
return (L < 0 && !Q ? i : "") + P + (M ? "," + O[1] : "");
}
function l(L, M, N) { return k(L, M) + h + N; }
function m(L) { return String(L == null ? "" : L).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var n = /(^|[^A-Za-z_\u00C0-\u024F])([tbh])([fw])(s|i|1|2)?(?![A-Za-z0-9_\u00C0-\u024F])/g;
function o(L) { return String(L == null ? "" : L).replace(n, function (M, N, O, P, Q) { return N + O + "<sub>" + P + (Q || "") + "</sub>"; }); }
function p(L, M) { var N = String(L == null ? "" : L); if (/\b(undefined|NaN|null|Infinity)\b/.test(N)) { j.push((M || "texto") + ": " + N.slice(0, 120)); N = N.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]"); } return m(N); }
function q(L, M) { var N = L == null ? "" : String(L).trim(); return N ? m(N) : '<span class="ph">[' + m(M) + "]</span>"; }
function r(L, M) { return "<td" + (M ? ' class="' + M + '"' : "") + ">" + (L == null ? "" : L) + "</td>"; }
function s(L, M, N) {
N = N || {};
return '<table class="t' + (N.cls ? " " + N.cls : "") + '">' + (N.legenda ? "<caption>" + N.legenda + "</caption>" : "") + "<thead><tr>" + L.map(function (O) { var P = typeof O === "object"; return "<th" + (P && O.n ? ' class="n"' : "") + ">" + (P ? O.t : O) + "</th>"; }).join("") + "</tr></thead><tbody>" +
M.map(function (O) { var P = O.cls; var Q = O.c || O; return "<tr" + (P ? ' class="' + P + '"' : "") + ">" + Q.map(function (R, S) { var T = L[S], U = typeof T === "object" && T.n; return r(R, U ? "n" : ""); }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
function t(L, M) { return '<div class="caixa' + (M ? " alerta" : "") + '">' + L + "</div>"; }
function u(L) { return L ? '<span class="ok">atende</span>' : '<span class="falha">não atende</span>'; }
function v(L) { return d(L) ? String(Math.round(L * 10) / 10) : "0"; }
function w(L) { if (L instanceof Date) { var M = function (N) { return (N < 10 ? "0" : "") + N; }; return M(L.getDate()) + "/" + M(L.getMonth() + 1) + "/" + L.getFullYear(); } return L ? String(L) : (function () { var N = new Date(), O = function (P) { return (P < 10 ? "0" : "") + P; }; return O(N.getDate()) + "/" + O(N.getMonth() + 1) + "/" + N.getFullYear(); })(); }
var x = { pilar: "Pilar", viga: "Viga", terca: "Terça", diagonal: "Diagonal" };
var y = { rigida: "rígida", rotulada: "rotulada", continua: "contínua", livre: "livre (balanço)", apoio: "apoio" };
var z = [
["ABNT NBR 8800", "Projeto de estruturas de aço e de estruturas mistas de aço e concreto de edifícios", "2024 (errata 02/2025)", "__ED8800__"],
["ABNT NBR 14762", "Dimensionamento de estruturas de aço constituídas por perfis formados a frio", "2010", "2010 (método da resistência direta, Anexo C)"],
["ABNT NBR 6120", "Ações para o cálculo de estruturas de edificações", "2019", "2019 (texto oficial na biblioteca técnica)"],
["ABNT NBR 8681", "Ações e segurança nas estruturas — procedimento", "2025", "coeficientes γf e ψ das Tabelas 1 e 2 da NBR 8800:2008 — conferir na 8681:2025"],
["ABNT NBR 6123", "Forças devidas ao vento em edificações", "2023", "__ED6123__"]
];
function A(L, M) {
var N = L.modelo, O = {}; f(N.modelo.nos).forEach(function (ba) { O[ba.id] = ba; });
var P = Math.cos(Math.PI / 6), Q = 0.5;
function R(ba) { return [(ba.x - ba.z) * P, -(ba.y + (ba.x + ba.z) * Q)]; }
var S = f(N.modelo.nos).map(R); if (!S.length) return "";
var T = [Infinity, Infinity], U = [-Infinity, -Infinity]; S.forEach(function (ba) { T[0] = Math.min(T[0], ba[0]); T[1] = Math.min(T[1], ba[1]); U[0] = Math.max(U[0], ba[0]); U[1] = Math.max(U[1], ba[1]); });
var V = 640, W = M && M.alturaMax || 380, X = 30, Y = Math.min((V - 2 * X) / Math.max(1e-6, U[0] - T[0]), (W - 2 * X) / Math.max(1e-6, U[1] - T[1]));
function Z(ba) { var ca = R(ba); return [X + (ca[0] - T[0]) * Y, X + (ca[1] - T[1]) * Y]; }
var _ = {}; f(N.membros).forEach(function (ba) { f(ba.segs).forEach(function (ca) { _[ca] = ba; }); });
var $ = { pilar: "#1f4f78", viga: "#2d6a9c", terca: "#4f86b8", diagonal: "#8a6d1f" };
var aa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + V + " " + W + '" width="' + V + '" height="' + W + '" font-family="Segoe UI, Arial" font-size="9">';
f(N.modelo.barras).forEach(function (ba) {
var ca = O[ba.i], da = O[ba.j]; if (!ca || !da) return;
var ea = Z(ca), fa = Z(da), ga = _[ba.id], ha = ga && L.membros ? L.membros[ga.id] : null, ia = ha && ha.razao > 1 ? "#b3261e" : ($[ga ? ga.papelLivre : ""] || "#555");
aa += '<line x1="' + v(ea[0]) + '" y1="' + v(ea[1]) + '" x2="' + v(fa[0]) + '" y2="' + v(fa[1]) + '" stroke="' + ia + '" stroke-width="' + (ba.tracao ? 1 : 2.4) + '"' + (ba.tracao ? ' stroke-dasharray="4 3"' : "") + "/>";
});
f(N.membros).forEach(function (ba) {
var ca = O[ba.nos[0]], da = O[ba.nos[ba.nos.length - 1]]; if (!ca || !da) return;
var ea = Z(ca), fa = Z(da);
aa += '<text x="' + v((ea[0] + fa[0]) / 2 + 3) + '" y="' + v((ea[1] + fa[1]) / 2 - 3) + '" fill="#1d2733">' + m(ba.id) + "</text>";
});
f(N.modelo.apoios).forEach(function (ba) { var ca = O[ba.no]; if (!ca) return; var da = Z(ca); aa += '<path d="M' + v(da[0]) + " " + v(da[1]) + " l-6 9 h12 z\" fill=\"" + (ba.rz && ba.rx ? "#1d2733" : "#ffffff") + '" stroke="#1d2733" stroke-width="0.8"/>'; });
return aa + "</svg>";
}
function B(L, M) {
var N = L.modelo, O = {}, P = {}, Q = [0, 0, 0];
f(N.modelo.nos).forEach(function (S) { O[S.id] = S; });
f(N.modelo.barras).forEach(function (S) { P[S.id] = S; });
function R(S) { var T = O[S.i], U = O[S.j], V = [U.x - T.x, U.y - T.y, U.z - T.z], W = Math.sqrt(V[0] * V[0] + V[1] * V[1] + V[2] * V[2]); return { L: W, fh: W > 0 ? Math.sqrt(V[0] * V[0] + V[2] * V[2]) / W : 0 }; }
f(M.cargas).forEach(function (S) {
if (S.tipo === "no") { for (var T = 0; T < 3; T++) Q[T] += e((S.F || [])[T], 0); return; }
if (S.tipo === "barra") {
var U = P[S.barra]; if (!U || S.sistema === "local") return; var V = R(U), W = S.q || [0, 0, 0], X = S.q2 || W, Y = (e(S.b, 1) - e(S.a, 0)) * V.L * (S.projetada ? V.fh : 1);
for (var Z = 0; Z < 3; Z++) Q[Z] += (e(W[Z], 0) + e(X[Z], 0)) / 2 * Y;
return;
}
if (S.tipo === "pesoProprio") f(N.modelo.barras).forEach(function (_) { if (S.barras && S.barras.indexOf(_.id) < 0) return; Q[1] -= 78.5 * e(_.secao.A, 0) * R(_).L * e(S.fator, 1); });
});
return Q;
}
function C(L, M) {
var N = L.analise && L.analise.combinacoes ? L.analise.combinacoes["caso_" + M.id] : null, O = [0, 0, 0];
if (!N || !N.reacoes) return null;
Object.keys(N.reacoes).forEach(function (P) { for (var Q = 0; Q < 3; Q++) O[Q] += e(N.reacoes[P][Q], 0); });
return O;
}
function D(L, M) {
var N = c("AcoDimensionar", "./acodimensionar.js"), O = { Nmin: 0, Nmax: 0, V: 0, Mz: 0, My: 0, pontas: { ini: { N: 0, V: 0, M: 0 }, fim: { N: 0, V: 0, M: 0 } } };
f(L.combinacoes).forEach(function (P) {
if (P.tipo !== "ELU" || !N) return;
var Q = N.estacoesMembro(L.analise, M, P.id); if (!Q.length) return;
Q.forEach(function (R) { O.Nmin = Math.min(O.Nmin, R.N); O.Nmax = Math.max(O.Nmax, R.N); O.V = Math.max(O.V, Math.sqrt(R.Vy * R.Vy + R.Vz * R.Vz)); O.Mz = Math.max(O.Mz, Math.abs(R.Mz)); O.My = Math.max(O.My, Math.abs(R.My)); });
[["ini", Q[0]], ["fim", Q[Q.length - 1]]].forEach(function (R) { var S = O.pontas[R[0]], T = R[1]; if (Math.abs(T.N) > Math.abs(S.N)) S.N = T.N; S.V = Math.max(S.V, Math.sqrt(T.Vy * T.Vy + T.Vz * T.Vz)); S.M = Math.max(S.M, Math.sqrt(T.Mz * T.Mz + T.My * T.My)); });
});
return O;
}
function E(L, M) {
var N = L.modelo || {}, O = f(N.pecas), P = [], Q = N.noInfo || {};
function R(S, T) {
return f(M).filter(function (U) { var V = f(U.info && U.info.pecas).map(String), W = String(U.info && U.info.tipologia || ""); return T ? (V.length === 1 && V[0] === String(S[0]) && /^base-/.test(W)) : (V.indexOf(String(S[0])) >= 0 && S.slice(1).some(function (X) { return V.indexOf(String(X)) >= 0; })); })[0] || null;
}
f(N.membros).forEach(function (S) {
if (S.papelLivre === "pilar") {
var T = -1; O.forEach(function (U, V) { if (U && String(U.id) === String(S.peca)) T = V; });
["ini", "fim"].forEach(function (U) {
var V = g(S.pontas)[U] || {}; if (V.tipo === "livre" || V.tipo === "apoio") return;
var W = U === "ini" ? S.nos[0] : S.nos[S.nos.length - 1], X = Q[W]; if (!X) return;
var Y = f(X.passa).map(function (aa) { return O[aa]; }).filter(Boolean), Z = f(X.ends).filter(function (aa) { return aa.ip !== T && O[aa.ip] && O[aa.ip].papel === "pilar"; }).map(function (aa) { return O[aa.ip]; });
var _ = Y.concat(Z); if (!_.length) return;
var $ = R([S.peca].concat(_.map(function (aa) { return aa.id; })), false);
P.push({ tipo: "pilar", peca: S.peca, no: W, cond: V.tipo, texto: S.id + " (" + (U === "ini" ? "pé" : "topo") + ") × " + _.map(function (aa) { return aa.mid || aa.id; }).join(", ") + (Z.length ? " (emenda)" : " (peça contínua)"), lig: $, incoerente: null });
});
return;
}
["ini", "fim"].forEach(function (U) {
var V = g(S.pontas)[U] || {}; if (V.tipo === "livre" || V.tipo === "apoio") return;
var W = U === "ini" ? S.nos[0] : S.nos[S.nos.length - 1], X = Q[W]; if (!X) return;
var Y = f(X.ends).map(function (aa) { return aa.ip; }).concat(f(X.passa)).map(function (aa) { return O[aa]; }).filter(function (aa) { return aa && String(aa.id) !== String(S.peca); });
if (!Y.length) return;
var Z = R([S.peca].concat(Y.map(function (aa) { return aa.id; })), false), _ = Z && Z.info ? Z.info.familia : null;
var $ = Z && _ ? ((V.tipo === "rigida" || V.tipo === "continua") && _ === "flexivel" ? "flexível num nó rígido do cálculo" : (V.tipo === "rotulada" && (_ === "rigida" || _ === "semirrigida") ? "rígida num nó rotulado do cálculo" : null)) : null;
P.push({ tipo: "no", peca: S.peca, no: W, cond: V.tipo, texto: S.id + " (" + (U === "ini" ? "início" : "fim") + ") × " + Y.map(function (aa) { return aa.mid || aa.id; }).join(", "), lig: Z, incoerente: $ });
});
});
f(N.bases).forEach(function (S) {
var T = R([S.peca], true), U = T && T.info ? String(T.info.tipologia) : "", V = /engastada/.test(U) ? "engastada" : (/rotulada|quimico/.test(U) ? "rotulada" : null);
P.push({ tipo: "base", peca: S.peca, no: S.no, cond: S.tipo, texto: "base de " + S.mid, lig: T, incoerente: T && V && V !== (S.tipo === "engaste" ? "engastada" : S.tipo) ? "placa " + V + " numa base " + S.tipo + " do cálculo" : null });
});
return P;
}
function F(L) {
var M = c("AcoIsopletas", "./acoisopletas.js"), N = g(L && L.v0Info), O = e(N.lat, NaN), P = e(N.lon, NaN);
if (!M || typeof M.svgMapa !== "function" || !d(O) || !d(P)) return '<p class="nota">Mapa de isopletas não incluído: coordenadas da obra não informadas (V0 informado direto).</p>';
var Q = "", R = "", S = g(N.mapa), T = f(S.distanciasKm).filter(d), U = Math.max(150, Math.min(700, (T.length ? Math.max.apply(null, T) : 300) * 1.25));
try { Q = M.svgMapa(O, P, { largura: 318, rotulo: "Obra" }); R = M.svgMapa(O, P, { largura: 318, rotulo: "Obra", zoomKm: U }); } catch (V) { return '<p class="nota">Mapa de isopletas não gerado: ' + m(V && V.message) + "</p>"; }
return '<figure class="fig"><div class="par" style="display:flex;gap:10px;flex-wrap:wrap">' + Q + R + "</div><figcaption>Mapa de isopletas da velocidade básica V0 (m/s) com a obra marcada; à direita, a região da obra. Fonte: " + m((M.FONTE && M.FONTE.citacao) || "NBR 6123, Figura 1") + ".</figcaption></figure>";
}
function G(L, M) {
j = [];
M = M || {};
if (!L || !L.ok || L.tipo !== "livre") return { ok: false, motivo: "O memorial sai de um cálculo da estrutura desenhada que fechou." };
var N = L.modelo, O = g(M.obra), P = g(M.empresa), Q = g(M.responsavel), R = g(M.imagens), S = M.revisao || "R00", T = w(M.data);
var U = O.nome || "Obra", V = [], W = [], X = 0, Y = 0;
var Z = f(N.membros), _ = g(L.cargasResumo);
function $(bb, cb) { X++; return '<figure class="fig">' + bb + "<figcaption>Figura " + X + " — " + cb + "</figcaption></figure>"; }
function aa(bb) { Y++; return "Tabela " + Y + " — " + bb; }
function ba(bb, cb, db) { W.push({ id: bb, titulo: cb, html: db }); }
var ca = {}; Z.forEach(function (bb) { ca[bb.papelLivre] = (ca[bb.papelLivre] || 0) + 1; });
var da = g(N.layout), ea = d(da.vao) ? l(da.vao, 2, "m") + " × " + l(da.Lt, 2, "m") + " em planta, altura " + l(da.H, 2, "m") : "";
var fa = Object.keys(ca).map(function (bb) { return ca[bb] + " " + (x[bb] || bb).toLowerCase() + (ca[bb] > 1 ? (bb === "viga" ? "s" : bb === "pilar" ? "es" : "s") : ""); }).join(", ");
var ga = c("AcoLigSugere", "./acoligsugere.js"), ha = f(M.ligacoes).length ? M.ligacoes : (a.MetalLigSugUI && a.MetalLigSugUI.ligacoesDoModelo ? a.MetalLigSugUI.ligacoesDoModelo() : []);
var ia = E(L, ha), ja = ia.filter(function (bb) { return !bb.lig; }), ka = ia.filter(function (bb) { return bb.lig && (!bb.lig.resultado || !bb.lig.resultado.ok); }),
la = ia.filter(function (bb) { return bb.lig && bb.lig.comCalculo && !bb.lig.confere; }), ma = ia.filter(function (bb) { return bb.incoerente; });
var na = ia.filter(function (bb) { return bb.lig && !bb.lig.comCalculo; });
var oa = ia.filter(function (bb) { return bb.lig && bb.lig.resultado && f(bb.lig.resultado.naoVerificadoCritico).length; });
function pa(bb) { var cb = bb.map(function (eb) { return f(eb.lig.resultado.naoVerificadoCritico).join(" "); }).join(" "), db = [];
if (/qu[íi]mico/i.test(cb)) db.push("chumbador químico: dados do fabricante"); if (/fck/i.test(cb)) db.push("ancoragem do chumbador: fck da fundação");
return db.length ? db.join("; ") : "pendência crítica: ver a ligação"; }
var qa = ia.length > 0 && !ja.length && !ka.length && !la.length && !ma.length && !na.length && !oa.length;
var ra = (ja.length ? ja.length + " sem ligação; " : "") + (na.length ? na.length + " com os esforços guardados na ligação (NÃO refeita(s) com este cálculo — recalcule com a estrutura desenhada); " : "") +
(la.length ? la.length + " desenhada(s) diferente(s) do que este cálculo dimensiona (reaplique); " : "") + (ka.length ? ka.length + " NÃO atende(m); " : "") + (ma.length ? ma.length + " incoerente(s) com o modelo; " : "") + (oa.length ? oa.length + " com verificação NÃO feita (" + oa[0].lig.resultado.naoVerificadoCritico[0] + "); " : "");
var sa = !ia.length || !ha.length ? "" : (qa ? "; as " + ia.length + " ligações (nós e bases) atendem com os esforços deste cálculo" :
"; ligações: " + (ia.length - ja.length) + " de " + ia.length + " desenhadas" + (na.length ? ", " + na.length + " NÃO refeita(s) com os esforços deste cálculo" : "") + (ka.length ? ", " + ka.length + " NÃO atende(m)" : "") + (la.length ? ", " + la.length + " desenhada(s) diferente(s) do dimensionado" : "") + (ma.length ? ", " + ma.length + " incoerente(s) com o modelo" : "") + (oa.length ? ", " + oa.length + " com verificação NÃO feita (" + pa(oa) + ") — não emitir" : ""));
var ta = f(L.naoVerificados), ua = L.situacao && L.situacao.id === "incompleto";
var va = f(ha).some(function (bb) { return bb && bb.resultado && bb.resultado.ajusteCota; }), wa = !ha.length || !ia.length;
var xa = L.barrasAprovadas != null ? L.barrasAprovadas : L.aprovado;
if (!ua && L.aprovado && (wa || va)) sa = sa + (wa ? "; ligações e placas de base NÃO dimensionadas" : "") + (va ? "; AJUSTE DE COTA da fundação pendente" : "") + " — não emitir";
var ya = f(M.pendenciasExternas).filter(function (bb) { return bb; }).map(String);
if (ya.length) { sa = sa + "; " + ya.join("; ") + " — não emitir"; ya.forEach(function (bb) { V.push(bb); }); }
var za = ua ? '<span class="falha">INCOMPLETO — barras ' + (xa ? "atendem" : "não atendem") + "; NÃO verificado: " + m(ta.map(function (bb) { return bb.tema + " (" + bb.motivo + ")"; }).join("; ")) + m(sa) + "</span>" : L.aprovado && qa && !wa && !va && !ya.length ? '<span class="ok">todas as verificações do cálculo atendem' + m(sa) + "</span>" : (L.aprovado ? '<span class="falha">barras atendem' + m(sa) + "</span>" : '<span class="falha">' + L.falhas + " verificação(ões) das barras não atende(m)" + (ta.length ? "; NÃO verificado: " + m(ta.map(function (bb) { return bb.tema + " (" + bb.motivo + ")"; }).join("; ")) : "") + m(sa) + "</span>");
ba("objeto", "Objeto, escopo e premissas",
"<p>Este memorial apresenta o cálculo da estrutura de aço <b>modelada no OrçaPRO</b> peça a peça (" + m(fa) + "; " + m(ea) + "), com as ações da NBR 6120:2019 lançadas por área e por ponto" + (L.vento ? ", e o vento da NBR 6123" : "") + ". A análise é de 2ª ordem (P-Δ e P-δ) com imperfeições, e cada barra é verificada pela NBR 8800 (perfis laminados, soldados, tubos e barras) ou pela NBR 14762 (formados a frio).</p>" +
"<p>O modelo de cálculo é lido da geometria desenhada: as pontas que se tocam formam os nós, a peça que passa por um nó continua por ele, os apoios são as bases dos pilares e os pontos indicados pelo engenheiro; a condição de cada ligação vem da ligação desenhada ou, sem ela, do padrão informado na seção " + "4" + ". Unidades: kN, m, kN·m (tensões em MPa). Eixos: X e Z horizontais, Y vertical para cima; nos esforços, N > 0 é tração.</p>" +
s(["Item", "Valor"], [
["Barras do modelo", Z.length + " (" + m(fa) + ")"], ["Nós", String(f(N.modelo.nos).length)], ["Apoios", String(f(N.modelo.apoios).length)],
["Peso de aço dos perfis", l(L.peso, 0, "kg") + (d(L.taxa) ? " (" + l(L.taxa, 1, "kg/m²") + " da área carregada de " + l(L.areaCarregada, 1, "m²") + ")" : "")],
["Situação", za]
], { legenda: aa("Resumo da estrutura calculada") }) +
(R.perspectiva ? $('<img src="' + m(R.perspectiva) + '" alt="Perspectiva">', "Perspectiva do modelo calculado (aproveitamento das barras)") : $(A(L), "Modelo de cálculo em perspectiva isométrica (barras e apoios; em vermelho as que não atendem)")));
ba("normas", "Normas e edições", s(["Norma", "Título", "Edição vigente", "Edição usada no cálculo"], z.filter(function (bb) { return bb[0] !== "ABNT NBR 6123" || L.vento; }).map(function (bb) { return [m(bb[0]), m(bb[1]), m(bb[2]), m(bb[3] === "__ED8800__" ? (b() === "2008" ? "2008 em todas as verificações (compressão com o fator Q do Anexo F, FLT do Anexo G com Cb, deslocabilidade 1,1/1,4)" : "2024 (compressão por área efetiva, Cb só no Mcr, deslocabilidade 1,13/1,55)") : bb[3] === "__ED6123__" ? "S3 da " + (g(g(L.vento).s3Info).edicao || "1988") + "; pressão interna da 2023; V0, S1, S2 e pressão externa das tabelas de 1988 (ver a seção de ações)" : bb[3])]; }), { legenda: aa("Normas aplicadas") }) +
'<p class="nota">O dimensionamento segue a ABNT NBR 8800:' + b() + ' em todas as verificações. A NBR 6123:2023 e a NBR 8681:2025 ainda não estão no texto oficial da biblioteca técnica: cada verificação cita o item e a edição usados.</p>');
var Aa = {}; Z.forEach(function (bb) { var cb = g(bb.aco); if (!Aa[cb.id]) Aa[cb.id] = { a: cb, ps: [] }; Aa[cb.id].ps.push(bb.id); });
ba("materiais", "Materiais", s(["Aço", { t: "fy (MPa)", n: 1 }, { t: "fu (MPa)", n: 1 }, "Barras"], Object.keys(Aa).map(function (bb) { var cb = Aa[bb].a; return [m(cb.id), k(cb.fy, 0), k(cb.fu, 0), m(Aa[bb].ps.join(", "))]; }), { legenda: aa("Aços das barras") }) +
"<p>Constantes do aço (NBR 8800:2008, 4.5.2.9): E = 200.000 MPa, G = 77.000 MPa, ν = 0,3; peso específico 78,5 kN/m³ (NBR 6120:2019, Tabela 1). Coeficientes das resistências: γa1 = 1,10 e γa2 = 1,35 (NBR 8800:2008, Tabela 3).</p>");
var Ba = g(L.envoltorio);
if (Ba.tipo) {
var Ca = f(Ba.faces), Da = (function () {
var bb = g(Ba.caixa); if (!d(bb.x0)) return "";
var cb = 520, db = 300, eb = 40, fb = Math.max(0.5, bb.x1 - bb.x0), gb = Math.max(0.5, bb.z1 - bb.z0), hb = Math.min((cb - 2 * eb) / fb, (db - 2 * eb) / gb);
function ib(lb) { return eb + (lb - bb.x0) * hb + ((cb - 2 * eb) - fb * hb) / 2; } function jb(lb) { return eb + (lb - bb.z0) * hb + ((db - 2 * eb) - gb * hb) / 2; }
var kb = '<svg viewBox="0 0 ' + cb + " " + db + '" width="' + cb + '" height="' + db + '" xmlns="http://www.w3.org/2000/svg" font-family="Arial" font-size="11">';
f(Ba.eixos).forEach(function (lb) { kb += '<line x1="' + v(ib(lb.x0)) + '" y1="' + v(jb(lb.z0)) + '" x2="' + v(ib(lb.x1)) + '" y2="' + v(jb(lb.z1)) + '" stroke="#9aa8b6" stroke-width="0.7" stroke-dasharray="8 3 2 3"/><text x="' + v(lb.dir === "x" ? ib(lb.c) : ib(lb.x0) - 10) + '" y="' + v(lb.dir === "x" ? jb(lb.z0) - 6 : jb(lb.c) + 4) + '" text-anchor="middle" fill="#5a6b7c">' + m(lb.nome) + "</text>"; });
if (f(Ba.contorno).length >= 3) kb += '<polygon points="' + Ba.contorno.map(function (lb) { return v(ib(lb[0])) + "," + v(jb(lb[1])); }).join(" ") + '" fill="#e8f1fa" stroke="none"/>';
Ca.forEach(function (lb, mb) { var nb = g(lb.fechamento), ob = nb.tipo && nb.tipo !== "aberta"; kb += '<line x1="' + v(ib(lb.a[0])) + '" y1="' + v(jb(lb.a[1])) + '" x2="' + v(ib(lb.b[0])) + '" y2="' + v(jb(lb.b[1])) + '" stroke="' + (ob ? "#0d6ebd" : "#d08a1e") + '" stroke-width="' + (ob ? 3.5 : 1.8) + '"' + (ob ? "" : ' stroke-dasharray="6 4"') + "/>"; var pb = (ib(lb.a[0]) + ib(lb.b[0])) / 2 + lb.normal[0] * 14, qb = (jb(lb.a[1]) + jb(lb.b[1])) / 2 + lb.normal[1] * 14; kb += '<text x="' + v(pb) + '" y="' + v(qb + 4) + '" text-anchor="middle" font-weight="bold" fill="' + (ob ? "#0d6ebd" : "#d08a1e") + '">' + (mb + 1) + "</text>"; });
return kb + '<text x="' + (cb - 8) + '" y="14" text-anchor="end" fill="#5a6b7c">N ↑ (z−)</text></svg>';
})();
var Ea = Ba.vento === "calculado" ? "calculado pela NBR 6123 com o fechamento das faces (Tabela 4 nas paredes, Tabelas 5/6 ou 17/18 na cobertura, cpi pelo 6.2 e Anexo D)" : Ba.vento === "interna" ? "não considerado: estrutura dentro de outra edificação (declarado pelo engenheiro)" : "NÃO VERIFICADO — " + ta.filter(function (bb) { return /Vento/.test(bb.tema); }).map(function (bb) { return bb.motivo; }).join("; ");
ba("geometria", "Geometria lida do modelo e envoltório",
"<p>O sistema leu a estrutura desenhada (sem formulário): " + f(Ba.resumo).map(function (bb) { return p(bb, "envoltório"); }).join(" ") + "</p>" +
(Da ? $(Da, "Planta: contorno da estrutura, eixos e as faces do envoltório (azul cheio = fechada; laranja tracejado = aberta)") : "") +
(Ca.length ? s(["#", "Face", { t: "Comprimento (m)", n: 1 }, { t: "Altura (m)", n: 1 }, "Pilares na face", "Fechamento"], Ca.map(function (bb, cb) { var db = g(bb.fechamento); return [String(cb + 1), p(bb.nome, "face"), k(bb.L, 2), k(bb.altura, 2), m(f(bb.marcas).join(", ") || "—"), p(db.nome || "Aberta", "face") + (db.h != null ? " (h = " + k(db.h, 2) + " m)" : "")]; }), { legenda: aa("Faces do envoltório (lidas da geometria) e o fechamento escolhido pelo engenheiro") }) : "") +
s(["Item", "Valor"], [["Tipo de planta", m({ retangular: "retangular", poligonal: "poligonal", plano: "num plano vertical só (pórtico/treliça plana)", pontual: "um pilar", vazio: "—" }[Ba.tipo] || Ba.tipo)], ["Área em planta", l(e(Ba.area, 0), 2, "m²")], ["Cobertura", p(g(Ba.coberturaFechamento).nome || "Sem cobertura", "cobertura") + (g(g(Ba.coberturaFechamento).telha).nome ? " — " + p(Ba.coberturaFechamento.telha.nome, "telha") + " (" + k(e(Ba.coberturaFechamento.telha.peso, NaN), 4) + " kN/m², " + p(Ba.coberturaFechamento.telha.texto, "telha") + ")" : "")], ["Vento", m(Ea)]], { legenda: aa("Envoltório") }));
}
var Fa = Z.map(function (bb) {
var cb = g(bb.flambagem), db = g(bb.travamentos), eb = g(bb.pontas).ini || {}, fb = g(bb.pontas).fim || {};
return [m(bb.id), p(bb.nome, "peça " + bb.id), m(x[bb.papelLivre] || bb.papel) + (bb.papel === "tirante" ? " (só tração)" : ""), m(bb.secao && bb.secao.nome), k(bb.L, 2),
m(y[eb.tipo] || eb.tipo) + " / " + m(y[fb.tipo] || fb.tipo), k(cb.Lx, 2) + " / " + k(cb.Ly, 2) + " / " + k(cb.Lz, 2),
(f(db.mais).length || f(db.menos).length) ? m(f(db.mais).map(function (gb) { return k(gb, 2); }).join("; ") || "—") : "pontas"];
});
var Ga = f(N.modelo.apoios).map(function (bb) { var cb = g(N.apoiosNo)[bb.no] || {}, db = f(N.modelo.nos).filter(function (fb) { return fb.id === bb.no; })[0] || {};
var eb = ["ux", "uy", "uz", "rx", "ry", "rz"].filter(function (fb) { return bb[fb] === true; }).join(", ");
return [m(bb.no), m(cb.mid || "—"), k(db.x, 2) + "; " + k(db.y, 2) + "; " + k(db.z, 2), m(cb.tipo || "—"), m(eb), p(cb.motivo || "", "apoio")]; });
var Ha = f(L.ligacoesDesenhadas).filter(function (bb) { return bb.tipo; });
ba("modelo", "Modelo estrutural",
"<p>O modelo tem " + f(N.modelo.barras).length + " barras de análise (" + Z.length + " peças divididas nos nós intermediários) e " + f(N.modelo.nos).length + " nós. Cada barra usa as propriedades do perfil do catálogo; o eixo local y é a altura da seção, como foi desenhada (giro da peça).</p>" +
s(["Barra", "Peça", "Papel", "Perfil", { t: "L (m)", n: 1 }, "Pontas (início / fim)", "Flambagem Lx / Ly / Lz (m)", "Mesa travada em (m)"], Fa, { legenda: aa("Barras, ligações nas pontas e comprimentos de flambagem decididos pelo sistema"), cls: "compacta" }) +
'<p class="nota">Lx: flambagem em torno do eixo de maior inércia; Ly: do de menor; Lz: torção. K = 1 entre os pontos travados de cada direção (análise de 2ª ordem com imperfeições — NBR 8800, 4.9.7); trecho com ponta livre = 2 × o comprimento. "Mesa travada em": posições, ao longo da barra, onde outra peça trava a mesa comprimida (flambagem lateral com torção); as pontas sempre contam.</p>' +
s(["Nó", "Pilar/peça", "Coordenadas x; y; z (m)", "Tipo", "Restrições", "Motivo"], Ga, { legenda: aa("Apoios") }) +
(Ha.length ? s(["Ligação", "Tipo considerado", "Peças"], Ha.map(function (bb) { return [m(bb.id), m(y[bb.tipo] || bb.tipo), m(bb.membros.join(", "))]; }), { legenda: aa("Ligações desenhadas no modelo (definem a condição de cálculo)") }) : "<p>Nenhuma ligação desenhada no modelo: as condições das pontas são as do padrão (Tabela anterior).</p>"));
var Ia = f(_.areas).map(function (bb) {
var cb = g(bb.distribuicao), db = g(bb.uso);
return [p(bb.nome, "área"), k(bb.area, 2), bb.g ? k(bb.g, 2) + " (" + m(bb.gCategoria || "") + (bb.gTexto ? "; " + p(bb.gTexto, "área") : "") + ")" : "—",
db.q != null ? k(db.q, 2) + "<br><span class=\"nota\">" + p(db.texto, "uso") + " — " + p(db.referencia, "uso") + "</span>" : "—",
cb.vaoPlaca ? k(cb.vaoPlaca, 2) + " m" : "—", m(f(cb.vigas).join(", ")),
Object.keys(g(cb.aplicada)).map(function (eb) { return eb + ": " + k(cb.aplicada[eb], 2) + " kN" + (d(g(cb.esperada)[eb]) ? " (q × A = " + k(cb.esperada[eb], 2) + ")" : ""); }).join("<br>")];
});
var Ja = f(_.pontuais).map(function (bb) { return [p(bb.nome, "pontual"), m(bb.no), k(bb.F[0], 2) + "; " + k(bb.F[1], 2) + "; " + k(bb.F[2], 2), m(bb.caso)]; });
var Ka = L.vento ? (function (bb) { return "<h3>Vento (NBR 6123)</h3>" + s(["Grandeza", "Valor"], [].concat(bb.v0Info && (bb.v0Info.descricao || d(bb.v0Info.lat)) ? [["Local da obra", m(bb.v0Info.descricao || "") + (d(bb.v0Info.lat) ? (bb.v0Info.descricao ? " — " : "") + k(bb.v0Info.lat, 4) + "°; " + k(bb.v0Info.lon, 4) + "°" : "")]] : [], [["V0", l(bb.v0, 1, "m/s") + (bb.v0Info ? " — " + p(bb.v0Info.texto || bb.v0Info.motivo || (bb.v0Info.mapa && bb.v0Info.mapa.texto) || "", "vento") : "")], ["S1", k(g(bb.s1).valor, 2)], ["S2", k(g(bb.s2).valor, 3)], ["S3", k(d(bb.s3) ? bb.s3 : g(bb.s3).valor, 2) + (bb.s3Info ? " — grupo " + m(bb.s3Info.grupo) + " da NBR 6123:" + m(bb.s3Info.edicao || "1988") : "")], ["q", l(bb.q, 3, "kN/m²")], ["Casos", String(f(L.ventoCasos).length)]]), { legenda: aa("Vento") }) +
'<p class="nota">Paredes fechadas → pilares da face por faixa de influência; cobertura → vigas das áreas de cobertura por faixas (normal à cobertura). ' + p(bb.edicoes || "Coeficientes da NBR 6123:1988 (conferir na 2023).", "vento") + '</p>' + F(bb); })(L.vento) : "<p>Vento: não considerado (estrutura interna/coberta por outra edificação, ou não indicado pelo engenheiro) — ver itens não abrangidos.</p>";
ba("acoes", "Ações",
"<h3>Permanentes</h3><p>Peso próprio dos perfis: 78,5 kN/m³ × área da seção × " + k(1 + e(_.acrescimo, 0.05), 2) + " (acréscimo de " + k(e(_.acrescimo, 0.05) * 100, 0) + " % de chapas, parafusos e soldas das ligações — premissa de projeto), caso G (γ 1,25).</p>" +
"<h3>Ações por área (permanentes de revestimento e sobrecarga de uso)</h3>" +
(Ia.length ? s(["Área", { t: "A (m²)", n: 1 }, "g (kN/m²)", "q de uso (kN/m²) — NBR 6120:2019, Tabela 10", "Vão da placa", "Vigas que recebem", "Carga aplicada × esperada"], Ia, { legenda: aa("Áreas carregadas e distribuição às vigas por faixas"), cls: "compacta" }) : "<p>Nenhuma área carregada.</p>") +
'<p class="nota">Distribuição por faixas: cada viga paralela à direção da placa leva a faixa até a metade da distância às vizinhas, recortada pelo contorno da área, estação a estação (cargas em projeção horizontal). A sobrecarga não foi reduzida (6.12).</p>' +
(Ja.length ? "<h3>Cargas pontuais</h3>" + s(["Carga", "Nó", "F x; y; z (kN)", "Caso"], Ja, { legenda: aa("Cargas pontuais") }) : "") + Ka +
"<h3>Casos de carga</h3>" + s(["Caso", "Tipo", "Nome", "Categoria (γf / ψ)"], f(L.casos).map(function (bb) { return [m(bb.id), m(bb.tipo), p(bb.nome, "caso"), m(bb.categoria || (bb.tipo === "W" ? "vento" : ""))]; }), { legenda: aa("Casos de carga") }));
ba("combinacoes", "Combinações de ações", "<p>Combinações últimas normais e de serviço (raras e quase permanentes) com os γf e ψ da NBR 8800:2008, Tabelas 1 e 2 (os da NBR 8681); as últimas levam as forças nocionais de 0,3 % das cargas gravitacionais (4.9.7.1.1) nas direções x e z.</p>" +
s(["Id", "Tipo", "Combinação"], f(L.combinacoes).map(function (bb) { return [m(bb.id), m(bb.tipo), p(bb.descricao || bb.nome, "combinação") + (bb.nocional ? ' <span class="nota">(nocional ' + (bb.nocional.dir && bb.nocional.dir[0] ? (bb.nocional.dir[0] > 0 ? "+x" : "−x") : (bb.nocional.dir && bb.nocional.dir[2] < 0 ? "−z" : "+z")) + ")</span>" : "")]; }), { legenda: aa("Combinações"), cls: "compacta" }));
var La = f(L.casos).map(function (bb) {
var cb = B(L, bb), db = C(L, bb); if (!db) return null;
var eb = [0, 1, 2].map(function (hb) { return Math.abs(cb[hb] + db[hb]); }), fb = Math.max(1, Math.abs(cb[0]), Math.abs(cb[1]), Math.abs(cb[2])), gb = eb.every(function (hb) { return hb <= 0.005 * fb + 0.01; });
if (!gb) V.push("Equilíbrio do caso " + bb.id + ": Σ cargas (" + cb.map(function (hb) { return k(hb, 2); }).join("; ") + ") × Σ reações (" + db.map(function (hb) { return k(hb, 2); }).join("; ") + ") não fecham.");
return [m(bb.id), cb.map(function (hb) { return k(hb, 2); }).join("; "), db.map(function (hb) { return k(hb, 2); }).join("; "), u(gb)];
}).filter(Boolean);
var Ma = f(L.flambagem);
ba("analise", "Análise estrutural",
"<p>Método dos deslocamentos, pórtico espacial (6 graus de liberdade por nó), barras subdivididas para o efeito local P-δ. Análise de 2ª ordem iterada com o esforço normal; barras redondas só trabalham à tração. Deslocabilidade pela relação Δ2/Δ1 dos deslocamentos horizontais (NBR 8800:" + b() + (b() === "2008" ? ", 4.9.4" : ", 4.10") + "): <b>Δ2/Δ1 = " + k(g(L.deslocabilidade).razao, 3) + " — " + m(g(L.deslocabilidade).classe) + " deslocabilidade</b>" + (g(L.deslocabilidade).classe !== "pequena" ? " (rigidez reduzida a 80 % nas combinações últimas)" : "") + ".</p>" +
(L.estabilidadeGlobal && !L.estabilidadeGlobal.ok ? t("<b>Não atende:</b> " + p(L.estabilidadeGlobal.texto, "estabilidade"), true) : "") +
(Ma.length ? "<p>Flambagem global (autovalor da rigidez geométrica): " + Ma.map(function (bb) { return "λcr = " + k(bb.lambda, 2) + " na combinação " + m(bb.combinacao); }).join("; ") + ".</p>" : "") +
(R.deformada ? $('<img src="' + m(R.deformada) + '" alt="Deformada">', "Deformada (ampliada)") : "") + (R.flambagem ? $('<img src="' + m(R.flambagem) + '" alt="Modo de flambagem">', "Primeiro modo de flambagem global") : "") +
"<h3>Conferência de equilíbrio (cada caso, característico)</h3>" + s(["Caso", "Σ cargas aplicadas Fx; Fy; Fz (kN)", "Σ reações Rx; Ry; Rz (kN)", "Σ = 0"], La, { legenda: aa("Equilíbrio global por caso") }));
var Na = {}; Z.forEach(function (bb) { Na[bb.id] = D(L, bb); });
ba("esforcos", "Esforços solicitantes de cálculo", s(["Barra", "Perfil", { t: "N mín. (kN)", n: 1 }, { t: "N máx. (kN)", n: 1 }, { t: "V máx. (kN)", n: 1 }, { t: "Mx máx. (kN·m)", n: 1 }, { t: "My máx. (kN·m)", n: 1 }],
Z.map(function (bb) { var cb = Na[bb.id]; return [m(bb.id), m(bb.secao.nome), k(cb.Nmin, 2), k(cb.Nmax, 2), k(cb.V, 2), k(cb.Mz, 2), k(cb.My, 2)]; }), { legenda: aa("Envoltória das combinações últimas (2ª ordem)"), cls: "compacta" }) +
'<p class="nota">Mx: momento em torno do eixo de maior inércia (o "z" da análise); My: do de menor. N &lt; 0: compressão.</p>');
var Oa = Z.map(function (bb) {
var cb = g(L.membros[bb.id]), db = f(cb.verificacoes), eb = g(cb.pior);
var fb = "<h3>" + m(bb.id) + " — " + p(bb.nome, "peça") + " — " + m(bb.secao.nome) + " (" + m(g(bb.aco).id) + ")</h3>" +
"<p>Razão máxima <b>" + k(cb.razao, 3) + "</b> — " + u(cb.ok) + (cb.governante ? "; governa: " + o(p(cb.governante, bb.id)) : "") + (eb.comb ? " (combinação " + m(eb.comb) + ", x = " + k(eb.x, 2) + " m)" : "") + ". Norma: " + m(cb.edicao || "NBR 8800") + ".</p>" +
s(["Verificação", "Item", { t: "Solicitante", n: 1 }, { t: "Resistente", n: 1 }, { t: "Razão", n: 1 }], db.map(function (hb) { return { c: [o(p(hb.nome, bb.id)), o(p(hb.item, bb.id)), k(hb.solicitante, 2) + (hb.unidade ? h + m(hb.unidade) : ""), k(hb.resistencia, 2) + (hb.unidade ? h + m(hb.unidade) : ""), k(hb.razao, 3)], cls: hb.razao > 1 ? "linha-falha" : "" }; }), { cls: "compacta" });
var gb = db.filter(function (hb) { return hb.nome === cb.governante; })[0];
if (gb && f(gb.passos).length) fb += "<h4>Passos — " + o(p(gb.nome, bb.id)) + "</h4><ul>" + f(gb.passos).slice(0, 18).map(function (hb) { return "<li>" + o(p(hb.rotulo, bb.id)) + (hb.formula ? ' <span class="eq">' + o(p(hb.formula, bb.id)) + "</span>" : "") + (hb.valor != null ? " = <b>" + o(p(typeof hb.valor === "number" ? k(hb.valor, 3) : hb.valor, bb.id)) + "</b>" : "") + (hb.extra ? ' <span class="nota">' + o(p(hb.extra, bb.id)) + "</span>" : "") + "</li>"; }).join("") + "</ul>";
if (f(cb.avisos).length) fb += '<p class="nota">' + f(cb.avisos).map(function (hb) { return o(p(hb, bb.id)); }).join(" · ") + "</p>";
if (cb.sugestao) fb += t("<b>Sugestão:</b> " + p(cb.sugestao, bb.id), true);
return fb;
}).join("");
ba("dimensionamento", "Verificação das barras", "<p>Cada barra é verificada em todas as estações de todas as combinações últimas: tração, compressão (flambagem por flexão, torção e flexo-torção; flambagem local), flexão (escoamento, flambagem lateral com torção nos trechos entre os travamentos da mesa comprimida, flambagem local da mesa e da alma), cortante e a interação força axial + momentos.</p>" +
s(["Barra", "Perfil", { t: "Razão", n: 1 }, "Governa", "Situação"], Z.map(function (bb) { var cb = g(L.membros[bb.id]); return { c: [m(bb.id), m(bb.secao.nome), k(cb.razao, 3), p(cb.governante || "—", bb.id), u(cb.ok)], cls: cb.ok ? "" : "linha-falha" }; }), { legenda: aa("Resumo das verificações (estado-limite último)") }) + Oa);
ba("servico", "Deslocamentos (estado-limite de serviço)", s(["Barra", "Verificação", { t: "Valor (mm)", n: 1 }, { t: "Limite (mm)", n: 1 }, { t: "Razão", n: 1 }, "Comb.", "Situação"],
f(L.servico).map(function (bb) { return { c: [m(bb.membro), p(bb.texto, "serviço"), k(bb.valor * 1000, 2), k(bb.limite * 1000, 2), k(bb.razao, 3), m(bb.comb || "—"), u(bb.razao <= 1)], cls: bb.razao > 1 ? "linha-falha" : "" }; }), { legenda: aa("Deslocamentos nas combinações raras — " + m(c("AcoDimLivre", "./acodimlivre.js") ? H() : "NBR 8800, Anexo C")), cls: "compacta" }) +
'<p class="nota">Vigas: deslocamento vertical de cada vão em relação à corda dos apoios (balanço: da ponta em relação ao apoio, L = 2 × o balanço). Pilares: deslocamento horizontal do topo em relação à base.</p>');
var Pa = g(L.reacoes), Qa = f(L.casos).map(function (bb) { return bb.id; });
ba("reacoes", "Reações de apoio (cargas na fundação)",
"<p>Reação = força do apoio na estrutura: Fy &gt; 0 comprime a fundação. Valores característicos por caso (para o projeto da fundação combinar) e a envoltória das combinações últimas.</p>" +
Object.keys(Pa).map(function (bb) {
var cb = Pa[bb];
return "<h4>Apoio " + m(bb) + " — " + m(cb.membro || "") + " (" + m(cb.tipo || "") + ")</h4>" + s(["Caso", { t: "Fx (kN)", n: 1 }, { t: "Fy (kN)", n: 1 }, { t: "Fz (kN)", n: 1 }, { t: "Mx (kN·m)", n: 1 }, { t: "My (kN·m)", n: 1 }, { t: "Mz (kN·m)", n: 1 }],
Qa.filter(function (db) { return cb.porCaso[db]; }).map(function (db) { var eb = cb.porCaso[db]; return [m(db), k(eb[0], 2), k(eb[1], 2), k(eb[2], 2), k(eb[3], 2), k(eb[4], 2), k(eb[5], 2)]; }).concat([["ELU mín./máx.", k(cb.envELU.Fx[0], 1) + " / " + k(cb.envELU.Fx[1], 1), k(cb.envELU.Fy[0], 1) + " / " + k(cb.envELU.Fy[1], 1), k(cb.envELU.Fz[0], 1) + " / " + k(cb.envELU.Fz[1], 1), k(cb.envELU.Mx[0], 1) + " / " + k(cb.envELU.Mx[1], 1), k(cb.envELU.My[0], 1) + " / " + k(cb.envELU.My[1], 1), k(cb.envELU.Mz[0], 1) + " / " + k(cb.envELU.Mz[1], 1)]]), { cls: "compacta" });
}).join(""));
ba("ligacoes", "Esforços nas pontas das barras (para o detalhamento das ligações)", (qa ? "<p>Todas as ligações foram dimensionadas com estes esforços (seções seguintes). A tabela traz, para cada ponta, o maior esforço normal, a maior cortante e o maior momento das combinações últimas.</p>" : "<p>" + (ha.length && ia.length - ja.length ? (ia.length - ja.length - na.length) + " de " + ia.length + " ligações foram dimensionadas com estes esforços (seções seguintes); pendentes: " + ra.replace(/; $/, "") + " (ver itens não abrangidos)" : "As ligações NÃO foram dimensionadas por este cálculo (ver itens não abrangidos)") + ": a tabela traz, para cada ponta, o maior esforço normal, a maior cortante e o maior momento das combinações últimas, para o projeto das ligações.</p>") +
s(["Barra", "Ponta", "Condição", { t: "N (kN)", n: 1 }, { t: "V (kN)", n: 1 }, { t: "M (kN·m)", n: 1 }], [].concat.apply([], Z.map(function (bb) { var cb = Na[bb.id]; return ["ini", "fim"].map(function (db) { var eb = cb.pontas[db], fb = g(bb.pontas)[db] || {}; return [m(bb.id), db === "ini" ? "início" : "fim", m(y[fb.tipo] || fb.tipo || "—"), k(eb.N, 2), k(eb.V, 2), k(eb.M, 2)]; }); })), { legenda: aa("Esforços de cálculo nas pontas"), cls: "compacta" }));
var Ra = ga && ga.secaoMemorial ? ga.secaoMemorial(ha) : null;
if (ia.length && ha.length) {
var Sa = ia.filter(function (bb) { return bb.lig && bb.lig.comCalculo; }).length;
var Ta = "<p>Encontros do modelo (pontas de viga × peça de apoio e bases de pilar) e a ligação de cada um, " + (Sa && !na.length ? "REFEITA com os esforços deste cálculo (o que está desenhado é comparado com o que este cálculo dimensiona)" : Sa ? "REFEITA com os esforços deste cálculo em " + Sa + " encontro(s); nas " + na.length + " marcadas \"não refeita\", a verificação é a dos esforços guardados na ligação — NÃO vale para este cálculo" : "com os esforços guardados na ligação — NÃO refeitas com este cálculo (recalcule com a estrutura desenhada)") + ".</p>" +
s(["Encontro", "Condição no cálculo", "Ligação", { t: "Razão", n: 1 }, "Situação", "Desenho × cálculo"], ia.map(function (bb) {
var cb = bb.lig, db = cb && cb.resultado;
return [m(bb.texto), m(y[bb.cond] || bb.cond || "—"), cb ? m(cb.info && cb.info.nome ? cb.info.nome : cb.titulo) : '<span class="falha">sem ligação</span>', db ? k(db.razao, 2) : "—", db ? u(db.ok) : '<span class="falha">não dimensionada</span>',
!cb ? "—" : (bb.incoerente ? '<span class="falha">' + m(bb.incoerente) + "</span>" : (cb.comCalculo ? (cb.confere ? '<span class="ok">confere</span>' : '<span class="falha">' + m(cb.diferenca || "difere") + " — reaplique</span>") : '<span class="falha">não refeita (esforços guardados na ligação)</span>'))];
}), { legenda: aa("Ligações por encontro"), cls: "compacta" });
var Ua = ha.filter(function (bb) { return bb.resultado && bb.resultado.fundacao; }).map(function (bb) { var cb = bb.resultado.fundacao; return m(cb.rotulo + " " + cb.id) + (cb.dimensoes ? " " + k(cb.dimensoes.B, 2) + " × " + k(cb.dimensoes.L, 2) + " × " + k(cb.dimensoes.h, 2) + " m" : "") + ", fck " + k(cb.fck, 0) + " MPa" + (cb.fckInformado ? "" : " (adotado)") + ", A2/A1 = " + k(cb.A2A1, 2); });
if (Ua.length) Ta += "<p><b>Placas de base ancoradas na fundação do modelo:</b> " + Ua.join("; ") + ". Verificados: pressão no concreto com o A2/A1 do topo, a placa dentro do topo, o chumbador dentro da altura (menos o cobrimento), o cone de concreto, o arrancamento do gancho, a ruptura da borda por cisalhamento, o pryout e a interação (ACI 318-19, cap. 17, SI — a NBR 6118 não traz o método). A armadura, a punção e a flexão da fundação e a tensão no solo são do projeto da fundação, com as reações da seção de reações.</p>";
ba("ligacoes-resumo", "Ligações do modelo (resumo)", Ta);
}
if (Ra) ba(Ra.id, Ra.titulo, Ra.html);
var Va = {}; Z.forEach(function (bb) { var cb = bb.secao.nome; if (!Va[cb]) Va[cb] = { n: 0, L: 0, kg: 0, massa: e(bb.secao.massa, 0) }; Va[cb].n++; Va[cb].L += bb.L; Va[cb].kg += bb.L * e(bb.secao.massa, 0); });
var Wa = 0; Object.keys(Va).forEach(function (bb) { Wa += Va[bb].kg; });
ba("pesos", "Lista de materiais e peso", s(["Perfil", { t: "Peças", n: 1 }, { t: "Comprimento (m)", n: 1 }, { t: "kg/m", n: 1 }, { t: "Peso (kg)", n: 1 }],
Object.keys(Va).map(function (bb) { var cb = Va[bb]; return [m(bb), String(cb.n), k(cb.L, 2), k(cb.massa, 1), k(cb.kg, 1)]; }).concat([{ c: ["Total", "", "", "", k(Wa, 1)], cls: "tot" }]), { legenda: aa("Perfis (sem chapas, parafusos e soldas — o acréscimo de " + k(e(_.acrescimo, 0.05) * 100, 0) + " % entrou só nas cargas)") }) +
(Math.abs(Wa - e(L.peso, Wa)) > 0.5 ? (V.push("Peso da lista (" + k(Wa, 1) + " kg) diferente do resultado (" + k(L.peso, 1) + " kg)."), "") : ""));
var Xa = f(L.naoAbrangidos).slice(); if (!L.vento && !ta.some(function (bb) { return /Vento/.test(bb.tema); })) Xa.unshift(Ba.vento === "interna" ? "Ação do VENTO (NBR 6123): não considerada — estrutura dentro de outra edificação (declarado pelo engenheiro)." : "Ação do VENTO (NBR 6123): não considerada neste cálculo.");
if (ia.length && ha.length && !ja.length && !qa) Xa = Xa.map(function (bb) { return /^Dimensionamento das LIGAÇÕES/.test(bb) ? "Ligações desenhadas em todos os encontros, mas NÃO todas dimensionadas com os esforços deste cálculo: " + ra.replace(/; $/, "") + " (seção \"Ligações do modelo\"). Fora: o projeto da fundação (armadura, punção, solo)." : bb; });
if (qa) Xa = Xa.map(function (bb) { return /^Dimensionamento das LIGAÇÕES/.test(bb) ? "Ligações: TODAS dimensionadas pela ligação inteligente com os esforços deste cálculo (seção \"Ligações do modelo\"); as placas de base, ancoradas na fundação do modelo quando ela está desenhada. Fora: o projeto da fundação (armadura, punção, solo)." : bb; });
else if (ha.length && ja.length) Xa.unshift("Ligações SEM dimensionamento (" + ja.length + "): " + ja.map(function (bb) { return bb.texto; }).join("; ") + ".");
ba("decisoes", "Decisões do sistema", s(["Tema", "Decisão", "Motivo"], f(L.decisoes).map(function (bb) { return [p(bb.tema, "decisão"), p(bb.decisao, "decisão"), p(bb.motivo, "decisão")]; }), { legenda: aa("O que o sistema decidiu e por quê"), cls: "decisoes" }) +
(L.otimizacao && f(L.otimizacao.log).length ? "<h3>Otimização dos perfis</h3><ul>" + L.otimizacao.log.map(function (bb) { return "<li>" + p(bb, "otimização") + "</li>"; }).join("") + "</ul>" : ""));
ba("avisos", "Avisos, conferências e itens não abrangidos",
"<h3>Itens não abrangidos por este cálculo</h3><ul>" + Xa.map(function (bb) { return "<li>" + p(bb, "não abrangido") + "</li>"; }).join("") + "</ul>" +
"<h3>Avisos do cálculo</h3>" + (f(L.avisos).length ? "<ul>" + f(L.avisos).map(function (bb) { return "<li>" + p(bb, "aviso") + "</li>"; }).join("") + "</ul>" : "<p>Nenhum.</p>") +
"<h3>Conferências internas</h3>@@CONF@@");
ba("termo", "Responsabilidade técnica", "<p>Este memorial é parte do projeto estrutural e vale com a ART do responsável técnico. As premissas (ligações, apoios, cargas de uso e permanentes) são do projeto e devem ser confirmadas na obra.</p>" +
'<div class="assin"><div class="linha"></div><div>' + q(Q.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</div><div>" + q(Q.titulo, "TÍTULO PROFISSIONAL") + " — CREA " + q(Q.crea, "Nº DO CREA") + "</div><div>ART " + q(M.art, "Nº DA ART") + "</div></div>");
j.forEach(function (bb) { V.push("Texto do motor com valor indefinido — " + bb); });
var Ya = W.map(function (bb, cb) { return '<section class="sec" id="sec-' + bb.id + '"><h2><span class="num">' + (cb + 1) + "</span>" + m(bb.titulo) + "</h2>" + bb.html + "</section>"; }).join("");
Ya = Ya.replace("@@CONF@@", V.length ? t("<b>Divergências:</b><ul>" + V.map(function (bb) { return "<li>" + m(bb) + "</li>"; }).join("") + "</ul>", true) : t("Todas as conferências passaram: equilíbrio de cada caso (Σ cargas × Σ reações), peso da lista × peso do resultado e textos do cálculo."));
var Za = "Memorial de cálculo — Estrutura metálica — " + U;
var _a = '<section class="capa"><div class="capa-topo">' + (P.logoDataUrl && /^data:image\//.test(P.logoDataUrl) ? '<img class="logo" src="' + m(P.logoDataUrl) + '" alt="Logotipo">' : q("", "LOGOTIPO")) + '<div class="emp"><b>' + q(P.nome, "EMPRESA") + "</b>" + (P.cnpj ? "<br>CNPJ " + m(P.cnpj) : "") + "</div></div>" +
'<div class="faixa"></div><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>Estrutura metálica</h1><div class="obra">' + m(U) + "</div>" + (O.endereco || O.cidade ? '<div class="end">' + m([O.endereco, O.cidade].filter(Boolean).join(" — ")) + "</div>" : "") +
'<div class="arte">' + (R.perspectiva ? '<img src="' + m(R.perspectiva) + '" alt="Perspectiva">' : A(L, { alturaMax: 320 })) + "</div>" +
s(["Item", ""], [["Cliente", q(O.cliente, "CLIENTE")], ["Estrutura", (f(L.tipologias).length ? "<b>" + m(L.tipologias.join("; ")) + "</b> (pórtico paramétrico da biblioteca) — " : "") + m(fa) + (ea ? " — " + m(ea) : "") + "; " + l(L.peso, 0, "kg") + " de aço"], ["Situação", za],
["Responsável técnico", q(Q.nome, "NOME DO RESPONSÁVEL TÉCNICO") + " — CREA " + q(Q.crea, "Nº DO CREA")], ["Revisão / data", m(S) + " — " + m(T)]]) + "</section>";
var $a = '<section class="sum"><h2>Sumário</h2><ol>' + W.map(function (bb, cb) { return '<li><a href="#sec-' + bb.id + '">' + (cb + 1) + ". " + m(bb.titulo) + "</a></li>"; }).join("") + "</ol></section>";
var ab = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — AcoMemorialLivre"><title>' + m(Za) + "</title><style>" + J(U, S, P, Q) + "</style></head><body>" + _a + $a + Ya + "</body></html>";
return { ok: true, html: ab, titulo: Za, secoes: W.map(function (bb, cb) { return { id: bb.id, numero: cb + 1, titulo: bb.titulo }; }), figuras: X, tabelas: Y, avisos: V };
}
function H() { var L = c("AcoDimLivre", "./acodimlivre.js"); return L && L.REF_C1 ? L.REF_C1 : "NBR 8800, Anexo C"; }
function I(L) { return '"' + String(L == null ? "" : L).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").replace(/</g, "\\3c ") + '"'; }
function J(L, M, N, O) {
var P = "font: 7.5pt 'Segoe UI', Helvetica, Arial, sans-serif; color: #5b6774;";
return "@page { size: A4; margin: 20mm 15mm 18mm 20mm; @top-left { content: " + I(L) + "; " + P + " } @top-right { content: " + I("Memorial de cálculo — Estrutura metálica — " + M) + "; " + P + " }" +
" @bottom-left { content: " + I((N.nome || "") + (O.nome ? " — Resp. técnico: " + O.nome : "")) + "; " + P + " } @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); " + P + " } }" +
"@page :first { @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; } body { font: 9.4pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; background: #ffffff; margin: 0; }" +
"@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm; } .sec, .sum { border-top: 1px dashed #c9d2dc; margin-top: 10mm; padding-top: 6mm; } }" +
"h1 { font-size: 22pt; font-weight: 600; margin: 1mm 0 2mm; } h2 { font-size: 14pt; font-weight: 600; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid #2d6a9c; break-after: avoid; } h2 .num { color: #2d6a9c; margin-right: 3mm; }" +
"h3 { font-size: 11pt; font-weight: 600; margin: 5mm 0 2mm; break-after: avoid; } h4 { font-size: 9.6pt; font-weight: 600; color: #2d6a9c; margin: 4mm 0 1.6mm; break-after: avoid; }" +
"p { margin: 0 0 2.2mm; text-align: justify; } ul { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.8mm; } .sec { break-before: page; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 8pt; line-height: 1.32; font-variant-numeric: tabular-nums; } table.t caption { caption-side: top; text-align: left; font-size: 8.2pt; padding-bottom: 1.2mm; }" +
"table.t th { background: #e8eef4; font-weight: 600; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1.1mm 1.4mm; vertical-align: bottom; } table.t td { border: 0.5pt solid #ccd5de; padding: 0.9mm 1.4mm; vertical-align: top; overflow-wrap: break-word; }" +
"table.t tbody tr:nth-child(even) td { background: #f6f8fa; } table.t tr.tot td { background: #eef3f8; border-top: 0.9pt solid #8a97a6; font-weight: 600; } table.t tr.linha-falha td { background: #fbefed; }" +
"table.t th.n, table.t td.n { text-align: right; white-space: nowrap; } table.compacta { font-size: 7.4pt; } table.decisoes td:first-child { width: 16%; font-weight: 600; } thead { display: table-header-group; } tr { break-inside: avoid; }" +
".eq { font-family: 'Cambria Math', Cambria, 'Times New Roman', serif; } .nota { font-size: 7.8pt; color: #4a5664; } .ok { color: #2e6b3f; font-weight: 600; } .falha { color: #a3352b; font-weight: 600; } .ph { color: #b3261e; }" +
".fig { margin: 2mm 0 5mm; text-align: center; break-inside: avoid; } .fig svg, .fig img { max-width: 100%; height: auto; } .fig img { max-height: 120mm; border: 0.5pt solid #ccd5de; } figcaption { font-size: 8pt; color: #3a4654; margin-top: 1.5mm; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid #2d6a9c; background: #f3f6f9; padding: 2.4mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; } .caixa.alerta { border-left-color: #a3352b; background: #fbf1ef; }" +
".capa { min-height: 250mm; display: flex; flex-direction: column; break-after: page; } .capa-topo { display: flex; justify-content: space-between; align-items: center; font-size: 8.4pt; } .capa-topo .emp { text-align: right; } .capa .logo { max-height: 18mm; }" +
".capa .faixa { height: 1.2mm; background: #2d6a9c; margin: 5mm 0 10mm; } .capa .sobre { font-size: 8.5pt; letter-spacing: 0.18em; color: #2d6a9c; font-weight: 600; } .capa .obra { font-size: 13pt; } .capa .end { color: #5b6774; } .capa .arte { flex: 1; display: flex; align-items: center; justify-content: center; margin: 4mm 0; } .capa .arte svg, .capa .arte img { max-width: 100%; max-height: 95mm; height: auto; }" +
".sum { break-after: page; } .sum ol { list-style: none; padding: 0; font-size: 10.5pt; } .sum li { padding: 1.4mm 0; border-bottom: 0.5pt solid #e1e7ed; } .sum a { color: #1d2733; text-decoration: none; }" +
".assin { margin: 22mm auto 0; width: 95mm; text-align: center; font-size: 9pt; break-inside: avoid; } .assin .linha { border-top: 0.6pt solid #1d2733; margin-bottom: 2mm; }";
}
var K = { gerar: G, _int: { somaCargas: B, somaReacoes: C, svgModelo: A, encontros: E } };
a.AcoMemorialLivre = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
