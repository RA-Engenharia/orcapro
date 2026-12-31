/*RA:c67e13f099a16f1b15384c8404984966:c86c32df83580dfa9e897207e889953b*/
(function (a) {
"use strict";
function b(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) { } } return null; }
function c() { return b("Andaime", "./andaime.js"); }
function d() { return b("AndaimeDocs", "./andaimedocs.js"); }
function e() { return b("AndaimePranchas", "./andaimepranchas.js"); }
function f(t) { return Array.isArray(t) ? t : []; }
function g(t) { return t == null ? "" : String(t); }
function h(t) { return g(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(t, u) {
if (t == null || typeof t !== "number" || !isFinite(t)) return "-";
u = u == null ? 2 : u; var v = (Math.round(t * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u), w = v.charAt(0) === "-"; if (w) v = v.slice(1);
var x = v.split("."); return (w ? "-" : "") + x[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (x[1] ? "," + x[1] : "");
}
function j(t, u) { var v = g(t).trim(); return v ? h(v) : '<span class="ph">[' + h(u) + "]</span>"; }
function k() { var t = new Date(); function u(v) { return ("0" + v).slice(-2); } return u(t.getDate()) + "/" + u(t.getMonth() + 1) + "/" + t.getFullYear(); }
var l = [
["NR-18 (Portaria MTE 836/2026)", "18.9.4.2 (guarda-corpo 1,20 / 0,70 m, rodapé ≥ 0,15 m), 18.12.1 a 18.12.15 (andaimes: projeto, torre 4×, liberação formal 18.12.4, escada 18.12.14, tela 18.12.15). Fonte primária."],
["NR-35", "35.1.1: trabalho em altura acima de 2,00 m."],
["ABNT NBR 6494:1990", "Segurança nos andaimes. ⚠ EXEMPLAR NÃO LICENCIADO (cópia sem autorização): só valores com o número do item; vigência não confirmada em fonte oficial; conferir no exemplar licenciado antes de emitir. As alturas de guarda-corpo desta norma (0,50 / 1,00 m) não são usadas: vale a NR-18 (1,20 / 0,70 m), mais nova e mais exigente."],
["ABNT NBR 8800:2008", "Projeto de estruturas de aço (resistência do tubo, flambagem do montante, flexão)."],
["ABNT NBR 6123:2023", "Forças devidas ao vento (S1, S2 por faixa de altura, S3 = 1,00 — Tabela 4, grupo 3, estrutura desmontável com vistas a reutilização; coeficientes da tela e do tubo)."],
["ABNT NBR 8681", "Ações e segurança nas estruturas (combinações)."],
["Critério NB-14 (tensões admissíveis)", "Usado SÓ como conferência do montante (fonte secundária: material de cálculo de empresa de andaimes)."]
];
var m = [["NR-18 18.12.15.2 (multidirecional)", "Guarda-corpo do multidirecional: travessão a 1,00 m e intermediário a 0,50 m do piso; definição de andaime multidirecional. Fonte primária."], ["Catálogos e manual do locador (M01, M02)", "Medidas, pesos e carga do piso (M02 p.6 e 18), montagem (pp.14–22), checklist (p.27). Valores de fabricante são confirmados pelo RT; ligação, cunha e espigão sem tabela pública ficam como premissa do RT com justificativa."]];
var n = "@page { size: A4; margin: 20mm 15mm 18mm 20mm; @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); font: 7.5pt Arial, sans-serif; color: #5b6774; } @bottom-left { content: \"Memorial de cálculo do andaime\"; font: 7.5pt Arial, sans-serif; color: #5b6774; } }" +
"@page :first { @bottom-right { content: none; } @bottom-left { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; } body { font: 9.4pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; margin: 0; }" +
"@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm; } }" +
"h1 { font-size: 21pt; margin: 2mm 0 3mm; } h2 { font-size: 14pt; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid #2d6a9c; break-after: avoid; } h2 .num { color: #2d6a9c; margin-right: 3mm; } h3 { font-size: 10.5pt; margin: 4mm 0 1.5mm; break-after: avoid; }" +
"p { margin: 0 0 2.2mm; text-align: justify; } ul { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.8mm; } .sec { break-before: page; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 8pt; line-height: 1.32; } table.t th { background: #e8eef4; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1.1mm 1.4mm; } table.t td { border: 0.5pt solid #ccd5de; padding: 0.9mm 1.4mm; vertical-align: top; overflow-wrap: break-word; }" +
"table.t td.n { text-align: right; white-space: nowrap; } thead { display: table-header-group; } tr { break-inside: avoid; }" +
".nota { font-size: 7.8pt; color: #4a5664; } .ok { color: #2e6b3f; font-weight: 600; } .falha { color: #a3352b; font-weight: 600; } .ph, .verm { color: #b3261e; } .rt { color: #a86a10; font-size: 8pt; }" +
".faixa { border: 2pt solid #b3261e; color: #b3261e; font-weight: 700; text-align: center; padding: 2mm; margin: 3mm 0; font-size: 12pt; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid #2d6a9c; background: #f3f6f9; padding: 2.4mm 3mm; margin: 2mm 0 4mm; } .fig { text-align: center; margin: 2mm 0 5mm; break-inside: avoid; } .fig svg { max-width: 100%; height: auto; }" +
".capa { height: 250mm; break-after: page; } .capa .sobre { font-size: 8.5pt; letter-spacing: 0.18em; color: #2d6a9c; font-weight: 600; } .assin { margin: 18mm auto 0; width: 95mm; text-align: center; font-size: 9pt; } .assin .linha { border-top: 0.6pt solid #1d2733; margin-bottom: 2mm; }";
function o(t, u, v) {
return '<table class="t ' + (v || "") + '"><thead><tr>' + t.map(function (w) { return "<th>" + h(w) + "</th>"; }).join("") + "</tr></thead><tbody>" +
u.map(function (w) { return "<tr>" + w.map(function (x) { var y = (x && typeof x === "object") ? x : { t: x }; return "<td" + (y.n ? ' class="n"' : "") + ">" + (y.h ? y.t : h(y.t)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
var p = /_kN$|_kNm$|_m$|_kgf|_kPa|_MPa|_mm$/;
function q(t) {
if (!t || typeof t !== "object") return "";
var u = Object.keys(t).filter(function (v) { return typeof t[v] === "number" || typeof t[v] === "string" || typeof t[v] === "boolean"; });
if (!u.length) return "";
return o(["Grandeza", "Valor"], u.map(function (v) { var w = t[v]; return [v.replace(/_/g, " "), { t: typeof w === "number" ? i(w, Math.abs(w) >= 100 ? 1 : 3) : (w === true ? "sim" : (w === false ? "não" : w)), n: true }]; }), "compacta");
}
function r(t, u, v, w) {
w = w || {}; v = v || {};
var x = c(), y = d(), z = e(), A = [];
if (!t || !t.ok) return { ok: false, motivo: "Sem modelo de andaime montado.", html: "", titulo: "", secoes: [], figuras: 0, tabelas: 0, avisos: [] };
if (!x || !z) return { ok: false, motivo: "Módulos do andaime não carregados.", html: "", titulo: "", secoes: [], figuras: 0, tabelas: 0, avisos: [] };
var B = t.medidas || {}, C = t.par || {}, D = z.situacao(u, t), E = (u && u.calc && !u.verificacoes) ? u.calc : u, F = z.quadroVerificacoes(u), G = z.quadroReacoes(u);
var H = String(t.sistema) === "multidirecional", I = H ? "multidirecional (linha " + g(t.linha) + ")" : "tubo-roll";
function J(oa, pa, qa) { try { return oa(); } catch (ra) { if (!H) throw ra; A.push(qa + " do multidirecional indisponível (js/andaimedocs.js): " + (ra && ra.message ? ra.message : ra)); return pa; } }
var K = H ? x.tabelaLocacao(t) : null;
var L = y ? J(function () { return y.listaLocacao(t, w.cab || {}, w); }, { linhas: f(x.pecasLocacao(t)).map(function (oa) { return { item: oa.item, qtd: oa.qtd, un: oa.un, nome: oa.nomeLocacao }; }), totais: { pecas: K ? K.total.qtd : 0, pesoKg: K && K.total.pesoTotal != null ? K.total.pesoTotal : 0 } }, "Lista de locação") : { linhas: [], totais: { pecas: 0, pesoKg: 0 } }, M = v.plano || (y ? J(function () { return y.planoMontagem(t, C); }, { passos: [], desmontagem: { avisos: [] } }, "Plano de montagem") : { passos: [], desmontagem: { avisos: [] } }), N = v.checklist || (y ? J(function () { return y.checklist(t, C, {}); }, { itens: [] }, "Checklist") : { itens: [] });
var O = z.dadosProjeto(t, u, w), P = g(w.obra) || "Obra", Q = g(w.revisao) || "R00", R = g(w.data) || k(), S = 0, T = 0, U = [];
function V(oa, pa, qa) { S++; return o(oa, pa, qa); }
function W(oa, pa, qa) { U.push({ id: oa, titulo: pa, html: qa }); }
var X = D.liberado ? "" : '<div class="faixa">' + h(D.faixa.replace(/ - /, " — ")) + "</div>";
W("objeto", "Objeto", "<p>Projeto de andaime " + (H ? "multidirecional, linha " + h(g(t.linha)) + " (peças de catálogo do locador; nós a cada 0,50 m; cunha, espigão e pino trava)" : "tubo-roll (tubo e abraçadeira)") + " para trabalho em altura (acima de 2,00 m — NR-35 35.1.1): descrição, normas, hipóteses, cargas, verificações de cada peça, reações nas bases, o que não foi verificado, lista de locação, plano de montagem, checklist e liberação de uso. Não trata de fabricação nem de custo.</p>" +
V(["Medida", "Valor"], [["Comprimento traçado", { t: i(B.comprimento, 2) + " m", n: true }], ["Largura da plataforma (entre eixos)", { t: i(B.largura, 2) + " m", n: true }], ["Piso do topo", { t: i(B.alturaPiso, 2) + " m", n: true }], ["Vãos / levantes / pisos", { t: B.nVaos + " / " + B.nLevantes + " / " + B.nPisos, n: true }],
[H ? "Postes (prumadas)" : "Pontaletes (prumadas)", { t: String(H ? B.nPostes : B.nMontantes), n: true }], ["Ancoragens", { t: String(B.nAncoragens), n: true }], ["Área de piso", { t: i(B.areaPiso, 2) + " m²", n: true }], ["Tela", { t: i(t.tela ? t.tela.area : 0, 2) + " m²", n: true }]]) + X);
var Y = ""; try { Y = z.isometricoSvg(t, 170, 118, {}); } catch (oa) { A.push("Isométrico do memorial não gerado: " + (oa && oa.message)); }
if (Y) { T++; U[0].html += '<div class="fig">' + Y + "<br><span class=\"nota\">Figura 1 — isométrico do andaime (arame, linhas ocultas removidas; as mesmas da prancha).</span></div>"; }
W("normas", "Normas e fontes", "<ul>" + (H ? l.concat(m) : l).map(function (oa) { return "<li><b>" + h(oa[0]) + ".</b> " + (/NÃO LICENCIADO/.test(oa[1]) ? '<span class="ph">' + h(oa[1]) + "</span>" : h(oa[1])) + "</li>"; }).join("") +
"</ul><p class=\"nota\">Valores de fonte secundária (apostilas de montador, material de cálculo e catálogo de locador, HSA Irlanda, EN 12811) aparecem marcados e são confirmados pelo responsável técnico.</p>");
var Z = "";
f(t.parametrosRT).forEach(function (oa) { var pa = H ? a.AndaimeMulti || (typeof require === "function" ? require("./andaimemulti.js") : null) : null, qa = H ? (pa && pa.PARAMETROS_RT ? pa.PARAMETROS_RT[oa.chave] : null) : (x.PARAMETROS_RT ? x.PARAMETROS_RT[oa.chave] : null); Z += "<tr><td>" + h(oa.chave) + '</td><td class="n">' + h(typeof oa.valor === "number" ? i(oa.valor, 3) : oa.valor) + "</td><td>" + (qa && qa.regra ? "regra de norma" : '<span class="rt">confirmar pelo responsável técnico</span>') + '<div class="nota">' + h(oa.obs || "") + "</div></td></tr>"; });
S++;
W("dados", "Dados do projeto e hipóteses", V(["Dado", "Valor"], O.map(function (oa) { var pa = oa[1] && typeof oa[1] === "object"; return [oa[0], { t: z.textoDado(oa), h: false, n: false }].map(function (qa, ra) { return (ra && pa) ? { t: '<span class="verm">' + h(qa.t) + "</span>", h: true } : qa; }); })) +
'<h3>Parâmetros de projeto <span class="rt">(confirmar pelo responsável técnico)</span></h3><table class="t"><thead><tr><th>Parâmetro</th><th>Valor</th><th>Situação</th></tr></thead><tbody>' + Z + "</tbody></table>" +
(E && E.parametros ? "<p class=\"nota\">Parâmetros do cálculo: aço fy = " + i(E.parametros.fy, 0) + " MPa, fu = " + i(E.parametros.fu, 0) + " MPa; K = " + i(E.parametros.K, 2) + " (só na conferência NB-14); excentricidade da abraçadeira " + i(E.parametros.eAbrac, 3) + " m; abraçadeira fixa/giratória " + i(E.parametros.capFixaKgf, 0) + " / " + i(E.parametros.capGiratoriaKgf, 0) + " kgf (ao deslizamento); luva da longitudinal " + (E.parametros.luvaRigida ? "contínua (RT confirmou)" : "como rótula (conservador)") + ".</p>" : ""));
var _ = z.cargaTrabalho(u, w);
W("cargas", "Cargas e combinações", "<p>Carga de trabalho admissível (NBR 6494 3.1.4): " + (_.q == null ? '<span class="ph">[CARGA DE SERVIÇO — definir no cálculo]</span>' : i(_.q, 2) + " kN/m² (" + i(_.kgf, 0) + " kgf/m²) por piso, " + h(z.textoPisos(_.pisos))) + (_.q == null ? "" : ".") + " Peso próprio pelo modelo (lista de locação); vento pela NBR 6123:2023 com a velocidade básica do local.</p>" +
"<p>Combinações (NBR 8681), vale a pior: (1) 1,25 G + 1,5 Q + 1,4 × 0,6 W; (2) 1,25 G + 1,4 W (vento principal SEM Q — a NBR 6494 3.3.4 manda parar com vento forte); ancoragem: força de SERVIÇO do vento; tombamento: 1,0 G + 1,4 W; ELS = G + Q. <span class=\"rt\">Confirmar pelo responsável técnico.</span></p>" +
(E && E.vento && E.vento.ok ? "<p>Vento: V0 = " + i(E.vento.V0, 0) + " m/s (" + h(E.vento.fonteV0 || "") + "), categoria " + h(E.vento.categoria) + ".</p>" : '<p class="verm"><b>Vento NÃO verificado:</b> ' + h(E && E.vento ? E.vento.motivo : "cálculo não executado") + "</p>"));
var $ = "";
if (!E || !f(E.verificacoes).length) $ = '<p class="faixa">CÁLCULO AINDA NÃO EXECUTADO — NÃO LIBERAR. Nenhuma verificação foi feita; este documento não atesta a segurança do andaime.</p>';
else {
$ += "<p><b>" + h(E.resumo || "") + "</b></p>";
$ += V(["Verificação", "Esforço solicitante", "Resistência", "Uso", "Situação"], F.map(function (oa) { return [oa.peca, oa.esforco, oa.resistencia, { t: oa.uso, n: true }, { t: '<span class="' + (oa.estado === "ok" ? "ok" : "falha") + '">' + h(oa.situacao) + "</span>", h: true }]; }));
f(E.verificacoes).forEach(function (oa, pa) {
var qa = F[pa];
$ += "<h3>" + (pa + 1) + ". " + h(oa.titulo || oa.id) + "</h3><p><b>Fórmula:</b> " + h(oa.formula || "—") + "</p>" + (oa.texto ? "<p>" + h(oa.texto) + "</p>" : "") +
"<p><b>Resultado:</b> esforço " + h(qa.esforco || "—") + "; resistência " + h(qa.resistencia || "—") + "; uso " + h(qa.uso) + " — <span class=\"" + (qa.estado === "ok" ? "ok" : "falha") + "\">" + h(qa.situacao) + "</span>. <span class=\"nota\">Fonte: " + h(oa.fonte || "") + "</span></p>" + q(oa.valores);
f(oa.ressalvas).forEach(function (ra) { $ += '<p class="nota verm">' + h(ra) + "</p>"; });
if (f(oa.confirmarRT).length) $ += '<p class="nota"><span class="rt">confirmar pelo responsável técnico:</span> ' + h(oa.confirmarRT.join("; ")) + "</p>";
if (f(oa.corrigir).length) $ += '<p class="nota">Como corrigir (refeito para provar): ' + oa.corrigir.map(function (ra) { return h(ra.texto); }).join("; ") + "</p>";
});
}
W("verificacoes", "Verificações (peça por peça)", X + $);
var aa = f(E && E.verificacoes).filter(function (oa) { return oa.id === "montante"; })[0], ba = "";
if (aa && aa.valores) ba += "<p>O montante é verificado pelo <b>autovalor</b> do montante sobre as molas reais dos nós (NBR 8800 Anexo E): Ne = " + i(aa.valores.Ne_kN, 2) + " kN, KL equivalente = " + i(aa.valores.KL_m, 2) + " m, χ = " + i(aa.valores.chi, 3) + ", Nc,Rd = " + i(aa.valores.NcRd_kN, 2) + " kN. <b>Conferência NB-14</b> (fonte secundária; o cálculo é a NBR 8800): σ = " + i(aa.valores.NB14_sigma_kgfcm2, 0) + " kgf/cm², Nadm = " + i(aa.valores.NB14_Nadm_kgf, 0) + " kgf, uso " + i(aa.valores.NB14_uso, 3) + ".</p>";
var ca = f(E && E.verificacoes).filter(function (oa) { return oa.id === "prancha" || oa.id === "prancha_pontual"; });
ca.forEach(function (oa) { ba += "<p><b>" + h(oa.titulo) + ":</b> " + h(oa.texto || "") + "</p>"; });
if (!ba) ba = "<p>Sem cálculo executado: nada a conferir.</p>";
W("montante", "Montante (autovalor e conferência NB-14) e pranchão", ba);
var da = G.length ? V(["Base", "Montante", "Serviço (kN)", "Serviço (kgf)", "ELU1 (kN)", "ELU1 (kgf)"], G.map(function (oa) { return [oa.base, oa.poste, { t: oa.servico_kN, n: true }, { t: oa.servico_kgf, n: true }, { t: oa.elu_kN, n: true }, { t: oa.elu_kgf, n: true }]; })) : '<p class="verm">Sem reações (cálculo não executado).</p>';
W("reacoes", "Reações nas bases", da);
var ea = ["Resistência do solo, da laje ou do piso onde o andaime apoia (depende de dado do local).", "Resistência da estrutura onde os olhais são fixados e ensaio de arrancamento em campo.", "Estado real do material do locador (certificados, manual em português, inspeção de recebimento).", "Montagem em campo: conferência de prumo, esquadro, torque e travamentos (checklist antes da liberação)."];
f(E && E.naoVerificado).forEach(function (oa) { ea.push(oa); });
F.forEach(function (oa) { if (oa.estado === "nao_verificado") ea.push("Não verificado: " + oa.peca + "."); });
W("naoverif", "O que NÃO foi verificado", "<ul>" + ea.map(function (oa) { return "<li>" + h(oa) + "</li>"; }).join("") + "</ul>");
var fa = f(E && E.pendencias).concat(f(t.pendencias)), ga = fa.length ? "<ul>" + fa.map(function (oa) { return '<li class="verm">' + h(oa) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma pendência registrada no cálculo.</p>";
f(t.avisos).forEach(function (oa) { ga += '<p class="nota verm">Aviso do modelo: ' + h(oa) + "</p>"; });
var ha = D.pendencias.length ? V(["Nº", "Pendência (o que falta)", "Campo a preencher", "Item da norma", "Feito"], D.pendencias.map(function (oa, pa) { return [{ t: String(pa + 1), n: true }, { t: '<span class="verm">' + h(oa.texto) + "</span>", h: true }, oa.campo, oa.norma, "[   ]"]; })) : "<p>Nenhuma pendência aberta.</p>";
W("pendencias", "Pendências para o responsável técnico — como liberar", ga + "<h3>COMO LIBERAR O ANDAIME</h3>" + ha + "<p class=\"nota\">Depois de preencher os campos: refazer o cálculo, conferir que nenhuma verificação falha nem fica não verificada, reemitir as pranchas em revisão nova e assinar a liberação (NR-18 18.12.4).</p>");
W("lista", "Lista de locação (resumo)", "<p>" + L.totais.pecas + " peças, " + i(L.totais.pesoKg, 2) + " kg" + (L.totais.m2Tela ? ", " + i(L.totais.m2Tela, 2) + " m² de tela" : "") + ".</p>" +
V(["Item", "Qnt.", "Peça"], f(L.linhas).map(function (oa) { return [{ t: String(oa.item), n: true }, { t: i(oa.qtd, oa.un === "m²" ? 2 : 0), n: true }, oa.nome]; })));
W("plano", "Plano de montagem (resumo)", "<ol>" + f(M.passos).map(function (oa) { return "<li>" + h(oa.titulo) + (oa.totalPecas ? " — " + oa.totalPecas + " peças" : "") + "</li>"; }).join("") + "</ol>" + f(M.desmontagem && M.desmontagem.avisos).map(function (oa) { return '<p class="verm">' + h(oa) + "</p>"; }).join(""));
var ia = {}, ja = []; f(N.itens).filter(function (oa) { return f(oa.momentos).indexOf("antes") >= 0; }).forEach(function (oa) { if (!ia[oa.grupo]) { ia[oa.grupo] = []; ja.push(oa.grupo); } ia[oa.grupo].push(oa); });
W("checklist", "Checklist de liberação (antes do 1º uso)", ja.map(function (oa) { return "<h3>" + h(oa) + "</h3><ul style=\"list-style:none;padding-left:0\">" + ia[oa].map(function (pa) { return "<li>☐ " + h(pa.texto) + ' <span class="nota">[' + h(pa.fonte || "") + "]</span></li>"; }).join("") + "</ul>"; }).join(""));
W("assinatura", "Responsável técnico e liberação", X + "<table class=\"t\"><tbody><tr><td>Responsável técnico</td><td>" + j(w.responsavel, "NOME DO RESPONSÁVEL TÉCNICO") + "</td><td>CREA/CAU</td><td>" + j(w.registro, "Nº DO REGISTRO") + "</td><td>ART</td><td>" + j(w.art, "Nº DA ART") + "</td></tr>" +
"<tr><td>Assinatura</td><td colspan=\"5\" style=\"height:12mm\"></td></tr><tr><td>Liberação de uso (NR-18 18.12.4)</td><td colspan=\"5\">" + j(w.liberadoPor, "NOME DE QUEM LIBEROU — profissional de SST ou responsável pela frente/obra") + " — " + j("", "DATA E ASSINATURA") + "</td></tr></tbody></table>" +
'<div class="assin"><div class="linha"></div><div>' + j(w.responsavel, "NOME DO RESPONSÁVEL TÉCNICO") + "</div></div>");
var ka = U.map(function (oa, pa) { return '<section class="sec" id="sec-' + oa.id + '"><h2><span class="num">' + (pa + 1) + "</span>" + h(oa.titulo) + "</h2>" + oa.html + "</section>"; }).join("");
var la = '<section class="capa" id="sec-capa"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>Memorial de cálculo — Andaime ' + (H ? "multidirecional" : "tubo-roll") + '</h1><p>' + h(P) + "</p>" + X +
"<table class=\"t\"><tbody><tr><td>Estrutura</td><td>Andaime " + I + ", " + i(B.comprimento, 2) + " m × " + i(B.largura, 2) + " m, piso do topo a " + i(B.alturaPiso, 2) + " m; " + L.totais.pecas + " peças, " + i(L.totais.pesoKg, 0) + " kg</td></tr>" +
"<tr><td>Situação do cálculo</td><td>" + (E && E.resumo ? h(E.resumo) : '<span class="verm">cálculo não executado</span>') + "</td></tr><tr><td>Empresa</td><td>" + j(w.empresa, "EMPRESA") + "</td></tr><tr><td>Contratante / proprietário</td><td>" + j(w.proprietario, "CONTRATANTE / PROPRIETÁRIO") + "</td></tr><tr><td>Responsável técnico</td><td>" + j(w.responsavel, "NOME DO RESPONSÁVEL TÉCNICO") + " — " + j(w.tituloProfissional, "TÍTULO PROFISSIONAL") + " — CREA " + j(w.registro, "Nº DO CREA") + "</td></tr><tr><td>ART</td><td>" + j(w.art, "Nº DA ART") + "</td></tr>" +
"<tr><td>Revisão / data</td><td>" + h(Q) + " / " + h(R) + "</td></tr></tbody></table></section>";
var ma = "Memorial de cálculo — Andaime " + (H ? "multidirecional" : "tubo-roll") + " — " + P;
var na = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="generator" content="OrçaPRO — AndaimeMemorial"><title>' + h(ma) + "</title><style>" + n + "</style></head><body>" + la + ka + "</body></html>";
return { ok: true, html: na, titulo: ma, secoes: [{ id: "capa", numero: null, titulo: "Capa" }].concat(U.map(function (oa, pa) { return { id: oa.id, numero: pa + 1, titulo: oa.titulo }; })), figuras: T, tabelas: S, avisos: A, liberado: D.liberado };
}
var s = { gerar: r, NORMAS: l };
a.AndaimeMemorial = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
