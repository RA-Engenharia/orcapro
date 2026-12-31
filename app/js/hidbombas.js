/*RA:cbca0a842738347e58b0d654389ad14d:890e03777894c1f3c974b1ec0c52d10c*/
(function (a) {
"use strict";
function b(w, x) {
if (a[w]) return a[w];
if (typeof require === "function") { try { return require(x); } catch (y) {} }
return null;
}
function c(w) { return Array.isArray(w) ? w : []; }
function d(w, x) { var y = Number(w); return w !== null && w !== "" && isFinite(y) ? y : x; }
function e() { return b("HidHidraulica", "./hidhidraulica.js"); }
function f() { return b("HidNormas", "./hidnormas.js"); }
function g() { return b("HidPerda", "./hidperda.js"); }
function h(w) { return w == null ? "—" : String(Math.round(w * 100) / 100).replace(".", ","); }
var i = 3600, j = 1000;
var k = 6, l = 24;
var m = 1e9, n = 1000;
var o = 1000;
function p() { return b("BimInst", "./biminst.js"); }
function q(w) { return w == null ? "—" : String(Math.round(w * 1000) / 1000).replace(".", ","); }
function r(w) { return w == null ? "—" : String(Math.round(w * 1e7) / 1e7).replace(".", ","); }
function s(w, x, y, z) {
var A = w.slice().sort(function (G, H) { return d(G[y], 0) - d(H[y], 0); });
if (!A.length || x < d(A[0][y], 0) || x > d(A[A.length - 1][y], 0)) return null;
for (var B = 1; B < A.length; B++) {
var C = A[B - 1], D = A[B], E = d(C[y], 0), F = d(D[y], 0);
if (x <= F) return F === E ? d(D[z], 0) : d(C[z], 0) + (d(D[z], 0) - d(C[z], 0)) * (x - E) / (F - E);
}
return null;
}
function t(w, x, y) {
if (w && w.material) return { material: w.material, dn: d(w.dn, null), comprimento_m: d(w.comprimento_m, 0), conexoes: c(w.conexoes).slice(), trechos: [] };
if (!c(x).length || !y) return null;
var z = c(y.trechos).filter(function (B) { return x.indexOf(B.id) >= 0; });
if (!z.length) return null;
var A = c(y.conexoes).filter(function (B) { return B.ramos.length && B.ramos.every(function (C) { return x.indexOf(C) >= 0; }); })
.map(function (B) { return B.tipo === "te" ? "te_passagem_direta" : (B.tipo === "te_reducao" ? "reducao" : B.tipo); });
return { material: z[0].material, dn: z[0].dn, comprimento_m: z.reduce(function (B, C) { return B + C.comprimento; }, 0), conexoes: A, trechos: z.map(function (B) { return B.id; }) };
}
function u(w, x, y) {
var z = e();
w = w || {}; x = x || f().contexto();
var A = { status: "ok", vazao_m3h: null, Hg_m: null, perdaSuccao_m: null, perdaRecalque_m: null, AMT_m: null, NPSHd_m: null,
curvaSistema: [], escolha: null, ranking: [], verificacoes: [], avisos: [], premissas: [], passos: [] };
function B(qa, ra) { if (!A.premissas.some(function (sa) { return sa.item === qa; })) A.premissas.push({ item: qa, valor: ra, origem: "padrao_motor" }); }
function C(qa, ra, sa, ta, ua, va, wa, xa, ya) {
A.verificacoes.push({ id: "bo-v" + A.verificacoes.length, sistema: "recalque", alvo: qa, nome: ra, valor: sa, limite: ta, unidade: ua, eta: va, ok: wa,
status: wa === null ? "pendente" : (wa ? "ok" : "reprovado"), passos: xa || [], fonte: ya || null });
}
function D(qa, ra, sa, ta) { A.avisos.push({ id: "bo-" + A.avisos.length, sistema: "recalque", gravidade: qa, texto: ra, elementos: sa || [], corrigir: ta || null }); }
var E = z.agua(w.temperatura_C == null ? z.T_PADRAO_C : w.temperatura_C);
var F = g().criar(x, E, w.formulaPerda || "auto", B);
var G = d(w.horasFuncionamento, null);
if (G != null && G > l) {
x.pendencia("entrada.recalque.horasFuncionamento", "horas de funcionamento da bomba = " + G + " h/dia: maior que " + l + " h (um dia só tem " + l + " h); corrija rec.horasFuncionamento (0 < h ≤ " + l + ")", "recalque");
D("erro", "horas de funcionamento da bomba = " + G + " h/dia: maior que " + l + " h", [], { texto: "informar horas de funcionamento entre 0 e " + l + " h/dia" });
A.status = "pendente"; return A;
}
var H = d(w.vazao_m3h, null);
if (H == null && d(w.consumoDiario_L, null) != null && d(w.horasFuncionamento, null) > 0) {
H = d(w.consumoDiario_L, 0) / j / d(w.horasFuncionamento, 0);
A.passos.push("Q = consumo diário ÷ horas de funcionamento = " + h(d(w.consumoDiario_L, 0) / j) + " m³ ÷ " + w.horasFuncionamento + " h = " + h(H) + " m³/h");
}
if (H == null) { x.pendencia("entrada.recalque.vazao_m3h", "vazão de recalque não informada (vazao_m3h, ou consumoDiario_L + horasFuncionamento)", "recalque"); A.status = "pendente"; return A; }
A.vazao_m3h = H;
["nivelSuccao", "nivelChegada", "cotaBomba"].forEach(function (qa) { if (d(w[qa], null) == null) x.pendencia("entrada.recalque." + qa, "cota não informada", "recalque"); });
if (d(w.nivelSuccao, null) == null || d(w.nivelChegada, null) == null || d(w.cotaBomba, null) == null) { A.status = "pendente"; return A; }
var I = t(w.succao, w.trechosSuccao, y), J = t(w.recalque, w.trechosRecalque, y);
if (!I || !J) { x.pendencia("entrada.recalque." + (!I ? "succao" : "recalque"), "linha de " + (!I ? "sucção" : "recalque") + " não informada (trechos do modelo ou {material, dn, comprimento_m})", "recalque"); A.status = "pendente"; return A; }
A.linhas = { succao: I, recalque: J };
var K = { formula: "D = c · X^0,25 · √Q", coeficiente: null, horas: null, horasOrigem: null, X: null, Q_m3s: H / i, D_calc_m: null,
recalque: { material: J.material, dn: J.dn, origem: "informado" }, succao: { material: I.material, dn: I.dn, origem: "informado" }, fonte: null,
nota: "Forchheimer (literatura técnica — Macintyre/Azevedo Netto; fonte secundária). O coeficiente 1,3 é o que a ABNT NB-92/66 usava e está em uso corrente nos textos brasileiros; a tese de Zocoler (USP) atribui 1,46 (X em h/ano ÷ 8640) ao próprio Forchheimer." };
A.dimensionamento = K;
function L(qa) { var ra = p(), sa = ra && ra.MATERIAIS ? ra.MATERIAIS[qa] : null; return sa ? sa.dns.slice().sort(function (ta, ua) { return ta - ua; }) : []; }
function M(qa, ra, sa) { return F.di(qa, ra, sa) != null; }
if (J.dn == null || I.dn == null) {
var N = f().consulta("bombas.forchheimer", null, "coeficiente");
if (!N.ok) { x.consulta("bombas.forchheimer", null, "coeficiente", "recalque — DN"); x.pendencia("entrada.recalque.dn", "DN do recalque/sucção não informado e sem o coeficiente de Forchheimer (" + N.motivo + ")", "recalque"); A.status = "pendente"; return A; }
var O = d(x.consulta("bombas.forchheimer", null, "coeficiente", "recalque — DN").valor, null), P = d(w.horasFuncionamento, null);
K.coeficiente = O; K.fonte = N.fonte;
K.horas = P != null && P > 0 ? P : k; K.horasOrigem = P != null && P > 0 ? "entrada" : "padrão do motor";
if (K.horasOrigem !== "entrada") B("horas de funcionamento da bomba por dia (Forchheimer)", k + " h/dia (não informado em rec.horasFuncionamento)");
K.X = K.horas / l; K.D_calc_m = O * Math.sqrt(K.Q_m3s) * Math.pow(K.X, 0.25);
A.passos.push("Forchheimer: D = " + h(O) + " · X^0,25 · √Q = " + h(O) + " · (" + h(K.horas) + "/24)^0,25 · √(" + r(K.Q_m3s) + " m³/s) = " + q(K.D_calc_m * n) + " mm");
if (J.dn == null) {
var Q = L(J.material).filter(function (qa) { return M(J.material, qa, "recalque") && F.di(J.material, qa, "recalque") >= K.D_calc_m; });
if (!Q.length) { x.pendencia("entrada.recalque.dn", "nenhum DN comercial de " + J.material + " com diâmetro interno na tabela ≥ " + q(K.D_calc_m * n) + " mm", "recalque"); A.status = "pendente"; return A; }
J.dn = Q[0]; K.recalque.dn = J.dn; K.recalque.origem = "Forchheimer";
A.passos.push("DN do recalque = menor DN comercial cujo DIÂMETRO INTERNO é ≥ " + q(K.D_calc_m * n) + " mm = DN " + J.dn + " (DI " + q(F.di(J.material, J.dn, "recalque") * n) + " mm; " + J.material + ")");
} else A.passos.push("DN do recalque informado (DN " + J.dn + ") respeitado; Forchheimer indicaria D = " + q(K.D_calc_m * n) + " mm");
if (I.dn == null) {
var R = L(I.material).filter(function (qa) { return qa > J.dn && M(I.material, qa, "sucção"); });
I.dn = R.length ? R[0] : J.dn; K.succao.dn = I.dn; K.succao.origem = R.length ? "1 DN acima do recalque" : "igual ao recalque (sem DN maior na tabela)";
A.passos.push("DN da sucção = 1 DN comercial acima do recalque = DN " + I.dn);
}
} else A.passos.push("DN do recalque (" + J.dn + ") e da sucção (" + I.dn + ") informados: respeitados, só conferidos (velocidade, AMT, NPSH)");
K.recalque.di_mm = F.di(J.material, J.dn, "recalque") != null ? F.di(J.material, J.dn, "recalque") * n : null;
K.succao.di_mm = F.di(I.material, I.dn, "sucção") != null ? F.di(I.material, I.dn, "sucção") * n : null;
if (d(I.dn, 0) < d(J.dn, 0)) D("aviso", "DN da sucção (" + I.dn + ") menor que o do recalque (" + J.dn + "): a prática é a sucção um DN comercial acima do recalque (velocidade menor, NPSH melhor)", I.trechos, { texto: "usar DN " + J.dn + " ou maior na sucção" });
function S(qa, ra, sa) {
var ta = F.di(qa.material, qa.dn, sa); if (ta == null) return null;
var ua = ra * j / i, va = F.distribuida(ua, ta, qa.comprimento_m, qa.material, sa); if (!va) return null;
var wa = 0, xa = true, ya = [];
qa.conexoes.forEach(function (za) { var Aa = F.local(za, qa.material, qa.dn, va.J, va.v, sa); if (Aa) { wa += Aa.perda_m; ya.push(Aa); } else xa = false; });
if (!xa) return null;
return { hf: va.hf + wa, v: va.v, J: va.J, distribuida: va.hf, localizada: wa, conexoes: ya, passos: va.passos };
}
var T = S(I, H, "sucção"), U = S(J, H, "recalque");
var V = d(w.nivelChegada, 0) - d(w.nivelSuccao, 0), W = d(w.pressaoResidual_m, 0);
A.Hg_m = V;
if (!T || !U) { A.status = "pendente"; A.passos.push("pendente: perda de carga da " + (!T ? "sucção" : "recalque") + " sem tabela"); return A; }
A.perdaSuccao_m = T.hf; A.perdaRecalque_m = U.hf;
A.AMT_m = V + T.hf + U.hf + W;
A.passos.push("AMT = Hg + hf_s + hf_r + residual = " + h(V) + " + " + h(T.hf) + " + " + h(U.hf) + " + " + h(W) + " = " + h(A.AMT_m) + " m");
var X = z.pressaoAtmosferica(d(w.altitude_m, 0)), Y = d(w.nivelSuccao, 0) - d(w.cotaBomba, 0);
function Z(qa) { var ra = S(I, qa, "sucção"); return ra ? z.kpaParaM(X - E.pv_kpa, E.rho) + Y - ra.hf : null; }
A.NPSHd_m = Z(H);
A.passos.push("NPSHd = (p_atm − p_v)/ρg + h_s − hf_s = (" + h(X) + " − " + h(E.pv_kpa) + ") kPa/ρg " + (Y >= 0 ? "+ " : "− ") + h(Math.abs(Y)) + " − " + h(T.hf) + " = " + h(A.NPSHd_m) + " m (altitude " + d(w.altitude_m, 0) + " m, água a " + E.T + " °C)");
if (w.altitude_m == null) B("altitude do local (NPSH)", "não informada: nível do mar (o NPSHd real é MENOR em altitude — informe)");
if (!I.conexoes.some(function (qa) { return /crivo|protecao/.test(String(qa)); }))
D("aviso", "sucção sem dispositivo de proteção (crivo/válvula de pé) nas conexões: a perda dele não entra no NPSHd (NBR 5626:2020, 6.5.11.7)", I.trechos, { texto: "incluir \"valvula_pe_crivo\" nas conexões da sucção" });
var _ = f().consulta("bombas.minimo", null, "valor"), $ = d(w.quantidadeBombas, null);
if (!_.ok) { x.consulta("bombas.minimo", null, "valor", "recalque"); C("bombas", "número de bombas (6.5.11.2)", $, null, "un", null, null, ["pendente: " + _.motivo], null); }
else {
var aa = d(x.consulta("bombas.minimo", null, "valor", "recalque").valor, 0);
if ($ == null) { x.pendencia("entrada.recalque.quantidadeBombas", "número de bombas não informado (a NBR 5626:2020, 6.5.11.2, pede no mínimo " + aa + " independentes)", "recalque");
C("bombas", "número de bombas (6.5.11.2)", null, aa, "un", null, null, ["pendente: informe entrada.recalque.quantidadeBombas"], _.fonte); }
else { var ba = $ >= aa; C("bombas", "número de bombas (6.5.11.2)", $, aa, "un", aa / $, ba, [$ + " bomba(s) ≥ " + aa + " independentes (uma reserva)"], _.fonte);
if (!ba) D("erro", "recalque com " + $ + " bomba(s): a NBR 5626:2020 (6.5.11.2) pede no mínimo " + aa + " independentes", [], { texto: "prever " + aa + " bombas (uma de reserva)" }); }
}
[["sucção", T, "bombas.velocidade.succao_maxima"], ["recalque", U, "bombas.velocidade.recalque_maxima"]].forEach(function (qa) {
var ra = !f().consulta(qa[2], null, "valor").ok && f().consulta("af.velocidade.maxima", null, "valor").ok;
var sa = x.consulta(ra ? "af.velocidade.maxima" : qa[2], null, "valor", "recalque — velocidade na " + qa[0]);
if (!sa.ok) C(qa[0], "velocidade na " + qa[0], qa[1].v, null, "m/s", null, null, ["pendente: " + sa.motivo], null);
else { var ta = d(sa.valor, 0); C(qa[0], "velocidade na " + qa[0], qa[1].v, ta, "m/s", qa[1].v / ta, qa[1].v <= ta, ["v = " + h(qa[1].v) + " m/s " + (qa[1].v <= ta ? "≤" : ">") + " " + h(ta) + " m/s" + (ra ? " (NBR 5626:2020, 6.8.3, NOTA: velocidade média de 3 m/s; critério do projetista contra ruído e golpe)" : "")], sa.fonte);
if (qa[1].v > ta) D("erro", "velocidade na " + qa[0] + " de " + h(qa[1].v) + " m/s acima de " + h(ta) + " m/s", (qa[0] === "sucção" ? I : J).trechos, { texto: "aumentar o DN da " + qa[0] }); }
});
var ca = [];
function da(qa, ra) { return qa.conexoes.some(function (sa) { return ra.test(String(sa)); }); }
[{ linha: "recalque", L: J, re: /retencao/, peca: "válvula de retenção", cx: "valvula_retencao" }, { linha: "recalque", L: J, re: /registro/, peca: "registro", cx: "registro_gaveta" },
{ linha: "sucção", L: I, re: /registro/, peca: "registro", cx: "registro_gaveta" }].forEach(function (qa) {
var ra = da(qa.L, qa.re); ca.push({ linha: qa.linha, peca: qa.peca, naLista: ra });
if (!ra) D("aviso", "linha de " + qa.linha + " sem " + qa.peca + " na lista de peças: a perda dele não entra na AMT e a instalação fica sem ele", qa.L.trechos, { texto: "incluir \"" + qa.cx + "\" nas conexões da " + qa.linha });
});
var ea = { kgf: 98.0665, vertical: 4, horizontal: 14 }, fa = A.AMT_m != null && da(J, /retencao/) ? z.mParaKpa(A.AMT_m, E.rho) : null;
if (fa != null && fa > ea.vertical * ea.kgf) {
var ga = fa <= ea.horizontal * ea.kgf; K.retencaoPressao = { p_kpa: fa, vertical_kpa: ea.vertical * ea.kgf, horizontal_kpa: ea.horizontal * ea.kgf };
D("aviso", "a retenção do recalque recebe " + h(fa) + " kPa: passa dos " + h((ga ? ea.vertical : ea.horizontal) * ea.kgf) + " kPa que a válvula de retenção " + (ga ? "vertical" : "horizontal") + " de latão aguenta (catálogo Docol, págs. 247 e 248)", J.trechos,
{ texto: ga ? "usar a válvula de retenção horizontal (até " + h(ea.horizontal * ea.kgf) + " kPa) ou outro modelo com pressão de serviço maior na ficha" : "escolher no catálogo do fabricante uma válvula de retenção com pressão de serviço maior" });
}
K.pecas = ca; K.velocidadeRecalque_ms = U.v; K.velocidadeSuccao_ms = T.v; K.AMT_m = A.AMT_m; K.NPSHd_m = A.NPSHd_m;
(function () {
var qa = J.material, ra = F.di(qa, J.dn, "recalque — golpe"), sa = f().consulta("ind.material.elasticidade", { material: qa }, "E_GPa"), ta = !sa.ok ? f().consulta("af.golpe.allievi_k", { material: qa }, "k") : { ok: false };
if (!sa.ok) { var ua = f().consulta("af.golpe.elasticidade_polimeros", { material: qa }, "E_GPa"); if (ua.ok) { sa = ua; ta = { ok: false }; } }
if (ra == null || (!sa.ok && !ta.ok)) { A.passos.push("golpe no recalque (informativo): não calculado — falta " + (ra == null ? "diâmetro interno" : "módulo de elasticidade ou k de Allievi de " + qa)); return; }
var va = (J.dn / n - ra) / 2, wa = sa.ok ? z.celeridade(z.moduloAgua(), E.rho, ra, d(sa.valor, 0) * m, va) : z.celeridadeAllievi(d(ta.valor, 0), ra, va);
var xa = z.golpe(E.rho, wa, U.v, J.comprimento_m, 0), ya = xa.dp_Pa / o, za = f().consulta("af.golpe.sobrepressao_max", null, "valor"), Aa = za.ok ? d(za.valor, null) : null;
K.golpeRecalque = { a_ms: wa, L_m: J.comprimento_m, tCritico_s: xa.tCritico, dp_kpa: ya, limite_kpa: Aa, informativo: true };
A.passos.push("golpe no recalque (parada da bomba, informativo, pior caso): " + (sa.ok ? "Korteweg" : "Allievi k = " + h(d(ta.valor, 0))) + " a = " + h(wa) + " m/s; 2L/a = " + q(xa.tCritico) + " s; Joukowsky Δp = ρ·a·v = " + h(ya) + " kPa" + (Aa != null ? (ya <= Aa ? " ≤ " : " > ") + h(Aa) + " kPa (limite de sobrepressão da NBR 5626:2020, 6.9.6)" : ""));
var Ba = z.mParaKpa(A.AMT_m, E.rho), Ca = Ba + ya, Da = g().pressaoServico(qa, E.T, x, "recalque — classe de pressão do tubo");
if (Da && Da.ok === true) {
K.golpeRecalque.pOperacao_kpa = Ba; K.golpeRecalque.pLinha_kpa = Ca; K.golpeRecalque.ps_kpa = Da.ps_kpa;
A.passos.push("linha de recalque na parada da bomba (aviso, não reprova): AMT " + h(Ba) + " kPa + Δp " + h(ya) + " kPa = " + h(Ca) + " kPa " + (Ca <= Da.ps_kpa ? "≤" : ">") + " pressão de serviço do tubo " + h(Da.ps_kpa) + " kPa (" + Da.passos[0] + ")");
if (Ca > Da.ps_kpa) D("aviso", "recalque: AMT + golpe da parada da bomba = " + h(Ca) + " kPa > " + h(Da.ps_kpa) + " kPa (pressão de serviço do " + qa + ")", J.trechos, { texto: "válvula de retenção de fechamento rápido (com mola) ou dispositivo anti-golpe no recalque, ou tubo de classe de pressão maior" });
} else A.passos.push("linha de recalque × classe de pressão do tubo: não conferida (pressão de serviço de " + qa + " não tabelada para este tubo); conferir no catálogo do fabricante");
if (Aa != null && ya > Aa) D("aviso", "golpe na parada da bomba (pior caso, informativo): " + h(ya) + " kPa > " + h(Aa) + " kPa no recalque", J.trechos, { texto: "válvula de retenção de fechamento lento (ou amortecedor), aumentar o DN do recalque ou a vazão de projeto menor" });
})();
var ha = c(w.bombas), ia = [0, H, 2 * H];
ha.forEach(function (qa) { c(qa.curva).forEach(function (ra) { ia.push(d(ra.q_m3h, 0)); }); });
ia = ia.filter(function (qa, ra, sa) { return sa.indexOf(qa) === ra; }).sort(function (qa, ra) { return qa - ra; });
function ja(qa) { if (!(qa > 0)) return V + W; var ra = S(I, qa, "sucção"), sa = S(J, qa, "recalque"); return ra && sa ? V + W + ra.hf + sa.hf : null; }
A.curvaSistema = ia.map(function (qa) { return { q_m3h: qa, h_m: ja(qa) }; });
var ka = f().consulta("bombas.npsh.margem", null, "valor"), la = null, ma = null;
if (ka.ok) { la = d(x.consulta("bombas.npsh.margem", null, "valor", "recalque").valor, null); ma = ka.fonte; }
else if (d(w.margemNpsh_m, null) != null) { la = d(w.margemNpsh_m, 0); A.premissas.push({ item: "margem de NPSH", valor: la + " m", origem: "entrada" }); }
else x.consulta("bombas.npsh.margem", null, "valor", "recalque — NPSH");
var na = 1e-6;
ha.forEach(function (qa) {
var ra = c(qa.curva), sa = { id: qa.id, nome: qa.nome, fabricante: qa.fabricante, potencia_cv: d(qa.potencia_cv, null), q_op: null, h_op: null, npshr: null, npshd: null, aprovada: false, motivos: [] };
if (ra.length < 2) { sa.motivos.push("curva com menos de 2 pontos"); A.ranking.push(sa); return; }
var ta = Math.max.apply(null, ra.map(function (Da) { return d(Da.q_m3h, 0); })), ua = Math.min.apply(null, ra.map(function (Da) { return d(Da.q_m3h, 0); }));
function va(Da) { var Ea = s(ra, Da, "q_m3h", "h_m"), Fa = ja(Da); return Ea == null || Fa == null ? null : Ea - Fa; }
var wa = ua, xa = ta, ya = va(wa), za = va(xa);
if (ya == null || za == null) { sa.motivos.push("curva do sistema pendente"); A.ranking.push(sa); return; }
if (ya < 0) { sa.motivos.push("não vence a altura do sistema nem na vazão mínima da curva (" + h(s(ra, wa, "q_m3h", "h_m")) + " m < " + h(ja(wa)) + " m)"); A.ranking.push(sa); return; }
if (za > 0) { sa.q_op = xa; sa.motivos.push("opera além do fim da curva do catálogo (ponto fora da faixa)"); }
else { while (xa - wa > na) { var Aa = (wa + xa) / 2; if (va(Aa) > 0) wa = Aa; else xa = Aa; } sa.q_op = (wa + xa) / 2; }
sa.h_op = s(ra, sa.q_op, "q_m3h", "h_m");
sa.npshd = Z(sa.q_op);
sa.npshr = c(qa.npshr).length ? s(qa.npshr, sa.q_op, "q_m3h", "npshr_m") : null;
var Ba = sa.q_op >= H - na;
if (!Ba) sa.motivos.push("vazão no ponto de operação " + h(sa.q_op) + " m³/h < " + h(H) + " m³/h pedidos");
var Ca = null;
if (sa.npshr == null) sa.motivos.push("NPSH requerido fora da curva do catálogo");
else if (la == null) sa.motivos.push("margem de NPSH pendente");
else { Ca = sa.npshd >= sa.npshr + la; if (!Ca) sa.motivos.push("cavita: NPSHd " + h(sa.npshd) + " m < NPSHr " + h(sa.npshr) + " + margem " + h(la) + " m"); }
if (za > 0) Ba = false;
sa.aprovada = Ba && Ca === true;
A.ranking.push(sa);
});
var oa = A.ranking.filter(function (qa) { return qa.aprovada; }).sort(function (qa, ra) { return (qa.potencia_cv == null || ra.potencia_cv == null ? 0 : qa.potencia_cv - ra.potencia_cv) || (qa.q_op - ra.q_op); });
A.escolha = oa[0] || null;
if (ha.length) {
if (A.escolha) C(A.escolha.id, "bomba escolhida", A.escolha.q_op, H, "m³/h", H / A.escolha.q_op, true,
["ponto de operação: Q = " + h(A.escolha.q_op) + " m³/h, H = " + h(A.escolha.h_op) + " m; NPSHd " + h(A.escolha.npshd) + " m ≥ NPSHr " + h(A.escolha.npshr) + " + " + h(la) + " m"], ma);
else { C("bomba", "bomba escolhida", null, H, "m³/h", null, la == null ? null : false, A.ranking.map(function (qa) { return qa.nome + ": " + qa.motivos.join("; "); }), ma);
D("erro", "nenhuma bomba do catálogo atende Q = " + h(H) + " m³/h e AMT = " + h(A.AMT_m) + " m", [], { texto: "ampliar o catálogo, aumentar o DN do recalque (baixa a AMT) ou rebaixar a bomba (NPSH)" }); }
}
var pa = A.verificacoes.map(function (qa) { return qa.status; });
A.status = pa.indexOf("reprovado") >= 0 ? "reprovado" : (pa.indexOf("pendente") >= 0 ? "pendente" : "ok");
return A;
}
var v = { VERSAO: 1, calcular: u, interp: s, linha: t };
a.HidBombas = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
