/*RA:a66ba3d5f8582203f52bf817785e47b2:5924ae9c8eebb862f74331988a0d3e63*/
(function (a) {
"use strict";
function b(m) { return Array.isArray(m) ? m : []; }
function c(m) { return typeof m === "number" && isFinite(m); }
function d(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(m, n) { return m != null && m !== "" && c(Number(m)) ? (Math.round(Number(m) * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ",") : "[valor indefinido]"; }
function f(m, n) { var o = m == null ? "" : String(m).trim(); return o ? d(o) : '<span class="ph">[' + d(n) + "]</span>"; }
function g(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#f8f5ee;padding:0 4px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
}
function i(m, n, o, p) {
var q = "<table><thead><tr>"; m.forEach(function (r, s) { q += "<th" + (o && o.indexOf(s) >= 0 ? ' class="n"' : "") + ">" + d(r) + "</th>"; }); q += "</tr></thead><tbody>";
n.forEach(function (r, s) { q += "<tr" + (p && p[s] ? ' class="fora"' : "") + ">"; r.forEach(function (t, u) { q += "<td" + (o && o.indexOf(u) >= 0 ? ' class="n"' : "") + ">" + t + "</td>"; }); q += "</tr>"; });
return q + "</tbody></table>";
}
var j = [
"Verificacao pela NBR 10844 e por manuais municipais de drenagem (SP, BH, Curitiba): nao estao na biblioteca de normas da RA e nao foram lidos; os criterios municipais entram como DADOS informados, com fonte.",
"Equacao IDF da cidade, tempo de retorno e largura de alagamento admissivel: sao dados de entrada com fonte; o programa nao assume valores. Os exemplos de frequencia do HEC-22 (Tabela 5.1) nao sao norma local.",
"Kirpich e demais formulas empiricas de tempo de concentracao: sem fonte lida; o tempo de concentracao sai do metodo das velocidades (TR-55 cap. 3; HEC-22 4.2.2.3).",
"Escoamento nao uniforme na galeria (remanso, ressalto, curvas de remanso a montante de degraus); a linha piezometrica e simples (gradiente de tubo cheio onde a jusante afoga, lamina normal onde nao), sem perdas localizadas alem de um degrau fixo por PV informado.",
"Hidrograma pelo metodo racional modificado e modelagem hidrologica continua (infiltracao ao longo do tempo na bacia): o routing usa o hidrograma SCS/TR-55 ou o hidrograma informado.",
"Curva de descarga do orificio parcialmente coberto: aproximacao pela area molhada e carga ao centroide (nao e do HEC-22). Saida livre, sem influencia do nivel a jusante.",
"Vo da grelha (HEC-22 Fig. 7.8): o grafico nao e legivel como tabela; a eficiencia de grelha so calcula com Vo informado (ou nos dois pontos dos exemplos).",
"Dimensionamento estrutural das galerias, das bocas de lobo e dos PVs, e a escolha do material, da classe e do n de Manning (decisao do projetista com o catalogo do fabricante).",
"Qualidade da agua, erosao no lancamento e dissipacao de energia no exutorio."
];
function k(m, n) {
n = n || {}; m = m || {};
var o = n.obra || {}, p = n.documento || {}, q = n.responsavel || {}, r = m.modelo, s = m.res, t = (r && r.criterio) || {}, u = [], v = [], w = g("InfDrenGaleria", "./infdrengaleria.js"), x = g("InfDrenTabelas", "./infdrentabelas.js"), y = g("InfDren", "./infdren.js");
if (!r || !s || !s.ok) return { ok: false, motivo: "Sem resultado de calculo da galeria para documentar." };
var z = s.listaTrechos, A = s.listaNos, B = m.idf || r.idf || null, C = m.Tr != null ? m.Tr : r.Tr;
var D = 0, E = 0, F = 0; b(r.nos).forEach(function (P) { D += (Number(P.areaHa) || 0) * (Number(P.C) || 0); E += Number(P.areaHa) || 0; F += Number(P.qConc) || 0; });
var G = s.exutorios.reduce(function (P, Q) { return P.concat(b(s.nos[Q].entrantes)); }, []);
var H = 0, I = 0;
G.forEach(function (P) { var Q = s.trechos[P]; var R = Q.coefDist; I += Q.qFim; H += Q.caAcum * Q.i / 360 * R + Q.qConcAcum; });
v.push({ nome: "Recalculo da vazao racional nos exutorios com a mesma formula do motor (C.A acumulado x i(tc) / 360 x coef. de distribuicao + vazoes concentradas): so detecta dado copiado errado entre o modelo e o resultado, NAO e verificacao independente da hidrologia (esta esta nos testes a mao)", ok: Math.abs(H - I) < 1e-9 * Math.max(1, H), valor: Math.abs(H - I) });
var J = 0; G.forEach(function (P) { J += s.trechos[P].caAcum; });
v.push({ nome: "Balanco de C.A (soma de C x A dos PVs = C.A acumulado nos exutorios)", ok: Math.abs(J - D) < 1e-9 * Math.max(1, D), valor: Math.abs(J - D) });
var K = 0; z.forEach(function (P) { var Q = P.hFim; if (Q.sobrecarga || !(P.qFim > 0)) return; var R = w.secDe({ forma: P.forma, diam: P.diam, B: P.B, H: P.diam / 1000 }); var S = w.qUnif(R, P.n, P.decl, Q.y); var T = Math.abs(S - P.qFim) / P.qFim; if (T > K) K = T; });
v.push({ nome: "Hidraulica (Manning na lamina encontrada devolve a vazao do trecho, erro relativo maximo)", ok: K < 1e-9, valor: K });
v.forEach(function (P) { if (!P.ok) u.push("Conferencia nao fecha: " + P.nome); });
b(s.pendencias).forEach(function (P) { if (u.indexOf(P) < 0) u.push(P); });
b(s.avisos).forEach(function (P) { u.push("Aviso do calculo: " + P); });
b(m.sarjetas).forEach(function (P) { b(P.pendencias).forEach(function (Q) { if (u.indexOf(Q) < 0) u.push(Q); }); b(P.avisos).forEach(function (Q) { u.push("Sarjeta " + P.calha + ": " + Q); }); });
if (x) b(x.dados.pendencias).forEach(function (P) { if (u.indexOf(P) < 0) u.push(P); });
if (m.qto) b(m.qto.pendencias).forEach(function (P) { if (u.indexOf(P) < 0) u.push(P); });
var L = z.filter(function (P) { return !P.material && P.forma !== "retangular"; }).length; if (L) u.push(L + " trecho(s) sem material informado.");
u.push("Coeficiente de Manning n de cada material: confirmar o valor adotado e registrar a fonte (catalogo do fabricante, IPR-724 Tabela 50 ou HEC-22 Tabela 4.4).");
var M = z.filter(function (P) { return P.fora; });
var N = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da drenagem urbana</title><style>" + h() + "</style></head><body>";
N += "<h1>Memorial de cálculo — drenagem urbana de águas pluviais</h1><div class='nota'>Documento " + f(p.numero, "nº do documento") + " · revisão " + f(p.revisao, "revisão") + " · " + f(p.data, "data") + " · " + f(p.situacao, "situação") + "</div>";
N += i(["Obra", "Local", "Proprietário"], [[f(o.nome, "nome da obra"), f((o.endereco || "") + (o.cidade ? " — " + o.cidade : ""), "endereço"), f(o.proprietario, "proprietário")]]);
N += "<h2>1. Objetivo</h2><p>Dimensionar e verificar o sistema de drenagem <b>" + d(m.nome || r.nome || "") + "</b>: bacias de contribuição e vazões de projeto, capacidade das sarjetas e bocas de lobo, galeria por gravidade (" + A.length + " PVs/exutórios, " + z.length + " trechos, " + e(s.extensaoTotal, 0) + " m)" + (m.detencao ? ", reservatório de detenção" : "") + " e o acoplamento da rua com a rede.</p>";
N += "<h2>2. Método e fontes</h2><ul>" +
"<li><b>Método racional</b> (bacias de até " + e(x.dados.racionalAreaMax.valor, 0) + " ha): <span class='eq'>Q = C · i · A / 360</span> (Q m³/s, i mm/h, A ha). Fonte: HEC-22 4ª ed. (FHWA-HIF-24-006, 2024) eq. 4.1, p. 23; limite de área p. 25; DNIT IPR-724 (2006) eq. 6.04, p. 281. <b>C</b> por ocupação: HEC-22 Tabela 4.1, p. 26, e IPR-724 Tabela 39, p. 220 (o valor é escolhido na faixa, não assumido).</li>" +
"<li><b>Tempo de concentração</b> pelo método das velocidades: escoamento laminar em superfície (TR-55 eq. 3-3, p. 3-3, e HEC-22 eq. 4.3, p. 27, até " + e(x.dados.escoamentoLaminarMax.valor, 0) + " m), escoamento concentrado em sarjeta/canal (v = k · √S, HEC-22 Tabela 4.3, p. 28) e galeria (Manning). Mínimo de " + e(x.dados.criterioGaleria.tcMin.valor, 0) + " min (IPR-724, p. 298). <b>Kirpich: fora, sem fonte lida.</b></li>" +
"<li><b>Bacias maiores</b>: hidrograma SCS/TR-55: <span class='eq'>Q = (P − 0,2S)² / (P + 0,8S), S = 25400/CN − 254</span> (mm; TR-55 eq. 2-1 a 2-4, p. 2-1), hidrograma unitário triangular (tp = 2/3 tc, base 8/3 tp, fator de pico 484; HEC-22 eq. 4.8 a 4.10, p. 33-34), convoluído com o excesso de chuva por bloco.</li>" +
"<li><b>Constante do hidrograma triangular.</b> As constantes em SI impressas no HEC-22 (Ku = 0,0043 e 0,00645) <b>não reproduzem o próprio Exemplo 4.4</b> (Qp = 7,1 m³/s); este programa usa a constante deduzida da conservação do volume do triângulo, <span class='eq'>q<sub>p</sub> = 0,20833 · A · Q / t<sub>p</sub></span> (A km², Q mm, t<sub>p</sub> h, vazão em m³/s), que reproduz o exemplo.</li>" +
"<li><b>Sarjeta</b> (Izzard): <span class='eq'>Q = (0,376/n) · S<sub>x</sub><sup>5/3</sup> · S<sub>L</sub><sup>1/2</sup> · T<sup>8/3</sup></span> (HEC-22 eq. 5.2 a 5.4, p. 47; IPR-724 eq. 6.01, p. 280); sarjeta composta e largura de alagamento: HEC-22 eq. 5.5 a 5.8, p. 48-49. n da sarjeta: HEC-22 Tabela 5.3, p. 47.</li>" +
"<li><b>Boca de lobo</b>: eficiência de grelha (HEC-22 eq. 7.3 a 7.9, p. 92-94), de abertura na guia (eq. 7.10 a 7.13, p. 96-97) e em ponto baixo, vertedor e orifício (eq. 7.14 a 7.17, p. 106-110; IPR-724 eq. 6.07 e 6.08, p. 285-287). Fatores de redução por obstrução: IPR-724 Tabela 46, p. 303. O posicionamento automático <b>sugere</b> bocas; quem aplica é o projetista.</li>" +
"<li><b>Galeria</b> (conduto livre, escoamento uniforme, Manning; circular parcialmente cheia ou retangular/celular): <span class='eq'>Q = (1/n) · A · R<sub>h</sub><sup>2/3</sup> · I<sup>1/2</sup></span>. Vazão pela planilha de galerias (IPR-724, p. 295-301): ΣC·A acumulado, i no tempo de concentração do PV (máximo entre o tempo de entrada e o percurso de montante: L/V) e opção de coeficiente de distribuição n = A<sup>−0,15</sup>. Critérios: velocidade entre 1,0 e 4,5 m/s, y/D entre 0,20 e 0,85, DN mínimo 400 mm, recobrimento mínimo 0,60 m (IPR-724, p. 297-301).</li>" +
"<li><b>Linha piezométrica simples</b>: do exutório para montante; onde o nível de jusante passa da geratriz superior o gradiente é o do tubo cheio (Manning); onde não, vale a lâmina normal. Nível acima do terreno (menos a margem informada) marca o PV como extravasamento: a água volta à rua.</li>" +
"<li><b>Detenção</b>: curva cota × volume exata pela superfície (volume sobre cada triângulo recortado, profundidade linear); orifício (HEC-22 eq. 10.23, p. 204: Q = C<sub>o</sub> A √(2gH), C<sub>o</sub> = 0,6) e vertedor retangular (eq. 10.32, p. 209: Q = C<sub>w</sub> L √(2g) H<sup>3/2</sup>); routing por Puls (eq. 10.45, p. 226).</li>" +
"<li><b>Acoplamento</b>: cada boca vira sumidouro do motor de águas rasas; a captação depende da lâmina na célula e da capacidade da galeria (Qmax em escoamento livre) até o exutório; o que a rede não leva fica na rua.</li></ul>";
N += "<h2>3. Dados de entrada</h2>" + i(["Parâmetro", "Valor", "Fonte"], [
["Equação IDF i = K · Tr<sup>a</sup> / (t + b)<sup>c</sup>", B ? "K = " + e(B.K, 3) + " · a = " + e(B.a, 4) + " · b = " + e(B.b, 2) + " · c = " + e(B.c, 4) : f("", "informar a IDF"), f(B && B.fonte, "fonte da IDF")],
["Tempo de retorno Tr (anos)", f(C, "informar"), f(r.fonteTr || m.fonteTr, "fonte do Tr")], ["Largura de alagamento admissível (m)", f(m.Tadm, "informar"), f(m.fonteTadm, "fonte (norma municipal)")],
["Critérios da galeria", "v " + e(t.velMin, 2) + " a " + e(t.velMax, 2) + " m/s · y/D até " + e(t.yDmax, 2) + " · DN mín. " + e(t.diamMin, 0) + " mm · recob. mín. " + e(t.recobMin, 2) + " m", f(t.fonte, "fonte dos critérios")]]);
if (b(m.bacias).length) {
N += "<h2>4. Bacias e vazões</h2>" + i(["Bacia", "Área (ha)", "C", "CN", "tc (min)", "Método", "Q (m³/s)"], m.bacias.map(function (P) { return [d(P.id), e(P.areaHa, 3), P.C != null ? e(P.C, 2) : "—", P.CN != null ? e(P.CN, 0) : "—", e(P.tc, 1), d(P.escolha || P.metodo || ""), e(P.Q, 3)]; }), [1, 2, 3, 4, 6]);
}
if (b(m.sarjetas).length) {
N += "<h2>5. Sarjetas e bocas de lobo</h2>";
m.sarjetas.forEach(function (P) {
N += "<h3>Calha " + d(P.calha) + " (alagamento admissível " + e(P.limiteT, 2) + " m)</h3>" + (b(P.bocas).length ? i(["Boca", "s (m)", "Local", "Tipo", "Q chegando (m³/s)", "Eficiência", "Fator", "Q captada (m³/s)", "Passa (m³/s)", "T (m)"], P.bocas.map(function (Q) { return [d(Q.id), e(Q.s, 1), d(Q.local), d(Q.tipo), e(Q.Qapp, 4), e(Q.E, 3), e(Q.fator, 2), e(Q.Qi, 4), e(Q.Qb, 4), e(Q.T, 2)]; }), [1, 4, 5, 6, 7, 8, 9]) : "<p>Sem bocas sugeridas nesta calha.</p>");
N += b(P.violacoes).length ? "<div class='cx'>" + P.violacoes.length + " trecho(s) de sarjeta acima do alagamento admissível: " + P.violacoes.map(function (Q) { return "s " + e(Q.s0, 1) + " a " + e(Q.s1, 1) + " m (T máx. " + e(Q.Tmax, 2) + " m)"; }).join("; ") + ".</div>" : "<div class='cx ok'>Sarjeta dentro do alagamento admissível ao longo de toda a calha, com as bocas indicadas.</div>";
});
}
N += "<h2>6. Galeria — planilha de cálculo</h2>" + (w ? (function () { var P = w.planilha(s); return i(P.cab.slice(0, 16).concat(["Situação"]), P.linhas.map(function (Q) { return Q.slice(0, 16).concat([d(Q[24])]).map(function (R) { return typeof R === "string" && /^<|&/.test(R) ? R : d(R); }); }), [3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15], M.length ? s.listaTrechos.map(function (Q) { return Q.fora; }) : null); })() : "");
N += "<p class='nota'>Cotas de fundo, profundidades, degraus e nível da linha piezométrica:</p>";
N += i(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "Origem do fundo", "NA (m)", "Situação"], A.map(function (P) { return [d(P.id), d(P.tipo), e(P.cota, 3), e(P.cotaFundoSaida, 3), e(P.profundidade, 2), d(P.origem), e(P.hgl, 3), P.extravasa ? "<span class='ph'>extravasa (agua volta a rua)</span>" : "ok"]; }), [2, 3, 4, 6]);
N += "<h2>7. Verificações</h2>" + (M.length ? "<div class='cx'>" + M.length + " trecho(s) fora do critério informado: " + M.map(function (P) { return "<b>" + d(P.id) + "</b> (" + d(P.violacoes.join("; ")) + ")"; }).join("; ") + ".</div>" : "<div class='cx ok'>Todos os trechos dentro do critério informado.</div>");
if (m.dim && m.dim.ok) N += "<p>Dimensionamento assistido: " + m.dim.mudancas.length + " trecho(s) com troca de seção ou declividade; " + (m.dim.converge ? "critério atendido" : "critério NÃO atendido em " + m.dim.foraCriterio.join(", ")) + ".</p>";
if (m.detencao && m.detencao.puls && m.detencao.puls.ok) {
var O = m.detencao.puls;
N += "<h2>8. Reservatório de detenção</h2>" + i(["Grandeza", "Valor"], [["Pico de entrada (m³/s)", e(O.picoEntrada, 3)], ["Pico de saída (m³/s)", e(O.picoSaida, 3)], ["Amortecimento do pico", e(O.amortecimento * 100, 1) + " %"], ["Cota máxima da lâmina (m)", e(O.hMax, 3)], ["Volume máximo armazenado (m³)", e(O.volumeMax, 1)], ["Volume extravasado (m³)", e(O.extravasado, 1)]], [1]);
N += "<p class='nota'>Routing por Puls (HEC-22 eq. 10.45, p. 226): " + d(O.metodo) + ".</p>";
}
if (m.acopla) N += "<h2>9. Acoplamento rua × bocas × galeria</h2><p>Captado pelas bocas: " + e(m.acopla.capturado, 1) + " m³; excedente estimado que fica na rua (INDICADOR, não é volume: por passo, o menor entre a demanda da boca e a água na célula dela, menos o captado; a água empocada é contada de novo a cada passo): " + e(m.acopla.devolvidoARua, 1) + " m³; trechos sobrecarregados: " + (b(m.acopla.trechosSobrecarregados).length ? d(m.acopla.trechosSobrecarregados.join(", ")) : "nenhum") + ".</p>";
N += "<h2>10. Quantitativos</h2>";
if (m.qto && b(m.qto.itens).length) N += i(["Chave", "Descrição", "Un", "Quantidade", "Situação"], m.qto.itens.map(function (P) { return [d(P.chave), d(P.descricao), d(P.un), e(P.qtd, 2), d(P.status || "PENDENTE")]; }), [3]) + "<p class='nota'>Códigos de composição só entram como SUGERIDO quando há um único candidato na base carregada; senão fica PENDENTE com a quantidade.</p>" + (b(m.qto.avisos).length ? "<ul class='nota'>" + m.qto.avisos.map(function (P) { return "<li>" + d(P) + "</li>"; }).join("") + "</ul>" : ""); else N += "<p><span class='ph'>[quantitativos não gerados]</span></p>";
N += "<h2>11. Conferências</h2>" + v.map(function (P) { return "<div class='cx " + (P.ok ? "ok" : "") + "'>" + d(P.nome) + ": " + P.valor.toExponential(2) + " — " + (P.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
N += "<div class='cx ok'>Paridade com programa externo: a hidráulica da galeria foi conferida contra o EPA SWMM 5.2 (swmm-toolkit 0.17.0) em seis casos: lâmina normal de seção circular (DN 600, DN 400 íngreme), seção retangular 2,0 × 1,5 m, dois trechos em série com vazões concentradas e dois níveis de jusante afogado (linha piezométrica parcial e total). Diferenças de lâmina até 0,2 mm e de nível até 0,2 mm; os valores estão gravados em tools/test-infdrengaleria.js.</div>";
N += "<h2>12. Pendências</h2>" + (u.length ? "<ul>" + u.map(function (P) { return "<li class='ph'>" + d(P) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
N += "<h2>13. O que este memorial não abrange</h2><ul>" + j.map(function (P) { return "<li>" + d(P) + "</li>"; }).join("") + "</ul>";
N += "<h2>14. Responsável técnico</h2>" + i(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(q.nome, "nome"), f(q.titulo, "título"), f((q.conselho || "") + " " + (q.crea || ""), "registro"), f(q.empresa, "empresa")]]);
N += "</body></html>";
return { ok: true, html: N, titulo: "Memorial da drenagem urbana", pendencias: u, naoAbrangidos: j.slice(), conferencias: v };
}
var l = { VERSAO: 1, gerar: k };
a.InfDrenMemorial = l; if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
