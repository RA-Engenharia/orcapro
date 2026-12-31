/*RA:e017120fe054ca3074af03df5742f4b8:da8b1f29532288024fe89c695595506a*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) { } } return null; }
var c = b("MadEngPranchas", "./madengpranchas.js"), d = c && c._p, e = d && d.I, f = function () { return b("MadT4Saidas", "./madt4saidas.js"); }, g = function () { var x = b("MadEngT3", "./madt3pranchas.js"); return x && x._i; };
var h = "#c00000";
var i = { P: "PL", PC: "PC", FR: "FR", E: "EP", T: "TL", CB: "CB", DX: "DX", DP: "CP" };
function j(x) { return Array.isArray(x) ? x : []; }
function k(x, y) { return e.br(x, y); }
function l(x) { return /^(E|CB|PC)$/.test(x.g) ? "MAD-PRINCIPAL" : "MAD-PECA"; }
function m(x) {
var y = f().pecasMembros(x), z = d.desenhaveis(y), A = {}, B = { res: x, pecasM: y };
y.forEach(function (C) { A[C.id] = C; });
z.forEach(function (C) { var D = A[C.id]; C.g = D.g; C.agua = D.agua; C.prefixo = i[D.g]; });
B.pcs = z; B.marcas = d.marcar(z);
B.grupo = function () { var C = Array.prototype.slice.call(arguments); return z.filter(function (D) { return C.indexOf(D.g) >= 0; }); };
B.pilares = B.grupo("P"); B.fonteTodos = j(x.fonte && x.fonte.pecas);
B.pend = {}; j(x.auditoria && x.auditoria.achados).forEach(function (C) { if (C.peca) B.pend[C.peca] = C.mensagem; });
z.forEach(function (C) { if (!C.marca) C.marca = B.marcas.porId[C.id]; });
return B;
}
function n(x, y, z, A) {
var B = Math.cos(y), C = Math.sin(y);
function D(F) { var G = F[0] - z, H = F[1] - A; return [z + G * B - H * C, A + G * C + H * B, F[2]]; }
function E(F) { return [F[0] * B - F[1] * C, F[0] * C + F[1] * B, F[2]]; }
return x.map(function (F) { var G = {}; Object.keys(F).forEach(function (H) { G[H] = F[H]; }); G.p0 = D(F.p0); G.p1 = D(F.p1); ["u", "v", "w", "dl"].forEach(function (H) { if (F[H]) G[H] = E(F[H]); }); return G; });
}
function o(x) {
var y = x.D, z = x.d, A = y.E.T, B = x.geo.area, C = x.res, D = C.t4.info;
var E = z.pcs.filter(function (Q) { return !/^(DX|DP)$/.test(Q.g); });
var F = d.plantaPecas(x, E, { tit: "PLANTA DE COBERTURA - ESPIGÕES, TERÇAS EM ANEL, FRECHAL" + (D.caibro ? ", CAIBROS" : ""), fw: 0.64 }), G = F.f3;
var H = { P: 0, PC: 0, FR: 1, T: 2, CB: 3, E: 4 };
var I = d.desenharLista(y, x, E.slice().sort(function (Q, R) { return (H[Q.g] || 0) - (H[R.g] || 0); }), G, l);
d.rotular(x, I.filter(function (Q) { return /^(E|CB|PC|FR)$/.test(Q.pc.g); }), A.marca, { umaPorMarca: true, raio: 30 });
d.rotular(x, I.filter(function (Q) { return Q.pc.g === "T"; }), A.marcaDensa, { umaPorMarca: true, raio: 34 });
d.rotular(x, I.filter(function (Q) { return Q.pc.prefixo === "PL"; }), A.marcaDensa, { umaPorMarca: true, raio: 30 });
var J = G([D.cx, D.cz, D.Hap]); y.circ(J[0], J[1], 2.2, "MAD-FINA"); y.texto(J[0] + 3, J[1] - 3, "CUBO", A.nota * 0.9, { peso: 0.1 });
var K = B.x + B.w * 0.66, L = B.y + 18;
var M = d.legenda(y, K, L, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "espigão EP" + (D.caibro ? ", caibro CB" : "") + (D.pilarCentral ? ", pilar central PC" : "") }, { tipo: "ret", cam: "MAD-PECA", t: "pilar PL, frechal FR (em anel), terça TL" }, { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria (vermelho)" }], A.nota * 0.9);
var N = L + M + 6, O = [];
O.push("Telhado de " + D.n + " águas (planta " + (D.n === 8 ? "octogonal" : "hexagonal") + " regular), i = " + d.pct(D.incl) + ", beiral " + k(D.beiral, 2) + " m; raio " + k(D.R, 2) + " m, lado " + k(D.lado, 2) + " m, apótema " + k(D.apotema, 2) + " m.");
O.push(D.n + " espigões a " + k(180 / D.n * 2, 0) + "° entre si, do canto ao CUBO DO ÁPICE (tubo de aço com chapas radiais; folga >= 10 mm entre as peças); terças das " + D.n + " águas de espigão a espigão, com ponta aparada em bisel de " + k(90 - 180 / D.n, 1) + "° em planta (estribo, folga >= 10 mm).");
O.push("Frechal FR em anel: para a >= 10 mm do espigão em cada canto; a tração do anel passa pela CINTA de aço (detalhe na folha E04).");
var P = N + 4 + y.textos(K, N + 4, O, A.nota * 0.9, { wmax: B.x + B.w - K - 3 }) + 2;
d.tabMarcas(x, K, P + 4, ["PL", "PC", "FR", "EP", "CB", "TL"].filter(function (Q) { return E.some(function (R) { return i[R.g] === Q; }); }), "QUADRO DE MARCAS DA COBERTURA", 150);
return { escala: "1:" + F.esc0 };
}
function p(x) {
var y = x.D, z = x.d, A = x.geo.area, B = y.E.T, C = z.pcs.filter(function (L) { return !/^(DX|DP)$/.test(L.g); }), D = g().vistaPecas;
var E = (A.h - 10) / 2, F = A.w * 0.68;
var G = D(x, C, "xz", A.x + 4, A.y + 2, F, E, "ELEVAÇÃO FRONTAL (EIXO X) - PROJEÇÃO DE TODAS AS PEÇAS");
var H = D(x, C, "yz", A.x + 4, A.y + 2 + E + 6, F, E, "ELEVAÇÃO LATERAL (EIXO Z) - PROJEÇÃO DE TODAS AS PEÇAS");
d.rotular(x, G.itens.filter(function (L) { return /^(E|CB|PC|T|FR)$/.test(L.pc.g); }), B.marcaDensa, { umaPorMarca: true, raio: 30 });
var I = x.res.t4.info, J = A.x + F + 12, K = ["Ápice a " + k(I.Hap, 2) + " m do piso (pé-direito " + k(I.Hp, 2) + " m no respaldo).", "Os " + I.n + " espigões convergem no cubo do ápice; as terças são projetadas sobre o plano.", "Seção pelo espigão e elevação pela face: folha E03."];
y.textos(J, A.y + 8, K, B.nota * 0.9, { wmax: A.x + A.w - J - 3 });
return { escala: "1:" + G.esc };
}
function q(x) {
var y = x.D, z = x.d, A = x.geo.area, B = y.E.T, C = x.res, D = C.t4.info, E = g().vistaPecas, F = (A.h - 12) / 2, G = A.w * 0.72, H = D.ang0;
var I = n(z.pcs, -H, D.cx, D.cz), J = I.filter(function (Q) { return /^(E|PC|P|CB)$/.test(Q.g) && Math.abs(Q.p0[1] - D.cz) < 0.5 && Math.abs(Q.p1[1] - D.cz) < 0.5; });
var K = E(x, J, "xz", A.x + 4, A.y + 2, G, F, "SEÇÃO PELO ESPIGÃO EP1 E PELO CUBO - ELEVAÇÃO GIRADA (ESPIGÕES NO PLANO)");
var L = n(z.pcs, -D.angLado0, D.cx, D.cz), M = L.filter(function (Q) { return !/^(DX|DP)$/.test(Q.g); });
var N = E(x, M, "yz", A.x + 4, A.y + 2 + F + 8, G, F, "ELEVAÇÃO PELA FACE DO LADO 1 - PROJEÇÃO DE TODAS AS PEÇAS");
d.rotular(x, K.itens, B.marcaDensa, { umaPorMarca: true, raio: 26 }); d.rotular(x, N.itens.filter(function (Q) { return /^(E|CB|PC|FR)$/.test(Q.pc.g); }), B.marcaDensa, { umaPorMarca: true, raio: 26 });
var O = A.x + G + 12, P = ["O espigão trabalha como viga inclinada (canto → cubo) e, sem o pilar central, como ARCO: o empuxo horizontal no canto é resolvido pela tração do anel de frechal (cinta). Envolvente de modelos: " + (C.modelos || "") + ".", "No cubo, cada espigão" + (D.caibro ? " e cada caibro" : "") + " entra com a sua chapa interna em fenda, a >= 10 mm do tubo e dos vizinhos: a carga passa só por chapa e pinos.", "Os grupos de pinos de cada nó estão no quadro de ligações (folha E04) e no memorial."];
y.textos(O, A.y + 8, P, B.nota * 0.9, { wmax: A.x + A.w - O - 3 });
return { escala: "1:" + K.esc };
}
function r(x) {
var y = x.D, z = x.d, A = x.geo.area, B = y.E.T, C = x.res, D = C.t4.info, E = (C.ligacoesT4 && C.ligacoesT4.ligacoes) || {}, F = z.pcs, G = C.secoes, H = C.aparo && C.aparo.resumo ? C.aparo.resumo : { n: 0, minimo_mm: 0 }, I = [], J = g(), K = b("MadT4", "./madt4.js").CUBO;
function L(la, ma) { return F.filter(function (na) { var oa = na.p0, pa = na.p1, qa = pa[0] - oa[0], ra = pa[1] - oa[1], sa = pa[2] - oa[2], ta = qa * qa + ra * ra + sa * sa, ua = Math.max(0, Math.min(1, ((la[0] - oa[0]) * qa + (la[1] - oa[1]) * ra + (la[2] - oa[2]) * sa) / ta)), va = [oa[0] + qa * ua, oa[1] + ra * ua, oa[2] + sa * ua]; return Math.hypot(va[0] - la[0], va[1] - la[1], va[2] - la[2]) < ma; }); }
var M = 128, N = Math.round(A.h * 0.27), O = D.cantos[0], P = D.hip1;
var Q = L([O[0], O[1], D.Hp], 1.1).filter(function (la) { return /^(E|FR|P)$/.test(la.g); }), R = L([D.cx, D.cz, D.Hap], 1.0).filter(function (la) { return /^(E|CB)$/.test(la.g); }), S = L(P, 0.9).filter(function (la) { return /^(E|T)$/.test(la.g); });
var T = [[Q, "A - ESPIGÃO NO CANTO (PLANTA)"], [R, "B - ESPIGÕES NO CUBO DO ÁPICE (PLANTA)"], [S, "C - TERÇA EM BISEL NO ESPIGÃO (PLANTA)"]], U = [[O[0], O[1], D.Hp], [D.cx, D.cz, D.Hap], P], V;
for (V = 0; V < 3; V++) {
var W = A.x + 2 + V * (M + 3), X = J.vistaPecas(x, T[V][0], "xy", W, A.y + 2, M, N, T[V][1]); d.rotular(x, X.itens, B.marcaDensa, { umaPorMarca: true, raio: 20 });
var Y = X.f3(U[V]); if (V === 1) y.circ(Y[0], Y[1], Math.max(0.8, K.d / 2 * X.s), "MAD-FINA"); else { y.circ(Y[0], Y[1], 4, "MAD-FINA"); y.linha(Y[0] + 3, Y[1] - 3, Y[0] + 14, Y[1] - 16, "MAD-FINA"); } I.push(X.esc);
}
var Z = A.x + 2 + 3 * (M + 3) + 3, _ = A.x + A.w - Z - 2, $ = [], aa = { espigaoApice: "Espigão x cubo do ápice", cuboApice: "Cubo (tubo de aço)", espigaoCanto: "Sela do espigão (canto)", cintaCanto: "Cinta do canto", torcaoFrechal: "Torção do frechal (canto)", tercaEspigao: "Terça x espigão (rosca 45°)", tercaEspigaoAxial: "Terça x espigão (estribo)", caibroApice: "Caibro x cubo", caibroPe: "Caibro x frechal (pé)", tercaCaibro: "Terça x caibro (rosca 45°)", pilarCentralTopo: "Pilar central x tubo", cuboRadial: "Chapa radial do cubo + solda", chapaUnicaCanto: "Chapa única sela + cinta", pontaFrechalCabe: "Grupos cabem na ponta do FR" };
Object.keys(aa).forEach(function (la) { var ma = E[la]; if (!ma) return; $.push([aa[la], ma.pinos && ma.pinos.n ? ma.pinos.n + " pinos Ø" + Math.round((ma.pinos.d || 0) * 1000) : (ma.porApoio ? ma.porApoio + " parafusos WT-T" : (la === "cuboApice" ? "tubo Ø114,3x6,3" : (la === "cuboRadial" ? "solda filete " + ma.solda.perna_mm + " mm" : "-"))), e.br(ma.eta, 3), ma.ok === false ? "NÃO ATENDE" : "ok"]); });
y.tabela(Z, A.y + 2, [{ t: "LIGAÇÃO" }, { t: "FIXADORES" }, { t: "η" }, { t: "SITUAÇÃO" }], $, { fs: B.tabela * 0.85 });
y.textos(Z, A.y + 2 + 6 * ($.length + 2), ["FOLGA CONSTRUTIVA >= 10 mm: " + H.n + " pontas aparadas (espigão e caibro no cubo, frechal nos 2 lados do canto, terças em bisel de " + k(90 - 180 / D.n, 1) + "°); mínima medida " + k(H.minimo_mm, 1) + " mm. A carga passa SÓ pelas chapas de aço internas (t = 8 mm), selas/estribos, cubo e pinos inox.", "Empuxo horizontal do espigão no canto: " + k(C.espigao && C.espigao.heel ? C.espigao.heel.H : 0, 1) + " kN, resolvido pela tração do anel; a cinta transmite a força de extremidade do frechal (" + k(C.cinta && C.cinta.fim ? C.cinta.fim.N : 0, 1) + " kN)."], B.nota * 0.9, { wmax: _ - 1 });
var ba = A.y + N + 6, ca = (A.w - 4 - 2 * 3) / 3, da = (A.h - N - 6 - 2 - 3) / 2, ea = 8;
function fa(la, ma, na, oa, pa, qa) {
var ra = E[na]; if (!ra || !ra.pinos || !ra.pinos.n) return null;
var sa = Math.max(ra.chapa ? ra.chapa.largura_mm : 0, 30), ta = J.gPinos(la + " " + oa.rot, ra.pinos, oa.S), ua = pa.pn || ra.pinos, va = J.gPinos(la + " " + pa.rot, ua, pa.S);
var wa = [{ t: la + " - " + ma + ": " + (ra.descricao || "") }, "1 - chapa interna de aço t = " + ea + " mm, " + sa + " mm de largura, em fenda " + (pa.aco ? "no espigão (a outra metade é a aba radial do cubo, soldada ao tubo)" : "nas duas peças") + "; 2 - " + ra.pinos.n + " pinos inox A4 Ø" + Math.round(ra.pinos.d * 1000) + " em " + oa.rot + (pa.aco ? "" : " e " + ua.n + " pinos Ø" + Math.round(ua.d * 1000) + " em " + pa.rot) + " (esquema em linha; posição e ângulo do encontro: folhas E01 e E03); 3 - FOLGA CONSTRUTIVA de 10 mm entre as peças (cotada): nada encosta, a carga passa só por chapa + pinos; furo da chapa Ø(d + 1).",
"Espaçamentos real | mínimo (mm) - " + oa.rot + ": " + d.esp2(ta) + (pa.aco ? "" : (ua !== ra.pinos ? "; " + pa.rot + ": " + d.esp2(va) : "; a hospedeira " + pa.rot + " leva o MESMO NÚMERO de pinos (grupo espelhado) — a confirmar pelo RT/fabricante")) + ". Mínimo: " + d.FONTE_MIN + "; conferir o ETA do fabricante.", d.etaLinha(ra.pinos, la + "-pinos", "Pinos em " + oa.rot + " (Johansen):")];
var xa = ra.chapa; if (xa) wa.push(d.etaLinha(xa, la + "-chapa", "Chapa (NBR 8800: bruta, líquida fu/1,35 e esmagamento):"));
(qa || []).forEach(function (ya) { wa.push(ya); });
return { cod: la, titulo: ma, A: { pn: ra.pinos, S: oa.S, rot: oa.rot }, B: { pn: ua, S: pa.S, rot: pa.rot, aco: !!pa.aco }, gap: 10, chW: sa, tch: ea, notas: wa, solda: pa.aco && E.cuboRadial ? E.cuboRadial.solda.perna_mm : null };
}
var ga = function (la) { var ma = Infinity; (C.aparo ? C.aparo.folgas : []).forEach(function (na) { if (la.test(na.peca) && na.folga_mm < ma) ma = na.folga_mm; }); return isFinite(ma) ? "Folga mínima medida no modelo aparado: " + k(ma, 1) + " mm (>= 10 mm)." : "Folga de projeto: 10 mm."; };
var ha = E.espigaoCanto && E.espigaoCanto.momentoSela, ia = { b: K.d, h: K.d };
var ja = [
fa("N1", "SELA DO ESPIGÃO NO CANTO", "espigaoCanto", { rot: "EP", S: G.E }, { rot: "FR", S: G.FR }, [{ t: (ha ? "Momento da sela M = N·δ = " + k(ha.M_d_kNm, 2) + " kN·m (δ = h_FR/2 = " + k(ha.delta_m * 100, 0) + " cm) no grupo de pinos; " : "") + "arrancamento " + k(E.espigaoCanto ? E.espigaoCanto.arrancamento_kN : 0, 2) + " kN (inclui a faixa de aresta, cpe local -1,2, a confirmar pelo RT). " + ga(/^FR\d+\/(ini|fim)/) }]),
fa("N2", "CINTA DO CANTO (FRECHAL X FRECHAL)", "cintaCanto", { rot: "FR", S: G.FR }, { rot: "FR", S: G.FR }, [{ t: "Força de EXTREMIDADE do frechal no canto: " + k(E.cintaCanto ? E.cintaCanto.N_fim_kN : 0, 1) + " kN. Os dois frechais param a >= 10 mm do espigão. " + ga(/^FR\d+\/(ini|fim)/) }]),
fa("N3", "ESPIGÃO NO CUBO DO ÁPICE", "espigaoApice", { rot: "EP", S: G.E }, { rot: "CUBO", S: ia, aco: true }, [{ t: "Ponta do espigão aparada a >= 10 mm do tubo do cubo e dos espigões e caibros vizinhos; envolvente de " + (D.pilarCentral ? "4" : "3") + " modelos. " + (E.cuboRadial ? "Chapa radial em balanço e = " + k(E.cuboRadial.e_m * 1000, 0) + " mm do tubo ao centróide dos pinos: M = S·e = " + k(E.cuboRadial.M_kNm, 2) + " kN·m, flambagem local chi = " + k(E.cuboRadial.chi, 3) + "; SOLDA DE FILETE " + E.cuboRadial.solda.perna_mm + " mm nos 2 lados (eta " + k(E.cuboRadial.solda.eta, 2) + "), eletrodo fw = 485 MPa (adocao). " : "") + ga(/^E\d+$/) }]),
fa("N4", "TERÇA NO ESPIGÃO (ESTRIBO)", "tercaEspigaoAxial", { rot: "TL", S: G.T }, { rot: "EP", S: G.E }, [{ t: "Terça em bisel de " + k(90 - 180 / D.n, 1) + "° em planta, a >= 10 mm do espigão, em estribo de aço; rosca total a 45°: " + (E.tercaEspigao ? E.tercaEspigao.porApoio + " parafusos WT-T por apoio (eta " + k(E.tercaEspigao.eta, 3) + ")" : "") + ". " + ga(/^T\d+_\d+\/(ini|fim)/) }]),
D.caibro ? fa("N5", "CAIBRO NO CUBO DO ÁPICE", "caibroApice", { rot: "CB", S: G.CB }, { rot: "CUBO", S: ia, aco: true }, [{ t: "Ponta do caibro aparada a >= 10 mm do tubo e dos espigões vizinhos. " + ga(/^CB\d+$/) }]) : null,
D.caibro ? fa("N6", "PÉ DO CAIBRO SOBRE O FRECHAL", "caibroPe", { rot: "CB", S: G.CB }, { rot: "FR", S: G.FR }, [{ t: "Pé do caibro sobre o frechal/pilar do meio do lado; terças contínuas sobre o caibro (rosca total 45°: " + (E.tercaCaibro ? E.tercaCaibro.porApoio : 0) + " parafusos por cruzamento)." }]) : (D.pilarCentral ? fa("N5", "PILAR CENTRAL NO TUBO DO CUBO", "pilarCentralTopo", { rot: "PC", S: G.PC }, { rot: "CUBO", S: ia, aco: true }, [{ t: "O tubo desce " + k(K.desce * 100, 0) + " cm dentro do pilar (fenda + pinos); a madeira do pilar termina abaixo do nó." }]) : null)
].filter(function (la) { return !!la; });
ja.forEach(function (la, ma) { I = I.concat(t(x, A.x + 2 + (ma % 3) * (ca + 3), ba + Math.floor(ma / 3) * (da + 3), ca, da, la, J)); });
var ka = []; I.sort(function (la, ma) { return la - ma; }).forEach(function (la) { if (ka.indexOf(la) < 0) ka.push(la); });
return { escala: ka.length ? ka.map(function (la) { return "1:" + la; }).join(" e ") : "INDICADA" };
}
function s(x, y) {
return function (z, A) {
var B = x.A, C = y.posGrupo(B.pn), D = x.gap, E = Math.round(B.S.h * 1000), F = Math.round(x.B.S.h * 1000), G = x.chW, H = 36, I = 60, J = Math.max(E, F);
(z.cels.pinosDes = z.cels.pinosDes || []).push({ cod: x.cod, grupo: B.rot, n: C.xr.length * C.zc.length, d: C.d });
var K = d.vista(z, A, { x0: -C.L - H, x1: D + I + H, z0: -J / 2, z1: J / 2 }, [14, 14, 14, 24], [5, 10, 20, 25, 50]), L = function (M) { return -C.L + M; };
K.fundo(-C.L - H, -E / 2, C.L + H, E); K.mad(-C.L - H, -E / 2, C.L + H, E, { horiz: true }); K.vis(-C.L - H, -E / 2, C.L + H, E, "MAD-PECA");
K.aco(D, -F / 2, I + H, F); K.oc(-C.L, -G / 2, C.L, G); K.aco(0, -G / 2, D + I, G);
C.xr.forEach(function (M) { C.zc.forEach(function (N) { K.pino(L(M), N, C.d, true); }); });
K.cadH([-C.L].concat(C.xr.map(L)).concat([0]), -J / 2, -6, [String(C.a3)].concat(C.xr.slice(1).map(function () { return String(C.a1); })).concat([String(C.L - C.xr[C.xr.length - 1])]), { semExt: true });
K.ch(0, D, J / 2, 9, String(D), { semExt: false });
K.tx(-C.L - H + 4, J / 2 + 5, B.rot + " (" + C.xr.length * C.zc.length + " pinos Ø" + C.d + ")", null, { al: "L" }); K.tx(D + 6, J / 2 + 5, x.B.rot + " (aço, Ø" + F + ")", null, { al: "L" }); if (x.solda) { K.tx(D + 6, -J / 2 - 9, "SOLDA DE FILETE " + x.solda + " mm, 2 LADOS (tubo-chapa radial)", null, { al: "L" }); K.bal(D + 2, -G / 2, 8, -14, 3); }
K.bal(D / 2, G / 2, 0, -12, 1); K.bal(L(C.xr[0]), C.zc[0], -12, -14, 2);
return K;
};
}
function t(x, y, z, A, B, C, D) {
if (!C.B.aco) return D.celulaNo(x, y, z, A, B, C);
var E = x.D, F = E.E.T, G = e.tituloVista(E, y + 1, z + 1, C.cod + " - " + C.titulo, null), H = z + G, I = B - G - 2, J = Math.round(I * 0.36), K = Math.round(I * 0.26), L = 6, M = [], N = { cod: C.cod, vistas: [] };
var O = { cod: C.cod, A: C.A, B: { pn: C.B.pn, S: C.B.S, rot: C.B.rot }, gap: C.gap, chW: C.chW, tch: C.tch, solda: C.solda };
[["ELEVAÇÃO DO NÓ (corte na fenda; folga " + C.gap + " mm cotada)", s(C, D), { x: y + 1, y: H, w: A - 2, h: J }], ["CORTE (peça " + C.A.rot + ")", D.corteNo(O), { x: y + 1, y: H + J + 2, w: A / 2 - 2, h: K }]].forEach(function (R) {
var S = R[2], T = R[1](x, { x: S.x, y: S.y + L, w: S.w, h: S.h - L });
E.texto(S.x + 0.5, S.y + 3.4, R[0] + " - ESC 1:" + T.esc, F.nota, { peso: 0.12, attr: ' data-vista="1"' }); N.vistas.push({ t: R[0], esc: T.esc }); if (M.indexOf(T.esc) < 0) M.push(T.esc);
});
var P = H + J + K + 5, Q = E.textos(y + 1, P, C.notas, F.nota * 0.92, { wmax: A - 3 });
if (P + Q > z + B + 0.5) x.avisos.push("Folha " + x.rotulo + ": a nota de " + C.cod + " passa do painel (" + Math.round(P + Q - z) + " > " + Math.round(B) + " mm).");
x.cels.push(N); return M;
}
function u(x) { return d.folhaE10(x); }
function v(x, y) {
y = y || {}; var z = [];
if (!c || !d || !e) return { ok: false, folhas: [], avisos: ["js/madengpranchas.js não carregou."] };
var A = d.PR(); if (!A || !A.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
if (!x || x.tipologia !== "T4" || !x.t4 || !x.fonte || !j(x.fonte.pecas).length || !x.ligacoes || !x.secoes) return { ok: false, folhas: [], avisos: ["Resultado do cálculo da T4 sem fonte/ligações: não há pranchas."] };
var B = e.estilo(y.padrao);
Object.keys(d.PADRAO_ENG.base).forEach(function (V) { var W = B.camadas[d.PADRAO_ENG.base[V]]; B.camadas[V] = { mm: W.mm, dash: W.dash, cor: W.cor }; });
var C = A.FORMATOS[y.formato] ? y.formato : "A1", D = A.geometria(C, "paisagem", "RA"), E = d.txt(y.codigo).trim() || "EST-MAD-T4", F = (d.txt(y.revisao).trim() || "R00").toUpperCase(), G = d.txt(y.data).trim() || d.hoje();
var H = d.txt(y.classe) || d.classeDe((j(x.fonte.pecas).filter(function (V) { return /MLC/.test(V.material || ""); })[0] || {}).material || "MLC GL24h");
var I = { res: x, E: B, geo: D, op: y, rev: F, avisos: z, classe: H, pc: [], cels: [] }; I.d = m(x); I.pend = I.d.pend;
var J = x.t4.info, K = x.t4.membros.filter(function (V) { return V.id === "E1"; })[0]; J.ang0 = Math.atan2(K.eixo0[1] - J.cz, K.eixo0[0] - J.cx); J.angLado0 = J.ang0 + J.beta; J.hip1 = x.t4.membros.filter(function (V) { return V.id === "E1"; })[0].nos[Math.min(1, K.nos.length - 1)] || K.eixo0;
var L = [["E01", "cobertura", o, null, "PLANTA DE COBERTURA - ESPIGÕES, TERÇAS EM ANEL E FRECHAL"], ["E02", "elevacoes", p, null, "ELEVAÇÕES FRONTAL E LATERAL"], ["E03", "espigao", q, null, "SEÇÃO PELO ESPIGÃO E ELEVAÇÃO PELA FACE"], ["E04", "nos", r, null, "DETALHES DOS NÓS - CUBO DO ÁPICE, ESPIGÃO NO CANTO, TERÇA EM BISEL, CINTA"], ["E10", "pecas", u, null, "LISTA DE PEÇAS POR POSIÇÃO"]];
var M = [];
L.forEach(function (V, W) {
var X = new e.Desenho(B, y.depurar ? [] : null), Y = {}, Z = {}; Object.keys(I).forEach(function (_) { Y[_] = I[_]; }); Y.D = X; Y.rotulo = "0" + (W + 1);
try { Z = V[2](Y) || {}; } catch (_) { z.push("Folha " + V[0] + ": " + (_ && _.message ? _.message : String(_)) + (_ && _.stack ? " @ " + String(_.stack).split("\n")[1] : "")); X.texto(D.area.x + 10, D.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", B.T.titulo, { cor: h }); }
M.push({ def: V, D: X, escala: Z.escala || "INDICADA", rotulo: Y.rotulo, titulo: V[4] });
});
var N = y.empresa, O = N && typeof N === "object" ? N : null, P = F.replace(/^R/i, "") || "00";
var Q = A.normalizar({ id: "madt4pranchas", nome: "Estrutura de madeira engenharada (T4, telhado " + (J.n === 8 ? "oitavado" : "sextavado") + ") - projeto executivo", formato: C, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: O ? "" : d.txt(N), responsavel: d.txt(y.responsavel), registro: d.txt(y.registro), titulo: d.txt(y.tituloProfissional), obra: d.txt((y.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + (y.obra || "")), proprietario: d.txt(y.proprietario),
contratante: d.txt(y.contratante), local: d.txt(y.local), codigo: E, data: G, revisoes: [[P, d.txt(y.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", G]] },
folhas: M.map(function (V, W) { return { id: V.def[1], n: W + 1, conteudo: V.titulo, escala: V.escala, numero: E + " " + F }; }) });
var R = [{ t: "Telhado " + (J.n === 8 ? "oitavado" : "sextavado") + " (T4). Cotas e seções de madeira em centímetros; ferragem e chapa em milímetros; níveis em metros. Não medir no desenho." }, { t: "Marca da peça: {marca} - MLC " + H + " - {b}x{h} x {L} (cm), igual em todas as folhas, na tabela e no IFC." }, { t: "Pontas aparadas com folga >= 10 mm: a carga passa só por chapa de aço interna (t = 8 mm), sela/estribo, cubo do ápice e pinos inox. Tratamento NBR 16143 conforme a tabela E10." }, { t: "Vento em telhado poligonal: premissa conservadora (Tabela 5 da NBR 6123 do retângulo circunscrito), a confirmar pelo RT." }, { t: f().EXIGENCIA }, { t: "VERMELHO = o que impede emitir: não fabricar nem comprar o item antes de resolver." }];
var S = [{ titulo: "NOTAS GERAIS", itens: R }];
var T = {}; Object.keys(d.MP.PADRAO_MAD.camadas).forEach(function (V) { T[V] = d.MP.PADRAO_MAD.camadas[V]; }); Object.keys(d.PADRAO_ENG.layers).forEach(function (V) { T[V] = d.PADRAO_ENG.layers[V]; });
var U = M.map(function (V, W) {
var X = V.D, Y = Q.folhas[W], Z = D.papel.w, _ = D.papel.h, $ = D.moldura, aa = new e.Desenho(B, null);
aa.ret($.x, $.y, $.w, $.h, "MAD-MOLDURA");
try { e.colunaNotas(aa, D, S); } catch (fa) { z.push("Notas: " + fa.message); }
var ba = V.rotulo + "/05"; e.carimbo(aa, Q, Y, D, O, y.logo || null, ba);
var ca = E + "-E" + V.rotulo;
var da = '<svg xmlns="http://www.w3.org/2000/svg" width="' + e.n(Z) + 'mm" height="' + e.n(_) + 'mm" viewBox="0 0 ' + e.n(Z) + " " + e.n(_) + '" font-family="' + e.FONTE + '" data-folha="' + V.def[1] + '" data-numero="' + e.esc(ca) + '">' +
"<title>" + e.esc(ca + " - " + V.titulo + " - " + F) + "</title>" + '<rect x="0" y="0" width="' + e.n(Z) + '" height="' + e.n(_) + '" fill="#fff"/>' + '<g data-corpo="1">' + X.svg() + "</g>" + aa.svg() + '<text x="' + e.n(Z / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + e.esc(((y.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + f().FAIXA)) + "</text></svg>";
var ea = { id: V.def[1], rotulo: V.rotulo, numero: ca, titulo: V.titulo, formato: C, escala: V.escala, svg: da, rotuloCarimbo: ba };
ea.dxf = { familia: "madeira", pr: Q, folha: Y, geo: D, empresa: O, rotulo: ba, logo: !!y.logo, padrao: y.padrao || null, camadas: T, tituloH: B.T.titulo, codigo: E };
return ea;
});
U.forEach(function (V) { if (/NaN|undefined/.test(V.svg)) z.push("Folha " + V.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: U, avisos: z, celulas: I.cels, tabela: I.d.marcas.tab, marcas: I.d.marcas.porId, desenhaveis: I.d.pcs };
}
var w = { gerar: v, contexto: m, girar: n };
a.MadEngT4 = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : this);
