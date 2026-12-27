/* alvlajemem.js (AlvLajeMem) — a laje no memorial da alvenaria estrutural: painel por painel, com a conta aberta do que manda (motor puro, ES5). 27/12/2026.
 *   AlvLajeMem.html(R, { tab, eq, f, esc }) → texto do item 7.2        R = AlvLaje.calcular(...)
 *   AlvLajeMem.linhas(R) → [{ pav, nome, tipo, vao, h, armacao, uso, governa, ok, motivo, sugere, iguais }]   (a tabela da aba Laje usa a mesma)
 * ⚠ Só escreve: número nenhum nasce aqui. Tudo vem do resultado do js/conclaje.js que o js/alvlaje.js guardou em cada painel. */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v, n) { return typeof v === "number" && isFinite(v) ? v.toFixed(n == null ? 2 : n).replace(".", ",") : "-"; }
  var TIPO = { duas: "Duas direções", uma: "Uma direção", balanco: "Balanço", pendente: "Sem apoio" };
  var LADO = { "A+x": "Embaixo, no vão menor", "A+y": "Embaixo, no vão maior", "A-x": "Em cima, na parede do balanço", "A-y": "Distribuição da negativa", "A+x-anticolapso": "Embaixo, no balanço", "A-x1": "Em cima, 1º apoio do vão menor", "A-x2": "Em cima, 2º apoio do vão menor", "A-y1": "Em cima, 1º apoio do vão maior", "A-y2": "Em cima, 2º apoio do vão maior" };
  /* vírgula no número da conta; ⚠ o número do item da norma (17.3.1, Tabela 19.1) fica com ponto */
  function ponto(t) { return String(t || "").replace(/((?:Tabela|Figura|NBR \d+) )?\d+(?:\.\d+)+/g, function (k, pre) { return pre || k.split(".").length > 2 ? k : k.replace(".", ","); }); }
  function governa(t) { return String(t || "").replace(/A[+-][xy][12]?(-anticolapso)?/g, function (k) { return (LADO[k] || k).toLowerCase(); }); }
  function linhas(R) {
    var o = []; arr(R && R.pavs).forEach(function (P) {
      P.paineis.forEach(function (p) {
        var r = p.r, L = p.x === "u" ? p.du : p.dv, W = p.x === "u" ? p.dv : p.du, l = { pav: P.nome, i: P.i, nome: p.nome, tipo: p.vigota && p.classe !== "pendente" ? "Vigotas" : TIPO[p.classe] || p.classe, vao: br(L) + " x " + br(W), h: p.h * 100, armacao: "", uso: null, governa: "", ok: !!p.atende, motivo: "", sugere: p.hSugerido || null };
        if (p.vigota) l.armacao = p.serie ? p.serie.nome : ""; else arr(p.det && p.det.posicoes).forEach(function (q) { if (q.tipo === "positiva" || q.tipo === "negativa-balanco") l.armacao += (l.armacao ? " / " : "") + "ø" + br(q.phi, q.phi % 1 ? 1 : 0) + " c/" + br(q.s, q.s % 1 ? 1 : 0); });
        if (r && r.ok) { l.uso = r.aproveitamento; l.governa = governa(r.governa); } if (!l.ok) l.motivo = p.classe === "pendente" ? p.motivo : p.falha ? governa(p.falha) : "não fechou"; o.push(l);
      });
    }); return o;
  }
  function html(R, k) {
    if (!R || !R.ok) return ""; var h = ["<h2>7.2 Laje de concreto</h2>"], o = R.opcoes, f = k.f, esc = k.esc, L = linhas(R), ruim = L.filter(function (l) { return !l.ok; }), pior = null, mac = [];
    R.pavs.forEach(function (P) { P.paineis.forEach(function (p) { if (p.r && p.r.ok) { mac.push({ P: P, p: p }); if (!pior || p.r.aproveitamento > pior.p.r.aproveitamento) pior = { P: P, p: p }; } }); });
    if (ruim.length) h.push('<div class="er"><b>Laje a resolver.</b><ul>' + ruim.map(function (l) { return "<li>" + esc(l.pav + ", " + l.nome + ": " + l.motivo + "." + (l.sugere ? " Passa com " + l.sugere + " cm." : "")) + "</li>"; }).join("") + "</ul></div>");
    if (mac.length) {
      var e = mac[0].p.r.entrada; h.push("<p>Laje maciça, concreto de f<sub>ck</sub> " + f(o.fck, 0) + " MPa, aço CA-50, classe de agressividade " + ["", "I", "II", "III", "IV"][o.caa] + ", cobrimento de " + f(e.cobrimentoPos, 1) + " cm. Cada painel vai de parede a parede. " + (o.continua ? "A borda só foi considerada engastada onde a laje continua com a vizinha em pelo menos 2/3 do lado." : "Todas as bordas foram consideradas apoiadas, sem continuidade, com a armadura mínima em cima.") + " Momentos pelas tabelas de Bares nas lajes em duas direções. No encontro de duas lajes não há compensação de momentos: a armadura é a da maior das duas (NBR 6118, 14.7.6.2).</p>");
    }
    h.push(k.tab(["Pavimento", "Laje", "Tipo", "Vãos (m)", "Altura (cm)", "Armação principal", "Uso", "O que manda", "Resultado"], L.map(function (l) { return [esc(l.pav), esc(l.nome), esc(l.tipo), esc(l.vao), f(l.h, 0), esc(l.armacao || "-"), l.uso == null ? "-" : f(l.uso * 100, 0) + "%", esc(l.governa || "-"), l.ok ? "passa" : '<span class="ph">não passa</span>']; }), [4, 6]));
    if (mac.some(function (q) { return q.p.sacada; })) h.push("<p>Balanço de piso calculado como sacada: " + f(mac.filter(function (q) { return q.p.sacada; })[0].p.q, 1) + " kN/m² de uso (NBR 6120:2019, Tabela 10) e " + f(o.parapeito, 1) + " kN/m na borda do guarda-corpo.</p>");
    if (mac.length) {
      h.push("<h3>Armadura de cada painel, por metro de laje</h3>" + k.tab(["Laje", "Onde", "M<sub>d</sub> (kN·m/m)", "A<sub>s</sub> da conta (cm²/m)", "A<sub>s</sub> mínima (cm²/m)", "Barras", "A<sub>s</sub> colocada (cm²/m)"], [].concat.apply([], mac.map(function (q) {
        return q.p.r.armaduras.filter(function (a) { return a.barras && a.barras.ok; }).map(function (a) { return [esc(q.P.nome + ", " + q.p.nome), esc(LADO[a.id] || a.nome || a.id), f((a.Md || 0) / 100, 2), f(a.AsCalc || 0, 2), f(a.AsMin, 2), "ø" + br(a.barras.phi, a.barras.phi % 1 ? 1 : 0) + " c/" + br(a.barras.s, a.barras.s % 1 ? 1 : 0), f(a.barras.AsEf, 2)]; }); })), [2, 3, 4, 6]));
      h.push("<h3>Flecha, cortante e fissura</h3>" + k.tab(["Laje", "Carga permanente e variável (kN/m²)", "Flecha final / limite (mm)", "Cortante V<sub>Sd</sub> / V<sub>Rd1</sub> (kN/m)", "Fissura w<sub>k</sub> / limite (mm)"], mac.map(function (q) { var r = q.p.r, w = r.fissuracao || {}; return [esc(q.P.nome + ", " + q.p.nome), f(r.cargas.g, 2) + " e " + f(r.cargas.q, 2), f(r.flecha.at * 10, 1) + " / " + f(r.flecha.limite * 10, 1), f(r.cortante.Vsd, 1) + " / " + f(r.cortante.Vrd1, 1), (w.wk ? f(w.wk, 2) : "sem fissura") + " / " + f(w.limite, 1)]; }), [1, 2, 3, 4]));
      var r = pior.p.r, id = /A[+-][xy][12]?/.exec(r.governa || ""), an = (id ? id[0] : r.armaduras[0].id) + "."; h.push("<h3>A conta aberta da laje mais solicitada: " + esc(pior.P.nome + ", " + pior.p.nome) + "</h3>" + k.tab(["Passo", "Conta", "Valor", "Base"], r.passos.filter(function (s) { return (/^(ln|bs|mu|M|vs|fh)\./.test(s.id) || s.id.indexOf(an) === 0) && s.id !== "bs.tipo" && isFinite(s.valor); }).map(function (s) { return [esc(ponto(s.nome)), esc(ponto(s.formula)), f(s.valor, Math.abs(s.valor) < 0.1 ? 4 : Math.abs(s.valor) > 1000 ? 0 : 2) + (s.unidade && s.unidade !== "-" ? " " + esc(s.unidade) : ""), esc(s.item)]; }), [2]));
    }
    var vg = []; R.pavs.forEach(function (P) { P.paineis.forEach(function (p) { if (p.vigota && p.serie) vg.push([esc(P.nome), esc(p.nome), f(p.vao, 2), esc(p.serie.nome), f(p.serie.h, 0), f(p.serie.intereixo, 0), String(p.nVig), esc(p.serie.fonte)]); }); });
    if (vg.length) h.push("<h3>Vigotas</h3>" + k.tab(["Pavimento", "Laje", "Vão (m)", "Série", "Altura (cm)", "Entre eixos (cm)", "Vigotas", "Catálogo"], vg, [2, 4, 5, 6]) + "<p>A série é a do catálogo que vence o vão com a carga daqui. O reforço, a malha da capa e o escoramento seguem o projeto do fabricante da laje.</p>");
    h.push("<p>Não verificado na laje: armadura de canto (momentos volventes), carga concentrada, vibração, furo de instalação aberto depois e escoramento.</p>"); if (arr(R.avisos).length) h.push('<div class="av"><ul>' + R.avisos.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>"); return h.join("\n");
  }
  var X = { html: html, linhas: linhas };
  global.AlvLajeMem = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
