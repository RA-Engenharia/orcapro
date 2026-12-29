/* =====================================================================
 * nativcalcui.js — JANELA ÚNICA dos motores de cálculo NATIV (padrão da casa): Dados · Cargas · Calcular ·
 * Resultados · Simulação · Detalhamento · Documentos. Só tela: a conta mora no motor de cada ferramenta.
 *
 *   NativCalcUI.abrir(ferramenta) com ferramenta = {
 *     id, titulo, dados:[campo], cargas:[campo], acoesDados:[{rotulo, fn(vals) → patch|{erro}}], acoesCargas:[…],
 *     entrada(vals) → e, calcular(e) → resultado (NativCalc), resumo(res) → html, detalhe(res) → html,
 *     cena(res) → cena do Nativ3D, figuras(res) → [{titulo, svg}], memorial(res) → opções do NativMemorial,
 *     aplicar(res, vals) → {ok, msg} }
 *   Opcionais: chave (prefixo do que fica salvo) · opcoes3d [[grupo, rótulo, ligado]] · legenda3d(res)
 *   MODO RESULTADO (o cálculo é de outra tela, ex.: assistente do galpão): resultado() → res pronto; velho() → mudou?;
 *     abas [chaves que aparecem]; extras [{rotulo, fn}] na aba Documentos. Sem o botão Calcular.
 *   campo = { k, rotulo, tipo:"num"|"sel"|"check"|"txt", un, padrao, opcoes:[[valor, rótulo]], ajuda, grupo, se(vals) → mostra? }
 *
 * ⚠ O resultado guarda a assinatura da entrada: mudou um dado, a janela avisa "desatualizado" até recalcular.
 * ===================================================================== */
(function (global) {
  "use strict";

  var ABAS = [["dados", "Dados"], ["cargas", "Cargas"], ["resultados", "Resultados"], ["simulacao", "Simulação"], ["detalhe", "Detalhamento"], ["docs", "Documentos"]];
  var CHAVE = "raerp:fundacoes:";
  var ABERTAS = {};

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra de status */ } }
  function fmt(v, n) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }

  /* f.semSalvar: a ferramenta cujos campos são os valores de UMA peça não pode reabrir com os números de outra */
  function lerSalvo(f) { if (f.semSalvar) return {}; try { return JSON.parse(global.localStorage.getItem((f.chave || CHAVE) + f.id) || "{}") || {}; } catch (e) { return {}; } }
  function salvar(f, vals) { if (f.semSalvar) return; try { global.localStorage.setItem((f.chave || CHAVE) + f.id, JSON.stringify(vals)); } catch (e) { /* armazenamento cheio: a tela segue */ } }
  function campos(f) { return (f.dados || []).concat(f.cargas || []); }
  function padroes(f) { var v = {}; campos(f).forEach(function (c) { v[c.k] = c.padrao != null ? c.padrao : (c.tipo === "check" ? false : ""); }); return v; }

  function htmlCampo(c, v) {
    var id = "nc-" + c.k, corpo;
    if (c.tipo === "check") return '<label class="nc-check"><input type="checkbox" data-nc-k="' + c.k + '"' + (v ? " checked" : "") + "> " + esc(c.rotulo) + "</label>";
    if (c.tipo === "sel") corpo = '<select id="' + id + '" data-nc-k="' + c.k + '">' + (typeof c.opcoes === "function" ? c.opcoes(v) : c.opcoes).map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(v) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
    else corpo = '<input id="' + id + '" data-nc-k="' + c.k + '" type="text" inputmode="' + (c.tipo === "num" ? "decimal" : "text") + '" value="' + esc(v) + '" placeholder="' + esc(c.ph || "") + '">';
    return '<div class="nc-campo"' + (c.largo ? ' style="grid-column:1/-1"' : "") + '><label for="' + id + '">' + esc(c.rotulo) + (c.un ? ' <span class="nc-un">' + esc(c.un) + "</span>" : "") + "</label>" + corpo + (c.ajuda ? '<small>' + esc(c.ajuda) + "</small>" : "") + "</div>";
  }
  function htmlGrupos(lista, vals) {
    var ordem = [], por = {};
    lista.forEach(function (c) { if (c.se && !c.se(vals)) return; var g = c.grupo || ""; if (!por[g]) { por[g] = []; ordem.push(g); } por[g].push(c); });
    return ordem.map(function (g) { return (g ? "<h4>" + esc(g) + "</h4>" : "") + '<div class="nc-grade">' + por[g].map(function (c) { return htmlCampo(c, vals[c.k]); }).join("") + "</div>"; }).join("");
  }
  function htmlAcoes(lista, prefixo) { return lista && lista.length ? '<p class="nc-acoes">' + lista.map(function (a, i) { return '<button type="button" class="btn ghost sm" data-nc-acao="' + prefixo + ":" + i + '">' + esc(a.rotulo) + "</button>"; }).join(" ") + "</p>" : ""; }

  function tabelaVerificacoes(res) {
    if (!res.verificacoes.length) return "";   /* sem conferência, o cabeçalho sozinho parece tabela que falhou ao carregar */
    var SIT = { ok: "OK", atencao: "RESSALVA", falha: "NÃO", pendente: "PENDENTE" };
    return '<table class="nc-tab"><thead><tr><th>Verificação</th><th>Exigido</th><th>Disponível</th><th></th></tr></thead><tbody>' + res.verificacoes.map(function (v) {
      return '<tr class="nc-' + v.sit + '"><td>' + esc(v.nome) + (v.obs ? "<small>" + esc(v.obs) + "</small>" : "") + "<small>" + esc([v.norma, v.item].filter(Boolean).join(" ")) + "</small></td>" +
        "<td>" + fmt(v.solicitante, Math.abs(v.solicitante) < 10 ? 3 : 1) + " " + esc(v.unidade) + "</td><td>" + fmt(v.resistente, Math.abs(v.resistente) < 10 ? 3 : 1) + "</td><td><b>" + SIT[v.sit] + "</b></td></tr>";
    }).join("") + "</tbody></table>";
  }
  function listaHtml(titulo, itens) { return itens && itens.length ? "<h4>" + esc(titulo) + "</h4><ul>" + itens.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : ""; }

  function abrir(f) {
    if (typeof document === "undefined") return null;
    if (ABERTAS[f.id]) fechar3d(ABERTAS[f.id]);
    var J = { f: f, vals: null, res: null, aba: "dados", visor: null, el: null };
    var salvo = lerSalvo(f), mig = f.migrar ? f.migrar(salvo) : null;
    /* dado salvo por versão anterior da ferramenta: a própria ficha converte e diz o que mudou */
    if (mig) { salvo = mig.valores; J.aviso = mig.aviso; }
    J.vals = padroes(f); Object.keys(salvo).forEach(function (k) { if (k in J.vals) J.vals[k] = salvo[k]; });
    var abas = f.abas ? ABAS.filter(function (a) { return f.abas.indexOf(a[0]) >= 0; }) : ABAS;
    if (f.resultado) J.res = f.resultado();
    var html = '<div class="nc" data-nc="' + esc(f.id) + '"><div class="nc-topo"><nav class="nc-abas">' + abas.map(function (a) { return '<button type="button" data-nc-aba="' + a[0] + '">' + esc((f.rotulos && f.rotulos[a[0]]) || a[1]) + "</button>"; }).join("") + "</nav>" +
      (f.resultado ? "" : '<button type="button" class="btn primary sm" data-nc-calcular>Calcular</button>') + '</div><div class="nc-situacao" data-nc-sit></div><div class="nc-corpo" data-nc-pag></div></div>';
    var JF = global.JanelasFlut, el = null;
    if (JF && JF.abrir) el = JF.abrir({ tipo: "nativcalc-" + f.id, id: "nativcalc-" + f.id, titulo: f.titulo, html: html, attrCorpo: "data-nc-caixa", attrFechar: "data-nc-fechar", largura: 760, aoFechar: function () { fechar3d(J); delete ABERTAS[f.id]; } });
    if (!el) {
      var velho = document.getElementById("nativcalc-" + f.id); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
      el = document.createElement("div"); el.id = "nativcalc-" + f.id; el.className = "nc-veu";
      el.innerHTML = '<div class="nc-caixa" role="dialog" aria-label="' + esc(f.titulo) + '"><div class="nc-cab"><strong>' + esc(f.titulo) + '</strong><button type="button" class="btn sm" data-nc-fechar>Fechar</button></div>' + html + "</div>";
      el.addEventListener("click", function (e) { if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-nc-fechar")) { fechar3d(J); delete ABERTAS[f.id]; if (el.parentNode) el.parentNode.removeChild(el); } });
      document.body.appendChild(el);
    }
    J.el = el; ABERTAS[f.id] = J;
    var raiz = el.querySelector("[data-nc]");
    raiz.addEventListener("click", function (e) { clique(J, e); });
    raiz.addEventListener("input", function (e) { mudou(J, e.target, "input"); });
    raiz.addEventListener("change", function (e) { mudou(J, e.target, "change"); });
    mostrar(J, f.resultado ? "resultados" : "dados");
    return J;
  }
  function q(J, sel) { return J.el.querySelector(sel); }
  function fechar3d(J) {
    if (J && J.olho) { J.olho.disconnect(); J.olho = null; }
    if (J && J.visor) { try { J.visor.destruir(); } catch (e) { /* já saiu */ } J.visor = null; }
  }

  function mudou(J, t, evento) {
    if (!t || !t.getAttribute) return;
    var k = t.getAttribute("data-nc-k");
    if (k) { J.vals[k] = t.type === "checkbox" ? !!t.checked : t.value;
      /* campo com aoMudar (ex.: escolher a peça) preenche os outros; o resultado que estava na tela é de antes */
      var cm = campos(J.f).filter(function (c) { return c.k === k && c.aoMudar; })[0];
      /* o select dispara "input" e "change": o preenchimento roda só no "change" */
      if (cm) { if (evento === "change") { var novo = cm.aoMudar(J.vals) || {}; Object.keys(novo).forEach(function (n) { J.vals[n] = novo[n]; }); J.res = null; salvar(J.f, J.vals); mostrar(J, J.aba); } return; }
      salvar(J.f, J.vals); situacao(J); if ((t.tagName === "SELECT" || t.type === "checkbox") && campos(J.f).some(function (c) { return c.se; })) mostrar(J, J.aba); return; }
    var o = t.getAttribute("data-nc-3d"); if (o && J.visor) J.visor.opcao(o, !!t.checked);
  }
  function entradaAtual(J) { try { return J.f.entrada(J.vals); } catch (e) { return null; } }
  function velho(J) { if (J.f.velho) return !!(J.res && J.f.velho()); var NC = global.NativCalc; return !!(J.res && NC && NC.desatualizado(J.res, entradaAtual(J))); }
  function situacao(J) {
    var el = q(J, "[data-nc-sit]"); if (!el) return;
    var r = J.res;
    if (!r) { el.innerHTML = '<span class="nc-pill" style="background:#66707b">Sem cálculo</span>'; return; }
    if (!r.ok) { el.innerHTML = '<span class="nc-pill" style="background:#d93025">Não calculou</span> ' + esc(r.motivo); return; }
    el.innerHTML = '<span class="nc-pill" style="background:' + r.cor + '">' + esc(r.situacao) + "</span>" + (velho(J) ? ' <span class="nc-pill nc-velho">DESATUALIZADO — os dados mudaram: calcule de novo</span>' : "");
  }

  function calcular(J) {
    var e = entradaAtual(J);
    J.res = e ? J.f.calcular(e) : { ok: false, motivo: "Confira os dados informados." };
    fechar3d(J);
    mostrar(J, J.res.ok ? "resultados" : "dados");
    if (!J.res.ok) status(J.res.motivo);
  }

  /* aviso da própria ferramenta no alto dos Dados (html já escapado por ela) */
  function avisoDados(f) { var t = ""; try { t = f.avisoDados ? f.avisoDados() : ""; } catch (e) { t = ""; } return t ? '<p class="nc-erro" data-nc-aviso>' + t + "</p>" : ""; }

  function mostrar(J, aba) {
    J.aba = aba; fechar3d(J);
    var f = J.f, pag = q(J, "[data-nc-pag]"), r = J.res, ok = r && r.ok, h = "";
    [].forEach.call(J.el.querySelectorAll("[data-nc-aba]"), function (b) { b.className = b.getAttribute("data-nc-aba") === aba ? "ativa" : ""; });
    var semCalc = '<p class="nc-vazio">' + (f.resultado ? esc((r && r.motivo) || "Rode o cálculo da ferramenta e abra esta janela de novo.") : "Preencha as abas <b>Dados</b> e <b>" + esc((f.rotulos && f.rotulos.cargas) || "Cargas") + "</b> e clique em <b>Calcular</b>.") + "</p>";
    if (aba === "dados") h = avisoDados(f) + (J.aviso ? '<p class="nc-erro">' + esc(J.aviso) + "</p>" : "") + htmlAcoes(f.acoesDados, "dados") + htmlGrupos(f.dados, J.vals) + (r && !r.ok ? '<p class="nc-erro">' + esc(r.motivo) + "</p>" : "");
    else if (aba === "cargas") h = htmlAcoes(f.acoesCargas, "cargas") + htmlGrupos(f.cargas, J.vals);
    else if (aba === "resultados") h = ok ? (f.resumo ? f.resumo(r) : "") + tabelaVerificacoes(r) + listaHtml("Pendências", r.pendencias) + listaHtml("Avisos", r.avisos) + listaHtml("Premissas", r.premissas.map(function (p) { return p.nome + ": " + p.valor; })) : semCalc;
    else if (aba === "simulacao") h = ok ? '<div class="nc-3dbar">' + opcoes3d(f).map(function (o) { return '<label><input type="checkbox" data-nc-3d="' + o[0] + '"' + (o[2] ? " checked" : "") + "> " + o[1] + "</label>"; }).join("") + '<button type="button" class="btn ghost sm" data-nc-montar>Ver a execução</button></div><div class="nc-3d" data-nc-visor></div>' + (f.legenda3d ? f.legenda3d(r) : "") : semCalc;
    else if (aba === "detalhe") h = ok ? (f.figuras ? f.figuras(r).map(function (x) { return '<figure class="nc-fig">' + x.svg + "<figcaption>" + esc(x.titulo) + "</figcaption></figure>"; }).join("") : "") + (f.detalhe ? f.detalhe(r) : "") : semCalc;
    else if (aba === "docs") h = ok ? '<p>' + esc(f.docsTexto || "Memorial com premissas, verificações (com norma e fonte), desenhos e tabela de aço.") + '</p><p><label>Obra <input type="text" data-nc-obra></label> <label>Responsável <input type="text" data-nc-rt></label> <label>CREA <input type="text" data-nc-crea></label></p><p><button type="button" class="btn primary sm" data-nc-memorial>Abrir o memorial (imprimir / PDF)</button>' + (f.aplicar ? ' <button type="button" class="btn ghost sm" data-nc-aplicar>' + esc(f.aplicarRotulo || "Levar para o modelo 3D") + "</button>" : "") + (f.extras || []).map(function (x, i) { return ' <button type="button" class="btn ghost sm" data-nc-extra="' + i + '">' + esc(x.rotulo) + "</button>"; }).join("") + "</p>" : semCalc;
    pag.innerHTML = h;
    situacao(J);
    if (aba === "simulacao" && ok) abrir3d(J);
  }

  var OPC3D = [["concreto", "Transparente", true], ["armadura", "Armadura", true], ["solo", "Solo", true], ["pressao", "Pressão", true], ["cargas", "Cargas", true]];
  function opcoes3d(f) { return f.opcoes3d || OPC3D; }

  function abrir3d(J) {
    var host = q(J, "[data-nc-visor]"); if (!host) return;
    function montar() {
      if (J.aba !== "simulacao" || !host.parentNode) return;
      /* o 3D ocupa o que sobra da janela (no BIM ela não passa do palco): sem isto a cena saía cortada embaixo; e cresce
         junto quando a pessoa maximiza ou puxa o canto */
      var corpo = J.el.querySelector("[data-nc-caixa]") || J.el.querySelector(".nc-caixa");
      function medir(rolar) {
        if (!corpo) return;
        var fundo = Math.min(corpo.getBoundingClientRect().bottom, global.innerHeight), sobra = fundo - host.getBoundingClientRect().top - 14, alt = Math.round(Math.max(240, Math.min(620, sobra)));
        if (Math.abs(alt - parseInt(host.style.height || 0, 10)) > 2) host.style.height = alt + "px";
        if (rolar && sobra < alt) corpo.scrollTop += alt - sobra;
      }
      medir(true);
      if (corpo && global.ResizeObserver) { J.olho = new global.ResizeObserver(function () { medir(false); }); J.olho.observe(corpo); }
      J.visor = global.Nativ3D.montar(host, J.f.cena(J.res));
      if (J.visor) { var tem = J.visor.info().grupos; [].forEach.call(J.el.querySelectorAll("[data-nc-3d]"), function (c) { var n = c.getAttribute("data-nc-3d"); if (!c.checked && n !== "concreto") J.visor.opcao(n, false); if (n !== "concreto" && tem.indexOf(n) < 0) c.parentNode.style.display = "none"; }); }
    }
    if (global.Nativ3D) { montar(); return; }
    host.textContent = "Carregando o 3D…";
    var n = 0, t = setInterval(function () { if (global.Nativ3D) { clearInterval(t); host.textContent = ""; montar(); } else if (++n > 100) { clearInterval(t); host.textContent = "O 3D não carregou. Feche e abra a janela de novo."; } }, 100);
  }

  function abrirDoc(html, nome) {
    var w = null; try { w = global.open("", "_blank"); } catch (e) { w = null; }
    if (w && w.document) { w.document.open(); w.document.write(html + "<script>setTimeout(function(){try{window.print()}catch(e){}},700)<\/script>"); w.document.close(); return; }
    try { var b = new global.Blob([html], { type: "text/html" }), u = global.URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = nome; a.click(); setTimeout(function () { global.URL.revokeObjectURL(u); }, 4000); } catch (e2) { status("Não consegui abrir o memorial: " + (e2 && e2.message)); }
  }

  function clique(J, e) {
    var t = e.target && e.target.closest ? e.target.closest("button") : e.target; if (!t || !t.getAttribute) return;
    var aba = t.getAttribute("data-nc-aba"); if (aba) { mostrar(J, aba); return; }
    if (t.hasAttribute("data-nc-calcular")) { calcular(J); return; }
    if (t.hasAttribute("data-nc-montar")) { if (J.visor) J.visor.montagem(); return; }
    var ac = t.getAttribute("data-nc-acao");
    if (ac) {
      var p = ac.split(":"), lista = p[0] === "dados" ? J.f.acoesDados : J.f.acoesCargas, a = lista[+p[1]], out = a.fn(J.vals) || {};
      if (out.erro) { status(out.erro); var pag = q(J, "[data-nc-pag]"); var m = document.createElement("p"); m.className = "nc-erro"; m.textContent = out.erro; pag.insertBefore(m, pag.firstChild); return; }
      Object.keys(out.valores || {}).forEach(function (k) { J.vals[k] = out.valores[k]; });
      salvar(J.f, J.vals); mostrar(J, J.aba);
      if (out.msg) { var p2 = q(J, "[data-nc-pag]"), ok = document.createElement("p"); ok.className = "nc-nota"; ok.textContent = out.msg; p2.insertBefore(ok, p2.firstChild); }
      return;
    }
    if (t.hasAttribute("data-nc-memorial")) {
      if (velho(J)) { status("Os dados mudaram: calcule de novo antes do memorial."); return; }
      if (J.f.podeMemorial && !J.f.podeMemorial()) return;   /* trava de licença da ferramenta que calculou */
      var M = global.NativMemorial, o = J.f.memorial(J.res), v = function (s) { var x = q(J, s); return x ? x.value : ""; };
      o.resultado = J.res; o.obra = { nome: v("[data-nc-obra]") }; o.responsavel = { nome: v("[data-nc-rt]"), crea: v("[data-nc-crea]") }; o.data = new Date().toLocaleDateString("pt-BR");
      var g = M.gerar(o); if (!g.ok) { status(g.motivo); return; }
      abrirDoc(g.html, "memorial-" + J.f.id + ".html"); return;
    }
    var ex = t.getAttribute("data-nc-extra");
    if (ex != null) { if (velho(J)) { status("Os dados mudaram: calcule de novo antes."); return; } J.f.extras[+ex].fn(); return; }
    if (t.hasAttribute("data-nc-aplicar")) {
      if (velho(J)) { status("Os dados mudaram: calcule de novo antes de levar para o modelo."); return; }
      var r = J.f.aplicar(J.res, J.vals); status(r.msg);
      var pg = q(J, "[data-nc-pag]"), n = document.createElement("p"); n.className = r.ok ? "nc-nota" : "nc-erro"; n.textContent = r.msg; pg.appendChild(n);
    }
  }

  var NativCalcUI = { abrir: abrir, aberta: function (id) { return ABERTAS[id] || null; } };
  global.NativCalcUI = NativCalcUI;
  if (typeof module !== "undefined" && module.exports) module.exports = NativCalcUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
