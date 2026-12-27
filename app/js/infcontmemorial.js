/* =====================================================================
 * infcontmemorial.js — MEMORIAL DA CONTENÇÃO / TALUDE (INF-10, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo formato do memorial do bueiro (js/infbueiromemorial.js).
 * Método declarado (Fellenius / Bishop simplificado), equações com a fonte (documento e página), dados de entrada, resultado, círculo crítico, empuxo, verificações do muro, sugestões, quantitativos, pendências e o que NÃO está abrangido.
 * Dado que falta aparece como [pendente] em vermelho: nunca um número de memória. FS mínimos e parâmetros do muro são PREMISSAS DO PROJETISTA (a NBR 11682 não está na biblioteca da RA: "fonte não conferida").
 *   InfContMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, conferencias }
 *   dados: { cont: elemento de InfCont.resolver (com .op), analise?: InfCont.analisar(op), muro?: InfContMuro.verificar(...), sug?: InfContSug.sugerir(op) } — o que faltar é calculado aqui.
 *   opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "<span class='ph'>[pendente]</span>"; }
  function ph(v, rot) { var s = v == null ? "" : String(v).trim(); return s ? esc(s) : '<span class="ph">[' + esc(rot) + "]</span>"; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function css() {
    return "body{font:12px/1.45 'Segoe UI',Arial,sans-serif;color:#1f2937;margin:0;padding:24px 32px;max-width:1020px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 6px;border-bottom:2px solid #8a5f1f;padding-bottom:2px}h3{font-size:12.5px;margin:12px 0 4px}" +
      "table{border-collapse:collapse;width:100%;margin:6px 0 10px}th,td{border:1px solid #d6c7ad;padding:3px 6px;text-align:left;vertical-align:top}th{background:#f4ecdd}td.n,th.n{text-align:right;white-space:nowrap}.nota{color:#475569;margin:2px 0 8px}.eq{font-family:Cambria,'Times New Roman',serif;background:#fbf7f0;padding:0 4px}" +
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr" + (l.fora ? ' class="fora"' : "") + ">"; (l.c ? l.c : l).forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  function fonte(F, k) { var x = F && F[k]; return x ? esc(x.doc) + " — <i>" + esc(x.pag) + "</i>" : "[fonte não cadastrada]"; }
  var NAO_ABRANGIDOS = [
    "NBR 11682 (estabilidade de encostas): a norma NÃO está na biblioteca da RA; o FS mínimo do talude e dos muros é PREMISSA DO PROJETISTA, com a fonte que ele informar, e fica marcado como 'fonte não conferida'.",
    "NBR 16920-1 (solo reforçado): a norma não está na biblioteca; muro e talude em solo reforçado ficam como pendência — o programa não calcula.",
    "Superfícies de ruptura não circulares, métodos de equilíbrio completo (Morgenstern-Price, Spencer), análise de tensão-deformação e fluxo transiente: só círculos, pelo método escolhido (Fellenius ou Bishop simplificado).",
    "Sismo, subpressão na base do muro (avisada quando há N.A.), sobrecarga em linha, tirantes, cortinas atirantadas e estacas: não abrangidos.",
    "Dimensionamento estrutural dos muros (armadura da flexão, cisalhamento, juntas) e do gabião (malha, fio, enchimento): este memorial verifica a estabilidade externa (tombamento, deslizamento, tensão na base e ruptura global).",
    "Capacidade de carga por Terzaghi/Meyerhof: a verificação da base compara a tensão máxima com a tensão admissível INFORMADA pelo projetista (NBR 6122:2022); não há cálculo de capacidade de carga do solo.",
    "Os parâmetros do solo (γ, c', φ') são dados informados: a sondagem fornece a profundidade e o nome da camada, não os parâmetros de resistência. Sem laudo de ensaio, o valor é do projetista."
  ];
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var C = dep("InfCont", "./infcont.js"), Mu = dep("InfContMuro", "./infcontmuro.js"), Dd = dep("InfContDados", "./infcontdados.js"), Sg = dep("InfContSug", "./infcontsug.js"), F = Dd ? Dd.FONTES : {};
    var el = d.cont, ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {};
    if (!el || !el.op) return { ok: false, motivo: "Sem seção de contenção para documentar." };
    var o = el.op, pr = o.premissas || {}, pend = [], conf = [], h, an = d.analise || C.analisar(o), q = el.quantitativos || {}, g = el._g || {};
    arr(el.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(an.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(an.avisos).forEach(function (x) { if (pend.indexOf("Aviso: " + x) < 0) pend.push("Aviso: " + x); });
    var metodo = o.metodo === "fellenius" ? "fellenius" : "bishop", nomeM = metodo === "bishop" ? "Bishop simplificado" : "Fellenius (ordinário)";
    /* conferência de consistência: o círculo crítico recalculado pelo mesmo motor dá o mesmo FS (determinismo, não um segundo cálculo) */
    var Es = dep("InfContEstab", "./infcontestab.js");
    if (an.ok && Es) {
      var rr = an[metodo], c = rr.circulo, M = an.M, nf = rr.nFatias || 36, rN = Es.fsCirculo ? Es.fsCirculo(M, c.xc, c.yc, c.R, metodo, nf) : null, r72 = Es.fsCirculo ? Es.fsCirculo(M, c.xc, c.yc, c.R, metodo, 72) : null;
      /* ⚠ o FS do resultado sai da avaliação FINAL (90 fatias); comparar com as 36 da busca dizia "não fecha" em todo talude */
      if (rN && fin(rN.FS)) conf.push({ nome: "Recálculo do círculo crítico (centro " + f(c.xc, 2) + " ; " + f(c.yc, 2) + ", R " + f(c.R, 2) + ") com as mesmas " + nf + " fatias do resultado: FS idêntico (reprodutibilidade)", ok: Math.abs(rN.FS - rr.FS) < 1e-9, valor: Math.abs(rN.FS - rr.FS) });
      if (r72 && fin(r72.FS)) conf.push({ nome: "Mesmo círculo com 72 fatias: FS dentro de 3% do resultado (convergência do fatiamento)", ok: Math.abs(r72.FS - rr.FS) / rr.FS < 0.03, valor: Math.abs(r72.FS - rr.FS) });
      if (an.bishop && an.fellenius && an.bishop.ok && an.fellenius.ok) conf.push({ nome: "Bishop simplificado ≥ Fellenius no mesmo problema (Fellenius é o mais conservador; só vale sem pressão neutra negativa)", ok: an.bishop.FS >= an.fellenius.FS - 1e-6, valor: an.bishop.FS - an.fellenius.FS });
    }
    /* círculos descartados por mα < 0,2: o Bishop simplificado perde confiabilidade nesses círculos (íngremes) — o memorial diz isso e remete ao Fellenius */
    if (an.bishop && arr(an.bishop.avisos).some(function (x) { return x.indexOf("mα < 0,2") >= 0; })) pend.push("ATENÇÃO — o Bishop simplificado é MENOS CONFIÁVEL neste caso: círculos íngremes foram descartados por mα < 0,2 (" + an.bishop.avisos.filter(function (x) { return x.indexOf("mα < 0,2") >= 0; })[0].split(" (")[0] + "). Compare com o Fellenius (FS " + (an.fellenius && an.fellenius.ok ? f(an.fellenius.FS, 3) : "—") + ") e, se necessário, use método rigoroso (Morgenstern–Price/Spencer).");
    conf.forEach(function (x) { if (!x.ok) pend.push("Conferência não fecha: " + x.nome); });
    h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da contenção</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — contenção e estabilidade de talude</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += tab(["Responsável técnico", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "responsável"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    /* 1 */
    h += "<h2>1. Seção analisada</h2>";
    h += tab(["Item", "Valor"], [["Seção", esc(el.nome) + (o.eixoId ? " — eixo " + esc(o.eixoId) + (o.estaca != null ? ", estaca " + f(o.estaca, 2) : "") : "")], ["Linha na planta", "(" + f(o.p0[0], 2) + " ; " + f(o.p0[1], 2) + ") → (" + f(o.p1[0], 2) + " ; " + f(o.p1[1], 2) + ") — " + f(g.X, 2) + " m"],
      ["Perfil analisado", arr(o.perfilProj).length >= 4 ? "perfil de PROJETO (" + arr(o.perfilProj).length / 2 + " pontos)" : "terreno EXISTENTE (" + arr(o.perfilExist).length / 2 + " pontos)"], ["Cota do fundo do modelo", f(o.fundo, 2) + " m (premissa de modelo: o solo abaixo do pé até o fundo entra na busca)"],
      ["Método de estabilidade", "<b>" + nomeM + "</b> (os dois são calculados; este é o de destaque)"], ["Furo de sondagem de referência", ph(o.sondagemFuro, "furo")], ["Comprimento do trecho", o.comprimento ? f(o.comprimento, 1) + " m" : "<span class='ph'>[não informado — quantitativos por metro]</span>"]]);
    h += "<h3>Camadas (horizontais, por cota do topo)</h3>" + tab(["Camada", "Topo (m)", "γ (kN/m³)", "γsat (kN/m³)", "c' (kPa)", "φ' (°)"], arr(o.camadas).map(function (c, i) { return [esc(c.nome || ("Camada " + (i + 1))), i === 0 ? "—" : f(c.topo, 2), f(c.gamma, 2), c.gsat == null ? "—" : f(c.gsat, 2), f(c.c, 2), f(c.phi, 1)]; }), [1, 2, 3, 4, 5]);
    h += "<div class='nota'>γ, γsat, c' e φ' são dados <b>informados pelo projetista</b> (a sondagem dá nome e profundidade da camada, não os parâmetros de resistência): campo vazio = [pendente].</div>";
    h += "<p>Água: " + (o.agua && o.agua.modo === "piezo" ? "linha piezométrica com " + o.agua.pts.length / 2 + " pontos (u = γw·(cota da linha − cota da base da fatia))" : (o.agua && o.agua.modo === "ru" ? "razão de poropressão ru = " + f(o.agua.ru, 3) + " (u = ru·γ·h)" : "sem nível d'água")) + ". Sobrecarga em faixa: " + (arr(o.sobrecarga).length ? arr(o.sobrecarga).map(function (s) { return f(s.q, 1) + " kPa de x = " + f(s.x0, 1) + " a " + f(s.x1, 1); }).join("; ") : "nenhuma") + ".</p>";
    /* 2 estabilidade */
    h += "<h2>2. Estabilidade do talude (círculo crítico)</h2>";
    h += "<p><b>Método declarado: " + nomeM + ".</b> Fatias verticais, superfície circular; busca do círculo crítico em grade de centros × raios (raios parametrizados pela cota do ponto mais baixo do círculo) com refino por busca em padrão de passos decrescentes, mais uma varredura por ponto de saída, ponto de entrada e abertura do arco.</p>";
    h += "<ul><li><b>Fellenius:</b> <span class='eq'>FS = Σ[c'·l + (W·cosα − u·l)·tgφ'] / Σ(W·senα)</span> — " + fonte(F, "fellenius") + "</li><li><b>Bishop simplificado:</b> <span class='eq'>FS = Σ{[c'·b + (W − u·b)·tgφ']/mα} / Σ(W·senα),  mα = cosα + senα·tgφ'/FS</span> (iterativo em FS) — " + fonte(F, "bishop") + "</li></ul>";
    if (an.ok) {
      var cr = an[metodo].circulo, ok = an.status === "atende";
      h += tab(["Método", "FS (círculo crítico)", "Centro (x ; y)", "Raio (m)", "Círculos avaliados"], ["bishop", "fellenius"].map(function (k) { var r = an[k]; return r && r.ok ? [(k === metodo ? "<b>" : "") + (k === "bishop" ? "Bishop simplificado" : "Fellenius") + (k === metodo ? "</b>" : ""), f(r.FS, 3), f(r.circulo.xc, 2) + " ; " + f(r.circulo.yc, 2), f(r.circulo.R, 2), String(r.avaliados || "—")] : [k, "[sem resultado]", "—", "—", "—"]; }), [1, 3, 4]);
      h += "<div class='cx " + (an.status === "atende" ? "ok" : "") + "'><b>FS (" + nomeM + ") = " + f(an.FS, 3) + "</b> · FS mínimo " + (an.fsMin != null ? f(an.fsMin, 2) + " — premissa do projetista, " + (pr.fonteFS ? esc(pr.fonteFS) : "<span class='ph'>[fonte não informada]</span>") + " (NBR 11682 não está na biblioteca: <i>fonte não conferida</i>)" : "<span class='ph'>[pendente: FS mínimo]</span>") + " → " + (an.status === "atende" ? "ATENDE" : (an.status === "abaixo" ? "<span class='ph'>ABAIXO DO MÍNIMO</span>" : "<span class='ph'>[sem critério]</span>")) + "</div>";
      var tr = an[metodo].trinca;
      h += "<p><b>Trinca de tração no topo:</b> " + (pr.trinca === "nao" ? "<span class='ph'>não considerada, por escolha do projetista</span>. Em solo coesivo e corte íngreme o FS sai maior que o real."
        : "profundidade em que o empuxo ativo de Rankine deixa de ser tração, <span class='eq'>z = 2c'/(γ·√Ka)</span> em solo homogêneo (camada a camada quando há mais de uma), limitada à metade da altura do círculo e ao nível d'água; " + (pr.trinca === "agua" ? "trinca cheia d'água, com o empuxo ½·γw·z² no momento atuante" : "trinca seca") + ". "
          + (tr ? "No círculo crítico: <b>" + f(tr.z, 2) + " m</b>, em x = " + f(tr.x, 2) + " m." + (an.fsSemTrinca != null ? " Sem a trinca o FS seria " + f(an.fsSemTrinca, 3) + "." : "") : "O círculo crítico deste caso não tem trinca."))
        + " Círculos com o centro abaixo da saída, impossíveis de girar, são recusados.</p>";
    } else h += "<div class='cx'>Análise sem resultado: " + esc(arr(an.pendencias).join(" ")) + "</div>";
    /* 3 empuxo e muro */
    var mv = d.muro;
    if (o.muro) {
      var me = C.muroEfetivo(o);
      if (!mv && Mu) mv = Mu.verificar(me, C.contexto(o));
      h += "<h2>3. Empuxo e muro de contenção</h2>";
      h += "<p>Muro de <b>" + ({ gravidade: "gravidade", flexao: "flexão (L/T)", gabiao: "gabião" }[o.muro.tipo]) + "</b>: H = " + f(o.muro.H, 2) + " m · B = " + f(o.muro.B, 2) + " m · cota da base " + f(o.muro.cotaBase, 2) + " m. Teoria do empuxo: <b>" + (pr.teoria === "coulomb" ? "Coulomb" : "Rankine") + "</b> (ativo" + (o.muro.passivo ? ", com passivo na frente (D = " + f(o.muro.D, 2) + " m)" : ", sem passivo") + ").</p>";
      h += "<ul><li><b>Rankine:</b> <span class='eq'>Ka = tan²(45° − φ'/2); σ'h = Ka·σ'v − 2c'·√Ka</span> (sem tração) — " + fonte(F, "gersc") + "</li><li><b>Coulomb:</b> <span class='eq'>Ka = sen²(α+φ') / [sen²α·sen(α−δ)·(1+√(sen(φ'+δ)·sen(φ'−β)/(sen(α−δ)·sen(α+β))))²]</span>; resultante a δ da normal ao tardoz — " + fonte(F, "gersc") + "</li><li>Sobrecarga uniforme somada à tensão vertical; γ' abaixo do N.A. e empuxo hidrostático Ew = ½·γw·hw².</li></ul>";
      if (mv && mv.ok) {
        var t = mv.tombamento, ds = mv.deslizamento, b = mv.base, e0 = mv.empuxo;
        h += tab(["Resultante do empuxo", "Valor"], [["Eh (horizontal)", f(e0.Eh, 2) + " kN/m"], ["Ev (vertical)", f(e0.Ev, 2) + " kN/m"], ["Ew (água)", f(e0.Ew, 2) + " kN/m"], ["Ponto de aplicação (altura sobre a base)", f(e0.yE, 2) + " m"]]);
        function lin(nome, eq, FS, min, okv, extra) { return { fora: okv === false, c: [nome, "<span class='eq'>" + eq + "</span>", f(FS, 2), min == null ? "<span class='ph'>[pendente]</span>" : f(min, 2), okv === true ? "atende" : (okv === false ? "<span class='ph'>NÃO atende</span>" : "<span class='ph'>[sem critério]</span>")] }; }
        h += "<h3>Verificações de estabilidade externa</h3>" + tab(["Verificação", "Equação", "FS", "FS mín.", "Resultado"], [lin("Tombamento (em torno do pé)", "FS = ΣM<sub>res</sub> / ΣM<sub>sol</sub>", t.FS, t.min, t.ok), lin("Deslizamento na base", "FS = (ΣV·tgδ<sub>b</sub> + a·B' + Ep) / ΣH", ds.FS, ds.min, ds.ok)], [2, 3]);
        h += tab(["Tensões na base", "Valor"], [["ΣV (já descontada a subpressão U = " + f(b.U || 0, 1) + " kN/m)", f(mv.forcas.V, 2) + " kN/m"], ["Posição da resultante (x do pé)", f(b.x, 2) + " m"], ["Excentricidade e", f(b.e, 2) + " m — " + (b.nucleo ? "dentro do núcleo central (|e| ≤ B/6)" : "<span class='ph'>fora do núcleo central: contato parcial</span>")], ["σ no pé / no calcanhar", f(b.sigPe, 1) + " / " + f(b.sigCalcanhar, 1) + " kPa — máxima " + f(b.sigMax, 1) + " kPa no " + esc(b.ladoMax)], ["σ admissível (NBR 6122:2022, dado do projetista)", b.sigAdm != null ? f(b.sigAdm, 1) + " kPa → " + (b.ok ? "atende" : "<span class='ph'>NÃO atende</span>") : "<span class='ph'>[pendente]</span>"]]);
        var gl = Mu.global ? Mu.global(me, C.contexto(o), { metodo: metodo }) : null;
        if (gl) h += "<p><b>Ruptura global</b> (mesmo motor de fatias do talude, com o muro como bloco rígido; o círculo passa por baixo da base ou atrás do muro): " + (gl.ok ? "FS = <b>" + f(gl.FS, 3) + "</b> · mínimo " + (pr.fsGlobal != null ? f(pr.fsGlobal, 2) : "<span class='ph'>[pendente]</span>") + (pr.fsGlobal != null ? (gl.FS >= pr.fsGlobal ? " → atende" : " → <span class='ph'>NÃO atende</span>") : "") + (gl.trinca ? " · trinca de tração de " + f(gl.trinca.z, 2) + " m no topo do aterro" : "") : "<span class='ph'>sem resultado: " + esc(arr(gl.pendencias).join(" ")) + "</span>") + "</p>";
        arr(mv.avisos).forEach(function (a) { pend.push("Aviso: " + a); });
      }
      arr(mv && mv.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
      if (mv && !mv.ok) arr(mv.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    } else h += "<h2>3. Empuxo e muro de contenção</h2><p class='nota'>Sem muro definido nesta seção.</p>";
    /* 4 sugestões */
    var sg = d.sug; if (!sg && Sg && an.ok && an.status === "abaixo") { try { sg = Sg.sugerir(o); } catch (e) { sg = null; } }
    if (sg && sg.ok && arr(sg.opcoes).length) {
      h += "<h2>4. Soluções para FS abaixo do mínimo</h2><div class='nota'>Cada opção foi recalculada pelo mesmo motor. Larguras de banqueta, inclinações, razões B/H e degraus são TENTATIVAS de pré-dimensionamento (editáveis), não valores de norma. Custo só com preço unitário informado; código SINAPI nunca é escolhido aqui.</div>";
      h += tab(["Opção", "Parâmetro", "FS resultante", "Atende", "Volume (m³/m)", "Custo"], sg.opcoes.map(function (x) { return { fora: !x.atende, c: [esc(x.titulo), x.atende ? esc(x.parametros && (x.parametros.inclinacao || (x.parametros.largura != null ? "banqueta " + f(x.parametros.largura, 1) + " m" : x.parametros.rotulo)) || "") : "—", x.FS != null ? f(x.FS, 3) : "—", x.atende ? "sim" : "<span class='ph'>não</span>", f(x.volume, 2), x.custo && x.custo.total != null ? "R$ " + f(x.custo.total, 2) : "<span class='ph'>[pendente]</span>"] }; }), [2, 4, 5]);
      h += "<p>Ordenação: " + (sg.ordem === "custo" ? "pelo custo" : "pelo volume movimentado (faltam preços unitários)") + (sg.sugerida ? (sg.ordem === "custo" ? " — mais econômica entre as que atendem: <b>" : " — de menor volume movimentado entre as que atendem (NÃO é comparação de custo): <b>") + esc(sg.sugerida) + "</b>." : ".") + "</p>";
      arr(sg.avisos).concat([].concat.apply([], sg.opcoes.map(function (x) { return arr(x.avisos); }))).forEach(function (a) { if (pend.indexOf("Aviso: " + a) < 0) pend.push("Aviso: " + a); });
    }
    /* 5 quantitativos */
    h += "<h2>5. Quantitativos</h2>";
    var L = C.linhas(el); h += L.length ? tab(["Item", "Un.", "Quantidade", "Código SINAPI"], L.map(function (l) { return [esc(l.item), l.unidade, f(l.quantidade, 2), "<span class='ph'>[pendente]</span>"]; }), [2]) : "<p class='nota'>Sem quantitativos (nem perfil de projeto nem muro).</p>";
    h += "<div class='nota'>Códigos SINAPI: <b>todos pendentes</b> — nenhum é escolhido pelo programa; vinculam-se no orçamento. Corte/aterro = área entre o perfil existente e o de projeto × comprimento.</div>";
    /* 6 paridade */
    h += "<h2>6. Verificação dos motores contra exemplos publicados</h2><table><thead><tr><th>Cálculo</th><th>Exemplo publicado</th><th>Situação</th></tr></thead><tbody>" +
      "<tr><td>Fellenius / Bishop simplificado</td><td>" + fonte(F, "acads") + "<br>" + fonte(F, "yamagami") + "</td><td>conferido no teste automatizado (tools/test-infcontestab.js), com a tolerância declarada nele</td></tr>" +
      "<tr><td>Empuxo de Rankine</td><td>" + fonte(F, "gersc") + "</td><td>conferido no teste (tools/test-infcontempuxo.js)</td></tr>" +
      "<tr><td>Empuxo de Coulomb</td><td colspan='1'>sem exemplo numérico publicado lido</td><td>conferido contra o método da cunha de tentativas (independente) e contra Rankine quando δ=0 (" + fonte(F, "gersc") + ")</td></tr>" +
      "<tr><td>Muro de gravidade (tombamento, deslizamento, tensões)</td><td><span class='ph'>exemplo resolvido publicado NÃO achado</span> (" + fonte(F, "gerscLivro") + ": amostra sem os números dos exemplos)</td><td><span class='ph'>paridade NÃO feita</span>: verificado por conta à mão rotulada como verificação, não como paridade</td></tr></tbody></table>";
    /* 7 pendências */
    if (conf.length) h += "<h2>7. Conferências de consistência</h2>" + tab(["Conferência", "Resultado"], conf.map(function (x) { return { fora: !x.ok, c: [esc(x.nome), x.ok ? "ok" : "<span class='ph'>não fecha</span>"] }; }));
    h += "<h2>8. Pendências e avisos</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>");
    h += "<h2>9. O que este memorial NÃO abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += "<h2>Fontes</h2><ul>" + ["fellenius", "bishop", "gersc", "gerscLivro", "acads", "yamagami", "nbr11682", "nbr16920", "nbr6122"].map(function (k) { return "<li>" + fonte(F, k) + (F[k] && F[k].obs ? " — " + esc(F[k].obs) : "") + "</li>"; }).join("") + "</ul></body></html>";
    return { ok: true, html: h, titulo: "Memorial da contenção — " + el.nome, pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), conferencias: conf };
  }
  var InfContMemorial = { VERSAO: 1, gerar: gerar, NAO_ABRANGIDOS: NAO_ABRANGIDOS };
  global.InfContMemorial = InfContMemorial;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContMemorial;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
