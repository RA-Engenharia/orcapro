/*RA:3c14568c8bc2aed28e4c0766c62be1c1:e38fa640e703912ba09b242530f55d6d*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c(z) { return typeof z === "number" && isFinite(z); }
function d(z, A) { if (z == null || z === "") return A; var B = Number(z); return isFinite(B) ? B : A; }
function e(z) { return Array.isArray(z) ? z : []; }
function f(z) { return z && typeof z === "object" && !Array.isArray(z) ? z : {}; }
var g = String.fromCharCode(160), h = "−", i = [];
function j(z, A) {
if (!c(z)) return "—";
A = A == null ? 2 : A;
var B = Math.abs(z).toFixed(A), C = B.split("."), D = C[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (z < 0 && Number(B) !== 0 ? h : "") + D + (A ? "," + C[1] : "");
}
function k(z, A, B) { return j(z, A) + g + B; }
function l(z) { return String(z == null ? "" : z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var m = /(^|[^A-Za-z_\u00C0-\u024F])([tbh])([fw])(s|i|1|2)?(?![A-Za-z0-9_\u00C0-\u024F])/g;
function n(z) { return String(z == null ? "" : z).replace(m, function (A, B, C, D, E) { return B + C + "<sub>" + D + (E || "") + "</sub>"; }); }
function o(z, A) { var B = String(z == null ? "" : z); if (/\b(undefined|NaN|null|Infinity)\b/.test(B)) { i.push((A || "texto") + ": " + B.slice(0, 120)); B = B.replace(/\b(undefined|NaN|null|Infinity)\b/g, "[valor indefinido]"); } return l(B); }
function p(z, A) { var B = z == null ? "" : String(z).trim(); return B ? l(B) : '<span class="ph">[' + l(A) + "]</span>"; }
function q(z, A, B) {
B = B || {};
return '<table class="t' + (B.cls ? " " + B.cls : "") + '">' + (B.legenda ? "<caption>" + B.legenda + "</caption>" : "") + "<thead><tr>" + z.map(function (C) { var D = typeof C === "object"; return "<th" + (D && C.n ? ' class="n"' : "") + ">" + (D ? C.t : C) + "</th>"; }).join("") + "</tr></thead><tbody>" +
A.map(function (C) { var D = C.c || C; return "<tr" + (C.cls ? ' class="' + C.cls + '"' : "") + ">" + D.map(function (E, F) { var G = z[F], H = typeof G === "object" && G.n; return "<td" + (H ? ' class="n"' : "") + ">" + (E == null ? "" : E) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
function r(z, A) { return '<div class="caixa' + (A ? " alerta" : "") + '">' + z + "</div>"; }
function s(z) { return z.info ? '<span class="info">informativo</span>' : (z.ok ? '<span class="ok">atende</span>' : '<span class="falha">não atende</span>'); }
function t(z) { var A = function (C) { return (C < 10 ? "0" : "") + C; }; if (z instanceof Date) return A(z.getDate()) + "/" + A(z.getMonth() + 1) + "/" + z.getFullYear(); if (z) return String(z); var B = new Date(); return A(B.getDate()) + "/" + A(B.getMonth() + 1) + "/" + B.getFullYear(); }
var u = { vertical: "Tanque vertical cilíndrico de fundo plano", horizontal: "Tanque horizontal cilíndrico sobre selas", elevado: "Reservatório elevado sobre torre metálica" };
function v(z, A) {
i = [];
A = A || {};
if (!z || !z.ok || !z.par || !z.quantitativo) return { ok: false, motivo: "O memorial sai de um cálculo de tanque que fechou." };
var B = z.par, C = f(z.geometria), D = f(z.quantitativo), E = f(A.obra), F = f(A.empresa), G = f(A.responsavel), H = f(A.imagens), I = A.revisao || "R00", J = t(A.data);
var K = E.nome || "Obra", L = [], M = [], N = 0, O = 0, P = b("MetalTanque", "./metaltanque.js"), Q = b("AcoIsopletas", "./acoisopletas.js");
function R(wa, xa) { N++; return '<figure class="fig">' + wa + "<figcaption>Figura " + N + " — " + xa + "</figcaption></figure>"; }
function S(wa) { O++; return "Tabela " + O + " — " + wa; }
function T(wa, xa, ya) { M.push({ id: wa, titulo: xa, html: ya }); }
var U = B.nome || u[B.tipo], V = B.tipo === "horizontal" ? "Ø " + k(C.D, 2, "m") + " × " + k(C.L, 2, "m") : "Ø " + k(C.D, 2, "m") + " × " + k(C.H, 2, "m") + (B.tipo === "elevado" ? " sobre torre de " + k(B.alturaTorre, 1, "m") : "");
var W = P && P.esquema ? P.esquema(z) : "";
var X = z.aprovado ? '<span class="ok">aprovado — todas as verificações feitas atendem</span>' : (z.situacaoTexto ? '<span class="falha">' + l(z.situacaoTexto) + "</span>" : '<span class="falha">NÃO APROVADO — ' + (z.falhas + e(z.problemas).length) + " pendência(s) de cálculo</span>");
T("objeto", "Objeto, escopo e premissas",
"<p>Este memorial apresenta o cálculo do " + l(u[B.tipo].toLowerCase()) + (B.nome ? " <b>" + l(B.nome) + "</b>" : "") + " (" + l(V) + "), para armazenamento atmosférico de <b>" + l(z.produto.nome.toLowerCase()) + "</b> (densidade relativa G = " + j(z.produto.G, 2) + "). " +
(B.tipo === "horizontal" ? "O costado é dimensionado pela tensão circunferencial do líquido com o tanque cheio, os tampos planos pela flexão de placa e as selas pelo método de Zick; o vento pela NBR 6123 a partir do endereço da obra (tombamento transversal com o tanque vazio); as cargas por sela para a fundação; e os meios de acesso pela NR-12 (Anexo III).</p>"
: "O costado é dimensionado anel por anel pelo método de um pé da API 650 (condição de projeto com o produto e a corrosão, e condição de teste hidrostático com água), com a espessura mínima construtiva por diâmetro e o limite de espessura do aço; o fundo, o teto, a junção teto-costado e as aberturas pela mesma norma; o vento pela NBR 6123 a partir do endereço da obra; a estabilidade ao tombamento e ao deslizamento, a ancoragem e as cargas na fundação" + (B.tipo === "elevado" ? "; o fundo da cuba sobre a grelha e a torre (pórtico espacial)" : "") + "; e os meios de acesso pela NR-12 (Anexo III).</p>") +
"<p>Unidades: m, mm, kN, kN·m, kPa e MPa. Os esforços na fundação são <b>característicos</b>, por caso, para o projeto de fundação. O que o cálculo não cobre está listado na seção de itens não verificados — nenhum item é dado como atendido sem verificação.</p>" +
q(["Item", "Valor"], [
["Tipo", l(u[B.tipo])], ["Produto", l(z.produto.nome) + " — G = " + j(z.produto.G, 2) + (z.produto.inflamavel ? " (inflamável)" : (z.produto.combustivel ? " (combustível)" : ""))],
["Dimensões", l(V) + (C.HD ? " — H/D = " + j(C.HD, 2) : "")], ["Volume nominal / útil", k(D.volumeNominal, 1, "m³") + " / " + k(D.volumeUtil, 1, "m³")],
["Aço do costado", l(B.aco) + " (fy = " + j(z.aco.fy, 0) + " MPa, fu = " + j(z.aco.fu, 0) + " MPa)"], ["Sobreespessura de corrosão", "costado " + k(B.CA, 1, "mm") + (B.CAfundo != null ? ", fundo " + k(B.CAfundo, 1, "mm") : "") + (B.CAteto != null ? ", teto " + k(B.CAteto, 1, "mm") : "")],
["Peso de aço", k(D.pesos.total, 0, "kg")], ["Situação", X]
], { legenda: S("Resumo do tanque") }) +
(H.perspectiva ? R('<img src="' + l(H.perspectiva) + '" alt="Perspectiva">', "Perspectiva do tanque no modelo") : (W ? R(W, "Esquema do tanque: anéis do costado (espessura em mm), teto, anéis de contraventamento, nível de projeto e planta") : "")));
var Y = e(z.normas).map(function (wa) { return [l(wa.id), l(wa.titulo), l(wa.edicao), l(wa.usada) + (wa.conferir ? ' <span class="ph">(conferir)</span>' : "")]; });
T("normas", "Normas e edições", q(["Norma", "Título", "Edição vigente", "Edição / uso neste cálculo"], Y, { legenda: S("Normas aplicadas") }) +
'<p class="nota">As fórmulas da API 650 foram conferidas no texto oficial da 11ª edição (2007, com o adendo 3 de 2011), público por estar incorporado ao 49 CFR 195 dos EUA; a edição vigente é a 14ª (2025) — cada item marcado "conferir" deve ser confirmado nela. A NBR 6123 usada é o texto de 1988 da biblioteca técnica (o mapa de isopletas é o mesmo na edição de 2023).</p>' +
(z.produto && (B.produto === "agua" || B.produto === "agua-potavel") ? '<p class="nota">Tanque de água: no Brasil não há norma específica de tanque metálico para água; os fabricantes usam a API 650 (inteira ou em parte) ou a AWWA D100. Este cálculo segue a API 650, com a AWWA D100 como referência.</p>' : "") +
(e(z.normas).some(function (wa) { return wa.id === "NR-13"; }) ? '<p class="nota">NR-13 (texto atualizado 2023): tanque metálico de armazenamento de fluido inflamável ou combustível com Ø externo acima de 3 m e mais de 20.000 L está no escopo da norma desde 04/07/2026 (Portaria MTP 1.846/2022) — inspeção inicial, periódica e pós-construção (a NR cita a API 653) são obrigações do proprietário.</p>' : ""));
var Z = z.costado && z.costado.Sd ? z.costado : null;
T("materiais", "Produto e materiais",
q(["Material", { t: "fy (MPa)", n: 1 }, { t: "fu (MPa)", n: 1 }, { t: "Sd (MPa)", n: 1 }, { t: "St (MPa)", n: 1 }, "Fonte"], [[l(B.aco), j(z.aco.fy, 0), j(z.aco.fu, 0), Z ? j(Z.Sd, 1) : "—", Z && Z.St ? j(Z.St, 1) : "—", l(z.aco.fonte)]], { legenda: S("Aço do costado e tensões admissíveis (API 650, 5.6.2: Sd = mín(2/3·fy; 2/5·fu), St = mín(3/4·fy; 3/7·fu))") }) +
"<p>Peso específico do aço 78,5 kN/m³ (7.850 kg/m³). Água: 9,81 kN/m³; produto: 9,81·G kN/m³. Chapas em espessuras comerciais (" + l(e(b("AcoTanque", "./acotanque.js") ? b("AcoTanque", "./acotanque.js").espessuras() : []).map(function (wa) { return j(wa, wa % 1 ? 2 : 0); }).join("; ")) + " mm — conferir com o fornecedor).</p>" +
(z.produto.inflamavel || z.produto.combustivel ? r("<b>Produto " + (z.produto.inflamavel ? "inflamável" : "combustível") + ":</b> o arranjo, as distâncias, a bacia de contenção, o respiro de emergência e o aterramento seguem a ABNT NBR 17505 e a NR-20 — não verificados neste memorial.", true) : ""));
if (B.tipo !== "horizontal") {
var _ = e(z.costado.aneis).map(function (wa) { return [String(wa.i), j(wa.largura, 3), j(wa.z0, 3), j(wa.Hl, 3), j(wa.td, 2), j(wa.tt, 2), j(wa.tmin, 1), "<b>" + j(wa.t, 2) + "</b>", l(wa.governa), j(wa.massa, 0)]; });
T("geometria", "Geometria e costado",
q(["Item", "Valor"], [["Diâmetro nominal (linha média do 1º anel)", k(C.D, 3, "m")], ["Altura do costado", k(C.H, 3, "m") + " (" + z.costado.n + " anéis de chapa de " + k(B.larguraChapa, 2, "m") + ")"], ["Nível de projeto do líquido", k(C.nivel, 3, "m") + " (borda livre " + k(B.bordaLivre, 2, "m") + ")"], ["Fundo morto (até a saída)", k(B.hMorto, 2, "m")], ["Teto", l(z.teto.rotulo) + (z.teto.flecha ? " — flecha " + k(z.teto.flecha, 3, "m") : "")]], { legenda: S("Geometria") }) +
q(["Anel", { t: "Largura (m)", n: 1 }, { t: "Cota do pé (m)", n: 1 }, { t: "H líquido (m)", n: 1 }, { t: "td (mm)", n: 1 }, { t: "tt (mm)", n: 1 }, { t: "tmín (mm)", n: 1 }, { t: "t adotada (mm)", n: 1 }, "Governa", { t: "Massa (kg)", n: 1 }], _, { legenda: S("Costado anel por anel — método de um pé (API 650, 5.6.3.2)"), cls: "compacta" }) +
"<p>Fundo: chapa de " + k(z.fundo.t, 1, "mm") + " (" + l(z.fundo.ref) + "); " + (z.fundo.anular ? "anel anular de " + k(z.fundo.anular.t, 1, "mm") + " com largura de " + k(z.fundo.anular.largura * 1000, 0, "mm") : "sem anel anular") + "; inclinação " + l(z.fundo.inclinacao) + ". Cantoneira de topo " + l(z.teto.cantoneira.nome) + ".</p>");
} else {
T("geometria", "Geometria e costado", q(["Item", "Valor"], [["Diâmetro", k(C.D, 3, "m")], ["Comprimento do costado", k(C.L, 3, "m")], ["Costado", k(z.costado.aneis[0].t, 1, "mm")], ["Tampos planos", k(z.costado.tampo, 1, "mm")], ["Selas", z.selas.n + " de " + z.selas.angulo + "°, largura " + k(z.selas.b, 2, "m") + ", a " + k(z.selas.A, 3, "m") + " dos tampos; carga por sela " + k(z.selas.Q, 1, "kN")]], { legenda: S("Geometria") }));
}
var $ = f(z.vento), aa = f($.tanque), ba = "";
if (Q && Q.svgMapa && c($.lat) && c($.lon)) { try { ba = Q.svgMapa($.lat, $.lon, { zoomKm: 600 }); } catch (wa) { ba = ""; } }
T("vento", "Ação do vento (NBR 6123)",
"<p>" + o($.v0Info && $.v0Info.texto ? $.v0Info.texto : "V0 = " + j($.v0, 0) + " m/s.", "V0") + "</p>" +
'<p class="nota">Edição: a NBR 6123 vigente é a de 2023 (versão corrigida 2025), mas a biblioteca técnica só tem o texto de 1988. O S3 usado é o da edição de ' + l($.edicaoS3 || "1988") + '; o mapa de isopletas, o S1 e o S2 são os de 1988, com os mesmos valores na de 2023; o coeficiente de arrasto do cilindro (Tabela 10) é o de 1988 e falta conferir na de 2023: a força do vento muda na mesma proporção dele.</p>' +
(ba ? R(ba, "Mapa de isopletas da NBR 6123 com a posição da obra") : "") +
q(["Parâmetro", "Valor", "Referência"], [
["V0", k($.v0, 1, "m/s"), "NBR 6123, 5.1 e Figura 1"], ["S1 (topografia)", j($.s1, 3), o($.s1Texto || "5.2", "S1")], ["S2 (rugosidade e altura)", "categoria " + l($.categoria) + ", classe " + l($.classe), "5.3 e Tabela 1"], ["S3 (estatístico)", j($.S3, 2), $.edicaoS3 === "2023" ? "NBR 6123:2023, 5.4 e Tabela 4" : "NBR 6123:1988, 5.4 e Tabela 3"],
["Vk no topo", k(aa.vkTopo, 2, "m/s"), "4.2"], ["Ca (cilindro)", j(aa.Ca && aa.Ca.Ca, 2) + " — " + o(aa.Ca && aa.Ca.texto, "Ca"), "6.3 e Tabela 10"], ["Força horizontal total", k(aa.F, 1, "kN"), "6.3.6"], B.tipo === "horizontal" ? ["Momento de tombamento transversal", k(aa.Mw, 1, "kN·m"), "Fa × altura do eixo (tanque vazio)"] : ["Momento na base do costado", k(aa.Mw, 1, "kN·m"), "inclui a sucção no teto (API 650, 5.2.1-k)"]
], { legenda: S("Vento") }));
var ca = e(z.verificacoes).map(function (wa, xa) {
return "<h3>" + (xa + 1) + ". " + n(o(wa.nome, "verificação")) + " — " + s(wa) + "</h3><p class=\"nota\">" + n(o(wa.item, "item")) + (wa.conferir ? ' <span class="ph">(conferir na edição vigente)</span>' : "") + "</p>" +
q(["Passo", "Fórmula / critério", "Valor"], e(wa.passos).map(function (ya) { return [n(o(ya.rotulo, wa.nome)), '<span class="eq">' + n(o(ya.formula, wa.nome)) + "</span>", "<b>" + n(o(ya.valor, wa.nome)) + "</b>"]; }), { cls: "compacta" }) +
(c(wa.razao) && !wa.info ? '<p class="nota">Razão solicitante/resistente = ' + j(wa.razao, 3) + "</p>" : "");
}).join("");
var da = e(z.verificacoes).filter(function (wa) { return wa.ok && !wa.info; }).length, ea = e(z.verificacoes).filter(function (wa) { return !wa.ok && !wa.info; }).length;
T("verificacoes", "Verificações passo a passo", "<p>" + da + " verificação(ões) atendem" + (ea ? ", <span class=\"falha\">" + ea + " não atende(m)</span>" : "") + ". Razão máxima " + j(z.razao, 3) + (z.governante ? " (" + o(z.governante, "governante") + ")" : "") + ".</p>" + ca +
(e(z.problemas).length ? r("<b>Problemas e soluções propostas:</b><ul>" + z.problemas.map(function (wa) { return "<li>" + o(wa.texto, "problema") + " → " + e(wa.solucoes).map(function (xa) { return o(xa.texto, "solução"); }).join("; ") + "</li>"; }).join("") + "</ul>", true) : ""));
if (z.estabilidade) {
var fa = z.estabilidade, ga = fa.chumbadores;
T("estabilidade", "Estabilidade e ancoragem", q(["Item", "Valor"], [["MDL (costado)", k(fa.MDL, 1, "kN·m")], ["MDLR (teto)", k(fa.MDLR, 1, "kN·m")], ["MF (líquido)", k(fa.MF, 1, "kN·m")], ["Mw (vento)", k(fa.Mw, 1, "kN·m")],
["Critério 1 / 2 (API 650, 5.11.2)", (fa.criterio1 ? "atende" : "não atende") + " / " + (fa.criterio2 ? "atende" : "não atende")], ["Deslizamento (atrito 0,40)", fa.deslizamento ? "atende" : "não atende"],
["Ancoragem", ga ? ga.n + " chumbadores " + l(ga.nome) + " (" + l(ga.aco) + ") no círculo de " + k(ga.dc, 2, "m") + " — tração " + k(ga.tB, 1, "kN") + " por chumbador" : "não necessária"]], { legenda: S("Estabilidade ao vento") }));
}
if (z.torre) {
var ha = z.torre;
T("torre", "Torre do reservatório elevado", q(["Item", "Valor"], [["Pilares", ha.pilares + " × " + l(ha.pilar) + " (raio no topo " + k(ha.raioTopo, 2, "m") + ", na base " + k(ha.raioBase, 2, "m") + ")"], ["Painéis", ha.paineis + " de " + k(ha.hPainel, 2, "m") + " com diagonais " + l(ha.diagonal) + " em X"], ["Grelha do fundo", l(ha.viga)],
["Peso total na torre (água + aço)", k(ha.Wtotal, 1, "kN")], ["Momento do vento na base", k(ha.M, 1, "kN·m")], ["Pilar mais carregado / arrancamento", k(ha.Nmax, 1, "kN") + " / " + k(ha.Nmin, 1, "kN")]], { legenda: S("Torre (equilíbrio de painel)") }));
}
var ia = f(z.fundacao), ja = [];
if (ia.G && ia.G.linha != null) ja.push(["G — peso próprio", k(ia.G.linha, 2, "kN/m") + " no anel; fundo " + k(ia.G.fundo, 3, "kPa") + (ia.G.colunaCentral ? "; coluna central " + k(ia.G.colunaCentral, 1, "kN") : ""), k(ia.G.total, 1, "kN")]);
else if (ia.G) ja.push(["G — peso próprio", "", k(ia.G.total, 1, "kN")]);
if (ia.L) ja.push(["L — líquido de projeto", ia.L.pressao != null ? k(ia.L.pressao, 2, "kPa") + " sobre o fundo" : "", k(ia.L.total, 1, "kN")]);
if (ia.T) ja.push(["T — teste hidrostático", k(ia.T.pressao, 2, "kPa") + " sobre o fundo", k(ia.T.total, 1, "kN")]);
if (ia.W) ja.push(["W — vento", "M = " + k(ia.W.M, 1, "kN·m") + ", V = " + k(ia.W.V, 1, "kN") + (ia.W.linhaMax != null ? "; ±" + k(ia.W.linhaMax, 2, "kN/m") + " no anel" : ""), ""]);
if (ia.chumbadores) ja.push(["Chumbadores", ia.chumbadores.n + " no círculo de " + k(ia.chumbadores.dc, 2, "m") + "; tração " + k(ia.chumbadores.tracao, 1, "kN") + ", cortante " + k(ia.chumbadores.cortante, 1, "kN") + " por chumbador", ""]);
if (ia.porPilar) ja.push(["Por pilar (pior)", "compressão " + k(ia.porPilar.compressao, 1, "kN") + "; tração " + k(ia.porPilar.tracao, 1, "kN") + "; cortante " + k(ia.porPilar.cortante, 1, "kN"), ""]);
if (ia.porSela) ja.push(["Por sela", "vertical " + k(ia.porSela.vertical, 1, "kN") + "; horizontal (vento) " + k(ia.porSela.horizontalVento, 1, "kN"), ""]);
T("fundacao", "Cargas na fundação", q(["Caso", "Distribuição", { t: "Total", n: 1 }], ja, { legenda: S("Cargas características por caso — base " + l(ia.tipo || "")) }) + "<p>" + o(ia.nota, "fundação") + "</p>");
var ka = f(z.acessorios);
T("acessorios", "Acessórios e meios de acesso", q(["Acessório", { t: "Massa (kg)", n: 1 }, { t: "Pintura (m²)", n: 1 }], e(ka.itens).map(function (wa) { return [o(wa.nome, "acessório"), j(wa.massa, 1), j(wa.area, 1)]; }), { legenda: S("Acessórios gerados com o tanque") }) +
"<p>Meios de acesso pela NR-12, Anexo III: guarda-corpo com travessão superior de 1,10 m, intermediário a 0,70 m e rodapé de 0,20 m (item 7); escada de marinheiro com gaiola acima de 3,50 m, a partir de 2,00 m do piso, degraus a 0,30 m, largura 0,45 m (itens 13 e 13.1); escada de degraus sem espelho com 600 ≤ g + 2h ≤ 660 mm e plataforma de descanso a cada 3,00 m (item 11). A NR-12 é adotada por analogia (item 1.2), a favor da segurança.</p>" +
q(["Bocal", "DN", "Posição"], e(ka.bocais).map(function (wa) { return [l(wa.nome), String(wa.dn), wa.onde === "teto" ? "teto" : "costado, cota " + k(d(wa.cota, 0), 2, "m")]; }), { legenda: S("Bocais (diâmetros de partida — o processo define a vazão)") }));
var la = e(z.aberturas && z.aberturas.lista), ma = D.planoChapas, na = D.mapaSoldas;
if (la.length || ma) {
T("fabricacao", "Aberturas, plano de chapas e soldas",
(la.length ? q(["Abertura", "DN / NPS", "Posição", "Furo (mm)", "Chapa de reforço", { t: "A exigida (mm²)", n: 1 }, { t: "A disponível (mm²)", n: 1 }, "Situação"], la.map(function (wa) {
return [l(wa.nome), String(wa.dn) + " / " + wa.nps, wa.onde === "teto" ? "teto" : "anel " + wa.anel + ", " + k(wa.cota, 3, "m") + ", " + j(wa.ang, 0) + "°", j(wa.furo, 0), wa.reforco ? "Ø " + j(wa.reforco.Do, 0) + " × " + j(wa.reforco.t, 1) + " mm, filete " + wa.reforco.solda + " mm" : "não precisa", wa.Areq ? j(wa.Areq, 0) : "—", wa.Adisp ? j(wa.Adisp, 0) : "—", wa.ok ? '<span class="ok">atende</span>' : '<span class="falha">não atende</span>'];
}), { legenda: S("Aberturas: reforço (API 650, 5.7.2; teto 5.8 e Tabelas 5-13a/5-14a) e afastamentos (5.7.3) — o cálculo de cada uma está nas verificações"), cls: "compacta" }) : "") +
(ma ? q(["Anel", { t: "t (mm)", n: 1 }, { t: "Chapas", n: 1 }, { t: "Comprimento (mm)", n: 1 }, { t: "Sobra por chapa (mm)", n: 1 }, { t: "Defasagem (°)", n: 1 }], ma.aneis.map(function (wa) { return [String(wa.i), j(wa.t, 1), String(wa.n), j(wa.comprimento * 1000, 0), j(wa.sobra * 1000, 0), j(wa.defasagem, 2)]; }), { legenda: S("Plano de chapas do costado — chapas de " + j(ma.comprimentoComercial * 1000, 0) + " mm (" + l(ma.fonte) + "); juntas verticais defasadas ≥ 5·t (API 650, 5.1.5.2-b)") }) : "") +
(na ? q(["Tipo de junta", { t: "Comprimento (m)", n: 1 }, "Onde"], na.tipos.map(function (wa) { return [l(wa.tipo), j(wa.m, 1), o(wa.itens.slice(0, 4).join("; ") + (wa.itens.length > 4 ? "…" : ""), "solda")]; }).concat([{ c: ["Total", j(na.total, 1), ""], cls: "tot" }]), { legenda: S("Mapa de soldas (comprimento por tipo de junta — estimativa pela geometria)") }) : ""));
}
var oa = f(D.pesos), pa = Object.keys(oa).filter(function (wa) { return wa !== "total" && c(oa[wa]) && oa[wa] > 0; }).map(function (wa) { return [l({ costado: "Costado", fundo: "Fundo", teto: "Teto (chapas)", estruturaTeto: "Estrutura do teto", cantoneira: "Cantoneira de topo", aneisVento: "Anéis de contraventamento", acessorios: "Acessórios", chumbadores: "Chumbadores", torre: "Torre e grelha", tampos: "Tampos", selas: "Selas", reforcos: "Chapas de reforço" }[wa] || wa), j(oa[wa], 1)]; });
pa.push({ c: ["Total", j(oa.total, 1)], cls: "tot" });
T("quantitativo", "Quantitativo",
q(["Parte", { t: "Peso (kg)", n: 1 }], pa, { legenda: S("Pesos" + (D.pesosFonte ? " — das " + D.pesosFonte + ": o mesmo peso do quantitativo do BIM" : "")) }) +
q(["Item", { t: "t (mm)", n: 1 }, "Chapa (m)", { t: "Qtd.", n: 1 }, { t: "Massa (kg)", n: 1 }, "Obs."], e(D.chapas).map(function (wa) { return [o(wa.item, "chapa"), j(wa.t, 2), j(wa.L, 2) + " × " + j(wa.B, 2), String(wa.qtd), j(wa.massa, 1), o(wa.obs, "chapa")]; }), { legenda: S("Lista de chapas"), cls: "compacta" }) +
q(["Solda", { t: "Comprimento (m)", n: 1 }], e(D.solda).map(function (wa) { return [o(wa.item, "solda"), j(wa.m, 1)]; }).concat([{ c: ["Total", j(D.soldaTotal, 1)], cls: "tot" }]), { legenda: S("Comprimento de solda (estimativa pela geometria)") }) +
q(["Pintura", { t: "Área (m²)", n: 1 }], e(D.pintura).map(function (wa) { return [o(wa.item, "pintura"), j(wa.m2, 1)]; }), { legenda: S("Áreas de pintura — interna " + j(D.pinturaInterna, 1) + " m², externa " + j(D.pinturaExterna, 1) + " m²") }) +
"<p>Volume nominal " + k(D.volumeNominal, 2, "m³") + "; volume útil " + k(D.volumeUtil, 2, "m³") + ".</p>" +
(D.sistemaPintura ? '<p class="nota">Sistema de pintura externa de partida (catálogo industrial): ' + o(D.sistemaPintura.id, "pintura") + (D.sistemaPintura.eps ? ", espessura seca total " + j(D.sistemaPintura.eps, 0) + " µm" : "") + " — ambiente " + o(D.sistemaPintura.ambiente, "pintura") + ".</p>" : ""));
T("decisoes", "Decisões do sistema", q(["Tema", "Decisão", "Motivo"], e(z.decisoes).map(function (wa) { return [o(wa.tema, "decisão"), o(wa.decisao, "decisão"), o(wa.motivo, "decisão")]; }), { legenda: S("O que o sistema decidiu e por quê"), cls: "decisoes" }));
T("pendencias", "Itens não verificados, avisos e pendências de norma",
"<h3>Não verificado neste cálculo</h3><ul>" + e(z.naoVerificado).map(function (wa) { return "<li>não verificado: " + o(wa, "não verificado") + "</li>"; }).join("") + "</ul>" +
"<h3>Avisos</h3>" + (e(z.avisos).length ? "<ul>" + z.avisos.map(function (wa) { return "<li>" + o(wa, "aviso") + "</li>"; }).join("") + "</ul>" : "<p>Nenhum.</p>") +
"<h3>Itens de norma a conferir na edição vigente</h3><ul>" + e(z.pendencias).map(function (wa) { return "<li>" + o(wa, "pendência") + "</li>"; }).join("") + "</ul>" +
"<h3>Conferências internas</h3>@@CONF@@");
T("termo", "Responsabilidade técnica", "<p>Este memorial é parte do projeto do tanque e vale com a ART do responsável técnico. As premissas (produto, densidade, corrosão, nível de projeto, endereço e terreno para o vento) são do projeto e devem ser confirmadas.</p>" +
'<div class="assin"><div class="linha"></div><div>' + p(G.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</div><div>" + p(G.titulo, "TÍTULO PROFISSIONAL") + " — CREA " + p(G.crea, "Nº DO CREA") + "</div><div>ART " + p(A.art, "Nº DA ART") + "</div></div>");
var qa = 0; e(D.chapas).filter(function (wa) { return /^Costado/.test(wa.item); }).forEach(function (wa) { qa += wa.massa; });
if (B.tipo !== "horizontal" && oa.costado && Math.abs(qa - oa.costado) > Math.max(1, oa.costado * 0.005)) L.push("Peso das chapas do costado (" + j(qa, 1) + " kg) diferente do peso do costado (" + j(oa.costado, 1) + " kg).");
i.forEach(function (wa) { L.push("Texto do motor com valor indefinido — " + wa); });
var ra = M.map(function (wa, xa) { return '<section class="sec" id="sec-' + wa.id + '"><h2><span class="num">' + (xa + 1) + "</span>" + l(wa.titulo) + "</h2>" + wa.html + "</section>"; }).join("");
ra = ra.replace("@@CONF@@", L.length ? r("<b>Divergências:</b><ul>" + L.map(function (wa) { return "<li>" + l(wa) + "</li>"; }).join("") + "</ul>", true) : r("Todas as conferências passaram: lista de chapas × peso do costado e textos do cálculo."));
var sa = "Memorial de cálculo — " + U + " — " + K;
var ta = '<section class="capa"><div class="capa-topo">' + (F.logoDataUrl && /^data:image\//.test(F.logoDataUrl) ? '<img class="logo" src="' + l(F.logoDataUrl) + '" alt="Logotipo">' : p("", "LOGOTIPO")) + '<div class="emp"><b>' + p(F.nome, "EMPRESA") + "</b>" + (F.cnpj ? "<br>CNPJ " + l(F.cnpj) : "") + "</div></div>" +
'<div class="faixa"></div><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>' + l(U) + '</h1><div class="obra">' + l(K) + "</div>" + (E.endereco || E.cidade ? '<div class="end">' + l([E.endereco, E.cidade].filter(Boolean).join(" — ")) + "</div>" : "") +
'<div class="arte">' + (H.perspectiva ? '<img src="' + l(H.perspectiva) + '" alt="Perspectiva">' : W) + "</div>" +
q(["Item", ""], [["Cliente", p(E.cliente, "CLIENTE")], ["Tanque", l(V) + " — " + k(D.volumeUtil, 1, "m³") + " úteis de " + l(z.produto.nome.toLowerCase())], ["Situação", X],
["Responsável técnico", p(G.nome, "NOME DO RESPONSÁVEL TÉCNICO") + " — CREA " + p(G.crea, "Nº DO CREA")], ["Revisão / data", l(I) + " — " + l(J)]]) + "</section>";
var ua = '<section class="sum"><h2>Sumário</h2><ol>' + M.map(function (wa, xa) { return '<li><a href="#sec-' + wa.id + '">' + (xa + 1) + ". " + l(wa.titulo) + "</a></li>"; }).join("") + "</ol></section>";
var va = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="OrçaPRO — AcoTanqueMemorial"><title>' + l(sa) + "</title><style>" + x(K, I, F, G, U) + "</style></head><body>" + ta + ua + ra + "</body></html>";
return { ok: true, html: va, titulo: sa, secoes: M.map(function (wa, xa) { return { id: wa.id, numero: xa + 1, titulo: wa.titulo }; }), figuras: N, tabelas: O, avisos: L };
}
function w(z) { return '"' + String(z == null ? "" : z).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ").replace(/</g, "\\3c ") + '"'; }
function x(z, A, B, C, D) {
var E = "font: 7.5pt 'Segoe UI', Helvetica, Arial, sans-serif; color: #5b6774;";
return "@page { size: A4; margin: 20mm 15mm 18mm 20mm; @top-left { content: " + w(z) + "; " + E + " } @top-right { content: " + w("Memorial de cálculo — " + D + " — " + A) + "; " + E + " }" +
" @bottom-left { content: " + w((B.nome || "") + (C.nome ? " — Resp. técnico: " + C.nome : "")) + "; " + E + " } @bottom-right { content: \"Página \" counter(page) \" de \" counter(pages); " + E + " } }" +
"@page :first { @top-left { content: none; } @top-right { content: none; } @bottom-left { content: none; } @bottom-right { content: none; } }" +
"html { -webkit-print-color-adjust: exact; print-color-adjust: exact; } body { font: 9.4pt/1.42 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; background: #ffffff; margin: 0; }" +
"@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm; } .sec, .sum { border-top: 1px dashed #c9d2dc; margin-top: 10mm; padding-top: 6mm; } }" +
"h1 { font-size: 22pt; font-weight: 600; margin: 1mm 0 2mm; } h2 { font-size: 14pt; font-weight: 600; margin: 0 0 4mm; padding-bottom: 1.6mm; border-bottom: 1.4pt solid #2d6a9c; break-after: avoid; } h2 .num { color: #2d6a9c; margin-right: 3mm; }" +
"h3 { font-size: 10.4pt; font-weight: 600; margin: 5mm 0 1.5mm; break-after: avoid; } p { margin: 0 0 2.2mm; text-align: justify; } ul { margin: 0 0 2.4mm; padding-left: 5mm; } li { margin-bottom: 0.8mm; } .sec { break-before: page; }" +
"table.t { width: 100%; border-collapse: collapse; margin: 1.5mm 0 4mm; font-size: 8pt; line-height: 1.32; font-variant-numeric: tabular-nums; } table.t caption { caption-side: top; text-align: left; font-size: 8.2pt; padding-bottom: 1.2mm; }" +
"table.t th { background: #e8eef4; font-weight: 600; text-align: left; border: 0.5pt solid #b8c4d0; padding: 1.1mm 1.4mm; vertical-align: bottom; } table.t td { border: 0.5pt solid #ccd5de; padding: 0.9mm 1.4mm; vertical-align: top; overflow-wrap: break-word; }" +
"table.t tbody tr:nth-child(even) td { background: #f6f8fa; } table.t tr.tot td { background: #eef3f8; border-top: 0.9pt solid #8a97a6; font-weight: 600; } table.t th.n, table.t td.n { text-align: right; white-space: nowrap; } table.compacta { font-size: 7.4pt; }" +
"table.decisoes td:first-child { width: 16%; font-weight: 600; } thead { display: table-header-group; } tr { break-inside: avoid; }" +
".eq { font-family: 'Cambria Math', Cambria, 'Times New Roman', serif; } .nota { font-size: 7.8pt; color: #4a5664; } .ok { color: #2e6b3f; font-weight: 600; } .falha { color: #a3352b; font-weight: 600; } .info { color: #2d6a9c; font-weight: 600; } .ph { color: #b3261e; }" +
".fig { margin: 2mm 0 5mm; text-align: center; break-inside: avoid; } .fig svg, .fig img { max-width: 100%; height: auto; } .fig img { max-height: 120mm; border: 0.5pt solid #ccd5de; } figcaption { font-size: 8pt; color: #3a4654; margin-top: 1.5mm; }" +
".mtq-esq-anel { fill: #9fb6cc; stroke: #4f6275; stroke-width: 0.8; } .mtq-esq-teto { fill: none; stroke: #4f6275; stroke-width: 1.4; } .mtq-esq-vento { stroke: #e9a23b; stroke-width: 2; } .mtq-esq-nivel { stroke: #2d6a9c; stroke-width: 1.2; stroke-dasharray: 4 2; }" +
".mtq-esq-chao { stroke: #1d2733; stroke-width: 1.2; } .mtq-esq-torre { stroke: #4f6275; stroke-width: 1.2; } .mtq-esq-sela { fill: #e9a23b; } .mtq-esq-chumb { fill: #a3352b; } .mtq-esq-rot { font: 9px sans-serif; fill: #1d2733; } .mtq-esq-t { font: 8px sans-serif; fill: #1d2733; }" +
".caixa { border: 0.6pt solid #b8c4d0; border-left: 2.4pt solid #2d6a9c; background: #f3f6f9; padding: 2.4mm 3mm; margin: 2mm 0 4mm; break-inside: avoid; } .caixa.alerta { border-left-color: #a3352b; background: #fbf1ef; }" +
".capa { min-height: 250mm; display: flex; flex-direction: column; break-after: page; } .capa-topo { display: flex; justify-content: space-between; align-items: center; font-size: 8.4pt; } .capa-topo .emp { text-align: right; } .capa .logo { max-height: 18mm; }" +
".capa .faixa { height: 1.2mm; background: #2d6a9c; margin: 5mm 0 10mm; } .capa .sobre { font-size: 8.5pt; letter-spacing: 0.18em; color: #2d6a9c; font-weight: 600; } .capa .obra { font-size: 13pt; } .capa .end { color: #5b6774; } .capa .arte { flex: 1; display: flex; align-items: center; justify-content: center; margin: 4mm 0; } .capa .arte svg, .capa .arte img { max-width: 100%; max-height: 95mm; height: auto; }" +
".sum { break-after: page; } .sum ol { list-style: none; padding: 0; font-size: 10.5pt; } .sum li { padding: 1.4mm 0; border-bottom: 0.5pt solid #e1e7ed; } .sum a { color: #1d2733; text-decoration: none; }" +
".assin { margin: 22mm auto 0; width: 95mm; text-align: center; font-size: 9pt; break-inside: avoid; } .assin .linha { border-top: 0.6pt solid #1d2733; margin-bottom: 2mm; }";
}
var y = { gerar: v };
a.AcoTanqueMemorial = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
