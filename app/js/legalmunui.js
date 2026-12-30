/* =====================================================================
 * legalmunui.js — A PARTE DA PREFEITURA na tela "Gerar pranchas de arquitetura" (ES5). O motor é o js/legalmun.js; aqui só há campo, leitura e aviso.
 *
 *   LegalMunUI.html(legal)              o bloco "Prefeitura" (município, modalidade, campos do selo, calçada, documentos)
 *   LegalMunUI.daTela(raiz, base)       lê o bloco → o objeto `legal` da configuração da obra
 *   LegalMunUI.ligar(raiz)              mostra/esconde o bloco conforme o jogo e troca a lista de documentos
 *   LegalMunUI.barrar(r, nome, dados, tipo)   true = o arquivo passa do limite da prefeitura e NÃO deve ser baixado (fica em r.bloqueados)
 *   LegalMunUI.resultado(r, acoes)      a janela do fim: áreas, o que falta preencher, arquivos com o tamanho e o botão Reduzir
 * ⚠ Sem prefeitura escolhida nada muda: o jogo legal continua o de sempre, com o carimbo RA.
 * Teste: tools/test-legal-prefeitura.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function LM() { return global.LegalMun || (typeof require === "function" ? require("./legalmun.js") : null); }
  function DD() { return global.LegalMunDados || (typeof require === "function" ? require("./legalmundados.js") : null); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return v == null || !isFinite(v) ? "-" : Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function nv(v) { return v == null ? "" : String(v).replace(".", ","); }

  function campo(k, rot, val, larg, dica) { return '<label style="display:block;margin:2px 0">' + esc(rot) + ' <input data-leg="' + k + '" value="' + esc(val) + '" style="width:' + (larg || "100%") + '"' + (dica ? ' placeholder="' + esc(dica) + '"' : "") + "></label>"; }
  function htmlDocumentos(l) {
    var L = LM(), D = l.prefeitura ? L.documentos(l.prefeitura) : null; if (!D) return "";
    var h = '<label style="display:block">Tipo de pedido <select data-leg="documento" style="max-width:100%"><option value="">(escolha para ver a lista)</option>' + D.map(function (t) { return '<option value="' + esc(t.numero) + '"' + (txt(l.documento) === txt(t.numero) ? " selected" : "") + ">" + esc(t.numero + ". " + t.nome) + "</option>"; }).join("") + "</select></label>";
    return h + '<div data-leg="lista-docs">' + listaDocs(l) + "</div>";
  }
  /* O QUE O MODELO PEDE A MAIS (29/12/2026): banheiro sem janela em casa unifamiliar de Uberlândia só passa com laudo e ART da ventilação artificial. Entra no fim da lista,
     com a letra "+", porque NÃO é texto do Anexo I: é consequência do que está desenhado */
  function extras(l) {
    try { var I = global.IncAcsUI && global.IncAcsUI._ui, X = global.ExaustAuto, st = I && X ? I.estado() : null, q = global.EsqAutoUI && global.EsqAutoUI.contexto ? global.EsqAutoUI.contexto() : {}, pf = LM().perfil(l.prefeitura); if (!st || !pf) return []; return X.documentos({ estado: st, avaliarFam: I.avaliar(), municipio: pf.nome, uso: q.uso }); } catch (e) { return []; }
  }
  function listaDocs(l) {
    var L = LM(), t = null; arr(l.prefeitura ? L.documentos(l.prefeitura) : []).forEach(function (q) { if (txt(q.numero) === txt(l.documento)) t = q; }); if (!t) return "";
    t = { itens: t.itens.concat(extras(l)) };
    var tem = t.itens.filter(function (q) { return l.entregues && l.entregues[q.id]; }).length;
    return '<div class="muted" style="font-size:12px;margin:4px 0">' + tem + " de " + t.itens.length + " separados. Texto do Diário Oficial; os itens \"nos casos aplicáveis\" dependem da obra.</div>" +
      '<div style="max-height:240px;overflow:auto">' + t.itens.map(function (q) { return '<label style="display:block;margin:3px 0;padding-left:22px;text-indent:-22px"><input type="checkbox" data-leg-doc="' + esc(q.id) + '"' + (l.entregues && l.entregues[q.id] ? " checked" : "") + "> <b>" + esc(q.letra) + ")</b> " + esc(q.texto) + "</label>"; }).join("") + "</div>";
  }
  function html(legal, jogo) {
    var L = LM(), D = DD(); if (!L || !D) return "";
    var l = L.normalizar(legal), pf = L.perfil(l.prefeitura), P = D.PERFIS;
    var h = '<fieldset data-leg="bloco" style="grid-column:1/-1;border:1px solid var(--linha);border-radius:var(--raio-sm);padding:8px' + (jogo === "legal" ? "" : ";display:none") + '"><legend><b>Prefeitura</b></legend>' +
      '<label>Município <select data-leg="prefeitura"><option value="">(carimbo RA, sem selo de prefeitura)</option>' + Object.keys(P).map(function (k) { return '<option value="' + esc(k) + '"' + (l.prefeitura === k ? " selected" : "") + ">" + esc(P[k].nome) + "</option>"; }).join("") + "</select></label> " +
      '<div data-leg="dados" style="' + (pf ? "" : "display:none") + '">';
    var MD = pf ? pf.modalidades : (P[Object.keys(P)[0]] || {}).modalidades;
    h += '<div class="muted" style="font-size:12px;margin:4px 0">Folha A1 com o selo oficial. As áreas, os recuos e as taxas saem do modelo. O que ficar em branco aqui sai em branco no selo.</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px"><div>' +
      '<label>Modalidade <select data-leg="modalidade">' + arr(MD).map(function (m) { return '<option value="' + esc(m.id) + '"' + (l.modalidade === m.id ? " selected" : "") + ">" + esc(m.rotulo || m.nome) + "</option>"; }).join("") + "</select></label>" +
      campo("titulo", "Título", l.titulo, null, "ex.: Projeto arquitetônico residencial unifamiliar") + campo("local", "Local", l.local, null, "vazio = endereço da obra") +
      '<div style="display:flex;gap:8px">' + campo("lote", "Lote", l.lote, "70px") + campo("quadra", "Quadra", l.quadra, "70px") + "</div>" + campo("bairro", "Bairro", l.bairro) + "</div><div>" +
      campo("proprietario", "Proprietário", l.proprietario, null, "vazio = cliente da obra") + campo("projeto", "Autor do projeto", l.projeto, null, "vazio = responsável técnico") + campo("rt", "Responsável técnico", l.rt, null, "vazio = o do cadastro da empresa") + campo("desenho", "Desenho", l.desenho) + campo("data", "Data", l.data, "110px", "mês/ano") + "</div><div>" +
      campo("ruaLateral", "Rua lateral (situação)", l.ruaLateral) + campo("distanciaEsquina", "Distância até a esquina (m)", nv(l.distanciaEsquina), "70px") + campo("calcada", "Largura da calçada (m)", nv(l.calcada), "70px") + campo("faixaServico", "Faixa de serviço (m)", nv(l.faixaServico), "70px") + "</div><div>" +
      '<div class="muted" style="font-size:12px">Na calçada, medidas a partir da esquerda de quem olha o lote da rua:</div>' +
      '<div style="display:flex;gap:8px">' + campo("rebaixoDe", "Rebaixo de (m)", nv(l.rebaixoDe), "60px", "do portão") + campo("rebaixoAte", "até (m)", nv(l.rebaixoAte), "60px") + "</div>" + campo("lixeira", "Lixeira (m)", nv(l.lixeira), "70px") + campo("arvores", "Árvores (m; separe com ;)", arr(l.arvores).map(nv).join("; "), null, "ex.: 3; 9") +
      '<label style="display:block"><input type="checkbox" data-leg="assinaturaNativ"' + (l.assinaturaNativ ? " checked" : "") + "> Assinatura NativBIM no rodapé, fora do selo</label></div></div>" +
      '<details style="margin-top:6px"' + (l.documento ? " open" : "") + "><summary><b>Documentos para o protocolo</b></summary>" + htmlDocumentos(pf ? l : { prefeitura: Object.keys(P)[0], entregues: {} }) + "</details>";
    return h + "</div></fieldset>";
  }
  function daTela(raiz, base) {
    var L = LM(), o = {}, b = raiz && raiz.querySelector ? raiz.querySelector('[data-leg="prefeitura"]') : null; if (!L) return base;
    if (!b) return base ? L.normalizar(base) : null;
    ["prefeitura", "modalidade", "titulo", "local", "lote", "quadra", "bairro", "proprietario", "projeto", "rt", "desenho", "data", "ruaLateral", "distanciaEsquina", "calcada", "faixaServico", "rebaixoDe", "rebaixoAte", "lixeira", "documento"].forEach(function (k) { var e = raiz.querySelector('[data-leg="' + k + '"]'); if (e) o[k] = e.value; });
    var ar = raiz.querySelector('[data-leg="arvores"]'); if (ar) o.arvores = ar.value;
    var an = raiz.querySelector('[data-leg="assinaturaNativ"]'); o.assinaturaNativ = !!(an && an.checked);
    o.entregues = {}; Array.prototype.forEach.call(raiz.querySelectorAll("[data-leg-doc]"), function (e) { if (e.checked) o.entregues[e.getAttribute("data-leg-doc")] = true; });
    if (base && base.entregues) Object.keys(base.entregues).forEach(function (k) { if (!raiz.querySelector('[data-leg-doc="' + k + '"]')) o.entregues[k] = true; });   /* a marca de outro tipo de pedido não se perde ao trocar */
    if (base && base.nota) o.nota = base.nota;
    return L.normalizar(o);
  }
  function ligar(raiz) {
    if (!raiz || !raiz.querySelector) return false;
    var jg = raiz.querySelector('[data-arq="jogo"]'), bl = raiz.querySelector('[data-leg="bloco"]'), pf = raiz.querySelector('[data-leg="prefeitura"]'), dd = raiz.querySelector('[data-leg="dados"]'), sd = raiz.querySelector('[data-leg="documento"]'), ld = raiz.querySelector('[data-leg="lista-docs"]');
    if (!bl || !pf) return false;
    function ver() { bl.style.display = jg && jg.value !== "legal" ? "none" : ""; if (dd) dd.style.display = pf.value ? "" : "none"; }
    if (jg) jg.addEventListener("change", ver); pf.addEventListener("change", ver);
    var marcas = {}; function guarda() { Array.prototype.forEach.call(raiz.querySelectorAll("[data-leg-doc]"), function (e) { marcas[e.getAttribute("data-leg-doc")] = e.checked; }); }
    if (sd && ld) sd.addEventListener("change", function () { guarda(); ld.innerHTML = listaDocs({ prefeitura: pf.value, documento: sd.value, entregues: marcas }); });
    ver(); return true;
  }

  /* ------------------------------------------------------------ o limite de tamanho */
  function barrar(r, nome, dados, tipo, medido) {
    if (!r || !r.legal) return false;
    var c = LM().conferirArquivo(medido || dados, r.legal.perfil, nome); r.tamanhos = arr(r.tamanhos); r.tamanhos.push({ nome: nome, tipo: tipo, ok: c.ok, texto: c.texto, bytes: c.bytes });
    if (c.ok) return false;
    r.bloqueados = arr(r.bloqueados); r.bloqueados.push({ nome: nome, tipo: tipo, dados: dados }); return true;
  }
  function htmlResultado(r) {
    var a = r.legal.areas, li = function (t) { return "<li>" + esc(t) + "</li>"; }, f = arr(r.legal.conferencia);
    function grupo(nv0, tit) { var L = f.filter(function (q) { return q.nivel === nv0; }); return L.length ? "<h4 style=\"margin:10px 0 4px\">" + tit + "</h4><ul style=\"margin:0;padding-left:18px\">" + L.map(function (q) { return li(q.texto); }).join("") + "</ul>" : ""; }
    var h = '<div data-leg="resultado" style="max-height:70vh;overflow:auto;font-size:13px"><h4 style="margin:0 0 4px">Áreas do modelo</h4><table class="tabela" style="width:auto;min-width:min(520px,100%);text-align:left"><thead><tr><th style="text-align:left;padding-right:24px">Pavimento</th><th style="text-align:left;padding-right:24px">Fechada (m²)</th><th style="text-align:left;padding-right:24px">Aberta (m²)</th><th style="text-align:left;padding-right:24px">Total (m²)</th></tr></thead><tbody>' +
      a.pavimentos.map(function (p) { return "<tr><td>" + esc(p.nome) + (p.ambA.length ? '<div class="muted" style="font-size:12px">abertos: ' + esc(p.ambA.map(function (q) { return q.nome; }).join(", ")) + "</div>" : "") + "</td><td>" + br(p.fechada) + "</td><td>" + br(p.aberta) + "</td><td>" + br(p.total) + "</td></tr>"; }).join("") +
      "<tr><td><b>Total</b></td><td><b>" + br(a.fechada) + "</b></td><td><b>" + br(a.aberta) + "</b></td><td><b>" + br(a.total) + "</b></td></tr></tbody></table>" +
      "<p style=\"margin:6px 0\">Terreno " + br(a.terreno) + " m² · ocupação " + br(a.ocupacaoPct) + "% · permeável " + br(a.permeavelPct) + "%</p>";
    if (arr(r.tamanhos).length) h += '<h4 style="margin:10px 0 4px">Arquivos</h4><ul data-leg="arquivos" style="margin:0;padding-left:18px">' + r.tamanhos.map(function (t) { return "<li" + (t.ok ? "" : ' style="color:var(--perigo,#b3261e)"') + ">" + esc(t.texto) + "</li>"; }).join("") + "</ul>";
    h += grupo("erro", "Corrigir antes de protocolar") + grupo("falta", "Falta para protocolar") + grupo("aviso", "Avisos");
    if (arr(r.avisos).length) h += '<h4 style="margin:10px 0 4px">Do modelo</h4><ul style="margin:0;padding-left:18px">' + r.avisos.map(li).join("") + "</ul>";
    h += grupo("conferir", "Ainda a conferir com a prefeitura");
    return h + '<div data-leg="msg" class="muted" style="margin-top:8px"></div></div>';
  }
  /* o arquivo que passou do limite, menor: PDF = o mesmo desenho comprimido; DXF e DWG = gerado de novo com a hachura mais aberta (acoes.regerar) → Promise([{ nome, tipo, dados|null, ok, texto }]) */
  function reduzir(r, acoes) {
    var L = LM(), cp = (acoes && acoes.comprimir) || L.compressorDoNavegador(), fila = Promise.resolve(), out = [];
    arr(r.bloqueados).forEach(function (b) {
      fila = fila.then(function () { if (b.tipo === "pdf") return cp ? L.reduzirPdf(b.dados, cp) : null; return acoes && acoes.regerar ? acoes.regerar(b.tipo) : null; }).then(function (d) {
        var med = d && d.medir ? d.medir : d, dd = d && d.dados ? d.dados : d;
        if (!dd) { out.push({ nome: b.nome, tipo: b.tipo, dados: null, ok: false, texto: b.nome + ": não consegui reduzir." }); return; }
        var c = L.conferirArquivo(med, r.legal.perfil, b.nome); out.push({ nome: b.nome, tipo: b.tipo, dados: dd, ok: c.ok, texto: c.ok ? c.texto : b.nome + ": mesmo reduzido ficou com " + br(c.mb) + " MB, acima dos " + c.limiteMB + " MB. Troque o logotipo por uma imagem menor ou use um PDF por folha." });
      });
    });
    return fila.then(function () { return out; });
  }
  function resultado(r, acoes) {
    var U = global.UI; if (!U || !U.modal || !r || !r.legal) return false;
    var bt = [{ texto: "Fechar", classe: arr(r.bloqueados).length ? "ghost" : "primary", onClick: function () { U.fecharModal(); } }];
    if (arr(r.bloqueados).length) bt.push({ texto: "Reduzir", classe: "primary", onClick: function () {
      var m = global.document.querySelector('[data-leg="msg"]'); if (m) m.textContent = "Reduzindo…";
      reduzir(r, acoes).then(function (L) { var fica = []; L.forEach(function (q, i) { if (q.ok) acoes.baixar(q.nome, q.dados, q.tipo); else fica.push(r.bloqueados[i]); }); r.bloqueados = fica; if (m) m.textContent = L.map(function (q) { return q.texto; }).join(" "); }, function (e) { if (m) m.textContent = "Não consegui reduzir: " + (e && e.message ? e.message : e); });
    } });
    U.modal("Projeto para a prefeitura: conferência", htmlResultado(r), bt); return true;
  }

  var LegalMunUI = { html: html, daTela: daTela, ligar: ligar, barrar: barrar, reduzir: reduzir, resultado: resultado, _int: { htmlResultado: htmlResultado, listaDocs: listaDocs } };
  global.LegalMunUI = LegalMunUI;
  if (typeof module !== "undefined" && module.exports) module.exports = LegalMunUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
