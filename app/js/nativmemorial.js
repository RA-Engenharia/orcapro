/* =====================================================================
 * nativmemorial.js — MEMORIAL ÚNICO dos motores NATIV (padrão da casa). Motor PURO (ES5): resultado do NativCalc → HTML
 * para imprimir ou salvar em PDF. A folha de estilo é a do documento técnico RA (js/madmemorial.js, MadMemorial._i).
 *
 *   NativMemorial.gerar({ titulo, disciplina, obra:{nome,endereco}, responsavel:{nome,crea}, data, resultado,
 *                         secoes:[{titulo, html}], figuras:[{titulo, svg}], tabela (ConcDetalhe.tabelaAco),
 *                         quantitativos:[[rótulo, valor]], fontes:[texto] }) → { ok, html, titulo }
 *
 * ⚠ Dado que o app não tem sai como [MARCADOR], nunca preenchido por conta própria.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function ph(v, m) { return v ? esc(v) : '<span class="ph">[' + m + "]</span>"; }
  function fmt(v, n) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  var SIT = { ok: ["ok", "OK"], atencao: ["alerta-tx", "RESSALVA"], falha: ["falha", "NÃO"], pendente: ["na", "PENDENTE"] };

  function tabVerif(res) {
    return '<table class="t"><thead><tr><th>Verificação</th><th class="n">Exigido</th><th class="n">Disponível</th><th>Un.</th><th class="n">Razão</th><th>Situação</th><th>Norma e fonte</th></tr></thead><tbody>' +
      arr(res.verificacoes).map(function (v) {
        var s = SIT[v.sit] || SIT.pendente, casas = Math.abs(v.solicitante) < 10 ? 3 : 1;
        return "<tr" + (v.sit === "falha" ? ' class="linha-falha"' : (v.sit === "atencao" ? ' class="linha-alerta"' : "")) + "><td>" + esc(v.nome) + (v.obs ? '<br><span class="nota">' + esc(v.obs) + "</span>" : "") + "</td>" +
          '<td class="n">' + fmt(v.solicitante, casas) + '</td><td class="n">' + fmt(v.resistente, casas) + "</td><td>" + esc(v.unidade) + '</td><td class="n">' + fmt(v.razao, 2) + '</td><td><span class="' + s[0] + '">' + s[1] + "</span></td>" +
          "<td>" + [esc([v.norma, v.item].filter(Boolean).join(" ")), v.fonte ? '<span class="nota">' + esc(v.fonte) + "</span>" : ""].filter(Boolean).join("<br>") + "</td></tr>";
      }).join("") + "</tbody></table>";
  }
  function tabAco(T) {
    if (!T || !arr(T.linhas).length) return "<p>Sem armadura detalhada.</p>";
    return '<table class="t"><thead><tr><th>Pos.</th><th>Elemento</th><th>Aço</th><th class="n">Ø (mm)</th><th class="n">Qtd.</th><th class="n">Comp. (cm)</th><th class="n">Total (m)</th><th class="n">kg</th></tr></thead><tbody>' +
      T.linhas.map(function (l) { return "<tr><td>" + esc(l.id) + "</td><td>" + esc(l.elemento + " — " + l.nome) + "</td><td>" + esc(l.aco) + '</td><td class="n">' + fmt(l.phi, 1) + '</td><td class="n">' + l.qtd + '</td><td class="n">' + fmt(l.comprimentoCm, 0) + '</td><td class="n">' + fmt(l.totalM, 1) + '</td><td class="n">' + fmt(l.kg, 1) + "</td></tr>"; }).join("") +
      '<tr class="tot"><td colspan="7">Total (sem perdas)</td><td class="n">' + fmt(T.totalKg, 1) + "</td></tr></tbody></table>";
  }
  function lista(itens, vazio) { itens = arr(itens); return itens.length ? "<ul>" + itens.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "<p>" + vazio + "</p>"; }

  function gerar(o) {
    o = o || {};
    var res = o.resultado;
    if (!res || res.ok === false) return { ok: false, motivo: (res && res.motivo) || "Rode o Calcular antes do memorial.", html: "" };
    var ob = o.obra || {}, rp = o.responsavel || {}, data = o.data || "", titulo = "Memorial de cálculo — " + (o.titulo || "Elemento estrutural");
    var MM = dep("MadMemorial", "./madmemorial.js"), I = MM && MM._i;
    var estilo = I ? I.css({ obraNome: ob.nome || "[OBRA]", rp: { empresa: "RA Engenharia", nome: rp.nome, crea: rp.crea }, num: "", rev: "R00" }).split(" — Estrutura de madeira").join(" — " + (o.titulo || "")) : "body{font:10pt Arial}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:2px 4px}";
    var secoes = [{ titulo: "Situação e premissas", html:
        '<div class="caixa ' + (res.status === "vermelho" ? "erro" : (res.status === "laranja" ? "alerta" : "")) + '"><b style="color:' + esc(res.cor) + '">' + esc(res.situacao) + "</b></div>" +
        '<table class="t ficha"><tbody>' + arr(res.premissas).map(function (p) { return "<tr><td>" + esc(p.nome) + "</td><td>" + esc(p.valor) + (p.fonte ? '<br><span class="nota">' + esc(p.fonte) + "</span>" : "") + "</td></tr>"; }).join("") + "</tbody></table>" }]
      .concat(arr(o.secoes))
      .concat([{ titulo: "Verificações", html: tabVerif(res) }])
      .concat(arr(o.figuras).length ? [{ titulo: "Desenhos", html: o.figuras.map(function (f) { return '<figure class="fig">' + f.svg + "<figcaption>" + esc(f.titulo) + "</figcaption></figure>"; }).join("") }] : [])
      /* o.tituloQuantidades: quem não é concreto (estrutura metálica) não tem tabela de armadura para mostrar */
      .concat([{ titulo: o.tituloQuantidades || "Aço e quantitativos", html: (o.tituloQuantidades ? "" : tabAco(o.tabela)) + (arr(o.quantitativos).length ? '<table class="t ficha"><tbody>' + o.quantitativos.map(function (q) { return "<tr><td>" + esc(q[0]) + "</td><td>" + esc(q[1]) + "</td></tr>"; }).join("") + "</tbody></table>" : "") },
        { titulo: "Pendências, avisos e normas", html: "<h3>Pendências</h3>" + lista(res.pendencias, "Nenhuma.") + "<h3>Avisos</h3>" + lista(res.avisos, "Nenhum.") + "<h3>Normas</h3>" + lista(res.normas, "-") + "<h3>Fontes</h3>" + lista(o.fontes, "-") }]);
    var capa = '<section class="capa"><div class="capa-tit"><div class="sobre">MEMORIAL DE CÁLCULO</div><h1>' + esc(o.titulo || "") + "</h1></div>" +
      '<div class="capa-arte"></div><table class="capa-ficha"><tbody><tr><td>Obra</td><td>' + ph(ob.nome, "OBRA") + "</td></tr><tr><td>Endereço</td><td>" + ph(ob.endereco, "ENDEREÇO") + "</td></tr><tr><td>Responsável técnico</td><td>" + ph(rp.nome, "NOME") + " — CREA " + ph(rp.crea, "Nº") + "</td></tr><tr><td>Data</td><td>" + ph(data, "DATA") + "</td></tr><tr><td>Situação do cálculo</td><td>" + esc(res.situacao) + "</td></tr></tbody></table>" +
      '<div class="nota" style="margin-top:3mm">' + esc(res.rotulo) + "</div></section>";
    var corpo = secoes.map(function (s, i) { return '<section class="sec"><h2><span class="num">' + (i + 1) + "</span>" + esc(s.titulo) + "</h2>" + s.html + "</section>"; }).join("");
    var assin = '<div class="assin-grade"><div class="assin"><div class="assin-linha"></div><div>' + ph(rp.nome, "NOME") + "</div><div>CREA " + ph(rp.crea, "Nº") + '</div><div class="assin-tit">Responsável técnico</div></div></div>';
    var html = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' + esc(titulo) + "</title><style>" + estilo + "</style></head><body>" + capa + corpo + assin + "</body></html>";
    return { ok: true, html: html, titulo: titulo, secoes: secoes.length };
  }

  var NativMemorial = { gerar: gerar };
  global.NativMemorial = NativMemorial;
  if (typeof module !== "undefined" && module.exports) module.exports = NativMemorial;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
