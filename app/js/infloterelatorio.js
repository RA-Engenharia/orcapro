/* =====================================================================
 * infloterelatorio.js — MEMORIAL DO LOTEAMENTO (INF-5, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testável. Mesmo molde de js/infterramemorial.js
 * e js/infesgotomemorial.js: seções numeradas, fonte, premissas, pendências, "o que não abrange", responsável técnico; dado que falta vira [PLACEHOLDER] em VERMELHO.
 *
 *   InfLoteRelatorio.gerar(R, opcoes) → { ok, html, titulo, secoes, tabelas, avisos, conferencias, pendencias, naoAbrangidos, indefinido }
 *   R = InfLote.calcular(...)    opcoes: obra {nome, endereco, cidade, proprietario} · documento {numero, revisao, data, situacao} · responsavel {nome, titulo, conselho, crea}
 *           · revisoes [{rev, data, descricao, por}] · porLote (padrão true) · local
 *
 * O memorial NÃO recalcula: apresenta o que veio do motor e CONFERE o que apresentou (o quadro fecha com a gleba; a soma dos lotes dos memoriais por lote é a área de lotes do quadro).
 * Não inventa confrontante: a divisa da gleba sai com "[confrontante — informar]" em vermelho (só quem conhece a matrícula sabe).
 * Teste: node tools/test-infloterelatorio.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) {
    if (!(fin(Number(v)) && v !== null && v !== "")) return "[valor indefinido]";
    var t = (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).split("."), neg = t[0].charAt(0) === "-", i = neg ? t[0].slice(1) : t[0];
    i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return (neg ? "-" : "") + i + (t[1] ? "," + t[1] : "");
  }
  function dois(k) { return (k < 10 ? "0" : "") + k; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function confr(s) { return esc(s).replace(/\[informar\]/g, '<span class="ph">[informar]</span>'); }

  var NAO_ABRANGIDOS = [
    "Aprovação do projeto pelo município, licença ambiental, anuência da concessionária e registro em cartório (Lei 6.766/1979, arts. 18 a 24): o memorial não substitui nenhum deles.",
    "Levantamento topográfico: a gleba, os cursos d'água e a superfície são os que foram trazidos ao programa. Relevo de satélite NÃO é levantamento nos termos da NBR 13133; a declividade e a APP precisam ser conferidas sobre levantamento planialtimétrico antes da aprovação.",
    "Os percentuais de áreas públicas, o lote mínimo maior que o federal, os recuos e os índices urbanísticos: são da legislação do município e só entram quando informados.",
    "Raio das esquinas, rampas de acessibilidade e geometria das interseções: calculados na ferramenta de Vias (INF-4); aqui as quadras têm esquina em ângulo vivo.",
    "Análise de risco geológico, de inundação e de solo contaminado (Lei 6.766/1979, art. 3º, parágrafo único, I, II, IV e V): exigem laudo; o programa só verifica a declividade.",
    "Pavimentação, drenagem, esgoto, água e energia: dimensionados nas ferramentas próprias; o loteamento só entrega o traçado."
  ];
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}" +
      "h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #3E7D3A;padding-bottom:3px;color:#2c5d2a}h3{font-size:13px;margin:14px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eef3ee}td.n,th.n{text-align:right;white-space:nowrap}" +
      ".ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b7d6b3;background:#f1f8f0}" +
      ".vm{color:#b91c1c;font-weight:700}tr.ruim td{background:#fdf2f2}.lote{page-break-before:always}" +
      "ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}.cap{border:1px solid #9ca3af;padding:14px 18px;margin-bottom:12px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
  }
  function tabela(cab, linhas, nums, classes) {
    var h = "<table><thead><tr>";
    cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; });
    h += "</tr></thead><tbody>";
    linhas.forEach(function (l, k) { h += "<tr" + (classes && classes[k] ? ' class="' + classes[k] + '"' : "") + ">"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }

  function gerar(R, opcoes) {
    opcoes = opcoes || {};
    if (!R || !R.ok) return { ok: false, motivo: (R && R.motivo) || "Sem resultado de loteamento para o memorial." };
    /* ⚠ o memorial NÃO confia na bandeira "fecha" do cálculo: refaz a soma das linhas do quadro e compara com a gleba. Quadro adulterado ou que não fecha NÃO vira documento. */
    var somaQ = arr(R.quadro && R.quadro.linhas).reduce(function (s, l) { return l.id === "gleba" ? s : s + (Number(l.area) || 0); }, 0), tolQ = R.quadro && fin(R.quadro.tolerancia) ? R.quadro.tolerancia : 0.01;
    if (!R.quadro || !R.gleba || !(Math.abs(R.gleba.area - somaQ) <= tolQ)) return { ok: false, motivo: "O quadro de áreas NÃO fecha com a área da gleba (diferença de " + f(R.gleba ? R.gleba.area - somaQ : 0, 4) + " m²): o memorial não é emitido." };
    var ob = opcoes.obra || {}, doc = opcoes.documento || {}, rt = opcoes.responsavel || {}, hoje = doc.data || (function () { var d = new Date(); return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear(); })();
    var secoes = [], ntab = 0, pend = arr(R.pendencias).slice(), avisos = arr(R.avisos).slice(), conf = [], q = R.quadro, d = R.def;
    function sec(id, titulo, corpo) { secoes.push({ id: id, titulo: titulo, html: corpo }); }
    function tab(a, b, c, e) { ntab++; return tabela(a, b, c, e); }
    var Q = q.linhas, L = {}; Q.forEach(function (l) { L[l.id] = l; });

    /* 1. o empreendimento */
    sec("empreendimento", "Empreendimento e gleba",
      tab(["Item", "Valor"], [["Nome do loteamento", ph(d.nome === "Loteamento" ? "" : d.nome, "NOME DO LOTEAMENTO")], ["Proprietário / loteador", ph(ob.proprietario, "PROPRIETÁRIO / LOTEADOR")], ["Município", ph(ob.cidade, "MUNICÍPIO")], ["Endereço / localização", ph(ob.endereco || opcoes.local, "ENDEREÇO")], ["Matrícula e registro da gleba", ph("", "MATRÍCULA")],
        ["Área da gleba", f(R.gleba.area, 2) + " m² (" + f(R.gleba.area / 10000, 4) + " ha)"], ["Perímetro", f(R.gleba.perimetro, 2) + " m"], ["Vértices", String(R.gleba.vertices)],
        ["Quadras · lotes · ruas", R.quadras.length + " quadras · " + R.lotes.length + " lotes · " + R.ruas.length + " ruas (" + f(R.resumo.comprimentoRuas, 1) + " m de eixo)"]]) +
      '<p class="nota">Azimutes e rumos referidos ao norte verdadeiro, pela implantação da obra (ângulo do norte: ' + f(R.norte || 0, 4) + "°), contados no sentido horário. Vértices numerados no sentido horário, a partir do V1. Coordenadas em metros do modelo (x leste, z sul).</p>" +
      arr(R.notasTecnicas).slice(1).map(function (t) { return '<p class="nota"><b>Atenção:</b> ' + esc(t) + "</p>"; }).join(""));

    /* 2. divisas da gleba */
    sec("divisas", "Memorial descritivo da gleba (divisas)",
      "<p>Partindo do vértice 1 e seguindo no sentido do desenho, a divisa tem os seguintes lados:</p>" +
      tab(["Lado", "De", "Para", "Distância (m)", "Azimute", "Rumo", "Confrontante"], R.gleba.lados.map(function (l, i) { return [String(i + 1), "V" + l.de, "V" + l.para, f(l.dist, 2), esc(l.az), esc(l.rumo), '<span class="ph">[confrontante — informar]</span>']; }), [3]) +
      tab(["Vértice", "x (m)", "z (m)"], R.gleba.anel.p.map(function (p, i) { return ["V" + (i + 1), f(p[0], 3), f(p[1], 3)]; }), [1, 2]) +
      '<p class="nota">Os confrontantes da divisa dependem da matrícula e das divisas vizinhas: o programa não os conhece e não os inventa.</p>');

    /* 3. restrições */
    var linhasR = R.restricoes.map(function (r) {
      return [esc(r.nome), r.tipo === "app" ? "APP" : "Faixa não edificável", r.descontado === false ? "não descontada" : (r.largura != null ? "curso de " + f(r.largura, 2) + " m; faixa " + f(r.faixa, 2) + " m de cada lado da margem" : (r.dominio != null ? "domínio " + f(r.dominio, 2) + " m; faixa " + f(r.faixa, 2) + " m" : "polígono desenhado")), esc(r.fonte)];
    });
    sec("restricoes", "Restrições à área loteável e fundamento legal",
      (linhasR.length ? tab(["Elemento", "Tipo", "Parâmetro adotado", "Fundamento"], linhasR) : "<p>Nenhum curso d'água, rodovia ou ferrovia foi marcado na gleba.</p>") +
      (R.declividadeInfo.verificada ? "<p>Declividade ≥ " + f(R.declividadeInfo.limite, 0) + " %: " + R.declividadeInfo.trianguloAcima + " de " + R.declividadeInfo.triangulosTotal + " triângulos da superfície acima do limite. Fundamento: " + esc(R.fontes.filter(function (x) { return /art\. 3º/.test(x); })[0] || "") + ".</p>" : '<p class="ph">Declividade NÃO verificada: sem superfície do terreno.</p>') +
      "<h3>Textos de lei consultados</h3><ul><li>Lei 6.766/1979 (parcelamento do solo urbano), texto compilado: " + esc(R.leis.l6766) + "</li><li>Lei 12.651/2012 (Código Florestal), texto compilado: " + esc(R.leis.l12651) + "</li></ul>" +
      '<p class="nota">Texto vigente conferido em 06/12/2026. No texto vigente da Lei 6.766 o art. 4º, III trata da faixa de rodovia, o III-A da de ferrovia e o III-B das faixas marginais de cursos d\'água em área urbana consolidada. Conferir a redação em vigor antes de assinar.</p>');

    /* 4. parâmetros do município */
    var PM = (global.InfLote && global.InfLote.PARAM_MUNICIPIO) || [];
    sec("municipio", "Parâmetros do município",
      tab(["Parâmetro", "Valor informado"], PM.map(function (p) { var v = d.municipio[p.k]; return [esc(p.rot), v == null ? '<span class="ph">parâmetro do município — informe</span>' : f(v, 2)]; })) +
      "<p>Mínimos federais aplicados quando o município não informa mais restritivo: lote de " + R.minimos.area + " m² e frente de " + R.minimos.frente + " m (" + esc(R.fontes[0]) + ").</p>" +
      '<p class="nota">Base de cálculo dos percentuais: ' + (q.base === "loteavel" ? "área loteável (gleba menos APP, faixa e declividade)" : "área total da gleba") + ". O município fixa a base: confirme.</p>");

    /* 5. sistema viário */
    sec("viario", "Sistema viário",
      R.ruas.length ? tab(["Rua", "Seção-tipo", "Largura total (m)", "Comprimento do eixo (m)"], R.ruas.map(function (r) { return [esc(r.nome), esc(r.secao), f(r.largura, 2), f(r.comprimento, 2)]; }), [2, 3]) +
        "<p>Área do sistema viário dentro da área loteável: <b>" + f(L.viario.area, 2) + " m²</b> (" + f(L.viario.pctGleba, 2) + " % da gleba).</p>" : '<p class="ph">Nenhuma rua definida: o loteamento não tem sistema viário.</p>');

    /* 6. quadras */
    sec("quadras", "Quadras",
      tab(["Quadra", "Área (m²)", "Lotes", "Área dos lotes (m²)", "Remanescente (m²)", "Lados"], R.quadras.map(function (b) { return [esc(b.nome), f(b.area, 2), String(b.lotes.length), f(b.areaLotes, 2), f(b.areaResto, 2), String(b.anel.p.length)]; }), [1, 2, 3, 4, 5]));

    /* 7. quadro de áreas */
    sec("quadro", "Quadro de áreas",
      tab(["Descrição", "Área (m²)", "% da gleba", "% da área loteável"], Q.map(function (l) { return [esc(l.nome), f(l.area, 2), f(l.pctGleba, 2), l.pctLoteavel == null ? "—" : f(l.pctLoteavel, 2)]; }).concat([["<b>SOMA das parcelas</b>", "<b>" + f(q.soma, 2) + "</b>", "<b>" + f(100 * q.soma / L.gleba.area, 2) + "</b>", ""]]), [1, 2, 3]) +
      '<div class="cx' + (q.fecha ? " ok" : "") + '">' + (q.fecha ? "OK — o quadro FECHA: gleba " + f(L.gleba.area, 2) + " m² = soma das parcelas " + f(q.soma, 2) + " m² (diferença " + f(q.erro, 4) + " m²)." : "FALHA — o quadro NÃO fecha: diferença de " + f(q.erro, 4) + " m².") + "</div>" +
      "<p>Área loteável (gleba − APP − faixa não edificável − declividade): <b>" + f(q.areaLoteavel, 2) + " m²</b>. Áreas públicas (viário + verde + institucional): <b>" + f(q.areaPublica, 2) + " m²</b>.</p>" +
      "<h3>Comparação com os percentuais do município</h3>" + tab(["Item", "Calculado (%)", "Parâmetro do município (%)", "Situação"], q.comparacao.map(function (c) { return [esc(c.nome), f(c.pct, 2), c.ref == null ? '<span class="ph">informe</span>' : f(c.ref, 2), c.ok === false ? '<span class="vm">' + esc(c.situacao) + "</span>" : (c.ok === null ? '<span class="ph">' + esc(c.situacao) + "</span>" : esc(c.situacao))]; }), [1, 2]) +
      '<p class="nota">Ordem de contagem: APP, faixa não edificável, declividade, viário, áreas públicas desenhadas, lotes, remanescente — cada metro quadrado entra uma vez só.</p>');

    /* 8. lotes: resumo */
    var ruins = R.lotes.filter(function (l) { return !l.ok; });
    sec("lotes", "Relação dos lotes",
      (ruins.length ? '<div class="cx"><span class="vm">' + ruins.length + " lote(s) NÃO atendem ao mínimo:</span> " + ruins.slice(0, 12).map(function (l) { return esc(l.id) + " (" + esc(l.motivos.join("; ")) + ")"; }).join(" · ") + (ruins.length > 12 ? " …" : "") + "</div>" : "") +
      tab(["Lote", "Quadra", "Área (m²)", "Frente (m)", "Esquina", "Situação"], R.lotes.map(function (l) { return [esc(l.id), esc(l.quadra), f(l.area, 2), f(l.frente, 2), l.esquina ? "sim" : "não", l.ok ? "atende" : '<span class="vm">' + esc(l.motivos.join("; ")) + "</span>"]; }), [2, 3], R.lotes.map(function (l) { return l.ok ? "" : "ruim"; })));

    /* 9. memorial por lote */
    if (opcoes.porLote !== false) {
      var h = '<p>Cada lote é descrito a partir do primeiro vértice, no sentido do desenho. Rumos a partir do norte' + (R.norte ? " verdadeiro" : " do projeto") + ".</p>";
      R.lotes.forEach(function (l) {
        h += '<div class="lote"><h3>Quadra ' + dois(l.quadraNum) + " — Lote " + dois(l.num) + " (" + esc(l.id) + ")</h3>" +
          "<p>Lote com área de <b>" + f(l.area, 2) + " m²</b> e frente de " + f(l.frente, 2) + " m" + (l.esquina ? " (lote de esquina)" : "") + ". " + (l.ok ? "" : '<span class="vm">Abaixo do mínimo: ' + esc(l.motivos.join("; ")) + ".</span>") + "</p>" +
          tab(["Lado", "De", "Para", "Distância (m)", "Rumo", "Confrontante"], l.lados.map(function (ld, i) { return [String(i + 1), "P" + ld.de, "P" + ld.para, f(ld.dist, 2), esc(ld.rumo), confr(ld.confrontante)]; }), [3]) + "</div>";
      });
      sec("memoriallote", "Memorial descritivo por lote", h);
    }

    /* 10. pendências, conferências */
    var somaLotesQ = R.quadras.reduce(function (s, b) { return s + b.areaLotes; }, 0), somaLotes = R.lotes.reduce(function (s, l) { return s + l.area; }, 0);
    conf.push({ ok: q.fecha, texto: "o quadro de áreas fecha com a gleba (diferença " + f(q.erro, 4) + " m²)" });
    conf.push({ ok: Math.abs(somaLotesQ - L.lotes.area) < 0.01 && Math.abs(somaLotes - L.lotes.area) < 0.01, texto: "a soma das áreas dos lotes (" + f(somaLotes, 2) + " m²) é a do quadro (" + f(L.lotes.area, 2) + " m²) e a das quadras (" + f(somaLotesQ, 2) + " m²)" });
    conf.push({ ok: R.lotes.every(function (l) { return l.lados.length === l.anel.p.length; }), texto: "todo lote tem memorial de todos os seus lados" });
    var sd = R.gleba.lados.reduce(function (s, l) { return s + l.distExata; }, 0);
    conf.push({ ok: Math.abs(sd - R.gleba.perimetro) < 1e-6, texto: "a soma das distâncias dos lados da gleba (" + f(sd, 3) + " m) é o perímetro (" + f(R.gleba.perimetro, 3) + " m)" });
    R.quadras.forEach(function (b) { if (b.area < 1) avisos.push(b.nome + ": quadra com menos de 1 m²."); });
    sec("pendencias", "Pendências e conferências",
      (pend.length ? "<ul>" + pend.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>") +
      "<h3>Conferências internas</h3>" + conf.map(function (c) { return '<div class="cx' + (c.ok ? " ok" : "") + '">' + (c.ok ? "OK — " : "FALHA — ") + esc(c.texto) + "</div>"; }).join("") +
      (avisos.length ? "<h3>Avisos do cálculo</h3><ul>" + avisos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""));
    sec("naoabrangidos", "O que este memorial não abrange", "<ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>");
    var revs = arr(opcoes.revisoes).length ? opcoes.revisoes : [{ rev: doc.revisao || "R00", data: hoje, descricao: "Emissão inicial", por: rt.nome || "" }];
    sec("assinatura", "Responsável técnico e revisões",
      tab(["Revisão", "Data", "Descrição", "Por"], revs.map(function (r) { return [esc(r.rev), esc(r.data), esc(r.descricao), ph(r.por, "RESPONSÁVEL")]; })) +
      "<p>Responsável técnico: <b>" + ph(rt.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b> — " + ph(rt.titulo, "TÍTULO") + ", " + ph(rt.conselho, "CONSELHO") + " " + ph(rt.crea, "Nº DO REGISTRO") + "</p><p>Assinatura: ______________________________</p>");

    var titulo = "Memorial descritivo — Loteamento" + (ob.nome ? " — " + ob.nome : (d.nome && d.nome !== "Loteamento" ? " — " + d.nome : ""));
    var cap = '<div class="cap"><h1>' + esc(titulo) + "</h1><table><tbody>" +
      "<tr><td>Documento</td><td><b>" + ph(doc.numero, "Nº DO DOCUMENTO") + " " + esc(doc.revisao || "R00") + "</b> — " + esc(hoje) + "</td></tr>" +
      "<tr><td>Obra</td><td>" + ph(ob.nome, "OBRA") + "</td></tr><tr><td>Local</td><td>" + ph(ob.endereco || opcoes.local || ob.cidade, "ENDEREÇO") + "</td></tr>" +
      "<tr><td>Situação</td><td>" + esc(doc.situacao || "Preliminar — sujeito à conferência do responsável técnico") + "</td></tr></tbody></table>" +
      '<p class="nota">Este memorial contém ' + secoes.length + " seções e " + ntab + " tabelas. Apresenta o que foi calculado, com que dados e por qual fundamento legal; <b>não recalcula</b>.</p></div>";
    var sum = "<h2>Sumário</h2><ol>" + secoes.map(function (s) { return '<li><a href="#sec-' + s.id + '">' + esc(s.titulo) + "</a></li>"; }).join("") + "</ol>";
    var html = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="NativBIM Infra — InfLoteRelatorio"><title>' + esc(titulo) + "</title><style>" + css() + "</style></head><body>" + cap + sum +
      secoes.map(function (s, i) { return '<h2 id="sec-' + s.id + '">' + (i + 1) + ". " + esc(s.titulo) + "</h2>" + s.html; }).join("") + "</body></html>";
    var texto = html.replace(/<style>[\s\S]*?<\/style>/, "");
    return { ok: true, html: html, titulo: titulo, secoes: secoes, tabelas: ntab, avisos: avisos, indefinido: /undefined|NaN|\[valor indefinido\]/.test(texto), conferencias: conf, pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice() };
  }

  var InfLoteRelatorio = { VERSAO: 1, gerar: gerar };
  global.InfLoteRelatorio = InfLoteRelatorio;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLoteRelatorio;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
