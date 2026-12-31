/*RA:55d93db21d30e979ff6c3d280baf8faa:11f98bcde8f36b121f2b68e79be0998f*/
(function (a) {
"use strict";
function b(m, n) { if (a[m]) return a[m]; if (typeof require === "function") { try { return require(n); } catch (o) {} } return null; }
function c(m) { return Array.isArray(m) ? m : []; }
function d(m) { return typeof m === "number" && isFinite(m); }
function e(m) { return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(m, n) { return m != null && m !== "" && d(Number(m)) ? (Math.round(Number(m) * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
function g(m, n) { var o = m == null ? "" : String(m).trim(); return o ? e(o) : '<span class="ph">[' + e(n) + "]</span>"; }
function h() {
return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}" +
"table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}" +
".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #d6c7ad;background:#fbf7f0;padding:6px 10px;margin:8px 0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}";
}
function i(m, n, o) {
var p = "<table><thead><tr>"; m.forEach(function (q, r) { p += "<th" + (o && o.indexOf(r) >= 0 ? ' class="n"' : "") + ">" + e(q) + "</th>"; }); p += "</tr></thead><tbody>";
n.forEach(function (q) { p += "<tr>"; q.forEach(function (r, s) { p += "<td" + (o && o.indexOf(s) >= 0 ? ' class="n"' : "") + ">" + r + "</td>"; }); p += "</tr>"; });
return p + "</tbody></table>";
}
var j = [
"Projeto de sinalização semafórica, sinalização de obras e de indicação (placas de orientação de destino): este memorial trata de marcas viárias, placas de regulamentação e advertência escolhidas pelo projetista, ondulação transversal e faixa elevada.",
"Estudo de engenharia de tráfego que justifica o tipo de eixo, a velocidade regulamentada, a hierarquia da interseção e o uso de ondulações: dados e escolhas do projetista; o programa só confere os intervalos do manual.",
"Distância de antecedência das placas de advertência, retrorrefletividade, película e suportes: não lidas nesta versão; a placa vai ao quadro sem essa conferência.",
"Marcas e dispositivos não gerados: demais setas, símbolos (PEM, ciclo), zebrados, tachões, ciclofaixa, vagas e marcas de canalização.",
"Resolução CONTRAN nº 973/2022 (Regulamento de Sinalização Viária) é a base; os Anexos I e IV foram alterados pelas Res. 986/2022 e 1.012/2024 e o conteúdo dessas alterações NÃO foi conferido (as medidas são da edição 2022 dos Volumes I e IV).",
"Códigos SINAPI: nenhum é escolhido automaticamente; cada linha vai ao orçamento como PENDENTE."
];
function k(m, n) {
n = n || {}; m = m || {};
var o = m.sinal, p = n.obra || {}, q = n.documento || {}, r = n.responsavel || {}, s = b("InfSinalDados", "./infsinaldados.js"), t = [], u;
if (!o || !o.ok || !o.op) return { ok: false, motivo: "Sem sinalização resolvida para documentar." };
var v = o.op, w = 0;
c(o.pendencias).forEach(function (x) { if (t.indexOf(x) < 0) t.push(x); });
u = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da sinalização viária</title><style>" + h() + "</style></head><body>";
u += "<h1>Memorial de cálculo — sinalização viária</h1><div class='nota'>Documento " + g(q.numero, "nº do documento") + " · revisão " + g(q.revisao, "revisão") + " · " + g(q.data, "data") + " · " + g(q.situacao, "situação") + "</div>";
u += i(["Obra", "Local", "Proprietário"], [[g(p.nome, "nome da obra"), g((p.endereco || "") + (p.cidade ? " — " + p.cidade : ""), "endereço"), g(p.proprietario, "proprietário")]]);
u += "<h2>1. Objetivo e dados</h2><p>Gerar a sinalização horizontal (marcas de eixo, bordo, interseções e setas), a vertical (placas) e os dispositivos (tachas, ondulação transversal e faixa elevada) do eixo <b>" + e(v.eixoId) + "</b> (" + e(o.nome) + ") pelo Manual Brasileiro de Sinalização de Trânsito (MBST) do CONTRAN.</p>";
u += i(["Grandeza", "Valor", "Origem"], [["Velocidade regulamentada (km/h)", f(v.v, 0), "informada pelo projetista"], ["Tipo de via", e(v.via), "informado"], ["Sentido", e(v.sentido || "duplo"), "informado"], ["Dimensão das placas", e(v.criterioPlaca || "mínima"), "escolha do projetista (MBST dá a mínima e a recomendada)"],
["Pista: esquerda / direita (m)", f(o.semiPista && o.semiPista.E, 2) + " / " + f(o.semiPista && o.semiPista.D, 2), "seção do eixo (INF-3)"], ["Resolução", "CONTRAN nº 973/2022", e(s ? s.FONTE.resolucao : "")]], [1]);
u += "<h2>2. Marcas de eixo, bordo e interseção</h2>";
u += i(["Marca", "Cor", "Quantidade", "Un.", "Tinta (m²)", "Fonte"], o.quadro.map(function (x) { w += x.m2; return [e(x.tipo) + (c(x.notas).length ? "<br><span class='nota'>" + e(c(x.notas)[0]) + "</span>" : ""), e(x.cor), f(x.qtd, 2), e(x.un), f(x.m2, 3), e(x.fonte)]; }).concat([["<b>Total</b>", "", "", "", "<b>" + f(w, 3) + "</b>", "área geométrica, sem perdas"]]), [2, 4]);
c(o.intersecoes).forEach(function (x) {
u += "<h3>Interseção " + e(x.id) + " (estaca " + f(x.s, 2) + " m)</h3>" + i(["Aproximação", "FTP-1", "LRE", "PARE"], x.aproximacoes.map(function (y) { return [e(y.lado), y.ftp ? y.ftp.n + " listras de " + f(y.ftp.l, 2) + " m, d = " + f(y.ftp.d, 2) + " m, extensão " + f(y.ftp.ext, 2) + " m" : "—", y.lre ? "largura " + f(y.lre.l, 2) + " m" : "—", y.pare ? "legenda de " + f(y.pare.h, 2) + " m" : "—"]; }));
});
u += "<p class='nota'>Posições: FTP-1 a 1,00 m do alinhamento da pista transversal (MBST Vol. IV, p. 47 [PDF 50]); LRE a 1,60 m antes da FTP (p. 39 [PDF 42]); legenda PARE a 1,60 m antes da LRE (p. 120 [PDF 123]). Largura das linhas pela velocidade (quadros das p. 11 e 13 [PDF 14 e 16]).</p>";
u += "<h2>3. Sinalização vertical</h2>";
if (o.quadroPlacas.length) u += i(["Código", "Nome", "Forma", "Dimensão (m)", "Critério", "Qtd", "Fonte"], o.quadroPlacas.map(function (x) { return [e(x.cod) + (x.valor != null ? " (" + x.valor + " km/h)" : ""), e(x.nome), e(x.forma), f(x.dim, 2), e(x.criterio), String(x.qtd), e(x.fonte)]; }), [3, 5]);
else u += "<p class='nota'>Nenhuma placa informada.</p>";
u += "<h2>4. Tachas, ondulação transversal e faixa elevada</h2>";
if (o.tachas.length) u += i(["Onde", "Cor", "Qtd", "Fonte"], o.tachas.map(function (x) { return [e(x.onde), e(x.cor), String(x.qtd), e(x.fonte)]; }), [2]);
if (o.lombadas.length) u += i(["Ondulação", "Estaca (m)", "C (m)", "H (m)", "V máx. (km/h)", "Tinta amarela (m²)"], o.lombadas.map(function (x) { return ["Tipo " + e(x.tipo), f(x.s, 2), f(x.C, 2), f(x.Hmin, 2) + " a " + f(x.Hmax, 2), String(x.vMax), f(x.tintaAmarela, 2)]; }), [1, 2, 4, 5]);
if (o.faixasElevadas.length) u += i(["Faixa elevada", "Estaca (m)", "L1 (m)", "Rampa (%)", "H (m)", "Triângulos"], o.faixasElevadas.map(function (x) { return [e(x.id), f(x.s, 2), f(x.L1, 2), f(x.rampa, 1), f(x.H, 2), x.ok ? String(x.triangulos) : "<span class='ph'>[pendente]</span>"]; }), [1, 2, 3, 4]);
if (c(o.obra).length) u += i(["Quantitativo de obra (dispositivos)", "Un.", "Quantidade"], o.obra.map(function (x) { return [e(x.desc), e(x.un), f(x.qtd, 3)]; }), [2]) + "<p class='nota'>Material do pavimento e camadas pendentes: as linhas entram no orçamento como pendentes. Volumes de ondulação são limite superior (prisma).</p>";
if (!o.tachas.length && !o.lombadas.length && !o.faixasElevadas.length) u += "<p class='nota'>Nenhum dispositivo informado.</p>";
u += "<p class='nota'>Fonte: " + e(s ? s.FONTE.ondulacao : "") + " · " + e(s ? s.FONTE.faixaElevada : "") + ". Regulamento: " + e(s ? s.FONTE.resolucao : "") + ".</p>";
u += "<h2>5. Avisos de conferência contra o manual</h2>" + (c(o.avisos).length ? "<ul>" + o.avisos.map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem avisos.</p>");
u += "<h2>6. Paridade</h2><div class='cx'>Cada medida do motor foi conferida contra a página do manual por tools/test-infsinaldados.js (texto das páginas do PDF baixado do CONTRAN) e a pintura por cálculo à mão em tools/test-infsinal.js (ex.: LFO-1 de 100 m a 0,10 m = 10 m²; LFO-2 2/4 m em 90 m = 3,00 m²; LFO-3 de 100 m a 0,10 m = 20 m²; FTP-1 com 12 listras de 4,00 m × 0,30 m = 14,40 m²).</div>";
u += "<h2>7. Pendências</h2>" + (t.length ? "<ul>" + t.map(function (x) { return "<li class='ph'>" + e(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
u += "<h2>8. O que este memorial não abrange</h2><ul>" + j.map(function (x) { return "<li>" + e(x) + "</li>"; }).join("") + "</ul>";
u += "<h2>9. Responsável técnico</h2>" + i(["Nome", "Título", "Conselho / registro", "Empresa"], [[g(r.nome, "nome"), g(r.titulo, "título"), g((r.conselho || "") + " " + (r.crea || ""), "registro"), g(r.empresa, "empresa")]]);
u += "</body></html>";
return { ok: true, html: u, titulo: "Memorial da sinalização viária", pendencias: t, naoAbrangidos: j.slice() };
}
var l = { VERSAO: 1, gerar: k, NAO_ABRANGIDOS: j };
a.InfSinalMemorial = l; if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
