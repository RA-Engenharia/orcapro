/* =====================================================================
 * infsuperficieui.js — A TELA DAS SUPERFÍCIES (INF-1, NativBIM Infra; prévia `?previa=modelador`), aba "Massa e terreno" / disciplina Infraestrutura.
 * O motor é o js/infsuperficie.js (puro) e o LandXML é o js/inflandxml.js. Esta tela só desenha e manda ops.
 *
 * UMA JANELA DE TRABALHO (botão "Superfícies" da fita): à esquerda a lista de superfícies (papel, visível) e as ferramentas; à direita a PLANTA da superfície ativa
 * com o que a ferramenta mostra; embaixo da lista a legenda e o relatório.
 *   Superfícies · Linha de quebra · Contorno / Ilha · Analisar (declividade, cotas, escoamento, bacia) · Comparar (volume e mapa de calor)
 *   · Qualidade · Simplificar · Editar cota · Trocar diagonal · LandXML (importar / exportar).
 * Tudo que muda o modelo é UMA op topossolido (campos opcionais quebras, limite, ilhas, papel — js/bimterreno.js) e vai pelo mesmo caminho do resto do BIM:
 * Ctrl+Z desfaz. Sem a prévia nada daqui roda.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó,
     e mousemove/mouseup/resize passam por OUVIR, que liga o mesmo ouvinte também à janela nova. ⚠ Voltar a usar global.document quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-sup", ev, fn); else global.addEventListener(ev, fn); }
  function IS() { return global.InfSuperficie || null; }
  function BTm() { return global.BimTerreno || null; }
  function LX() { return global.InfLandXML || null; }
  function B() { return global.BIM || null; }
  function TUI() { return global.BimTerrenoUI || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function n2(v, c) { var x = Number(v); return isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }

  var COR_QUEBRA = { crista: "#b3261e", pe: "#1565c0", meiofio: "#6a1b9a", agua: "#00838f", diagonal: "#555555", outra: "#e65100" };
  var ROT_QUEBRA = { crista: "Crista", pe: "Pé", meiofio: "Meio-fio", agua: "Borda d'água", outra: "Outra" };
  var MODOS = [["ver", "Malha e curvas"], ["declividade", "Declividade em faixas"], ["cotas", "Cotas em faixas"], ["escoamento", "Escoamento e talvegues"], ["bacia", "Bacia de contribuição"], ["calor", "Comparar: mapa de calor"]];

  var U = { aberto: false, sel: null, ref: null, vis: {}, modo: "ver", tool: null, pts: [], msg: [], tipoQuebra: "crista", cotaManual: "", passoCotas: "", limites: "3, 8, 15, 30", erroSimp: "0,05",
            exutorio: null, view: null, cache: {}, el: {}, legenda: "", relatorio: "" };

  /* ---------------------------------------------------------- dados */
  function lista() { var st = estado(); return st && st.terreno && IS() ? IS().listar(st.terreno) : []; }
  function ativa() {
    var L = lista(); if (!L.length) return null;
    var a = L.filter(function (s) { return String(s.id) === String(U.sel); })[0];
    if (!a) { a = L[0]; U.sel = a.id; }
    return a;
  }
  function refSup() {
    var L = lista(), a = ativa(); if (!a) return null;
    var r = L.filter(function (s) { return String(s.id) === String(U.ref) && String(s.id) !== String(a.id); })[0];
    if (!r) { var cand = L.filter(function (s) { return String(s.id) !== String(a.id); }); r = cand.filter(function (s) { return s.papel === "projeto" || s.papel === "final"; })[0] || cand[0] || null; }
    return r || null;
  }
  function memo(chave, f) { if (!(chave in U.cache)) U.cache[chave] = f(); return U.cache[chave]; }
  function assinatura(s) { return s.id + "|" + s.S.P.length + "|" + s.S.T.length + "|" + s.S.areaProjetada.toFixed(4) + "|" + s.S.zmin.toFixed(4) + "|" + s.S.zmax.toFixed(4) + "|" + (s.S.fixas ? s.S.fixas.length : 0); }
  function enviar(o) { var t = TUI(); if (t && t._enviar) return t._enviar(o); return false; }
  function novoId() { var t = TUI(); return t && t._novoId ? t._novoId() : "t" + Date.now().toString(36); }

  /* ---------------------------------------------------------- janela */
  function css() {
    if (DOC().getElementById("inf-sup-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-sup-css";
    st.textContent =
      "#inf-sup{position:fixed;left:50%;top:54px;transform:translateX(-50%);width:min(1180px,calc(100vw - 24px));height:min(700px,calc(100vh - 70px));background:#fff;color:#1b2a1b;border:1px solid #9bb59a;border-radius:10px;box-shadow:0 14px 48px rgba(0,0,0,.35);z-index:9500;display:flex;flex-direction:column;font:13px/1.35 'Segoe UI',system-ui,sans-serif}" +
      "#inf-sup .is-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:#3E7D3A;color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}" +
      "#inf-sup .is-topo span{flex:1}#inf-sup .is-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-sup .is-corpo{flex:1;display:flex;min-height:0}" +
      "#inf-sup .is-esq{width:318px;border-right:1px solid #d5e0d4;overflow:auto;padding:10px 12px;background:#f6f9f5}" +
      "#inf-sup .is-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
      "#inf-sup h4{margin:10px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#4d6b4b}" +
      "#inf-sup .is-sup{display:flex;align-items:center;gap:6px;padding:4px 6px;border:1px solid transparent;border-radius:6px;cursor:pointer}#inf-sup .is-sup.on{background:#e3efe1;border-color:#9bb59a}" +
      "#inf-sup .is-sup b{flex:1;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#inf-sup select,#inf-sup input[type=text]{font:inherit;padding:2px 4px;border:1px solid #b9c9b8;border-radius:4px;background:#fff;color:inherit}" +
      "#inf-sup .is-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 9px;border:1px solid #9bb59a;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1b2a1b}#inf-sup .is-bt:hover{background:#eaf3e8}#inf-sup .is-bt.on{background:#3E7D3A;color:#fff;border-color:#3E7D3A}" +
      "#inf-sup .is-barra{display:flex;gap:6px;align-items:center;padding:7px 10px;border-bottom:1px solid #d5e0d4;flex-wrap:wrap}" +
      "#inf-sup .is-cv{flex:1;min-height:0;position:relative;background:#fbfcfa}#inf-sup canvas{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}" +
      "#inf-sup .is-leg{max-height:210px;overflow:auto;border-top:1px solid #d5e0d4;padding:8px 12px;background:#fff}" +
      "#inf-sup .is-leg table{border-collapse:collapse;width:100%}#inf-sup .is-leg td{padding:2px 6px;border-bottom:1px solid #eef3ee}#inf-sup .is-sw{display:inline-block;width:16px;height:12px;border:1px solid rgba(0,0,0,.25);vertical-align:middle}" +
      "#inf-sup .is-msg{margin-top:8px;font-size:12px;color:#33502f;white-space:pre-wrap}#inf-sup .is-aviso{color:#8a4b00}";
    DOC().head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var el = d.getElementById("inf-sup"); if (el) return el;
    el = d.createElement("div"); el.id = "inf-sup"; RAIZ = el;
    el.innerHTML = "<div class='is-topo'><span>Superfícies do terreno</span><button class='is-x' data-is='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='is-corpo'><div class='is-esq' id='is-esq'></div><div class='is-dir'><div class='is-barra' id='is-barra'></div><div class='is-cv' id='is-cv'><canvas id='is-canvas'></canvas></div><div class='is-leg' id='is-leg'></div></div></div>";
    d.body.appendChild(el);
    el.addEventListener("click", function (e) {
      var t = e.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION")) return;
      while (t && t !== el && !(t.getAttribute && t.getAttribute("data-is"))) t = t.parentNode;
      if (t && t !== el && t.getAttribute) acao(t.getAttribute("data-is"), t);
    });
    el.addEventListener("change", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-isc")) mudou(t.getAttribute("data-isc"), t); });
    var cv = d.getElementById("is-canvas");
    cv.addEventListener("click", function (e) { var r = cv.getBoundingClientRect(); noMapa(e.clientX - r.left, e.clientY - r.top, e); });
    cv.addEventListener("dblclick", function (e) { if (U.tool === "quebra" || U.tool === "contorno" || U.tool === "ilha") { concluir(); } });
    OUVIR("resize", function () { if (U.aberto) desenhar(); });
    return el;
  }

  /* ---------------------------------------------------------- painel esquerdo e barra */
  function painel() {
    var d = DOC(), L = lista(), a = ativa(), h = [];
    h.push("<h4>Superfícies da obra</h4>");
    if (!L.length) h.push("<div class='is-msg'>Nenhuma superfície ainda. Use o botão <b>Importar LandXML</b> abaixo, ou crie o terreno em Massa e terreno (Topossólido, Curvas do DXF ou Pontos do levantamento).</div>");
    L.forEach(function (s) {
      var on = a && String(s.id) === String(a.id);
      h.push("<div class='is-sup" + (on ? " on" : "") + "' data-is='sel' data-id='" + esc(s.id) + "'><input type='checkbox' data-isc='vis' data-id='" + esc(s.id) + "'" + (U.vis[s.id] !== false ? " checked" : "") + " title='Visível'>" +
        "<b title='" + esc(s.nome) + "'>" + esc(s.nome) + "</b><select data-isc='papel' data-id='" + esc(s.id) + "'>" + Object.keys(IS().PAPEIS).map(function (k) { return "<option value='" + k + "'" + (s.papel === k ? " selected" : "") + ">" + IS().PAPEIS[k] + "</option>"; }).join("") + "</select></div>");
    });
    if (a) h.push("<div class='is-msg'>" + n2(a.S.areaProjetada, 1) + " m² projetados · " + a.S.P.length + " pontos · " + a.S.T.length + " triângulos · cotas " + n2(a.S.zmin) + " a " + n2(a.S.zmax) + " m" +
      (a.S.fixas && a.S.fixas.length ? " · " + a.S.fixas.length + " arestas fixas" : "") + "</div>");
    if (a && a.el && a.el.geo && global.InfMapa) h.push("<div class='is-msg is-aviso'>" + esc(global.InfMapa.resumo(a.el.geo)) + "<br><b>Atenção:</b> " + esc(a.el.geo.aviso || global.InfMapa.AVISO) + "</div>");
    h.push("<h4>Linhas de quebra, contorno e ilhas</h4>");
    h.push("<button class='is-bt" + (U.tool === "quebra" ? " on" : "") + "' data-is='tool' data-t='quebra'>Linha de quebra</button><select data-isc='tipoQuebra'>" + Object.keys(ROT_QUEBRA).map(function (k) { return "<option value='" + k + "'" + (U.tipoQuebra === k ? " selected" : "") + ">" + ROT_QUEBRA[k] + "</option>"; }).join("") + "</select>");
    h.push("<div style='margin:3px 0'>Cota da quebra: <input type='text' size='6' data-isc='cotaManual' value='" + esc(U.cotaManual) + "' placeholder='do terreno'> m</div>");
    h.push("<button class='is-bt" + (U.tool === "contorno" ? " on" : "") + "' data-is='tool' data-t='contorno'>Contorno</button><button class='is-bt" + (U.tool === "ilha" ? " on" : "") + "' data-is='tool' data-t='ilha'>Ilha (buraco)</button>");
    if (U.tool === "quebra" || U.tool === "contorno" || U.tool === "ilha") h.push("<div><button class='is-bt' data-is='concluir'>Concluir (" + U.pts.length + " pontos)</button><button class='is-bt' data-is='cancelar'>Cancelar</button></div>");
    if (a && a.el) {
      var q = arr(a.el.quebras).length, il = arr(a.el.ilhas).length, lim = arr(a.el.limite).length;
      h.push("<div class='is-msg'>" + q + " linha(s) de quebra · contorno " + (lim ? "sim" : "não") + " · " + il + " ilha(s)</div>");
      if (q || lim || il) h.push("<button class='is-bt' data-is='limpar'>Remover quebras e contorno</button>");
    }
    h.push("<h4>Analisar</h4>");
    MODOS.forEach(function (m) { h.push("<button class='is-bt" + (U.modo === m[0] && !U.tool ? " on" : "") + "' data-is='modo' data-m='" + m[0] + "'>" + m[1] + "</button>"); });
    h.push("<div style='margin-top:3px'>Faixas de declividade (%): <input type='text' size='14' data-isc='limites' value='" + esc(U.limites) + "'></div>");
    h.push("<div>Passo das cotas (m): <input type='text' size='5' data-isc='passoCotas' value='" + esc(U.passoCotas) + "' placeholder='auto'></div>");
    var L2 = L.filter(function (s) { return a && String(s.id) !== String(a.id); });
    if (L2.length) h.push("<div style='margin-top:3px'>Comparar com: <select data-isc='ref'>" + L2.map(function (s) { var r = refSup(); return "<option value='" + esc(s.id) + "'" + (r && String(r.id) === String(s.id) ? " selected" : "") + ">" + esc(s.nome) + " (" + IS().PAPEIS[s.papel] + ")</option>"; }).join("") + "</select></div>");
    h.push("<h4>Edição e qualidade</h4>");
    h.push("<button class='is-bt' data-is='qualidade'>Relatório de qualidade</button><button class='is-bt" + (U.tool === "cota" ? " on" : "") + "' data-is='tool' data-t='cota'>Editar cota</button><button class='is-bt" + (U.tool === "diagonal" ? " on" : "") + "' data-is='tool' data-t='diagonal'>Trocar diagonal</button>");
    h.push("<div>Simplificar com erro máximo <input type='text' size='5' data-isc='erroSimp' value='" + esc(U.erroSimp) + "'> m <button class='is-bt' data-is='simplificar'>Simplificar</button></div>");
    if (U.tool === "cota") h.push("<div>Nova cota: <input type='text' size='7' data-isc='cotaManual' value='" + esc(U.cotaManual) + "'> m (clique no ponto)</div>");
    h.push("<h4>LandXML 1.2</h4><button class='is-bt' data-is='importar'>Importar LandXML</button><button class='is-bt' data-is='exportar'>Exportar LandXML</button>");
    h.push("<div class='is-msg' id='is-msg'>" + U.msg.map(function (m) { return /^!/.test(m) ? "<span class='is-aviso'>" + esc(m.slice(1)) + "</span>" : esc(m); }).join("\n") + "</div>");
    d.getElementById("is-esq").innerHTML = h.join("");
    d.getElementById("is-barra").innerHTML = "<b>" + (U.tool ? "Ferramenta: " + ({ quebra: "linha de quebra", contorno: "contorno", ilha: "ilha", cota: "editar cota", diagonal: "trocar diagonal" }[U.tool]) + " — clique na planta" + (U.tool === "quebra" || U.tool === "contorno" || U.tool === "ilha" ? " (duplo clique conclui)" : "")
      : (MODOS.filter(function (m) { return m[0] === U.modo; })[0] || ["", ""])[1]) + "</b>" + (U.modo === "bacia" && !U.tool ? "<span>— clique o exutório na planta</span>" : "");
  }
  function msg(l, aviso) { U.msg.push((aviso ? "!" : "") + l); if (U.msg.length > 8) U.msg.shift(); }

  /* ---------------------------------------------------------- ações */
  function acao(k, t) {
    var a = ativa();
    if (k === "fechar") { fechar(); return; }
    if (k === "sel") { U.sel = t.getAttribute("data-id"); U.pts = []; U.exutorio = null; U.cache = {}; atualizar(); return; }
    if (k === "tool") { U.tool = U.tool === t.getAttribute("data-t") ? null : t.getAttribute("data-t"); U.man = false; U.pts = []; atualizar(); return; }
    if (k === "modo") { U.modo = t.getAttribute("data-m"); U.tool = null; U.pts = []; atualizar(); return; }
    if (k === "concluir") { concluir(); return; }
    if (k === "cancelar") { U.man = false; U.pts = []; U.tool = null; atualizar(); return; }
    if (!a && k !== "importar") { msg("Sem superfície ativa.", true); atualizar(); return; }
    if (k === "limpar") { var o = BTm().op("topossolido", a.id, { quebras: null, limite: null, ilhas: null }); enviar(o); msg("Quebras, contorno e ilhas removidos de " + a.nome + "."); depois(); return; }
    if (k === "qualidade") { relQualidade(a); return; }
    if (k === "simplificar") { simplificar(a); return; }
    if (k === "exportar") { exportar(); return; }
    if (k === "importar") { importar(); return; }
  }
  function mudou(k, t) {
    var v = t.value;
    if (k === "vis") { U.vis[t.getAttribute("data-id")] = !!t.checked; desenhar(); return; }
    if (k === "papel") { var s = lista().filter(function (q) { return String(q.id) === t.getAttribute("data-id"); })[0]; if (s) { enviar(BTm().op("topossolido", s.id, { papel: v })); msg("Papel de " + s.nome + ": " + IS().PAPEIS[v] + "."); depois(); } return; }
    if (k === "tipoQuebra") U.tipoQuebra = v;
    else if (k === "cotaManual") U.cotaManual = v;
    else if (k === "limites") { U.limites = v; U.cache = {}; atualizar(); }
    else if (k === "passoCotas") { U.passoCotas = v; U.cache = {}; atualizar(); }
    else if (k === "erroSimp") U.erroSimp = v;
    else if (k === "ref") { U.ref = v; U.cache = {}; atualizar(); }
  }
  function numBr(v) { var x = parseFloat(String(v).replace(",", ".")); return isFinite(x) ? x : NaN; }
  function depois() { U.cache = {}; global.setTimeout(function () { if (U.aberto) atualizar(); }, 450); }

  /* o clique na planta: coordenada do mundo, com ímã nos vértices da superfície */
  function noMapa(px, py, ev) {
    var a = ativa(); if (!a || !U.view) return;
    var w = deTela(px, py), S = a.S;
    if (U.tool === "quebra" || U.tool === "contorno" || U.tool === "ilha") {
      var v = vertice(S, px, py, 8), x = v ? S.P[v.i][0] : w[0], z = v ? S.P[v.i][1] : w[1], y = v ? S.P[v.i][2] : BTm().cota(S, x, z);
      if (U.tool === "quebra") {
        var cm = numBr(U.cotaManual); if (isFinite(cm)) { y = cm; U.man = true; }
        if (y == null) { msg("Esse ponto está fora do levantamento: informe a Cota da quebra.", true); atualizar(); return; }
        U.pts.push({ x: Math.round(x * 1e4) / 1e4, z: Math.round(z * 1e4) / 1e4, y: Math.round(y * 1e4) / 1e4 });
      } else U.pts.push({ x: Math.round(x * 1e4) / 1e4, z: Math.round(z * 1e4) / 1e4 });
      atualizar(); return;
    }
    if (U.tool === "cota") {
      var v2 = vertice(S, px, py, 10), nc = numBr(U.cotaManual);
      if (!v2) { msg("Clique perto de um ponto do levantamento.", true); atualizar(); return; }
      if (!isFinite(nc)) { msg("Digite a nova cota antes de clicar no ponto.", true); atualizar(); return; }
      var q = S.P[v2.i], el = a.el, pts = arr(el.pontos), nova = IS().editarCota(pts, q[0], q[1], nc);
      if (!nova) { msg("Esse ponto é vértice de quebra ou contorno (sem cota própria no levantamento): edite a quebra.", true); atualizar(); return; }
      enviar(BTm().op("topossolido", a.id, { pontos: nova })); msg("Ponto (" + n2(q[0]) + "; " + n2(q[1]) + "): cota " + n2(q[2]) + " → " + n2(nc) + " m. Ctrl+Z desfaz."); depois(); return;
    }
    if (U.tool === "diagonal") {
      var ar = arestaPerto(S, px, py, 8);
      if (!ar) { msg("Clique perto de uma aresta.", true); atualizar(); return; }
      var r = IS().trocarDiagonal(S, ar[0], ar[1]);
      if (!r.ok) { msg(r.motivo, true); atualizar(); return; }
      var qs = arr(a.el.quebras).concat([{ id: "d" + Date.now().toString(36), tipo: "diagonal", pts: r.quebra.pts }]);
      enviar(BTm().op("topossolido", a.id, { quebras: qs })); msg("Diagonal trocada (guardada como aresta fixa)."); depois(); return;
    }
    if (U.modo === "bacia") { U.exutorio = w; U.cache = {}; atualizar(); }
  }
  function concluir() {
    var a = ativa(); if (!a) return;
    var n = U.pts.length;
    if (U.tool === "quebra") {
      if (n < 2) { msg("A linha de quebra precisa de 2 pontos ou mais.", true); atualizar(); return; }
      var pq = U.pts.slice();
      /* cota "do terreno": a linha ganha um vértice em cada cruzamento com a malha atual, com a cota do terreno ali (quebra com cota digitada não muda) */
      if (!U.man) { var dq = IS().densificarQuebra(a.S, pq); if (dq.length <= 2000) pq = dq; }
      U.man = false; n = pq.length;
      var qs = arr(a.el.quebras).concat([{ id: "q" + Date.now().toString(36), tipo: U.tipoQuebra, pts: pq }]);
      if (!enviar(BTm().op("topossolido", a.id, { quebras: qs }))) msg("A obra recusou a linha (limite de pontos?).", true); else msg("Linha de quebra (" + ROT_QUEBRA[U.tipoQuebra] + ", " + n + " pontos) gravada em " + a.nome + ".");
    } else if (U.tool === "contorno") {
      if (n < 3) { msg("O contorno precisa de 3 pontos ou mais.", true); atualizar(); return; }
      enviar(BTm().op("topossolido", a.id, { limite: U.pts.slice() })); msg("Contorno externo (" + n + " vértices) gravado: o que fica fora dele sai da superfície.");
    } else if (U.tool === "ilha") {
      if (n < 3) { msg("A ilha precisa de 3 pontos ou mais.", true); atualizar(); return; }
      enviar(BTm().op("topossolido", a.id, { ilhas: arr(a.el.ilhas).concat([{ nome: "Ilha " + (arr(a.el.ilhas).length + 1), pts: U.pts.slice() }]) })); msg("Ilha (" + n + " vértices) gravada: vira buraco na superfície.");
    }
    U.pts = []; depois();
  }
  function relQualidade(a) {
    var q = IS().qualidade(a.S, { pontos: a.el.pontos });
    var t = ["Qualidade de " + a.nome + ": " + (q.ok ? "sem problemas." : "ATENÇÃO.")];
    t.push(q.resumo.pontos + " pontos, " + q.resumo.triangulos + " triângulos, menor ângulo " + n2(q.resumo.menorAngulo, 2) + "°, maior aresta " + n2(q.resumo.maiorAresta, 1) + " m.");
    q.avisos.forEach(function (x) { t.push("! " + x); });
    U.relatorio = q;
    msg(t.join("\n").replace(/\n! /g, "\n!"));
    atualizar();
  }
  function simplificar(a) {
    var e = numBr(U.erroSimp); if (!(e > 0)) { msg("Informe o erro máximo em metros (ex.: 0,05).", true); atualizar(); return; }
    msg("Simplificando " + a.nome + " com erro máximo " + n2(e, 3) + " m...");
    atualizar();
    global.setTimeout(function () {
      var r = IS().simplificar(a.el.pontos, e, { quebras: a.el.quebras, limite: a.el.limite, ilhas: a.el.ilhas });
      var o = BTm().op("topossolido", novoId(), { pontos: r.pontos, quebras: a.el.quebras || undefined, limite: a.el.limite || undefined, ilhas: a.el.ilhas || undefined, nome: a.nome + " (simplificada " + n2(e, 3) + " m)", papel: a.papel, origem: "pontos" });
      if (!o) { msg("Resultado inválido.", true); atualizar(); return; }
      enviar(o);
      msg("Nova superfície: " + r.antes + " → " + r.depois + " pontos (" + r.removidos + " removidos). Erro máximo medido nos pontos do levantamento: " + n2(r.erroReal, 4) + " m (limite " + n2(e, 3) + ").");
      depois();
    }, 30);
  }

  /* ---------------------------------------------------------- LandXML */
  function baixar(nome, texto, tipo) {
    var d = DOC(), b = new global.Blob([texto], { type: tipo || "application/xml" }), url = global.URL.createObjectURL(b), a = d.createElement("a");
    a.href = url; a.download = nome; d.body.appendChild(a); a.click(); d.body.removeChild(a); global.setTimeout(function () { global.URL.revokeObjectURL(url); }, 2000);
  }
  function exportar() {
    var L = lista().filter(function (s) { return U.vis[s.id] !== false; });
    if (!L.length) { msg("Nada visível para exportar.", true); atualizar(); return; }
    var xml = LX().escrever(L.map(function (s) { return { nome: s.nome, desc: IS().PAPEIS[s.papel], S: s.S, quebras: s.el.quebras }; }), { projeto: "Obra" });
    U.ultimoXml = xml;
    baixar("superficies-landxml.xml", xml);
    msg("LandXML 1.2 gravado: " + L.length + " superfície(s), coordenadas locais da obra (N = −z, E = x).");
    atualizar();
  }
  function importarTexto(texto, nomeArq) {
    var r = LX().ler(texto, { origem: "auto" });
    if (!r.ok) { msg(r.motivo || "Arquivo inválido.", true); atualizar(); return r; }
    var n = 0, MAX = 5000;
    r.superficies.forEach(function (sf) {
      var op = LX().paraOp(sf), pts = op.pontos, simp = null;
      if (pts.length < 3) { msg("Superfície \"" + sf.nome + "\" sem pontos suficientes.", true); return; }
      if (pts.length > MAX) { simp = IS().simplificar(pts, 0.05, { quebras: op.quebras }); pts = simp.pontos; msg("\"" + sf.nome + "\": " + op.pontos.length + " pontos passam do limite de " + MAX + " por superfície; simplificada com erro máximo 0,05 m (" + pts.length + " pontos, erro medido " + n2(simp.erroReal, 4) + " m).", true); }
      var o = BTm().op("topossolido", novoId(), { pontos: pts, quebras: op.quebras.length ? op.quebras : undefined, nome: (sf.nome || nomeArq || "LandXML").slice(0, 80), origem: "pontos", papel: "existente" });
      if (!o) { msg("Superfície \"" + sf.nome + "\" fora dos limites do modelo.", true); return; }
      enviar(o); n++;
    });
    if (!r.superficies.length && r.cgpoints.length >= 3) {
      var pts2 = r.cgpoints.filter(function (c) { return isFinite(c.y); }).map(function (c) { return { x: c.x, z: c.z, y: c.y }; });
      var o2 = pts2.length >= 3 ? BTm().op("topossolido", novoId(), { pontos: pts2.slice(0, 5000), nome: (nomeArq || "CgPoints").replace(/\.xml$/i, "").slice(0, 80), origem: "pontos", papel: "existente" }) : null;
      if (o2) { enviar(o2); n++; msg("Pontos de levantamento (CgPoints): " + Math.min(5000, pts2.length) + " pontos viraram uma superfície."); }
    }
    msg("LandXML lido: " + n + " superfície(s)" + (r.origem ? "; origem local E " + r.origem.e + " N " + r.origem.n + " (coordenadas muito grandes foram deslocadas)." : "."));
    r.avisos.forEach(function (x) { msg(x, true); });
    depois();
    return r;
  }
  function importar() {
    var d = DOC(), inp = d.createElement("input"); inp.type = "file"; inp.accept = ".xml,.landxml";
    inp.onchange = function () { var f = inp.files && inp.files[0]; if (!f) return; var rd = new global.FileReader(); rd.onload = function () { importarTexto(String(rd.result || ""), f.name); }; rd.readAsText(f); };
    inp.click();
  }

  /* ---------------------------------------------------------- desenho */
  function caixaVisivel() {
    var L = lista().filter(function (s) { return U.vis[s.id] !== false; }), a = ativa(), x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    if (a && L.indexOf(a) < 0) L.push(a);
    L.forEach(function (s) { s.S.P.forEach(function (p) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < z0) z0 = p[1]; if (p[1] > z1) z1 = p[1]; }); });
    return isFinite(x0) ? [x0, z0, x1, z1] : null;
  }
  function deTela(px, py) { var v = U.view; return [v.x0 + (px - v.ox) / v.k, v.z0 + (py - v.oy) / v.k]; }
  function paraTela(x, z) { var v = U.view; return [v.ox + (x - v.x0) * v.k, v.oy + (z - v.z0) * v.k]; }
  function vertice(S, px, py, raio) {
    var m = null, md = raio * raio;
    for (var i = 0; i < S.P.length; i++) { var t = paraTela(S.P[i][0], S.P[i][1]), dx = t[0] - px, dy = t[1] - py, d = dx * dx + dy * dy; if (d <= md) { md = d; m = { i: i }; } }
    return m;
  }
  function arestaPerto(S, px, py, raio) {
    var w = deTela(px, py), k = IS().triDe(S, w[0], w[1]), m = null, md = raio;
    if (k < 0) return null;
    var t = S.T[k];
    for (var e = 0; e < 3; e++) {
      var a = paraTela(S.P[t[e]][0], S.P[t[e]][1]), b = paraTela(S.P[t[(e + 1) % 3]][0], S.P[t[(e + 1) % 3]][1]);
      var dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy, u = L2 > 0 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / L2)) : 0;
      var d = Math.sqrt(Math.pow(a[0] + u * dx - px, 2) + Math.pow(a[1] + u * dy - py, 2));
      if (d <= md) { md = d; m = [t[e], t[(e + 1) % 3]]; }
    }
    return m;
  }
  function ajustar() {
    var cv = DOC().getElementById("is-canvas"), host = DOC().getElementById("is-cv"); if (!cv || !host) return null;
    var r = global.devicePixelRatio || 1, w = host.clientWidth, h = host.clientHeight;
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
    var bx = caixaVisivel(); if (!bx) return { cv: cv, r: r, w: w, h: h };
    var m = 28, dx = (bx[2] - bx[0]) || 1, dz = (bx[3] - bx[1]) || 1, k = Math.min((w - 2 * m) / dx, (h - 2 * m) / dz);
    U.view = { k: k, x0: bx[0], z0: bx[1], ox: (w - dx * k) / 2, oy: (h - dz * k) / 2, w: w, h: h };
    return { cv: cv, r: r, w: w, h: h };
  }
  function poligono(c, pts, fill, stroke, lw) {
    if (!pts.length) return; c.beginPath();
    pts.forEach(function (p, i) { var t = paraTela(p[0], p[1]); if (i) c.lineTo(t[0], t[1]); else c.moveTo(t[0], t[1]); });
    c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); }
  }
  function seta(c, x, y, dx, dz, tam, cor) {
    var t = paraTela(x, y), L = tam, ax = t[0] - dx * L / 2, ay = t[1] - dz * L / 2, bx = t[0] + dx * L / 2, by = t[1] + dz * L / 2;
    c.strokeStyle = cor; c.fillStyle = cor; c.lineWidth = 1.4; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke();
    var h = 4.2, px = -dz, py = dx; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - dx * h * 1.6 + px * h * 0.8, by - dz * h * 1.6 + py * h * 0.8); c.lineTo(bx - dx * h * 1.6 - px * h * 0.8, by - dz * h * 1.6 - py * h * 0.8); c.closePath(); c.fill();
  }
  function limitesDecl() { var v = U.limites.split(/[;,\s]+/).map(numBr).filter(function (x) { return isFinite(x) && x > 0; }); return v.length ? v : IS().LIMITES_DECLIVIDADE; }

  function desenhar() {
    var d = DOC(); if (!U.aberto || !d.getElementById("is-canvas")) return;
    var a = ativa(), ctx = ajustar(); if (!ctx) return;
    var c = ctx.cv.getContext("2d"); c.setTransform(ctx.r, 0, 0, ctx.r, 0, 0); c.clearRect(0, 0, ctx.w, ctx.h);
    c.fillStyle = "#fbfcfa"; c.fillRect(0, 0, ctx.w, ctx.h);
    var leg = "";
    if (!a || !U.view) { c.fillStyle = "#6b7d6a"; c.font = "14px sans-serif"; c.fillText("Sem superfície para desenhar.", 24, 40); d.getElementById("is-leg").innerHTML = "<div class='is-msg'>Importe um LandXML ou crie o terreno em Massa e terreno.</div>"; return; }
    var S = a.S, sig = assinatura(a), P = S.P, T = S.T;
    /* as outras superfícies visíveis, em traço fino por baixo */
    lista().forEach(function (s) { if (String(s.id) === String(a.id) || U.vis[s.id] === false) return; var cs = memo("curvas|" + assinatura(s), function () { return BTm().curvas(s.S, Math.max(0.5, (s.S.zmax - s.S.zmin) / 12)); }); c.strokeStyle = "rgba(100,100,120,.45)"; c.lineWidth = 1; cs.forEach(function (cur) { c.beginPath(); cur.pts.forEach(function (p, i) { var t = paraTela(p[0], p[1]); if (i) c.lineTo(t[0], t[1]); else c.moveTo(t[0], t[1]); }); c.stroke(); }); });
    if (U.modo === "declividade" && !U.tool) {
      var lim = limitesDecl(), dc = memo("decl|" + sig + "|" + lim.join(","), function () { return IS().declividade(S, lim); });
      T.forEach(function (t, k) { poligono(c, [P[t[0]], P[t[1]], P[t[2]]], dc.faixas[dc.tri[k]].cor, null); });
      leg = "<b>Declividade (inclinação do terreno por triângulo)</b><table>" + dc.faixas.map(function (f) { return "<tr><td><span class='is-sw' style='background:" + f.cor + "'></span></td><td>" + esc(f.loteamento ? "30% ou mais" : f.rotulo) + (f.loteamento ? " <b>— faixa de atenção do loteamento (referência da Lei 6.766/79)</b>" : "") + "</td><td align='right'>" + n2(f.areaProj, 1) + " m²</td><td align='right'>" + n2(f.pct, 1) + "%</td><td align='right'>" + f.n + " tri.</td></tr>"; }).join("") + "</table>" +
        "<div class='is-msg'>Máxima " + n2(dc.maxPct, 1) + "% · média ponderada pela área " + n2(dc.mediaPct, 1) + "% · área projetada " + n2(dc.areaProj, 1) + " m² · área da superfície " + n2(dc.areaSup, 1) + " m².</div>";
    } else if (U.modo === "cotas" && !U.tool) {
      var passo = numBr(U.passoCotas), cf = memo("cotas|" + sig + "|" + passo, function () { return IS().cotasFaixas(S, { passo: passo > 0 ? passo : 0, n: 8 }); });
      cf.pecas.forEach(function (p) { poligono(c, p.poly, cf.faixas[p.f].cor, null); });
      leg = "<b>Cotas em faixas</b><table>" + cf.faixas.map(function (f) { return "<tr><td><span class='is-sw' style='background:" + f.cor + "'></span></td><td>" + n2(f.lo) + " a " + n2(f.hi) + " m</td><td align='right'>" + n2(f.area, 1) + " m²</td></tr>"; }).join("") + "</table>";
    } else if (U.modo === "calor" && !U.tool) {
      var R = refSup();
      if (!R) leg = "<div class='is-msg is-aviso'>Para comparar é preciso uma segunda superfície (papel Projeto ou Final).</div>";
      else {
        var mc = memo("calor|" + sig + "|" + assinatura(R), function () { return IS().mapaCalor(S, R.S); }), vl = memo("vol|" + sig + "|" + assinatura(R), function () { return IS().volumeEntre(S, R.S); });
        mc.pecas.forEach(function (p) { poligono(c, p.poly, mc.faixas[p.f].cor, null); });
        leg = "<b>" + esc(a.nome) + " (" + IS().PAPEIS[a.papel] + ") contra " + esc(R.nome) + " (" + IS().PAPEIS[R.papel] + ")</b> — corte onde a primeira está ACIMA da segunda" +
          "<div class='is-msg' style='font-size:13px'><b>Corte " + n2(vl.corte, 2) + " m³ · Aterro " + n2(vl.aterro, 2) + " m³ · Líquido " + n2(vl.liquido, 2) + " m³</b> · área comum " + n2(vl.areaComum, 1) + " m² (só na 1ª: " + n2(vl.areaSoA, 1) + " m²; só na 2ª: " + n2(vl.areaSoB, 1) + " m²)</div>" +
          "<table>" + mc.faixas.filter(function (f) { return f.area > 1e-9; }).map(function (f) { return "<tr><td><span class='is-sw' style='background:" + f.cor + "'></span></td><td>" + esc(f.rotulo) + "</td><td align='right'>" + n2(f.area, 1) + " m²</td><td align='right'>" + n2(f.vol, 1) + " m³</td></tr>"; }).join("") + "</table>";
      }
    } else {
      /* malha leve + curvas */
      c.strokeStyle = "rgba(90,120,90,.28)"; c.lineWidth = 0.6; c.beginPath();
      if (T.length <= 6000) T.forEach(function (t) { var p0 = paraTela(P[t[0]][0], P[t[0]][1]), p1 = paraTela(P[t[1]][0], P[t[1]][1]), p2 = paraTela(P[t[2]][0], P[t[2]][1]); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.lineTo(p0[0], p0[1]); });
      c.stroke();
      var passoC = Math.max(0.1, Math.round(((S.zmax - S.zmin) / 12) * 4) / 4 || 0.5), cur = memo("curvas|" + sig, function () { return BTm().curvas(S, passoC, 5); });
      cur.forEach(function (cv2) { c.strokeStyle = cv2.mestra ? "#7a5a2b" : "#b8996a"; c.lineWidth = cv2.mestra ? 1.5 : 0.8; c.beginPath(); cv2.pts.forEach(function (p, i) { var t = paraTela(p[0], p[1]); if (i) c.lineTo(t[0], t[1]); else c.moveTo(t[0], t[1]); }); c.stroke(); });
      if (U.modo === "escoamento" && !U.tool) {
        var es = memo("esc|" + sig, function () { return IS().escoamento(S); }), tv = memo("tv|" + sig, function () { return IS().talvegues(S); }), passoS = Math.max(1, Math.ceil(es.length / 700));
        es.forEach(function (e, i) { if (i % passoS === 0 && !e.plano) seta(c, e.cx, e.cz, e.dx, e.dz, 15, "#0b4f8a"); });
        tv.linhas.forEach(function (l) { c.strokeStyle = "#0097e6"; c.lineWidth = 3; c.beginPath(); l.pts.forEach(function (p, i) { var t = paraTela(p[0], p[1]); if (i) c.lineTo(t[0], t[1]); else c.moveTo(t[0], t[1]); }); c.stroke(); });
        leg = "<b>Escoamento</b>: cada seta é a direção de descida do triângulo (" + es.length + " triângulos" + (passoS > 1 ? ", 1 seta a cada " + passoS : "") + "); a <span style='color:#0097e6'><b>linha azul grossa</b></span> são os talvegues (arestas onde a água dos dois lados se encontra): " + tv.linhas.length + " linha(s), " + n2(tv.comprimento, 1) + " m no total.";
      }
      if (U.modo === "bacia" && !U.tool) {
        if (!U.exutorio) leg = "<div class='is-msg'>Clique na planta o ponto de saída da água (o exutório): a bacia que escoa até ele se acende.</div>";
        else {
          var ba = memo("bacia|" + sig + "|" + U.exutorio.join(","), function () { return IS().bacia(S, U.exutorio[0], U.exutorio[1]); }), cm = memo("cam|" + sig + "|" + U.exutorio.join(","), function () { return IS().caminho(S, U.exutorio[0], U.exutorio[1]); });
          ba.triangulos.forEach(function (k) { var t = T[k]; poligono(c, [P[t[0]], P[t[1]], P[t[2]]], "rgba(0,151,230,.30)", null); });
          c.strokeStyle = "#0b4f8a"; c.lineWidth = 2; ba.borda.forEach(function (sg) { var p0 = paraTela(sg[0][0], sg[0][1]), p1 = paraTela(sg[1][0], sg[1][1]); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); });
          c.strokeStyle = "#e65100"; c.lineWidth = 2.5; c.beginPath(); cm.pts.forEach(function (p, i) { var t = paraTela(p[0], p[1]); if (i) c.lineTo(t[0], t[1]); else c.moveTo(t[0], t[1]); }); c.stroke();
          var te = paraTela(ba.exutorio[0], ba.exutorio[1]); c.fillStyle = "#e65100"; c.beginPath(); c.arc(te[0], te[1], 5, 0, 6.2832); c.fill();
          leg = "<b>Bacia de contribuição</b> do exutório em (" + n2(ba.exutorio[0], 1) + "; " + n2(ba.exutorio[1], 1) + ") cota " + n2(ba.exutorio[2]) + " m: <b>" + n2(ba.area, 1) + " m²</b> (" + ba.triangulos.length + " triângulos, " + ba.vertices + " vértices). A linha laranja é o caminho da água a partir do clique até o ponto mais baixo (" + n2(cm.comprimento, 1) + " m).";
        }
      }
      if (!leg) leg = "<b>Malha e curvas de nível</b> (curvas a cada " + n2(passoC) + " m, mestras a cada 5). As linhas coloridas são as quebras: " + Object.keys(ROT_QUEBRA).map(function (k) { return "<span style='color:" + COR_QUEBRA[k] + "'><b>" + ROT_QUEBRA[k] + "</b></span>"; }).join(", ") + "; em tracejado o contorno e as ilhas.";
    }
    /* restrições da superfície ativa */
    arr(a.el.quebras).forEach(function (q) { c.strokeStyle = COR_QUEBRA[q.tipo] || COR_QUEBRA.outra; c.lineWidth = 2.4; c.beginPath(); arr(q.pts).forEach(function (p, i) { var t = paraTela(p.x, p.z); if (i) c.lineTo(t[0], t[1]); else c.moveTo(t[0], t[1]); }); c.stroke(); });
    function anel(R, cor) { if (arr(R).length < 3) return; c.setLineDash([7, 4]); poligono(c, R.map(function (p) { return [p.x, p.z]; }), null, cor, 2); c.setLineDash([]); }
    anel(a.el.limite, "#1b5e20"); arr(a.el.ilhas).forEach(function (i) { anel(i.pts, "#b71c1c"); });
    /* o que está sendo traçado */
    if (U.pts.length) {
      c.strokeStyle = "#ff6f00"; c.fillStyle = "#ff6f00"; c.lineWidth = 2; c.beginPath();
      U.pts.forEach(function (p, i) { var t = paraTela(p.x, p.z); if (i) c.lineTo(t[0], t[1]); else c.moveTo(t[0], t[1]); }); c.stroke();
      U.pts.forEach(function (p) { var t = paraTela(p.x, p.z); c.beginPath(); c.arc(t[0], t[1], 3.5, 0, 6.2832); c.fill(); });
    }
    /* moldura e norte */
    var alvo = 110 / U.view.k, pot = Math.pow(10, Math.floor(Math.log(alvo) / Math.LN10)), esc1 = [1, 2, 5, 10].map(function (m) { return m * pot; }).filter(function (m) { return m <= alvo; }).pop() || pot, lpx = esc1 * U.view.k;
    c.strokeStyle = "#2b3d2a"; c.lineWidth = 2; c.fillStyle = "#2b3d2a"; c.font = "11px sans-serif";
    c.beginPath(); c.moveTo(14, ctx.h - 14); c.lineTo(14 + lpx, ctx.h - 14); c.moveTo(14, ctx.h - 19); c.lineTo(14, ctx.h - 9); c.moveTo(14 + lpx, ctx.h - 19); c.lineTo(14 + lpx, ctx.h - 9); c.stroke();
    c.fillText(n2(esc1, esc1 < 1 ? 1 : 0) + " m   (x para a direita, z para baixo, como no modelo)", 20 + lpx, ctx.h - 10);
    d.getElementById("is-leg").innerHTML = leg || "";
  }
  function atualizar() { if (!U.aberto) return; montar(); painel(); desenhar(); }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !IS()) return false;
    U.aberto = true; montar(); DOC().getElementById("inf-sup").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(DOC().getElementById("inf-sup"), { tipo: "inf-sup", aoFechar: fechar, aoRedimensionar: desenhar }); } catch (eJan) {}
    var L = lista(); if (!U.msg.length && L.length) msg("Escolha a ferramenta ou a análise. Tudo o que muda a superfície é uma edição só (Ctrl+Z desfaz).");
    atualizar(); global.setTimeout(atualizar, 60); return true;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); U.aberto = false; var e = DOC().getElementById("inf-sup"); if (e) e.style.display = "none"; }

  var InfSuperficieUI = {
    ativo: previa, abrir: abrir, fechar: fechar, atualizar: atualizar, _U: U, importarTexto: importarTexto, exportar: exportar, concluir: concluir,
    modo: function (m) { U.modo = m; U.tool = null; U.pts = []; atualizar(); },
    ferramenta: function (t) { U.tool = t; U.man = false; U.pts = []; atualizar(); },
    clicarMundo: function (x, z) { if (!U.view) return false; var t = paraTela(x, z); noMapa(t[0], t[1]); return true; },
    paraTela: function (x, z) { return U.view ? paraTela(x, z) : null; },
    registrar: function (reg, arqui) {
      var R = global.BimRibbon;
      if (!previa() || !R || !IS() || !reg) return false;
      R.acrescentar("massa-terreno", "Massa e terreno", "Superfícies", [
        { id: "inf-sup-abrir", rotulo: "Superfícies", icone: "planta", grande: true, dica: "Janela das superfícies do terreno: várias por obra (existente, projeto, final), linhas de quebra, contorno e ilhas, declividade em faixas (inclui a de 30%), cotas em faixas, setas de escoamento, talvegues, bacia de contribuição, comparação com volume e mapa de calor, relatório de qualidade e LandXML." },
        { id: "inf-sup-calor", rotulo: "Comparar\nsuperfícies", icone: "corte", grande: true, dica: "Volume de corte e aterro entre duas superfícies (exato, triângulo a triângulo) e o mapa de calor na planta." },
        { id: "inf-sup-xml", rotulo: "LandXML", icone: "importar", grande: true, dica: "Importa pontos e superfícies de um LandXML 1.2 ou exporta as superfícies visíveis." }
      ], "anotar");
      reg["inf-sup-abrir"] = function () { abrir(); return true; };
      reg["inf-sup-calor"] = function () { U.modo = "calor"; U.tool = null; abrir(); return true; };
      reg["inf-sup-xml"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfSuperficieUI = InfSuperficieUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfSuperficieUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
