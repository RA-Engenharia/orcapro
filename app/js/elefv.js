/*RA:8bf9fab896cff35f95f0b507a9d5add2:3c4bf3b07027ab502171ded9a758c2ce*/
(function (a) {
"use strict";
function b(C, D, E) { return C + " " + (C === 1 ? D : E); }
function c(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) { } } return null; }
function d() { return c("NativCalc", "./nativcalc.js"); }
function e() { return c("EleTabelas", "./eletabelas.js"); }
function f() { e(); return c("EleAlim", "./elealim.js"); }
function g(C, D) {
var E = typeof C === "string" ? C.trim() : C;
if (typeof E === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(E)) E = E.replace(/\./g, "");
var F = typeof E === "string" ? Number(E.replace(",", ".")) : Number(E); return C != null && C !== "" && isFinite(F) ? F : D;
}
function h(C) { return Math.round(C * 100) / 100; }
function i(C) { return String(Math.round(C)); }
function j(C) { return (Math.round(C * 10) / 10).toFixed(1).replace(".", ","); }
function k(C) { return (Math.round(C * 100) / 100).toFixed(2).replace(".", ","); }
var l = Math.sqrt(3);
var m = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var n = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var o = { 4: { r20: 5.09, iz: 44 }, 6: { r20: 3.39, iz: 57 }, 10: { r20: 1.95, iz: 79 }, 16: { r20: 1.24, iz: 107 } };
var p = 70;
var q = [8, 10, 12, 15, 16, 20, 25, 30, 32, 35, 40];
var r = { FN: { nome: "monofásico 220 V (fase-neutro)", sistema: "FN", V: 220, k: 1 }, FF: { nome: "bifásico 220 V (fase-fase)", sistema: "FF", V: 220, k: 1 },
T220: { nome: "trifásico 220 V", sistema: "3F", V: 220, k: l }, T380: { nome: "trifásico 380 V", sistema: "3F", V: 380, k: l } };
var s = { "0": 0, "30": 30, "50": 50, "100": 100 };
var t = { consumo: 0, compensar: 100, disp: "30", hsp: 0, hsp12: "", pr: 0.75, tmin: 10, tmax: 70,
pm: 0, voc: 0, vmp: 0, isc: 0, imp: 0, bvoc: -0.27, bpmax: -0.35, mcomp: 0, mlarg: 0, mpeso: 0, ifus: 0, vsis: 1000, confModulo: false,
pac: 0, pdcmax: 0, vdcmax: 0, vmin: 0, vmax: 0, imppt: 0, iscmax: 0, nmppt: 0, iacmax: 0, confInversor: false,
nmod: 0, ns: 0, nstr: 0,
rl: 0, rw: 0, margem: 0.5, posicao: "retrato", telhado: "coplanar", beta: 10, lat: null, agrupcc: 0, origem: "publica",
ldc: 20, secdc: "6", izdc: 0, ca: "FF", lac: 20, ref: "B1", tempca: 30, quedaca: 1.5, iccOrig: 0, icn: 0, spda: false };
var u = ["consumo", "compensar", "hsp", "pr", "tmin", "tmax", "pm", "voc", "vmp", "isc", "imp", "bvoc", "bpmax", "mcomp", "mlarg", "mpeso", "ifus", "vsis",
"pac", "pdcmax", "vdcmax", "vmin", "vmax", "imppt", "iscmax", "nmppt", "iacmax", "nmod", "ns", "nstr", "rl", "rw", "margem", "beta", "lat", "agrupcc", "ldc", "izdc", "lac", "tempca", "quedaca", "iccOrig", "icn"];
function v(C) {
var D = {}; Object.keys(t).forEach(function (E) { D[E] = t[E]; });
Object.keys(C || {}).forEach(function (E) { if (C[E] !== "" && C[E] != null) D[E] = C[E]; });
u.forEach(function (E) { D[E] = g(D[E], t[E]); });
return D;
}
function w(C) {
var D = String(C || "").split(/[;\s]+/).filter(Boolean).map(function (E) { return g(E, NaN); });
return D.length === 12 && D.every(function (E) { return E > 0 && E < 12; }) ? D : null;
}
function x(C, D, E) { return C * (1 + D / 100 * (E - 25)); }
function y(C, D, E, F, G) {
var H = null, I, J = Math.round(C.nmppt);
var K = C.ns > 0 ? Math.round(C.ns) : E, L = C.ns > 0 ? Math.round(C.ns) : F;
function M(S, T) { for (var U = 0; U < S.nota.length; U++) if (S.nota[U] !== T.nota[U]) return S.nota[U] < T.nota[U]; return false; }
for (I = K; I <= L; I++) {
if (I < 1) continue;
var N = C.nstr > 0 ? Math.round(C.nstr) : Math.max(1, Math.ceil(D / I - 1e-9)), O = I * N, P = O - D;
var Q = Math.ceil(N / J) * C.imp <= C.imppt + 1e-9 && Math.abs(P) <= Math.max(2, 0.15 * D);
var R = { ns: I, nstr: N, total: O, nota: [N <= G ? 0 : 1, Q ? 0 : 1, Math.abs(P), P < 0 ? 1 : 0, N] };
if (!H || M(R, H)) H = R;
}
return H;
}
function z(C) {
var D = C.mlarg / 1000, E = C.mcomp / 1000;
if (!(D > 0 && E > 0 && C.rl > 0 && C.rw > 0)) return null;
if (C.posicao === "paisagem") { var F = D; D = E; E = F; }
var G = 0.02, H = C.rl - 2 * C.margem, I = C.rw - 2 * C.margem, J = C.telhado === "laje", K = J ? C.beta * Math.PI / 180 : 0;
var L = E * Math.cos(K), M = L + G, N = null;
if (J && C.beta > 0 && C.lat != null) {
N = 90 - Math.abs(C.lat) - 23.45;
if (N > 0) M = L + E * Math.sin(K) / Math.tan(N * Math.PI / 180);
}
var O = H >= D ? Math.floor((H + G) / (D + G) + 1e-9) : 0;
var P = I >= L ? (J ? Math.floor((I - L) / M + 1e-9) + 1 : Math.floor((I + G) / (E + G) + 1e-9)) : 0;
return { mw: D, mh: E, gap: G, cols: O, linhas: P, passo: J ? M : E + G, proj: L, alfa: N, capacidade: O * P, beta: J ? C.beta : 0 };
}
function A(C) {
var D = d(), E = v(C);
function F(Da) { return D.invalido("ele-fv", Da); }
if (!(E.nmod > 0) && !(E.consumo > 0) && !(E.ns > 0 && E.nstr > 0)) return F("Informe o consumo médio mensal (kWh) ou o número de módulos.");
var G = null;
if (String(E.hsp12 || "").trim()) { G = w(E.hsp12); if (!G) return F("HSP mensal: informe os 12 valores, de janeiro a dezembro, separados por ponto e vírgula."); }
var H = G ? G.reduce(function (Da, Ea, Fa) { return Da + Ea * m[Fa]; }, 0) / 365 : E.hsp;
if (!(H > 0 && H < 12)) return F("Informe a irradiação do local em HSP (kWh/m²·dia no plano dos módulos), do CRESESB SunData ou de outra medição.");
if (!(E.pr > 0.4 && E.pr <= 1)) return F("O desempenho (PR) é um número entre 0,4 e 1 (por exemplo, 0,75).");
if (!(E.pm > 0 && E.voc > 0 && E.vmp > 0 && E.isc > 0 && E.imp > 0)) return F("Informe os dados do módulo (potência, Voc, Vmp, Isc e Imp) da folha do fabricante.");
if (!(E.vmp < E.voc && E.imp <= E.isc)) return F("Confira o módulo: Vmp tem de ser menor que Voc e Imp não passa de Isc.");
if (!(E.pac > 0 && E.vdcmax > 0 && E.vmin > 0 && E.vmax > E.vmin && E.imppt > 0 && E.iscmax > 0 && E.nmppt >= 1)) return F("Informe os dados do inversor (potência CA, tensão CC máxima, faixa do MPPT, correntes por MPPT e número de MPPTs).");
if (!(E.bvoc < 0 && E.bvoc > -1 && E.bpmax < 0 && E.bpmax > -1)) return F("Os coeficientes de temperatura de Voc e Pmax são negativos, em %/°C (ex.: -0,27 e -0,35).");
if (!(E.tmin >= -20 && E.tmin <= 40 && E.tmax >= 25 && E.tmax <= 90)) return F("Temperaturas de célula fora do esperado: mínima entre -20 e 40 °C, máxima entre 25 e 90 °C.");
var I = o[E.secdc], J = r[E.ca];
if (!I || !J) return F("Escolha a seção do cabo CC e o sistema do lado CA.");
if (!(E.ldc >= 0 && E.lac >= 0)) return F("Comprimento de cabo inválido.");
if (!(E.margem >= 0)) return F("A margem das bordas não pode ser negativa.");
if (E.telhado === "laje" && !(E.beta >= 0 && E.beta <= 60)) return F("Inclinação da estrutura na laje: entre 0 e 60 graus.");
if (E.lat != null && !(Math.abs(E.lat) <= 60)) return F("Latitude fora do esperado (graus, negativa no sul).");
var K = E.pac * 1000 / (J.V * J.k);
if (E.iacmax > 0 && E.iacmax < 0.95 * K) return F("Corrente CA máxima de " + j(E.iacmax) + " A é menor que a da potência do inversor (" + j(K) + " A): confira o valor e a ligação.");
var L = D.novo("ele-fv"), M, N = "NBR 16690 (a conferir no texto oficial)";
var O = Math.max(0, Math.min(E.consumo * E.compensar / 100, E.consumo - (s[E.disp] || 0)));
var P = O / (365 / 12 * H * E.pr);
var Q = E.nmod > 0 ? Math.round(E.nmod) : (E.ns > 0 && E.nstr > 0 ? Math.round(E.ns) * Math.round(E.nstr) : Math.ceil(P * 1000 / E.pm - 1e-9));
if (!(Q >= 1)) return F("O consumo informado não passa do custo de disponibilidade: não há o que compensar.");
if (Q > 20000) return F("Mais de 20.000 módulos: isto é usina, faça o projeto específico.");
var R = x(E.voc, E.bvoc, E.tmin), S = x(E.vmp, E.bpmax, E.tmax), T = x(E.vmp, E.bpmax, E.tmin);
var U = Math.min(E.vdcmax, E.vsis > 0 ? E.vsis : E.vdcmax);
var V = Math.floor(U / R + 1e-9), W = Math.ceil(E.vmin / S - 1e-9);
var X = Math.round(E.nmppt), Y = Math.floor(E.iscmax / E.isc + 1e-9), Z = Math.max(0, Y) * X;
if (V < 1) return F("A tensão de um módulo no frio (" + j(R) + " V) já passa da tensão CC máxima: confira o inversor ou o módulo.");
var _ = Math.min(Math.max(1, W), V);
var $ = y(E, Q, _, V, Math.max(1, Z));
var aa = $.ns, ba = $.nstr, ca = $.total, da = Math.ceil(ba / X);
if (ca !== Q) L.aviso("Arranjo com " + ca + " módulos (" + ba + " × " + aa + ") no lugar dos " + Q + " pedidos, para fechar séries iguais.");
var ea = ca * E.pm / 1000, fa = aa * E.voc, ga = aa * R;
L.ver("Potência do módulo coerente com Vmp × Imp", h(Math.abs(E.pm - E.vmp * E.imp) / E.pm * 100), 5, "%", { norma: "folha do módulo", soAviso: true, obs: j(E.vmp) + " V × " + j(E.imp) + " A = " + i(E.vmp * E.imp) + " W contra " + i(E.pm) + " Wp" });
L.ver("Voc da série no frio ≤ tensão CC máxima do inversor", h(ga), E.vdcmax, "V", { norma: N, obs: aa + " × " + k(R) + " V a " + i(E.tmin) + " °C de célula" });
if (E.vsis > 0) L.ver("Voc da série no frio ≤ tensão máxima do sistema do módulo", h(ga), E.vsis, "V", { norma: "folha do módulo" });
L.ver("Vmp da série no calor ≥ início do MPPT", E.vmin, h(aa * S), "V", { norma: "folha do inversor", obs: "célula a " + i(E.tmax) + " °C" });
L.ver("Vmp da série no frio ≤ fim do MPPT", h(aa * T), E.vmax, "V", { norma: "folha do inversor", soAviso: true, obs: "acima da faixa o inversor deixa de seguir a máxima potência" });
L.ver("Isc das strings em paralelo ≤ corrente de curto do MPPT", h(da * E.isc), E.iscmax, "A", { norma: "folha do inversor", obs: b(da, "string", "strings") + " por MPPT" });
L.ver("1,25 × Isc (irradiância acima do padrão) ≤ corrente de curto do MPPT", h(1.25 * da * E.isc), E.iscmax, "A", { norma: N, soAviso: true });
L.ver("Imp das strings em paralelo ≤ corrente de operação do MPPT", h(da * E.imp), E.imppt, "A", { norma: "folha do inversor", soAviso: true, obs: "acima disso o inversor limita a potência" });
L.ver("Strings dentro dos MPPTs do inversor", ba, Z, "", { norma: "folha do inversor", obs: b(X, "MPPT", "MPPTs") + ", até " + b(Y, "string", "strings em paralelo") + " em cada um" });
var ha = ea / E.pac;
if (E.pdcmax > 0) L.ver("Potência CC ≤ máxima do inversor", h(ea), E.pdcmax, "kWp", { norma: "folha do inversor" });
else L.pendencia("Informe a potência CC máxima do inversor (folha do fabricante).");
L.premissa("Relação CC/CA", k(ha) + " (" + k(ea) + " kWp para " + k(E.pac) + " kW)", "");
if (ha > 1.35) L.aviso("Relação CC/CA de " + k(ha) + ": acima do usual, conferir o limite e o corte de potência com o fabricante.");
var ia = (da - 1) * E.isc, ja = null, ka = false;
if (da >= 2 && !(E.ifus > 0)) L.pendencia("Informe o fusível de série máximo do módulo para saber se a string precisa de fusível.");
if (E.ifus > 0 && ia > E.ifus + 1e-9) ka = true;
else if (!(E.ifus > 0) && da >= 3) ka = true;
if (ka) {
for (M = 0; M < q.length; M++) if (q[M] >= 1.5 * E.isc - 1e-9 && q[M] <= 2.4 * E.isc + 1e-9 && (!(E.ifus > 0) || q[M] <= E.ifus + 1e-9)) { ja = q[M]; break; }
if (ja) L.premissa("Fusível de string (gPV)", ja + " A em cada polo de cada string (1,5·Isc ≤ In ≤ 2,4·Isc e ≤ máximo do módulo)", N);
else L.ver("Existe fusível gPV entre 1,5·Isc e o máximo do módulo", h(1.5 * E.isc), E.ifus, "A", { norma: N, obs: "sem calibre que sirva: reduzir strings em paralelo" });
} else L.premissa("Fusível de string", da < 2 ? "dispensado (uma string por MPPT)" : (E.ifus > 0 ? "dispensado: corrente reversa " + j(ia) + " A ≤ " + j(E.ifus) + " A do módulo" : "não verificado: falta o fusível de série máximo do módulo"), N);
var la = ka && ja ? ja : 1.25 * E.isc * Math.max(1, da - 1);
var ma = E.agrupcc >= 1 ? Math.round(E.agrupcc) : ba, na = e().fatorAgrupamento(ma);
var oa = (E.izdc > 0 ? E.izdc : I.iz) * na;
L.ver("Cabo CC: corrente de projeto ≤ capacidade", h(la), h(oa), "A", { norma: N, obs: (ka && ja ? "calibre do fusível" : "1,25 × Isc" + (da > 2 ? " × " + (da - 1) + " strings" : "")) + "; capacidade " + (E.izdc > 0 ? "informada" : "EN 50618, 2 cabos a 60 °C (conferir no catálogo)") + " × " + k(na) + " (" + (ma === 1 ? "1 string sozinha" : ma + " strings juntas") + ", NBR 5410 Tabela 42)" });
var pa = I.r20 * (1 + 0.00393 * (p - 20)) / 1000, qa = 2 * E.ldc * E.imp * pa / (aa * E.vmp) * 100;
L.ver("Queda de tensão no lado CC", h(qa), 3, "%", { norma: N, soAviso: true, obs: "2 × " + j(E.ldc) + " m, " + E.secdc + " mm², recomendação de até 3 %" });
var ra = Math.max(1.2 * fa, ga);
L.premissa("DPS CC (um por MPPT)", "classe " + (E.spda ? "I+II" : "II") + ", Uc ≥ " + i(Math.ceil(ra)) + " V, In ≥ 5 kA, entre cada polo e a terra", N);
var sa = Math.min(ba, X), ta = E.ldc > 10;
if (ta) L.aviso("Cabo CC com mais de 10 m: prever DPS também junto aos módulos (caixa de strings), além do junto ao inversor (a conferir).");
L.premissa("Seccionamento CC", "interruptor-seccionador CC para " + i(Math.ceil(ga)) + " V e " + j(1.25 * E.isc * da) + " A em cada MPPT usado (" + sa + "), sem unir os MPPTs, acessível junto ao inversor", N);
if (E.spda) L.aviso("Edificação com SPDA: manter a distância de segurança entre os módulos e os condutores do SPDA (ferramenta SPDA) ou equipotencializar com DPS classe I.");
L.aviso("Aterrar as molduras e a estrutura (equipotencialização) no mesmo barramento da instalação.");
var ua = E.iacmax > 0 ? E.iacmax : K;
var va = f(), wa = va.calcular({ uso: "alimentador", potUn: "A", pot: ua, fp: 1, fd: 1, sistema: J.sistema, V: J.V, L: E.lac, ref: E.ref, temp: E.tempca, quedaMax: E.quedaca, origem: E.origem === "propria" ? "propria" : "publica", iccOrig: E.iccOrig > 0 ? E.iccOrig : "", icn: E.icn > 0 ? E.icn : "" });
if (!wa.ok) return F("Lado CA: " + wa.motivo);
wa.verificacoes.forEach(function (Da) { L.ver("CA: " + Da.nome, Da.solicitante, Da.resistente, Da.unidade, { sit: Da.sit, razao: Da.razao, norma: Da.norma, item: Da.item, obs: Da.obs }); });
wa.pendencias.forEach(function (Da) { L.pendencia("CA: " + Da); });
L.premissa("Saída do inversor", j(ua) + " A, " + J.nome + (E.iacmax > 0 ? "" : " (calculada pela potência: conferir a corrente máxima na folha)"), "");
L.premissa("Circuito CA", wa.condutores + ", disjuntor " + wa.In + " A, " + j(E.lac) + " m", "ABNT NBR 5410");
L.premissa("DPS CA", "classe " + (E.spda ? "I+II" : "II") + " no quadro onde o inversor liga", "ABNT NBR 5410 6.3.5");
var xa = z(E);
if (xa) L.ver("Módulos cabem na área do telhado", ca, xa.capacidade, "un", { norma: "geometria", obs: xa.cols + " por fileira × " + b(xa.linhas, "fileira", "fileiras") + ", " + (E.posicao === "paisagem" ? "paisagem" : "retrato") + ", margem " + k(E.margem) + " m" + (xa.alfa != null ? "; passo " + k(xa.passo) + " m pelo sol do meio-dia no inverno (" + j(xa.alfa) + "°)" : "") });
else L.pendencia("Informe as dimensões do módulo e do telhado para conferir se os módulos cabem.");
if (E.telhado === "laje" && E.beta > 0 && !(xa && xa.alfa != null)) L.pendencia("Informe a latitude para espaçar as fileiras na laje sem sombra.");
if (xa && xa.alfa != null) L.aviso("O espaçamento entre fileiras vale para o meio-dia: de manhã e à tarde no inverno há sombra parcial.");
var ya = null;
if (E.mpeso > 0 && E.mcomp > 0 && E.mlarg > 0) {
ya = E.mpeso * ca;
L.premissa("Peso dos módulos", i(ya) + " kg; " + j(E.mpeso / (E.mcomp * E.mlarg / 1e6)) + " kg/m² de módulo, sem a estrutura de fixação", "folha do módulo");
}
L.pendencia("Confirmar que a estrutura do telhado aguenta o peso dos módulos e o arrancamento pelo vento (NBR 6120 e NBR 6123).");
var za = m.map(function (Da, Ea) { return ea * (G ? G[Ea] : H) * Da * E.pr; });
var Aa = za.reduce(function (Da, Ea) { return Da + Ea; }, 0);
if (O > 0) L.ver("Geração média mensal ≥ energia a compensar", h(O), h(Aa / 12), "kWh", { norma: "Lei 14.300/2022", soAviso: true, obs: i(E.compensar) + " % de " + i(E.consumo) + " kWh, sem passar do consumo menos " + (s[E.disp] || 0) + " kWh de disponibilidade" });
L.premissa("Geração estimada", i(Aa) + " kWh/ano (" + i(Aa / 12) + " kWh/mês); HSP " + k(H) + ", PR " + k(E.pr), "E = P · HSP · dias · PR");
var Ba = E.pac <= 75 ? "microgeração" : (E.pac <= 3000 ? "minigeração" : "acima do limite de minigeração");
if (E.pac > 3000) L.pendencia("Acima de 3 MW de fonte não despachável: fora da geração distribuída (Lei 14.300, art. 1º).");
L.premissa("Enquadramento", Ba + " (" + k(E.pac) + " kW em corrente alternada)", "Lei 14.300/2022, art. 1º");
L.premissa("Conexão", "solicitar o orçamento de conexão à distribuidora; módulos e inversor com registro no Inmetro", "REN ANEEL 1.000/2021 e Portaria Inmetro 140/2022 (conferir)");
L.premissa("Comissionamento", "ensaios e documentação antes de ligar", "ABNT NBR 16274 (conferir)");
if (!E.confModulo) L.pendencia("Dados do módulo sem conferência: confirmar com a folha do fabricante e marcar.");
if (!E.confInversor) L.pendencia("Dados do inversor sem conferência: confirmar com a folha do fabricante e marcar.");
var Ca = { modulos: ca, inversor: 1, strings: ba, caboCC: 2 * E.ldc * ba, secdc: E.secdc, fusiveis: ka && ja ? 2 * ba : 0, fusivel: ja,
dpsCC: sa * (ta ? 2 : 1), seccionadoras: 1, mppts: sa, caboCA: E.lac, cabosCA: wa.condutores, disjuntorCA: wa.In, dpsCA: 1,
trilho: xa ? Math.ceil(ca / Math.max(1, xa.cols)) * 2 * (Math.min(xa.cols, ca) * (xa.mw + xa.gap)) : 0, pesoKg: ya };
return L.fechar({ assinatura: D.assinatura(E), e: E, n: ca, pedido: Q, ns: aa, nstr: ba, np: da, nsMin: W, nsMax: V, pdc: ea, pac: E.pac, fdi: ha, meta: O, pNec: P,
vocFrio: R, vmpQuente: S, vmpFrio: T, vocSerie: fa, vocSerieFrio: ga, fusivel: ja, precisaFusivel: ka, iproj: la, dvdc: qa, uc: ra,
iac: ua, ca: wa, mppts: sa, telhado: xa, mensal: za, anual: Aa, hsp: H, classe: Ba, quant: Ca });
}
var B = { calcular: A, telhado: z, tensao: x, lista12: w, CABO_CC: o, SISTEMAS_CA: r, MESES: n, DIAS: m, PADRAO: t };
a.EleFv = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
