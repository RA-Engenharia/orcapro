/*RA:c0488ddec3dcf016c6db046f64156586:0c5b6c626bfabef09f4dce1a344140ab*/
(function (a) {
"use strict";
function b(n) { return Array.isArray(n) ? n : []; }
function c(n) { return typeof n === "number" && isFinite(n); }
function d(n) { return String(n == null ? "" : n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(n, o) {
if (!(c(Number(n)) && n !== null && n !== "")) return "[valor indefinido]";
var p = (Math.round(Number(n) * Math.pow(10, o)) / Math.pow(10, o)).toFixed(o).split("."), q = p[0].charAt(0) === "-", r = q ? p[0].slice(1) : p[0];
r = r.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (q ? "-" : "") + r + (p[1] ? "," + p[1] : "");
}
function f(n) { return (n < 10 ? "0" : "") + n; }
function g(n, o) { var p = n == null ? "" : String(n).trim(); return p ? d(p) : '<span class="ph">[' + d(o) + "]</span>"; }
function h(n) { return d(n).replace(/\[informar\]/g, '<span class="ph">[informar]</span>'); }
var i = [
"Aprovação do projeto pelo município, licença ambiental, anuência da concessionária e registro em cartório (Lei 6.766/1979, arts. 18 a 24): o memorial não substitui nenhum deles.",
"Levantamento topográfico: a gleba, os cursos d'água e a superfície são os que foram trazidos ao programa. Relevo de satélite NÃO é levantamento nos termos da NBR 13133; a declividade e a APP precisam ser conferidas sobre levantamento planialtimétrico antes da aprovação.",
"Os percentuais de áreas públicas, o lote mínimo maior que o federal, os recuos e os índices urbanísticos: são da legislação do município e só entram quando informados.",
"Raio das esquinas, rampas de acessibilidade e geometria das interseções: calculados na ferramenta de Vias (INF-4); aqui as quadras têm esquina em ângulo vivo.",
"Análise de risco geológico, de inundação e de solo contaminado (Lei 6.766/1979, art. 3º, parágrafo único, I, II, IV e V): exigem laudo; o programa só verifica a declividade.",
"Pavimentação, drenagem, esgoto, água e energia: dimensionados nas ferramentas próprias; o loteamento só entrega o traçado."
];
function j() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}" +
"h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #3E7D3A;padding-bottom:3px;color:#2c5d2a}h3{font-size:13px;margin:14px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eef3ee}td.n,th.n{text-align:right;white-space:nowrap}" +
".ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b7d6b3;background:#f1f8f0}" +
".vm{color:#b91c1c;font-weight:700}tr.ruim td{background:#fdf2f2}.lote{page-break-before:always}" +
"ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}.cap{border:1px solid #9ca3af;padding:14px 18px;margin-bottom:12px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
}
function k(n, o, p, q) {
var r = "<table><thead><tr>";
n.forEach(function (s, t) { r += "<th" + (p && p.indexOf(t) >= 0 ? ' class="n"' : "") + ">" + d(s) + "</th>"; });
r += "</tr></thead><tbody>";
o.forEach(function (s, t) { r += "<tr" + (q && q[t] ? ' class="' + q[t] + '"' : "") + ">"; s.forEach(function (u, v) { r += "<td" + (p && p.indexOf(v) >= 0 ? ' class="n"' : "") + ">" + u + "</td>"; }); r += "</tr>"; });
return r + "</tbody></table>";
}
function l(n, o) {
o = o || {};
if (!n || !n.ok) return { ok: false, motivo: (n && n.motivo) || "Sem resultado de loteamento para o memorial." };
var p = b(n.quadro && n.quadro.linhas).reduce(function (T, U) { return U.id === "gleba" ? T : T + (Number(U.area) || 0); }, 0), q = n.quadro && c(n.quadro.tolerancia) ? n.quadro.tolerancia : 0.01;
if (!n.quadro || !n.gleba || !(Math.abs(n.gleba.area - p) <= q)) return { ok: false, motivo: "O quadro de áreas NÃO fecha com a área da gleba (diferença de " + e(n.gleba ? n.gleba.area - p : 0, 4) + " m²): o memorial não é emitido." };
var r = o.obra || {}, s = o.documento || {}, t = o.responsavel || {}, u = s.data || (function () { var T = new Date(); return f(T.getDate()) + "/" + f(T.getMonth() + 1) + "/" + T.getFullYear(); })();
var v = [], w = 0, x = b(n.pendencias).slice(), y = b(n.avisos).slice(), z = [], A = n.quadro, B = n.def;
function C(T, U, V) { v.push({ id: T, titulo: U, html: V }); }
function D(T, U, V, W) { w++; return k(T, U, V, W); }
var E = A.linhas, F = {}; E.forEach(function (T) { F[T.id] = T; });
C("empreendimento", "Empreendimento e gleba",
D(["Item", "Valor"], [["Nome do loteamento", g(B.nome === "Loteamento" ? "" : B.nome, "NOME DO LOTEAMENTO")], ["Proprietário / loteador", g(r.proprietario, "PROPRIETÁRIO / LOTEADOR")], ["Município", g(r.cidade, "MUNICÍPIO")], ["Endereço / localização", g(r.endereco || o.local, "ENDEREÇO")], ["Matrícula e registro da gleba", g("", "MATRÍCULA")],
["Área da gleba", e(n.gleba.area, 2) + " m² (" + e(n.gleba.area / 10000, 4) + " ha)"], ["Perímetro", e(n.gleba.perimetro, 2) + " m"], ["Vértices", String(n.gleba.vertices)],
["Quadras · lotes · ruas", n.quadras.length + " quadras · " + n.lotes.length + " lotes · " + n.ruas.length + " ruas (" + e(n.resumo.comprimentoRuas, 1) + " m de eixo)"]]) +
'<p class="nota">Azimutes e rumos referidos ao norte verdadeiro, pela implantação da obra (ângulo do norte: ' + e(n.norte || 0, 4) + "°), contados no sentido horário. Vértices numerados no sentido horário, a partir do V1. Coordenadas em metros do modelo (x leste, z sul).</p>" +
b(n.notasTecnicas).slice(1).map(function (T) { return '<p class="nota"><b>Atenção:</b> ' + d(T) + "</p>"; }).join(""));
C("divisas", "Memorial descritivo da gleba (divisas)",
"<p>Partindo do vértice 1 e seguindo no sentido do desenho, a divisa tem os seguintes lados:</p>" +
D(["Lado", "De", "Para", "Distância (m)", "Azimute", "Rumo", "Confrontante"], n.gleba.lados.map(function (T, U) { return [String(U + 1), "V" + T.de, "V" + T.para, e(T.dist, 2), d(T.az), d(T.rumo), '<span class="ph">[confrontante — informar]</span>']; }), [3]) +
D(["Vértice", "x (m)", "z (m)"], n.gleba.anel.p.map(function (T, U) { return ["V" + (U + 1), e(T[0], 3), e(T[1], 3)]; }), [1, 2]) +
'<p class="nota">Os confrontantes da divisa dependem da matrícula e das divisas vizinhas: o programa não os conhece e não os inventa.</p>');
var G = n.restricoes.map(function (T) {
return [d(T.nome), T.tipo === "app" ? "APP" : "Faixa não edificável", T.descontado === false ? "não descontada" : (T.largura != null ? "curso de " + e(T.largura, 2) + " m; faixa " + e(T.faixa, 2) + " m de cada lado da margem" : (T.dominio != null ? "domínio " + e(T.dominio, 2) + " m; faixa " + e(T.faixa, 2) + " m" : "polígono desenhado")), d(T.fonte)];
});
C("restricoes", "Restrições à área loteável e fundamento legal",
(G.length ? D(["Elemento", "Tipo", "Parâmetro adotado", "Fundamento"], G) : "<p>Nenhum curso d'água, rodovia ou ferrovia foi marcado na gleba.</p>") +
(n.declividadeInfo.verificada ? "<p>Declividade ≥ " + e(n.declividadeInfo.limite, 0) + " %: " + n.declividadeInfo.trianguloAcima + " de " + n.declividadeInfo.triangulosTotal + " triângulos da superfície acima do limite. Fundamento: " + d(n.fontes.filter(function (T) { return /art\. 3º/.test(T); })[0] || "") + ".</p>" : '<p class="ph">Declividade NÃO verificada: sem superfície do terreno.</p>') +
"<h3>Textos de lei consultados</h3><ul><li>Lei 6.766/1979 (parcelamento do solo urbano), texto compilado: " + d(n.leis.l6766) + "</li><li>Lei 12.651/2012 (Código Florestal), texto compilado: " + d(n.leis.l12651) + "</li></ul>" +
'<p class="nota">Texto vigente conferido em 06/12/2026. No texto vigente da Lei 6.766 o art. 4º, III trata da faixa de rodovia, o III-A da de ferrovia e o III-B das faixas marginais de cursos d\'água em área urbana consolidada. Conferir a redação em vigor antes de assinar.</p>');
var H = (a.InfLote && a.InfLote.PARAM_MUNICIPIO) || [];
C("municipio", "Parâmetros do município",
D(["Parâmetro", "Valor informado"], H.map(function (T) { var U = B.municipio[T.k]; return [d(T.rot), U == null ? '<span class="ph">parâmetro do município — informe</span>' : e(U, 2)]; })) +
"<p>Mínimos federais aplicados quando o município não informa mais restritivo: lote de " + n.minimos.area + " m² e frente de " + n.minimos.frente + " m (" + d(n.fontes[0]) + ").</p>" +
'<p class="nota">Base de cálculo dos percentuais: ' + (A.base === "loteavel" ? "área loteável (gleba menos APP, faixa e declividade)" : "área total da gleba") + ". O município fixa a base: confirme.</p>");
C("viario", "Sistema viário",
n.ruas.length ? D(["Rua", "Seção-tipo", "Largura total (m)", "Comprimento do eixo (m)"], n.ruas.map(function (T) { return [d(T.nome), d(T.secao), e(T.largura, 2), e(T.comprimento, 2)]; }), [2, 3]) +
"<p>Área do sistema viário dentro da área loteável: <b>" + e(F.viario.area, 2) + " m²</b> (" + e(F.viario.pctGleba, 2) + " % da gleba).</p>" : '<p class="ph">Nenhuma rua definida: o loteamento não tem sistema viário.</p>');
C("quadras", "Quadras",
D(["Quadra", "Área (m²)", "Lotes", "Área dos lotes (m²)", "Remanescente (m²)", "Lados"], n.quadras.map(function (T) { return [d(T.nome), e(T.area, 2), String(T.lotes.length), e(T.areaLotes, 2), e(T.areaResto, 2), String(T.anel.p.length)]; }), [1, 2, 3, 4, 5]));
C("quadro", "Quadro de áreas",
D(["Descrição", "Área (m²)", "% da gleba", "% da área loteável"], E.map(function (T) { return [d(T.nome), e(T.area, 2), e(T.pctGleba, 2), T.pctLoteavel == null ? "—" : e(T.pctLoteavel, 2)]; }).concat([["<b>SOMA das parcelas</b>", "<b>" + e(A.soma, 2) + "</b>", "<b>" + e(100 * A.soma / F.gleba.area, 2) + "</b>", ""]]), [1, 2, 3]) +
'<div class="cx' + (A.fecha ? " ok" : "") + '">' + (A.fecha ? "OK — o quadro FECHA: gleba " + e(F.gleba.area, 2) + " m² = soma das parcelas " + e(A.soma, 2) + " m² (diferença " + e(A.erro, 4) + " m²)." : "FALHA — o quadro NÃO fecha: diferença de " + e(A.erro, 4) + " m².") + "</div>" +
"<p>Área loteável (gleba − APP − faixa não edificável − declividade): <b>" + e(A.areaLoteavel, 2) + " m²</b>. Áreas públicas (viário + verde + institucional): <b>" + e(A.areaPublica, 2) + " m²</b>.</p>" +
"<h3>Comparação com os percentuais do município</h3>" + D(["Item", "Calculado (%)", "Parâmetro do município (%)", "Situação"], A.comparacao.map(function (T) { return [d(T.nome), e(T.pct, 2), T.ref == null ? '<span class="ph">informe</span>' : e(T.ref, 2), T.ok === false ? '<span class="vm">' + d(T.situacao) + "</span>" : (T.ok === null ? '<span class="ph">' + d(T.situacao) + "</span>" : d(T.situacao))]; }), [1, 2]) +
'<p class="nota">Ordem de contagem: APP, faixa não edificável, declividade, viário, áreas públicas desenhadas, lotes, remanescente — cada metro quadrado entra uma vez só.</p>');
var I = n.lotes.filter(function (T) { return !T.ok; });
C("lotes", "Relação dos lotes",
(I.length ? '<div class="cx"><span class="vm">' + I.length + " lote(s) NÃO atendem ao mínimo:</span> " + I.slice(0, 12).map(function (T) { return d(T.id) + " (" + d(T.motivos.join("; ")) + ")"; }).join(" · ") + (I.length > 12 ? " …" : "") + "</div>" : "") +
D(["Lote", "Quadra", "Área (m²)", "Frente (m)", "Esquina", "Situação"], n.lotes.map(function (T) { return [d(T.id), d(T.quadra), e(T.area, 2), e(T.frente, 2), T.esquina ? "sim" : "não", T.ok ? "atende" : '<span class="vm">' + d(T.motivos.join("; ")) + "</span>"]; }), [2, 3], n.lotes.map(function (T) { return T.ok ? "" : "ruim"; })));
if (o.porLote !== false) {
var J = '<p>Cada lote é descrito a partir do primeiro vértice, no sentido do desenho. Rumos a partir do norte' + (n.norte ? " verdadeiro" : " do projeto") + ".</p>";
n.lotes.forEach(function (T) {
J += '<div class="lote"><h3>Quadra ' + f(T.quadraNum) + " — Lote " + f(T.num) + " (" + d(T.id) + ")</h3>" +
"<p>Lote com área de <b>" + e(T.area, 2) + " m²</b> e frente de " + e(T.frente, 2) + " m" + (T.esquina ? " (lote de esquina)" : "") + ". " + (T.ok ? "" : '<span class="vm">Abaixo do mínimo: ' + d(T.motivos.join("; ")) + ".</span>") + "</p>" +
D(["Lado", "De", "Para", "Distância (m)", "Rumo", "Confrontante"], T.lados.map(function (U, V) { return [String(V + 1), "P" + U.de, "P" + U.para, e(U.dist, 2), d(U.rumo), h(U.confrontante)]; }), [3]) + "</div>";
});
C("memoriallote", "Memorial descritivo por lote", J);
}
var K = n.quadras.reduce(function (T, U) { return T + U.areaLotes; }, 0), L = n.lotes.reduce(function (T, U) { return T + U.area; }, 0);
z.push({ ok: A.fecha, texto: "o quadro de áreas fecha com a gleba (diferença " + e(A.erro, 4) + " m²)" });
z.push({ ok: Math.abs(K - F.lotes.area) < 0.01 && Math.abs(L - F.lotes.area) < 0.01, texto: "a soma das áreas dos lotes (" + e(L, 2) + " m²) é a do quadro (" + e(F.lotes.area, 2) + " m²) e a das quadras (" + e(K, 2) + " m²)" });
z.push({ ok: n.lotes.every(function (T) { return T.lados.length === T.anel.p.length; }), texto: "todo lote tem memorial de todos os seus lados" });
var M = n.gleba.lados.reduce(function (T, U) { return T + U.distExata; }, 0);
z.push({ ok: Math.abs(M - n.gleba.perimetro) < 1e-6, texto: "a soma das distâncias dos lados da gleba (" + e(M, 3) + " m) é o perímetro (" + e(n.gleba.perimetro, 3) + " m)" });
n.quadras.forEach(function (T) { if (T.area < 1) y.push(T.nome + ": quadra com menos de 1 m²."); });
C("pendencias", "Pendências e conferências",
(x.length ? "<ul>" + x.map(function (T) { return "<li>" + d(T) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>") +
"<h3>Conferências internas</h3>" + z.map(function (T) { return '<div class="cx' + (T.ok ? " ok" : "") + '">' + (T.ok ? "OK — " : "FALHA — ") + d(T.texto) + "</div>"; }).join("") +
(y.length ? "<h3>Avisos do cálculo</h3><ul>" + y.map(function (T) { return "<li>" + d(T) + "</li>"; }).join("") + "</ul>" : ""));
C("naoabrangidos", "O que este memorial não abrange", "<ul>" + i.map(function (T) { return "<li>" + d(T) + "</li>"; }).join("") + "</ul>");
var N = b(o.revisoes).length ? o.revisoes : [{ rev: s.revisao || "R00", data: u, descricao: "Emissão inicial", por: t.nome || "" }];
C("assinatura", "Responsável técnico e revisões",
D(["Revisão", "Data", "Descrição", "Por"], N.map(function (T) { return [d(T.rev), d(T.data), d(T.descricao), g(T.por, "RESPONSÁVEL")]; })) +
"<p>Responsável técnico: <b>" + g(t.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b> — " + g(t.titulo, "TÍTULO") + ", " + g(t.conselho, "CONSELHO") + " " + g(t.crea, "Nº DO REGISTRO") + "</p><p>Assinatura: ______________________________</p>");
var O = "Memorial descritivo — Loteamento" + (r.nome ? " — " + r.nome : (B.nome && B.nome !== "Loteamento" ? " — " + B.nome : ""));
var P = '<div class="cap"><h1>' + d(O) + "</h1><table><tbody>" +
"<tr><td>Documento</td><td><b>" + g(s.numero, "Nº DO DOCUMENTO") + " " + d(s.revisao || "R00") + "</b> — " + d(u) + "</td></tr>" +
"<tr><td>Obra</td><td>" + g(r.nome, "OBRA") + "</td></tr><tr><td>Local</td><td>" + g(r.endereco || o.local || r.cidade, "ENDEREÇO") + "</td></tr>" +
"<tr><td>Situação</td><td>" + d(s.situacao || "Preliminar — sujeito à conferência do responsável técnico") + "</td></tr></tbody></table>" +
'<p class="nota">Este memorial contém ' + v.length + " seções e " + w + " tabelas. Apresenta o que foi calculado, com que dados e por qual fundamento legal; <b>não recalcula</b>.</p></div>";
var Q = "<h2>Sumário</h2><ol>" + v.map(function (T) { return '<li><a href="#sec-' + T.id + '">' + d(T.titulo) + "</a></li>"; }).join("") + "</ol>";
var R = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="NativBIM Infra — InfLoteRelatorio"><title>' + d(O) + "</title><style>" + j() + "</style></head><body>" + P + Q +
v.map(function (T, U) { return '<h2 id="sec-' + T.id + '">' + (U + 1) + ". " + d(T.titulo) + "</h2>" + T.html; }).join("") + "</body></html>";
var S = R.replace(/<style>[\s\S]*?<\/style>/, "");
return { ok: true, html: R, titulo: O, secoes: v, tabelas: w, avisos: y, indefinido: /undefined|NaN|\[valor indefinido\]/.test(S), conferencias: z, pendencias: x, naoAbrangidos: i.slice() };
}
var m = { VERSAO: 1, gerar: l };
a.InfLoteRelatorio = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
