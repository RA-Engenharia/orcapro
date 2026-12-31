/*RA:641a468fb32d131aa7d5a3798ebb5a9c:5b2036aaca6b890dbe5b0b07192b381d*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c() { var v = b("MadMemorial", "./madmemorial.js"); return v && v._i ? v._i : null; }
function d() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function e(v) { return Array.isArray(v) ? v : []; }
function f(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
function g(v, w) { if (v == null || v === "") return w; var x = Number(v); return isFinite(x) ? x : w; }
function h(v) { return typeof v === "number" && isFinite(v); }
var i = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
var j = "Conferido no texto da norma; a RA precisa do exemplar próprio. Os critérios marcados “norma-lida” foram conferidos na NBR 6118:2023 e na Emenda 1:2026, cuja cópia é de uso exclusivo de terceiro: o memorial não reproduz o nome do titular do exemplar.";
function k(v, w) {
if (!v || w === "laje-sem-calculo") return true;
if (v.ok === false || v.atende !== true || v.incompleto === true) return true;
if (w === "pilar" && !v.armadura) return true;
return false;
}
function l(v) {
var w = f(v.an), x = f(v.dv), y = f(v.dp), z = [], A = {};
e(x.vigas).forEach(function (B) { if (k(B, "viga")) z.push({ tipo: "viga", nome: B.marca || B.id }); });
e(y.pilares).forEach(function (B) { if (k(B, "pilar")) z.push({ tipo: "pilar", nome: B.marca || B.id }); });
e(v.lajes).forEach(function (B) { A[String(f(B.res).id)] = 1; if (k(B.res, "laje")) z.push({ tipo: "laje", nome: f(B.res).marca || f(B.res).id }); });
e(w.modelo && w.modelo.lajes).forEach(function (B) { if (!A[String(B.id)]) z.push({ tipo: "laje-sem-calculo", nome: B.marca || B.id }); });
return z;
}
function m(v, w, x) { return "memorial-calculo-estrutural" + (x ? "-NAO-LIBERADO" : "") + "." + (w || "html"); }
function n(v) {
var w = String(v == null ? "" : v).toLowerCase(); if (w.normalize) w = w.normalize("NFD").replace(/[̀-ͯ]/g, "");
if (/unifamiliar/.test(w)) return "unifamiliar";
if (/multifamiliar/.test(w)) return "multifamiliar";
if (/comercial/.test(w)) return "comercial";
if (/agricola/.test(w)) return "agricola";
return "outro";
}
function o(v) {
v = v || {};
var w = g(v.nPavimentos, NaN), x = n(v.uso), y, z;
if (!(w >= 1)) { y = "CC3"; z = "número de pavimentos habitáveis não informado: na dúvida, CC3 (5.3.3)"; }
else if (x === "unifamiliar" && w <= 2) { y = "CC1"; z = "edifício residencial unifamiliar com até dois pavimentos habitáveis (Tabela 5.1)"; }
else if (x === "agricola") { y = "CC1"; z = "edifício agrícola normalmente não ocupado permanentemente por pessoas (Tabela 5.1)"; }
else if ((x === "multifamiliar" || x === "comercial") && w <= 5) { y = "CC2"; z = "edifício residencial multifamiliar ou comercial com até cinco pavimentos habitáveis (Tabela 5.1)"; }
else if ((x === "multifamiliar" || x === "comercial") && w > 5) { y = "CC3"; z = "edifício residencial ou comercial com mais de cinco pavimentos habitáveis (Tabela 5.1)"; }
else if (x === "unifamiliar") { y = "CC3"; z = "unifamiliar com mais de dois pavimentos habitáveis não consta como CC1 nem CC2: na dúvida, CC3 (5.3.3)"; }
else { y = "CC3"; z = "uso fora dos casos de CC1 e CC2: demais casos e, na dúvida, CC3 (5.3.3)"; }
return { cc: y, motivo: z, nPavimentos: w, uso: x, atp: "obrigatória (5.3.1)", dispensa: y !== "CC3",
dispensaTexto: y === "CC3" ? "NÃO há dispensa da ATP em CC3." : "A ATP só pode ser dispensada em CC1 e CC2, por comum acordo entre o projetista e o contratante, formalizado e integrante da documentação do projeto (5.3.5)." };
}
function p(v, w) {
var x = v && v.motor; if (!x || !x.an) return null;
var y = { an: x.an, dv: x.dv, dp: x.dp, lajes: e(x.lajes), projeto: { fck: v.fck, caa: v.caa, permitirPilar12: v.permitirPilar12 === true, memorialPilar12: v.memorialPilar12 || null, nPavimentos: e(x.an.modelo && x.an.modelo.niveis).length || null }, assinaturaModelo: v.assinaturaModelo || null };
var z = a.ConcEdita;
if (z && !(w && w.semFerros) && a.localStorage) { var A = z.aplicar(y, z.ler(a.localStorage, z.obraAtual())); y = A.pac; y.ferros = { aplicados: A.aplicados, ignorados: A.ignorados }; }
return y;
}
function q(v) {
if (v.det) return v.det;
var w = b("ConcDetalhe", "./concdetalhe.js"); if (!w) return null;
var x = e(v.lajes).map(function (y) { return { res: y.res, g: y.lm ? w.gDeLajeModelo(v.an, y.lm) : null }; }).filter(function (y) { return y.g; });
return w.detalharDeAnalise(v.an, v.dv, v.dp, x, { caa: f(v.projeto).caa });
}
var r = [
{ id: "objeto", titulo: "Objeto e identificação do projeto" },
{ id: "normas", titulo: "Normas e ressalva do exemplar" },
{ id: "premissas", titulo: "Premissas e materiais" },
{ id: "cc", titulo: "Classe de consequência e avaliação técnica de projeto (ATP)" },
{ id: "acoes", titulo: "Ações e combinações" },
{ id: "analise", titulo: "Análise estrutural: γz, desaprumo e 15.7.3" },
{ id: "vigas", titulo: "Vigas" },
{ id: "lajes", titulo: "Lajes" },
{ id: "pilares", titulo: "Pilares" },
{ id: "detalhe", titulo: "Detalhamento e tabela de aço" },
{ id: "pendencias", titulo: "Pendências, decisões do produto e itens sem fonte" },
{ id: "conferencias", titulo: "Conferências internas" },
{ id: "termo", titulo: "Responsabilidade técnica" }
];
function s(v, w) {
w = w || {};
var x = c(); if (!x) return { ok: false, motivo: "O documento padrão RA (madmemorial.js) não carregou.", html: "" };
if (!v || !v.an || !v.an.ok) return { ok: false, motivo: "Sem resultado do cálculo (rode o Calcular antes).", html: "" };
if (v.assinaturaModelo && w.assinaturaAtual && v.assinaturaModelo !== w.assinaturaAtual) return { ok: false, antigo: true, motivo: "O modelo mudou depois do Calcular: o memorial seria de um cálculo antigo. Recalcule a estrutura (Calcular) e gere o memorial de novo.", html: "" };
x.reset();
var y = d(), z = b("ConcViga", "./concviga.js"), A = v.an, B = f(v.dv), C = f(v.dp), D = f(v.projeto), E = q(v), F = new x.Doc();
var G = x.esc, H = x.br, I = x.un, J = x.td, K = x.trw, L = x.thn, M = x.caixa, N = x.ph, O = x.plural;
var P = f(w.obra), Q = f(w.documento), R = f(w.responsavel), S = f(w.bimManager), T = f(w.contratanteAssinatura), U = f(w.logos);
var V = { rp: R, obraNome: P.nome || "[OBRA]", num: Q.numero || "", rev: Q.revisao || "R00", data: x.dataTxt(Q.data) };
var W = g(D.fck, g(A.modelo && A.modelo.fck, 25)), X = g(D.caa, 2), Y = z ? z.material(W, undefined, {}) : { ok: false };
var Z = D.nPavimentos != null ? D.nPavimentos : e(A.modelo && A.modelo.niveis).length, _ = o({ nPavimentos: Z, uso: D.uso });
var $ = e(B.vigas), aa = e(C.pilares), ba = e(v.lajes), ca = e(A.modelo && A.modelo.lajes);
var da = A.cargas && A.cargas.totais ? A.cargas.totais : {}, ea = {}, fa = l(v), ga = 0;
function ha(La, Ma, Na, Oa) { return F.tab(La, Ma, Na, Oa); }
function ia(La) { return x.situ(La); }
function ja(La) { La = e(La); return La.length ? "<ul>" + La.map(function (Ma) { return "<li>" + G(Ma) + "</li>"; }).join("") + "</ul>" : ""; }
function ka(La, Ma) { return ha(La, [L("Item"), "Valor"], Ma.map(function (Na) { return K([J(G(Na[0])), J(Na[1])]); }), { classe: "ficha" }); }
function la() {
var La = "<p>Este memorial reúne, num só documento, o cálculo de apoio da estrutura de concreto armado lançada no modelo: análise do pórtico (C1), vigas (C2), lajes (C3), pilares (C4) e detalhamento das armaduras com a tabela de aço (C5). Os números abaixo são os resultados dos motores, copiados sem reescrita.</p>";
La += M("<b>" + G(i) + ".</b> O documento NÃO substitui a revisão e a assinatura do responsável técnico, nem as plantas de fôrma e de armação (pranchas: fase C8).", "alerta");
La += ka("Identificação", [["Obra", N(P.nome, "OBRA")], ["Endereço", N([P.endereco, P.cidade].filter(Boolean).join(" — "), "ENDEREÇO")], ["Contratante", N(P.contratante, "CONTRATANTE")], ["Proprietário", N(P.proprietario, "PROPRIETÁRIO")],
["Documento", N(V.num, "Nº DO DOCUMENTO") + " " + G(V.rev) + " — " + G(V.data)], ["Pavimentos no modelo", H(e(A.modelo && A.modelo.niveis).length, 0)],
["Peças calculadas", O($.length, "viga", "vigas") + ", " + O(aa.length, "pilar", "pilares") + ", " + O(ba.length, "laje maciça", "lajes maciças") + " (de " + H(ca.length, 0) + " lajes do modelo)"]]);
return La;
}
function ma() {
var La = f(y && y.normas), Ma = [];
["NBR6118", "NBR6120", "NBR6123", "N7480"].forEach(function (Oa) { var Pa = La[Oa]; if (Pa) Ma.push(K([J(G(Pa.titulo)), J(G(Pa.vigente || "—")), J(G(Pa.lida || "—"))])); });
Ma.push(K([J("ABNT NBR 8681 — Ações e segurança nas estruturas"), J("conforme a biblioteca técnica"), J("NÃO aberta: combinações pelos γ e ψ da 6118 (Tabelas 11.1 e 11.2) — pendência")]));
var Na = ha("Normas, edição vigente e o que foi lido", ["Norma", "Vigente", "Lida / situação"], Ma, { classe: "normas" });
Na += M("<b>Ressalva do exemplar.</b> " + G(j), "alerta");
Na += "<p>Fontes de literatura aberta (Bastos, UNESP; Carvalho e Paccola, EESC-USP): usadas só onde a norma não fixa o número, sempre marcadas como tal na seção 11.</p>";
return Na;
}
function na() {
var La = (function () { var Pa = b("ConcDados", "./concdados.js"); return Pa && Pa.criterios && Pa.criterios.vidaUtilAnos ? Pa.criterios.vidaUtilAnos.valor : 50; })();
var Ma = z ? z.cobrimento(X, W, false) : null, Na = y ? (y.v("lajeCobrimentoCAAmm", [20, 25, 35, 45])[Math.max(1, Math.min(4, Math.round(X))) - 1] / 10) : null;
var Oa = ka("Materiais e durabilidade", [["Classe de agressividade ambiental (CAA)", "CAA " + H(X, 0) + " (Tabela 6.1)"], ["Concreto", "C" + H(W, 0) + " — fck = " + I(W, 0, "MPa") + (Y.ok ? "; fcd = " + I(Y.fcd * 10, 2, "MPa") + "; fctm = " + I(Y.fctm * 10, 2, "MPa") + "; Ecs = " + I(Y.Ecs * 10, 0, "MPa") : "")],
["Aço", "CA-50 (fyk = " + (Y.ok ? I(Y.fyk, 0, "MPa") + "; fyd = " + I(Y.fyd * 10, 1, "MPa") : "—") + ") nas barras; CA-60 de 5 mm nos estribos. fyk SEM FONTE (NBR 7480 fora da biblioteca)"],
["Coeficientes", Y.ok ? "γc = " + H(Y.gammaC, 2) + "; γs = " + H(Y.gammaS, 2) : "—"], ["Vida útil de projeto", H(La, 0) + " anos (Em1:2026, 6.2.4)"],
["Cobrimento nominal — vigas e pilares", Ma != null ? I(Ma * 10, 0, "mm") + " (Tabela 7.2, CAA " + H(X, 0) + ", com a redução de 5 mm por fck acima do mínimo da Tabela 7.1 quando couber)" : "—"],
["Cobrimento nominal — lajes", Na != null ? I(Na * 10, 0, "mm") + " (Tabela 7.2)" : "—"], ["Agregado", N(A.modelo && A.modelo.material && A.modelo.material.agregado, "AGREGADO") + " (módulo de elasticidade)"]]);
Oa += "<p>Modelo: pilares engastados na fundação (sem interação solo-estrutura), eixo da viga no nível do pavimento, lajes distribuindo a carga às vigas pelas tabelas de Bares/charneiras. Premissas do modelo registradas pelo C1:</p>" + ja(A.premissas);
if (D.permitirPilar12) Oa += M("<b>Opção do projeto ligada:</b> pilar de 12 a 14 cm (fora da NBR 6118:2023, 13.2.3) — decisão do responsável técnico; ver a seção 9.", "alerta");
return Oa;
}
function oa() {
var La = M("<b>Classe de consequência: " + _.cc + "</b> — " + G(_.motivo) + " (" + G(H(_.nPavimentos, 0)) + " pavimento(s) habitável(is); uso: " + G(_.uso) + ").", _.cc === "CC3" ? "alerta" : "");
La += ha("Classes de consequência (NBR 6118:2023/Em1:2026, Tabela 5.1)", ["Classe", "Casos típicos (resumo da Tabela 5.1)"], [
K([J("<b>CC1</b>"), J("Edifícios residenciais unifamiliares com até dois pavimentos habitáveis; edifícios agrícolas normalmente não ocupados permanentemente por pessoas.")], _.cc === "CC1" ? "tot" : ""),
K([J("<b>CC2</b>"), J("Edifícios residenciais multifamiliares e comerciais com até cinco pavimentos habitáveis; muros de contenção até 2,5 m; pequenas reformas sem eliminação de pilares e acréscimos de carga de até 5 %.")], _.cc === "CC2" ? "tot" : ""),
K([J("<b>CC3</b>"), J("Demais casos: edifícios residenciais e comerciais com mais de cinco pavimentos, estruturas especiais (obras industriais, pontes, galpões de grande porte etc.). Havendo dúvida, adotar CC3 (5.3.3).")], _.cc === "CC3" ? "tot" : "")], { classe: "ficha" });
La += M("<b>ATP — avaliação técnica de projeto: OBRIGATÓRIA (5.3.1).</b> Deve ser realizada antes da construção, por profissional habilitado e independente do projetista (5.3.6), que emite parecer integrante do projeto (5.3.9). Em CC1 e CC2 o avaliador analisa este memorial e revisa os cálculos; em CC3 desenvolve modelos e análises independentes (5.3.4-b). " + G(_.dispensaTexto) + " O autor do projeto deve alertar o contratante sobre a obrigatoriedade da ATP e este informar quem é o responsável por ela (5.3.10).", "alerta");
La += "<p class=\"nota\">Fonte: NBR 6118:2023/Em1:2026, 5.3 e Tabela 5.1 (Em1 PDF 5 a 7, p. 1 a 3). " + G(j) + "</p>";
return La;
}
function pa() {
var La = "<p>Cargas do C1 (valores característicos totais do modelo, em kN): peso próprio, revestimentos, alvenaria sobre vigas/lajes e sobrecarga de uso (NBR 6120:2019, por ambiente). Vento (NBR 6123): " + G((A.cargas && A.cargas.vento && A.cargas.vento.status) || "—") + ".</p>";
La += ha("Totais das ações permanentes e variáveis do modelo", [L("Caso"), L("Total (kN)")], ["PP", "REV", "ALV", "SC"].filter(function (Ma) { return h(da[Ma]); }).map(function (Ma) { return K([J(G({ PP: "PP — peso próprio", REV: "REV — revestimentos", ALV: "ALV — alvenaria", SC: "SC — sobrecarga de uso" }[Ma])), J(H(da[Ma], 2), "n")]); }), { classe: "compacta" });
La += ha("Combinações (NBR 6118 11.8; γ e ψ das Tabelas 11.1 e 11.2)", ["Combinação", "Nome", "Tipo", "Fonte"], e(A.combinacoes).map(function (Ma) { return K([J(G(Ma.id)), J(G(Ma.nome)), J(G(Ma.tipo)), J(G(Ma.norma || ""))]); }), { classe: "compacta" });
La += ja(e(A.cargas && A.cargas.premissas).slice(0, 12));
return La;
}
function qa() {
var La = "", Ma = e(A.gammaZ), Na = f(A.cargas && A.cargas.desaprumo);
La += ha("γz por combinação (NBR 6118 15.5.3)", ["Combinação", "Nome", L("M1 (kN·m)"), L("ΔM (kN·m)"), L("γz"), "Nós fixos", "γz aplicável"], Ma.map(function (Oa) { return K([J(G(Oa.combinacao)), J(G(Oa.nome)), J(H(Oa.M1, 2), "n"), J(H(Oa.dM, 2), "n"), J(H(Oa.gammaZ, 4), "n"), J(ia(Oa.nosFixos)), J(Oa.aplicavel ? "sim" : "não (informativo)")]); }), { classe: "compacta", vazio: "γz não calculado (sem combinação com ação horizontal)." });
La += "<p>Desaprumo global (11.3.3.4.1, Em1:2026 Fig. 11.1: θ1 = 1/(100·√H), 1/300 ≤ θ1 ≤ 1/200; θa = θ1·√((1 + 1/n)/2)): " + (Na.status === "calculado" ? "H = " + I(Na.H, 2, "m") + "; n = " + H(Na.n, 0) + " prumadas; θ1 = " + H(Na.theta1, 5) + " rad; θa = " + H(Na.thetaA, 5) + " rad" : G(String(Na.status || "—") + (Na.motivo ? " — " + Na.motivo : ""))) + ".</p>";
La += M("<b>15.7.3 (Em1:2026):</b> " + (e(A.avisos).filter(function (Oa) { return /15\.7\.3/.test(Oa); })[0] ? G(e(A.avisos).filter(function (Oa) { return /15\.7\.3/.test(Oa); })[0]) : "edificação com quatro pavimentos ou mais: sem este aviso."), "alerta");
La += "<p>Avisos da análise:</p>" + ja(A.avisos) + (e(A.pendencias).length ? "<p>Pendências da análise:</p>" + ja(A.pendencias) : "");
return La;
}
function ra() {
var La = $.map(function (Qa) {
var Ra = f(Qa.tramos && Qa.tramos[0]), Sa = f(Ra.entrada), Ta = f(Ra.trechos), Ua = f(f(Ra.cisalhamento).meio).estribo, Va = f(Ra.els), Wa = Qa.ok !== false && Ra.ok !== false, Xa = k(Qa, "viga"), Ya = Va.flecha && Va.flecha.ok ? Va.flecha.razao : null;
function Za(_a) { return _a && _a.barras ? G(_a.barras.texto) : "—"; }
return K([J(G(Qa.marca || Qa.id)), J(H(Sa.bw, 0) + "×" + H(Sa.h, 0), "n"), J(H(g(Sa.L, NaN) / 100, 2), "n"), J(Za(Ta.positivo)), J(Za(Ta.negEsq) + " / " + Za(Ta.negDir)), J(Ua ? "φ " + H(Ua.phi, 1) + " c/" + H(Ua.s, 1) : "—"),
J(h(Ya) ? (Ya > 1 + 1e-9 ? '<span class="falha">' + H(Ya, 2) + "</span>" : H(Ya, 2)) : "—", "n"), J(Wa ? H(Ra.aproveitamento, 2) : "—", "n"), J(Wa ? G(Ra.governa || "") : G(Ra.motivo || Qa.avisos && Qa.avisos[0] || "sem cálculo")), J(ia(!Xa))], Xa ? "linha-falha" : "");
});
var Ma = $.filter(function (Qa) { return k(Qa, "viga"); }).length;
var Na = "<p>Dimensionamento do C2 (flexão ELU, As,mín/As,máx, cisalhamento modelo I, decalagem, ancoragem, flecha com Branson e fluência, fissuração). Aproveitamento = maior razão ação/resistência (≤ 1 atende). " + (Ma ? "<b>" + O(Ma, "viga não atende", "vigas não atendem") + " ou ficou incompleta(s) (linhas em vermelho).</b>" : "Todas as vigas atendem.") + "</p>";
Na += ha("Vigas — resultado por elemento (kN, cm)", ["Marca", L("b×h (cm)"), L("Vão (m)"), "Positiva", "Negativas (esq / dir)", "Estribo", L("Flecha η"), L("Aprov."), "Governa", "Situação"], La, { classe: "compacta", vazio: "Sem vigas no resultado." });
var Oa = y && y.criterios && y.criterios.apoioIntermediarioSemFsdEm1;
if (Oa) Na += M("<b>Armadura no apoio (Em1:2026, 18.3.2.4, " + G(String(Oa.pagina).replace("Em1 ", "")) + ").</b> A alínea b) (Fsd = MSd/z + (aℓ/d)·VSd + NSd, para a ancoragem da diagonal comprimida) vale “em apoios extremos”; no apoio intermediário valem a alínea a) (armadura do momento positivo, se houver) e a c) (1/3 ou 1/4 de As,vão, “em apoios extremos e intermediários”). Conferido no texto da Emenda, " + G(String(Oa.pagina).replace("Em1 ", "")) + "; a RA precisa do exemplar próprio.", "neutra");
var Pa = []; $.forEach(function (Qa) { e(Qa.avisos).slice(0, 2).forEach(function (Ra) { Pa.push((Qa.marca || Qa.id) + ": " + Ra); }); });
if (Pa.length) Na += "<p>Avisos do C2 (primeiros de cada viga):</p>" + ja(Pa.slice(0, 30));
return Na;
}
function sa() {
var La = {}; ba.forEach(function (Pa) { La[String(f(Pa.res).id)] = 1; });
var Ma = ba.map(function (Pa) {
var Qa = f(Pa.res), Ra = f(Qa.entrada), Sa = f(Qa.cargas), Ta = Qa.ok !== false, Ua = k(Qa, "laje"), Va = Qa.flecha && Qa.flecha.ok ? Qa.flecha.razao : null;
var Wa = e(Qa.armaduras).filter(function (Xa) { return Xa.ok && Xa.barras; }).map(function (Xa) { return G(Xa.id + ": " + Xa.barras.texto); }).join("<br>");
return K([J(G(Qa.marca || Qa.id)), J(G(Qa.tipoLaje || "—")), J(H(Ra.lx, 2) + "×" + H(Ra.ly, 2), "n"), J(H(Ra.h, 0), "n"), J(H(Sa.g, 2) + " + " + H(Sa.q, 2), "n"), J(Wa || "—"), J(h(Va) ? (Va > 1 + 1e-9 ? '<span class="falha">' + H(Va, 2) + "</span>" : H(Va, 2)) : "—", "n"), J(Ta ? H(Qa.aproveitamento, 2) : "—", "n"), J(Ta ? G(Qa.governa || "") : G(Qa.motivo || "")), J(ia(!Ua))], Ua ? "linha-falha" : "");
});
var Na = ca.filter(function (Pa) { return !La[String(Pa.id)]; });
var Oa = "<p>Lajes maciças retangulares pelo C3 (tabelas de Bares, faixa de 1 m dimensionada como viga com as funções do C2; flecha e fissuração).</p>";
Oa += ha("Lajes — resultado por elemento (m, cm, kN/m²)", ["Marca", "Tipo", L("lx×ly (m)"), L("h (cm)"), L("g + q (kN/m²)"), "Armaduras", L("Flecha η"), L("Aprov."), "Governa", "Situação"], Ma, { classe: "compacta", vazio: "Sem lajes calculadas." });
if (Na.length) Oa += M("<b>Lajes sem cálculo neste memorial:</b> " + G(Na.map(function (Pa) { return (Pa.marca || Pa.id) + " (" + Pa.tipo + ")"; }).join("; ")) + " — fora do motor (treliçada, mista ou não retangular): o fabricante/engenheiro define.", "alerta");
return Oa;
}
function ta() {
var La = aa.map(function (Pa) {
var Qa = k(Pa, "pilar"), Ra = !Qa, Sa = f(Pa.secao), Ta = f(Pa.armadura), Ua = f(Pa.estribos), Va = e(Pa.casos).reduce(function (Wa, Xa) { return Math.max(Wa, g(Xa.Nd, 0)); }, 0);
return K([J(G(Pa.marca || Pa.id)), J(H(Sa.hy, 0) + "×" + H(Sa.hx, 0), "n"), J(G(Pa.posicao || "—")), J(h(Va) && Va > 0 ? H(Va, 0) : "—", "n"), J(Ra ? G(Ta.texto) : "—"), J(Ra && Ua.phiT ? "φ " + H(Ua.phiT, 1) + " c/" + H(Ua.s, 1) + (Ua.grampos ? " + " + H(Ua.grampos, 0) + " grampo(s)" : "") : "—"), J(h(Pa.aproveitamento) ? H(Pa.aproveitamento, 2) : "—", "n"),
J(Ra ? G(Pa.governa ? (Pa.governa.caso + " (" + Pa.governa.tipo + ")") : "") : G(Pa.motivo || "")), J(Pa.foraNorma && Ra ? '<span class="alerta-tx">fora da norma</span>' : ia(Ra))], Ra && !Pa.foraNorma ? "" : "linha-falha");
});
var Ma = "<p>Dimensionamento do C4 (flexão composta normal/oblíqua por integração da seção, 2ª ordem local pelo pilar-padrão, nós fixos, λ ≤ 90). Nd = maior força normal de cálculo (com γn).</p>";
Ma += ha("Pilares — resultado por lance (kN, cm)", ["Marca", L("Seção (cm)"), "Posição", L("Nd máx (kN)"), "Armadura", "Estribos", L("Aprov."), "Governa", "Situação"], La, { classe: "compacta", vazio: "Sem pilares no resultado." });
var Na = D.memorialPilar12 || C.memorialPilar12;
if (Na) {
var Oa = typeof Na === "string" ? Na : Na.texto;
Ma += "<h3>Pilar de 12 a 14 cm — opção do projeto (fora da NBR 6118:2023, 13.2.3)</h3>" + M("<b>Seção própria do memorial.</b> " + G(String(Oa)), "erro");
if (Na && Na.itens) Ma += ha("Pilares de 12 a 14 cm verificados (decisão do responsável técnico)", ["Marca", L("Seção"), L("Nd (kN)"), L("Md (kN·m)"), L("γn"), L("Taxa de aço"), "Atende"], e(Na.itens).map(function (Pa) { return K([J(G(Pa.marca)), J(G(Pa.secao), "n"), J(H(Pa.NdKN, 0), "n"), J(H(Pa.MdKNm, 1), "n"), J(H(Pa.gammaN, 3), "n"), J(h(Pa.taxaAco) ? H(100 * Pa.taxaAco, 2) + " %" : "—", "n"), J(ia(Pa.atende))]); }), { classe: "compacta" });
Ma += M("<b>NÃO LIBERADO sem a assinatura do responsável técnico:</b> o uso desta seção é decisão do RT, assumida com a assinatura deste memorial e da ART.", "alerta");
} else if (e(C.foraNorma).length) Ma += M("<b>" + O(C.foraNorma.length, "pilar", "pilares") + " fora da norma (12 a 14 cm)</b> habilitados pela opção do projeto: " + G(C.foraNorma.join(", ")) + ".", "erro");
return Ma;
}
function ua() {
if (!E || !E.tabela) return M("<b>Detalhamento indisponível:</b> o módulo da C5 não carregou.", "erro");
var La = E.tabela, Ma = "<p>Detalhamento da C5: posições N1… por elemento, com comprimentos (trecho reto + pontas, sem acréscimo de curva), ganchos de 135° nos estribos e a massa linear φ²·0,006165 kg/m (Tabela A-3 do Bastos — a NBR 7480 está fora da biblioteca). Perda de " + H(100 * La.perda, 0) + " % (parâmetro do projeto).</p>";
Ma += ha("Resumo do aço por bitola e classe", [ "Aço", L("φ (mm)"), L("kg/m"), L("Comprimento (m)"), L("Massa (kg)"), L("Com perda (kg)")], La.resumo.map(function (Pa) { return K([J(G(Pa.aco)), J(H(Pa.phi, 1), "n"), J(H(Pa.massaLinear, 3), "n"), J(H(Pa.comprimentoM, 1), "n"), J(H(Pa.kg, 1), "n"), J(H(Pa.kgComPerda, 1), "n")]); })
.concat([K([J("<b>Total</b>"), J(""), J(""), J(""), J("<b>" + H(La.totalKg, 1) + "</b>", "n"), J("<b>" + H(La.totalKgComPerda, 1) + "</b>", "n")], "tot")]), { classe: "compacta" });
var Na = [];
function Oa(Pa, Qa) { e(Pa).forEach(function (Ra) { Na.push(K([J(G(Qa)), J(G((e(Ra.posicoes)[0] && Ra.posicoes[0].elemento) || Ra.id)), J(H(e(Ra.posicoes).length, 0), "n"), J(H(Ra.tabela.totalKg, 1), "n")])); }); }
Oa(E.vigas, "Viga"); Oa(E.pilares, "Pilar"); Oa(E.lajes, "Laje");
Ma += ha("Aço por elemento (massa líquida)", ["Tipo", "Elemento", L("Posições"), L("Massa (kg)")], Na, { classe: "compacta" });
Ma += M("<b>TAXA PARCIAL — NÃO é a taxa do projeto.</b> " + (h(E.taxaParcialKgM3) ? "Aço líquido " + I(La.totalKg, 0, "kg") + " ÷ " + I(E.volumeDetalhadoM3, 2, "m³") + " de concreto das peças detalhadas = <b>" + H(E.taxaParcialKgM3, 1) + " kg/m³</b> (" + H(E.taxaParcialKgM3ComPerda, 1) + " com perda). " : "") + "Volume bruto, sem descontar interseções. Falta: " + G(e(E.faltou).join("; ")) + ". O orçamento usa 100 kg/m³ até a fase C10; este número NÃO deve substituí-lo.", "erro");
Ma += "<p>A tabela completa por posição (N, φ, quantidade, comprimento, massa) acompanha este memorial na planilha .xlsx.</p>";
return Ma;
}
function va() {
var La = [];
function Ma(Qa, Ra) { Ra = String(Ra); if (!La.some(function (Sa) { return Sa[1] === Ra; })) La.push([Qa, Ra]); }
e(A.pendencias).forEach(function (Qa) { Ma("C1 — pórtico e cargas", Qa); });
e(B.pendencias).forEach(function (Qa) { if (!/^SEM FONTE/.test(Qa)) Ma("C2 — vigas", Qa); });
e(C.pendencias).forEach(function (Qa) { if (!/^SEM FONTE/.test(Qa)) Ma("C4 — pilares", Qa); });
ba.forEach(function (Qa) { e(f(Qa.res).pendencias).forEach(function (Ra) { if (!/^SEM FONTE/.test(Ra)) Ma("C3 — lajes", Ra); }); });
if (E) { e(E.avisos).forEach(function (Qa) { Ma("C5 — detalhamento", Qa); }); [].concat(e(E.vigas), e(E.pilares), e(E.lajes)).forEach(function (Qa) { e(Qa.pendencias).forEach(function (Ra) { Ma("C5 — detalhamento", Ra); }); }); }
var Na = ha("Pendências abertas e a origem de cada uma", [L("#"), "Origem", "Pendência"], La.map(function (Qa, Ra) { return K([J(H(Ra + 1, 0), "n"), J(G(Qa[0])), J(G(Qa[1]))]); }), { classe: "compacta", vazio: "Nenhuma." });
var Oa = y ? y.semFonte() : [];
Na += ha("Números SEM FONTE (não conferidos na biblioteca de normas)", ["Chave", "Item", "Observação"], Oa.map(function (Qa) { return K([J(G(Qa.chave)), J(G(Qa.item)), J(G(Qa.obs))]); }), { classe: "compacta" });
Na += M("<b>Itens da Em1:2026 ainda NÃO verificados por este memorial:</b> 13.2.5.1-b (furo em viga ≤ 12×12 cm ou Ø 12,5 cm, limitado a h/3); 18.3.4 (estribo de torção: o motor não calcula torção); 19.5.2.3 (punção em pilar de borda); 23.3 (frequência natural do piso ≥ 3 Hz); 17.4.1.1.3 não se aplica (só estribos).", "alerta");
function Pa(Qa) { var Ra = []; if (!y) return Ra; Object.keys(y.criterios).forEach(function (Sa) { var Ta = y.criterios[Sa]; if (Ta.status === Qa) Ra.push(K([J(G(Sa)), J(G(Ta.item || "")), J(G(y.fontes[Ta.fonte] ? Ta.fonte : (Ta.fonte || "")))])); }); return Ra; }
Na += ha("Decisões do produto (sem fonte de norma; o engenheiro responsável confere)", ["Chave", "O que é", "Origem"], Pa("decisao-produto"), { classe: "compacta resumo" });
Na += ha("Números de literatura aberta (usados onde a norma não fixa o valor)", ["Chave", "Item", "Fonte"], Pa("literatura-aberta"), { classe: "compacta resumo" });
Na += "<p class=\"nota\">" + G(j) + "</p>";
return Na;
}
function wa() {
var La = E && E.tabela, Ma = 0;
if (E) [].concat(e(E.vigas), e(E.pilares), e(E.lajes)).forEach(function (Oa) { Ma += Oa.tabela.totalKg; });
F.conferir("vigas", $.length === e(B.vigas).length, "vigas na tabela (" + $.length + ") = vigas do C2 (" + e(B.vigas).length + ")");
F.conferir("pilares", aa.length === e(C.pilares).length, "pilares na tabela (" + aa.length + ") = lances do C4 (" + e(C.pilares).length + ")");
F.conferir("lajes", ba.length <= ca.length, "lajes calculadas (" + ba.length + ") ≤ lajes do modelo (" + ca.length + "); as demais estão listadas como sem cálculo");
if (La) { F.conferir("kg-elementos", Math.abs(Ma - La.totalKg) <= 1e-9 * Math.max(1, La.totalKg), "Σ aço por elemento (" + H(Ma, 3) + " kg) = total da tabela (" + H(La.totalKg, 3) + " kg)"); F.conferir("kg-bitola", Math.abs(La.resumo.reduce(function (Oa, Pa) { return Oa + Pa.kg; }, 0) - La.totalKg) <= 1e-9 * Math.max(1, La.totalKg), "Σ resumo por bitola = total da tabela"); }
F.conferir("taxa-parcial", !E || (E.taxaKgM3 == null && /TAXA PARCIAL/.test(ea.detalhe || "") && !/Taxa de aço</.test(ea.detalhe || "")), "a taxa de aço aparece PARCIAL no texto da seção 10 e não é publicada como taxa do projeto");
var Na = true; Object.keys(f(A.equilibrio)).forEach(function (Oa) { var Pa = A.equilibrio[Oa]; if (Pa && Pa.residuo && Pa.somaCargas && Math.abs(Pa.residuo[1]) > 1e-6 * Math.max(1, Math.abs(Pa.somaCargas[1]))) Na = false; });
F.conferir("equilibrio", Na, "equilíbrio ΣFy do pórtico fecha em todas as combinações");
F.conferir("cc", o({ nPavimentos: Z, uso: D.uso }).cc === _.cc, "classe de consequência " + _.cc + " reproduzida a partir de " + H(_.nPavimentos, 0) + " pavimento(s) e uso " + _.uso);
F.conferir("rotulo", (ea.objeto || "").indexOf(i) >= 0, "rótulo “" + i + "” presente no texto da seção 1");
F.conferir("textos", x.estado.indefinidos.length === 0, "textos sem valor indefinido");
ga = F.conf.filter(function (Oa) { return !Oa.ok; }).length;
return "@@CONFERENCIAS@@";
}
function xa() {
var La = "<p>Este memorial apresenta o cálculo de apoio da estrutura de concreto armado descrita na seção 1. Os valores são os dos motores C1 a C5 e dependem das premissas e pendências da seção 11. " + G(i) + ".</p>";
La += M("<b>A estrutura só pode ser executada após a ATP (seção 4), a revisão e a assinatura do responsável técnico, com a ART.</b>", "erro");
if (Q.situacao) La += M("<b>" + G(Q.situacao) + ".</b>", "alerta");
var Ma = fa.length > 0 || ga > 0;
function Na(Oa, Pa) { return '<div class="assin"><div class="assin-linha"></div>' + Pa.map(function (Qa) { return "<div>" + Qa + "</div>"; }).join("") + '<div class="assin-tit">' + Oa + "</div></div>"; }
if (Ma) La += M("<b>ASSINATURA BLOQUEADA até zerar as reprovações.</b> " + O(fa.length, "peça reprovada, incompleta ou sem cálculo", "peças reprovadas, incompletas ou sem cálculo") + (ga ? " e " + O(ga, "conferência falsa", "conferências falsas") : "") + ". O memorial NÃO está liberado: os blocos de assinatura (responsável técnico, BIM Manager e contratante) só aparecem quando todas as peças atendem e as conferências fecham.", "erro");
else La += '<div class="assin-grade">' + Na("Responsável técnico", ["<b>" + N(R.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b>", N(R.titulo, "TÍTULO PROFISSIONAL") + " — " + G(R.conselho || "CREA") + " nº " + N(R.crea, "Nº"), N(R.empresa, "EMPRESA")]) +
Na("BIM Manager", ["<b>" + N(S.nome, "NOME DO BIM MANAGER") + "</b>", N(S.titulo, "TÍTULO"), N(S.empresa, "EMPRESA")]) +
Na("Contratante", ["<b>" + N(T.nome, "REPRESENTANTE DA CONTRATANTE") + "</b>", N(T.cargo, "CARGO"), N(T.empresa || P.contratante, "CONTRATANTE")]) + "</div>";
La += '<p class="local">' + N(w.local || P.cidade, "LOCAL") + ", " + G(V.data) + ".</p>";
return La;
}
var ya = { objeto: la, normas: ma, premissas: na, cc: oa, acoes: pa, analise: qa, vigas: ra, lajes: sa, pilares: ta, detalhe: ua, pendencias: va, conferencias: wa, termo: xa };
var za = r.map(function (La, Ma) {
var Na; try { Na = ya[La.id](); ea[La.id] = Na; } catch (Oa) { F.aviso("Seção " + (Ma + 1) + " (" + La.titulo + ") gerada com erro: " + (Oa && Oa.message)); Na = M("<b>Esta seção não pôde ser gerada:</b> " + G(Oa && Oa.message) + ".", "erro"); }
return '<section class="sec" id="sec-' + La.id + '"><h2><span class="num">' + (Ma + 1) + "</span>" + G(La.titulo) + '<span class="de">seção ' + (Ma + 1) + " de " + r.length + " · " + G(V.rev) + "</span></h2>" + Na + "</section>";
}).join("");
var Aa = '<ul class="conf">' + F.conf.map(function (La) { return "<li>" + (La.ok ? '<span class="ok">verdadeira</span>' : '<span class="falha">FALSA</span>') + " — " + G(La.texto) + "</li>"; }).join("") + "</ul>";
Aa += F.avisos.length ? M("<b>Divergências encontradas:</b><ul>" + F.avisos.map(function (La) { return "<li>" + G(La) + "</li>"; }).join("") + "</ul>", "erro") : M("Todas as conferências internas passaram.");
za = za.replace("@@CONFERENCIAS@@", Aa);
function Ba(La, Ma, Na) { return '<div class="logo-box">' + (/^data:image\//i.test(String(La || "")) ? '<img class="logo" src="' + G(La) + '" alt="' + G(Na) + '">' : '<div class="logo-ph"><span class="ph">[LOGO]</span></div>') + '<div class="logo-rot">' + G(Ma) + "</div></div>"; }
var Ca = fa.length, Da = Ca > 0 || ga > 0;
var Ea = Ca ? '<span class="falha">NÃO ATENDE — ' + O(Ca, "peça não atende", "peças não atendem") + " (seções 7 a 9)</span>" : '<span class="ok">Atende nas verificações do motor</span>; pendências na seção 11';
var Fa = e(w.revisoes); if (!Fa.length) Fa = [{ rev: V.rev, data: V.data, descricao: "Emissão inicial" }];
var Ga = '<section class="capa" id="sec-capa"><div class="capa-logos">' + Ba(U.ra, "Projeto e cálculo", "RA Engenharia") + Ba(U.contratante, "Contratante", "Contratante") + Ba(U.proprietario, "Proprietário", "Proprietário") + "</div>" +
'<div class="capa-faixa"><span class="f1"></span><span class="f2"></span><span class="f3"></span></div>' +
'<div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO ESTRUTURAL</div><h1>Estrutura de concreto armado — ' + G(V.obraNome) + '</h1><div class="sub">Ações, análise, vigas, lajes, pilares, detalhamento das armaduras e tabela de aço — ' + G(i) + "</div></div>" +
(Da ? '<div class="capa-sit nao-liberado">NÃO LIBERADO — ' + (Ca ? O(Ca, "peça não atende / incompleta", "peças não atendem / incompletas") : "") + (Ca && ga ? " e " : "") + (ga ? O(ga, "conferência falsa", "conferências falsas") : "") + "</div>" : '<div class="capa-sit liberado-nota">' + G(_.cc) + " · ATP obrigatória · taxa de aço PARCIAL</div>") + '<div class="capa-arte"></div>' +
'<table class="capa-ficha"><tbody><tr><td>Documento</td><td><b>' + N(V.num, "Nº DO DOCUMENTO") + " " + G(V.rev) + "</b> — " + G(V.data) + "</td></tr><tr><td>Obra</td><td>" + N(P.nome, "OBRA") + "</td></tr>" +
"<tr><td>Endereço</td><td>" + N([P.endereco, P.cidade].filter(Boolean).join(" — "), "ENDEREÇO") + "</td></tr><tr><td>Contratante</td><td>" + N(P.contratante, "CONTRATANTE") + "</td></tr>" +
"<tr><td>Responsável técnico</td><td>" + N(R.abrev || R.titulo, "TÍTULO") + " " + N(R.nome, "NOME") + " — " + G(R.conselho || "CREA") + " nº " + N(R.crea, "Nº") + " — " + N(R.empresa, "EMPRESA") + "</td></tr>" +
"<tr><td>Classe de consequência</td><td>" + G(_.cc) + " — " + G(_.motivo) + "</td></tr><tr><td>Situação do cálculo</td><td" + (Ca ? ' class="sit-falha"' : "") + ">" + Ea + "</td></tr></tbody></table>" +
'<table class="capa-rev"><caption>Quadro de revisões</caption><thead><tr><th>Rev.</th><th>Data</th><th>Descrição</th><th>Por</th></tr></thead><tbody>' + Fa.map(function (La) { return "<tr><td>" + G(La.rev) + "</td><td>" + G(La.data) + "</td><td>" + G(La.descricao) + "</td><td>" + G(La.por || "") + "</td></tr>"; }).join("") + "</tbody></table></section>";
var Ha = '<section class="sumario" id="sumario"><h2 class="sem-num">Sumário</h2><ol class="sum">' + r.map(function (La, Ma) { return '<li><a href="#sec-' + La.id + '"><span class="sn">' + (Ma + 1) + "</span>" + G(La.titulo) + "</a></li>"; }).join("") + "</ol>" +
'<p class="nota">Este memorial contém ' + r.length + " seções numeradas e " + F.nTab + " tabelas. Documento " + G(V.num) + " " + G(V.rev) + " de " + G(V.data) + ".</p></section>";
var Ia = x.css(V).split(" — Estrutura de madeira").join(" — Estrutura de concreto armado") + ".marca-dagua { position: fixed; top: 45%; left: 50%; transform: translate(-50%, -50%) rotate(-32deg); font: 700 50pt Helvetica, Arial, sans-serif; color: rgba(163, 53, 43, 0.15); white-space: nowrap; z-index: 9999; pointer-events: none; letter-spacing: 0.06em; } .capa-sit.nao-liberado { background: #fbefed; font-size: 11pt; }";
var Ja = "Memorial de cálculo estrutural — concreto armado — " + V.obraNome + (Da ? " — NAO-LIBERADO" : "");
var Ka = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — ConcMemorial"><title>' + G(Ja) + "</title><style>" + Ia + "</style></head><body>" + (Da ? '<div class="marca-dagua">NÃO LIBERADO</div>' : "") + Ga + Ha + za + "</body></html>";
return { ok: true, html: Ka, titulo: Ja, secoes: r.map(function (La, Ma) { return { id: La.id, numero: Ma + 1, titulo: La.titulo }; }), tabelas: F.nTab, avisos: F.avisos.slice(), conferencias: F.conf.slice(), classeConsequencia: _,
taxaParcial: E ? E.taxaParcial === true : null, rotulo: i, bloqueado: Da, reprovadas: fa, conferenciasFalsas: ga, nomeArquivo: m(v, "html", Da) };
}
function t(v, w, x) {
x = x || {};
var y = w && q(w); if (!y || !y.tabela) return null;
var z = x.bloqueado != null ? x.bloqueado : l(w).length > 0;
var A = new v.Workbook(), B = y.tabela, C = "FF12314F", D = "FFF1F6FB", E = "FFFFFFFF";
A.creator = "OrçaPRO — memorial de cálculo (C6)"; A.created = new Date();
function F(Z, _, $, aa) {
Z.getCell(1, 1).value = $; Z.getCell(1, 1).font = { bold: true, size: 13, color: { argb: C } };
Z.getCell(2, 1).value = aa; Z.getCell(2, 1).font = { italic: true, size: 9, color: { argb: "FFB26A00" } };
_.forEach(function (ba, ca) { var da = Z.getCell(4, ca + 1); da.value = ba.h; da.font = { bold: true, color: { argb: E } }; da.fill = { type: "pattern", pattern: "solid", fgColor: { argb: C } }; da.alignment = { vertical: "middle", horizontal: ba.num ? "right" : "left", wrapText: true }; Z.getColumn(ca + 1).width = ba.w || 14; });
Z.views = [{ state: "frozen", ySplit: 4 }];
if (z) { Z.headerFooter = { oddHeader: '&C&"Arial,Bold"&20&K A3352B NÃO LIBERADO', evenHeader: '&C&"Arial,Bold"&20&K A3352B NÃO LIBERADO', oddFooter: "&LNÃO LIBERADO — " + i }; Z.getCell(3, 1).value = "NÃO LIBERADO"; Z.getCell(3, 1).font = { bold: true, size: 12, color: { argb: "FFA3352B" } }; }
}
function G(Z, _, $, aa) { $.forEach(function (ba, ca) { var da = Z.getCell(_, ca + 1); da.value = aa[ca]; if (ba.fmt) da.numFmt = ba.fmt; if (_ % 2 === 0) da.fill = { type: "pattern", pattern: "solid", fgColor: { argb: D } }; }); }
var H = (z ? "NÃO LIBERADO — " : "") + i + " — taxa de aço PARCIAL (ver aba Resumo)";
A.nomeArquivo = m(w, "xlsx", z); A.bloqueado = z;
var I = A.addWorksheet("Resumo"), J = [{ h: "Item", w: 44 }, { h: "Valor", w: 60 }];
F(I, J, "Memorial de cálculo estrutural — tabela de aço", H);
var K = [["Aço líquido (kg)", B.totalKg], ["Perda (fração)", B.perda], ["Aço com perda (kg)", B.totalKgComPerda], ["Volume de concreto das peças detalhadas (m³, bruto)", y.volumeDetalhadoM3], ["TAXA PARCIAL (kg/m³ líquidos) — NÃO é taxa do projeto", y.taxaParcialKgM3],
["Taxa parcial com perda (kg/m³)", y.taxaParcialKgM3ComPerda], ["Falta no cálculo", e(y.faltou).join("; ")], ["Massa linear", B.massa], ["Ressalva da norma", j]];
K.forEach(function (Z, _) { G(I, 5 + _, J, Z); if (typeof Z[1] === "number") I.getCell(5 + _, 2).numFmt = "#,##0.000"; I.getCell(5 + _, 2).alignment = { wrapText: true, vertical: "top" }; });
var L = A.addWorksheet("Resumo por bitola"), M = [{ h: "Aço", w: 10 }, { h: "φ (mm)", w: 10, num: true }, { h: "Massa linear (kg/m)", w: 18, num: true, fmt: "0.000" }, { h: "Comprimento (m)", w: 16, num: true, fmt: "#,##0.00" }, { h: "Massa (kg)", w: 14, num: true, fmt: "#,##0.00" }, { h: "Com perda (kg)", w: 16, num: true, fmt: "#,##0.00" }];
F(L, M, "Resumo do aço por bitola e classe", H);
B.resumo.forEach(function (Z, _) { var $ = 5 + _; G(L, $, M, [Z.aco, Z.phi, Z.massaLinear, Z.comprimentoM, { formula: "D" + $ + "*C" + $, result: Z.comprimentoM * Z.massaLinear }, { formula: "E" + $ + "*(1+" + B.perda + ")", result: Z.comprimentoM * Z.massaLinear * (1 + B.perda) }]); });
var N = 4 + B.resumo.length, O = N + 1;
L.getCell(O, 1).value = "TOTAL"; L.getCell(O, 1).font = { bold: true };
L.getCell(O, 5).value = { formula: "SUM(E5:E" + N + ")", result: B.totalKg }; L.getCell(O, 6).value = { formula: "SUM(F5:F" + N + ")", result: B.totalKgComPerda }; L.getCell(O, 5).numFmt = L.getCell(O, 6).numFmt = "#,##0.00"; L.getCell(O, 5).font = L.getCell(O, 6).font = { bold: true };
var P = A.addWorksheet("Tabela de aço"), Q = [{ h: "Elemento", w: 22 }, { h: "N", w: 7 }, { h: "Descrição", w: 44 }, { h: "Aço", w: 8 }, { h: "φ (mm)", w: 8, num: true }, { h: "Quant.", w: 8, num: true }, { h: "C unit. (cm)", w: 12, num: true, fmt: "#,##0.0" }, { h: "Total (m)", w: 12, num: true, fmt: "#,##0.00" }, { h: "Massa (kg)", w: 12, num: true, fmt: "#,##0.00" }];
F(P, Q, "Tabela de aço por posição (todos os elementos)", H);
B.linhas.forEach(function (Z, _) { var $ = 5 + _; G(P, $, Q, [Z.elemento, Z.id, Z.nome, Z.aco, Z.phi, Z.qtd, Z.comprimentoCm, { formula: "F" + $ + "*G" + $ + "/100", result: Z.totalM }, { formula: "H" + $ + "*" + (0.006165 * Z.phi * Z.phi), result: Z.kg }]); });
var R = 4 + B.linhas.length; P.getCell(R + 1, 1).value = "TOTAL"; P.getCell(R + 1, 1).font = { bold: true };
P.getCell(R + 1, 9).value = { formula: "SUM(I5:I" + R + ")", result: B.totalKg }; P.getCell(R + 1, 9).numFmt = "#,##0.00"; P.getCell(R + 1, 9).font = { bold: true };
P.autoFilter = { from: { row: 4, column: 1 }, to: { row: R, column: 9 } };
var S = A.addWorksheet("Por elemento"), T = [{ h: "Tipo", w: 10 }, { h: "Elemento", w: 26 }, { h: "Posições", w: 10, num: true }, { h: "Massa (kg)", w: 14, num: true, fmt: "#,##0.00" }];
F(S, T, "Aço por elemento", H);
var U = 5;
[["Viga", y.vigas], ["Pilar", y.pilares], ["Laje", y.lajes]].forEach(function (Z) { e(Z[1]).forEach(function (_) { G(S, U, T, [Z[0], (e(_.posicoes)[0] && _.posicoes[0].elemento) || _.id, e(_.posicoes).length, _.tabela.totalKg]); U++; }); });
S.getCell(U, 1).value = "TOTAL"; S.getCell(U, 1).font = { bold: true }; S.getCell(U, 4).value = { formula: "SUM(D5:D" + (U - 1) + ")", result: B.totalKg }; S.getCell(U, 4).numFmt = "#,##0.00"; S.getCell(U, 4).font = { bold: true };
var V = A.addWorksheet("Pendências"), W = [{ h: "#", w: 6, num: true }, { h: "Pendência / aviso do detalhamento", w: 120 }];
F(V, W, "Pendências do detalhamento (C5)", H);
var X = {}, Y = 0; [].concat(e(y.avisos)).concat([].concat(e(y.vigas), e(y.pilares), e(y.lajes)).reduce(function (Z, _) { return Z.concat(e(_.pendencias)); }, [])).forEach(function (Z) { if (X[Z]) return; X[Z] = 1; Y++; G(V, 4 + Y, W, [Y, Z]); V.getCell(4 + Y, 2).alignment = { wrapText: true, vertical: "top" }; });
return A;
}
var u = { reprovada: k, reprovadasDe: l, nomeArquivo: m, gerar: s, xlsx: t, classeConsequencia: o, pacoteDe: p, SECOES: r, RESSALVA: j, ROTULO: i };
a.ConcMemorial = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
