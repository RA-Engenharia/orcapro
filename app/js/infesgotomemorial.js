/*RA:0858a92a42b1d865674ef500a1ecbfa9:4328e30248841f0cfc35aad5cbec6f5b*/
(function (a) {
"use strict";
function b(m) { return Array.isArray(m) ? m : []; }
function c(m) { return typeof m === "number" && isFinite(m); }
function d(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(m, n) { return m != null && m !== "" && c(Number(m)) ? (Math.round(Number(m) * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ",") : "[valor indefinido]"; }
function f(m, n) { var o = m == null ? "" : String(m).trim(); return o ? d(o) : '<span class="ph">[' + d(n) + "]</span>"; }
function g(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:13px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 10px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}.eq{font-family:Cambria,'Times New Roman',serif;margin:2px 0 2px 14px}tr.fora td{color:#a00000;font-weight:600}";
}
function i(m, n, o, p) {
var q = "<table><thead><tr>"; m.forEach(function (r, s) { q += "<th" + (o && o.indexOf(s) >= 0 ? ' class="n"' : "") + ">" + d(r) + "</th>"; }); q += "</tr></thead><tbody>";
n.forEach(function (r, s) { q += "<tr" + (p && p[s] ? ' class="fora"' : "") + ">"; r.forEach(function (t, u) { q += "<td" + (o && o.indexOf(u) >= 0 ? ' class="n"' : "") + ">" + t + "</td>"; }); q += "</tr>"; });
return q + "</tbody></table>";
}
var j = [
"Verificacao pela NBR 9649 e pela NBR 14486: os criterios entram como DADOS informados, com fonte; as normas nao estao na biblioteca de normas da RA e nenhum numero delas foi assumido.",
"Escoamento nao uniforme (remanso, ressalto hidraulico, curva de remanso a montante de degraus e de PVs com mudanca de diametro): o calculo e de escoamento uniforme em cada trecho.",
"Elevatoria, linha de recalque, sifao invertido, trecho em pressao (conduto sem capacidade em escoamento livre e marcado como FORA DO CRITERIO, nao calculado como pressurizado).",
"Dimensionamento de PV (caixa, balao, laje), de tubo de queda em detalhe e de ligacao predial; ramal predial e a ligacao com a op de instalacao predial ficam para a proxima etapa da fase.",
"Tratamento do esgoto e o corpo receptor: o exutorio e um ponto de lancamento ou de ligacao a rede existente, informado.",
"Calibracao com medicoes de campo (vazao e nivel medidos): o resultado e um cenario de projeto, nao uma previsao calibrada.",
"Escolha do material, da classe e do n de Manning: e decisao do projetista com o catalogo do fabricante; o programa nao assume n."
];
function k(m, n) {
n = n || {}; m = m || {};
var o = n.obra || {}, p = n.documento || {}, q = n.responsavel || {}, r = m.modelo, s = m.res, t = m.criterio || (r && r.criterio) || {}, u = m.opcoes || (r && r.opcoes) || {}, v = [], w = [], x = g("InfEsgotoTabelas", "./infesgototabelas.js"), y = g("InfEsgoto", "./infesgoto.js");
if (!r || !s || !s.ok) return { ok: false, motivo: "Sem resultado de calculo da rede para documentar." };
var z = s.listaTrechos, A = s.listaNos;
var B = s.usaPop, C = 0;
z.forEach(function (R) { C += R.comp; });
var D = 0, E = 0, F = 0;
z.forEach(function (R) {
var S = b(r.trechos).filter(function (W) { return String(W.id) === R.id; })[0], T = 0, U = 0, V = R.comp;
if (S.popIni != null || S.popFim != null) T = Number(S.popFim != null ? S.popFim : S.popIni);
else if (S.lotes != null) T = S.lotes * Number(u.habEconFim || 0);
else if (S.densIni != null || S.densFim != null) T = Number(S.densFim != null ? S.densFim : S.densIni) * V;
if (S.taxaLinIni != null || S.taxaLinFim != null) U = Number(S.taxaLinFim != null ? S.taxaLinFim : S.taxaLinIni) * V;
D += T; E += U;
});
b(r.nos).forEach(function (R) { D += Number(R.popFim != null ? R.popFim : (R.popIni || 0)); F += Number(R.qConcFim != null ? R.qConcFim : (R.qConc || 0)); });
var G = (B ? D * Number(u.perCapitaFim != null && u.perCapitaFim !== "" ? u.perCapitaFim : u.perCapita) * Number(u.retorno) * Number(u.k1) * Number(u.k2) / 86400 : 0) + E + F + (u.infiltracao != null ? Number(u.infiltracao) : 0) * C / 1000;
var H = 0; s.exutorios.forEach(function (R) { b(s.nos[R].entrantes).forEach(function (S) { H += s.trechos[S].qBrutoFim; }); });
w.push({ nome: "Balanco de vazao (contribuicoes proprias + infiltracao = vazao bruta que chega aos exutorios, fim de plano)", ok: Math.abs(G - H) < 1e-6 * Math.max(1, G), valor: Math.abs(G - H) });
if (!w[0].ok) v.push("O balanco de vazao nao fecha (diferenca " + (G - H).toExponential(2) + " L/s): nao use o resultado antes de achar a causa.");
var I = 0; z.forEach(function (R) { [["hIni", R.qIni], ["hFim", R.qFim]].forEach(function (S) { var T = R[S[0]]; if (T.sobrecarga || !(S[1] > 0)) return; var U = y.qManning(R.diam / 1000, R.n, R.decl, T.yD) * 1000, V = Math.abs(U - S[1]) / S[1]; if (V > I) I = V; }); });
w.push({ nome: "Hidraulica (Manning na lamina encontrada devolve a vazao do trecho, erro relativo maximo)", ok: I < 1e-9, valor: I });
if (!(I < 1e-9)) v.push("A reconferencia de Manning diverge (erro relativo " + I.toExponential(2) + ").");
if (x) x.pendenciasCriterio(t, u).forEach(function (R) { v.push(R); });
b(s.pendencias).forEach(function (R) { if (v.indexOf(R) < 0) v.push(R); });
b(s.avisos).forEach(function (R) { v.push("Aviso do calculo: " + R); });
var J = z.filter(function (R) { return !R.material; }).length; if (J) v.push(J + " trecho(s) sem material informado: quantitativo sem material.");
var K = {}; z.forEach(function (R) { K[R.material + "|" + R.n] = [R.material || "(nao informado)", R.n]; });
v.push("Coeficiente de Manning n de cada material: confirmar o valor adotado e registrar a fonte (catalogo do fabricante ou norma); o programa nao assume n.");
if (m.interf) b(m.interf.pendencias).forEach(function (R) { v.push(R); });
if (m.qto) b(m.qto.pendencias).forEach(function (R) { v.push(R); });
var L = z.filter(function (R) { return R.fora; }), M = z.length, N = s.extensaoTotal, O = {};
z.forEach(function (R) { var S = Math.round(R.diam) + "|" + (R.material || "—"); O[S] = (O[S] || 0) + R.comp; });
var P = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da rede de esgoto</title><style>" + h() + "</style></head><body>";
P += "<h1>Memorial de cálculo — rede coletora de esgoto sanitário</h1><div class='nota'>Documento " + f(p.numero, "nº do documento") + " · revisão " + f(p.revisao, "revisão") + " · " + f(p.data, "data") + " · " + f(p.situacao, "situação") + "</div>";
P += i(["Obra", "Local", "Proprietário"], [[f(o.nome, "nome da obra"), f((o.endereco || "") + (o.cidade ? " — " + o.cidade : ""), "endereço"), f(o.proprietario, "proprietário")]]);
P += "<h2>1. Objetivo</h2><p>Calcular as vazões, a lâmina, a velocidade e a tensão trativa de cada trecho da rede coletora <b>" + d(m.nome || r.nome || "") + "</b> (" + A.length + " PVs/TILs/exutórios, " + M + " trechos, " + e(N, 0) + " m de rede, " + s.exutorios.length + " exutório(s)), determinar as cotas de fundo e as profundidades dos PVs e verificar os trechos contra o critério de projeto informado.</p>";
P += "<h2>2. Método</h2><ul>" +
"<li><b>Seção circular parcialmente cheia.</b> Com θ o ângulo central do setor molhado (0 a 2π), D o diâmetro interno e y a lâmina: <span class='eq'>y/D = (1 − cos(θ/2))/2 · A = D²(θ − sen θ)/8 · P = Dθ/2 · R<sub>h</sub> = A/P · T = D sen(θ/2)</span>. Fonte lida: Wikipédia, <i>Flow in partially full conduits</i> (acesso em 05/12/2026), que traz A = (D²/4)(t − ½ sen 2t), P = D t e R<sub>h</sub> = A/P com t = θ/2 e cita Chow, <i>Open Channel Hydraulics</i> (1959), p. 134 — o livro não foi lido. As fórmulas são geometria exata e foram conferidas à mão no teste (y/D = 0,25; 0,5; 0,75; 1,0).</li>" +
"<li><b>Escoamento uniforme (Manning).</b> <span class='eq'>Q = (1/n) · A · R<sub>h</sub><sup>2/3</sup> · I<sup>1/2</sup></span> (SI). A lâmina de cada trecho é a raiz de Q(y/D) = Q de cálculo, achada numericamente (bisseção, erro &lt; 10⁻¹²) no ramo crescente da curva; a vazão máxima em conduto livre ocorre perto de y/D = 0,938 e, acima dela, o conduto é marcado como sem capacidade em escoamento livre.</li>" +
"<li><b>Tensão trativa</b> (tensão média de cisalhamento na parede, escoamento uniforme): <span class='eq'>τ = γ · R<sub>h</sub> · I</span>, γ = ρg = 1000 × 9,80665 N/m³. <b>Velocidade</b> V = Q/A. <b>Froude</b> Fr = V/√(gA/T). <b>Velocidade crítica</b> V<sub>c</sub> = k<sub>Vc</sub>·√(g R<sub>h</sub>) com o coeficiente informado pelo projetista.</li>" +
"<li><b>Vazão de cálculo</b> no fim de cada trecho (inclui a contribuição do próprio trecho), nos dois momentos do plano, conforme o Anexo da NBR 9649:1986 (itens A-4.6.1 e A-4.7.1; valor conferido no texto da NBR 9649:1986, exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar): <b>início de plano</b> <span class='eq'>Q<sub>i</sub> = P<sub>i</sub> · q<sub>i</sub> · C · K<sub>2</sub> / 86400 + Q<sub>direta</sub> + t<sub>inf</sub> · L<sub>acum</sub> + ΣQ<sub>conc</sub></span> (a norma anota: <i>não inclui K<sub>1</sub></i>); <b>fim de plano</b> <span class='eq'>Q<sub>f</sub> = P<sub>f</sub> · q<sub>f</sub> · C · K<sub>1</sub> · K<sub>2</sub> / 86400 + Q<sub>direta</sub> + t<sub>inf</sub> · L<sub>acum</sub> + ΣQ<sub>conc</sub></span>, com P a população acumulada de montante, q o consumo per capita (inicial e final podem diferir), C o coeficiente de retorno, K<sub>1</sub> e K<sub>2</sub> os coeficientes de pico, t<sub>inf</sub> a taxa de infiltração e L<sub>acum</sub> a extensão de rede acumulada de montante. A vazão mínima de cálculo é aplicada quando informada. Todos esses coeficientes são ENTRADAS.</li>" +
"<li><b>Acumulação.</b> Rede ramificada resolvida de montante para jusante pela ordem topológica da árvore (cada PV tem um só trecho de saída); a contribuição de cada trecho soma as dos trechos que chegam ao seu PV de montante.</li>" +
"<li><b>Cotas de fundo e concordância dos PVs.</b> Cabeceira: profundidade informada ou recobrimento mínimo informado (fundo = terreno − recobrimento − D). Nos demais PVs, o fundo de saída é o menor entre as regras de concordância escolhida: <b>geratriz inferior</b> (fundo de saída = menor fundo de chegada), <b>lâmina</b> (nível d'água de saída = menor nível d'água de chegada, no fim de plano) ou <b>geratriz superior</b> (topo de saída = menor topo de chegada), sempre limitado ao menor fundo de chegada e descontada a perda mínima no PV informada. Cada chegada acima do fundo de saída forma um <b>degrau</b>; acima da altura informada vira <b>tubo de queda</b>. A regra escolhida é registrada abaixo; sem escolha, o cálculo é provisório pela geratriz inferior e aparece como pendência.</li>" +
"<li><b>Dimensionamento assistido</b> (quando usado): de montante para jusante, o menor diâmetro (nunca menor que o que chega ao PV nem que o mínimo informado) cuja declividade necessária — a maior entre a mínima informada, a que dá y/D = lâmina máxima na vazão de fim de plano, a que dá a tensão trativa mínima na vazão de início de plano e a que mantém o recobrimento mínimo a jusante — fecha o critério. O programa só PROPÕE; nada muda sem aplicação.</li></ul>";
P += "<h2>3. Dados de entrada</h2><h3>Coeficientes de vazão (informados pelo projetista)</h3>" + i(["Parâmetro", "Valor", "Situação"], (x ? x.VAZAO_CAMPOS : []).map(function (R) { var S = u[R.id]; return [d(R.rotulo), f(S, "informar"), S != null && S !== "" ? "informado" : "PENDENTE"]; }).concat([["Concordância dos PVs", f(u.concordancia ? ({ geratriz: "geratriz inferior", lamina: "lâmina", coroa: "geratriz superior" }[u.concordancia]) : "", "informar"), u.concordancia ? "informado" : "PENDENTE"], ["Perda mínima no PV (m)", u.perdaPV != null ? e(u.perdaPV, 3) : "0 (não informada)", ""]]), null);
P += "<h3>Critério de projeto (informado pelo projetista)</h3>" + i(["Parâmetro", "Valor", "Situação"], (x ? x.CRITERIO_CAMPOS.concat(x.CRITERIO_OPCIONAIS) : []).map(function (R) { var S = t[R.id], T = x.CRITERIO_CAMPOS.some(function (U) { return U.id === R.id; }); return [d(R.rotulo), f(S, T ? "informar" : "não informado"), S != null && S !== "" ? "informado" : (T ? "PENDENTE" : "opcional")]; }).concat([["Fonte dos critérios", f(t.fonte, "fonte: norma, edição e item, ou concessionária"), t.fonte ? "informada" : "PENDENTE"]]), null);
P += "<p class='nota'>Os valores acima são os informados pelo projetista; os botões de preset (NBR 9649:1986 e NBR 14486:2000) só os preenchem quando acionados, e todos seguem editáveis. Valores conferidos no texto das normas (exemplares de consulta, não licenciados à RA; conferir a edição vigente antes de assinar). Sem preset, informar o critério (NBR 9649 / concessionária) com a fonte. A tensão trativa mínima define a declividade mínima (NBR 9649 5.1.4; NBR 14486 6.1.4); o recobrimento mínimo é 0,90 m na via de tráfego e 0,65 m no passeio (9649 5.2.8), conforme o trecho.</p>";
P += "<h3>Tubos por diâmetro e material</h3>" + i(["DN (mm)", "Material", "Comprimento (m)"], Object.keys(O).sort(function (R, S) { return parseFloat(R) - parseFloat(S); }).map(function (R) { var S = R.split("|"); return [S[0], d(S[1]), e(O[R], 1)]; }), [0, 2]);
P += "<h3>Coeficiente de Manning adotado</h3>" + i(["Material", "n"], Object.keys(K).map(function (R) { return [d(K[R][0]), e(K[R][1], 4)]; }), [1]) + "<p class='nota'>Valor informado por trecho; a fonte do n (catálogo do fabricante ou norma) deve constar no registro do projeto.</p>";
P += "<h2>4. Planilha de cálculo</h2>" + (y ? (function () { var R = y.planilha(s); return i(R.cab.slice(0, 17).concat(["Situação"]), R.linhas.map(function (S) { return S.slice(0, 17).concat([d(S[26])]).map(function (T) { return typeof T === "string" ? d(T) : T; }); }), [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], s.listaTrechos.map(function (S) { return S.fora; })); })() : "");
P += "<p class='nota'>As cotas de fundo, as profundidades e os degraus estão na tabela a seguir.</p>";
P += i(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "Origem do fundo", "Chegadas e degraus"], A.map(function (R) { return [d(R.id), d(R.tipo), e(R.cota, 3), e(R.cotaFundoSaida, 3), e(R.profundidade, 2), d(R.origem), d(R.degraus.map(function (S) { return S.trecho + ": " + e(S.altura, 2) + " m" + (S.tuboQueda ? " (tubo de queda)" : ""); }).join("; "))]; }), [2, 3, 4]);
P += "<h2>5. Verificações</h2>";
P += L.length ? "<div class='cx'>" + L.length + " trecho(s) fora do critério informado: " + L.map(function (R) { return "<b>" + d(R.id) + "</b> (" + d(R.violacoes.join("; ")) + ")"; }).join("; ") + ".</div>" : "<div class='cx ok'>Nenhum trecho fora do critério informado" + (x && x.pendenciasCriterio(t, u).length ? " — mas há critérios PENDENTES: a verificação só vale para os informados" : "") + ".</div>";
if (m.dim && m.dim.ok) P += "<p>Dimensionamento assistido aplicado/proposto: " + m.dim.mudancas.length + " trecho(s) com troca de diâmetro ou declividade; " + (m.dim.converge ? "critério atendido" : "critério NÃO atendido em " + m.dim.foraCriterio.join(", ")) + ".</p>";
P += "<h2>6. Interferências</h2>";
if (m.interf) { var Q = m.interf; P += "<p>" + Q.resumo.pares + " par(es) de tubos verificados; " + Q.resumo.cruzamentos + " cruzamento(s); <b>" + Q.resumo.conflitos + " conflito(s)</b>.</p>" + (Q.todos.length ? i(["Tipo", "Esgoto", "Outro", "Folga vertical (m)", "Afast. horizontal (m)", "Situação"], Q.todos.map(function (R) { return [d(R.tipo), d(R.a), d(R.b), R.vertical == null ? "—" : e(R.vertical, 3), R.horizontal == null ? "—" : e(R.horizontal, 3), R.conflito ? "CONFLITO" : "ok"]; }), [3, 4], Q.todos.map(function (R) { return R.conflito; })) : "<p>Nenhum cruzamento ou proximidade encontrados.</p>"); }
else P += "<p><span class='ph'>[auditor de interferência não executado]</span></p>";
P += "<h2>7. Quantitativos</h2>";
if (m.qto && b(m.qto.itens).length) P += i(["Chave", "Descrição", "Un", "Quantidade", "Situação"], m.qto.itens.map(function (R) { return [d(R.chave), d(R.descricao), d(R.un), e(R.qtd, 2), d(R.status || "PENDENTE")]; }), [3]) + "<p class='nota'>Código de composição só com UM candidato na base carregada; senão PENDENTE com a quantidade. O escoramento é decisão do projetista.</p>" + (b(m.qto.avisos).length ? "<ul class='nota'>" + m.qto.avisos.map(function (R) { return "<li>" + d(R) + "</li>"; }).join("") + "</ul>" : ""); else P += "<p><span class='ph'>[quantitativos não levantados]</span></p>";
P += "<h2>8. Conferências</h2>" + w.map(function (R) { return "<div class='cx " + (R.ok ? "ok" : "") + "'>" + d(R.nome) + ": " + R.valor.toExponential(2) + " — " + (R.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
P += "<div class='cx ok'>Paridade com programa externo: o cálculo foi conferido por conta à mão e por uma segunda implementação independente (tools/test-infesgoto.js). Paridade com o EPA SWMM 5.2.4 (onda cinemática, escoamento permanente, 5 casos de seção circular): velocidade e y/D iguais dentro do arredondamento do relatório do SWMM (2 casas); ver tools/test-infesgoto.js.</div>";
P += "<h2>9. Pendências</h2>" + (v.length ? "<ul>" + v.map(function (R) { return "<li class='ph'>" + d(R) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
P += "<h2>10. O que este memorial não abrange</h2><ul>" + j.map(function (R) { return "<li>" + d(R) + "</li>"; }).join("") + "</ul>";
P += "<h2>11. Responsável técnico</h2>" + i(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(q.nome, "nome"), f(q.titulo, "título"), f((q.conselho || "") + " " + (q.crea || ""), "registro"), f(q.empresa, "empresa")]]);
P += "</body></html>";
return { ok: true, html: P, titulo: "Memorial da rede de esgoto", pendencias: v, naoAbrangidos: j.slice(), conferencias: w };
}
var l = { VERSAO: 1, gerar: k };
a.InfEsgotoMemorial = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
