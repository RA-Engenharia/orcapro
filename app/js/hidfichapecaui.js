/* =====================================================================
 * hidfichapecaui.js (HidFichaPecaUI) — a JANELA do detalhamento da peça do hidrossanitário (fiação FINA do js/hidfichapeca.js). ES5. 24/12/2026.
 *
 *  · botão direito na conexão, no registro, no tubo, na caixa ou na louça (3D e 2D; js/gestao.js → itensMenu): "Detalhamento da peça";
 *  · a janela (js/janflut.js) NÃO prende a tela: dá para girar o 3D com ela aberta e clicar com o direito em outra peça, que troca o conteúdo;
 *  · "Configurações" são os MESMOS controles de Propriedades (BimInstUI.props): nenhuma regra repetida aqui. Mudou, a rede se refaz e a ficha
 *    se relê. ⚠ Trocar a conexão pode mudar o id do nó: a ficha segue pela SELEÇÃO (js/hidselecaoui.js reseleciona o nó no mesmo lugar).
 * ===================================================================== */
(function (global) {
  "use strict";
  var ID = "hid-ficha-peca", ESPERA = 700;   // hid:ok espera (ms) da rede se refazer depois de mudar
  function M() { return global.HidFichaPeca || null; }
  function B() { return global.BIM || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }

  function estilo() {
    var d = global.document; if (!d || d.getElementById("hfp-estilo")) return;
    var s = d.createElement("style"); s.id = "hfp-estilo";
    s.textContent = ".hfp{font-size:13px} .hfp-2{display:grid;grid-template-columns:200px minmax(0,1fr);gap:4px 18px} .hfp-painel[hidden]{display:none}" +
      ".hfp-abas{display:flex;gap:2px;margin:-4px 0 12px;border-bottom:1px solid var(--linha,rgba(127,127,127,.35))}" +
      ".hfp-abas button{appearance:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;background:none;color:var(--texto-suave,var(--muted,#5b6b7b));font:600 13px/1.3 inherit;font-family:inherit;padding:7px 12px;cursor:pointer}" +
      ".hfp-abas button:hover{color:inherit} .hfp-abas button[aria-selected=true]{color:inherit;border-bottom-color:var(--verde,#15803d)} .hfp-abas button:focus-visible{outline:2px solid var(--accent,#1a73e8);outline-offset:-2px}" +
      ".hfp-des{max-width:320px} .hfp-des img{max-height:220px} .hfp-m caption{caption-side:top;text-align:left;padding:0 0 4px;font-size:12px;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp ul{margin:4px 0 0;padding-left:18px}" +
      ".hfp-foto{background:#fff;border:1px solid var(--linha,rgba(127,127,127,.35));border-radius:6px;padding:8px;margin:0 0 8px;display:flex;align-items:center;justify-content:center;min-height:120px}" +
      ".hfp-foto img{display:block;max-width:100%;max-height:170px;object-fit:contain}" +
      ".hfp-origem{margin:0 0 8px;font-size:11.5px;line-height:1.4;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-origem a{color:inherit}" +
      ".hfp-origem.so{border:1px dashed var(--linha,rgba(127,127,127,.35));border-radius:6px;padding:24px 12px;text-align:center}" +
      ".hfp-sis{display:flex;align-items:center;gap:7px;margin:0 0 6px;font-weight:600} .hfp-sis i{width:11px;height:11px;border-radius:3px;flex:0 0 auto}" +
      ".hfp h4{margin:14px 0 4px;font-size:13px;font-weight:700}" +
      ".hfp-t{width:100%;border-collapse:collapse} .hfp-t th,.hfp-t td{padding:5px 0;border-bottom:1px solid var(--linha,rgba(127,127,127,.25));vertical-align:top;text-align:left;font-size:13px;background:none}" +
      ".hfp-t th{width:46%;padding-right:12px;font-weight:400;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-t td{font-weight:600;font-variant-numeric:tabular-nums} .hfp-t small{display:block;font-weight:400;font-size:11.5px;color:var(--texto-suave,var(--muted,#5b6b7b))}" +
      ".hfp-aviso{margin:10px 0 0;padding:8px 10px;border-radius:6px;background:var(--tinta-aviso,rgba(170,98,0,.13));font-size:12.5px}" +
      ".hfp-rol{overflow-x:auto} .hfp-props h4:first-child{margin-top:0} .hfp-props .hfp-m{min-width:0} .hfp-props .hfp-m th,.hfp-props .hfp-m td{white-space:normal} .hfp .hfp-lista{padding-left:18px;line-height:1.45} .hfp-lista li{margin:0 0 6px} .hfp-lista small{font-size:11.5px;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-nota{margin:6px 0 0;font-size:11.5px;color:var(--texto-suave,var(--muted,#5b6b7b))} .hfp-falta td{font-weight:400}" +
      ".hfp-cor{display:inline-block;width:13px;height:13px;border-radius:3px;border:1px solid var(--linha,rgba(127,127,127,.5));margin-right:7px;vertical-align:-2px} .hfp-fontes{margin:4px 0 0;padding-left:20px;font-size:11.5px;line-height:1.5} .hfp-fontes a{color:inherit}" +
      ".hfp-m{border-collapse:collapse;min-width:60%} .hfp-m th,.hfp-m td{padding:4px 12px 4px 8px;text-align:right;font-size:12.5px;font-variant-numeric:tabular-nums;border-bottom:1px solid var(--linha,rgba(127,127,127,.25));white-space:nowrap;background:none}" +
      ".hfp-m th:first-child,.hfp-m td:first-child{text-align:left} .hfp-m tr.atual td{background:var(--tinta-ok,rgba(21,128,61,.14));font-weight:700}" +
      ".hfp-cfg label{display:grid;grid-template-columns:46% minmax(0,1fr);gap:12px;align-items:center;margin:5px 0} .hfp-cfg select{width:100%} .hfp-bts{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}" +
      /* ficha da família da biblioteca: foto maior, descrição em cima e o desenho cotado sobre papel branco */
      ".hfp-bib .hfp-2{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start} .hfp-bib .hfp-fig{flex:1 1 260px;min-width:0} .hfp-bib .hfp-dados{flex:1 1 260px;min-width:0} .hfp-bib .hfp-foto{min-height:200px} .hfp-bib .hfp-foto img{max-height:260px}" +
      ".hfp-desc{margin:0 0 10px;font-size:13.5px;line-height:1.55} .hfp-svg{background:#fff;border:1px solid var(--linha,rgba(127,127,127,.35));border-radius:6px;padding:6px} .hfp-svg svg{display:block;width:100%;height:auto;max-height:520px}" +
      ".hfp-topo{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px} .hfp-topo label{display:flex;gap:6px;align-items:center;flex:1 1 240px;min-width:0} .hfp-topo select{flex:1;min-width:0}" +
      "@media (max-width:640px){.hfp-2{grid-template-columns:minmax(0,1fr)} .hfp-fig{display:grid;grid-template-columns:1fr 1fr;gap:8px} .hfp-bib .hfp-fig{grid-template-columns:minmax(0,1fr)} .hfp-origem{grid-column:1/-1}}";
    d.head.appendChild(s);
  }

  var LARGURA = 640;   // hid:ok px: a foto e as linhas lado a lado
  var LARGURA_FAM = 760;   // hid:ok px: a ficha da família tem a foto maior e o desenho cotado
  function trocarAba(el, bt, ab) {
    arr([].slice.call(el.querySelectorAll("[data-hfp-aba]"))).forEach(function (x) { x.setAttribute("aria-selected", String(x === bt)); });
    arr([].slice.call(el.querySelectorAll("[data-hfp-painel]"))).forEach(function (x) { x.hidden = x.getAttribute("data-hfp-painel") !== ab; });
  }
  /* as propriedades da família: os parâmetros que descrevem a peça, por grupo (preço e fontes internas ficam fora, js/famficha.js) */
  function propsFamilia(f) {
    var h = arr(f.grupos).map(function (g) { return "<h4>" + esc(g.nome) + '</h4><table class="hfp-t">' + arr(g.linhas).map(function (l) { return "<tr><th>" + esc(l[0]) + "</th><td>" + esc(l[1]) + (l[2] ? "<small>" + esc(l[2]) + "</small>" : "") + "</td></tr>"; }).join("") + "</table>"; }).join("");
    return h || '<p class="muted">Esta família não tem outras propriedades além das medidas.</p>';
  }
  var U = {
    VERSAO: 1, _uid: null, _props: null, _acoes: null, _aba: "ficha",
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _ctx: function () {
      var b = B(), e = null, I = global.BimInst; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; }
      if (!e || !e.estado || !I) return null;
      var aval = function (f, t, i) { return b.familiaAvaliar ? b.familiaAvaliar(f, t, i) : null; }, R = null;
      try { R = I.rede(e.estado, aval); } catch (eR) { R = null; }
      return { b: b, estado: e.estado, aval: aval, R: R };
    },
    itensMenu: function (o) {
      if (!o || !o.uid || !M() || !U._ativo()) return [];
      var c = U._ctx(); if (!c || !M().alvo(c.estado, c.R, o.uid)) return [];
      var uid = String(o.uid);
      return [{ id: "hid-ficha", rotulo: "Detalhamento da peça…", topo: true, fn: function () { U.abrir(uid); } }];
    },
    /* os controles de Propriedades que MUDAM a peça (listas e botões); o que é só leitura já está na ficha */
    _config: function (uid) {
      var P = global.BimInstUI, pr = null, h = "", bts = ""; U._acoes = []; U._props = null;
      try { pr = P && P.props ? P.props(uid) : null; } catch (e) { pr = null; }
      if (pr) {
        U._props = pr;
        arr(pr.secoes).forEach(function (s) {
          if (/^(Obra|Orçamento|Hidráulica)/.test(String(s.nome))) return;
          arr(s.params).forEach(function (p) {
            if (p.leitura) return;
            if (p.tipo === "lista") h += "<label><span>" + esc(p.rotulo) + '</span><select data-hfp-pid="' + esc(p.id) + '">' + arr(p.opcoes).map(function (q) { return '<option value="' + esc(q.id) + '"' + (String(q.id) === String(p.valor) ? " selected" : "") + ">" + esc(q.rotulo) + "</option>"; }).join("") + "</select></label>";
            else if (p.tipo === "botao" && typeof p.fn === "function") { U._acoes.push(p.fn); bts += '<button type="button" class="btn sm" data-hfp-acao="' + (U._acoes.length - 1) + '">' + esc((p.rotulo === "Trocar por" || p.rotulo === "Trocar para" ? p.rotulo + " " : "") + p.rotuloBotao) + "</button>"; }
          });
        });
      }
      if (!h && !bts) h = '<p class="muted">Esta peça não tem o que configurar aqui. Os demais parâmetros estão em Propriedades.</p>';
      return h + (bts ? '<div class="hfp-bts">' + bts + "</div>" : "");
    },
    /* a aba PROPRIEDADES (js/hidprops.js): os dados são do grupo "hidficha" e só baixam aqui, na primeira ficha aberta. `el` = onde escrever. ⚠ A ficha pode ter trocado de peça
       enquanto baixava: `vale()` diz se o miolo ainda é desta. */
    propriedades: function (el, q, vale, uid) {
      var K = global.Carregar; estilo();
      /* o peso que o usuário tinha informado para esta peça e deixou de valer (js/bimpeso.js, pesoAntigo): a ficha diz, em vez de mostrar só o do catálogo */
      function antigo() { var G = global.Gestao, t = ""; try { t = uid && G && G._pesoFraseAntigoDe ? G._pesoFraseAntigoDe(uid) : ""; } catch (e) { t = ""; } return t ? '<p class="hfp-aviso" data-hfp-peso-antigo>' + esc(t) + "</p>" : ""; }
      function escreve() { if (el && (!vale || vale())) el.innerHTML = global.HidProps ? antigo() + HidProps.html(HidProps.de(q)) : '<p class="hfp-aviso">As propriedades não carregaram. Confira a conexão e abra a ficha de novo.</p>'; }
      if (global.HidProps || !K || !K.grupo || !K.temGrupo || !K.temGrupo("hidficha")) { escreve(); return; }
      el.innerHTML = '<p class="muted" role="status">Carregando as propriedades…</p>';
      K.grupo("hidficha").then(escreve, escreve);
    },
    abrir: function (uid) {
      var c = U._ctx(), J = global.JanelasFlut, C = global.HidCalcUI, R = C && C.estado ? C.estado.resultado : null, velho = !!(R && C.modeloMudou && C.modeloMudou()); if (!c || !M() || !J) return null;
      var f = null; try { f = M().montar(c.estado, c.aval, c.R, uid, R, velho); } catch (e) { f = null; if (global.console) console.error("ficha da peça", e); }
      if (!f) { status("Não achei os dados desta peça."); return null; }
      estilo();
      try { var sel = c.b.selecao ? arr(c.b.selecao().uids) : []; if (sel.length !== 1 || sel[0] !== f.uid) c.b.selecionar([f.uid], "trocar"); } catch (eS) {}
      var el = J.abrir({ id: ID, tipo: ID, titulo: f.titulo, html: M().html(f, { config: U._config(f.uid), props: " ", aba: U._aba }), largura: LARGURA, aoFechar: function () { U._uid = null; } });
      U._uid = f.uid;   /* ⚠ DEPOIS do abrir: reabrir fecha a janela anterior, e o aoFechar dela zeraria o uid (a ficha parava de acompanhar a mudança) */
      if (el) {
        var pp = el.querySelector("[data-hfp-painel=props]"); if (pp) U.propriedades(pp, f.props, function () { return U._uid === f.uid; }, f.uid);
        el.addEventListener("change", function (e) {
          var s = e.target && e.target.getAttribute ? e.target.getAttribute("data-hfp-pid") : null; if (!s || !U._props || !U._props.onMudar) return;
          U._props.onMudar(s, e.target.value); U._depois();
        });
        el.addEventListener("click", function (e) {
          var bt = e.target && e.target.closest ? e.target.closest("button") : null; if (!bt) return;
          var n = bt.getAttribute("data-hfp-acao"), ab = bt.getAttribute("data-hfp-aba");
          if (ab) { U._aba = ab; trocarAba(el, bt, ab); return; }
          if (n != null && U._acoes[+n]) { U._acoes[+n](); U._depois(); }
        });
      }
      return f;
    },
    /* A FICHA DE UMA FAMÍLIA DA BIBLIOTECA (28/12/2026, js/famficha.js): a MESMA janela do detalhamento da peça, com a foto, a descrição, o desenho
       cotado e o "Colocar". O desenho da ficha usa os motores do grupo "hidro" (esta janela mora lá): carrega antes, se preciso. */
    abrirFamilia: function (famId, tipoId, aba) {
      var K = global.Carregar;
      if (!M() && K && K.grupo && K.temGrupo && K.temGrupo("hidro")) { status("Abrindo a ficha…"); K.grupo("hidro").then(function () { status(""); if (global.HidFichaPecaUI) global.HidFichaPecaUI.abrirFamilia(famId, tipoId, aba); }, function () { status("Não consegui abrir a ficha. Confira a conexão e tente de novo."); }); return null; }
      var FU = global.FamiliaUI, FF = global.FamFicha, J = global.JanelasFlut; if (!FU || !FF || !M() || !J) return null;
      var fam = FU.obter(famId), escolhido = !!(tipoId || (FU._tiposSel && FU._tiposSel[famId])); if (!fam) return null;
      var f = null; try { f = FF.montar(fam, tipoId || (FU._tiposSel || {})[famId] || "", escolhido); } catch (e) { f = null; if (global.console) console.error("ficha da família", e); }
      if (!f) { status("Não achei os dados desta família."); return null; }
      estilo();
      var sel = arr(fam.tipos).length > 1 ? '<label>Tipo <select data-hfp-tipo>' + arr(fam.tipos).map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === f.tipoId ? " selected" : "") + ">" + esc(t.nome) + "</option>"; }).join("") + "</select></label>" : "";
      var topo = '<div class="hfp-topo">' + sel + '<button type="button" class="btn sm primary" data-hfp-colocar>Colocar no modelo</button></div>';
      var el = J.abrir({ id: ID, tipo: ID, titulo: f.titulo, html: topo + M().html(f, { props: propsFamilia(f), aba: aba || "ficha" }), largura: LARGURA_FAM, aoFechar: function () { U._fam = null; } });
      U._uid = null; U._fam = famId;
      if (el) {
        el.addEventListener("change", function (e) {
          if (!e.target || !e.target.hasAttribute || !e.target.hasAttribute("data-hfp-tipo")) return;
          var v = e.target.value, sel2 = el.querySelector("[data-hfp-aba][aria-selected=true]"), abaAt = sel2 ? sel2.getAttribute("data-hfp-aba") : "ficha";
          if (FU._tiposSel) FU._tiposSel[famId] = v;
          try { if (FU._el && FU._el.querySelector('.fe-card[data-fam="' + famId + '"]')) FU.render(); } catch (eR) {}
          U.abrirFamilia(famId, v, abaAt);
          var s2 = global.document.querySelector("#" + ID + " [data-hfp-tipo]"); if (s2 && s2.focus) s2.focus();
        });
        el.addEventListener("click", function (e) {
          var bt = e.target && e.target.closest ? e.target.closest("button") : null; if (!bt) return;
          var ab = bt.getAttribute("data-hfp-aba");
          if (ab) { trocarAba(el, bt, ab); return; }
          if (bt.hasAttribute("data-hfp-colocar")) { var x = global.document.querySelector("#" + ID + " [data-jn-acao=fechar]"); if (x) x.click(); FU.colocar(fam, f.tipoId); }
        });
      }
      return f;
    },
    /* a rede se refaz: relê a peça pela seleção (o nó pode ter mudado de id); se ela não existe mais, fecha a janela */
    _depois: function () {
      setTimeout(function () {
        if (!U._uid || !global.document || !document.getElementById(ID)) return;
        var c = U._ctx(), sel = []; try { sel = arr(B().selecao().uids); } catch (e) {}
        var uid = c && sel.length === 1 && M().alvo(c.estado, c.R, sel[0]) ? sel[0] : U._uid;
        if (c && M().alvo(c.estado, c.R, uid)) U.abrir(uid);
        else { var x = document.querySelector("#" + ID + " [data-jn-acao=fechar]"); if (x) x.click(); }
      }, ESPERA);
    }
  };
  global.HidFichaPecaUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
