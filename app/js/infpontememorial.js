/* =====================================================================
 * infpontememorial.js — MEMORIAL DA PONTE / PONTILHÃO (INF-14 parte 1, NativBIM Infra). Motor PURO, ES5, Node-testável; mesmo formato do memorial da contenção (js/infcontmemorial.js).
 * Método declarado (Engesser-Courbon, trem-tipo da longarina, viga biapoiada, linhas de influência, combinações da NBR 8681:2025), premissas COM FONTE E STATUS (conferida / secundária / não conferida),
 * gráficos SVG (linha de influência transversal, longitudinal de M e V com a posição crítica do trem-tipo, envoltória), quadro de vãos e apoios, quantitativos, pendências e o que NÃO está abrangido.
 * ⚠ A NBR 7188 e a NBR 7187 NÃO estão na biblioteca: todo resultado sai "NÃO VERIFICADO CONTRA A NORMA". Dado que falta aparece como [pendente] em vermelho: nunca um número de memória.
 *   InfPonteMemorial.gerar(dados, opcoes) -> { ok, html, titulo, pendencias, naoAbrangidos, graficos }
 *   dados: { ponte: elemento de InfPonte.resolver (com .op e ._g) } · opcoes: obra{nome,endereco,cidade,proprietario} · documento{numero,revisao,data,situacao} · responsavel{nome,titulo,conselho,crea,empresa}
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
      ".ph{color:#b91c1c;font-weight:600}.cx{border:1px solid #e5b4b4;background:#fdf2f2;padding:6px 10px;margin:8px 0}.cx.ok{border-color:#d6c7ad;background:#fbf7f0}ul{margin:4px 0 8px 18px;padding:0}li{margin:2px 0}tr.fora td{background:#fdf2f2}svg.gr{background:#fff;border:1px solid #d6c7ad;margin:4px 0 10px;max-width:100%}.st-conferida{color:#166534}.st-secundaria{color:#92400e}.st-nao-conferida{color:#b91c1c;font-weight:600}";
  }
  function tab(cab, linhas, nums) {
    var h = "<table><thead><tr>"; cab.forEach(function (c, i) { h += "<th" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + esc(c) + "</th>"; }); h += "</tr></thead><tbody>";
    linhas.forEach(function (l) { h += "<tr" + (l.fora ? ' class="fora"' : "") + ">"; (l.c ? l.c : l).forEach(function (c, i) { h += "<td" + (nums && nums.indexOf(i) >= 0 ? ' class="n"' : "") + ">" + c + "</td>"; }); h += "</tr>"; });
    return h + "</tbody></table>";
  }
  var ROTULO_ST = { conferida: "conferida (biblioteca)", secundaria: "fonte secundária (a norma não está na biblioteca)", "nao-conferida": "NÃO CONFERIDA (premissa editável)" };
  function st(x) { return "<span class='st-" + esc(x.status) + "'>" + esc(ROTULO_ST[x.status] || x.status) + "</span>"; }
  function linhaFonte(rot, x, un) { return [esc(rot), typeof x.valor === "number" ? f(x.valor, 3).replace(/,?0+$/, "") + (un ? " " + un : "") : esc(x.valor), esc(x.fonte), esc(x.pagina), st(x)]; }

  /* ---------- gráficos SVG ---------- */
  /* série: { pts:[[x,y],…], cor, tracejado } ; opcoes: { w, h, xr:[x0,x1], rotX, rotY, invertY, marcas:[{x,txt}], faixas:[{x0,x1,cor}], titulo } */
  function grafico(series, op) {
    op = op || {}; var W = op.w || 640, H = op.h || 200, ml = 52, mr = 12, mt = 20, mb = 30, xs = [], ys = [];
    series.forEach(function (s) { s.pts.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
    var x0 = op.xr ? op.xr[0] : Math.min.apply(null, xs), x1 = op.xr ? op.xr[1] : Math.max.apply(null, xs), y0 = Math.min(0, Math.min.apply(null, ys)), y1 = Math.max(0, Math.max.apply(null, ys));
    if (y1 - y0 < 1e-9) { y1 = y0 + 1; } var pad = (y1 - y0) * 0.08; y1 += pad; if (y0 < 0) y0 -= pad;
    var inv = !!op.invertY;
    function X(v) { return ml + (v - x0) / ((x1 - x0) || 1) * (W - ml - mr); }
    function Y(v) { var t = (v - y0) / ((y1 - y0) || 1); return inv ? mt + t * (H - mt - mb) : H - mb - t * (H - mt - mb); }
    var s = '<svg class="gr" xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" font-family="Segoe UI,Arial" font-size="10">';
    if (op.titulo) s += '<text x="' + ml + '" y="12" font-weight="600" fill="#1f2937">' + esc(op.titulo) + "</text>";
    arr(op.faixas).forEach(function (fx) { s += '<rect x="' + X(fx.x0).toFixed(1) + '" y="' + mt + '" width="' + Math.max(1, X(fx.x1) - X(fx.x0)).toFixed(1) + '" height="' + (H - mt - mb) + '" fill="' + (fx.cor || "#f4ecdd") + '" opacity="0.7"/>'; });
    s += '<line x1="' + ml + '" y1="' + Y(0).toFixed(1) + '" x2="' + (W - mr) + '" y2="' + Y(0).toFixed(1) + '" stroke="#475569" stroke-width="1"/>';
    s += '<line x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb) + '" stroke="#94a3b8"/>';
    [y0, 0, y1 - pad].forEach(function (v, i) { if (i === 0 && !(y0 < 0)) return; s += '<text x="' + (ml - 4) + '" y="' + (Y(v) + 3).toFixed(1) + '" text-anchor="end" fill="#475569">' + (Math.round(v * 100) / 100).toString().replace(".", ",") + "</text>"; });
    s += '<text x="' + ml + '" y="' + (H - 14) + '" fill="#475569">' + (Math.round(x0 * 100) / 100).toString().replace(".", ",") + '</text><text x="' + (W - mr) + '" y="' + (H - 14) + '" text-anchor="end" fill="#475569">' + (Math.round(x1 * 100) / 100).toString().replace(".", ",") + "</text>";
    if (op.rotX) s += '<text x="' + ((ml + W - mr) / 2) + '" y="' + (H - 3) + '" text-anchor="middle" fill="#475569">' + esc(op.rotX) + "</text>";
    if (op.rotY) s += '<text x="10" y="' + ((mt + H - mb) / 2) + '" transform="rotate(-90 10 ' + ((mt + H - mb) / 2) + ')" text-anchor="middle" fill="#475569">' + esc(op.rotY) + "</text>";
    series.forEach(function (sr) { s += '<polyline fill="none" stroke="' + (sr.cor || "#8a5f1f") + '" stroke-width="1.6"' + (sr.tracejado ? ' stroke-dasharray="4 3"' : "") + ' points="' + sr.pts.map(function (p) { return X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ") + '"/>'; });
    arr(op.marcas).forEach(function (m) { s += '<line x1="' + X(m.x).toFixed(1) + '" y1="' + (mt + 2) + '" x2="' + X(m.x).toFixed(1) + '" y2="' + (H - mb) + '" stroke="' + (m.cor || "#b91c1c") + '" stroke-width="1.2" stroke-dasharray="2 2"/>'; if (m.txt) s += '<text x="' + (X(m.x) + 3).toFixed(1) + '" y="' + (mt + 10) + '" fill="' + (m.cor || "#b91c1c") + '">' + esc(m.txt) + "</text>"; });
    return s + "</svg>";
  }

  var NAO_ABRANGIDOS = null;
  /* PARTE 2: verificação (14C), armadura (14A), obra/4D (14O) — tudo do motor; nada inventado */
  function parte2(el, f, Dd) {
    var A = el.armadura, V = A && A.verificacao, h = "", F4 = dep("InfPonte4D", "./infponte4d.js");
    if (!A || !V) return "<h2>11. Parte 2 (verificação, armadura, obra)</h2><p class='ph'>[pendente] verificação e armadura não calculadas para esta ponte.</p>";
    h += "<h2>11. Parte 2 — verificação, armadura e obra</h2><div class='cx'><b>" + esc(V.rotulo || "Verificação pela NBR 6118; ações da NBR 7187/7188 NÃO verificadas contra a norma.") + "</b> Veredito: " + (V.ok ? "verificações passam" : "<span class='ph'>há verificação reprovada</span>") + (A.ok ? "" : "; <span class='ph'>armadura com pendência (ver abaixo)</span>") + ".</div>";
    h += "<h3>11.1 Verificação da longarina (seção T com mesa colaborante)</h3>" + tab(["Vão", "bf (cm)", "Md (kN·m)", "As ef. (cm²)", "MRd (kN·m)", "Cisalhamento", "wk (mm) / limite", "Flecha (cm) / limite", "Fadiga Δσ flexão (MPa) / limite", "Fadiga Δσ estribo (MPa) / limite"],
      arr(V.vaos).map(function (v) { var fx = v.flexao || {}, sc = v.secao || {}, w = (v.els || {}).wk || {}, fl = (v.els || {}).flecha || {}, fd = v.fadiga || {}, ff = fd.flexao || {}, fe = fd.estribo || {};
        return [String(v.n), f(sc.bf, 1), f(fx.Md, 1), f(fx.AsEf, 2), f(fx.Mrd, 1), "modelo " + esc((v.cisalhamento || {}).modelo) + ((v.cisalhamento || {}).ok ? " — ok" : " — <span class='ph'>reprova</span>"), f(w.wk, 3) + " / " + f(w.limite, 2), f(fl.at, 2) + " / " + f(fl.limite, 2), f(ff.dSigma, 1) + " / " + f(ff.limite, 0), f(fe.dSigma, 1) + " / " + f(fe.limite, 0)]; }), [1, 2, 3, 4, 6, 7, 8, 9]);
    h += "<div class='nota'>Largura colaborante NBR 6118 14.6.2.2; flecha com EI de Branson pela seção real e fluência; fadiga com Δσ pelo estádio II (α<sub>e</sub> = 10, γ<sub>f</sub> = 1,0). Edição lida: NBR 6118:2014 (substituída) onde a 2023 está ilegível — <span class='ph'>conferir no exemplar vigente</span>.</div>";
    if (V.laje) {
      var Lj = V.laje, fx = function (q) { return q && q.Md != null ? [esc(q.nome), f(q.Md, 2), f(q.AsEf, 2), f(q.phi, 1) + " c/" + f(q.s, 1), f(q.Mrd, 2), q.ok ? "ok" : "<span class='ph'>reprova</span>"] : null; };
      h += "<h3>11.2 Laje do tabuleiro (faixa simplificada)</h3><div class='nota'>" + (Lj.ok ? "Verificação simplificada passa" : "<span class='ph'>Verificação simplificada reprova</span>") + ". <span class='ph'>Rüsch/NBR 7187 NÃO estão na biblioteca</span>: momento da roda por largura efetiva editável, premissas marcadas NÃO CONFERIDA. Resultado aproximado.</div>";
      var fxs = [Lj.principal, Lj.vao, Lj.apoio, Lj.balanco].map(fx).filter(function (x) { return x; });
      if (fxs.length) h += tab(["Faixa de 1 m", "Md (kN·m/m)", "As ef. (cm²/m)", "Barras", "MRd (kN·m/m)", "Situação"], fxs, [1, 2, 4]);
      if (Lj.apoio) h += "<div class='nota'><b>Momento negativo sobre a longarina:</b> <span class='ph'>premissa NÃO CONFERIDA</span> — é tomado <b>igual ao positivo do vão</b> (mesmo M<sub>d</sub>, M<sub>freq</sub> e M<sub>qp</sub> da faixa: 0,8 × biapoiado para a roda e g·ℓef²/10 para o permanente), sem engastamento elástico na alma da longarina e sem tabela de Rüsch. A armadura negativa sai da mesma verificação da positiva (As, MRd, fissura e fadiga). Quem tiver a NBR 7187 ou o método de Rüsch deve substituir esse valor.</div>";
    }
    h += "<h3>11.3 Fontes e página (verificação)</h3>" + tab(["Item", "Fonte e página"], arr(V.fontes).map(function (x) { return [esc(x.item), esc(x.fonte)]; }));
    h += "<h3>Premissas NÃO conferidas</h3><ul>" + arr(V.naoConferido).map(function (x) { return "<li class='ph'>" + esc(x.chave) + ": " + esc(x.item && x.item.valor) + " — " + esc(x.item && (x.item.nota || x.item.fonte)) + " [" + esc(x.item && x.item.status) + "]</li>"; }).join("") + "</ul>";
    h += "<h3>11.4 Tabela de aço (líquido, por posição)</h3>" + tab(["Pos.", "Elemento", "Descrição", "Aço", "Ø (mm)", "Qtd", "Compr. unit. (cm)", "Total (m)", "Massa (kg)"], arr(A.tabela && A.tabela.linhas).map(function (l) { return [esc(l.id), esc(l.elemento), esc(l.nome), esc(l.aco), f(l.phi, 1), f(l.qtd, 0), f(l.comprimentoCm, 0), f(l.totalM, 1), f(l.kg, 1)]; }), [4, 5, 6, 7, 8]);
    h += "<div class='nota'>Aço líquido: " + f(A.totalKg, 0) + " kg (longarinas " + f(A.porGrupo && A.porGrupo.longarina, 0) + " · laje " + f(A.porGrupo && A.porGrupo.laje, 0) + " · mesoestrutura " + f(A.porGrupo && A.porGrupo.meso, 0) + "); com perda de corte " + f(A.totalKgComPerda, 0) + " kg. Barra comercial de 12 m é <span class='ph'>premissa NÃO conferida</span>. Encontros, cortinas, travessas, pilares e transversinas: <b>só armadura mínima</b>, não dimensionados. Código SINAPI/SICRO: <b>pendente</b>.</div>";
    var cr = F4 ? F4.cronograma(el) : null;
    h += "<h3>11.5 Obra e canteiro (4D)</h3>" + (cr ? "<div class='nota'>" + (cr.modo === "datas" ? "Duração total de " + f(cr.total, 0) + " dias úteis, só da produtividade informada." : "<span class='ph'>Produtividade NÃO informada: a animação segue por etapas, sem prazo e sem data.</span>") + " " + arr(cr.atividades).length + " atividades. Guindaste, acesso e pré-moldagem do canteiro são <b>premissas ilustrativas</b>, não projeto de canteiro." + arr(cr.pendencias).map(function (x) { return " <span class='ph'>" + esc(x) + "</span>"; }).join("") + "</div>" : "<p class='ph'>[pendente]</p>");
    h += "<h3>11.6 Paridade da parte 2</h3><div class='nota'>Flexão da seção T e cisalhamento conferidos contra exemplos resolvidos de Bastos (UNESP): FLEX 9.2.4 ex. 2 (pp. 58-59) e CORT 5.15 ex. 1 (pp. 42-43), pelo mesmo motor — <b>não são exemplos de ponte</b>. Fadiga, wk, flecha e laje: <span class='ph'>sem exemplo publicado achado</span>; conferidos por conta à mão independente (tools/test-infponte2ver.js). Paridade com exemplo resolvido de ponte em seção T: <span class='ph'>NÃO feita</span>.</div>";
    h += "<h3>11.7 O que a parte 2 NÃO abrange</h3><ul>" + arr(Dd.NAO_COBERTO_2).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    return h;
  }
  function gerar(d, op) {
    op = op || {}; d = d || {};
    var Dd = dep("InfPonteDados", "./infpontedados.js"), C = dep("InfPonteCarga", "./infpontecarga.js"), el = d.ponte, ob = op.obra || {}, doc = op.documento || {}, rt = op.responsavel || {};
    if (!el || !el.op || !el._g) return { ok: false, motivo: "Sem ponte resolvida para documentar." };
    var o = el.op, g = el._g, G = g.G, P = g.P, prm = P.premissas, pend = [], cg = el.carga, h, q = el.quantitativos || {}, graficos = [];
    NAO_ABRANGIDOS = Dd.NAO_COBERTO.slice();
    arr(el.pendencias).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); });
    arr(el.avisos).forEach(function (x) { if (pend.indexOf("Aviso: " + x) < 0) pend.push("Aviso: " + x); });
    arr(el.premissasAuto).forEach(function (x) { pend.push("Premissa automática (editável): " + x); });
    pend.push(el.armadura ? "Quantitativos: códigos SINAPI/SICRO PENDENTES (nenhum é escolhido pelo programa); o aço sai líquido da tabela de aço (seção 11), sem código." : "Quantitativos: códigos SINAPI/SICRO PENDENTES (nenhum é escolhido pelo programa); aço das armaduras PENDENTE (parte 2).");
    if (el.armadura) { arr(el.armadura.pendencias).concat(arr(el.armadura.avisos)).forEach(function (x) { if (pend.indexOf(x) < 0) pend.push(x); }); }
    var tipoNome = { vigas: "vigas (longarinas de concreto) com laje e transversinas", laje: "laje maciça (pontilhão)", mista: "mista aço-concreto (somente geometria e peso: sem verificação do aço)" }[o.tipo];
    h = "<!DOCTYPE html><html lang='pt-BR'><head><meta charset='utf-8'><title>Memorial da ponte</title><style>" + css() + "</style></head><body>";
    h += "<h1>Memorial de cálculo — ponte / pontilhão (OAE) — parte 1</h1><div class='nota'>Documento " + ph(doc.numero, "nº do documento") + " · revisão " + ph(doc.revisao, "revisão") + " · " + ph(doc.data, "data") + " · " + ph(doc.situacao, "situação") + "</div>";
    h += "<div class='cx'><b>" + esc(C.AVISO_NORMA) + "</b></div>";
    h += tab(["Obra", "Local", "Proprietário"], [[ph(ob.nome, "nome da obra"), ph((ob.endereco || "") + (ob.cidade ? " — " + ob.cidade : ""), "endereço"), ph(ob.proprietario, "proprietário")]]);
    h += tab(["Responsável técnico", "Título", "Conselho / registro", "Empresa"], [[ph(rt.nome, "responsável"), ph(rt.titulo, "título"), ph((rt.conselho || "") + " " + (rt.crea || ""), "registro"), ph(rt.empresa, "empresa")]]);
    /* 1 */
    h += "<h2>1. Obra e geometria</h2>";
    h += tab(["Item", "Valor"], [["Ponte", esc(el.nome) + (o.eixoId ? " — eixo " + esc(o.eixoId) : "")], ["Tipo", esc(tipoNome)], ["Trecho", esc(g.apoios[0].estaca) + " a " + esc(g.apoios[g.apoios.length - 1].estaca) + " — " + f(el.resumo.comprimento, 2) + " m em " + el.resumo.nVaos + " vão(s) (eixo a eixo): " + o.vaos.map(function (v) { return f(v, 2); }).join(" + ") + " m"],
      ["Largura total / pista", f(G.B, 2) + " m / " + f(G.Bp, 2) + " m (" + f(P.secao.nFaixas, 0) + " faixa(s)), declividade transversal " + f(P.secao.decl, 1) + " %"], ["Longarinas", o.tipo === "laje" ? "—" : G.n + " × espaçamento " + f(G.esp, 2) + " m, balanço " + f(G.balanco, 2) + " m, altura " + f(P.viga.h, 2) + " m"], ["Laje", f(G.hL, 2) + " m"],
      ["Aparelhos de apoio (neoprene)", f(P.apoio.a * 100, 0) + " × " + f(P.apoio.b * 100, 0) + " cm, espessura " + f(P.apoio.t * 1000, 0) + " mm, a " + f(P.apoio.afast, 2) + " m do eixo do apoio"], ["Junta", f(P.junta.abertura * 100, 1) + " cm"],
      ["Barreira / passeios", (P.secao.barreira === "newjersey" ? "New Jersey" : (P.secao.barreira === "guardacorpo" ? "guarda-rodas" : "nenhuma")) + " · passeios " + f(P.secao.passeioEsq, 2) + " / " + f(P.secao.passeioDir, 2) + " m"]]);
    h += "<div class='nota'>As dimensões são <b>pré-dimensionamento ilustrativo do projetista</b> (não de norma): o programa não verifica as seções. Vão teórico de cálculo Lt = vão − 2·afastamento do aparelho.</div>";
    /* quadro de vãos e apoios */
    h += "<h3>Quadro de vãos</h3>" + tab(["Vão", "De → até", "Vão eixo-eixo (m)", "Vão teórico Lt (m)", "Compr. da viga (m)", "Cota inferior mín. (m)"], el.vaos.map(function (v) { return [String(v.n), esc(v.estaca0) + " → " + esc(v.estaca1), f(v.L, 2), f(v.Lt, 2), f(v.Lv, 2), f(v.yFundoMin, 2)]; }), [2, 3, 4, 5]);
    h += "<h3>Quadro de apoios</h3>" + tab(["Apoio", "Tipo", "Estaca", "Cota do greide (m)", "Topo da travessa (m)", "Cota da base (m)", "Terreno (m)", "Aparelhos"], el.apoios.map(function (a) { return [String(a.k), a.tipo === "encontro" ? "encontro" : "pilar", esc(a.estaca), f(a.yGreide, 3), f(a.capTopo, 3), a.base == null ? "<span class='ph'>[pendente]</span>" : f(a.base, 2), a.terreno == null ? "—" : f(a.terreno, 2), String(a.aparelhos)]; }), [3, 4, 5, 6, 7]);
    /* gabarito */
    var gb = el.gabarito;
    h += "<h2>2. Gabarito sob a ponte</h2>";
    if (gb.tipo === "nenhum") h += "<p class='nota'>Gabarito sob a ponte não verificado (sem nível d'água de projeto nem greide da via inferior informados).</p>";
    else {
      h += "<p>Referência: <b>" + (gb.tipo === "agua" ? "nível d'água de projeto (cheia)" : "greide da via inferior") + "</b> = " + f(gb.cota, 2) + " m; folga mínima exigida " + (gb.folgaMin != null ? f(gb.folgaMin, 2) + " m — premissa do projetista, fonte: " + ph(gb.fonte, "fonte da folga") : "<span class='ph'>[pendente]</span>") + ".</p>";
      if (gb.vaos.length) h += tab(["Vão", "Face inferior mais baixa (m)", "Folga (m)"], gb.vaos.map(function (v) { return { fora: gb.folgaMin != null && v.folga < gb.folgaMin, c: [String(v.n), f(v.yFundo, 2), f(v.folga, 2)] }; }), [1, 2]);
      h += "<div class='cx " + (gb.status === "atende" ? "ok" : "") + "'>Resultado: <b>" + esc(gb.status) + "</b>. O valor da folga mínima não vem de norma da biblioteca: é do projetista.</div>";
    }
    /* 3 premissas */
    h += "<h2>3. Premissas, dados e fontes</h2><div class='nota'>Cada valor traz a fonte, a página e o <b>status</b>. Valor sem fonte conferida é <b>premissa editável</b>; o resultado correspondente sai “não verificado contra a norma”.</div>";
    var L = [];
    L.push(linhaFonte("Veículo-tipo (TB-450), carga total", Dd.VEICULO.total, "kN")); L.push(linhaFonte("Carga por roda (P)", Dd.VEICULO.cargaRoda, "kN")); L.push(linhaFonte("Eixos", Dd.VEICULO.eixos, "")); L.push(linhaFonte("Distância entre eixos", Dd.VEICULO.entreEixos, "m")); L.push(linhaFonte("Distância entre rodas", Dd.VEICULO.entreRodas, "m"));
    L.push(linhaFonte("Faixa do veículo (largura)", Dd.VEICULO.faixaLarg, "m")); L.push(linhaFonte("Faixa do veículo (comprimento)", Dd.VEICULO.faixaComp, "m"));
    L.push(linhaFonte("Multidão na pista (p)", Dd.MULTIDAO.pista, "kN/m²")); L.push(linhaFonte("Multidão nos passeios", Dd.MULTIDAO.passeio, "kN/m²"));
    L.push(linhaFonte("CIV (vão < 10 m)", Dd.COEF.civConstante, "")); L.push(linhaFonte("CIV (vão ≥ 10 m)", Dd.COEF.civFormula, "")); L.push(linhaFonte("CNF", Dd.COEF.cnfFormula, "")); L.push(linhaFonte("CIA (concreto/misto)", Dd.COEF.ciaConcreto, "")); L.push(linhaFonte("CIA (aço)", Dd.COEF.ciaAco, "")); L.push(linhaFonte("Distância em que o CIA se aplica", Dd.COEF.ciaDist, "m"));
    L.push(linhaFonte("γ concreto armado", Dd.PESOS.concretoArmado, "kN/m³")); L.push(linhaFonte("γ pavimento", Dd.PESOS.pavimento, "kN/m³")); L.push(linhaFonte("Recapeamento", Dd.PESOS.recapeamento, "kN/m²"));
    L.push(linhaFonte("γg pré-moldado", Dd.COMB.gPreMoldado, "")); L.push(linhaFonte("γg moldado no local", Dd.COMB.gMoldadoLocal, "")); L.push(linhaFonte("γg elementos construtivos", Dd.COMB.gConstrutivos, "")); L.push(linhaFonte("γq", Dd.COMB.gammaQ, "")); L.push(linhaFonte("ψ1 (frequente)", Dd.COMB.psi1, "")); L.push(linhaFonte("ψ2 (quase permanente)", Dd.COMB.psi2, ""));
    h += tab(["Dado", "Valor", "Fonte", "Página", "Status"], L.map(function (r) { return r; }));
    h += "<div class='nota'>Valores em uso nesta ponte: γ concreto " + f(prm.gammaC, 1) + " kN/m³ · γ pavimento " + f(prm.gammaPav, 1) + " kN/m³ · recapeamento " + f(prm.recap, 1) + " kN/m² · " + (prm.precast ? "longarinas pré-moldadas" : "longarinas moldadas no local") + (prm.agrupar ? " · permanentes AGRUPADAS (γ = 1,35)" : " · permanentes por componente") + " · CIA " + (prm.cia !== false ? "aplicado" : "desligado") + " · nº de faixas no CNF = " + cg.nFaixas + ". Valores do veículo/multidão personalizados na op: " + (o.carga ? esc(JSON.stringify(o.carga)) : "nenhum") + ".</div>";
    h += "<div class='nota'><b>Multidão — qual regra:</b> o IPR-709 (DNIT), p. 386, descreve a regra de 1985-2013 (5 kN/m² à frente e atrás do veículo e 3 kN/m² no restante da pista). O programa adota a de <b>2013</b>: " + f(Dd.MULTIDAO.pista.valor, 1) + " kN/m² em toda a pista, menos a área do veículo (CARVALHO, p. 27). A NBR 7188 vigente não está na biblioteca, então a escolha é premissa editável.</div>";
    h += "<div class='nota'><b>Multidão do passeio:</b> " + (((o.carga || {}).majorarPasseio === false) ? "entra <b>SEM</b> majorar (opção escolhida): soma-se ao efeito do veículo e da multidão da pista, que levam CIV·CNF·CIA." : "entra no trem-tipo e é <b>majorada por CIV·CNF·CIA</b> junto com o veículo. É premissa <b>conservadora</b> (a multidão não sofre impacto); a opção &ldquo;Multidão do passeio majorada = não&rdquo; a soma sem majorar.") + "</div>";
    /* 4 método */
    h += "<h2>4. Método</h2><ul>" +
      "<li><b>Distribuição transversal — Engesser-Courbon</b> (transversinas de rigidez infinita, sem torção, longarinas de mesma inércia): <span class='eq'>η<sub>i</sub>(x₀) = 1/n + (x₀ − x<sub>c</sub>)(x<sub>i</sub> − x<sub>c</sub>) / Σ(x<sub>j</sub> − x<sub>c</sub>)²</span>. Conferido contra o exemplo publicado de FROTA (UnB, 2014), pp. 29-30 e 44 (tools/test-infponteparidade.js).</li>" +
      "<li><b>Trem-tipo da longarina:</b> três cargas Q<sub>i</sub> = P·(η(roda esq.) + η(roda dir.)) nos eixos, multidão q₁ sob a faixa de 6 m do veículo (sem a faixa de 3 m do veículo) e q₂ fora dela, só onde η &gt; 0. A posição transversal do veículo é a que maximiza <span class='eq'>J = ΣQ − p·∫η⁺</span>.</li>" +
      "<li><b>Longitudinal:</b> viga biapoiada de vão teórico Lt. <span class='eq'>M(x) = Σ Q·LI<sub>M</sub> + q·área(LI<sub>M</sub>)</span> (idem V); a envoltória varre o trem-tipo exatamente (pontos de quebra e vértice do trecho quadrático), sem malha de posições.</li>" +
      "<li><b>Coeficientes:</b> Q<sub>k</sub> = Q·CIV·CNF·CIA (o CIA só a menos de " + f(Dd.COEF.ciaDist.valor, 1) + " m da extremidade).</li>" +
      "<li><b>Combinações (NBR 8681:2025, pp. 14-15 e 17):</b> ELU normal <span class='eq'>S<sub>d</sub> = Σγ<sub>g</sub>·G + γ<sub>q</sub>·Q<sub>k</sub></span>; ELS frequente <span class='eq'>G + ψ₁·Q<sub>k</sub></span>; quase permanente <span class='eq'>G + ψ₂·Q<sub>k</sub></span>. Permanente favorável ao cortante: γ = 1,0.</li></ul>";
    /* 5 ações */
    h += "<h2>5. Ações e esforços por longarina</h2>";
    h += "<div class='nota'><b>Critério do peso próprio por longarina:</b> a longarina leva o seu próprio peso (área da seção × γ); a <b>laje</b> por faixa tributária (metade do espaçamento de cada lado; a longarina externa leva o balanço inteiro); as <b>transversinas</b> (volume do vão, já descontada a parte que é mesa das longarinas) repartidas igualmente; o <b>pavimento + recapeamento</b>, as <b>barreiras</b> e os <b>passeios</b> são distribuídos por <b>Courbon</b> (η da linha de influência no ponto de aplicação; o permanente não é posicionável, então η negativo conta). A soma dos g das longarinas fecha com o peso total do tabuleiro.</div>";
    h += "<h3>Peso próprio e permanentes (kN/m por longarina, vão 1)</h3>" + tab(["Componente", "g (kN/m)", "γg (ELU)"], cg.pesoProprio.map(function (c) { return [esc(c.nome), c.g.map(function (v) { return f(v, 2); }).join(" / "), f(c.gamma, 2)]; }), [1, 2]);
    h += "<h3>Trem-tipo de cada longarina (posição transversal crítica)</h3>" + tab(["Longarina", "Posição do veículo (m)", "η rodas (esq. / dir.)", "Q = P·Ση (kN/eixo)", "q₁ (kN/m)", "q₂ (kN/m)"], cg.tremTipo.map(function (t) { return [String(t.i + 1), f(t.xv, 2), f(t.etaRodas[0], 3) + " / " + f(t.etaRodas[1], 3), f(t.Q, 1), f(t.q1, 2), f(t.q2, 2)]; }), [1, 3, 4, 5]);
    h += "<div class='nota'>η em coordenada transversal medida do eixo da ponte (positivo à direita). CNF = " + f(cg.cnf.valor, 2) + " (" + esc(cg.cnf.formula) + ").</div>";
    h += "<h3>Esforços máximos (máximo de cada grandeza entre TODAS as longarinas de cada vão)</h3>" + tab(["Vão", "Lt (m)", "CIV", "Long.", "Mg (kN·m)", "Mqk (kN·m)", "M<sub>Sd</sub> ELU (kN·m)", "V<sub>Sd</sub> ELU (kN)", "M freq. (kN·m)", "M q.perm. (kN·m)", "R<sub>g</sub> (kN)", "R<sub>qk</sub> (kN)"],
      cg.vaos.map(function (v) { return [String(v.n), f(v.Lt, 2), f(v.civ, 3), String(v.longarinaCritica), f(v.MgMax, 1), f(v.MqkMax, 1), f(v.MsdMax, 1), f(v.VsdMax, 1), f(v.MfreqMax, 1), f(v.MqpMax, 1), f(v.Rg, 1), f(v.Rqk, 1)]; }), [1, 2, 4, 5, 6, 7, 8, 9, 10, 11]);
    h += "<div class='nota'>A coluna &ldquo;Long.&rdquo; é a longarina de maior M<sub>Sd</sub>. As demais grandezas são o <b>máximo entre todas as longarinas</b> e podem vir de outra: " + cg.vaos.map(function (v) { var p = v.longarinaPor || {}; return "vão " + v.n + ": M<sub>Sd</sub> L" + p.MsdMax + ", V<sub>Sd</sub> L" + p.VsdMax + ", R<sub>g</sub> L" + p.Rg + ", R<sub>qk</sub> L" + p.Rqk + ", R<sub>g</sub>+R<sub>qk</sub> L" + p.Rtotal; }).join("; ") + ". R<sub>g</sub> inclui as pontas da viga além do aparelho (" + cg.vaos.map(function (v) { return f(v.pontaViga, 3) + " m"; }).join(" / ") + " de cada lado).</div>";
    h += "<div class='cx'>Estes são ESFORÇOS SOLICITANTES. A verificação das seções (flexão, cisalhamento, fissuração, deformação) pelas NBR 6118/7187 e a armadura <b>não são feitas nesta parte</b> (parte 2).</div>";
    /* gráficos do vão crítico */
    var iv = 0, ms = -1; cg.vaos.forEach(function (v, i) { if (v.MsdMax > ms) { ms = v.MsdMax; iv = i; } });
    var ci = g.cargaInterna[iv], vv = ci.vao, Lt = Math.max(0.5, vv.Lt), il = ci.melhor, env = ci.envs[il];
    var tts = C.tremTipoTodas({ xs: G.xs, pista: G.pista, passeios: G.passeios }, o.carga || {}), tt = tts[il];
    h += "<h3>Gráficos — vão " + vv.n + " (o de maior M<sub>Sd</sub>), longarina " + (il + 1) + "</h3>";
    var gT = C.graficoTransversal({ xs: G.xs }, tt, G.xL, G.xR);
    var sT = grafico([{ pts: gT.pontos, cor: "#8a5f1f" }], { w: 640, h: 170, xr: [G.xL, G.xR], titulo: "Linha de influência transversal η da longarina " + (il + 1) + " (Engesser-Courbon) — traços vermelhos: rodas do veículo", rotX: "posição transversal (m)", rotY: "η", marcas: [{ x: gT.rodas[0], txt: "η = " + f(gT.etaRodas[0], 3).replace(/<[^>]+>/g, "") }, { x: gT.rodas[1], txt: "η = " + f(gT.etaRodas[1], 3).replace(/<[^>]+>/g, "") }].map(function (m, i) { m.cor = "#b91c1c"; return m; }).concat(G.xs.map(function (x, i) { return { x: x, cor: i === il ? "#166534" : "#94a3b8", txt: i === il ? "L" + (i + 1) : "" }; })) });
    h += sT; graficos.push("transversal");
    var xm = Lt / 2, lm = C.graficoLI(Lt, xm, tt, "M"), lv = C.graficoLI(Lt, Lt / 4, tt, "V");
    h += grafico([{ pts: lm.pontos, cor: "#8a5f1f" }], { w: 640, h: 170, xr: [0, Lt], titulo: "Linha de influência de M no meio do vão (Lt = " + f(Lt, 2).replace(/<[^>]+>/g, "") + " m) — eixos do veículo na posição crítica", rotX: "x (m)", rotY: "LI de M (m)", marcas: lm.eixos.map(function (x) { return { x: Math.min(Lt, Math.max(0, x)), cor: "#b91c1c" }; }), faixas: [{ x0: Math.max(0, lm.c - tt.faixaComp / 2), x1: Math.min(Lt, lm.c + tt.faixaComp / 2), cor: "#fde8d0" }] }); graficos.push("liM");
    h += grafico([{ pts: lv.pontos, cor: "#8a5f1f" }], { w: 640, h: 170, xr: [0, Lt], titulo: "Linha de influência de V em x = Lt/4 — eixos do veículo na posição crítica", rotX: "x (m)", rotY: "LI de V", marcas: lv.eixos.map(function (x) { return { x: Math.min(Lt, Math.max(0, x)), cor: "#b91c1c" }; }), faixas: [{ x0: Math.max(0, lv.c - tt.faixaComp / 2), x1: Math.min(Lt, lv.c + tt.faixaComp / 2), cor: "#fde8d0" }] }); graficos.push("liV");
    h += grafico([{ pts: env.x.map(function (x, i) { return [x, env.MsdELU[i]]; }), cor: "#8a5f1f" }, { pts: env.x.map(function (x, i) { return [x, env.Mg[i]]; }), cor: "#475569", tracejado: true }, { pts: env.x.map(function (x, i) { return [x, env.MqpELS[i]]; }), cor: "#2563eb", tracejado: true }], { w: 640, h: 190, xr: [0, Lt], titulo: "Envoltória de momento (kN·m): ELU (marrom), permanente Mg (cinza), ELS quase permanente (azul)", rotX: "x (m)", rotY: "M (kN·m)" }); graficos.push("envM");
    h += grafico([{ pts: env.x.map(function (x, i) { return [x, env.VsdELU[i]]; }), cor: "#8a5f1f" }, { pts: env.x.map(function (x, i) { return [x, env.VsdNeg[i]]; }), cor: "#b91c1c" }], { w: 640, h: 190, xr: [0, Lt], titulo: "Envoltória de cortante ELU (kN): máximo (marrom) e mínimo (vermelho)", rotX: "x (m)", rotY: "V (kN)" }); graficos.push("envV");
    /* aparelhos */
    h += "<h2>6. Aparelhos de apoio (neoprene)</h2>" + tab(["Vão", "R<sub>g</sub> (kN) por apoio", "R<sub>qk</sub> (kN)", "R total (kN)", "Área do aparelho (cm²)", "σ média (MPa)"], cg.vaos.map(function (v) { return [String(v.n), f(v.Rg, 1), f(v.Rqk, 1), f(v.Rtotal, 1), f(el.aparelho.area * 1e4, 0), f(v.sigmaKPa / 1000, 2)]; }), [1, 2, 3, 4, 5]);
    h += "<div class='nota'>Reação máxima entre as longarinas (R<sub>g</sub>, R<sub>qk</sub> e R<sub>g</sub>+R<sub>qk</sub> podem vir de longarinas diferentes; σ = maior R<sub>g</sub>+R<sub>qk</sub> ÷ área). Geometria e quadro apenas: a tensão média é informativa. <span class='ph'>[pendente]</span> verificação do aparelho (tensão limite, distorção, estabilidade, deslizamento) — fonte (NBR 9062 / NBR 7187 / fabricante) não está na biblioteca.</div>";
    /* quantitativos */
    h += "<h2>7. Quantitativos</h2>" + tab(["Item", "Un.", "Quantidade", "Código SINAPI/SICRO"], arr(q.pecas).map(function (p) { return [esc(p.item) + (p.nota ? " <span class='ph'>(" + esc(p.nota) + ")</span>" : ""), esc(p.unidade), p.quantidade == null ? "<span class='ph'>[pendente]</span>" : f(p.quantidade, 2), "<span class='ph'>[pendente]</span>"]; }), [2]);
    h += "<div class='nota'>Concreto total (soma dos itens em m³): " + f(q.total.concreto, 2) + " m³; fôrma: " + f(q.total.forma, 2) + " m². Volumes = área da seção × comprimento (não a soma dos sólidos 3D). Códigos SINAPI/SICRO: <b>todos pendentes</b>.</div>";
    /* paridade */
    h += "<h2>8. Verificação dos motores contra exemplos publicados</h2><table><thead><tr><th>Cálculo</th><th>Exemplo publicado</th><th>Situação</th></tr></thead><tbody>" +
      "<tr><td>Engesser-Courbon (η por longarina)</td><td>FROTA, L. E. C. (UnB, 2014), pp. 29-30 e 44 — coeficientes 0,70 / 0,40 / 0,10 / −0,20 e 56,045 / 35,345 / 14,65 / −6,05 %</td><td>conferido no teste automatizado (tools/test-infponteparidade.js)</td></tr>" +
      "<tr><td>Viga biapoiada com trem-tipo (M e V)</td><td>conta à mão (M = Q·ΣLI + q·área) — verificação, não paridade</td><td>conferido no teste (tools/test-infponte.js)</td></tr>" +
      "<tr><td>Envoltória com o TB-450 completo</td><td><span class='ph'>exemplo resolvido publicado com a NBR 7188 vigente NÃO achado</span></td><td><span class='ph'>paridade NÃO feita</span> para a envoltória com o veículo e multidão da norma</td></tr></tbody></table>";
    h += "<h2>9. Pendências e avisos</h2>" + (pend.length ? "<ul>" + pend.map(function (x) { return "<li class='ph'>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>Sem pendências registradas.</p>");
    h += "<h2>10. O que este memorial NÃO abrange</h2><ul>" + NAO_ABRANGIDOS.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    h += parte2(el, f, Dd);
    h += "<h2>Fontes</h2><ul><li>FROTA, L. E. C. — Estudo comparativo entre o método de Courbon e modelos computacionais para análise de tabuleiros de pontes, UnB, 2014, pp. 29-30 e 44.</li><li>IPR-709 (DNIT) Manual de Inspeção de Pontes Rodoviárias, Apêndice A, pp. 383-388.</li><li>IPR-698 (DNER/DNIT) Manual de Projeto de OAE, 1996, pp. 48-49.</li><li>CARVALHO (2022), UFMG, pp. 26-28.</li><li>NBR 8681:2025, Tabelas 1, 2, 4 e 6 (pp. 14-17) · NBR 6120:2019, Tabela 1.</li><li>NBR 7188 e NBR 7187: <span class='ph'>NÃO estão na biblioteca da RA</span>.</li></ul></body></html>";
    return { ok: true, html: h, titulo: "Memorial da ponte — " + el.nome, pendencias: pend, naoAbrangidos: NAO_ABRANGIDOS.slice(), graficos: graficos };
  }
  var InfPonteMemorial = { VERSAO: 1, gerar: gerar, grafico: grafico };
  global.InfPonteMemorial = InfPonteMemorial;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonteMemorial;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
