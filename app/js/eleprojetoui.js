/* =====================================================================
 * eleprojetoui.js — O CLIQUE "PROJETO ELÉTRICO COMPLETO" e a FITA Instalações › Elétrica (Elétrica v2, lote L6, 07/11/2026)
 *
 *   ele-projeto         Projeto elétrico completo: calcula as duas opções de traçado (pelo teto e pela parede), mostra as duas lado a lado e aplica a escolhida:
 *                       pontos + ligação da iluminação + circuitos + quadro + eletrodutos + auditoria, UM lote (Ctrl+Z)
 *                       e o relatório na tela, com "Gerar documentos" e "Mostrar fiação"
 *   ele-m-caixa         abre a biblioteca SÓ nas caixas, placas e tampas ele-*
 *   ele-m-aparelhos     abre a biblioteca SÓ nos aparelhos que pedem ponto e nas luminárias
 *   ele-ilum            Ligação da iluminação (o painel do js/eletilumui.js) no ambiente selecionado
 *   ele-aparelho-ponto  chave "Aparelho cria ponto" (EleAparelhos.cfg.auto)
 *   ele-fiacao          chave "Mostrar fiação" (EleFiacao3D)
 * A fita é reagrupada em js/bimfita.js (ABA_INSTALACOES): Modelar · Projeto inteligente · Dimensionar · Documentos · Ver. Nenhum id foi removido.
 * ES5, IIFE, global.EleProjetoUI.
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = typeof document !== "undefined" ? document : null;
  function arr(a) { return Array.isArray(a) ? a : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function f1(v) { var x = Number(v); return isFinite(x) ? x.toFixed(1).replace(".", ",") : "—"; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  var TRANCADA = "O projeto elétrico faz parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
  function liberada() { try { var D = global.BimDisciplinas; return !(D && typeof D.trancada === "function" && D.trancada("eletrica")); } catch (e) { return true; } }
  function lerChave(k) { try { var t = global.localStorage && global.localStorage.getItem(k); return t ? JSON.parse(t) || {} : {}; } catch (e) { return {}; } }
  function criterios() { var a = lerChave("raerp:bim:eletrica-criterios"), b = (function () { var EC = global.EleCircuitos, ob = ""; try { ob = String((global.Gestao && global.Gestao._bimSel) || ""); } catch (e0) {} return EC && EC.criteriosGravados ? EC.criteriosGravados(ob) : lerChave("raerp:bim:eletrica-circuitos-criterios"); })(), o = {}, k; for (k in a) o[k] = a[k]; for (k in b) o[k] = b[k]; if (global.EleAparelhos && global.EleAparelhos.noCriterio) global.EleAparelhos.noCriterio(o); else if (global.EleAparelhos && global.EleAparelhos.cfg && global.EleAparelhos.cfg.mobiliario === false) o.mobiliario = false; return o; }
  function avaliar() { var B = global.BIM; return B && B.familiaAvaliar ? function (f, t, i) { return B.familiaAvaliar(f, t, i); } : null; }

  function janela(titulo, html) {
    if (!doc) return null;
    /* JANELAS (16/11/2026): janela FLUTUANTE do gerenciador único (js/janflut.js) — sem véu, encostada à direita,
       arrastável, minimiza/maximiza/destaca; "Mostrar no 3D" a minimiza. O código abaixo fica só de reserva. */
    var JF = global.JanelasFlut; if (JF && JF.abrir) { var jn = JF.abrir({ tipo: "ele-proj", id: "ele-proj-modal", titulo: titulo, html: html, attrCorpo: "", attrFechar: "data-ele-proj-fechar", largura: 600 }); if (jn) jn.addEventListener("click", function (e) { var t = e.target; if (!t || !t.hasAttribute) return; if (t.hasAttribute("data-ele-proj-docs")) { JF.fechar(jn); if (global.EleDocumentosUI && global.EleDocumentosUI.abrir) global.EleDocumentosUI.abrir(); return; } if (t.hasAttribute("data-ele-proj-fiacao")) { mostrarFiacao(true); t.textContent = "Fiação ligada"; } }); if (jn) return jn; }
    var velho = doc.getElementById("ele-proj-modal"); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
    var ov = doc.createElement("div"); ov.id = "ele-proj-modal";
    ov.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
    ov.innerHTML = '<div role="dialog" aria-label="' + esc(titulo) + '" style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:900px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + esc(titulo) + '</strong><button type="button" data-ele-proj-fechar class="btn sm">Fechar</button></div>' + html + "</div>";
    function fecha() { if (ov.parentNode) ov.parentNode.removeChild(ov); doc.removeEventListener("keydown", aoEsc, true); }
    function aoEsc(e) { if (e && (e.key === "Escape" || e.keyCode === 27)) fecha(); }
    ov.addEventListener("click", function (e) {
      var t = e.target; if (!t) return;
      if (t === ov || (t.hasAttribute && t.hasAttribute("data-ele-proj-fechar"))) { fecha(); return; }
      if (t.hasAttribute && t.hasAttribute("data-ele-proj-docs")) { fecha(); if (global.EleDocumentosUI && global.EleDocumentosUI.abrir) global.EleDocumentosUI.abrir(); return; }
      if (t.hasAttribute && t.hasAttribute("data-ele-proj-fiacao")) { mostrarFiacao(true); t.textContent = "Fiação ligada"; return; }
    });
    doc.addEventListener("keydown", aoEsc, true);
    doc.body.appendChild(ov);
    return ov;
  }

  function mostrarFiacao(on) {
    var F = global.EleFiacao3D; if (!F) { status("A fiação em 3D não carregou."); return false; }
    var r = on === undefined ? F.alternar() : F.ligar(!!on);
    try { if (global.BimRibbon && global.BimRibbon.setAtivo) global.BimRibbon.setAtivo("ele-fiacao", !!F.ligada()); } catch (e) {}
    status(F.ligada() ? "Fiação elétrica em 3D: ligada (fios com a bitola e a cor do projeto dentro do eletroduto)." : "Fiação elétrica em 3D: desligada.");
    return r;
  }

  function relatorioHtml(res, aplicado) {
    var r = res.relatorio || {}, t = r.pontosPorTipo || {}, q = r.quadro, mq = q && q.montado, d = r.demanda || {}, au = r.auditoria || {}, ci = r.circuitos || {};
    var linhasAmb = arr(r.porAmbiente).map(function (a) { return "<tr><td>" + esc(a.nome) + "</td><td>" + a.luz + "</td><td>" + a.interruptor + "</td><td>" + a.tug + "</td><td>" + (a.tue + (a.ld || 0)) + "</td></tr>"; }).join("");
    var pend = arr(res.pendencias).filter(function (p, i, L) { return L.indexOf(p) === i; });
    return '<div data-ele-proj="relatorio">' +
      "<p>" + (aplicado ? "<b>Projeto elétrico gerado</b> num lote só — <b>Ctrl+Z</b> desfaz tudo." : (res.lote ? "<b>Não foi possível aplicar</b> o lote no editor." : "<b>Nada a mudar:</b> o projeto elétrico do modelo já está completo (rodar de novo não duplica).")) + "</p>" +
      '<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px" data-ele-proj="pontos"><thead><tr><th>Ambiente</th><th>Luz</th><th>Interruptor</th><th>TUG</th><th>TUE / ligação direta</th></tr></thead><tbody>' + linhasAmb +
      '<tr><td><b>Total</b></td><td><b>' + (t.luz || 0) + "</b></td><td><b>" + (t.interruptor || 0) + "</b></td><td><b>" + (t.tug || 0) + "</b></td><td><b>" + ((t.tue || 0) + (t.ld || 0)) + "</b></td></tr></tbody></table>" +
      "<p><b>Circuitos:</b> " + (ci.total || 0) + " (" + (ci.luz || 0) + " de iluminação, " + (ci.tug || 0) + " de tomadas, " + (ci.tue || 0) + " de uso específico) · <b>DR</b> " + (ci.dr || 0) + " · <b>eletrodutos</b> " + f1(r.eletrodutosMetros) + " m" + (res.tracado ? ", traçados " + (res.tracado === "parede" ? "pela parede" : "pelo teto") : "") + "</p>" +
      "<p><b>Quadro:</b> " + (q ? esc(q.id) + " — " + (q.modelo ? q.modelo.espacos + " módulos, " + esc(q.modelo.material) + " de " + esc(q.modelo.instalacao) : "") + (mq ? " · montado com " + mq.disjuntores + " disjuntor(es), " + mq.dr + " DR, " + mq.dps + " DPS" + (r.dps && r.dps.classe && mq.dps ? " classe " + esc(r.dps.classe) : "") + " e o geral" : "") : "sem quadro") + "</p>" +
      "<p><b>Demanda</b> " + f1(d.demanda_kVA) + " kVA (carga instalada " + f1(d.instalada_kW) + " kW) · <b>padrão de entrada</b> " + (r.entrada ? "faixa " + esc(r.entrada.faixa) + ", disjuntor " + r.entrada.disjuntor_A + " A" : "não verificado") + (d.tipo ? " (fornecimento tipo " + esc(d.tipo) + ", CEMIG ND-5.1)" : "") + "</p>" +
      "<p><b>Auditoria:</b> pontos " + (au.pontos ? au.pontos.erros + " erro(s), " + au.pontos.avisos + " aviso(s)" : "—") + " · circuitos " + (au.circuitos ? au.circuitos.erros + " erro(s), " + au.circuitos.avisos + " aviso(s)" : "—") + "</p>" +
      (pend.length ? '<h4 style="margin:8px 0 4px;color:#a00">Pendências (' + pend.length + ')</h4><ul style="margin:0 0 0 18px;padding:0" data-ele-proj="pendencias">' + pend.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "") +
      '<p style="font-size:12px;margin-top:6px">NBR 5410:2004, versão corrigida de 2008. Demanda e entrada: CEMIG ND-5.1.</p>' +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-ele-proj-docs>Gerar documentos</button><button type="button" class="btn sm" data-ele-proj-fiacao>Mostrar fiação</button></div></div>';
  }

  /* ================================================================= A ESCOLHA DO TRAÇADO (29/12/2026, pedido #244: "trazer 2 opções")
     O clique faz a conta das duas (js/eleopcoes.js) sem mexer no modelo, mostra lado a lado e só aplica a que a pessoa confirmar — um lote, um Ctrl+Z. Pré-marcada (marcadaDe): a indicada;
     no projeto já traçado, a que ele usa (o projeto pronto nunca troca de traçado sozinho). ⚠ A conta leva segundos num projeto grande: vai em duas partes, com o recado do que está sendo feito. */
  function precoBase(cod) {   /* o preço da base carregada, sem inventar: sem base ou sem preço, null (a tela diz o que falta) */
    var b = null; try { b = global.Bases && global.Bases.obter ? global.Bases.obter("SINAPI", cod) : null; } catch (e) { b = null; }
    try { if (!b && global.Sinapi && global.Sinapi.obter) b = global.Sinapi.obter(cod); } catch (e1) { b = null; }
    return b && Number(b.custoUnitario) > 0 ? Number(b.custoUnitario) : null;
  }
  function f2(v) { var x = Number(v); return isFinite(x) ? x.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "—"; }
  var FALA = { teto: "Cada tomada desce do teto por um corte em pé na parede.", parede: "A tomada é puxada da vizinha por um corte deitado na parede, ou desce ao lado da janela ou porta e entra na caixa em diagonal. Só em parede de vedação, nunca em bloco estrutural, e só onde gasta menos eletroduto que descer do teto." };
  /* a opção que vem marcada. ⚠ O projeto pronto fica na que ele usa; o novo vai na indicada (29/12/2026: vinha sempre "pelo teto", e quem só clicava em Aplicar levava a opção mais cara
     mesmo com a janela indicando a parede). Opção que não pôde ser calculada não se marca */
  function marcadaDe(r) {
    function ok(id) { return !!(id && r[id] && r[id].ok); }
    var ind = r.indicada && r.indicada.id;
    return ok(r.atual) ? r.atual : (ok(ind) ? ind : (ok("teto") ? "teto" : "parede"));
  }
  function escolhaHtml(r) {
    var marcada = marcadaDe(r), a = r.teto.m, b = r.parede.m, X = [r.teto, r.parede], ci = r.indicada || {};
    function erros(x) { var u = (x.res && x.res.auditoria) || {}; return (u.pontos ? u.pontos.erros : 0) + (u.circuitos ? u.circuitos.erros : 0); }
    function lin(rot, f, dica) { return "<tr" + (dica ? ' title="' + esc(dica) + '"' : "") + "><td>" + rot + "</td>" + [a, b].map(function (m) { return '<td class="num" style="text-align:right">' + (m ? f(m) : "—") + "</td>"; }).join("") + "</tr>"; }
    function m1(k) { return function (m) { return f1(m[k]) + " m"; }; }
    var custo = a && b && a.custo && b.custo && (a.custo.completo || b.custo.completo || a.custo.total > 0), falta = custo ? a.custo.semPreco.concat(b.custo.semPreco).filter(function (t, i, L) { return L.indexOf(t) === i; }) : [];
    var P = (r.parede.res && r.parede.res.parede) || null, su = arr(P && P.semUso), st = arr(P && P.semTipo);
    return '<div data-ele-proj="escolha">' +
      "<p>Os pontos, os circuitos e o quadro são os mesmos. Muda o caminho do eletroduto até as tomadas. Nada foi aplicado ainda.</p>" +
      (r.atual ? '<p data-ele-proj="atual">Este projeto já está traçado <b>' + (r.atual === "parede" ? "pela parede" : "pelo teto") + "</b>. Trocar refaz os eletrodutos que o sistema traçou, também os que você ajustou depois; os que você desenhou ficam.</p>" : "") +
      '<div role="radiogroup" aria-label="Traçado dos eletrodutos" style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">' + X.map(function (x) {
        return '<label style="flex:1 1 220px;border:1px solid var(--linha,#c9d2dc);border-radius:8px;padding:8px 10px;cursor:' + (x.ok ? "pointer" : "not-allowed") + '"><input type="radio" name="ele-proj-tracado" value="' + x.id + '"' + (x.id === marcada ? " checked" : "") + (x.ok ? "" : " disabled") + "> <b>" + esc(x.nome) + "</b>" +
          (ci.id === x.id ? ' <span class="pill regime-des" data-ele-proj-indicada="' + x.id + '">Indicada</span>' : "") + '<br><span style="font-size:12px">' + esc(x.ok ? FALA[x.id] : "Não calculada: " + x.motivo) + "</span></label>";
      }).join("") + "</div>" +
      '<p data-ele-proj="motivo"><b>' + (ci.id === "parede" ? "Indicada: pela parede." : "Indicada: pelo teto.") + "</b> " + esc(ci.motivo || "") + "</p>" +
      '<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px" data-ele-proj="opcoes"><thead><tr><th></th><th class="num" style="text-align:right">Pelo teto</th><th class="num" style="text-align:right">Pela parede</th></tr></thead><tbody>' +
      lin("Eletroduto", m1("eletroduto"), "Metros de eletroduto do projeto inteiro, com as curvas") +
      lin("Cabo", m1("cabo"), "Metros de cabo de todos os circuitos e do alimentador") +
      lin("Corte na parede, em pé", m1("corteVertical")) + lin("Corte na parede, deitado", m1("corteHorizontal")) +
      ((a && a.semCorte > 0) || (b && b.semCorte > 0) ? lin("Na parede sem cortar", m1("semCorte"), "Drywall e furo do bloco estrutural") : "") +
      lin("Tomadas ligadas pela parede", function (m) { return String(m.ligacoesParede); }) +
      lin("Curvas", function (m) { return String(m.curvas); }) + lin("Caixas", function (m) { return String(m.caixas); }) +
      lin("Caixa mais cheia", function (m) { return m.bocas + " eletroduto(s)"; }, "O maior número de eletrodutos chegando na mesma caixa") +
      lin("Maior queda de tensão", function (m) { return f2(m.queda) + " %" + (m.quedaCircuito ? " (" + esc(m.quedaCircuito) + ")" : ""); }) +
      '<tr><td>Erros na auditoria</td><td class="num" style="text-align:right">' + (r.teto.ok ? erros(r.teto) : "—") + '</td><td class="num" style="text-align:right">' + (r.parede.ok ? erros(r.parede) : "—") + "</td></tr>" +
      (custo ? lin("<b>Custo do que muda</b>", function (m) { return "<b>R$ " + f2(m.custo.total) + "</b>" + (m.custo.completo ? "" : " (incompleto)"); }) : "") + "</tbody></table>" +
      '<p style="font-size:12px;margin-top:6px" data-ele-proj="custo">' + (custo ? "Custo do que muda: eletroduto, cabo, caixas e o corte da parede com o chumbamento (SINAPI 90447 e 104766), pelo preço da base carregada, sem BDI. O orçamento do modelo ainda não inclui o corte da parede." + (falta.length ? " <b>Falta preço de:</b> " + esc(falta.join("; ")) + "." : "") : "Sem custo: não há base de preço carregada. Escolha a base em Tabelas de Preço e refaça.") + "</p>" +
      (su.length || st.length ? '<details style="margin:6px 0" data-ele-proj="sem-uso"><summary>Onde a parede não foi usada, e por quê</summary><ul style="margin:4px 0 0 18px;padding:0">' + su.map(function (x) { return "<li><b>" + esc(x.nome) + "</b>: " + x.pontos.length + " tomada(s) descem do teto. " + esc(x.motivo.charAt(0).toUpperCase() + x.motivo.slice(1)) + (x.estrutural ? " (corte na horizontal é proibido)" : "") + ".</li>"; }).join("") +
        (st.length ? "<li>" + st.length + " parede(s) sem o tipo marcado no modelo (" + esc(st.slice(0, 8).join(", ")) + (st.length > 8 ? "…" : "") + ") foram lidas como de vedação. Se alguma for de bloco estrutural, marque o tipo dela antes de aplicar.</li>" : "") + "</ul></details>" : "") +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-ele-proj-aplicar>Aplicar a opção marcada</button><button type="button" class="btn sm" data-ele-proj-fechar>Cancelar</button></div></div>';
  }
  function corpoDaJanela() { var m = doc && doc.getElementById("ele-proj-modal"); return m ? m.querySelector(".jn-corpo") || m.querySelector("[data-ele-proj]") && m.querySelector("[data-ele-proj]").parentNode : null; }
  function esperaHtml(t) { return '<div data-ele-proj="espera" role="status"><p><b>' + esc(t) + "</b></p><p>Num projeto grande leva alguns segundos. Nada é aplicado antes de você escolher.</p></div>"; }
  var TIT = "Projeto elétrico completo", depois = function (f) { return global.setTimeout ? global.setTimeout(f, 40) : f(); };
  function escolher() {
    if (!liberada()) return projeto();
    var B = global.BIM, EO = global.EleOpcoes; if (!B || !B.editarOps || !B.editarLote || !global.EleProjeto || !EO || !global.EleParede || !doc) return projeto();
    var ops = B.editarOps(), era = JSON.stringify(ops), P = EO.passos({ ops: ops, avaliarFam: avaliar(), criterios: criterios(), preco: precoBase }), jan = janela(TIT, esperaHtml("1 de 2: calculando pelo teto…"));
    function viva() { return !!(doc.getElementById("ele-proj-modal") && corpoDaJanela() && corpoDaJanela().querySelector('[data-ele-proj="espera"]')); }   /* (fechou a janela no meio: para) */
    function falhou(e) { janela(TIT, "<p>" + esc("Não foi possível comparar as duas opções: " + (e && e.message ? e.message : e)) + "</p>"); status("Projeto elétrico: a comparação falhou."); }
    status("Projeto elétrico: calculando as duas opções de traçado…");
    depois(function () {
      if (!viva()) return; try { P.teto(); } catch (e) { falhou(e); return; } corpoDaJanela().innerHTML = esperaHtml("2 de 2: calculando pela parede…");
      depois(function () {
        if (!viva()) return; var r = null; try { P.parede(); r = P.fim(); } catch (e2) { falhou(e2); return; }
        if (!r.ok) { janela(TIT, "<p>" + esc(r.motivo) + "</p>"); status(r.motivo); return; }
        var j = janela(TIT, escolhaHtml(r)); status("Projeto elétrico: escolha o traçado e aplique."); if (!j) return;
        j.addEventListener("click", function (e3) {
          var t = e3.target && e3.target.closest ? e3.target.closest("[data-ele-proj-aplicar]") : null; if (!t) return;
          var s = j.querySelector('input[name="ele-proj-tracado"]:checked'), id = s ? s.value : marcadaDe(r); if (!r[id] || !r[id].ok) return;
          /* ⚠ o modelo mudou enquanto a janela estava aberta: o lote calculado seria do modelo velho — refaz a conta da opção marcada e aplica */
          if (JSON.stringify(B.editarOps()) !== era) projeto(id); else mostrar(r[id].res);
        });
      });
    });
    return jan;
  }
  function mostrar(res) {   /* aplica o lote e mostra o relatório */
    var aplicado = res.lote ? !!global.BIM.editarLote(res.lote) : false;
    janela(TIT, relatorioHtml(res, aplicado));
    var rp = res.relatorio || {}, t = rp.pontosPorTipo || {};
    status("Projeto elétrico: " + (t.luz || 0) + " luz, " + (t.tug || 0) + " TUG, " + (t.tue || 0) + " TUE, " + (t.interruptor || 0) + " interruptor(es) · " + (rp.circuitos ? rp.circuitos.total : 0) + " circuito(s)" + (aplicado ? " (Ctrl+Z desfaz tudo)" : "") + ".");
    return res;
  }

  /* aplica direto, sem perguntar (tracado: "teto" | "parede"; sem ele, a opção que o projeto já usa) */
  function projeto(tracado) {
    if (!liberada()) { status(TRANCADA); janela("Projeto elétrico completo", "<p>" + esc(TRANCADA) + "</p>"); return null; }
    var B = global.BIM, EP = global.EleProjeto; if (!B || !B.editarOps || !B.editarLote || !EP) { status("O editor 3D não está aberto."); return null; }
    var res = null;
    try { res = EP.gerar({ ops: B.editarOps(), avaliarFam: avaliar(), criterios: criterios(), tracado: tracado }); } catch (e) { res = { ok: false, motivo: "falhou: " + (e && e.message ? e.message : e) }; }
    if (!res.ok) { janela("Projeto elétrico completo", "<p>" + esc(res.motivo) + "</p>"); status(res.motivo); return res; }
    return mostrar(res);
  }

  /* a biblioteca de famílias filtrada (familiaui.js: _filtroId) */
  function aparelhosRegex() {
    var ids = ["ele-eq-[a-z0-9-]+", "ele-lum-[a-z0-9-]+", "ra-ilum-[a-z0-9-]+", "ra-luminaria", "ra-clim-[a-z0-9-]+", "ra-coz-(geladeira|torre-quente|inferior|ilha|lavadora)", "hid-chuveiro", "hid-ducha-eletrica", "hid-bomba", "hid-aquecedor-eletrico-passagem"];
    try { arr(global.EleAparelhosDados && global.EleAparelhosDados.aparelhos).forEach(function (a) { arr(a.casar && a.casar.fam).forEach(function (f) { if (ids.indexOf(f) < 0 && /^[a-z0-9-]+$/.test(f)) ids.push(f); }); }); } catch (e) {}
    return new RegExp("^(" + ids.join("|") + ")$");
  }
  function biblioteca(re, rotulo, G) {
    var FU = global.FamiliaUI; if (!FU) { status("A biblioteca de famílias não carregou."); return false; }
    try { if (G && G._famSync) G._famSync(); if (G && G._famAbrir) G._famAbrir("biblioteca"); } catch (e) {}
    FU._filtroId = re; FU._filtroRotulo = rotulo; FU._busca = "";
    try { FU.render(); } catch (e2) {}
    status("Biblioteca filtrada em " + rotulo + ": escolha o tipo e clique Colocar.");
    return true;
  }
  function ilum(G) {
    var U = global.EletIlumUI; if (!U || !U.abrir) { status("A ligação da iluminação não carregou."); return false; }
    var amb = null; try { var AU = global.BimAmbienteUI; amb = AU && AU.selecionado ? AU.selecionado() : null; } catch (e) { amb = null; }
    return U.abrir(amb != null ? String(amb) : undefined);
  }

  var DICA_PROJETO = "Num clique: pontos (luz, tomadas pelo perímetro, cabeceira da cama, rack, bancada, tomada de cada aparelho, interruptor junto à porta), a ligação da iluminação de cada ambiente, os circuitos, o quadro com disjuntores, DR e DPS, os eletrodutos e a auditoria. Antes de aplicar, você escolhe o traçado: pelo teto ou pela parede, com os números das duas. Tudo num lote só: Ctrl+Z desfaz. Rodar de novo não duplica nada.";
  var U = {
    registrar: function (reg, G) {
      var R = global.BimRibbon; if (!R || !reg || !global.EleProjeto) return false;
      R.acrescentar("instalacoes", "Instalações", "Projeto elétrico", [
        { id: "ele-projeto", rotulo: "Projeto elétrico\ncompleto", icone: "estrela", grande: true, dica: DICA_PROJETO },
        { id: "ele-m-caixa", rotulo: "Caixa e\nplaca", icone: "grade", grande: true, dica: "Abre a biblioteca só nas caixas 4×2, 4×4 e octogonal (PVC e metálica), placas e tampas ele-*; escolha o tipo e clique no modelo." },
        { id: "ele-m-aparelhos", rotulo: "Aparelhos e\nluminárias", icone: "familia", grande: true, dica: "Abre a biblioteca só nos aparelhos que pedem o próprio ponto (geladeira, micro-ondas, cooktop, split, chuveiro…) e nas luminárias." },
        { id: "ele-ilum", rotulo: "Ligação da\niluminação", icone: "ima", grande: true, dica: "O painel da ligação da iluminação do ambiente selecionado: caminho do eletroduto, regra dos interruptores, comandos e problemas." },
        { id: "ele-aparelho-ponto", rotulo: "Aparelho\ncria ponto", icone: "mais", grande: true, tipo: "alterna", dica: "Ligado: ao colocar a geladeira, o chuveiro, o split… o ponto elétrico dele nasce junto (um Ctrl+Z desfaz os dois). Desligado: o aparelho entra sozinho." },
        { id: "ele-fiacao", rotulo: "Mostrar\nfiação", icone: "olho", grande: true, tipo: "alterna", dica: "Liga os fios em 3D dentro do eletroduto, com a bitola e a cor do projeto (fase, neutro, retorno, terra). Desligado de fábrica para não pesar." }
      ]);
      reg["ele-projeto"] = function () { escolher(); return true; };
      reg["ele-m-caixa"] = function () { return biblioteca(/^ele-(caixa|placa|tampa)-/, "caixas, placas e tampas elétricas", G); };
      reg["ele-m-aparelhos"] = function () { return biblioteca(aparelhosRegex(), "aparelhos e luminárias", G); };
      reg["ele-ilum"] = function () { ilum(G); return true; };
      reg["ele-aparelho-ponto"] = function (e) {
        var A = global.EleAparelhos; if (!A) return false;
        var on = !(e && e.ligado === false); A.definir("auto", on);
        status(on ? "Aparelho cria ponto: ligado." : "Aparelho cria ponto: desligado (o aparelho entra sem o ponto dele).");
        return true;
      };
      reg["ele-fiacao"] = function (e) { mostrarFiacao(!(e && e.ligado === false)); return true; };
      try { if (global.EleAparelhos && R.setAtivo) R.setAtivo("ele-aparelho-ponto", !!global.EleAparelhos.cfg.auto); } catch (e1) {}
      return true;
    },
    projeto: projeto, escolher: escolher, escolhaHtml: escolhaHtml, marcadaDe: marcadaDe, precoBase: precoBase, mostrarFiacao: mostrarFiacao, aparelhosRegex: aparelhosRegex, liberada: liberada, relatorioHtml: relatorioHtml
  };
  global.EleProjetoUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
