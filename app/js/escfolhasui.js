/* =====================================================================
 * escfolhasui.js — A PARTE DAS ESCADAS E RAMPAS na tela "Gerar pranchas" (ES5). O motor é o js/escfolhas.js; aqui só há campo, leitura e a conferência do fim.
 *
 *   EscFolhasUI.html(esc, jogo, outro)   o bloco "Escadas e rampas" (escala e campos do carimbo). `outro` = os campos já escritos no Bombeiro ou na acessibilidade
 *   EscFolhasUI.daTela(raiz, base)       lê o bloco → o objeto `escadas` da configuração da obra
 *   EscFolhasUI.ligar(raiz)              mostra/esconde o bloco conforme o jogo
 *   EscFolhasUI.resultado(r, acoes)      a janela do fim: o que corrigir, o que falta e o quadro exigido x projeto; acoes.mostrar(ids) leva ao 3D
 * Teste: tools/test-escfolhas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function AF() { return global.EscFolhas || (typeof require === "function" ? require("./escfolhas.js") : null); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var TEXTOS = ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro", "art", "data", "nota"];
  function campo(k, rot, val, larg, dica) { return '<label style="display:block;margin:2px 0">' + esc(rot) + ' <input data-esf="' + k + '" value="' + esc(val) + '" style="width:' + (larg || "100%") + '"' + (dica ? ' placeholder="' + esc(dica) + '"' : "") + "></label>"; }
  function html(ec, jogo, outro) {
    var P = AF(); if (!P) return ""; var b = P.normalizar(ec); if (!ec && outro) ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro"].forEach(function (k) { b[k] = txt(outro[k]); });
    function escala(k, L, atual, auto) { return '<select data-esf="' + k + '">' + (auto ? '<option value="">Automática</option>' : "") + L.map(function (e) { return '<option value="' + e + '"' + (atual === e ? " selected" : "") + ">1/" + e + "</option>"; }).join("") + "</select>"; }
    return '<fieldset data-esf="bloco" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px' + (jogo === "escadas" ? "" : ";display:none") + '"><legend><b>Escadas e rampas</b></legend>' +
      "<label>Escala da planta e do corte " + escala("escala", P.ESCALAS, b.escala, true) + "</label>" +
      '<div class="muted" style="font-size:12px;margin:4px 0">Uma folha com as plantas, os cortes, o guarda-corpo, o corrimão, o degrau, a perspectiva, o quadro de medidas e o quantitativo de cada escada e rampa. Escadas iguais entram uma vez, com todos os nomes. Tudo sai do modelo. O que ficar em branco aqui sai em branco no carimbo.</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"><div>' + campo("local", "Endereço", b.local, null, "vazio = endereço da obra") + campo("bairro", "Bairro", b.bairro) + campo("municipio", "Município", b.municipio) + campo("uf", "Estado", b.uf, "60px", "MG") + "</div><div>" +
      campo("proprietario", "Proprietário", b.proprietario, null, "vazio = cliente da obra") + campo("rt", "Responsável técnico", b.rt, null, "vazio = o do cadastro da empresa") + campo("registro", "CREA ou CAU", b.registro, null, "vazio = o do cadastro da empresa") + "</div><div>" +
      campo("art", "ART ou RRT", b.art) + campo("data", "Data", b.data, "110px", "hoje") + campo("nota", "Nota no rodapé", b.nota) + "</div></div></fieldset>";
  }
  function daTela(raiz, base) {
    var P = AF(), o = {}; if (!P) return base; if (!raiz || !raiz.querySelector || !raiz.querySelector('[data-esf="bloco"]')) return base ? P.normalizar(base) : null; if (base) Object.keys(base).forEach(function (k) { if (k !== "dados") o[k] = base[k]; });
    ["escala"].concat(TEXTOS).forEach(function (k) { var e = raiz.querySelector('[data-esf="' + k + '"]'); if (e) o[k] = e.value; }); return P.normalizar(o);
  }
  function ligar(raiz) {
    if (!raiz || !raiz.querySelector) return false; var jg = raiz.querySelector('[data-arq="jogo"]'), bl = raiz.querySelector('[data-esf="bloco"]'); if (!bl) return false; function ver() { bl.style.display = jg && jg.value !== "escadas" ? "none" : ""; } if (jg) jg.addEventListener("change", ver); ver(); return true;
  }
  function htmlResultado(r) {
    var a = r.escadas, f = arr(a.conferencia); function li(q) { return "<li>" + esc(q.texto) + (q.fonte ? ' <span class="muted" style="font-size:12px">(' + esc(q.fonte) + ")</span>" : "") + (arr(q.ids).length ? ' <button type="button" class="btn ghost sm" data-esf-ver="' + esc(q.ids.join(",")) + '">Mostrar no 3D</button>' : "") + "</li>"; }
    function grupo(nv, tit) { var L = f.filter(function (q) { return q.nivel === nv; }); return L.length ? '<h4 style="margin:10px 0 4px">' + tit + '</h4><ul style="margin:0;padding-left:18px">' + L.map(li).join("") + "</ul>" : ""; }
    var ne = f.filter(function (q) { return q.nivel === "erro"; }).length, h = '<div data-esf="fim" style="max-height:70vh;overflow:auto;font-size:13px"><p style="margin:0 0 6px">' + (ne ? "<b>" + ne + (ne > 1 ? " pontos" : " ponto") + " para corrigir</b> antes de entregar." : "Nenhum ponto reprovado no que o programa mede. Veja abaixo o que depende de você.") + "</p>";
    h += grupo("erro", "Corrigir") + grupo("aviso", "Melhorar") + grupo("falta", "Falta preencher") + grupo("conferir", "Conferir");
    if (arr(r.avisos).length) h += '<h4 style="margin:10px 0 4px">Do desenho</h4><ul style="margin:0;padding-left:18px">' + r.avisos.map(function (t) { return li({ texto: t }); }).join("") + "</ul>";
    if (arr(a.quadro).length) h += '<h4 style="margin:10px 0 4px">Exigido e projeto</h4><table class="tabela" style="width:auto;text-align:left"><thead><tr><th style="text-align:left">Item</th><th style="text-align:left">Exigido</th><th style="text-align:left">Projeto</th><th style="text-align:left">Norma</th></tr></thead><tbody>' + a.quadro.map(function (l) { return "<tr>" + l.map(function (t) { return "<td>" + esc(t) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
    return h + "</div>";
  }
  function resultado(r, acoes) {
    var U = global.UI; if (!U || !U.modal || !r || !r.escadas) return false; acoes = acoes || {}; U.modal("Escadas e rampas: conferência", htmlResultado(r), [{ texto: "Fechar", classe: "primary", onClick: function () { U.fecharModal(); } }]);
    var cx = global.document && global.document.querySelector('[data-esf="fim"]'); if (cx) cx.addEventListener("click", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-esf-ver") && acoes.mostrar) { U.fecharModal(); acoes.mostrar(t.getAttribute("data-esf-ver").split(",")); } }); return true;
  }
  var EscFolhasUI = { html: html, daTela: daTela, ligar: ligar, resultado: resultado, _int: { htmlResultado: htmlResultado } };
  global.EscFolhasUI = EscFolhasUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EscFolhasUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
