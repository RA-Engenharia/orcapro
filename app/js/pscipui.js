/* =====================================================================
 * pscipui.js — A PARTE DO CORPO DE BOMBEIROS na tela "Gerar pranchas" (ES5). O motor é o js/pscip.js; aqui só há campo, leitura e a conferência do fim.
 *
 *   PscipUI.html(bombeiro, jogo)      o bloco "Corpo de Bombeiros" (estado, situação, campos do carimbo)
 *   PscipUI.daTela(raiz, base)        lê o bloco → o objeto `bombeiro` da configuração da obra
 *   PscipUI.ligar(raiz, acoes)        mostra/esconde o bloco conforme o jogo; acoes.dados() abre os Dados da edificação
 *   PscipUI.resultado(r, acoes)       a janela do fim: classificação, medidas, o que falta, memória e os quadros-resumo (PDF A4)
 *   PscipUI.dadosDaObra()             os Dados da edificação (js/incacsui.js), lidos NA HORA de gerar
 * ⚠ A ocupação, a carga de incêndio e o resto da classificação NÃO se repetem aqui: moram em "Dados da edificação". Duas cópias do mesmo dado fariam a folha dizer uma coisa e o auditor outra.
 * Teste: tools/test-pscip.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function PS() { return global.Pscip || (typeof require === "function" ? require("./pscip.js") : null); }
  function DD() { return global.PscipDados || (typeof require === "function" ? require("./pscipdados.js") : null); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return v == null || !isFinite(v) ? "-" : Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  var UFS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"];
  var TEXTOS = ["obra", "local", "bairro", "municipio", "proprietario", "rt", "registro", "art", "data", "nota"];

  function dadosDaObra() { try { return global.IncAcsUI && global.IncAcsUI.lerDados ? global.IncAcsUI.lerDados() || {} : {}; } catch (e) { return {}; } }
  function resumo() {
    var d = dadosDaObra(), R = global.IncRegras, q = null; if (!d.divisao) return "Ocupação ainda não escolhida.";
    try { q = R.divisoes().filter(function (x) { return x.divisao === d.divisao; })[0]; } catch (e) { q = null; }
    return "Ocupação " + d.divisao + (q && q.descricao ? ": " + q.descricao : "") + ".";
  }
  function campo(k, rot, val, larg, dica) { return '<label style="display:block;margin:2px 0">' + esc(rot) + ' <input data-bom="' + k + '" value="' + esc(val) + '" style="width:' + (larg || "100%") + '"' + (dica ? ' placeholder="' + esc(dica) + '"' : "") + "></label>"; }
  function IE() { return global.IncEstados || (typeof require === "function" ? require("./incestados.js") : null); }
  function html(bombeiro, jogo, obra) {
    var P = PS(), D = DD(); if (!P || !D) return ""; var b = P.normalizar(bombeiro), uo = IE() ? IE().ufDe(obra) : "";
    if (uo && !(bombeiro && bombeiro.uf)) b.uf = uo;   /* ⚠ a obra é de outro estado: abrir em Minas geraria folha com a regra errada sem ninguém ver */
    var pf = P.perfil(b.uf);
    return '<fieldset data-bom="bloco" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px' + (jogo === "bombeiro" ? "" : ";display:none") + '"><legend><b>Corpo de Bombeiros</b></legend>' +
      '<label>Estado <select data-bom="uf">' + UFS.map(function (u) { return '<option value="' + u + '"' + (b.uf === u ? " selected" : "") + ">" + u + (D.PERFIS[u] ? "" : " (em preparação)") + "</option>"; }).join("") + "</select></label> " +
      '<label>Situação <select data-bom="situacao">' + arr((pf || D.PERFIS.MG).situacoes).map(function (s) { return '<option value="' + esc(s.id) + '"' + (b.situacao === s.id ? " selected" : "") + ">" + esc(s.nome) + "</option>"; }).join("") + "</select></label>" +
      '<div data-bom="estado-cx">' + (IE() ? IE().html(b.uf) : "") + "</div>" +
      '<div style="margin:6px 0"><span data-bom="resumo">' + esc(resumo()) + '</span> <button type="button" class="btn ghost sm" data-bom="dados">Dados da edificação</button></div>' +
      '<div class="muted" style="font-size:12px;margin:4px 0">Plantas em 1/100, quadros, legenda, rotas e detalhes saem do modelo. O que ficar em branco aqui sai em branco no carimbo.</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"><div>' + campo("obra", "Nome da edificação", b.obra, null, "vazio = nome da obra") + campo("local", "Endereço", b.local, null, "vazio = endereço da obra") + campo("bairro", "Bairro", b.bairro) + campo("municipio", "Município", b.municipio) + "</div><div>" +
      campo("proprietario", "Proprietário ou responsável pelo uso", b.proprietario, null, "vazio = cliente da obra") + campo("rt", "Responsável técnico", b.rt, null, "vazio = o do cadastro da empresa") + campo("registro", "CREA ou CAU", b.registro, null, "vazio = o do cadastro da empresa") + "</div><div>" +
      campo("art", "ART ou RRT", b.art) + campo("data", "Data", b.data, "110px", "hoje") + campo("nota", "Nota no rodapé", b.nota) + '<label style="display:block"><input type="checkbox" data-bom="detalhes"' + (b.semDetalhes ? "" : " checked") + "> Detalhes de instalação das peças do modelo</label></div></div></fieldset>";
  }
  function daTela(raiz, base) {
    var P = PS(), o = {}, u = raiz && raiz.querySelector ? raiz.querySelector('[data-bom="uf"]') : null; if (!P) return base; if (!u) return base ? P.normalizar(base) : null;
    if (base) Object.keys(base).forEach(function (k) { if (k !== "dados") o[k] = base[k]; });
    ["uf", "situacao"].concat(TEXTOS).forEach(function (k) { var e = raiz.querySelector('[data-bom="' + k + '"]'); if (e) o[k] = e.value; });
    var d = raiz.querySelector('[data-bom="detalhes"]'); if (d) o.semDetalhes = !d.checked; return P.normalizar(o);
  }
  function ligar(raiz, acoes) {
    if (!raiz || !raiz.querySelector) return false; var jg = raiz.querySelector('[data-arq="jogo"]'), bl = raiz.querySelector('[data-bom="bloco"]'), bt = raiz.querySelector('[data-bom="dados"]'), rs = raiz.querySelector('[data-bom="resumo"]'); if (!bl) return false;
    function ver() { bl.style.display = jg && jg.value !== "bombeiro" ? "none" : ""; if (rs) rs.textContent = resumo(); }
    var uf = raiz.querySelector('[data-bom="uf"]'), cx = raiz.querySelector('[data-bom="estado-cx"]'); if (uf && cx) uf.addEventListener("change", function () { cx.innerHTML = IE() ? IE().html(uf.value) : ""; });
    if (jg) jg.addEventListener("change", ver); if (bt) bt.addEventListener("click", function () { if (acoes && acoes.dados) acoes.dados(); }); bl.addEventListener("mouseenter", function () { if (rs) rs.textContent = resumo(); });
    ver(); return true;
  }

  /* ------------------------------------------------------------ o fim */
  function htmlResultado(r) {
    var b = r.bombeiro, K = b.classe, f = arr(b.conferencia); function li(q) { return "<li>" + esc(q.texto) + (q.fonte ? ' <span class="muted" style="font-size:12px">(' + esc(q.fonte) + ")</span>" : "") + (arr(q.ids).length ? ' <button type="button" class="btn ghost sm" data-bom-ver="' + esc(q.ids.join(",")) + '">Mostrar no 3D</button>' : "") + "</li>"; }
    function grupo(nv, tit) { var L = f.filter(function (q) { return q.nivel === nv; }); return L.length ? '<h4 style="margin:10px 0 4px">' + tit + '</h4><ul style="margin:0;padding-left:18px">' + L.map(li).join("") + "</ul>" : ""; }
    var h = '<div data-bom="fim" style="max-height:70vh;overflow:auto;font-size:13px"><p style="margin:0 0 6px"><b>' + esc(K.divisao) + "</b> " + esc(K.descricao) + " · " + br(K.area) + " m² · altura " + br(K.altura) + " m · população " + (K.populacao == null ? "a informar" : Math.ceil(K.populacao - 1e-9)) + "</p>" +
      '<table class="tabela" style="width:auto;min-width:min(560px,100%);text-align:left"><thead><tr><th style="text-align:left">Medida de segurança</th><th style="text-align:left">Exigida</th><th style="text-align:left">No modelo</th></tr></thead><tbody>' +
      b.medidas.filter(function (m) { return m.exige || m.projetada; }).map(function (m) { return "<tr><td>" + esc(m.nome) + "</td><td>" + (m.exige ? "sim" : "não") + "</td><td>" + (m.qtd ? m.qtd + (m.qtd > 1 ? " peças" : " peça") : (m.sem ? "à parte" : (m.id === "saidas" ? "sim" : "não"))) + "</td></tr>"; }).join("") + "</tbody></table>";
    h += grupo("erro", "Corrigir antes de protocolar") + grupo("falta", "Falta para protocolar") + grupo("conferir", "Conferir");
    if (arr(r.avisos).length) h += '<h4 style="margin:10px 0 4px">Do desenho</h4><ul style="margin:0;padding-left:18px">' + r.avisos.map(function (t) { return li({ texto: t }); }).join("") + "</ul>";
    if (arr(b.quadros).length) h += '<h4 style="margin:10px 0 4px">Quadros-resumo (IT 03, Anexo E.3)</h4><ul style="margin:0;padding-left:18px">' + b.quadros.map(function (q) { return "<li>" + esc(q.titulo) + (q.pendente ? '. <span class="muted">' + esc(q.pendente) + "</span>" : "") + "</li>"; }).join("") + "</ul>";
    return h + "</div>";
  }
  function resultado(r, acoes) {
    var U = global.UI; if (!U || !U.modal || !r || !r.bombeiro) return false; acoes = acoes || {};
    var bt = [{ texto: "Fechar", classe: "primary", onClick: function () { U.fecharModal(); } }];
    if (arr(r.bombeiro.quadros).length && acoes.quadros) bt.unshift({ texto: "Baixar quadros-resumo (A4)", classe: "ghost", onClick: function () { acoes.quadros(r); } });
    U.modal("Projeto para o Bombeiro: conferência", htmlResultado(r), bt);
    var cx = global.document && global.document.querySelector('[data-bom="fim"]'); if (cx) cx.addEventListener("click", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-bom-ver") && acoes.mostrar) { U.fecharModal(); acoes.mostrar(t.getAttribute("data-bom-ver").split(",")); } });
    return true;
  }
  var PscipUI = { html: html, daTela: daTela, ligar: ligar, resultado: resultado, dadosDaObra: dadosDaObra, resumo: resumo, _int: { htmlResultado: htmlResultado } };
  global.PscipUI = PscipUI;
  if (typeof module !== "undefined" && module.exports) module.exports = PscipUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
