/*RA:fb1f7cd6526a2a4953df4dcafe3b6905:7e951bc4f988d8db353408c5d98cd149*/
(function (a) {
"use strict";
function b(F, G) { if (a[F]) return a[F]; if (typeof require === "function") { try { return require(G); } catch (H) { } } return null; }
var c = function (F, G) { return (G == null ? Number(F || 0).toFixed(2) : Number(F || 0).toFixed(G)).replace(".", ","); }, d = function (F) { return JSON.parse(JSON.stringify(F)); }, e = function (F, G) { return Math.sqrt(Math.pow(F[0] - G[0], 2) + Math.pow(F[1] - G[1], 2) + Math.pow(F[2] - G[2], 2)); };
function f(F) { return Array.isArray(F) ? F : []; }
function g(F, G) { var H = Math.pow(10, G); return Math.round(F * H + (F >= 0 ? 1e-9 : -1e-9)) / H; }
function h(F) { return String(F == null ? "" : F).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var i = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
var j = { P: "Pilar do perímetro", PO: "Pilar de cabeceira", FR: "Frechal", BS: "Banzo superior da tesoura", BI: "Banzo inferior da tesoura", PD: "Montante da tesoura", DG: "Diagonal da tesoura", MS: "Banzo superior da meia-tesoura", MI: "Banzo inferior da meia-tesoura", MP: "Montante da meia-tesoura", MG: "Diagonal da meia-tesoura", E: "Espigão", RC: "Rincão", CB: "Caibro de meio", T: "Terça", CM: "Cumeeira", LB: "Linha do banzo inferior", DX: "Diagonal de contraventamento (águas)", DV: "Diagonal de contraventamento (vertical)", DP: "Diagonal de contraventamento (parede)" };
function k(F, G, H) {
var I = String(H || "mlc:GL24h").split(":")[1] || "GL24h", J = "MLC " + I + " (EN 14080)", K = {}, L = [], M = [], N = {};
f(F).forEach(function (O) {
if (!j[O.g]) return;
var P = G[O.g === "DV" ? "DX" : O.g]; if (!P || !(P.b > 0) || !(P.h > 0)) return;
var Q = e(O.p0, O.p1), R = [O.g, g(Q, 3), P.b, P.h].join("|");
if (!K[R]) { K[R] = { m: O, qtd: 0, sec: P, L: Q }; L.push(R); }
K[R].qtd++;
});
L.forEach(function (O) {
var P = K[O], Q = P.m, R = P.sec; N[Q.g] = (N[Q.g] || 0) + 1;
M.push({ id: Q.g + N[Q.g], marca: Q.g, grupo: "T3TU — " + j[Q.g], descricao: j[Q.g], material: J, especificacao: "MLC " + I + " " + g(R.b * 100, 0) + "×" + g(R.h * 100, 0) + " cm", secao: { tipo: "ret", b: R.b, h: R.h },
p0: Q.p0.map(function (S) { return g(S, 4); }), p1: Q.p1.map(function (S) { return g(S, 4); }), qtd: P.qtd, unidade: "peça", comprimento_m: g(P.L, 3), volume_m3: g(R.b * R.h * P.L * P.qtd, 4) });
});
return M;
}
function l(F) {
var G = b("AcoAnalise", "./acoanalise.js"), H = F.modelo, I = f(F._casos).filter(function (R) { return R.id === "G1" || R.id === "G2" || R.id === "Q"; });
if (!G || !H || !I.length) return { apoios: [], soma: null, cargas: null, erro: null, ok: false, motivo: "sem o modelo do solver para conferir as reações" };
var J = G.analisar({ nos: H.nos, barras: H.barras, apoios: H.apoios, casos: I.map(function (R) { return { id: R.id, cargas: R.cargas }; }) }, { combinacoes: [{ id: "G1", fatores: { G1: 1 } }, { id: "G2", fatores: { G2: 1 } }, { id: "Q", fatores: { Q: 1 } }], estacoes: 3, comPCG: true });
if (!J.ok) return { apoios: [], soma: null, cargas: null, erro: null, ok: false, motivo: "análise das reações característica falhou" };
var K = 0; H.barras.forEach(function (R) { K += (R.tracao ? 0 : R.secao.A * R.L * R.pesoEsp); });
var L = { G1: K, G2: -F.cargasTotais.G2[1], Q: -F.cargasTotais.Q[1] }, M = { G1: 0, G2: 0, Q: 0 }, N = {}, O = [];
H.G.membros.forEach(function (R) { N[R.id] = R; });
H.apoios.forEach(function (R) {
var S = N[R.mem], T = F.reacoes[R.no] || {}, U = { apoio: R.mem, x: g(S ? S.p0[0] : 0, 3), z: g(S ? S.p0[1] : 0, 3), g: R.grupo, G1: 0, G2: 0, Q: 0, kN: g(T.Nmax || 0, 3), Nmin: g(T.Nmin || 0, 3), Hmax: g(T.Hmax || 0, 3) };
["G1", "G2", "Q"].forEach(function (V) { var W = J.combinacoes[V].reacoes[R.no]; if (W) { U[V] = g(W[1], 3); M[V] += W[1]; } });
O.push(U);
});
var P = {}, Q = true; ["G1", "G2", "Q"].forEach(function (R) { P[R] = Math.abs(L[R]) > 1e-9 ? Math.abs(M[R] - L[R]) / Math.abs(L[R]) : 0; if (!(P[R] <= 0.01)) Q = false; M[R] = g(M[R], 3); L[R] = g(L[R], 3); P[R] = g(P[R], 5); });
return { apoios: O, soma: M, cargas: L, erro: P, ok: Q };
}
function m(F) {
return f(F && F.apoios).map(function (G) { return { apoio: G.apoio, kN: G.kN, vigas: 1, x: G.x, z: G.z, kNk: g(G.G1 + G.G2 + G.Q, 3) }; });
}
function n(F, G, H, I, J) {
var K = b("MadT3TULig", "./madt3tulig.js");
if (!K) return { ligacoes: {}, avisos: ["ligações dos nós não calculadas: módulo madt3tulig ausente"], ok: false, falhas: [] };
var L = K.ligacoes(F, G, H, I, J || null), M = Object.keys(L.ligacoes).filter(function (N) { return L.ligacoes[N] && (L.ligacoes[N].ok === false || L.ligacoes[N].eta > 1 + 1e-9); });
return { ligacoes: L.ligacoes, avisos: M.map(function (N) { return "ligação " + N + " não fecha"; }), ok: M.length === 0, falhas: M, ventoLocal: { V_terca: L.ventoLocal.V_terca, V_sela: L.ventoLocal.V_sela }, pacote: L };
}
function o(F, G) {
var H = b("MadT3LSaidas", "./madt3lsaidas.js"), I = H && H.multGeo ? H.multGeo(F, !!G) : null; if (!I) return null;
var J = 0, K = 0, L = 0, M = F.some(function (P) { return P.id === "E6"; }) ? 2 : 0; F.forEach(function (P) { if (P.g === "RC") J++; if (P.g === "CB") K++; if (P.g === "E" && P.interior) L++; });
var N = I.espigaoCumeeira / 2 + M, O = 2 * L;
I.espigaoCumeeira = 2 * (N - O); I.espigaoInterno = 2 * O;
I.cintaCanto = Math.max(0, I.cintaCanto + 2 * (J > 0 ? 1 : 0) - 2 * J);
I.caibroMeio = 4 * K;
return I;
}
function p(F, G, H, I) {
var J = b("MadT3LSaidas", "./madt3lsaidas.js"), K = o(G, H), L = { noPendural: 1, noDiagonal: 1, noMP: 1, noMG: 1 }, M = 0, N = 0, O = 0, P = {};
if (!K || !J) return { ok: false, nPinos: 0, kgChapa: 0, nWT: 0, porLig: {} };
Object.keys(F).forEach(function (R) {
var S = F[R], T = K[R] || 0, U = J.gruposDe(S), V = 0, W = 0.2, X = Math.max(0.03, S.chapa ? S.chapa.largura_mm / 1000 : 0.1);
if (L[R] && S.pinos && S.pinos.n) U = U.map(function (Y) { return Y.nome === "peça" ? { nome: "alma (2 pontas)", n: 2 * Y.n, pn: Y.pn } : Y; });
U.forEach(function (Y) { V += Y.n; W = Math.max(W, (Y.pn && Y.pn.comprimento) || 0.2); if (Y.pn && Y.pn.nc > 1 && Y.pn.centroGrupo) X = Math.max(X, 2 * Y.pn.centroGrupo.a + 4 * Y.pn.d); });
M += T * V; N += T * 0.008 * X * (W + 0.05) * 7850; P[R] = { mult: T, grupos: U.map(function (Y) { return { nome: Y.nome, n: Y.n }; }), pinosPorInstancia: V, total: T * V };
if (S.f90 && S.f90.reforco && T) O += T * S.f90.reforco.parafusos;
});
if (F.tercaTesoura) { var Q = 0; G.forEach(function (R) { if (R.g === "T" || R.g === "CM") Q += (R.nos || []).length; }); O += Q * 4 * F.tercaTesoura.porApoio; }
if (F.tercaEspigao) O += I("T") * 2 * F.tercaEspigao.porApoio;
return { ok: true, nPinos: M, kgChapa: N, nWT: O, porLig: P, mult: K };
}
function q(F) {
F = F || {};
var G = b("MadOrcamento", "./madorcamento.js"), H = F.pecas || [], I = F.extras || {}, J = F.precos || {}, K = F.bdi == null ? G.BDI_PADRAO : F.bdi, L = F.params || {}, M = F.ligacoes || {}, N = F.membros || [], O = F.info || {}, P = G.preco;
var Q = L.beiral || 0, R = O.sc || Math.sqrt(1 + Math.pow(L.incl || 0.3, 2)), S = F.perimetro || 0;
function T(va) { return N.filter(function (wa) { return wa.g === va; }).length; }
var U = 0, V = 0; H.forEach(function (va) { if (/MLC/.test(String(va.material || "")) && va.volume_m3) { U += va.volume_m3; V += G.areaFaces(va); } });
var W = T("P") + T("PO"), X = M.placaBase || { dimensoes_mm: [0, 0], chumbadores: { total: 0 } }, Y = (X.dimensoes_mm || [0, 0])[0] / 1000, Z = (X.espessura_mm || 25) / 1000, _ = M.base || { n: 0, comprimento: 0, chapa: { largura_mm: 0 } };
var $ = W * (Y * Y * Z * 7850 + 2 * ((_.chapa && _.chapa.largura_mm) || 0) / 1000 * ((_.comprimento || 0) + 0.10) * 0.016 * 7850), aa = W * ((X.chumbadores && X.chumbadores.total) || 0);
var ba = 0, ca = 0, da = 0; N.forEach(function (va) { if (va.g === "CM") ba += e(va.p0, va.p1); if (va.g === "E") ca += e(va.eixo0 || va.p0, va.eixo1 || va.p1); if (va.g === "RC") da += e(va.eixo0 || va.p0, va.eixo1 || va.p1); });
var ea = O.areaTotal || 0, fa = S + 8 * Q, ga = F.perimetroFuro || 0, ha = Math.max(0, ga - 8 * Q);
var ia = (I.prazoSemanas != null ? Number(I.prazoSemanas) : 6), ja = I.horasEncarregado != null ? Number(I.horasEncarregado) : ia * 44, ka = I.horasEngenheiro != null ? Number(I.horasEngenheiro) : Math.round(0.2 * ia * 44), la = I.areaAndaime != null ? Number(I.areaAndaime) : g((S + (F.perimetroFuro || 0)) * (I.alturaAndaime || 4.5), 0), ma = I.mesesAndaime != null ? Number(I.mesesAndaime) : 2;
var na = [], oa;
function pa(va, wa, xa, ya, za) { var Aa = P(ya, J), Ba = g(xa, 3); na.push({ etapa: oa, codigo: va, descricao: wa, un: Aa.un, qtd: Ba, pu: Aa.pu, total: g(Ba * Aa.pu, 2), fonte: Aa.fonte, chave: ya, adotado: Aa.adotado, editado: Aa.editado, obs: za || "" }); }
oa = "01 ESTRUTURA DE MADEIRA (MLC)";
pa("01.01", "Fornecimento de MLC GL24h aplainada — pilares, frechal em anel, tesouras, meias-tesouras, espigões, rincões, terças e cumeeiras", U, "mlc");
pa("01.02", "Frete da madeira até a obra", U, "frete"); pa("01.03", "Montagem da estrutura", U, "montagem");
pa("01.04", "Caminhão guindauto para içamento (" + (I.diariasMunck != null ? I.diariasMunck : 3) + " diárias de 8 h)", I.horasMunck != null ? Number(I.horasMunck) : (I.diariasMunck != null ? Number(I.diariasMunck) : 3) * 8, "munck_h");
pa("01.05", "Proteção da madeira aparente: stain/verniz marítimo 3 demãos", V, "verniz");
oa = "02 LIGAÇÕES E FERRAGENS";
pa("02.01", "Peças de aço galvanizado a fogo — bases engastadas dos pilares (placa + chapas em cruz)", $, "aco_galv");
pa("02.02", "Chumbadores M20 inox A4-70 com ancoragem química", aa, "chumb20");
var qa = L.tesoura && L.tesoura.tipo === "howe", ra = F.ligacoesNos && F.ligacoesNos.ligacoes ? p(F.ligacoesNos.ligacoes, N, qa, T) : { ok: false, nPinos: 0, kgChapa: 0, nWT: 0, porLig: {} }, sa = ra.ok ? "quantidade pelo critério de contagem do L (nº de ligações por tipo de nó × pinos do grupo dimensionado com os esforços do T/U)" : "PENDENTE: ligações dos nós não calculadas";
pa("02.03", "Pinos inox dos nós (TODOS os grupos de pinos de cada nó: tesouras, meias-tesouras, espigões, rincões, cinta, contraventamento); os de Ø10 e Ø12 orçados ao preço do Ø16" + (ra.ok ? "" : " — PENDENTE"), ra.nPinos + W * (2 * (_.n || 0)), "pino16", sa);
pa("02.04", "Chapas internas de aço inox 8 mm dos nós (inclui selas, cintas do canto, rincões e a ponta da MI)" + (ra.ok ? "" : " — PENDENTE"), ra.kgChapa, "inox_kg", sa);
pa("02.05", "Parafusos SFS WT-T 8,2×300 (terça × tesoura, terça × espigão e reforço do fendilhamento)" + (ra.ok ? "" : " — PENDENTE"), ra.nWT, "wt300", sa);
oa = "03 COBERTURA";
pa("03.01", "Telha cerâmica sobre ripas, fornecida e instalada (área inclinada das águas)", ea, "telha_cer");
pa("03.02", "Rufos das cumeeiras e dos espigões (cumeeiras " + c(ba) + " m + " + T("E") + " espigões " + c(ca) + " m)", ba + ca, "rufo");
pa("03.03", "Calhas dos beirais" + (ga ? " (externo)" : ""), fa, "calha");
if (ga) pa("03.06", "Calha interna do PÁTIO (perímetro do beiral voltado ao pátio, " + c(ha) + " m; recebe as águas internas do anel e os 4 rincões)", ha, "calha", "drenagem da calha do pátio (vazão, declividade, condutores, extravasor) A DIMENSIONAR pelo RT"); pa("03.04", "Condutores pluviais", I.condutoresM != null ? Number(I.condutoresM) : 18, "condutor", "adoção: 18 m (planta em T/U: vários pontos de descida); ajustar à obra");
if (da > 0) pa("03.05", "Calha metálica dos RINCÕES (chapa galvanizada pré-pintada, 2 abas sobre as telhas; " + T("RC") + " rincões, " + c(da) + " m de eixo)", da, "calha", "preço da calha dos beirais (adoção: sem preço próprio da calha de rincão no banco); lança na calha do perímetro no beiral");
oa = "04 SERVIÇOS GERAIS E ADMINISTRAÇÃO LOCAL";
pa("04.01", "Andaime (" + ma + " meses)", la * ma, "andaime_m2mes"); pa("04.02", "Montagem e desmontagem do andaime", la, "andaime_mont");
pa("04.03", "Encarregado de carpintaria (" + ia + " semanas)", ja, "encarregado_h"); pa("04.04", "Acompanhamento técnico do engenheiro (20 % do prazo)", ka, "engenheiro_h");
pa("04.05", "Mobilização, desmobilização e canteiro", 1, "mobilizacao"); pa("04.06", "ART de execução", 1, "art");
var ta = g(na.reduce(function (va, wa) { return va + wa.total; }, 0), 2), ua = {}; na.forEach(function (va) { ua[va.etapa] = g((ua[va.etapa] || 0) + va.total, 2); });
return { opcao: F.opcao || "T3TU", nome: (F.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + (F.nome || ""), preliminar: !!F.preliminar, rotulo: F.preliminar ? "PRELIMINAR — NÃO ATENDE" : "", parcial: !ra.ok, rotuloParcial: ra.ok ? "" : "PARCIAL — ligações dos nós (pinos e chapas) não calculadas", estimativaLigacoes: ra.ok, rotuloEstimativa: ra.ok ? "Pinos e chapas dos nós: quantidade pelo critério de contagem do L (hipóteses no memorial); ligações detalhadas na etapa 3b" : "", itens: na, etapas: ua, custo_direto: ta, bdi: K, preco: g(ta * (1 + K), 2), volumes: { mlc: g(U, 3) }, area_verniz: g(V, 1), area_telhado_m2: g(ea, 2), pinos: { total: ra.nPinos, base: W * (2 * (_.n || 0)), porLigacao: ra.porLig }, kgChapa: g(ra.kgChapa, 1), nWT: ra.nWT, kgBase: g($, 1), nChumb: aa,
adotados: na.filter(function (va) { return va.adotado; }).length,
pendencias: [ra.ok ? "Pinos e chapas dos nós (02.03 a 02.05): quantidades pelo critério de contagem do L (nº de ligações por tipo de nó × pinos/chapa do grupo dimensionado com os esforços do T/U); a verificação detalhada de cada ligação (fendilhamento, torção, chapa única do canto, folgas) está no quadro de ligações das pranchas (folha E07) — conferir antes de comprar." : "ORÇAMENTO PARCIAL: as ligações dos nós não foram calculadas (módulos ausentes); o custo real é MAIOR que o somado.", "Preço da telha cerâmica = o da telha PIR do banco (o mais alto; sem referência cerâmica publicada nesta base) — substituir pelo da obra.", "Ripas, caibrinhos e cumeeira/espigões cerâmicos dentro do preço da telha; caibros secundários não modelados.", "Preço da calha do rincão = o da calha dos beirais (adoção); calha de rincão tem desenvolvimento e mão de obra maiores — substituir pela cotação da obra.", "Fundação e vedações fora do escopo da madeira."] };
}
function r(F, G, H, I, J) {
var K = b("MadT3TUCalc", "./madt3tucalc.js"), L = b("MadT3Calc", "./madt3calc.js"), M = b("MadEngSaidas", "./madengsaidas.js"), N = 0;
H("dimensionar", { it: 0 });
var O = { voltasBase: 2, aoIterar: function (Ba, Ca, Da) { N = Ba + 1; H("dimensionar", { it: N, pior: Da, sec: Ca }); } };
var P = G.krBase != null ? G.krBase : 8000, Q = null, R = [], S, T, U, V = false, W = F.partida, X, Y, Z, _ = 0;
try {
for (U = 0; U < O.voltasBase; U++) {
G._krBase = Q || P; S = K.dimensionar(G, U ? S.secoes : W, O); T = K.base(G, S.resultado, S.secoes);
R.push({ krUsado: Q ? d(Q) : P, Ktheta: T.Ktheta, porGrupo: Object.keys(T.porGrupo).reduce(function (Ba, Ca) { Ba[Ca] = T.porGrupo[Ca].Ktheta; return Ba; }, {}) });
if (G.krBase != null) { V = true; break; }
var $ = {}, aa = true; Object.keys(T.porGrupo).forEach(function (Ba) { var Ca = Q && Q[Ba] != null ? Q[Ba] : P, Da = T.porGrupo[Ba].Ktheta; if (Da && Math.abs(Da - Ca) / Ca >= 0.12) aa = false; $[Ba] = !Da ? Ca : (Math.min(Ca, Da) === Ca ? 0.5 * (Ca + Da) : Da); });
if (aa) { V = true; break; } Q = $;
}
X = T.grupoGov; Y = Q && Q[X] != null ? Q[X] : P; Z = { auto: G.krBase == null, krBase: Y, Ktheta: T.Ktheta, convergiu: V, voltas: R };
while (T.LG && T.LG.ok === false && _ < 8) { var ba = false; ["P", "PO"].forEach(function (Ba) { if (L.crescer(G._pad3, S.secoes, Ba, S.resultado)) ba = true; }); if (!ba) break; _++; G._krBase = Q || P; S = K.dimensionar(G, S.secoes, O); T = K.base(G, S.resultado, S.secoes); S.resultado.avisos.push("T3L: base reprovada — pilar crescido para " + Math.round(S.secoes.P.b * 100) + " cm (volta " + _ + ")."); }
if (!V) S.resultado.avisos.push("N6/T3L: a rigidez da base não convergiu em " + R.length + " voltas — conferir.");
G._krBase = null;
} catch (Ba) {
G._krBase = null; if (!/instável|mecanismo|^análise:/.test(String(Ba && Ba.message || Ba))) throw Ba;
return s(F, G, String(Ba.message || Ba), I);
}
H("auditoria");
var ca = S.resultado, da = G._pad3, ea = ca.modelo.G, fa = ea.info, ga = ea.p, ha = ea.membros;
var ia = l(ca), ja = 0;
var ka = b("MadT3TUMembros", "./madt3tumembros.js"), la = ka.contornoDe(ga), ma = 0; la.forEach(function (Ba, Ca) { var Da = la[(Ca + 1) % la.length]; ja += Math.sqrt(Math.pow(Da[0] - Ba[0], 2) + Math.pow(Da[1] - Ba[1], 2)); });
var na = ka.furoDe(ga); if (na) na.forEach(function (Ba, Ca) { var Da = na[(Ca + 1) % na.length]; ma += Math.sqrt(Math.pow(Da[0] - Ba[0], 2) + Math.pow(Da[1] - Ba[1], 2)); });
var oa = k(ha, S.secoes, da.classe);
H("orcamento");
var pa = b("MadT3TULig", "./madt3tulig.js"), qa = null, ra = null;
try { qa = pa ? pa.detalhar(da, S.secoes, ca, ea) : null; } catch (Ba) { ra = String(Ba && Ba.message || Ba); }
var sa = qa ? { ligacoes: qa.ligacoes.ligacoes, ok: qa.ligacoes.ok !== false, falhas: qa.ligacoes.verificacoes.filter(function (Ba) { return !Ba.ok; }).map(function (Ba) { return Ba.nome; }), avisos: [] } : { ligacoes: {}, ok: false, falhas: [], avisos: ["ligações dos nós não calculadas: " + (ra || "módulo madt3tulig ausente")] },
ta = q({ opcao: F.opcao, nome: F.nomeOpcao, pecas: oa, params: ga, secoes: S.secoes, ligacoes: T.LG, ligacoesNos: sa, membros: ha, info: fa, perimetro: ja, perimetroFuro: ma, extras: F.extras, precos: F.precos, bdi: F.bdi });
var ua = da._vento || G._vento || {}, va = (ca.avisos || []).slice();
var wa = d(T.LG || { ok: true, verificacoes: [] }); wa.verificacoes = wa.verificacoes || [];
if (sa.ok === false) wa.ok = false;
var xa = d(ca.preliminarTU || { preliminar: false, motivos: [], pendenciasRT: 0 }), ya = [];
if (qa) qa.motivos.concat(qa.motivosNaoVerificado).forEach(function (Ba) { ya.push(Ba); }); else ya.push("verificação detalhada das ligações NÃO feita: " + (ra || "módulo madt3tulig ausente"));
if (ia && ia.ok === false) ya.push("reações nas paredes não fecham o equilíbrio (Σ reações ≠ Σ cargas, ±1 %)" + (ia.motivo ? ": " + ia.motivo : ""));
f(fa.avisos).forEach(function (Ba) { ya.push("geometria: " + Ba); });
if (ya.length) { xa.preliminar = true; xa.motivos = f(xa.motivos).concat(ya); }
var za = {
ok: !S.semSolucao && wa.ok !== false && !xa.preliminar, semSolucao: !!S.semSolucao, tipologia: "T3TU", planta: ca.planta, sistema: "tesoura",
opcao: F.opcao, nomeOpcao: F.nomeOpcao, secoes: S.secoes, iteracoes: S.historico.length, pior: S.pior, grupos: ca.grupos, flechas: ca.flechas, flechasMm: ca.flechasMm || null, reacoes: ca.reacoes,
combinacoes: ca.combinacoes, avisos: va, avisosAnalise: ca.avisosAnalise || [], v0: ua.v0 != null ? ua.v0 : (ua.entrada && ua.entrada.v0) || null, cargasTotais: ca.cargasTotais || null, QCOB: ca.QCOB || null,
ligacoes: wa, rigidezBase: Z, fonte: { pecas: oa, volume_por_material_m3: t(oa) }, auditoria: qa ? qa.auditoria : { achados: [], porRegra: {}, ok: true }, aparo: qa ? qa.aparo : null, ligacoesT3: qa ? qa.ligacoes : null, naoVerificado: qa ? qa.naoVerificado : [], orcamento: ta, t7: null,
t3: { params: ga, info: d(fa), membros: (qa ? qa.membros : ha).map(function (Ba) { return { id: Ba.id, g: Ba.g, agua: Ba.agua || null, aguaId: Ba.aguaId || null, asa: Ba.asa || null, tes: Ba.tes == null ? null : Ba.tes, pe: Ba.pe || null, sx: Ba.sx == null ? null : Ba.sx, sz: Ba.sz == null ? null : Ba.sz, interior: !!Ba.interior, plano: Ba.plano || null, p0: Ba.p0, p1: Ba.p1, eixo0: Ba.eixo0 || null, eixo1: Ba.eixo1 || null, nos: Ba.nos || [], bisel: Ba.bisel || null, canto: Ba.canto || null, concavo: !!Ba.concavo }; }) },
espigao: ca.espigao, rincao: ca.rincao || null, cinta: ca.cinta, meia: ca.meia, porModelo: ca.porModelo || null, slipT: ca.slipT || null, pontaMI: ca.pontaMI || null, torcaoFR: ca.torcaoFR || null, contrav: ca.contrav || null, esf: ca.esf, compressaoE: ca.compressaoE || null, compressaoDG: ca.compressaoDG || null, compressaoMG: ca.compressaoMG || null,
pendenciasRT: d(ca.pendenciasRT || []), preliminarTU: xa, reacoesParedes: ia, cargasNasParedes: m(ia), rincaoCalhaKNm: ca.rincaoCalhaKNm,
pranchas: { ok: !S.semSolucao, geradas: false, motivo: S.semSolucao ? "o cálculo não fechou: sem pranchas" : null }, ms: Date.now() - I };
var Aa = M ? M.preliminar(za) : { preliminar: !za.ok };
if (Aa.preliminar || za.preliminarTU.preliminar) { ta.preliminar = true; ta.rotulo = "PRELIMINAR — NÃO ATENDE"; ta.nome = "PRELIMINAR — NÃO ATENDE — " + (F.nomeOpcao || ""); }
za.memoria = { vento: ua.ok ? { memoria: ua.memoria, edicoes: ua.edicoes, avisos: ua.avisos, v0: ua.v0, s1: ua.s1, s2: ua.s2, s3: ua.s3, vk: ua.vk, q: ua.q, cpi: ua.cpi, excentricidade: ua.excentricidade, casos: (ua.casos || []).map(function (Ba) { return { id: Ba.id, nome: Ba.nome, direcao: Ba.direcao, cpi: Ba.cpi, cpiMotivo: Ba.cpiMotivo, q: Ba.q }; }), geometria: ua.geometria, norma: ua.norma, edicao: ua.edicao } : null,
cargas: { telha: da.params && da.params.telha && da.params.telha.peso }, pesoMLC: da.pesoMLC, classe: da.classe, umidade: da.umidade, limVao: da.limVao, limBalanco: da.limBalanco, vento_entrada: G.vento ? { local: G.vento.local, s1: G.vento.s1, categoria: G.vento.categoria, grupoS3: G.vento.grupoS3 } : null };
return za;
}
function s(F, G, H, I) {
var J = "T/U: o dimensionamento 3D não achou equilíbrio estável com as tesouras a " + c(G.params && G.params.tesoura && G.params.tesoura.sTes) + " m (" + H.replace(/\s+/g, " ").slice(0, 220) + ")";
return { ok: false, semSolucao: true, motivo: J, tipologia: "T3TU", planta: null, sistema: "tesoura", opcao: F.opcao, nomeOpcao: F.nomeOpcao, secoes: {}, iteracoes: 0, pior: {}, grupos: {}, flechas: {}, reacoes: {}, combinacoes: 0, avisos: [], avisosAnalise: [],
ligacoes: { ok: true, verificacoes: [] }, fonte: { pecas: [], volume_por_material_m3: {} }, auditoria: { achados: [], porRegra: {}, ok: true }, orcamento: null, t7: null, t3: { params: G.params || null, info: {}, membros: [] }, pendenciasRT: [],
preliminarTU: { preliminar: true, motivos: [J], pendenciasRT: 0 }, reacoesParedes: null, cargasNasParedes: [], pranchas: { ok: false, geradas: false, motivo: "o cálculo não fechou: sem pranchas" }, ms: Date.now() - I };
}
function t(F) { var G = {}; f(F).forEach(function (H) { if (H.volume_m3) G[H.material] = g((G[H.material] || 0) + H.volume_m3, 4); }); return G; }
function u(F, G) { var H = b("MadEngT3TU", "./madt3tupranchas.js"); if (!H) return { ok: false, folhas: [], avisos: ["js/madt3tupranchas.js não carregou."], motivo: "O gerador de pranchas do T/U não carregou." }; return H.gerar(F, G); }
function v() { return b("MadT3LSaidas", "./madt3lsaidas.js"); }
function w(F) { var G = v(); return G ? G.pecasMembros(F).map(function (H) { if (H.grupo) H.grupo = String(H.grupo).replace(/^T3L —/, "T3TU —"); return H; }) : []; }
function x(F) { var G = v(); return G ? G.pecasModelo(F) : []; }
function y(F) { var G = b("MadEngSaidas", "./madengsaidas.js"); return G && G.preliminar(F).preliminar ? "PRELIMINAR — NÃO ATENDE — " : ""; }
function z(F, G) { var H = b("MadEngSaidas", "./madengsaidas.js"); return H.gerarIfc(x(F), { projeto: y(F) + ((G && G.projeto) || "Telhado de 4 águas em T/U"), opcao: F.opcao, semente: (G && G.semente) || "t3tu:" + F.opcao, agora: G && G.agora }); }
function A(F, G) { var H = b("MadEngExport", "./madengexport.js"); return H.gerarDae(x(F), { projeto: y(F) + ((G && G.projeto) || "Telhado de 4 águas em T/U") }); }
var B = "body{font:11pt/1.45 'Segoe UI',Arial,sans-serif;color:#222;margin:24mm 20mm}h1{font-size:19pt;margin:0 0 4px}h2{font-size:13pt;border-bottom:2px solid #1f4e79;color:#1f4e79;margin-top:22px}table{border-collapse:collapse;width:100%;margin:8px 0;font-size:10pt}th,td{border:1px solid #999;padding:3px 6px;text-align:left}th{background:#e8eef5}.ok{color:#0a6b2d}.nok{color:#b00020;font-weight:700}.faixa{border:2px solid #b00020;color:#b00020;padding:6px 10px;margin:10px 0;font-weight:700}.aviso{border:2px solid #b9770e;color:#7a4b00;padding:6px 10px;margin:10px 0;font-weight:700}.nota{font-size:9.5pt;color:#555}@page{size:A4;margin:12mm}";
function C(F, G) {
G = G || {}; var H = b("MadEngSaidas", "./madengsaidas.js"), I = H ? H.preliminar(F) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE", motivos: [] }, J = G.obra || {}, K = G.documento || {}, L = (F && F.t3) || {}, M = L.info || {}, N = L.params || {}, O = [], P = [];
if (!F || F.tipologia !== "T3TU" || !F.t3) return { ok: false, motivo: "Resultado sem a T3TU (res.t3).", html: "" };
var Q = F.preliminarTU || { preliminar: false, motivos: [] }, R = f(I.motivos).concat(f(Q.motivos)).filter(function (fa, ga, ha) { return ha.indexOf(fa) === ga; }), S = !!I.preliminar || !!Q.preliminar;
function T(fa) { P.push(fa); O.push("<h2>" + h(fa) + "</h2>"); }
var U = f(N.legs), V = F.planta === "U" ? "U" : (F.planta === "L" ? "L" : (F.planta === "P" ? "ANEL (pátio)" : "T"));
O.push("<!doctype html><html><head><meta charset='utf-8'><title>Memorial de cálculo — telhado de 4 águas em " + V + "</title><style>" + B + "</style></head><body>");
if (S) O.push("<div class='faixa'>PRELIMINAR — NÃO ATENDE em todos os itens; nada deste documento vale para execução.<br>" + R.map(h).join("<br>") + "</div>");
O.push("<h1>Memorial de cálculo — telhado de 4 águas em " + V + " com rincão em cada canto côncavo, em MLC (T3TU)</h1><p>" + h(J.nome || N.nome || "") + (J.cidade ? " — " + h(J.cidade) : "") + " · " + h(K.numero || "EST-MAD-T3TU-MEM") + " · rev. " + h(K.revisao || "R00") + " · " + h(K.data || "") + (F.nomeOpcao ? " · opção " + h(F.opcao) + ": " + h(F.nomeOpcao) : "") + "</p><div class='faixa'>" + h(i) + "</div>");
T("1. Objeto e geometria");
O.push("<p>Estrutura de madeira laminada colada (MLC) de cobertura em <b>4 águas em planta em " + V + " ortogonal</b>: barra " + c(M.a) + " × " + c(M.b) + " m (ao longo de X) e " + U.length + " perna(s) ao longo de Z (" + U.map(function (fa) { return "largura " + c(fa.w) + " m, comprimento " + c(fa.c) + " m, começando em x = " + c(fa.x0) + " m"; }).join("; ") + "), pé-direito " + c(N.peDireito) + " m, inclinação " + c((M.incl || 0) * 100, 0) + " % (a MESMA em todas as águas), beiral " + c(M.beiral) + " m em todos os lados, tesouras " + (M.tesouraTipo === "howe" ? "Howe" : "Pratt") + ". Um <b>RINCÃO</b> em cada canto côncavo (" + f(M.reflexos).length + " canto(s) côncavo(s): " + f(M.reflexos).map(function (fa) { return "(" + c(fa[0]) + "; " + c(fa[1]) + ")"; }).join(", ") + " no quadro da estrutura, origem no canto da barra), com calha metálica. Área do telhado (com beiral): " + c(M.areaTotal) + " m².</p>");
T("2. Normas e premissas");
O.push("<p>NBR 7190-1:2022 (critérios), NBR 6120:2019 (ações), NBR 6123 (vento), NBR 8681 (combinações), NBR 8800 (chapas e chumbadores). A MLC segue a EN 14080 (classe GL24h; fonte secundária declarada).</p><ul>" + f(F.avisos).filter(function (fa) { return /PREMISSA|não modelad|K_br|C3|T3L:/.test(fa); }).slice(0, 8).map(function (fa) { return "<li>" + h(fa) + "</li>"; }).join("") + "</ul>");
if (F.memoria && F.memoria.vento && F.memoria.vento.edicoes) O.push("<p class='nota'>NBR 6123. " + h(F.memoria.vento.edicoes) + "</p>");
T("3. Ações");
var W = F.cargasTotais || {};
O.push("<table><tr><th>Ação</th><th>Valor</th></tr><tr><td>Peso próprio MLC — resultante vertical</td><td>" + c(F.reacoesParedes && F.reacoesParedes.cargas ? F.reacoesParedes.cargas.G1 : 0) + " kN</td></tr><tr><td>G2 — telha + ripas (" + c(N.telha && N.telha.peso) + " kN/m² inclinado) + calha dos rincões</td><td>" + c(Math.abs((W.G2 || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Q — sobrecarga de cobertura (NBR 6120, por m² de planta) + água na calha</td><td>" + c(Math.abs((W.Q || [0, 0, 0])[1])) + " kN</td></tr><tr><td>Vento — V0</td><td>" + (F.v0 != null ? c(F.v0, 1) + " m/s" : "—") + "</td></tr></table>");
O.push("<p class='nota'>Vento: a NBR 6123:2023 não traz coeficientes para 4 águas nem para plantas em L, T ou U; foi adotado o campo de pressões da Tabela 5 (duas águas) POR ASA (barra e cada perna, cada uma com a sua cumeeira e o seu h/b; envoltória nas águas comuns), normal a cada água, com os beirais — inclusive os internos — a barlavento (+0,8·q por baixo). Combinações ELU/ELS pela NBR 8681 + 2ª ordem + abertura dominante excepcional; " + F.combinacoes + " combinações ELU.</p>");
T("4. Resultados por grupo (NBR 7190-1:2022)");
var X = Object.keys(F.secoes || {}).filter(function (fa) { return j[fa] && F.grupos[fa]; });
O.push("<table><tr><th>Grupo</th><th>Seção (cm)</th><th>η máx.</th><th>Governa</th></tr>" + X.map(function (fa) { var ga = F.secoes[fa], ha = F.grupos[fa]; return "<tr><td>" + h(j[fa]) + "</td><td>" + g(ga.b * 100, 0) + " × " + g(ga.h * 100, 0) + "</td><td class='" + (ha.eta <= 1 ? "ok" : "nok") + "'>" + c(ha.eta, 3) + "</td><td>" + h(ha.governa || "") + "</td></tr>"; }).join("") + "</table>");
T("5. Reações nas paredes (apoios dos pilares)");
var Y = F.reacoesParedes || {};
O.push("<p>Reação vertical de cada apoio: <b>característica</b> de G1, G2 e Q (análise linear do mesmo modelo) e <b>de cálculo</b> (envoltória ELU, compressão máxima). As coordenadas estão no quadro da estrutura (origem no canto da barra, X ao longo da barra).</p><table><tr><th>Apoio</th><th>x (m)</th><th>z (m)</th><th>G1 (kN)</th><th>G2 (kN)</th><th>Q (kN)</th><th>ELU compr. (kN)</th><th>ELU arranc. (kN)</th><th>H máx. (kN)</th></tr>" + f(Y.apoios).map(function (fa) { return "<tr><td>" + h(fa.apoio) + "</td><td>" + c(fa.x) + "</td><td>" + c(fa.z) + "</td><td>" + c(fa.G1) + "</td><td>" + c(fa.G2) + "</td><td>" + c(fa.Q) + "</td><td>" + c(fa.kN) + "</td><td>" + c(fa.Nmin) + "</td><td>" + c(fa.Hmax) + "</td></tr>"; }).join("") + "</table>");
if (Y.soma) O.push("<p>Equilíbrio vertical (Σ reações × Σ cargas): G1 " + c(Y.soma.G1) + " × " + c(Y.cargas.G1) + " kN · G2 " + c(Y.soma.G2) + " × " + c(Y.cargas.G2) + " kN · Q " + c(Y.soma.Q) + " × " + c(Y.cargas.Q) + " kN — <span class='" + (Y.ok ? "ok" : "nok") + "'>" + (Y.ok ? "fecha (±1 %)" : "NÃO fecha em ±1 %") + "</span>. Resistência da parede, do frechal sobre ela e da fundação: projeto do RT.</p>");
T("6. Espigões, rincões e cinta do canto");
var Z = F.espigao || {}, _ = F.rincao || {}, $ = _.heel || {}, aa = _.apice || {};
O.push("<p>Espigões dimensionados pela envolvente de 2 modelos (terça com rigidez axial cheia × estribo com deslizamento dos pinos) e pela viga bi-apoiada canto–ápice. Esforços de extremidade do espigão (ELU, kN): canto N = " + c(Z.heel && Z.heel.N) + ", V = " + c(Z.heel && Z.heel.V) + ", H = " + c(Z.heel && Z.heel.H) + "; ponta da cumeeira N = " + c(Z.apice && Z.apice.N) + ", V = " + c(Z.apice && Z.apice.V) + ", H = " + c(Z.apice && Z.apice.H) + ". Rincões (viga inclinada do canto côncavo ao vértice V, com a calha de " + c(F.rincaoCalhaKNm || 0.035, 3) + " kN/m): pé N = " + c($.N) + ", V = " + c($.V) + ", H = " + c($.H) + "; vértice V N = " + c(aa.N) + ", V = " + c(aa.V) + ", H = " + c(aa.H) + " (envoltória dos rincões).</p>");
T("7. Verificações de serviço e contraventamento");
var ba = F.flechas || {};
O.push("<table><tr><th>Grupo</th><th>η flecha (L/" + (F.memoria && F.memoria.limVao || 300) + ")</th></tr>" + Object.keys(ba).map(function (fa) { return "<tr><td>" + h(j[fa] || fa) + "</td><td>" + c(ba[fa], 3) + "</td></tr>"; }).join("") + "</table>");
if (F.contrav && F.contrav.asa) O.push("<p>Rigidez K_br,1 (NBR 7190-1:2022, 6.6.2) por asa: " + Object.keys(F.contrav.asa).map(function (fa) { var ga = F.contrav.asa[fa]; return "asa " + h(fa) + ": banzo superior " + Math.round(ga.BS.Kbr) + " × " + Math.round(ga.BS.Kmin) + " kN/m, banzo inferior " + Math.round(ga.BI.Kbr) + " × " + Math.round(ga.BI.Kmin) + " kN/m"; }).join("; ") + " — " + (F.contrav.ok ? "atende" : "<b class='nok'>NÃO atende</b>") + ".</p>");
T("8. Orçamento (resumo)");
var ca = F.orcamento || {}; O.push("<div class='aviso'>" + h(ca.rotuloParcial || ca.rotuloEstimativa || "") + "</div><p>Custo direto R$ " + c(ca.custo_direto, 2) + " · preço com BDI " + c((ca.bdi || 0) * 100, 2) + " % = R$ " + c(ca.preco, 2) + " · MLC " + c(ca.volumes && ca.volumes.mlc, 3) + " m³ · base dos pilares: " + c(ca.kgBase, 1) + " kg de aço, " + (ca.nChumb || 0) + " chumbadores. Pinos, chapas e parafusos dos nós: <b>" + (ca.pinos ? ca.pinos.total : 0) + " pinos</b>, " + c(ca.kgChapa, 1) + " kg de chapa, " + (ca.nWT || 0) + " parafusos WT — pelo critério de contagem do L (nº de ligações por tipo de nó × pinos do grupo dimensionado com os esforços do T/U). <b>Hipóteses:</b> (a) o contador geométrico é o do L, com três ajustes para o T/U: espigão interno = espigões marcados como interiores, a cinta do frechal sai de todos os cantos côncavos (a compressão do anel passa pela sela do rincão) e o caibro de meio conta por caibro; (b) vento local de aresta pela asa mais larga; (c) fendilhamento, torção do frechal, chapa única do canto e folgas do aparo não são verificados nesta versão.</p>");
T("9. Ligações dos nós (verificação detalhada) e folgas construtivas");
var da = (F.ligacoesT3 && F.ligacoesT3.ligacoes) || {}, ea = F.aparo && F.aparo.resumo ? F.aparo.resumo : null;
O.push("<p>Pinos inox A4, chapas internas de aço t = 8 mm (NBR 8800: seção bruta, líquida fu/1,35 e esmagamento) e parafusos de rosca total (SFS WT-T 8,2 × 300), dimensionados com os esforços do próprio modelo 3D; folga construtiva ≥ 10 mm em todas as pontas aparadas" + (ea ? " (" + ea.n + " pontas, mínima medida " + c(ea.minimo_mm, 1) + " mm)" : "") + ". Auditor de encontros: " + (F.auditoria && F.auditoria.ok ? "sem achado" : f(F.auditoria && F.auditoria.achados).length + " achado(s)") + ".</p><table><tr><th>Ligação</th><th>η</th><th>Situação</th></tr>" + Object.keys(da).filter(function (fa) { return da[fa] && isFinite(da[fa].eta); }).map(function (fa) { return "<tr><td>" + h(fa) + "</td><td>" + c(da[fa].eta, 3) + "</td><td class='" + (da[fa].ok === false ? "nok" : "ok") + "'>" + (da[fa].ok === false ? "NÃO ATENDE" : "atende") + "</td></tr>"; }).join("") + "</table>");
T("10. Pendências ao responsável técnico");
O.push("<p><b>Em cada canto côncavo</b> (sobrepressão local do vento na reentrância do rincão e sombreamento entre as asas, não cobertos pela Tabela 5):</p><ul>" + (f(F.pendenciasRT).length ? F.pendenciasRT.map(function (fa) { return "<li>" + h(fa.texto) + "</li>"; }).join("") : "<li>Nenhum canto côncavo.</li>") + "</ul>");
O.push("<p><b>Peças e itens PRELIMINARES</b> (por peça e motivo):</p>" + (R.length ? "<ul>" + R.map(function (fa) { return "<li class='nok'>" + h(fa) + "</li>"; }).join("") + "</ul>" : "<p class='ok'>Nenhuma peça reprova; flecha e K_br,1 atendem.</p>"));
O.push("<p><b>NÃO VERIFICADO (a estrutura fica PRELIMINAR até o RT conferir):</b></p><ul>" + (f(F.naoVerificado).length ? f(F.naoVerificado).map(function (fa) { return "<li class='nok'>" + h(fa) + "</li>"; }).join("") : "<li>Nada declarado como não verificado.</li>") + "</ul><p><b>Não modelado:</b></p><ul><li>Torção por excentricidade do vento (6.6) e vento oblíquo: não modelados.</li><li>Caibros e ripas secundários: não modelados (dentro do preço da telha).</li><li>Tesoura de rincão (“falsa tesoura”): não modelada — o rincão é viga inclinada apoiada no canto côncavo e no vértice V.</li><li>Vento em 4 águas: premissa da Tabela 5 (duas águas) por asa — confirmar com o RT (ou ensaio em túnel de vento).</li><li>Valores da NBR 7190-1:2022 conferidos na transcrição da biblioteca; MLC pela EN 14080 (fonte secundária).</li></ul>");
O.push("<p class='nota'>" + h(i) + "</p></body></html>");
return { ok: true, html: O.join(""), titulo: "Memorial de cálculo — telhado de 4 águas em " + V, secoes: P, avisos: [], situacao: I, preliminar: S, pendenciasRT: f(F.pendenciasRT).length };
}
function D(F, G) {
G = G || {}; if (!F || F.tipologia !== "T3TU" || !F.t3) return { ok: false, html: "", avisos: ["Resultado sem a T3TU."], paginas: 0 };
var H = b("MadEngSaidas", "./madengsaidas.js"), I = H ? H.preliminar(F) : { preliminar: false, rotulo: "PRELIMINAR — NÃO ATENDE" }, J = F.t3.info, K = F.t3.membros, L = f(F.fonte && F.fonte.pecas), M = [], N = 0, O = f(J.pernas), P = F.planta === "U" ? "U" : (F.planta === "L" ? "L" : (F.planta === "P" ? "ANEL (pátio)" : "T"));
function Q(W) { return K.filter(function (X) { return X.g === W; }).length; }
var R = K.filter(function (W) { return W.g === "E" && W.interior; }).length, S = Q("RC"), T = Q("CB");
var U = "Exigência de projeto: terça BIAPOIADA entre as tesouras/meias-tesouras; a emenda passante em cada tesoura transmite só a força AXIAL (tirante do arco do espigão); não é emenda rígida (não transmite momento).";
var V = [["Pilares e frechal em anel", "Montar os " + (Q("P") + Q("PO")) + " pilares sobre as bases engastadas; assentar o frechal em anel (" + (Q("FR") ? "um frechal por trecho de parede" : "") + ") com garfo no topo de cada pilar. Os dois frechais de cada canto convexo ficam a ≥ 10 mm do espigão: o anel fecha pela CINTA de aço (chapa interna + pinos); em cada canto CÔNCAVO (" + S + ") o frechal para a ≥ 10 mm do rincão e a compressão passa pela sela de aço do rincão."],
["Tesouras principais", "Pré-montar no chão as " + Q("BI") + " tesoura(s) (barra" + O.map(function (W) { return " e perna " + (W.j + 1); }).join("") + "; a tesoura da boca de cada perna assenta no pilar do canto côncavo e na parede) " + (J.tesouraTipo === "howe" ? "Howe" : "Pratt") + " com chapa interna e pinos inox; içar e apoiar em garfo nos pilares; travar com as linhas do banzo inferior e as diagonais de contraventamento dos vãos de extremidade" + (O.some(function (W) { return !W.flushL && !W.flushR; }) ? "; na boca da perna solta (T) instalar o X de diagonais de tração no plano do banzo inferior ANTES de içar a próxima tesoura" : "") + "."],
["Meias-tesouras das cabeceiras", "Montar as " + Q("MS") + " meias-tesoura(s) das cabeceiras livres (banzo inferior = tirante, do pilar da parede à tesoura de extremidade)" + (T ? " e os " + T + " caibro(s) de meio com tirante MI nas pontas da barra encostadas às pernas (pé em sela sobre o pilar de meio de parede)" : "") + "; a ponta do banzo superior da meia-tesoura entra na tesoura de extremidade com folga de 10 mm das faces, ligada só por chapa e pinos."],
["Cumeeiras, espigões e rincões", "Instalar a cumeeira da barra (" + c(J.La) + " m) e a cumeeira de cada perna sobre as tesouras — alturas DIFERENTES quando as larguras diferem (conferir as cotas na folha de elevações). Instalar os espigões do canto à cumeeira" + (R ? ", os " + R + " espigões internos (vértice V → topo da cumeeira da barra)" : "") + " e os " + S + " RINCÃO(ÕES) (canto côncavo → vértice V da perna): sela de aço sobre o cruzamento dos frechais e chapa interna + pinos nas pontas (folga ≥ 10 mm); sobre cada rincão colocar a CALHA metálica (aba de 0,30 m para cada lado, sob as telhas)."],
["Terças", "A terça é BIAPOIADA entre tesouras: cada trecho é cortado em bisel composto contra a face vertical do espigão ou do rincão (folha de corte) e fica encostado na face lateral do banzo, apoiado em estribo/cantoneira de aço (4 pinos Ø12). Em cada tesoura passar a EMENDA PASSANTE — chapa interna de aço em fenda que atravessa o banzo, com pinos inox nos dois trechos —, que transmite só a força axial (tirante do arco do espigão); não é emenda rígida e não dispensa o estribo. A terça fica no plano do banzo (eixo no eixo), sem parafuso por cima."],
["Contraventamento e conferência", "Instalar as diagonais de madeira em X (águas dos vãos de extremidade, planos verticais entre tesouras e painéis das paredes). Conferir: nenhuma peça sem folga na ponta aparada; torque dos pinos; cinta de todos os cantos convexos e sela dos " + S + " canto(s) côncavo(s). ITENS NÃO VERIFICADOS que o RT deve conferir antes de executar: " + (f(F.naoVerificado).length ? f(F.naoVerificado).map(function (W) { return String(W).replace(/ — confirmar pelo RT\.?$/, ""); }).join(" · ") : "nenhum declarado") + "."]];
M.push("<!doctype html><html><head><meta charset='utf-8'><title>Manual de montagem — telhado de 4 águas em " + P + "</title><style>" + B + "@page{size:A3 landscape;margin:12mm}.pg{page-break-after:always;min-height:240mm}</style></head><body>");
M.push("<div class='pg'><h1>Manual de montagem — telhado de 4 águas em " + P + " (com rincão em cada canto côncavo)</h1><div class='faixa'>" + h(U) + "</div>" + (I.preliminar ? "<div class='faixa'>" + h(I.rotulo) + "</div>" : "") + "<p>" + h((G.obra && G.obra.nome) || "") + " — " + L.length + " marcas de peça; " + K.length + " peças individuais.</p><div class='faixa'>" + h(i) + "</div><table><tr><th>Etapa</th><th>O que se monta</th></tr>" + V.map(function (W, X) { return "<tr><td>" + (X + 1) + ". " + h(W[0]) + "</td><td>" + h(W[1]) + "</td></tr>"; }).join("") + "</table></div>"); N++;
V.forEach(function (W, X) { M.push("<div class='pg'><h2>Etapa " + (X + 1) + " — " + h(W[0]) + "</h2><p>" + h(W[1]) + "</p><table><tr><th>Marca</th><th>Descrição</th><th>Seção</th><th>Qtd.</th></tr>" + L.filter(function (Y) { return Y.marca; }).slice(0, 80).filter(function (Y) { var Z = Y.marca; return (X === 0 && /^(P|PO|FR)$/.test(Z)) || (X === 1 && /^(BI|BS|PD|DG|LB)$/.test(Z)) || (X === 2 && /^(MI|MS|MP|MG|CB)$/.test(Z)) || (X === 3 && /^(CM|E|RC)$/.test(Z)) || (X === 4 && Z === "T") || (X === 5 && /^(DX|DV|DP)$/.test(Z)); }).map(function (Y) { return "<tr><td>" + h(Y.id) + "</td><td>" + h(Y.descricao) + "</td><td>" + h(Y.especificacao) + "</td><td>" + Y.qtd + "</td></tr>"; }).join("") + "</table></div>"); N++; });
M.push("</body></html>");
return { ok: true, html: M.join(""), paginas: N, etapas: V.length, avisos: [] };
}
var E = { rodar: r, orcar: q, memorial: C, pranchas: u, pecasMembros: w, pecasModelo: x, ifc: z, dae: A, manual: D, FAIXA: i, reacoesParedes: l, cargasNasParedes: m, pecasDe: k, ligacoesNos: n, contagemNos: o, pinosChapasNos: p };
if (typeof module !== "undefined" && module.exports) module.exports = E;
else a.MadT3TUSaidas = E;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : this));
