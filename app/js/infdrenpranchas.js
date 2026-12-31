/*RA:4f0bccb8836423c712f95d0da893917c:aeb2b2837dc8e2417f987f28b7c560ec*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f() { return b("InfTerraPranchas", "./infterrapranchas.js"); }
function g() { return b("InfEsgoto", "./infesgoto.js"); }
function h(C) { return Array.isArray(C) ? C : []; }
function i(C) { return C == null ? "" : String(C); }
function j(C) { return typeof C === "number" && isFinite(C); }
function k(C) { return j(C) ? String(Math.round(C * 1000) / 1000) : "NaN"; }
function l(C) { return i(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(C, D) { return C != null && j(Number(C)) ? (Math.round(Number(C) * Math.pow(10, D)) / Math.pow(10, D)).toFixed(D).replace(".", ",") : "—"; }
function n(C) { return C && C.forma === "retangular" ? m(C.B, 2) + " x " + m(C.diam / 1000, 2) + " m" : "DN " + m(C && C.diam, 0); }
function o(C) { return ("0" + C).slice(-2); }
function p() { var C = new Date(); return o(C.getDate()) + "/" + o(C.getMonth() + 1) + "/" + C.getFullYear(); }
var q = "#c00000", r = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 10000], s = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200], t = 12;
function u(C) {
var D = C.D, E = C.E, F = E.T, G = C.geo, H = C.d, I = H.modelo, J = H.res, K = G.area, L = e();
var M = h(I.nos), N = h(I.trechos), O = {};
M.forEach(function (ma, na) { O[ma.id] = na; });
D.texto(K.x + 4, K.y + 8, "PLANTA DA DRENAGEM PLUVIAL" + (i(H.nome) && !/DRENAGEM/i.test(i(H.nome)) ? " — " + i(H.nome).toUpperCase() : ""), F.titulo, { peso: 0.3 });
var P = K.x + 4, Q = K.y + 16, R = K.w - 8, S = K.h - 16 - 24, T = Infinity, U = -Infinity, V = Infinity, W = -Infinity;
M.forEach(function (ma) { if (ma.x < T) T = ma.x; if (ma.x > U) U = ma.x; if (ma.z < V) V = ma.z; if (ma.z > W) W = ma.z; });
var X = Math.max(U - T, 1), Y = Math.max(W - V, 1), Z = r[r.length - 1], _;
for (_ = 0; _ < r.length; _++) if (X * 1000 / r[_] <= R - 50 && Y * 1000 / r[_] <= S - 40) { Z = r[_]; break; }
if (X * 1000 / Z > R - 50 || Y * 1000 / Z > S - 40) C.avisos.push("A rede não cabe na planta nem na menor escala da série (1:" + Z + ").");
var $ = 1000 / Z, aa = P + (R - X * $) / 2, ba = Q + (S - Y * $) / 2;
function ca(ma, na) { return [aa + (ma - T) * $, ba + (na - V) * $]; }
var da = [P, Q, P + R, Q + S];
D.ret(P, Q, R, S, "MET-TABELA");
if (H.S && H.S.ok && L && L.curvas) {
var ea = Math.max(0.5, Math.round((H.S.zmax - H.S.zmin) / 20 * 2) / 2 || 1), fa = b("InfTerraPranchas", "./infterrapranchas.js"), ga = D.sg ? D.sg.length : -1;
try { L.curvas(H.S, ea).forEach(function (ma) { var na = ma.pts.map(function (oa) { return ca(oa[0], oa[1]); }); (fa && fa.recortar ? fa.recortar(na, da) : [na]).forEach(function (oa) { D.poli(oa, ma.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); }); }); } catch (ma) { C.avisos.push("Curvas de nível não desenhadas: " + (ma && ma.message ? ma.message : ma)); }
if (ga >= 0 && D.sg && D.sg.length >= ga) D.sg.length = ga;
}
h(H.bacias).forEach(function (ma) {
var na = h(ma.poligono).map(function (oa) { return ca(oa[0], oa[1]); }); if (na.length < 3) return;
(f() && f().recortar ? f().recortar(na.concat([na[0]]), da) : [na.concat([na[0]])]).forEach(function (oa) { D.poli(oa, "MET-HACHURA", false); });
});
var ha = [];
N.forEach(function (ma) {
var na = M[O[ma.de]], oa = M[O[ma.para]]; if (!na || !oa) return;
var pa = ca(na.x, na.z), qa = ca(oa.x, oa.z), ra = J.trechos[String(ma.id)], sa = ra && ra.fora;
D.linha(pa[0], pa[1], qa[0], qa[1], sa ? "MET-PEND" : "MET-PRINCIPAL");
var ta = (pa[0] + qa[0]) / 2, ua = (pa[1] + qa[1]) / 2, va = qa[0] - pa[0], wa = qa[1] - pa[1], xa = Math.sqrt(va * va + wa * wa) || 1, ya = -wa / xa, za = va / xa, Aa = va / xa, Ba = wa / xa, Ca = 2.4;
ha.push({ pref: [ta + ya * 2.6, ua + za * 2.6], t: n(ra || ma) + " · " + m(ma.decl * 100, 2) + " % · " + m(ra ? ra.comp : ma.comp, 1) + " m · Q " + m(ra ? ra.qFim : null, 3), pend: sa });
if (xa > 12) {
D.linha(ta - Aa * Ca * 0.6, ua - Ba * Ca * 0.6, ta + Aa * Ca * 0.6, ua + Ba * Ca * 0.6, "MET-FINA");
D.linha(ta + Aa * Ca * 0.6, ua + Ba * Ca * 0.6, ta + Aa * Ca * 0.6 - (Aa + ya * 0.6) * 1.4, ua + Ba * Ca * 0.6 - (Ba + za * 0.6) * 1.4, "MET-FINA");
D.linha(ta + Aa * Ca * 0.6, ua + Ba * Ca * 0.6, ta + Aa * Ca * 0.6 - (Aa - ya * 0.6) * 1.4, ua + Ba * Ca * 0.6 - (Ba - za * 0.6) * 1.4, "MET-FINA");
}
});
var ia = [];
h(H.bocas).forEach(function (ma) {
var na = ca(ma.x, ma.z); D.ret(na[0] - 1.1, na[1] - 1.1, 2.2, 2.2, "MET-PRINCIPAL"); if (ma.tipo === "grelha" || ma.tipo === "combinada") { D.linha(na[0] - 1.1, na[1] - 1.1, na[0] + 1.1, na[1] + 1.1, "MET-FINA"); D.linha(na[0] + 1.1, na[1] - 1.1, na[0] - 1.1, na[1] + 1.1, "MET-FINA"); }
ia.push({ pref: [na[0] + 1.8, na[1] + 2.6], t: ma.id, pend: false });
});
M.forEach(function (ma) {
var na = ca(ma.x, ma.z), oa = J.nos[String(ma.id)], pa = ma.tipo || "pv";
if (pa === "exutorio") { D.ret(na[0] - 2.2, na[1] - 2.2, 4.4, 4.4, "MET-PRINCIPAL"); D.circ(na[0], na[1], 1.2, "MET-PRINCIPAL"); }
else if (pa === "til" || pa === "tl") D.ret(na[0] - 1.3, na[1] - 1.3, 2.6, 2.6, "MET-PRINCIPAL");
else { D.circ(na[0], na[1], 1.8, "MET-PRINCIPAL"); D.circ(na[0], na[1], 0.5, "MET-PRINCIPAL"); }
ia.push({ pref: [na[0] + 2.8, na[1] - 3.8], t: ma.id + (pa === "exutorio" ? " (EXUTÓRIO)" : (pa === "til" ? " (TIL)" : "")), pend: false });
ia.push({ pref: [na[0] + 2.8, na[1] + 3.6], t: "CT " + m(ma.cota, 2) + " · CF " + m(oa.cotaFundoSaida, 2) + " · P " + m(oa.profundidade, 2), pend: false });
});
ha.concat(ia).forEach(function (ma) { D.textoLivre(ma.pref, ma.t, F.nota * 0.8, [P + 1, Q + 1, P + R - 1, Q + S - 1], { passo: 0.6, cor: ma.pend ? q : undefined }); });
var ja = P + R - 14, ka = Q + 22; D.linha(ja, ka, ja, ka - 14, "MET-PRINCIPAL"); D.linha(ja, ka - 14, ja - 2, ka - 9, "MET-PRINCIPAL"); D.linha(ja, ka - 14, ja + 2, ka - 9, "MET-PRINCIPAL"); D.texto(ja, ka + 5, "N", F.nota, { al: "C" });
var la = Q + S + 6;
D.texto(P, la, "ESCALA 1:" + Z + " · COTAS EM METROS · Q EM M3/S · CT = COTA DO TERRENO · CF = COTA DO FUNDO (GERATRIZ INFERIOR) · P = PROFUNDIDADE DO PV · SETA = SENTIDO DO ESCOAMENTO", F.nota * 0.9, {});
D.texto(P, la + 7, "QUADRADO = BOCA DE LOBO (X = GRELHA) · TRAMA = BACIA DE CONTRIBUIÇÃO · TRAÇO CHEIO = DENTRO DO CRITÉRIO · TRAÇO VERMELHO TRACEJADO = TRECHO FORA DO CRITÉRIO INFORMADO · CURVAS DE NÍVEL DO TERRENO EM CINZA", F.nota * 0.9, {});
return { escala: "1:" + Z };
}
function v(C) {
var D = C.D, E = C.E, F = E.T, G = C.geo, H = C.d, I = H.res, J = G.area, K = g(), L = C.seg, M;
D.texto(J.x + 4, J.y + 8, "PERFIL LONGITUDINAL DA GALERIA " + L.id + " — " + L.nos[0] + " ATÉ " + L.nos[L.nos.length - 1] + (L.parte ? " (PARTE " + L.parte + ")" : "") + (L.ramalDe ? " — RAMAL DO " + L.ramalDe : ""), F.titulo, { peso: 0.3 });
var N = K.perfil(I, { nos: L.nos, trechos: L.trechos }, typeof H.terreno === "function" ? H.terreno : null, 2), O = N.pts, P = Math.max(N.extensao, 1);
var Q = J.x + 40, R = J.w - 40 - 8, S = J.y + 16, T = 130, U = r[r.length - 1], V = Infinity, W = -Infinity;
for (M = 0; M < r.length; M++) if (P * 1000 / r[M] <= R) { U = r[M]; break; }
var X = 1000 / U;
O.forEach(function (ja) { V = Math.min(V, ja.fundo, ja.terreno); W = Math.max(W, ja.terreno, ja.topo); });
V = Math.floor(V - 0.5); W = Math.ceil(W + 0.5);
var Y = s[s.length - 1]; for (M = 0; M < s.length; M++) if ((W - V) * 1000 / s[M] <= T - 10) { Y = s[M]; break; }
var Z = 1000 / Y;
function _(ja, ka) { return [Q + ja * X, S + T - 5 - (ka - V) * Z]; }
D.ret(Q, S, R, T, "MET-TABELA");
var $ = Math.max(1, Math.ceil((W - V) / 8)); for (var aa = V; aa <= W; aa += $) { var ba = _(0, aa); D.linha(Q - 2, ba[1], Q, ba[1], "MET-FINA"); D.texto(Q - 3, ba[1], m(aa, 0), F.nota * 0.8, { al: "D", meio: true }); }
D.poli(O.map(function (ja) { return _(ja.s, ja.terreno); }), "MET-CONTEXTO", false);
D.poli(O.map(function (ja) { return _(ja.s, ja.fundo); }), "MET-PRINCIPAL", false);
D.poli(O.map(function (ja) { return _(ja.s, ja.topo); }), "MET-SECUNDARIO", false);
N.pvs.forEach(function (ja, ka) {
var la = Q + ja.s * X, ma = _(0, ja.cota)[1], na = _(0, Math.min(ja.fundoSaida, ja.fundoChegada == null ? ja.fundoSaida : ja.fundoChegada))[1];
D.linha(la, ma, la, na, "MET-PRINCIPAL"); D.linha(la - 1, ma, la + 1, ma, "MET-PRINCIPAL");
D.textoLivre([la, S + 6 + (ka % 3) * 5], ja.id, F.nota * 0.85, [la - 14, S + 2, la + 14, S + T - 2], { passo: 0.6 });
});
var ca = S + T + 8, da = Math.min(46, Math.max(30, (J.w - 8 - 74) / Math.max(L.nos.length, 1))), ea = [{ t: "PV", w: 74 }].concat(L.nos.map(function (ja) { return { t: ja, w: da }; }));
var fa = L.trechos.map(function (ja) { return I.trechos[ja]; });
function ga(ja, ka) { return [ja].concat(L.nos.map(function (la, ma) { return ka(la, ma); })); }
function ha(ja) { return N.pvs[ja]; }
var ia = [
ga("DISTÂNCIA ACUMULADA (m)", function (ja, ka) { return m(ha(ka).s, 1); }),
ga("COTA DO TERRENO (m)", function (ja, ka) { return m(ha(ka).cota, 2); }),
ga("COTA DO FUNDO DE SAÍDA (m)", function (ja, ka) { return m(ha(ka).fundoSaida, 2); }),
ga("COTA DO FUNDO DE CHEGADA (m)", function (ja, ka) { return ha(ka).fundoChegada == null ? "—" : m(ha(ka).fundoChegada, 2); }),
ga("PROFUNDIDADE DO PV (m)", function (ja, ka) { return m(ha(ka).prof, 2); }),
["TRECHO: SEÇÃO · L (m) · I (%)"].concat(L.nos.map(function (ja, ka) { var la = fa[ka]; return la ? n(la) + " · " + m(la.comp, 0) + " m · " + m(la.decl * 100, 2) : ""; })),
["VAZÃO DE PROJETO (m3/s) · ÁREA ACUM. (ha)"].concat(L.nos.map(function (ja, ka) { var la = fa[ka]; return la ? m(la.qFim, 3) + " · " + m(la.areaAcum, 2) : ""; })),
["LÂMINA y/D · V (m/s)"].concat(L.nos.map(function (ja, ka) { var la = fa[ka]; return la ? m(la.hFim.yD, 2) + " · " + m(la.hFim.V, 2) : ""; })),
["tc (min) · i (mm/h)"].concat(L.nos.map(function (ja, ka) { var la = fa[ka]; return la ? m(la.tc, 1) + " · " + m(la.i, 1) + (la.fora ? " FORA" : "") : ""; })),
["NÍVEL DA LINHA PIEZOMÉTRICA NO PV (m)"].concat(L.nos.map(function (ja, ka) { var la = I.nos[ja]; return la && la.hgl != null ? m(la.hgl, 2) + (la.extravasa ? " EXTRAVASA" : "") : ""; }))
];
D.tabela(J.x + 4, ca, ea, ia, { fs: F.nota * 0.8, fsc: F.nota * 0.8, hl: 5.2 });
D.texto(J.x + 4, S + T + 3.5, "ESCALA H 1:" + U + " · V 1:" + Y + " (EXAGERO " + m(U / Y, 0) + "×) · LINHA FINA CINZA = TERRENO · LINHA CHEIA = FUNDO (GERATRIZ INFERIOR) · TRACEJADA = GERATRIZ SUPERIOR", F.nota * 0.85, {});
return { escala: "H 1:" + U + " V 1:" + Y };
}
function w(C) {
var D = C.D, E = C.E, F = E.T, G = C.geo, H = G.area, I = H.y + 10, J = C.pagina;
D.texto(H.x + 4, I, "QUADROS DA DRENAGEM PLUVIAL — " + J.titulo + (J.n > 1 ? " (" + J.i + "/" + J.n + ")" : ""), F.titulo, { peso: 0.3 }); I += 8;
D.tabela(H.x + 4, I, J.cols, J.linhas, { fs: F.nota * 0.85, fsc: F.nota * 0.85, hl: 4.8 });
return { escala: "—" };
}
function x(C) {
var D = C.res, E = [], F = 34, G = g();
function H(I, J, K) { var L = Math.max(1, Math.ceil(K.length / F)), M; for (M = 0; M < L; M++) E.push({ titulo: I, cols: J, linhas: K.slice(M * F, (M + 1) * F), i: M + 1, n: L }); }
H("PLANILHA DE CÁLCULO (VAZÃO E HIDRÁULICA POR TRECHO)", [{ t: "TRECHO", w: 17 }, { t: "PV MONT.", w: 18 }, { t: "PV JUS.", w: 18 }, { t: "L (m)", w: 15 }, { t: "I (m/m)", w: 18 }, { t: "SEÇÃO", w: 20 }, { t: "tc (min)", w: 15 }, { t: "Q (m3/s)", w: 17 }, { t: "y/D FIM", w: 16 }, { t: "V FIM", w: 14 }, { t: "CAP. PLENA", w: 19 }, { t: "CF MONT.", w: 19 }, { t: "CF JUS.", w: 19 }, { t: "PROF. MONT.", w: 20 }, { t: "PROF. JUS.", w: 19 }, { t: "SITUAÇÃO", w: 38 }],
D.listaTrechos.map(function (I) { return [I.id, I.de, I.para, m(I.comp, 1), m(I.decl, 5), n(I), m(I.tc, 1), m(I.qFim, 3), m(I.hFim.yD, 3), m(I.hFim.V, 2), m(I.hFim.Qplena, 3), m(I.cotaFundoMont, 3), m(I.cotaFundoJus, 3), m(I.profMont, 2), m(I.profJus, 2), I.fora ? "FORA DO CRITÉRIO" : "ok"]; }));
H("POÇOS DE VISITA (COTAS, PROFUNDIDADES E DEGRAUS)", [{ t: "PV", w: 22 }, { t: "TIPO", w: 22 }, { t: "CT (m)", w: 24 }, { t: "CF SAÍDA (m)", w: 28 }, { t: "PROF. (m)", w: 24 }, { t: "ORIGEM DO FUNDO", w: 60 }, { t: "CHEGADAS E DEGRAUS (m)", w: 90 }],
D.listaNos.map(function (I) { return [I.id, I.tipo.toUpperCase(), m(I.cota, 3), m(I.cotaFundoSaida, 3), m(I.profundidade, 2), I.origem.toUpperCase(), I.degraus.map(function (J) { return J.trecho + ": " + m(J.altura, 2) + (J.tuboQueda ? " (TUBO DE QUEDA)" : ""); }).join("; ")]; }));
if (C.qto && h(C.qto.itens).length) H("QUANTITATIVOS (CHAVE ESTÁVEL · CÓDIGO SÓ COM CANDIDATO ÚNICO)", [{ t: "CHAVE", w: 56 }, { t: "DESCRIÇÃO", w: 140 }, { t: "UN", w: 14 }, { t: "QUANT.", w: 24 }, { t: "SITUAÇÃO", w: 28 }, { t: "CÓDIGO", w: 22 }],
C.qto.itens.map(function (I) { return [I.chave, I.descricao, I.un, m(I.qtd, 2), I.status || "PENDENTE", I.codigo || "—"]; }));
return E;
}
function y(C, D) {
var E = [];
h(C.res && C.res.pendencias).concat(h(C.res && C.res.avisos), h(D.avisos)).forEach(function (F) { E.push({ t: F, cor: q }); });
if (!(C.terreno || (C.S && C.S.ok))) E.push({ t: "Sem superfície de terreno: o perfil usa as cotas dos PVs, sem terreno amostrado.", cor: q });
if (!(C.idf && C.idf.fonte)) E.push({ t: "IDF, tempo de retorno e alagamento admissível: informados pelo projetista; ver a fonte no memorial.", cor: q });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Galeria por gravidade, ramificada, escoamento uniforme (Manning) em seção circular parcialmente cheia ou retangular: lâmina y/D, velocidade e vazão de projeto por trecho.",
"Vazão pelo método racional, Q = C.i.A/360, com C.A acumulado de montante para jusante e i no tempo de concentração do PV (tempo de entrada ou percurso de montante, o maior; mínimo informado). Bacias maiores: hidrograma SCS/TR-55.",
"Cotas em metros; CT = cota do terreno; CF = cota da geratriz inferior interna. Seção = interna nominal de projeto (conferir com o catálogo do fabricante).",
"Critérios (velocidade 1,0 a 4,5 m/s, y/D até 0,85, DN mínimo 400 mm, recobrimento mínimo 0,60 m) conforme DNIT IPR-724, 6.5, p. 297-301; IDF, Tr, alagamento admissível e n de Manning são dados do projetista com a fonte no memorial.",
"Linha piezométrica simples; nível acima do terreno marca extravasamento. Bocas de lobo sugeridas pelo cálculo da sarjeta (HEC-22; IPR-724), a aplicar pelo projetista.",
"Escalas declaradas em cada folha. Traço vermelho tracejado = trecho fora do critério informado." ] },
{ titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: E.length ? E : ["Sem pendencias registradas."] }
];
}
function z(C) {
var D = g(), E = D.coletores(C.res), F = [];
E.forEach(function (G) {
if (G.nos.length <= t) { F.push({ id: G.id, nos: G.nos, trechos: G.trechos, ramalDe: G.ramalDe }); return; }
var H = 0, I = 1;
while (H < G.nos.length - 1) {
var J = Math.min(G.nos.length - 1, H + t - 1);
F.push({ id: G.id, nos: G.nos.slice(H, J + 1), trechos: G.trechos.slice(H, J), ramalDe: G.ramalDe, parte: I++ });
H = J;
}
});
return F;
}
function A(C, D) {
D = D || {};
var E = [], F = c(), G = d();
if (!F || !G || !G.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) não carregado."] };
if (!C || !C.modelo || !C.res || !C.res.ok) return { ok: false, folhas: [], avisos: ["Sem resultado de calculo da rede: calcule antes de gerar as pranchas."] };
var H = "A1", I = G.geometria(H, "paisagem", "RA"), J = F.estilo(D.padrao), K = F.Desenho;
var L = z(C), M = x(C);
var N = [{ id: "planta", titulo: "PLANTA DA DRENAGEM PLUVIAL", fn: function (Z) { return u(Object.assign({}, Z, { avisos: E })); } }];
L.forEach(function (Z, _) { N.push({ id: "perfil" + (_ + 1), titulo: "PERFIL DA GALERIA " + Z.id + (Z.parte ? " PARTE " + Z.parte : ""), fn: function ($) { return v(Object.assign({}, $, { seg: Z, avisos: E })); } }); });
M.forEach(function (Z, _) { N.push({ id: "quadro" + (_ + 1), titulo: "QUADROS DA DRENAGEM PLUVIAL", fn: function ($) { return w(Object.assign({}, $, { pagina: Z })); } }); });
var O = i(D.codigo).trim() || "DRENAGEM", P = (i(D.revisao).trim() || "R00").toUpperCase(), Q = i(D.data).trim() || p(), R = P.replace(/^R/i, "") || "00";
var S = D.empresa, T = S && typeof S === "object" ? S : null, U = N.length, V = [];
N.forEach(function (Z, _) {
var $ = new K(J, null), aa = { D: $, E: J, geo: I, d: C, opcoes: D }, ba = {};
try { ba = Z.fn(aa) || {}; } catch (ca) { E.push("Folha " + o(_ + 1) + " (" + Z.titulo + "): " + (ca && ca.message ? ca.message : ca)); $.texto(I.area.x + 10, I.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (ca && ca.message ? ca.message : ca), J.T.nota, {}); }
V.push({ def: Z, D: $, escala: ba.escala || "INDICADA", rotulo: o(_ + 1) });
});
var W = y(C, { avisos: E });
var X = G.normalizar({ id: "drenagem", nome: "Drenagem pluvial", formato: H, orientacao: "paisagem", origem: "drenagem",
carimbo: { modelo: "RA", empresa: T ? "" : i(S), responsavel: i(D.responsavel), registro: i(D.registro), titulo: i(D.tituloProfissional), obra: i(D.obra), proprietario: i(D.proprietario),
contratante: i(D.contratante), local: i(D.local), codigo: O, data: Q, revisoes: [[R, i(D.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DA DRENAGEM PLUVIAL", Q]] },
folhas: V.map(function (Z, _) { return { id: Z.def.id, n: _ + 1, conteudo: Z.def.titulo, escala: Z.escala, numero: O + " " + P }; }) });
var Y = [];
V.forEach(function (Z, _) {
var $ = new K(J, null), aa = X.folhas[_], ba = I.papel.w, ca = I.papel.h, da = I.moldura;
$.ret(da.x, da.y, da.w, da.h, "MET-MOLDURA");
if (!F.colunaNotas($, I, W) && _ === 0) E.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
F.carimbo($, X, aa, I, T, D.logo || null, Z.rotulo + "/" + o(U));
var ea = O + "-DRE-" + Z.rotulo;
var fa = '<svg xmlns="http://www.w3.org/2000/svg" width="' + k(ba) + 'mm" height="' + k(ca) + 'mm" viewBox="0 0 ' + k(ba) + " " + k(ca) + '" font-family="' + F.FONTE + '" data-folha="' + Z.def.id + '" data-numero="' + l(ea) + '">' +
"<title>" + l(ea + " - " + Z.def.titulo + " - " + P) + "</title>" + '<rect x="0" y="0" width="' + k(ba) + '" height="' + k(ca) + '" fill="#fff"/>' + '<g data-corpo="1">' + Z.D.svg() + "</g>" + $.svg() + "</svg>";
Y.push({ id: Z.def.id, rotulo: Z.rotulo, numero: ea, titulo: Z.def.titulo, formato: H, escala: Z.escala, svg: fa, caixas: Z.D.tb.concat($.tb), area: I.area });
});
Y.forEach(function (Z) { if (/NaN|undefined/.test(Z.svg)) E.push("Folha " + Z.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
return { ok: true, folhas: Y, avisos: E, coletores: L.map(function (Z) { return Z.id + (Z.parte ? "." + Z.parte : ""); }) };
}
var B = { VERSAO: 1, gerar: A, segmentos: z };
a.InfDrenPranchas = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
