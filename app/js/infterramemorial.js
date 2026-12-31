/*RA:7b6510d816de312cdfae3cab16c24e8f:ba3270804128629e94191080a5d5b727*/
(function (a) {
"use strict";
function b(l) { return Array.isArray(l) ? l : []; }
function c(l) { return typeof l === "number" && isFinite(l); }
function d(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(l, m) { return c(Number(l)) && l !== null && l !== "" ? (Math.round(Number(l) * Math.pow(10, m)) / Math.pow(10, m)).toFixed(m).replace(".", ",") : "[valor indefinido]"; }
function f(l, m) { var n = l == null ? "" : String(l).trim(); return n ? d(n) : '<span class="ph">[' + d(m) + "]</span>"; }
var g = [
"Estabilidade global e local dos taludes (nenhum fator de segurança é calculado aqui).",
"Compactação: o programa não faz ensaio nem controla a execução; especifica o aterro e o número mínimo de ensaios pela NBR 5681:2015 (seção própria) e a energia de compactação é definição do projeto (NBR 7182). O Fh informado é o único fator de conversão entre corte e aterro compactado.",
"Empolamento e contração por categoria de material: usar a sondagem e o fator da composição escolhida no orçamento.",
"Drenagem superficial e interna dos taludes e da plataforma (valetas de crista e de pé, descidas d'água).",
"Plataforma inclinada, várias plataformas em degrau, rampas de acesso e cota de menor custo em R$ (próximas etapas).",
"Escolha de composições de preço: o orçamento lista candidatos, e quem orça decide."
];
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}" +
"h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #3E7D3A;padding-bottom:3px;color:#2c5d2a}h3{font-size:13px;margin:14px 0 4px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eef3ee}td.n,th.n{text-align:right;white-space:nowrap}" +
".ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b7d6b3;background:#f1f8f0}" +
"ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}.cap{border:1px solid #9ca3af;padding:14px 18px;margin-bottom:12px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
}
function i(l, m, n) {
var o = "<table><thead><tr>";
l.forEach(function (p, q) { o += "<th" + (n && n.indexOf(q) >= 0 ? ' class="n"' : "") + ">" + d(p) + "</th>"; });
o += "</tr></thead><tbody>";
m.forEach(function (p) { o += "<tr>"; p.forEach(function (q, r) { o += "<td" + (n && n.indexOf(r) >= 0 ? ' class="n"' : "") + ">" + q + "</td>"; }); o += "</tr>"; });
return o + "</tbody></table>";
}
function j(l, m) {
m = m || {};
var n = b(l && l.plataformas).filter(function (W) { return W && W.est && W.est.ok !== false; });
if (!n.length) return { ok: false, motivo: "Sem plataforma calculada para gerar o memorial.", html: "", titulo: "", secoes: [], tabelas: 0, avisos: [], conferencias: [], pendencias: [], naoAbrangidos: [] };
var o = m.obra || {}, p = m.documento || {}, q = m.responsavel || {}, r = p.data || new Date().toISOString().slice(0, 10);
var s = [], t = 0, u = [], v = [], w = [], x = 0, y = "";
function z(W, X, Y) { x++; s.push({ id: W, numero: x, titulo: X }); y += '<section id="sec-' + W + '"><h2>' + x + ". " + d(X) + "</h2>" + Y + "</section>"; }
function A(W, X, Y) { t++; return i(W, X, Y); }
function B(W, X, Y) { u.push({ id: W, ok: !!X, texto: Y }); if (!X) v.push(Y); }
function C(W) { if (w.indexOf(W) < 0) w.push(W); }
z("metodo", "Método de cálculo dos volumes",
"<p>O volume de corte e de aterro é calculado de forma <b>exata sobre a triangulação do terreno</b> (TIN), sem grade e sem amostragem: para cada triângulo do projeto (plataforma plana, faixas do talude) e cada triângulo do terreno que ele toca, recorta-se a interseção convexa; nela, a diferença de cotas entre o terreno e o projeto é uma função linear, e o volume é <b>área × diferença de cotas no centroide</b> (prisma), separado em corte (terreno acima do projeto) e aterro.</p>" +
"<p>O <b>talude</b> sai de cada ponto da crista na normal do contorno, com a inclinação de corte onde o terreno está acima da plataforma e de aterro onde está abaixo, até encontrar o terreno (bissecção sobre a triangulação, com fecho linear). Nos cantos convexos o talude é um leque de raios (aproximado por <b>cordas</b>, triângulos planos); nos cantos côncavos, os dois planos se encontram na bissetriz (inclinação horizontal efetiva m/cos(α/2)). A banqueta, quando existe, é um trecho horizontal a cada altura de desnível.</p>" +
"<p>Fonte: método geométrico próprio; nenhuma norma fornece o valor do volume. Conferido contra sólidos de volume conhecido no teste do motor (pirâmide, tronco, plano inclinado) e contra um integrador numérico independente.</p>");
var D = b(l && l.terrenos).filter(function (W) { return W && W.fonte; });
if (D.length) {
z("terreno", "Fonte do terreno",
"<p>O terreno deste cálculo é uma superfície de <b>relevo de satélite</b> extraída pelo mapa, não um levantamento topográfico da obra.</p>" +
A(["Superfície", "Fonte", "Resolução e espaçamento", "Data", "Sistema", "Datum vertical", "Licença"], D.map(function (W) {
var X = W.espacamentoLeste_m && W.espacamentoNorte_m ? e(W.espacamentoLeste_m, 1) + " × " + e(W.espacamentoNorte_m, 1) + " m" : (W.espacamento_m ? e(W.espacamento_m, 1) + " m" : "—");
return [d(W.nome || ""), d(W.fonte), "~" + d(W.resolucao_m) + " m (pontos a cada " + X + ")", d(W.data), d(W.sistema || ""), d(W.datum || ""), d(W.licenca || "")];
})) +
'<div class="cx"><b>Atenção:</b> ' + d(D[0].aviso || "") + ".</div>" +
D.map(function (W) { return W.avisoLicenca ? '<div class="cx"><b>Licença do relevo:</b> ' + d(W.avisoLicenca) + "." + (W.licencaUrl ? " Texto: " + d(W.licencaUrl) : "") + "</div>" : ""; }).join("") +
D.map(function (W) { return W.atribuicao ? '<p class="nota">' + d(W.atribuicao) + "</p>" : ""; }).join(""));
C("Terreno de satélite (" + D.map(function (W) { return W.fonte; }).join(", ") + "): os volumes valem para estudo; o projeto executivo exige levantamento topográfico (drone ou GNSS RTK) — use Pontos do levantamento. Levantamento planialtimétrico exigido: NBR 13133:2021 (e, para esgoto, NBR 9649 item 4.1.2); exemplar de consulta não licenciado à RA, conferir a edição vigente antes de assinar.");
}
var E = n.map(function (W) {
var X = W.est, Y = X.talude || {}, Z = X.fh != null;
return [d(W.nome || X.nome || X.id), e(X.cota, 3) + " m", e(Y.corteH != null ? Y.corteH : (W.rt && W.rt.talude ? W.rt.talude.corteH : null), 2), e(Y.aterroH != null ? Y.aterroH : (W.rt && W.rt.talude ? W.rt.talude.aterroH : null), 2),
(Y.bAlturaH > 0 && Y.bLargura > 0) ? "a cada " + e(Y.bAlturaH, 2) + " m, largura " + e(Y.bLargura, 2) + " m" : "sem banqueta", Z ? e(X.fh, 3) : "não informado (usado 1,000)", X.espessuraVegetal > 0 ? e(X.espessuraVegetal, 2) + " m" : "não considerada"];
});
z("premissas", "Premissas adotadas",
"<p>As inclinações são <b>premissa do projetista</b>: o valor inicial do sistema (corte 1,0 H:V e aterro 1,5 H:V) é valor inicial usual de projeto, <b>a confirmar com a geotecnia</b>; não é norma. Fh é o volume de corte necessário para 1 m³ de aterro compactado.</p>" +
A(["Plataforma", "Cota", "Corte (H:V)", "Aterro (H:V)", "Banqueta", "Fh", "Camada vegetal"], E, [1, 2, 3, 5]));
n.forEach(function (W) {
var X = W.est;
if (X.fh == null) C("Plataforma " + (W.nome || X.id) + ": Fh não informado (adotado 1,000) — informe com fonte (ensaio de compactação ou referência).");
b(X.pendencias).forEach(function (Y) { C("Plataforma " + (W.nome || X.id) + ": " + Y); });
});
var F = n.map(function (W) {
var X = W.est;
return [d(W.nome || X.nome || X.id), e(X.areaProjetada, 2), e(X.corteGrade != null ? X.corteGrade : X.corte, 3), e(X.corteTalude != null ? X.corteTalude : 0, 3), "<b>" + e(X.corte, 3) + "</b>",
e(X.aterroGrade != null ? X.aterroGrade : X.aterro, 3), e(X.aterroTalude != null ? X.aterroTalude : 0, 3), "<b>" + e(X.aterro, 3) + "</b>", e(X.liquido, 3)];
});
z("volumes", "Volumes por plataforma (m³)",
A(["Plataforma", "Área (m²)", "Corte grade", "Corte talude", "Corte total", "Aterro grade", "Aterro talude", "Aterro total", "Líquido"], F, [1, 2, 3, 4, 5, 6, 7, 8]) +
'<p class="nota">Grade = a plataforma (prismas sobre o TIN); talude = as faixas inclinadas até o pé; total = grade + talude (é o que vai ao orçamento). Líquido = corte − aterro (sem Fh).</p>');
n.forEach(function (W) {
var X = W.est;
if (X.corteGrade != null) {
B("soma-" + X.id, Math.abs(X.corte - X.corteGrade - X.corteTalude) < 1e-6 && Math.abs(X.aterro - X.aterroGrade - X.aterroTalude) < 1e-6, "Plataforma " + (W.nome || X.id) + ": corte e aterro totais = grade + talude");
}
});
var G = n.filter(function (W) { return W.est.areaTalude != null; }).map(function (W) {
var X = W.est;
return [d(W.nome || X.nome || X.id), e(X.areaTalude, 2), e(X.areaLimpeza, 2), e(X.alturaTaludeMax, 2), e(X.comprimentoCrista, 2) + " / " + e(X.comprimentoPe, 2), X.vegetal ? e(X.vegetal.volume, 3) + " m³ (" + e(X.vegetal.espessura, 2) + " m)" : "—"];
});
if (G.length) z("areas", "Áreas do talude, limpeza e camada vegetal",
A(["Plataforma", "Talude (m², proteção)", "Limpeza (m²)", "Altura máx. (m)", "Crista / pé (m)", "Camada vegetal"], G, [1, 2, 3, 4]) +
'<p class="nota">Limpeza = área dentro do pé do talude. A camada vegetal é a limpeza × a espessura informada e é item separado: não está nos volumes de corte acima.</p>');
var H = n.filter(function (W) { return W.est.corteGrade != null; }).map(function (W) {
var X = W.est;
return [d(W.nome || X.nome || X.id), e(X.cota, 3) + " m", X.equilibrio != null ? e(X.equilibrio, 3) + " m" : "sem raiz no intervalo do terreno", e(X.corte - (X.fh || 1) * X.aterro, 3) + " m³"];
});
if (H.length) z("equilibrio", "Cota de equilíbrio",
"<p>A cota de equilíbrio é a que zera <b>corte − Fh · aterro</b> (com o talude), achada por busca de raiz (falsa posição com correção) entre a menor e a maior cota do terreno.</p>" +
A(["Plataforma", "Cota adotada", "Cota de equilíbrio", "Corte − Fh·aterro na cota adotada"], H, [1, 2, 3]));
var I = n.filter(function (W) { return W.secoes && W.secoes.ok; });
if (I.length) {
var J = I.map(function (W) {
var X = W.secoes, Y = X.corte, Z = X.aterro;
return [d(W.nome || W.est.id), String(X.secoes.length) + " (a cada " + e(X.passoSecao, 1) + " m)", e(Y.medias, 3), e(Y.exato, 3), e(Y.diferenca, 3) + " (" + e(Y.pct, 2) + " %)", e(Z.medias, 3), e(Z.exato, 3), e(Z.diferenca, 3) + " (" + e(Z.pct, 2) + " %)"];
});
z("secoes", "Seções transversais × volume exato",
"<p>As seções são perpendiculares ao eixo (o lado mais longo da plataforma), de pé a pé; a área de corte e de aterro de cada seção é exata (terreno e projeto são lineares por trecho ao longo da linha). O volume entre seções usa a <b>média das áreas</b> (V = (A1 + A2)/2 · L).</p>" +
A(["Plataforma", "Seções", "Corte médias", "Corte exato", "Diferença", "Aterro médias", "Aterro exato", "Diferença"], J, [2, 3, 4, 5, 6, 7]) +
"<p><b>Por que diferem:</b> " + d(I[0].secoes.texto) + "</p>");
I.forEach(function (W) { B("sec-" + W.est.id, c(W.secoes.corte.exato) && Math.abs(W.secoes.corte.exato - W.est.corte) < 1e-6, "Plataforma " + (W.nome || W.est.id) + ": o volume exato das seções é o do estado"); });
}
var K = n.filter(function (W) { return W.est.transporte; });
if (K.length || n.some(function (W) { return W.linear && W.linear.ok; })) {
var L = "<p>O transporte é estudado pelo <b>momento de transporte</b> (volume × distância, m³·m) e pela <b>distância média de transporte (DMT)</b> = momento / volume.</p>";
K.forEach(function (W) {
var X = W.est.transporte, Y = d(W.nome || W.est.id);
L += "<h3>" + Y + " — método da área: centros de massa</h3>" +
"<p>As peças de volume da superfície final (plataforma + talude) são agrupadas em <b>zonas de corte e de aterro</b>; cada zona tem o volume e o centroide do volume (exatos). O corte vai aos aterros pelo par de menor distância entre centroides, com Fh = " + e(X.fh, 3) + " — <b>solução gulosa, uma aproximação do problema de transporte</b> (o momento obtido é um limite superior do mínimo). A distância é a reta entre os centroides, não o trajeto de obra.</p>" +
A(["Volume transportado (m³)", "Momento (m³·m)", "Momento (m³·km)", "DMT (m)", "Faixa de DMT", "Bota-fora (m³)", "Empréstimo (m³)"],
[[e(X.volume, 3), e(X.momento, 2), e(X.momentoKm, 4), "<b>" + e(X.dmt_m, 2) + "</b>", d(X.faixaRotulo || "—"), e(X.botaFora, 3), e(X.emprestimo, 3)]], [0, 1, 2, 3, 5, 6]) +
'<p class="nota">Chave do orçamento: escav_carga_transp, dmt_m = ' + e(X.dmt_m, 3) + ', faixa = ' + d(X.faixa) + '. As faixas (até 200 m; até 30 km; acima de 30 km) são os limites escritos nas descrições da base SINAPI; o código da composição é escolhido por quem orça.</p>';
b(X.pendencias).forEach(function (Z) { C("Plataforma " + (W.nome || W.est.id) + ": " + Z); });
B("tr-" + W.est.id, X.volume <= W.est.corte + 1e-6 && X.dmt_m >= 0, "Plataforma " + (W.nome || W.est.id) + ": o volume transportado não passa do corte");
});
n.forEach(function (W) {
var X = W.linear; if (!X || !X.ok) return;
L += "<h3>" + d(W.nome || W.est.id) + " — método linear: diagrama de Brückner pelas estações</h3><p>" + d(X.texto) + "</p>" +
A(["Trecho (de − até, m)", "Sentido", "Volume (m³)", "Momento (m³·m)", "DMT (m)"], X.trechos.map(function (Y) { return [e(Y.s0, 2) + " − " + e(Y.s1, 2), d(Y.sentido), e(Y.volume, 3), e(Y.momento, 2), e(Y.dmt, 2)]; }), [2, 3, 4]) +
A(["Volume compensado (m³)", "Momento total (m³·km)", "DMT global (m)", "Bota-fora (m³)", "Empréstimo (m³)"], [[e(X.volume, 3), e(X.momentoKm, 4), e(X.dmt, 2), e(X.botaFora, 3), e(X.emprestimo, 3)]], [0, 1, 2, 3, 4]);
});
L += "<p class='nota'>Não implementado: linha de compensação de menor momento escolhida automaticamente (a linha padrão passa pela ordenada do início; vale a manual).</p>";
z("bruckner", "Diagrama de Brückner, momento de transporte e DMT", L);
} else C("Brückner/DMT: sem transporte calculado (ative o talude na plataforma).");
var M = n.filter(function (W) { return W.est.solo && b(W.est.solo.camadas).length; });
if (M.length) z("camadas", "Corte por camada da sondagem",
M.map(function (W) {
var X = W.est.solo;
return "<h3>" + d(W.nome || W.est.id) + " — furo " + d(X.furo.id) + " (a " + e(X.furo.distancia, 1) + " m)</h3>" + A(["Camada", "Cota do topo", "Cota da base", "Corte (m³)"], X.camadas.map(function (Y) { return [d(Y.nome), e(Y.cotaTopo, 2), e(Y.cotaBase, 2), e(Y.volume, 3)]; }), [1, 2, 3]);
}).join("") + '<p class="nota">O corte de cada camada = corte acima da cota do topo − corte acima da cota da base, para a plataforma e para o talude (a mesma integração exata).</p>');
var N = n.filter(function (W) { return W.est.especAterro; }), O = a.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (W) { return null; } })() : null);
if (N.length && O) z("aterro", "Aterro compactado: especificação e controle tecnológico (NBR 5681:2015)",
N.map(function (W) { return "<h3>" + d(W.nome || W.est.id) + " — aterro de " + e(W.est.aterro, 1) + " m³, altura máxima " + e(W.est.alturaMaxAterro, 2) + " m</h3>" + O.paragrafoHtml(W.est.especAterro, d); }).join(""));
n.forEach(function (W) { b(W.est.avisos).forEach(function (X) { v.push((W.nome || W.est.id) + ": " + X); }); });
z("pendencias", "Pendências e conferências",
(w.length ? "<ul>" + w.map(function (W) { return "<li>" + d(W) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>") +
"<h3>Conferências internas</h3>" + u.map(function (W) { return '<div class="cx' + (W.ok ? " ok" : "") + '">' + (W.ok ? "OK — " : "FALHA — ") + d(W.texto) + "</div>"; }).join("") +
(v.length ? "<h3>Avisos do cálculo</h3><ul>" + v.map(function (W) { return "<li>" + d(W) + "</li>"; }).join("") + "</ul>" : ""));
z("naoabrangidos", "O que este memorial não abrange", "<ul>" + g.map(function (W) { return "<li>" + d(W) + "</li>"; }).join("") + "</ul>");
var P = b(m.revisoes).length ? m.revisoes : [{ rev: p.revisao || "R00", data: r, descricao: "Emissão inicial", por: q.nome || "" }];
z("assinatura", "Responsável técnico e revisões",
A(["Revisão", "Data", "Descrição", "Por"], P.map(function (W) { return [d(W.rev), d(W.data), d(W.descricao), f(W.por, "RESPONSÁVEL")]; })) +
"<p>Responsável técnico: <b>" + f(q.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b> — " + f(q.titulo, "TÍTULO") + ", " + f(q.conselho, "CONSELHO") + " " + f(q.crea, "Nº DO REGISTRO") + "</p><p>Assinatura: ______________________________</p>");
var Q = "Memorial de cálculo — Terraplenagem" + (o.nome ? " — " + o.nome : "");
var R = '<div class="cap"><h1>' + d(Q) + "</h1><table><tbody>" +
"<tr><td>Documento</td><td><b>" + f(p.numero, "Nº DO DOCUMENTO") + " " + d(p.revisao || "R00") + "</b> — " + d(r) + "</td></tr>" +
"<tr><td>Obra</td><td>" + f(o.nome, "OBRA") + "</td></tr><tr><td>Local</td><td>" + f(o.endereco || m.local || o.cidade, "ENDEREÇO") + "</td></tr>" +
"<tr><td>Situação</td><td>" + d(p.situacao || "Preliminar — sujeito à conferência do responsável técnico") + "</td></tr></tbody></table>" +
'<p class="nota">Este memorial contém ' + s.length + " seções e " + t + " tabelas. Apresenta o que foi calculado, com que dados e por qual método; <b>não recalcula</b>.</p></div>";
var S = "<h2>Sumário</h2><ol>" + s.map(function (W) { return '<li><a href="#sec-' + W.id + '">' + d(W.titulo) + "</a></li>"; }).join("") + "</ol>";
var T = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="NativBIM Infra — InfTerraMemorial"><title>' + d(Q) + "</title><style>" + h() + "</style></head><body>" + R + S + y + "</body></html>";
var U = T.replace(/<style>[\s\S]*?<\/style>/, "");
var V = /undefined|NaN|\[valor indefinido\]/.test(U);
return { ok: true, html: T, titulo: Q, secoes: s, tabelas: t, avisos: v, indefinido: V, conferencias: u, pendencias: w, naoAbrangidos: g.slice() };
}
var k = { gerar: j };
a.InfTerraMemorial = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
