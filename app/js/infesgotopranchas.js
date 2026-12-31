/*RA:3b3b2e768d47be519be3f4fd830e73b2:e6acf1a6ff808dc5d832525c982cc50c*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f() { return b("InfEsgoto", "./infesgoto.js"); }
function g(A) { return Array.isArray(A) ? A : []; }
function h(A) { return A == null ? "" : String(A); }
function i(A) { return typeof A === "number" && isFinite(A); }
function j(A) { return i(A) ? String(Math.round(A * 1000) / 1000) : "NaN"; }
function k(A) { return h(A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(A, B) { return A != null && i(Number(A)) ? (Math.round(Number(A) * Math.pow(10, B)) / Math.pow(10, B)).toFixed(B).replace(".", ",") : "—"; }
function m(A) { return ("0" + A).slice(-2); }
function n() { var A = new Date(); return m(A.getDate()) + "/" + m(A.getMonth() + 1) + "/" + A.getFullYear(); }
var o = "#c00000", p = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 10000], q = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200], r = 12;
function s(A) {
var B = A.D, C = A.E, D = C.T, E = A.geo, F = A.d, G = F.modelo, H = F.res, I = E.area, J = e();
var K = g(G.nos), L = g(G.trechos), M = {};
K.forEach(function (ka, la) { M[ka.id] = la; });
B.texto(I.x + 4, I.y + 8, "PLANTA DA REDE COLETORA DE ESGOTO" + (h(F.nome) && !/ESGOTO/i.test(h(F.nome)) ? " — " + h(F.nome).toUpperCase() : ""), D.titulo, { peso: 0.3 });
var N = I.x + 4, O = I.y + 16, P = I.w - 8, Q = I.h - 16 - 24, R = Infinity, S = -Infinity, T = Infinity, U = -Infinity;
K.forEach(function (ka) { if (ka.x < R) R = ka.x; if (ka.x > S) S = ka.x; if (ka.z < T) T = ka.z; if (ka.z > U) U = ka.z; });
var V = Math.max(S - R, 1), W = Math.max(U - T, 1), X = p[p.length - 1], Y;
for (Y = 0; Y < p.length; Y++) if (V * 1000 / p[Y] <= P - 50 && W * 1000 / p[Y] <= Q - 40) { X = p[Y]; break; }
if (V * 1000 / X > P - 50 || W * 1000 / X > Q - 40) A.avisos.push("A rede não cabe na planta nem na menor escala da série (1:" + X + ").");
var Z = 1000 / X, _ = N + (P - V * Z) / 2, $ = O + (Q - W * Z) / 2;
function aa(ka, la) { return [_ + (ka - R) * Z, $ + (la - T) * Z]; }
var ba = [N, O, N + P, O + Q];
B.ret(N, O, P, Q, "MET-TABELA");
if (F.S && F.S.ok && J && J.curvas) {
var ca = Math.max(0.5, Math.round((F.S.zmax - F.S.zmin) / 20 * 2) / 2 || 1), da = b("InfTerraPranchas", "./infterrapranchas.js"), ea = B.sg ? B.sg.length : -1;
try { J.curvas(F.S, ca).forEach(function (ka) { var la = ka.pts.map(function (ma) { return aa(ma[0], ma[1]); }); (da && da.recortar ? da.recortar(la, ba) : [la]).forEach(function (ma) { B.poli(ma, ka.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); }); }); } catch (ka) { A.avisos.push("Curvas de nível não desenhadas: " + (ka && ka.message ? ka.message : ka)); }
if (ea >= 0 && B.sg && B.sg.length >= ea) B.sg.length = ea;
}
var fa = [];
L.forEach(function (ka) {
var la = K[M[ka.de]], ma = K[M[ka.para]]; if (!la || !ma) return;
var na = aa(la.x, la.z), oa = aa(ma.x, ma.z), pa = H.trechos[String(ka.id)], qa = pa && pa.fora;
B.linha(na[0], na[1], oa[0], oa[1], qa ? "MET-PEND" : "MET-PRINCIPAL");
var ra = (na[0] + oa[0]) / 2, sa = (na[1] + oa[1]) / 2, ta = oa[0] - na[0], ua = oa[1] - na[1], va = Math.sqrt(ta * ta + ua * ua) || 1, wa = -ua / va, xa = ta / va, ya = ta / va, za = ua / va, Aa = 2.4;
fa.push({ pref: [ra + wa * 2.6, sa + xa * 2.6], t: "DN " + l(ka.diam, 0) + " · " + l(ka.decl * 100, 2) + " % · " + l(pa ? pa.comp : ka.comp, 1) + " m", pend: qa });
if (va > 12) {
B.linha(ra - ya * Aa * 0.6, sa - za * Aa * 0.6, ra + ya * Aa * 0.6, sa + za * Aa * 0.6, "MET-FINA");
B.linha(ra + ya * Aa * 0.6, sa + za * Aa * 0.6, ra + ya * Aa * 0.6 - (ya + wa * 0.6) * 1.4, sa + za * Aa * 0.6 - (za + xa * 0.6) * 1.4, "MET-FINA");
B.linha(ra + ya * Aa * 0.6, sa + za * Aa * 0.6, ra + ya * Aa * 0.6 - (ya - wa * 0.6) * 1.4, sa + za * Aa * 0.6 - (za - xa * 0.6) * 1.4, "MET-FINA");
}
});
var ga = [];
K.forEach(function (ka) {
var la = aa(ka.x, ka.z), ma = H.nos[String(ka.id)], na = ka.tipo || "pv";
if (na === "exutorio") { B.ret(la[0] - 2.2, la[1] - 2.2, 4.4, 4.4, "MET-PRINCIPAL"); B.circ(la[0], la[1], 1.2, "MET-PRINCIPAL"); }
else if (na === "til" || na === "tl") B.ret(la[0] - 1.3, la[1] - 1.3, 2.6, 2.6, "MET-PRINCIPAL");
else { B.circ(la[0], la[1], 1.8, "MET-PRINCIPAL"); B.circ(la[0], la[1], 0.5, "MET-PRINCIPAL"); }
ga.push({ pref: [la[0] + 2.8, la[1] - 3.8], t: ka.id + (na === "exutorio" ? " (EXUTÓRIO)" : (na === "til" ? " (TIL)" : "")), pend: false });
ga.push({ pref: [la[0] + 2.8, la[1] + 3.6], t: "CT " + l(ka.cota, 2) + " · CF " + l(ma.cotaFundoSaida, 2) + " · P " + l(ma.profundidade, 2), pend: false });
});
fa.concat(ga).forEach(function (ka) { B.textoLivre(ka.pref, ka.t, D.nota * 0.8, [N + 1, O + 1, N + P - 1, O + Q - 1], { passo: 0.6, cor: ka.pend ? o : undefined }); });
var ha = N + P - 14, ia = O + 22; B.linha(ha, ia, ha, ia - 14, "MET-PRINCIPAL"); B.linha(ha, ia - 14, ha - 2, ia - 9, "MET-PRINCIPAL"); B.linha(ha, ia - 14, ha + 2, ia - 9, "MET-PRINCIPAL"); B.texto(ha, ia + 5, "N", D.nota, { al: "C" });
var ja = O + Q + 6;
B.texto(N, ja, "ESCALA 1:" + X + " · COTAS EM METROS · CT = COTA DO TERRENO · CF = COTA DO FUNDO (GERATRIZ INFERIOR) · P = PROFUNDIDADE DO PV · SETA = SENTIDO DO ESCOAMENTO", D.nota * 0.9, {});
B.texto(N, ja + 7, "TRAÇO CHEIO = DENTRO DO CRITÉRIO · TRAÇO VERMELHO TRACEJADO = TRECHO FORA DO CRITÉRIO INFORMADO · CURVAS DE NÍVEL DO TERRENO EM CINZA", D.nota * 0.9, {});
return { escala: "1:" + X };
}
function t(A) {
var B = A.D, C = A.E, D = C.T, E = A.geo, F = A.d, G = F.res, H = E.area, I = f(), J = A.seg, K;
B.texto(H.x + 4, H.y + 8, "PERFIL LONGITUDINAL DO COLETOR " + J.id + " — " + J.nos[0] + " ATÉ " + J.nos[J.nos.length - 1] + (J.parte ? " (PARTE " + J.parte + ")" : "") + (J.ramalDe ? " — RAMAL DO " + J.ramalDe : ""), D.titulo, { peso: 0.3 });
var L = I.perfil(G, { nos: J.nos, trechos: J.trechos }, typeof F.terreno === "function" ? F.terreno : null, 2), M = L.pts, N = Math.max(L.extensao, 1);
var O = H.x + 40, P = H.w - 40 - 8, Q = H.y + 16, R = 130, S = p[p.length - 1], T = Infinity, U = -Infinity;
for (K = 0; K < p.length; K++) if (N * 1000 / p[K] <= P) { S = p[K]; break; }
var V = 1000 / S;
M.forEach(function (ha) { T = Math.min(T, ha.fundo, ha.terreno); U = Math.max(U, ha.terreno, ha.topo); });
T = Math.floor(T - 0.5); U = Math.ceil(U + 0.5);
var W = q[q.length - 1]; for (K = 0; K < q.length; K++) if ((U - T) * 1000 / q[K] <= R - 10) { W = q[K]; break; }
var X = 1000 / W;
function Y(ha, ia) { return [O + ha * V, Q + R - 5 - (ia - T) * X]; }
B.ret(O, Q, P, R, "MET-TABELA");
var Z = Math.max(1, Math.ceil((U - T) / 8)); for (var _ = T; _ <= U; _ += Z) { var $ = Y(0, _); B.linha(O - 2, $[1], O, $[1], "MET-FINA"); B.texto(O - 3, $[1], l(_, 0), D.nota * 0.8, { al: "D", meio: true }); }
B.poli(M.map(function (ha) { return Y(ha.s, ha.terreno); }), "MET-CONTEXTO", false);
B.poli(M.map(function (ha) { return Y(ha.s, ha.fundo); }), "MET-PRINCIPAL", false);
B.poli(M.map(function (ha) { return Y(ha.s, ha.topo); }), "MET-SECUNDARIO", false);
L.pvs.forEach(function (ha, ia) {
var ja = O + ha.s * V, ka = Y(0, ha.cota)[1], la = Y(0, Math.min(ha.fundoSaida, ha.fundoChegada == null ? ha.fundoSaida : ha.fundoChegada))[1];
B.linha(ja, ka, ja, la, "MET-PRINCIPAL"); B.linha(ja - 1, ka, ja + 1, ka, "MET-PRINCIPAL");
B.textoLivre([ja, Q + 6 + (ia % 3) * 5], ha.id, D.nota * 0.85, [ja - 14, Q + 2, ja + 14, Q + R - 2], { passo: 0.6 });
});
var aa = Q + R + 8, ba = Math.min(46, Math.max(30, (H.w - 8 - 74) / Math.max(J.nos.length, 1))), ca = [{ t: "PV", w: 74 }].concat(J.nos.map(function (ha) { return { t: ha, w: ba }; }));
var da = J.trechos.map(function (ha) { return G.trechos[ha]; });
function ea(ha, ia) { return [ha].concat(J.nos.map(function (ja, ka) { return ia(ja, ka); })); }
function fa(ha) { return L.pvs[ha]; }
var ga = [
ea("DISTÂNCIA ACUMULADA (m)", function (ha, ia) { return l(fa(ia).s, 1); }),
ea("COTA DO TERRENO (m)", function (ha, ia) { return l(fa(ia).cota, 2); }),
ea("COTA DO FUNDO DE SAÍDA (m)", function (ha, ia) { return l(fa(ia).fundoSaida, 2); }),
ea("COTA DO FUNDO DE CHEGADA (m)", function (ha, ia) { return fa(ia).fundoChegada == null ? "—" : l(fa(ia).fundoChegada, 2); }),
ea("PROFUNDIDADE DO PV (m)", function (ha, ia) { return l(fa(ia).prof, 2); }),
["TRECHO: DN (mm) · L (m) · I (%)"].concat(J.nos.map(function (ha, ia) { var ja = da[ia]; return ja ? "DN " + l(ja.diam, 0) + " · " + l(ja.comp, 0) + " m · " + l(ja.decl * 100, 2) : ""; })),
["VAZÃO INÍCIO / FIM DE PLANO (L/s)"].concat(J.nos.map(function (ha, ia) { var ja = da[ia]; return ja ? l(ja.qIni, 2) + " / " + l(ja.qFim, 2) : ""; })),
["LÂMINA y/D FIM DE PLANO · V (m/s)"].concat(J.nos.map(function (ha, ia) { var ja = da[ia]; return ja ? l(ja.hFim.yD, 2) + " · " + l(ja.hFim.V, 2) : ""; })),
["TENSÃO TRATIVA INÍCIO DE PLANO (Pa)"].concat(J.nos.map(function (ha, ia) { var ja = da[ia]; return ja ? l(ja.hIni.tau, 2) + (ja.fora ? " FORA" : "") : ""; }))
];
B.tabela(H.x + 4, aa, ca, ga, { fs: D.nota * 0.8, fsc: D.nota * 0.8, hl: 5.2 });
B.texto(H.x + 4, Q + R + 3.5, "ESCALA H 1:" + S + " · V 1:" + W + " (EXAGERO " + l(S / W, 0) + "×) · LINHA FINA CINZA = TERRENO · LINHA CHEIA = FUNDO (GERATRIZ INFERIOR) · TRACEJADA = GERATRIZ SUPERIOR", D.nota * 0.85, {});
return { escala: "H 1:" + S + " V 1:" + W };
}
function u(A) {
var B = A.D, C = A.E, D = C.T, E = A.geo, F = E.area, G = F.y + 10, H = A.pagina;
B.texto(F.x + 4, G, "QUADROS DA REDE DE ESGOTO — " + H.titulo + (H.n > 1 ? " (" + H.i + "/" + H.n + ")" : ""), D.titulo, { peso: 0.3 }); G += 8;
B.tabela(F.x + 4, G, H.cols, H.linhas, { fs: D.nota * 0.85, fsc: D.nota * 0.85, hl: 4.8 });
return { escala: "—" };
}
function v(A) {
var B = A.res, C = [], D = 34, E = f();
function F(G, H, I) { var J = Math.max(1, Math.ceil(I.length / D)), K; for (K = 0; K < J; K++) C.push({ titulo: G, cols: H, linhas: I.slice(K * D, (K + 1) * D), i: K + 1, n: J }); }
F("PLANILHA DE CÁLCULO (VAZÃO E HIDRÁULICA POR TRECHO)", [{ t: "TRECHO", w: 17 }, { t: "PV MONT.", w: 18 }, { t: "PV JUS.", w: 18 }, { t: "L (m)", w: 15 }, { t: "I (m/m)", w: 18 }, { t: "DN", w: 12 }, { t: "Q INI.", w: 15 }, { t: "Q FIM", w: 15 }, { t: "y/D FIM", w: 16 }, { t: "V FIM", w: 14 }, { t: "TENSÃO INI.", w: 19 }, { t: "CF MONT.", w: 19 }, { t: "CF JUS.", w: 19 }, { t: "PROF. MONT.", w: 20 }, { t: "PROF. JUS.", w: 19 }, { t: "SITUAÇÃO", w: 38 }],
B.listaTrechos.map(function (G) { return [G.id, G.de, G.para, l(G.comp, 1), l(G.decl, 5), l(G.diam, 0), l(G.qIni, 2), l(G.qFim, 2), l(G.hFim.yD, 3), l(G.hFim.V, 2), l(G.hIni.tau, 2), l(G.cotaFundoMont, 3), l(G.cotaFundoJus, 3), l(G.profMont, 2), l(G.profJus, 2), G.fora ? "FORA DO CRITÉRIO" : "ok"]; }));
F("POÇOS DE VISITA (COTAS, PROFUNDIDADES E DEGRAUS)", [{ t: "PV", w: 22 }, { t: "TIPO", w: 22 }, { t: "CT (m)", w: 24 }, { t: "CF SAÍDA (m)", w: 28 }, { t: "PROF. (m)", w: 24 }, { t: "ORIGEM DO FUNDO", w: 60 }, { t: "CHEGADAS E DEGRAUS (m)", w: 90 }],
B.listaNos.map(function (G) { return [G.id, G.tipo.toUpperCase(), l(G.cota, 3), l(G.cotaFundoSaida, 3), l(G.profundidade, 2), G.origem.toUpperCase(), G.degraus.map(function (H) { return H.trecho + ": " + l(H.altura, 2) + (H.tuboQueda ? " (TUBO DE QUEDA)" : ""); }).join("; ")]; }));
if (A.qto && g(A.qto.itens).length) F("QUANTITATIVOS (CHAVE ESTÁVEL · CÓDIGO SÓ COM CANDIDATO ÚNICO)", [{ t: "CHAVE", w: 56 }, { t: "DESCRIÇÃO", w: 140 }, { t: "UN", w: 14 }, { t: "QUANT.", w: 24 }, { t: "SITUAÇÃO", w: 28 }, { t: "CÓDIGO", w: 22 }],
A.qto.itens.map(function (G) { return [G.chave, G.descricao, G.un, l(G.qtd, 2), G.status || "PENDENTE", G.codigo || "—"]; }));
if (A.interf && g(A.interf.todos).length) F("INTERFERÊNCIAS COM OUTRAS REDES E COM O EIXO", [{ t: "TIPO", w: 26 }, { t: "ESGOTO", w: 30 }, { t: "OUTRO", w: 30 }, { t: "X", w: 24 }, { t: "Z", w: 24 }, { t: "FOLGA VERT. (m)", w: 30 }, { t: "AFAST. HOR. (m)", w: 30 }, { t: "SITUAÇÃO", w: 30 }],
A.interf.todos.map(function (G) { return [G.tipo.toUpperCase(), G.a, G.b, G.x == null ? "—" : l(G.x, 1), G.z == null ? "—" : l(G.z, 1), G.vertical == null ? "—" : l(G.vertical, 2), G.horizontal == null ? "—" : l(G.horizontal, 2), G.conflito ? "CONFLITO" : "ok"]; }));
return C;
}
function w(A, B) {
var C = [], D = A.criterio || {}, E = b("InfEsgotoTabelas", "./infesgototabelas.js");
(E ? E.pendenciasCriterio(D, A.opcoes || (A.modelo && A.modelo.opcoes) || {}) : []).forEach(function (F) { C.push({ t: F, cor: o }); });
g(A.res && A.res.pendencias).concat(g(A.res && A.res.avisos), g(B.avisos)).forEach(function (F) { C.push({ t: F, cor: o }); });
if (A.interf) g(A.interf.pendencias).forEach(function (F) { C.push({ t: F, cor: o }); });
if (!(A.terreno || (A.S && A.S.ok))) C.push({ t: "Sem superfície de terreno: o perfil usa as cotas dos PVs, sem terreno amostrado.", cor: o });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Rede por gravidade, ramificada, escoamento uniforme em seção circular parcialmente cheia: Manning, lâmina y/D, velocidade e tensão trativa (gama · Rh · I) por trecho, no início e no fim de plano.",
"Vazão de cálculo no fim de cada trecho: doméstica (população x per capita x retorno x K1 x K2 / 86400) + infiltração + concentradas, acumuladas de montante para jusante; vazão mínima de cálculo aplicada quando informada.",
"Cotas em metros; CT = cota do terreno; CF = cota da geratriz inferior interna do tubo. Diâmetro = interno nominal da lista de projeto (conferir com o catálogo do fabricante).",
"Critérios, coeficientes, n de Manning e afastamentos: informados pelo projetista, com a fonte registrada no memorial; nenhum valor de norma foi assumido pelo programa (NBR 9649 e NBR 14486 não estão na biblioteca de normas da RA).",
"Escalas declaradas em cada folha. Traço vermelho tracejado = trecho fora do critério informado." ] },
{ titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: C.length ? C : ["Sem pendencias registradas."] }
];
}
function x(A) {
var B = f(), C = B.coletores(A.res), D = [];
C.forEach(function (E) {
if (E.nos.length <= r) { D.push({ id: E.id, nos: E.nos, trechos: E.trechos, ramalDe: E.ramalDe }); return; }
var F = 0, G = 1;
while (F < E.nos.length - 1) {
var H = Math.min(E.nos.length - 1, F + r - 1);
D.push({ id: E.id, nos: E.nos.slice(F, H + 1), trechos: E.trechos.slice(F, H), ramalDe: E.ramalDe, parte: G++ });
F = H;
}
});
return D;
}
function y(A, B) {
B = B || {};
var C = [], D = c(), E = d();
if (!D || !E || !E.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) não carregado."] };
if (!A || !A.modelo || !A.res || !A.res.ok) return { ok: false, folhas: [], avisos: ["Sem resultado de calculo da rede: calcule antes de gerar as pranchas."] };
var F = "A1", G = E.geometria(F, "paisagem", "RA"), H = D.estilo(B.padrao), I = D.Desenho;
var J = x(A), K = v(A);
var L = [{ id: "planta", titulo: "PLANTA DA REDE DE ESGOTO", fn: function (X) { return s(Object.assign({}, X, { avisos: C })); } }];
J.forEach(function (X, Y) { L.push({ id: "perfil" + (Y + 1), titulo: "PERFIL DO COLETOR " + X.id + (X.parte ? " PARTE " + X.parte : ""), fn: function (Z) { return t(Object.assign({}, Z, { seg: X, avisos: C })); } }); });
K.forEach(function (X, Y) { L.push({ id: "quadro" + (Y + 1), titulo: "QUADROS DA REDE DE ESGOTO", fn: function (Z) { return u(Object.assign({}, Z, { pagina: X })); } }); });
var M = h(B.codigo).trim() || "ESGOTO", N = (h(B.revisao).trim() || "R00").toUpperCase(), O = h(B.data).trim() || n(), P = N.replace(/^R/i, "") || "00";
var Q = B.empresa, R = Q && typeof Q === "object" ? Q : null, S = L.length, T = [];
L.forEach(function (X, Y) {
var Z = new I(H, null), _ = { D: Z, E: H, geo: G, d: A, opcoes: B }, $ = {};
try { $ = X.fn(_) || {}; } catch (aa) { C.push("Folha " + m(Y + 1) + " (" + X.titulo + "): " + (aa && aa.message ? aa.message : aa)); Z.texto(G.area.x + 10, G.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (aa && aa.message ? aa.message : aa), H.T.nota, {}); }
T.push({ def: X, D: Z, escala: $.escala || "INDICADA", rotulo: m(Y + 1) });
});
var U = w(A, { avisos: C });
var V = E.normalizar({ id: "esgoto", nome: "Rede de esgoto", formato: F, orientacao: "paisagem", origem: "esgoto",
carimbo: { modelo: "RA", empresa: R ? "" : h(Q), responsavel: h(B.responsavel), registro: h(B.registro), titulo: h(B.tituloProfissional), obra: h(B.obra), proprietario: h(B.proprietario),
contratante: h(B.contratante), local: h(B.local), codigo: M, data: O, revisoes: [[P, h(B.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DA REDE DE ESGOTO", O]] },
folhas: T.map(function (X, Y) { return { id: X.def.id, n: Y + 1, conteudo: X.def.titulo, escala: X.escala, numero: M + " " + N }; }) });
var W = [];
T.forEach(function (X, Y) {
var Z = new I(H, null), _ = V.folhas[Y], $ = G.papel.w, aa = G.papel.h, ba = G.moldura;
Z.ret(ba.x, ba.y, ba.w, ba.h, "MET-MOLDURA");
if (!D.colunaNotas(Z, G, U) && Y === 0) C.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
D.carimbo(Z, V, _, G, R, B.logo || null, X.rotulo + "/" + m(S));
var ca = M + "-ESG-" + X.rotulo;
var da = '<svg xmlns="http://www.w3.org/2000/svg" width="' + j($) + 'mm" height="' + j(aa) + 'mm" viewBox="0 0 ' + j($) + " " + j(aa) + '" font-family="' + D.FONTE + '" data-folha="' + X.def.id + '" data-numero="' + k(ca) + '">' +
"<title>" + k(ca + " - " + X.def.titulo + " - " + N) + "</title>" + '<rect x="0" y="0" width="' + j($) + '" height="' + j(aa) + '" fill="#fff"/>' + '<g data-corpo="1">' + X.D.svg() + "</g>" + Z.svg() + "</svg>";
W.push({ id: X.def.id, rotulo: X.rotulo, numero: ca, titulo: X.def.titulo, formato: F, escala: X.escala, svg: da, caixas: X.D.tb.concat(Z.tb), area: G.area });
});
W.forEach(function (X) { if (/NaN|undefined/.test(X.svg)) C.push("Folha " + X.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: W, avisos: C, coletores: J.map(function (X) { return X.id + (X.parte ? "." + X.parte : ""); }) };
}
var z = { VERSAO: 1, gerar: y, segmentos: x };
a.InfEsgotoPranchas = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
