/*RA:6d442ffb6f79dad6dbed86f951c3d71a:404785af45dba4683aaa076c172d2003*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) {} } return null; }
function c(B) { return Array.isArray(B) ? B : []; }
function d(B, C) { var D = Number(B); return B != null && B !== "" && typeof B !== "boolean" && isFinite(D) ? D : C; }
function e(B) { return Math.round(B * 10000) / 10000; }
function f(B) { return (Math.round(B * 100) / 100).toFixed(2).replace(".", ","); }
function g(B) { return Math.round(B).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
var h = {
sigla: "ABNT NBR 14718:2019", titulo: "Esquadrias — Guarda-corpos para edificação — Requisitos, procedimentos e métodos de ensaio",
edicao: "2019 (3ª edição, cancela a 2008)", nivel: "A", exemplarLicenciado: false,
fonteObs: "Exemplar não licenciado à RA: só valores com item/tabela; sem arquivo do PDF. Conferir no exemplar licenciado antes de emitir projeto.",
desnivelObrigatorio: { valor: 1.00, un: "m", item: "4.1", texto: "guarda-corpo em qualquer local de acesso livre a pessoas com desnível maior que 1,00 m (rampa de até 30° não exige)" },
altura: { valor: 1.10, un: "m", item: "4.4.1.1 (Figura 4); 3.1", texto: "altura de proteção H ≥ 1,10 m acima da zona de estacionamento normal" },
aprMureta: { apr: 0.90, murMax: 0.70, espacoMax: 0.10, un: "m", item: "4.4.1.2 (Figura 5)", texto: "sobre mureta com espaço interno ≤ 0,10 m: H ≥ 1,10 m da ZEN e APR ≥ 0,90 m acima da mureta; mureta acima de 0,70 m: sem APR, vale H ≥ 1,10 m" },
vaoLuz: { valor: 0.11, un: "m", item: "4.4.2.1 (Figura 7)", texto: "espaçamento entre perfis verticais (vão-luz) ≤ 0,11 m" },
escalada: { valor: 0.45, espacoHoriz: 0.11, un: "m", item: "4.4.2.2 (Figura 8)", texto: "se há apoios que permitam escalar até 0,45 m (perfis horizontais, desenho ornamental), fechamento no lado interno; espaçamento entre horizontais ≤ 0,11 m" },
avancoPlano: { avanco: 0.05, esfera: 0.09, un: "m", item: "4.4.2.4 (Figura 10)", texto: "guarda-corpo em plano avançado: avanço ≤ 0,05 m e o vão até a borda do pavimento não passa esfera de 0,09 m" },
esferaPiso: { valor: 0.05, un: "m", item: "4.4.2.5", texto: "barreira (mureta ou rodapé) que impeça uma esfera de 0,05 m rolando pelo piso, em toda a extensão" },
ancoragem: { profundidade: 0.070, bordas: 0.070, un: "m", item: "4.4.3.3", texto: "fixação química ou mecânica: profundidade mínima de 70 mm no concreto e furo a pelo menos 70 mm das bordas; mureta de alvenaria não é parte estrutural (4.4.3.2)" },
escada: { ultimoElemento: 0.05, un: "m", item: "4.4.4.2 (Figura 11)", texto: "na zona dos degraus, o último elemento horizontal fica a ≤ 0,05 m da aresta do piso; mesma limitação de vãos de 4.4.2" },
ensaio: {
deslocUso: { valor: 0.025, un: "m", item: "5.1.1", texto: "deslocamento horizontal sob a carga de uso ≤ 25 mm; residual ≤ 3 mm" }, deslocResidualUso: 0.003,
cargaSegurancaFator: { valor: 1.7, item: "5.1.2", texto: "a carga de segurança equivale a 1,7 vez a carga de uso nos grupos coletivos (a Tabela 1 traz o valor de cada caso)" },
deslocSeguranca: { valor: 0.150, un: "m", item: "5.1.2", texto: "deslocamento horizontal sob a carga de segurança ≤ 150 mm, preservando a retenção do corpo" },
vertical: { deslocamento: 0.020, residual: 0.008, un: "m", item: "5.2", texto: "carga de segurança vertical: deformação ≤ 20 mm e residual ≤ 8 mm" },
impacto: { valor: 600, un: "J", item: "5.3 e Anexo C", texto: "impacto de 600 J (saco de 40 kg, queda de 1 500 mm) no centro do elemento de fechamento, sem queda do elemento" }
},
tabela1: {
item: "Tabela 1", un: "N/m", obs: "10 N = 1 kgf (nota da norma). Região do país I a V pela NBR 10821-2, Figura 4 (NÃO lida).",
privativo: [
{ pav: 2, alt: 6, reg: [[400, 680], [400, 680], [400, 680], [450, 680], [500, 800]] },
{ pav: 5, alt: 15, reg: [[400, 680], [400, 680], [500, 680], [600, 800], [800, 1000]] },
{ pav: 10, alt: 30, reg: [[400, 680], [400, 680], [500, 750], [600, 950], [800, 1150]] },
{ pav: 20, alt: 60, reg: [[400, 680], [450, 680], [600, 900], [750, 1100], [900, 1400]] },
{ pav: 30, alt: 90, reg: [[400, 680], [500, 750], [650, 950], [800, 1200], [1000, 1500]] }
],
coletivoMedio: { pessoas: "até 2 500 por dia", valor: [1000, 1700] },
coletivoAlto: { pessoas: "acima de 2 500 por dia", valor: [1800, 3000] }
},
grupos: { 1: "Residencial ou comercial de uso privativo (varanda, mezanino, escada da unidade) e áreas técnicas", 2: "Uso coletivo de médio tráfego (até 2 500 pessoas/dia)", 3: "Uso coletivo de alto tráfego (acima de 2 500 pessoas/dia)" },
regiaoPadrao: 5
};
var i = 1.20;
var j = { 1: "barras verticais", 2: "travessas horizontais (com fechamento no lado interno até 0,45 m)", 3: "vidro (painel)" };
function k(B, C, D) {
var E = h.tabela1, F = Math.round(d(B, 1)), G = Math.max(1, Math.min(5, Math.round(d(D, h.regiaoPadrao)))), H = Math.max(1, Math.round(d(C, 2)));
var I = [];
if (F === 2) return { uso: E.coletivoMedio.valor[0], seguranca: E.coletivoMedio.valor[1], bloco: "coletivo de médio tráfego", item: "Tabela 1", avisos: I };
if (F === 3) return { uso: E.coletivoAlto.valor[0], seguranca: E.coletivoAlto.valor[1], bloco: "coletivo de alto tráfego", item: "Tabela 1", avisos: I };
var J = null;
for (var K = 0; K < E.privativo.length && !J; K++) if (H <= E.privativo[K].pav) J = E.privativo[K];
if (!J) { J = E.privativo[E.privativo.length - 1]; I.push("Mais de 30 pavimentos: fora da Tabela 1; usado o último bloco (conferir)."); }
var L = J.reg[G - 1];
return { uso: L[0], seguranca: L[1], bloco: "uso privativo, até " + J.pav + " pavimentos / " + J.alt + " m", item: "Tabela 1", regiao: G, avisos: I };
}
function l() {
var B = h.tabela1;
function C(E, F) {
var G = String(E.reg[4][F]);
for (var H = 3; H >= 0; H--) G = "se(Regiao <= " + (H + 1) + "; " + E.reg[H][F] + "; " + G + ")";
return G;
}
function D(E) {
var F = C(B.privativo[B.privativo.length - 1], E);
for (var G = B.privativo.length - 2; G >= 0; G--) F = "se(Pavimentos <= " + B.privativo[G].pav + "; " + C(B.privativo[G], E) + "; " + F + ")";
return F;
}
return {
uso: "se(Grupo_uso = 2; " + B.coletivoMedio.valor[0] + "; se(Grupo_uso = 3; " + B.coletivoAlto.valor[0] + "; " + D(0) + "))",
seguranca: "se(Grupo_uso = 2; " + B.coletivoMedio.valor[1] + "; se(Grupo_uso = 3; " + B.coletivoAlto.valor[1] + "; " + D(1) + "))"
};
}
function m(B, C, D) {
var E = Math.max(1, Math.ceil((B - C) / (C + D) - 1e-9)), F = (B - E * D) / (E + 1);
return { n: E, vao: e(F), passo: e(F + D) };
}
function n(B) {
var C = Math.max(1, Math.ceil(B / i - 1e-9));
return { n: C, comprimento: e(B / C) };
}
var o = {
1: { codigo: "99842", un: "m", rotulo: "guarda-corpo de aço galvanizado 1,10 m, gradil de tubos horizontais e verticais, fixado com adesivo epóxi",
obs: "A composição não diz o vão-luz do gradil: conferir ≤ 0,11 m com o fornecedor (NBR 14718, 4.4.2.1). Gradil de tubos (1\" horizontais e 3/4\" verticais): entre os gradis de 1,10 m sem duplo corrimão, ele e o 99845 (barras chatas) têm os maiores preços da SINAPI 06/2026 MG, quase iguais — provisório; os tubos horizontais são apoio de escalada (4.4.2.2): conferir o fechamento interno com o fornecedor." },
2: { codigo: "99842", un: "m", rotulo: "guarda-corpo de aço galvanizado 1,10 m, gradil de tubos horizontais e verticais, fixado com adesivo epóxi",
obs: "Travessas horizontais com fechamento até 0,45 m: a SINAPI não tem composição exata; adotado o gradil de maior preço (provisório). Conferir o vão-luz com o fornecedor." },
3: { codigo: "99846", un: "m", rotulo: "guarda-corpo panorâmico 1,10 m, montantes de alumínio e vidro laminado 8 mm, fixado com adesivo epóxi",
obs: "Adotado o de maior preço entre os de vidro de 1,10 m (provisório). Vidro e fixação: NBR 7199 e fabricante." }
};
function p(B) { var C = o[B] || o[1]; return { codigo: C.codigo, un: C.un, rotulo: C.rotulo, obs: C.obs, provisorio: true }; }
function q(B, C) { var D = p(B), E = C && C.obter ? C.obter(D.codigo) : null; return E ? { codigo: D.codigo, custo: E.custoUnitario, un: "m", obs: D.obs } : { codigo: D.codigo, custo: null, un: "m", obs: D.obs }; }
function r(B) { return [Math.cos(B), -Math.sin(B)]; }
function s(B) { return [Math.sin(B), Math.cos(B)]; }
function t(B, C, D, E, F) {
E = E || {};
var G = C[0] - B[0], H = C[1] - B[1], I = Math.sqrt(G * G + H * H), J = [], K = [];
if (I < 0.05) return { ops: J, itens: K };
var L = [G / I, H / I], M = Math.atan2(-L[1], L[0]), N = s(M);
if (D && N[0] * D[0] + N[1] * D[1] < 0) { var O = B; B = C; C = O; L = [-L[0], -L[1]]; M = Math.atan2(-L[1], L[0]); }
var P = n(I), Q = Math.round(d(E.modo, 1)), R = d(E.altura, h.altura.valor), S = p(Q);
for (var T = 0; T < P.n; T++) {
var U = String(F(E.prefixo || "gc")), V = [B[0] + L[0] * P.comprimento * T, B[1] + L[1] * P.comprimento * T];
J.push({ op: "familia", id: U, famId: "ra-guarda-corpo", tipoId: Q === 3 ? "gcv" : (Q === 2 ? "gct" : "gcb"), x: e(V[0]), y: e(d(E.y, 0)), z: e(V[1]), rotY: e(M),
inst: { Comprimento: P.comprimento, Altura: R, Grupo_uso: Math.round(d(E.grupo, 1)), Pavimentos: Math.round(d(E.pavimentos, 2)), Regiao: Math.round(d(E.regiao, h.regiaoPadrao)) } });
J.push({ op: "orcar", id: U, servicos: [{ codigo: S.codigo, medida: "quantidade", fator: 1, rotulo: "Guarda-corpo NBR 14718 — SINAPI " + S.codigo + " (provisório)" }] });
K.push({ id: U, comprimento: P.comprimento, altura: R, modo: Q, sinapi: S });
}
return { ops: J, itens: K, comprimento: e(I), modulos: P.n };
}
function u(B) {
B = B || {};
var C = [], D = d(B.Altura, 0), E = Math.round(d(B.Modo, 1)), F = d(B.Vao_real, 0), G = d(B.Rodape, 0);
if (D < h.altura.valor - 1e-6) C.push({ tipo: "altura", texto: "altura " + f(D) + " m < " + f(h.altura.valor) + " m (NBR 14718, " + h.altura.item + ")", corrige: { Altura: h.altura.valor } });
if (E !== 3 && F > h.vaoLuz.valor + 1e-6) C.push({ tipo: "vao", texto: "vão-luz " + f(F) + " m > " + f(h.vaoLuz.valor) + " m (NBR 14718, " + h.vaoLuz.item + ")", corrige: { Vao_luz: h.vaoLuz.valor } });
if (G < h.esferaPiso.valor - 1e-6) C.push({ tipo: "rodape", texto: "sem barreira de piso: rodapé " + f(G) + " m < " + f(h.esferaPiso.valor) + " m (NBR 14718, " + h.esferaPiso.item + ")", corrige: null });
return C;
}
function v(B, C, D) {
var E = D[0] - C[0], F = D[1] - C[1], G = E * E + F * F, H = G > 0 ? Math.max(0, Math.min(1, ((B[0] - C[0]) * E + (B[1] - C[1]) * F) / G)) : 0;
var I = C[0] + E * H, J = C[1] + F * H;
return Math.sqrt((B[0] - I) * (B[0] - I) + (B[1] - J) * (B[1] - J));
}
function w(B, C) {
var D = false;
for (var E = 0, F = C.length - 1; E < C.length; F = E++) {
var G = C[E], H = C[F];
if ((G[1] > B[1]) !== (H[1] > B[1]) && B[0] < (H[0] - G[0]) * (B[1] - G[1]) / (H[1] - G[1] + 1e-15) + G[0]) D = !D;
}
return D;
}
function x(B, C) { if (w(B, C)) return 0; var D = Infinity; for (var E = 0; E < C.length; E++) D = Math.min(D, v(B, C[E], C[(E + 1) % C.length])); return D; }
function y(B) { var C = 0, D = 0; B.forEach(function (E) { C += E[0]; D += E[1]; }); return [C / B.length, D / B.length]; }
function z(B) {
B = B || {};
var C = B.estado || {}, D = B.L, E = B.avaliarFam, F = B.EAm, G = [];
if (!D) return G;
var H = c(D.pavimentos).length ? d(D.pavimentos[0].cota, 0) : 0, I = Math.max(1, c(D.pavimentos).length), J = Math.round(d(B.grupo, 1)), K = Math.round(d(B.regiao, h.regiaoPadrao));
var L = k(J, I, K), M = h.desnivelObrigatorio.valor, N = h.altura.valor;
var O = {}; c(C.caixas).forEach(function (_) { if (_) O[String(_.id)] = 1; }); c(C.familias).forEach(function (_) { if (_) O[String(_.id)] = 1; });
function P(_) { var $ = 1, aa = _ + "-" + $; while (O[aa]) aa = _ + "-" + (++$); O[aa] = 1; return aa; }
var Q = "Cargas de ensaio pela Tabela 1 (" + L.bloco + (L.regiao ? ", região " + ["I", "II", "III", "IV", "V"][L.regiao - 1] + (K === h.regiaoPadrao && B.regiao == null ? " adotada por prudência: a região do país vem da NBR 10821-2, Fig. 4, não lida — informe" : "") : "") + "): uso " + g(L.uso) + " N/m, segurança " + g(L.seguranca) + " N/m.";
var R = h.sigla + " (exemplar não licenciado à RA: conferir no exemplar licenciado)";
var S = [];
c(C.familias).forEach(function (_) {
if (!_ || _.famId !== "ra-guarda-corpo") return;
var $ = null; try { $ = typeof E === "function" ? E(_.famId, _.tipoId, _.inst || {}) : null; } catch (fa) { $ = null; }
var aa = $ && $.valores ? $.valores : {}, ba = d(aa.Comprimento, d(_.inst && _.inst.Comprimento, 1.2)), ca = d(_.rotY, 0), da = r(ca), ea = [d(_.x, 0), d(_.z, 0)];
S.push({ id: String(_.id), tipo: "familia", pts: [ea, [ea[0] + da[0] * ba, ea[1] + da[1] * ba]], altura: d(aa.Altura, 0), y: d(_.y, 0), valores: aa, famId: _.famId, tipoId: _.tipoId });
});
c(C.caixas).forEach(function (_) {
if (!_ || _.tipo !== "guarda" || !_.guarda) return;
var $ = c(_.guarda.pts).map(function (aa) { return [d(aa.x, 0), d(aa.z, 0)]; });
if ($.length < 2) return;
S.push({ id: String(_.id), tipo: "caixa", pts: $, altura: d(_.guarda.par && _.guarda.par.altura, 0), y: d(_.guarda.pts[0] && _.guarda.pts[0].y, 0), host: _.guarda.host || null });
});
function T(_, $) {
var aa = null;
S.forEach(function (ba) {
for (var ca = 0; ca + 1 < ba.pts.length; ca++) {
var da = v(_, ba.pts[ca], ba.pts[ca + 1]);
if (da <= 0.30 && ($ == null || ba.tipo === "caixa" && ba.host || Math.abs(ba.y - $) <= 1.2) && (!aa || da < aa.d)) aa = { g: ba, d: da };
}
});
return aa ? aa.g : null;
}
S.forEach(function (_) {
if (_.tipo === "familia") {
var $ = u(_.valores);
if ($.length) {
var aa = {}; var ba = false;
$.forEach(function (ca) { if (ca.corrige) { Object.keys(ca.corrige).forEach(function (da) { aa[da] = ca.corrige[da]; }); ba = true; } });
G.push({ codigo: "ESQ_GUARDA_ALTURA", gravidade: "erro", nivel: "A", titulo: "Guarda-corpo " + _.id + " fora da NBR 14718: " + $.map(function (ca) { return ca.texto; }).join("; "),
texto: "O guarda-corpo precisa de H ≥ " + f(N) + " m, vão-luz ≤ " + f(h.vaoLuz.valor) + " m e barreira de piso (esfera de " + f(h.esferaPiso.valor) + " m). Fonte: " + R + ".", pecas: [_.id],
solucoes: ba ? [{ id: "ajustar", texto: "Ajustar para os valores da norma", ops: [{ op: "instancia", id: _.id, inst: aa }] }] : [{ id: "nota-rodape", texto: "Ponha rodapé/mureta de pelo menos " + f(h.esferaPiso.valor) + " m em toda a extensão." }] });
}
} else if (_.altura && _.altura < N - 1e-6) {
G.push({ codigo: "ESQ_GUARDA_ALTURA", gravidade: "erro", nivel: "A", titulo: "Guarda-corpo " + _.id + " com " + f(_.altura) + " m (mínimo " + f(N) + " m)",
texto: "Altura de proteção H ≥ " + f(N) + " m (NBR 14718, " + h.altura.item + "; a edição 2008 pedia 1,00 m). Fonte: " + R + ".", pecas: [_.id],
solucoes: [{ id: "nota-altura", texto: "Aumente a altura do guarda-corpo para " + f(N) + " m nas propriedades dele." }] });
}
});
var U = {}; c(C.caixas).forEach(function (_) { if (_) U[String(_.id)] = _; });
var V = /mezanin|sacada|varanda|terra[cç]o|deck|balc[aã]o|passarela|plataforma/i;
var W = c(D.lajesTodas).filter(function (_) { return _.status !== "demolido" && _.topo - H > M + 1e-6; });
function X(_) {
if (_.piso) return true;
var $ = U[_.id] || {}, aa = [$.nome, $.marca, $.comentarios].join(" ");
if (V.test(aa)) return true;
return c(D.ambientes).some(function (ba) { return Math.abs(ba.base - _.topo) <= 0.35 && w([ba.cx, ba.cz], _.pts); });
}
var Y = W.filter(X);
Y.forEach(function (_) {
var $ = _.pts, aa = U[_.id] || {}, ba = null;
c(D.ambientes).forEach(function (Na) { if (!ba && Math.abs(Na.base - _.topo) <= 0.35 && w([Na.cx, Na.cz], $)) ba = Na.nome; });
var ca = ba && V.test(ba) ? ba : (V.test([aa.nome, aa.marca, aa.comentarios].join(" ")) ? ([aa.nome, aa.marca, aa.comentarios].join(" ").match(V) || ["laje"])[0] : (ba || "Laje"));
var da = [], ea = [], fa = [], ga = [], ha = _.topo - H, ia = 0;
var ja = c(D.ambientes).filter(function (Na) { return Math.abs(Na.base - _.topo) <= 0.35 && c(Na.pts).length >= 3 && w([Na.cx, Na.cz], $); });
function ka(Na) { return ja.some(function (Oa) { return w(Na, Oa.pts); }); }
var la = !ja.length || (F && c(D.vaos).some(function (Na) {
if (Na.tipo !== "porta" && !Na.correr) return false;
var Oa = D.porParede && D.porParede[Na.parede]; if (!Oa || Math.abs(d(Oa.base, 0) - _.topo) > 0.35) return false;
var Pa = d(Oa.espessura, 0.15) / 2 + 0.30, Qa = F.ptParede(Oa, Na.t, Pa), Ra = F.ptParede(Oa, Na.t, -Pa);
return (ka(Qa) && w(Ra, $) && !ka(Ra)) || (ka(Ra) && w(Qa, $) && !ka(Qa));
}));
for (var ma = 0; ma < $.length; ma++) {
var na = $[ma], oa = $[(ma + 1) % $.length], pa = oa[0] - na[0], qa = oa[1] - na[1], ra = Math.sqrt(pa * pa + qa * qa);
if (ra < 0.2) continue;
var sa = [pa / ra, qa / ra], ta = [-sa[1], sa[0]], ua = [(na[0] + oa[0]) / 2, (na[1] + oa[1]) / 2];
if (w([ua[0] + ta[0] * 0.05, ua[1] + ta[1] * 0.05], $)) ta = [-ta[0], -ta[1]];
var va = Math.max(1, Math.ceil(ra / 0.1)), wa = null;
var xa = function (Na) {
if (!wa) return;
var Oa = wa.k === "livre" ? (wa.fora ? fa : da) : (wa.fora ? ga : ea), Pa = Na - wa.ini;
if (Pa >= 0.2) Oa.push({ a: [na[0] + sa[0] * wa.ini, na[1] + sa[1] * wa.ini], b: [na[0] + sa[0] * Na, na[1] + sa[1] * Na], out: ta, h: wa.h });
wa = null;
};
for (var ya = 0; ya < va; ya++) {
var za = ra * ya / va, Aa = ra * (ya + 1) / va, Ba = (za + Aa) / 2, Ca = [na[0] + sa[0] * Ba, na[1] + sa[1] * Ba], Da = null;
var Ea = [Ca[0] + ta[0] * 0.2, Ca[1] + ta[1] * 0.2];
if (Y.some(function (Na) { return Na.id !== _.id && Math.abs(Na.topo - _.topo) <= 0.3 && w(Ea, Na.pts); })) Da = { k: "ok" };
if (!Da) { var Fa = T(Ca, _.topo); if (Fa) Da = { k: "ok" }; }
if (!Da) {
var Ga = 0;
c(D.paredes).forEach(function (Na) {
if (Na.status === "demolido" || Na.base > _.topo + 0.15 || Na.topo < _.topo + 0.2) return;
if (x(Ca, Na.pts) <= 0.12) Ga = Math.max(Ga, Na.topo - _.topo);
});
if (Ga >= N - 0.01) Da = { k: "ok" };
else if (Ga > 0.2) Da = { k: "mureta", h: Ga };
else Da = { k: "livre", h: 0 };
}
if (Da.k === "ok") { xa(za); continue; }
Da.fora = !la && !ka([Ca[0] - ta[0] * 0.15, Ca[1] - ta[1] * 0.15]);
if (wa && (wa.k !== Da.k || wa.fora !== Da.fora || Math.abs(wa.h - Da.h) > 0.05)) xa(za);
if (!wa) wa = { k: Da.k, ini: za, h: Da.h, fora: Da.fora };
}
xa(ra);
}
function Ha(Na) { return Na.reduce(function (Oa, Pa) { return Oa + Math.sqrt(Math.pow(Pa.b[0] - Pa.a[0], 2) + Math.pow(Pa.b[1] - Pa.a[1], 2)); }, 0); }
function Ia(Na, Oa) {
var Pa = [];
Na.forEach(function (Qa) { var Ra = t(Qa.a, Qa.b, Qa.out, { y: _.topo + (Qa.h || 0), altura: Oa(Qa), modo: 1, grupo: J, pavimentos: I, regiao: K, prefixo: "gc-" + _.id }, P); Ra.ops.forEach(function (Sa) { Pa.push(Sa); }); });
return Pa;
}
if (da.length) {
var Ja = Ha(da);
G.push({ codigo: "ESQ_GUARDA_BORDA", gravidade: "erro", nivel: h.nivel, titulo: ca + ": " + f(Ja) + " m de borda livre a " + f(ha) + " m do chão, sem guarda-corpo",
texto: "Todo local de acesso livre com desnível maior que " + f(M) + " m exige guarda-corpo (NBR 14718, " + h.desnivelObrigatorio.item + "): H ≥ " + f(N) + " m (" + h.altura.item + "), vão-luz ≤ " + f(h.vaoLuz.valor) + " m (" + h.vaoLuz.item + "), barreira de piso (" + h.esferaPiso.item + "). " + Q + " Fonte: " + R + ".",
pecas: [_.id], solucoes: [{ id: "lancar", texto: "Lançar guarda-corpo de " + f(N) + " m (barras verticais, vão-luz ≤ " + f(h.vaoLuz.valor) + " m) em " + f(Ja) + " m de borda", ops: Ia(da, function () { return N; }) }] });
}
if ((fa.length || ga.length) && !/marquise|beiral|brise/i.test([aa.nome, aa.marca, aa.comentarios].join(" "))) {
var Ka = Ha(fa) + Ha(ga);
G.push({ codigo: "ESQ_GUARDA_BORDA", gravidade: "aviso", nivel: h.nivel, titulo: ca + ": " + f(Ka) + " m de borda de laje fora dos ambientes, a " + f(ha) + " m do chão, sem guarda-corpo (sem porta de acesso)",
texto: "A laje passa para fora das paredes e nenhuma porta dá para essa faixa: se for marquise ou beiral sem acesso, não precisa; se for sacada, terraço ou laje de acesso livre, exige guarda-corpo (NBR 14718, " + h.desnivelObrigatorio.item + "): H ≥ " + f(N) + " m, vão-luz ≤ " + f(h.vaoLuz.valor) + " m. " + Q + " Fonte: " + R + ".",
pecas: [_.id], solucoes: [{ id: "lancar", texto: "Se tiver acesso: lançar guarda-corpo de " + f(N) + " m em " + f(Ka) + " m de borda", ops: Ia(fa.concat(ga), function (Na) { return Na.h > 0.2 ? (Na.h <= h.aprMureta.murMax ? Math.max(h.aprMureta.apr, N - Na.h) : N - Na.h) : N; }) },
{ id: "nota-marquise", texto: "Marquise/beiral sem acesso: ignore este aviso. Para tirar a dúvida do modelo, dê o nome \"Marquise\" à laje ou separe a sacada numa laje própria." }] });
}
if (ea.length) {
var La = Ha(ea), Ma = Math.min.apply(null, ea.map(function (Na) { return Na.h; }));
G.push({ codigo: "ESQ_GUARDA_MURETA", gravidade: "erro", nivel: h.nivel, titulo: ca + ": parapeito de " + f(Ma) + " m onde a queda é de " + f(ha) + " m (guarda-corpo precisa de " + f(N) + " m)",
texto: "Mureta/parapeito baixo (" + f(Ma) + " m) não basta: H ≥ " + f(N) + " m acima da zona de estacionamento normal (NBR 14718, " + h.altura.item + "). Sobre mureta de até " + f(h.aprMureta.murMax) + " m com espaço interno ≤ " + f(h.aprMureta.espacoMax) + " m vale também APR ≥ " + f(h.aprMureta.apr) + " m acima da mureta (" + h.aprMureta.item + "). " + Q + " Fonte: " + R + ".",
pecas: [_.id], solucoes: [{ id: "complementar", texto: "Lançar guarda-corpo complementar sobre o parapeito (" + f(La) + " m)", ops: Ia(ea, function (Na) { return Na.h <= h.aprMureta.murMax ? Math.max(h.aprMureta.apr, N - Na.h) : N - Na.h; }) }] });
}
});
c(D.ambientes).forEach(function (_) {
if (_.base - H <= M + 1e-6 || !F) return;
_.trechos.forEach(function ($) {
if ($.vizinho != null) return;
var aa = D.porParede[$.paredeId]; if (!aa) return;
c(D.vaos).forEach(function (ba) {
if (ba.tipo !== "janela" || ba.parede !== $.paredeId || ba.t < $.t0 - 0.02 || ba.t > $.t1 + 0.02 || ba.peitoril >= N - 1e-6) return;
var ca = _.base - H, da = F.eixoN(aa.rotY); da = [-$.lado * da[0], -$.lado * da[1]];
var ea = $.lado * (aa.espessura / 2 + 0.04), fa = F.ptParede(aa, ba.t - ba.largura / 2, ea), ga = F.ptParede(aa, ba.t + ba.largura / 2, ea);
if (T(F.ptParede(aa, ba.t, ea), _.base)) return;
var ha = t(fa, ga, da, { y: _.base, altura: N, modo: 1, grupo: J, pavimentos: I, regiao: K, prefixo: "gc-" + ba.id }, P);
var ia = [{ id: "lancar", texto: "Lançar guarda-corpo de " + f(N) + " m no vão da janela (" + f(ba.largura) + " m)", ops: ha.ops }];
if (N + ba.altura <= _.pe - 0.1) ia.push({ id: "peitoril", texto: "Subir o peitoril para " + f(N) + " m", ops: [{ op: "instancia", id: ba.id, inst: { Peitoril: N } }] });
G.push({ codigo: "ESQ_GUARDA_JANELA", gravidade: "erro", nivel: h.nivel, titulo: "Janela " + ba.id + " (" + _.nome + "): peitoril " + f(ba.peitoril) + " m com queda de " + f(ca) + " m",
texto: "Parapeito de esquadria é guarda-corpo e precisa de H ≥ " + f(N) + " m onde o desnível passa de " + f(M) + " m (NBR 14718, " + h.desnivelObrigatorio.item + ", 4.2 e " + h.altura.item + "); ele também é ensaiado como guarda-corpo (4.2). " + Q + " Fonte: " + R + ".",
pecas: [ba.id, _.id], solucoes: ia });
});
});
});
var Z = b("BimArq", "./bimarq.js");
c(C.caixas).forEach(function (_) {
if (!_ || (_.tipo !== "escada" && _.tipo !== "rampa")) return;
var $ = _.tipo === "escada" ? _.escada : _.rampa, aa = $ && $.caminhos, ba = $ && $.par;
if (!aa || !ba || d(ba.desnivel, 0) <= M + 1e-6) return;
var ca = [];
Object.keys(aa).forEach(function (ea, fa) {
var ga = S.some(function (ka) { return ka.tipo === "caixa" && ka.host && String(ka.host.id) === String(_.id) && ka.host.lado === ea; });
var ha = c(aa[ea]);
if (!ga) ga = ha.some(function (ka) { return T([ka.x, ka.z], null); });
if (!ga && ha.length) {
var ia = ha[Math.floor(ha.length / 2)], ja = c(D.paredes).some(function (ka) { return ka.status !== "demolido" && ka.topo - ka.base >= 1.0 && x([ia.x, ia.z], ka.pts) <= 0.30; });
if (ja) ga = true;
}
if (!ga) ca.push({ lado: ea, ordem: fa, pts: ha });
});
if (!ca.length) return;
var da = [];
if (Z && Z.guarda && Z.paraOp) ca.forEach(function (ea) {
var fa = Z.guarda(ea.pts, { altura: N });
if (fa) { fa.guarda.host = { id: String(_.id), lado: ea.lado, ordem: ea.ordem }; da.push({ op: "criar", id: P("gc-" + _.id), caixa: Z.paraOp(fa) }); }
});
G.push({ codigo: "ESQ_GUARDA_ESCADA", gravidade: "erro", nivel: h.nivel, titulo: (_.tipo === "escada" ? "Escada" : "Rampa") + " " + _.id + ": lado " + ca.map(function (ea) { return ea.lado; }).join(" e ") + " livre, sem guarda-corpo (desnível de " + f(d(ba.desnivel, 0)) + " m)",
texto: "Escada ou rampa com desnível maior que " + f(M) + " m e lado livre exige guarda-corpo (NBR 14718, " + h.desnivelObrigatorio.item + "; rampa de até 30° é isenta). H ≥ " + f(N) + " m, vão-luz ≤ " + f(h.vaoLuz.valor) + " m e, na zona dos degraus, último elemento a ≤ " + f(h.escada.ultimoElemento) + " m da aresta (" + h.escada.item + "). " + Q + " Fonte: " + R + ".",
pecas: [String(_.id)], solucoes: da.length ? [{ id: "lancar", texto: "Lançar o guarda-corpo " + (ca.length > 1 ? "dos dois lados" : "do lado " + ca[0].lado) + " acompanhando a escada", ops: da }] : [{ id: "nota-escada", texto: "Lance o guarda-corpo pela lateral da escada (Arquitetura › Guarda-corpo)." }] });
});
return G;
}
var A = { NORMA: h, MODOS: j, MODULO_MAX: i, carga: k, cargaFormulas: l, barras: m, modulos: n, sinapiDe: p, precoRef: q,
opsGuarda: t, conferirPeca: u, auditar: z };
a.GuardaCorpo = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
