/* =====================================================================
 * infsinalmemorial.js — MEMORIAL DA SINALIZAÇÃO VIÁRIA (INF-12, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo formato do memorial do bueiro (js/infbueiromemorial.js).
 * Cada medida sai com a fonte (MBST do CONTRAN, volume e página impressa; entre colchetes, a página do PDF). O que o manual não dá aparece como [pendente] em vermelho: nunca um número de memória.
 *   InfSinalMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos }
 *   dados: { sinal: resultado de InfSinal.resolver } ; opcoes: obra · documento · responsavel (como nos outros memoriais)
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #d6c7ad;background:#fbf7f0;padding:6px 10px;margin:8px 0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var NAO_ABRANGIDOS = [
    "Projeto de sinalização semafórica, sinalização de obras e de indicação (placas de orientação de destino): este memorial trata de marcas viárias, placas de regulamentação e advertência escolhidas pelo projetista, ondulação transversal e faixa elevada.",
    "Estudo de engenharia de tráfego que justifica o tipo de eixo, a velocidade regulamentada, a hierarquia da interseção e o uso de ondulações: dados e escolhas do projetista; o programa só confere os intervalos do manual.",
    "Distância de antecedência das placas de advertência, retrorrefletividade, película e suportes: não lidas nesta versão; a placa vai ao quadro sem essa conferência.",
    "Marcas e dispositivos não gerados: demais setas, símbolos (PEM, ciclo), zebrados, tachões, ciclofaixa, vagas e marcas de canalização.",
    "Resolução CONTRAN nº 973/2022 (Regulamento de Sinalização Viária) é a base; os Anexos I e IV foram alterados pelas Res. 986/2022 e 1.012/2024 e o conteúdo dessas alterações NÃO foi conferido (as medidas são da edição 2022 dos Volumes I e IV).",
    "Códigos SINAPI: nenhum é escolhido automaticamente; cada linha vai ao orçamento como PENDENTE."
  ];
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var r = d.sinal, ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {}, D = dep("InfSinalDados", "./infsinaldados.js"), pend = [], h;
    if (!r || !r.ok || !r.op) return { ok: false, motivo: "Sem sinalização resolvida para documentar." };
    var o = r.op, tot = 0;
    arr(r.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da sinalização viária</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — sinalização viária</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += "<h2>1. Objetivo e dados</h2><p>Gerar a sinalização horizontal (marcas de eixo, bordo, interseções e setas), a vertical (placas) e os dispositivos (tachas, ondulação transversal e faixa elevada) do eixo <b>" + esc(o.eixoId) + "</b> (" + esc(r.nome) + ") pelo Manual Brasileiro de Sinalização de Trânsito (MBST) do CONTRAN.</p>";
    h += tab(["Grandeza", "Valor", "Origem"], [["Velocidade regulamentada (km/h)", f(o.v, 0), "informada pelo projetista"], ["Tipo de via", esc(o.via), "informado"], ["Sentido", esc(o.sentido || "duplo"), "informado"], ["Dimensão das placas", esc(o.criterioPlaca || "mínima"), "escolha do projetista (MBST dá a mínima e a recomendada)"],
      ["Pista: esquerda / direita (m)", f(r.semiPista && r.semiPista.E, 2) + " / " + f(r.semiPista && r.semiPista.D, 2), "seção do eixo (INF-3)"], ["Resolução", "CONTRAN nº 973/2022", esc(D ? D.FONTE.resolucao : "")]], [1]);
    h += "<h2>2. Marcas de eixo, bordo e interseção</h2>";
    h += tab(["Marca", "Cor", "Quantidade", "Un.", "Tinta (m²)", "Fonte"], r.quadro.map(function (q) { tot += q.m2; return [esc(q.tipo) + (arr(q.notas).length ? "<br><span class='nota'>" + esc(arr(q.notas)[0]) + "</span>" : ""), esc(q.cor), f(q.qtd, 2), esc(q.un), f(q.m2, 3), esc(q.fonte)]; }).concat([["<b>Total</b>", "", "", "", "<b>" + f(tot, 3) + "</b>", "área geométrica, sem perdas"]]), [2, 4]);
    arr(r.intersecoes).forEach(function (x) {
      h += "<h3>Interseção " + esc(x.id) + " (estaca " + f(x.s, 2) + " m)</h3>" + tab(["Aproximação", "FTP-1", "LRE", "PARE"], x.aproximacoes.map(function (a) { return [esc(a.lado), a.ftp ? a.ftp.n + " listras de " + f(a.ftp.l, 2) + " m, d = " + f(a.ftp.d, 2) + " m, extensão " + f(a.ftp.ext, 2) + " m" : "—", a.lre ? "largura " + f(a.lre.l, 2) + " m" : "—", a.pare ? "legenda de " + f(a.pare.h, 2) + " m" : "—"]; }));
    });
    h += "<p class='nota'>Posições: FTP-1 a 1,00 m do alinhamento da pista transversal (MBST Vol. IV, p. 47 [PDF 50]); LRE a 1,60 m antes da FTP (p. 39 [PDF 42]); legenda PARE a 1,60 m antes da LRE (p. 120 [PDF 123]). Largura das linhas pela velocidade (quadros das p. 11 e 13 [PDF 14 e 16]).</p>";
    h += "<h2>3. Sinalização vertical</h2>";
    if (r.quadroPlacas.length) h += tab(["Código", "Nome", "Forma", "Dimensão (m)", "Critério", "Qtd", "Fonte"], r.quadroPlacas.map(function (q) { return [esc(q.cod) + (q.valor != null ? " (" + q.valor + " km/h)" : ""), esc(q.nome), esc(q.forma), f(q.dim, 2), esc(q.criterio), String(q.qtd), esc(q.fonte)]; }), [3, 5]);
    else h += "<p class='nota'>Nenhuma placa informada.</p>";
    h += "<h2>4. Tachas, ondulação transversal e faixa elevada</h2>";
    if (r.tachas.length) h += tab(["Onde", "Cor", "Qtd", "Fonte"], r.tachas.map(function (t) { return [esc(t.onde), esc(t.cor), String(t.qtd), esc(t.fonte)]; }), [2]);
    if (r.lombadas.length) h += tab(["Ondulação", "Estaca (m)", "C (m)", "H (m)", "V máx. (km/h)", "Tinta amarela (m²)"], r.lombadas.map(function (l) { return ["Tipo " + esc(l.tipo), f(l.s, 2), f(l.C, 2), f(l.Hmin, 2) + " a " + f(l.Hmax, 2), String(l.vMax), f(l.tintaAmarela, 2)]; }), [1, 2, 4, 5]);
    if (r.faixasElevadas.length) h += tab(["Faixa elevada", "Estaca (m)", "L1 (m)", "Rampa (%)", "H (m)", "Triângulos"], r.faixasElevadas.map(function (l) { return [esc(l.id), f(l.s, 2), f(l.L1, 2), f(l.rampa, 1), f(l.H, 2), l.ok ? String(l.triangulos) : "<span class='ph'>[pendente]</span>"]; }), [1, 2, 3, 4]);
    if (arr(r.obra).length) h += tab(["Quantitativo de obra (dispositivos)", "Un.", "Quantidade"], r.obra.map(function (o) { return [esc(o.desc), esc(o.un), f(o.qtd, 3)]; }), [2]) + "<p class='nota'>Material do pavimento e camadas pendentes: as linhas entram no orçamento como pendentes. Volumes de ondulação são limite superior (prisma).</p>";
    if (!r.tachas.length && !r.lombadas.length && !r.faixasElevadas.length) h += "<p class='nota'>Nenhum dispositivo informado.</p>";
    h += "<p class='nota'>Fonte: " + esc(D ? D.FONTE.ondulacao : "") + " · " + esc(D ? D.FONTE.faixaElevada : "") + ". Regulamento: " + esc(D ? D.FONTE.resolucao : "") + ".</p>";
    h += "<h2>5. Avisos de conferência contra o manual</h2>" + (arr(r.avisos).length ? "<ul>" + r.avisos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem avisos.</p>");
    h += "<h2>6. Paridade</h2><div class='cx'>Cada medida do motor foi conferida contra a página do manual por tools/test-infsinaldados.js (texto das páginas do PDF baixado do CONTRAN) e a pintura por cálculo à mão em tools/test-infsinal.js (ex.: LFO-1 de 100 m a 0,10 m = 10 m²; LFO-2 2/4 m em 90 m = 3,00 m²; LFO-3 de 100 m a 0,10 m = 20 m²; FTP-1 com 12 listras de 4,00 m × 0,30 m = 14,40 m²).</div>";
    h += "<h2>7. Pendências</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências.</p>");
    h += "<h2>8. O que este memorial não abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>9. Responsável técnico</h2>" + tab(["Nome", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "nome"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    h += "</body></html>";
    return { ok: true, html: h, titulo: "Memorial da sinalização viária", pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice() };
  }
  var M = { VERSAO: 1, gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS };
  global.InfSinalMemorial = M; if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
