/*RA:37a7d45d9b48b7875ee99c6761e93ba3:d88d558f3f5e5f0f602c8e05fa027b99*/
(function (a) {
"use strict";
function b(m) { return Array.isArray(m) ? m : []; }
function c(m) { return typeof m === "number" && isFinite(m); }
function d(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(m, n) { return m != null && m !== "" && c(Number(m)) ? (Math.round(Number(m) * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
function f(m, n) { var o = m == null ? "" : String(m).trim(); return o ? d(o) : '<span class="ph">[' + d(n) + "]</span>"; }
function g(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#fbf7f0;padding:0 4px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
}
function i(m, n, o) {
var p = "<table><thead><tr>"; m.forEach(function (q, r) { p += "<th" + (o && o.indexOf(r) >= 0 ? ' class="n"' : "") + ">" + d(q) + "</th>"; }); p += "</tr></thead><tbody>";
n.forEach(function (q) { p += "<tr>"; q.forEach(function (r, s) { p += "<td" + (o && o.indexOf(s) >= 0 ? ' class="n"' : "") + ">" + r + "</td>"; }); p += "</tr>"; });
return p + "</tbody></table>";
}
var j = [
"Edição vigente dos desenhos-tipo: os números de boca, berço e tubo (IPR-736) são os da EDIÇÃO 2018; as Emendas 3 (28/11/2024) e 4 (2025) substituíram os desenhos 6.1 a 7.79 e não estão publicadas no site do DNIT — conferir antes de assinar.",
"Pontes e obras de arte especiais (INF-14): este memorial trata de bueiros tubulares e celulares sob a via.",
"Tempo de recorrência por tipo de via: as fontes lidas (IPR-715, IPR-724) dão o Tr por tipo de OBRA (bueiro 10 a 20 anos), não por tipo de via; o Tr é dado de entrada do projetista, com a fonte.",
"Limite de área do método racional: o IPR-715 não fixa um (p. 125); a escolha entre racional e hidrograma unitário triangular é do projetista e vem declarada no resultado.",
"Carga do solo sobre o tubo (Marston-Spangler/ABTC) e a classe do tubo em função do recobrimento: a NBR 8890 dá a resistência das classes, não a carga; a classe só é indicada quando o projetista informa a carga de projeto.",
"Remanso de jusante, canal a jusante, erosão e dissipador detalhado (HEC-14): o programa só indica a necessidade e o tipo DEB do álbum.",
"Escoamento com sobrelevação (superfície d'água sobre a laje), galeria celular com tampa e assoreamento do bueiro.",
"Dimensionamento estrutural das alas, da testa e da laje (armaduras do álbum) e a estabilidade do aterro sobre o bueiro.",
"Vala escorada, esgotamento de água e talude de vala: a escavação é de paredes verticais com a folga informada, sem escoramento."
];
function k(m, n) {
n = n || {}; m = m || {};
var o = m.bueiro, p = n.obra || {}, q = n.documento || {}, r = n.responsavel || {}, s = g("InfBueiroDados", "./infbueirodados.js"), t = g("InfBueiroHid", "./infbueirohid.js");
if (!o || !o.ok || !o.op) return { ok: false, motivo: "Sem bueiro resolvido para documentar." };
var u = o.op, v = o.hidrologia || {}, w = o.avaliacao || {}, x = o.quantitativos || {}, y = o.recobrimento || {}, z = o._g || null, A = [], B = [], C;
var D = u.forma === "celular" ? e(u.B, 2) + " x " + e(u.H, 2) + " m" : "Ø " + e(u.dn * 100, 0) + " cm";
b(o.pendencias).forEach(function (N) { if (A.indexOf(N) < 0) A.push(N); });
b(o.avisos).forEach(function (N) { if (A.indexOf("Aviso: " + N) < 0) A.push("Aviso: " + N); });
if (w.ok) {
var E = w.q1, F = w.forma === "celular" ? u.B * u.H : Math.PI * u.dn * u.dn / 4;
B.push({ nome: "Continuidade na seção plena: V = q/A (q por barril)", ok: Math.abs(w.saida.V - E / F) < 1e-9, valor: Math.abs(w.saida.V - E / F) });
B.push({ nome: "Controle de saída: H = carga de velocidade + entrada + atrito (soma das parcelas)", ok: Math.abs(w.saida.H - (w.saida.Hv + w.saida.He + w.saida.Hf)) < 1e-9, valor: Math.abs(w.saida.H - (w.saida.Hv + w.saida.He + w.saida.Hf)) });
B.push({ nome: "HW de projeto = maior entre o controle de entrada e o de saída (IPR-724, etapa IV, p. 98)", ok: Math.abs(w.HW - Math.max(w.entrada.HW, w.saida.HW)) < 1e-12, valor: Math.abs(w.HW - Math.max(w.entrada.HW, w.saida.HW)) });
}
if (v.ok && !v.manual && u.bacia && u.hid && v.vazao && v.vazao.i != null && /racional/.test(v.vazao.metodo || "")) {
var G = (v.vazao.n || 1) * v.vazao.C * v.vazao.i * u.bacia.areaKm2 / 3.6;
B.push({ nome: "Recálculo do racional com i, C, A e n do resultado (mesma fórmula do motor: só detecta dado copiado errado)", ok: Math.abs(G - v.Q) < 1e-9 * Math.max(1, v.Q), valor: Math.abs(G - v.Q) });
}
B.forEach(function (N) { if (!N.ok) A.push("Conferência não fecha: " + N.nome); });
C = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial do bueiro</title><style>" + h() + "</style></head><body>";
C += "<h1>Memorial de cálculo — bueiro sob a via</h1><div class='nota'>Documento " + f(q.numero, "nº do documento") + " · revisão " + f(q.revisao, "revisão") + " · " + f(q.data, "data") + " · " + f(q.situacao, "situação") + "</div>";
C += i(["Obra", "Local", "Proprietário"], [[f(p.nome, "nome da obra"), f((p.endereco || "") + (p.cidade ? " — " + p.cidade : ""), "endereço"), f(p.proprietario, "proprietário")]]);
C += "<h2>1. Objetivo e dados do bueiro</h2><p>Dimensionar e verificar o bueiro <b>" + d(o.nome) + "</b> (" + d(u.tipo) + ", " + D + ", " + (z ? z.n : 1) + " linha(s)) na travessia sob a via em (" + e(u.x, 2) + " ; " + e(u.z, 2) + ").</p>";
C += i(["Grandeza", "Valor", "Fonte / observação"], [
["Tipo e seção", d(u.tipo) + " · " + D, "Projetos-tipo do DNIT, IPR-736 (edição 2018; Emendas 3 e 4 não obtidas) · seções: IPR-724, Tabela 2"],
["Comprimento L (m)", e(u.L, 2), "informado"], ["Fundo de montante / jusante (m)", e(u.cotaMont, 3) + " / " + e(u.cotaJus, 3), "informado"], ["Declividade do bueiro (m/m)", e(w.S != null ? w.S : (u.cotaMont - u.cotaJus) / u.L, 4), "calculada"],
["Cota do greide sobre o bueiro (m)", e(u.cotaGreide, 3), u.cotaGreide != null ? "eixo e greide da via" : "<span class='ph'>[pendente]</span>"],
["n de Manning", e(w.nM != null ? w.nM : (u.nM != null ? u.nM : s.N_CONCRETO), 3), "concreto: IPR-724, Tabela 25 (nota), p. 90 — valor do projetista editável"],
["Boca de entrada (Ke)", w.ke ? d(w.ke.rotulo) + " · Ke = " + e(w.ke.ke, 2) : "<span class='ph'>[pendente]</span>", w.ke ? d(w.ke.fonte) : ""]]);
C += "<h2>2. Bacia de contribuição</h2>";
if (u.bacia) {
C += i(["Grandeza", "Valor"], [["Área (km²)", e(u.bacia.areaKm2, 4)], ["Comprimento do talvegue principal L (km)", e(u.bacia.L_km, 3)], ["Desnível H (m)", e(u.bacia.H_m, 2)], ["Declividade média (m/m)", u.bacia.L_km > 0 ? e(u.bacia.H_m / (u.bacia.L_km * 1000), 4) : "—"],
["Exutório (x ; z ; cota)", u.bacia.exutorio ? e(u.bacia.exutorio[0], 1) + " ; " + e(u.bacia.exutorio[1], 1) + " ; " + e(u.bacia.exutorio[2], 2) : "—"]], [1]);
C += "<p class='nota'>Delimitação automática sobre o terreno (js/infbueirobacia.js, reaproveitando InfSuperficie.bacia da INF-6): cada vértice do TIN escoa pela aresta de maior descida (D8) e a bacia é tudo o que escoa até o exutório; o exutório é o vértice mais baixo no raio de busca do clique no eixo. Terreno natural (superfície EXISTENTE). Antes do traçado do escoamento, as depressões e os trechos planos do TIN são resolvidos numa cópia (Priority-Flood com épsilon, Barnes et al. 2014) e cada depressão dentro da bacia é contada e avisada; bacia encostada no limite do levantamento pode estar cortada.</p>";
} else C += "<p class='ph'>[pendente] Bacia não delimitada: clique o eixo da via no talvegue.</p>";
var H = u.chuva, I = H && H.idf;
C += "<h2>3. Chuva de projeto</h2>" + i(["Parâmetro", "Valor", "Fonte"], [
["Equação IDF i = K · Tr<sup>a</sup> / (t + b)<sup>c</sup>", I && c(I.K) ? "K = " + e(I.K, 3) + " · a = " + e(I.a, 4) + " · b = " + e(I.b, 2) + " · c = " + e(I.c, 4) : "<span class='ph'>[pendente: informar a IDF]</span>", f(I && I.fonte, "fonte da IDF")],
["Tempo de retorno Tr (anos)", f(H && H.Tr, "informar o Tr"), "IPR-715, p. 19 [pdf 23]: bueiros, 10 a 20 anos; p. 20 [pdf 24]: dimensionar para 10 anos e verificar o nível a montante para 20 ou 25 anos — o Tr adotado é decisão do projetista"]]);
var J = v.tc;
C += "<h2>4. Tempo de concentração</h2>";
if (J && J.ok) C += "<p>Fórmula adotada: <b>" + d(J.formula) + "</b> — <span class='eq'>" + d(J.eq || "valor informado") + "</span>. Fonte: " + d(J.fonte) + ".</p><p>t<sub>c</sub> = <b>" + e(J.tcMin, 1) + " min</b>.</p>" + (J.aviso ? "<p class='nota'>" + d(J.aviso) + "</p>" : "");
else C += "<p class='ph'>[pendente] " + d(b(v.pendencias)[0] || "tempo de concentração não calculado") + "</p>";
C += "<p class='nota'><b>Erratas do IPR-715 aplicadas (conferidas contra a Tabela 13, p. 83, que dá as velocidades médias das 29 bacias-exemplo):</b> (1) Picking: o texto da p. 84 diz que o resultado sai em horas, mas a tabela só fecha com o resultado em MINUTOS (sem multiplicar por 60); (2) Ven Te Chow: a forma é Tc = 25,2 (L/raiz(I))^0,64, com a raiz de I (perdida na leitura do PDF). Kirpich, Corps, DNOS, Kirpich modificada, George Ribeiro e Giandotti reproduzem a tabela sem correção. Pasini e Ventura não foram implementadas (a raiz também se perdeu no PDF).</p>";
C += "<h2>5. Vazão de projeto</h2>";
if (v.ok && v.manual) C += "<p>Vazão <b>informada pelo projetista</b>: Q = <b>" + e(v.Q, 3) + " m³/s</b> (sem cálculo de bacia neste programa).</p>";
else if (v.ok && v.vazao) {
var K = v.vazao;
C += "<p>Método: <b>" + d(v.escolha || "") + "</b>. " + d(K.metodo) + ". Fonte: " + d(K.fonte) + ".</p>";
if (K.i != null && K.n != null) C += i(["Grandeza", "Valor"], [["i (mm/h)", e(K.i, 2)], ["C", e(K.C, 3)], ["A (km²)", e(K.areaKm2, 4)], ["Fator de distribuição n", e(K.n, 4)], ["Q (m³/s)", "<b>" + e(K.Q, 3) + "</b>"]], [1]);
else { var L = K.detalhe || {}; C += i(["Grandeza", "Valor"], [["Metodologia da chuva de projeto (IPR-715, 6.6)", d(L.metodo || "B")], ["Chuva de projeto total P (mm)", e(K.P, 1)], ["Deflúvio efetivo total (mm)", e(K.Pe, 1)], ["Duração unitária DU (min)", e(K.DU, 1)], ["Perda mínima PM (mm/h)", e(L.PM, 2)], ["TP (min)", e(K.TP, 1)], ["TB (min)", e(K.TB, 1)], ["QP (m³/s por mm)", e(K.QP, 3)], ["Q de pico do hidrograma total (m³/s)", "<b>" + e(K.Q, 3) + "</b>"]], [1]); C += "<p class='nota'>Fonte da chuva e rearranjo: " + d(L.fonte || "") + ". Reprodução das Tabelas 19 (metodologia A, 14,05 m³/s) e 20 (B, 11,07 m³/s) em tools/test-infbueirohid.js.</p>"; }
b(K.avisos).forEach(function (N) { C += "<p class='nota'>" + d(N) + "</p>"; });
} else C += "<p class='ph'>[pendente] Vazão não determinada: " + d(b(v.pendencias).join(" · ") || "informe a bacia ou a vazão") + "</p>";
C += "<h2>6. Dimensionamento hidráulico</h2>";
if (w.ok) {
C += "<h3>6.1 Controle de entrada</h3><p>Equações do FHWA HDS-5 (apêndice A) — o IPR-724 só as traz como nomogramas (p. 99-100), que têm precisão de ±10 % sobre elas (HDS-5, p. A.7): <span class='eq'>HW/D = H<sub>c</sub>/D + K·(K<sub>u</sub>Q/(A D<sup>0,5</sup>))<sup>M</sup> − 0,5 S</span> (não afogada, eq. A.1, formas 1 e 2) e <span class='eq'>HW/D = c·(K<sub>u</sub>Q/(A D<sup>0,5</sup>))² + Y − 0,5 S</span> (afogada, eq. A.3), K<sub>u</sub> = 1,811 (SI). Constantes: " + d(w.entrada.constantes ? w.entrada.constantes.rot : "") + ". Transição entre Q/(A D<sup>0,5</sup>) = 1,93 e 2,21: interpolação linear entre as duas curvas (HDS-5 traça-a à mão).</p>" +
i(["Grandeza", "Valor"], [["Q por barril (m³/s)", e(w.q1, 3)], ["Q/(A·D<sup>0,5</sup>)", e(w.entrada.qad, 3)], ["Regime", d(w.entrada.regime)], ["HW/D", e(w.entrada.HWD, 3)], ["HW de entrada (m)", e(w.entrada.HW, 3)]], [1]);
C += "<h3>6.2 Controle de saída</h3><p><span class='eq'>H = (1 + K<sub>e</sub> + 2 g n² L / R<sup>1,33</sup>) · V²/2g</span> (eq. 2.03) e <span class='eq'>HW = H + h<sub>o</sub> − L·S</span> (eq. 2.04), h<sub>o</sub> = TW ou (d<sub>c</sub> + D)/2 (o maior). Fonte: IPR-724, p. 92-95 [pdf 96-99], “Circular nº 5 do Bureau of Public Roads”.</p>" +
i(["Grandeza", "Valor"], [["V na seção plena (m/s)", e(w.saida.V, 3)], ["Carga de velocidade V²/2g (m)", e(w.saida.Hv, 3)], ["Perda de entrada K<sub>e</sub>·V²/2g (m)", e(w.saida.He, 3)], ["Perda por atrito (m)", e(w.saida.Hf, 3)], ["H (m)", e(w.saida.H, 3)], ["d<sub>c</sub> (m)", e(w.saida.dc, 3)], ["h<sub>o</sub> (m)", e(w.saida.ho, 3)], ["HW de saída (m)", e(w.saida.HW, 3)]], [1]);
C += "<h3>6.3 Resultado</h3><p>Controle de <b>" + d(w.controle) + "</b>: HW = <b>" + e(w.HW, 3) + " m</b> (HW/D = " + e(w.HWD, 2) + "); nível d'água a montante na cota " + e(w.cotaAgua, 3) + " m.</p>";
C += "<div class='cx " + (w.aprovado ? "ok" : "") + "'>" + w.verificacoes.map(function (N) { return (N.ok === true ? "ok — " : (N.ok === false ? "<b>NÃO ATENDE</b> — " : "<span class='ph'>[pendente]</span> ")) + d(N.texto) + " <span class='nota'>(" + d(N.fonte) + ")</span>"; }).join("<br>") + "</div>";
C += "<p>Velocidade de saída: <b>" + e(w.V, 2) + " m/s</b> (IPR-724, etapa VI, p. 98 [pdf 102]). " + (w.dissipador ? "<b>Acima de " + s.V_MAX_CONCRETO + " m/s: dissipador de energia necessário.</b> " + (w.deb ? "Projeto-tipo indicado no álbum: " + d(w.deb) + " (IPR-736)." : "") : "Abaixo do limite de erosão do concreto de " + s.V_MAX_CONCRETO + " m/s (IPR-724, Tabela 25, p. 90); sem dissipador pelo critério de velocidade.") + "</p>";
} else C += "<p class='ph'>[pendente] Verificação hidráulica não executada: " + d(b(w.pendencias).join(" · ") || w.motivo || "faltam dados") + "</p>";
C += "<h2>7. Recobrimento e classe do tubo</h2>";
if (y.ok) C += i(["Grandeza", "Valor"], [["Topo externo mais alto do tubo (m)", e(y.topoExterno, 3)], ["Recobrimento sob o greide (m)", e(y.recobrimento, 2)], ["Altura de aterro MÁXIMA sobre o tubo (m): greide − topo externo mais baixo", e(y.aterroMax, 2)], ["Recobrimento mínimo informado (m)", e(y.minimo, 2)], ["Atende", y.ok2 == null ? "<span class='ph'>[pendente]</span>" : (y.ok2 ? "sim" : "<b>NÃO</b>")],
["Classe CA do desenho 6.2 (2018) pelo aterro máximo — NÃO CONFERIDO: faixas da edição 2018, superadas pela Emenda 3 (não obtida)", y.classeCA && y.classeCA.classe ? d(y.classeCA.classe) + " (referência, confirmar no IPR-736 vigente)" : d(y.classeCA ? y.classeCA.motivo : "—")]], [1]);
else C += "<p class='ph'>[pendente] " + d(y.motivo || "recobrimento não calculado") + "</p>";
if (o.classeNBR8890) { var M = o.classeNBR8890; C += "<p>Classe pela NBR 8890:2020 (Tabela A.5, só os valores de resistência; exemplar não licenciado à RA, valores NÃO conferidos contra a norma original): " + (M.classe ? "<b>" + d(M.classe) + "</b> (força de fissura " + e(M.forcaFissura, 0) + " kN/m)" : "<span class='ph'>[pendente] " + d(M.motivo || "") + "</span>") + "</p>"; }
C += "<h2>8. Quantitativos</h2>" + i(["Item", "Quantidade", "Fonte"], [
["Tubo / galeria (m)", e(x.tubo_m, 2), "L x nº de linhas"], ["Concreto das 2 bocas (m³)", e(x.concretoBocas, 3), d(x.fonteBocas || "")], ["Fôrma das 2 bocas (m²)", e(x.formaBocas, 2), d(x.fonteBocas || "")], ["Concreto do berço (m³)", e(x.berco, 3), d(x.fonteBerco || "")],
["Escavação da vala (m³)", e(x.escavacao, 2), "por estações de 1 m com o terreno; vala " + e(x.larguraVala, 2) + " m"], ["Reaterro (m³)", e(x.reaterro, 2), "escavação − volume do tubo externo − berço"]], [1]);
C += "<p class='nota'>Códigos SINAPI nunca são escolhidos automaticamente: cada linha vai ao orçamento como PENDENTE, com os candidatos da base carregada.</p>";
C += "<h2>9. Conferências</h2>" + (B.length ? B.map(function (N) { return "<div class='cx " + (N.ok ? "ok" : "") + "'>" + d(N.nome) + ": " + N.valor.toExponential(2) + " — " + (N.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("") : "<p>Sem conferências (faltam dados de cálculo).</p>");
C += "<div class='cx ok'>Paridade com exemplos resolvidos das fontes (tools/test-infbueirohid.js): método racional do IPR-715, p. 126-127 (12,31 m³/s e 107,9 m³/s) e controle de entrada contra o exemplo DG 1.3 do HDS-5 (tubo de 54&quot;, 5,663 m³/s, boca com ponta ranhurada: 7,92 ft calculado x 7,9 ft no HY-8 e 8,0 ft no nomograma).</div>";
C += "<h2>10. Pendências</h2>" + (A.length ? "<ul>" + A.map(function (N) { return "<li class='ph'>" + d(N) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
C += "<h2>11. Fontes</h2><ul>" + Object.keys(s.FONTES).map(function (N) { var O = s.FONTES[N]; return "<li>" + d(O.doc) + (O.obs ? " — " + d(O.obs) : "") + "</li>"; }).join("") + "</ul>";
C += "<h2>12. O que este memorial não abrange</h2><ul>" + j.map(function (N) { return "<li>" + d(N) + "</li>"; }).join("") + "</ul>";
C += "<h2>13. Responsável técnico</h2>" + i(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(r.nome, "nome"), f(r.titulo, "título"), f((r.conselho || "") + " " + (r.crea || ""), "registro"), f(r.empresa, "empresa")]]);
C += "</body></html>";
return { ok: true, html: C, titulo: "Memorial do bueiro", pendencias: A, naoAbrangidos: j.slice(), conferencias: B };
}
var l = { VERSAO: 1, gerar: k, NAO_ABRANGIDOS: j };
a.InfBueiroMemorial = l; if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
