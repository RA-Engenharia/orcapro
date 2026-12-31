/*RA:17262f071f33d0a6fcca919b7d721db4:58d1f542eb5c63408a353a2187f2eb3c*/
(function (a) {
"use strict";
function b() { return a.AcoCatalogoInd || null; }
function c() { return a.MetalCatalogoBRUI && a.AcoCatalogoBR ? a.MetalCatalogoBRUI : null; }
function d(xa, ya) { if (xa == null || xa === "") return ya; var za = Number(String(xa).replace(",", ".")); return isFinite(za) ? za : ya; }
function e(xa) { return Array.isArray(xa) ? xa : []; }
function f(xa) { return xa && typeof xa === "object" && !Array.isArray(xa) ? xa : {}; }
function g(xa) { return String(xa == null ? "" : xa).replace(/[&<>"]/g, function (ya) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ya]; }); }
function h(xa, ya) { if (xa == null || !isFinite(xa)) return "—"; ya = ya == null ? 2 : ya; return (Math.round(xa * Math.pow(10, ya)) / Math.pow(10, ya)).toFixed(ya).replace(".", ","); }
function i(xa) { if (xa == null || !isFinite(xa)) return "—"; var ya = Math.abs(xa); return h(xa, ya >= 100 ? 0 : (ya >= 10 ? 1 : 2)); }
function j(xa, ya, za) { try { if (a.UI && a.UI.toast) a.UI.toast(xa, ya || "info", za || 6000); } catch (Aa) {} }
function k(xa) { return /^https?:\/\//i.test(String(xa || "")) ? String(xa) : ""; }
var l = [
{ id: "met-catalogo-br", rotulo: "Catálogo\nBR", icone: "livro", grande: true,
dica: "Catálogo brasileiro da metálica, cada item com a fonte: perfis laminados, soldados, formados a frio, tubos e barras (com o aço de cada família), chapas, placas de base, chumbadores, parafusos e telhas. Busca por família, nome e propriedade; o perfil vai para o Criar, o parafuso e o chumbador para as ligações e a telha para a cobertura." },
{ id: "met-catalogo", rotulo: "Catálogo\nindustrial", icone: "livro", grande: true,
dica: "Consulta de materiais industriais com a fonte de cada dado: aços (estruturais, tanques e vasos, inox, tubos), chapas, grade de piso, chumbadores, preparo de superfície, sistemas de pintura, galvanização e cores de segurança e de tubulação. Calcula o peso de chapa e o consumo de tinta." }
];
var m = [
{ id: "br", rotulo: "Catálogo BR" },
{ id: "acos", rotulo: "Aços" },
{ id: "chapas", rotulo: "Chapas e pisos" },
{ id: "pintura", rotulo: "Pintura e proteção" },
{ id: "cores", rotulo: "Cores" },
{ id: "normas", rotulo: "Normas e pendências" }
];
var n = {
aba: "acos", grupo: "", texto: "", soConferir: false,
peso: { esp: "10", area: "1", aco: "" },
tinta: { area: "100", amb: "C3", dur: "H", metodo: "", geom: "", perda: "", sv: {} },
galv: { esp: "8" },
grade: { fab: "", tipo: "", vao: "" },
aberto: {}, quant: null
};
var o = '<style data-cat-css>' +
'.cat-raiz{font-size:var(--t-peq);color:var(--texto)}' +
'.cat-raiz .tabs{margin-bottom:12px}' +
'.cat-nota{font-size:12px;color:var(--texto-fraco);margin:0 0 10px}' +
'.cat-filtros{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:flex-end;margin:0 0 10px}' +
'.cat-filtros label,.cat-calc label{display:flex;flex-direction:column;font-size:12px;gap:3px;color:var(--texto-fraco)}' +
'.cat-raiz input,.cat-raiz select{padding:6px 8px;border:1px solid var(--linha);border-radius:var(--raio-sm,6px);background:var(--surface);color:var(--texto);font-size:13px;min-width:90px}' +
'.cat-tab{overflow:auto;max-height:52vh;border:1px solid var(--linha);border-radius:var(--raio-sm,6px)}' +
'.cat-raiz table.tbl{font-size:12.5px}.cat-raiz table.tbl th{text-transform:none;letter-spacing:.2px;font-size:12px}' +
'.cat-raiz input.cat-sv{width:64px;min-width:0;padding:3px 5px;text-align:right}' +
'.cat-estreita{display:inline-block;max-width:100%;vertical-align:top}.cat-estreita table.tbl{width:auto}' +
'.cat-raiz table.tbl th,.cat-raiz table.tbl td{padding:6px 9px;vertical-align:top}' +
'.cat-raiz td.n,.cat-raiz th.n{text-align:right;white-space:nowrap}' +
'.cat-calc{border:1px solid var(--linha);border-radius:var(--raio,10px);padding:10px 12px;margin:0 0 12px;background:var(--surface-2,var(--surface))}' +
'.cat-calc h4,.cat-sec h4{margin:0 0 8px;font-size:13px}' +
'.cat-calc .lin{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:flex-end}' +
'.cat-res{margin-top:10px;font-size:13px}' +
'.cat-res b.g{font-size:15px;color:var(--aco)}' +
'.cat-aviso{color:var(--graf-aviso);font-size:12px;margin-top:4px}' +
'.cat-erro{color:var(--vermelho);font-size:12.5px;margin-top:4px}' +
'.cat-sec{margin:0 0 12px}' +
'.cat-sec>summary{cursor:pointer;font-weight:600;padding:6px 0}' +
'.cat-conf{background:rgba(180,83,9,.16);color:var(--graf-aviso)}' +
'.cat-calculo{background:rgba(13,110,189,.14);color:var(--aco)}' +
'.cat-ok{background:rgba(21,128,61,.14);color:var(--verde)}' +
'.cat-chip{display:inline-block;padding:1px 7px;margin:1px 3px 1px 0;border:1px solid var(--linha);border-radius:999px;font-size:12px;white-space:nowrap}' +
'.cat-amostra{display:inline-block;width:18px;height:18px;border-radius:4px;border:1px solid var(--linha-forte);vertical-align:middle;margin-right:6px}' +
'.cat-raiz a{color:var(--aco)}' +
'.cat-fonte{font-size:11.5px;color:var(--texto-fraco)}' +
'</style>';
function p(xa) { var ya = /^https?:\/\/(?:www\.)?([^\/?#]+)/i.exec(String(xa || "")); return ya ? ya[1] : "fonte"; }
function q(xa) { return b() ? b().fonteDe(xa) : null; }
function r(xa, ya) {
xa = f(xa); var za = k(xa.url), Aa = ya || p(za);
if (za) return '<a href="' + g(za) + '" target="_blank" rel="noopener noreferrer" title="' + g(xa.titulo || xa.nome || za) + '">' + g(Aa) + '</a>' + (xa.pagina ? ' <span class="cat-fonte">p. ' + g(xa.pagina) + "</span>" : "");
return xa.titulo ? '<span class="cat-fonte">' + g(xa.titulo) + "</span>" : '<span class="cat-fonte">sem fonte</span>';
}
function s(xa) {
var ya = e(xa); if (!ya.length) return '<span class="cat-fonte">—</span>';
return ya.map(function (za) { return k(za.url) ? '<a href="' + g(k(za.url)) + '" target="_blank" rel="noopener noreferrer">' + g(za.nome || "site") + "</a>" : g(za.nome || ""); }).join(" · ");
}
function t(xa, ya) { return xa ? ' <span class="pill cat-conf" title="' + g(ya || "conferir na fonte") + '">conferir</span>' : ""; }
function u(xa, ya, za, Aa) {
if (!ya.length) return '<p class="cat-nota">' + g(za || "Nada para mostrar.") + "</p>";
return '<div class="cat-tab' + (Aa ? " cat-estreita" : "") + '"><table class="tbl"><thead><tr>' + xa.map(function (Ba) { return '<th' + (Ba.n ? ' class="n"' : "") + ">" + g(Ba.t) + "</th>"; }).join("") +
"</tr></thead><tbody>" + ya.join("") + "</tbody></table></div>";
}
function v(xa, ya) {
return xa.map(function (za) { return '<option value="' + g(za[0]) + '"' + (String(za[0]) === String(ya) ? " selected" : "") + ">" + g(za[1]) + "</option>"; }).join("");
}
function w(xa) { return String(xa).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40); }
function x(xa, ya, za) {
var Aa = w(xa), Ba = n.aberto[Aa] != null ? n.aberto[Aa] : !!za;
return '<details class="cat-sec" data-cat-sec="' + g(Aa) + '"' + (Ba ? " open" : "") + "><summary>" + g(xa) + "</summary>" + ya + "</details>";
}
function y() { return '<p class="cat-erro">O catálogo industrial não carregou (js/acocatalogoind.js).</p>'; }
function z(xa, ya) { xa = String(xa == null ? "" : xa); return xa.length > ya ? xa.slice(0, ya - 1).replace(/\s+\S*$/, "") + "…" : xa; }
function A(xa) {
var ya = [];
if (xa.uso) ya.push(g(xa.uso));
if (xa.espessura) ya.push('<span class="cat-fonte">Espessura: ' + g(xa.espessura) + "</span>");
if (xa.solda) ya.push('<span class="cat-fonte">Solda: ' + g(xa.solda) + "</span>");
if (xa.obs) ya.push('<span class="cat-fonte">' + g(xa.obs) + "</span>");
var za = String(xa.uso || xa.solda || xa.obs || xa.espessura || "");
var Aa = [xa.uso, xa.espessura, xa.solda, xa.obs].join(" ").length;
if (Aa <= 110) return ya.join("<br>");
return '<details><summary>' + g(za.length > 90 ? za.slice(0, 90).replace(/\s+\S*$/, "") + "…" : za) + "</summary>" + ya.join("<br>") + "</details>";
}
function B() {
var xa = b().acos({ grupo: n.grupo === "calculo" ? "" : n.grupo, origem: n.grupo === "calculo" ? "calculo" : "", texto: n.texto, soConferir: n.soConferir });
var ya = xa.map(function (za) {
var Aa = za.edicaoVigente || za.edicao;
return "<tr><td><b>" + g(za.id) + "</b>" + (za.origem === "calculo" ? ' <span class="pill cat-calculo" title="Já está no cálculo (js/acomateriais.js)">no cálculo</span>' : "") + t(za.conferir, za.pendencia) + "</td>" +
"<td>" + g(za.norma || "") + (Aa ? ' <span class="cat-fonte" title="' + g(Aa) + '">(' + (za.edicaoVigente ? "vigente: " : "edição: ") + g(z(Aa, 46)) + ")</span>" : "") + (za.statusNorma && /cancel|substitu|retirad|conferir|hist/i.test(za.statusNorma) ? ' <span class="pill cat-conf" title="' + g(za.statusNorma) + '">' + g(z(za.statusNorma, 26)) + "</span>" : "") + "</td>" +
'<td class="n">' + (za.fy == null ? "—" : h(za.fy, 0)) + '</td><td class="n">' + (za.fu == null ? "—" : h(za.fu, 0) + (za.fuMax ? "–" + h(za.fuMax, 0) : "")) + '</td><td class="n">' + (za.E ? h(za.E / 1000, 0) : "—") + "</td>" +
"<td>" + A(za) + "</td>" +
"<td>" + s(za.fabricantes) + "</td><td>" + r(q(za), "fonte") + "</td></tr>";
});
return '<p class="cat-nota">' + xa.length + " aço(s). fy e fu são os MÍNIMOS especificados (MPa); E em GPa. “no cálculo” = já está em js/acomateriais.js (o catálogo só acrescenta edição vigente, uso e fabricantes).</p>" +
u([{ t: "Aço" }, { t: "Norma" }, { t: "fy (MPa)", n: 1 }, { t: "fu (MPa)", n: 1 }, { t: "E (GPa)", n: 1 }, { t: "Uso e soldabilidade" }, { t: "Fabricantes" }, { t: "Fonte" }], ya, "Nenhum aço com este filtro.");
}
function C() {
var xa = [["", "Todos"], ["calculo", "Só os do cálculo"]].concat(b().GRUPOS.map(function (ya) { return [ya.id, ya.nome]; }));
return '<div class="cat-filtros"><label>Grupo<select data-cat-in="grupo">' + v(xa, n.grupo) + "</select></label>" +
'<label>Buscar<input data-cat-in="texto" value="' + g(n.texto) + '" placeholder="nome, norma, uso"></label>' +
'<label style="flex-direction:row;align-items:center;gap:6px"><input type="checkbox" data-cat-in="soConferir"' + (n.soConferir ? " checked" : "") + ' style="min-width:0"> só “conferir”</label></div>' +
'<div data-cat-lista="acos">' + B() + "</div>";
}
function D() {
var xa = [["", "Aço carbono (7 850 kg/m³)"]].concat(b().acos({ grupo: "inox" }).filter(function (ya) { return d(ya.densidade, 0) > 0; }).map(function (ya) { return [ya.id, ya.id + " (" + h(ya.densidade, 0) + " kg/m³)"]; }));
return '<div class="cat-calc" data-cat-calc="peso"><h4>Peso de chapa</h4><div class="lin">' +
'<label>Espessura (mm)<input data-cat-in="peso.esp" inputmode="decimal" value="' + g(n.peso.esp) + '"></label>' +
'<label>Área (m²)<input data-cat-in="peso.area" inputmode="decimal" value="' + g(n.peso.area) + '"></label>' +
'<label>Material<select data-cat-in="peso.aco">' + v(xa, n.peso.aco) + "</select></label></div>" +
'<div class="cat-res" data-cat-res="peso">' + E() + "</div></div>";
}
function E() {
var xa = d(n.peso.esp, null), ya = d(n.peso.area, null);
var za = b().pesoChapa(xa, ya, { aco: n.peso.aco || null });
if (za == null) return '<span class="cat-erro">Informe espessura e área maiores que zero.</span>';
var Aa = b().RHO; if (n.peso.aco) { var Ba = b().aco(n.peso.aco); if (Ba && d(Ba.densidade, 0) > 0) Aa = Ba.densidade; }
return "<b class='g'>" + h(za, 2) + " kg</b> &nbsp; (" + h(xa * Aa / 1000, 3) + " kg/m² × " + h(ya, 3) + " m²) <div class='cat-fonte'>kg = espessura (mm) × área (m²) × ρ ÷ 1000, com ρ = " + h(Aa, 0) + " kg/m³ (aço carbono: NBR 8800:2008, 4.5.2.9). Peso teórico, sem tolerância de laminação.</div>";
}
function F(xa, ya) { return e(xa).map(function (za) { return '<span class="cat-chip">' + h(za, za % 1 ? 2 : 0) + (ya || "") + "</span>"; }).join(""); }
function G(xa, ya) { xa = f(xa); return '<p class="cat-nota">Sem dado publicado nesta pesquisa' + (xa.pendencia ? ": " + g(xa.pendencia) : "") + (ya ? " " + ya : "") + "</p>"; }
function H(xa) { return '<p class="cat-fonte">' + (e(xa.fabricantes).length ? "Fabricantes: " + s(xa.fabricantes) + " · " : "") + r(q(xa)) + t(xa.conferir, xa.pendencia) + "</p>"; }
function I() {
var xa = f(b().chapas().chapaGrossa);
if (!e(xa.espessuras_mm).length) return G(xa);
var ya = f(xa.polegadas), za = e(xa.limitesFabricacaoPorFabricante), Aa = f(xa.larguras_mm), Ba = f(xa.comprimentos_mm);
var Ca = u([{ t: "Espessura (mm)", n: 1 }, { t: "Polegada" }, { t: "kg/m² (× 7,85)", n: 1 }], xa.espessuras_mm.map(function (Ea) {
var Fa = Ea.toFixed(1); return '<tr><td class="n">' + h(Ea, 2) + "</td><td>" + g(ya[Fa] ? ya[Fa] + '"' : "—") + '</td><td class="n">' + h(Ea * 7.85, 2) + "</td></tr>";
}), "", true);
if (za.length) Ca += u([{ t: "Fabricante" }, { t: "Largura (mm)" }, { t: "Comprimento (mm)" }, { t: "Espessura (mm)" }, { t: "Fonte" }], za.map(function (Ea) {
return "<tr><td>" + g(Ea.fabricante) + "</td><td>" + i(Ea.larguraMin_mm) + " a " + i(Ea.larguraMax_mm) + "</td><td>" + i(Ea.comprimentoMin_mm) + " a " + i(Ea.comprimentoMax_mm) + "</td><td>" + i(Ea.espMin_mm) + " a " + i(Ea.espMax_mm) + "</td><td>" + r(q(Ea)) + "</td></tr>";
}));
var Da = Object.keys(Aa);
if (Da.length) Ca += '<p class="cat-nota">Chapas de estoque (ArcelorMittal): larguras ' + F(Aa[Da[0]], " mm") + (Ba[Object.keys(Ba)[0]] ? " comprimentos " + F(Ba[Object.keys(Ba)[0]], " mm") : "") + "</p>";
Ca += '<p class="cat-nota">' + (xa.tolerancia ? "" : "Tolerâncias de espessura, largura e planicidade: nenhum fabricante as publica no catálogo — consultar o fabricante (conferir). ") + "Os pares largura × comprimento de estoque variam por usina e pedido.</p>";
return Ca + H(xa);
}
function J() {
var xa = f(b().chapas().chapaFina);
if (!e(xa.bitolas).length && !e(xa.espessuras_mm).length) return G(xa);
var ya = xa.padraoUsadoNoBrasil ? '<p class="cat-nota">' + g(xa.padraoUsadoNoBrasil) + "</p>" : "";
if (e(xa.espessuras_mm).length) ya += "<p>" + F(xa.espessuras_mm, " mm") + "</p>";
if (e(xa.bitolas).length) ya += u([{ t: "Padrão" }, { t: "Produto" }, { t: "Nº", n: 1 }, { t: "mm", n: 1 }, { t: "kg/m²", n: 1 }],
xa.bitolas.map(function (za) { return "<tr><td>" + g(za.padrao || "") + "</td><td>" + g(za.produto || "") + '</td><td class="n">' + g(za.nr) + '</td><td class="n">' + h(za.mm, 2) + '</td><td class="n">' + h(za.kgm2, 2) + "</td></tr>"; }));
return ya + H(xa);
}
function K() {
var xa = f(b().chapas().chapaXadrez);
if (!e(xa.itens).length) return G(xa, "— conferir com o fabricante.");
return u([{ t: "Espessura (mm)", n: 1 }, { t: "kg/m²", n: 1 }, { t: "Fabricante / produto" }, { t: "Larguras (mm)" }, { t: "Comprimentos (mm)" }],
xa.itens.map(function (ya) { return '<tr><td class="n">' + h(ya.espessura_mm, 2) + '</td><td class="n">' + h(ya.kgm2, 2) + "</td><td>" + g(ya.fabricante || "") + "</td><td>" + g(e(ya.larguras_mm).join("; ")) + "</td><td>" + g(e(ya.comprimentos_mm).join("; ")) + "</td></tr>"; })) +
(f(xa.fatorKgM2PorMm).obs ? '<p class="cat-nota">' + g(xa.fatorKgM2PorMm.obs) + "</p>" : "") +
(xa.reliefObs ? '<p class="cat-nota">' + g(xa.reliefObs) + "</p>" : "") + (xa.acoObs ? '<p class="cat-nota">' + g(xa.acoObs) + "</p>" : "") + H(xa);
}
function L() {
var xa = f(b().chapas().chapaExpandida);
if (!e(xa.itens).length) return G(xa, "— conferir com o fabricante.");
var ya = xa.itens.concat(e(xa.itensDistribuidor_BepexEXP));
return '<p class="cat-nota">' + ya.length + " tipos de malha (LD = diagonal menor, CD = diagonal maior, centro a centro; kg/m² da chapa estirada não zincada). Peso e área aberta onde o fabricante publica.</p>" +
u([{ t: "Código" }, { t: "Fabricante" }, { t: "Malha LD × CD (mm)" }, { t: "Cordão (mm)", n: 1 }, { t: "Espessura (mm)", n: 1 }, { t: "kg/m²", n: 1 }, { t: "Zincada kg/m²", n: 1 }, { t: "Área aberta (%)", n: 1 }, { t: "Fonte" }],
ya.map(function (za) { return "<tr><td>" + g(za.codigo || "") + t(za.conferir, za.obs || za.pendencia) + "</td><td>" + g(za.fabricante || "") + "</td><td>" + h(za.malhaLD_mm, 1) + " × " + h(za.malhaCD_mm, 1) + '</td><td class="n">' + (za.cordao_mm == null ? "—" : h(za.cordao_mm, 2)) + '</td><td class="n">' + (za.espessura_mm == null ? "—" : h(za.espessura_mm, 2)) +
'</td><td class="n">' + (za.kgm2 == null ? "—" : h(za.kgm2, 2)) + '</td><td class="n">' + (za.kgm2Zincada == null ? "—" : h(za.kgm2Zincada, 2)) + '</td><td class="n">' + (za.areaAbertaPct != null ? h(za.areaAbertaPct, 0) : (e(za.areaAbertaFaixaPct).length ? g(za.areaAbertaFaixaPct.join("–")) : "—")) + "</td><td>" + r(q(za)) + "</td></tr>"; })) +
'<p class="cat-nota">Carga admissível: o fabricante publica só tabela de deflexão × vão × carga (conferir direto com ele antes de usar como piso).</p>' + H(xa);
}
function M() {
var xa = f(b().chapas().chapaPerfurada);
if (!e(xa.itens).length) return G(xa, "— conferir com o fabricante.");
var ya = f(xa.espessurasDisponiveis_mm);
return '<p class="cat-nota">' + xa.itens.length + " padrões de furo (passo = distância entre centros). A área aberta é a publicada pelo fabricante." + (e(ya.valores).length ? " Espessuras que a " + g(ya.fabricante || "") + " perfura: " + g(ya.valores.join("; ")) + " mm." : "") + "</p>" +
u([{ t: "Furo" }, { t: "Dimensão (mm)", n: 1 }, { t: "Passo (mm)", n: 1 }, { t: "Disposição" }, { t: "Área aberta (%)", n: 1 }, { t: "Fonte" }],
xa.itens.map(function (za) {
var Aa = za.diametro_mm != null ? h(za.diametro_mm, 1) : (za.ladoDoQuadrado_mm != null ? h(za.ladoDoQuadrado_mm, 1) : (za.larguraDoFuro_mm != null ? h(za.larguraDoFuro_mm, 1) + " × " + h(za.comprimentoDoFuro_mm, 1) : (za.diagonalMenor_mm != null ? h(za.diagonalMenor_mm, 1) + " × " + h(za.diagonalMaior_mm, 1) : "—")));
return "<tr><td>" + g(za.furo || "") + t(za.conferir, za.obs) + '</td><td class="n">' + Aa + '</td><td class="n">' + (za.passo_mm == null ? "—" : h(za.passo_mm, 1)) + "</td><td>" + g(za.disposicao ? za.disposicao + "°" + (za.disposicaoInferida ? " (inferida)" : "") : (za.disposicaoTexto || "—")) + '</td><td class="n">' + (za.areaAbertaPct == null ? "—" : h(za.areaAbertaPct, 0)) + "</td><td>" + r(q(za)) + "</td></tr>";
})) + H(xa);
}
function N(xa) { return xa && xa.fabricante ? (typeof xa.fabricante === "object" ? xa.fabricante.nome : xa.fabricante) : ""; }
function O() {
var xa = b().gradePiso(), ya = e(xa.tipos);
if (!ya.length) return '<p class="cat-nota">Sem tipos de grade publicados nesta pesquisa' + (e(xa.pendencias).length ? ": " + g(xa.pendencias.join("; ")) : "") + ".</p>";
var za = [["", "Todos"]].concat(b().fabricantesGrade().map(function (Ea) { return [Ea, Ea]; }));
var Aa = b().tiposComTabela(n.grade.fab), Ba = [["", "—"]].concat(Aa.map(function (Ea) { return [Ea.id, (Ea.codigoFabricante || Ea.id) + " — malha " + (Ea.malha_mm || "?") + ", barra " + (Ea.barraPortante_mm || "?")]; }));
var Ca = ya.filter(function (Ea) { return !n.grade.fab || N(Ea) === n.grade.fab; });
var Da = '<p class="cat-nota">' + ya.length + " tipos de grade eletrofundida/eletrosoldada de " + (za.length - 1) + " fontes; " + b().tiposComTabela().length + " com tabela de carga × vão publicada. As tabelas dos catálogos brasileiros são antigas e não declaram aço, tensão nem flecha: servem para pré-dimensionamento — conferir com o fabricante antes de especificar.</p>" +
'<div class="cat-calc" data-cat-calc="grade"><h4>Carga admissível × vão (só da tabela publicada; sem extrapolar)</h4><div class="lin">' +
'<label>Fonte / fabricante<select data-cat-in="grade.fab">' + v(za, n.grade.fab) + "</select></label>" +
'<label>Tipo (com tabela)<select data-cat-in="grade.tipo" style="max-width:320px">' + v(Ba, n.grade.tipo) + "</select></label>" +
'<label>Vão (mm)<input data-cat-in="grade.vao" inputmode="decimal" value="' + g(n.grade.vao) + '"></label></div>' +
'<div class="cat-res" data-cat-res="grade">' + P() + "</div></div>" +
u([{ t: "Código" }, { t: "Fonte" }, { t: "Malha (mm)" }, { t: "Barra portante (mm)" }, { t: "kg/m²", n: 1 }, { t: "Acabamento" }, { t: "Tabela" }, { t: "Fonte" }],
Ca.map(function (Ea) { return "<tr><td>" + g(Ea.codigoFabricante || Ea.id) + t(Ea.conferir, Ea.pendencia) + "</td><td>" + s(Ea.fabricante ? [typeof Ea.fabricante === "object" ? Ea.fabricante : { nome: Ea.fabricante }] : []) + "</td><td>" + g(Ea.malha_mm || "") + (Ea.passoPortanteTipo ? '<div class="cat-fonte" title="' + g(Ea.passoPortanteTipo) + '">1º número: ' + g(z(Ea.passoPortanteTipo, 38)) + "</div>" : "") + "</td><td>" + g(Ea.barraPortante_mm || "") + '</td><td class="n">' + (Ea.kgm2 == null ? "—" : h(Ea.kgm2, 1)) + "</td><td>" + g(String(b().resolverNota(Ea.acabamento) || "").slice(0, 90)) + "</td><td>" + (b().tiposComTabela().some(function (Fa) { return Fa.id === Ea.id; }) ? "sim" : "—") + "</td><td>" + r(q(Ea)) + "</td></tr>"; }), "Nenhum tipo com este filtro.") +
(e(xa.normasReferencia).length ? '<p class="cat-fonte">Normas de referência: ' + xa.normasReferencia.map(function (Ea) { return g(Ea.norma + (Ea.edicao ? " (" + Ea.edicao + ")" : "") + (Ea.status ? " — " + Ea.status : "")); }).join("; ") + "</p>" : "") +
(xa.fixacao ? '<p class="cat-fonte"><b>Fixação:</b> ' + g(xa.fixacao) + "</p>" : "") + (f(xa.flechaLimite).valor ? '<p class="cat-fonte"><b>Flecha limite:</b> ' + g(xa.flechaLimite.valor) + "</p>" : "");
return Da;
}
function P() {
if (!n.grade.tipo) return '<span class="cat-fonte">Escolha um tipo e digite o vão.</span>';
var xa = b().cargaGrade(n.grade.tipo, d(n.grade.vao, null));
if (!xa.ok) return '<span class="pill cat-conf">conferir</span> ' + g(xa.motivo);
return "<b class='g'>" + i(xa.cargaUniforme) + " " + g(String(xa.unidade || "").split(" (")[0]) + "</b> <span class='cat-fonte'>(interpolação linear na tabela de " + g(xa.fabricante || "fabricante") + "; " + (xa.fonte && xa.fonte.url ? r(xa.fonte) : "ver fonte") + ")</span>" +
(xa.criterio ? '<div class="cat-fonte">Critério: ' + g(xa.criterio) + "</div>" : "") + (xa.observacao ? '<div class="cat-fonte">' + g(xa.observacao) + "</div>" : "") + t(xa.conferir, xa.pendencia);
}
function Q() {
var xa = b().chumbadores(), ya = e(xa.quimicos), za = e(xa.mecanicos);
if (!ya.length && !za.length) return '<p class="cat-nota">Sem dados de chumbadores nesta pesquisa.</p>';
function Aa(Ba) {
return "<tr><td>" + g(Ba.produto || Ba.id) + t(Ba.conferir, Ba.pendencia) + "</td><td>" + g(Ba.fabricante || "") + "</td><td>" + g(e(Ba.diametros_mm).join("; ")) + "</td><td>" + g(Ba.aprovacao || Ba.tipo || "") + "</td><td>" + r(q(Ba)) + "</td></tr>";
}
return (e(xa.normasProjeto).length ? '<p class="cat-fonte">Norma de projeto de fixações: ' + xa.normasProjeto.map(function (Ba) { return g(Ba.norma + (Ba.edicao ? " (" + Ba.edicao + ")" : "") + (Ba.status ? " — " + Ba.status : "")); }).join("; ") + "</p>" : "") +
u([{ t: "Produto" }, { t: "Fabricante" }, { t: "Ø (mm)" }, { t: "Aprovação / tipo" }, { t: "Fonte" }], ya.map(Aa).concat(za.map(Aa)), "Sem dados.") +
'<p class="cat-nota">As cargas características e de projeto de cada diâmetro e profundidade estão na aprovação técnica/ficha do fabricante (concreto fissurado ou não): conferir lá antes de dimensionar. Chumbadores ASTM F1554 e barra A36 já estão no cálculo.</p>';
}
function R() {
return D() +
x("Chapa grossa (laminada a quente)", I(), true) + x("Chapa fina e bitolas", J()) + x("Chapa xadrez", K()) +
x("Chapa expandida", L()) + x("Chapa perfurada", M()) + x("Grade de piso eletrofundida", O()) + x("Chumbadores (químicos e mecânicos)", Q());
}
var S = [["C1", "C1 — muito baixa"], ["C2", "C2 — baixa"], ["C3", "C3 — média"], ["C4", "C4 — alta"], ["C5", "C5 — muito alta"], ["CX", "CX — extrema"], ["Im1", "Im1 — água doce"], ["Im2", "Im2 — água do mar/salobra"], ["Im3", "Im3 — solo"], ["Im4", "Im4 — água do mar com proteção catódica"]];
var T = [["L", "Baixa (L)"], ["M", "Média (M)"], ["H", "Alta (H)"], ["VH", "Muito alta (VH)"]];
var U = [["", "Sem perda (informe abaixo)"], ["trincha", "Trincha (sem percentual publicado)"], ["rolo", "Rolo (sem percentual publicado)"], ["convencional", "Pistola convencional / HVLP (Hempel: ~1/3 se perde no ar)"], ["airless", "Pistola airless (sem percentual publicado)"]];
function V() {
return '<div class="cat-calc" data-cat-calc="tinta"><h4>Consumo de tinta pelo sistema do ambiente</h4><div class="lin">' +
'<label>Área a pintar (m²)<input data-cat-in="tinta.area" inputmode="decimal" value="' + g(n.tinta.area) + '"></label>' +
'<label>Corrosividade<select data-cat-in="tinta.amb">' + v(S, n.tinta.amb) + "</select></label>" +
'<label>Durabilidade<select data-cat-in="tinta.dur">' + v(T, n.tinta.dur) + "</select></label>" +
'<label>Aplicação<select data-cat-in="tinta.metodo">' + v(U, n.tinta.metodo) + "</select></label>" +
'<label>Perda (%) — sobrepõe a tabela<input data-cat-in="tinta.perda" inputmode="decimal" value="' + g(n.tinta.perda) + '" placeholder="opcional"></label></div>' +
'<div class="cat-res" data-cat-res="tinta">' + aa() + "</div>" +
'<div class="lin" style="margin-top:8px"><button type="button" class="btn sm" data-cat-act="quantitativo" title="Usa a área de pintura das peças metálicas do modelo (a mesma da fabricação) e o sistema escolhido acima">Quantitativo de pintura do modelo com este sistema</button></div>' +
'<div class="cat-res" data-cat-res="quant">' + (n.quant ? X(n.quant) : "") + "</div></div>";
}
function W() {
var xa = a.BimMetalPintura, ya = a.BimMetalUI, za = null;
if (!xa || !xa.quantitativoDoModelo) return { ok: false, erro: "O motor de pintura não carregou (js/metalpintura.js)." };
try { za = ya && ya.estado ? ya.estado() : null; } catch (Ca) { za = null; }
if (!za) return { ok: false, erro: "Abra o modelador (BIM) para ler as peças metálicas do modelo." };
var Aa = { ambiente: n.tinta.amb, durabilidade: n.tinta.dur }, Ba = {};
if (n.tinta.metodo) Aa.metodo = n.tinta.metodo;
if (n.tinta.perda !== "" && d(n.tinta.perda, null) != null) Aa.perdaPct = d(n.tinta.perda, null);
Object.keys(n.tinta.sv).forEach(function (Ca) { if (d(n.tinta.sv[Ca], null) != null) Ba[Ca] = d(n.tinta.sv[Ca], null); });
if (Object.keys(Ba).length) Aa.sv = Ba;
return xa.quantitativoDoModelo(za, Aa);
}
function X(xa) {
if (!xa || !xa.ok) return '<span class="cat-erro">' + g(xa && xa.erro || "Sem resultado.") + "</span>";
var ya = '<div><b>Quantitativo de pintura do modelo</b> — ' + h(xa.area_m2, 2) + " m² em " + xa.pecas + " peça(s) de aço (" + h(xa.kg, 0) + " kg) · sistema <b>" + g(xa.sistema.id) + "</b>" + t(xa.sistema.conferir, xa.sistema.pendencia) + "</div>" +
u([{ t: "Descrição" }, { t: "Un." }, { t: "Quantidade", n: 1 }], xa.linhas.map(function (za) { return "<tr><td>" + g(za.descricao) + "</td><td>" + g(za.unidade) + '</td><td class="n">' + h(za.quantidade, 2) + "</td></tr>"; })) +
'<div class="cat-fonte">Perda de aplicação ' + h(xa.perdaPct, 0) + " % — " + g(xa.perdaOrigem) + ". Sem preço e sem código SINAPI: vincule a composição no orçamento.</div>";
(xa.avisos || []).forEach(function (za) { ya += '<div class="cat-aviso">' + g(za) + "</div>"; });
(xa.pendentes || []).forEach(function (za) { ya += '<div class="cat-aviso">Fora das linhas — ' + g(za) + "</div>"; });
if (a.App && a.App.criarOrcamentoDoBIM) ya += '<div style="margin-top:6px"><button type="button" class="btn sm primary" data-cat-act="orcar">Lançar no orçamento</button></div>';
return ya;
}
function Y(xa) { var ya = /^(Sa ?[0-3](?:½| 1\/2)?|St ?[23])/i.exec(String(xa || "")); return ya ? ya[1] : String(xa || "—").slice(0, 28); }
function Z(xa) { return xa ? xa.demaosMin + (xa.demaosMin === 1 ? " demão" : " demãos") + " / " + h(xa.ndftMin_um, 0) + " µm" : "—"; }
function _() {
var xa = b().quadroSistemas(), ya = ["L", "M", "H", "VH"], za = { L: "Baixa (L)", M: "Média (M)", H: "Alta (H)", VH: "Muito alta (VH)" };
return '<p class="cat-nota">Sistema típico para aço carbono novo, jateado Sa 2½ (preparo e ligantes por demão na tabela de sistemas). EPS = espessura seca total em µm. Clique numa célula para calcular o consumo de tinta dela. “≡” = vale o sistema de outro par pela equivalência da ISO 12944-5. “—” = sem sistema com fonte neste catálogo (consultar o fabricante da tinta).</p>' +
u([{ t: "Ambiente" }].concat(ya.map(function (Aa) { return { t: za[Aa] }; })), xa.map(function (Aa) {
return "<tr><td><b>" + g(Aa.ambiente) + '</b> <span class="cat-fonte">' + g(Aa.nome) + "</span></td>" + ya.map(function (Ba) {
var Ca = Aa.celulas[Ba]; if (!Ca) return '<td class="cat-fonte">—</td>';
return '<td><a href="#" data-cat-quadro="' + Aa.ambiente + "|" + Ba + '" title="' + g(Ca.preparo || Ca.id) + '"><b>' + (Ca.epsTotal_um == null ? "?" : h(Ca.epsTotal_um, 0) + " µm") + "</b></a> · " + Ca.nDemaos + (Ca.nDemaos === 1 ? " demão" : " demãos") +
(Ca.via ? ' <span class="cat-fonte">≡ ' + g(Ca.via) + "</span>" : "") + (Ca.conferir ? ' <span class="pill cat-conf" title="sistema marcado para conferir">conferir</span>' : "") + (Ca.isoMin_um != null ? '<div class="cat-fonte">mín. ISO ' + h(Ca.isoMin_um, 0) + " µm</div>" : "") + "</td>";
}).join("") + "</tr>";
}));
}
function $() {
var xa = f(b().DADOS.pinturaSistemas), ya = f(xa.matrizIso12944_5), za = f(ya.tabela), Aa = [];
["C2", "C3", "C4", "C5"].forEach(function (Ba) {
["L", "M", "H", "VH"].forEach(function (Ca) {
var Da = b().matrizIso(Ba, Ca);
if (!Da) return;
var Ea = f(Da.tipos);
Aa.push("<tr><td><b>" + Ba + "</b></td><td>" + Ca + "</td>" + (Da.tipos ? "<td>" + Z(Ea.ZnR) + "</td><td>" + Z(Ea.miscEP) + "</td><td>" + Z(Ea.AKAY) + "</td>" : '<td colspan="3" class="cat-fonte">a ISO não propõe sistema — usar a categoria maior (ver observações)</td>') + "</tr>");
});
});
if (!Aa.length) return '<p class="cat-nota">Sem dados nesta pesquisa.</p>';
return '<p class="cat-nota">' + g(ya.descricao || "") + "</p>" + u([{ t: "Ambiente" }, { t: "Durab." }, { t: "Primer rico em zinco" }, { t: "Outros primers (EP/PU/silicato)" }, { t: "Alquídico / acrílico" }], Aa, "", true) +
e(ya.observacoes).map(function (Ba) { return '<p class="cat-fonte">' + g(Ba) + "</p>"; }).join("") +
'<p class="cat-fonte">' + g(ya.edicao || "") + " — " + e(ya.fontes).map(function (Ba) { return r(Ba); }).join(" · ") + " (tabela da ISO publicada por fabricantes; a norma é paga)</p>";
}
function aa() {
var xa = b(), ya = d(n.tinta.area, null);
if (ya == null || ya < 0) return '<span class="cat-erro">Área inválida: informe um número maior ou igual a zero (m²).</span>';
var za = xa.sistemaPintura(n.tinta.amb, n.tinta.dur);
if (!za) return '<span class="pill cat-conf">conferir</span> Não há sistema com fonte para ' + g(n.tinta.amb) + " / " + g(n.tinta.dur) + " neste catálogo — consulte o fabricante da tinta (ISO 12944-5).";
var Aa = {}; if (n.tinta.metodo) Aa.metodo = n.tinta.metodo; if (n.tinta.perda !== "" && d(n.tinta.perda, null) != null) Aa.perdaPct = d(n.tinta.perda, null);
var Ba = {}; Object.keys(n.tinta.sv).forEach(function (Fa) { if (d(n.tinta.sv[Fa], null) != null) Ba[Fa] = d(n.tinta.sv[Fa], null); }); if (Object.keys(Ba).length) Aa.sv = Ba;
var Ca = xa.consumoTinta(ya, za, Aa);
if (!Ca.ok) return '<span class="cat-erro">' + g(Ca.erro) + "</span>";
var Da = za.iso && za.iso.tipos ? " · ISO 12944-5 (mínimo, " + g(za.ambienteSolicitado) + "-" + g(za.durabilidadeSolicitada) + "): rico em zinco " + Z(za.iso.tipos.ZnR) + "; outros primers " + Z(za.iso.tipos.miscEP) + "; alquídico/acrílico " + Z(za.iso.tipos.AKAY) : "";
var Ea = (za.viaEquivalencia ? '<div class="cat-aviso">Não há sistema próprio para ' + g(za.ambienteSolicitado) + "-" + g(za.durabilidadeSolicitada) + ": vale o de " + g(za.viaEquivalencia) + " (equivalência da ISO 12944-5: subir uma categoria e descer uma durabilidade dá o mesmo sistema).</div>" : "") +
'<div><b>Sistema ' + g(za.id) + '</b> — preparo: <span title="' + g(za.preparo || "") + '">' + g(Y(za.preparo)) + "</span>" + (za.referencia ? " · referência: " + g(za.referencia) : "") + t(za.conferir, za.pendencia) + Da +
(za.alternativas && za.alternativas.length ? ' <span class="cat-fonte">(' + za.alternativas.length + " alternativa(s) de outras fontes)</span>" : "") + "</div>";
Ea += u([{ t: "Demão" }, { t: "Ligante" }, { t: "EPS (µm)", n: 1 }, { t: "SV (%)", n: 1 }, { t: "Rend. teórico (m²/L)", n: 1 }, { t: "Rend. com perda (m²/L)", n: 1 }, { t: "Litros", n: 1 }],
Ca.demaos.map(function (Fa) {
var Ga = '<input class="cat-sv" data-cat-in="tinta.sv.' + (Fa.ordem - 1) + '" inputmode="decimal" value="' + g(n.tinta.sv[Fa.ordem - 1] != null && n.tinta.sv[Fa.ordem - 1] !== "" ? n.tinta.sv[Fa.ordem - 1] : (Fa.sv_pct == null ? "" : h(Fa.sv_pct, Fa.sv_pct % 1 ? 1 : 0))) + '" title="' + g(Fa.svOrigem || "digite o SV da ficha técnica do produto") + '" placeholder="SV %">' + (Fa.svFaixa ? '<div class="cat-fonte">fichas: ' + h(Fa.svFaixa[0], 0) + "–" + h(Fa.svFaixa[1], 0) + "</div>" : "");
return "<tr><td>" + g(Fa.funcao) + (f(e(za.demaos)[Fa.ordem - 1]).produto ? '<div class="cat-fonte">ex.: ' + g(za.demaos[Fa.ordem - 1].produto) + "</div>" : "") + "</td><td>" + g(Fa.ligante || "—") + '</td><td class="n">' + (Fa.eps_um == null ? "—" : h(Fa.eps_um, 0)) + '</td><td class="n">' + Ga +
'</td><td class="n">' + (Fa.rendTeoricoM2L == null ? "—" : h(Fa.rendTeoricoM2L, 1)) + '</td><td class="n">' + (Fa.rendPraticoM2L == null ? "—" : h(Fa.rendPraticoM2L, 1)) + '</td><td class="n">' + (Fa.litros == null ? '<span class="pill cat-conf" title="' + g(Fa.motivo || "") + '">conferir</span>' : h(Fa.litros, 1) + (Fa.litrosFaixa && Math.abs(Fa.litrosFaixa[1] - Fa.litrosFaixa[0]) > 0.05 ? '<div class="cat-fonte">' + h(Fa.litrosFaixa[0], 1) + "–" + h(Fa.litrosFaixa[1], 1) + "</div>" : "")) + "</td></tr>";
}));
Ea += '<div style="margin-top:6px">EPS total do sistema: <b>' + (za.epsTotal_um == null ? "—" : h(za.epsTotal_um, 0) + " µm") + "</b> · Tinta total: <b class='g'>" + h(Ca.litrosTotal, 1) + " L</b>" + (Ca.completo && Math.abs(Ca.litrosFaixa[1] - Ca.litrosFaixa[0]) > 0.05 ? ' <span class="cat-fonte">(faixa pelo SV das fichas: ' + h(Ca.litrosFaixa[0], 1) + "–" + h(Ca.litrosFaixa[1], 1) + " L)</span>" : "") + (Ca.completo ? "" : " <span class='pill cat-conf'>incompleto</span>") + "</div>";
Ea += '<div class="cat-fonte">Perda de aplicação ' + h(Ca.perdaPct, 0) + " % — " + g(Ca.perdaOrigem) + ". Rendimento teórico = SV(%) × 10 ÷ EPS(µm); litros = área ÷ rendimento ÷ (1 − perda).</div>";
Ca.avisos.forEach(function (Fa) { Ea += '<div class="cat-aviso">' + g(Fa) + "</div>"; });
Ea += '<div class="cat-fonte">Fonte do sistema: ' + r(q(za)) + "</div>";
return Ea;
}
function ba() {
return '<div class="cat-calc" data-cat-calc="galv"><h4>Galvanização a fogo — camada mínima</h4><div class="lin">' +
'<label>Espessura do aço (mm)<input data-cat-in="galv.esp" inputmode="decimal" value="' + g(n.galv.esp) + '"></label></div>' +
'<div class="cat-res" data-cat-res="galv">' + ca() + "</div></div>";
}
function ca() {
var xa = b().galvanizacao(d(n.galv.esp, null));
if (!xa) return '<span class="pill cat-conf">conferir</span> Sem faixa com fonte para esta espessura neste catálogo.';
return "Camada local mínima <b>" + h(xa.local_um, 0) + " µm</b> · média mínima <b class='g'>" + h(xa.media_um, 0) + " µm</b>" + (xa.mediaGm2 ? " (" + h(xa.mediaGm2, 0) + " g/m²)" : "") +
' <span class="cat-fonte">' + g(xa.norma) + " — " + r(q(xa)) + "</span>" + t(xa.conferir, "tabela de fonte secundária");
}
function da(xa) {
if (!xa || typeof xa !== "object") return "—";
var ya = xa.min != null && xa.max != null ? h(xa.min, 0) + "–" + h(xa.max, 0) : (xa.max != null ? "< " + h(xa.max, 0) : "—");
return '<span title="' + g((xa.origem ? xa.origem + ". " : "") + (xa.texto || "")) + '">' + ya + '</span>' + (xa.origem ? '<div class="cat-fonte">' + g(z(xa.origem, 48)) + "</div>" : "");
}
function ea() {
var xa = f(b().DADOS.pinturaSistemas), ya = u([{ t: "Grau (ISO 8501-1)" }, { t: "Descrição" }, { t: "SSPC" }, { t: "NACE" }, { t: "Rugosidade (µm)" }, { t: "Uso" }, { t: "Fonte" }],
b().preparos().map(function (Aa) { return "<tr><td><b>" + g(Aa.id) + "</b>" + t(Aa.conferir, Aa.pendencia) + "</td><td>" + g(Aa.descricao || "") + "</td><td>" + g(Aa.sspc || "—") + "</td><td>" + g(Aa.nace || "—") + "</td><td>" + da(Aa.rugosidade_um) + "</td><td>" + g(Aa.uso || "") + "</td><td>" + r(q(Aa)) + "</td></tr>"; }),
"Sem dados de preparo nesta pesquisa.");
if (e(xa.primersExigencia).length) ya += u([{ t: "Primer" }, { t: "Grau de preparo" }, { t: "Observação" }, { t: "Fonte" }], xa.primersExigencia.map(function (Aa) {
return "<tr><td>" + g(Aa.primer || "") + t(Aa.conferir, Aa.pendencia) + "</td><td>" + g(Aa.grauPreparo || "") + "</td><td>" + g(Aa.obs || "") + "</td><td>" + r(q(Aa)) + "</td></tr>"; }));
if (e(xa.regrasPreparo).length) ya += '<ul class="cat-fonte">' + xa.regrasPreparo.map(function (Aa) { return "<li>" + g(Aa.regra || "") + " " + r(q(Aa)) + t(Aa.conferir, Aa.pendencia) + "</li>"; }).join("") + "</ul>";
var za = f(xa.rugosidadeGraus);
if (e(za.graus).length) ya += '<p class="cat-nota"><b>Rugosidade Rz (µm), ISO 8503-2 via fabricante:</b> ' + za.graus.map(function (Aa) { return g(Aa.grau + ": grit " + Aa.grit_um + ", granalha " + Aa.shot_um); }).join(" · ") + " " + r(q(za)) + "</p>";
return ya;
}
function fa() {
var xa = b().DADOS.pinturaSistemas || {};
return u([{ t: "Categoria" }, { t: "Perda do aço 1º ano" }, { t: "Perda do zinco 1º ano" }, { t: "Exterior" }, { t: "Interior" }, { t: "Fonte" }],
e(xa.corrosividade).map(function (ya) { var za = f(ya.perdaAco), Aa = f(ya.perdaZinco); return "<tr><td><b>" + g(ya.id) + "</b> " + g(ya.nome || "") + t(ya.conferir, ya.pendencia) + "</td><td>" + g((za.gm2 || "—") + " g/m² · " + (za.um || "—") + " µm") + "</td><td>" + g((Aa.gm2 || "—") + " g/m² · " + (Aa.um || "—") + " µm") + "</td><td>" + g(ya.exteriores || "") + "</td><td>" + g(ya.interiores || "") + "</td><td>" + r(q(ya)) + "</td></tr>"; }),
"Sem dados de corrosividade nesta pesquisa.") +
u([{ t: "Durabilidade" }, { t: "Anos" }, { t: "Edição" }, { t: "Fonte" }],
e(xa.durabilidade).map(function (ya) { return "<tr><td><b>" + g(ya.id) + "</b> " + g(ya.nome || "") + "</td><td>" + g(ya.anos || "") + "</td><td>" + g(ya.edicao || "") + "</td><td>" + r(q(ya)) + "</td></tr>"; }), "") +
'<p class="cat-fonte">A durabilidade é uma faixa de vida até a 1ª manutenção grande — não é garantia.</p>';
}
function ga() {
var xa = b().DADOS.pinturaSistemas || {};
return u([{ t: "Ambiente" }, { t: "Durab." }, { t: "Substrato" }, { t: "Preparo" }, { t: "Demãos (EPS µm)" }, { t: "EPS total", n: 1 }, { t: "Referência" }, { t: "Fonte" }],
e(xa.sistemas).map(function (ya) { return "<tr><td><b>" + g(ya.ambiente) + "</b></td><td>" + g(ya.durabilidade) + "</td><td>" + g(ya.substrato || "aço carbono") + "</td><td title=\"" + g(ya.preparo || "") + "\">" + g(Y(ya.preparo)) + "</td><td>" + e(ya.demaos).map(function (za) { return g((za.funcao || "") + ": " + (za.ligante || "—") + " " + (za.eps_um == null ? (e(za.eps_faixa_um).length ? za.eps_faixa_um.join("–") : "?") : za.eps_um) + " µm" + (za.produto ? " (ex.: " + za.produto + ")" : "")); }).join("<br>") + '</td><td class="n">' + (ya.epsTotal_um == null ? "—" : h(ya.epsTotal_um, 0)) + "</td><td>" + g(ya.referencia || "") + t(ya.conferir, ya.pendencia) + "</td><td>" + r(q(ya)) + "</td></tr>"; }),
"Sem sistemas nesta pesquisa.");
}
function ha() {
var xa = f(b().DADOS.galvanizacaoTinta), ya = f(xa.galvanizacao), za = f(xa.metalizacao), Aa = "";
if (e(ya.faixas).length) Aa += '<p class="cat-nota">Camada mínima do revestimento de zinco (peças de aço não centrifugadas) — <b>' + g(ya.norma || "") + "</b>. A tabela vem de fonte secundária" + (ya.fonteTabela ? " (" + r(ya.fonteTabela) + ")" : "") + t(ya.conferir, "A NBR 6323:2025 não foi lida (norma paga): conferir a tabela na norma adotada.") + "</p>" +
u([{ t: "Espessura do aço" }, { t: "Local mín. (µm)", n: 1 }, { t: "Média mín. (µm)", n: 1 }, { t: "Local mín. (g/m²)", n: 1 }, { t: "Média mín. (g/m²)", n: 1 }], ya.faixas.map(function (Ca) { return "<tr><td>" + g(Ca.rotulo || "") + '</td><td class="n">' + h(Ca.local_um, 0) + '</td><td class="n">' + h(Ca.media_um, 0) + '</td><td class="n">' + (Ca.localGm2 == null ? "—" : h(Ca.localGm2, 0)) + '</td><td class="n">' + (Ca.mediaGm2 == null ? "—" : h(Ca.mediaGm2, 0)) + "</td></tr>"; }), "", true);
var Ba = f(ya.tabelaNBR6323_edicaoAnterior);
if (e(Ba.linhas).length) Aa += '<p class="cat-nota"><b>Atenção:</b> a tabela da NBR 6323 de edição anterior a 2016 (citada em artigo da ABRACO) é mais fina que a da ISO 1461:2022 — ' + e(Ba.linhas).slice(1, 4).map(function (Ca) { return g(Ca.peca + ": média " + Ca.media_um + " µm"); }).join("; ") + ". Conferir a tabela da edição em vigor da NBR 6323 antes de especificar. " + r(q(Ba)) + "</p>";
if (e(ya.durabilidade).length) Aa += '<h4 style="margin:10px 0 6px">Durabilidade do zinco por categoria (anos até a 1ª manutenção; ISO 14713-1 / ICZ)</h4>' + u([{ t: "Categoria" }, { t: "Perda do zinco (µm/ano)" }, { t: "85 µm" }, { t: "140 µm" }, { t: "200 µm" }], ya.durabilidade.map(function (Ca) { return "<tr><td><b>" + g(Ca.categoria) + "</b></td><td>" + g(Ca.perda_um_ano || "—") + "</td><td>" + g(Ca.vidaAnos_85um || "—") + "</td><td>" + g(Ca.vidaAnos_140um || "—") + "</td><td>" + g(Ca.vidaAnos_200um || "—") + "</td></tr>"; }), "", true) + '<p class="cat-fonte">' + g(ya.durabilidadeBase || "") + "</p>";
if (ya.duplex) Aa += '<p class="cat-nota"><b>Duplex (galvanização + pintura):</b> ' + g(typeof ya.duplex === "string" ? ya.duplex : ya.duplex.texto || "") + "</p>";
if (f(ya.reparo).texto) Aa += '<p class="cat-nota"><b>Reparo de peça galvanizada:</b> ' + g(ya.reparo.texto) + "</p>";
if (e(ya.limitacoes).length) Aa += '<p class="cat-nota"><b>Limitações do projeto:</b></p><ul class="cat-fonte">' + ya.limitacoes.map(function (Ca) { return "<li>" + (Ca.tema ? "<b>" + g(Ca.tema) + ":</b> " : "") + g(Ca.texto || Ca) + "</li>"; }).join("") + "</ul>";
if (e(ya.galvanizadoras).length) Aa += u([{ t: "Galvanizadora" }, { t: "Cidade/UF" }, { t: "Banheira (m)" }], ya.galvanizadoras.map(function (Ca) { return "<tr><td>" + s([Ca]) + "</td><td>" + g(Ca.cidade_uf || "") + "</td><td>" + g(Ca.banheira_m || "") + "</td></tr>"; })) + '<p class="cat-fonte">' + g(ya.galvanizadorasNota || "") + "</p>";
if (e(za.espessuras).length) Aa += '<h4 style="margin:10px 0 6px">Metalização (aspersão térmica de Zn/Al)</h4>' + u([{ t: "Ambiente" }, { t: "Revestimento" }, { t: "EPS (µm)", n: 1 }, { t: "Observação" }, { t: "Fonte" }], za.espessuras.map(function (Ca) { return "<tr><td>" + g(Ca.ambiente) + "</td><td>" + g(Ca.revestimento || "") + '</td><td class="n">' + g(Ca.eps_um) + "</td><td>" + g(Ca.obs || "") + "</td><td>" + r(q(Ca)) + "</td></tr>"; })) + (za.preparo ? '<p class="cat-fonte"><b>Preparo:</b> ' + g(za.preparo) + "</p>" : "") + (e(za.observacoes).length ? '<ul class="cat-fonte">' + za.observacoes.map(function (Ca) { return "<li>" + g(Ca) + "</li>"; }).join("") + "</ul>" : "") +
(e(za.pendencias).length ? '<p class="cat-fonte"><span class="pill cat-conf">conferir</span> ' + g(za.pendencias.join(" · ")) + "</p>" : "");
return Aa || '<p class="cat-nota">Sem dados nesta pesquisa.</p>';
}
function ia() {
return V() +
x("Quadro de seleção: sistema por ambiente e durabilidade", _(), true) + ba() +
x("Preparo de superfície (“escova” = limpeza mecânica St 2/St 3; jato Sa 1 a Sa 3)", ea(), true) +
x("Corrosividade do ambiente e durabilidade (ISO 12944-1/-2)", fa()) +
x("Mínimos da ISO 12944-5 (demãos e EPS por ambiente, durabilidade e tipo de primer)", $()) +
x("Sistemas de pintura por ambiente e durabilidade", ga()) +
x("Galvanização a fogo e metalização", ha());
}
var ja = { edicaoBase: "Edição lida", faixaIdentificacao: "Faixa de identificação", inscricoes: "Inscrições", sentidoFluxo: "Sentido do fluxo", legenda: "Legenda", reservatorios: "Reservatórios", tolerancia: "Tolerância de cor",
largura: "Largura", divisao: "Divisão", aplicacaoParcial: "Aplicação parcial", obrigatoria: "Onde é obrigatória", aguaIncendio: "Água de incêndio", contraste: "Contraste", cor: "Cor das letras", pressao: "Pressão" };
function ka(xa, ya) {
var za = "";
Object.keys(f(xa)).forEach(function (Aa) {
if (Aa === "fonte" || Aa === "conferir" || Aa === "pendencia" || Aa === "fonteSecundaria") return;
var Ba = xa[Aa], Ca = ja[Aa] || Aa;
if (Ba && typeof Ba === "object") za += '<li><b>' + g(Ca) + ":</b><ul>" + ka(Ba, (ya || 0) + 1) + "</ul></li>";
else if (Ba != null && Ba !== "") za += "<li><b>" + g(Ca) + ":</b> " + g(Ba) + "</li>";
});
return za;
}
function la(xa) { var ya = xa.hex; return /^#[0-9a-f]{6}$/i.test(String(ya || "")) ? '<span class="cat-amostra" style="background:' + g(ya) + '" title="amostra de tela — não substitui o leque Munsell/RAL"></span>' : ""; }
function ma() {
var xa = b(), ya = xa.statusCores();
var za = x("Situação das normas de cor — o que a NR-26 manda e quais normas ABNT valem", '<p style="margin:0">' + g(ya.status || "Sem conclusão registrada.") + "</p>" +
(ya.normas.length ? u([{ t: "Norma" }, { t: "Edição" }, { t: "Situação" }, { t: "O que cobre" }, { t: "Fonte" }], ya.normas.map(function (Ba) { return "<tr><td><b>" + g(Ba.norma) + "</b>" + t(Ba.conferir, Ba.pendencia) + "</td><td>" + g(Ba.edicao || "") + "</td><td>" + g(Ba.status || "") + (Ba.substituidaPor ? " → " + g(Ba.substituidaPor) : "") + "</td><td>" + g(Ba.cobre || "") + (Ba.reconfirmacao ? '<div class="cat-fonte">' + g(Ba.reconfirmacao) + "</div>" : "") + "</td><td>" + r(q(Ba)) + "</td></tr>"; })) : ""), false);
za += x("Cores de segurança", u([{ t: "Cor" }, { t: "Significado e usos" }, { t: "Munsell" }, { t: "RAL" }, { t: "Fonte" }],
xa.coresSeguranca().map(function (Ba) { return "<tr><td>" + la(Ba) + "<b>" + g(Ba.nome || Ba.id) + "</b>" + t(Ba.conferir, Ba.pendencia) + "</td><td>" + g(Ba.significado || "") + (e(Ba.usos).length ? '<div class="cat-fonte">' + g(Ba.usos.join("; ")) + "</div>" : "") + "</td><td>" + g(Ba.munsell || "—") + "</td><td>" + g(Ba.ral || (Ba.aproximacaoRal ? "≈ " + Ba.aproximacaoRal : "—")) + "</td><td>" + r(q(Ba)) + "</td></tr>"; }), "Sem dados de cores nesta pesquisa."), true);
za += x("Identificação de tubulações por fluido", u([{ t: "Fluido" }, { t: "Cor" }, { t: "Munsell" }, { t: "Fonte" }],
xa.coresTubulacao().map(function (Ba) { return "<tr><td>" + g(Ba.fluido) + t(Ba.conferir, Ba.pendencia) + "</td><td>" + g(Ba.cor || "") + (Ba.faixa ? ' <span class="cat-fonte">faixa: ' + g(Ba.faixa) + "</span>" : "") + "</td><td>" + g(Ba.munsell || "—") + "</td><td>" + r(q(Ba)) + (Ba.fonteSecundaria ? ' <span class="cat-fonte">(fonte secundária)</span>' : "") + "</td></tr>"; }), "Sem dados nesta pesquisa."));
var Aa = f(f(b().DADOS.cores).tubulacaoRegras);
if (Object.keys(Aa).length) za += x("Faixa de identificação das tubulações (regras da NBR 6493, edição 1994 lida)", "<ul>" + ka(Aa) + "</ul>" + '<p class="cat-fonte">' + r(q(Aa)) + t(Aa.conferir, Aa.pendencia) + "</p>");
za += x("Onde usar: guarda-corpo, escada, plataforma, tanques", u([{ t: "Item" }, { t: "Cor" }, { t: "Justificativa" }, { t: "Base" }, { t: "Fonte" }],
xa.coresAplicacoes().map(function (Ba) { return "<tr><td><b>" + g(Ba.item) + "</b>" + t(Ba.conferir, Ba.pendencia) + "</td><td>" + g(Ba.cor || "") + (Ba.munsell ? ' <span class="cat-fonte">' + g(Ba.munsell) + "</span>" : "") + "</td><td>" + g(Ba.justificativa || "") + "</td><td>" + g({ norma: "norma", regulamento: "regulamento", pratica: "prática de mercado" }[Ba.tipoFonte] || Ba.tipoFonte || "") + "</td><td>" + r(q(Ba)) + "</td></tr>"; }), "Sem dados nesta pesquisa."));
return za + '<p class="cat-nota">A amostra de cor na tela não substitui o leque de cores Munsell/RAL nem a ficha da tinta: confirmar o código na norma adotada pelo projeto.</p>';
}
function na() {
var xa = b(), ya = xa.normas(), za = xa.pendencias(), Aa = xa.pendenciasAgrupadas ? xa.pendenciasAgrupadas() : null;
return '<p class="cat-nota">Edição vigente conferida em catálogo oficial (ABNT, ISO, ASTM) e a situação de cada norma citada no catálogo.</p>' +
u([{ t: "Norma" }, { t: "Título" }, { t: "Edição vigente" }, { t: "Situação" }, { t: "Fonte" }],
ya.map(function (Ba) { return "<tr><td><b>" + g(Ba.norma) + "</b></td><td>" + g(Ba.titulo || "") + "</td><td>" + g(z(Ba.edicaoVigente || Ba.edicao || "—", 70)) + "</td><td title=\"" + g(Ba.status || "") + "\">" + g(z(Ba.status || "", 64)) + (Ba.substituidaPor ? " → " + g(Ba.substituidaPor) : "") + t(Ba.status === "conferir", Ba.observacao) + "</td><td>" + r(q(Ba)) + "</td></tr>"; }), "Nenhuma norma registrada.") +
'<h4 style="margin:12px 0 6px">Pendências (' + za.length + (Aa ? " itens em " + Aa.length + " grupos" : "") + ") — o que não pôde ser confirmado em fonte pública</h4>" +
(Aa ? oa(Aa) :
u([{ t: "Onde" }, { t: "Item" }, { t: "Pendência" }], za.map(function (Ba) { return "<tr><td class='cat-fonte'>" + g(Ba.caminho) + "</td><td>" + g(Ba.item) + "</td><td>" + g(Ba.pendencia) + "</td></tr>"; }), "Nenhuma pendência registrada."));
}
function oa(xa) {
if (!xa.length) return '<p class="cat-nota">Nenhuma pendência registrada.</p>';
var ya = [], za = {};
xa.forEach(function (Ca) { if (!za[Ca.secao]) { za[Ca.secao] = []; ya.push(Ca.secao); } za[Ca.secao].push(Ca); });
function Aa(Ca) { return "<li>" + g(Ca.item || Ca.caminho) + (Ca.pendencia && Ca.pendencia !== "conferir na fonte" ? ' <span class="cat-fonte">— ' + g(Ca.pendencia) + "</span>" : "") + "</li>"; }
function Ba(Ca) {
var Da = Ca.membros, Ea = Da.reduce(function (Ga, Ha) { return Ga + Ha.subitens.length; }, 0);
if (Da.length === 1 && !Ea) return g(Da[0].item || "—");
var Fa = Da.length > 1 ? Da.length + " itens" : g(Da[0].item || "item");
if (Ea) Fa += " · " + Ea + " subite" + (Ea > 1 ? "ns" : "m");
return "<details><summary>" + Fa + "</summary><ul style='margin:4px 0 0 16px;padding:0'>" + Da.map(function (Ga) {
return "<li><b>" + g(Ga.item || Ga.caminho) + "</b>" + (Ga.pendencia !== Ca.pendencia ? ' <span class="cat-fonte">— ' + g(Ga.pendencia) + "</span>" : "") +
(Ga.subitens.length ? "<ul style='margin:2px 0 0 14px;padding:0'>" + Ga.subitens.map(Aa).join("") + "</ul>" : "") + "</li>";
}).join("") + "</ul></details>";
}
return ya.map(function (Ca) {
var Da = za[Ca], Ea = Da.reduce(function (Fa, Ga) { return Fa + Ga.total; }, 0);
return x(Ca + " — " + Ea + " pendência" + (Ea > 1 ? "s" : "") + " em " + Da.length + " grupo" + (Da.length > 1 ? "s" : ""),
u([{ t: "Onde" }, { t: "Item" }, { t: "Pendência" }], Da.map(function (Fa) {
return "<tr><td class='cat-fonte'>" + g(Fa.onde) + "</td><td>" + Ba(Fa) + "</td><td>" + g(Fa.pendencia) + "</td></tr>"; })), false);
}).join("");
}
function pa() {
if (n.aba === "br") return c() ? c().corpo() : '<p class="cat-erro">O Catálogo BR não carregou (js/acocatalogobr.js).</p>';
if (!b()) return y();
if (n.aba === "chapas") return R();
if (n.aba === "pintura") return ia();
if (n.aba === "cores") return ma();
if (n.aba === "normas") return na();
return C();
}
function qa() {
var xa = b(), ya = xa ? xa.resumo() : null;
return o + '<div class="cat-raiz" data-cat="raiz"><p class="cat-nota" data-cat="nota"' + (n.aba === "br" ? ' style="display:none"' : "") + '>Consulta técnica — <b>não é cálculo estrutural nem especificação de projeto</b>. Cada dado traz a fonte; o que não foi confirmado aparece como <span class="pill cat-conf">conferir</span>.' +
(ya ? " Catálogo " + g(ya.versao) + " · " + ya.acos + " aços · " + ya.sistemas + " sistemas de pintura · " + ya.pendencias + " pendência(s)." : "") + '</p>' +
'<div class="tabs" data-cat="abas">' + m.map(function (za) { return '<div class="tab' + (za.id === n.aba ? " ativa" : "") + '" data-cat-aba="' + za.id + '">' + g(za.rotulo) + "</div>"; }).join("") + "</div>" +
'<div data-cat="corpo">' + pa() + "</div></div>";
}
function ra() { return a.document ? a.document.querySelector('[data-cat="raiz"]') : null; }
function sa() {
var xa = ra(); if (!xa) return;
var ya = xa.querySelector('[data-cat="corpo"]'); if (ya) ya.innerHTML = pa();
[].forEach.call(xa.querySelectorAll("[data-cat-aba]"), function (Aa) { Aa.classList.toggle("ativa", Aa.getAttribute("data-cat-aba") === n.aba); });
var za = xa.querySelector('[data-cat="nota"]'); if (za) za.style.display = n.aba === "br" ? "none" : "";
if (n.aba === "br" && c()) c().ligar();
}
function ta(xa, ya) {
var za = xa.split(".");
if (za.length === 3) n[za[0]][za[1]][za[2]] = ya; else if (za.length === 2) n[za[0]][za[1]] = ya; else n[za[0]] = ya;
if (za[0] === "tinta" && (za[1] === "amb" || za[1] === "dur")) n.tinta.sv = {};
}
function ua(xa) {
var ya = xa.getAttribute("data-cat-in"); if (!ya) return;
ta(ya, xa.type === "checkbox" ? xa.checked : xa.value);
var za = ra(); if (!za) return;
var Aa = ya.split(".")[0], Ba;
if (ya === "grade.fab") { n.grade.tipo = ""; sa(); return; }
if (Aa === "tinta" && n.quant) { n.quant = null; var Ca = za.querySelector('[data-cat-res="quant"]'); if (Ca) Ca.innerHTML = ""; }
if (Aa === "peso" || Aa === "tinta" || Aa === "galv" || Aa === "grade") {
Ba = za.querySelector('[data-cat-res="' + Aa + '"]');
if (Ba) Ba.innerHTML = Aa === "peso" ? E() : Aa === "tinta" ? aa() : Aa === "galv" ? ca() : P();
if (/^tinta\.sv\./.test(ya)) {
var Da = za.querySelector('[data-cat-in="' + ya + '"]');
if (Da) { Da.focus(); try { var Ea = Da.value.length; Da.setSelectionRange(Ea, Ea); } catch (Ga) {} }
}
return;
}
var Fa = za.querySelector('[data-cat-lista="acos"]'); if (Fa) Fa.innerHTML = B();
}
function va() {
var xa = ra(); if (!xa) return;
xa.addEventListener("click", function (ya) {
var za = ya.target && ya.target.closest ? ya.target.closest("[data-cat-act]") : null;
if (za) {
var Aa = za.getAttribute("data-cat-act");
if (Aa === "quantitativo") { n.quant = W(); var Ba = ra() && ra().querySelector('[data-cat-res="quant"]'); if (Ba) Ba.innerHTML = X(n.quant); }
else if (Aa === "orcar" && n.quant && n.quant.ok && a.App && a.App.criarOrcamentoDoBIM) {
var Ca = ""; try { Ca = a.BimMetalUI && a.BimMetalUI.nomeObra ? a.BimMetalUI.nomeObra() : ""; } catch (Ha) {}
a.UI.fecharModal(); a.App.criarOrcamentoDoBIM(n.quant.orcamento, Ca);
}
return;
}
var Da = ya.target && ya.target.closest ? ya.target.closest("[data-cat-quadro]") : null;
if (Da) {
ya.preventDefault(); var Ea = Da.getAttribute("data-cat-quadro").split("|");
n.tinta.amb = Ea[0]; n.tinta.dur = Ea[1]; n.tinta.sv = {}; sa();
var Fa = ra() && ra().querySelector('[data-cat-calc="tinta"]'); if (Fa && Fa.scrollIntoView) Fa.scrollIntoView({ block: "nearest" });
return;
}
var Ga = ya.target && ya.target.closest ? ya.target.closest("[data-cat-aba]") : null;
if (!Ga) return;
n.aba = Ga.getAttribute("data-cat-aba"); sa();
});
xa.addEventListener("toggle", function (ya) { var za = ya.target; if (za && za.getAttribute && za.getAttribute("data-cat-sec")) n.aberto[za.getAttribute("data-cat-sec")] = !!za.open; }, true);
xa.addEventListener("input", function (ya) { ua(ya.target); });
xa.addEventListener("change", function (ya) { ua(ya.target); });
}
var wa = {
COMANDOS: l, ABAS: m,
ids: function () { return l.map(function (xa) { return xa.id; }); },
registrar: function (xa) {
if (!b()) return false;
var ya = this;
xa["met-catalogo"] = function () { try { ya.abrir(n.aba === "br" ? "acos" : null); } catch (za) { j("Catálogo industrial: " + (za && za.message ? za.message : za), "erro", 8000); } return true; };
xa["met-catalogo-br"] = function () { try { ya.abrir("br"); } catch (za) { j("Catálogo BR: " + (za && za.message ? za.message : za), "erro", 8000); } return true; };
return true;
},
abrir: function (xa) {
if (!a.UI || !a.UI.modal) return false;
if (xa) n.aba = xa;
a.UI.modal(n.aba === "br" ? "Catálogo BR — perfis, chapas, placas, chumbadores, parafusos e telhas" : "Catálogo industrial — aços, chapas, proteção e cores", qa(), [{ texto: "Fechar", classe: "primary", onClick: function () { a.UI.fecharModal(); } }]);
if (a.UI.modalConsulta) a.UI.modalConsulta();
var ya = a.document.getElementById("modal-bg"); if (ya) { var za = ya.querySelector(".modal"); if (za) za.className += " largo"; }
va();
if (n.aba === "br" && c()) c().ligar();
return true;
},
aba: function (xa) { n.aba = xa; sa(); return n.aba; },
fechar: function () { if (a.UI && a.UI.fecharModal) a.UI.fecharModal(); },
aberto: function () { return !!ra(); },
estado: function () { return n; }
};
a.MetalCatalogoUI = wa;
if (typeof module !== "undefined" && module.exports) module.exports = wa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
