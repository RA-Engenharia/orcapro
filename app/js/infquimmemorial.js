/*RA:72f12d4af41f42be1fe2ae345b887c55:2d93e3ae0dee8e41a3fd7a33dd9ec5a7*/
(function (a) {
"use strict";
function b(n) { return Array.isArray(n) ? n : []; }
function c(n) { return typeof n === "number" && isFinite(n); }
function d(n) { return String(n == null ? "" : n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(n, o) { return c(Number(n)) && n !== null && n !== "" ? (Math.round(Number(n) * Math.pow(10, o)) / Math.pow(10, o)).toFixed(o).replace(".", ",") : "[valor indefinido]"; }
function f(n, o) { var p = n == null ? "" : String(n).trim(); return p ? d(p) : '<span class="ph">[' + d(o) + "]</span>"; }
var g = [
"SWMM 5, Reference Manual Volume III - Water Quality. Rossman, L.A.; Huber, W.C. EPA/600/R-16/093, jul/2016: acúmulo eq. 3-1a/b/c (p. 49-50) e inversa 3-2 (p. 52); passos do acúmulo em tempo seco (p. 54); lavagem exponencial eq. 4-2 a 4-7 (p. 63-64); passos da lavagem (p. 71-72); exemplo de Burdoin, KW = 4,6 pol⁻¹ (p. 64); Figura 4-2 e texto (p. 67).",
"Williams, J.R. (1975). Sediment-yield prediction with Universal Equation using runoff energy factor. In: <i>Present and Prospective Technology for Predicting Sediment Yields and Sources</i>, ARS-S-40, USDA, p. 244-252 (11,8 com Q em m³, qp em m³/s, sedimento em t e K americano: ver nota). A edição citada NÃO foi lida pelo programa; o coeficiente 11,8 e o expoente 0,56 são os da forma métrica usual (Q em m³, qp em m³/s, sedimento em t) e confere com o 95 da forma em acre-pé/cfs/ton curta dentro de 0,2 % (conferência feita em tools/test-infquim.js).",
"Winchell, M.F.; Jackson, S.H.; Wadley, A.M.; Srinivasan, R. (2008). Extension and validation of a geographic information system-based method for calculating the Revised Universal Soil Loss Equation length-slope factor for erosion risk assessments in large watersheds. <i>Journal of Soil and Water Conservation</i> 63(3):105-111: equação 3 (L de Desmet e Govers, p. 106) e equação 4 (S de McCool, p. 107).",
"Desmet, P.J.J.; Govers, G. (1996). A GIS procedure for automatically calculating the USLE LS factor on topographically complex landscape units. <i>Journal of Soil and Water Conservation</i> 51(5):427-433 (método; as equações vêm da reprodução de Winchell et al., 2008).",
"Moore, I.D.; Burch, G.J. (1986), como reproduzido na tabela 6 de <i>Hydrology and Earth System Sciences</i> 22, 6059-6086 (2018): LS = (m+1)·(As/22,13)^m·(sen θ/0,0896)^n, m = 0,4-0,6 e n = 1,0-1,3 (o programa usa 0,4 e 1,3 salvo informado).",
"Renard, K.G. et al. (1997), RUSLE (Agriculture Handbook 703), como reproduzido na tabela 6 do mesmo artigo do HESS: m = β/(1+β), β = (sen θ/0,0896)/(3·sen^0,8 θ + 0,56).",
"Quinn, P.; Beven, K.; Chevallier, P.; Planchon, O. (1991). The prediction of hillslope flow paths for distributed hydrological modelling using digital terrain models. <i>Hydrological Processes</i> 5(1):59-79 (escoamento múltiplo, citado por Desmet e Govers 1996 e Winchell et al. 2008, p. 106; a leitura do original não foi feita)."
];
var h = [
"Valores típicos de acúmulo, lavagem, K, C e P: NENHUM é embutido no programa. Todos vêm do projetista, com a fonte; faltando fonte, o memorial a marca como pendência.",
"Sedimento: a MUSLE é um modelo POR EVENTO e por sub-bacia. O sedimento NÃO é transportado célula a célula, não deposita e não é calculado nos nós da rede de drenagem; chega ao exutório distribuído no tempo como a vazão de saída (SDR informado, 1 por padrão).",
"Poluentes: sem decaimento, reação, sedimentação, interação com o sedimento, infiltração de soluto (a massa fica na superfície quando a lâmina seca) e sem mistura além da numérica do esquema contra-vento (a primeira ordem é difusiva).",
"Água de entrada (contornos de entrada) e chuva entram LIMPAS (concentração zero).",
"Rede de drenagem: com 'Ligar à drenagem' a boca de lobo capta massa pela concentração da lâmina; a massa NÃO é roteada pela galeria (não há qualidade nos PVs nem no exutório da rede), só a carga captada em cada boca. Sem a ligação, só há exutório.",
"Calibração e validação com amostras de campo: o resultado é um cenário de projeto, não uma previsão calibrada. Os parâmetros do SWMM variam muito de evento para evento (Avellaneda et al., 2009, citado no manual, p. 75: CV de KW = 1,8).",
"Primeira chuva: calculada como a parcela da carga exportada pelos primeiros 30 % do VOLUME que saiu; é um indicador, não critério de norma."
];
function i() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #7a5a1b;padding-bottom:3px;color:#5b4210}h3{font-size:13px;margin:14px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#f4efe3}td.n,th.n{text-align:right;white-space:nowrap}.ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}" +
".cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d9c79a;background:#faf5e8}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}code{background:#f1f5f9;padding:0 3px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
}
function j(n, o, p) {
var q = "<table><thead><tr>"; n.forEach(function (r, s) { q += "<th" + (p && p.indexOf(s) >= 0 ? ' class="n"' : "") + ">" + d(r) + "</th>"; }); q += "</tr></thead><tbody>";
o.forEach(function (r) { q += "<tr>"; r.forEach(function (s, t) { q += "<td" + (p && p.indexOf(t) >= 0 ? ' class="n"' : "") + ">" + s + "</td>"; }); q += "</tr>"; });
return q + "</tbody></table>";
}
var k = { pot: "potência", exp: "exponencial", sat: "saturação" };
function l(n, o) {
o = o || {}; n = n || {};
var p = o.obra || {}, q = o.documento || {}, r = o.responsavel || {}, s = n.quim, t = [], u = [], v = b(n.poluentes), w = b(n.classes);
if (!s || !s.ok) return { ok: false, motivo: "Sem resultado de qualidade da água para documentar." };
s.totais.forEach(function (F) {
var G = c(F.erroAcumulo) ? F.erroAcumulo : 1, H = c(F.erroTransporte) ? F.erroTransporte : 1;
u.push({ nome: F.id + ": acumulado inicial + acumulado no evento = restante + lavado", ok: G < 1e-6, valor: G * 100 });
u.push({ nome: F.id + ": lavado = exportado + captado nas bocas + ainda na água", ok: H < 1e-6, valor: H * 100 });
if (G >= 1e-6 || H >= 1e-6) t.push("O balanço de massa de " + F.id + " não fecha (" + e(Math.max(G, H) * 100, 6) + " %): não use o resultado antes de achar a causa.");
});
w.forEach(function (F) {
v.forEach(function (G) { var H = F.poluentes ? F.poluentes[G.id] : null; if (H && !String(H.fonte || "").trim()) t.push("Fonte dos parâmetros de acúmulo e lavagem de " + G.id + " no uso '" + F.nome + "' não informada."); });
if (n.musle && n.musle.ativo && (!F.musle || !String(F.musle.fonte || "").trim())) t.push("Fonte de K, C e P do uso '" + F.nome + "' não informada.");
});
if (n.musle && n.musle.ativo) {
if (n.musle.unidadeK !== "us" && n.musle.unidadeK !== "si") t.push("Unidade do K da MUSLE não informada (americano ou SI): a constante 11,8 exige o K americano, t·acre·h/(100 acre·pé·tonf·pol).");
if (n.musle.SDR != null && Number(n.musle.SDR) !== 1) t.push("SDR diferente de 1: a MUSLE já estima o sedimento ENTREGUE na saída da bacia; aplicar o SDR conta a perda duas vezes.");
t.push("Referências bibliográficas de Williams (1975) e Quinn et al. (1991): título, volume e páginas citados de memória, NÃO conferidos em registro (DOI/biblioteca); conferir antes de entregar.");
t.push("Paridade da MUSLE com exemplo resolvido PUBLICADO não foi feita (nenhum achado com fonte confiável); só aritmética, coerência de unidade 95 × 11,8 e conferência do LS num plano.");
}
if (n.lsMetodo === "desmet-govers") t.push("A expressão de m = β/(1+β) (RUSLE) foi conferida na tabela 6 do HESS 22 (2018), não no original de Renard et al. (1997).");
if (s.sedimento && s.sedimento.avisoSemSaida) t.push(s.sedimento.avisoSemSaida);
b(n.avisos).concat(b(s.avisos)).forEach(function (F) { t.push("Aviso do cálculo: " + F); });
var x = n.grade || {}, y = n.chuva || {};
var z = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da química e do sedimento</title><style>" + i() + "</style></head><body>";
z += "<h1>Memorial de cálculo — química e sedimento da água de chuva</h1><div class='nota'>Documento " + f(q.numero, "nº do documento") + " · revisão " + f(q.revisao, "revisão") + " · " + f(q.data, "data") + " · " + f(q.situacao, "situação") + "</div>";
z += j(["Obra", "Local", "Proprietário"], [[f(p.nome, "nome da obra"), f((p.endereco || "") + (p.cidade ? " — " + p.cidade : ""), "endereço"), f(p.proprietario, "proprietário")]]);
z += "<h1 style='font-size:14px;margin-top:10px'>1. Objetivo</h1><p>Estimar, sobre a superfície <b>" + d(n.superficie || "") + "</b>, a carga de poluentes lavada pela chuva de projeto (acúmulo e lavagem por uso do solo), a concentração e a carga que chegam ao exutório e às bocas de lobo, a \"primeira chuva\" e o sedimento erodido pela MUSLE. A água é a da simulação da INF-H1 (sem mudança).</p>";
z += "<h2>2. Método e equações</h2><ul>" +
"<li><b>Acúmulo</b> por uso do solo (kg/ha, t em dias): potência B = mín(Bmax, KB·t<sup>NB</sup>) · exponencial B = Bmax·(1 − e<sup>−KB·t</sup>) · saturação B = Bmax·t/(KB + t) (SWMM Vol. III, eq. 3-1, p. 49-50). Condição inicial: B no tempo de " + e(n.diasSecos, 1) + " dias secos. Célula com escoamento &lt; 0,0254 mm/h (0,001 pol/h) acumula também durante o evento: acha o t da B atual pela inversa (eq. 3-2) e soma o passo (p. 54).</li>" +
"<li><b>Lavagem</b> exponencial: w = C1·q<sup>C2</sup>·B (kg/h, q em mm/h, eq. 4-7, p. 64). No passo, com q constante, usa-se a forma exata B(t) = B(0)·e<sup>−C1·q<sup>C2</sup>·Δt</sup> (eq. 4-3). <b>q é a vazão que SAI da célula dividida pela área dela</b> (como o escoamento da sub-bacia no SWMM, que continua depois da chuva, p. 71); inclui a água de montante que atravessa a célula, então as células de jusante lavam mais. A célula só acumula quando não sai água dela e a chuva excedente também é menor que 0,0254 mm/h.</li>" +
"<li><b>Transporte</b>: a massa lavada entra na água da célula e acompanha a vazão de cada face da grade (esquema contra-vento). Concentração = massa / (lâmina × área da célula). Sai pelas bordas livres (exutório) e pelas bocas de lobo.</li>" +
"<li><b>Primeira chuva</b>: parcela da carga que sai com os primeiros 30 % do volume do exutório (curva M(V) = carga acumulada × volume acumulado, normalizados).</li>" +
(n.musle && n.musle.ativo ? "<li><b>Erosão (MUSLE)</b>: sed = " + e(n.musle.a == null ? 11.8 : n.musle.a, 1) + "·(Q·q<sub>p</sub>)<sup>" + e(n.musle.b == null ? 0.56 : n.musle.b, 2) + "</sup>·K·LS·C·P·SDR, em t por evento (Q em m³, qp em m³/s, sedimento em t, <b>K americano</b> em t·acre·h/(100 acre·pé·tonf·pol)" + (n.musle.unidadeK === "si" ? "; o K foi informado em SI, t·h/(MJ·mm), e dividido por 0,1317 antes da conta" : "") + "); Q = volume de chuva excedente gerado na sub-bacia (m³); q<sub>p</sub> = pico da vazão, média em janelas de " + e((s.serie.t[0] || 60), 0) + " s (m³/s): com uma só sub-bacia (a área inteira) é o pico na SAÍDA; com várias é o pico da vazão GERADA, sem o amortecimento da rota, e tende a SUPERESTIMAR; K·LS·C·P = média ponderada pela área; SDR = " + e(n.musle.SDR == null ? 1 : n.musle.SDR, 2) + (Number(n.musle.SDR) !== 1 && n.musle.SDR != null ? " (⚠ a MUSLE já dá o sedimento entregue; o SDR conta a perda duas vezes)" : "") + ". O total da sub-bacia é repartido nas células proporcionalmente a K·LS·C·P·área (mapa do sedimento da MUSLE repartido: é uma repartição do total, não a erosão bruta de cada célula). A chegada ao exutório é distribuída no tempo como a vazão de saída (a concentração de sedimento sai constante por construção).</li>" +
"<li><b>LS pela superfície</b> (método declarado: <b>" + (n.lsMetodo === "moore-burch" ? "Moore e Burch (1986), m = " + e((n.lsParametros || {}).mMB == null ? 0.4 : n.lsParametros.mMB, 2) + ", n = " + e((n.lsParametros || {}).nMB == null ? 1.3 : n.lsParametros.nMB, 2) : "Desmet e Govers (1996) com S de McCool") + "</b>): declive pela diferença central da grade; área a montante pelo escoamento múltiplo (Quinn et al., 1991); comprimento de rampa LIMITADO a 333 m (1.000 pés), como em Winchell e Jackson (2008), p. 107.</li>" : "<li><b>Erosão (MUSLE)</b>: não calculada neste cenário.</li>") +
"</ul><h3>Fontes (com página)</h3><ul>" + g.map(function (F) { return "<li>" + F + "</li>"; }).join("") + "</ul>";
z += "<h2>3. Dados de entrada</h2>" + j(["Item", "Valor"], [
["Superfície", d(n.superficie || "")], ["Grade", e(x.dx, 2) + " m · " + x.nx + " × " + x.nz + " (" + x.ativas + " células ativas)"], ["Chuva · tempo simulado", e(y.totalMm, 1) + " mm · pico " + e(y.picoMmh, 0) + " mm/h · " + e(n.tFimMin, 0) + " min"],
["Dias secos antes da chuva", e(n.diasSecos, 1)], ["Poluentes", v.map(function (F) { return d(F.id + " (" + F.nome + ")"); }).join(" · ")]], null);
z += "<h3>Acúmulo e lavagem por uso do solo (valores do projetista, com fonte)</h3>";
var A = [];
w.forEach(function (F) { v.forEach(function (G) { var H = F.poluentes ? F.poluentes[G.id] : undefined; if (H === null) { A.push([d(F.nome), d(G.id), "não gera", "—", "—", "declarado pelo projetista"]); return; } if (!H) { A.push([d(F.nome), d(G.id), "—", "—", "—", f("", "parâmetros — informar")]); return; }
A.push([d(F.nome) + (c(F.areaHa) ? " (" + e(F.areaHa, 2) + " ha)" : ""), d(G.id), k[H.tipo] || "—", "Bmax " + e(H.Bmax, 2) + " kg/ha · KB " + e(H.KB, 3) + (H.tipo === "pot" ? " · NB " + e(H.NB, 2) : ""), "C1 " + e(H.C1, 4) + " · C2 " + e(H.C2, 2), f(H.fonte, "fonte — informar")]); }); });
z += j(["Uso do solo", "Poluente", "Acúmulo", "Parâmetros", "Lavagem", "Fonte"], A);
if (n.musle && n.musle.ativo) z += "<h3>MUSLE por uso do solo</h3>" + j(["Uso do solo", "K", "C", "P", "Fonte"], w.map(function (F) { var G = F.musle || {}; return [d(F.nome), e(G.K, 4), e(G.C, 3), e(G.P, 2), f(G.fonte, "fonte — informar")]; }), [1, 2, 3]);
z += "<h2>4. Resultados</h2>";
z += j(["Poluente", "Inicial (kg)", "Acumulado no evento (kg)", "Lavado (kg)", "Exutório (kg)", "Bocas (kg)", "Ainda na água (kg)", "Restante na superfície (kg)", "Primeira chuva (30 % do volume)"], s.totais.map(function (F, G) {
var H = s.primeiraChuva[G] ? s.primeiraChuva[G].ff30 : null; return [d(F.id), e(F.M0, 3), e(F.adicionado, 3), e(F.lavado, 3), e(F.exportado, 3), e(F.sumidouros, 3), e(F.naAgua, 3), e(F.restante, 3), H == null ? "—" : e(H * 100, 0) + " % da carga"];
}), [1, 2, 3, 4, 5, 6, 7]);
var B = []; s.serie.conc.forEach(function (F, G) { var H = 0, I = 0; F.forEach(function (L, M) { if (L > H) { H = L; I = s.serie.t[M]; } }); var J = s.totais[G], K = s.volumeSaida; B.push([d(J.id), e(H, 1) + " mg/L aos " + e(I / 60, 1) + " min", K > 0 ? e(J.exportado / K * 1000, 1) + " mg/L" : "—"]); });
z += j(["Poluente", "Concentração máxima no exutório", "Concentração média do evento (CME)"], B) + "<p class='nota'>Volume que saiu pelo exutório: " + e(s.volumeSaida, 0) + " m³.</p>";
if (b(s.sumidouros).length) z += "<h3>Carga captada nas bocas de lobo</h3>" + j(["Boca", "Volume captado (m³)"].concat(v.map(function (F) { return F.id + " (kg)"; })), s.sumidouros.map(function (F) { return [d(F.id), e(F.vol, 1)].concat(v.map(function (G, H) { return e(F.massa[H], 4); })); }), [1].concat(v.map(function (F, G) { return G + 2; })));
if (s.sedimento) {
var C = s.sedimento;
z += "<h3>Erosão e sedimento (MUSLE)</h3>" + j(["Sub-bacia", "Área (ha)", "Q (m³)", "qp (m³/s)", "K·LS·C·P médio", "Sedimento (t)"], C.subbacias.map(function (F) { return [d(F.nome), e(F.areaHa, 3), e(F.Q, 1), e(F.qp, 4), e(F.KLSCP, 5), e(F.sed, 3)]; }), [1, 2, 3, 4, 5]);
var D = 0, E = 0; C.sedimentograma.tph.forEach(function (F, G) { if (F > D) { D = F; E = C.sedimentograma.t[G]; } });
z += "<p>Total no evento: <b>" + e(C.total, 3) + " t</b> (" + e(C.total / Math.max(1e-12, C.subbacias.reduce(function (F, G) { return F + G.areaHa; }, 0)), 3) + " t/ha). Pico do sedimentograma no exutório: " + e(D, 3) + " t/h aos " + e(E / 60, 1) + " min.</p>";
}
z += u.map(function (F) { return "<div class='cx " + (F.ok ? "ok" : "") + "'>Conferência: " + d(F.nome) + " — erro de " + e(F.valor, 6) + " % — " + (F.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
z += "<h2>5. Premissas</h2><ul><li>Os parâmetros de acúmulo, lavagem, K, C e P são do projetista e valem para o uso do solo inteiro; o programa não traz valor típico.</li><li>O uso do solo de cada célula vem do material da simulação ou do polígono informado; célula sem uso definido recebe o primeiro uso da lista.</li><li>A chuva e as entradas de água não carregam poluente.</li><li>O sedimento e os poluentes da lavagem são grandezas separadas: o SST lavado de superfície impermeável NÃO se soma ao sedimento da MUSLE.</li></ul>";
z += "<h2>6. Verificação do motor</h2><p>Provas automatizadas em <code>node tools/test-infquim.js</code>, cada uma com controle negativo por mutante (o código é trocado pelo defeito e o teste tem de reprovar): acúmulo exponencial de KB = 0,33/dia chega a 90 % em 7 dias (SWMM Vol. III, p. 52); saturação com metade no tempo KB (p. 51); exemplo de Burdoin, 1/2 pol em 1 h lava 90 % com KW = 4,6 pol⁻¹ (p. 64); Figura 4-2 (p. 67): hidrograma triangular de 2 pol em 6 h, KW = 0,45 (pol/h)<sup>-1,5</sup>/h e NW = 1,5 remove cerca de 45 % (o programa dá 44,5 %, qualquer que seja o pico); balanço de massa das duas somas; LS da grade igual à equação 2 por segmento num plano.</p>" +
"<p><b>Paridade que NÃO foi feita:</b> a MUSLE não foi comparada com um exemplo resolvido publicado (não se achou um com fonte confiável e números completos); conferiu-se só a aritmética e a coerência do coeficiente entre as formas 95 e 11,8. A paridade do transporte e da primeira chuva com outro modelo (SWMM rodado) também não foi feita: o manual traz só o exemplo da Figura 4-2 para o trecho de lavagem, que está coberto.</p>";
z += "<h2>7. Pendências</h2>" + (t.length ? "<ul>" + t.map(function (F) { return "<li class='ph'>" + d(F) + "</li>"; }).join("") + "</ul>" : "<p>Nenhuma.</p>");
z += "<h2>8. O que este memorial não abrange</h2><ul>" + h.map(function (F) { return "<li>" + d(F) + "</li>"; }).join("") + "</ul>";
z += "<h2>9. Responsável técnico</h2>" + j(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(r.nome, "responsável técnico"), f(r.titulo, "título"), f((r.conselho || "") + " " + (r.crea || ""), "registro"), f(r.empresa, "empresa")]]);
z += "</body></html>";
return { ok: true, html: z, titulo: "Memorial da química e do sedimento", pendencias: t, naoAbrangidos: h.slice(), conferencias: u };
}
var m = { gerar: l, NAO_ABRANGIDOS: h, FONTES: g };
a.InfQuimMemorial = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
