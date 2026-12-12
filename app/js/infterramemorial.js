/* =====================================================================
 * infterramemorial.js — MEMORIAL DE CÁLCULO DA TERRAPLENAGEM (NativBIM Infra,
 * etapa 2). Motor PURO, ES5, sem DOM, Node-testável. Mesmo formato do
 * js/hidmemorial.js: passos, fonte, premissas, pendências, não abrangidos,
 * responsável técnico, revisões; faltou dado da obra → [PLACEHOLDER] em vermelho.
 *
 *   InfTerraMemorial.gerar(dados, opcoes) → { ok, html, titulo, secoes, tabelas,
 *        avisos, conferencias, pendencias, naoAbrangidos }
 *
 *   dados.plataformas  [{ id, nome, est, rt, secoes, linear }]
 *        est     a plataforma do estado (BimEdit.aplicar().terreno.plataformas[i])
 *        rt      o resultado do talude (BimTerreno.taludeDe) — só a parte JSON é lida
 *        secoes  InfTerraplenagem.secoes(...) (opcional)
 *        linear  InfTerraBruckner.linear(...) (opcional: obra linear, pelas estações)
 *   opcoes  obra { nome, endereco, cidade, proprietario } · documento { numero, revisao, data, situacao } ·
 *           revisoes [{ rev, data, descricao, por }] · responsavel { nome, titulo, conselho, crea, empresa } · local
 *
 * O memorial NÃO recalcula: apresenta o que veio do motor e CONFERE que apresentou
 * (a soma plataforma + talude = total, o total do estado = o total da seção, etc.).
 * NENHUMA norma é citada com página aqui: o método é geométrico (prismas exatos);
 * as inclinações são premissa do projetista.
 * Teste: node tools/test-infterramemorial.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return fin(Number(v)) && v !== null && v !== "" ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "[valor indefinido]"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }

  var PADRAO_NAO_ABRANGIDOS = [
    "Estabilidade global e local dos taludes (nenhum fator de segurança é calculado aqui).",
    "Compactação: o programa não faz ensaio nem controla a execução; especifica o aterro e o número mínimo de ensaios pela NBR 5681:2015 (seção própria) e a energia de compactação é definição do projeto (NBR 7182). O Fh informado é o único fator de conversão entre corte e aterro compactado.",
    "Empolamento e contração por categoria de material: usar a sondagem e o fator da composição escolhida no orçamento.",
    "Drenagem superficial e interna dos taludes e da plataforma (valetas de crista e de pé, descidas d'água).",
    "Plataforma inclinada, várias plataformas em degrau, rampas de acesso e cota de menor custo em R$ (próximas etapas).",
    "Escolha de composições de preço: o orçamento lista candidatos, e quem orça decide."
  ];

  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:980px}" +
      "h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #3E7D3A;padding-bottom:3px;color:#2c5d2a}h3{font-size:13px;margin:14px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #cbd5e1;padding:3px 7px;text-align:left;vertical-align:top}th{background:#eef3ee}td.n,th.n{text-align:right;white-space:nowrap}" +
      ".ph{color:#b91c1c;font-weight:700}.nota{color:#475569;font-size:11px}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#b7d6b3;background:#f1f8f0}" +
      "ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}.cap{border:1px solid #9ca3af;padding:14px 18px;margin-bottom:12px}@media print{body{padding:0}h2{break-after:avoid}table{break-inside:avoid}}";
  }

  function tabela(cab, linhas, nums) {
    var h = "<table><thead><tr>";
    cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; });
    h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr>"; l.forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }

  function gerar(dados, opcoes) {
    opcoes = opcoes || {};
    var P = arr(dados && dados.plataformas).filter(function (p) { return p && p.est && p.est.ok !== false; });
    if (!P.length) return { ok: false, motivo: "Sem plataforma calculada para gerar o memorial.", html: "", titulo: "", secoes: [], tabelas: 0, avisos: [], conferencias: [], pendencias: [], naoAbrangidos: [] };
    var ob = opcoes.obra || {}, doc = opcoes.documento || {}, rt = opcoes.responsavel || {}, hoje = doc.data || new Date().toISOString().slice(0, 10);
    var secoes = [], ntab = 0, conf = [], avisos = [], pend = [], cont = 0, corpo = "";
    function sec(id, titulo, html) { cont++; secoes.push({ id: id, numero: cont, titulo: titulo }); corpo += '<section id="sec-' + id + '"><h2>' + cont + ". " + esc(titulo) + "</h2>" + html + "</section>"; }
    function tab(cab, lin, nums) { ntab++; return tabela(cab, lin, nums); }
    function conferir(id, ok, msg) { conf.push({ id: id, ok: !!ok, texto: msg }); if (!ok) avisos.push(msg); }
    function pen(txt) { if (pend.indexOf(txt) < 0) pend.push(txt); }

    /* 1. método de volume */
    sec("metodo", "Método de cálculo dos volumes",
      "<p>O volume de corte e de aterro é calculado de forma <b>exata sobre a triangulação do terreno</b> (TIN), sem grade e sem amostragem: para cada triângulo do projeto (plataforma plana, faixas do talude) e cada triângulo do terreno que ele toca, recorta-se a interseção convexa; nela, a diferença de cotas entre o terreno e o projeto é uma função linear, e o volume é <b>área × diferença de cotas no centroide</b> (prisma), separado em corte (terreno acima do projeto) e aterro.</p>" +
      "<p>O <b>talude</b> sai de cada ponto da crista na normal do contorno, com a inclinação de corte onde o terreno está acima da plataforma e de aterro onde está abaixo, até encontrar o terreno (bissecção sobre a triangulação, com fecho linear). Nos cantos convexos o talude é um leque de raios (aproximado por <b>cordas</b>, triângulos planos); nos cantos côncavos, os dois planos se encontram na bissetriz (inclinação horizontal efetiva m/cos(α/2)). A banqueta, quando existe, é um trecho horizontal a cada altura de desnível.</p>" +
      "<p>Fonte: método geométrico próprio; nenhuma norma fornece o valor do volume. Conferido contra sólidos de volume conhecido no teste do motor (pirâmide, tronco, plano inclinado) e contra um integrador numérico independente.</p>");

    /* 1b. fonte do terreno — só quando a superfície veio do mapa (js/infmapa.js): fonte, resolução, data, datum, licença e o AVISO */
    var TER = arr(dados && dados.terrenos).filter(function (g) { return g && g.fonte; });
    if (TER.length) {
      sec("terreno", "Fonte do terreno",
        "<p>O terreno deste cálculo é uma superfície de <b>relevo de satélite</b> extraída pelo mapa, não um levantamento topográfico da obra.</p>" +
        tab(["Superfície", "Fonte", "Resolução e espaçamento", "Data", "Sistema", "Datum vertical", "Licença"], TER.map(function (g) {
          var esp = g.espacamentoLeste_m && g.espacamentoNorte_m ? f(g.espacamentoLeste_m, 1) + " × " + f(g.espacamentoNorte_m, 1) + " m" : (g.espacamento_m ? f(g.espacamento_m, 1) + " m" : "—");
          return [esc(g.nome || ""), esc(g.fonte), "~" + esc(g.resolucao_m) + " m (pontos a cada " + esp + ")", esc(g.data), esc(g.sistema || ""), esc(g.datum || ""), esc(g.licenca || "")];
        })) +
        '<div class="cx"><b>Atenção:</b> ' + esc(TER[0].aviso || "") + ".</div>" +
        TER.map(function (g) { return g.avisoLicenca ? '<div class="cx"><b>Licença do relevo:</b> ' + esc(g.avisoLicenca) + "." + (g.licencaUrl ? " Texto: " + esc(g.licencaUrl) : "") + "</div>" : ""; }).join("") +
        TER.map(function (g) { return g.atribuicao ? '<p class="nota">' + esc(g.atribuicao) + "</p>" : ""; }).join(""));
      pen("Terreno de satélite (" + TER.map(function (g) { return g.fonte; }).join(", ") + "): os volumes valem para estudo; o projeto executivo exige levantamento topográfico (drone ou GNSS RTK) — use Pontos do levantamento. Levantamento planialtimétrico exigido: NBR 13133:2021 (e, para esgoto, NBR 9649 item 4.1.2); exemplar de consulta não licenciado à RA, conferir a edição vigente antes de assinar.");
    }

    /* 2. premissas */
    var rowsP = P.map(function (p) {
      var e = p.est, t = e.talude || {}, fhOk = e.fh != null;
      return [esc(p.nome || e.nome || e.id), f(e.cota, 3) + " m", f(t.corteH != null ? t.corteH : (p.rt && p.rt.talude ? p.rt.talude.corteH : null), 2), f(t.aterroH != null ? t.aterroH : (p.rt && p.rt.talude ? p.rt.talude.aterroH : null), 2),
              (t.bAlturaH > 0 && t.bLargura > 0) ? "a cada " + f(t.bAlturaH, 2) + " m, largura " + f(t.bLargura, 2) + " m" : "sem banqueta", fhOk ? f(e.fh, 3) : "não informado (usado 1,000)", e.espessuraVegetal > 0 ? f(e.espessuraVegetal, 2) + " m" : "não considerada"];
    });
    sec("premissas", "Premissas adotadas",
      "<p>As inclinações são <b>premissa do projetista</b>: o valor inicial do sistema (corte 1,0 H:V e aterro 1,5 H:V) é valor inicial usual de projeto, <b>a confirmar com a geotecnia</b>; não é norma. Fh é o volume de corte necessário para 1 m³ de aterro compactado.</p>" +
      tab(["Plataforma", "Cota", "Corte (H:V)", "Aterro (H:V)", "Banqueta", "Fh", "Camada vegetal"], rowsP, [1, 2, 3, 5]));
    P.forEach(function (p) {
      var e = p.est;
      if (e.fh == null) pen("Plataforma " + (p.nome || e.id) + ": Fh não informado (adotado 1,000) — informe com fonte (ensaio de compactação ou referência).");
      arr(e.pendencias).forEach(function (x) { pen("Plataforma " + (p.nome || e.id) + ": " + x); });
    });

    /* 3. volumes por plataforma */
    var rowsV = P.map(function (p) {
      var e = p.est;
      return [esc(p.nome || e.nome || e.id), f(e.areaProjetada, 2), f(e.corteGrade != null ? e.corteGrade : e.corte, 3), f(e.corteTalude != null ? e.corteTalude : 0, 3), "<b>" + f(e.corte, 3) + "</b>",
              f(e.aterroGrade != null ? e.aterroGrade : e.aterro, 3), f(e.aterroTalude != null ? e.aterroTalude : 0, 3), "<b>" + f(e.aterro, 3) + "</b>", f(e.liquido, 3)];
    });
    sec("volumes", "Volumes por plataforma (m³)",
      tab(["Plataforma", "Área (m²)", "Corte grade", "Corte talude", "Corte total", "Aterro grade", "Aterro talude", "Aterro total", "Líquido"], rowsV, [1, 2, 3, 4, 5, 6, 7, 8]) +
      '<p class="nota">Grade = a plataforma (prismas sobre o TIN); talude = as faixas inclinadas até o pé; total = grade + talude (é o que vai ao orçamento). Líquido = corte − aterro (sem Fh).</p>');
    P.forEach(function (p) {
      var e = p.est;
      if (e.corteGrade != null) {
        conferir("soma-" + e.id, Math.abs(e.corte - e.corteGrade - e.corteTalude) < 1e-6 && Math.abs(e.aterro - e.aterroGrade - e.aterroTalude) < 1e-6, "Plataforma " + (p.nome || e.id) + ": corte e aterro totais = grade + talude");
      }
    });

    /* 4. áreas, camada vegetal */
    var rowsA = P.filter(function (p) { return p.est.areaTalude != null; }).map(function (p) {
      var e = p.est;
      return [esc(p.nome || e.nome || e.id), f(e.areaTalude, 2), f(e.areaLimpeza, 2), f(e.alturaTaludeMax, 2), f(e.comprimentoCrista, 2) + " / " + f(e.comprimentoPe, 2), e.vegetal ? f(e.vegetal.volume, 3) + " m³ (" + f(e.vegetal.espessura, 2) + " m)" : "—"];
    });
    if (rowsA.length) sec("areas", "Áreas do talude, limpeza e camada vegetal",
      tab(["Plataforma", "Talude (m², proteção)", "Limpeza (m²)", "Altura máx. (m)", "Crista / pé (m)", "Camada vegetal"], rowsA, [1, 2, 3, 4]) +
      '<p class="nota">Limpeza = área dentro do pé do talude. A camada vegetal é a limpeza × a espessura informada e é item separado: não está nos volumes de corte acima.</p>');

    /* 5. equilíbrio */
    var rowsE = P.filter(function (p) { return p.est.corteGrade != null; }).map(function (p) {
      var e = p.est;
      return [esc(p.nome || e.nome || e.id), f(e.cota, 3) + " m", e.equilibrio != null ? f(e.equilibrio, 3) + " m" : "sem raiz no intervalo do terreno", f(e.corte - (e.fh || 1) * e.aterro, 3) + " m³"];
    });
    if (rowsE.length) sec("equilibrio", "Cota de equilíbrio",
      "<p>A cota de equilíbrio é a que zera <b>corte − Fh · aterro</b> (com o talude), achada por busca de raiz (falsa posição com correção) entre a menor e a maior cota do terreno.</p>" +
      tab(["Plataforma", "Cota adotada", "Cota de equilíbrio", "Corte − Fh·aterro na cota adotada"], rowsE, [1, 2, 3]));

    /* 6. seções */
    var comSec = P.filter(function (p) { return p.secoes && p.secoes.ok; });
    if (comSec.length) {
      var rowsS = comSec.map(function (p) {
        var s = p.secoes, c = s.corte, a = s.aterro;
        return [esc(p.nome || p.est.id), String(s.secoes.length) + " (a cada " + f(s.passoSecao, 1) + " m)", f(c.medias, 3), f(c.exato, 3), f(c.diferenca, 3) + " (" + f(c.pct, 2) + " %)", f(a.medias, 3), f(a.exato, 3), f(a.diferenca, 3) + " (" + f(a.pct, 2) + " %)"];
      });
      sec("secoes", "Seções transversais × volume exato",
        "<p>As seções são perpendiculares ao eixo (o lado mais longo da plataforma), de pé a pé; a área de corte e de aterro de cada seção é exata (terreno e projeto são lineares por trecho ao longo da linha). O volume entre seções usa a <b>média das áreas</b> (V = (A1 + A2)/2 · L).</p>" +
        tab(["Plataforma", "Seções", "Corte médias", "Corte exato", "Diferença", "Aterro médias", "Aterro exato", "Diferença"], rowsS, [2, 3, 4, 5, 6, 7]) +
        "<p><b>Por que diferem:</b> " + esc(comSec[0].secoes.texto) + "</p>");
      comSec.forEach(function (p) { conferir("sec-" + p.est.id, fin(p.secoes.corte.exato) && Math.abs(p.secoes.corte.exato - p.est.corte) < 1e-6, "Plataforma " + (p.nome || p.est.id) + ": o volume exato das seções é o do estado"); });
    }

    /* 7. Brückner / DMT */
    var comTr = P.filter(function (p) { return p.est.transporte; });
    if (comTr.length || P.some(function (p) { return p.linear && p.linear.ok; })) {
      var h7 = "<p>O transporte é estudado pelo <b>momento de transporte</b> (volume × distância, m³·m) e pela <b>distância média de transporte (DMT)</b> = momento / volume.</p>";
      comTr.forEach(function (p) {
        var t = p.est.transporte, nome = esc(p.nome || p.est.id);
        h7 += "<h3>" + nome + " — método da área: centros de massa</h3>" +
          "<p>As peças de volume da superfície final (plataforma + talude) são agrupadas em <b>zonas de corte e de aterro</b>; cada zona tem o volume e o centroide do volume (exatos). O corte vai aos aterros pelo par de menor distância entre centroides, com Fh = " + f(t.fh, 3) + " — <b>solução gulosa, uma aproximação do problema de transporte</b> (o momento obtido é um limite superior do mínimo). A distância é a reta entre os centroides, não o trajeto de obra.</p>" +
          tab(["Volume transportado (m³)", "Momento (m³·m)", "Momento (m³·km)", "DMT (m)", "Faixa de DMT", "Bota-fora (m³)", "Empréstimo (m³)"],
            [[f(t.volume, 3), f(t.momento, 2), f(t.momentoKm, 4), "<b>" + f(t.dmt_m, 2) + "</b>", esc(t.faixaRotulo || "—"), f(t.botaFora, 3), f(t.emprestimo, 3)]], [0, 1, 2, 3, 5, 6]) +
          '<p class="nota">Chave do orçamento: escav_carga_transp, dmt_m = ' + f(t.dmt_m, 3) + ', faixa = ' + esc(t.faixa) + '. As faixas (até 200 m; até 30 km; acima de 30 km) são os limites escritos nas descrições da base SINAPI; o código da composição é escolhido por quem orça.</p>';
        arr(t.pendencias).forEach(function (x) { pen("Plataforma " + (p.nome || p.est.id) + ": " + x); });
        conferir("tr-" + p.est.id, t.volume <= p.est.corte + 1e-6 && t.dmt_m >= 0, "Plataforma " + (p.nome || p.est.id) + ": o volume transportado não passa do corte");
      });
      P.forEach(function (p) {
        var b = p.linear; if (!b || !b.ok) return;
        h7 += "<h3>" + esc(p.nome || p.est.id) + " — método linear: diagrama de Brückner pelas estações</h3><p>" + esc(b.texto) + "</p>" +
          tab(["Trecho (de − até, m)", "Sentido", "Volume (m³)", "Momento (m³·m)", "DMT (m)"], b.trechos.map(function (t) { return [f(t.s0, 2) + " − " + f(t.s1, 2), esc(t.sentido), f(t.volume, 3), f(t.momento, 2), f(t.dmt, 2)]; }), [2, 3, 4]) +
          tab(["Volume compensado (m³)", "Momento total (m³·km)", "DMT global (m)", "Bota-fora (m³)", "Empréstimo (m³)"], [[f(b.volume, 3), f(b.momentoKm, 4), f(b.dmt, 2), f(b.botaFora, 3), f(b.emprestimo, 3)]], [0, 1, 2, 3, 4]);
      });
      h7 += "<p class='nota'>Não implementado: linha de compensação de menor momento escolhida automaticamente (a linha padrão passa pela ordenada do início; vale a manual).</p>";
      sec("bruckner", "Diagrama de Brückner, momento de transporte e DMT", h7);
    } else pen("Brückner/DMT: sem transporte calculado (ative o talude na plataforma).");

    /* 8. sondagem por camada */
    var comSolo = P.filter(function (p) { return p.est.solo && arr(p.est.solo.camadas).length; });
    if (comSolo.length) sec("camadas", "Corte por camada da sondagem",
      comSolo.map(function (p) {
        var s = p.est.solo;
        return "<h3>" + esc(p.nome || p.est.id) + " — furo " + esc(s.furo.id) + " (a " + f(s.furo.distancia, 1) + " m)</h3>" + tab(["Camada", "Cota do topo", "Cota da base", "Corte (m³)"], s.camadas.map(function (c) { return [esc(c.nome), f(c.cotaTopo, 2), f(c.cotaBase, 2), f(c.volume, 3)]; }), [1, 2, 3]);
      }).join("") + '<p class="nota">O corte de cada camada = corte acima da cota do topo − corte acima da cota da base, para a plataforma e para o talude (a mesma integração exata).</p>');

    /* 8b. INF-NBR: aterro compactado (NBR 5681:2015) */
    var comAt = P.filter(function (p) { return p.est.especAterro; }), NBS = global.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (e) { return null; } })() : null);
    if (comAt.length && NBS) sec("aterro", "Aterro compactado: especificação e controle tecnológico (NBR 5681:2015)",
      comAt.map(function (p) { return "<h3>" + esc(p.nome || p.est.id) + " — aterro de " + f(p.est.aterro, 1) + " m³, altura máxima " + f(p.est.alturaMaxAterro, 2) + " m</h3>" + NBS.paragrafoHtml(p.est.especAterro, esc); }).join(""));

    /* 9. pendências e não abrangidos */
    P.forEach(function (p) { arr(p.est.avisos).forEach(function (a) { avisos.push((p.nome || p.est.id) + ": " + a); }); });
    sec("pendencias", "Pendências e conferências",
      (pend.length ? "<ul>" + pend.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>") +
      "<h3>Conferências internas</h3>" + conf.map(function (c) { return '<div class="cx' + (c.ok ? " ok" : "") + '">' + (c.ok ? "OK — " : "FALHA — ") + esc(c.texto) + "</div>"; }).join("") +
      (avisos.length ? "<h3>Avisos do cálculo</h3><ul>" + avisos.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""));
    sec("naoabrangidos", "O que este memorial não abrange", "<ul>" + PADRAO_NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>");

    /* 10. responsável e revisões */
    var revs = arr(opcoes.revisoes).length ? opcoes.revisoes : [{ rev: doc.revisao || "R00", data: hoje, descricao: "Emissão inicial", por: rt.nome || "" }];
    sec("assinatura", "Responsável técnico e revisões",
      tab(["Revisão", "Data", "Descrição", "Por"], revs.map(function (r) { return [esc(r.rev), esc(r.data), esc(r.descricao), ph(r.por, "RESPONSÁVEL")]; })) +
      "<p>Responsável técnico: <b>" + ph(rt.nome, "NOME DO RESPONSÁVEL TÉCNICO") + "</b> — " + ph(rt.titulo, "TÍTULO") + ", " + ph(rt.conselho, "CONSELHO") + " " + ph(rt.crea, "Nº DO REGISTRO") + "</p><p>Assinatura: ______________________________</p>");

    var titulo = "Memorial de cálculo — Terraplenagem" + (ob.nome ? " — " + ob.nome : "");
    var cap = '<div class="cap"><h1>' + esc(titulo) + "</h1><table><tbody>" +
      "<tr><td>Documento</td><td><b>" + ph(doc.numero, "Nº DO DOCUMENTO") + " " + esc(doc.revisao || "R00") + "</b> — " + esc(hoje) + "</td></tr>" +
      "<tr><td>Obra</td><td>" + ph(ob.nome, "OBRA") + "</td></tr><tr><td>Local</td><td>" + ph(ob.endereco || opcoes.local || ob.cidade, "ENDEREÇO") + "</td></tr>" +
      "<tr><td>Situação</td><td>" + esc(doc.situacao || "Preliminar — sujeito à conferência do responsável técnico") + "</td></tr></tbody></table>" +
      '<p class="nota">Este memorial contém ' + secoes.length + " seções e " + ntab + " tabelas. Apresenta o que foi calculado, com que dados e por qual método; <b>não recalcula</b>.</p></div>";
    var sum = "<h2>Sumário</h2><ol>" + secoes.map(function (s) { return '<li><a href="#sec-' + s.id + '">' + esc(s.titulo) + "</a></li>"; }).join("") + "</ol>";
    var html = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="generator" content="NativBIM Infra — InfTerraMemorial"><title>' + esc(titulo) + "</title><style>" + css() + "</style></head><body>" + cap + sum + corpo + "</body></html>";
    var texto = html.replace(/<style>[\s\S]*?<\/style>/, "");
    var indefinido = /undefined|NaN|\[valor indefinido\]/.test(texto);   /* campo faltando no resultado: sai marcado e o teste acusa */
    return { ok: true, html: html, titulo: titulo, secoes: secoes, tabelas: ntab, avisos: avisos, indefinido: indefinido, conferencias: conf, pendencias: pend, naoAbrangidos: PADRAO_NAO_ABRANGIDOS.slice() };
  }

  var InfTerraMemorial = { gerar: gerar };
  global.InfTerraMemorial = InfTerraMemorial;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTerraMemorial;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
