/* =====================================================================
 * alvestruturalui.js — TELA da ALVENARIA ESTRUTURAL (24/12/2026). Fiação fina: nada é calculado aqui.
 *   Comando `alv-estrutural` (Alvenaria › Paginação › Calcular alvenaria) → janela com os dados do prédio à esquerda e o resultado à direita.
 *   · as paredes são as marcadas "Alvenaria estrutural" (js/bimgraute.js, op graute.ativo); o botão "Escolher paredes" abre a janela que já faz isso.
 *   · CALCULAR: AlvEstrutural.doModelo → AlvEstrutural.calcular (js/alvestrutural.js). Nada muda no desenho: gerar documento nunca altera o modelo.
 *   · MEMORIAL: js/alvestruturalmem.js (HTML para imprimir). CADERNO: js/alvcaderno.js (fiadas, elevações, detalhes, quadros e cargas; folhas A1) e DXF por js/pranchasdxf.js.
 *   · os dados digitados ficam neste computador, por obra (chave raerp:alvestrutural:<obra>); o que vale para a obra são o memorial e as folhas gerados.
 * ⚠ Cálculo com erro NÃO trava o caderno (a pessoa precisa ver a parede que não passa), mas a tela pergunta antes e o memorial sai com o erro escrito.
 * Teste: node tools/test-alvestruturalui.js · e2e: tools/e2e-alvestrutural.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lerNum(s) { var t = txt(s).trim().replace(/\s/g, ""); if (!t) return null; if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", "."); var n = Number(t); return isFinite(n) ? n : NaN; }
  function fmt(v, c) { var n = Number(v); return isFinite(n) ? n.toFixed(c == null ? 2 : c).replace(".", ",") : "-"; }
  function sv(v) { return v == null ? "" : String(v).replace(".", ","); }
  function toast(t, k, ms) { try { if (global.UI && UI.toast) UI.toast(t, k || "info", ms); } catch (e) {} }
  function estado() { var b = global.BIM, s = b && b.editarEstado ? b.editarEstado() : null; return s ? s.estado : { caixas: [] }; }
  function vaosDe(st) { var b = global.BIM; try { return global.BimEdit && b && b.familiaAvaliar ? BimEdit.vaosDasParedes(st, function (f, t, i) { return b.familiaAvaliar(f, t, i); }) : {}; } catch (e) { return {}; } }
  function lic(acao) { var L = global.LicencaFuncao; return L && L.guarda ? L.guarda("estrutura", acao) : true; }
  function obraApp() { try { var g = global.Gestao; if (g && g._bimSel && global.Store && global.Auth) return Store.obter(Auth.empresaId(), "obras", g._bimSel) || {}; } catch (e) {} return {}; }
  function empresaApp() { var d = {}, logo = null; try { if (global.Empresa && Empresa.dados) d = Empresa.dados() || {}; if (global.Empresa && Empresa.logo) logo = Empresa.logo(); } catch (e) {} return { d: d, logo: logo }; }

  /* ---------------------------------------------------------------- os campos (padrão, faixa aceita e rótulo num lugar só) */
  var PADRAO = { material: "concreto", familia: "bc-M15-39", uso: "residencial", argamassa: "total", laje: "macica", lajeContinua: "sim", espLaje: 0.10, revPiso: null, q: null, qCob: null, telhado: null, revParede: null, vedacao: null, platibanda: 0, ventoAtivo: true, v0: null, categoria: "II", vizinhanca: "nao", s1: 1, s3: 1, fbk: "" };
  var NUM = { espLaje: [0.05, 0.40, "Espessura da laje suposta (m)"], revPiso: [0, 10, "Revestimento de piso (kN/m²)"], q: [0.5, 20, "Carga de uso (kN/m²)"], qCob: [0, 20, "Carga na cobertura (kN/m²)"], telhado: [0, 5, "Telhado (kN/m²)"], revParede: [0, 3, "Revestimento da parede (kN/m²)"], vedacao: [0, 25, "Peso das paredes de vedação (kN/m³)"], platibanda: [0, 3, "Platibanda (m)"], v0: [30, 50, "Velocidade básica V0 (m/s)"], s1: [0.8, 2, "Fator S1"], s3: [0.6, 1.3, "Fator S3"] };
  var LISTA = { material: ["concreto", "ceramico"], uso: ["residencial", "escritorio", "loja", "deposito"], argamassa: ["total", "parcial"], laje: ["macica", "unidirecional"], lajeContinua: ["sim", "nao"], vizinhanca: ["nao", "sim"], categoria: ["I", "II", "III", "IV", "V"] };

  /* lê os valores digitados (texto) → { ok, f, erros } — puro, testável */
  function ler(bruto) {
    var f = {}, er = [], k; for (k in PADRAO) f[k] = PADRAO[k]; bruto = bruto || {};
    Object.keys(LISTA).forEach(function (c) { if (LISTA[c].indexOf(bruto[c]) >= 0) f[c] = bruto[c]; });
    if (bruto.familia) f.familia = String(bruto.familia);
    if (bruto.ventoAtivo != null) f.ventoAtivo = !!bruto.ventoAtivo;
    Object.keys(NUM).forEach(function (c) {
      if (bruto[c] === undefined) return; var n = typeof bruto[c] === "number" ? bruto[c] : lerNum(bruto[c]), q = NUM[c]; if (n == null) { f[c] = PADRAO[c]; return; }
      if (!isFinite(n) || n < q[0] || n > q[1]) er.push(q[2] + ": use de " + fmt(q[0], q[0] % 1 ? 2 : 0) + " a " + fmt(q[1], q[1] % 1 ? 2 : 0) + "."); else f[c] = n;
    });
    f.fbk = txt(bruto.fbk).trim(); if (f.fbk) { var l = f.fbk.split(/[;\/ ]+/).filter(Boolean).map(lerNum); if (l.some(function (n) { return n == null || !isFinite(n) || n < 3 || n > 30; })) er.push("Bloco por pavimento: escreva o fbk de baixo para cima, separado por ponto e vírgula (exemplo: 8; 6; 4)."); else f.fbkLista = l; }
    if (f.ventoAtivo && f.v0 == null) er.push("Informe a velocidade básica do vento V0 da região (mapa da NBR 6123) ou desligue o vento.");
    return { ok: !er.length, f: f, erros: er };
  }
  /* a família de cada parede: a do tipo da parede, se for estrutural do mesmo material; senão a escolhida na tela */
  function familiaPara(c, f, U, fDe) {
    var id = null; try { id = c.alvFamilia || (fDe ? fDe(c) : null); } catch (e) {} var k = id && U ? U.familia(id) : null;
    return k && estrutural(k, f.material) ? id : f.familia;
  }
  function estrutural(k, mat) { return !!(k && k.funcao === "estrutural" && k.grupo === (mat === "ceramico" ? "ceramico_estrutural" : "concreto")); }
  function familiasDe(U, mat) { return U && U.listarFamilias ? U.listarFamilias().filter(function (k) { return estrutural(k, mat); }) : []; }

  function rodar(st, vaos, f, op) {
    op = op || {}; var A = global.AlvEstrutural, U = global.AlvUnidades, fDe = global.AlvAssentamento3D && AlvAssentamento3D.familiaDe;
    var m = A.doModelo(st, vaos, { material: f.material, uso: f.uso, fbk: f.fbkLista || null, platibanda: f.platibanda, lajeTipo: f.laje, espLaje: f.espLaje, obra: op.obra || "", niveis: op.niveis || [],
      cargas: { revPiso: f.revPiso, q: f.q, qCob: f.qCob, telhado: f.telhado, revParede: f.revParede, vedacao: f.vedacao }, vento: f.ventoAtivo ? { ativo: true, v0: f.v0, categoria: f.categoria, s1: f.s1, s3: f.s3, vizinhanca: f.vizinhanca === "sim" } : { ativo: false }, opcoes: { argamassa: f.argamassa, lajeContinua: f.lajeContinua !== "nao" },
      familiaDe: function (c) { return familiaPara(c, f, U, fDe); }, larguraDe: function (id) { var k = U.familia(id), un = k && U.unidade(k.pecas.inteiro); return un ? un.l : 0; } });
    if (!m.entrada) return { ok: false, m: m, r: null, erros: m.avisos.slice() };
    var r = A.calcular(m.entrada); return { ok: !!r.ok, m: m, r: r, erros: arr(r.erros) };
  }

  /* ================================================================ A TELA */
  function css() {
    if (!global.document || document.getElementById("alvest-css")) return; var s = document.createElement("style"); s.id = "alvest-css";
    s.textContent = ".alvest{font-size:13.5px;display:grid;grid-template-columns:minmax(270px,340px) minmax(0,1fr);gap:18px;align-items:start}@media(max-width:860px){.alvest{grid-template-columns:1fr}}.alvest fieldset{border:1px solid var(--borda,#ccd);border-radius:8px;padding:8px 12px 10px;margin:0 0 10px}.alvest legend{font-weight:600;padding:0 4px}.alvest .cp{display:grid;grid-template-columns:minmax(0,1fr) 118px;gap:8px;align-items:center;margin:5px 0;font-size:13px}.alvest .cp .inp{width:100%;min-width:0}.alvest .cp.lg{grid-template-columns:1fr}.alvest .rs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.alvest .st{padding:9px 12px;border-radius:8px;border-left:4px solid var(--verde,#1f7a3a);background:var(--fundo-2,rgba(0,0,0,.04));margin:0 0 12px;line-height:1.45}.alvest .st.ruim{border-left-color:var(--vermelho,#c0392b)}.alvest .st.av{border-left-color:var(--amarelo,#d99a1e)}.alvest ul{margin:4px 0 0;padding-left:18px}.alvest li{margin:2px 0}.alvest .rol{overflow:auto;max-height:46vh;margin:0 0 12px}.alvest table{width:100%;font-size:12.5px}.alvest td.n,.alvest th.n{text-align:right;font-variant-numeric:tabular-nums}.alvest tr.x td{color:var(--vermelho,#c0392b);font-weight:600}.alvest h4{margin:12px 0 6px}";
    document.head.appendChild(s);
  }
  var UIA = {
    PADRAO: PADRAO, ler: ler, rodar: rodar, familiasDe: familiasDe, familiaPara: familiaPara,
    _b: null, _x: null, _G: null,
    registrar: function (reg, G) { var self = this; this._G = G || null; reg["alv-estrutural"] = function () { self.abrir(); return true; }; },
    _chave: function () { var g = global.Gestao; return "raerp:alvestrutural:" + ((g && g._bimSel) || "avulso"); },
    _carregar: function () { try { var j = JSON.parse(global.localStorage.getItem(this._chave()) || "null"); return j && typeof j === "object" ? j : {}; } catch (e) { return {}; } },
    _gravar: function () { try { global.localStorage.setItem(this._chave(), JSON.stringify(this._b)); } catch (e) {} },
    _niveis: function () { try { if (global.BimArqUI && BimArqUI.niveis) return arr(BimArqUI.niveis()).map(function (n) { return { nome: n.nome, cota: n.elevacao }; }); } catch (e) {} return []; },
    abrir: function () {
      if (!global.UI || !global.AlvEstrutural || !global.AlvUnidades) { toast("O cálculo da alvenaria não carregou. Recarregue a página.", "erro"); return false; }
      css(); var self = this, JF = global.JanelasFlut, mini = document.querySelector('.modal-bg-min [data-alvest="raiz"]');
      /* já está minimizada: volta ela, com os dados e o resultado, em vez de abrir outra por cima */
      if (mini && JF && JF.restaurar) { UI.fecharModal(); if (JF.restaurar(mini.closest(".modal-bg-min"))) { this._conferir(); this.resultado(); return true; } }
      this._b = this._carregar(); this._x = null;
      UI.modal("Alvenaria estrutural", '<div class="alvest" data-alvest="raiz" data-modal-largo="1"><div data-alvest="form"></div><div data-alvest="res"></div></div>', [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
      var z = document.querySelector('[data-alvest="raiz"]'); if (!z) return false;
      z.addEventListener("click", function (ev) { var a = ev.target && ev.target.closest ? ev.target.closest("[data-alvest-ac]") : null; if (a) self.acao(a.getAttribute("data-alvest-ac")); });
      z.addEventListener("change", function (ev) { if (ev.target && ev.target.getAttribute && ev.target.getAttribute("data-alvest-c")) { var c = ev.target.getAttribute("data-alvest-c"); self.colher(); if (c === "material") { self._b.familia = (familiasDe(AlvUnidades, self._b.material)[0] || {}).id; } if (c === "material" || c === "ventoAtivo") self.form(); self._velho(); } });
      z.addEventListener("pointerenter", function () { self._conferir(); });   /* minimizou, mexeu no desenho e voltou */
      this.form(); this.resultado(); return true;
    },
    /* o que o cálculo lê do desenho: mudou (laje nova, parede movida) → o resultado na tela é do desenho antigo */
    _assina: function () { var s = estado(); return JSON.stringify([arr(s.caixas).filter(function (c) { return c && (c.tipo === "parede" || c.tipo === "laje"); }), s.familias || null, s.niveis || null]); },
    _conferir: function () { var x = this._x; if (x && x.r && !x.velho && x.assin != null && x.assin !== this._assina()) { x.velho = true; this.resultado(); return true; } return false; },
    _velho: function () { if (this._x) { this._x.velho = true; this.resultado(); } },
    colher: function () { var b = this._b || {}; document.querySelectorAll("[data-alvest-c]").forEach(function (e) { b[e.getAttribute("data-alvest-c")] = e.type === "checkbox" ? !!e.checked : e.value; }); this._b = b; this._gravar(); return b; },
    form: function () {
      var z = document.querySelector('[data-alvest="form"]'), b = this._b, U = AlvUnidades, CG = AlvEstrutural.CARGAS || {}; if (!z) return;
      function v(k) { return b[k] === undefined ? PADRAO[k] : b[k]; }
      function sel(k, rot, ops, lg) { return '<label class="cp' + (lg ? " lg" : "") + '"><span>' + esc(rot) + '</span><select class="inp" data-alvest-c="' + k + '">' + ops.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(v(k)) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></label>"; }
      function cp(k, rot, ph) { return '<label class="cp"><span>' + esc(rot) + '</span><input class="inp" inputmode="decimal" data-alvest-c="' + k + '" value="' + esc(sv(v(k))) + '" placeholder="' + esc(ph || "") + '"></label>'; }
      var fam = familiasDe(U, v("material")), uso = v("uso");
      z.innerHTML = '<fieldset><legend>Material</legend>' + sel("material", "Bloco", [["concreto", "Concreto"], ["ceramico", "Cerâmico"]]) + sel("familia", "Família, para a parede sem bloco estrutural", fam.map(function (k) { return [k.id, k.rotulo]; }), true) + sel("argamassa", "Argamassa", [["total", "Na face toda"], ["parcial", "Só nas laterais"]]) +
        '<label class="cp lg"><span>fbk por pavimento, de baixo para cima (vazio: o programa escolhe)</span><input class="inp" data-alvest-c="fbk" value="' + esc(v("fbk")) + '" placeholder="8; 6; 4"></label></fieldset>' +
        "<fieldset><legend>Cargas</legend>" + sel("uso", "Uso", [["residencial", "Residencial"], ["escritorio", "Escritório"], ["loja", "Loja"], ["deposito", "Depósito"]]) + cp("q", "Carga de uso (kN/m²)", fmt(CG[uso] || 1.5, 1)) + cp("revPiso", "Revestimento de piso (kN/m²)", fmt(CG.revPiso, 1)) + cp("qCob", "Uso na cobertura (kN/m²)", fmt(CG.cobertura, 1)) + cp("telhado", "Telhado (kN/m²)", fmt(CG.telhado, 1)) + '<p class="muted" style="margin:-2px 0 6px">Telha cerâmica 0,7; colonial 0,85; fibrocimento até 5 mm 0,4; sem telhado 0.</p>' + cp("revParede", "Revestimento da parede (kN/m²)", fmt(CG.revParede, 2)) + cp("vedacao", "Paredes de vedação (kN/m³)", fmt(CG.vedacao, 0)) + cp("platibanda", "Platibanda (m)", "0") +
        sel("laje", "Laje", [["macica", "Maciça"], ["unidirecional", "Vigota (menor vão)"]]) + sel("lajeContinua", "Nas paredes internas", [["sim", "Laje contínua"], ["nao", "Só apoiada"]]) + cp("espLaje", "Espessura, se não houver laje no modelo (m)", "0,10") + "</fieldset>" +
        '<fieldset><legend>Vento (NBR 6123)</legend><label style="display:flex;gap:6px;align-items:center;margin:4px 0"><input type="checkbox" data-alvest-c="ventoAtivo"' + (v("ventoAtivo") ? " checked" : "") + "> Calcular o vento</label>" + (v("ventoAtivo") ? cp("v0", "Velocidade básica V0 (m/s)", "ver mapa") + sel("categoria", "Categoria do terreno", LISTA.categoria.map(function (c) { return [c, c]; })) + sel("vizinhanca", "Prédio alto vizinho", [["nao", "Não"], ["sim", "Sim"]]) + cp("s1", "Fator S1 (relevo)", "1") + cp("s3", "Fator S3 (uso)", "1") : "") + "</fieldset>" +
        '<button type="button" class="btn primary" style="width:100%" data-alvest-ac="calcular">Calcular</button>';
    },
    resultado: function () {
      var z = document.querySelector('[data-alvest="res"]'), x = this._x; if (!z) return;
      var L = arr(estado().caixas).filter(function (c) { return c.tipo === "parede"; }), n = L.filter(function (c) { return c.graute && c.graute.ativo; }).length;
      var h = '<div class="st' + (n ? "" : " av") + '"><b>' + (n ? n + " de " + L.length + " parede(s) marcada(s) como estrutural." : (L.length ? "Nenhuma parede marcada como estrutural." : "Não há parede desenhada aqui.")) + "</b> " + (L.length ? "Só elas recebem laje e entram no cálculo." : "Desenhe as paredes em Arquitetura e volte.") + (L.length ? '<div style="margin-top:8px"><button type="button" class="btn sm" data-alvest-ac="paredes">Escolher paredes</button> <button type="button" class="btn sm primary" data-alvest-ac="calcular">Calcular</button></div>' : "") + "</div>";
      if (!x) { z.innerHTML = h + '<p class="muted">Confira os dados ao lado e clique em Calcular. O desenho não muda: o cálculo só lê as paredes, os vãos e as lajes.</p>'; return; }
      if (x.falta) { z.innerHTML = h + '<div class="st ruim" data-alvest="erros"><b>Falta corrigir antes de calcular</b><ul>' + x.falta.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>"; return; }
      var r = x.r;
      if (x.velho) h += '<div class="st av"><b>Os dados mudaram.</b> Clique em Calcular para atualizar o resultado.</div>';
      if (!r) { z.innerHTML = h + '<div class="st ruim"><ul>' + x.erros.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>"; return; }
      var at = x.velho ? " disabled" : "";
      h += '<div class="st' + (r.ok ? "" : " ruim") + '" data-alvest="situacao"><b>' + (r.ok ? "Todas as paredes e vergas passam." : r.erros.length + (r.erros.length > 1 ? " pontos não passam." : " ponto não passa.")) + "</b>" + (r.ok ? "" : '<ul data-alvest="erros">' + r.erros.slice(0, 12).map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + (r.erros.length > 12 ? "<li>e mais " + (r.erros.length - 12) + ", no memorial</li>" : "") + "</ul>") + "</div>" +
        '<div class="rs"><button type="button" class="btn sm primary" data-alvest-ac="memorial"' + at + '>Memorial de cálculo</button><button type="button" class="btn sm primary" data-alvest-ac="caderno"' + at + '>Caderno de montagem</button><button type="button" class="btn sm" data-alvest-ac="dxf"' + at + ">Caderno em DXF</button></div>";
      h += "<h4>Bloco de cada pavimento</h4>" + '<div class="rol"><table class="tbl" data-alvest="pavs"><thead><tr><th>Pavimento</th><th class="n">Bloco fbk</th><th class="n">Prisma fpk</th><th class="n">fpk pedido</th><th class="n">Argamassa</th><th class="n">Graute</th><th class="n">Uso</th></tr></thead><tbody>' + r.pavimentos.slice().reverse().map(function (p) { return "<tr" + (p.usoMax > 1.0001 ? ' class="x"' : "") + "><td>" + esc(p.nome) + '</td><td class="n">' + fmt(p.bloco.fbk, 0) + '</td><td class="n">' + fmt(p.bloco.fpk, 1) + '</td><td class="n">' + fmt(p.fpkReq, 2) + '</td><td class="n">' + fmt(p.bloco.fa, 0) + '</td><td class="n">' + fmt(p.bloco.fgk, 0) + '</td><td class="n">' + fmt(p.usoMax * 100, 0) + "%</td></tr>"; }).join("") + '</tbody></table></div><p class="muted" style="margin:-6px 0 10px">Resistências em MPa.</p>';
      h += "<h4>Paredes</h4>" + '<div class="rol"><table class="tbl" data-alvest="paredes"><thead><tr><th>Parede</th><th>Pavimento</th><th class="n">Trecho (m)</th><th class="n">Carga (kN/m)</th><th class="n">Uso</th><th>Graute</th><th>Ferro na ponta</th><th>Resultado</th></tr></thead><tbody>' + r.trechos.slice().sort(function (a, b) { return b.pav === a.pav ? 0 : a.pav - b.pav; }).map(function (k) { return "<tr" + (k.ok ? "" : ' class="x"') + "><td>" + esc(k.nome) + "</td><td>" + esc(r.pavimentos[k.pav].nome) + '</td><td class="n">' + fmt(k.s0) + " a " + fmt(k.s1) + '</td><td class="n">' + fmt(k.g + k.q, 1) + '</td><td class="n">' + fmt((k.graute ? k.usoG : k.uso) * 100, 0) + "%</td><td>" + (k.graute ? "em todos os furos" : "nos pontos") + "</td><td>" + (k.tracao && k.tracao.As > 0 && k.tracao.barras ? esc(k.tracao.barras.texto.replace("φ", "Ø")) : "não precisa") + "</td><td>" + (k.ok ? "passa" : "não passa") + "</td></tr>"; }).join("") + "</tbody></table></div>";
      var av = x.m.avisos.concat(arr(r.avisos)); if (av.length) h += '<h4>Conferir</h4><div class="st av"><ul>' + av.slice(0, 15).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + (av.length > 15 ? "<li>e mais " + (av.length - 15) + ", no memorial</li>" : "") + "</ul></div>";
      h += '<p class="muted">Valores de resistência tirados de material de ensino sobre a NBR 16868-1:2020. O responsável técnico confere na norma antes de assinar. Este cálculo não faz: ' + esc(arr(r.naoVerificado).join("; ")) + ".</p>";
      z.innerHTML = h;
    },
    acao: function (a) {
      var self = this;
      if (a === "paredes") { UI.fecharModal(); setTimeout(function () { try { global.BimEmBreveUI.abrirGraute(); } catch (e) { toast("Não consegui abrir a escolha das paredes.", "erro"); } }, 60); return; }
      if (a === "calcular") {
        var l = ler(this.colher()); if (!l.ok) { this._x = { falta: l.erros }; this.resultado(); return; }
        var st = estado(), va = vaosDe(st), ob = obraApp();
        try { this._x = rodar(st, va, l.f, { obra: ob.nome || "", niveis: this._niveis() }); this._x.st = st; this._x.va = va; this._x.f = l.f; this._x.assin = this._assina(); } catch (e) { this._x = { falta: ["O cálculo parou: " + (e && e.message) + "."] }; }
        this.resultado(); return;
      }
      this._conferir(); var x = this._x; if (!x || !x.r || x.velho) { toast(x && x.velho ? "O desenho ou os dados mudaram: clique em Calcular de novo." : "Calcule primeiro.", "aviso"); return; }
      if (a === "memorial") { if (!lic("gerar o memorial")) return; var em = empresaApp(), ob2 = obraApp(), g = global.AlvEstruturalMem.gerar(x.m.entrada, x.r, { obra: { nome: ob2.nome || "", local: ob2.endereco || ob2.local || "", proprietario: ob2.clienteNome || ob2.cliente || "" }, responsavel: { nome: em.d.responsavel || "", registro: em.d.crea || "", titulo: em.d.titulo || "" }, avisosModelo: x.m.avisos }); if (!g || !g.ok) { toast("O memorial não saiu: " + ((g && arr(g.pendencias)[0]) || "sem resultado") + ".", "erro", 9000); return; } this._abrir(g.html, "memorial-alvenaria-estrutural"); return; }
      if (a === "caderno" || a === "dxf") {
        if (!lic(a === "dxf" ? "exportar o caderno em DXF" : "gerar o caderno de montagem")) return;
        var c = this.caderno(); if (!c || !c.ok) { toast("O caderno não saiu: " + ((c && arr(c.avisos)[0]) || "sem folhas") + ".", "erro", 9000); return; }
        if (a === "caderno") this._abrir(global.AlvCaderno.html(c.folhas, "Alvenaria estrutural: caderno de montagem"), "caderno-alvenaria-estrutural");
        else { var P = global.PranchasDxf, Z = global.BimBcf, d = P && Z && Z.zipEscrever ? P.arquivos(c) : null; if (!d || !d.nomes.length) { toast("O DXF não saiu: " + ((d && d.avisos[0]) || "o gerador não carregou") + ".", "erro", 9000); return; } if (this._baixar("caderno-alvenaria-estrutural-dxf.zip", Z.zipEscrever(d.arquivos), "application/zip")) toast(d.nomes.length + " folhas em DXF, num arquivo .zip.", "ok", 7000); }
      }
    },
    caderno: function () {
      var x = this._x, em = empresaApp(), ob = obraApp(), cli = ob.clienteNome || ob.cliente || "", C = global.AlvCaderno; if (!x || !x.r || !C) return null;
      return C.gerar(C.montar(x.st, x.va, { modelo: x.m, resultado: x.r, familia: x.f.familia }), { obra: ob.nome || "", local: ob.endereco || ob.local || "", contratante: cli, proprietario: cli, empresa: em.d && em.d.nome ? em.d : "", logo: em.logo || null, responsavel: em.d.responsavel || "", registro: em.d.crea || "", tituloProfissional: em.d.titulo || "", codigo: "EST-ALV", revisao: "R00" });
    },
    _abrir: function (html, nome) {
      if (global.TesteModulo && TesteModulo.marcarHtml) { html = TesteModulo.marcarHtml(html, "modela:estrutura"); if (html == null) return; }
      this.ultimo = { nome: nome, bytes: html.length }; var w = null; try { w = global.open("", "_blank"); } catch (e) { w = null; }
      if (w && w.document) { w.document.open(); w.document.write(html); w.document.close(); toast("Aberto em outra aba: imprima ou salve em PDF (Ctrl+P).", "ok", 7000); } else { this._baixar(nome + ".html", html, "text/html", true); toast("Arquivo baixado: abra e imprima em PDF.", "ok", 7000); }
    },
    _baixar: function (nome, dados, mime, marcado) {
      if (!marcado && global.TesteModulo && TesteModulo.marcarArquivo) { var t = TesteModulo.marcarArquivo(nome, dados, mime, "modela:estrutura"); if (!t) return false; nome = t.nome; dados = t.dados; }
      try { var u = URL.createObjectURL(new Blob([dados], { type: mime })), a = document.createElement("a"); a.href = u; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); return true; } catch (e) { return false; }
    }
  };
  global.AlvEstruturalUI = UIA;
  if (typeof module !== "undefined" && module.exports) module.exports = UIA;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
