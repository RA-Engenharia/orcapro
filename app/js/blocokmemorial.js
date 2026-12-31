/*RA:922532171cb7afc5f6d878c3421f5f5a:e90cc0dbf70b6571995336423ad42f84*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b((function () { try { return require("./blocokexec.js"); } catch (c) { return null; } })(), (function () { try { return require("./blocokensaio.js"); } catch (c) { return null; } })(), (function () { try { return require("./blocokmarca.js"); } catch (c) { return null; } })());
else a.BlocokMemorial = b(a.BlocokExec || null, a.BlocokEnsaio || null, a.BlocokMarca || null);
})(typeof self !== "undefined" ? self : this, function (a, b, c) {
"use strict";
var d = String.fromCharCode(160), e = "−";
var f = { azul: "#00406A", marrom: "#6F5F48", verde: "#3F7818", areia: "#A89868", falha: "#a3352b", alerta: "#c27c2c" };
var g = /\b(undefined|nan|null|infinity)\b/i;
function h(y) { return typeof y === "number" && isFinite(y); }
function i(y) { return Array.isArray(y) ? y : []; }
function j(y) { return y && typeof y === "object" && !Array.isArray(y) ? y : {}; }
function k(y) { return String(y == null ? "" : y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(y, z) {
if (!h(y)) return null;
z = z == null ? 2 : z;
var A = Math.abs(y).toFixed(z), B = A.split("."), C = B[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (y < 0 && Number(A) !== 0 ? e : "") + C + (B.length > 1 ? "," + B[1] : "");
}
var m = '<span class="ph">[a definir]</span>';
var n = {
artigo: "MARTINS, C. M. P.; KRAUSE, M. O.; MARINHO, F. J. E.; LINS, I. O. Estudo comparativo do método de construção da casa pré-moldada em relação ao de alvenaria convencional, um estudo de caso em Itacaré, Bahia. Brazilian Journal of Development, Curitiba, v. 10, n. 11, p. 01-22, 2024.",
doi: "10.34117/bjdv10n11-037",
site: "Fabricante: Blocok Paredes Prontas ORIGINAL (Franquia Blocok, Nova Friburgo/RJ), site oficial https://blocok.vercel.app/ (acesso em 14/10/2026) — duas placas de microconcreto de 15 mm e EPS tipo F antichama, peça de 90 × 90 cm, espessuras de 10, 13, 15 e 20 cm; o site diz “alta resistência de 12MPa” sem dizer de quê e sem laudo (tratado como valor declarado) e lista ensaios sem resultado numérico."
};
function o(y, z, A) { var B = l(y, z); return B == null ? m : B + (A ? d + A : ""); }
function p(y) {
if (y == null || y === "" || (typeof y === "number" && !isFinite(y))) return m;
var z = String(y);
if (/^\[.*\]$/.test(z)) return '<span class="ph">' + k(z) + "</span>";
return k(z);
}
function q(y) { return h(y) ? l(y * 100, 0) + d + "%" : m; }
var r = { frente: "frente", fundo: "fundos", esquerda: "lateral esquerda", direita: "lateral direita", interna: "interna" };
var s = { nenhuma: "sem laje", macica: "laje maciça", "pre-moldada": "laje pré-moldada", trelicada: "laje treliçada" };
function t(y, z) {
if (y === "atende") return '<span class="st st-ok">✓ ' + (z || "atende") + "</span>";
if (y === "pendente") return '<span class="st st-pend">! ' + (z || "pendente") + "</span>";
if (y === "nao") return '<span class="st st-nao">✗ ' + (z || "não atende") + "</span>";
return '<span class="st st-na">— ' + (z || "não verificado") + "</span>";
}
function u(y) { return y === true ? t("atende") : (y === false ? t("nao") : t("na")); }
function v(y, z) {
var A = y / 1.4, B = 0.3 * Math.pow(y, 2 / 3), C = 5600 * Math.sqrt(y);
return { fcd: A, fyd: z / 1.15, fctm: B, fctkInf: 0.7 * B, fctkSup: 1.3 * B, Eci: C, Ecs: Math.min(1, 0.8 + 0.2 * y / 80) * C };
}
function w(y) {
var z = f.azul, A = "font: 7.3pt 'Segoe UI', Helvetica, Arial, sans-serif; color: #5b6774;";
function B(C) { return '"' + String(C == null ? "" : C).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").replace(/</g, "\\3c ") + '"'; }
return "@page { size: A4; margin: 20mm 14mm 17mm 18mm;" +
" @top-left { content: " + B(y.topoE) + "; " + A + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + f.areia + "; }" +
" @top-right { content: " + B(y.topoD) + "; " + A + " vertical-align: bottom; padding-bottom: 3mm; border-bottom: 0.6pt solid " + f.areia + "; }" +
" @bottom-left { content: " + B(y.rodE) + "; " + A + " vertical-align: top; padding-top: 3mm; }" +
" @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); " + A + " vertical-align: top; padding-top: 3mm; } }" +
"@page :first { @top-left { content: none; border: none; } @top-right { content: none; border: none; } @bottom-left { content: none; } @bottom-right { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }" +
".wmk { position: fixed; left: 0; top: 0; width: 100%; height: 100%; background-repeat: no-repeat; background-position: center; background-size: 140mm; opacity: .07; z-index: -1; pointer-events: none; }" +
".capa .logos { display: flex; align-items: center; gap: 8mm; margin: 0 0 4mm; } .capa .logos img { height: 16mm; }" +
"body { font: 9.2pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; background: #ffffff; margin: 0; }" +
"@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm; } .sec { border-top: 1px dashed #c9d2dc; margin-top: 8mm; padding-top: 5mm; } }" +
"h1 { font-size: 20pt; font-weight: 600; margin: 2mm 0 2mm; color: " + z + "; letter-spacing: -0.01em; }" +
"h2 { font-size: 13.5pt; font-weight: 600; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid " + z + "; color: #1d2733; break-after: avoid; }" +
"h2 .num { color: " + z + "; margin-right: 3mm; }" +
"h3 { font-size: 10.4pt; font-weight: 600; margin: 5mm 0 2mm; color: " + z + "; break-after: avoid; } h3 .sn { margin-right: 2mm; }" +
"p { margin: 0 0 2.2mm; text-align: justify; } ul, ol { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.8mm; }" +
".sec { break-before: page; } .sec.cont { break-before: auto; margin-top: 8mm; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 7.7pt; line-height: 1.3; font-variant-numeric: tabular-nums; }" +
"table.t caption { caption-side: top; text-align: left; font-size: 8.1pt; padding-bottom: 1.2mm; color: #1d2733; }" +
"table.t th { background: #e6edf3; color: " + z + "; font-weight: 600; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1mm 1.3mm; vertical-align: bottom; }" +
"table.t td { border: 0.5pt solid #ccd5de; padding: 0.85mm 1.3mm; vertical-align: top; overflow-wrap: break-word; }" +
"table.t tbody tr:nth-child(even) td { background: #f6f8fa; }" +
"table.t th.n, table.t td.n { text-align: right; white-space: nowrap; }" +
"table.compacta { font-size: 7pt; } table.compacta td, table.compacta th { padding: 0.6mm 0.9mm; }" +
"table.ficha td:first-child { width: 28%; color: #3a4654; }" +
"thead { display: table-header-group; } tr { break-inside: avoid; } caption { break-after: avoid; }" +
".eq { font-family: 'Cambria Math', Cambria, 'Times New Roman', serif; font-size: 8.6pt; }" +
".ref { font-size: 7.2pt; color: #4a5664; }" +
".ph { color: #b3261e; font-weight: 600; } .na { color: #6b5d45; font-style: italic; }" +
".st { display: inline-block; font-weight: 700; font-size: 7.2pt; padding: 0 1.4mm; border-radius: 0.8mm; white-space: nowrap; }" +
".st-ok { color: " + f.verde + "; border: 0.8pt solid " + f.verde + "; background: #eef6ea; }" +
".st-pend { color: #8a5a00; border: 0.8pt dashed #8a5a00; background: #fbf3dc; }" +
".st-nao { color: #ffffff; border: 0.8pt solid " + f.falha + "; background: " + f.falha + "; }" +
".st-na { color: #4a5664; border: 0.8pt dotted #8a97a6; background: #f1f3f5; font-weight: 600; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid " + z + "; background: #f3f6f9; padding: 2.2mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; }" +
".caixa.alerta { border-left-color: " + f.alerta + "; background: #fbf6ea; border-left-style: dashed; } .caixa.erro { border-left-color: " + f.falha + "; background: #fbf1ef; border-left-width: 4pt; } .caixa ul, .caixa ol { margin: 1.5mm 0 0; }" +
".caixa .cx-t { font-weight: 700; margin-bottom: 1mm; }" +
".capa { padding-top: 4mm; } .capa-faixa { display: flex; height: 1.3mm; margin: 4mm 0 6mm; } .capa-faixa span { display: block; height: 100%; } .capa-faixa .f1 { flex: 6; background: " + z + "; } .capa-faixa .f2 { flex: 2; background: " + f.areia + "; } .capa-faixa .f3 { flex: 1; background: " + f.verde + "; }" +
".capa .sobre { font-size: 8.5pt; letter-spacing: 0.2em; color: " + f.marrom + "; font-weight: 600; text-transform: uppercase; } .capa .sub { color: #4a5664; font-size: 9.6pt; margin-bottom: 5mm; }" +
".sumario { margin: 5mm 0 0; } ol.sum { list-style: none; padding: 0; margin: 2mm 0 4mm; font-size: 9.6pt; columns: 2; column-gap: 8mm; }" +
"ol.sum li { padding: 1mm 0; border-bottom: 0.5pt solid #e1e7ed; break-inside: avoid; } ol.sum .sn { display: inline-block; width: 8mm; color: " + z + "; font-weight: 600; } ol.sum a { color: #1d2733; text-decoration: none; }" +
".assin-grade { display: flex; justify-content: space-between; gap: 6mm; margin: 18mm 0 4mm; break-inside: avoid; } .assin { flex: 1; text-align: center; font-size: 8.2pt; }" +
".assin-linha { border-top: 0.7pt solid #1d2733; margin-bottom: 2mm; }" +
".mem-passo { margin-bottom: 0; }";
}
function x(y, z) {
z = z || {};
var A = [], B = 0;
if (!y || typeof y !== "object" || !i(y.paredes).length) {
return { ok: false, html: "", secoes: [], avisos: ["Memorial não gerado: falta o resultado do cálculo (BlocokCalc.calcular) com ao menos uma parede."] };
}
var C = j(y.parametros), D = j(y.vento), E = j(y.fundacao), F = j(y.consolidado), G = j(F.totais);
var H = i(y.paredes), I = j(z.obra), J = j(z.documento), K = j(z.responsavel);
var L = (a && a.CATALOGO) || {}, M = (a && a.DIRETRIZ) || {};
var N = v(h(C.fck) ? C.fck : 25, h(C.fyk) ? C.fyk : 500);
function O(Ba, Ca, Da, Ea) {
Ea = Ea || {}; B++;
var Fa = Ea.num || [], Ga = '<table class="t ' + (Ea.cls || "") + '">';
Ga += "<caption><b>Tabela " + B + "</b> — " + Ba + "</caption>";
if (Ea.larg) Ga += "<colgroup>" + Ea.larg.map(function (Ha) { return '<col style="width:' + Ha + '">'; }).join("") + "</colgroup>";
Ga += "<thead><tr>" + Ca.map(function (Ha, Ia) { return '<th class="' + (Fa.indexOf(Ia) >= 0 ? "n" : "") + '">' + Ha + "</th>"; }).join("") + "</tr></thead><tbody>";
Da.forEach(function (Ha) { Ga += "<tr>" + Ha.map(function (Ia, Ja) { return '<td class="' + (Fa.indexOf(Ja) >= 0 ? "n" : "") + '">' + Ia + "</td>"; }).join("") + "</tr>"; });
return Ga + "</tbody></table>";
}
function P(Ba, Ca, Da, Ea) {
return '<div class="caixa ' + Ba + '"><div class="cx-t">' + Ca + "</div>" + (Ea ? "<div>" + Ea + "</div>" : "") +
(Da && Da.length ? "<ul>" + Da.map(function (Fa) { return "<li>" + Fa + "</li>"; }).join("") + "</ul>" : "") + "</div>";
}
function Q(Ba) { return k(Ba.id || "") + (Ba.nome ? " — " + k(Ba.nome) : ""); }
function R(Ba) { return h(Ba) ? l(Ba * 100, Ba * 100 === Math.round(Ba * 100) ? 0 : 1) : null; }
function S(Ba, Ca) { var Da = R(Ba), Ea = R(Ca); return Da == null || Ea == null ? m : Da + "×" + Ea; }
function T(Ba) { return '<span class="ref">' + k(Ba) + "</span>"; }
function U(Ba, Ca) { return '<h3><span class="sn">' + Ba + "</span>" + Ca + "</h3>"; }
function V() {
var Ba = j(I.edificacao);
var Ca = (h(Ba.comprimento) && h(Ba.largura)) ? l(Ba.comprimento, 2) + d + "m × " + l(Ba.largura, 2) + d + "m" + (h(Ba.altura) ? ", pé-direito " + l(Ba.altura, 2) + d + "m" : "") + (h(Ba.areaPlanta) ? " (área " + l(Ba.areaPlanta, 1) + d + "m²)" : "") : m;
var Da = (K.nome || K.crea) ? k(((K.abrev ? K.abrev + " " : "") + (K.nome || "")).trim()) + (K.crea ? " — " + k(K.conselho || "CREA") + " " + k(K.crea) : "") : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>';
var Ea = y.data ? k(String(y.data).split("-").reverse().join("/")) : m;
var Fa = [
["Obra", p(I.nome)], ["Cliente", p(I.cliente)], ["Local", p(I.local)], ["Edificação", Ca],
["Documento", "Memorial de cálculo" + (J.numero ? " " + k(J.numero) : "") + (J.revisao ? " — revisão " + k(J.revisao) : "")],
["Data do cálculo", Ea],
["Responsável técnico", Da],
["Situação do cálculo", (y.ok ? t("atende", "sem erros de cálculo") : t("nao", "com erros — ver seção 14"))]
];
return '<p>Este memorial registra o cálculo e a verificação da edificação em painéis Blocok. Cada resultado traz a fórmula, a norma e a edição usadas; o que depende de dado não informado está marcado como pendência.</p>' +
O("Identificação da obra e do documento", ["Item", "Dado"], Fa, { cls: "ficha", larg: ["28%", "72%"] });
}
function W() {
var Ba = Object.keys(L).sort(function (Ea, Fa) { return Ea - Fa; });
var Ca = {}; i(F.porEspessura).forEach(function (Ea) { Ca[Ea.espessura] = Ea; });
var Da = Ba.map(function (Ea) {
var Fa = L[Ea], Ga = Ca[Ea];
return [k(Ea), o(Fa.nucleo * 100, 0), o(Fa.peso, 0), Fa.concreto > 0 ? o(Fa.concreto * 100, 0) : "não aceita", o(Fa.tuboMax, 0), Ga ? k(Ga.pecas) + " peças" : "—"];
});
return "<p>O Blocok é um painel pré-fabricado de 90 × 90 cm, com núcleo de EPS e duas faces de microconcreto de 1,5 cm, assentado em fiadas com junta de 1,5 cm e amarração (junta vertical nunca alinhada com a da fiada de baixo). A parede é montada sobre a fundação, e os pilaretes, as vergas, as contravergas e a cinta de respaldo são moldados dentro das próprias peças: retira-se todo o EPS da faixa (o concreto ocupa o núcleo inteiro, 7, 10, 12 ou 17 cm conforme a peça), arma-se e concreta-se, e as faces servem de fôrma.</p>" +
O("Peças do catálogo (espessura nominal) e uso nesta obra", ["Espessura (cm)", "Núcleo EPS (cm)", "Peso da peça (kg)", "Concreto útil embutido (cm)", "Tubo máx. (mm)", "Uso na obra"], Da, { num: [0, 1, 2, 3, 4], larg: ["14%", "14%", "16%", "20%", "14%", "22%"] }) +
P("alerta", "O painel não é elemento estrutural", [
"Os laudos UFMG/LAEES (2022) aprovam o painel como <b>vedação</b>. Não há documento de avaliação técnica (DATec) que o autorize como parede portante.",
"A estrutura desta edificação são os <b>pilaretes, vergas e cintas de concreto armado</b> moldados dentro das peças, calculados pela NBR 6118. O painel não é considerado elemento resistente; a cinta, porém, é concretada sobre ele e transmite parte da carga por contato. Essa parcela é limitada pela rigidez da cinta (flecha de ℓ/500 e 10 mm); a compressão por contato é verificada no painel como se ele recebesse toda a carga do topo (seção 8).",
"Diretriz SiNAT nº 019 (maio/2026): transpasse mínimo da amarração de " + q(M.transpasseMin) + " da peça; elemento estrutural a cada " + o(M.espacamentoEstruturaMax, 1, "m") + " no máximo; ligação à estrutura a cada fiada, ancorada " + o(M.ancoragemLigacao * 100, 0, "cm") + " no mínimo; encunhamento sob a estrutura de " + o(M.encunhamentoMin * 1000, 0, "mm") + " no mínimo."
]) +
'<p class="ref">Fontes do catálogo: ' + k((a && a.FONTES && a.FONTES.peca) || "[a definir]") + "; pesos: " + k((a && a.FONTES && a.FONTES.peso) || "[a definir]") + ".</p>" +
'<p class="ref">Referências do sistema construtivo: ' + k(n.artigo) + ' DOI <span class="ref">' + k(n.doi) + "</span> — casa de Itacaré/BA construída com Blocok: placa de 10 cm, 3 fiadas até a laje, equipe de 3 profissionais, juntas com argamassa AC3, pilares e vergas embutidos na peça. " + k(n.site) + "</p>";
}
var X = { nbr6118: "Pilaretes, vergas e cintas de concreto armado", nbr6120: "Cargas variáveis e pesos específicos", nbr6123: "Ação do vento", nbr8681: "Combinações de ações e coeficientes", nbr15575: "Deslocamento da vedação ao vento (h/350)", sinat019: "Paginação, amarração e espaçamento de elementos estruturais", nbr16868: "Resistência à flexão da junta — analogia, só informativa" };
function Y(Ba) { return String(Ba).replace(/\s*\([^)]*conferir[^)]*\)/gi, "").replace(/\s*—\s*conferir\b/gi, "").trim(); }
function Z() {
var Ba = j(y.normas), Ca = Object.keys(Ba);
var Da = Ca.map(function (Ea) { return [p(Y(Ba[Ea])), k(X[Ea] || "—")]; });
if (y.fundacao && E.ref) Da.push([k(Y(String(E.ref).split(" (")[0])), "Fundações — o projeto de fundação é específico"]);
return O("Normas e documentos de referência", ["Norma", "Uso neste memorial"], Da, { larg: ["54%", "46%"] });
}
function _() {
var Ba = H.filter(function (Ea) { return j(Ea.pag).perfilUtil; }).map(Q);
var Ca = Ba.length ? "<li><b>Altura variável (topo inclinado — " + Ba.join(", ") + ").</b> O cálculo não usa a altura máxima da parede em tudo, e sim a altura <b>local</b> do telhado: " +
"(i) <b>pilarete</b> — vento, flambagem e 2ª ordem com a altura do topo na posição dele (altura média na largura do pilarete); " +
"(ii) <b>painel</b> — cada campo entre pilaretes consecutivos (ou borda) é verificado como placa de Navier com a <b>maior</b> altura do perfil naquele trecho, descontada a cinta; o deslocamento limita-se a h/350 com a altura do próprio campo; " +
"(iii) <b>cinta inclinada</b> — viga com vão igual à projeção horizontal entre pilaretes para a carga gravitacional e a flecha (ℓ/500 e 10 mm), altura útil tomada perpendicular ao eixo (h·cos α; acima de 20% de declividade o cálculo avisa) e comprimento real ao longo do telhado para o aço; " +
"(iv) <b>fundação</b> — carga linear por trecho pela altura média local, relatando o máximo (limitado ao da mesma parede com topo reto na altura máxima, que é o caso antigo); " +
"(v) o resultado nunca excede o de uma parede reta na altura máxima. Parede sem perfil é calculada como sempre.</li>" : "";
var Da = C.diafragma == null ? "automático (laje maciça, pré-moldada ou treliçada trava o topo)" : (C.diafragma ? "sim, informado" : "não, informado");
return U("4.1", "Modelo") +
"<ol>" +
"<li><b>Painel: vedação.</b> Verificado à ação do vento fora do plano como placa simplesmente apoiada nos quatro lados (base, cinta de respaldo e os dois pilaretes que o delimitam), por momentos elásticos de Navier (Timoshenko &amp; Woinowsky-Krieger, <i>Theory of Plates and Shells</i>, cap. 5), com ν = 0,2. A resistência do painel vem do <b>ensaio simulado</b> pelos materiais da peça (seção 7); o valor do ensaio do fabricante (NBR 15575-2, Anexo A, ou Diretriz SiNAT), quando informado, vale por cima.</li>" +
"<li><b>Estrutura: pilaretes, vergas e cintas de concreto armado</b>, dimensionados pela NBR 6118 — flexão simples, cisalhamento pelo modelo I, flecha por Branson com fluência, flexo-compressão com efeitos de 2ª ordem pelo pilar-padrão de curvatura aproximada.</li>" +
"<li><b>Pilarete estrutural</b> (recebe laje ou cobertura) só se cumprir a NBR 6118, 13.2.3: menor dimensão de 14 cm ou mais, com γn = 1,95 − 0,05·b para b entre 14 e 19 cm, e área de 360 cm² ou mais. Na prática, só a peça de 20 cm (concreto de 17 cm). Nas peças de 13 e 15 cm o pilarete é de <b>travamento</b> (vento) e não recebe carga vertical. A peça de 10 cm (concreto de 7 cm) não comporta verga, pilarete nem cinta.</li>" +
"</ol>" +
U("4.2", "Hipóteses de cálculo") +
"<ul>" +
"<li>Vigas e cintas biapoiadas. Vão efetivo da verga: l<sub>ef</sub> = vão + 2·mín(apoio/2; 0,3·h). Cinta: vão entre eixos de pilaretes consecutivos.</li>" +
"<li>Cargas verticais no topo das paredes de apoio: reação de meio vão, (g + q)·l/2 por metro, somada ao peso próprio do painel acima da verga ou da cinta (peso por m² do painel e concreto a 25 kN/m³).</li>" +
"<li>Pilarete: bi-rotulado, l<sub>e</sub> = altura útil da parede; faixa tributária do vento = metade da distância aos elementos vizinhos; três combinações verificadas, vale a de maior armadura. O momento de vento do pilarete é o <b>característico</b>; o coeficiente 1,4 entra nas combinações (q<sub>wd</sub> = 1,4·q<sub>wk</sub>). N<sub>k</sub> inclui a reação da cinta e das vergas apoiadas no pilarete.</li>" +
"<li>Cinta contínua sobre os pilaretes: momento positivo no vão (armadura inferior) e momento negativo nos apoios (armadura superior); com vento horizontal, armadura lateral. Verga que está sob a cinta (na cinta) usa a armadura da própria cinta, sem barras próprias.</li>" +
"<li>Flecha de verga e cinta limitada a ℓ/500 e 10 mm (NBR 6118, Tabela 13.3, paredes de alvenaria após a construção).</li>" +
"<li>Cinta sem diafragma no topo (sem laje) verifica também a flexão horizontal pelo vento entre as paredes transversais. Diafragma neste cálculo: " + k(Da) + ".</li>" +
"<li>Verga ou cinta que não passa na altura de 15 cm tem a altura elevada em passos de 5 cm (verga até 45 cm, cinta até 60 cm); a parede é então paginada de novo com essa altura e todos os resultados deste memorial já são os da segunda passada.</li>" +
"<li>O painel não é considerado elemento resistente à carga vertical. A cinta é concretada sobre ele e transmite parte da carga por contato; essa parcela é limitada pela rigidez da cinta. A verificação do painel à compressão por contato considera, por segurança, a carga inteira do topo.</li>" +
"<li>Rigidez do painel para o deslocamento: sanduíche de composição total com faces de f<sub>ck</sub> = " + o(C.fckFace, 0, "MPa") + " (declarado pelo fabricante, sem laudo; atribuído só ao microconcreto da face) — abaixo do escopo da NBR 6118 (C20); a rigidez EI vem do ensaio simulado e é substituída pela do fabricante, quando informada.</li>" +
Ca +
"<li>Fundação: pré-dimensionamento por carga linear característica, com 10 % a mais para o peso da própria fundação. O projeto de fundação é específico (NBR 6122).</li>" +
"</ul>";
}
function $() {
var Ba = { I: 25, II: 30, III: 40, IV: 50 };
var Ca = {}; H.forEach(function (Ga) { if (Ga.caa) { (Ca[Ga.caa] = Ca[Ga.caa] || []).push(Ga.id); } });
var Da = Object.keys(Ca).map(function (Ga) { return "CAA " + k(Ga) + " (" + k(Ca[Ga].join(", ")) + ")"; }).join(" · ");
var Ea = Object.keys(Ca).map(function (Ga) { return o(Ba[Ga], 0, "mm"); }).join(" / ");
var Fa = [
["Concreto de preenchimento", "C" + (h(C.fck) ? C.fck : "?"), "f<sub>ck</sub> = " + o(C.fck, 0, "MPa") + " · f<sub>cd</sub> = f<sub>ck</sub>/1,4 = " + o(N.fcd, 2, "MPa") + " · f<sub>ctm</sub> = 0,3·f<sub>ck</sub><sup>2/3</sup> = " + o(N.fctm, 2, "MPa") + " · E<sub>cs</sub> = " + o(N.Ecs / 1000, 1, "GPa")],
["Aço longitudinal", "CA-50", "f<sub>yk</sub> = " + o(C.fyk, 0, "MPa") + " · f<sub>yd</sub> = f<sub>yk</sub>/1,15 = " + o(N.fyd, 1, "MPa") + " · E<sub>s</sub> = " + o(C.Es / 1000, 0, "GPa")],
["Estribos", "φ" + (h(C.estribo) ? l(C.estribo, 1) : "?") + " mm", "f<sub>ywk</sub> = " + o(C.fywk, 0, "MPa") + " (f<sub>ywd</sub> limitada a 435 MPa)"],
["Bitolas longitudinais", "φ" + o(C.barraViga, 0) + " mm (vergas e cintas) · φ" + o(C.barraPilar, 0) + " mm (pilaretes)", "Mínimo de 4 φ" + o(C.barraPilar, 0) + " no pilarete estrutural (NBR 6118, 18.4.2)"],
["Classe de agressividade", Da || ("CAA " + p(C.caa)), "Fachadas com a CAA do projeto (" + p(C.caa) + "); parede interna com classe mais branda (NBR 6118:2014, Tabela 6.1, nota a). Cobrimento nominal de viga e pilar: " + (Ea || m) + " (NBR 6118, Tabela 7.2)"],
["Faces do painel", "Microconcreto de 1,5 cm", "f<sub>ck</sub> " + o(C.fckFace, 0, "MPa") + " — declarado pelo fabricante, sem laudo (site oficial: “alta resistência de 12MPa”, sem dizer de quê); usado só como f<sub>ck</sub> da face no ensaio simulado (seção 7), nunca como resistência do painel"],
["Núcleo", "EPS", "Sem função resistente; retirado nas faixas de concreto"],
["Argamassa de assentamento", "Junta de 1,5 cm cheia nos dois sentidos", "Consumo <b>estimado</b> — parâmetro editável, a confirmar com o fabricante"]
];
return O("Materiais adotados", ["Material", "Especificação", "Propriedades"], Fa, { larg: ["22%", "26%", "52%"] });
}
function aa() {
var Ba = j(y.cargas), Ca = { residencial: "Residencial (dormitório, sala, copa, cozinha, sanitário)", servico: "Despensa, área de serviço e lavanderia", forro: "Forro acessível só para manutenção", lajeCobertura: "Laje de cobertura com acesso só para manutenção", telhado: "Telhado (mínimo)" };
var Da = Object.keys(Ba).map(function (La) { return [k(Ca[La] || La), o(Ba[La].q, 2), T(Ba[La].ref)]; });
var Ea = j(C.laje), Fa = j(C.cobertura);
var Ga = [
["Laje (" + k(s[Ea.tipo] || Ea.tipo || "") + ")", Ea.tipo === "nenhuma" ? "—" : o(Ea.g, 2), Ea.tipo === "nenhuma" ? "—" : o(Ea.q, 2), Ea.tipo === "nenhuma" ? "—" : o(Ea.vao, 2), Ea.tipo === "nenhuma" ? "—" : o((Ea.g + Ea.q) * Ea.vao / 2, 2)],
["Cobertura", o(Fa.g, 2), o(Fa.q, 2), o(Fa.vao, 2), o((Fa.g + Fa.q) * Fa.vao / 2, 2)]
];
var Ha = U("6.1", "Cargas verticais — NBR 6120:2019") +
O("Cargas variáveis de referência (NBR 6120:2019)", ["Uso", "q (kN/m²)", "Referência"], Da, { num: [1], larg: ["44%", "12%", "44%"] }) +
O("Cargas adotadas nesta obra e reação nas paredes de apoio", ["Elemento", "g (kN/m²)", "q (kN/m²)", "Vão (m)", "(g + q)·l/2 (kN/m)"], Ga, { num: [1, 2, 3, 4] });
Ha += U("6.2", "Vento — NBR 6123");
if (D.ok) {
var Ia = Object.keys(j(D.porFace)), Ja = j(D.coef);
var Ka = Ia.map(function (La) { return [k(r[La] || La), h(Ja[La]) ? o(Ja[La], 2) : "—", o(D.porFace[La], 3), o(1.4 * D.porFace[La], 3)]; });
if (h(D.externa)) Ka.push(["fachada — pior face (adotada em toda fachada)", "—", o(D.externa, 3), o(1.4 * D.externa, 3)]);
if (h(D.bordaLocal)) Ka.push(["faixa de borda (cpe médio, informativa)", "—", o(D.bordaLocal, 3), o(1.4 * D.bordaLocal, 3)]);
Ka.push(["parede interna", "—", o(D.interna, 3), o(1.4 * D.interna, 3)]);
Ha += "<p>V<sub>0</sub> = " + (h(D.v0) ? o(D.v0, 1, "m/s") : m) + " · V<sub>k</sub> = " + (h(D.vk) ? o(D.vk, 2, "m/s") : m) + " · categoria " + p(j(C.vento).categoria) + " · S<sub>3</sub> = " + (h(D.s3) ? o(D.s3, 2) + " (vedações " + o(D.s3Vedacao, 2) + "; grupo " + p(D.grupoS3) + " da NBR 6123:" + p(D.edicaoS3) + ")" : m) + " · q da vedação = " + o(D.qVed, 3, "kN/m²") + " · vento nas 4 direções, com faces permeáveis (NBR 6123, 6.2.5) e faixas de borda" + (h(D.dcpi) ? " · Δc<sub>pi</sub> = " + o(D.dcpi, 2) : "") + ".</p>" +
O("Pressão de vento de projeto por face da vedação", ["Face", "Coeficiente máx. |c<sub>pe</sub> − c<sub>pi</sub>|", "p<sub>k</sub> (kN/m²)", "p<sub>d</sub> = 1,4·p<sub>k</sub> (kN/m²)"], Ka, { num: [1, 2, 3] }) +
'<p class="ref">' + k(D.fonte || "") + ". As quatro direções do vento foram verificadas e a pior face governa toda a fachada. Parede interna: q·Δc<sub>pi</sub>.</p>" +
(D.aberturaDominante ? '<p><b>Hipótese de pressão interna:</b> abertura dominante (porta de enrolar ou vão grande aberto num temporal), em cada face, uma de cada vez — NBR 6123:2023, 6.3.2.1-c; coeficiente de pressão interna c<sub>pi</sub> até +0,8.</p>'
: '<p><b>Hipótese de pressão interna:</b> faces igualmente permeáveis, sem abertura dominante — NBR 6123:2023, 6.3.2.1-b (c<sub>pi</sub> = −0,3 ou 0, o mais desfavorável). Vale com ' + k(D.condicoesHipotese || "") + '. ' + (D.hipoteseConfirmada ? "Hipótese confirmada para esta obra." : "<b>Hipótese a confirmar</b> (ver pendências).") + '</p>');
} else {
Ha += P("erro", "Vento não calculado", [], "Sem V<sub>0</sub> ou sem a localização da obra o motor não calcula o vento; as pressões entram como zero e as verificações ao vento <b>não valem</b> até a pendência ser resolvida (seção 14).");
}
Ha += U("6.3", "Combinações de ações — NBR 8681") +
"<ul><li>Vigas, cintas e pilaretes: γ<sub>g</sub> = γ<sub>q</sub> = γ<sub>w</sub> = 1,4; ψ<sub>0</sub> = 0,5 (cargas de uso residencial) e 0,6 (vento); ação permanente favorável com γ = 1,0.</li>" +
"<li>Pilarete estrutural — 1,4G + 1,4(W + 0,5Q); 1,4G + 1,4(Q + 0,6W); 1,0G + 1,4W.</li>" +
"<li>Flecha das vigas e cintas: combinação quase permanente, G + 0,3Q.</li>" +
"<li>Deslocamento do painel ao vento: 0,9G + 0,8W (NBR 15575-4), limite h/350.</li></ul>";
return Ha;
}
function ba() {
var Ba = {}, Ca = [];
H.forEach(function (Na) {
var Oa = j(j(Na.painel).ensaio);
if (i(Oa.modos).length && !Ba[Na.espessura]) { Ba[Na.espessura] = { en: Oa, ids: [] }; Ca.push(Na.espessura); }
if (Ba[Na.espessura]) Ba[Na.espessura].ids.push(Na.id);
});
Ca.sort(function (Na, Oa) { return Na - Oa; });
if (!Ca.length) return "<p>Esta revisão do cálculo não traz o ensaio simulado do painel.</p>";
var Da = (b && b.PARAM) || null, Ea = [];
if (Da) {
var Fa = j(Da.face), Ga = j(Da.gamaCSimples), Ha = j(Da.eps), Ia = j(Da.gamaEps), Ja = j(Da.junta), Ka = j(Da.proporcaoParalela);
Ea = [
["Faces de microconcreto", "t = " + o(Fa.t * 100, 1, "cm") + " · f<sub>ck</sub> = " + o(Fa.fck, 0, "MPa"), k(Fa.fonte || "")],
["Coeficiente do concreto simples", "γ<sub>c</sub> = " + o(Ga.valor, 2), k(Ga.fonte || "")],
["Núcleo de EPS", "τ<sub>k</sub> = " + o(Ha.tauK * 1000, 0, "kPa") + " · G = " + o(Ha.Gc, 1, "MPa") + " · E<sub>c</sub> = " + o(Ha.Ec, 1, "MPa") + " · aderência face–EPS ≥ " + o(Ha.fTperp, 2, "MPa"), k(Ha.fonte || "")],
["Coeficiente do EPS", "γ<sub>m</sub> = " + o(Ia.valor, 1), k(Ia.fonte || "")],
["Junta de argamassa", "f<sub>bk</sub> (aderência) = " + o(Ja.fbk, 2, "MPa") + " · f<sub>k</sub> argamassa = " + o(Ja.fArg, 0, "MPa") + " · γ<sub>m</sub> = " + o(Ja.gamaM, 1), k(Ja.fonte || "")],
["Flexão paralela à fiada", o(Ka.valor, 1) + " × a perpendicular", k(Ka.fonte || "")]
];
} else {
i(Ba[Ca[0]].en.memoria).forEach(function (Na) { Ea.push([k(Na.passo || ""), k(Na.formula || ""), k(Na.referencia || "")]); });
}
var La = "<p>O painel Blocok é um <b>sanduíche</b>: duas faces de microconcreto de 1,5 cm, núcleo de EPS e junta de argamassa entre as peças. Como o fabricante não publica a resistência do painel, o sistema faz um <b>ensaio simulado</b> pelos materiais da peça (modelo analítico de painel sanduíche — Allen; EN 14509) e o resultado já vale para a verificação da seção 8. Os modos de ruptura de flexão (por metro de painel, nas duas direções), de cisalhamento do núcleo e de compressão são calculados para cada espessura usada na obra; governa o menor.</p>" +
O("Parâmetros adotados no ensaio simulado e fonte de cada um", ["Parâmetro", "Valor adotado", "Fonte"], Ea, { cls: "compacta", larg: ["20%", "30%", "50%"] });
Ca.forEach(function (Na) {
var Oa = Ba[Na].en, Pa = [], Qa = [];
i(Oa.modos).forEach(function (Ra) {
var Sa = [];
if (Ra.modo === Oa.governaX) Sa.push("x");
if (Ra.modo === Oa.governaY) Sa.push("y");
Pa.push([k(Ra.modo), Ra.direcao ? (Ra.direcao === "x" ? "horizontal (x)" : "vertical (y)") : "ambas", o(Ra.MRd, 3), Sa.length ? "<b>governa " + Sa.join(" e ") + "</b>" : "—"]);
});
i(Oa.modosN).forEach(function (Ra) { Qa.push([k(Ra.modo), o(Ra.NRd, 1), Ra.modo === Oa.governaN ? "<b>governa</b>" : "—"]); });
La += U("7." + (Ca.indexOf(Na) + 1), "Peça de " + o(Na, 0, "cm") + " (" + k(Ba[Na].ids.join(", ")) + ")") +
O("Peça de " + o(Na, 0, "cm") + " — modos de flexão fora do plano (M<sub>Rd</sub> de projeto)", ["Modo", "Direção", "M<sub>Rd</sub> (kN·m/m)", "Governa"], Pa, { num: [2], larg: ["52%", "16%", "16%", "16%"] }) +
O("Peça de " + o(Na, 0, "cm") + " — modos de compressão (N<sub>Rd</sub>) e cisalhamento", ["Modo", "Resistência (kN/m)", "Governa"], Qa.concat([["cisalhamento do núcleo (V<sub>Rd</sub>)", o(Oa.VRd, 2), "—"]]), { num: [1], larg: ["60%", "20%", "20%"] }) +
"<p>Resistência de projeto adotada: M<sub>Rd,x</sub> = " + o(Oa.MRdX, 3, "kN·m/m") + " (governa: " + k(Oa.governaX || "") + "); M<sub>Rd,y</sub> = " + o(Oa.MRdY, 3, "kN·m/m") + " (governa: " + k(Oa.governaY || "") + "); V<sub>Rd</sub> = " + o(Oa.VRd, 2, "kN/m") + "; N<sub>Rd</sub> = " + o(Oa.NRd, 1, "kN/m") + " (governa: " + k(Oa.governaN || "") + ").</p>";
});
La += P("alerta", "Limite do modelo", [], "O f<sub>ck</sub> de 12 MPa das faces está <b>abaixo do escopo da NBR 6118</b> (concreto C20 ou superior): as fórmulas do concreto simples são <b>extrapoladas</b> para esse valor e o resultado é de ensaio simulado, não de laboratório. Os valores do ensaio do fabricante, quando informados, substituem os simulados.");
var Ma = b && b.ENSAIOS_FABRICANTE;
if (Ma && i(Ma.nomes).length) La += "<p>Ensaios que o fabricante <b>lista</b> no site oficial, só pelo nome — o site não publica o resultado de nenhum, e nada disso entra neste cálculo: " + Ma.nomes.map(k).join("; ") + '. <span class="ref">Fonte: ' + k(Ma.fonte) + ".</span></p>";
return La;
}
function ca() {
var Ba = [], Ca = [];
H.forEach(function (Da) {
var Ea = j(Da.painel), Fa = j(Da.vento);
if (!h(Ea.vaoHorizontal) || Ea.MSdX == null) { Ba.push([Q(Da), o(Da.espessura, 0), "—", "—", "—", "—", "—", t("na", "sem campo de painel")]); return; }
var Ga = j(Ea.verificacoes), Ha = Ea.status === "atende" ? t("atende") : (Ea.status === "nao-atende" ? t("nao") : t("na"));
var Ia = h(Ea.flechaMm) ? Ea.flechaMm : (h(Ea.flecha) ? Ea.flecha * 1000 : null);
var Ja = Ia == null ? m : (Ia < 0.005 ? "&lt; 0,01" : l(Ia, 2));
var Ka = j(Da.ajustePainel), La = h(Ka.espMaxPilaretes) ? "pilaretes a " + o(Ka.espMaxPilaretes, 1, "m") + (Ka.cintaIntermediaria ? " + cinta intermediária" : "") : "—";
var Ma = Ea.MRdX != null ? o(Ea.MRdX, 3) : m, Na = Ea.MRdY != null ? o(Ea.MRdY, 3) : m;
Ba.push([Q(Da), o(Da.espessura, 0), k(r[Fa.face] || Fa.face || "—"), o(Fa.pk, 3), o(Ea.vaoHorizontal, 2) + " × " + o(Ea.vaoVertical, 2),
o(Ea.MSdX, 3) + " / " + Ma + " " + (Ga.flexaoX === false ? t("nao") : t("atende")), o(Ea.MSdY, 3) + " / " + Na + " " + (Ga.flexaoY === false ? t("nao") : t("atende")),
Ga.flexaoX === false || Ga.flexaoY === false ? t("nao") : t("atende")]);
Ca.push([Q(Da), o(Ea.VSd, 2) + " / " + o(Ea.VRd, 2) + " " + (Ga.cisalhamento === false ? t("nao") : t("atende")), o(Ea.NSd, 1) + " / " + o(Ea.NRd, 1) + " " + (Ga.compressao === false ? t("nao") : t("atende")),
Ja + " / " + o(Ea.flechaLim * 1000, 1) + " " + (Ea.flechaOk === false ? t("nao") : t("atende")), k(Ea.fonte || ""), La, Ha]);
});
return "<p>Cada campo de painel é a faixa de parede entre dois elementos estruturais consecutivos (pilaretes ou apoios nas paredes ortogonais), limitada em baixo pela base e em cima pela cinta de respaldo. Os momentos são de projeto (p<sub>d</sub> = 1,4·p<sub>k</sub>), por metro de painel, nas duas direções: <b>M<sub>Sd,x</sub></b> na direção horizontal (vão maior do campo) e <b>M<sub>Sd,y</sub></b> na vertical. A resistência é a do ensaio simulado (seção 7), ou a do fabricante quando informada.</p>" +
O("Painel ao vento fora do plano — flexão, maior campo de cada parede (M<sub>Sd</sub> / M<sub>Rd</sub>, kN·m/m)", ["Parede", "Esp. (cm)", "Face", "p<sub>k</sub> (kN/m²)", "Vão h × v (m)", "x: M<sub>Sd</sub> / M<sub>Rd</sub>", "y: M<sub>Sd</sub> / M<sub>Rd</sub>", "Flexão"], Ba, { cls: "compacta", num: [1, 3, 4, 5, 6], larg: ["16%", "5%", "9%", "8%", "11%", "19%", "19%", "13%"] }) +
O("Painel — cisalhamento, compressão por contato e deslocamento", ["Parede", "V<sub>Sd</sub> / V<sub>Rd</sub> (kN/m)", "N<sub>Sd</sub> / N<sub>Rd</sub> (kN/m)", "Deslocamento / limite h/350 (mm)", "Fonte da resistência", "Ajuste aplicado", "Situação"], Ca, { cls: "compacta", num: [1, 2, 3], larg: ["13%", "15%", "15%", "17%", "20%", "12%", "8%"] }) +
'<p class="ref">N<sub>Sd</sub>: compressão por contato verificada como se o painel recebesse toda a carga do topo (hipótese a favor da segurança). Deslocamento: 0,9G + 0,8W sobre o vão vertical do campo, com a rigidez EI do ensaio simulado; valores abaixo de 0,01 mm aparecem como “&lt; 0,01”. Ajuste aplicado: quando o painel não passava, o sistema aproximou os pilaretes e/ou pôs cinta intermediária até ele passar.</p>';
}
function da() {
var Ba = [], Ca = [], Da = [];
H.forEach(function (Ea) {
i(Ea.vergas).forEach(function (Fa) {
var Ga = j(Fa.flexao), Ha = j(Fa.cisalhamento), Ia = Fa.flecha;
var Ja = j(Ea.ajustes).vergaAltura || Fa.hRecomendada;
if (Ja) Da.push(k(Fa.id) + " (" + k(Ea.id) + "): h = " + o(Ja * 100, 0, "cm") + " no cálculo");
Ba.push([k(Fa.id) + (Fa.viga ? " (viga)" : ""), k(Ea.id), o(Fa.vao, 2), o(Fa.lef, 2), S(Fa.b, Fa.h), o(Fa.d * 100, 1), o(Fa.gk, 2) + " / " + o(Fa.qk, 2), o(Fa.Md, 2), o(Fa.Vd, 2)]);
Ca.push([k(Fa.id), Ga.ok ? o(Ga.AsCalc, 2) + " / " + o(Ga.AsMin, 2) : "—", Fa.naCinta ? "na cinta (armadura da cinta)" : (Ga.ok ? k(Fa.armadura || "") : '<span class="ph">sem solução</span>'),
Ha.ok ? "φ" + o(Ha.phi, 1) + " c/ " + o(Ha.s * 100, 0, "cm") + " <span class='ref'>(V<sub>Rd2</sub> " + o(Ha.VRd2, 1, "kN") + ")</span>" : "—",
Ia ? o(Ia.total, 2) + " / " + o(Ia.limite, 2) : "—", Fa.ok ? t("atende") : t("nao"), Ja ? o(Ja * 100, 0, "cm") : "—"]);
});
});
if (!Ba.length) return "<p>Nenhuma parede tem vão com verga neste cálculo.</p>";
return "<p>Verga sobre cada porta e janela, com apoio de max(30 cm; 20 % do vão) de cada lado; vão superior a 2,00 m é dimensionado como viga. A largura é a do concreto útil da peça. Carga: peso próprio do painel acima, peso do concreto da verga e, quando a verga está sob a cinta de respaldo, a reação da laje e da cobertura.</p>" +
O("Vergas — vãos, seção e esforços de cálculo", ["Verga", "Parede", "Vão (m)", "l<sub>ef</sub> (m)", "b × h (cm)", "d (cm)", "g<sub>k</sub> / q<sub>k</sub> (kN/m)", "M<sub>d</sub> (kN·m)", "V<sub>d</sub> (kN)"], Ba, { cls: "compacta", num: [2, 3, 4, 5, 6, 7, 8] }) +
O("Vergas — armadura e verificações (flexão: NBR 6118, 17.2.2 e 17.3.5.2.1; cisalhamento: 17.4.2.2; flecha: 17.3.2.1 e Tabela 13.3)", ["Verga", "A<sub>s</sub> calc. / mín. (cm²)", "Armadura longitudinal", "Estribos", "Flecha total / limite ℓ/500 e 10 mm (mm)", "Status", "h adotado"], Ca, { cls: "compacta", num: [1, 4, 6] }) +
(Da.length ? P("neutra", "Alturas elevadas pelo cálculo", Da, "A verga de 15 cm não passou; a altura foi elevada e a faixa de EPS retirado, o concreto, o aço e a prancha já saem com a altura final:") : "");
}
function ea() {
var Ba = [], Ca = [];
H.forEach(function (Da) {
var Ea = Da.cinta; if (!Ea) return;
var Fa = j(Ea.flexao), Ga = j(Ea.cisalhamento), Ha = j(Da.ajustes).cintaAltura || Ea.hRecomendada;
if (Ha) Ca.push(k(Da.id) + ": h = " + o(Ha * 100, 0, "cm"));
var Ia = Ea.ventoHorizontal;
var Ja = j(Ea.flexaoNeg);
Ba.push([k(Da.id) + (Ea.continua ? " (contínua)" : ""), o(Ea.vaoEntrePilaretes, 2), o(Ea.h * 100, 0), o(Ea.gk, 2) + " / " + o(Ea.qk, 2), o(Ea.Md, 2) + (h(Ea.MdNeg) ? " / " + e + o(Ea.MdNeg, 2) : ""), Fa.ok ? o(Fa.AsCalc, 2) + " / " + o(Fa.AsMin, 2) + (Ja.ok ? " · neg. " + o(Ja.AsCalc, 2) + " / " + o(Ja.AsMin, 2) : "") : "—",
Ea.armadura ? k(Ea.armadura) : '<span class="ph">sem solução</span>', Ga.ok ? "φ" + o(Ga.phi, 1) + " c/ " + o(Ga.s * 100, 0, "cm") : "—",
Ea.flecha ? o(Ea.flecha.total, 2) + " / " + o(Ea.flecha.limite, 2) : "—",
Ea.diafragma ? "sim" : (Ia ? "não — M<sub>d,h</sub> " + o(Ia.Md, 2) + " kN·m (armadura lateral)" + (j(Ia.flexao).ok ? "" : " ✗") : "não"), Ea.ok ? t("atende") : t("nao")]);
});
if (!Ba.length) return "<p>Nenhuma parede tem cinta de respaldo neste cálculo.</p>";
return "<p>A cinta de respaldo corre no topo de cada parede. Calculada como viga contínua sobre os pilaretes, com o peso do próprio concreto e a reação da laje e da cobertura: armadura inferior para o momento positivo do vão e armadura superior nos apoios para o momento negativo. Sem laje no topo (sem diafragma), verifica-se também a flexão horizontal pelo vento entre as paredes transversais, com armadura lateral. A flecha é limitada a ℓ/500 e 10 mm (NBR 6118, Tabela 13.3), o que reduz a parcela de carga transmitida ao painel por contato (ver a verificação do painel, seção 8).</p>" +
O("Cintas de respaldo — esforços, armadura e verificações", ["Parede", "Vão entre pilaretes (m)", "h (cm)", "g<sub>k</sub> / q<sub>k</sub> (kN/m)", "M<sub>d</sub> vão / apoio (kN·m)", "A<sub>s</sub> calc. / mín. (cm²)", "Armadura (inferior · superior nos apoios · lateral)", "Estribos", "Flecha total / ℓ/500 e 10 mm (mm)", "Diafragma no topo", "Status"], Ba, { cls: "compacta", num: [1, 2, 3, 4, 5, 8], larg: ["6%", "8%", "6%", "9%", "7%", "10%", "11%", "11%", "10%", "10%", "12%"] }) +
(Ca.length ? P("neutra", "Alturas elevadas pelo cálculo", Ca, "A cinta de 15 cm não passou nas paredes que recebem laje ou cobertura; a altura foi elevada:") : "");
}
function fa() {
var Ba = [], Ca = [];
H.forEach(function (Ea) {
i(Ea.pilaretes).forEach(function (Fa) {
if (Fa.estrutural) {
var Ga = j(Fa.combos), Ha = j(Ga.sec);
Ba.push([k(Fa.id), k(Ea.id), k(Fa.motivo || ""), o(Fa.trib, 2), S(Fa.b, Fa.h), o(Fa.Nk, 1), k((Ga.nome || "—").replace(/ /g, d)), o(Ga.Nd, 1), o(Ga.M1d, 2) + " / " + o(Ga.Md, 2), o(Ga.lambda, 1) + " / " + o(Ga.lambda1, 1), o(Ga.gn, 2),
Ha.ok ? o(Ha.AsCalc, 2) + " / " + o(Ha.AsMin, 2) : "—", Fa.armadura ? k(Fa.armadura) : '<span class="ph">sem solução</span>', Fa.ok ? t("atende") : t("nao")]);
} else {
var Ia = j(Fa.flexao), Ja = j(Fa.cisalhamento);
Ca.push([k(Fa.id), k(Ea.id), k(Fa.motivo || ""), o(Fa.trib, 2), S(Fa.b, Fa.h), o(Fa.qwd, 3), o(Fa.Mvento, 2), o(Ia.Md, 2), Ja.Vd != null ? o(Ja.Vd, 2) : "—",
Ia.ok ? o(Ia.AsCalc, 2) + " / " + o(Ia.AsMin, 2) : "—", Fa.armadura ? k(Fa.armadura) : '<span class="ph">sem solução</span>', Ja.ok ? "φ" + o(Ja.phi, 1) + " c/ " + o(Ja.s * 100, 0, "cm") : "—", Fa.ok ? t("atende") : t("nao")]);
}
});
});
var Da = "<p>Pilaretes moldados dentro das peças, nos cantos, nas bordas de porta e janela, nas extremidades livres e a cada " + o(M.espacamentoEstruturaMax, 1, "m") + " no máximo (Diretriz SiNAT 019). A largura é a da faixa retirada do EPS; a outra dimensão é o concreto útil da peça.</p>";
Da += U("11.1", "Pilaretes estruturais (recebem laje ou cobertura)");
Da += Ba.length ? "<p>Flexo-compressão pela NBR 6118 (17.2, diagrama retangular, ε<sub>cu</sub> = 3,5 ‰), 2ª ordem pelo pilar-padrão de curvatura aproximada (15.8.3.3.2), γ<sub>n</sub> pela 13.2.3. Mostra-se a combinação que governa a armadura.</p>" +
O("Pilaretes estruturais — esforços de cálculo na combinação governante", ["Pilarete", "Parede", "Motivo", "Faixa trib. (m)", "b × h (cm)", "N<sub>k</sub> (kN)", "Combinação", "N<sub>d</sub> (kN)", "M<sub>1d</sub> / M<sub>d,tot</sub> (kN·m)", "λ / λ<sub>1</sub>", "γ<sub>n</sub>", "A<sub>s</sub> calc. / mín. (cm²)", "Armadura", "Status"], Ba, { cls: "compacta", num: [3, 4, 5, 7, 8, 9, 10, 11] })
: "<p>Nenhum pilarete estrutural: nenhuma parede recebe laje ou cobertura, ou a peça é a de 13 ou 15 cm (ver 4.1).</p>";
Da += U("11.2", "Pilaretes de travamento (só vento, sem carga vertical)");
Da += Ca.length ? "<p>Flexão simples com o vento nos dois sentidos (armadura simétrica, por face) e cisalhamento pelo modelo I. A armadura mínima segue a NBR 6118, 17.3.5.2.1.</p>" +
O("Pilaretes de travamento — esforços e armadura", ["Pilarete", "Parede", "Motivo", "Faixa trib. (m)", "b × h (cm)", "q<sub>wd</sub> = 1,4·q<sub>wk</sub> (kN/m)", "M<sub>vento,k</sub> característico (kN·m)", "M<sub>d</sub> = 1,4·M<sub>k</sub> (kN·m)", "V<sub>d</sub> (kN)", "A<sub>s</sub> calc. / mín. (cm²)", "Armadura", "Estribos", "Status"], Ca, { cls: "compacta", num: [3, 4, 5, 6, 7, 8] })
: "<p>Nenhum pilarete de travamento neste cálculo.</p>";
return Da;
}
function ga() {
var Ba = H.map(function (Ea) { var Fa = j(Ea.fundacao); return [Q(Ea), o(Fa.L, 2), o(Fa.gParede, 2), o(Fa.gTopo, 2), o(Fa.qTopo, 2), o(Fa.qk, 2)]; });
var Ca = "<p><b>Recomendação:</b> " + p(E.recomendacao) + ".</p>";
if (i(E.justificativa).length) Ca += "<p><b>Justificativa:</b></p><ul>" + E.justificativa.map(function (Ea) { return "<li>" + k(Ea) + "</li>"; }).join("") + "</ul>";
var Da = [
["Tensão admissível do solo", h(E.tensaoAdm) ? o(E.tensaoAdm, 0, "kPa") + (C.solo && C.solo.descricao ? " — " + k(C.solo.descricao) : "") : m],
["Carga linear máxima (característica)", o(E.qMax, 2, "kN/m")], ["Carga total das paredes", o(E.cargaTotal, 1, "kN") + " em " + o(E.comprimentoParedes, 1, "m") + " de parede"],
["Largura de sapata corrida necessária", h(E.larguraSapata) ? o(E.larguraSapata, 2, "m") + " (mínimo construtivo de 0,30 m)" : "—"],
["Taxa de ocupação da planta por sapatas corridas", h(E.taxaOcupacao) ? q(E.taxaOcupacao) + " da planta de " + o(E.areaPlanta, 1, "m²") : "—"]
];
Ca += O("Dados do pré-dimensionamento da fundação", ["Item", "Valor"], Da, { cls: "ficha", larg: ["40%", "60%"] });
Ca += O("Carga linear característica por parede (peso próprio + laje/cobertura)", ["Parede", "Comprimento (m)", "Peso próprio (kN/m)", "g no topo (kN/m)", "q no topo (kN/m)", "Total (kN/m)"], Ba, { num: [1, 2, 3, 4, 5] });
Ca += '<p class="ref">' + k(E.ref || "NBR 6122:2022") + ". O peso próprio inclui peças, concreto de preenchimento e argamassa.</p>";
return Ca;
}
var ha = { transpasse: "transpasse abaixo do mínimo", "junta-canto-vao": "junta no canto de vão", "recorte-fino": "recorte mais fino que o mínimo", "faixa-fina-vao": "tira fina no vão", "espacamento-estrutura": "trecho sem elemento estrutural acima do máximo" };
function ia() {
var Ba = [], Ca = [], Da = [];
H.forEach(function (Ia) {
var Ja = j(Ia.pag), Ka = j(Ja.quant), La = j(Ja.validacao), Ma = j(Ka.porTipo), Na = j(Ja.cfg).placa;
Ba.push([Q(Ia), o(Ia.espessura, 0), o(i(Ja.fiadas).length, 0), o(Ka.pecas, 0), o(Ma.inteira, 0) + " / " + o((Ma.meia || 0), 0) + " / " + o(Ma.recorte, 0) + " / " + o(Ma["recorte-L"], 0), o(Ka.placasCompra, 0),
La.menorTranspasse != null ? o(La.menorTranspasse, 3, "m") + (h(Na) ? " (" + q(La.menorTranspasse / Na) + ")" : "") : "—", o(La.transpasseMin, 3, "m"), La.ok ? t("atende") : t("nao")]);
i(La.problemas).forEach(function (Oa) { Ca.push(k(Ia.id) + ", fiada " + k(Oa.fiada != null ? Oa.fiada : "—") + ": " + k(Oa.texto || ha[Oa.tipo] || Oa.tipo)); });
i(Ja.avisos).forEach(function (Oa) { if (Da.indexOf(k(Ia.id) + ": " + k(Oa)) < 0) Da.push(k(Ia.id) + ": " + k(Oa)); });
});
var Ea = "<p>Cada parede é paginada fiada a fiada, a partir da fundação, com peças de " + o(0.9, 2, "m") + " e junta de 1,5 cm. A primeira fiada começa inteira e as seguintes começam em meia peça ou recorte, de modo que nenhuma junta vertical fique alinhada com a da fiada de baixo. O transpasse mínimo exigido é de " + q(M.transpasseMin) + " da peça (Diretriz SiNAT 019); a junta é afastada ao menos 15 cm do canto de todo vão, e o canto de vão é feito com peça em L. Nos cantos e encontros em T a amarração alterna a cada fiada; o T recebe grampo de ligação a cada fiada, ancorado " + o(M.ancoragemLigacao * 100, 0, "cm") + " no mínimo.</p>";
Ea += O("Paginação por parede e validação da amarração", ["Parede", "Esp. (cm)", "Fiadas", "Peças", "Inteira / meia / recorte / em L", "Placas p/ compra", "Menor transpasse obtido", "Mínimo exigido", "Validação"], Ba, { cls: "compacta", num: [1, 2, 3, 5, 6, 7], larg: ["17%", "5%", "6%", "6%", "15%", "8%", "17%", "10%", "16%"] });
if (Ca.length) Ea += P("erro", "Problemas de paginação", Ca);
if (Da.length) Ea += P("alerta", "Avisos da paginação", Da);
var Fa = i(F.porEspessura);
if (Fa.length) Ea += O("Consolidado das peças por espessura (a comprar = placas inteiras após o plano de corte)", ["Espessura (cm)", "Peças", "Placas p/ compra", "Área (m²)", "Peso das peças (kg)", "Inteira", "Meia", "Recorte", "Em L"], Fa.map(function (Ia) { return [o(Ia.espessura, 0), o(Ia.pecas, 0), o(Ia.placasCompra, 0), o(Ia.area, 2), o(Ia.peso, 0), o(Ia.inteira, 0), o(Ia.meia, 0), o(Ia.recorte, 0), o(Ia["recorte-L"], 0)]; }), { cls: "compacta", num: [0, 1, 2, 3, 4, 5, 6, 7, 8] });
var Ga = i(F.aco);
var Ha = H.length > 0 && H.every(function (Ia) { var Ja = j(j(Ia.pag).quant); return Ja.acoConstrutivo === false; });
if (h(G.pecas)) Ea += O("Totais da obra", ["Item", "Quantidade"], [
["Peças assentadas", o(G.pecas, 0)], ["Placas inteiras a comprar", o(G.placasCompra, 0)], ["Concreto de preenchimento", o(G.concretoM3, 2, "m³")],
[Ha ? "Aço (armadura calculada, CA-50 e estribos)" : "Aço (armadura construtiva do motor executivo, CA-50 e estribos)", o(G.acoKg, 1, "kg") + (Ga.length ? " — " + Ga.map(function (Ia) { return "φ" + l(Ia.bitola, Ia.bitola % 1 ? 1 : 0) + ": " + l(Ia.kg, 1) + d + "kg"; }).join("; ") : "")],
["Argamassa de assentamento (estimada)", o(G.argamassaM3, 2, "m³")], ["Peso total das paredes", o(G.pesoTotalKg, 0, "kg")]
], { cls: "ficha", larg: ["46%", "54%"] }) +
(Ha ? '<p class="ref">O aço dos quantitativos é a armadura calculada nas seções 9 a 11 (contraverga e porta-estribo seguem construtivos); na compra, vale o detalhamento das pranchas.</p>'
: '<p class="ref">O aço dos quantitativos é a armadura construtiva do motor executivo (2 barras por elemento); a armadura calculada nas seções 9 a 11 prevalece onde for maior e deve ser conferida contra o detalhamento antes da compra.</p>');
return Ea;
}
function ja() {
var Ba = "";
var Ca = i(y.pendencias), Da = i(y.erros), Ea = i(y.avisos);
Ba += Ca.length ? P("alerta", "Pendências (" + Ca.length + ")", Ca.map(function (Fa) { return k(Fa.texto || Fa); }), "O cálculo não pode ser dado como definitivo enquanto estes itens estiverem abertos:") : "<p>Nenhuma pendência.</p>";
Ba += Da.length ? P("erro", "Erros do cálculo (" + Da.length + ")", Da.map(k), "Itens que o motor de cálculo não atende; resolver antes da emissão para obra:") : P("neutra", "Erros do cálculo", [], "Nenhum erro registrado.");
Ba += Ea.length ? P("alerta", "Avisos (" + Ea.length + ")", Ea.map(k)) : "";
Ba += P("neutra", "Parâmetros estimados (editáveis)", [
"Resistência do painel: ensaio simulado RA pelos materiais da peça (seção 7); o ensaio do fabricante, quando informado, substitui os valores simulados.",
"Consumo de argamassa de assentamento, consumo do tratamento de juntas (selador, argamassa AC-III, tela) e produtividade de assentamento (fiadas por dia): o fabricante ainda não publicou; os valores do motor executivo estão marcados como estimados.",
"Pesos das peças: tabela de franqueado (38 / 45 / 50 / 62 kg); confirmar com a fábrica."]);
return Ba;
}
function ka() {
var Ba = i(y.memoria), Ca = "<p>Passo a passo do motor de cálculo, na ordem em que foi executado. Cada passo traz a fórmula, os valores, o resultado e a norma de origem.</p>";
if (!Ba.length) return Ca + "<p>Memória não informada no resultado.</p>";
Ca += O("Memória de cálculo", ["Nº", "Passo", "Fórmula", "Valores", "Resultado", "Referência"],
Ba.map(function (Fa, Ga) { return [k("15." + (Ga + 1)), k(Fa.passo || ""), '<span class="eq">' + k(Fa.formula || "") + "</span>", k(Fa.valores || "—"), k(Fa.resultado || "—"), T(Fa.referencia || "")]; }),
{ cls: "compacta", larg: ["5%", "15%", "29%", "13%", "19%", "19%"] });
var Da = [];
function Ea(Fa) { if (Fa && Fa.ref && Da.indexOf(Fa.ref) < 0) Da.push(Fa.ref); }
H.forEach(function (Fa) {
i(Fa.vergas).forEach(function (Ga) { Ea(Ga.flexao); Ea(Ga.cisalhamento); Ea(Ga.flecha); });
if (Fa.cinta) { Ea(Fa.cinta.flexao); Ea(Fa.cinta.cisalhamento); Ea(Fa.cinta.flecha); }
i(Fa.pilaretes).forEach(function (Ga) { Ea(Ga.flexao); Ea(Ga.cisalhamento); Ea(Ga.combos && Ga.combos.sec); if (Ga.ref && Da.indexOf(Ga.ref) < 0) Da.push(Ga.ref); });
});
if (Da.length) Ca += "<h3>Métodos usados nas verificações (seções 9 a 11)</h3><ul>" + Da.map(function (Fa) { return "<li>" + T(Fa) + "</li>"; }).join("") + "</ul>";
return Ca;
}
var la = [
{ id: "identificacao", titulo: "Identificação", f: V }, { id: "objeto", titulo: "Objeto e sistema construtivo", f: W }, { id: "normas", titulo: "Normas", f: Z },
{ id: "modelo", titulo: "Modelo estrutural e hipóteses", f: _ }, { id: "materiais", titulo: "Materiais", f: $ }, { id: "acoes", titulo: "Ações", f: aa },
{ id: "ensaio", titulo: "Ensaio simulado do painel", f: ba }, { id: "painel", titulo: "Verificação do painel por parede", f: ca }, { id: "vergas", titulo: "Vergas", f: da }, { id: "cintas", titulo: "Cintas de respaldo", f: ea },
{ id: "pilaretes", titulo: "Pilaretes", f: fa }, { id: "fundacao", titulo: "Fundação", f: ga }, { id: "paginacao", titulo: "Paginação e amarração", f: ia },
{ id: "pendencias", titulo: "Pendências, avisos e erros", f: ja }, { id: "memoria", titulo: "Memória de cálculo passo a passo", f: ka }
];
var ma = { objeto: 0, ensaio: 1, painel: 1, vergas: 1, pilaretes: 1, fundacao: 0, paginacao: 1, memoria: 1 };
var na = la.map(function (Ba, Ca) {
var Da;
try { Da = Ba.f(); } catch (Ea) { A.push("Seção " + (Ca + 1) + " (" + Ba.titulo + ") não gerada: " + String(Ea && Ea.message || Ea)); Da = P("erro", "Seção não gerada", [], k(String(Ea && Ea.message || Ea))); }
return '<section class="sec' + (ma[Ba.id] ? "" : " cont") + '" id="sec-' + Ba.id + '"><h2><span class="num">' + (Ca + 1) + "</span>" + k(Ba.titulo) + "</h2>" + Da + "</section>";
}).join("");
var oa = I.nome || "[OBRA]";
var pa = (K.nome || K.crea) ? ((K.abrev ? K.abrev + " " : "") + (K.nome || "")).trim() + (K.crea ? " — " + (K.conselho || "CREA") + " " + K.crea : "") : "[RESPONSÁVEL TÉCNICO — CREA]";
var qa = { topoE: oa + " — Alvenaria Blocok", topoD: "Memorial de cálculo" + (J.numero ? " " + J.numero : "") + (J.revisao ? " " + J.revisao : ""), rodE: (K.empresa || "RA Engenharia") + " · Resp. técnico: " + pa };
var ra = y.ok ? "" : '<div class="caixa erro"><div class="cx-t">Cálculo com erros</div>O cálculo tem itens não atendidos; este memorial não libera a execução.</div>';
var sa = c ? c.logoPreto : null;
var ta = sa ? '<div class="wmk" data-marca="blocok" style="background-image:url(' + sa + ')"></div>' : "";
var ua = sa ? '<div class="logos"><b style="color:#00406A;font-size:11pt">' + k(K.empresa || "RA Engenharia") + '</b><img src="' + sa + '" alt="Blocok Paredes Prontas"></div>' : "";
var va = '<div class="capa">' + ua + '<div class="capa-faixa"><span class="f1"></span><span class="f2"></span><span class="f3"></span></div>' +
'<div class="sobre">Memorial de cálculo</div><h1>Edificação em painéis Blocok</h1><div class="sub">' + p(I.nome) + " — " + H.length + " paredes, pilaretes, vergas e cintas de concreto armado" + "</div>" + ra +
'<div class="sumario"><h3>Sumário</h3><ol class="sum">' + la.map(function (Ba, Ca) { return '<li><a href="#sec-' + Ba.id + '"><span class="sn">' + (Ca + 1) + "</span>" + k(Ba.titulo) + "</a></li>"; }).join("") + "</ol></div></div>";
var wa = '<div class="assin-grade"><div class="assin"><div class="assin-linha"></div><div>' + (K.nome ? k(pa) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') + '</div><div class="ref">Responsável técnico</div></div>' +
'<div class="assin"><div class="assin-linha"></div><div>' + p(I.cliente) + '</div><div class="ref">Contratante</div></div></div>';
var xa = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — BlocokMemorial"><title>' + k("Memorial de cálculo — " + oa) + "</title><style>" + w(qa) + "</style></head><body>" + ta + va + na + wa + "</body></html>";
var ya = xa.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
var za = ya.match(new RegExp(g.source, "gi"));
if (za) {
A.push("O memorial continha " + za.length + " valor(es) indefinido(s) (" + za.slice(0, 5).join(", ") + "), trocado(s) por “[valor indefinido]”.");
xa = xa.replace(/(>[^<]*?)\b(undefined|NaN|null|Infinity)\b/gi, function (Ba, Ca) { return Ca + '<span class="ph">[valor indefinido]</span>'; });
var Aa = 0;
while (new RegExp(g.source, "i").test(xa.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ")) && Aa++ < 50) xa = xa.replace(/(>[^<]*?)\b(undefined|NaN|null|Infinity)\b/gi, function (Ba, Ca) { return Ca + '<span class="ph">[valor indefinido]</span>'; });
}
i(y.avisos).forEach(function (Ba) { A.push(Ba); });
return { ok: true, html: xa, secoes: la.map(function (Ba, Ca) { return { id: Ba.id, numero: Ca + 1, titulo: Ba.titulo }; }), avisos: A };
}
return { gerar: x };
});
