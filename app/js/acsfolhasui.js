/* =====================================================================
 * acsfolhasui.js — A PARTE DA ACESSIBILIDADE na tela "Gerar pranchas" (ES5). O motor é o js/acsfolhas.js; aqui só há campo, leitura e a conferência do fim.
 *
 *   AcsFolhasUI.html(acs, jogo, outro)   o bloco "Acessibilidade" (escalas e campos do carimbo). `outro` = os campos do Bombeiro: o que já foi escrito lá não se digita de novo
 *   AcsFolhasUI.daTela(raiz, base)       lê o bloco → o objeto `acessibilidade` da configuração da obra
 *   AcsFolhasUI.ligar(raiz)              mostra/esconde o bloco conforme o jogo
 *   AcsFolhasUI.resultado(r, acoes)      a janela do fim: o que corrigir, o que falta e o quadro exigido x projeto; acoes.mostrar(ids) leva ao 3D
 * Teste: tools/test-acsfolhas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function AF() { return global.AcsFolhas || (typeof require === "function" ? require("./acsfolhas.js") : null); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var TEXTOS = ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro", "art", "data", "nota"];
  function campo(k, rot, val, larg, dica) { return '<label style="display:block;margin:2px 0">' + esc(rot) + ' <input data-acf="' + k + '" value="' + esc(val) + '" style="width:' + (larg || "100%") + '"' + (dica ? ' placeholder="' + esc(dica) + '"' : "") + "></label>"; }
  function html(acs, jogo, outro) {
    var P = AF(); if (!P) return ""; var b = P.normalizar(acs); if (!acs && outro) ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro"].forEach(function (k) { b[k] = txt(outro[k]); });
    function escala(k, L, atual, auto) { return '<select data-acf="' + k + '">' + (auto ? '<option value="">Automática</option>' : "") + L.map(function (e) { return '<option value="' + e + '"' + (atual === e ? " selected" : "") + ">1/" + e + "</option>"; }).join("") + "</select>"; }
    return '<fieldset data-acf="bloco" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px' + (jogo === "acessibilidade" ? "" : ";display:none") + '"><legend><b>Acessibilidade</b></legend>' +
      "<label>Escala da planta " + escala("escalaPlanta", P.ESC_PLANTA, b.escalaPlanta, true) + "</label> <label>Escala do banheiro " + escala("escalaBanheiro", P.ESC_BANHO, b.escalaBanheiro) + "</label>" +
      '<div class="muted" style="font-size:12px;margin:4px 0">Rota da cadeira de rodas, giros, vão das portas, banheiro acessível com todas as vistas, detalhes das peças e quadro de medidas saem do modelo. O que ficar em branco aqui sai em branco no carimbo.</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"><div>' + campo("local", "Endereço", b.local, null, "vazio = endereço da obra") + campo("bairro", "Bairro", b.bairro) + campo("municipio", "Município", b.municipio) + campo("uf", "Estado", b.uf, "60px", "MG") + "</div><div>" +
      campo("proprietario", "Proprietário", b.proprietario, null, "vazio = cliente da obra") + campo("rt", "Responsável técnico", b.rt, null, "vazio = o do cadastro da empresa") + campo("registro", "CREA ou CAU", b.registro, null, "vazio = o do cadastro da empresa") + "</div><div>" +
      campo("art", "ART ou RRT", b.art) + campo("data", "Data", b.data, "110px", "hoje") + campo("nota", "Nota no rodapé", b.nota) + "</div></div></fieldset>";
  }
  function daTela(raiz, base) {
    var P = AF(), o = {}; if (!P) return base; if (!raiz || !raiz.querySelector || !raiz.querySelector('[data-acf="bloco"]')) return base ? P.normalizar(base) : null; if (base) Object.keys(base).forEach(function (k) { if (k !== "dados") o[k] = base[k]; });
    ["escalaPlanta", "escalaBanheiro"].concat(TEXTOS).forEach(function (k) { var e = raiz.querySelector('[data-acf="' + k + '"]'); if (e) o[k] = e.value; }); return P.normalizar(o);
  }
  function ligar(raiz) {
    if (!raiz || !raiz.querySelector) return false; var jg = raiz.querySelector('[data-arq="jogo"]'), bl = raiz.querySelector('[data-acf="bloco"]'); if (!bl) return false; function ver() { bl.style.display = jg && jg.value !== "acessibilidade" ? "none" : ""; } if (jg) jg.addEventListener("change", ver); ver(); return true;
  }
  function htmlResultado(r) {
    var a = r.acessibilidade, f = arr(a.conferencia); function li(q) { return "<li>" + esc(q.texto) + (q.fonte ? ' <span class="muted" style="font-size:12px">(' + esc(q.fonte) + ")</span>" : "") + (arr(q.ids).length ? ' <button type="button" class="btn ghost sm" data-acf-ver="' + esc(q.ids.join(",")) + '">Mostrar no 3D</button>' : "") + "</li>"; }
    function grupo(nv, tit) { var L = f.filter(function (q) { return q.nivel === nv; }); return L.length ? '<h4 style="margin:10px 0 4px">' + tit + '</h4><ul style="margin:0;padding-left:18px">' + L.map(li).join("") + "</ul>" : ""; }
    var ne = f.filter(function (q) { return q.nivel === "erro"; }).length, h = '<div data-acf="fim" style="max-height:70vh;overflow:auto;font-size:13px"><p style="margin:0 0 6px">' + (ne ? "<b>" + ne + (ne > 1 ? " pontos" : " ponto") + " para corrigir</b> antes de entregar." : "Nenhum ponto reprovado no que o programa mede. Veja abaixo o que depende de você.") + "</p>";
    h += grupo("erro", "Corrigir") + grupo("aviso", "Melhorar") + grupo("falta", "Falta preencher") + grupo("conferir", "Conferir");
    if (arr(r.avisos).length) h += '<h4 style="margin:10px 0 4px">Do desenho</h4><ul style="margin:0;padding-left:18px">' + r.avisos.map(function (t) { return li({ texto: t }); }).join("") + "</ul>";
    if (arr(a.quadro).length) h += '<h4 style="margin:10px 0 4px">Exigido e projeto</h4><table class="tabela" style="width:auto;text-align:left"><thead><tr><th style="text-align:left">Item</th><th style="text-align:left">Exigido</th><th style="text-align:left">Projeto</th><th style="text-align:left">NBR 9050</th></tr></thead><tbody>' + a.quadro.map(function (l) { return "<tr>" + l.map(function (t) { return "<td>" + esc(t) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
    return h + "</div>";
  }
  function resultado(r, acoes) {
    var U = global.UI; if (!U || !U.modal || !r || !r.acessibilidade) return false; acoes = acoes || {}; U.modal("Projeto de acessibilidade: conferência", htmlResultado(r), [{ texto: "Fechar", classe: "primary", onClick: function () { U.fecharModal(); } }]);
    var cx = global.document && global.document.querySelector('[data-acf="fim"]'); if (cx) cx.addEventListener("click", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-acf-ver") && acoes.mostrar) { U.fecharModal(); acoes.mostrar(t.getAttribute("data-acf-ver").split(",")); } }); return true;
  }
  var AcsFolhasUI = { html: html, daTela: daTela, ligar: ligar, resultado: resultado, _int: { htmlResultado: htmlResultado } };
  global.AcsFolhasUI = AcsFolhasUI;
  if (typeof module !== "undefined" && module.exports) module.exports = AcsFolhasUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
