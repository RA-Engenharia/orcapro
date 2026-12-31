/*RA:13e2371816b3abde46dd1cc75ddfd715:2682be493e98add750fb0d35c4f819e2*/
(function (a) {
"use strict";
function b(r) { return Array.isArray(r) ? r : []; }
function c(r) { return typeof r === "number" && isFinite(r); }
function d(r) { return String(r == null ? "" : r).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(r, s) { return r != null && r !== "" && c(Number(r)) ? (Math.round(Number(r) * Math.pow(10, s)) / Math.pow(10, s)).toFixed(s).replace(".", ",") : "[valor indefinido]"; }
function f(r, s) { var t = r == null ? "" : String(r).trim(); return t ? d(t) : '<span class="ph">[' + d(s) + "]</span>"; }
function g(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #1f4e79;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #b9cde3;padding:3px 6px;text-align:left;vertical-align:top}th{background:#e8f0f9}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Consolas,monospace;background:#f1f5f9;padding:2px 6px;display:inline-block;margin:2px 0}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b9cde3;background:#f4f8fc}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}";
}
function i(r, s, t) {
var u = "<table><thead><tr>"; r.forEach(function (v, w) { u += "<th" + (t && t.indexOf(w) >= 0 ? ' class="n"' : "") + ">" + d(v) + "</th>"; }); u += "</tr></thead><tbody>";
s.forEach(function (v) { u += "<tr>"; v.forEach(function (w, x) { u += "<td" + (t && t.indexOf(x) >= 0 ? ' class="n"' : "") + ">" + w + "</td>"; }); u += "</tr>"; });
return u + "</tbody></table>";
}
var j = "Embrapa 2015 (Lima et al.)", k = "Embrapa 2013, cap. 4 (Rezende e Bergamin)";
var l = "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1038462/1/manual-piscicultura-familiar-viveiros-escavados-2015.pdf", m = "https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1083511/1/cap.4.pdf";
var n = [
["Declividade do fundo 0,5 % a 2 %", "\"D = Declividade (de 0,5% a 2%)\" (legenda da Figura 3)", j, "17", l],
["Declividade do fundo 0,5 % a 3 %", "\"leve inclinação (0,5 a 3%) entre o lado onde ocorre o abastecimento e o lado onde se encontra o sistema de escoamento da água\"", k, "123", m],
["Talude interno 3:1 e externo 2:1 (H:V)", "\"O talude deve apresentar proporção de 3:1 na borda interna do viveiro. [...] Na borda externa, a proporção é de 2:1\"", j, "17", l],
["Crista de 2 m a 3 m sem veículos; 5 m com veículos", "\"A largura da crista deverá ser de 2 m a 3 m quando não for prevista a passagem de veículos, ou de 5 m para a circulação de veículos\"", j, "17", l],
["Crista maior que 3,0 m com trânsito de veículos", "\"a crista deverá ter largura superior a 3,0 m\"", k, "123", m],
["Profundidade mínima 0,8 a 1,4 m e máxima 1,3 a 1,8 m; média 1,20 m (rasa) e 1,5 a 1,7 m (funda)", "\"Profundidade mínima (de 0,8 m a 1,4 m) ... Profundidade máxima (de 1,3 m a 1,8 m)\"; \"profundidade média deve ser de aproximadamente 1,20 m na parte mais rasa, e entre 1,5 m e 1,7 m na parte mais profunda\"", j, "17", l],
["Profundidade 1,0 a 1,3 m (rasa) e 1,5 a 1,7 m (funda)", "\"A profundidade deve variar entre 1,0 e 1,3 m na parte mais rasa e 1,5 e 1,7 m na mais profunda\"", k, "118", m],
["Tabela 3: crista, borda livre e taludes por faixa de profundidade e solo", "Tabela 3 (adaptada de Proença e Bittencourt, 1994): profundidade 1,0 a 1,5 | 1,5 a 1,7 | 1,7 a 2,0 | 2,0 a 2,5 m; crista 1,8 a 2,0 | 2,0 a 2,5 | 2,5 a 3,0 | 3,0 a 5,0 m; borda livre 0,3 a 0,4 | 0,4 a 0,5 | 0,5 a 0,6 | 0,5 a 0,6 m; areno-argiloso 3:1 a 2,5:1 (int.) e 2:1 a 1,5:1 (ext.); silto-argiloso 2,5:1 a 2:1 e 1,5:1 a 1:1; argiloso 2:1 a 1:1 e 1:1", k, "124", m],
["Monge na parte mais funda, com altura da crista; base da tubulação 10 cm abaixo do fundo", "\"O monge deve ser construído com altura equivalente à crista do talude\"; \"a base da tubulação [posicionada] cerca de 10 cm abaixo do nível do fundo\"", k, "129", m],
["Vertedouro: só qualitativo, sem dimensionamento", "\"deve ser prevista a construção de um vertedouro capaz de permitir o escoamento do excedente de águas das chuvas sem comprometer a estrutura do dique\"", k, "129", m],
["Cachimbo até 2.000 m²", "\"Cachimbos são recomendados para estruturas de até 2.000 m²\"", k, "132", m],
["Definição de borda livre (sem valor)", "\"A borda livre é a distância entre o nível da água e a altura da crista do viveiro\"", j, "22", l]
];
var o = [
"Estabilidade dos taludes, percolacao e piping pelo dique, recalque e capacidade de suporte: exigem geotecnia (sondagem, ensaios); os taludes e a crista sao os criterios informados.",
"Borda livre por altura de onda e remanso de vento, e o dimensionamento do vertedor de emergencia para barragens: o programa usa a borda livre informada. Tanque que se enquadre como barragem pode exigir outorga e seguranca de barragem (norma estadual/federal): nao verificado.",
"Outorga de uso da agua, licenciamento ambiental e enquadramento da atividade de aquicultura: fora do escopo do calculo.",
"Qualidade da agua, oxigenio dissolvido, renovacao e densidade de estocagem dos peixes: zootecnia, nao geometria.",
"Evaporacao e permeabilidade do local: nao ha valor padrao no programa; so entram se o projetista informar (com fonte).",
"Rede de abastecimento, monge/cachimbo e tubulacao de drenagem do fundo: o programa posiciona o ponto mais fundo (dreno) e dimensiona so o extravasor; o desenho do monge e do abastecimento e do projetista.",
"Cantos da cuba, do talude externo e da crista em QUINA (interseccao de planos), nao em arco: a obra arredonda os cantos; o volume e a area de um canto arredondado diferem ligeiramente dos calculados (o calculo nao tem o raio de arredondamento).",
"Contorno concavo: o motor so aceita contorno convexo (retangulo ou poligono convexo).",
"Volume de empolamento e compactacao: o programa usa o Fh informado (escavacao - Fh x aterro, como a INF-2); sem Fh, usa 1 e declara a pendencia.",
"Bota-fora: o saldo sai em VOLUME NATURAL (medido no corte), sem empolamento de transporte; o volume a transportar em caminhao e maior e o programa nao o calcula.",
"Camada vegetal: quando a espessura e informada, a parte dela que esta dentro do corte e DESCONTADA da escavacao e entra uma unica vez, no item de decapagem (area de intervencao x espessura); o saldo de terra usa a escavacao sem a camada vegetal, que fica fora da compensacao (estoque proprio para a protecao dos taludes)."
];
function p(r, s) {
s = s || {}; r = r || {};
var t = s.obra || {}, u = s.documento || {}, v = s.responsavel || {}, w = r.res, x = r.par || {}, y = [], z = [], A = g("InfTanque", "./inftanque.js");
if (!w || !w.ok) return { ok: false, motivo: "Sem resultado de calculo do tanque para documentar." };
var B = w.g, C = w.agua, D = w.volumes, E = A && A.CRITERIOS_EMBRAPA;
var F = w.curva, G = 0, H; for (H = 1; H < F.length; H++) G += (F[H].A + F[H - 1].A) / 2 * (F[H].h - F[H - 1].h);
var I = F[F.length - 1].V, J = Math.abs(G - I) / Math.max(1, I);
z.push({ nome: "Curva cota x volume x integral da curva cota x area pela regra do trapezio (o trapezio so tem erro de 2a ordem: vale ate ~1 %)", ok: J < 0.01, valor: J });
z.push({ nome: "Volume ate a crista da curva = volume ate a crista do calculo exato", ok: Math.abs(I - C.volumeAteCrista) <= 1e-9 * Math.max(1, C.volumeAteCrista), valor: Math.abs(I - C.volumeAteCrista) });
z.push({ nome: "Compensacao: saldo = escavacao (corte - camada vegetal) - Fh x aterro", ok: Math.abs(D.saldo - (D.corte - D.vegetalNoCorte - D.fh * D.aterro)) < 1e-9 * Math.max(1, Math.abs(D.corte)), valor: Math.abs(D.saldo - (D.corte - D.vegetalNoCorte - D.fh * D.aterro)) });
z.forEach(function (W) { if (!W.ok) y.push("Conferencia nao fecha: " + W.nome); });
b(w.pendencias).forEach(function (W) { if (y.indexOf(W) < 0) y.push(W); });
b(w.avisos).forEach(function (W) { y.push("Aviso do calculo: " + W); });
[r.chuva, r.extravasor, r.balanco, r.encher].forEach(function (W) { if (!W) return; b(W.pendencias).forEach(function (X) { if (y.indexOf(X) < 0) y.push(X); }); b(W.avisos).forEach(function (X) { if (X) y.push("Teste de agua: " + X); }); if (W.ok === false && W.motivo && y.indexOf(W.motivo) < 0) y.push(W.motivo); });
var K = String(x.fonteCriterio || "").trim(); if (!K) y.push("Fonte dos criterios (talude, crista, borda livre, declividade do fundo) nao informada.");
(function () { var W = x.origemCriterios || {}; ["fh", "espessuraVegetal", "revTipo"].forEach(function (X) { if (W[X] && W[X].o === "premissa") y.push("Premissa RA (não é norma) a conferir em campo/ensaio: " + W[X].frase + "."); }); })();
var L = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial do tanque escavado</title><style>" + h() + "</style></head><body>";
L += "<h1>Memorial de cálculo — tanque escavado / lago de piscicultura</h1><div class='nota'>" + d(r.nome || "Tanque") + " — documento " + f(u.numero, "número") + ", revisão " + f(u.revisao, "revisão") + ", " + f(u.data, "data") + ", situação " + f(u.situacao || "para análise", "situação") + "</div>";
L += i(["Obra", "Endereço", "Cidade", "Proprietário"], [[f(t.nome, "obra"), f(t.endereco, "endereço"), f(t.cidade, "cidade"), f(t.proprietario, "proprietário")]]);
L += "<h2>1. Objeto</h2><p>Cuba escavada com dique de aterro onde o terreno fica abaixo da crista, no terreno medido da obra, com curva cota × área × volume, tempo de enchimento, simulação de chuva sobre a superfície já escavada (motor INF-H1), dimensionamento do extravasor e balanço hídrico mensal (este só com dado informado).</p>";
L += "<h2>2. Método</h2><ul>" +
"<li><b>Geometria.</b> O contorno desenhado é a base do talude interno (o contorno do fundo), convexo. Fundo plano inclinado: <span class='eq'>zf(p) = cota do dreno + i · (s0 − p·u)</span> (u = direção do fundo para o dreno; s0 = extremo do contorno nessa direção). Talude interno por aresta: <span class='eq'>y_i = zf + d_i / m_i</span> (d_i = distância horizontal para fora da aresta; m_i = H:V). A cuba é <span class='eq'>B = max(zf, y_1…y_n)</span>. A crista fica em <span class='eq'>Zc = NA + borda livre</span>; o dique tem a crista na largura informada e o talude externo <span class='eq'>D' = Zc − max(0, d'_j) / m_e</span>.</li>" +
"<li><b>Superfície de projeto.</b> <span class='eq'>min( B , max( T , D' ) )</span>, com T = terreno: dentro da cuba vale B (corte onde T &gt; B, aterro onde T &lt; B); fora, o dique só existe onde D' &gt; T, e o talude da cuba continua subindo até o terreno quando este passa acima dele.</li>" +
"<li><b>Volumes de corte e aterro.</b> Mesmo princípio da terraplenagem INF-2 (js/infterraplenagem.js): sobre a triangulação do terreno, d = (plano do terreno) − (plano do projeto) é linear em cada pedaço, então ∫ d dA = área × d(centroide) é exato; cada triângulo é recortado por semiplanos em células de um só plano. Sem grade, sem amostragem.</li>" +
"<li><b>Água.</b> No nível h a lâmina é {B ≤ h}; área e volume V(h) = ∫ (h − B) dA saem do mesmo recorte (exato). A curva cota × área × volume é uma amostra dessa função.</li>" +
"<li><b>Compensação.</b> corte − Fh × aterro (a mesma regra da INF-2; Fh é dado informado).</li>" +
"<li><b>Encher.</b> dV/dt = Q − p · A(h) com Q a vazão de abastecimento e p as perdas (evaporação + infiltração) informadas; o tempo é ∫ dV / (Q − p·A), integrado sobre a curva cota × volume com cada faixa dividida em 8 sub-faixas e a MÉDIA DE 1/q em cada uma (o trapézio em q médio subestima o tempo quando a perda se aproxima da vazão). Sem perdas informadas o tempo é o mínimo.</li>" +
"<li><b>Chuva.</b> Simulação de águas rasas (esquema inercial local de Bates et al., 2010, doi:10.1016/j.jhydrol.2010.03.027), motor INF-H1 (js/infagua.js), sobre a grade da superfície já escavada; o espelho d'água não infiltra (CN 100) e começa cheio no NA. O vertedor é aplicado fora do motor, a cada 4 s, sobre o nível médio do tanque, com a vazão do vertedor retangular do HEC-22 (eq. 10.32, p. 209): o motor de águas rasas fica instável com um sumidouro puntual dentro de um tanque fundo, por isso o vertedor não entra como sumidouro dele. A bacia que contribui é a TOTAL: a delimitada por caminho de maior declive (D8) sobre a superfície escavada, fora da crista, mais a área dentro da crista (a chuva cai também sobre o espelho e os taludes internos).</li>" +
"<li><b>Extravasor.</b> Vertedor retangular <span class='eq'>Q = Cw · L · √(2g) · H^1,5</span> (Cw = 0,37 típico, faixa 0,27 a 0,38; HEC-22, 4ª ed., 2024, eq. 10.32, p. 209) e tubo como orifício <span class='eq'>Q = Co · A · √(2 g H)</span> (Co e Cw lidos da tabela do motor da drenagem, js/infdrentabelas.js: Co = 0,6, eq. 10.23, p. 204), via js/infdrendet.js. <b>Tipo de soleira:</b> o Cw 0,37 é o da tabela para vertedor retangular de soleira delgada sem contração; o extravasor de um dique de terra é, na prática, de soleira espessa, e o programa <b>não tem coeficiente de soleira espessa com fonte</b>. Um Cw menor (a tabela vai até 0,27) exige vertedor mais largo para a mesma vazão: informe o Cw adotado no campo próprio para dimensionar com ele. A comparação soleira + carga × crista reprova o extravasor que chega à crista. Pico da bacia pelo método racional ou SCS/TR-55 (js/infdren.js), com IDF, Tr e C/CN informados.</li></ul>";
L += "<h2>3. Critérios de projeto e fonte</h2><p>O programa <b>não assume critério</b>: campo vazio devolve \"pendente: informe o critério e a fonte\". Os valores abaixo são os adotados para este tanque, cada um com a origem (automático da Embrapa, premissa RA ou editado pelo projetista).</p>";
var M = g("InfTanqueAuto", "./inftanqueauto.js"), N = x.origemCriterios || {};
function O(W) { var X = N[W]; return M ? M.origemRotulo(X) : "informado pelo projetista"; }
function P(W) { var X = N[W]; if (!X) return f(K, "fonte do critério"); if (X.o === "auto") return d(X.doc) + (X.nota ? " — " + d(X.nota) : ""); if (X.o === "premissa") return d(X.doc) + " — " + d(X.nota); return "informado pelo projetista (a fonte é dele: " + (K ? d(K) : "<span class='ph'>[fonte do critério]</span>") + ")"; }
var Q = [["Cota do fundo no dreno (m)", e(x.cotaFundo, 2), "cotaFundo"], ["Nível d'água operacional (m)", e(C.NA, 2), "cotaNA"], ["Talude interno (H:V)", e(x.taludeInt, 2), "taludeInt"], ["Talude externo (H:V)", e(x.taludeExt, 2), "taludeExt"],
["Largura da crista (m)", e(x.crista, 2), "crista"], ["Borda livre (m)", e(x.bordaLivre, 2), "bordaLivre"], ["Declividade do fundo (m/m)", e(x.declFundo, 4), "declFundo"]];
if (x.fh != null) Q.push(["Fh (fator de homogeneização)", e(x.fh, 3), "fh"]);
if (x.espessuraVegetal != null) Q.push(["Camada vegetal (m)", e(x.espessuraVegetal, 2), "espessuraVegetal"]);
L += i(["Critério", "Valor", "Origem", "Fonte"], Q.map(function (W) { return [d(W[0]), W[1], d(O(W[2])), P(W[2])]; }), [1]);
L += "<p class='nota'>Origem: <b>automático</b> = valor escolhido pelo programa a partir da fonte citada (valor mais conservador da faixa), quando o projetista clicou em Preencher automaticamente; <b>premissa RA</b> = NÃO é norma, é valor usual a conferir em campo ou ensaio; <b>editado pelo projetista</b> = o valor foi alterado ou digitado por ele, e a fonte é dele.</p>";
if (N.revTipo) L += "<p class='nota'>Revestimento: " + d(x.revestimento ? x.revestimento.tipo : String(N.revTipo.v || "")) + " — " + d(O("revTipo")) + ".</p>";
if (K) L += "<p class='nota'><b>Texto da fonte dos critérios:</b> " + d(K) + "</p>";
if (E) {
L += "<h3>Faixas publicadas que o programa oferece (só preenche se o projetista pedir; a escolha dentro da faixa é dele)</h3><ul>" +
"<li>Declividade do fundo: 0,5 % a 2 % — " + d(E.declFundo2015.doc) + ", cap. 1, p. " + E.declFundo2015.pagina + " (Figura 3); 0,5 a 3 % — " + d(E.declFundo2013.doc) + ", p. " + E.declFundo2013.pagina + ".</li>" +
"<li>Talude 3:1 interno e 2:1 externo (H:V); crista de 2 a 3 m (5 m com veículos) — " + d(E.talude2015.doc) + ", p. " + E.talude2015.pagina + ". Crista maior que 3,0 m com trânsito de veículos — " + d(E.crista2013Veiculo.doc) + ", p. " + E.crista2013Veiculo.pagina + ".</li>" +
"<li>Tabela 3 (" + d(E.tabela3.doc) + ", p. " + E.tabela3.pagina + ", adaptada de Proença e Bittencourt, 1994): largura da crista e borda livre por faixa de profundidade do viveiro e talude por tipo de solo.</li></ul>";
L += i(["Profundidade do viveiro (m)", "Largura da crista (m)", "Borda livre (m)"], E.tabela3.faixas.map(function (W) { return [e(W.prof[0], 1) + " a " + e(W.prof[1], 1), e(W.crista[0], 1) + " a " + e(W.crista[1], 1), e(W.bordaLivre[0], 1) + " a " + e(W.bordaLivre[1], 1)]; }));
var R = E.tabela3.solos; L += i(["Tipo de solo", "Talude interno (H:V)", "Talude externo (H:V)"], Object.keys(R).map(function (W) { return [R[W].rotulo, e(R[W].interno[0], 1) + " a " + e(R[W].interno[1], 1), e(R[W].externo[0], 1) + " a " + e(R[W].externo[1], 1)]; }));
L += "<p class='nota'>Monge na parte mais funda, com altura equivalente à crista e a base da tubulação cerca de 10 cm abaixo do fundo; cachimbo até 2.000 m²; vertedouro para o excedente das chuvas em viveiros ou açudes de grande porte (qualitativo, sem dimensionamento) — " + d(E.monge.doc) + ", p. " + E.monge.pagina + ".</p>";
L += "<p class='nota'><b>Sem número nas fontes lidas:</b> " + E.pendentes.map(d).join("; ") + ".</p>";
L += "<h3>Conferência das fontes (05/12/2026)</h3><p class='nota'>Os dois PDFs oficiais (Infoteca da Embrapa) foram baixados novamente e o texto extraído; a Tabela 3 foi conferida também na imagem da página. Páginas = numeração impressa. Situação de todos os valores abaixo: <b>confirmado</b>. Valor que não se confirmasse voltaria a ser pendente.</p>" +
i(["Valor", "Trecho literal", "Documento", "Página", "Link do PDF", "Situação"], n.map(function (W) { return [d(W[0]), d(W[1]), d(W[2]), d(W[3]), d(W[4]), "confirmado"]; }));
}
L += "<h2>4. Geometria</h2>" + i(["Item", "Valor"], [["Cota do fundo no dreno (m)", e(B.cotaFundo, 3)], ["Cota do ponto mais raso do fundo (m)", e(B.fundoAlto, 3)], ["Direção do fundo para o dreno (graus a partir de +x)", e(B.dirFundo, 1)], ["NA operacional (m)", e(B.NA, 3)], ["Cota da crista (m)", e(B.Zc, 3)], ["Contorno do fundo: vértices", String(B.F.length)], ["Contorno da crista interna: vértices", String(B.C.length)]], [1]);
L += "<h2>5. Movimento de terra</h2>" + i(["Item", "Valor"], [["Corte medido no terreno natural (m³)", e(D.corte, 1)], ["Camada vegetal descontada do corte, já contada na decapagem (m³)", e(D.vegetalNoCorte, 1)], ["Escavação do tanque, sem a camada vegetal (m³)", e(D.escavacao, 1)], ["Aterro do dique (m³, medido no aterro)", e(D.aterro, 1)], ["Fh", e(D.fh, 3)], ["Aterro equivalente em corte, Fh × aterro (m³)", e(D.aterroEquivalenteCorte, 1)], ["Saldo (escavação − Fh × aterro) (m³)", e(D.saldo, 1)], ["Situação", d(D.situacao)], ["Área de intervenção (m²)", e(D.areaIntervencao, 1)]], [1]);
(function () {
var W = a.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (Y) { return null; } })() : null);
if (!W) return;
if (w.especAterro) L += "<h3>Aterro compactado do dique: especificação e controle tecnológico</h3>" + W.paragrafoHtml(w.especAterro, d);
var X = w.alturas ? W.avisoCorte(w.alturas.corteMax, false) : null;
if (X) { L += "<div class='cx'>" + d(X) + "</div>"; if (y.indexOf(X) < 0) y.push(X); }
if (w.especAterro && w.especAterro.aviso && y.indexOf(w.especAterro.aviso) < 0) y.push(w.especAterro.aviso);
})();
L += "<h2>6. Água e curva cota × área × volume</h2>" + i(["Item", "Valor"], [["Espelho d'água no NA (m²)", e(C.espelho, 1)], ["Volume no NA (m³)", e(C.volume, 1)], ["Volume até a crista (m³)", e(C.volumeAteCrista, 1)], ["Profundidade máxima (m)", e(C.profMax, 2)], ["Profundidade no ponto mais raso do fundo (m)", e(C.profMin, 2)], ["Profundidade média V/A (m)", e(C.profMedia, 2)]], [1]);
L += i(["Cota (m)", "Área (m²)", "Volume (m³)"], w.curva.map(function (W) { return [e(W.h, 3), e(W.A, 1), e(W.V, 1)]; }), [0, 1, 2]);
L += "<h2>7. Testes de água</h2><h3>7.1 Encher</h3>";
if (r.encher && r.encher.ok) L += r.encher.enche === false ? "<p class='ph'>" + d(r.encher.aviso) + "</p>" : "<p>Vazão de abastecimento " + e(r.encher.Q, 2) + " L/s" + (r.encher.perdasMmDia != null ? ", perdas " + e(r.encher.perdasMmDia, 2) + " mm/dia" : ", sem perdas informadas") + ": enche em <b>" + e(r.encher.horas, 1) + " h</b> (" + e(r.encher.dias, 2) + " dias) para " + e(r.encher.volume, 0) + " m³." + (r.encher.aviso ? " <span class='ph'>" + d(r.encher.aviso) + "</span>" : "") + "</p>";
else L += "<p class='ph'>" + d(r.encher && r.encher.motivo || "pendente: informe a vazão de abastecimento (L/s)") + "</p>";
L += "<h3>7.2 Chuva sobre a superfície escavada</h3>";
var S = r.chuva;
if (S && S.ok) L += i(["Item", "Valor"], [["Chuva (mm) / pico (mm/h) / duração (min)", e(S.chuvaMm, 1) + " / " + e(S.picoMmh, 1) + " / " + e(S.duracaoMin, 0)], ["Grade (m) / células", e(S.dx, 2) + " / " + S.celulas], ["Bacia TOTAL que contribui (ha) = D8 de fora + área dentro da crista", e(S.bacia.areaHa, 4) + " = " + e(S.bacia.areaForaHa, 4) + " + " + e(S.bacia.areaDentroHa, 4)], ["Volume inicial do tanque, na grade × exato (m³)", e(S.volumeInicialGrade, 1) + " × " + e(S.volumeInicialExato, 1)], ["Chuva direta sobre o espelho (m³)", e(S.chuvaDiretaNoEspelho, 1)], ["Entrada vinda da bacia e dos taludes (m³)", e(S.vindoDaBacia, 1)], ["Extravasado (m³)", e(S.extravasado, 1)], ["Variação do volume do tanque (m³)", e(S.variacao, 1)], ["Nível máximo (m) / cota do extravasor / crista", e(S.nivelMax, 3) + " / " + e(S.cotaExtravasor, 3) + " / " + e(S.cotaCrista, 3)], ["Passa da cota do extravasor", S.passaDoExtravasor ? "SIM" : "não"], ["Passa da crista", S.passaDaCrista ? "SIM — TRANSBORDA" : "não"], ["Pico de vazão no extravasor (m³/s)", e(S.qPicoExtravasor, 3)], ["Erro do balanço de massa", e(S.balanco.erroRel * 100, 4) + " %"]], [1]);
else L += "<p class='ph'>" + d(S && S.motivo || "pendente: informe a chuva (IDF com fonte, Tr, duração) e o n e o CN do terreno") + "</p>";
L += "<h3>7.3 Extravasor</h3>";
var T = r.extravasor;
if (T && T.ok) {
var U = [["Vazão de pico (m³/s)", e(T.Q, 3)], ["Origem", d(T.origemQ)], ["Cota da soleira (m)", e(T.cotaSoleira, 3)]];
if (T.vertedorDimensionado) U.push(["Largura mínima do vertedor para a carga máxima de " + e(T.vertedorDimensionado.cargaMax, 2) + " m (m)", e(T.vertedorDimensionado.L, 2)], ["Cw usado / fonte", e(T.vertedorDimensionado.Cw, 3) + " — " + d(T.vertedorDimensionado.fonteCw)]);
if (T.vertedorInformado) U.push(["Vertedor informado L (m) → carga (m) / nível máximo (m) / folga até a crista (m)", e(T.vertedorInformado.L, 2) + " → " + e(T.vertedorInformado.carga, 3) + " / " + e(T.vertedorInformado.cotaNivelMax, 3) + " / " + e(T.vertedorInformado.folgaAteCrista, 3)]);
if (T.tubo) U.push(["Tubo (orifício) diâmetro (mm) / cota da geratriz inferior (m)", e(T.tubo.diam * 1000, 0) + " / " + e(T.tubo.cota, 2)], ["Fonte do orifício", d(T.tubo.fonte)]);
L += i(["Item", "Valor"], U, [1]);
} else L += "<p class='ph'>" + d(T && T.motivo || "pendente: informe a vazão de pico ou a bacia, com IDF, Tr e C ou CN") + "</p>";
L += "<h3>7.4 Balanço hídrico mensal</h3>";
var V = r.balanco;
if (V && V.ok) L += i(["Mês", "Dias", "Evap. (mm)", "Chuva (mm)", "Perdas (m³)", "Chuva no espelho (m³)", "Falta (m³)", "Vazão necessária (L/s)", "Saldo com o abastecimento (m³)"], V.meses.map(function (W) { return [W.mes, String(W.dias), e(W.evap, 0), W.chuva == null ? "—" : e(W.chuva, 0), e(W.perdasM3, 1), e(W.chuvaM3, 1), e(W.faltaM3, 1), e(W.vazaoNecessariaLps, 3), W.saldoM3 == null ? "—" : e(W.saldoM3, 1)]; }), [1, 2, 3, 4, 5, 6, 7, 8]);
else L += "<p class='ph'>" + d(V && V.motivo || "pendente: informe evaporação e infiltração com a fonte") + "</p>";
L += "<h2>8. Quantitativos</h2>" + i(["Chave", "Descrição", "Un", "Quantidade"], w.quantitativos.map(function (W) { return [d(W.chave), d(W.descricao), d(W.un), e(W.qtd, 2)]; }), [3]);
if (w.revestimento) L += "<p class='nota'>Revestimento: " + d(w.revestimento.tipo) + ", " + d(w.revestimento.abrangencia) + (w.revestimento.espessura != null ? ", espessura " + e(w.revestimento.espessura, 4) + " m (volume " + e(w.revestimento.volume, 1) + " m³)" : "") + ". Código SINAPI: pendente (o programa não escolhe composição).</p>";
L += "<h2>9. Conferências</h2>" + z.map(function (W) { return "<div class='cx " + (W.ok ? "ok" : "") + "'>" + d(W.nome) + ": " + W.valor.toExponential(2) + " — " + (W.ok ? "fecha." : "NÃO FECHA.") + "</div>"; }).join("");
L += "<div class='cx ok'>Provas do motor (<code>node tools/test-inftanque.js</code>): caixa em terreno plano contra o prismatoide (exato para tronco de pirâmide retangular) e contra a fórmula clássica do tronco no caso quadrado; terreno inclinado com dique, fundo inclinado e água contra integrador numérico independente de grade fina; curva cota × volume; tempo de enchimento; critérios sem valor padrão; extravasor contra o HEC-22; chuva com balanço de massa; controles negativos.</div>";
L += "<h2>10. Pendências</h2>" + (y.length ? "<ul>" + y.map(function (W) { return "<li class='ph'>" + d(W) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
L += "<h2>11. Fontes</h2><ul><li>" + d(E ? E.talude2015.doc : "Embrapa 2015") + ". Embrapa Pesca e Aquicultura, Brasília, DF, 2015. https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1038462/1/manual-piscicultura-familiar-viveiros-escavados-2015.pdf (cap. 1, p. 17-22).</li>" +
"<li>Rezende, F.P.; Bergamin, G.T. Implantação de piscicultura em viveiros escavados e tanques-rede, cap. 4 de Piscicultura de água doce — Multiplicando conhecimentos, Embrapa. https://www.infoteca.cnptia.embrapa.br/infoteca/bitstream/doc/1083511/1/cap.4.pdf (p. 118, 123-124, 129).</li>" +
"<li>FHWA. Urban Drainage Design, HEC-22, 4ª ed., FHWA-HIF-24-006, 2024 (eq. 10.23, p. 204; eq. 10.32, p. 209).</li>" +
"<li>Bates, P.D.; Horritt, M.S.; Fewtrell, T.J. (2010). Journal of Hydrology 387(1-2), 33-45. doi:10.1016/j.jhydrol.2010.03.027.</li>" +
"<li>USDA-NRCS. TR-55, 2ª ed., 1986 (SCS-CN).</li></ul>";
L += "<h2>12. O que este memorial não abrange</h2><ul>" + o.map(function (W) { return "<li>" + d(W) + "</li>"; }).join("") + "</ul>";
L += "<h2>13. Responsável técnico</h2>" + i(["Nome", "Título", "Conselho / registro", "Empresa"], [[f(v.nome, "nome"), f(v.titulo, "título"), f((v.conselho || "") + " " + (v.crea || ""), "registro"), f(v.empresa, "empresa")]]);
L += "</body></html>";
return { ok: true, html: L, titulo: "Memorial do tanque escavado", pendencias: y, naoAbrangidos: o.slice(), conferencias: z };
}
var q = { VERSAO: 1, gerar: p, NAO_ABRANGIDOS: o };
a.InfTanqueMemorial = q; if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
