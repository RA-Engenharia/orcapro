/* =====================================================================
 * acervoui.js — NativBIM Acervo, etapa E1 (04/12/2026; plano em docs/acervo/PLANO.md).
 *
 * Painel do BIM (botão "Acervo" em Arquitetura › Construir) com as peças prontas para colocar no modelo: busca,
 * categorias, miniatura e ficha (medidas, fabricante de referência com o link da ficha, licença). A pessoa ARRASTA
 * o cartão para o 3D — a peça cai onde soltou, com o mesmo encaixe do clique (js/bim.js, S._acervoSoltar) — ou clica
 * em "Colocar" e depois no modelo.
 *
 * Leve por desenho: o projeto não guarda o acervo. O índice (data/acervo-indice.json, tools/gerar-acervo-indice.js)
 * baixa uma vez quando o painel abre; a miniatura de cada cartão é desenhada só quando ele aparece na tela; a peça
 * entra no modelo só quando é colocada. Na E1 as peças são famílias paramétricas do sistema (p.tipo "familia"); o
 * campo p.tipo existe para as peças em malha da E3 (GLB baixado sob demanda), que este painel ainda recusa com aviso.
 * ===================================================================== */
(function (global) {
  "use strict";
  var URL_INDICE = "data/acervo-indice.json", TIPO_ARRASTO = "text/x-nativbim-acervo", LOTE = 60;
  var LIC = { RA: "Modelo RA — desenhado pela RA Engenharia com as medidas da ficha pública do fabricante; uso livre no NativBIM." };
  var S = { indice: null, carregando: null, busca: "", cat: "", mostrar: LOTE, aberta: null, el: null, obs: null };

  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function sem(t) { return String(t || "").toLowerCase().normalize ? String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : String(t || "").toLowerCase(); }
  function cm(m) { return String(Math.round(m * 100)); }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }

  /* ---- dados (puros: o teste de Node usa) ---- */
  var A = {
    /* filtra o índice: categoria (id) e busca (todas as palavras, sem acento, no nome, grupo, fabricante e estilo) */
    filtrar: function (pecas, busca, cat) {
      var ps = sem(busca).split(/\s+/).filter(Boolean);
      return (pecas || []).filter(function (p) {
        if (cat && p.c !== cat) return false;
        if (!ps.length) return true;
        var alvo = sem([p.n, p.s, p.f, p.e].join(" "));
        return ps.every(function (w) { return alvo.indexOf(w) >= 0; });
      });
    },
    /* o que vai no arrasto: só o necessário para colocar (a peça, não a ficha) */
    dadoArrasto: function (p) { return JSON.stringify({ id: p.id, famId: p.p && p.p.famId, tipoId: p.p && p.p.tipoId, tipo: p.p && p.p.tipo }); },
    /* link da ficha: só http(s) — o gerador já filtra, aqui é a segunda trava (um javascript: no índice viraria clique perigoso) */
    linkOk: function (u) { return typeof u === "string" && /^https?:\/\/[^\s"'<>]+$/i.test(u); },
    /* a peça do arrasto tem de ser do índice carregado (id, famId e tipoId batendo): outra página pode imitar o tipo do arrasto */
    doIndice: function (d, pecas) {
      if (!d) return null;
      for (var i = 0; i < (pecas || []).length; i++) { var p = pecas[i]; if (p.id === d.id && p.p && p.p.famId === d.famId && String(p.p.tipoId) === d.tipoId) return d; }
      return null;
    },
    lerArrasto: function (txt) {
      var d; try { d = JSON.parse(txt); } catch (e) { return null; }
      if (!d || d.tipo !== "familia" || !d.famId) return null;
      return { id: String(d.id || ""), famId: String(d.famId), tipoId: d.tipoId == null ? "" : String(d.tipoId) };
    },
    medidas: function (p) { return p.d ? cm(p.d[0]) + " × " + cm(p.d[1]) + " × " + cm(p.d[2]) + " cm" : ""; },
    licenca: function (p) { return LIC[p.l] || ("Licença: " + (p.l || "não informada")); },
    TIPO_ARRASTO: TIPO_ARRASTO
  };

  function carregar() {
    if (S.indice) return Promise.resolve(S.indice);
    if (S.carregando) return S.carregando;
    S.carregando = fetch(URL_INDICE, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (j) {
      if (!j || j.formato !== 1 || !Array.isArray(j.pecas)) throw new Error("índice em formato desconhecido");
      S.indice = j; return j;
    }).catch(function (e) { S.carregando = null; throw e; });
    return S.carregando;
  }

  /* registra a biblioteca no BIM (o mesmo que a tela de Famílias faz antes de colocar) */
  function registrarFamilias() {
    var B = global.BIM;
    try { if (B && B.familiasDefinir && global.FamiliaUI) B.familiasDefinir(global.FamiliaUI.biblioteca({ registro: true }), { seMudou: true }); } catch (e) {}
  }
  function colocar(p) {
    var B = global.BIM; if (!B || !B.editarArmar) { toast("Abra o BIM para colocar a peça.", "aviso"); return; }
    if (!p.p || p.p.tipo !== "familia") { toast("Esta peça ainda não pode ser colocada nesta versão.", "aviso"); return; }
    registrarFamilias();
    /* editarArmarFamilia não alterna (o editarArmar desliga quando a família já está armada); o BIM antigo cai no editarArmar */
    if (B.editarArmarFamilia) B.editarArmarFamilia(p.p.famId, p.p.tipoId); else B.editarArmar("familia", { famId: p.p.famId, tipoId: p.p.tipoId });
    try { if (global.BimShell && global.BimShell.status) global.BimShell.status("Colocar \"" + p.n + "\" — " + (p.h === "parede" ? "clique numa parede criada aqui (o vão abre sozinho)." : "clique no modelo; barra de espaço gira 90°.") + " Esc encerra."); } catch (e) {}
  }

  function miniatura(p) {
    var FM = global.FamiliasMob; if (!FM || !FM.miniatura || !p.p) return "";
    try { return FM.miniatura(p.p.famId, p.p.tipoId) || ""; } catch (e) { return ""; }
  }

  var CSS = ".acv{position:fixed;top:150px;right:8px;bottom:36px;width:360px;max-width:calc(100vw - 16px);z-index:60;display:flex;flex-direction:column;" +
    "background:var(--rv-painel-bg,#fff);color:var(--rv-painel-tx,#1d2330);border:1px solid var(--rv-linha-forte,#c9ced6);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.18);font-size:13px}" +
    ".acv-top{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--rv-linha,#e3e6ea)}.acv-top b{flex:1;font-size:14px}" +
    ".acv-x{border:0;background:transparent;font-size:20px;line-height:1;cursor:pointer;color:inherit;min-width:32px;min-height:32px;border-radius:6px}.acv-x:hover{background:var(--rv-hover,#eef1f5)}" +
    ".acv-busca{margin:10px 12px 6px;padding:8px 10px;border:1px solid var(--rv-linha-forte,#c9ced6);border-radius:8px;background:transparent;color:inherit;font-size:13px}" +
    /* dentro da casca do BIM a busca viraria a pílula de 40 px do app (css/visual.css): classe repetida para vencer */
    ".acv.acv .acv-busca.acv-busca.acv-busca{height:36px;min-height:0;padding:0 10px;border-radius:8px;font-size:13px;flex:none}" +
    ".acv-chips{display:flex;flex-wrap:wrap;gap:4px;padding:0 12px 8px}.acv-chip{border:1px solid var(--rv-linha,#e3e6ea);background:transparent;color:inherit;border-radius:14px;padding:4px 9px;font-size:12px;cursor:pointer}" +
    ".acv-chip.on{border-color:var(--rv-ativo-borda,#2c6bd6);background:var(--rv-hover,#eef1f5);font-weight:600}" +
    ".acv-nota{padding:0 12px 6px;font-size:12px;opacity:.75}.acv-lista{flex:1;overflow:auto;padding:4px 8px 10px;display:grid;grid-template-columns:1fr 1fr;gap:8px;align-content:start}" +
    ".acv-card{border:1px solid var(--rv-linha,#e3e6ea);border-radius:8px;padding:6px;cursor:grab;display:flex;flex-direction:column;gap:4px;background:transparent;color:inherit;text-align:left;font:inherit}" +
    ".acv-card:hover,.acv-card:focus-visible{border-color:var(--rv-ativo-borda,#2c6bd6);outline:none}.acv-card.on{grid-column:1 / -1;cursor:default}" +
    ".acv-mini{height:112px;display:flex;align-items:center;justify-content:center;background:var(--rv-hover,#f3f5f8);border-radius:6px;overflow:hidden}.acv-mini img{width:100%;height:100%;object-fit:cover}" +
    ".acv-mini span{font-size:11px;opacity:.6;padding:4px;text-align:center}.acv-n{font-size:12px;line-height:1.25;max-height:3.75em;overflow:hidden}.acv-d{font-size:11px;opacity:.7}" +
    ".acv-ficha{font-size:12px;line-height:1.45;display:flex;flex-direction:column;gap:3px}.acv-ficha a{color:var(--rv-ativo-borda,#2c6bd6)}" +
    ".acv-bt{margin-top:4px;padding:7px 10px;border-radius:7px;border:1px solid var(--rv-arquivo-bg,#1463c6);background:var(--rv-arquivo-bg,#1463c6);color:#fff;cursor:pointer;font-weight:600;min-height:32px}" +
    ".acv-mais{grid-column:1 / -1;padding:8px;border:1px dashed var(--rv-linha-forte,#c9ced6);border-radius:8px;background:transparent;color:inherit;cursor:pointer}" +
    "@media (max-width:600px){.acv{top:auto;height:62vh;left:8px;right:8px;width:auto}}";

  function montar() {
    if (S.el && document.body.contains(S.el)) return S.el;
    if (!document.getElementById("acv-css")) { var st = document.createElement("style"); st.id = "acv-css"; st.textContent = CSS; document.head.appendChild(st); }
    var el = document.createElement("section"); el.className = "acv"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "NativBIM Acervo");
    el.innerHTML = '<div class="acv-top"><b>NativBIM Acervo</b><button type="button" class="acv-x" data-acv="fechar" aria-label="Fechar o Acervo" title="Fechar (Esc)">×</button></div>' +
      '<input type="search" class="acv-busca" data-acv="busca" placeholder="Buscar: poltrona, mesa redonda, Tok&amp;Stok, escandinavo…" aria-label="Buscar no Acervo">' +
      '<div class="acv-chips" data-acv="chips"></div><div class="acv-nota" data-acv="nota">Carregando o índice…</div><div class="acv-lista" data-acv="lista"></div>';
    /* dentro da casca do BIM: as cores do tema (--rv-*) são dela; solto no body o Acervo ficava branco com o BIM no escuro */
    (document.querySelector(".bim-revit") || document.body).appendChild(el); S.el = el;
    el.querySelector('[data-acv="fechar"]').onclick = function () { AcervoUI.fechar(); };
    el.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); AcervoUI.fechar(); } });
    var bs = el.querySelector('[data-acv="busca"]'), tB = null;
    bs.oninput = function () { clearTimeout(tB); tB = setTimeout(function () { S.busca = bs.value; S.mostrar = LOTE; S.aberta = null; pintar(); }, 150); };
    return el;
  }

  function pintar() {
    var el = S.el, I = S.indice; if (!el || !I) return;
    var chips = el.querySelector('[data-acv="chips"]'), lista = el.querySelector('[data-acv="lista"]'), nota = el.querySelector('[data-acv="nota"]');
    chips.innerHTML = '<button type="button" class="acv-chip' + (S.cat ? "" : " on") + '" data-acv-cat="">Tudo (' + I.pecas.length + ")</button>" +
      I.categorias.map(function (c) { return '<button type="button" class="acv-chip' + (S.cat === c.id ? " on" : "") + '" data-acv-cat="' + esc(c.id) + '">' + esc(c.nome) + " (" + c.n + ")</button>"; }).join("");
    [].forEach.call(chips.querySelectorAll("[data-acv-cat]"), function (b) { b.onclick = function () { S.cat = b.getAttribute("data-acv-cat"); S.mostrar = LOTE; S.aberta = null; pintar(); }; });
    var achadas = A.filtrar(I.pecas, S.busca, S.cat), mostra = achadas.slice(0, S.mostrar);
    nota.textContent = achadas.length ? achadas.length + " peça(s) · arraste para o modelo, ou clique para ver a ficha e colocar" : "Nenhuma peça com essa busca.";
    lista.innerHTML = mostra.map(function (p, i) {
      var on = S.aberta === p.id;
      return '<div class="acv-card' + (on ? " on" : "") + '" draggable="true" tabindex="0" role="button" aria-expanded="' + on + '" data-acv-i="' + i + '" title="' + esc(p.n) + '">' +
        '<div class="acv-mini" data-acv-mini="' + i + '"><span>' + esc(p.s) + "</span></div>" +
        '<div class="acv-n">' + esc(p.n) + "</div>" + (p.d && !/\d\s*cm\s*$/.test(p.n) ? '<div class="acv-d">' + esc(A.medidas(p)) + "</div>" : "") +
        (on ? '<div class="acv-ficha">' + (p.f ? "<div>Referência: <b>" + esc(p.f) + "</b>" + (A.linkOk(p.u) ? ' — <a href="' + esc(p.u) + '" target="_blank" rel="noopener noreferrer">ficha do fabricante</a>' : "") + "</div>" : "") +
          (p.e ? "<div>Estilo: " + esc(p.e) + "</div>" : "") + (p.h === "parede" ? "<div>Vai numa parede criada no NativBIM (o vão abre sozinho).</div>" : "") +
          "<div>" + esc(A.licenca(p)) + '</div><button type="button" class="acv-bt" data-acv-colocar="' + i + '">Colocar no modelo</button></div>' : "") + "</div>";
    }).join("") + (achadas.length > mostra.length ? '<button type="button" class="acv-mais" data-acv="mais">Mostrar mais (' + (achadas.length - mostra.length) + ")</button>" : "");
    var mais = lista.querySelector('[data-acv="mais"]'); if (mais) mais.onclick = function () { S.mostrar += LOTE * 2; pintar(); };
    [].forEach.call(lista.querySelectorAll("[data-acv-i]"), function (d) {
      var p = mostra[+d.getAttribute("data-acv-i")];
      d.ondragstart = function (ev) {
        registrarFamilias();
        try { ev.dataTransfer.setData(TIPO_ARRASTO, A.dadoArrasto(p)); ev.dataTransfer.setData("text/plain", p.n); ev.dataTransfer.effectAllowed = "copy"; } catch (e) {}
      };
      d.onclick = function (ev) { if (ev.target.closest && ev.target.closest("a,[data-acv-colocar]")) return; S.aberta = S.aberta === p.id ? null : p.id; pintar(); };
      d.onkeydown = function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); d.onclick(ev); } };
    });
    [].forEach.call(lista.querySelectorAll("[data-acv-colocar]"), function (b) { b.onclick = function (ev) { ev.stopPropagation(); colocar(mostra[+b.getAttribute("data-acv-colocar")]); }; });
    /* miniatura só do cartão que aparece (desenhar 1.151 peças de uma vez travaria a tela) */
    if (S.obs) S.obs.disconnect();
    /* a imagem pela propriedade (nada de innerHTML) e só a gerada aqui (data:image png ou jpeg) — revisão Codex 04/12/2026 */
    var por = function (box, src) { if (!/^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(src)) return false; var im = document.createElement("img"); im.alt = ""; im.src = src; if (/^data:image\/png/.test(src)) im.style.objectFit = "contain"; box.textContent = ""; box.appendChild(im); return true; };
    var desenhar = function (box) { var p = mostra[+box.getAttribute("data-acv-mini")]; por(box, p ? miniatura(p) : ""); };
    var minis = lista.querySelectorAll("[data-acv-mini]"), RP = global.RetratoPeca;
    if (S.vit) { S.vit.parar(); S.vit = null; }
    /* com o 3D aberto o cartão mostra o RETRATO da peça (js/retratopeca.js); a que não abrir fica com a miniatura */
    if (RP && RP.vitrine && RP.disponivel()) {
      registrarFamilias();
      S.vit = RP.vitrine(lista, { itens: minis, foto: function (box, cb) { var p = mostra[+box.getAttribute("data-acv-mini")], q = p && p.p || {}; return RP.pedir(q.famId, q.tipoId, RP.medida("cartao", ""), cb); },
        por: function (box, src) { if (!por(box, src)) desenhar(box); } });
      return;
    }
    if (global.IntersectionObserver) {
      S.obs = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { S.obs.unobserve(e.target); desenhar(e.target); } }); }, { root: lista, rootMargin: "120px" });
      [].forEach.call(minis, function (m) { S.obs.observe(m); });
    } else [].forEach.call(minis, desenhar);
  }

  var AcervoUI = {
    abrir: function () {
      montar(); S.el.style.display = "";
      carregar().then(function () { pintar(); var b = S.el.querySelector('[data-acv="busca"]'); if (b) b.focus(); })
        .catch(function (e) { var n = S.el.querySelector('[data-acv="nota"]'); if (n) n.textContent = "Não consegui baixar o índice do Acervo (" + (e && e.message || e) + "). Confira a conexão e abra de novo."; });
      return true;
    },
    fechar: function () { if (S.el) S.el.style.display = "none"; if (S.obs) S.obs.disconnect(); if (S.vit) { S.vit.parar(); S.vit = null; } },
    aberto: function () { return !!(S.el && S.el.style.display !== "none" && document.body.contains(S.el)); },
    alternar: function () { return this.aberto() ? (this.fechar(), false) : this.abrir(); },
    /* para o teste e para o BIM */
    /* o que o BIM usa no drop (3D e planta): o dado lido E conferido contra o índice; sem índice carregado (painel nunca aberto) não há arrasto legítimo */
    pecaDoArrasto: function (txt) { return A.doIndice(A.lerArrasto(txt), S.indice && S.indice.pecas); },
    _A: A, _estado: function () { return S; }
  };
  global.AcervoUI = AcervoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = AcervoUI;
})(typeof window !== "undefined" ? window : globalThis);
