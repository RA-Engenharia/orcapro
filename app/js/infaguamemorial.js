/*RA:805e83b4da86d0ac864ca2aefa812b09:715cea0ef7ec1243d4b0b0a6a50dc880*/
(function (a) {
"use strict";
function b(l) { return Array.isArray(l) ? l : []; }
function c(l) { return typeof l === "number" && isFinite(l); }
function d(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(l, m) { return c(Number(l)) && l !== null && l !== "" ? (Math.round(Number(l) * Math.pow(10, m)) / Math.pow(10, m)).toFixed(m).replace(".", ",") : "[valor indefinido]"; }
function f(l, m) { var n = l == null ? "" : String(l).trim(); return n ? d(n) : '<span class="ph">[' + d(m) + "]</span>"; }
var g = [
"Rede de drenagem (galerias, bueiros, pontes): sem a opção 'Ligar à drenagem' o sumidouro é uma vazão máxima fixa por célula; com ela, a galeria entra só como capacidade (sem remanso, laminação nos PVs ou pressurização), e bueiros e pontes não são tratados (INF-H2).",
"A infiltração SCS-CN atua sobre a chuva da própria célula; a água que escoa de montante não infiltra (conservador para vazão).",
"Infiltração com redistribuição de umidade no solo, evaporação, interceptação pela vegetação e escoamento subterrâneo.",
"Transporte de sedimentos e de poluentes (INF-H3); erosão do talude.",
"Edificações do modelo como obstáculo ao escoamento: a grade é só o terreno (e as plataformas e taludes de projeto); na cena 3D a água aparece atrás dos prédios, mas a simulação não a desvia em volta deles.",
"Obstáculos menores que a célula (muros, meios-fios, sarjetas): a superfície é a do terreno amostrado; o que não aparece no modelo não desvia a água.",
"Calibração e validação com chuva e vazão medidas na bacia: o resultado é um cenário de projeto, não uma previsão calibrada.",
"Estabilidade específica de pessoas, de veículos e de edificações (curvas dedicadas do mesmo guia): a classificação usa só as curvas combinadas H1–H6, que foram feitas para inundação de rio e planície."
];
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #1b6ca8;padding-bottom:3px;color:#0f4c75}h3{font-size:13px;margin:14px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eaf2f8}td.n,th.n{text-align:right;white-space:nowrap}.ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}" +
".cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b3cfe3;background:#f0f6fb}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
}
function i(l, m, n) {
var o = "<table><thead><tr>"; l.forEach(function (p, q) { o += "<th" + (n && n.indexOf(q) >= 0 ? ' class="n"' : "") + ">" + d(p) + "</th>"; }); o += "</tr></thead><tbody>";
m.forEach(function (p) { o += "<tr>"; p.forEach(function (q, r) { o += "<td" + (n && n.indexOf(r) >= 0 ? ' class="n"' : "") + ">" + q + "</td>"; }); o += "</tr>"; });
return o + "</tbody></table>";
}
function j(l, m) {
m = m || {}; l = l || {};
var n = m.obra || {}, o = m.documento || {}, p = m.responsavel || {}, q = l.resumo || {}, r = q.balanco || {}, s = l.chuva || {}, t = [], u = [];
if (!l.resumo) return { ok: false, motivo: "Sem resultado de simulação para documentar." };
var v = (r.infiltrado || 0) + (r.saida || 0) + (r.sumidouros || 0) + (r.armazenado || 0), w = c(r.entrou) ? r.entrou : r.chuva, x = w > 0 ? Math.abs(w - v) / w : 0;
u.push({ nome: "Balanço de massa (chuva + entradas = infiltrado + saída + sumidouros + armazenado)", ok: x < 0.005, valor: x * 100 });
if (x >= 0.005) t.push("O balanço de massa não fecha dentro de 0,5 % (" + e(x * 100, 3) + " %): não use o resultado antes de achar a causa.");
if (s.modo === "idf") { var y = s.idf || {}; if (!String(y.fonte || "").trim()) t.push("Fonte da equação IDF (cidade, autor, ano) não informada."); }
b(l.materiais).forEach(function (E) { if (!String(E.fonte || "").trim()) t.push("Fonte dos valores do material '" + E.nome + "' (n de Manning e " + (E.metodo === "horton" ? "Horton" : "CN") + ") não informada."); });
var z = a.InfAgua || (typeof require === "function" ? require("./infagua.js") : null);
if (q.nRapidas > 0 && !b(l.avisos).some(function (E) { return /escoamento rápido/.test(E); })) t.push(z.avisoRapido(q.nRapidas));
var A = a.InfAguaTabelas || (typeof require === "function" ? require("./infaguatabelas.js") : null);
if (!(l.resumo.areaClasse && l.resumo.areaClasse.length)) t.push("Resultado sem classes de perigo H1–H6 (rode a simulação de novo).");
b(l.avisos).forEach(function (E) { t.push("Aviso do cálculo: " + E); });
var B = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da simulação de chuva</title><style>" + h() + "</style></head><body>";
B += "<h1>Memorial de cálculo — água de chuva escoando na superfície</h1><div class='nota'>Documento " + f(o.numero, "nº do documento") + " · revisão " + f(o.revisao, "revisão") + " · " + f(o.data, "data") + " · " + f(o.situacao, "situação") + "</div>";
B += i(["Obra", "Local", "Proprietário"], [[f(n.nome, "nome da obra"), f((n.endereco || "") + (n.cidade ? " — " + n.cidade : ""), "endereço"), f(n.proprietario, "proprietário")]]);
B += "<h2>1. Objetivo</h2><p>Mostrar, com número, para onde a água de uma chuva de projeto vai sobre a superfície <b>" + d(l.superficie || "") + "</b>" + (l.final ? " (terreno com plataformas e taludes de projeto)" : "") + ": lâmina, velocidade, risco h·v e hidrograma nas saídas.</p>";
B += "<h2>2. Método</h2><ul>" +
"<li><b>Chuva.</b> " + (s.modo === "idf" ? "Equação IDF i = K·Tr<sup>a</sup>/(t + b)<sup>c</sup> (i em mm/h, t em min) com os parâmetros informados na seção 3, distribuída em blocos alternados (maior bloco no centro) a cada " + e(s.passoMin, 0) + " min durante " + e(s.durMin, 0) + " min." : "Intensidade constante de " + e(s.mmh, 1) + " mm/h durante " + e(s.durMin, 0) + " min.") + "</li>" +
"<li><b>Escoamento.</b> Equações de águas rasas 2D resolvidas na grade pelo esquema <i>inercial local</i> (Bates, Horritt e Fewtrell, 2010): vazão por metro em cada face, q<sup>t+Δt</sup> = [θ q<sup>t</sup> + (1−θ)/2 (q<sub>viz.esq</sub> + q<sub>viz.dir</sub>) − g h<sub>f</sub> Δt ∂η/∂x] / [1 + g Δt n² |q<sup>t</sup>| / h<sub>f</sub><sup>7/3</sup>], com θ = 0,9, limite de Froude 1 e Δt = 0,7 Δx / √(g h<sub>máx</sub>) (Courant). Molhamento e secagem com lâmina mínima de 1 mm; um limitador impede a célula de entregar mais água do que tem.</li>" +
"<li><b>Perdas.</b> SCS-CN: S = 25400/CN − 254 (mm), Ia = λ·S (λ = 0,2 se não informado), Q = (P − Ia)²/(P − Ia + S), aplicado à chuva acumulada de cada material; ou Horton: f(t) = fc + (f0 − fc) e<sup>−kt</sup> contado desde o início da chuva.</li>" +
"<li><b>Contornos.</b> Parede ou saída livre (profundidade normal de Manning com a declividade do fundo, mínimo 0,1 %). Sumidouros: vazão máxima fixa por célula.</li>" +
(A ? "<li><b>Perigo (h·v).</b> Cada célula recebe a pior classe H1–H6 que atingiu durante a chuva, pelas curvas combinadas de perigo (profundidade D em m, velocidade V em m/s, D·V em m²/s): " + A.risco.slice(0, 5).map(function (E) { return E.classe + ": D·V ≤ " + e(E.dv_max, 1) + ", D ≤ " + e(E.d_max, 1) + " m, V ≤ " + e(E.v_max, 1) + " m/s"; }).join("; ") + "; H6: acima disso. Fonte: " + d(A.riscoFonte) + ". " + (l.resumo.areaClasse && l.resumo.areaClasse.length ? "Área por classe (m²): " + l.resumo.areaClasse.map(function (E, F) { return A.risco[F].classe + " " + e(E, 0); }).join(" · ") + ". " : "") + "A tabela foi feita para inundações de rio e planície; para lâmina rasa de chuva sobre o terreno quase toda a área cai em H1.</li>" : "") +
"<li><b>Referências.</b> Bates, P.D.; Horritt, M.S.; Fewtrell, T.J. (2010). A simple inertial formulation of the shallow water equations for efficient two-dimensional flood inundation modelling. <i>Journal of Hydrology</i>, 387(1–2), 33–45. doi:10.1016/j.jhydrol.2010.03.027 · de Almeida, G.A.M.; Bates, P.; Freer, J.E.; Souvignet, M. (2012). Improving the stability of a simple formulation of the shallow water equations for 2-D flood modeling. <i>Water Resources Research</i>, 48(5), W05528. doi:10.1029/2011WR011570 · USDA-NRCS (1986). <i>Urban Hydrology for Small Watersheds</i>, Technical Release 55, 2ª ed.: n de Manning, tabela 3-1 (p. 3-3); CN, tabelas 2-2a (p. 2-5) e 2-2c (p. 2-7). Os valores de θ = 0,9 e do limite de Froude são escolhas do programa.</li></ul>";
B += "<h2>3. Dados de entrada</h2>";
B += i(["Item", "Valor"], [
["Superfície", d(l.superficie || "")], ["Grade", e((l.grade || {}).dx, 2) + " m · " + (l.grade || {}).nx + " × " + (l.grade || {}).nz + " (" + (l.grade || {}).ativas + " células ativas)"],
["Tempo simulado", e(l.tFimMin, 0) + " min"], ["Chuva total · pico", e(s.totalMm, 1) + " mm · " + e(s.picoMmh, 0) + " mm/h"],
["Bordas", Object.keys(l.bordas || {}).map(function (E) { return E + ": " + (l.bordas[E] === "livre" ? "saída livre" : "parede"); }).join(" · ")],
["Sumidouros", b(l.sumidouros).length ? b(l.sumidouros).map(function (E) { return "(" + e(E.x, 1) + "; " + e(E.z, 1) + ") " + e(E.qmax * 1000, 0) + " L/s"; }).join(" · ") : "nenhum"]], null);
if (s.modo === "idf") { var C = s.idf || {}; B += i(["K", "a", "b", "c", "Tr (anos)", "Fonte da equação"], [[f(C.K, "K"), f(C.a, "a"), f(C.b, "b"), f(C.c, "c"), f(s.Tr, "Tr"), f(C.fonte, "fonte da IDF — informar")]]); }
B += "<h3>Materiais</h3>" + i(["Material", "n de Manning", "Perda", "Parâmetros", "Fonte dos valores"], b(l.materiais).map(function (E) {
return [d(E.nome), e(E.n, 3), E.metodo === "scs" ? "SCS-CN" : (E.metodo === "horton" ? "Horton" : "nenhuma"), E.metodo === "scs" ? "CN " + e(E.cn, 0) + ", λ " + e(E.lambda == null ? 0.2 : E.lambda, 2) : (E.metodo === "horton" ? "f0 " + e(E.f0, 1) + " · fc " + e(E.fc, 1) + " mm/h · k " + e(E.k, 2) + " 1/h" : "—"), f(E.fonte, "fonte — informar")];
}), [1]);
B += "<h2>4. Resultados</h2>" + i(["Grandeza", "Valor"], [
["Volume de chuva", e(r.chuva, 0) + " m³ (" + e(q.chuvaMm, 1) + " mm sobre " + e(q.areaM2, 0) + " m²)"], ["Infiltrado", e(r.infiltrado, 0) + " m³"], ["Saiu pelas bordas", e(r.saida, 0) + " m³"],
["Captado nos sumidouros", e(r.sumidouros, 0) + " m³"], ["Ainda sobre a superfície no fim", e(r.armazenado, 0) + " m³"], ["Vazão de pico na saída", e(q.picoQ, 3) + " m³/s aos " + e((q.tPicoS || 0) / 60, 1) + " min"],
["Lâmina máxima", e(q.hMax, 2) + " m"], ["Velocidade máxima (onde h > 1 cm)", e(q.vMax, 2) + " m/s"], ["Risco h·v máximo", e(q.hvMax, 2) + " m²/s"], ["Passos de tempo", String(q.passos)]], null);
if (l.drenagem) {
var D = l.drenagem;
B += "<h3>Ligação com a drenagem (INF-6)</h3><p>As bocas de lobo da drenagem pluvial foram ligadas à simulação como sumidouros dinâmicos (<code>js/infdrenacopla.js</code>): a cada passo, cada boca capta o MENOR entre (a) a capacidade hidráulica da boca na lâmina que chega à célula (vertedor/orifício de ponto baixo, HEC-22 eq. 7.14–7.17 e IPR-724 6.07/6.08, com o fator da Tabela 46 do IPR-724; boca em declive pela eficiência de declive, HEC-22 cap. 7) e (b) a parte que cabe na galeria: a carga de cada trecho é a soma das demandas das bocas a montante dele e não passa da vazão máxima em escoamento livre do trecho. O que a rede não leva <b>fica na rua</b> (a lâmina sobe e escoa pela via); o número de \"excedente estimado\" é só um indicador (por passo, o menor entre a demanda da boca e a água na célula dela, menos o captado) e não fecha como volume, porque a água empocada é contada de novo a cada passo. A carga da galeria usa as demandas do passo anterior; a galeria é tratada por capacidade, sem remanso, sem laminação nos PVs e sem pressurização.</p>" +
i(["Captado pela rede", "Excedente estimado que fica na rua (indicador, não é volume)", "Trechos sobrecarregados"], [[e(D.capturado, 1) + " m³", e(D.devolvidoARua, 1) + " m³", (b(D.trechosSobrecarregados).length ? d(b(D.trechosSobrecarregados).join(", ")) : "nenhum")]]) +
i(["Boca", "PV de ligação", "Lâmina máx. (m)", "Captação máx. (L/s)", "Captado (m³)", "Excedente estimado (indicador, m³)"], b(D.bocas).map(function (E) { return [d(E.id), d(E.no == null ? "—" : E.no), e(E.hMax, 3), e(E.qMax * 1000, 1), e(E.volCapt, 1), e(E.volRej, 1)]; }), [2, 3, 4, 5]) +
i(["Trecho", "Capacidade (L/s)", "Carga máx. (L/s)", "Sobrecarregado"], b(D.trechos).map(function (E) { return [d(E.id), e(E.cap * 1000, 1), e(E.cargaMax * 1000, 1), E.sobrecarregado ? "sim" : "não"]; }), [1, 2]);
b(D.avisos).forEach(function (E) { t.push("Ligação com a drenagem: " + E); });
}
B += "<div class='cx " + (u[0].ok ? "ok" : "") + "'>Conferência do balanço de massa: erro de " + e(u[0].valor, 4) + " % (limite 0,5 %) — " + (u[0].ok ? "fecha." : "NÃO FECHA.") + "</div>";
B += "<h2>5. Premissas</h2><ul><li>A chuva é uniforme no espaço e na superfície toda.</li><li>A superfície é amostrada no centro de cada célula; o que é menor que a célula não existe para a água.</li><li>A perda por SCS-CN é calculada sobre a chuva acumulada e não devolve água depois que a chuva para; a de Horton conta o tempo desde o início da chuva.</li><li>O n de Manning vale para escoamento em lâmina rasa; o valor de cada material é do projetista.</li><li>A velocidade e o h·v máximos incluem picos transitórios da frente de molhamento nas células com correção Fr&gt;1 (a velocidade de exibição sai da normal de Manning com a declividade da superfície, que na frente é maior que a do regime); o mapa de perigo fica, portanto, a favor da segurança.</li></ul>";
B += "<h2>6. Verificação do motor</h2><p>O motor passa em provas analíticas automatizadas (<code>node tools/test-infagua.js</code>): balanço de massa < 0,5 %; lâmina de canal largo em regime uniforme × profundidade normal de Manning (2 %); rampa com chuva constante × vazão de equilíbrio i·A (2 %) e tempo de equilíbrio da onda cinemática; reservatório fechado enchendo até o volume de chuva; pico × método racional (mesma ordem de grandeza, sem forçar igualdade). Cada prova tem um controle negativo que a reprova quando se injeta um defeito.</p>" +
"<p><b>Paridade com 2D publicado</b> (<code>node tools/test-infagua-referencia.js</code>): os Testes 1 (lago desconectado) e 2 (enchimento de depressões, 2000 × 2000 m, 20 m, 48 h) do Environment Agency do Reino Unido — Néelz, S. e Pender, G. (2013), <i>Benchmarking the latest generation of 2D hydraulic modelling packages</i>, relatório SC120002, seções 4.2 e 4.3 (p. 18–33) e Apêndice A.1 e A.2 (p. 129–133), com o DEM oficial do conjunto de dados do relatório. O motor confere com o que o relatório publica em texto (nível de pico e final, soleiras, depressões que enchem e que ficam secas, picos transitórios, conservação de volume). O relatório traz os resultados dos pacotes só em gráficos (Figuras 4.3 e 4.5), que não foram lidos a olho, e <b>não inclui o HEC-RAS</b>: a paridade é com os pacotes publicados nele (TUFLOW, InfoWorks ICM, ISIS 2D, MIKE FLOOD, SOBEK, LISFLOOD-FP e outros), não com o HEC-RAS.</p>" +
"<p><b>O que cada prova mostra.</b> O balanço de massa prova a conservação numérica (a água não some nem aparece); ele não prova que o escoamento está certo. A prova física é o infiltrado contra o SCS-CN calculado à parte, os casos analíticos acima e a paridade publicada.</p>";
B += "<h2>7. Pendências</h2>" + (t.length ? "<ul>" + t.map(function (E) { return "<li class='ph'>" + d(E) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
B += "<h2>8. O que este memorial não abrange</h2><ul>" + g.map(function (E) { return "<li>" + d(E) + "</li>"; }).join("") + "</ul>";
B += "<h2>9. Responsável técnico</h2>" + i(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(p.nome, "responsável técnico"), f(p.titulo, "título"), f((p.conselho || "") + " " + (p.crea || ""), "registro"), f(p.empresa, "empresa")]]);
B += "</body></html>";
return { ok: true, html: B, titulo: "Memorial da simulação de chuva", pendencias: t, naoAbrangidos: g.slice(), conferencias: u };
}
var k = { gerar: j, NAO_ABRANGIDOS: g };
a.InfAguaMemorial = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
