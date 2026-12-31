/*RA:3467e69d11d5232afadff0316032d413:1c8de30859dd4ca86e91870605c57112*/
(function (a) {
"use strict";
function b(p) { return Array.isArray(p) ? p : []; }
function c(p) { return typeof p === "number" && isFinite(p); }
function d(p) { return String(p == null ? "" : p).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(p, q) { return c(Number(p)) && p !== null && p !== "" ? (Math.round(Number(p) * Math.pow(10, q)) / Math.pow(10, q)).toFixed(q).replace(".", ",") : "[valor indefinido]"; }
function f(p, q) { var r = p == null ? "" : String(p).trim(); return r ? d(r) : '<span class="ph">[' + d(q) + "]</span>"; }
function g() { return a.InfRedeTabelas || (typeof require === "function" ? require("./infredetabelas.js") : null); }
function h() { return a.InfRedePranchas || (typeof require === "function" ? require("./infredepranchas.js") : null); }
var i = { data: "04/12/2026", engine: "EPANET 2.2.0 (epanet-js 0.9.0, MIT)", tolCarga: 0.01, tolVazaoRel: 0.001, tolVazaoAbs: 0.01,
redes: [{ nome: "Net1 (exemplo do EPANET)", carga: 2e-4, vazao: 1e-3 }, { nome: "Net2 (exemplo do EPANET)", carga: 1e-4, vazao: 1e-3 }, { nome: "Net3 (exemplo do EPANET)", carga: 2e-4, vazao: 5e-3 }, { nome: "Loteamento sintetico (tanque, bomba, redutora, padrao de 24 h) Hazen-Williams", carga: 2e-3, vazao: 2e-3 }, { nome: "Loteamento sintetico Darcy-Weisbach", carga: 2e-3, vazao: 2e-3 }] };
var j = [
"Regras (RULES) do EPANET, valvulas PSV, PBV, FCV e GPV, curva de volume do tanque, demanda dependente da pressao, emissores, bombas por potencia constante e de velocidade variavel por padrao.",
"Qualidade da agua (cloro residual, idade da agua, rastreio de fonte), energia e custo de bombeamento, golpe de ariete e transitorios.",
"Dimensionamento de reservatorio (volume), adutora, elevatoria, hidrantes e descargas: ficam para as proximas etapas da fase.",
"Calibracao com medicoes de campo (vazao e pressao medidas): o resultado e um cenario de projeto, nao uma previsao calibrada.",
"A escolha do material e da classe de pressao do tubo, e a verificacao de pressao de servico contra a classe: e decisao do projetista com o catalogo do fabricante.",
"Verificacoes de norma (NBR 12218, NBR 12211 e correlatas): os criterios entram como DADOS informados, com fonte; a norma nao esta na biblioteca de normas da RA."
];
function k() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #1b6ca8;padding-bottom:2px}h3{font-size:13px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eaf2f8}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 10px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b3cfe3;background:#f0f6fb}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}.eq{font-family:Cambria,'Times New Roman',serif;margin:2px 0 2px 14px}";
}
function l(p, q, r) {
var s = "<table><thead><tr>"; p.forEach(function (t, u) { s += "<th" + (r && r.indexOf(u) >= 0 ? ' class="n"' : "") + ">" + d(t) + "</th>"; }); s += "</tr></thead><tbody>";
q.forEach(function (t) { s += "<tr>"; t.forEach(function (u, v) { s += "<td" + (r && r.indexOf(v) >= 0 ? ' class="n"' : "") + ">" + u + "</td>"; }); s += "</tr>"; });
return s + "</tbody></table>";
}
function m(p, q) {
q = q || {}; p = p || {};
var r = q.obra || {}, s = q.documento || {}, t = q.responsavel || {}, u = p.modelo, v = p.sim, w = p.criterio || {}, x = [], y = [], z = g(), A = h();
if (!u || !v || !v.ok || !b(v.passos).length) return { ok: false, motivo: "Sem resultado de calculo da rede para documentar." };
var B = A ? A.resumo(u, v, w) : { no: {}, tr: {} }, C = b(u.nos), D = b(u.trechos), E = u.opcoes || {};
var F = 0; v.passos.forEach(function (aa) { var ba = 0; aa.demanda.forEach(function (ca, da) { ba += (u.nos[da] && u.nos[da].tipo !== "juncao") ? -ca : ca; }); if (Math.abs(ba) > F) F = Math.abs(ba); });
y.push({ nome: "Continuidade (consumos - vazao das fontes = 0)", ok: F < 0.01, valor: F });
if (!(F < 0.01)) x.push("A continuidade nao fecha em todos os instantes (residuo maximo " + F.toExponential(2) + " L/s): nao use o resultado antes de achar a causa.");
var G = v.passos.filter(function (aa) { return !aa.convergiu; }).length;
y.push({ nome: "Convergencia do metodo em todos os instantes", ok: G === 0, valor: G });
if (G) x.push(G + " instante(s) sem convergencia: ver avisos do calculo.");
if (z) z.pendenciasCriterio(w).forEach(function (aa) { x.push(aa); });
var H = D.filter(function (aa) { return aa.tipo === "tubo" && !aa.material; }).length; if (H) x.push(H + " trecho(s) sem material informado: rugosidade e quantitativo sem material.");
if (!c(Number(p.prof))) x.push("Profundidade de assentamento nao informada: vala nao quantificada.");
b(v.avisos).forEach(function (aa) { x.push("Aviso do calculo: " + aa); });
var I = D.some(function (aa) { return aa.tipo === "tubo" && aa.material && !aa.rugFonte; });
if (I) x.push("Rugosidade de projeto de cada material: confirmar o valor adotado (a tabela do EPANET e para tubo NOVO) e registrar a fonte.");
var J = C.filter(function (aa) { return !aa.tipo || aa.tipo === "juncao"; }).length, K = C.filter(function (aa) { return aa.tipo === "reservatorio"; }).length, L = C.filter(function (aa) { return aa.tipo === "tanque"; }).length;
var M = D.filter(function (aa) { return aa.tipo === "tubo"; }), N = M.reduce(function (aa, ba) { return aa + (Number(ba.comp) || 0); }, 0), O = {};
M.forEach(function (aa) { var ba = Math.round(aa.diam) + "|" + (aa.material || "—"); O[ba] = (O[ba] || 0) + (Number(aa.comp) || 0); });
var P = Infinity, Q = -Infinity, R = "", S = "", T = 0, U = "", V = 0, W = 0;
Object.keys(B.no).forEach(function (aa) { var ba = B.no[aa], ca = C[ba.idx]; if (ca.tipo && ca.tipo !== "juncao") return; if (ba.pMin != null && ba.pMin < P) { P = ba.pMin; R = aa; } if (ba.pMax != null && ba.pMax > Q) { Q = ba.pMax; S = aa; } if (ba.fora) V++; });
Object.keys(B.tr).forEach(function (aa) { var ba = B.tr[aa]; if (D[ba.idx].tipo === "tubo" && ba.v > T) { T = ba.v; U = aa; } if (ba.fora) W++; });
var X = Number(E.duracao) || 0, Y = E.formula === "DW" ? "DW" : "HW";
var Z = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da rede de agua</title><style>" + k() + "</style></head><body>";
Z += "<h1>Memorial de cálculo — rede de distribuição de água</h1><div class='nota'>Documento " + f(s.numero, "nº do documento") + " · revisão " + f(s.revisao, "revisão") + " · " + f(s.data, "data") + " · " + f(s.situacao, "situação") + "</div>";
Z += l(["Obra", "Local", "Proprietário"], [[f(r.nome, "nome da obra"), f((r.endereco || "") + (r.cidade ? " — " + r.cidade : ""), "endereço"), f(r.proprietario, "proprietário")]]);
Z += "<h2>1. Objetivo</h2><p>Calcular as vazões nos trechos e as pressões nos nós da rede de distribuição <b>" + d(p.nome || u.nome || "") + "</b> (" + J + " nós, " + K + " reservatório(s), " + L + " tanque(s), " + M.length + " tubos, " + n(D.length - M.length) + " bomba(s)/válvula(s), " + e(N, 0) + " m de tubo) " + (X > 0 ? "em período estendido de " + e(X, 0) + " h" : "em regime permanente") + ", e verificar nós e trechos contra o critério de projeto informado.</p>";
Z += "<h2>2. Método</h2><ul>" +
"<li><b>Equações da rede.</b> Continuidade em cada nó (soma das vazões que entram − soma das que saem = demanda) e conservação de energia em cada trecho (diferença de carga entre os nós = perda de carga do trecho). Resolvidas pelo <b>Método do Gradiente Global</b> (Todini e Pilati, 1988), o mesmo algoritmo do EPANET: a cada iteração, um sistema linear simétrico para as cargas dos nós, <span class='eq'>A·H = F, A<sub>ii</sub> = ΣP<sub>k</sub>, A<sub>ij</sub> = −P<sub>k</sub>, P<sub>k</sub> = 1/g<sub>k</sub>, g<sub>k</sub> = dh<sub>k</sub>/dQ</span>, e a atualização das vazões <span class='eq'>Q<sub>k</sub> ← Q<sub>k</sub> − Y<sub>k</sub> + P<sub>k</sub>(H<sub>a</sub> − H<sub>b</sub>), Y<sub>k</sub> = h<sub>k</sub>/g<sub>k</sub></span>, que conserva a massa em cada nó. Convergência quando Σ|ΔQ|/Σ|Q| &lt; 10<sup>−9</sup>. Rossman et al., <i>EPANET 2.2 Users Manual</i>, EPA/600/R-20/133 (2020), cap. 12, eqs. 12.5 a 12.12, p. 116 da tradução oficial em espanhol.</li>" +
(Y === "HW" ? "<li><b>Perda de carga — Hazen-Williams</b> (SI): <span class='eq'>h = 10,66683 · L · Q<sup>1,852</sup> / (C<sup>1,852</sup> · d<sup>4,871</sup>)</span>, com L, d em m, Q em m³/s. A constante vem de 4,727 (pés e cfs; EPANET 2.2, tab. 3.1, p. 19) convertida para o SI.</li>" :
"<li><b>Perda de carga — Darcy-Weisbach</b> (SI): <span class='eq'>h = f · 8 L Q² / (π² g d⁵)</span>; f = 64/Re (Re &lt; 2000), Swamee-Jain f = 0,25/[log<sub>10</sub>(ε/(3,7d) + 5,74/Re<sup>0,9</sup>)]² (Re &gt; 4000) e interpolação cúbica de Dunlop entre os dois (EPANET 2.2, cap. 12, p. 118-119); g = " + e(E.g || 9.80665, 5) + " m/s²; viscosidade cinemática " + e((E.viscosidade || 1.004e-6) * 1e6, 4) + "×10⁻⁶ m²/s.</li>") +
"<li><b>Perdas localizadas:</b> <span class='eq'>h = K·v²/(2g) = 8K·Q²/(π² g d⁴)</span> (EPANET 2.2, cap. 3, p. 20 e eq. 12.19, p. 120), com K informado por trecho.</li>" +
"<li><b>Bombas:</b> curva H×Q de 1 ponto (H<sub>0</sub> = 1,33334·H<sub>d</sub> e vazão máxima 2·Q<sub>d</sub>), de 3 pontos (H = H<sub>0</sub> − r·Q<sup>n</sup>) ou de vários pontos (linear por partes) — EPANET 2.2, cap. 3, p. 23. Bomba sem carga para vencer o desnível fecha (retenção da própria bomba).</li>" +
"<li><b>Válvula redutora de pressão:</b> mantém a pressão de jusante no ajuste enquanto a de montante for maior; abre se a montante cair abaixo do ajuste; fecha com fluxo reverso. <b>Retenção:</b> o trecho marcado fecha com fluxo reverso.</li>" +
"<li><b>Período estendido:</b> passo hidráulico, padrões de consumo, tanques cilíndricos de nível variável (volume atualizado a cada passo; o passo encurta para cair exatamente no tanque cheio/vazio e nos controles por nível), controles simples por nível/pressão, por tempo e por hora do dia.</li></ul>";
Z += "<h2>3. Dados de entrada</h2><h3>Critério de projeto (informado pelo projetista)</h3>" + l(["Parâmetro", "Valor", "Situação"], [
["Pressão dinâmica mínima (mca)", f(w.pMin, "informar"), w.pMin != null && w.pMin !== "" ? "informado" : "PENDENTE"], ["Pressão estática máxima (mca) — nível máximo do reservatório menos a cota do nó, sem demanda (NBR 12218:2017 5.3.1)", f(w.pMax, "informar"), w.pMax != null && w.pMax !== "" ? "informado" : "PENDENTE"],
["Perda de carga unitária máxima (m/km), em cada trecho (NBR 12218:2017 5.6.4)", f(w.jMax, "informar"), w.jMax != null && w.jMax !== "" ? "informado" : "PENDENTE"], ["Velocidade máxima (m/s), opcional", f(w.velMax, "não informado"), w.velMax != null && w.velMax !== "" ? "informado" : "opcional"], ["K3 (verificação da pressão máxima noturna, 5.2.6), opcional", f(w.k3, "não informado"), w.k3 != null && w.k3 !== "" ? "informado" : "opcional"], ["Velocidade mínima (m/s)", f(w.velMin, "informar"), w.velMin != null && w.velMin !== "" ? "informado" : "PENDENTE"],
["Diâmetro mínimo (mm)", f(w.diamMin, "informar"), w.diamMin != null && w.diamMin !== "" ? "informado" : "PENDENTE"], ["Fonte dos critérios", f(w.fonte, "fonte: norma, edição e item, ou concessionária"), w.fonte ? "informada" : "PENDENTE"]], null);
Z += "<p class='nota'>Critério sem preset: informar o critério (NBR 12218 / concessionária) com a fonte. Os valores acima são os informados pelo projetista (o botão de preset NBR 12218:2017 só os preenche quando acionado; todos seguem editáveis). A pressão máxima é verificada contra a pressão ESTÁTICA (nível máximo do reservatório menos a cota do nó, sem demanda; 5.3.1)" + (w.k3 != null && w.k3 !== "" ? " e contra o cenário noturno com K3 (5.2.6)" : "") + "; quando a estática não pode ser calculada neste modelo, o limite vale como pressão máxima de serviço. Valores da NBR 12218:2017 conferidos no texto da norma (exemplar de consulta, não licenciado à RA; conferir a edição vigente antes de assinar).</p>";
Z += "<h3>Tubos por diâmetro e material</h3>" + l(["DN (mm)", "Material", "Comprimento (m)"], Object.keys(O).sort(function (aa, ba) { return parseFloat(aa) - parseFloat(ba); }).map(function (aa) { var ba = aa.split("|"); return [ba[0], d(ba[1]), e(O[aa], 1)]; }), [0, 2]);
Z += "<h3>Rugosidade</h3><p>" + (Y === "HW" ? "Coeficiente C de Hazen-Williams" : "Rugosidade absoluta ε (mm)") + " informado por trecho. Faixas de referência para tubo NOVO (EPANET 2.2, tab. 3.2, p. 20): " + (z ? z.MATERIAIS.map(function (aa) { return d(aa.nome) + " " + (Y === "HW" ? aa.hwMin + (aa.hwMax !== aa.hwMin ? "–" + aa.hwMax : "") : (aa.dwMin == null ? "sem valor" : e(aa.dwMin, 4) + (aa.dwMax !== aa.dwMin ? "–" + e(aa.dwMax, 3) : "") + " mm")); }).join("; ") : "") + ". A rugosidade piora com a idade: o valor de projeto é do projetista.</p>";
Z += "<h3>Demandas e padrão de consumo</h3><p>Demanda total de base nos nós: <b>" + e(C.reduce(function (aa, ba) { return aa + (Number(ba.demanda) || 0); }, 0), 3) + " L/s</b>. Padrões: " + (b(u.padroes).length ? b(u.padroes).map(function (aa) { return d(aa.id) + " (" + b(aa.mult).length + " valores)"; }).join("; ") : "nenhum (demanda constante)") + ". Multiplicador global " + e(E.multDemanda == null ? 1 : E.multDemanda, 2) + ". " +
"Os coeficientes do dia e da hora de maior consumo e o consumo per capita, quando usados para chegar às demandas, são ENTRADAS do projetista (Q = P·q·K1·K2/86400).</p>";
Z += "<h2>4. Resultados</h2>" + l(["Grandeza", "Valor"], [
["Instantes calculados", String(v.passos.length) + (X > 0 ? " (período de " + e(X, 0) + " h)" : "")],
["Menor pressão (nó " + d(R) + ")", isFinite(P) ? e(P, 2) + " mca" : "—"], ["Maior pressão (nó " + d(S) + ")", isFinite(Q) ? e(Q, 2) + " mca" : "—"],
["Maior velocidade (trecho " + d(U) + ")", e(T, 2) + " m/s"], ["Nós fora do critério informado", String(V)], ["Trechos fora do critério informado", String(W)]], null);
Z += "<div class='cx " + (y[0].ok ? "ok" : "") + "'>Conferência da continuidade: resíduo máximo " + y[0].valor.toExponential(2) + " L/s (limite 1,0e-2, o mesmo piso da paridade; o motor admite 1e-6 m³/s por trecho fechado) — " + (y[0].ok ? "fecha." : "NÃO FECHA.") + "</div>";
var _ = Object.keys(B.no).filter(function (aa) { return B.no[aa].fora; }), $ = Object.keys(B.tr).filter(function (aa) { return B.tr[aa].fora; });
if (_.length || $.length) Z += "<h3>Fora do critério</h3>" + l(["Elemento", "Valor", "Critério"], _.map(function (aa) { var ba = B.no[aa]; return ["Nó " + d(aa), e(ba.pMin, 2) + " a " + e(ba.pMax, 2) + " mca", "pressão mín. " + d(w.pMin == null ? "—" : w.pMin) + " / estática máx. " + d(w.pMax == null ? "—" : w.pMax) + " mca"]; })
.concat($.map(function (aa) { var ba = B.tr[aa]; return ["Trecho " + d(aa), e(ba.v, 2) + " m/s; " + e(ba.j, 2) + " m/km", (w.jMax != null && w.jMax !== "" ? "perda unitária máx. " + d(w.jMax) + " m/km" : "") + (w.velMax != null && w.velMax !== "" ? " velocidade máx. " + d(w.velMax) + " m/s" : "")]; })), null);
Z += "<h3>Pressões por nó (envelope do período)</h3>" + l(["Nó", "Cota (m)", "Demanda base (L/s)", "P mín. (mca)", "P máx. (mca)"], C.filter(function (aa) { return !aa.tipo || aa.tipo === "juncao"; }).slice(0, 400).map(function (aa) { var ba = B.no[aa.id]; return [d(aa.id), e(aa.cota, 2), e(aa.demanda, 3), ba && ba.pMin != null ? e(ba.pMin, 2) : "—", ba && ba.pMax != null ? e(ba.pMax, 2) : "—"]; }), [1, 2, 3, 4]);
if (p.dim && p.dim.ok) { Z += "<h2>5. Dimensionamento assistido</h2><p>A ferramenta SUGERE diâmetros por iteração a partir do critério informado; nada é aplicado sem a decisão do projetista. " + (p.dim.mudancas.length ? "Mudanças propostas:" : "Nenhuma mudança proposta.") + "</p>" +
(p.dim.mudancas.length ? l(["Trecho", "De (mm)", "Para (mm)", "Motivo"], p.dim.mudancas.map(function (aa) { return [d(aa.trecho), e(aa.de, 0), e(aa.para, 0), d(aa.motivos.join("; "))]; }), [1, 2]) : "") +
"<p class='nota'>Série de diâmetros usada: " + d(p.dim.fonteSerie || "") + ".</p>"; }
if (p.qto && b(p.qto.itens).length) { Z += "<h2>6. Quantitativos</h2>" + l(["Chave", "Descrição", "Un", "Quantidade", "Situação"], p.qto.itens.map(function (aa) { return [d(aa.chave), d(aa.descricao), d(aa.un), e(aa.qtd, 2), d(aa.status || "PENDENTE") + (aa.codigo ? " " + d(aa.codigo) : "")]; }), [3]) +
"<p class='nota'>Cada chave é estável; o código da base só é sugerido quando há UM candidato na base carregada; com zero ou vários, a linha fica PENDENTE com a quantidade. Vala: largura × profundidade informadas; volume pela integral da profundidade ao longo do trecho sobre o terreno.</p>" + (b(p.qto.avisos).length ? "<ul class='nota'>" + p.qto.avisos.map(function (aa) { return "<li>" + d(aa) + "</li>"; }).join("") + "</ul>" : ""); }
Z += "<h2>7. Premissas</h2><ul><li>Rede em regime permanente em cada instante; água a temperatura constante; tubos cheios.</li><li>As cotas dos nós são as do terreno" + (p.terreno ? " lidas da superfície do projeto" : " informadas") + "; a pressão é a carga hidráulica menos a cota.</li><li>Comprimento do trecho = comprimento 3D informado.</li><li>Demanda concentrada nos nós; sem perdas físicas.</li></ul>";
Z += "<h2>8. Verificação do motor — paridade com o EPANET</h2><p>As mesmas redes foram calculadas no <b>" + d(i.engine) + "</b> (o programa da EPA, rodando dentro do teste <code>node tools/test-infrede.js</code>) e no motor deste programa, nó a nó e trecho a trecho, em todos os instantes de cálculo (passos de período estendido, tanque e controle). Tolerância declarada: carga " + e(i.tolCarga, 3) + " m; vazão " + e(i.tolVazaoRel * 100, 1) + " % (piso " + e(i.tolVazaoAbs, 2) + " L/s). O EPANET roda com precisão 10<sup>−5</sup>; este motor converge até 10<sup>−9</sup>. Desvios máximos medidos (" + i.data + "):</p>" +
l(["Rede", "Carga (m)", "Vazão (L/s)"], i.redes.map(function (aa) { return [d(aa.nome), "≤ " + aa.carga.toExponential(0).replace(".", ","), "≤ " + aa.vazao.toExponential(0).replace(".", ",")]; }), [1, 2]) +
"<p>Controle negativo: trocar a rugosidade de um trecho, a demanda de um nó ou o diâmetro de um trecho FAZ o teste reprovar (desvios de 0,1 m a 12 m). O arquivo .inp lido e reescrito volta idêntico. Em Darcy-Weisbach o EPANET usa g = 32,2 pés/s² (9,81456 m/s²) e este motor usa g = 9,80665 m/s² por padrão: a paridade em D-W foi medida com o g do EPANET.</p>";
Z += "<h2>9. Pendências</h2>" + (x.length ? "<ul>" + x.map(function (aa) { return "<li class='ph'>" + d(aa) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
Z += "<h2>10. O que este memorial não abrange</h2><ul>" + j.map(function (aa) { return "<li>" + d(aa) + "</li>"; }).join("") + "</ul>";
Z += "<h2>11. Responsável técnico</h2>" + l(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(t.nome, "responsável técnico"), f(t.titulo, "título"), f((t.conselho || "") + " " + (t.crea || ""), "registro"), f(t.empresa, "empresa")]]);
Z += "</body></html>";
return { ok: true, html: Z, titulo: "Memorial da rede de água", pendencias: x, naoAbrangidos: j.slice(), conferencias: y };
}
function n(p) { return String(p); }
var o = { gerar: m, NAO_ABRANGIDOS: j, PARIDADE: i };
a.InfRedeMemorial = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
