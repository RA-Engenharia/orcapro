/*RA:54fd8f1328c2ea4533be36acf805b510:d6517a17b66bec77807d05d40f772ed5*/
(function (a) {
"use strict";
function b(S, T) { if (a[S]) return a[S]; if (typeof require === "function") { try { return require(T); } catch (U) {} } return null; }
function c() { return b("HidPiscina", "./hidpiscina.js"); }
function d() { return b("BimInst", "./biminst.js"); }
function e() { return b("AcoPranchas", "./acopranchas.js"); }
function f() { return b("Prancha", "./prancha.js"); }
function g() { return b("HidPranchas", "./hidpranchas.js"); }
function h() { return b("HidPiscinaDados", "./hidpiscinadados.js") || { sinapi: { itens: [] } }; }
function i(S) { return Array.isArray(S) ? S : []; }
function j(S, T) { if (S === null || S === undefined || S === "") return T; var U = Number(S); return isFinite(U) ? U : T; }
function k(S) { return S == null ? "" : String(S); }
function l(S) { return k(S).replace(/[&<>"]/g, function (T) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[T]; }); }
function m(S, T) { if (S == null || !isFinite(S)) return "—"; var U = Math.pow(10, T); return (Math.round(S * U) / U).toFixed(T).replace(".", ","); }
function n(S) { return m(S, 2); }
function o(S) { return m(S, 1); }
var p = { pisc_succao: "Sucção", pisc_retorno: "Retorno", pisc_hidro: "Hidromassagem", pisc_aquec: "Aquecimento", pisc_dreno: "Dreno e descarte", pisc_reposicao: "Reposição de água potável", pluvial: "Saída do descarte (pluvial)", esgoto: "Saída do descarte (esgoto)" };
var q = { atende: "atende", nao_atende: "NÃO ATENDE", pendente: "pendente" };
function r() { var S = new Date(); return ("0" + S.getDate()).slice(-2) + "/" + ("0" + (S.getMonth() + 1)).slice(-2) + "/" + S.getFullYear(); }
var s = "body{font-family:Arial,Helvetica,sans-serif;color:#1d2733;margin:28px auto;max-width:980px;font-size:13px;line-height:1.45}" +
"h1{font-size:21px;margin:0 0 4px}h2{font-size:15.5px;margin:22px 0 6px;border-bottom:2px solid #0f2740;padding-bottom:3px}h3{font-size:13.5px;margin:14px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:12px}th,td{border:1px solid #c9d2dc;padding:4px 6px;vertical-align:top;text-align:left}" +
"th{background:#eef2f7}td.n{text-align:right;white-space:nowrap}.pend{color:#a3352b}.ok{color:#1b6e37}.nao{color:#a3352b;font-weight:700}" +
".muted{color:#5b6775}.capa{border:1px solid #c9d2dc;padding:10px 14px;border-radius:6px;background:#fafbfd}.tag{display:inline-block;padding:1px 6px;border-radius:4px;background:#eef2f7;font-size:11px}";
function t(S, T) { return "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + l(S) + "</title><style>" + s + "</style></head><body>" + T + "</body></html>"; }
function u(S, T, U) {
return "<table><thead><tr>" + S.map(function (V, W) { return "<th" + (U && U.indexOf(W) >= 0 ? ' class="n"' : "") + ">" + l(V) + "</th>"; }).join("") + "</tr></thead><tbody>" +
T.map(function (V) { return "<tr>" + V.map(function (W, X) { return "<td" + (U && U.indexOf(X) >= 0 ? ' class="n"' : "") + ">" + (W && W.html != null ? W.html : l(W)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
function v(S, T, U) {
T = T || {}; var V = S.dim || {}, W = V.piscina || {}, X = T.obra || {}, Y = T.empresa || {}, Z = T.responsavel || {};
return "<div class=\"capa\"><h1>" + l(U) + " — " + l(W.nome || "Piscina") + "</h1>" +
"<div class=\"muted\">" + l(X.nome || "Obra") + (X.endereco ? " · " + l(X.endereco) : "") + (X.cliente ? " · " + l(X.cliente) : "") + "</div>" +
"<div>" + (Y.nome ? l(Y.nome) + " · " : "") + (Z.nome ? "Responsável técnico: " + l(Z.nome) + (Z.crea ? " (CREA " + l(Z.crea) + ")" : "") + " · " : "") + "Revisão " + l(T.revisao || "R00") + " · " + l(T.data || r()) + "</div>" +
"<div style=\"margin-top:6px\">Situação do cálculo: <b class=\"" + (V.status === "atende" ? "ok" : (V.status === "nao_atende" ? "nao" : "pend")) + "\">" + l(q[V.status] || V.status || "—") + "</b>" +
(V.status !== "atende" ? " <span class=\"muted\">— com pendência ou verificação a conferir, este documento NÃO afirma atendimento (ver o item Pendências)</span>" : "") + "</div></div>";
}
function w(S) {
return u(["Tabela usada", "Documento", "Página / tabela", "Fonte"], i(S.normas).map(function (T) {
var U = T.tipo === "primaria" ? "primária" : "secundária";
if (T.exemplarLicenciado === false) U += " — conferido em exemplar de terceiro; a RA precisa do exemplar próprio";
return [T.titulo || T.chave, T.doc || T.norma, [T.pagina, T.tabela].filter(Boolean).join(" · "), U];
}));
}
function x(S, T) {
if (!S || !S.dim || !S.dim.ok) return { ok: false, motivo: "Lance o projeto da piscina primeiro (o dimensionamento não fechou)." };
var U = S.dim, V = U.piscina, W = v(S, T, "Memorial de cálculo da piscina");
W += "<h2>1. Objeto e premissas</h2>" + u(["Item", "Valor"], [
["Contorno", V.origem === "desenhado" ? "desenhado no OrçaPRO" : "do modelo arquitetônico (" + V.origem + ")"],
["Uso (NBR 10339, 4.2.1)", U.vazao && U.vazao.uso], ["Dimensões (eixo principal)", n(V.comprimento) + " × " + n(V.largura) + " m"],
["Área da superfície da água", n(V.area) + " m²"], ["Profundidade da água (rasa → funda)", n(V.profRasa) + " → " + n(V.profFunda) + " m (média " + n(V.profMedia) + " m)"],
["Volume", n(V.volume) + " m³"], ["Cota da borda / do nível da água", n(V.yBorda) + " / " + n(V.yAgua) + " m"]]);
W += "<h2>2. Normas e fontes</h2><p class=\"muted\">Cada número do cálculo vem de uma destas tabelas (dados-fonte/hidro/normas/piscina.json). Fonte secundária = manual de fabricante; o RT confere.</p>" + w(U);
W += "<h2>3. Memória de cálculo</h2>" + u(["Grandeza", "Cálculo", "Valor", "Un.", "Fonte"], i(U.memoria).map(function (ca) { return [ca.rotulo, ca.formula, ca.valor, ca.unidade, ca.fonte]; }), [2]);
var X = i(S.linhas);
W += "<h2>4. Tubulações (PVC soldável, NBR 5648)</h2>" + u(["Linha", "Sistema", "Conjunto", "Q (m³/h)", "DN", "L (m)", "Trechos", "Joelhos", "Tês"], X.map(function (ca) {
return [ca.id.replace(/^[^-]*-/, ""), p[ca.sistema] || ca.sistema, ca.conjunto === "succao" ? "sucção" : "recalque", n(ca.Q), ca.dn, n(ca.L), ca.trechos, ca.pecas.joelho_90, j(ca.pecas.te90_passagem_direta, 0) + j(ca.pecas.te90_saida_lado, 0)];
}), [3, 4, 5, 6, 7, 8]);
var Y = U.equipamentos || {}, Z = [];
function _(ca, da, ea) { if (da) Z.push([ca, da.fabricante + " " + da.codigo, ea || "", da.fonte]); }
_("Filtro de areia", Y.filtro, Y.filtro ? "área " + n(Y.filtro.area) + " m²; taxa " + o(Y.filtro.taxa) + " m³/h/m²" : "");
_("Motobomba de recirculação", Y.bomba, Y.bomba && Y.bomba.op ? "ponto " + n(Y.bomba.op.Q) + " m³/h × " + n(Y.bomba.op.H) + " mca; " + n(j(Y.bomba.norm.potencia_cv, null)) + " cv" : "");
_("Motobomba da hidromassagem", Y.bombaHidro, Y.bombaHidro && Y.bombaHidro.op ? "ponto " + n(Y.bombaHidro.op.Q) + " m³/h × " + n(Y.bombaHidro.op.H) + " mca" : "");
_("Coadeira", Y.coadeira, Y.coadeira ? "vazão máx. " + n(Y.coadeira.norm.vazao_max_m3h) + " m³/h" : "");
_("Ralo de fundo", Y.ralo, Y.ralo ? "vazão máx. " + n(Y.ralo.norm.vazao_max_m3h) + " m³/h (0,5 m/s nas aberturas)" : "");
_("Dispositivo de aspiração", Y.aspiracao, ""); _("Dispositivo de retorno", Y.retorno, "");
if (U.hidro && U.hidro.bocal) _("Bocal de hidromassagem", U.hidro.bocal, U.hidro.bocais + " un × " + n(U.hidro.q_bocal) + " m³/h");
if (U.aquecimento && U.aquecimento.solar && U.aquecimento.solar.placa) _("Placa coletora solar", U.aquecimento.solar.placa, U.aquecimento.solar.nPlacas + " placa(s); " + n(U.aquecimento.solar.areaColetores) + " m² de coletor");
if (U.aquecimento && U.aquecimento.bombaCalor) _("Bomba de calor", U.aquecimento.bombaCalor, o(j(U.aquecimento.bombaCalor.norm.capacidade_kw, null)) + " kW");
if (S.aquecimento && S.aquecimento.escolha) _("Motobomba do aquecimento solar", S.aquecimento.escolha, S.aquecimento.escolha.op ? "ponto " + n(S.aquecimento.escolha.op.Q) + " m³/h × " + n(S.aquecimento.escolha.op.H) + " mca (desnível " + n(S.aquecimento.estimativa.estatica) + " m)" : "");
W += "<h2>5. Equipamentos e dispositivos (catálogo do fabricante, com página)</h2>" + u(["Função", "Produto", "Dados", "Fonte"], Z);
var $ = U.estimativa || {};
W += "<h2>6. Altura manométrica e NPSH (com os comprimentos e conexões traçados)</h2>" + u(["Parcela", "Valor (mca)"], [
["Sucção (pior ramo)", n($.hs)], ["Recalque (bomba → filtro → retornos)", n($.hr)], ["Filtro sujo (na iminência da lavagem)", n($.filtro)], ["Válvula seletora", n($.seletora)],
["Saída no bocal de retorno (v²/2g)", n($.bocal)], ["Desnível estático (circuito fechado)", n($.estatica)], [{ html: "<b>Altura manométrica total</b>" }, { html: "<b>" + n($.amt) + "</b>" }]], [1]) +
u(["Trecho", "Q (m³/h)", "DN", "L (m)", "L eq. (m)", "v (m/s)", "h_f (mca)"], i($.detalhe).map(function (ca) { return [ca.papel, n(ca.Q), ca.dn, n(ca.L), n(ca.Leq), n(ca.v), n(ca.hf)]; }), [1, 2, 3, 4, 5, 6]);
if (U.npsh) W += u(["NPSH", "Valor"], [["Pressão atmosférica (m)", n(U.npsh.hAtm)], ["Pressão de vapor (m)", n(U.npsh.hVapor)], ["Desnível água → bomba (+ = afogada)", n(U.npsh.desnivel)], ["Perda na sucção (m)", n(U.npsh.hfSuccao)], [{ html: "<b>NPSH disponível</b>" }, { html: "<b>" + n(U.npsh.disp) + " m</b>" }], ["NPSH requerido", U.npsh.req != null ? n(U.npsh.req) + " m" : "não publicado em tabela pelo fabricante"]], [1]) + (U.npsh.obs ? "<p class=\"pend\">" + l(U.npsh.obs) + "</p>" : "");
W += "<h2>7. Verificações</h2>" + u(["Verificação", "Valor", "Limite", "Un.", "Situação", "Fonte"], i(S.verificacoes).map(function (ca) {
return [ca.nome, ca.valor, ca.limite, ca.unidade, { html: "<b class=\"" + (ca.status === "atende" ? "ok" : (ca.status === "nao_atende" ? "nao" : "pend")) + "\">" + l(q[ca.status] || ca.status) + "</b>" + (ca.obs ? "<div class=\"muted\">" + l(ca.obs) + "</div>" : "") }, ca.fonte];
}));
W += "<h2>8. Decisões de projeto (declaradas)</h2><ul>" + i(S.decisoes).map(function (ca) { return "<li>" + l(ca.texto) + "</li>"; }).join("") + "</ul>";
var aa = S.casa || {}, ba = U.casaMaquinas || {};
W += "<h2>9. Casa de máquinas</h2>" + u(["Item", "Valor"], [["Dimensões internas (C × L × pé-direito)", n(aa.C) + " × " + n(aa.L) + " × " + n(aa.H) + " m"], ["Nível", aa.nivel === "afogada" ? "enterrada — bomba abaixo do nível da água (afogada)" : "na superfície — bomba acima do nível da água"], ["Piso (cota)", n(aa.yPiso) + " m"], ["Alçapão de acesso", n(aa.alcapao) + " m"], ["Posição", aa.origem === "usuario" ? "definida pelo projetista (arrastada no modelo)" : "o melhor lugar calculado pelo OrçaPRO"]]) +
"<ul>" + i(ba.requisitos).map(function (ca) { return "<li>" + l(ca) + "</li>"; }).join("") + "</ul><p class=\"muted\">" + l(ba.fonte || "") + "</p>";
W += "<h2>10. Pendências (o que falta para o RT fechar)</h2>" + (i(S.pendencias).length ? "<ul>" + i(S.pendencias).map(function (ca) { return "<li class=\"pend\"><span class=\"tag\">" + l(ca.chave) + "</span> " + l(ca.motivo) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>") +
(i(S.avisos).length ? "<h3>Avisos</h3><ul>" + i(S.avisos).map(function (ca) { return "<li>" + l(ca.texto) + "</li>"; }).join("") + "</ul>" : "");
return { ok: true, titulo: "Memorial de cálculo da piscina", html: t("Memorial de cálculo da piscina", W) };
}
function y() {
var S = a.HidNormas || (typeof require === "function" ? (function () { try { return require("./hidnormas.js"); } catch (W) { return null; } })() : null);
var T = S && S.linhas ? S.linhas("pisc.qualidade_agua") : null;
if (!T || !T.length) return null;
var U = {}; T.forEach(function (W) { U[W.parametro] = Number(W.valor); });
var V = S.fonte("pisc.qualidade_agua") || {};
return { ph: [U.ph_min, U.ph_max], cloro: [U.cloro_livre_min, U.cloro_livre_max], lavapes: U.cloro_lavapes_min, fonte: (V.norma || "") + (V.edicao ? ":" + V.edicao : "") + (V.tabela ? ", " + V.tabela : "") };
}
function z(S, T) {
if (!S || !S.dim || !S.dim.ok) return { ok: false, motivo: "Lance o projeto da piscina primeiro." };
var U = S.dim, V = U.piscina, W = U.equipamentos || {}, X = v(S, T, "Manual de operação e manutenção da piscina");
var Y = U.vazao || {}, Z = W.bomba, _ = W.filtro, $ = y();
X += "<h2>1. O sistema instalado</h2><ul>" +
"<li>Volume: <b>" + n(V.volume) + " m³</b>; recirculação de projeto <b>" + n(Y.Q_m3h) + " m³/h</b> — a água inteira passa pelo filtro em até <b>" + o(Y.t_max_h) + " h</b> (NBR 10339:2018, 5.4.4.14, Tabela 4).</li>" +
(_ ? "<li>Filtro de areia " + l(_.fabricante + " " + _.codigo) + " com válvula seletora (" + l(_.fonte) + ").</li>" : "") +
(Z ? "<li>Motobomba " + l(Z.fabricante + " " + Z.codigo) + " com pré-filtro (cesto) na casa de máquinas.</li>" : "") +
"<li>Sucção: " + i(S.dispositivos).filter(function (aa) { return aa.tipo === "coadeira"; }).length + " coadeira(s), " + i(S.dispositivos).filter(function (aa) { return aa.tipo === "ralo"; }).length + " ralo(s) de fundo com grelha antiaprisionamento e " + i(S.dispositivos).filter(function (aa) { return aa.tipo === "aspiracao"; }).length + " dispositivo(s) de aspiração; retorno por " + i(S.dispositivos).filter(function (aa) { return aa.tipo === "retorno"; }).length + " bocal(is).</li>" +
(U.hidro ? "<li>Hidromassagem: " + U.hidro.bocais + " bocais com bomba própria, ligada pelo botão pneumático na borda.</li>" : "") +
(U.aquecimento ? "<li>Aquecimento: " + l(U.aquecimento.tipo === "solar" ? "solar (placas coletoras) com bomba própria" : (U.aquecimento.tipo === "bomba_calor" ? "bomba de calor" : U.aquecimento.tipo)) + "; água a " + o(U.aquecimento.tAgua) + " °C.</li>" : "") + "</ul>";
X += "<h2>2. Rotina diária</h2><ol><li>Ligar a filtração (seletora em <b>FILTRAR</b>) pelo tempo do item 1 — com a piscina em uso, sempre ligada.</li><li>Recolher as folhas da superfície (peneira) e esvaziar o cesto das coadeiras.</li>" +
($ ? "<li>Medir o pH e o cloro livre (kit) e anotar no livro de registro (item 6): <b>pH de " + o($.ph[0]) + " a " + o($.ph[1]) + "</b> e <b>cloro livre de " + o($.cloro[0]) + " a " + o($.cloro[1]) + " mg/L</b>" + ($.lavapes ? "; lava-pés com no mínimo " + o($.lavapes) + " mg/L" : "") + " (" + l($.fonte) + ").</li>" : "<li>Medir pH e cloro livre (kit) e anotar no livro de registro (item 6) — os limites da NBR 10818 não estão carregados (ver Pendências).</li>") + "<li>Conferir se o botão de emergência está desobstruído e visível.</li></ol>";
X += "<h2>3. Válvula seletora — quando usar cada posição</h2>" + u(["Posição", "Para quê", "Como"], [
["FILTRAR", "operação normal", "bomba ligada; a água passa pela areia e volta pelos retornos"],
["RETROLAVAR", "limpar a areia", "com a bomba DESLIGADA, mude a posição; ligue até a água sair limpa no visor de lavagem; o descarte vai para a rede indicada no projeto" + (S.dim.decisoes.some(function (aa) { return aa.id === "pisc.filtro_sujo"; }) ? " — faça quando a diferença entre os manômetros chegar ao valor do fabricante (ver memorial)" : "")],
["ENXAGUAR", "assentar a areia depois da retrolavagem", "1 a 2 minutos, depois volte para FILTRAR (conforme o manual do filtro)"],
["DRENAR", "aspirar sujeira pesada ou baixar o nível", "a água aspirada vai ao descarte sem passar pela areia"],
["RECIRCULAR", "circular sem filtrar (tratamento de choque)", "a água não passa pela areia"],
["FECHADO", "manutenção da bomba", "nunca ligue a bomba nesta posição"]]) + "<p class=\"muted\">⚠ Nunca mude a posição da seletora com a bomba ligada. Os tempos e a sequência exatos são os do manual do fabricante do filtro.</p>";
X += "<h2>4. Aspiração do fundo</h2><ol><li>Encher a mangueira de água e encaixá-la no dispositivo de aspiração (a tampa fecha sozinha ao retirar).</li><li>Fechar os registros das outras sucções no barrilete da casa de máquinas e deixar só a aspiração aberta.</li><li>Aspirar devagar; ao terminar, reabrir os registros na posição de operação (todos abertos).</li></ol>" +
(i(S.pendencias).some(function (aa) { return aa.chave === "pisc.fab.mangueira_aspiracao"; }) ? "<p class=\"pend\">O alcance da mangueira não foi publicado pelo fabricante: confira na obra se o aspirador alcança todo o fundo.</p>" : "");
X += "<h2>5. Manutenção periódica</h2>" + u(["Quando", "O quê"], [
["Semanal", "limpar o cesto do pré-filtro da bomba (bomba desligada, registros fechados); escovar paredes e fundo; aspirar"],
["Na diferença de pressão do fabricante", "retrolavar o filtro e enxaguar"],
["Mensal", "alcalinidade e dureza cálcica (NBR 10339, 6 h); conferir vazamentos no barrilete e na casa de máquinas; testar o botão de emergência"],
["Trimestral", "ácido cianúrico (recomendação da NBR 10339); conferir o ralo do piso da casa de máquinas"],
["Na periodicidade do fabricante", "trocar as tampas/grelhas antiaprisionamento dos ralos (o fabricante indica a troca periódica); trocar a areia do filtro"],
["Anual", "revisar motores, quadro de comando, DR e aterramento (NBR 5410); programa de manutenção pela NBR 5674"]]);
X += "<h2>6. Livro de registro (NBR 10339:2018, seção 6 h)</h2><p>Manter um livro com: volume dos tanques; número de banhistas simultâneos; vazão pelos filtros; anotação diária de banhistas, temperatura da água (e do ar, se coberta), limpidez, pH e desinfetante; mensal de alcalinidade e dureza; anormalidades; análises microbiológicas pela NBR 10818. (Piscina residencial: a anotação diária é recomendada, não exigida.)</p>";
X += "<h2>7. Casa de máquinas e produtos químicos (NBR 10339:2018, 6.1.2 e 6.2; 5.2.1 h)</h2><ul><li>Manter trancada; acesso só de pessoa autorizada.</li><li>Não armazenar produto químico que não esteja em uso; guardar em compartimento separado, em estrados ou prateleiras, nunca no piso, nas embalagens originais.</li><li>Nunca misturar produtos; diluir sempre o produto na água (nunca a água no produto); não fumar perto dos produtos.</li><li>Em vazamento: limpar e ventilar na hora. Manter as FISPQ e os manuais dos equipamentos.</li><li>O ralo do piso tem de escoar: casa enterrada inunda.</li></ul>";
X += "<h2>8. Segurança</h2><ul><li>Nunca tirar as grelhas dos ralos com a bomba ligada; grelha quebrada = piscina interditada até a troca.</li><li>Nunca nadar com capa de proteção ou térmica sobre a água.</li><li>O botão de emergência desliga toda a circulação: mostre a todos onde fica.</li><li>Equipamento elétrico só com DR e aterramento (NBR 5410).</li></ul>";
if (U.hidro) X += "<h2>9. Hidromassagem</h2><ul><li>Liga e desliga pelo botão pneumático na borda (sem eletricidade junto da água).</li><li>Não ligar com o nível da água abaixo dos bocais nem com a grelha da sucção obstruída.</li><li>Cada bocal tem a sua entrada de ar: mantenha-a desobstruída.</li></ul>";
if (U.aquecimento) X += "<h2>10. Aquecimento</h2><ul>" + (U.aquecimento.tipo === "solar" ? "<li>A bomba do aquecimento liga pelo controlador (sol nas placas mais quente que a água). Registros da derivação abertos; o by-pass fica parcialmente fechado conforme o ajuste do instalador.</li><li>Lave as placas com água; inspecione vazamentos depois de granizo.</li>" : "<li>Siga o manual da bomba de calor: vazão mínima pelo aparelho, by-pass e registros da derivação.</li>") + "<li>Use a capa térmica à noite: a evaporação é a maior perda de calor.</li></ul>";
X += "<h2>Pendências deste projeto</h2>" + (i(S.pendencias).length ? "<ul>" + i(S.pendencias).map(function (aa) { return "<li class=\"pend\">" + l(aa.motivo) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
return { ok: true, titulo: "Manual de operação e manutenção da piscina", html: t("Manual de operação e manutenção da piscina", X) };
}
function A(S) { var T = i(h().sinapi && h().sinapi.itens).filter(function (U) { return U.chave === S; })[0]; return T || null; }
function B(S, T, U) {
var V = { linhas: [], avisos: [] }, W = d();
function X(fa, ga, ha, ia, ja, ka, la) { V.linhas.push({ grupo: fa, descricao: ga, unidade: ha, quantidade: ia, codigo: ja ? ja.codigo : "", sinapi: ja ? ja.descricao : "", status: ja ? "SINAPI " + (h().sinapi.mes || "") : "pendente", fonte: ka || "", obs: la || "" }); }
var Y = U && U.geometria ? U.geometria.id : null, Z = i(S && S.familias).filter(function (fa) { return Y && String(fa.id).indexOf(Y + "-") === 0; });
var _ = {};
Z.forEach(function (fa) { var ga = fa.famId + "|" + k(fa.inst && fa.inst.Produto); (_[ga] = _[ga] || { f: fa, n: 0 }).n++; });
var $ = b("HidPiscinaFam", "./hidpiscinafam.js");
Object.keys(_).forEach(function (fa) {
var ga = _[fa], ha = $ && $.porId(ga.f.famId), ia = ha ? ha.nome : ga.f.famId, ja = k(ga.f.inst && ga.f.inst.Produto);
var ka = null;
if (ga.f.famId === "hid-pisc-coletor") ka = A("coletor_laje");
if (ga.f.famId === "hid-pisc-registro") { var la = j(ga.f.inst && ga.f.inst.DN, 0); ka = A("registro_esfera_soldavel_" + la); }
if (ga.f.famId === "hid-pisc-coletor" && ka) {
var ma = 0; Z.forEach(function (pa) { if (pa.famId === "hid-pisc-coletor") ma += j(pa.inst.Largura, 0) * j(pa.inst.Profundidade, 0); });
var na = j((/(\d+,\d+) M2/.exec(ka.descricao) || [])[1] ? String((/(\d+,\d+) M2/.exec(ka.descricao) || [])[1]).replace(",", ".") : null, null);
var oa = U.dim && U.dim.aquecimento && U.dim.aquecimento.solar ? U.dim.aquecimento.solar.areaColetores : ma;
X("Aquecimento", ia + (ja ? " — " + ja : ""), ka.unidade, na ? Math.ceil(oa / na - 1e-9) : ga.n, ka, k(ga.f.inst && ga.f.inst.Fonte), "composição por placa de " + (na ? n(na) : "—") + " m² 'ou área equivalente': quantidade = área de coletor do cálculo ÷ área da composição");
return;
}
X(/bomba|filtro|casa|quadro|caixa-descarte|poco/.test(ga.f.famId) ? "Equipamentos e casa de máquinas" : "Dispositivos do tanque", ia + (ja ? " — " + ja : ""), "un", ga.n, ka, k(ga.f.inst && ga.f.inst.Fonte), ka ? "" : "sem composição SINAPI deste produto — cotação do fornecedor");
});
var aa = null; try { aa = W && W.qto ? W.qto(S, T) : null; } catch (fa) { aa = null; V.avisos.push("quantitativo do modelo: " + fa.message); }
var ba = 0;
if (aa) {
i(aa.tubos).filter(function (fa) { return /^pisc_/.test(fa.sistema); }).forEach(function (fa) {
ba += j(fa.metros, 0);
X("Tubulação", "Tubo PVC soldável DN " + fa.dn + " — " + (p[fa.sistema] || fa.sistema), "m", Math.round(j(fa.quantidade, 0) * 100) / 100, fa.sinapi && fa.sinapi.status === "ok" ? { codigo: fa.sinapi.codigo, descricao: fa.sinapi.descricao } : null, "modelo (BimInst)", fa.sinapi && fa.sinapi.status !== "ok" ? fa.sinapi.motivo : "aplicação SINAPI 'reservação (barrilete)'");
});
i(aa.conexoes).filter(function (fa) { return /^pisc_/.test(fa.sistema); }).forEach(function (fa) {
X("Conexões", fa.nome + " PVC soldável DN " + fa.dn + (fa.dn2 ? " × " + fa.dn2 : "") + " — " + (p[fa.sistema] || fa.sistema), "un", fa.n, fa.sinapi && fa.sinapi.status === "ok" ? { codigo: fa.sinapi.codigo, descricao: fa.sinapi.descricao } : null, "modelo (BimInst)", fa.sinapi && fa.sinapi.status !== "ok" ? fa.sinapi.motivo : "");
});
}
i(S && S.instalacoes && S.instalacoes.trechos).forEach(function (fa) {
if (!Y || String(fa.id) !== Y + "-saida-descarte") return;
X("Tubulação", "Tubo DN " + fa.dn + " — saída da caixa receptora do descarte (espera para a rede " + (fa.sistema === "esgoto" ? "de esgoto" : "pluvial") + ")", "m", Math.round(j(fa.comprimento, 0) * 100) / 100, null, "modelo (BimInst)", "liga na rede da obra; composição SINAPI pela rede escolhida");
});
var ca = { largura: 0.40, profundidade: 0.60 };
var da = 0; i(S && S.instalacoes && S.instalacoes.trechos).forEach(function (fa) { if (/^pisc_/.test(fa.sistema) && Math.max(fa.p1.y, fa.p2.y) < j(U.geometria && U.geometria.yBorda, 0) && Math.abs(fa.p1.y - fa.p2.y) < 1e-6) da += j(fa.comprimento, 0); });
if (da > 0) {
var ea = Math.round(da * ca.largura * ca.profundidade * 100) / 100;
X("Serviços", "Escavação manual de vala para os tubos da piscina (" + n(da) + " m × " + n(ca.largura) + " × " + n(ca.profundidade) + " m)", "m³", ea, A("escavacao_vala"), "comprimento horizontal enterrado do modelo", "seção de vala de referência (critério do projetista) — ajustar à execução");
X("Serviços", "Reaterro manual da vala", "m³", ea, A("reaterro_vala"), "idem", "descontar o volume dos tubos na execução");
}
return V;
}
function C(S, T, U) {
var V = U || a.ExcelJS || b("ExcelJS", "exceljs");
if (!V) return Promise.reject(new Error("ExcelJS não carregado"));
var W = new V.Workbook(), X = S.dim || {};
var Y = "FF0F2740", Z = "FFFFFFFF";
function _(aa, ba, ca, da) {
var ea = W.addWorksheet(aa); ea.addRow(ba);
var fa = ea.getRow(1); fa.font = { bold: true, color: { argb: Z } }; fa.eachCell(function (ga) { ga.fill = { type: "pattern", pattern: "solid", fgColor: { argb: Y } }; ga.alignment = { wrapText: true, vertical: "middle" }; });
ca.forEach(function (ga) { var ha = ea.addRow(ga); ha.alignment = { wrapText: true, vertical: "top" }; });
(da || []).forEach(function (ga, ha) { ea.getColumn(ha + 1).width = ga; });
ea.views = [{ state: "frozen", ySplit: 1 }];
return ea;
}
_("Cálculo", ["Grandeza", "Cálculo", "Valor", "Unidade", "Fonte"], i(X.memoria).map(function (aa) { return [aa.rotulo, aa.formula, aa.valor, aa.unidade, aa.fonte]; }), [34, 60, 14, 10, 60]);
_("Linhas", ["Linha", "Sistema", "Q (m³/h)", "DN", "L (m)", "Joelhos", "Tês"], i(S.linhas).map(function (aa) { return [aa.id, p[aa.sistema] || aa.sistema, aa.Q, aa.dn, aa.L, aa.pecas.joelho_90, j(aa.pecas.te90_passagem_direta, 0) + j(aa.pecas.te90_saida_lado, 0)]; }), [22, 18, 10, 8, 10, 10, 8]);
_("Verificações", ["Verificação", "Valor", "Limite", "Unidade", "Situação", "Fonte"], i(S.verificacoes).map(function (aa) { return [aa.nome, aa.valor, aa.limite, aa.unidade, q[aa.status] || aa.status, aa.fonte]; }), [60, 12, 20, 10, 14, 70]);
var $ = _("Quantitativo", ["Grupo", "Descrição", "Un.", "Quantidade", "SINAPI", "Descrição SINAPI", "Situação", "Fonte", "Observação"], i(T && T.linhas).map(function (aa) { return [aa.grupo, aa.descricao, aa.unidade, aa.quantidade, aa.codigo, aa.sinapi, aa.status, aa.fonte, aa.obs]; }), [22, 60, 6, 12, 10, 60, 16, 40, 50]);
$.getColumn(4).numFmt = "#,##0.00";
_("Pendências", ["Chave", "O que falta"], i(S.pendencias).map(function (aa) { return [aa.chave, aa.motivo]; }), [34, 120]);
return W.xlsx.writeBuffer();
}
var D = { formato: "A1", escalas: [20, 25, 50, 75, 100, 125, 150, 200], margem: 12, hTitulo: 5, hTexto: 2.5, hRot: 2.0, hTab: 2.2, rDisp: 1.4, tabLin: 4.2,
cores: { pisc_succao: "#00838F", pisc_retorno: "#29B6F6", pisc_hidro: "#7E57C2", pisc_aquec: "#EF6C00", pisc_dreno: "#8D6E63", pisc_reposicao: "#1565C0" }, pena: 0.35, penaFina: 0.18, isoAng: 30 };
var E = { coadeira: "CO", aspiracao: "AS", retorno: "RE", ralo: "RF", hidro: "HI", succao_hidro: "SH", refletor: "IL" };
function F() {
var S = g(), T = e(), U = S && S.estilo ? S.estilo() : (T ? T.estilo() : null); if (!U) return null;
Object.keys(D.cores).forEach(function (V) { var W = S.PSC && S.PSC.cor; U.camadas["PISC-" + V] = { mm: D.pena, dash: null, cor: (W && W[V]) || D.cores[V] }; });
U.camadas["PISC-AGUA"] = { mm: D.penaFina, dash: "4 2", cor: "#1E6FD9" };
return U;
}
function G(S) { var T = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }; S.forEach(function (U) { T.x0 = Math.min(T.x0, U[0]); T.y0 = Math.min(T.y0, U[1]); T.x1 = Math.max(T.x1, U[0]); T.y1 = Math.max(T.y1, U[1]); }); return T; }
function H(S, T, U, V) { for (var W = 0; W < D.escalas.length; W++) { var X = D.escalas[W]; if (S * 1000 / X <= U && T * 1000 / X <= V) return X; } return D.escalas[D.escalas.length - 1]; }
function I(S, T, U) { this.b = S; this.j = T; this.e = U; this.k = 1000 / U; var V = (S.x1 - S.x0) * this.k, W = (S.y1 - S.y0) * this.k; this.ox = T.x + (T.w - V) / 2; this.oy = T.y + (T.h - W) / 2; }
I.prototype.p = function (S, T) { return [this.ox + (S - this.b.x0) * this.k, this.oy + (T - this.b.y0) * this.k]; };
function J(S, T, U, V, W) { S.texto(T, U, V, D.hTitulo, { cor: "#000" }); if (W) S.texto(T, U + D.hTitulo + 1.5, "ESCALA 1:" + W, D.hTexto); }
function K(S, T, U) { S = k(S); var V = e(); while (S.length > 4 && V && V.largTexto && V.largTexto(S, U) > T) S = S.slice(0, -1); return S; }
function L(S, T, U, V, W, X) {
var Y = D.tabLin, Z = X.reduce(function (aa, ba) { return aa + ba; }, 0), _ = U;
S.ret(T, _, Z, Y, "HID-TABELA"); var $ = T; V.forEach(function (aa, ba) { S.texto($ + 1, _ + Y - 1.2, aa, D.hTab); $ += X[ba]; }); _ += Y;
W.forEach(function (aa) { S.ret(T, _, Z, Y, "HID-TABELA"); var ba = T; aa.forEach(function (ca, da) { S.texto(ba + 1, _ + Y - 1.2, K(ca, X[da] - 1.5, D.hTab), D.hTab); ba += X[da]; }); _ += Y; });
return _;
}
function M(S, T) { var U = g(), V = U && U._int && U._int.geoHid; return V ? V(S, T) : S.geometria(T, "paisagem", "RA"); }
function N(S) {
if (!S || !S.ok) return [];
var T = i(S.pendencias).map(function (W) { return "Piscina: " + k(W.motivo); });
var U = i(S.falhasRota).map(function (W) { return k(W.nome); });
if (U.length) T.push("Piscina: sem espaço para contornar o tanque, " + (U.length > 1 ? "estas linhas saíram em linha reta e podem cruzá-lo" : "esta linha saiu em linha reta e pode cruzá-lo") + ": " + U.join("; ") + ". Afaste a casa de máquinas da piscina e lance de novo.");
i(S.verificacoes).forEach(function (W) { if (W.status === "nao_atende") T.push("Piscina, não atende: " + k(W.nome) + " (" + k(W.valor) + " " + k(W.unidade) + "; limite " + k(W.limite) + ")"); });
var V = i(S.verificacoes).filter(function (W) { return W.status === "pendente"; }).map(function (W) { return k(W.nome); });
if (V.length) T.push("Piscina, sem dado para verificar: " + V.join("; "));
return T;
}
function O(S, T, U) {
U = U || {};
var V = e(), W = f(), X = F(), Y = [];
if (!V || !W || !X || !T || !T.ok) return { ok: false, folhas: [], avisos: ["Motores de prancha não carregados ou projeto da piscina não lançado."] };
var Z = T.geometria, _ = T.dim, $ = Z.id, aa = T.cm, ba = T.casa;
var ca = {}; i(T.ops).forEach(function (_a) { if (_a && _a.op === "trecho" && _a.piscLinha) ca[_a.id] = _a.piscLinha; });
var da = i(S && S.instalacoes && S.instalacoes.trechos).filter(function (_a) { return /^pisc_/.test(_a.sistema); }).map(function (_a) { var $a = JSON.parse(JSON.stringify(_a)); $a.piscLinha = ca[_a.id] || null; return $a; });
var ea = i(S && S.familias).filter(function (_a) { return String(_a.id).indexOf($ + "-") === 0; });
var fa = U.formato || D.formato, ga = M(W, fa), ha = ga.area;
var ia = [], ja = (U.prefixo || "PIS").toUpperCase(), ka = U.revisao || "R00", la = U.data || r();
function ma(_a, $a) { var ab = g()._int, bb = ab.marcarCamadas(new V.Desenho(X, [])); bb._area = ha; ia.push({ id: _a, titulo: $a, D: bb, escala: "INDICADA", chk: { tubos: [], cotas: [], pecas: [] } }); return ia[ia.length - 1]; }
function na(_a, $a) { var ab = Math.cos(aa.rotY), bb = Math.sin(aa.rotY); return { x: aa.x + _a * ab + $a * bb, z: aa.z - _a * bb + $a * ab }; }
function oa(_a) { var $a = ba.C / 2 + _a, ab = ba.L / 2 + _a; return [na(-$a, -ab), na($a, -ab), na($a, ab), na(-$a, ab)]; }
var pa = g() && g()._int, qa = g();
if (!pa || !pa.tituloVistaRv || !pa.marcarCamadas) return { ok: false, folhas: [], avisos: ["Gerador de pranchas hidro não carregado: folhas da piscina não geradas."] };
var ra = { escalas: [10, 20, 25, 50, 75, 100, 125, 150, 200], escalasDet: [5, 10, 20, 25, 50], tituloK: 0.6, folgaVista: 34, alcanceArq: 1.5, alcanceTubo: 4, ep: 0.2, epCasa: 0.12, dMinTubo: 0.9, hRot: 3, hPeq: 2.6,
agua: "#e6f4fc", parede: "#ececec", offCota: 9, tab: { tit: 7.2, cab: 7, lin: 6.2, hTit: 3.4, hCab: 2.8, hLin: 2.7 } };
var sa = { x: ga.coluna.x + 4, y: ha.y, w: ga.coluna.w - 8 };
function ta(_a) { return qa.PSC.camada[_a] || "HID-SIMBOLO"; }
function ua(_a) { return qa.PSC.cor[_a] || "#000"; }
function va(_a, $a, ab) {
var bb = 0, cb = 1, db = $a[0] - _a[0], eb = $a[1] - _a[1], fb = [-db, db, -eb, eb], gb = [_a[0] - ab.x, ab.x + ab.w - _a[0], _a[1] - ab.y, ab.y + ab.h - _a[1]];
for (var hb = 0; hb < 4; hb++) { if (Math.abs(fb[hb]) < 1e-12) { if (gb[hb] < 0) return null; continue; } var ib = gb[hb] / fb[hb]; if (fb[hb] < 0) bb = Math.max(bb, ib); else cb = Math.min(cb, ib); }
return bb < cb ? [[_a[0] + db * bb, _a[1] + eb * bb], [_a[0] + db * cb, _a[1] + eb * cb]] : null;
}
function wa(_a, $a) { var ab = $a === _a.p1 ? _a.p2 : _a.p1, bb = [ab.x - $a.x, ab.y - $a.y, ab.z - $a.z], cb = Math.hypot(bb[0], bb[1], bb[2]) || 1; return da.some(function (db) { if (db === _a || db.sistema !== _a.sistema) return false; return [[db.p1, db.p2], [db.p2, db.p1]].some(function (eb) { if (Math.hypot(eb[0].x - $a.x, eb[0].y - $a.y, eb[0].z - $a.z) > 0.005) return false; var fb = [eb[1].x - $a.x, eb[1].y - $a.y, eb[1].z - $a.z], gb = Math.hypot(fb[0], fb[1], fb[2]) || 1; return Math.abs(bb[0] * fb[0] + bb[1] * fb[1] + bb[2] * fb[2]) / cb / gb < 0.9; }); }); }
function xa(_a, $a, ab, bb, cb, db) {
var eb = va(ab, bb, cb); if (!eb) return null; var fb = function (gb, hb) { return Math.hypot(gb[0] - hb[0], gb[1] - hb[1]) < 0.01; };
ya(_a, eb[0], eb[1], $a, db, fb(eb[0], ab) && wa($a, $a.p1), fb(eb[1], bb) && wa($a, $a.p2)); return eb;
}
function ya(_a, $a, ab, bb, cb, db, eb) {
var fb = _a.D, gb = Math.max(j(bb.dn, 50) / 1000 * cb, ra.dMinTubo) / 2, hb = Math.hypot(ab[0] - $a[0], ab[1] - $a[1]), ib = [], jb;
if (hb < 0.1) { for (jb = 0; jb < 20; jb++) ib.push([$a[0] + gb * Math.cos(jb * Math.PI / 10), $a[1] + gb * Math.sin(jb * Math.PI / 10)]); _a.chk.pecas.push([$a[0] - gb, $a[1] - gb, $a[0] + gb, $a[1] + gb]); }
else { var kb = -(ab[1] - $a[1]) / hb * gb, lb = (ab[0] - $a[0]) / hb * gb; if (db) $a = [$a[0] - lb, $a[1] + kb]; if (eb) ab = [ab[0] + lb, ab[1] - kb]; ib = [[$a[0] + kb, $a[1] + lb], [ab[0] + kb, ab[1] + lb], [ab[0] - kb, ab[1] - lb], [$a[0] - kb, $a[1] - lb]]; _a.chk.tubos.push([$a[0], $a[1], ab[0], ab[1]]); _a.chk.pecas.push(za([[Math.min($a[0], ab[0]) - (Math.abs(kb) > Math.abs(lb) ? gb : 0), Math.min($a[1], ab[1]) - (Math.abs(lb) > Math.abs(kb) ? gb : 0)], [Math.max($a[0], ab[0]) + (Math.abs(kb) > Math.abs(lb) ? gb : 0), Math.max($a[1], ab[1]) + (Math.abs(lb) > Math.abs(kb) ? gb : 0)]])); }
pa.poliCheio(fb, ib, ua(bb.sistema), "#000", 0.09, ta(bb.sistema));
}
function za(_a) { var $a = G(_a); return [$a.x0, $a.y0, $a.x1, $a.y1]; }
function Aa(_a, $a, ab, bb, cb) {
var db = []; try { db = typeof U.avaliarFam === "function" ? pa.linhasLoucas(S, U.avaliarFam, ab, function (hb) { return hb.id === $a.id; }) : []; } catch (hb) { db = []; }
var eb = [], fb = [];
db.forEach(function (hb) { for (var ib = 0; ib + 1 < hb.length; ib++) { var jb = va(bb(hb[ib][0], hb[ib][1], hb[ib][2]), bb(hb[ib + 1][0], hb[ib + 1][1], hb[ib + 1][2]), cb); if (jb) { fb.push(jb); eb.push(jb[0], jb[1]); } } });
if (!eb.length) return null;
fb.forEach(function (hb) { _a.D.linha(hb[0][0], hb[0][1], hb[1][0], hb[1][1], "HID-CONEXAO"); });
var gb = za(eb); _a.chk.pecas.push(gb); return gb;
}
function Ba(_a, $a) { _a.D.circ($a[0], $a[1], D.rDisp, "HID-SIMBOLO"); var ab = [$a[0] - D.rDisp, $a[1] - D.rDisp, $a[0] + D.rDisp, $a[1] + D.rDisp]; _a.chk.pecas.push(ab); return ab; }
function Ca(_a, $a, ab, bb, cb) { bb = bb || ra.hRot; _a.D.texto($a[2] + 1.2, $a[1] - 0.6, ab, bb, { evitar: true, alvo: [($a[0] + $a[2]) / 2, ($a[1] + $a[3]) / 2], cor: cb }); }
function Da(_a, $a, ab, bb, cb) {
var db = G(ab), eb = ra.hRot, fb = 0, gb = eb * 1.7, hb;
$a.forEach(function (rb, sb) { fb = Math.max(fb, rb.length * (sb ? eb : cb) * 0.62); });
var ib = cb + ($a.length - 1) * gb, jb = _a.chk.pecas.slice(), kb = null;
function lb(rb, sb) { var tb = false; for (var ub = 0, vb = ab.length - 1; ub < ab.length; vb = ub++) if ((ab[ub][1] > sb) !== (ab[vb][1] > sb) && rb < (ab[vb][0] - ab[ub][0]) * (sb - ab[ub][1]) / (ab[vb][1] - ab[ub][1]) + ab[ub][0]) tb = !tb; return tb; }
for (var mb = db.y0 + 1; mb + ib <= db.y1 - 1; mb += 1) for (var nb = db.x0 + 1; nb + fb <= db.x1 - 1; nb += 1) {
var ob = Math.hypot(nb + fb / 2 - bb[0], mb + ib / 2 - bb[1]); if (kb && ob >= kb.d) continue;
if (![[nb, mb], [nb + fb, mb], [nb + fb, mb + ib], [nb, mb + ib]].every(function (rb) { return lb(rb[0], rb[1]); })) continue;
if (jb.some(function (rb) { return rb[0] < nb + fb + 1 && rb[2] > nb - 1 && rb[1] < mb + ib + 1 && rb[3] > mb - 1; })) continue;
kb = { x: nb, y: mb, d: ob };
}
var pb = kb ? kb.x + fb / 2 : bb[0], qb = kb ? kb.y + cb : bb[1];
for (hb = 0; hb < $a.length; hb++) _a.D.texto(pb, qb + hb * gb, $a[hb], hb ? eb : cb, { al: "C", evitar: !kb });
return !!kb;
}
function Ea(_a, $a, ab, bb) {
var cb = $a.slice().sort(function (kb, lb) { return kb.m - lb.m; }), db = []; cb.forEach(function (kb) { if (!db.length || kb.m - db[db.length - 1].m > 0.015) db.push(kb); });
if (db.length < 2) return;
var eb = db[0].p, fb = db[db.length - 1].p, gb = Math.hypot(fb[0] - eb[0], fb[1] - eb[1]) || 1, hb = (fb[1] - eb[1]) / gb, ib = -(fb[0] - eb[0]) / gb, jb = hb * ab[0] + ib * ab[1] >= 0 ? 1 : -1;
_a.D.cadeia(db.map(function (kb) { return kb.p; }), jb * bb, db.slice(1).map(function (kb, lb) { return n(kb.m - db[lb].m); }), { h: ra.hRot });
_a.chk.cotas.push([eb[0] + hb * jb * bb, eb[1] + ib * jb * bb, fb[0] + hb * jb * bb, fb[1] + ib * jb * bb]);
}
function Fa(_a, $a, ab, bb, cb, db, eb) {
var fb = _a.D, gb = fb.sg.slice(eb || 0); if (gb.length) { var hb = Infinity, ib = -Infinity; gb.forEach(function (jb) { hb = Math.min(hb, jb[0], jb[2]); ib = Math.max(ib, jb[1], jb[3]); }); ab = Math.min(ab, ib + 9); if (eb == null || db) $a = Math.max($a, hb); }
fb._tituloK = ra.tituloK; fb._tituloMaxW = db || null; pa.tituloVistaRv(fb, $a, ab, bb, cb ? "ESC 1:" + cb : "SEM ESCALA"); fb._tituloK = null; fb._tituloMaxW = null; }
function Ga(_a, $a, ab, bb, cb, db, eb) {
var fb = _a.D, gb = ra.tab, hb = db.reduce(function (kb, lb) { return kb + lb; }, 0), ib = db.map(function (kb) { return sa.w * kb / hb; });
function jb(kb, lb, mb, nb) { var ob = sa.x; kb.forEach(function (pb, qb) { fb.ret(ob, $a, ib[qb], mb, "HID-TABELA"); var rb = K(pb, ib[qb] - 2.4, lb); if (nb || (eb && eb[qb])) fb.texto(ob + ib[qb] / 2, $a + mb / 2, rb, lb, { al: "C", meio: true }); else fb.texto(ob + 1.4, $a + mb / 2, rb, lb, { meio: true }); ob += ib[qb]; }); $a += mb; }
fb.ret(sa.x, $a, sa.w, gb.tit, "HID-TABELA"); fb.texto(sa.x + sa.w / 2, $a + gb.tit / 2, ab, gb.hTit, { al: "C", meio: true }); $a += gb.tit;
jb(bb, gb.hCab, gb.cab, true); cb.forEach(function (kb) { jb(kb, gb.hLin, gb.lin, false); });
return $a + 6;
}
function Ha(_a, $a) {
var ab = _a.D, bb = qa.PSC.sis.filter(function (cb) { return da.some(function (db) { return db.sistema === cb; }); });
ab.texto(sa.x, $a + 3.4, "CORES POR SISTEMA", ra.tab.hTit); $a += 8;
bb.forEach(function (cb) { pa.poliCheio(ab, [[sa.x, $a], [sa.x + 15, $a], [sa.x + 15, $a + 2.5], [sa.x, $a + 2.5]], ua(cb), "#000", 0.09, ta(cb)); ab.texto(sa.x + 18, $a + 2.4, qa.PSC.sigla[cb] + " - " + qa.PSC.nome[cb], ra.hRot); $a += 5.4; });
return $a + 4;
}
function Ia(_a, $a, ab) {
var bb = _a.D; bb.texto(sa.x, $a + 3.4, "NOTAS", ra.tab.hTit); $a += 9;
ab.filter(Boolean).forEach(function (cb, db) { pa.quebrarNota((db + 1) + ". " + cb, ra.hRot, sa.w - 2).forEach(function (eb) { bb.texto(sa.x, $a, eb, ra.hRot); $a += ra.hRot * 1.5; }); $a += 1.4; });
return $a;
}
var Ja = Z.eixo.u, Ka = Z.eixo.v || { x: -Z.eixo.u.z, z: Z.eixo.u.x };
function La(_a) { return _a.x * Ja.x + _a.z * Ja.z; }
function Ma(_a) { return _a.x * Ka.x + _a.z * Ka.z; }
function Na(_a, $a) { return { x: _a * Ja.x + $a * Ka.x, z: _a * Ja.z + $a * Ka.z }; }
var Oa = Math.min.apply(null, Z.contorno.map(Ma)), Pa = Math.max.apply(null, Z.contorno.map(Ma));
var Qa = {}, Ra = i(T.dispositivos).map(function (_a) { var $a = E[_a.tipo] || "D"; Qa[$a] = (Qa[$a] || 0) + 1; return { d: _a, sigla: $a, nome: $a + Qa[$a], fam: ea.filter(function (ab) { return ab.id === _a.id; })[0] || null }; });
var Sa = { CO: "Coadeira (skimmer)", AS: "Dispositivo de aspiração", RE: "Bocal de retorno", RF: "Ralo de fundo antiaprisionamento", HI: "Bocal de hidromassagem", SH: "Sucção da hidro (grelha)", IL: "Refletor LED" };
var Ta = function (_a) { return Math.abs(_a.p1.y - _a.p2.y); };
(function () {
var _a = ma("planta", "PISCINA — PLANTA DOS DISPOSITIVOS E TUBULAÇÕES"), $a = _a.D;
var ab = G(Z.contorno.concat(oa(ra.epCasa)).map(function (Wb) { return [Wb.x, Wb.z]; })), bb = [[ab.x0, ab.y0], [ab.x1, ab.y1]];
function cb(Wb) { return Wb.x > ab.x0 - ra.alcanceTubo && Wb.x < ab.x1 + ra.alcanceTubo && Wb.z > ab.y0 - ra.alcanceTubo && Wb.z < ab.y1 + ra.alcanceTubo; }
da.forEach(function (Wb) { [Wb.p1, Wb.p2].forEach(function (Xb) { if (cb(Xb)) bb.push([Xb.x, Xb.z]); }); });
var db = G(bb), eb = ha.h - 26, fb = { x: ha.x + ra.folgaVista, y: ha.y + ra.folgaVista, w: ha.w - 2 * ra.folgaVista, h: eb - 2 * ra.folgaVista }, gb = 0;
ra.escalas.slice(1).some(function (Wb) { gb = Wb; return (db.x1 - db.x0) * 1000 / Wb <= fb.w && (db.y1 - db.y0) * 1000 / Wb <= fb.h; });
var hb = new I(db, fb, gb), ib = { x: ha.x + 2, y: ha.y + 2, w: ha.w - 4, h: eb - 4 }, jb = function (Wb, Xb, Yb) { return hb.p(Wb, Yb); };
_a.escala = "1:" + gb;
var kb = hb.p(db.x0 - ra.alcanceArq, db.y0 - ra.alcanceArq), lb = hb.p(db.x1 + ra.alcanceArq, db.y1 + ra.alcanceArq), mb = { x: Math.max(ib.x, kb[0]), y: Math.max(ib.y, kb[1]) }; mb.w = Math.min(ib.x + ib.w, lb[0]) - mb.x; mb.h = Math.min(ib.y + ib.h, lb[1]) - mb.y;
i(S && S.caixas).forEach(function (Wb) {
if (!Wb || Wb.tipo !== "parede" || !(Wb.comprimento > 0)) return;
var Xb = Math.cos(Wb.rotY || 0), Yb = Math.sin(Wb.rotY || 0), Zb = Wb.comprimento / 2, _b = j(Wb.espessura, 0) / 2, $b = [[-Zb, -_b], [Zb, -_b], [Zb, _b], [-Zb, _b]].map(function (ac) { return hb.p(Wb.cx + ac[0] * Xb + ac[1] * Yb, Wb.cz - ac[0] * Yb + ac[1] * Xb); });
$b.forEach(function (ac, bc) { var cc = va(ac, $b[(bc + 1) % 4], mb); if (cc) $a.linha(cc[0][0], cc[0][1], cc[1][0], cc[1][1], "HID-CONTEXTO"); });
});
Z.lados.forEach(function (Wb) { pa.poliCheio($a, [hb.p(Wb.a.x, Wb.a.z), hb.p(Wb.b.x, Wb.b.z), hb.p(Wb.b.x + Wb.n.x * ra.ep, Wb.b.z + Wb.n.z * ra.ep), hb.p(Wb.a.x + Wb.n.x * ra.ep, Wb.a.z + Wb.n.z * ra.ep)], ra.parede, "#7f7f7f", 0.13, "HID-CONTEXTO"); });
pa.poliCheio($a, Z.contorno.map(function (Wb) { return hb.p(Wb.x, Wb.z); }), ra.agua, "#000", 0.35, "HID-SIMBOLO");
var nb = oa(ra.epCasa).map(function (Wb) { return hb.p(Wb.x, Wb.z); }), ob = oa(0).map(function (Wb) { return hb.p(Wb.x, Wb.z); });
pa.poliCheio($a, nb, ra.parede, "#000", 0.25, "HID-SIMBOLO"); pa.poliCheio($a, ob, "#ffffff", "#000", 0.13, "HID-SIMBOLO");
var pb = { x: ib.x + ra.folgaVista * 0.4, y: ib.y + ra.folgaVista * 0.4, w: ib.w - ra.folgaVista * 0.8, h: ib.h - ra.folgaVista * 0.8 };
da.slice().sort(function (Wb, Xb) { return (Wb.p1.y + Wb.p2.y) - (Xb.p1.y + Xb.p2.y); }).forEach(function (Wb) { var Xb = hb.p(Wb.p1.x, Wb.p1.z); if (xa(_a, Wb, Xb, hb.p(Wb.p2.x, Wb.p2.z), pb, hb.k)) return; if (Ta(Wb) > 0.01 && Xb[0] > pb.x && Xb[0] < pb.x + pb.w && Xb[1] > pb.y && Xb[1] < pb.y + pb.h) ya(_a, Xb, Xb, Wb, hb.k); });
var qb = {};
ea.forEach(function (Wb) { if (Wb.famId === "hid-pisc-casa-maquinas") return; var Xb = Aa(_a, Wb, [0, 1, 0], jb, pb); if (Xb) qb[Wb.id] = Xb; });
Ra.forEach(function (Wb) { Ca(_a, qb[Wb.d.id] || Ba(_a, hb.p(Wb.d.x, Wb.d.z)), Wb.nome); });
ea.forEach(function (Wb) { var Xb = qb[Wb.id] && !Ra.some(function (Yb) { return Yb.d.id === Wb.id; }) && !/registro|derivacao/.test(Wb.famId) && qa.PSC.fam[Wb.famId]; if (Xb) Ca(_a, qb[Wb.id], Xb[1], ra.hPeq); });
i(T.linhas).forEach(function (Wb) {
var Xb = null; da.forEach(function ($b) { var ac = Math.hypot($b.p1.x - $b.p2.x, $b.p1.z - $b.p2.z); if ($b.piscLinha === Wb.id && Ta($b) < 1e-6 && ac > 0.3 && (!Xb || ac > Xb.L)) Xb = { t: $b, L: ac }; });
if (!Xb) return; var Yb = va(hb.p(Xb.t.p1.x, Xb.t.p1.z), hb.p(Xb.t.p2.x, Xb.t.p2.z), pb); if (!Yb) return;
var Zb = (Yb[0][0] + Yb[1][0]) / 2, _b = (Yb[0][1] + Yb[1][1]) / 2; $a.texto(Zb + 1, _b - 1.6, qa.PSC.sigla[Wb.sistema] + " ø" + Wb.dn, ra.hRot, { evitar: true, alvo: [Zb, _b] });
});
var rb = hb.p(Z.centroide.x, Z.centroide.z);
Da(_a, [Z.nome && !/^piscina$/i.test(Z.nome) ? k(Z.nome).toUpperCase() : "PISCINA", n(Z.eixo.comprimento) + " x " + n(Z.eixo.largura) + " m", "A = " + n(Z.area) + " m²   V = " + n(Z.volume) + " m³", "PROF. " + (Math.abs(Z.profRasa - Z.profFunda) < 0.005 ? n(Z.profRasa) : n(Z.profRasa) + " a " + n(Z.profFunda)) + " m   N.A. " + n(Z.yAgua)], Z.contorno.map(function (Wb) { return hb.p(Wb.x, Wb.z); }), rb, 3.4);
var sb = hb.p(aa.x, aa.z); Da(_a, ["CASA DE MÁQUINAS"], ob, sb, ra.hRot);
var tb = La(aa), ub = Ma(aa), vb = ub < (Oa + Pa) / 2 ? -1 : 1, wb = Z.eixo.s0, xb = Z.eixo.s1, yb = oa(ra.epCasa), zb = yb.map(La), Ab = yb.map(Ma);
function Bb(Wb, Xb) { var Yb = Na(Wb, Xb); return hb.p(Yb.x, Yb.z); }
function Cb(Wb, Xb) { var Yb = Bb(0, 0), Zb = Bb(Wb, Xb); return [Zb[0] - Yb[0], Zb[1] - Yb[1]]; }
function Db(Wb, Xb, Yb) { var Zb = 0; da.forEach(function (_b) { [_b.p1, _b.p2].forEach(function ($b) { if (cb($b)) Zb = Math.max(Zb, Xb * (Wb($b) - Yb)); }); }); ea.forEach(function (_b) { if (cb(_b)) Zb = Math.max(Zb, Xb * (Wb(_b) - Yb) + 0.15); }); return Zb; }
var Eb = vb < 0 ? Pa : Oa, Fb = vb < 0 ? Oa : Pa;
function Gb(Wb) { return Ra.filter(function (Xb) { return Xb.sigla !== "RF" && Math.abs(Ma(Xb.d) - Wb) < ra.ep; }).map(function (Xb) { return { m: La(Xb.d), p: Bb(La(Xb.d), Wb) }; }); }
var Hb = Math.max(ra.ep, Db(Ma, -vb, Eb)) * hb.k + ra.offCota, Ib = Math.max(ra.ep, Db(Ma, vb, Fb), Math.max.apply(null, Ab.map(function (Wb) { return vb * (Wb - Fb); }))) * hb.k + ra.offCota;
var Jb = [{ m: wb, p: Bb(wb, Eb) }, { m: xb, p: Bb(xb, Eb) }], Kb = [{ m: wb, p: Bb(wb, Fb) }, { m: xb, p: Bb(xb, Fb) }], Lb = Gb(Eb), Mb = Gb(Fb);
if (Lb.length) Ea(_a, Jb.concat(Lb), Cb(0, -vb), Hb);
Ea(_a, Jb, Cb(0, -vb), Hb + (Lb.length ? ra.offCota : 0));
if (Mb.length) Ea(_a, Kb.concat(Mb), Cb(0, vb), Ib);
var Nb = Math.min.apply(null, Ab), Ob = Math.max.apply(null, Ab), Pb = Math.min.apply(null, zb), Qb = Math.max.apply(null, zb);
if (Ob - Nb < ba.C + ba.L) Ea(_a, Kb.concat([{ m: Pb, p: Bb(Pb, Fb) }, { m: Qb, p: Bb(Qb, Fb) }]), Cb(0, vb), Ib + (Mb.length ? ra.offCota : 0));
var Rb = Db(La, 1, xb) <= Db(La, -1, wb), Sb = Rb ? xb : wb, Tb = Math.max(ra.ep, Db(La, Rb ? 1 : -1, Sb), Rb ? Qb - xb : wb - Pb) * hb.k + ra.offCota;
Ea(_a, [{ m: Oa, p: Bb(Sb, Oa) }, { m: Pa, p: Bb(Sb, Pa) }, { m: Nb, p: Bb(Sb, Nb) }, { m: Ob, p: Bb(Sb, Ob) }].concat(Ra.filter(function (Wb) { return Wb.sigla === "RF"; }).map(function (Wb) { return { m: Ma(Wb.d), p: Bb(Sb, Ma(Wb.d)) }; })), Cb(Rb ? 1 : -1, 0), Tb);
Fa(_a, ha.x + 4, ha.y + eb + 4, "PLANTA DA PISCINA", gb);
var Ub = Ha(_a, sa.y), Vb = {}; Ra.forEach(function (Wb) { Vb[Wb.sigla] = (Vb[Wb.sigla] || 0) + 1; });
Ub = Ga(_a, Ub, "DISPOSITIVOS DA PISCINA", ["Sigla", "Descrição", "Qtd."], Object.keys(Vb).map(function (Wb) { return [Wb, Sa[Wb] || Wb, String(Vb[Wb])]; }), [1, 5, 1], [1, 0, 1]);
Ia(_a, Ub, ["Cotas e níveis em metros, referidos à borda da piscina (deck " + n(Z.yBorda) + "); diâmetros nominais em mm.",
"Tubos de PVC soldável (NBR 5648) enterrados em vala: sucção a " + n(Z.yBorda - T.vala.ySuccao) + " m e retorno a " + n(Z.yBorda - T.vala.yRetorno) + " m abaixo do deck.",
Vb.RF > 1 ? "Ralos de fundo interligados por tê no meio, com os dois ramos iguais." : "", "Casa de máquinas ampliada na folha " + ja + "-02; vazões e dimensionamento no memorial."]);
})();
(function () {
var _a = ma("casa", "PISCINA — CASA DE MÁQUINAS"), $a = _a.D, ab = Math.cos(aa.rotY), bb = Math.sin(aa.rotY), cb = ra.epCasa, db = ba.C / 2, eb = ba.L / 2, fb = ha.h * 0.56, gb = ha.h - fb;
function hb(Pb, Qb) { var Rb = Pb - aa.x, Sb = Qb - aa.z; return [Rb * ab - Sb * bb, Rb * bb + Sb * ab]; }
var ib = Z.yBorda - ba.yPiso, jb = 0.45, kb = 0;
ra.escalas.some(function (Pb) { kb = Pb; return (ba.C + 2 * jb) * 1000 / Pb <= ha.w - 60 && (ba.L + 2 * jb) * 1000 / Pb <= fb - 62 && (ib + 0.3) * 1000 / Pb <= gb - 52; });
_a.escala = "1:" + kb;
var lb = { x0: -db - jb, x1: db + jb, y0: -eb - jb, y1: eb + jb }, mb = new I(lb, { x: ha.x + 30, y: ha.y + 22, w: ha.w - 60, h: fb - 62 }, kb), nb = mb.p(lb.x0, lb.y0), ob = mb.p(lb.x1, lb.y1), pb = { x: nb[0], y: nb[1], w: ob[0] - nb[0], h: ob[1] - nb[1] };
var qb = function (Pb, Qb, Rb) { var Sb = hb(Pb, Rb); return mb.p(Sb[0], Sb[1]); };
pa.poliCheio($a, [mb.p(-db - cb, -eb - cb), mb.p(db + cb, -eb - cb), mb.p(db + cb, eb + cb), mb.p(-db - cb, eb + cb)], ra.parede, "#000", 0.35, "HID-SIMBOLO");
pa.poliCheio($a, [mb.p(-db, -eb), mb.p(db, -eb), mb.p(db, eb), mb.p(-db, eb)], "#ffffff", "#000", 0.25, "HID-SIMBOLO");
var rb = mb.p(-db, eb - ba.alcapao); $a.ret(rb[0], rb[1], ba.alcapao * mb.k, ba.alcapao * mb.k, "HID-CONTEXTO", ' stroke-dasharray="2 1"');
$a.texto(rb[0] + 2, rb[1] + ba.alcapao * mb.k - 2, "ALÇAPÃO " + n(ba.alcapao) + " x " + n(ba.alcapao), ra.hPeq, { evitar: true });
function sb(Pb, Qb) { return Math.abs(Pb[0]) <= db + Qb && Math.abs(Pb[1]) <= eb + Qb; }
da.slice().sort(function (Pb, Qb) { return (Pb.p1.y + Pb.p2.y) - (Qb.p1.y + Qb.p2.y); }).forEach(function (Pb) { var Qb = qb(Pb.p1.x, 0, Pb.p1.z), Rb = qb(Pb.p2.x, 0, Pb.p2.z), Sb = xa(_a, Pb, Qb, Rb, pb, mb.k); if (!Sb && Math.hypot(Qb[0] - Rb[0], Qb[1] - Rb[1]) < 0.1 && sb(hb(Pb.p1.x, Pb.p1.z), jb)) ya(_a, Qb, Qb, Pb, mb.k); });
var tb = [], ub = [], vb = [], wb = 0, xb = { fundo: "RALOS", coadeira: "COADEIRA", aspiracao: "ASPIRAÇÃO", hidro: "HIDRO", retorno: "RETORNO", reposicao: "REPOSIÇÃO", aquec: "AQUECIMENTO" };
ea.forEach(function (Pb) {
var Qb = hb(Pb.x, Pb.z); if (!sb(Qb, jb - 0.05) || Pb.famId === "hid-pisc-casa-maquinas" || Ra.some(function (Vb) { return Vb.d.id === Pb.id; })) return;
var Rb = Aa(_a, Pb, [0, 1, 0], qb, pb), Sb = Pb.inst || {}, Tb = qa.PSC.fam[Pb.famId]; if (!Rb) Rb = Ba(_a, qb(Pb.x, 0, Pb.z));
if (/registro|derivacao/.test(Pb.famId)) { var Ub = /(fundo|coadeira|aspiracao|hidro|retorno|reposicao|aquec)/.exec(Pb.id); Ca(_a, Rb, (Tb ? Tb[0] : "RE") + (Ub ? " " + xb[Ub[1]] : ""), ra.hPeq); return; }
wb++; Ca(_a, Rb, wb + " - " + (Tb ? Tb[1] : Ua(Pb.famId)).toUpperCase()); tb.push([String(wb), Tb ? Tb[1] : Ua(Pb.famId), k(Sb.Produto) || "—"]);
if (/filtro|hid-pisc-bomba/.test(Pb.famId)) { ub.push({ m: Qb[0], p: mb.p(Qb[0], -eb - cb) }); vb.push({ m: Qb[1], p: mb.p(db + cb, Qb[1]) }); }
});
Ea(_a, [{ m: -db, p: mb.p(-db, -eb - cb) }, { m: db, p: mb.p(db, -eb - cb) }].concat(ub), [0, -1], (jb - cb) * mb.k + 4);
Ea(_a, [{ m: -eb, p: mb.p(db + cb, -eb) }, { m: eb, p: mb.p(db + cb, eb) }].concat(vb), [1, 0], (jb - cb) * mb.k + 4);
var yb = hb(Z.centroide.x, Z.centroide.z)[1] > 0 ? 1 : -1, zb = mb.p(-db * 0.5, yb * (eb + cb + 0.08)); $a.texto(zb[0], zb[1], "LADO DA PISCINA", ra.hPeq, { al: "C", evitar: true });
Fa(_a, ha.x + 4, ha.y + fb - 26, "CASA DE MÁQUINAS - PLANTA", kb, ha.w * 0.7, 0); var Ab = $a.sg.length;
var Bb = { x0: -db - jb, x1: db + jb, y0: -(Z.yBorda + 0.1), y1: -(ba.yPiso - 0.2) }, Cb = new I(Bb, { x: ha.x + 30, y: ha.y + fb + 10, w: ha.w - 60, h: gb - 48 }, kb), Db = Cb.p(Bb.x0, Bb.y0), Eb = Cb.p(Bb.x1, Bb.y1), Fb = { x: Db[0], y: Db[1], w: Eb[0] - Db[0], h: Eb[1] - Db[1] };
function Gb(Pb, Qb) { return Cb.p(Pb, -Qb); }
var Hb = ba.yPiso + ba.H, Ib = Z.yBorda, Jb = [bb, 0, ab], Kb = function (Pb, Qb, Rb) { return Gb(hb(Pb, Rb)[0], Qb); };
pa.poliCheio($a, [Gb(-db - cb, Ib), Gb(-db - cb, ba.yPiso - cb), Gb(db + cb, ba.yPiso - cb), Gb(db + cb, Ib)], ra.parede, "#000", 0.35, "HID-SIMBOLO");
pa.poliCheio($a, [Gb(-db, Hb), Gb(-db, ba.yPiso), Gb(db, ba.yPiso), Gb(db, Hb)], "#ffffff", "#000", 0.25, "HID-SIMBOLO");
[[-db - jb, -db - cb], [db + cb, db + jb]].forEach(function (Pb) { var Qb = Gb(Pb[0], Ib), Rb = Gb(Pb[1], Ib); $a.linha(Qb[0], Qb[1], Rb[0], Rb[1], "HID-SIMBOLO"); });
da.filter(function (Pb) { return sb(hb(Pb.p1.x, Pb.p1.z), 0.05) || sb(hb(Pb.p2.x, Pb.p2.z), 0.05); }).sort(function (Pb, Qb) { return hb(Pb.p1.x, Pb.p1.z)[1] - hb(Qb.p1.x, Qb.p1.z)[1]; }).forEach(function (Pb) { var Qb = Kb(Pb.p1.x, Pb.p1.y, Pb.p1.z), Rb = Kb(Pb.p2.x, Pb.p2.y, Pb.p2.z), Sb = xa(_a, Pb, Qb, Rb, Fb, Cb.k); if (!Sb && Math.hypot(Qb[0] - Rb[0], Qb[1] - Rb[1]) < 0.1) ya(_a, Qb, Qb, Pb, Cb.k); });
var Lb = 0; ea.forEach(function (Pb) {
var Qb = hb(Pb.x, Pb.z); if (!sb(Qb, 0) || Pb.famId === "hid-pisc-casa-maquinas") return;
var Rb = Aa(_a, Pb, Jb, Kb, Fb), Sb = qa.PSC.fam[Pb.famId]; if (Rb && /filtro|bomba|quadro/.test(Pb.famId)) { Lb++; Ca(_a, Rb, (Sb ? Sb[1] : Ua(Pb.famId)).toUpperCase(), ra.hRot); }
});
var Mb = Gb(-db - jb, Z.yAgua), Nb = Gb(-db - cb, Z.yAgua); $a.linha(Mb[0], Mb[1], Nb[0], Nb[1], "PISC-AGUA"); $a.texto(Mb[0], Mb[1] - 1.2, "N.A. " + n(Z.yAgua), ra.hPeq, { cor: "#1E6FD9", evitar: true });
Ea(_a, [{ m: ba.yPiso, p: Gb(db + cb, ba.yPiso) }, { m: Hb, p: Gb(db + cb, Hb) }, { m: Ib, p: Gb(db + cb, Ib) }], [1, 0], (jb - cb) * Cb.k + 4);
Fa(_a, ha.x + 4, ha.y + ha.h - 22, "CORTE B-B - CASA DE MÁQUINAS, VISTA " + (yb > 0 ? "DO LADO DA PISCINA" : "DE FRENTE PARA A PISCINA"), kb, ha.w * 0.7, Ab);
var Ob = Ha(_a, sa.y); Ob = Ga(_a, Ob, "EQUIPAMENTOS DA CASA DE MÁQUINAS", ["Nº", "Equipamento", "Produto"], tb, [0.7, 2.4, 3.4], [1, 0, 0]);
Ia(_a, Ob, ["Piso da casa de máquinas a " + n(ba.yPiso) + " m; altura interna " + n(ba.H) + " m.", ba.nivel === "afogada" ? "Bomba afogada: eixo abaixo do nível da água da piscina." : "Bomba acima do nível da água: usar bomba autoescorvante.",
"Um registro de esfera por linha de sucção, antes do pré-filtro da bomba.", "Prever ventilação permanente, iluminação, ponto de água, dreno no piso e aterramento (NBR 10339, 5.2, e NBR 5410).", "Instalar cada equipamento conforme o manual do fabricante."]);
})();
(function () {
var _a = ma("cortes", "PISCINA — CORTE E DETALHES DOS DISPOSITIVOS"), $a = _a.D, ab = Z.eixo, bb = ab.s0, cb = ab.s1, db = Math.max(Z.profRasa, Z.profFunda), eb = 0.8, fb = 0, gb = ha.h * 0.45;
var hb = { x0: bb - eb, x1: cb + eb, y0: -(Z.yBorda + 0.1), y1: -(Z.yAgua - db - ra.ep) };
ra.escalas.slice(1).some(function (Kb) { fb = Kb; return (hb.x1 - hb.x0) * 1000 / Kb <= ha.w - 30 && (hb.y1 - hb.y0) * 1000 / Kb <= gb - 62; });
gb = Math.min(gb, (hb.y1 - hb.y0) * 1000 / fb + 62);
var ib = new I(hb, { x: ha.x + 15, y: ha.y + 12, w: ha.w - 30, h: gb - 62 }, fb), jb = { x: ha.x + 4, y: ha.y + 4, w: ha.w - 8, h: gb - 30 };
function kb(Kb, Lb) { return ib.p(Kb, -Lb); }
var lb = Z.yBorda, mb = Z.yAgua - (Z.fundoInvertido ? Z.profFunda : Z.profRasa), nb = Z.yAgua - (Z.fundoInvertido ? Z.profRasa : Z.profFunda), ob = ra.ep;
pa.poliCheio($a, [kb(bb - ob, lb), kb(bb - ob, mb - ob), kb(cb + ob, nb - ob), kb(cb + ob, lb), kb(cb, lb), kb(cb, nb), kb(bb, mb), kb(bb, lb)], ra.parede, "#000", 0.35, "HID-SIMBOLO");
pa.poliCheio($a, [kb(bb, Z.yAgua), kb(bb, mb), kb(cb, nb), kb(cb, Z.yAgua)], ra.agua, null, 0, "PISC-AGUA");
var pb = kb(bb, Z.yAgua), qb = kb(cb, Z.yAgua); $a.linha(pb[0], pb[1], qb[0], qb[1], "PISC-AGUA");
[[bb - eb, bb - ob], [cb + ob, cb + eb]].forEach(function (Kb) { var Lb = kb(Kb[0], lb), Mb = kb(Kb[1], lb); $a.linha(Lb[0], Lb[1], Mb[0], Mb[1], "HID-SIMBOLO"); });
var rb = [-Ja.z, 0, Ja.x], sb = function (Kb, Lb, Mb) { return kb(Kb * Ja.x + Mb * Ja.z, Lb); }, tb = [];
Ra.forEach(function (Kb) { var Lb = (Kb.fam && Aa(_a, Kb.fam, rb, sb, jb)) || Ba(_a, kb(La(Kb.d), Kb.d.y)); tb.push(Lb); Ca(_a, Lb, Kb.nome + " " + n(Kb.d.y - Z.yBorda)); });
$a.texto(qb[0] - 4, qb[1] - 1, "N.A. " + n(Z.yAgua), ra.hRot, { cor: "#1E6FD9", al: "D", evitar: true });
$a.texto(kb(bb - eb, lb)[0], kb(bb, lb)[1] - 1.4, "DECK " + n(lb), ra.hRot, { evitar: true });
Ea(_a, [{ m: mb, p: kb(bb - ob, mb) }, { m: Z.yAgua, p: kb(bb - ob, Z.yAgua) }, { m: lb, p: kb(bb - ob, lb) }], [-1, 0], ra.offCota);
if (Math.abs(nb - mb) > 0.005) Ea(_a, [{ m: nb, p: kb(cb + ob, nb) }, { m: Z.yAgua, p: kb(cb + ob, Z.yAgua) }, { m: lb, p: kb(cb + ob, lb) }], [1, 0], ra.offCota);
var ub = Math.min(mb, nb) - ob, vb = [{ m: bb, p: kb(bb, ub) }, { m: cb, p: kb(cb, ub) }], wb = Ra.filter(function (Kb) { return Kb.sigla === "RF"; }).map(function (Kb) { return { m: La(Kb.d), p: kb(La(Kb.d), ub) }; });
if (wb.length) Ea(_a, vb.concat(wb), [0, 1], ra.offCota); Ea(_a, vb, [0, 1], ra.offCota * (wb.length ? 2 : 1));
Fa(_a, ha.x + 4, ha.y + gb - 24, "CORTE A-A - LONGITUDINAL DA PISCINA", fb, ha.w * 0.7, 0);
var xb = []; Ra.forEach(function (Kb) { if (!xb.some(function (Lb) { return Lb.sigla === Kb.sigla; })) xb.push(Kb); });
var yb = ha.y + gb + 4, zb = ha.y + ha.h - yb;
function Ab(Kb) {
var Lb = Kb.d, Mb = Kb.sigla === "RF" || Lb.lado == null, Nb, Ob = { x: Lb.x, z: Lb.z }, Pb, Qb = null;
if (Mb) { Qb = Ra.filter(function (Vb) { return Vb.sigla === Kb.sigla && Vb !== Kb; })[0]; var Rb = Qb ? Qb.d.x - Lb.x : Ja.x, Sb = Qb ? Qb.d.z - Lb.z : Ja.z, Tb = Math.hypot(Rb, Sb) || 1; Nb = { x: Rb / Tb, z: Sb / Tb }; Pb = { x0: -0.35, x1: (Qb ? Tb : 0) + 0.35, y0: -(Lb.y + 0.25), y1: -(Lb.y - 0.4) }; }
else {
Nb = Z.lados[Lb.lado].n; var Ub = Math.min(Lb.y, Z.yAgua) - 0.2;
da.forEach(function (Vb) { [Vb.p1, Vb.p2].forEach(function (Wb) { var Xb = (Wb.x - Ob.x) * Nb.x + (Wb.z - Ob.z) * Nb.z, Yb = Math.abs((Wb.z - Ob.z) * Nb.x - (Wb.x - Ob.x) * Nb.z); if (Yb < 0.12 && Xb > -0.35 && Xb < 0.6 && Wb.y > Lb.y - 0.6) Ub = Math.min(Ub, Wb.y - 0.1); }); });
Pb = { x0: -0.35, x1: 0.6, y0: -(Z.yBorda + 0.05), y1: -Ub };
}
return { ralo: Mb, n: Nb, og: Ob, bD: Pb, par: Qb };
}
var Bb = xb.map(Ab);
function Cb(Kb, Lb, Mb) { var Nb = 0; ra.escalasDet.some(function (Ob) { Nb = Ob; return (Kb.bD.x1 - Kb.bD.x0) * 1000 / Ob <= Lb && (Kb.bD.y1 - Kb.bD.y0) * 1000 / Ob <= Mb; }); return Nb; }
var Db = 1, Eb = Infinity; [4, 3, 2].forEach(function (Kb) { if (Kb > xb.length && Kb > 2) return; var Lb = zb / Math.ceil(xb.length / Kb) - 40, Mb = 0; Bb.forEach(function (Nb) { Mb += Cb(Nb, ha.w / Kb - 20, Lb); }); if (Mb < Eb) { Eb = Mb; Db = Kb; } });
var Fb = Math.ceil(xb.length / Db), Gb = ha.w / Db, Hb = zb / Fb, Ib = [];
xb.forEach(function (Kb, Lb) {
var Mb = Kb.d, Nb = ha.x + (Lb % Db) * Gb, Ob = yb + Math.floor(Lb / Db) * Hb, Pb = Bb[Lb], Qb = Pb.ralo, Rb = Pb.n, Sb = Pb.og, Tb = Pb.bD, Ub = Pb.par;
var Vb = $a.sg.length, Wb = Cb(Pb, Gb - 20, Hb - 40), Xb = { x: Nb + 14, y: Ob + 8, w: Gb - 20, h: (Tb.y1 - Tb.y0) * 1000 / Wb };
var Yb = new I(Tb, Xb, Wb), Zb = Yb.p(Tb.x0, Tb.y0), _b = Yb.p(Tb.x1, Tb.y1), $b = { x: Zb[0], y: Zb[1], w: _b[0] - Zb[0], h: _b[1] - Zb[1] }, ac = { x: -Rb.z, z: Rb.x };
function bc(nc, oc) { return Yb.p(nc, -oc); }
function cc(nc, oc, pc) { return bc((nc - Sb.x) * Rb.x + (pc - Sb.z) * Rb.z, oc); }
function dc(nc) { return Math.abs((nc.x - Sb.x) * ac.x + (nc.z - Sb.z) * ac.z); }
if (Qb) {
pa.poliCheio($a, [bc(Tb.x0, Mb.y), bc(Tb.x1, Mb.y), bc(Tb.x1, Mb.y - ob), bc(Tb.x0, Mb.y - ob)], ra.parede, "#000", 0.25, "HID-SIMBOLO");
pa.poliCheio($a, [bc(Tb.x0, Mb.y), bc(Tb.x1, Mb.y), bc(Tb.x1, -Tb.y0), bc(Tb.x0, -Tb.y0)], ra.agua, null, 0, "PISC-AGUA");
} else {
pa.poliCheio($a, [bc(0, Z.yBorda), bc(ob, Z.yBorda), bc(ob, -Tb.y1), bc(0, -Tb.y1)], ra.parede, "#000", 0.25, "HID-SIMBOLO");
pa.poliCheio($a, [bc(Tb.x0, Z.yAgua), bc(0, Z.yAgua), bc(0, -Tb.y1), bc(Tb.x0, -Tb.y1)], ra.agua, null, 0, "PISC-AGUA");
var ec = bc(Tb.x0, Z.yAgua), fc = bc(0, Z.yAgua), gc = bc(ob, Z.yBorda), hc = bc(Tb.x1, Z.yBorda); $a.linha(ec[0], ec[1], fc[0], fc[1], "PISC-AGUA"); $a.linha(gc[0], gc[1], hc[0], hc[1], "HID-SIMBOLO");
$a.texto(ec[0] + 1, ec[1] - 1, "N.A. " + n(Z.yAgua), ra.hPeq, { cor: "#1E6FD9", evitar: true });
}
var ic = da.filter(function (nc) { return dc(nc.p1) < 0.12 && dc(nc.p2) < 0.12; }), jc = null;
ic.forEach(function (nc) { var oc = cc(nc.p1.x, nc.p1.y, nc.p1.z), pc = cc(nc.p2.x, nc.p2.y, nc.p2.z), qc = xa(_a, nc, oc, pc, $b, Yb.k); if (qc) { if (!jc || Math.hypot(qc[0][0] - qc[1][0], qc[0][1] - qc[1][1]) > jc.L) jc = { L: Math.hypot(qc[0][0] - qc[1][0], qc[0][1] - qc[1][1]), t: nc, p: [(qc[0][0] + qc[1][0]) / 2, (qc[0][1] + qc[1][1]) / 2] }; } });
[Kb].concat(Ub ? [Ub] : []).forEach(function (nc) { var oc = (nc.fam && Aa(_a, nc.fam, [-Rb.z, 0, Rb.x], cc, $b)) || Ba(_a, cc(nc.d.x, nc.d.y, nc.d.z)), pc = nc.fam && nc.fam.inst || {}; Ca(_a, oc, nc.nome + (nc === Kb && k(pc.Produto) ? " - " + k(pc.Produto) : ""), ra.hPeq); });
if (jc) $a.texto(jc.p[0] + 1, jc.p[1] - 1.4, qa.PSC.sigla[jc.t.sistema] + " ø" + jc.t.dn, ra.hPeq, { evitar: true, alvo: jc.p });
if (Qb) { if (Ub) { var kc = Math.hypot(Ub.d.x - Mb.x, Ub.d.z - Mb.z); Ea(_a, [{ m: 0, p: bc(0, -Tb.y0) }, { m: kc, p: bc(kc, -Tb.y0) }], [0, -1], 3); } }
else Ea(_a, [{ m: Mb.y, p: bc(Tb.x0, Mb.y) }, { m: Z.yAgua, p: bc(Tb.x0, Z.yAgua) }, { m: Z.yBorda, p: bc(Tb.x0, Z.yBorda) }], [-1, 0], 5);
var lc = -Infinity, mc = Infinity; $a.sg.slice(Vb).forEach(function (nc) { mc = Math.min(mc, nc[0], nc[2]); lc = Math.max(lc, nc[1], nc[3]); });
Ib.push({ fila: Math.floor(Lb / Db), x: Math.max(Nb + 4, mc), y: Math.max(lc, _b[1]), t: Kb.sigla === "RF" ? "RALO DE FUNDO" : (Sa[Kb.sigla] || Kb.sigla).toUpperCase(), e: Wb, fim: Nb + Gb - 6 });
});
Ib.forEach(function (Kb) { var Lb = Math.max.apply(null, Ib.filter(function (Mb) { return Mb.fila === Kb.fila; }).map(function (Mb) { return Mb.y; })) + 9; $a._tituloK = ra.tituloK; $a._tituloMaxW = Kb.fim - Kb.x; pa.tituloVistaRv($a, Kb.x, Lb, Kb.t, "ESC 1:" + Kb.e); $a._tituloK = null; $a._tituloMaxW = null; });
var Jb = Ha(_a, sa.y);
Jb = Ga(_a, Jb, "NÍVEL DOS DISPOSITIVOS", ["Sigla", "Descrição", "Nível (m)", "Abaixo do N.A. (m)"], Ra.map(function (Kb) { return [Kb.nome, Sa[Kb.sigla] || Kb.sigla, n(Kb.d.y - Z.yBorda), n(Math.max(0, Z.yAgua - Kb.d.y))]; }), [1, 4, 1.4, 2.2], [1, 0, 1, 1]);
Ia(_a, Jb, ["Níveis em metros, referidos à borda da piscina (deck " + n(Z.yBorda) + ").", "Espessura das paredes e do fundo ilustrativa: vale o projeto estrutural do tanque.", "O corte mostra a posição de todos os dispositivos projetada no eixo da piscina.",
wb.length ? "Ralos de fundo com grelha antiaprisionamento, afastados no mínimo " + n(_.dispositivos.distanciaRalos) + " m entre centros." : "", "Impermeabilizar em volta de cada dispositivo antes do revestimento, conforme o fabricante."]);
})();
(function () {
var _a = g(); if (!_a || !_a.folhaPiscina) { Y.push("PIS-04: o gerador de pranchas hidro (js/hidpranchas.js) não carregou; folha do isométrico não gerada."); return; }
var $a = ma("iso", "PERSPECTIVA ISOMÉTRICA — PISCINA"), ab = null;
try { var bb = d(); ab = bb && bb.rede && typeof U.avaliarFam === "function" ? bb.rede(S, U.avaliarFam) : null; } catch (cb) { ab = null; }
if (!ab || !i(ab.trechos).some(function (cb) { return /^pisc_/.test(cb.sistema); })) ab = { trechos: da, conexoes: ab ? i(ab.conexoes) : [] };
$a.escala = "SEM ESCALA"; $a.D._tituloK = ra.tituloK;
_a.folhaPiscina({ D: $a.D, geo: ga, AP: V, rede: ab, modelo: { estado: S, avaliarFam: U.avaliarFam }, titulo: $a.titulo, chk: $a.chk, avisos: Y, prims: [], cfg: U.cfg || {} });
})();
function Ua(_a) { var $a = b("HidPiscinaFam", "./hidpiscinafam.js"), ab = $a && $a.porId(_a); return ab ? ab.nome : _a; }
ia.forEach(function (_a) { if (_a.D.resolverRotulos) _a.D.resolverRotulos(_a.chk); });
var Va = U.empresa, Wa = Va && typeof Va === "object" ? Va : null, Xa = U.codigo || ja;
var Ya = W.normalizar({ id: "hidpiscina", nome: "Projeto da piscina", formato: fa, orientacao: "paisagem", origem: "hidro",
carimbo: { modelo: "RA", empresa: Wa ? "" : k(Va), responsavel: k(U.responsavel), registro: k(U.registro), titulo: k(U.tituloProfissional),
obra: k(U.obra), proprietario: k(U.proprietario), contratante: k(U.contratante), local: k(U.local), codigo: Xa, data: la, revisoes: [[ka.replace(/^R/i, "") || "00", "EMISSÃO INICIAL", la]] },
folhas: ia.map(function (_a, $a) { return { id: _a.id, n: $a + 1, conteudo: _a.titulo, escala: _a.escala, numero: Xa + " " + ka }; }) });
var Za = ia.map(function (_a, $a) {
var ab = ga.papel.w, bb = ga.papel.h, cb = ga.moldura, db = pa.marcarCamadas(new V.Desenho(X, null)), eb = ("0" + ($a + 1)).slice(-2), fb = ja + "-" + eb;
db.ret(cb.x, cb.y, cb.w, cb.h, "HID-MOLDURA"); if (pa.marcasDobra) pa.marcasDobra(db, ga);
V.carimbo(db, Ya, Ya.folhas[$a], ga, Wa, U.logo || null, eb + "/" + ("0" + ia.length).slice(-2));
var gb = function (mb) { return (Math.round(mb * 100) / 100).toString(); };
var hb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + gb(ab) + 'mm" height="' + gb(bb) + 'mm" viewBox="0 0 ' + gb(ab) + " " + gb(bb) + '" font-family="' + (V.FONTE || "Arial") + '" data-folha="pisc-' + l(_a.id) + '" data-numero="' + l(fb) + '">' +
"<title>" + l(fb + " - " + _a.titulo + " - " + ka) + "</title><rect x=\"0\" y=\"0\" width=\"" + gb(ab) + "\" height=\"" + gb(bb) + "\" fill=\"#fff\"/><g data-corpo=\"1\">" + _a.D.svg() + "</g><g data-folha-moldura=\"1\">" + db.svg() + "</g></svg>";
if (/NaN|undefined|\[object /.test(hb)) Y.push("Folha " + fb + ": há valor inválido no desenho.");
var ib = _a.D.caixas || [], jb = V.sobreposicoes ? V.sobreposicoes(ib) : [], kb = g(), lb = _a.chk && kb && kb.conferirFolha ? kb.conferirFolha(ib, _a.chk) : { rotuloTubo: [], rotuloCota: [] };
if (jb.length || lb.rotuloTubo.length || lb.rotuloCota.length) Y.push("Folha " + fb + ": " + jb.length + " texto(s) sobreposto(s), " + lb.rotuloTubo.length + " rótulo(s) sobre tubo, " + lb.rotuloCota.length + " sobre cota.");
return { id: "pisc-" + _a.id, rotulo: eb, numero: fb, titulo: _a.titulo, tipo: "piscina", grupo: "piscina", formato: fa, escala: _a.escala, svg: hb, caixasTexto: ib, verificacao: { textos: ib.length, sobreposicoes: jb.length, rotuloTubo: lb.rotuloTubo.length, rotuloCota: lb.rotuloCota.length } };
});
return { ok: true, folhas: Za, avisos: Y, confirmar: N(T), prefixo: ja, revisao: ka };
}
function P(S, T) {
var U = x(S, T), V = z(S, T);
function W(X) { var Y = X.indexOf("<body>"), Z = X.lastIndexOf("</body>"); return Y >= 0 && Z > Y ? X.slice(Y + 6, Z) : X; }
return { ok: U.ok && V.ok, memorial: U.ok ? "<section data-piscina=\"memorial\" style=\"page-break-before:always\">" + W(U.html) + "</section>" : "", manual: V.ok ? "<section data-piscina=\"manual\" style=\"page-break-before:always\">" + W(V.html) + "</section>" : "" };
}
function Q(S, T, U, V, W) {
var X = x(U, V); if (!X.ok) return { ok: false, motivo: X.motivo };
var Y = V || {}, Z = W || {}, _ = B(S, T, U), $ = null;
try { $ = O(S, U, { obra: Z.obra || (Y.obra || {}).nome, responsavel: Z.responsavel || (Y.responsavel || {}).nome, registro: Z.registro || (Y.responsavel || {}).crea, empresa: Z.empresa || (Y.empresa || {}).nome, avaliarFam: T }); } catch (da) { $ = { ok: false, avisos: [String(da && da.message || da)] }; }
var aa = "<h2>Lista de material</h2>" + u(["Grupo", "Descrição", "Un.", "Qtd.", "SINAPI", "Situação"], _.linhas.map(function (da) { return [da.grupo, da.descricao, da.unidade, da.quantidade, da.codigo, da.status]; }), [3]);
var ba = $ && $.ok ? $.folhas.map(function (da) { return "<div style=\"margin:8px 0\">" + da.svg + "</div>"; }).join("") : "<p class=\"pend\">Pranchas não geradas: " + l(i($ && $.avisos).join("; ")) + "</p>";
var ca = X.html.replace(/<\/body>/i, "<div style=\"page-break-before:always\">" + aa + "</div><div style=\"page-break-before:always\"><h2>Pranchas</h2>" + ba + "</div></body>");
return { ok: true, titulo: "Projeto da piscina — memorial, lista de material e pranchas", html: ca, memorial: X, quantitativo: _, pranchas: $ };
}
var R = { VERSAO: 1, memorial: x, manual: z, quantitativo: B, planilha: C, pranchas: O, confirmar: N, secoes: P, pacote: Q, K: D };
a.HidPiscinaDoc = R;
if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
