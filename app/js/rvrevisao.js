/* =====================================================================
 * rvrevisao.js — PEDIDOS DE REVISÃO DO CLIENTE no computador (motor puro).
 *
 * Quem vê o link pede para mudar de lugar, trocar, remover ou outra coisa (js/rvvisor.js). O pedido chega como ponto de
 * vista da obra (js/rvnuvem.js notaParaVista, origem "campo" com campo.revisao). Aqui mora a conta: o que "Aceitar" faz no
 * projeto e o relatório. ⚠ O sistema NUNCA altera o projeto sozinho: este arquivo só DIZ qual é o comando de mover; quem
 * confirma é a pessoa, e o comando é o de sempre (dá para desfazer).
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v) { return typeof v === "number" && isFinite(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function achar(lista, id) { for (var i = 0; i < (lista || []).length; i++) if (String(lista[i].id) === String(id)) return lista[i]; return null; }

  function doCliente(vistas) { return (vistas || []).filter(function (v) { return v && v.campo && v.campo.revisao; }); }
  function pendentes(vistas) { return doCliente(vistas).filter(function (v) { return (v.campo.revisao.situacao || "pendente") === "pendente"; }); }

  /* uid da peça ("edit:<id>"), estado do editor, centro da peça na cena [x,y,z] e o deslocamento pedido
     → { ops: [...], aviso } ou { motivo } quando a peça não se move por um comando só */
  function operacoesMover(uid, estado, centro, d) {
    if (!estado || !d || d.length !== 3 || !num(d[0]) || !num(d[1]) || !num(d[2])) return { motivo: "O pedido não trouxe o lugar novo." };
    var m = /^edit:(.+)$/.exec(String(uid || ""));
    if (!m) return { motivo: "Esta peça veio de um arquivo importado: mova no programa que a criou." };
    var id = m[1], dx = d[0], dy = d[1], dz = d[2], temY = Math.abs(dy) >= 0.005, ops = [], aviso = "";
    var fam = achar(estado.familias, id), cx = achar(estado.caixas, id), cob = achar(estado.coberturas, id), vol = achar(estado.volumes, id);
    if (fam) {
      if (fam.host) {
        if (!centro) return { motivo: "Não achei a peça na tela para calcular o lugar." };
        ops.push({ op: "mover", id: fam.id, cx: r4(centro[0] + dx), cz: r4(centro[2] + dz) });
        if (temY) aviso = "A altura é ajustada nas Propriedades (peça presa na parede).";
      } else {
        ops.push({ op: "mover", id: fam.id, cx: r4((+fam.x || 0) + dx), cz: r4((+fam.z || 0) + dz) });
        if (temY) ops.push({ op: "instancia", id: fam.id, y: r4((+fam.y || 0) + dy) });
      }
    } else if (cx) {
      ops.push({ op: "mover", id: cx.id, cx: r4((+cx.cx || 0) + dx), cz: r4((+cx.cz || 0) + dz) });
      if (temY) aviso = "A altura é ajustada nas Propriedades.";
    } else if (cob) {
      ops.push({ op: "mover", id: cob.id, cx: r4((cob.x0 + cob.x1) / 2 + dx), cz: r4((cob.z0 + cob.z1) / 2 + dz) });
      if (temY) aviso = "A altura é ajustada nas Propriedades.";
    } else if (vol) {
      ops.push({ op: "mover", id: vol.id, dx: r4(dx), dz: r4(dz) });
      if (temY) aviso = "A altura é ajustada nas Propriedades.";
    } else return { motivo: "Tubo ou conexão não se move pelo pedido: a peça fica selecionada para você ajustar o traçado." };
    if (Math.abs(dx) < 0.005 && Math.abs(dz) < 0.005) ops = ops.filter(function (o) { return o.op !== "mover"; });
    if (!ops.length) return { motivo: aviso || "O deslocamento pedido é zero." };
    return { ops: ops, aviso: aviso };
  }

  function dataBr(ms) { if (!ms) return "—"; var d = new Date(ms); function p(n) { return (n < 10 ? "0" : "") + n; } return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear(); }

  /* o relatório (tabela pronta para imprimir/PDF). ctx: { obra, empresa: {nome, cnpj}, logo (HTML), fotos: {id: dataURI}, hoje } */
  function relatorio(vistas, ctx) {
    ctx = ctx || {};
    var R = global.RvNuvem, lista = doCliente(vistas).slice().sort(function (a, b) { return (a.campo.criado || 0) - (b.campo.criado || 0); });
    var emp = ctx.empresa || {}, fotos = ctx.fotos || {};
    var td = 'style="border:1px solid #bbb;padding:5px 6px;font-size:11px;vertical-align:top"', th = 'style="border:1px solid #bbb;padding:6px;font-size:10.5px;text-align:left"';
    var linhas = lista.map(function (v, i) {
      var c = v.campo, rv = c.revisao, texto = (v.comentarios && v.comentarios[0] && v.comentarios[0].texto) || "";
      var desloc = rv.acao === "mudar" ? R.textoDeslocamento(rv.desloc) : "";
      return "<tr style='page-break-inside:avoid'><td " + td + ">" + (i + 1) + "</td><td " + td + ">" + dataBr(c.criado) + "<br>" + esc(c.autor) + "</td><td " + td + ">" + esc(c.elemento || "—") + "</td>" +
        "<td " + td + "><b>" + esc(R.rotuloAcao(rv.acao)) + "</b>" + (desloc ? "<br>" + esc(desloc) : "") + "</td><td " + td + ">" + esc(texto) +
        (fotos[v.id] ? "<br><img src='" + esc(fotos[v.id]) + "' style='max-width:150px;max-height:110px;margin-top:4px;border-radius:4px'>" : "") + "</td>" +
        "<td " + td + "><b>" + esc(R.rotuloSituacao(rv.situacao)) + "</b></td></tr>";
    }).join("");
    var cont = {}; lista.forEach(function (v) { var s = v.campo.revisao.situacao || "pendente"; cont[s] = (cont[s] || 0) + 1; });
    var resumo = R.SITUACOES_REVISAO.filter(function (s) { return cont[s.id]; }).map(function (s) { return s.rotulo + ": " + cont[s.id]; }).join(" · ");
    return '<div style="font-family:Arial,Helvetica,sans-serif;color:#111;max-width:760px;margin:0 auto;font-size:12px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #16a34a;padding-bottom:10px;margin-bottom:12px"><div>' + (ctx.logo || "") + '</div>' +
      '<div style="text-align:center;flex:1"><b style="font-size:14px">' + esc(emp.nome || "") + '</b>' + (emp.cnpj ? '<br><span style="font-size:9px">CNPJ ' + esc(emp.cnpj) + '</span>' : '') + '</div>' +
      '<div style="text-align:right"><b style="font-size:13px;color:#16a34a">REVISÕES DO CLIENTE</b><br>' + esc(ctx.hoje || dataBr(Date.now())) + '</div></div>' +
      '<p style="margin:0 0 10px"><b>Obra:</b> ' + esc(ctx.obra || "—") + ' &nbsp; <b>Pedidos:</b> ' + lista.length + (resumo ? " (" + esc(resumo) + ")" : "") + '</p>' +
      (lista.length ? '<table style="width:100%;border-collapse:collapse"><thead><tr style="background:#0f2740;color:#fff"><th ' + th + '>Nº</th><th ' + th + '>Data e quem pediu</th><th ' + th + '>Peça</th><th ' + th + '>Pedido</th><th ' + th + '>Explicação</th><th ' + th + '>Situação</th></tr></thead><tbody>' + linhas + '</tbody></table>'
        : '<p>Nenhum pedido de revisão nesta obra.</p>') +
      '<p style="font-size:10px;color:#555;margin-top:10px">Os pedidos não alteram o projeto: cada mudança é feita e conferida por quem projeta.</p></div>';
  }

  var RvRevisao = { doCliente: doCliente, pendentes: pendentes, operacoesMover: operacoesMover, relatorio: relatorio };
  global.RvRevisao = RvRevisao;
  if (typeof module !== "undefined" && module.exports) module.exports = RvRevisao;
})(typeof window !== "undefined" ? window : global);
