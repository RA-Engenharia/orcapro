/* =====================================================================
 * alvarrimomem.js — MEMORIAL DE CÁLCULO da parede de bloco que segura terra ou água (motor puro, ES5). 27/12/2026.
 *   AlvArrimoMem.gerar(R, opcoes) → { ok, html }     R = AlvArrimo.calcular(e); opcoes como em js/alvestruturalmem.js + { origemSolo, origemBase, avisos }
 * Não refaz conta: escreve os números do resultado dentro das fórmulas. Dado que falta sai [pendente], em vermelho.
 * Teste: node tools/test-alvarrimoui.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function gerar(R, o) {
    var M = dep("AlvEstruturalMem", "./alvestruturalmem.js"), X = dep("AlvArrimoDes", "./alvarrimodes.js"), T = M && M.T; o = o || {}; if (!R || !X || !T || !X.pronto(R)) return { ok: false, motivo: "Calcule a contenção antes de gerar o memorial." };
    var f = T.f, eq = T.eq, tab = T.tab, esc = T.esc, ph = T.ph, e = R.e, tq = !!e.tanque, h = [], ob = o.obra || {}, rt = o.responsavel || {}, dc = o.documento || {}, tit = tq ? "reservatório em bloco estrutural" : "contenção em bloco estrutural", cam = arr(e.camadas).length ? e.camadas : [e.solo], s = 0, b = R.base, g = b.g;
    function sec(t) { s++; h.push("<h2>" + s + ". " + t + "</h2>"); }
    h.push('<div class="bar"><button onclick="window.print()">Imprimir ou salvar em PDF</button></div><div class="cab"><div><h1>Memorial de cálculo: ' + tit + '</h1></div><div class="muda" style="text-align:right">' + ph(dc.numero, "nº do documento") + "<br>Revisão " + esc(dc.revisao || "00") + "<br>" + esc(dc.data || T.hoje()) + "</div></div>");
    h.push(tab(["Obra", "Local", "Proprietário", "Responsável técnico"], [[ph(ob.nome, "obra"), ph(ob.local, "endereço"), ph(ob.proprietario, "proprietário"), ph([rt.nome, rt.titulo, rt.registro].filter(Boolean).join(", "), "responsável e registro")]]));
    if (arr(R.erros).length) h.push('<div class="er"><b>O cálculo não fecha.</b> Resolver antes de usar este memorial:<ul>' + R.erros.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>");
    h.push('<div class="av"><b>Origem dos valores da alvenaria.</b> Os critérios são os da NBR 16868-1:2020, conferidos em cópia de consulta. O responsável técnico confere no exemplar dele antes de assinar.</div>');

    sec("Dados"); var ds = tq ? [["Medidas por dentro", f(e.A) + " × " + f(e.B) + " m"], ["Altura da parede", f(e.H) + " m"], ["Lâmina de água", f(e.agua) + " m"], ["Volume de água", f(e.A * e.B * e.agua, 1) + " m³"], ["Terra por fora", e.terra > 0 ? f(e.terra) + " m" : "não há"]] : [["Altura da parede", f(e.H) + " m"], ["Terra atrás da parede", f(e.terra) + " m"], ["Topo", e.topo === "travado" ? "travado pela laje" : "livre"], ["Lados", e.lados === "presos" ? "presos a cada " + f(e.L) + " m" : "livres"]];
    ds = ds.concat([["Nível d'água por fora, acima da base", e.naFora > 0 ? f(e.naFora) + " m" : "sem água, com dreno"], ["Sobrecarga no terreno", f(e.q, 1) + " kPa"], ["Parede", (e.material === "concreto" ? "bloco de concreto" : "bloco cerâmico") + " de " + f(e.t * 100, 0) + " cm, f<sub>bk</sub> " + f(R.classe.fbk, 0) + " MPa, todos os furos cheios"], ["Concreto da base", "f<sub>ck</sub> " + f(Number(e.fck) || 25, 0) + " MPa, cobrimento " + f(Number(e.cob) || 4, 1) + " cm"], ["Tensão admissível do solo", f(e.sigAdm, 0) + " kPa" + (o.origemBase ? " (" + esc(o.origemBase) + ")" : "")]]);
    h.push(tab(["Dado", "Valor"], ds)); h.push('<div style="break-inside:avoid;page-break-inside:avoid;max-width:760px;margin:0 auto">' + X.corte(R, { w: 760, h: 470 }) + "</div>");
    h.push(tab(["Posição", "Ferro CA-50"], X.ferros(R).map(function (q) { return [q.n, esc(q.texto)]; })));

    sec("Empuxo");
    if (e.terra > 0) {
      h.push(tab(["Solo", "Peso natural (kN/m³)", "Peso saturado (kN/m³)", "Ângulo de atrito φ'"], cam.map(function (c) { return [esc(c.nome || "Solo"), f(c.gama, 1), f(c.gsat, 1), f(c.phi, 0) + "°"]; }), [1, 2, 3])); if (o.origemSolo) h.push("<p>Solo: " + esc(o.origemSolo) + ". A coesão foi desprezada.</p>");
      h.push("<p>" + (R.repouso ? "A parede não anda o bastante para aliviar o solo (" + (tq ? "reservatório" : e.topo === "travado" ? "topo travado" : "lados presos") + "): vale o empuxo em repouso." : "Parede livre para girar no topo: vale o empuxo ativo de Rankine.") + "</p>");
      h.push(cam.map(function (c) { var p = c.phi * Math.PI / 180, K = R.repouso ? 1 - Math.sin(p) : Math.pow(Math.tan(Math.PI / 4 - p / 2), 2); return eq((cam.length > 1 ? esc(c.nome) + ": " : "") + (R.repouso ? "K<sub>0</sub> = 1 − sen φ' = 1 − sen " : "K<sub>a</sub> = tg²(45° − φ'/2) = tg²(45° − ") + f(c.phi, 0) + (R.repouso ? "° = " : "°/2) = ") + f(K, 3)); }).join(""));
      h.push(eq("p(z) = K·(q + γ·z)" + (e.naFora > 0 ? "; abaixo da água, γ' = γ<sub>sat</sub> − 9,81 e soma-se u = 9,81·z<sub>a</sub>" : "") + ". Resultante E = <b>" + f(R.empuxo.E, 1) + " kN/m</b>; momento no pé E·y = " + f(R.empuxo.M, 1) + " kN·m/m"));
    }
    if (tq) h.push(eq("Água por dentro: p = 9,81 × " + f(e.agua) + " = " + f(9.81 * e.agua, 1) + " kPa no fundo; resultante 9,81 × " + f(e.agua) + "²/2 = " + f(9.81 * e.agua * e.agua / 2, 1) + " kN/m"));
    if (tq) h.push("<p>Dois casos: cheio, sem contar com a ajuda da terra de fora" + (e.terra > 0 ? "; e vazio, com a terra" + (e.naFora > 0 ? " e a água" : "") + " por fora" : "") + ".</p>");

    sec("Esforços na parede");
    h.push("<p>" + (e.lados === "livres" && e.topo !== "travado" ? "Parede em balanço, presa na base: momento e cortante são os da resultante do empuxo." : "Placa elástica por elementos finitos, presa na base" + (e.topo === "travado" ? " e apoiada em cima" : "") + (e.lados === "presos" ? "; nos lados, o maior entre engastado e apoiado" : "") + "; e também com o pé solto para girar, porque a base sobre o solo gira. Vale o maior valor" + (tq ? ". No canto, as duas paredes levam o maior momento entre elas" : "") + ". Ao momento de cada direção soma-se o de torção.") + "</p>");
    h.push(tab(["Parede", "Lado puxado", "Momento em pé (kN·m/m)", "Momento deitado (kN·m/m)", "Cortante no pé (kN/m)", "Cortante no encontro (kN/m)", "Deslocamento (mm)"], [].concat.apply([], R.paredes.map(function (w) { return ["fora", "dentro"].filter(function (k) { return w.M[k].v > 0.005 || w.M[k].h > 0.005; }).map(function (k) { return [esc(w.nome), k === "fora" ? (tq ? "de fora" : "da terra") : (tq ? "da água" : "livre"), f(w.M[k].v), e.lados === "presos" ? f(w.M[k].h) : "-", f(w.V, 1), e.lados === "presos" ? f(w.Vh, 1) : "-", w.wmax == null ? "-" : f(w.wmax * 1000, 1)]; }); })), [2, 3, 4, 5, 6]));
    var figs = []; R.paredes.forEach(function (w, i) { w.casos.forEach(function (c, j) { X.modos(R).forEach(function (m) { if (m.id === "p" && i) return; var q = X.mapa(R, { modo: m.id, parede: i, caso: j, w: 460, h: 260 }); if (q && q.max > 1e-6) figs.push('<figure style="margin:0;break-inside:avoid;page-break-inside:avoid"><figcaption><b>' + esc(q.titulo) + "</b></figcaption>" + q.svg + "</figure>"); }); }); }); h.push('<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">' + figs.join("") + "</div>");

    sec("Parede armada (NBR 16868-1)");
    h.push(eq("f<sub>d</sub> = 0,7·f<sub>pk</sub>/γ<sub>m</sub> = 0,7 × " + f(e.fpk, 1) + "/2,0 = " + f(e.fd) + " MPa; f<sub>yd</sub> = 500/1,15 = 434,8 MPa" + (tq ? "; tensão do aço à metade, para segurar a abertura das fissuras" : "")));
    R.paredes.forEach(function (w) {
      if (R.paredes.length > 1) h.push("<h3>Paredes " + esc(w.nome) + "</h3>");
      [["v", "em pé", "v"], ["h", "deitado", "h"]].forEach(function (k) { ["fora", "dentro"].forEach(function (q) { var a = w[k[0]][q]; if (!a || !a.ok) return; if (k[0] === "h" && e.lados !== "presos") { h.push(eq("Ferro deitado, distribuição: A<sub>s</sub> ≥ 0,05% × 100 × " + f(e.t * 100, 0) + " = " + f(a.AsReq) + " cm²/m → <b>" + esc(a.texto) + "</b> (" + f(a.As) + " cm²/m)")); return; }
        h.push(eq("Ferro " + k[1] + ", " + (q === "fora" ? (tq ? "face de fora" : "face da terra") : (tq ? "face da água" : "face livre")) + ": M<sub>d</sub> = 1,4 × " + f(w.M[q][k[2]]) + " = " + f(1.4 * w.M[q][k[2]]) + " kN·m/m; d = " + f(a.d * 100, 1) + " cm; f<sub>s</sub> = " + f(a.fs, 1) + " MPa; A<sub>s</sub> pedido = " + f(a.AsReq) + " cm²/m" + (a.AsReq > a.AsCalc + 0.005 ? " (mínimo ou com a tração)" : "") + " → <b>" + esc(a.texto) + "</b> = " + f(a.As) + " cm²/m; M<sub>Rd</sub> = " + f(a.MRd) + " kN·m/m")); }); });
      ["fora", "dentro"].forEach(function (q) { var a = w.v[q]; if (a && a.ok && a.emenda) h.push(eq("Emenda da espera, Ø " + f(a.fi, a.fi % 1 ? 1 : 0) + ", todas no mesmo lugar (NBR 16868-1, 12.8; NBR 6118, 9.5.2.2): " + f(a.emenda * 100, 0) + " cm")); });
      if (w.desloc) h.push(eq("Deslocamento final, com a fissura e a fluência (2 × inicial, 9.2.4): " + f(w.desloc.w * 1000, 1) + " mm; limite de 10.3.2 = o menor entre " + f(w.desloc.vao) + "/" + (w.desloc.balanco ? 150 : 300) + " e 10 mm = " + f(w.desloc.lim * 1000, 1) + " mm" + (w.desloc.ok ? "" : ' <span class="ph">acima do limite</span>')));
      if (w.tracao > 0) h.push(eq("Tração que a parede vizinha puxa, com o reservatório cheio: " + f(w.tracao, 1) + " kN/m, somada ao ferro deitado"));
      if (w.cis) h.push(eq("Cortante no pé: τ<sub>d</sub> = 1,4 × " + f(w.V, 1) + "/(1000 × " + f(w.cis.d, 3) + ") = " + f(w.cis.tau, 3) + " MPa ≤ f<sub>vd</sub> = (0,35 + 17,5·ρ ≤ 0,7)/2,0 = " + f(w.cis.fvd, 3) + " MPa" + (w.cis.uso > 1.0005 ? ' <span class="ph">não passa</span>' : ""))); if (w.cisLado) h.push(eq("Cortante no encontro: τ<sub>d</sub> = 1,4 × " + f(w.Vh, 1) + "/(1000 × " + f(w.cisLado.d, 3) + ") = " + f(w.cisLado.tau, 3) + " MPa ≤ " + f(w.cisLado.fvd, 3) + " MPa" + (w.cisLado.uso > 1.0005 ? ' <span class="ph">não passa</span>' : "")));
    });

    sec("Base");
    if (tq) {
      h.push("<p>Laje de fundo de " + f(g.A) + " × " + f(g.B) + " m, com " + f(g.h * 100, 0) + " cm de altura, apoiada no chão.</p>" + eq("Cheio: pressão no solo = " + f(b.sig, 1) + " kPa ≤ " + f(e.sigAdm, 0) + " kPa")); if (b.U > 0) h.push(eq("Vazio, flutuação (NBR 6122:2022, 6.2.1.1.3): peso/subpressão = " + f(b.W, 1) + "/" + f(b.U, 1) + " = " + f(b.fsF) + " ≥ 1,1"));
      h.push(eq("Em cima da laje: M = " + f(b.ferro.cima && b.ferro.cima.M) + " kN·m/m; A<sub>s</sub> = " + f(b.ferro.cima && b.ferro.cima.AsCalc) + " cm²/m → <b>" + esc((b.ferro.cima || {}).texto || "não cabe") + "</b>") + eq("Embaixo da laje: M = " + f(b.ferro.baixo && b.ferro.baixo.M) + " kN·m/m; A<sub>s</sub> = " + f(b.ferro.baixo && b.ferro.baixo.AsCalc) + " cm²/m → <b>" + esc((b.ferro.baixo || {}).texto || "não cabe") + "</b>"));
    } else {
      var q = b.est; h.push("<p>Sapata em faixa de " + f(q.B) + " m: " + f(g.bp) + " m para fora, " + f(e.t) + " m sob a parede e " + f(g.bt) + " m embaixo da terra; altura " + f(g.h * 100, 0) + " cm. Momentos em relação à ponta de fora.</p>" + tab(["Peso", "Força (kN/m)", "Braço (m)", "Momento (kN·m/m)"], q.forcas.map(function (k) { return [esc(k[0]), f(k[2], 1), f(k[1]), f(k[1] * k[2], 1)]; }), [1, 2, 3]));
      if (q.U > 0) h.push(eq("Subpressão da água em toda a sapata, com o valor total (NBR 6120:2019, 5.6): U = " + f(q.U, 1) + " kN/m"));
      h.push(eq("Tombamento: FS = M<sub>r</sub>/M<sub>s</sub> = " + f(q.Mr, 1) + "/" + f(q.Ms, 1) + " = <b>" + f(q.fsT) + "</b> ≥ " + f(e.fsTomb, 1) + (q.passaT ? "" : ' <span class="ph">não passa</span>')) + eq("Deslizamento: FS = V·tg(2φ/3)/H = " + f(q.V, 1) + " × " + f(q.mu, 3) + "/" + f(q.H, 1) + " = <b>" + f(q.fsD) + "</b> ≥ " + f(e.fsDesliz, 1) + (q.passaD ? "" : ' <span class="ph">não passa</span>')) + eq("Pressão no solo: excentricidade " + f(q.e) + " m; σ<sub>máx</sub>, com a sobrecarga sobre a base = <b>" + f(q.sMax, 0) + " kPa</b> ≤ " + f(e.sigAdm, 0) + " kPa; σ<sub>mín</sub> = " + f(Math.min(q.s1, q.s2), 0) + " kPa" + (q.passaS ? "" : ' <span class="ph">não passa</span>')));
      [["cima", "Ferro em cima da sapata"], ["baixo", "Ferro embaixo da sapata"]].forEach(function (k) { var a = b.ferro[k[0]]; h.push(eq(k[1] + ": " + (a ? "M = " + f(a.M) + " kN·m/m, V = " + f(a.V, 1) + " kN/m; A<sub>s</sub> = " + f(a.AsCalc) + " cm²/m, ou o mínimo → <b>" + esc(a.texto) + "</b> = " + f(a.As) + " cm²/m; no comprimento, " + esc(a.dist ? a.dist.texto : "-") : '<span class="ph">não cabe</span>'))); });
    }

    sec("Resumo"); h.push(tab(["Verificação", "Calculado", "Limite", "Resultado"], X.conferencia(R).map(function (k) { return [esc(k[0]), esc(k[1]), esc(k[2]), k[2] === "-" ? "-" : k[3] ? "passa" : '<span class="ph">não passa</span>']; }), [1, 2]));
    var Q = R.quant; h.push("<p>Materiais" + (tq || Number(e.comprimento) > 0 || e.lados === "presos" ? " para " + f(Q.comprimento) + " m de parede" : " por metro de muro") + ": " + Q.blocos + " blocos; graute " + f(Q.graute) + " m³; concreto " + f(Q.concreto) + " m³; lastro " + f(Q.lastro) + " m³; fôrma " + f(Q.forma, 1) + " m²; aço " + f(Q.aco, 0) + " kg.</p>");
    var av = arr(o.avisos).concat(arr(R.avisos)); if (av.length) h.push('<div class="av"><b>Conferir</b><ul>' + av.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>");
    h.push("<p>Não verificado: ruptura global do talude, recalque, compactação pesada encostada na parede, sismo" + (tq ? ", laje de tampa" : "") + (e.lados === "presos" && !tq ? ", contrafortes ou paredes que travam os lados" : "") + ".</p>");
    if (!tq) h.push("<p>Os fatores de segurança de " + f(e.fsTomb, 1) + " e " + f(e.fsDesliz, 1) + " são critério de projeto; 1,5 ao deslizamento é o valor usualmente citado da NBR 11682 (conferir na norma).</p>");
    if (R.entupido) h.push(eq("Dreno entupido, água até o topo da terra, sem majorar: M = " + f(R.entupido.M, 1) + " kN·m/m contra M<sub>Rd</sub> = " + f(R.entupido.MRd, 1) + "; tombamento " + f(R.entupido.fsT) + "; deslizamento " + f(R.entupido.fsD)));
    sec("Referências"); h.push("<ul>" + arr(R.fonte).concat(e.terra > 0 && o.fonteSolo ? [o.fonteSolo] : [], ["ABNT NBR 6118:2023 (concreto da base)"]).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>");
    h.push('<div class="sig">' + ph(rt.nome, "responsável técnico") + "<br>" + ph(rt.registro, "registro") + "</div>");
    return { ok: true, html: '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Memorial de cálculo: ' + tit + "</title><style>" + T.CSS + "</style></head><body>" + h.join("\n") + "</body></html>" };
  }
  var X = { gerar: gerar }; global.AlvArrimoMem = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
