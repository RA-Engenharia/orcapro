/* =====================================================================
 * bimvistasui.js — a TELA da frente C (vistas e gráfica), prévia
 * `?previa=modelador`. Noite de 30/11 → 01/12/2026.
 *
 * O motor é puro (js/bimvistasmotor.js, js/bimmodelovista.js); aqui só ficam:
 *   C1  o menu da vista no Navegador (Abrir · Renomear/F2 · Duplicar nos 3
 *       modos · Aplicar modelo de vista… · Excluir)
 *   C2  a barra de baixo SENSÍVEL À VISTA (rótulo do tipo; escala, recorte,
 *       ocultar/isolar temporário e revelar ocultos nas vistas 2D; nada de
 *       controle de 3D na folha)
 *   C3  o V/G completo (cor, pena, padrão, preenchimento do corte e da
 *       superfície, transparência, meio-tom, aba Anotação, Redefinir)
 *   C4  o editor de modelos de vista (Gerenciar › Modelos de vista)
 *   C5  os estilos de objeto do projeto (categoria e subcategoria)
 *
 * Toda mudança entra por BimModeloVista.mutar: UMA op "vistaAjuste" no editor
 * (Ctrl+Z / Ctrl+Y). Sem a prévia, nada daqui roda.
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function MV() { return global.BimModeloVista; }
  function MT() { return global.BimVistasMotor; }
  function P2() { return global.Bim2D; }
  function SI() { return global.BimSelInst || null; }
  var PLANTAS_VG = { planta: 1, forro: 1, estrutural: 1 };
  function GG() { var m = MV(); return (m && m._G) || global.Gestao || null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function ativo() { try { var m = MV(); return !!(m && m.ativo && m.ativo()); } catch (e) { return false; } }
  function raizModal() { return document.getElementById("modal-bg") || document; }
  function opcoes(mapa, sel, vazio) {
    var h = vazio != null ? '<option value="">' + esc(vazio) + "</option>" : "";
    Object.keys(mapa).forEach(function (k) { h += '<option value="' + esc(k) + '"' + (String(sel) === String(k) ? " selected" : "") + ">" + esc(mapa[k]) + "</option>"; });
    return h;
  }
  function opcoesPena(sel) { var h = '<option value="">Padrão</option>'; for (var i = 1; i <= 16; i++) h += '<option value="' + i + '"' + (String(sel) === String(i) ? " selected" : "") + ">" + i + "</option>"; return h; }
  /* padrões de linha: os da RA (data/estilos-objeto-ra.json) + os do projeto (frente A, op anot2dPadrao) */
  function padroesLinha() {
    var D = MV().dados(), out = {};
    Object.keys(obj(D.estilos.padroesLinha)).forEach(function (k) { out[k] = txt(D.estilos.padroesLinha[k].nome) || k; });
    try {
      var A7 = global.BimAnotP7, st = global.BIM && global.BIM.editarEstado ? global.BIM.editarEstado() : null;
      if (A7 && A7.padroesLinha && st && st.estado) A7.padroesLinha(st.estado).forEach(function (p) { if (p && p.id && !out[p.id]) out[p.id] = txt(p.nome) + (p.ra ? "" : " (projeto)"); });
    } catch (e) { /* só os da RA */ }
    return out;
  }
  function preenchimentos() {
    var D = MV().dados(), out = {};
    Object.keys(obj(D.estilos.preenchimentos)).forEach(function (k) { out[k] = txt(D.estilos.preenchimentos[k].nome) || k; });
    return out;
  }
  function corHex(c, pad) { return /^#[0-9a-fA-F]{6}$/.test(txt(c)) ? txt(c) : pad; }

  var BimVistasUI = {
    _ctx: "3d", _tempTick: null, _vgTodas: false, _mvSel: null,

    ativo: ativo,
    /* o que muda por fora (Ctrl+Z, propriedades, exclusão…) repinta a barra */
    aoMudar: function () { try { this.atualizar(); } catch (e) {} },

    /* ============================================================ C1 — o menu da vista no Navegador */
    menuVista: function (vid, nome, menuAtual) {
      var self = this, M = MV(), g = GG();
      var itens = [
        { id: "v-abrir", rotulo: "Abrir", fn: function () { try { if (g && g._d2Abrir) g._d2Abrir(vid, nome); } catch (e) {} } },
        { id: "v-renomear", rotulo: "Renomear (F2)", fn: function () { self.renomearDlg(vid); } },
        { id: "v-dup", rotulo: "Duplicar", fn: function () { M.duplicarVista(vid, "so"); } },
        { id: "v-dup-det", rotulo: "Duplicar com detalhes", fn: function () { M.duplicarVista(vid, "detalhes"); } },
        { id: "v-dup-dep", rotulo: "Duplicar como dependente", fn: function () { M.duplicarVista(vid, "dependente"); } },
        { id: "v-modelo", rotulo: "Aplicar modelo de vista…", fn: function () { self.aplicarModeloDlg(vid); } },
        { id: "v-excluir", rotulo: "Excluir…", fn: function () { M.pedirExclusao(vid); } }
      ];
      arr(menuAtual).forEach(function (m) { if (m && m.id !== "vista-duplicar") itens.push(m); });
      return itens;
    },
    /* F2 no Navegador: renomeia a vista selecionada */
    _ligarF2: function () {
      var self = this;
      if (this._f2 || typeof document === "undefined") return;
      this._f2 = function (ev) {
        if (ev.key !== "F2" || !ativo()) return;
        var t = ev.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || (t && t.isContentEditable)) return;
        var sel = document.querySelector(".rv-nav .rv-no[aria-selected=true]");
        var id = sel ? txt(sel.getAttribute("data-rv-no")) : "";
        if (/^d2:/.test(id)) { ev.preventDefault(); ev.stopPropagation(); self.renomearDlg(id.slice(3)); }
      };
      document.addEventListener("keydown", this._f2, true);
    },
    renomearDlg: function (vid) {
      var M = MV(), P = P2(), UIx = global.UI; if (!M || !P || !UIx || !UIx.modal) return false;
      var d = P.def(vid); if (!d) { toast("Vista não encontrada.", "aviso"); return false; }
      var self = this;
      UIx.modal("Renomear vista", '<label style="display:block;margin-bottom:6px">Novo nome da vista</label><input id="vv-nome" type="text" data-vv="nome" style="width:100%" maxlength="120" value="' + esc(d.nome) + '">' +
        '<div class="muted" id="vv-erro" style="margin-top:6px;font-size:11.5px;color:var(--vermelho,#c0392b)"></div>', [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); } },
        { texto: "Renomear", classe: "primary", onClick: function () { go(); } }
      ]);
      var inp = document.getElementById("vv-nome");
      function go() {
        var r = M.renomearVista(vid, inp.value);
        if (!r.ok) { var e = document.getElementById("vv-erro"); if (e) e.textContent = r.erro || "Não foi possível renomear."; return; }
        UIx.fecharModal(); status("Vista renomeada: “" + r.nome + "”.");
      }
      if (inp) { inp.onkeydown = function (ev) { if (ev.key === "Enter") { ev.preventDefault(); go(); } }; setTimeout(function () { try { inp.focus(); inp.select(); } catch (e) {} }, 0); }
      return true;
    },
    /* Aplicar modelo de vista… : escolhe o modelo (ou <Nenhum>) e se liga (trava) ou aplica uma vez */
    aplicarModeloDlg: function (vid) {
      var M = MV(), MTm = MT(), UIx = global.UI, P = P2(); if (!M || !MTm || !UIx || !UIx.modal || !P) return false;
      var d = P.def(vid); if (!d) return false;
      var v = M.vistaObj(vid, d), est = M.estado(), self = this;
      var L = M.modelos(est, v.tipo);
      var h = '<p class="muted" style="margin:0 0 8px">Vista: <b>' + esc(d.nome) + '</b></p><div data-vv="lista" style="max-height:42vh;overflow:auto">' +
        '<label style="display:flex;gap:8px;padding:4px 0"><input type="radio" name="vv-modelo" value=""' + (!v.modeloId ? " checked" : "") + "> &lt;Nenhum&gt; (a vista fica com os parâmetros dela)</label>" +
        L.map(function (m) { return '<label style="display:flex;gap:8px;padding:4px 0"><input type="radio" name="vv-modelo" value="' + esc(m.id) + '"' + (v.modeloId === m.id ? " checked" : "") + "> " + esc(m.nome) + (m.ra ? ' <span class="muted">(RA)</span>' : "") + "</label>"; }).join("") + "</div>" +
        '<label style="display:flex;gap:8px;margin-top:10px"><input type="checkbox" data-vv="ligar" checked> Ligar à vista (os parâmetros do modelo ficam travados; desmarcado, copia e solta)</label>';
      UIx.modal("Aplicar modelo de vista", h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); } },
        { texto: "Aplicar", classe: "primary", onClick: function () {
          var box = raizModal(), r = box.querySelector('input[name="vv-modelo"]:checked'), lig = box.querySelector('[data-vv="ligar"]');
          var mid = r ? r.value : "";
          UIx.fecharModal();
          M.mutar("Modelo de vista", [{ a: "vistas", k: vid }], function () {
            if (!mid) { M.vincularModelo(v, null); return true; }
            var res = MTm.aplicarModelo(est, mid, [vid], lig && lig.checked ? "ligar" : "uma vez");
            if (!res.ok) { toast(res.erro || (res.ignoradas[0] && res.ignoradas[0].motivo) || "Não foi possível aplicar.", "aviso"); return false; }
            return true;
          });
          M._redesenhar(vid, true); M._repintarProps();
          status(mid ? "Modelo de vista aplicado a " + d.nome + "." : "Modelo de vista retirado de " + d.nome + ".");
        } }
      ]);
      return true;
    },

    /* ============================================================ C3 — V/G completo */
    abrirVG: function (id) {
      var M = MV(), P = P2(), d = P ? P.def(id) : null, v = d ? M.vistaObj(id, d) : null, UIx = global.UI;
      /* V/G NA VISTA 3D: a {3D} e as abas 3D têm o diálogo enxuto (visível, meio-tom, cor, transparência) */
      if (!v && M && M.ehVista3d && M.ehVista3d(id) && !(P && P.ehVista2d && P.ehVista2d(id))) return this._vg3dDialogo(id);
      if (!v || !UIx || !UIx.modal) return false;
      var self = this, ef = M.efetivo(v, M.estado()), T = ef.travados || {};
      return this._vgDialogo({
        titulo: "Visibilidade/Sobreposição de gráficos — " + d.nome,
        nota: "Vale <b>só para esta vista</b> (" + esc(d.nome) + "). Cada linha mostra o valor que vale; “Redefinir” volta ao estilo de objeto (Padrão RA ou do projeto).",
        vg: ef.vg, filtros: ef.filtros, anot: ef.anot, objProj: ef.objProj,
        /* PAGINAÇÃO DE PISO: a opção visível em cada planta (padrão do estilo; a vista sobrepõe) — "polui o projeto" */
        pag: global.BimEstiloVista && PLANTAS_VG[v.tipo] ? { valor: global.BimEstiloVista.paginacaoVisivel(ef) } : null,
        trav: { vg: T.vg || "", anot: T.anot || "", filtros: T.filtros || "" },
        onAplicar: function (res) {
          M.mutar("V/G da vista", [{ a: "vistas", k: id }], function () {
            if (!T.vg) v.vg = res.vg;
            if (!T.filtros) v.filtros = res.filtros;
            if (!T.anot) v.anot = res.anot;
          });
          M._redesenhar(id, true);
          try { if (global.BimVistasUI) global.BimVistasUI.atualizar(); } catch (e) {}
          status("V/G desta vista aplicado.");
        }
      });
    },
    /* ============================================================ V/G NA VISTA 3D (js/bimvg3d.js)
       Só o que vale no 3D: Visível, Meio-tom, Cor da superfície e Transparência (+ Redefinir por linha e Redefinir tudo). Pena, padrão de linha e
       preenchimento do corte são do desenho 2D e não aparecem; filtros por conjunto também ficam no 2D. Grava na vista 3D por
       BimModeloVista.definirVG3d: UMA op "vistaAjuste" (Ctrl+Z devolve) e leva à cena (BIM.vgVista3d). */
    _vg3dNome: function (id) {
      if (!id || id === "3d") return "{3D}";
      try { var g = GG(), v = g && g._bimVxAchar ? g._bimVxAchar(id) : null; return (v && v.nome) || "{3D}"; } catch (e) { return "{3D}"; }
    },
    _vg3dDialogo: function (id) {
      var M = MV(), UIx = global.UI, self = this; if (!M || !UIx || !UIx.modal) return false;
      var D = M.dados(), todas = !!this._vgTodas3d, ef = M.vg3dEfetivo(id), vg = ef.vg, trav = ef.trav, nome = this._vg3dNome(id);
      var info = { contagem: {} }; try { info = global.BIM && global.BIM.vgVista3dInfo ? global.BIM.vgVista3dInfo() : info; } catch (e) { /* sem a cena: lista só as com sobreposição */ }
      var cont = obj(info.contagem), cats = obj(D.estilos.categorias);
      var ids = Object.keys(cats).filter(function (k) { return todas || cont[k] || vg[k]; }).sort(function (a, b) {
        return ((cont[b] || 0) > 0) - ((cont[a] || 0) > 0) || txt(cats[a].nome).localeCompare(txt(cats[b].nome), "pt-BR");
      });
      var dis = trav ? " disabled" : "";
      var linhas = ids.map(function (k) {
        var ov = obj(vg[k]), a = 'data-vg-cat="' + k + '"', nPecas = cont[k] || 0;
        return '<tr data-vg-linha="' + k + '"><td>' + esc(cats[k].nome) + (nPecas ? ' <span class="muted">(' + nPecas + (nPecas === 1 ? " peça" : " peças") + ")</span>" : ' <span class="muted">(sem peça)</span>') + "</td>" +
          '<td style="text-align:center"><input type="checkbox" ' + a + ' data-vg="visivel"' + (ov.visivel !== false ? " checked" : "") + dis + "></td>" +
          '<td style="text-align:center"><input type="checkbox" ' + a + ' data-vg="meioTom"' + (ov.meioTom ? " checked" : "") + dis + "></td>" +
          '<td><input type="color" ' + a + ' data-vg="cor" value="' + corHex(ov.cor, "#808080") + '"' + (ov.cor ? "" : ' data-vazio="1"') + dis + ' title="Sem escolher, a categoria fica com a cor do modelo"></td>' +
          '<td><input type="number" ' + a + ' data-vg="transp" min="0" max="100" step="5" style="width:56px" value="' + (ov.transp || 0) + '"' + dis + "> %</td>" +
          '<td><button type="button" class="btn btn-sm" data-vg-redef="' + k + '"' + dis + ' title="Voltar ao material do modelo nesta categoria">Redefinir</button></td></tr>';
      }).join("");
      var h = '<p class="muted" style="margin:0 0 6px">Vale <b>só para esta vista</b> (' + esc(nome) + "). No 3D valem <b>visibilidade, cor, meio-tom e transparência</b>; pena, padrão de linha e preenchimento do corte são do desenho 2D. " +
        "Aqui o V/G <b>vence</b> as cores por categoria; “Redefinir” volta ao material do modelo. A exportação (arquivo da RA, planta, corte) sai sem a sobreposição." +
        (trav ? " <b>Controlado pelo modelo de vista “" + esc(trav) + "”</b>: tire o modelo para mudar só aqui." : "") + "</p>" +
        '<div style="max-height:48vh;overflow:auto"><table class="tbl" data-vg-tabela="categorias" data-vg3d="1" style="width:100%;font-size:12px"><thead><tr><th>Categoria do modelo</th><th>Visível</th><th>Meio-tom</th><th>Cor da superfície</th><th>Transparência</th><th></th></tr></thead><tbody>' +
        (linhas || '<tr><td colspan="6" class="muted">Nenhuma categoria com peça nesta vista. Marque “Mostrar todas as categorias”.</td></tr>') + "</tbody></table></div>" +
        '<div style="display:flex;gap:12px;align-items:center;margin:6px 0 4px"><label style="display:flex;gap:6px;align-items:center;font-size:12px"><input type="checkbox" data-vg-todas' + (todas ? " checked" : "") + "> Mostrar todas as categorias (" + Object.keys(cats).length + ')</label>' +
        '<button type="button" class="btn btn-sm" data-vg-redef-tudo' + dis + ">Redefinir tudo</button></div>" +
        '<p class="muted" style="margin:4px 0 0;font-size:11px">Filtros por conjunto de seleção valem nas vistas 2D (planta, corte, elevação).</p>';
      UIx.modal("Visibilidade/Sobreposição de gráficos — " + esc(nome), h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); } },
        { texto: "Aplicar", classe: "primary", onClick: function () {
          var res = trav ? null : self._vg3dLer(raizModal(), vg);
          UIx.fecharModal();
          if (res) { M.definirVG3d(id, res); status("V/G da vista " + nome + " aplicado."); }
        } }
      ]);
      var box = raizModal();
      [].forEach.call(box.querySelectorAll('input[type="color"][data-vazio]'), function (c) { c.addEventListener("input", function () { c.removeAttribute("data-vazio"); }); c.addEventListener("change", function () { c.removeAttribute("data-vazio"); }); });
      function redef(k) {
        var tr = box.querySelector('[data-vg-linha="' + k + '"]'); if (!tr) return;
        [].forEach.call(tr.querySelectorAll("[data-vg]"), function (el) {
          var q = el.getAttribute("data-vg");
          if (q === "visivel") el.checked = true; else if (q === "meioTom") el.checked = false;
          else if (q === "transp") el.value = 0; else if (q === "cor") { el.value = "#808080"; el.setAttribute("data-vazio", "1"); }
        });
      }
      [].forEach.call(box.querySelectorAll("[data-vg-redef]"), function (b) { b.onclick = function () { redef(b.getAttribute("data-vg-redef")); }; });
      var rt = box.querySelector("[data-vg-redef-tudo]"); if (rt) rt.onclick = function () { [].forEach.call(box.querySelectorAll("[data-vg-redef]"), function (b) { redef(b.getAttribute("data-vg-redef")); }); };
      var tg = box.querySelector("[data-vg-todas]");
      if (tg) tg.onchange = function () { self._vgTodas3d = this.checked; UIx.fecharModal(); self._vg3dDialogo(id); };
      return true;
    },
    /* lê o diálogo → o V/G da vista 3D. As categorias que não estavam desenhadas ficam como estavam. */
    _vg3dLer: function (box, atual) {
      var vg = JSON.parse(JSON.stringify(obj(atual))), rows = {};
      [].forEach.call(box.querySelectorAll("[data-vg-cat]"), function (el) {
        var c = el.getAttribute("data-vg-cat"), k = el.getAttribute("data-vg"), o = rows[c] || (rows[c] = {});
        o[k] = el.type === "checkbox" ? el.checked : (el.type === "color" ? (el.hasAttribute("data-vazio") ? "" : el.value) : el.value);
      });
      Object.keys(rows).forEach(function (c) {
        var o = rows[c], ov = {};
        if (o.visivel === false) ov.visivel = false;
        if (o.meioTom === true) ov.meioTom = true;
        if (o.cor) ov.cor = o.cor;
        if (+o.transp > 0) ov.transp = Math.min(100, Math.round(+o.transp));
        var V3x = global.BimVG3D, n = V3x ? V3x.normOv(ov) : null;
        if (n) vg[c] = n; else delete vg[c];
      });
      return vg;
    },
    /* o modelo entrou/mudou (bim:modelos): a {3D} volta ao V/G que a obra guardou */
    _ligar3d: function () {
      var self = this;
      if (this._ev3d || typeof window === "undefined" || !window.addEventListener) return;
      this._ev3d = function () { try { if (ativo()) MV().reaplicar3d(); } catch (e) { /* o V/G é só gráfico: nunca derruba o abrir do modelo */ } };
      window.addEventListener("bim:modelos", this._ev3d);
    },

    /* o diálogo de V/G sobre um ALVO qualquer (a vista ou os valores de um modelo de vista) */
    _vgDialogo: function (cfg) {
      var M = MV(), UIx = global.UI, self = this, D = M.dados(), todas = !!this._vgTodas;
      var pads = padroesLinha(), pre = preenchimentos(), trav = cfg.trav || {};
      var objProj = cfg.objProj || obj(M.estado().estilosObj);
      var cats = M.categoriasVG(todas);
      function dis(k) { return trav[k] ? " disabled" : ""; }
      var linhas = cats.map(function (c) {
        var ov = obj(obj(cfg.vg)[c.id]), base = M.estiloCategoria(c.id, { vg: {}, objProj: objProj }, D.estilos, null), a = 'data-vg-cat="' + c.id + '"', x = dis("vg");
        var corAtual = ov.cor || base.cor, pcc = ov.pcCor || "", psc = ov.psCor || "";
        return '<tr data-vg-linha="' + c.id + '"><td>' + esc(c.nome) + (c.presente ? "" : ' <span class="muted">(sem peça)</span>') + "</td>" +
          '<td style="text-align:center"><input type="checkbox" ' + a + ' data-vg="visivel"' + (ov.visivel !== false ? " checked" : "") + x + "></td>" +
          '<td style="text-align:center"><input type="checkbox" ' + a + ' data-vg="meioTom" data-base="' + (base.meioTom ? 1 : 0) + '"' + ((ov.meioTom != null ? ov.meioTom : base.meioTom) ? " checked" : "") + x + "></td>" +
          '<td><select ' + a + ' data-vg="penaProj"' + x + ">" + opcoesPena(ov.penaProj || "") + '</select> <span class="muted">(' + base.proj + ")</span></td>" +
          '<td><select ' + a + ' data-vg="penaCorte"' + x + ">" + opcoesPena(ov.penaCorte || "") + '</select> <span class="muted">(' + base.corte + ")</span></td>" +
          '<td><input type="color" ' + a + ' data-vg="cor" value="' + corHex(corAtual, "#000000") + '"' + (ov.cor ? "" : ' data-vazio="1"') + x + "></td>" +
          '<td><select ' + a + ' data-vg="padrao"' + x + ">" + opcoes(pads, ov.padrao || "", "Padrão") + "</select></td>" +
          '<td><select ' + a + ' data-vg="pcPad"' + x + ">" + opcoes(pre, ov.pcPad || "", "Padrão") + '</select> <input type="color" ' + a + ' data-vg="pcCor" value="' + corHex(pcc, "#000000") + '"' + (pcc ? "" : ' data-vazio="1"') + x + "></td>" +
          '<td><select ' + a + ' data-vg="psPad"' + x + ">" + opcoes(pre, ov.psPad || "", "Padrão") + '</select> <input type="color" ' + a + ' data-vg="psCor" value="' + corHex(psc, "#000000") + '"' + (psc ? "" : ' data-vazio="1"') + x + "></td>" +
          '<td><input type="number" ' + a + ' data-vg="transp" min="0" max="100" step="5" style="width:56px" value="' + (ov.transp || 0) + '"' + x + "> %</td>" +
          '<td><button type="button" class="btn btn-sm" data-vg-redef="' + c.id + '"' + x + ' title="Voltar ao estilo de objeto desta categoria">Redefinir</button></td></tr>';
      }).join("");
      var conj = []; try { conj = M._conjuntos ? arr(M._conjuntos()) : []; } catch (e) { conj = []; }
      var df = dis("filtros");
      var filtros = conj.length ? conj.map(function (c) {
        var ov = obj(obj(cfg.filtros)[c.id]);
        return '<tr><td>' + esc(c.nome) + '</td><td style="text-align:center"><input type="checkbox" data-vg-filtro="' + esc(c.id) + '" data-vg="usar"' + (obj(cfg.filtros)[c.id] ? " checked" : "") + df + '></td>' +
          '<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + esc(c.id) + '" data-vg="visivel"' + (ov.visivel !== false ? " checked" : "") + df + '></td>' +
          '<td style="text-align:center"><input type="checkbox" data-vg-filtro="' + esc(c.id) + '" data-vg="meioTom"' + (ov.meioTom ? " checked" : "") + df + '></td>' +
          '<td><input type="color" data-vg-filtro="' + esc(c.id) + '" data-vg="cor" value="' + (ov.cor || c.cor || "#2563eb") + '"' + df + "></td></tr>";
      }).join("") : '<tr><td colspan="5" class="muted">Nenhum conjunto de seleção nesta obra (Vista › Conjuntos). Filtro de vista usa um conjunto como regra.</td></tr>';
      var an = obj(cfg.anot), da = dis("anot");
      var anotH = Object.keys(M.ANOT_CATS).map(function (k) {
        return '<label style="display:flex;gap:8px;align-items:center;padding:5px 0"><input type="checkbox" data-vg-anot="' + k + '"' + (an[k] === false ? "" : " checked") + da + "> " + esc(M.ANOT_CATS[k]) + "</label>";
      }).join("");
      var aviso = function (k) { return trav[k] ? ' <b>Controlado por “' + esc(trav[k]) + '”</b>: tire o modelo/a dependência para mudar só aqui.' : ""; };
      var h = '<p class="muted" style="margin:0 0 6px">' + (cfg.nota || "") + "</p>" +
        '<div role="tablist" style="display:flex;gap:4px;margin-bottom:6px">' +
        '<button type="button" class="btn btn-sm" data-vg-tab="cat" aria-pressed="true">Categorias do modelo</button>' +
        '<button type="button" class="btn btn-sm" data-vg-tab="anot" aria-pressed="false">Anotação</button>' +
        '<button type="button" class="btn btn-sm" data-vg-tab="filtros" aria-pressed="false">Filtros</button></div>' +
        '<div data-vg-aba="cat">' + (cfg.pag ? '<label style="display:flex;gap:8px;align-items:center;padding:4px 0 8px;font-size:12.5px"><input type="checkbox" data-vg-pag' + (cfg.pag.valor ? " checked" : "") + dis("vg") + '> <b>Paginação de piso</b> <span class="muted">(só aparece por padrão nos estilos Arquitetônica, Paginação de piso e Caderno executivo)</span></label>' : "") + '<p class="muted" style="margin:0 0 6px;font-size:11.5px">Pena: 1 a 16 (mm por escala; entre parênteses a do estilo de objeto). Cor, preenchimento do corte e da superfície só mudam quando você escolhe.' + aviso("vg") + "</p>" +
        '<div style="max-height:44vh;overflow:auto"><table class="tbl" data-vg-tabela="categorias" style="width:100%;font-size:12px"><thead><tr><th>Categoria do modelo</th><th>Visível</th><th>Meio-tom</th><th>Pena projeção</th><th>Pena corte</th><th>Linha: cor</th><th>Linha: padrão</th><th>Preench. do corte</th><th>Preench. da superfície</th><th>Transp.</th><th></th></tr></thead><tbody>' + linhas + "</tbody></table></div>" +
        '<div style="display:flex;gap:12px;align-items:center;margin:6px 0 4px"><label style="display:flex;gap:6px;align-items:center;font-size:12px"><input type="checkbox" data-vg-todas' + (todas ? " checked" : "") + "> Mostrar todas as categorias (" + Object.keys(obj(D.estilos.categorias)).length + ')</label>' +
        '<button type="button" class="btn btn-sm" data-vg-redef-tudo' + dis("vg") + ">Redefinir tudo</button></div></div>" +
        '<div data-vg-aba="anot" hidden><p class="muted" style="margin:0 0 6px;font-size:11.5px">Mostrar ou esconder cada tipo de anotação só nesta vista.' + aviso("anot") + "</p>" + anotH + "</div>" +
        '<div data-vg-aba="filtros" hidden><p class="muted" style="margin:0 0 6px;font-size:11.5px">Um filtro usa um conjunto de seleção como regra.' + aviso("filtros") + '</p><table class="tbl" data-vg-tabela="filtros" style="width:100%;font-size:12px"><thead><tr><th>Conjunto</th><th>Usar</th><th>Visível</th><th>Meio-tom</th><th>Cor</th></tr></thead><tbody>' + filtros + "</tbody></table></div>";
      var voltar = cfg.voltar;
      UIx.modal(cfg.titulo, h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); if (voltar) voltar(); } },
        { texto: "Aplicar", classe: "primary", onClick: function () { var res = self._vgLer(raizModal(), cfg, D, objProj); UIx.fecharModal(); cfg.onAplicar(res); if (voltar) voltar(); } }
      ]);
      var box = raizModal();
      [].forEach.call(box.querySelectorAll("[data-vg-tab]"), function (b) {
        b.onclick = function () {
          var k = b.getAttribute("data-vg-tab");
          [].forEach.call(box.querySelectorAll("[data-vg-tab]"), function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          [].forEach.call(box.querySelectorAll("[data-vg-aba]"), function (a) { a.hidden = a.getAttribute("data-vg-aba") !== k; });
        };
      });
      /* a cor só vira sobreposição quando a pessoa a escolhe (data-vazio sai no 1º toque) */
      [].forEach.call(box.querySelectorAll('input[type="color"][data-vazio]'), function (c) { c.addEventListener("input", function () { c.removeAttribute("data-vazio"); }); c.addEventListener("change", function () { c.removeAttribute("data-vazio"); }); });
      function redefLinha(catId) {
        var tr = box.querySelector('[data-vg-linha="' + catId + '"]'); if (!tr) return;
        var base = M.estiloCategoria(catId, { vg: {}, objProj: objProj }, D.estilos, null);
        [].forEach.call(tr.querySelectorAll("[data-vg]"), function (el) {
          var k = el.getAttribute("data-vg");
          if (k === "visivel") el.checked = true;
          else if (k === "meioTom") el.checked = !!base.meioTom;
          else if (k === "transp") el.value = 0;
          else if (el.type === "color") { el.value = k === "cor" ? corHex(base.cor, "#000000") : "#000000"; el.setAttribute("data-vazio", "1"); }
          else el.value = "";
        });
      }
      [].forEach.call(box.querySelectorAll("[data-vg-redef]"), function (b) { b.onclick = function () { redefLinha(b.getAttribute("data-vg-redef")); }; });
      var rt = box.querySelector("[data-vg-redef-tudo]"); if (rt) rt.onclick = function () { [].forEach.call(box.querySelectorAll("[data-vg-redef]"), function (b) { redefLinha(b.getAttribute("data-vg-redef")); }); };
      var tg = box.querySelector("[data-vg-todas]");
      if (tg) tg.onchange = function () { self._vgTodas = this.checked; UIx.fecharModal(); self._vgDialogo(cfg); };
      return true;
    },
    /* lê o diálogo → { vg, filtros, anot }. Só as linhas desenhadas mudam; as outras categorias ficam como estavam. */
    _vgLer: function (box, cfg, D, objProj) {
      var M = MV(), vg = JSON.parse(JSON.stringify(obj(cfg.vg))), rows = {};
      [].forEach.call(box.querySelectorAll("[data-vg-cat]"), function (el) {
        var c = el.getAttribute("data-vg-cat"), k = el.getAttribute("data-vg"), o = rows[c] || (rows[c] = {});
        o[k] = el.type === "checkbox" ? el.checked : (el.type === "color" ? (el.hasAttribute("data-vazio") ? "" : el.value) : el.value);
        if (k === "meioTom") o._base = el.getAttribute("data-base") === "1";
      });
      Object.keys(rows).forEach(function (c) {
        var o = rows[c], ov = {};
        if (o.visivel === false) ov.visivel = false;
        if (o.meioTom !== undefined && !!o.meioTom !== !!o._base) ov.meioTom = !!o.meioTom;
        if (o.penaProj) ov.penaProj = +o.penaProj; if (o.penaCorte) ov.penaCorte = +o.penaCorte;
        if (o.cor) ov.cor = o.cor; if (o.padrao) ov.padrao = o.padrao;
        if (o.pcPad) ov.pcPad = o.pcPad; if (o.pcCor) ov.pcCor = o.pcCor; if (o.psPad) ov.psPad = o.psPad; if (o.psCor) ov.psCor = o.psCor;
        if (+o.transp > 0) ov.transp = Math.min(100, Math.round(+o.transp));
        var n = M.normOv(ov); if (n) vg[c] = n; else delete vg[c];
      });
      var cp = box.querySelector("[data-vg-pag]");
      if (cp && !cp.disabled && global.BimEstiloVista) vg[global.BimEstiloVista.CHAVE_PAG] = { visivel: !!cp.checked };   /* a escolha fica na vista (V/G); mexer no estilo depois volta ao padrão dele */
      var filtros = JSON.parse(JSON.stringify(obj(cfg.filtros))), fl = {};
      [].forEach.call(box.querySelectorAll("[data-vg-filtro]"), function (el) {
        var f = el.getAttribute("data-vg-filtro"), k = el.getAttribute("data-vg"), o = fl[f] || (fl[f] = {});
        o[k] = el.type === "checkbox" ? el.checked : el.value;
      });
      Object.keys(fl).forEach(function (f) {
        if (!fl[f].usar) { delete filtros[f]; return; }
        filtros[f] = M.normOv({ visivel: fl[f].visivel !== false, meioTom: !!fl[f].meioTom, cor: fl[f].cor }) || { visivel: true };
      });
      var anot = {};
      [].forEach.call(box.querySelectorAll("[data-vg-anot]"), function (el) { if (!el.checked) anot[el.getAttribute("data-vg-anot")] = false; });
      return { vg: vg, filtros: filtros, anot: anot };
    },

    /* ============================================================ C4 — Gerenciar › Modelos de vista */
    abrirModelos: function (id) {
      var self = this, M = MV(), MTm = MT(), UIx = global.UI, P = P2(); if (!M || !MTm || !UIx || !UIx.modal) return false;
      var est = M.estado(), d = id && P ? P.def(id) : null, v = d ? M.vistaObj(id, d) : null;
      var L = M.modelos(est, null);
      if (!this._mvSel || !M.modelo(est, this._mvSel)) this._mvSel = L.length ? L[0].id : null;
      var sel = M.modelo(est, this._mvSel);
      var linhas = L.map(function (m) {
        var vals = [m.valores.escala ? "1:" + m.valores.escala : "", m.valores.nivelDetalhe ? M.NIVEIS_DETALHE[m.valores.nivelDetalhe] : ""].filter(Boolean).join(" · ");
        var uso = MTm.usoDoModelo(est, m.id).length;
        return '<tr data-mv-linha="' + esc(m.id) + '"' + (m.id === self._mvSel ? ' style="background:var(--rv-ativo,#dbe9f7)"' : "") + '><td><a href="#" data-mv-ir="' + esc(m.id) + '"><b>' + esc(m.nome) + "</b></a>" + (m.ra ? ' <span class="muted">(RA, só leitura)</span>' : "") +
          '<br><span class="muted" style="font-size:11px">' + esc(M.TIPOS[m.tipoVista]) + (vals ? " · " + esc(vals) : "") + (uso ? " · em uso por " + uso : "") + "</span></td></tr>";
      }).join("");
      var painel = sel ? this._mvPainel(sel, est, v) : '<p class="muted">Escolha um modelo.</p>';
      var h = '<div data-modal-largo style="display:grid;grid-template-columns:minmax(220px,300px) 1fr;gap:14px;align-items:start">' +
        '<div><div style="max-height:56vh;overflow:auto"><table class="tbl" data-mv-lista style="width:100%;font-size:12px"><tbody>' + linhas + "</tbody></table></div>" +
        '<div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn btn-sm" data-mv-novo>Novo…</button>' +
        '<button type="button" class="btn btn-sm" data-mv-dup>' + (sel && sel.ra ? "Duplicar para editar" : "Duplicar") + "</button>" +
        '<button type="button" class="btn btn-sm" data-mv-ren' + (sel && !sel.ra ? "" : " disabled") + ">Renomear…</button>" +
        '<button type="button" class="btn btn-sm" data-mv-exc' + (sel && !sel.ra ? "" : " disabled") + ">Excluir…</button></div></div>" +
        '<div data-mv-painel>' + painel + "</div></div>";
      var botoes = [{ texto: "Fechar", classe: "ghost", onClick: function () { UIx.fecharModal(); } }];
      if (v) botoes.push({ texto: "Criar modelo desta vista…", onClick: function () {
        self._pedirTexto("Criar modelo de vista", "Nome do modelo de vista", d.nome + " (modelo)", function (nome) {
          var n0 = String(nome || "").trim(); if (!n0) return "Informe o nome.";
          var idn = "mv-" + Date.now().toString(36), ok = false, err = "";
          M.mutar("Criar modelo de vista", [{ a: "modelos", k: idn }], function () {
            if (!MTm.nomeModeloLivre(est, n0)) { err = "Já existe um modelo de vista chamado “" + n0 + "”."; return false; }
            var m = M.modeloDaVista(M.efetivo(v, est), n0, idn); est.modelos[idn] = m; ok = true; return true;
          });
          if (!ok) return err;
          self._mvSel = idn; toast("Modelo de vista “" + n0 + "” criado a partir desta vista.", "ok"); return "";
        }, function () { self.abrirModelos(id); });
      } });
      UIx.modal("Modelos de vista", h, botoes);
      var box = raizModal();
      [].forEach.call(box.querySelectorAll("[data-mv-ir]"), function (a) { a.onclick = function (ev) { ev.preventDefault(); self._mvSel = a.getAttribute("data-mv-ir"); UIx.fecharModal(); self.abrirModelos(id); }; });
      var q = function (s) { return box.querySelector(s); };
      q("[data-mv-novo]").onclick = function () {
        self._mvNovoDlg(id);
      };
      q("[data-mv-dup]").onclick = function () {
        if (!sel) return; var nid = "mv-" + Date.now().toString(36), r = null;
        M.mutar("Duplicar modelo de vista", [{ a: "modelos", k: nid }], function () { r = MTm.duplicarModelo(est, sel.id, nid, ""); return r.ok; });
        if (!r || !r.ok) { toast(r && r.erro || "Não foi possível duplicar.", "aviso"); return; }
        self._mvSel = nid; UIx.fecharModal(); self.abrirModelos(id);
        toast("Modelo duplicado: “" + r.modelo.nome + "”. Agora dá para editar.", "ok");
      };
      q("[data-mv-ren]").onclick = function () {
        if (!sel || sel.ra) return;
        self._pedirTexto("Renomear modelo de vista", "Novo nome", sel.nome, function (nome) {
          var r = null; M.mutar("Renomear modelo de vista", [{ a: "modelos", k: sel.id }], function () { r = MTm.renomearModelo(est, sel.id, nome); return r.ok; });
          if (!r.ok) return r.erro; return "";
        }, function () { self.abrirModelos(id); });
      };
      q("[data-mv-exc]").onclick = function () { if (sel && !sel.ra) self._mvExcluirDlg(sel.id, id); };
      var bs = q("[data-mv-salvar]"); if (bs) bs.onclick = function () { self._mvSalvar(sel, id); };
      var bv = q("[data-mv-vg]"); if (bv) bv.onclick = function () { self._mvVG(sel, id, "vg"); };
      var ba = q("[data-mv-anot]"); if (ba) ba.onclick = function () { self._mvVG(sel, id, "anot"); };
      var bap = q("[data-mv-aplicar]"); if (bap) bap.onclick = function () { self._mvAplicarDlg(sel, id); };
      [].forEach.call(box.querySelectorAll("[data-mv-ligar],[data-mv-uma]"), function (b) {
        b.onclick = function () {
          if (!v || !sel) return;
          var ligar = b.hasAttribute("data-mv-ligar");
          M.mutar("Modelo de vista", [{ a: "vistas", k: id }], function () { return MTm.aplicarModelo(est, sel.id, [id], ligar ? "ligar" : "uma vez").ok; });
          UIx.fecharModal(); M._redesenhar(id, true); M._repintarProps();
          status(ligar ? "Modelo “" + sel.nome + "” ligado a " + d.nome + "." : "Propriedades de “" + sel.nome + "” aplicadas a " + d.nome + " (sem ligar).");
        };
      });
      return true;
    },
    /* o painel de edição do modelo escolhido */
    _mvPainel: function (m, est, v) {
      var M = MV(), ed = !m.ra, dis = ed ? "" : " disabled", c = m.campos, vl = m.valores, tipo = m.tipoVista;
      function lin(campo, rotulo, ctrl) {
        var so = M.CAMPOS[campo].so; if (so && !so[tipo]) return "";
        return '<tr><td style="white-space:nowrap"><label><input type="checkbox" data-mv-campo="' + campo + '"' + (c[campo] ? " checked" : "") + dis + "> " + esc(rotulo) + '</label></td><td data-mv-val="' + campo + '">' + ctrl + "</td></tr>";
      }
      var f = vl.faixa || M.FAIXA_PADRAO[tipo] || {};
      var disciplinas = {}; Object.keys(M.DISCIPLINAS).forEach(function (k) { disciplinas[k] = M.DISCIPLINAS[k]; });
      var BFp = global.BimFases, stp = null; try { stp = global.BIM && global.BIM.editarEstado ? global.BIM.editarEstado().estado : null; } catch (e) { stp = null; }
      var fases = {}; if (BFp && stp) BFp.lista(stp).forEach(function (x) { fases[x] = x; });
      var filtrosF = {}; if (BFp) BFp.FILTROS.forEach(function (x) { filtrosF[x.id] = x.nome; });
      var escalas = {}; M.ESCALAS.forEach(function (s) { escalas[s] = "1:" + s; }); if (vl.escala && !escalas[vl.escala]) escalas[vl.escala] = "1:" + vl.escala;
      var nF = Object.keys(obj(vl.vg)).length, nA = Object.keys(obj(vl.anot)).length;
      var h = '<h4 style="margin:0 0 4px">' + esc(m.nome) + (m.ra ? ' <span class="muted">(RA — duplique para editar)</span>' : "") + '</h4>' +
        '<p class="muted" style="margin:0 0 8px;font-size:11.5px">Marque o que o modelo <b>trava</b> na vista: o parâmetro marcado fica cinza nas Propriedades da vista que usa o modelo.</p>' +
        '<table class="tbl" style="width:100%;font-size:12px"><tbody>' +
        lin("escala", "Escala", '<select data-mv-in="escala"' + dis + ">" + opcoes(escalas, vl.escala || 50) + "</select>") +
        lin("nivelDetalhe", "Nível de detalhe", '<select data-mv-in="nivelDetalhe"' + dis + ">" + opcoes(M.NIVEIS_DETALHE, vl.nivelDetalhe || "medio") + "</select>") +
        lin("disciplina", "Disciplina", '<select data-mv-in="disciplina"' + dis + ">" + opcoes(disciplinas, vl.disciplina || "arquitetura") + "</select>") +
        lin("estiloVisual", "Estilo visual", '<select data-mv-in="estiloVisual"' + dis + ">" + opcoes(M.ESTILOS_VISUAIS, vl.estiloVisual || "linhasOcultas") + "</select>") +
        lin("faixa", "Faixa da vista (m)", ["sup", "corte", "inf", "prof"].map(function (k) { return '<label style="font-size:11px">' + k + ' <input type="number" step="0.05" style="width:62px" data-mv-faixa="' + k + '" value="' + (f[k] != null ? f[k] : 0) + '"' + dis + "></label>"; }).join(" ")) +
        lin("vg", "V/G (categorias)", '<button type="button" class="btn btn-sm" data-mv-vg' + (m.ra ? "" : "") + ">" + (m.ra ? "Ver…" : "Editar…") + '</button> <span class="muted">' + (nF ? nF + " categoria(s) com sobreposição" : "sem sobreposição") + "</span>") +
        lin("anot", "Anotação (V/G)", '<button type="button" class="btn btn-sm" data-mv-anot>' + (m.ra ? "Ver…" : "Editar…") + '</button> <span class="muted">' + (Object.keys(obj(vl.anot)).length ? "com categorias desligadas" : "tudo visível") + "</span>") +
        lin("fase", "Fase", '<select data-mv-in="fase"' + dis + ">" + opcoes(fases, vl.fase || "", "<Do aparelho>") + "</select>") +
        lin("filtroFase", "Filtro de fase", '<select data-mv-in="filtroFase"' + dis + ">" + opcoes(filtrosF, vl.filtroFase || "", "<Do aparelho>") + "</select>") +
        "</tbody></table>" +
        '<div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap">' +
        (ed ? '<button type="button" class="btn btn-sm primary" data-mv-salvar>Salvar alterações</button>' : "") +
        '<button type="button" class="btn btn-sm" data-mv-aplicar>Aplicar a vistas…</button>' +
        (v && M.modelos(est, v.tipo).some(function (x) { return x.id === m.id; }) ? '<button type="button" class="btn btn-sm" data-mv-ligar>Ligar à vista aberta</button><button type="button" class="btn btn-sm" data-mv-uma>Aplicar uma vez</button>' : "") + "</div>";
      return h;
    },
    _mvSalvar: function (m, vid) {
      var M = MV(), MTm = MT(), UIx = global.UI, est = M.estado(), box = raizModal(), campos = {}, valores = {};
      if (!m || m.ra) return;
      [].forEach.call(box.querySelectorAll("[data-mv-campo]"), function (c) { campos[c.getAttribute("data-mv-campo")] = !!c.checked; });
      [].forEach.call(box.querySelectorAll("[data-mv-in]"), function (s) { var k = s.getAttribute("data-mv-in"); valores[k] = k === "escala" ? +s.value : s.value; });
      var fx = {}; [].forEach.call(box.querySelectorAll("[data-mv-faixa]"), function (i) { fx[i.getAttribute("data-mv-faixa")] = parseFloat(String(i.value).replace(",", ".")); });
      if (Object.keys(fx).length) {
        var vf = M.validarFaixa(fx, m.tipoVista);
        if (!vf.ok) { toast(vf.erro, "aviso"); return; }
        valores.faixa = vf.faixa;
      }
      var r = null;
      M.mutar("Editar modelo de vista", [{ a: "modelos", k: m.id }], function () { r = MTm.editarModelo(est, m.id, { campos: campos, valores: valores }); return r.ok; });
      if (!r || !r.ok) { toast(r && r.erro || "Não foi possível salvar.", "aviso"); return; }
      M._redesenharAbertas(true); M._repintarProps();
      UIx.fecharModal(); this.abrirModelos(vid);
      toast("Modelo “" + m.nome + "” salvo: as vistas que o usam já seguem os novos valores.", "ok");
    },
    /* o V/G (ou a Anotação) DO MODELO: o mesmo diálogo, sobre os valores do modelo */
    _mvVG: function (m, vid, qual) {
      var self = this, M = MV(), MTm = MT(), est = M.estado();
      if (!m) return;
      var ed = !m.ra;
      this._vgDialogo({
        titulo: "V/G do modelo de vista — " + m.nome, nota: "Vale para todas as vistas que usam o modelo <b>“" + esc(m.nome) + "”</b> e travam o parâmetro.",
        vg: m.valores.vg, filtros: m.valores.filtros, anot: m.valores.anot, objProj: obj(est.estilosObj),
        trav: ed ? {} : { vg: "modelo da RA (só leitura)", anot: "modelo da RA (só leitura)", filtros: "modelo da RA (só leitura)" },
        voltar: function () { self.abrirModelos(vid); },
        onAplicar: function (res) {
          if (!ed) return;
          M.mutar("V/G do modelo de vista", [{ a: "modelos", k: m.id }], function () {
            var r = MTm.editarModelo(est, m.id, { campos: { vg: true, filtros: true, anot: true }, valores: { vg: res.vg, filtros: res.filtros, anot: res.anot } });
            return r.ok;
          });
          M._redesenharAbertas(true); M._repintarProps();
          status("V/G do modelo “" + m.nome + "” salvo.");
        }
      });
    },
    _mvNovoDlg: function (vid) {
      var self = this, M = MV(), MTm = MT(), UIx = global.UI, est = M.estado();
      var h = '<label style="display:block;margin-bottom:4px">Nome</label><input type="text" data-vv="mv-nome" style="width:100%" value="Modelo de vista">' +
        '<label style="display:block;margin:8px 0 4px">Tipo de vista</label><select data-vv="mv-tipo" style="width:100%">' + opcoes(M.TIPOS, "planta") + "</select>" +
        '<div class="muted" id="vv-erro" style="margin-top:6px;font-size:11.5px;color:var(--vermelho,#c0392b)"></div>';
      UIx.modal("Novo modelo de vista", h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); self.abrirModelos(vid); } },
        { texto: "Criar", classe: "primary", onClick: function () {
          var box = raizModal(), nome = box.querySelector('[data-vv="mv-nome"]').value, tipo = box.querySelector('[data-vv="mv-tipo"]').value, nid = "mv-" + Date.now().toString(36), r = null;
          M.mutar("Novo modelo de vista", [{ a: "modelos", k: nid }], function () { r = MTm.criarModelo(est, nome, tipo, nid); return r.ok; });
          if (!r.ok) { var e = box.querySelector("#vv-erro"); if (e) e.textContent = r.erro; return; }
          self._mvSel = nid; UIx.fecharModal(); self.abrirModelos(vid);
        } }
      ]);
    },
    _mvExcluirDlg: function (mid, vid) {
      var self = this, M = MV(), MTm = MT(), UIx = global.UI, est = M.estado(), m = M.modelo(est, mid);
      var uso = MTm.usoDoModelo(est, mid);
      function feito(sub) {
        var r = null;
        M.mutar("Excluir modelo de vista", [{ a: "modelos", k: mid }].concat(uso.map(function (k) { return { a: "vistas", k: k }; })), function () { r = MTm.excluirModelo(est, mid, sub); return r.ok; });
        if (!r.ok) { toast(r.erro, "aviso"); return; }
        UIx.fecharModal(); self._mvSel = null; M._redesenharAbertas(true); M._repintarProps(); self.abrirModelos(vid);
        toast("Modelo “" + m.nome + "” excluído" + (uso.length ? "; " + uso.length + (uso.length === 1 ? " vista passou" : " vistas passaram") + (sub ? " ao substituto." : " a guardar os parâmetros dele.") : "."), "ok");
      }
      if (!uso.length) {
        UIx.modal("Excluir o modelo “" + esc(m.nome) + "”?", "<p>Nenhuma vista usa este modelo. Ctrl+Z devolve.</p>", [
          { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); self.abrirModelos(vid); } },
          { texto: "Excluir modelo", classe: "danger", onClick: function () { feito(undefined); } }]);
        return;
      }
      var serve = M.modelos(est, est.vistas[uso[0]].tipo).filter(function (x) { return x.id !== mid && uso.every(function (k) { return M.modelos(est, est.vistas[k].tipo).some(function (y) { return y.id === x.id; }); }); });
      UIx.modal("O modelo “" + esc(m.nome) + "” está em uso", "<p>" + uso.length + (uso.length === 1 ? " vista usa" : " vistas usam") + " este modelo. Escolha o <b>substituto</b>:</p>" +
        '<select data-vv="mv-sub" style="width:100%"><option value="">&lt;Nenhum&gt; — cada vista guarda os parâmetros que o modelo dava</option>' + serve.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(x.nome) + "</option>"; }).join("") + "</select>", [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); self.abrirModelos(vid); } },
        { texto: "Excluir modelo", classe: "danger", onClick: function () { var s = raizModal().querySelector('[data-vv="mv-sub"]'); feito(s ? s.value : ""); } }]);
    },
    /* "Aplicar a vistas…": marca uma ou várias vistas e liga (trava) ou aplica uma vez */
    _mvAplicarDlg: function (m, vid) {
      var self = this, M = MV(), MTm = MT(), UIx = global.UI, est = M.estado(); if (!m) return;
      var itens = M.itensVistas().filter(function (it) { return M.modelos(est, it.tipo).some(function (x) { return x.id === m.id; }); });
      var h = '<p class="muted" style="margin:0 0 6px">Vistas que aceitam o modelo <b>' + esc(m.nome) + '</b> (as dependentes seguem a mãe e ficam de fora):</p><div style="max-height:40vh;overflow:auto" data-vv="vistas">' +
        (itens.length ? itens.map(function (it) { return '<label style="display:flex;gap:8px;padding:3px 0"><input type="checkbox" data-vv-vista="' + esc(it.id) + '"' + (it.id === vid ? " checked" : "") + "> " + esc(it.nome) + "</label>"; }).join("") : '<p class="muted">Nenhuma vista deste tipo.</p>') + "</div>" +
        '<label style="display:flex;gap:8px;margin-top:8px"><input type="checkbox" data-vv="ligar" checked> Ligar (travar os parâmetros do modelo)</label>';
      UIx.modal("Aplicar “" + esc(m.nome) + "” a vistas", h, [
        { texto: "Voltar", classe: "ghost", onClick: function () { UIx.fecharModal(); self.abrirModelos(vid); } },
        { texto: "Aplicar", classe: "primary", onClick: function () {
          var box = raizModal(), ids = [], lig = box.querySelector('[data-vv="ligar"]').checked;
          [].forEach.call(box.querySelectorAll("[data-vv-vista]"), function (c) { if (c.checked) ids.push(c.getAttribute("data-vv-vista")); });
          if (!ids.length) { toast("Marque ao menos uma vista.", "aviso"); return; }
          var P = P2(); ids.forEach(function (k) { try { M.vistaObj(k, P.def(k)); } catch (e) {} });
          var r = null;
          M.mutar("Aplicar modelo de vista", ids.map(function (k) { return { a: "vistas", k: k }; }), function () { r = MTm.aplicarModelo(est, m.id, ids, lig ? "ligar" : "uma vez"); return r.ok; });
          UIx.fecharModal(); M._redesenharAbertas(true); M._repintarProps();
          if (r && r.ok) toast("Modelo “" + m.nome + "” " + (lig ? "ligado a " : "aplicado a ") + r.aplicadas.length + (r.aplicadas.length === 1 ? " vista" : " vistas") + (r.ignoradas.length ? "; " + r.ignoradas.length + " ficaram de fora (" + r.ignoradas[0].motivo + ")." : "."), "ok");
          else toast((r && r.erro) || "Nenhuma vista recebeu o modelo.", "aviso");
        } }
      ]);
    },
    /* um campo de texto num modal: ok(valor) devolve "" (fecha) ou o erro (fica aberto) */
    _pedirTexto: function (titulo, rotulo, valor, ok, depois) {
      var UIx = global.UI; if (!UIx || !UIx.modal) return;
      UIx.modal(titulo, '<label style="display:block;margin-bottom:4px">' + esc(rotulo) + '</label><input type="text" data-vv="txt" style="width:100%" value="' + esc(valor) + '"><div class="muted" id="vv-erro" style="margin-top:6px;font-size:11.5px;color:var(--vermelho,#c0392b)"></div>', [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); } },
        { texto: "OK", classe: "primary", onClick: function () { go(); } }]);
      var inp = raizModal().querySelector('[data-vv="txt"]');
      function go() { var er = ok(inp.value); if (er) { var e = raizModal().querySelector("#vv-erro"); if (e) e.textContent = er; } else { UIx.fecharModal(); if (depois) depois(); } }
      if (inp) { inp.onkeydown = function (ev) { if (ev.key === "Enter") { ev.preventDefault(); go(); } }; setTimeout(function () { try { inp.focus(); inp.select(); } catch (e) {} }, 0); }
    },

    /* ============================================================ C5 — estilos de objeto do projeto */
    abrirEstilos: function () {
      var self = this, M = MV(), MTm = MT(), UIx = global.UI; if (!M || !MTm || !UIx || !UIx.modal) return false;
      var D = M.dados(), cats = obj(D.estilos.categorias), est = M.estado(), eo = est.estilosObj || {}, pads = padroesLinha(), pre = preenchimentos();
      var mm = function (n) { var P6 = global.Desenho2D && global.Desenho2D.P6; return P6 ? String(P6.penaMm(D.penas, n, 50)).replace(".", ",") : ""; };
      var ids = Object.keys(cats).sort(function (a, b) { return txt(cats[a].nome).localeCompare(txt(cats[b].nome), "pt-BR"); });
      function linha(chave, nome, catId, sub, recuo) {
        var e = MTm.estiloObjetoEfetivo(D.estilos, eo, catId, sub), a = 'data-eo="' + esc(chave) + '"', mex = e.mexido;
        return '<tr data-eo-linha="' + esc(chave) + '"' + (sub ? ' data-eo-sub="' + esc(catId) + '"' : "") + (mex ? ' class="rv-eo-mexido"' : "") + ">" +
          '<td style="padding-left:' + (recuo ? 22 : 4) + 'px">' + (!sub && Object.keys(obj(cats[catId].subcategorias)).length ? '<a href="#" data-eo-abrir="' + esc(catId) + '" title="Subcategorias">▸</a> ' : "") + esc(nome) + (mex ? ' <span class="muted" title="Mexido neste projeto">●</span>' : "") + "</td>" +
          '<td><select ' + a + ' data-eo-k="penaProj">' + opcoesPena(eo[chave] && eo[chave].penaProj || "") + '</select> <span class="muted">(' + e.penaProj + " · " + mm(e.penaProj) + " mm)</span></td>" +
          '<td><select ' + a + ' data-eo-k="penaCorte">' + opcoesPena(eo[chave] && eo[chave].penaCorte || "") + '</select> <span class="muted">(' + e.penaCorte + " · " + mm(e.penaCorte) + " mm)</span></td>" +
          '<td><input type="color" ' + a + ' data-eo-k="cor" value="' + corHex(e.cor, "#000000") + '"' + (eo[chave] && eo[chave].cor ? "" : ' data-vazio="1"') + "></td>" +
          '<td><select ' + a + ' data-eo-k="padraoLinha">' + opcoes(pads, eo[chave] && eo[chave].padraoLinha || "", "Padrão RA") + "</select></td>" +
          '<td>' + (sub ? "" : '<select ' + a + ' data-eo-k="preenchimento">' + opcoes(pre, eo[chave] && eo[chave].preenchimento || "", "Padrão RA") + "</select>") + "</td>" +
          '<td><button type="button" class="btn btn-sm" data-eo-redef="' + esc(chave) + '" title="Voltar ao Padrão RA">Redefinir para RA</button></td></tr>';
      }
      var rows = ids.map(function (k) { return linha(k, cats[k].nome, k, null, false); }).join("");
      var penas = (D.penas.escalas || []).map(function (s) { return "<tr><td>1:" + s + "</td>" + arr(D.penas.tabela[String(s)]).map(function (x) { return "<td>" + String(x).replace(".", ",") + "</td>"; }).join("") + "</tr>"; }).join("");
      var cab = ""; for (var i = 1; i <= 16; i++) cab += "<th>" + i + "</th>";
      var h = '<p class="muted" style="margin:0 0 6px">Estilos de objeto <b>deste projeto</b>: pena de projeção e de corte, cor, padrão de linha e preenchimento por categoria e subcategoria (▸). Valem em todas as vistas que <b>não sobrepõem</b> a categoria no V/G; entre parênteses, o que vale agora. ● marca o que foi mexido. “Redefinir para RA” volta ao Padrão RA (NBR 6492 e NBR 8403).</p>' +
        /* a porta do PADRÃO GRÁFICO (js/bimgrafico.js): quem plota em preto absoluto, ou já entregou metade do jogo no padrão antigo, volta aqui */
        (M.padraoGrafico && global.BimGrafico ? '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap"><label for="rv-eo-grafico"><b>Padrão gráfico</b></label><select id="rv-eo-grafico" data-eo-grafico>' +
          '<option value="hierarquia"' + (M.padraoGrafico() === "hierarquia" ? " selected" : "") + '>Hierarquia de cinzas (o cortado em preto, o visto mais claro)</option><option value="preto"' + (M.padraoGrafico() === "preto" ? " selected" : "") + '>Tudo preto (como era antes)</option></select>' +
          '<span class="muted">Vale neste computador, na tela e nas folhas.</span></div>' : "") +
        '<div style="display:flex;gap:8px;margin-bottom:6px"><input type="search" data-eo-busca placeholder="Filtrar categoria…" style="flex:1"><button type="button" class="btn btn-sm" data-eo-redef-tudo>Redefinir tudo para RA</button></div>' +
        '<div style="max-height:44vh;overflow:auto"><table class="tbl" data-eo-tabela style="width:100%;font-size:12px"><thead><tr><th>Categoria</th><th>Pena projeção</th><th>Pena corte</th><th>Cor</th><th>Padrão de linha</th><th>Preenchimento do corte</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
        '<details style="margin-top:8px"><summary>Penas (mm de papel)</summary><div style="overflow:auto"><table class="tbl" style="font-size:11px"><thead><tr><th>Escala</th>' + cab + "</tr></thead><tbody>" + penas + "</tbody></table></div></details>";
      UIx.modal("Estilos de objeto", h, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UIx.fecharModal(); } },
        { texto: "Aplicar", classe: "primary", onClick: function () { self._eoAplicar(raizModal()); } }
      ]);
      var box = raizModal();
      function ligarLinha(tr) {
        [].forEach.call(tr.querySelectorAll('input[type="color"][data-vazio]'), function (c) { c.addEventListener("input", function () { c.removeAttribute("data-vazio"); }); });
        var rb = tr.querySelector("[data-eo-redef]");
        if (rb) rb.onclick = function () {
          [].forEach.call(tr.querySelectorAll("[data-eo-k]"), function (el) {
            if (el.type === "color") { var base = MTm.estiloObjetoEfetivo(D.estilos, {}, el.getAttribute("data-eo").split("/")[0], el.getAttribute("data-eo").split("/")[1]); el.value = corHex(base.cor, "#000000"); el.setAttribute("data-vazio", "1"); } else el.value = "";
          });
          tr.setAttribute("data-eo-zerar", "1");
        };
      }
      [].forEach.call(box.querySelectorAll("[data-eo-linha]"), ligarLinha);
      function abrirSubs(catId, a) {
        var tr = box.querySelector('[data-eo-linha="' + catId + '"]'), ja = box.querySelectorAll('[data-eo-sub="' + catId + '"]');
        if (ja.length) { [].forEach.call(ja, function (x) { x.parentNode.removeChild(x); }); a.textContent = "▸"; return; }
        var subs = Object.keys(obj(cats[catId].subcategorias)), frag = document.createElement("tbody");
        frag.innerHTML = subs.map(function (s) { return linha(catId + "/" + s, s, catId, s, true); }).join("");
        var ref = tr.nextSibling; [].slice.call(frag.children).forEach(function (r) { tr.parentNode.insertBefore(r, ref); ligarLinha(r); });
        a.textContent = "▾";
      }
      [].forEach.call(box.querySelectorAll("[data-eo-abrir]"), function (a) { a.onclick = function (ev) { ev.preventDefault(); abrirSubs(a.getAttribute("data-eo-abrir"), a); }; });
      var bu = box.querySelector("[data-eo-busca]");
      if (bu) bu.oninput = function () { var t = bu.value.toLowerCase().trim(); [].forEach.call(box.querySelectorAll("[data-eo-linha]"), function (tr) { tr.style.display = !t || (tr.textContent || "").toLowerCase().indexOf(t) >= 0 ? "" : "none"; }); };
      var rt = box.querySelector("[data-eo-redef-tudo]");
      if (rt) rt.onclick = function () { [].forEach.call(box.querySelectorAll("[data-eo-redef]"), function (b) { b.onclick && b.onclick(); }); };
      return true;
    },
    _eoAplicar: function (box) {
      var M = MV(), MTm = MT(), UIx = global.UI, est = M.estado(), D = M.dados(), por = {}, zerar = {};
      [].forEach.call(box.querySelectorAll("[data-eo-linha]"), function (tr) { if (tr.getAttribute("data-eo-zerar")) zerar[tr.getAttribute("data-eo-linha")] = 1; });
      [].forEach.call(box.querySelectorAll("[data-eo]"), function (el) {
        var ch = el.getAttribute("data-eo"), k = el.getAttribute("data-eo-k"); if (!k) return;
        var o = por[ch] || (por[ch] = {});
        if (el.type === "color") { if (!el.hasAttribute("data-vazio")) o[k] = el.value; }
        else if (el.value) o[k] = k === "penaProj" || k === "penaCorte" ? +el.value : el.value;
      });
      var chaves = {}; Object.keys(est.estilosObj || {}).forEach(function (k) { chaves[k] = 1; }); Object.keys(por).forEach(function (k) { chaves[k] = 1; });
      var lista = Object.keys(chaves).map(function (k) { return { a: "estilosObj", k: k }; });
      var sg = box.querySelector("[data-eo-grafico]"), gr = sg ? sg.value : "";
      UIx.fecharModal();
      if (gr && M.padraoGrafico) M.padraoGrafico(gr);
      M.mutar("Estilos de objeto", lista, function () {
        Object.keys(por).forEach(function (ch) {
          /* a linha desenhada é a verdade: o que está lá vira o estilo do projeto; o que está vazio sai */
          est.estilosObj = est.estilosObj || {};
          var novo = M.normEstiloObj(por[ch]);
          if (novo) est.estilosObj[ch] = novo; else delete est.estilosObj[ch];
        });
        Object.keys(zerar).forEach(function (ch) { if (!por[ch] || !M.normEstiloObj(por[ch])) delete (est.estilosObj || {})[ch]; });
      });
      M._redesenharAbertas(true); M._repintarProps();
      status("Estilos de objeto do projeto aplicados: valem nas vistas que não sobrepõem a categoria.");
    },

    /* ============================================================ C2 — a barra de baixo sensível à vista */
    montarBarra: function (d, el, ico) {
      var self = this, M = MV();
      if (!d || d.querySelector("[data-rv-vb2d]")) return;
      var rot = d.querySelector(".rv-vb-rot"); if (rot) rot.setAttribute("data-rv-vb-rot", "1");
      d.setAttribute("data-ctx", "3d");
      var c = el("span", "rv-vb-ctx2d"); c.setAttribute("data-rv-vb2d", "1");
      function bt(id, icone, rotulo, dica, fn, alterna) {
        var b = el("button", "rv-vb"); b.type = "button"; b.setAttribute("data-rv-vb", id); b.title = dica; b.setAttribute("aria-label", dica);
        b.innerHTML = (icone ? ico(icone, 14) : "") + (rotulo ? "<span>" + esc(rotulo) + "</span>" : "");
        if (alterna) b.setAttribute("aria-pressed", "false");
        b.onclick = function (ev) { ev.stopPropagation(); fn(b); };
        return b;
      }
      var lblEsc = el("span", "rv-vb-mini", "Escala"); lblEsc.style.cssText = "font-size:11px;margin-left:6px;color:var(--rv-tx-fraco)";
      var sel = el("select", "rv-vb-sel"); sel.setAttribute("data-rv-vb", "escala-vista"); sel.title = "Escala da vista (grava na vista)"; sel.setAttribute("aria-label", "Escala da vista");
      sel.style.cssText = "height:20px;font-size:11px;max-width:74px";
      sel.onchange = function () { var a = self._vista2d(); if (a) { M.mudar(a, "escala", sel.value); self.atualizar(); } };
      c.appendChild(lblEsc); c.appendChild(sel);
      c.appendChild(bt("recorte-ativo", "corte", "Recorte", "Recortar a vista (liga/desliga a região de recorte desta vista)", function (b) {
        var a = self._vista2d(); if (!a) return; var ef = M.efetivo(M.vistaObj(a, P2().def(a)), M.estado()); M.mudar(a, "p6:rec:ativo", !(ef.recorte && ef.recorte.ativo)); self.atualizar();
      }, true));
      c.appendChild(bt("recorte-visivel", "olho", "Mostrar recorte", "Mostrar a região de recorte da vista", function (b) {
        var a = self._vista2d(); if (!a) return; var ef = M.efetivo(M.vistaObj(a, P2().def(a)), M.estado()); M.mudar(a, "p6:rec:visivel", !(ef.recorte && ef.recorte.visivel)); self.atualizar();
      }, true));
      /* SUBJACENTE DE 1 CLIQUE (Fase 2, 16/12/2026): ver o pavimento de baixo em meio-tom por trás da planta. Antes só por
         Propriedades da vista › Subjacente (escolher o nível numa lista) — quem modela o 1º andar olhando as paredes do térreo
         nem sabia que existia. O botão liga o nível de BAIXO (no mais baixo, o de cima) e desliga; trocar o nível continua em
         Propriedades. Grava na VISTA, pelo mesmo caminho de Propriedades (BimModeloVista.mudar "p6:subj"). */
      c.appendChild(bt("subjacente", "pavimentos", "Subjacente", "Subjacente: mostrar o pavimento de baixo em meio-tom, por trás desta planta", function () { self.alternarSubjacente(); }, true));
      /* MAPA DE FUNDO (satélite) na planta: botão + transparência (js/infmapaplantaui.js) */
      if (global.InfMapaPlantaUI) c.appendChild(global.InfMapaPlantaUI.botaoBarra(el, ico));
      /* temporário: um menu com ocultar/isolar (elemento e categoria), revelar ocultos e redefinir */
      var mais = el("span", "rv-vb-mais"); mais.setAttribute("data-rv-vb", "temp"); var mb = el("button", "rv-vb rv-vb-mais-bt"); mb.type = "button"; mb.setAttribute("data-rv-vb", "temp-menu");
      mb.title = "Ocultar/isolar temporário: esconde elementos ou categorias só para trabalhar; Redefinir traz tudo de volta"; mb.setAttribute("aria-haspopup", "menu"); mb.setAttribute("aria-expanded", "false");
      mb.innerHTML = ico("olho", 14) + "<span>Temporário ▾</span>";
      var mn = el("div", "rv-vb-mais-menu"); mn.hidden = true; mn.setAttribute("role", "menu");
      var acoes = [
        ["ocultar-elem", "Ocultar elemento", function () { self._temp("ocultar", false); }],
        ["ocultar-cat", "Ocultar categoria", function () { self._temp("ocultar", true); }],
        ["isolar-elem", "Isolar elemento", function () { self._temp("isolar", false); }],
        ["isolar-cat", "Isolar categoria", function () { self._temp("isolar", true); }],
        ["revelar", "Revelar ocultos", function () { var s = SI(); if (s) s.revelar(); self.atualizar(); }],
        ["reexibir", "Reexibir seleção (com os ocultos revelados)", function () { var s = SI(); if (s && s.revelando()) s.reexibir(s.alvos()); else toast("Ligue “Revelar ocultos” primeiro e selecione o que quer reexibir.", "aviso"); self.atualizar(); }],
        ["redefinir", "Redefinir temporário", function () { self._redefinirTemp(); }]
      ];
      acoes.forEach(function (a) {
        var b = el("button", null, a[1]); b.type = "button"; b.setAttribute("data-rv-vb", "tmi-" + a[0]); b.setAttribute("role", "menuitem");
        b.onclick = function (ev) { ev.stopPropagation(); mn.hidden = true; mb.setAttribute("aria-expanded", "false"); self._ultimaAcao = a[0]; a[2](); };
        mn.appendChild(b);
      });
      /* o menu é "fixed": a barra de baixo rola na horizontal (overflow-x) e cortaria um menu absoluto que sobe da barra */
      mb.onclick = function (ev) {
        ev.stopPropagation(); mn.hidden = !mn.hidden; mb.setAttribute("aria-expanded", mn.hidden ? "false" : "true");
        if (!mn.hidden) { var r = mb.getBoundingClientRect(); mn.style.position = "fixed"; mn.style.left = Math.max(4, r.left) + "px"; mn.style.top = "auto"; mn.style.bottom = Math.max(4, (global.innerHeight || 800) - r.top + 4) + "px"; mn.style.zIndex = "10060"; }
      };
      document.addEventListener("pointerdown", function (ev) { if (!mn.hidden && !mais.contains(ev.target)) { mn.hidden = true; mb.setAttribute("aria-expanded", "false"); } }, true);
      mais.appendChild(mb); mais.appendChild(mn); c.appendChild(mais);
      var red = bt("temp-redefinir", "ciclo", "Redefinir temporário", "Redefinir temporário: tudo o que foi ocultado ou isolado volta a aparecer", function () { self._redefinirTemp(); });
      red.hidden = true; c.appendChild(red);
      var rev = bt("revelar-ocultos", "olho", "Revelar ocultos", "Revelar ocultos: o que está oculto aparece em magenta para ser reexibido", function () { var s = SI(); if (s) s.revelar(); self.atualizar(); }, true);
      rev.hidden = true; c.appendChild(rev);
      var av = el("span", "rv-vb-temp-aviso", "Modo temporário ativo"); av.setAttribute("data-rv-vb", "temp-aviso"); av.hidden = true; c.appendChild(av);
      d.insertBefore(c, rot ? rot.nextSibling : d.firstChild);
      if (!this._tempTick) this._tempTick = setInterval(function () { if (self._ctx === "2d") self._pintarTemp(); }, 700);
      setTimeout(function () { self.atualizar(); }, 0);
    },
    _vista2d: function () {
      var g = GG(), P = P2(), st = g && g._bimVxEst ? g._bimVxEst() : null;
      return st && P && P.ehVista2d && P.ehVista2d(st.ativa) ? st.ativa : null;
    },
    /* o contexto da vista na frente: "3d" | "2d" | "folha" */
    contexto: function () {
      var g = GG(), st = g && g._bimVxEst ? g._bimVxEst() : null; if (!st) return "3d";
      var v = g._bimVxAchar ? g._bimVxAchar(st.ativa) : null;
      if (v && (v.tipo === "folha" || v.tipo === "delim")) return "folha";   /* a aba de delimitar também não tem escala, estilo nem recorte */
      if (this._vista2d()) return "2d";
      return "3d";
    },
    aoAtivarVista: function () { this.atualizar(); },
    /* repinta a barra: rótulo, o que aparece e o estado dos controles */
    /* ESTILO DA VISTA (20/12/2026): o seletor da barra de status (js/bimshell.js _status). Aparece com planta/corte 2D na frente; enche a lista do
       tipo da vista e marca o estilo que ela é agora. Trocar = BimModeloVista.mudarEstilo (uma op, Ctrl+Z). */
    /* ⚠ "SEM ESTILO ESCOLHIDO" (revisão 20/12/2026, volta 2): a planta sem estilo gravado volta ao desenho anterior, mas estiloDe() a lê como "arq" — o seletor mostrava
       "Arquitetônica" já selecionado e, como a troca só dispara com MUDANÇA de opção, a pessoa precisava escolher outro estilo antes de poder aplicar a Arquitetônica. Enquanto a vista
       não tem estilo gravado (nem modelo de vista dela), o seletor mostra a opção vazia "Sem estilo escolhido" e nenhum estilo vem marcado. ef = a vista efetiva (a dependente herda da mãe). */
    _opcoesEstilo: function (ef, L, atual) {
      var semEstilo = !ef.estilo && !ef.modeloId;
      return (atual && !semEstilo ? "" : '<option value="" selected>' + (semEstilo ? "Sem estilo escolhido" : "(outro modelo de vista)") + "</option>") +
        L.map(function (o) { return '<option value="' + esc(o.id) + '"' + (o.id === atual && !semEstilo ? " selected" : "") + ">" + esc(o.rotulo) + "</option>"; }).join("");
    },
    _pintarEstilo: function () {
      var cx = typeof document !== "undefined" ? document.querySelector("[data-rv-estilo-caixa]") : null, sel = cx ? cx.querySelector("[data-rv-estilo]") : null; if (!cx || !sel) return;
      var M = MV(), E = global.BimEstiloVista, a = this._vista2d(), P = P2(), dd = a && P ? P.def(a) : null, v = dd && M ? M.vistaObj(a, dd) : null, L = E && v ? E.opcoes(v) : [];
      if (!L.length || dd.p6 === "chamada") { cx.hidden = true; return; }
      var ef = M.efetivo(v, M.estado()), atual = E.estiloDe(ef), T = ef.travados || {};
      sel.innerHTML = this._opcoesEstilo(ef, L, atual);
      sel.disabled = !!v.depId; sel.title = v.depId ? "Vista dependente: segue o estilo da vista-mãe" : "Estilo da vista: troca o modelo de vista, a disciplina, o V/G e o desenho desta vista na hora (Ctrl+Z desfaz)";
      cx.hidden = false;
    },
    mudarEstilo: function (valor) {
      var M = MV(), a = this._vista2d(); if (!M || !a || !valor) { this._pintarEstilo(); return false; }
      var ok = M.mudarEstilo(a, valor); this._pintarEstilo(); return ok;
    },
    atualizar: function () {
      try { this._pintarEstilo(); } catch (eEs) {}
      try { if (global.BimVisualUI) global.BimVisualUI.pintar(); } catch (eVz) {}   /* o modelo de vista pronto, ao lado */
      try { if (global.BimVistaCab) global.BimVistaCab.atualizar(); } catch (eCb) {}   /* o quadro de cada vista (escala, recorte, projeção) */
      try { if (global.BimRecorteArr) global.BimRecorteArr.sincronizar(); } catch (eRc) {}   /* os botões de recorte e ocultos da fita */
      var d = typeof document !== "undefined" ? document.querySelector(".rv-vistabar") : null; if (!d) return false;
      var M = MV(), self = this, ctx = this.contexto(); this._ctx = ctx;
      d.setAttribute("data-ctx", ctx);
      var rot = d.querySelector("[data-rv-vb-rot]") || d.querySelector(".rv-vb-rot");
      if (rot) rot.textContent = this.rotulo(ctx);
      if (ctx === "2d") {
        var a = this._vista2d(), P = P2(), dd = a && P ? P.def(a) : null, v = dd ? M.vistaObj(a, dd) : null;
        if (v) {
          var ef = M.efetivo(v, M.estado()), T = ef.travados || {}, sel = d.querySelector('[data-rv-vb="escala-vista"]');
          if (sel) {
            var esc2 = M.ESCALAS.filter(function (s) { return s >= 20; }); if (esc2.indexOf(+ef.escala) < 0) esc2.push(+ef.escala); esc2.sort(function (x, y) { return x - y; });
            sel.innerHTML = esc2.map(function (s) { return '<option value="' + s + '"' + (s === +ef.escala ? " selected" : "") + ">1:" + s + "</option>"; }).join("");
            sel.disabled = !!T.escala; sel.title = T.escala ? "Escala controlada: " + T.escala : "Escala da vista (grava na vista)";
          }
          var rc = ef.recorte || {}, ba = d.querySelector('[data-rv-vb="recorte-ativo"]'), bv = d.querySelector('[data-rv-vb="recorte-visivel"]');
          var semRec = dd.p6 === "chamada";
          if (ba) { ba.setAttribute("aria-pressed", rc.ativo ? "true" : "false"); ba.disabled = semRec || !!T.recorte; }
          if (bv) { bv.setAttribute("aria-pressed", rc.visivel ? "true" : "false"); bv.disabled = semRec || !!T.recorte || !rc.ativo; }
          var bs = d.querySelector('[data-rv-vb="subjacente"]');
          if (bs) {
            var sj = this._subjacenteAlvo(a, dd, v), ligS = !!(ef.subj && ef.subj.nivelId != null);
            bs.hidden = !sj.planta;
            bs.setAttribute("aria-pressed", ligS ? "true" : "false");
            bs.disabled = !!T.subj || (!ligS && !sj.id);
            bs.title = T.subj ? "Subjacente controlado pelo modelo de vista “" + T.subj + "”" :
              ligS ? "Subjacente ligado: " + this._nomeNivel(ef.subj.nivelId) + " em meio-tom por trás desta planta. Clique para desligar (Propriedades › Subjacente troca o nível)." :
              sj.id ? "Subjacente: mostrar " + this._nomeNivel(sj.id) + " em meio-tom, por trás desta planta" : "Subjacente: a obra só tem este nível";
            bs.setAttribute("aria-label", bs.title);
          }
        }
        if (global.InfMapaPlantaUI) { try { global.InfMapaPlantaUI.pintarBarras(); } catch (eMp) {} }
        this._pintarTemp();
      } else this._marcarTemp(false);
      return true;
    },
    /* o subjacente que o botão liga: { planta: a vista é planta (piso, forro, estrutural) e não chamada, id: o nível } */
    _subjacenteAlvo: function (a, dd, v) {
      var planta = !!(v && { planta: 1, forro: 1, estrutural: 1 }[v.tipo] && dd && dd.p6 !== "chamada"), id = null;
      if (planta) {
        var Fv = global.BimFavoritos, L = [];
        try { L = (P2().niveis() || []).map(function (n) { return { id: n.id, elevacao: n.elevacao != null ? +n.elevacao : +n.y }; }); } catch (e) { L = []; }
        var nv = v.nivelId != null ? v.nivelId : (dd.nivel ? dd.nivel.id : null);
        id = Fv && nv != null ? Fv.nivelSubjacente(L, nv) : null;
      }
      return { planta: planta, id: id };
    },
    _nomeNivel: function (id) { var n = null; try { (P2().niveis() || []).some(function (x) { if (String(x.id) === String(id)) { n = x; return true; } return false; }); } catch (e) {} return n ? n.nome : "o nível " + id; },
    /* o botão: liga o de baixo / desliga. Devolve o nível ligado (texto), "" (desligou) ou null (não deu) */
    alternarSubjacente: function () {
      var M = MV(), P = P2(), a = this._vista2d(), dd = a && P ? P.def(a) : null, v = dd && M ? M.vistaObj(a, dd) : null; if (!v) return null;
      var ef = M.efetivo(v, M.estado()), sj = this._subjacenteAlvo(a, dd, v);
      if (!sj.planta) return null;
      if (ef.subj && ef.subj.nivelId != null) {
        if (!M.mudar(a, "p6:subj", "")) { this.atualizar(); return null; }
        try { global.BimShell.status("Subjacente desligado."); } catch (e) {}
        this.atualizar(); this._repintarPropsVista(a); return "";
      }
      if (!sj.id) { toast("A obra só tem este nível: não há pavimento para mostrar por baixo.", "aviso"); return null; }
      if (!M.mudar(a, "p6:subj", sj.id)) { this.atualizar(); return null; }
      try { global.BimShell.status("Subjacente: " + this._nomeNivel(sj.id) + " em meio-tom por trás da planta. Para trocar o nível: Propriedades da vista › Subjacente."); } catch (e2) {}
      this.atualizar(); this._repintarPropsVista(a); return String(sj.id);
    },
    _repintarPropsVista: function (a) { try { var M = MV(); if (M && M._repintarProps) M._repintarProps(a); } catch (e) {} },
    rotulo: function (ctx) {
      var M = MV(), g = GG();
      if (ctx === "folha") { var vd = null; try { vd = g._bimVxAchar(g._bimVxEst().ativa); } catch (eD) { vd = null; } return vd && vd.tipo === "delim" ? "Delimitar revestimento" : "Folha"; }
      if (ctx === "2d") {
        var a = this._vista2d(), P = P2(), dd = a && P ? P.def(a) : null, v = dd && M ? M.vistaObj(a, dd) : null;
        if (v) { if (v.depId) return (M.TIPOS[v.tipo] || "Vista") + " · dependente"; return M.TIPOS[v.tipo] || "Vista 2D"; }
        return dd && dd.tipo === "corte" ? "Corte" : "Planta de piso";
      }
      var ort = false; try { var st = g._bimVxEst(), b = global.BIM; ort = st.ativa === "3d" ? !!(b && b.ortogonalAtivo && b.ortogonalAtivo()) : !!(b && b.vistaOrtoAtivo && b.vistaOrtoAtivo(st.ativa)); } catch (e) { ort = false; }
      return ort ? "Vista 3D · Ortogonal" : "Vista 3D · Perspectiva";
    },
    /* ocultar/isolar temporário de um elemento (a seleção) ou da categoria dele */
    _temp: function (acao, porCat) {
      var s = SI(); if (!s) { toast("O seletor de instâncias não está carregado.", "aviso"); return false; }
      var alvos = s.alvos(); if (!alvos.length) { toast("Selecione um elemento na vista primeiro.", "aviso"); return false; }
      if (!porCat) { if (acao === "ocultar") s.ocultar(alvos); else s.isolar(alvos); }
      else {
        var itens = s.itens(null), por = s._porUid ? s._porUid(itens) : {}, cat = null;
        alvos.forEach(function (u) { if (!cat && por[u]) cat = por[u].cat; });
        if (!cat) { toast("Não achei a categoria do elemento selecionado.", "aviso"); return false; }
        if (acao === "ocultar") s.ocultarCategoria(cat);
        else s.isolar(itens.filter(function (it) { return it.cat === cat; }).map(function (it) { return it.uid; }));
      }
      this.atualizar(); return true;
    },
    _redefinirTemp: function () { var s = SI(); if (s) s.mostrarTodos(); this.atualizar(); },
    _pintarTemp: function () {
      var d = document.querySelector(".rv-vistabar"); if (!d) return;
      var s = SI(), e = s && s.estado ? s.estado() : { ocultos: 0, isolado: false }, tem = (e.ocultos || 0) > 0;
      var red = d.querySelector('[data-rv-vb="temp-redefinir"]'), rev = d.querySelector('[data-rv-vb="revelar-ocultos"]'), av = d.querySelector('[data-rv-vb="temp-aviso"]');
      var rvl = !!(s && s.revelando && s.revelando());
      if (red) red.hidden = !tem;
      if (rev) { rev.hidden = !tem; rev.setAttribute("aria-pressed", rvl ? "true" : "false"); }
      if (av) { av.hidden = !tem; av.textContent = (e.isolado ? "Isolar" : "Ocultar") + " temporário ativo — " + e.ocultos + (e.ocultos === 1 ? " peça" : " peças") + (rvl ? " · revelando" : ""); }
      this._marcarTemp(tem);
    },
    /* a borda do modo temporário na vista 2D na frente (e na barra) */
    _marcarTemp: function (on) {
      var g = GG(), d = document.querySelector(".rv-vistabar"); if (d) { if (on) d.setAttribute("data-temp", "1"); else d.removeAttribute("data-temp"); }
      try {
        [].forEach.call(document.querySelectorAll(".bim-tela[data-rv-temp]"), function (t) { t.removeAttribute("data-rv-temp"); });
        if (on && g && g._bimVxTela) { var t = g._bimVxTela(this._vista2d()); if (t) t.setAttribute("data-rv-temp", "1"); }
      } catch (e) {}
    },

    /* ============================================================ registro (liga F2 e a barra) */
    registrar: function () { this._ligarF2(); this._ligar3d(); return true; }
  };

  global.BimVistasUI = BimVistasUI;
  if (typeof document !== "undefined") { try { BimVistasUI._ligarF2(); BimVistasUI._ligar3d(); } catch (e) {} }
  if (typeof module !== "undefined" && module.exports) module.exports = BimVistasUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
