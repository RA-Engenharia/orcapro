/* =====================================================================
 * elecircuitosui.js — a TELA dos CIRCUITOS ELÉTRICOS (frente E2, 21/10/2026). Fiação fina: a conta está nos motores puros
 * (js/eletabelas.js, js/eletracado.js, js/elecircuitos.js, js/elecircauditor.js, js/elepranchas.js). Molde: js/eleautoui.js.
 *
 * Fita: Instalações › "Circuitos e quadro" (registrado pelo js/gestao.js, junto dos Pontos elétricos):
 *   ele-circ          Circuitos e quadro: divide os pontos, põe o quadro, traça os eletrodutos que faltam, dimensiona e grava o
 *                     projeto no quadro — UM lote (BIM.editarLote), um Ctrl+Z; rodar de novo sem mudança = nada
 *   ele-circ-auditar  o auditor (cada problema: o que é + Corrigir + Mostrar no 3D — js/problemacard.js)
 *   ele-circ-pranchas quadro de cargas + diagrama unifilar (PDF / DXF) e o memorial com as citações (HTML)
 *   ele-circ-criterios os critérios com o nível da fonte; os de critério RA são editáveis neste aparelho
 * TRAVA POR LICENÇA NA FUNÇÃO (como os Pontos elétricos): a disciplina elétrica trancada não roda nem pelo atalho nem pelo Corrigir.
 * NBR 5410:2004 lida numa cópia NÃO licenciada à RA, versão corrigida de 2008: a tela diz a edição em toda janela.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* aceita também NodeList (querySelectorAll): antes o "Salvar" percorria uma lista vazia e gravava {} por cima dos critérios */
  function arr(v) { return Array.isArray(v) ? v : (v && typeof v !== "string" && typeof v.length === "number" ? Array.prototype.slice.call(v) : []); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f2(v) { var x = Number(v); return isFinite(x) ? x.toFixed(2).replace(".", ",") : "—"; }
  function f0(v) { var x = Number(v); return isFinite(x) ? String(Math.round(x)) : "—"; }
  function txt(v) { return v == null ? "" : String(v); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  var CHAVE = "raerp:bim:eletrica-circuitos-criterios";

  function estado() { var B = global.BIM, E = global.BimEdit; if (!B || !B.editarOps || !E) return null; try { return E.aplicar(B.editarOps()); } catch (e) { return null; } }
  function avaliar() { var B = global.BIM; return B && B.familiaAvaliar ? function (f, t, i) { return B.familiaAvaliar(f, t, i); } : null; }
  var TRANCADA = "Os circuitos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
  function liberada() { try { var D = global.BimDisciplinas; return !(D && typeof D.trancada === "function" && D.trancada("eletrica")); } catch (e) { return true; } }
  function trancou(titulo) { if (liberada()) return false; status(TRANCADA); janela(titulo, "<p>" + esc(TRANCADA) + "</p>"); return true; }
  function aplicar(lote) { var B = global.BIM; if (!liberada()) { status(TRANCADA); return false; } if (!B || !B.editarLote) { status("O editor 3D não está aberto."); return false; } return !!B.editarLote(lote); }
  function obraAtual() { try { return String((global.Gestao && global.Gestao._bimSel) || ""); } catch (e) { return ""; } }
  /* os critérios gravados, com o comprimento CONFIRMADO do alimentador só da obra aberta (js/elecircuitos.js criteriosGravados) */
  function lerCriterios() { var EC = global.EleCircuitos; if (EC && EC.criteriosGravados) return EC.criteriosGravados(obraAtual()); try { var t = global.localStorage && global.localStorage.getItem(CHAVE); return t ? JSON.parse(t) || {} : {}; } catch (e) { return {}; } }
  function gravarCriterios(o) { try { if (global.localStorage) global.localStorage.setItem(CHAVE, JSON.stringify(o || {})); } catch (e) {} }
  function janela(titulo, html) {
    if (typeof document === "undefined") return null;
    /* JANELAS (16/11/2026): janela FLUTUANTE do gerenciador único (js/janflut.js) — sem véu, encostada à direita,
       arrastável, minimiza/maximiza/destaca; "Mostrar no 3D" a minimiza. O código abaixo fica só de reserva. */
    var JF = global.JanelasFlut; if (JF && JF.abrir) { var jn = JF.abrir({ tipo: "elc", id: "elc-modal", titulo: titulo, html: html, attrCorpo: "data-elc-caixa", attrFechar: "data-elc-fechar", largura: 600 }); if (jn) return jn; }
    var velho = document.getElementById("elc-modal"); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
    var ov = document.createElement("div"); ov.id = "elc-modal";
    ov.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
    ov.innerHTML = '<div role="dialog" aria-label="' + esc(titulo) + '" data-elc-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1180px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + esc(titulo) + '</strong><button type="button" data-elc-fechar class="btn sm">Fechar</button></div>' + html + "</div>";
    /* ESC FECHA (24/10/2026): a janela cobre a tela inteira (z-index 100000) e antes só fechava no clique — quem apertava Esc
       ficava com ela por cima da fita e o clique seguinte (ex.: Traçar automaticamente) caía no véu: "tela vazia" no
       e2e-bim-ferramentas, que fecha cada comando com Esc. O ouvinte sai junto com a janela. */
    function fechaElc() { if (ov.parentNode) ov.parentNode.removeChild(ov); document.removeEventListener("keydown", aoEsc, true); }
    function aoEsc(e) { if (e && (e.key === "Escape" || e.keyCode === 27)) fechaElc(); }
    ov.addEventListener("click", function (e) { if (e.target === ov || (e.target && e.target.hasAttribute && e.target.hasAttribute("data-elc-fechar"))) fechaElc(); });
    document.addEventListener("keydown", aoEsc, true);
    document.body.appendChild(ov);
    return ov;
  }
  function lista(titulo, itens, cor) {
    itens = arr(itens); if (!itens.length) return "";
    return '<h4 style="margin:10px 0 4px' + (cor ? ";color:" + cor : "") + '">' + esc(titulo) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + itens.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
  }
  function avisoNorma() {
    var T = global.EleTabelas;
    return '<p data-elc-aviso-norma style="margin:0 0 8px;padding:6px 8px;border-radius:6px;background:rgba(30,90,122,.10);font-size:12px">' +
      esc(T ? T.NORMA.ressalva : "") + " Demanda e padrão de entrada: CEMIG ND-5.1 rev. MAR/2026. Limites por circuito e posição do quadro: critério RA.</p>";
  }
  /* a tabela do quadro de cargas (HTML) */
  function tabelaCargas(A) {
    var linhas = A.circuitos.map(function (c) {
      var d = c.dim, ruim = !d.ok || c.semRota.length;
      return "<tr" + (ruim ? ' style="color:#a00"' : "") + "><td>" + esc(c.id) + "</td><td>" + esc(c.nome) + "</td><td>" + c.tensao + " V " + esc(c.fases || "?") + "</td><td>" + f0(d.va) + "</td><td>" + f2(d.ib) + "</td><td>" + esc(d.metodo.ref) + " (" + esc(d.metodo.apl) + ")</td><td>" + d.nAgrup + " / " + f2(d.fa) + "</td><td>" +
        String(d.secao).replace(".", ",") + " + PE " + String(d.pe).replace(".", ",") + "</td><td>" + f2(d.izc) + "</td><td>" + d.In + " A " + c.polos + "P</td><td>" + esc(c.drId || "—") + "</td><td>" + f2(d.L) + (d.estimado ? " (est.)" : "") + "</td><td>" + f2(d.dv) + "</td><td>" + (ruim ? esc(d.motivos.concat(c.semRota.length ? ["falta eletroduto"] : []).join("; ")) : "atende") + "</td></tr>";
    }).join("");
    return '<table class="tbl" data-elc-cargas style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th>Circ.</th><th>Descrição</th><th>Tensão</th><th>VA</th><th>IB (A)</th><th>Método</th><th>Agrup./FA</th><th>Seção (mm²)</th><th>Iz corr. (A)</th><th>Disjuntor</th><th>DR</th><th>L (m)</th><th>ΔV (%)</th><th>Situação</th></tr></thead><tbody>' + linhas + "</tbody></table>";
  }
  function resumoTexto(A) {
    var dm = A.demanda, en = dm.entrada;
    return "<p><b>Instalada</b> " + f2(dm.cargaInstalada_kW) + " kW · <b>demanda</b> " + f2(dm.demanda_kVA) + " kVA (ND-5.1 8.2.3) · <b>fornecimento</b> " + esc(dm.tipo ? "tipo " + dm.tipo : "não verificado") + (en ? " — faixa " + esc(en.faixa) + ", disjuntor " + en.disjuntor_A + " A, cobre " + en.condutor_mm2 + " mm²" : "") +
      " · <b>geral</b> " + (A.geral.In ? A.geral.In + " A " + A.geral.polos + "P" : "—") + " · <b>alimentador</b> " + (A.alimentador.secao ? String(A.alimentador.secao).replace(".", ",") + " mm² × " + f2(A.alimentador.comprimento) + " m" + (A.alimentador.provisorio ? " <b style=\"color:#a00\">(provisório)</b>" : (A.alimentador.origem === "modelo" ? " (medido no modelo" + (A.alimentador.padrao.estimado ? ", em L" : "") + ")" : "")) : "—") +
      " · <b>DR</b> " + A.drs.length + " · <b>DPS</b> " + (A.dps.exigido ? A.dps.quantidade + " classe " + A.dps.classe + (A.dps.spda < 0 ? " <b style=\"color:#a00\">(há SPDA?)</b>" : "") : 0) + " · <b>quadro</b> " + (A.quadroModelo ? A.quadroModelo.espacos + " espaços (" + A.modulos + " módulos)" : "—") + "</p>";
  }

  /* ⚠ a pergunta aparece na própria janela do quadro: escondida só nos Critérios, ninguém responde e a obra com para-raios sai com DPS classe II */
  function selectSpda(valor, attr) {
    var EC = global.EleCircuitos;
    return "<select " + attr + ' style="max-width:100%">' + EC.SPDA_OPCOES.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === valor ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select>";
  }
  function perguntaSpda(A) {
    if (!A || !A.dps) return "";
    var falta = A.dps.spda < 0;
    return '<div data-elc-spda-caixa style="margin:8px 0;padding:8px 10px;border-radius:6px;background:' + (falta ? "rgba(200,120,0,.14)" : "rgba(30,90,122,.10)") + '"><b>A edificação tem SPDA (para-raios)?</b> ' + (falta ? "Sem a resposta o DPS fica classe II; com para-raios ele tem de ser classe I." : "Resposta em uso no DPS do quadro.") + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
      selectSpda(A.dps.spda, "data-elc-spda") + '<button type="button" class="btn ' + (falta ? "primary" : "ghost") + ' sm" data-elc-spda-aplicar>Aplicar ao quadro</button></div></div>';
  }
  function lancar(resposta) {
    if (trancou("Circuitos e quadro")) return;
    var st = estado(), EC = global.EleCircuitos; if (!st || !EC) { status("O editor 3D não está aberto."); return; }
    var crit = lerCriterios();
    if (resposta && resposta.spda >= 0) { crit.spda = resposta.spda; crit.spdaEm = resposta.spdaEm; }   /* a resposta dada agora vale mesmo sem obra */
    var res = EC.lancar({ estado: st, avaliarFam: avaliar(), criterios: crit });
    if (!res.ok) { janela("Circuitos e quadro", avisoNorma() + "<p>" + esc(res.motivo) + "</p>"); status(res.motivo); return res; }
    var aplicado = res.lote ? aplicar(res.lote) : false, z = res.resumo, A = res.analise;
    var html = avisoNorma() + "<p><b>" + z.circuitos + "</b> circuito(s): " + z.luz + " de iluminação, " + z.tug + " de tomadas, " + z.tue + " de uso específico · " + z.drs + " DR · " + z.eletrodutos + " eletroduto(s) novo(s) e " + z.caixasPassagem + " caixa(s) de passagem" + (z.quadroNovo ? " · quadro novo" : "") +
      (aplicado ? " — aplicado num lote (Ctrl+Z desfaz)." : (res.lote ? " — <b>não aplicado</b>." : ": nada a mudar (o projeto gravado já atende).")) + "</p>" + resumoTexto(A) + perguntaSpda(A) + tabelaCargas(A) +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-elc-pranchas>Pranchas (PDF)</button><button type="button" class="btn sm" data-elc-dxf>Pranchas (DXF)</button><button type="button" class="btn sm" data-elc-memorial>Memorial</button><button type="button" class="btn ghost sm" data-elc-auditar>Auditar circuitos</button></div>' +
      lista("Pendências", res.pendencias.map(function (p) { return p.texto; }), "#a00") + lista("Avisos", res.avisos);
    var ov = janela("Circuitos e quadro", html); ligarBotoes(ov);
    if (ov) ov.addEventListener("click", function (e) {
      var t = e.target; if (!t || !t.hasAttribute || !t.hasAttribute("data-elc-spda-aplicar")) return;
      var s = ov.querySelector("[data-elc-spda]"), v = s ? parseFloat(s.value) : -1; if (!(v >= 0)) { status("Escolha uma resposta sobre o SPDA."); return; }
      if (A.dps && A.dps.spda === v) { lancar(); return; }   /* mesma resposta: não muda a data nem cria operação */
      var em = Date.now(); EC.gravarCriteriosMesclando(obraAtual(), { spda: v, spdaEm: em }); lancar({ spda: v, spdaEm: em });
    });
    status("Circuitos: " + z.circuitos + " · DR " + z.drs + " · eletrodutos novos " + z.eletrodutos + (res.pendencias.length ? " · " + res.pendencias.length + " pendência(s)" : "") + ".");
    return res;
  }
  function ligarBotoes(ov) {
    if (!ov) return;
    ov.addEventListener("click", function (e) {
      var t = e.target; if (!t || !t.hasAttribute) return;
      if (t.hasAttribute("data-elc-pranchas")) pranchas("pdf");
      else if (t.hasAttribute("data-elc-dxf")) pranchas("dxf");
      else if (t.hasAttribute("data-elc-memorial")) memorial();
      else if (t.hasAttribute("data-elc-auditar")) auditar();
    });
  }
  function auditar() {
    if (trancou("Auditar circuitos")) return;
    var st = estado(), AU = global.EleCircAuditor, PC = global.ProblemaCard; if (!st || !AU) { status("O editor 3D não está aberto."); return; }
    var res = AU.auditar({ estado: st, avaliarFam: avaliar(), criterios: lerCriterios() }), probs = res.problemas;
    var erros = probs.filter(function (p) { return p.gravidade === "erro"; }), avs = probs.filter(function (p) { return p.gravidade !== "erro"; });
    function bloco(L, tit, grav) {
      if (!L.length) return "";
      var o = { acoes: function (s) { return s && arr(s.ops).length ? (s.texto || true) : false; }, titulo: tit, gravidade: grav, prefixoIndice: grav === "aviso" ? "a" : "e" };
      o.depois = function (p) { return '<p style="font-size:11px;margin:2px 0 0">' + esc(p.nivel) + " · " + esc(p.nivelRotulo) + "</p>"; };
      return PC ? PC.lista(L, o) : lista(tit, L.map(function (p) { return p.titulo; }));
    }
    var html = avisoNorma() + (res.analise && res.analise.ok ? resumoTexto(res.analise) : "") + (probs.length ? "" : "<p><b>Nenhum problema</b> nos circuitos, no quadro e nos eletrodutos.</p>") + bloco(erros, "Erros (" + erros.length + ")", "erro") + bloco(avs, "Avisos (" + avs.length + ")", "aviso");
    var ov = janela("Auditar circuitos", html);
    if (ov && PC) PC.ligar(ov, {
      corrigir: function (solId, k) {
        var L = String(k).charAt(0) === "a" ? avs : erros, p = L[+String(k).slice(1)], s = p && arr(p.solucoes).filter(function (x) { return x.id === solId; })[0];
        if (!s || !arr(s.ops).length) return;
        if (aplicar({ op: "lote", id: "elc-corr-" + Date.now().toString(36), origem: "eletrica-circuitos-auditor", pedido: "Corrigir: " + s.texto, ops: s.ops })) { status("Corrigido: " + s.texto + " (Ctrl+Z desfaz)."); auditar(); }
      },
      mostrar: function (ids) { PC.mostrarNo3D(ids); }
    });
    status("Auditar circuitos: " + erros.length + " erro(s), " + avs.length + " aviso(s).");
    return res;
  }
  function ctxCarimbo() {
    var em = {}, ob = {}, logo = null, G = global.Gestao;
    try { if (global.Empresa && global.Empresa.dados) em = global.Empresa.dados() || {}; if (global.Empresa && global.Empresa.logo) logo = global.Empresa.logo(); } catch (e1) {}
    try { if (G && G._bimSel && global.Store && global.Auth) ob = global.Store.obter(global.Auth.empresaId(), "obras", G._bimSel) || {}; } catch (e2) {}
    return { empresa: em.nome ? em : "", responsavel: txt(em.responsavel), registro: txt(em.crea), tituloProfissional: txt(em.titulo), obra: txt(ob.nome), proprietario: txt(ob.clienteNome), contratante: txt(ob.clienteNome), local: txt(ob.local || ob.endereco), logo: logo };
  }
  function baixar(nome, dados, mime) {
    var d = typeof document !== "undefined" ? document : null; if (!d || typeof Blob === "undefined") return false;
    try { var bl = new Blob([dados], { type: mime }), u = URL.createObjectURL(bl), a = d.createElement("a"); a.href = u; a.download = nome; d.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); return true; } catch (e) { return false; }
  }
  function analiseAtual() { var st = estado(), EC = global.EleCircuitos; if (!st || !EC) return null; return EC.analisar({ estado: st, avaliarFam: avaliar(), criterios: lerCriterios() }); }
  /* ⚠ UM GERADOR SÓ (18/12/2026): prancha e memorial destes botões saem do EleDocumentos — a mesma prancha fundida e o mesmo memorial do
     "Gerar documentos elétricos" (antes: ElePranchas.gerar/memorial, outra planta e outro quadro) */
  function prancha(A) {
    var ED = global.EleDocumentos; if (!ED || !ED.pranchas) return { ok: false, folhas: [], avisos: ["o gerador dos documentos elétricos (js/eledocumentos.js) não carregou"] };
    var c = ctxCarimbo(); c.estado = estado(); c.avaliarFam = avaliar(); c.criterios = lerCriterios();
    return ED.pranchas(A, c);
  }
  /* ⚠ a peça em projeção (js/hidpecareal.js) e o perfil (js/hidperfil.js) moram no grupo "hidro", carregado sob demanda: sem ele o projeto só
     elétrico saía SEM as folhas de detalhes. Carrega e repete o pedido; falhando, gera sem elas e o aviso da geração diz por quê */
  function comMotores(fn) { var Cg = global.Carregar; if (global.HidPecaReal || !Cg || !Cg.grupo) return false; status("Carregando os detalhes das peças..."); Cg.grupo("hidro").then(fn, function () { status("Sem os motores dos detalhes (sem internet?): as folhas de detalhes não saem agora."); }); return true; }
  function pranchas(formato) {
    if (trancou("Pranchas elétricas")) return;
    if (comMotores(function () { pranchas(formato); })) return;
    var A = analiseAtual(), P = global.ElePranchas; if (!A || !P) { status("O editor 3D não está aberto."); return; }
    if (!A.ok) { status(A.motivo); return; }
    if (!A.projetoGravado) { status("Rode \"Circuitos e quadro\" antes das pranchas (o projeto fica gravado no quadro)."); return; }
    var c = ctxCarimbo(), r = prancha(A); if (!r.ok) { status(arr(r.avisos).join(" ")); return r; }
    var dados = P.exportar(comDesenho(r), formato === "dxf" ? "dxf" : "pdf"), nome = "ELE " + (c.obra || "projeto") + (formato === "dxf" ? ".dxf" : ".pdf");
    var ok = dados && baixar(nome, dados, formato === "dxf" ? "application/dxf" : "application/pdf");
    status(ok ? "Pranchas elétricas: " + r.folhas.length + " folha(s) — " + nome + (r.avisos.length ? " · " + r.avisos.length + " aviso(s)" : "") : "Não consegui gerar o arquivo das pranchas.");
    return r;
  }
  /* o mesmo r com o que foi desenhado à mão nas folhas da aba dentro do SVG (só para o arquivo baixado) */
  function comDesenho(r) {
    var BF = global.BimFolhaUI, FP = global.FolhaPdf || (typeof require === "function" ? require("./folhapdf.js") : null);
    if (!BF || !BF.registros || !FP || !FP.comBlocos) return r;
    var reg = arr(BF.registros()).filter(function (x) { return x && x.origem === "ele"; })[0]; if (!reg) return r;
    var novo = { folhas: r.folhas.map(function (f) { return { id: "ele-" + f.id, conteudo: f.numero + " - " + f.titulo, escala: f.escala, blocos: [], imagemInteira: "elesvg:" + f.id, formato: f.formato }; }), formato: r.folhas[0] && r.folhas[0].formato };
    var por = {}; arr((global.Prancha || require("./prancha.js")).manterDesenho(novo, reg).reg.folhas).forEach(function (f) { if (arr(f.blocos).length && f.imagemInteira) por[f.imagemInteira] = f.blocos; });
    if (!Object.keys(por).length) return r;
    var r2 = {}; Object.keys(r).forEach(function (k) { r2[k] = r[k]; });
    r2.folhas = r.folhas.map(function (f) {
      var bl = por["elesvg:" + f.id]; if (!bl) return f;
      var q = {}; Object.keys(f).forEach(function (k) { q[k] = f[k]; }); q.svg = FP.comBlocos(f.svg, bl); return q;
    });
    return r2;
  }
  /* as pranchas elétricas (quadro de cargas + unifilar e a planta de pontos e eletrodutos) nas ABAS DE FOLHA do BIM, sem baixar arquivo:
     um registro só por obra (gerar de novo SUBSTITUI as folhas — idempotente), como as pranchas de arquitetura e do hidro. Devolve
     { ok, folhas, verificacao, registro } ou { ok: false, motivo }. Usado pelo "Projeto exemplo completo" (js/bimprojetosui.js). */
  function pranchasNasAbas() {
    var BF = global.BimFolhaUI, P = global.ElePranchas;
    if (!liberada()) return { ok: false, motivo: TRANCADA };
    if (!BF || !BF.salvarRegistro || !P) return { ok: false, motivo: "as abas de folha do BIM não estão abertas" };
    var A = analiseAtual(); if (!A) return { ok: false, motivo: "O editor 3D não está aberto." };
    if (!A.ok) return { ok: false, motivo: A.motivo };
    if (!A.projetoGravado) return { ok: false, motivo: "Rode \"Circuitos e quadro\" antes das pranchas (o projeto fica gravado no quadro)." };
    var r = prancha(A); if (!r.ok) return { ok: false, motivo: arr(r.avisos).join(" ") };
    var obra = String((global.Gestao && global.Gestao._bimSel) || ""), exist = arr(BF.registros()).filter(function (x) { return x && x.origem === "ele"; })[0] || null;
    var reg = { nome: "Pranchas da elétrica", origem: "ele", formato: r.folhas[0] ? r.folhas[0].formato : "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, obraId: obra,
                folhas: r.folhas.map(function (f, i) { return { id: "ele-" + f.id, conteudo: f.numero + " - " + f.titulo, escala: f.escala, blocos: [], imagemInteira: "elesvg:" + f.id, n: i + 1, formato: f.formato }; }) };
    if (exist && exist.id) { reg.id = exist.id; reg.criadoEm = exist.criadoEm; }
    /* ⚠ o desenho à mão e as folhas da pessoa passam para o registro novo; folha que sai, muda de escala ou de papel = pergunta antes de gravar */
    var PRm = global.Prancha || require("./prancha.js"), mg = PRm.manterDesenho(reg, exist), tx = PRm.textoAvisosDesenho(mg.avisos);
    if (tx) { var ok = true; try { ok = typeof global.confirm === "function" ? !!global.confirm(tx) : true; } catch (eC) { ok = true; } if (!ok) return { ok: false, cancelado: true, motivo: "Geração cancelada: as folhas ficaram como estavam." }; }
    var salvo = BF.salvarRegistro(mg.reg); if (!salvo) return { ok: false, motivo: "não consegui salvar as folhas" };
    BF._imagensExternas = BF._imagensExternas || {};
    r.folhas.forEach(function (f) { BF._imagensExternas["elesvg:" + f.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(f.svg); });
    return { ok: true, folhas: r.folhas.length, verificacao: r.verificacao || null, registro: salvo.id };
  }
  /* B1: a imagem das pranchas elétricas só vive na memória; recarregada a página, refaz do modelo aberto SEM mexer no registro das folhas */
  function refazerImagens() {
    var BF = global.BimFolhaUI, P = global.ElePranchas;
    if (!liberada()) return { ok: false, motivo: TRANCADA };
    if (!BF || !P) return { ok: false, motivo: "As abas de folha do BIM não estão abertas." };
    var A = analiseAtual(); if (!A) return { ok: false, motivo: "Abra o editor 3D da obra para refazer esta folha." };
    if (!A.ok) return { ok: false, motivo: A.motivo };
    if (!A.projetoGravado) return { ok: false, motivo: "Rode \"Circuitos e quadro\" antes (o projeto fica gravado no quadro)." };
    var r = prancha(A); if (!r.ok) return { ok: false, motivo: arr(r.avisos).join(" ") };
    BF._imagensExternas = BF._imagensExternas || {};
    var ids = {};
    r.folhas.forEach(function (f) { ids[f.id] = 1; BF._imagensExternas["elesvg:" + f.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(f.svg); });
    /* ⚠ FOLHAS ANTIGAS (2ª revisão, 18/12/2026): o registro gravado pelo gerador antigo numera "planta-" + k (0 = térreo) e tem "quadro-cargas" e
       "unifilar"; o novo põe a 1ª planta na "projeto-eletrico", o quadro e o unifilar na "quadro-cargas" (28/12/2026: a planta ganhou folha própria) e numera as outras "planta-" + (nº da folha). Um mapa fixo deixava o
       sobrado com a planta do 2º pavimento e o unifilar órfãos, e no prédio a "planta-2" antiga (3º pavimento) mostrava o 2º sem aviso. O registro
       é MIGRADO casando pelo NOME DO PAVIMENTO no título (como o "Gerar de novo" faria, mantendo o id de cada folha — a aba aberta continua) */
    var avisos = [], BFr = BF.registros ? arr(BF.registros()) : [], reg = BFr.filter(function (x) { return x && x.origem === "ele"; })[0] || null;
    if (reg && arr(reg.folhas).length) {
      var mg = migrarFolhasEle(arr(reg.folhas), r.folhas, pavimento1(A));
      avisos = mg.avisos;
      if (mg.mudou && BF.salvarRegistro) { var r2 = {}; Object.keys(reg).forEach(function (k) { r2[k] = reg[k]; }); r2.folhas = mg.folhas; BF.salvarRegistro(r2, true); }
      /* sem gravar (armazenamento cheio), o id antigo que o gerador novo NÃO produz mostra a folha casada — nunca por cima de um id que o novo usa */
      mg.casadas.forEach(function (c) { if (!ids[c.de] && ids[c.para]) BF._imagensExternas["elesvg:" + c.de] = BF._imagensExternas["elesvg:" + c.para]; });
    }
    return { ok: true, folhas: r.folhas.length, avisos: avisos };
  }
  /* o pavimento da 1ª planta (a que vai na folha "projeto-eletrico"): o 1º que tem ponto em circuito, como a prancha decide */
  function pavimento1(A) {
    try { var EC = global.EleCircuitos, l = EC && EC.pavimentosComEletrica ? EC.pavimentosComEletrica(A) : null; if (l && l.length) return l[0].nome; } catch (e) {}
    var pv = arr(A && A.leitura && A.leitura.pavimentos)[0]; return pv ? pv.nome : null;
  }
  var RX_PLANTA = /PONTOS (?:E ELETRODUTOS|EL[EÉ]TRICOS) - (.+)$/i, RX_ANTIGA = /PONTOS E ELETRODUTOS - /i;
  function nomePav(s) { return String(s == null ? "" : s).trim().toUpperCase().replace(/\s+/g, " "); }
  /* as folhas do registro (velhas) → as do gerador de agora (novas): planta pelo nome do pavimento (a do título antigo só por ele; a do título novo,
     pavimento renomeado, pelo id), quadro/unifilar → "quadro-cargas" (sem ela, "projeto-eletrico"), o resto pelo id. Folha sem par fica como está, com aviso (nunca o
     pavimento errado em silêncio). Migrado o registro antigo, as folhas novas que nenhuma antiga leva (tabelas) entram no fim. Puro: devolve
     { folhas, mudou, avisos, casadas: [{ de, para }] } sem mexer no que recebeu */
  function migrarFolhasEle(velhas, novas, pav1) {
    var porId = {}, porNome = {}, usados = {}, avisos = [], casadas = [], mudou = false, antigo = false;
    arr(novas).forEach(function (f) { porId[f.id] = f; var m = RX_PLANTA.exec(String(f.titulo || "")); if (m) porNome[nomePav(m[1])] = f; });
    /* ⚠ FOLHA DIVIDIDA: dois pavimentos pequenos saem numa folha só, "… - 2º PAVIMENTO E 3º PAVIMENTO". A folha antiga tem um nome
       só e ficava sem par; cada nome do título conjunto passa a achar a folha conjunta (o título inteiro continua valendo) */
    var conjunta = {}, plantaEm = {};
    arr(novas).forEach(function (f) {
      var m = RX_PLANTA.exec(String(f.titulo || "")), partes = m ? nomePav(m[1]).split(/, +| +E +/) : [];   /* vírgula com espaço: "NÍVEL +2,60" é um nome só (28/12/2026) */
      if (partes.length > 1) partes.forEach(function (p) { if (p && !porNome[p]) { porNome[p] = f; conjunta[f.id] = 1; } });
    });
    if (pav1 != null && !porNome[nomePav(pav1)] && porId["projeto-eletrico"]) porNome[nomePav(pav1)] = porId["projeto-eletrico"];
    /* ⚠ CÓPIA QUE A PESSOA FEZ (id "f…" ou `cdDe`) não é folha antiga a migrar: era somada à original, a aba sumia e o desenho dobrava.
       Ela passa intacta, só com a imagem seguindo a da folha de onde saiu */
    var gerada = function (fo) { return !!fo && !fo.cdDe && /^ele-/.test(String(fo.id)); }, origem = {};
    var saida = arr(velhas).slice().sort(function (a, b) { return (gerada(a) ? 0 : 1) - (gerada(b) ? 0 : 1); }).map(function (fo) {
      var km = /^elesvg:(.+)$/.exec(String(fo && fo.imagemInteira || "")); if (!km) return fo;
      var de = km[1], tit = String(fo.conteudo || ""), m = RX_PLANTA.exec(tit), alvo = null;
      if (!gerada(fo) && origem[de]) {
        if (origem[de].id === de) return fo;
        var fc = {}; Object.keys(fo).forEach(function (k) { fc[k] = fo[k]; });
        fc.imagemInteira = "elesvg:" + origem[de].id; if (origem[de].formato) fc.formato = origem[de].formato; casadas.push({ de: de, para: origem[de].id }); mudou = true; return fc;
      }
      if (m) { alvo = porNome[nomePav(m[1])] || null; if (RX_ANTIGA.test(tit)) antigo = true; else if (!alvo) alvo = porId[de] || null; }
      else {
        if (de === "quadro-cargas" || de === "unifilar") antigo = true;
        alvo = porId[de] || (/QUADRO DE CARGAS|UNIFILAR/i.test(tit) || de === "quadro-cargas" || de === "unifilar" ? porId["quadro-cargas"] || porId["projeto-eletrico"] || null : null);
      }
      if (!alvo) { avisos.push("A folha \"" + tit + "\" não tem mais par no projeto elétrico de agora: use Gerar de novo."); return fo; }
      casadas.push({ de: de, para: alvo.id });
      if (!gerada(fo)) {   /* cópia cuja original não está mais no conjunto: acha a imagem pelo título, sem mudar nome nem conteúdo */
        if (de === alvo.id) return fo;
        var fs = {}; Object.keys(fo).forEach(function (k) { fs[k] = fo[k]; });
        fs.imagemInteira = "elesvg:" + alvo.id; if (alvo.formato) fs.formato = alvo.formato; mudou = true; return fs;
      }
      usados[alvo.id] = 1; origem[de] = alvo;
      /* ⚠ duas folhas antigas na MESMA folha conjunta: fica uma aba só, e o desenhado à mão na outra passa para ela */
      var umSo = !!m && nomePav(m[1]).split(/ *, *| +E +/).length === 1;
      var primeira = umSo && conjunta[alvo.id] ? plantaEm[alvo.id] : null;
      if (primeira) {
        if (arr(fo.blocos).length) { primeira.blocos = arr(primeira.blocos).concat(arr(fo.blocos)); avisos.push("O desenho da folha \"" + tit + "\" passou para \"" + primeira.conteudo + "\": confira a posição."); }
        mudou = true; return null;
      }
      var cont = (alvo.numero ? alvo.numero + " - " : "") + alvo.titulo;
      var igual = fo.imagemInteira === "elesvg:" + alvo.id && fo.conteudo === cont;
      if (igual && !(m && conjunta[alvo.id])) return fo;
      var f2 = {}; Object.keys(fo).forEach(function (k) { f2[k] = fo[k]; });
      f2.imagemInteira = "elesvg:" + alvo.id; f2.conteudo = cont; if (fo.gerTit) f2.gerTit = cont; if (alvo.escala) f2.escala = alvo.escala; if (alvo.formato) f2.formato = alvo.formato;
      if (m && conjunta[alvo.id]) plantaEm[alvo.id] = f2;
      if (!igual) mudou = true; return f2;
    }).filter(function (f) { return !!f; });
    /* a volta à ordem em que as folhas estavam (as geradas foram tratadas primeiro) */
    var posicao = {}; arr(velhas).forEach(function (f, i) { posicao[f.id] = i; }); saida.sort(function (a, b) { return posicao[a.id] - posicao[b.id]; });
    if (antigo) {
      var idsReg = {}, nMax = 0; saida.forEach(function (fo) { idsReg[fo.id] = 1; if (+fo.n > nMax) nMax = +fo.n; });
      arr(novas).forEach(function (f) {
        if (usados[f.id]) return;
        var id = "ele-" + f.id, j = 2; while (idsReg[id]) id = "ele-" + f.id + "-" + (j++);
        idsReg[id] = 1; saida.push({ id: id, conteudo: (f.numero ? f.numero + " - " : "") + f.titulo, escala: f.escala, blocos: [], imagemInteira: "elesvg:" + f.id, n: ++nMax, formato: f.formato }); mudou = true;
      });
    }
    return { folhas: saida, mudou: mudou, avisos: avisos, casadas: casadas };
  }
  /* PLANTA ELÉTRICA NA VISTA DO BIM (18/12/2026, pedido do Rogério: a vista "Planta elétrica" mostrava só "C12·a" e "S a"): as MESMAS primitivas da
     planta da prancha (ElePranchaRef.plantaPrimitivas — arcos, símbolos, marcas de fiação, rótulos, bloco do ambiente), em coordenadas do modelo.
     ⚠ Guardadas pelo estado do modelo (nº de operações + a última, versão das famílias, critérios): a vista redesenha a cada zoom e a planta leva
     segundos — refazer a cada desenho travaria a tela. Na vista vai o modo `rapido` (sem as buscas finas das chamadas, ~3 s na casa de referência
     contra ~14 s da prancha): o desenho é o mesmo, e a ligação que não achou lugar na busca curta fica sem chamada (o aviso conta quantas).
     cotaY = a cota do nível da vista (m); escala = a da vista (o tamanho do símbolo e do texto é de papel). Devolve null sem modelo aberto. */
  var cachePrim = { ref: null, chave: null, A: null, st: null, porPav: {} };
  /* ⚠ A VISTA NÃO TRAVA NA EDIÇÃO (18/12/2026, revisão adversarial): a vista elétrica chama esta função em CADA redesenho, e depois de uma edição o
     estado muda — eram EC.analisar + plantaPrimitivas (~3 s na casa de referência) DENTRO do clique, e a tela congelava a cada ponto posto. Com
     o.assincrono (a vista na tela): devolve já o desenho ANTERIOR desta vista (mesma obra), marcado `desenhando`, e calcula fora do redesenho — com
     espera (PRIM_ESPERA_MS sem mudança nova) e em duas fatias (a análise, depois a planta), cada uma no ocioso do navegador. No fim chama o aoPronto
     de cada vista que pediu (o redesenho dela, que já acha a planta guardada). Sem o.assincrono (folha, PDF, teste): calcula na hora, como antes.
     A chave leva a OBRA aberta (H, 18/12/2026): duas obras com o mesmo nº de operações e a mesma última operação não trocam de planta.
     ⚠ E o PROJETO aberto (2ª revisão, 18/12/2026): projeto sem obra gravava "" e dois projetos da mesma obra tinham a mesma identidade — a vista
     do projeto B mostrava a planta inteira do A ("desenhando") até o cálculo acabar. Trocou a identidade, o desenho velho guardado é jogado fora.
     Lê o _proj direto: o atual() chama o sujo(), que monta a assinatura do modelo inteiro (caro para um redesenho). */
  /* ⚠ QUANDO A FATIA RODA (2ª revisão, 18/12/2026): a fatia da planta prende a tela (~1 s no modelo grande de referência em node, mais no navegador) — ela não pode
     cair no meio do trabalho. (a) com ferramenta de modelar armada na planta NÃO roda (o "como no projeto" está suspenso, não há o que mostrar):
     fica pendente e roda quando a ferramenta for desarmada (o redesenho da vista pede de novo); (b) espera 1,5 s sem edição nova (eram 600 ms:
     editando, a tela travava a cada pausa) e edição nova antes de a fatia começar a cancela; (c) antes de cada fatia o aviso "Desenhando a planta
     elétrica…" é pintado e o cálculo só começa no quadro seguinte (a pessoa vê por que a tela parou); (d) não roda com a aba do navegador
     escondida (document.hidden) nem sem nenhuma vista elétrica aberta e visível (o `visivel` de cada vista que pediu) — fica pendente. */
  var PRIM_ESPERA_MS = 1500, primAg = { h: null, ch: null, tok: 0, pedidos: {}, cbs: {}, com: {}, vis: {}, pendente: "" }, primVelho = {}, primIdent = null;
  function obraAberta() {
    var ob = "", pj = "";
    try { ob = String((global.Gestao && global.Gestao._bimSel) || ""); } catch (e) {}
    try { var PU = global.BimProjetosUI, p = PU && PU._proj; pj = p && p.id != null ? String(p.id) : ""; } catch (e1) {}
    return ob + "|" + pj;
  }
  function primEstado() {
    var B = global.BIM, PR = global.ElePranchaRef, EC = global.EleCircuitos; if (!B || !B.editarEstado || !PR || !PR.plantaPrimitivas || !EC) return null;
    var ee = B.editarEstado(), st = ee && ee.estado; if (!st) return null;
    var fv = B.familiaVersao ? String(B.familiaVersao()) : "", cr = JSON.stringify(lerCriterios() || {}), ob = obraAberta();
    if (primIdent !== ob) { primVelho = {}; primIdent = ob; }   /* outra obra ou outro projeto: nada do desenho guardado do anterior */
    /* o estado do editor é o MESMO objeto enquanto nada muda: a comparação por identidade é de graça; se o objeto mudou sem op nova (refeito), a chave das ops decide */
    if (cachePrim.ref !== st || cachePrim.fv !== fv || cachePrim.cr !== cr || cachePrim.ob !== ob) {
      var ops = B.editarOps ? B.editarOps() || [] : [], ult = ops.length ? ops[ops.length - 1] : null, ch;
      try { ch = ob + "|" + ops.length + "|" + (ult ? JSON.stringify(ult) : ""); } catch (e0) { ch = ob + "|" + ops.length + "|" + Math.random(); }
      if (cachePrim.chave !== ch || cachePrim.fv !== fv || cachePrim.cr !== cr || cachePrim.ob !== ob) cachePrim = { chave: ch, A: null, porPav: {} };
      cachePrim.ref = st; cachePrim.fv = fv; cachePrim.cr = cr; cachePrim.ob = ob; cachePrim.st = st;
    }
    return { PR: PR, EC: EC };
  }
  function primAnalise(M) {
    if (!cachePrim.A) { try { cachePrim.A = M.EC.analisar({ estado: cachePrim.st, avaliarFam: avaliar(), criterios: lerCriterios() }); } catch (e1) { cachePrim.A = { ok: false, motivo: String(e1 && e1.message || e1) }; } }
    return cachePrim.A || { ok: false };
  }
  function primNaoDa(A) {
    if (!A.ok) return { ok: false, motivo: A.motivo || "sem análise de circuitos", itens: [] };
    if (!A.projetoGravado) return { ok: false, motivo: "Rode \"Circuitos e quadro\" para ver a planta como no projeto elétrico.", itens: [] };
    return null;
  }
  function primChave(A, cotaY, esc) {
    var pv = arr(A.leitura && A.leitura.pavimentos), pav = 0, y = Number(cotaY);
    if (isFinite(y)) pv.forEach(function (q, i) { if (isFinite(+q.cota) && +q.cota <= y + 0.3 && +q.cota >= +pv[pav].cota - 1e-9) pav = i; });   /* o pavimento da vista: o mais alto que não passa do nível dela */
    return { pav: pav, kk: pav + "@" + esc };
  }
  function primCalc(M, A, cotaY, esc) {
    var c = primChave(A, cotaY, esc);
    if (!cachePrim.porPav[c.kk]) {
      var r; try { r = M.PR.plantaPrimitivas(A, { pav: c.pav, escala: esc, estado: cachePrim.st, rapido: true, camadas: { arquitetura: false } }); } catch (e2) { r = { ok: false, motivo: String(e2 && e2.message || e2), itens: [] }; }
      cachePrim.porPav[c.kk] = r;
    }
    var rr = cachePrim.porPav[c.kk];
    if (rr && rr.ok) primVelho[primKv(cotaY, esc)] = { r: rr, ob: cachePrim.ob };
    return rr;
  }
  function primKv(cotaY, esc) { return Math.round((+cotaY || 0) * 1000) + "@" + esc; }
  function ocioso(fn) {
    if (typeof global.requestIdleCallback === "function") global.requestIdleCallback(fn, { timeout: 1500 }); else setTimeout(fn, 0);
  }
  /* por que a fatia não pode rodar agora ("" = pode) */
  function primBloqueio() {
    try { var PM = global.BimPlantaModelar; if (PM && PM.ocupado && PM.ocupado()) return "ferramenta"; } catch (e) {}
    try { var doc = global.document; if (doc && doc.hidden) return "escondida"; } catch (e1) {}
    /* ⚠ a UNIÃO dos avisos da fila (primAg.vis) com os da fatia EM CURSO (primAg.visCurso): primPasso2 zera a fila ao começar e o cálculo dura
       segundos; uma vista elétrica ESCONDIDA que pede no meio (Bim2D._refazerFundo, HidSombra.aoPronto) enchia a fila só com ela, o bloqueio
       dizia "sem vista", primPendurar trocava o token e cancelava a planta da vista VISÍVEL (ficava em "Desenhando…"). */
    var fs = [];
    [primAg.vis, global.__r11Mut === "vis" ? null : primAg.visCurso].forEach(function (o) { if (o) Object.keys(o).forEach(function (k) { fs.push(o[k]); }); });
    if (fs.length && !fs.some(function (f) { try { return !!f(); } catch (e2) { return true; } })) return "sem vista";
    return "";
  }
  /* ganchos de teste (a e2e troca para o controle negativo): o bloqueio e a espera lidos pelo objeto exportado */
  function bloqueio() { var U = global.EleCircuitosUI; return U && typeof U._primBloqueio === "function" ? String(U._primBloqueio() || "") : primBloqueio(); }
  function esperaMs() { var U = global.EleCircuitosUI, v = U && U._primEsperaMs != null && U._primEsperaMs !== "" ? Number(U._primEsperaMs) : NaN; return isFinite(v) && v >= 0 ? v : PRIM_ESPERA_MS; }   /* ⚠ null não é 0 (Number(null) = 0) */
  /* o aviso pintado ANTES da fatia: o requestAnimationFrame roda antes da pintura, o setTimeout dentro dele já depois — o cálculo fica no quadro seguinte */
  function proxQuadro(fn) { var raf = global.requestAnimationFrame; if (typeof raf === "function") raf(function () { setTimeout(fn, 0); }); else setTimeout(fn, 0); }
  var ouvindoVis = false;
  function primPendurar(mot) {
    primAg.pendente = mot; if (primAg.h && primAg.h !== true) clearTimeout(primAg.h); primAg.h = null;   /* ⚠ h === true é "calculando": clearTimeout(true) apagaria o timer nº 1 da página (não use typeof number: no Node o timer é objeto) */ primAg.ch = null; primAg.tok++;
    var doc = global.document;   /* a aba volta a aparecer: retoma sozinha (a ferramenta desarmada e a vista aberta de novo voltam pelo redesenho da vista) */
    if (!ouvindoVis && doc && doc.addEventListener) { ouvindoVis = true; doc.addEventListener("visibilitychange", function () { if (!doc.hidden && primAg.pendente) primRetomar(); }); }
  }
  function primRetomar() { primAg.pendente = ""; Object.keys(primAg.pedidos).forEach(function (k) { primAgendar(primAg.pedidos[k].y, primAg.pedidos[k].esc, null); }); }
  function primAgendar(cotaY, esc, o) {
    primAg.pedidos[primKv(cotaY, esc)] = { y: cotaY, esc: esc };
    if (o) {
      var q = String(o.quem || "vista");
      if (typeof o.aoPronto === "function") primAg.cbs[q] = o.aoPronto;
      if (typeof o.aoComecar === "function") primAg.com[q] = o.aoComecar;
      if (typeof o.visivel === "function") primAg.vis[q] = o.visivel;
    }
    var mot = bloqueio(); if (mot) { primPendurar(mot); return; }
    primAg.pendente = "";
    if (primAg.h && primAg.ch === cachePrim.chave) return;   /* o mesmo estado já agendado: o redesenho do zoom não adia o cálculo */
    if (primAg.h && primAg.h !== true) clearTimeout(primAg.h); primAg.ch = cachePrim.chave;   /* idem: h === true não é timer */
    var tok = ++primAg.tok;   /* edição nova = token novo: o que estava esperando (tempo, ocioso, quadro) desiste (e a fatia em etapas, ver primPasso2) */
    primAg.h = setTimeout(function () { if (tok !== primAg.tok) return; primAg.h = true; ocioso(function () { primFatia(tok, primPasso1); }); }, esperaMs());
  }
  /* antes de cada fatia: a edição nova cancela (recomeça a espera), o bloqueio pendura, o aviso é pintado e a conta começa no quadro seguinte */
  function primFatia(tok, fn) {
    function confere() {
      if (tok !== primAg.tok) return null;
      var mot = bloqueio(); if (mot) { primPendurar(mot); return null; }
      var M = primEstado(); if (!M) { primAg.h = null; return null; }
      if (primAg.ch !== cachePrim.chave) { primAg.h = null; primAg.ch = null; primRetomar(); return null; }   /* edição sem redesenho da vista */
      return M;
    }
    if (!confere()) return;
    Object.keys(primAg.com).forEach(function (k) { try { primAg.com[k](); } catch (e) {} });
    proxQuadro(function () { var M = confere(); if (M) fn(M, tok); });
  }
  function primPasso1(M, tok) {
    primAnalise(M);   /* 1ª fatia: a análise */
    setTimeout(function () { if (tok === primAg.tok) ocioso(function () { primFatia(tok, primPasso2); }); }, 0);
  }
  /* ⚠ RODADA 11 (19/12/2026): a 2ª fatia era UMA tarefa de 816–992 ms (Casa 487) que travava a tela ~1,9 s depois de cada edição, com a planta
     elétrica na frente. Agora a planta de cada vista é calculada em ETAPAS (plantaPrimitivas com `etapas`, js/eleprancharef.js): cada laço da planta
     roda ~60 ms e cede o quadro (setTimeout 0). Edição nova no MEIO cancela a fatia em curso — nunca aplica resultado velho: a cada etapa `vivo()`
     confere (a) o token (primAgendar de uma edição nova o troca) e (b) a identidade do cachePrim (primEstado o troca quando o estado do modelo
     mudou, mesmo sem redesenho da vista). Cancelada, devolve os pedidos e os avisos às filas (para a fatia seguinte atender quem pediu) e, se ninguém
     reagendou (edição sem redesenho), pede de novo (primRetomar). Enquanto calcula, `primAg.h` fica `true`: primitivasPendentes() continua dizendo
     "há cálculo em curso". `global.__r11Mut === 'fatia'` é a CONTRAPROVA da e2e: não confere nada e grava o resultado velho no cache atual. */
  var nEt = 0, nCanc = 0;   /* ganchos de teste: etapas executadas e fatias canceladas */
  function cederMs() { var U = global.EleCircuitosUI, v = U && U._primCederMs != null && U._primCederMs !== "" ? Number(U._primCederMs) : NaN; return isFinite(v) && v > 0 ? v : 0; }   /* 0 em produção; a e2e alarga a janela para editar no meio */
  function etapaMs() { var U = global.EleCircuitosUI, v = U && U._primEtapaMs != null && U._primEtapaMs !== "" ? Number(U._primEtapaMs) : NaN; return isFinite(v) && v > 0 ? v : 60; }
  function primCalcEtapas(M, A, cotaY, esc, tok, cp0, aoFim, aoCancelar) {
    var c = primChave(A, cotaY, esc), cancelado = false, jaFim = false, ET;
    function vivo() {
      if (cancelado) return false;
      if (global.__r11Mut === "fatia") return true;
      var ok = tok === primAg.tok;
      if (ok) { try { primEstado(); } catch (eE) {} ok = cachePrim === cp0; }
      if (!ok) { cancelado = true; aoCancelar(); }
      return ok;
    }
    ET = { ms: etapaMs(), ceder: function (fn) { setTimeout(function () { nEt++; fn(); }, cederMs()); }, vivo: vivo,
      fim: function (rr) {
        if (jaFim) return;   /* ⚠ o fim chega UMA vez: o catch abaixo também chama ET.fim, e um erro depois do 1º fim (aoFim, redesenho) o chamaria de novo */
        if (!vivo()) return;
        jaFim = true;
        var alvo = global.__r11Mut === "fatia" ? cachePrim : cp0;   /* a contraprova grava no cache de AGORA (o do estado novo) */
        alvo.porPav[c.kk] = rr;
        if (rr && rr.ok) primVelho[primKv(cotaY, esc)] = { r: rr, ob: alvo.ob };
        setTimeout(aoFim, 0);   /* ⚠ fora do try/catch da etapa e fora do TMIN_PL do etapas.com: a próxima vista e os redesenhos rodam num quadro à parte */
      } };
    try { M.PR.plantaPrimitivas(A, { pav: c.pav, escala: esc, estado: cp0.st, rapido: true, camadas: { arquitetura: false }, etapas: ET }); }
    catch (e2) { ET.fim({ ok: false, motivo: String(e2 && e2.message || e2), itens: [] }); }
  }
  function primPasso2(M, tok) {
    if (!cachePrim.A) { primAg.h = null; primAg.ch = null; primRetomar(); return; }   /* outra edição entre as fatias: recomeça */
    var A = cachePrim.A, cp0 = cachePrim, ped = primAg.pedidos, cbs = primAg.cbs, com = primAg.com, vis = primAg.vis;
    primAg.pedidos = {}; primAg.cbs = {}; primAg.com = {}; primAg.vis = {}; primAg.visCurso = vis; primAg.h = true; primAg.pendente = "";
    function terminou() {
      primAg.visCurso = null;
      Object.keys(cbs).forEach(function (k) { try { cbs[k](); } catch (e3) {} });
      /* alguma vista pediu enquanto calculava (primAgendar guarda o pedido sem agendar: o estado era o mesmo): atende já, o cálculo está no cache.
         ⚠ só com o MESMO token: se uma edição o trocou, esta fatia é velha — não recursa nem deixa primAg.h preso em true (o cálculo já nem é o do estado atual) */
      if (tok === primAg.tok) {
        if (Object.keys(primAg.pedidos).length) { primPasso2(M, tok); return; }
        primAg.h = null;
      } else if (primAg.h === true) { primAg.h = null; primAg.ch = null; if (Object.keys(primAg.pedidos).length) primRetomar(); }
    }
    function cancelar() {
      nCanc++;
      Object.keys(ped).forEach(function (k) { if (!primAg.pedidos[k]) primAg.pedidos[k] = ped[k]; });
      Object.keys(cbs).forEach(function (k) { if (!primAg.cbs[k]) primAg.cbs[k] = cbs[k]; });
      Object.keys(com).forEach(function (k) { if (!primAg.com[k]) primAg.com[k] = com[k]; });
      Object.keys(vis).forEach(function (k) { if (!primAg.vis[k]) primAg.vis[k] = vis[k]; });
      primAg.visCurso = null;
      if (tok === primAg.tok) { primAg.h = null; primAg.ch = null; primRetomar(); }   /* ninguém reagendou: edição sem redesenho da vista */
    }
    if (primNaoDa(A)) { terminou(); return; }
    var ks = Object.keys(ped), i = 0;
    function proxima() {
      if (i >= ks.length) { terminou(); return; }
      var q = ped[ks[i++]], c = primChave(A, q.y, q.esc), ja = cp0.porPav[c.kk];
      if (ja) { if (ja.ok) primVelho[primKv(q.y, q.esc)] = { r: ja, ob: cp0.ob }; proxima(); return; }
      primCalcEtapas(M, A, q.y, q.esc, tok, cp0, proxima, cancelar);   /* 2ª fatia: a planta de cada vista que pediu, em etapas */
    }
    proxima();
  }
  function primitivasVista(cotaY, escala, o) {
    o = o || {};
    var M = primEstado(); if (!M) return null;
    var esc = isFinite(+escala) && +escala > 0 ? +escala : 50;
    if (cachePrim.A || !o.assincrono) {
      var A = primAnalise(M), nd = primNaoDa(A); if (nd) return nd;
      if (!o.assincrono || cachePrim.porPav[primChave(A, cotaY, esc).kk]) return primCalc(M, A, cotaY, esc);
    }
    primAgendar(cotaY, esc, o);
    var v = primVelho[primKv(cotaY, esc)];
    if (v && v.ob === cachePrim.ob) { var c = {}; Object.keys(v.r).forEach(function (k) { c[k] = v.r[k]; }); c.desenhando = true; return c; }
    return { ok: false, desenhando: true, motivo: "Desenhando a planta do projeto elétrico…", itens: [] };
  }
  /* gancho de teste: há cálculo da planta da vista esperando? */
  function primitivasPendentes() { return !!(primAg.h || Object.keys(primAg.pedidos).length); }
  /* gancho de teste: por que está pendurada ("" = não está) */
  function primitivasPendurada() { return primAg.pendente || ""; }
  function memorial() {
    if (trancou("Memorial elétrico")) return;
    var A = analiseAtual(), ED = global.EleDocumentos; if (!A || !ED || !A.ok) { status(A && A.motivo ? A.motivo : (ED ? "O editor 3D não está aberto." : "O gerador dos documentos elétricos não carregou.")); return; }
    var c = ctxCarimbo(); c.estado = estado(); c.avaliarFam = avaliar(); c.criterios = lerCriterios();
    var m = ED.memorial(A, c); if (!m || !m.ok) { status("Memorial não gerado: " + (m && m.motivo ? m.motivo : "sem retorno")); return m; }
    var ok = baixar("Memorial elétrico " + (c.obra || "projeto") + ".html", m.html, "text/html");
    status(ok ? "Memorial elétrico gerado (" + m.secoes.length + " seções, com as citações e a ressalva da norma)." : "Não consegui gerar o memorial.");
    return m;
  }
  function criteriosTela() {
    var EC = global.EleCircuitos, R = global.EleRegras; if (!EC) return;
    var C = EC.criterios(lerCriterios()), spdaTela = C.spda.valor, obraTela = obraAtual();
    /* o que vale de verdade, contando a resposta gravada no quadro */
    var stT = estado(); if (stT) { try { var aT = EC.analisar({ estado: stT, avaliarFam: avaliar(), criterios: lerCriterios() }); if (aT && aT.ok) spdaTela = aT.dps.spda; } catch (eT) {} }
    var linhas = Object.keys(C).map(function (k) {
      var c = C[k], ed = c.nivel === "C" || c.nivel === "X";
      if (k === "spda") return "<tr><td>" + esc(c.nivel) + "</td><td>" + esc(c.rotulo) + "</td><td>" + (obraTela ? selectSpda(spdaTela, 'data-elc-crit="spda"') : "responda na janela Circuitos e quadro (modelo sem obra)") + '</td><td style="font-size:12px">' + esc(c.fonte) + "</td></tr>";
      return "<tr><td>" + esc(c.nivel) + "</td><td>" + esc(c.rotulo) + '</td><td>' + (ed ? '<input data-elc-crit="' + esc(k) + '" type="number" step="0.01" value="' + (k === "alimentadorComprimento" && !(c.alterado || c.informado) ? "" : (Math.round(c.valor * 10000) / 10000)) + '"' + (k === "alimentadorComprimento" ? ' placeholder="vazio = medida do quadro" title="Informe a distância real do medidor ao quadro. Vazio: vale a medida do quadro no modelo; sem ela, 15 m provisórios"' : "") + ' style="width:80px">' : esc(String(c.valor).replace(".", ","))) + '</td><td style="font-size:12px">' + esc(c.fonte) + "</td></tr>";
    }).join("");
    var ov = janela("Critérios dos circuitos", avisoNorma() + (R ? '<p style="font-size:12px">' + ["N", "A", "C", "X"].map(function (k) { return "<b>" + k + "</b> " + esc(R.NIVEIS[k]); }).join(" · ") + "</p>" : "") +
      '<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th>Critério</th><th>Valor</th><th>Fonte</th></tr></thead><tbody>' + linhas + "</tbody></table>" +
      '<div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn primary sm" data-elc-salvar>Salvar</button><button type="button" class="btn ghost sm" data-elc-padrao>Voltar ao padrão</button></div>');
    if (!ov) return;
    ov.addEventListener("click", function (e) {
      var t = e.target; if (!t || !t.hasAttribute) return;
      if (t.hasAttribute("data-elc-salvar")) { var o = {}, alim = null; arr(ov.querySelectorAll("[data-elc-crit]")).forEach(function (i) { var v = parseFloat(String(i.value).replace(",", ".")), k = i.getAttribute("data-elc-crit"); if (k === "alimentadorComprimento") { alim = isFinite(v) && v > 0 ? v : null; return; } if (isFinite(v)) o[k] = v; }); var mudouSpda = o.spda != null && o.spda !== spdaTela; if (mudouSpda) o.spdaEm = Date.now(); else delete o.spda; global.EleCircuitos.gravarCriteriosMesclando(obraAtual(), o, alim); status("Critérios dos circuitos gravados neste aparelho." + (mudouSpda ? " Refaça Circuitos e quadro para atualizar o DPS do quadro." : "")); criteriosTela(); }
      if (t.hasAttribute("data-elc-padrao")) { global.EleCircuitos.criteriosPadrao(obraAtual()); status("Critérios dos circuitos: padrão."); criteriosTela(); }
    });
  }

  var EleCircuitosUI = {
    registrar: function (reg) {
      var R = global.BimRibbon;
      if (!R || !reg || !global.EleCircuitos) return false;
      R.acrescentar("instalacoes", "Instalações", "Circuitos e quadro", [
        { id: "ele-circ", rotulo: "Circuitos\ne quadro", icone: "mais", grande: true, dica: "Divide os pontos em circuitos (luz separada de tomada, cozinha/serviço só delas, aparelho acima de 10 A sozinho), põe o quadro, traça os eletrodutos que faltam pelo teto e pela parede, dimensiona cabo, disjuntor, DR e DPS (NBR 5410:2004) e grava o projeto no quadro. Um Ctrl+Z desfaz; rodar de novo não duplica." },
        { id: "ele-circ-auditar", rotulo: "Auditar\ncircuitos", icone: "calculadora", grande: true, dica: "Confere o projeto gravado: circuito sobrecarregado, queda de tensão, falta de DR ou DPS, seção abaixo da mínima, eletroduto lotado, luz e tomada juntas — cada item com Corrigir e Mostrar no 3D." },
        { id: "ele-circ-pranchas", rotulo: "Pranchas\nelétricas", icone: "mais", grande: true, tipo: "menu", dica: "Quadro de cargas e diagrama unifilar no carimbo RA, e o memorial com as citações.",
          itens: [{ id: "ele-circ-pdf", rotulo: "Pranchas (PDF)", icone: "mais" }, { id: "ele-circ-dxf", rotulo: "Pranchas (DXF)", icone: "mais" }, { id: "ele-circ-memorial", rotulo: "Memorial (HTML)", icone: "mais" }] },
        { id: "ele-circ-criterios", rotulo: "Critérios dos\ncircuitos", icone: "regua", grande: true, dica: "Os números usados, com o nível da fonte; os de critério RA (limites por circuito, comprimento do alimentador, posição do quadro) editáveis neste aparelho." }
      ]);
      reg["ele-circ"] = function () { lancar(); return true; };
      reg["ele-circ-auditar"] = function () { auditar(); return true; };
      reg["ele-circ-pranchas"] = function () { return true; };
      reg["ele-circ-pdf"] = function () { pranchas("pdf"); return true; };
      reg["ele-circ-dxf"] = function () { pranchas("dxf"); return true; };
      reg["ele-circ-memorial"] = function () { memorial(); return true; };
      reg["ele-circ-criterios"] = function () { criteriosTela(); return true; };
      return true;
    },
    lancar: lancar, auditar: auditar, pranchas: pranchas, pranchasNasAbas: pranchasNasAbas, refazerImagens: refazerImagens, memorial: memorial, criterios: criteriosTela, liberada: liberada,
    primitivasVista: primitivasVista, primitivasPendentes: primitivasPendentes, primitivasPendurada: primitivasPendurada, _migrarFolhasEle: migrarFolhasEle,
    /* ganchos de teste (e2e-bim-velocidade-r11): o contexto da planta (a análise e o motor) e o estado do cache da fatia */
    _primDiag: function () { return { etapas: nEt, canceladas: nCanc, curso: primAg.h === true }; },
    _primContexto: function () { var M = primEstado(); if (!M) return null; var A = primAnalise(M); return { PR: M.PR, A: A, st: cachePrim.st, cp: cachePrim }; },
    _primPorPav: function () { return cachePrim.porPav; },
    _primBloqueio: null, _primEsperaMs: null, _primEtapaMs: null, _primCederMs: null
  };
  global.EleCircuitosUI = EleCircuitosUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EleCircuitosUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
