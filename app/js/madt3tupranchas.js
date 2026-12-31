/*RA:ebf8cd21bd9cb9f10b135c7040c5f10f:cb137c4a4546504a0509b90d2b0dd01b*/
(function (a) {
"use strict";
function b(K, L) { if (a[K]) return a[K]; if (typeof require === "function") { try { return require(L); } catch (M) { } } return null; }
var c = b("MadEngPranchas", "./madengpranchas.js"), d = c && c._p, e = d && d.I;
function f() { return b("MadEngT3L", "./madt3lpranchas.js"); }
function g() { return b("MadT3LSaidas", "./madt3lsaidas.js"); }
var h = "#c00000";
function i(K) { return Array.isArray(K) ? K : []; }
function j(K, L) { return e.br(K, L); }
function k(K, L) { var M = Math.pow(10, L == null ? 3 : L); return Math.round(K * M) / M; }
function l() { return f()._i; }
function m(K, L, M) {
var N = [];
function O(P, Q) { P = k(P, 3); for (var R = 0; R < N.length; R++) if (Math.abs(N[R] - P) < (Q ? 1e-6 : M)) { return; } N.push(P); }
K.forEach(function (P) { O(P, true); }); L.forEach(function (P) { O(P, false); });
N.sort(function (P, Q) { return P - Q; });
return N;
}
function n(K) {
var L = b("MadT3TUMembros", "./madt3tumembros.js"), M = K.t3.params, N = K.t3.info, O = L.contornoDe(M).concat(L.furoDe(M) || []), P = [], Q = [];
O.forEach(function (T) { P.push(T[0]); Q.push(T[1]); });
var R = m(P, i(N.xs).concat(i(N.pernas).map(function (T) { return T.xc; })), 0.5), S = m(Q, i(N.pernas).reduce(function (T, U) { return T.concat(i(U.zs)); }, []).concat([N.b / 2]).concat(N.anel ? [N.anel.c - N.b / 2] : []), 0.5);
return { X: R.map(function (T, U) { return { v: T, nome: String(U + 1) }; }), Y: S.map(function (T, U) { return { v: T, nome: String.fromCharCode(65 + U) }; }) };
}
function o(K, L) { return L === "A" ? "BARRA (asa A)" : "PERNA " + (L === "B" ? "1 (asa B)" : "2 (asa C)"); }
function p(K) { return K.t3.info.tesouraTipo === "howe" ? "HOWE" : "PRATT"; }
function q(K) {
var L = K.D, M = K.d, N = L.E.T, O = K.geo.area, P = K.res, Q = P.t3.info, R = M.pcs.filter(function (ga) { return !/^(PD|DG|MP|MG|DX|DV|DP|LB)$/.test(ga.g); });
var S = d.plantaPecas(K, R, { tit: "PLANTA DE COBERTURA - ESPIGÕES, RINCÕES, CUMEEIRAS, TERÇAS, TESOURAS E MEIAS-TESOURAS (EIXOS E COTAS)", fw: 0.64 }), T = S.f3, U = l().camadaDe;
var V = { P: 0, PO: 0, FR: 1, T: 2, BS: 2, MS: 2, CB: 2, CM: 3, BI: 3, MI: 3, E: 4, RC: 5 };
var W = d.desenharLista(L, K, R.slice().sort(function (ga, ha) { return (V[ga.g] || 0) - (V[ha.g] || 0); }), T, U), X = n(P);
d.eixosEmPlanta(K, T, X.X, X.Y, S.caixa, 12);
d.rotular(K, W.filter(function (ga) { return /^(E|RC|CM|BI|MI|FR)$/.test(ga.pc.g); }), N.marca, { umaPorMarca: true, raio: 30 });
d.rotular(K, W.filter(function (ga) { return /^(BS|MS|CB|T)$/.test(ga.pc.g); }), N.marcaDensa, { umaPorMarca: true, raio: 34 });
d.rotular(K, W.filter(function (ga) { return ga.pc.prefixo === "PL"; }), N.marcaDensa, { umaPorMarca: true, raio: 30 });
var Y = O.x + O.w * 0.66, Z = O.y + 18, _ = ["PL", "FR", "EP", "RC", "CB", "CM", "BS", "BI", "MS", "MI", "TL"];
var $ = d.legenda(L, Y, Z, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "espigão EP, RINCÃO RC, cumeeiras CM, banzos inferiores BI e MI, terças TL" }, { tipo: "ret", cam: "MAD-PECA", t: "pilar PL, frechal FR, banzos superiores BS e MS, caibro de meio CB" }, { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria (vermelho)" }], N.nota * 0.9);
var aa = Z + $ + 6, ba = [], ca = i(Q.pernas), da = M.pcs.filter(function (ga) { return ga.g === "RC"; }).length, ea = M.pcs.filter(function (ga) { return ga.g === "E"; }).length;
ba.push("Telhado de 4 águas em " + Q.planta + " (MESMA inclinação i = " + d.pct(Q.incl) + "), beiral " + j(Q.beiral, 2) + " m em todos os lados; barra " + j(Q.a, 2) + " x " + j(Q.b, 2) + " m (cumeeira a " + j(Q.hA - Q.Hp, 2) + " m do frechal)" + ca.map(function (ga) { return "; perna " + (ga.j + 1) + " de " + j(ga.w, 2) + " x " + j(ga.c - Q.b, 2) + " m a partir da barra (cumeeira a " + j(ga.hB - Q.Hp, 2) + " m)"; }).join("") + ".");
ba.push(ea + " espigões EP (os do canto convexo vão do canto à cumeeira; os INTERNOS ligam o vértice V ao topo da cumeeira) e " + da + " RINCÃO(ÕES) RC, um por canto côncavo, até o vértice V da perna; terças das águas nas mesmas linhas, com ponta em bisel composto assentada no espigão ou no rincão (estribo, folga >= 10 mm). CALHA metálica sobre cada rincão.");
ba.push("Frechal FR em anel: para a >= 10 mm do espigão/rincão em cada canto; a tração do anel passa pela CINTA de aço e a compressão do canto côncavo, pela sela do rincão (detalhes na folha E06). Eixos 1.. n e A.. n a partir dos vértices e das tesouras; cotas entre eixos em cm.");
var fa = aa + 4 + L.textos(Y, aa + 4, ba, N.nota * 0.9, { wmax: O.x + O.w - Y - 3 }) + 2;
d.tabMarcas(K, Y, fa + 4, _.filter(function (ga) { return M.pcs.some(function (ha) { return ha.prefixo === ga; }); }), "QUADRO DE MARCAS DA COBERTURA", 150);
return { escala: "1:" + S.esc0 };
}
function r(K) {
var L = K.D, M = K.d, N = L.E.T, O = K.geo.area, P = K.res, Q = P.t3.info, R = M.pcs.filter(function (ea) { return /^(P|PO|FR|T|BS|MS|CB|CM)$/.test(ea.g); });
var S = d.plantaPecas(K, R, { tit: "PLANTA DE TESOURAS, TERÇAS E FRECHAL (BANZOS SUPERIORES, TERÇAS TL, FRECHAL FR E PILARES PL)", fw: 0.64 }), T = S.f3;
var U = d.desenharLista(L, K, R.slice().sort(function (ea, fa) { var ga = { P: 0, PO: 0, FR: 1, T: 2, CM: 2, BS: 3, MS: 3, CB: 3 }; return (ga[ea.g] || 0) - (ga[fa.g] || 0); }), T, l().camadaDe), V = n(P);
d.eixosEmPlanta(K, T, V.X, V.Y, S.caixa, 12);
d.rotular(K, U.filter(function (ea) { return /^(BS|MS|CB)$/.test(ea.pc.g); }), N.marcaDensa, { umaPorMarca: true, raio: 34 });
d.rotular(K, U.filter(function (ea) { return /^(T|FR|CM)$/.test(ea.pc.g); }), N.marcaDensa, { umaPorMarca: true, raio: 30 });
d.rotular(K, U.filter(function (ea) { return ea.pc.prefixo === "PL"; }), N.marcaDensa, { umaPorMarca: true, raio: 30 });
var W = O.x + O.w * 0.66, X = O.y + 18;
var Y = d.legenda(L, W, X, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "cumeeira CM, terças TL" }, { tipo: "ret", cam: "MAD-PECA", t: "pilar PL, frechal FR, banzo superior BS/MS (eixo da tesoura), caibro de meio CB" }, { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria (vermelho)" }], N.nota * 0.9);
var Z = [], _ = i(Q.pernas);
Z.push(["Barra (A)", p(P) + ", planos Z = const", j(Q.b, 2), String(i(Q.xs).length), i(Q.xs).map(function (ea) { return j(ea, 2); }).join("; ")]);
_.forEach(function (ea) { Z.push(["Perna " + (ea.j + 1) + " (" + ea.asa + ")", p(P) + ", planos X = const", j(ea.w, 2), String(i(ea.zs).length), i(ea.zs).map(function (fa) { return j(fa, 2); }).join("; ")]); });
var $ = M.pcs.filter(function (ea) { return ea.g === "MS"; }).map(function (ea) { return ea.marca || ea.id; }), aa = X + Y + 8;
var ba = e.tituloVista(L, W, aa, "QUADRO DE TESOURAS POR ASA", null) + 1;
var ca = L.tabela(W, aa + ba, [{ t: "ASA" }, { t: ["TIPO", "E PLANO"] }, { t: ["VÃO", "(m)"] }, { t: "Nº" }, { t: ["POSIÇÕES", "NO EIXO (m)"] }], Z, { fs: N.tabela * 0.85 });
var da = ["Meias-tesouras nas cabeceiras livres: " + ($.length ? $.filter(function (ea, fa, ga) { return ga.indexOf(ea) === fa; }).join(", ") : "nenhuma (pontas da barra encostadas nas pernas levam caibro de meio CB e tirante MI)") + ".", "A tesoura só existe onde há parede nos DOIS lados; nas bocas das pernas o assento fica a >= " + j(Q.assento, 2) + " m do canto côncavo (folga >= 20 mm entre pilares). Terças BIAPOIADAS entre tesouras, com emenda passante em cada tesoura (só força axial).", "Onde a perna é SOLTA (T) a boca não tem tirante nem meia-tesoura do lado do canto côncavo: o travamento é feito pelo X de diagonais no plano do banzo inferior (DX), dimensionado no cálculo."];
L.textos(W, aa + ba + ca.h + 6, da, N.nota * 0.9, { wmax: O.x + O.w - W - 3 });
return { escala: "1:" + S.esc0 };
}
function s(K) {
var L = K.D, M = K.d, N = K.geo.area, O = L.E.T, P = M.pcs.filter(function (Z) { return !/^(DX|DV|DP|LB)$/.test(Z.g); }), Q = (N.h - 10) / 2, R = N.w * 0.68, S = l().vistaPecas;
var T = S(K, P, "xz", N.x + 4, N.y + 2, R, Q, "ELEVAÇÃO FRONTAL (EIXO X) - PROJEÇÃO DE TODAS AS PEÇAS");
var U = S(K, P, "yz", N.x + 4, N.y + 2 + Q + 6, R, Q, "ELEVAÇÃO LATERAL (EIXO Z) - PROJEÇÃO DE TODAS AS PEÇAS");
d.rotular(K, T.itens.filter(function (Z) { return /^(E|RC|CM|T|FR)$/.test(Z.pc.g); }), O.marcaDensa, { umaPorMarca: true, raio: 30 });
var V = K.res.t3.info, W = N.x + R + 12, X = i(V.pernas);
var Y = ["Cumeeira da barra a " + j(V.hA, 2) + " m do piso" + X.map(function (Z) { return "; cumeeira da perna " + (Z.j + 1) + " a " + j(Z.hB, 2) + " m" + (Z.igual ? " (largura igual à da barra: mesma altura)" : " (mais estreita: cumeeira mais BAIXA)"); }).join("") + ". Pé-direito no respaldo: " + j(V.Hp, 2) + " m.", "Espigões e rincões aparecem em escorço nas duas elevações; as terças são projetadas sobre o plano.", "Cortes longitudinais por asa: folha E04. Tesouras e meias-tesouras tipo de cada asa: folha E05."];
L.textos(W, N.y + 8, Y, O.nota * 0.9, { wmax: N.x + N.w - W - 3 });
return { escala: "1:" + T.esc };
}
function t(K) {
var L = K.D, M = K.d, N = K.geo.area, O = L.E.T, P = K.res, Q = P.t3.info, R = i(Q.pernas), S = 1 + R.length, T = (N.h - 6 * S) / S, U = N.w * 0.72, V = l().vistaPecas, W = [], X = 0, Y = null;
var Z = M.pcs.filter(function (da) { return !/^(DX|DV|DP|LB)$/.test(da.g); });
function _(da, ea, fa, ga) { return da.filter(function (ha) { var ia = Math.min(ha.p0[ea], ha.p1[ea]), ja = Math.max(ha.p0[ea], ha.p1[ea]); return ja >= fa - 1e-6 && ia <= ga + 1e-6; }); }
var $ = Math.max(0.6, Q.dz * 0.5), aa = Q.b / 2;
var ba = V(K, _(Z, 1, aa - $, aa + $), "xz", N.x + 4, N.y + 2, U, T, "CORTE LONGITUDINAL DA BARRA (PLANO DA CUMEEIRA, Z = " + j(aa, 2) + " m) - PEÇAS NA FAIXA DE " + j(2 * $, 2) + " m"); d.rotular(K, ba.itens.filter(function (da) { return /^(E|RC|CM|T|FR|CB|MI)$/.test(da.pc.g); }), O.marcaDensa, { umaPorMarca: true, raio: 26 }); Y = ba.esc; X++;
W.push("Barra: faixa de " + j(2 * $, 2) + " m em torno da cumeeira (Z = " + j(aa, 2) + " m); os banzos das tesouras aparecem em corte transversal.");
R.forEach(function (da) {
var ea = V(K, _(Z, 0, da.xc - $, da.xc + $), "yz", N.x + 4, N.y + 2 + X * (T + 6), U, T, "CORTE LONGITUDINAL DA PERNA " + (da.j + 1) + " (PLANO DA CUMEEIRA, X = " + j(da.xc, 2) + " m) - PEÇAS NA FAIXA DE " + j(2 * $, 2) + " m");
d.rotular(K, ea.itens.filter(function (fa) { return /^(E|RC|CM|T|FR|MI|CB)$/.test(fa.pc.g); }), O.marcaDensa, { umaPorMarca: true, raio: 26 }); X++;
W.push("Perna " + (da.j + 1) + ": faixa em torno da cumeeira (X = " + j(da.xc, 2) + " m); o rincão sobe do canto côncavo ao vértice V (Z = " + j(da.V[1], 2) + " m, cota " + j(da.hB, 2) + " m).");
});
var ca = N.x + U + 12; L.textos(ca, N.y + 8, W.concat(["Cada corte é a projeção, no plano vertical da cumeeira, das peças cujo eixo cruza a faixa indicada (madeira engenharada, seções reais do cálculo)."]), O.nota * 0.9, { wmax: N.x + N.w - ca - 3 });
return { escala: "1:" + Y };
}
function u(K) {
var L = K.D, M = K.d, N = K.geo.area, O = L.E.T, P = K.res, Q = P.t3.info, R = i(Q.pernas), S = 1 + R.length, T = (N.h - 8 * S) / S, U = N.w * 0.36, V = l().vistaPecas, W = [], X = [];
var Y = M.pcs.filter(function (ca) { return /^(P|PO)$/.test(ca.g); }), Z = p(P), _ = P.t3.membros;
function $(ca) { var da = -1; _.forEach(function (ea) { if (ea.asa === ca && ea.tes != null && ea.tes > da) da = ea.tes; }); return da; }
var aa = [{ asa: "A", nome: "BARRA", plano: "yz", pos: Q.xs[0], tes: 0, eixo: 0, msel: function (ca) { return ca.agua === "E" && /^(MS|MI|MP|MG)$/.test(ca.g); }, mpos: [Q.a, Q.b / 2], mplano: "xz", mtxt: "MEIA-TESOURA DA CABECEIRA LESTE (EIXO Z = " + j(Q.b / 2, 2) + " m)" }];
R.forEach(function (ca) { aa.push({ asa: ca.asa, nome: "PERNA " + (ca.j + 1), plano: "xz", pos: ca.zs[ca.zs.length - 1], tes: $(ca.asa), eixo: 1, xl: ca.xl, xr: ca.xr, msel: function (da) { return da.agua === "N" && Math.abs(da.p0[0] - ca.xc) < 1e-6 && /^(MS|MI|MP|MG)$/.test(da.g); }, mpos: [ca.xc, ca.c], mplano: "yz", mtxt: "MEIA-TESOURA DA CABECEIRA DA PERNA " + (ca.j + 1) + " (EIXO X = " + j(ca.xc, 2) + " m)" }); });
aa.forEach(function (ca, da) {
var ea = N.y + 2 + da * (T + 8), fa = M.pcs.filter(function (na) { return na.asa === ca.asa && na.tes === ca.tes && /^(BS|BI|PD|DG)$/.test(na.g); });
var ga = Y.filter(function (na) { return ca.eixo === 0 ? Math.abs(na.p0[0] - ca.pos) < 1e-3 : (Math.abs(na.p0[1] - ca.pos) < 1e-3 && na.p0[0] >= ca.xl - 1e-3 && na.p0[0] <= ca.xr + 1e-3); });
if (fa.length) { var ha = V(K, fa.concat(ga), ca.plano, N.x + 4, ea, U, T, "TESOURA TIPO DA " + ca.nome + ", " + Z + " (EIXO " + (ca.eixo === 0 ? "X" : "Z") + " = " + j(ca.pos, 2) + " m) - ELEVAÇÃO"); d.rotular(K, ha.itens, O.marcaDensa, { umaPorMarca: true, raio: 26 }); X.push(ha.esc); }
var ia = M.pcs.filter(ca.msel);
if (ia.length) { var ja = Y.filter(function (na) { return Math.abs(na.p0[0] - ca.mpos[0]) < 1e-3 && Math.abs(na.p0[1] - ca.mpos[1]) < 1e-3; }), ka = V(K, ia.concat(ja), ca.mplano, N.x + 8 + U, ea, U, T, ca.mtxt + " - ELEVAÇÃO"); d.rotular(K, ka.itens, O.marcaDensa, { umaPorMarca: true, raio: 26 }); X.push(ka.esc); }
else { var la = M.pcs.filter(function (na) { return (na.g === "CB" || na.g === "MI") && (na.agua === "E" || na.agua === "W") && ca.asa === "A"; }); if (la.length) { var ma = V(K, la, "xz", N.x + 8 + U, ea, U, T, "CABECEIRA DA BARRA ENCOSTADA NA PERNA - CAIBRO DE MEIO CB E TIRANTE MI - ELEVAÇÃO"); d.rotular(K, ma.itens, O.marcaDensa, { umaPorMarca: true, raio: 26 }); X.push(ma.esc); } }
});
var ba = N.x + 2 * U + 16;
W.push("A diagonal " + (Q.tesouraTipo === "howe" ? "Howe é comprimida: a ponta é cortada em bisel com folga >= 10 mm das faces do banzo e do montante; a carga passa só pela chapa interna e pelos pinos." : "Pratt é tracionada; o montante é comprimido sob gravidade."));
W.push("Cada asa tem a SUA tesoura (vão e altura próprios): barra com vão " + j(Q.b, 2) + " m" + R.map(function (ca) { return ", perna " + (ca.j + 1) + " com vão " + j(ca.w, 2) + " m"; }).join("") + ". A tesoura da boca de cada perna assenta no pilar do canto côncavo e na parede, a >= " + j(Q.assento, 2) + " m do canto; não tem balanço do lado do canto côncavo (ali a água é a da barra).");
W.push("Meias-tesouras apoiam no pilar da parede e, no cume, na tesoura de extremidade; o banzo inferior (MI) é o tirante. Nas pontas da barra encostadas a uma perna, o caibro de meio CB e o tirante MI fazem esse papel.");
L.textos(ba, N.y + 8, W, O.nota * 0.9, { wmax: N.x + N.w - ba - 3 });
return { escala: X.length ? "1:" + X.filter(function (ca, da, ea) { return ea.indexOf(ca) === da; }).sort(function (ca, da) { return ca - da; }).join(" e 1:") : "INDICADA" };
}
var v = { espigaoCumeeira: "Espigão x cumeeira", espigaoCanto: "Sela do espigão (canto)", cintaCanto: "Cinta do canto", chapaUnicaCanto: "Chapa única sela + cinta", torcaoFrechal: "Torção do frechal (canto)", meiaTesoura: "Meia-tesoura x tesoura", pontaMI: "Ponta da MI x BI", tercaEspigao: "Terça x espigão (rosca 45°)", tercaEspigaoAxial: "Terça x espigão (estribo)", rincaoApice: "Rincão no vértice V", rincaoCanto: "Rincão no canto côncavo (sela)", espigaoInterno: "Espigão interno", caibroMeio: "Caibro de meio", tercaRincao: "Terça x rincão (rosca 45°)", emendaTerca: "Emenda passante da terça", torcaoResidualBanzo: "Torção residual do banzo", pontaFrechalCabe: "Pinos cabem na ponta do frechal" };
function w(K) {
var L = K.res, M = L.t3.info, N = (L.ligacoesT3 && L.ligacoesT3.ligacoes) || {}, O = L.secoes, P = K.d, Q = P.pcs, R = L.t3.membros;
function S($) { var aa = Infinity; (L.aparo ? L.aparo.folgas : []).forEach(function (ba) { if ($.test(ba.peca) && ba.folga_mm < aa) aa = ba.folga_mm; }); return isFinite(aa) ? "Folga mínima medida no modelo aparado: " + j(aa, 1) + " mm (>= 10 mm)." : "Folga de projeto: 10 mm (peça aparada na obra)."; }
var T = 8, U = N.espigaoCanto && N.espigaoCanto.momentoSela, V = O.CM ? { rot: "CM", S: O.CM } : { rot: "BS", S: O.BS }, W = R.filter(function ($) { return $.g === "RC"; }).length, X = R.filter(function ($) { return $.g === "E" && $.interior; }).length, Y = R.filter(function ($) { return $.g === "CB"; }).length;
function Z($, aa, ba, ca, da, ea) {
var fa = N[ba]; if (!fa || !fa.pinos || !fa.pinos.n) return null;
var ga = da.pn || (fa.banzo && fa.banzo.BI ? fa.banzo.BI.pinos : fa.pinos), ha = Math.max(fa.chapa ? fa.chapa.largura_mm : 0, fa.banzo && fa.banzo.BI && fa.banzo.BI.chapa ? fa.banzo.BI.chapa.largura_mm : 0, 30), ia = l().gPinos($ + " " + ca.rot, fa.pinos, ca.S), ja = l().gPinos($ + " " + da.rot, ga, da.S);
var ka = [{ t: $ + " - " + aa + ": " + (fa.descricao || "") }, "1 - chapa interna de aço t = " + T + " mm, " + ha + " mm de largura, em fenda nas duas peças; 2 - " + fa.pinos.n + " pinos inox A4 Ø" + Math.round(fa.pinos.d * 1000) + " em " + ca.rot + " e " + ga.n + " pinos Ø" + Math.round(ga.d * 1000) + " em " + da.rot + " (esquema em linha; posição e ângulo do encontro: folhas E01 e E05); 3 - FOLGA CONSTRUTIVA de 10 mm entre as peças (cotada): nada encosta, a carga passa só por chapa + pinos; furo da chapa Ø(d + 1).",
"Espaçamentos real | mínimo (mm) - " + ca.rot + ": " + d.esp2(ia) + (ga !== fa.pinos ? "; " + da.rot + ": " + d.esp2(ja) : "; a peça hospedeira " + da.rot + " leva o MESMO NÚMERO de pinos (grupo espelhado): o arranjo (a2, a4) se ajusta à seção da hospedeira respeitando os mínimos — a confirmar pelo RT/fabricante") + ". Mínimo: " + d.FONTE_MIN + "; conferir o ETA do fabricante.", d.etaLinha(fa.pinos, $ + "-pinos", "Pinos em " + ca.rot + " (Johansen):")];
if (ga !== fa.pinos) ka.push(d.etaLinha(ga, $ + "-pinos-b", "Pinos em " + da.rot + (fa.banzo && fa.banzo.BI ? " (força ⊥ às fibras)" : "") + " (Johansen):"));
var la = fa.banzo && fa.banzo.BI && fa.banzo.BI.chapa && fa.banzo.BI.chapa.eta > (fa.chapa ? fa.chapa.eta : 0) ? fa.banzo.BI.chapa : fa.chapa; if (la) ka.push(d.etaLinha(la, $ + "-chapa", "Chapa (NBR 8800: bruta, líquida fu/1,35 e esmagamento):"));
(ea || []).forEach(function (ma) { ka.push(ma); });
return { cod: $, titulo: aa, A: { pn: fa.pinos, S: ca.S, rot: ca.rot }, B: { pn: ga, S: da.S, rot: da.rot }, gap: 10, chW: ha, tch: T, notas: ka };
}
var _ = [
Z("N1", "SELA DO ESPIGÃO NO CANTO CONVEXO", "espigaoCanto", { rot: "EP", S: O.E }, { rot: "FR", S: O.FR }, [{ t: (U ? "Momento da sela M = N·δ = " + j(U.M_d_kNm, 2) + " kN·m (δ = h_FR/2 = " + j(U.delta_m * 100, 0) + " cm); " : "") + "arrancamento " + j(N.espigaoCanto ? N.espigaoCanto.arrancamento_kN : 0, 2) + " kN (inclui a faixa de aresta, cpe local -1,2, a confirmar pelo RT). " + S(/^FR\d+\/(ini|fim)/) }]),
Z("N2", "CINTA DO CANTO (FRECHAL X FRECHAL)", "cintaCanto", { rot: "FR", S: O.FR }, { rot: "FR", S: O.FR }, [{ t: "Força de EXTREMIDADE do frechal no canto: " + j(N.cintaCanto ? N.cintaCanto.N_fim_kN : 0, 1) + " kN. Os dois frechais param a >= 10 mm do espigão. " + S(/^FR\d+\/(ini|fim)/) }]),
Z("N3", "ESPIGÃO NA CUMEEIRA", "espigaoCumeeira", { rot: "EP", S: O.E }, V, [{ t: "Ponta do espigão aparada a >= 10 mm das faces de cumeeira, banzos, meia-tesoura e dos outros espigões; envolvente dos modelos (a) e (b). " + S(/^E\d+$/) }]),
Z("N4", "MEIA-TESOURA X TESOURA DE EXTREMIDADE", "meiaTesoura", { rot: "MS", S: O.MS }, { rot: "BS", S: O.BS }, [{ t: "Ponta do banzo superior da meia-tesoura a >= 10 mm das faces dos banzos da tesoura. Folga de projeto: 10 mm." }]),
Z("N5", "PONTA DA MI NO BI (NÓ CENTRAL)", "pontaMI", { rot: "MI", S: O.MI }, { rot: "BI", S: O.BI }, [{ t: "Ligação própria: N da MI = " + j(N.pontaMI ? N.pontaMI.F_d : 0, 1) + " kN + montante do mesmo nó = " + j(N.pontaMI ? N.pontaMI.montante_kN : 0, 1) + " kN; resultante ⊥ às fibras do BI = " + j(N.pontaMI ? N.pontaMI.resultante_perp_kN : 0, 1) + " kN. Folga de projeto: 10 mm." }]),
Z("N6", "TERÇA NO ESPIGÃO OU NO RINCÃO (ESTRIBO)", "tercaEspigaoAxial", { rot: "TL", S: O.T }, { rot: "EP", S: O.E }, [{ t: "Terça em bisel COMPOSTO (45° em planta) a >= 10 mm do espigão ou do rincão, em estribo de aço; rosca total a 45°: " + (N.tercaEspigao ? N.tercaEspigao.porApoio + " parafusos WT-T por apoio (eta " + j(N.tercaEspigao.eta, 3) + ")" : "") + ". " + S(/^T[A-Z]*\d+_\d+\/(ini|fim)/) }]),
Z("N7", "RINCÃO NO VÉRTICE V (CUMEEIRA DA PERNA E ESPIGÃO INTERNO)", "rincaoApice", { rot: "RC", S: O.RC || O.E }, { rot: "CM", S: O.CM || O.BS }, [{ t: "Ponta do rincão aparada a >= 10 mm das faces da cumeeira da perna e do espigão interno; chapa interna em fenda + pinos (" + W + " rincão(ões) na planta, um por canto côncavo). " + S(/^RC\d+$/) }]),
Z("N8", "RINCÃO NO CANTO CÔNCAVO (SELA DE AÇO E CALHA)", "rincaoCanto", { rot: "RC", S: O.RC || O.E }, { rot: "FR", S: O.FR }, [{ t: "Sela de aço sobre o cruzamento dos frechais do canto côncavo; compressão do anel " + j(L.rincao && L.rincao.cintaC ? L.rincao.cintaC.N : 0, 1) + " kN passa pela chapa (os frechais param a >= 10 mm do rincão). A CALHA metálica do rincão lança no beiral para a calha do perímetro. A chapa do canto côncavo NÃO foi verificada à instabilidade: pendência ao RT." }]),
X ? Z("N9", "ESPIGÃO INTERNO (VÉRTICE V X TOPO DA CUMEEIRA)", "espigaoInterno", { rot: "EP", S: O.E }, { rot: "CM", S: O.CM || O.BS }, [{ t: "Espigão interno (canto virtual do retângulo da barra): " + X + " na planta; nas duas pontas chapa interna em fenda + pinos; pontas a >= 10 mm das faces vizinhas." }]) : null,
Y ? Z("N10", "CAIBRO DE MEIO (CABECEIRA DA BARRA ENCOSTADA NA PERNA)", "caibroMeio", { rot: "CB", S: O.CB }, { rot: "CM", S: O.CM || O.BS }, [{ t: "Pé sobre o pilar de meio de parede (sela) e topo na cumeeira da barra; o tirante MI leva o empuxo horizontal do pé até a primeira tesoura da barra (" + Y + " caibro(s) de meio na planta)." }]) : null
].filter(function ($) { return !!$; });
return _;
}
function x(K) { return l().posGrupo(K); }
function y(K) {
return function (L, M) {
var N = K.A, O = K.B, P = x(N.pn), Q = x(O.pn), R = K.gap, S = Math.round(N.S.h * 1000), T = Math.round(O.S.h * 1000), U = Math.max(S, T), V = K.chW, W = 36;
(L.cels.pinosDes = L.cels.pinosDes || []).push({ cod: K.cod, grupo: N.rot, n: P.xr.length * P.zc.length, d: P.d }, { cod: K.cod, grupo: O.rot, n: Q.xr.length * Q.zc.length, d: Q.d });
var X = d.vista(L, M, { x0: -P.L - W, x1: R + Q.L + W, z0: -U / 2, z1: U / 2 }, [14, 14, 14, 24], [5, 10, 20, 25, 50]), Y = function (_) { return -P.L + _; }, Z = function (_) { return R + Q.L - _; };
X.fundo(-P.L - W, -S / 2, P.L + W, S); X.mad(-P.L - W, -S / 2, P.L + W, S, { horiz: true }); X.vis(-P.L - W, -S / 2, P.L + W, S, "MAD-PECA");
X.fundo(R, -T / 2, Q.L + W, T); X.mad(R, -T / 2, Q.L + W, T, { horiz: true }); X.vis(R, -T / 2, Q.L + W, T, "MAD-PECA");
X.oc(-P.L, -V / 2, P.L, V); X.oc(R, -V / 2, Q.L, V); X.aco(0, -V / 2, R, V);
P.xr.forEach(function (_) { P.zc.forEach(function ($) { X.pino(Y(_), $, P.d, true); }); }); Q.xr.forEach(function (_) { Q.zc.forEach(function ($) { X.pino(Z(_), $, Q.d, true); }); });
X.cadH([-P.L].concat(P.xr.map(Y)).concat([0]), -U / 2, -6, [String(P.a3)].concat(P.xr.slice(1).map(function () { return String(P.a1); })).concat([String(P.L - P.xr[P.xr.length - 1])]), { semExt: true });
X.cadH([R].concat(Q.xr.map(Z).reverse()).concat([R + Q.L]), -U / 2, -6, [String(Q.L - Q.xr[Q.xr.length - 1])].concat(Q.xr.slice(1).map(function () { return String(Q.a1); })).concat([String(Q.a3)]), { semExt: true });
X.ch(0, R, U / 2, 9, String(R), { semExt: false });
X.tx(-4, U / 2 + 5, N.rot + " (" + P.xr.length * P.zc.length + " pinos Ø" + P.d + ")", null, { al: "D" }); X.tx(R + 4, U / 2 + 5, O.rot + " (" + Q.xr.length * Q.zc.length + " pinos Ø" + Q.d + ")", null, { al: "E" });
X.bal(R / 2, -V / 2, 0, 13, 1); X.bal(Y(P.xr[0]), P.zc[0], -12, -14, 2);
return X;
};
}
function z(K) { return l().corteNo(K); }
function A(K) { return l().chapaNo(K); }
function B(K, L, M, N, O, P) {
var Q = K.D, R = Q.E.T, S = e.tituloVista(Q, L + 1, M + 1, P.cod + " - " + P.titulo, null), T = M + S, U = O - S - 2, V = Math.round(U * 0.32), W = Math.round(U * 0.22), X = 10, Y = [], Z = { cod: P.cod, vistas: [] };
[["ELEVAÇÃO DO NÓ (corte na fenda; folga " + P.gap + " mm cotada)", y(P), { x: L + 1, y: T, w: N - 2, h: V }], ["CORTE (peça " + P.A.rot + ")", z(P), { x: L + 1, y: T + V + 2, w: N / 2 - 2, h: W }], ["CHAPA DE AÇO (peça isolada)", A(P), { x: L + N / 2 + 1, y: T + V + 2, w: N / 2 - 2, h: W }]].forEach(function (aa) {
var ba = aa[2], ca = aa[1](K, { x: ba.x, y: ba.y + X, w: ba.w, h: ba.h - X });
Q.texto(ba.x + 0.5, ba.y + 3.4, aa[0] + " - ESC 1:" + ca.esc, R.nota, { peso: 0.12, attr: ' data-vista="1"' }); Z.vistas.push({ t: aa[0], esc: ca.esc }); if (Y.indexOf(ca.esc) < 0) Y.push(ca.esc);
});
var _ = T + V + W + 5, $ = Q.textos(L + 1, _, P.notas, R.nota * 0.92, { wmax: N - 3 });
if (_ + $ > M + O + 0.5) K.avisos.push("Folha " + K.rotulo + ": a nota de " + P.cod + " passa do painel (" + Math.round(_ + $ - M) + " > " + Math.round(O) + " mm).");
K.cels.push(Z); return Y;
}
function C(K, L, M) { return K.filter(function (N) { var O = N.p0, P = N.p1, Q = P[0] - O[0], R = P[1] - O[1], S = P[2] - O[2], T = Q * Q + R * R + S * S, U = Math.max(0, Math.min(1, ((L[0] - O[0]) * Q + (L[1] - O[1]) * R + (L[2] - O[2]) * S) / (T || 1))), V = [O[0] + Q * U, O[1] + R * U, O[2] + S * U]; return Math.hypot(V[0] - L[0], V[1] - L[1], V[2] - L[2]) < M; }); }
function D(K, L, M) {
var N = K.D, O = K.d, P = K.geo.area, Q = N.E.T, R = K.res, S = R.t3.info, T = O.pcs, U = R.t3.membros, V = [], W = l().vistaPecas;
var X = 128, Y = Math.round(P.h * 0.27), Z = /^(DX|DV|DP|LB|BS|BI|PD|DG)$/, _ = /^(DX|DV|DP|LB|MI|MP|MG|PD|DG)$/;
var $ = U.filter(function (ua) { return ua.g === "CM"; })[0], aa = U.filter(function (ua) { return ua.g === "RC"; })[0], ba = i(S.pernas)[0];
var ca = [[0, 0, S.Hp], $ ? ($.eixo0 || $.p0) : [S.b / 2, S.b / 2, S.hA], ba ? ba.V : [S.b / 2, S.b / 2, S.hA], aa && aa.canto ? [aa.canto[0], aa.canto[1], S.Hp] : [0, S.b, S.Hp]];
var da = ["A - ESPIGÃO NO CANTO CONVEXO (PLANTA)", "B - ESPIGÃO NA CUMEEIRA (PLANTA)", "C - RINCÃO NO VÉRTICE V (PLANTA)", "D - RINCÃO NO CANTO CÔNCAVO (PLANTA)"], ea = [Z, _, _, Z], fa = [1.1, 1.0, 1.0, 1.1];
if (M === 0) {
for (var ga = 0; ga < 4; ga++) {
var ha = C(T, ca[ga], fa[ga]).filter(function (ua) { return !ea[ga].test(ua.g); });
if (!ha.length) { K.avisos.push("Folha " + K.rotulo + ": nenhuma peça perto do ponto " + da[ga]); continue; }
var ia = P.x + 2 + ga * (X + 3), ja = W(K, ha, "xy", ia, P.y + 2, X, Y, da[ga]); d.rotular(K, ja.itens, Q.marcaDensa, { umaPorMarca: true, raio: 20 });
var ka = ja.f3(ca[ga]); N.circ(ka[0], ka[1], 4, "MAD-FINA"); N.linha(ka[0] + 3, ka[1] - 3, ka[0] + 14, ka[1] - 16, "MAD-FINA"); V.push(ja.esc);
}
}
var la = (R.ligacoesT3 && R.ligacoesT3.ligacoes) || {}, ma = R.aparo && R.aparo.resumo ? R.aparo.resumo : { n: 0, minimo_mm: 0 };
if (M === 0) {
var na = P.x + 2 + 4 * (X + 3) + 3, oa = P.x + P.w - na - 2, pa = [];
["espigaoCumeeira", "espigaoCanto", "cintaCanto", "meiaTesoura", "pontaMI", "tercaEspigao", "rincaoApice", "rincaoCanto"].forEach(function (ua) { var va = la[ua]; if (!va) return; pa.push([v[ua], va.pinos && va.pinos.n ? va.pinos.n + " pinos Ø" + Math.round((va.pinos.d || 0) * 1000) : (va.porApoio ? va.porApoio + " parafusos WT-T" : "-"), j(va.eta, 3), va.ok === false ? "NÃO ATENDE" : "ok"]); });
if (oa > 60) { N.tabela(na, P.y + 2, [{ t: "LIGAÇÃO" }, { t: "FIXADORES" }, { t: "η" }, { t: "SITUAÇÃO" }], pa, { fs: Q.tabela * 0.8 }); N.textos(na, P.y + 2 + 6 * (pa.length + 2), ["FOLGA CONSTRUTIVA >= 10 mm: " + ma.n + " pontas aparadas; mínima medida " + j(ma.minimo_mm, 1) + " mm. A carga passa SÓ pelas chapas de aço internas (t = 8 mm), selas/estribos e pinos inox. Quadro completo de ligações: folha E07."], Q.nota * 0.85, { wmax: oa - 2 }); }
}
var qa = M === 0 ? P.y + Y + 6 : P.y + 2, ra = (P.w - 4 - 2 * 3) / 3, sa = M === 0 ? (P.h - Y - 6 - 2 - 6) / 3 : (P.h - 4 - 2 - 6) / 3;
L.forEach(function (ua, va) { V = V.concat(B(K, P.x + 2 + (va % 3) * (ra + 3), qa + Math.floor(va / 3) * (sa + 3), ra, sa, ua)); });
var ta = []; V.sort(function (ua, va) { return ua - va; }).forEach(function (ua) { if (ta.indexOf(ua) < 0) ta.push(ua); });
return { escala: ta.length ? ta.map(function (ua) { return "1:" + ua; }).join(" e ") : "INDICADA" };
}
function E(K) { var L = w(K); K.d.nos = L; return D(K, L.slice(0, 9), 0); }
function F(K) { return D(K, (K.d.nos || w(K)).slice(9), 1); }
function G(K) {
var L = K.D, M = K.geo.area, N = L.E.T, O = K.res, P = (O.ligacoesT3 && O.ligacoesT3.ligacoes) || {}, Q = [];
Object.keys(v).forEach(function (ba) {
var ca = P[ba]; if (!ca) return;
var da = ca.pinos && ca.pinos.n ? ca.pinos.n + " pinos Ø" + Math.round((ca.pinos.d || 0) * 1000) + (ca.banzo && ca.banzo.BI ? " + " + ca.banzo.BI.pinos.n + " no BI" : "") + (ca.chapa && ca.chapa.t_mm ? "; chapa t = " + ca.chapa.t_mm + " mm" : "") : (ca.porApoio ? ca.porApoio + " parafusos WT-T 8,2 × 300 por apoio" : (ca.chapa && ca.chapa.t_mm ? "chapa t = " + ca.chapa.t_mm + " mm" : "-"));
Q.push([v[ba], da, isFinite(ca.eta) ? j(ca.eta, 3) : "-", ca.ok === false ? "NÃO ATENDE" : "ok"]);
});
var R = e.tituloVista(L, M.x + 4, M.y + 2, "QUADRO DE LIGAÇÕES - FIXADORES, η E SITUAÇÃO (CÁLCULO DETALHADO DOS NÓS)", "SEM ESCALA") + 2;
var S = L.tabela(M.x + 4, M.y + 2 + R, [{ t: "LIGAÇÃO" }, { t: "FIXADORES" }, { t: "η" }, { t: "SITUAÇÃO" }], Q, { fs: N.tabela * 0.9, hl: 4.6 });
var T = M.x + M.w * 0.58, U = O.aparo && O.aparo.resumo ? O.aparo.resumo : { n: 0, minimo_mm: 0 }, V = M.y + 2;
var W = M.x + M.w - T - 3, X = [], Y = i(O.naoVerificado), Z = i(O.pendenciasRT);
var _ = e.tituloVista(L, T, V, "FOLGAS CONSTRUTIVAS (APARO)", "SEM ESCALA") + 2;
V += _ + L.textos(T, V + _, ["Folga construtiva >= 10 mm em " + U.n + " pontas aparadas (espigão x cumeeira, frechal nos 2 lados de cada canto, terças em bisel, " + (O.t3.info.tesouraTipo === "howe" ? "diagonais Howe, " : "") + "rincão): mínima medida " + j(U.minimo_mm, 1) + " mm. Auditor de encontros: " + (O.auditoria && O.auditoria.ok ? "sem achado" : i(O.auditoria && O.auditoria.achados).length + " achado(s) (peças em vermelho)") + "."], N.nota * 0.9, { wmax: W }) + 4;
var $ = e.tituloVista(L, T, V, "NÃO VERIFICADO - ESTRUTURA PRELIMINAR ATÉ O RT CONFERIR", null) + 2;
V += $ + L.textos(T, V + $, Y.length ? Y : ["Nada declarado como não verificado."], N.nota * 0.9, { wmax: W, cor: h }) + 4;
var aa = e.tituloVista(L, T, V, "PENDÊNCIAS AO RT - CANTOS CÔNCAVOS (VENTO)", null) + 2;
V += aa + L.textos(T, V + aa, Z.length ? Z.map(function (ba) { return ba.texto || String(ba); }) : ["Sem canto côncavo com pendência."], N.nota * 0.9, { wmax: W }) + 4;
L.textos(T, V, ["Pinos inox A4, chapas t = 8 mm (NBR 8800: seção bruta, líquida fu/1,35 e esmagamento) e parafusos de rosca total (SFS WT-T 8,2 × 300, ETA-12/0063) dimensionados com os esforços do próprio modelo 3D. Mínimos: " + d.FONTE_MIN + "; conferir o ETA do fabricante.", g().EXIGENCIA], N.nota * 0.85, { wmax: W });
if (M.y + 2 + R + S.h > M.y + M.h) K.avisos.push("Folha " + K.rotulo + ": o quadro de ligações passa do pé da folha.");
return { escala: "SEM ESCALA" };
}
function H(K) { return d.folhaE10(K); }
function I(K, L) {
L = L || {}; var M = [];
if (!c || !d || !e) return { ok: false, folhas: [], avisos: ["js/madengpranchas.js não carregou."] };
if (!f() || !g()) return { ok: false, folhas: [], avisos: ["js/madt3lpranchas.js / js/madt3lsaidas.js não carregaram (desenhistas do nó)."] };
var N = d.PR(); if (!N || !N.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
if (!K || K.tipologia !== "T3TU" || !K.t3 || !i(K.t3.membros).length || !K.fonte || !i(K.fonte.pecas).length || !K.ligacoes || !K.secoes || !K.ligacoesT3 || !K.ligacoesT3.ligacoes) return { ok: false, folhas: [], avisos: ["Resultado do cálculo da T3TU sem membros/ligações detalhadas: não há pranchas."] };
var O = b("MadEngSaidas", "./madengsaidas.js"), P = L.preliminar != null ? !!L.preliminar : !!(O && O.preliminar(K).preliminar);
var Q = e.estilo(L.padrao);
Object.keys(d.PADRAO_ENG.base).forEach(function (oa) { var pa = Q.camadas[d.PADRAO_ENG.base[oa]]; Q.camadas[oa] = { mm: pa.mm, dash: pa.dash, cor: pa.cor }; });
var R = N.FORMATOS[L.formato] ? L.formato : "A1", S = N.geometria(R, "paisagem", "RA"), T = d.txt(L.codigo).trim() || "EST-MAD-T3TU", U = (d.txt(L.revisao).trim() || "R00").toUpperCase(), V = d.txt(L.data).trim() || d.hoje();
var W = d.txt(L.classe) || d.classeDe((i(K.fonte.pecas).filter(function (oa) { return /MLC/.test(oa.material || ""); })[0] || {}).material || "MLC GL24h");
var X = { res: K, E: Q, geo: S, op: L, rev: U, avisos: M, classe: W, pc: [], cels: [] }; X.d = f().contexto(K); X.pend = X.d.pend;
var Y = {}; i(K.fonte.pecas).forEach(function (oa) { if (/MLC/.test(oa.material || "") && oa.volume_m3) Y[oa.marca] = (Y[oa.marca] || 0) + oa.volume_m3; });
var Z = {}, _ = 0, $ = 0; i(X.d.pcs).forEach(function (oa) { oa.volSolido = oa.vol; Z[oa.g] = (Z[oa.g] || 0) + oa.vol; _ += oa.vol; });
i(X.d.pcs).forEach(function (oa) { if (Y[oa.g] > 0 && Z[oa.g] > 0) oa.vol = oa.vol * Y[oa.g] / Z[oa.g]; $ += oa.vol; });
var aa = {}; i(X.d.pcs).forEach(function (oa) { aa[oa.id] = oa; });
i(X.d.marcas && X.d.marcas.tab).forEach(function (oa) { var pa = 0; i(oa.ids).forEach(function (qa) { if (aa[qa]) pa += aa[qa].vol; }); oa.volTot = pa; oa.volUnit = oa.qtd ? pa / oa.qtd : 0; });
if (!i(X.d.pcs).length) return { ok: false, folhas: [], avisos: ["Nenhuma peça desenhável nos membros do resultado: não há pranchas."] };
var ba = w(Object.assign({}, X, { d: X.d })).length;
var ca = [["E01", "cobertura", q, null, "PLANTA DE COBERTURA - ESPIGÕES, RINCÕES, CUMEEIRAS, TERÇAS, TESOURAS (EIXOS E COTAS)"], ["E02", "planta-tesouras", r, null, "PLANTA DE TESOURAS, TERÇAS E FRECHAL"], ["E03", "elevacoes", s, null, "ELEVAÇÕES FRONTAL E LATERAL"], ["E04", "cortes", t, null, "CORTES LONGITUDINAIS POR ASA"], ["E05", "tesouras", u, null, "TESOURAS TIPO E MEIAS-TESOURAS POR ASA"], ["E06", "nos", E, null, "DETALHES DOS NÓS - ESPIGÃO, RINCÃO, CANTO CÔNCAVO, MEIA-TESOURA, TERÇA, CINTA"]];
if (ba > 9) ca.push(["E06b", "nos-2", F, null, "DETALHES DOS NÓS (CONTINUAÇÃO) - ESPIGÃO INTERNO E CAIBRO DE MEIO"]);
ca.push(["E07", "ligacoes", G, null, "QUADRO DE LIGAÇÕES, FOLGAS, NÃO VERIFICADO E PENDÊNCIAS AO RT"], ["E10", "pecas", H, null, "LISTA DE PEÇAS POR POSIÇÃO"]);
var da = b("MadEncaixePranchas", "./madencaixepranchas.js"); if (da && L.fichasCorte !== false) { try { ca = ca.concat(da.defs(K, ca.length + 1)); } catch (oa) { M.push("Fichas de corte: " + oa.message); } }
var ea = [];
ca.forEach(function (oa, pa) {
var qa = new e.Desenho(Q, L.depurar ? [] : null), ra = {}, sa = {}; Object.keys(X).forEach(function (ta) { ra[ta] = X[ta]; }); ra.D = qa; ra.rotulo = (pa + 1 < 10 ? "0" : "") + (pa + 1);
try { sa = oa[2](ra) || {}; } catch (ta) { M.push("Folha " + oa[0] + ": " + (ta && ta.message ? ta.message : String(ta)) + (ta && ta.stack ? " @ " + String(ta.stack).split("\n")[1] : "")); qa.texto(S.area.x + 10, S.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", Q.T.titulo, { cor: h }); }
ea.push({ def: oa, D: qa, escala: sa.escala || "INDICADA", rotulo: ra.rotulo, titulo: oa[4] });
});
var fa = L.empresa, ga = fa && typeof fa === "object" ? fa : null, ha = U.replace(/^R/i, "") || "00", ia = K.t3.info;
var ja = N.normalizar({ id: "madt3tupranchas", nome: "Estrutura de madeira engenharada (T3TU, 4 águas em " + ia.planta + " com rincão por canto côncavo) - projeto executivo", formato: R, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: ga ? "" : d.txt(fa), responsavel: d.txt(L.responsavel), registro: d.txt(L.registro), titulo: d.txt(L.tituloProfissional), obra: d.txt((P ? "PRELIMINAR — NÃO ATENDE — " : "") + (L.obra || "")), proprietario: d.txt(L.proprietario),
contratante: d.txt(L.contratante), local: d.txt(L.local), codigo: T, data: V, revisoes: [[ha, d.txt(L.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", V]] },
folhas: ea.map(function (oa, pa) { return { id: oa.def[1], n: pa + 1, conteudo: oa.titulo, escala: oa.escala, numero: T + " " + U }; }) });
var ka = [{ t: "Telhado de 4 águas em " + ia.planta + " (T3TU). Cotas e seções de madeira em centímetros; ferragem e chapa em milímetros; níveis em metros. Não medir no desenho." }, { t: "Marca da peça: {marca} - MLC " + W + " - {b}x{h} x {L} (cm), igual em todas as folhas, na tabela e no IFC." }, { t: "Pontas aparadas com folga >= 10 mm: a carga passa só por chapa de aço interna (t = 8 mm), sela/estribo e pinos inox. Tratamento NBR 16143 conforme a tabela E10." }, { t: "Vento em 4 águas em " + ia.planta + ": premissa da Tabela 5 da NBR 6123 (duas águas) por asa, a confirmar pelo RT; sobrepressão local na reentrância de cada canto côncavo e sombreamento entre as asas: PENDENTES (folha E07)." }, { t: g().EXIGENCIA }, { t: "NÃO VERIFICADO (folha E07): chapa do canto côncavo e, no T, ligações do travamento da boca — estrutura PRELIMINAR até o RT conferir." }, { t: "VERMELHO = o que a auditoria apontou." }];
ka.push({ t: "Volume do quadro de peças = volume nominal (seção x comprimento entre eixos) = volume do orçamento: " + e.br($, 3) + " m3. O sólido 3D cortado (aparo das pontas, encaixes, rebaixo do frechal) soma " + e.br(_, 3) + " m3; a diferença de " + e.br($ - _, 3) + " m3 é madeira de compra, não perda de serviço." });
var la = [{ titulo: "NOTAS GERAIS", itens: ka }];
var ma = {}; Object.keys(d.MP.PADRAO_MAD.camadas).forEach(function (oa) { ma[oa] = d.MP.PADRAO_MAD.camadas[oa]; }); Object.keys(d.PADRAO_ENG.layers).forEach(function (oa) { ma[oa] = d.PADRAO_ENG.layers[oa]; });
var na = ea.map(function (oa, pa) {
var qa = oa.D, ra = ja.folhas[pa], sa = S.papel.w, ta = S.papel.h, ua = S.moldura, va = new e.Desenho(Q, L.depurar ? [] : null);
va.ret(ua.x, ua.y, ua.w, ua.h, "MAD-MOLDURA");
try { e.colunaNotas(va, S, la); } catch (Aa) { M.push("Notas: " + Aa.message); }
var wa = oa.rotulo + "/" + (ea.length < 10 ? "0" : "") + ea.length; e.carimbo(va, ja, ra, S, ga, L.logo || null, wa);
var xa = T + "-E" + oa.rotulo;
var ya = '<svg xmlns="http://www.w3.org/2000/svg" width="' + e.n(sa) + 'mm" height="' + e.n(ta) + 'mm" viewBox="0 0 ' + e.n(sa) + " " + e.n(ta) + '" font-family="' + e.FONTE + '" data-folha="' + oa.def[1] + '" data-numero="' + e.esc(xa) + '">' +
"<title>" + e.esc(xa + " - " + oa.titulo + " - " + U) + "</title>" + '<rect x="0" y="0" width="' + e.n(sa) + '" height="' + e.n(ta) + '" fill="#fff"/>' + '<g data-corpo="1">' + qa.svg() + "</g>" + va.svg() + '<text x="' + e.n(sa / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + e.esc(((P ? "PRELIMINAR — NÃO ATENDE — " : "") + g().FAIXA)) + "</text></svg>";
var za = { id: oa.def[1], rotulo: oa.rotulo, numero: xa, titulo: oa.titulo, formato: R, escala: oa.escala, svg: ya, rotuloCarimbo: wa };
if (L.depurar) za.caixasTexto = (qa.caixas || []).concat(va.caixas || []);
za.dxf = { familia: "madeira", pr: ja, folha: ra, geo: S, empresa: ga, rotulo: wa, logo: !!L.logo, padrao: L.padrao || null, camadas: ma, tituloH: Q.T.titulo, codigo: T };
return za;
});
na.forEach(function (oa) { if (/NaN|undefined/.test(oa.svg)) M.push("Folha " + oa.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: na, avisos: M, celulas: X.cels, tabela: X.d.marcas.tab, marcas: X.d.marcas.porId, desenhaveis: X.d.pcs };
}
var J = { gerar: I, nosDe: w, eixosXY: n, NOME_LIG: v };
a.MadEngT3TU = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : this);
