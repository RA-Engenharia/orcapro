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

  /* ⚠ 27/12/2026: o revestimento desenhado pesa. Com o valor fixo de 0,57 kN/m², a parede com 2,5 cm de argamassa nas duas faces entrava com quase metade do peso dela */
  function pesoRevest(c) {
    var P = global.AlvTipos && AlvTipos.PESO, s = 0; if (!P) return 0; arr(c && c.tipoParede && c.tipoParede.camadas).forEach(function (k) { if (k.face !== "dentro" && k.face !== "fora") return; var m = Number(k.pesoM2); s += isFinite(m) && m > 0 ? m / 100 : (Number(k.e) || 0) * (P[k.material] || 0) / 100; }); return Math.round(s * 100) / 100;
  }
  /* as peças que guardam água, com o volume e o tamanho da ficha: o peso da água entra nas paredes. ⚠ 27/12/2026: cisterna, boiler e reservatório retangular em cima da laje ficavam de fora, e o memorial
     dizia que não havia caixa nenhuma. O retangular não tem volume na ficha: o motor avisa pelo nome. Peça demolida não pesa */
  var RESERV = { "ra-caixa-dagua": "Caixa d'água", "hid-caixa-dagua": "Caixa d'água", "hid-reservatorio-tanque": "Reservatório tipo tanque", "hid-cisterna": "Cisterna", "hid-reservatorio-retangular": "Reservatório retangular",
    "hid-boiler-eletrico": "Boiler elétrico", "hid-boiler-gas": "Boiler a gás", "hid-conjunto-reservatorios-motobomba": "Conjunto de reservatórios com motobomba", "hid-central-agua-boiler": "Central de água com boiler" };
  function demolida(q) { return !!(q.faseDemolida && String(q.faseDemolida) !== "Nenhum"); }
  function reservatoriosDe(st) {
    var b = global.BIM; return arr(st && st.familias).filter(function (q) { return q && Object.prototype.hasOwnProperty.call(RESERV, String(q.famId)) && !demolida(q); }).map(function (q) {
      var v = {}, i = q.inst || {}; try { v = (b && b.familiaAvaliar ? b.familiaAvaliar(q.famId, q.tipoId, i) : {}).valores || {}; } catch (e) { v = {}; }
      var vol = Number(v.Volume_L != null ? v.Volume_L : v.Capacidade_L), l = Number(v.Diametro || v.Largura || v.Comprimento), nc = Number(v.N_caixas || v.Quantidade_reservatorios), junto = null;
      /* peça que junta várias caixas: a ficha dá o volume de cada uma, mas não onde cada uma apoia */
      if (nc > 0) { junto = nc * (Number(v.Volume_caixa_L || v.Volume_L) || 0) + (Number(v.Volume_boiler_L) || 0); vol = NaN; }
      return { id: q.id, nome: RESERV[String(q.famId)], junto_L: junto, x: Number(q.x) || 0, y: Number(i.y != null ? i.y : q.y) || 0, z: Number(q.z) || 0, volume_L: isFinite(vol) ? vol : null, lado: isFinite(l) && l > 0.2 ? l : null };
    });
  }
  function rodar(st, vaos, f, op) {
    op = op || {}; var trocadas = {}, A = global.AlvEstrutural, U = global.AlvUnidades, fDe = global.AlvAssentamento3D && AlvAssentamento3D.familiaDe;
    var m = A.doModelo(st, vaos, { material: f.material, uso: f.uso, fbk: f.fbkLista || null, platibanda: f.platibanda, lajeTipo: f.laje, espLaje: f.espLaje, reservatorios: op.reservatorios || reservatoriosDe(st), obra: op.obra || "", niveis: op.niveis || [],
      cargas: { revPiso: f.revPiso, q: f.q, qCob: f.qCob, telhado: f.telhado, revParede: f.revParede, vedacao: f.vedacao }, vento: f.ventoAtivo ? { ativo: true, v0: f.v0, categoria: f.categoria, s1: f.s1, s3: f.s3, vizinhanca: f.vizinhanca === "sim" } : { ativo: false }, opcoes: { argamassa: f.argamassa, lajeContinua: f.lajeContinua !== "nao" },
      revestDe: pesoRevest, familiaDe: function (c) { var fm = familiaPara(c, f, U, fDe), pp = null; try { pp = c.alvFamilia || (fDe ? fDe(c) : null); } catch (e) {} if (pp && pp !== fm && estrutural(U.familia(pp), f.material === "ceramico" ? "concreto" : "ceramico")) trocadas[c.id] = 1; return fm; }, larguraDe: function (id) { var k = U.familia(id), un = k && U.unidade(k.pecas.inteiro); return un ? un.l : 0; }, moduloDe: function (id) { var k = U.familia(id), un = k && U.unidade(k.pecas.inteiro); return un ? Math.round((un.c + 0.01) * 500) / 1000 : null; } });
    /* ⚠ a parede de outro material era calculada em silêncio com a família da tela */
    var nt = arr(m.entrada && m.entrada.paredes).filter(function (p) { return trocadas[p.id]; }).map(function (p) { return p.nome; }); if (nt.length) m.avisos.unshift((nt.length > 1 ? "Paredes " : "Parede ") + nt.slice(0, 8).join(", ") + (nt.length > 8 ? " e mais " + (nt.length - 8) : "") + ": o desenho é de bloco " + (f.material === "ceramico" ? "de concreto" : "cerâmico") + " e o cálculo está em bloco " + (f.material === "ceramico" ? "cerâmico" : "de concreto") + ". Acerte o campo Bloco em Material ou o tipo da parede.");
    if (!m.entrada) return { ok: false, m: m, r: null, erros: m.avisos.slice() };
    var r = A.calcular(m.entrada), MP = global.AlvMapa, comV = MP && r.vento && r.vento.ativo && arr(r.trechos).length, ds = comV ? MP.piorDesloc(m.entrada, r) : null;
    /* caso de vento que não deu para calcular não pode ficar calado */
    if (comV && (!ds || ds.incompleto)) r.avisos.push("Deslocamento com o vento não conferido em todas as direções" + (ds ? ": " + ds.incompleto : ". Faltam paredes de contraventamento."));
    if (ds && (ds.max > ds.limite + 1e-12 || ds.usoEntre > 1 + 1e-9)) r.avisos.push("Deslocamento com o vento frequente acima do limite: topo com " + fmt(ds.max * 1000, 1) + " mm (limite " + fmt(ds.limite * 1000, 1) + ") e " + fmt(ds.entre * 1000, 1) + " mm entre pavimentos (limite " + fmt(ds.hEntre / 850 * 1000, 1) + "). Aumente ou distribua as paredes na direção do vento.");
    return { ok: !!r.ok, m: m, r: r, erros: arr(r.erros) };
  }

  /* ================================================================ A TELA */
  function css() {
    if (!global.document || document.getElementById("alvest-css")) return; var s = document.createElement("style"); s.id = "alvest-css";
    s.textContent = ".alvest{font-size:13.5px;display:grid;grid-template-columns:minmax(270px,340px) minmax(0,1fr);gap:18px;align-items:start}@media(max-width:860px){.alvest{grid-template-columns:1fr}}.alvest fieldset{border:1px solid var(--borda,#ccd);border-radius:8px;padding:8px 12px 10px;margin:0 0 10px}.alvest legend{font-weight:600;padding:0 4px}.alvest .cp{display:grid;grid-template-columns:minmax(0,1fr) 118px;gap:8px;align-items:center;margin:5px 0;font-size:13px}.alvest .cp .inp{width:100%;min-width:0}.alvest .cp.lg{grid-template-columns:1fr}.alvest .rs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.alvest .st{padding:9px 12px;border-radius:8px;border-left:4px solid var(--verde,#1f7a3a);background:var(--fundo-2,rgba(0,0,0,.04));margin:0 0 12px;line-height:1.45}.alvest .st.ruim{border-left-color:var(--vermelho,#c0392b)}.alvest .st.av{border-left-color:var(--amarelo,#d99a1e)}.alvest ul{margin:4px 0 0;padding-left:18px}.alvest li{margin:2px 0}.alvest .rol{overflow:auto;max-height:46vh;margin:0 0 12px}.alvest table{width:100%;font-size:12.5px}.alvest td.n,.alvest th.n{text-align:right;font-variant-numeric:tabular-nums}.alvest tr.x td{color:var(--vermelho,#c0392b);font-weight:600}.alvest h4{margin:12px 0 6px}.alvest li .ac{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 9px}.alvest li .ac .btn{padding:3px 9px;font-size:12px;line-height:1.35}";
    if (global.AlvMapaUI) s.textContent += AlvMapaUI.CSS; if (global.AlvFundacaoUI) s.textContent += AlvFundacaoUI.CSS; if (global.AlvFogoUI) s.textContent += AlvFogoUI.CSS; if (global.AlvLajeUI) s.textContent += AlvLajeUI.CSS;
    document.head.appendChild(s);
  }
  var UIA = {
    css: css, empresaApp: empresaApp, obraApp: obraApp, PADRAO: PADRAO, ler: ler, rodar: rodar, familiasDe: familiasDe, familiaPara: familiaPara,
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
      z.addEventListener("change", function (ev) { if (ev.target && ev.target.getAttribute && ev.target.getAttribute("data-alvest-folha")) { self._b.folha = ev.target.value; self._gravar(); return; }   /* o papel não muda a conta: o resultado continua valendo */
        if (ev.target && ev.target.getAttribute && ev.target.getAttribute("data-alvest-c")) { var c = ev.target.getAttribute("data-alvest-c"); self.colher(); if (c === "material") { self._b.familia = (familiasDe(AlvUnidades, self._b.material)[0] || {}).id; } if (c === "material" || c === "ventoAtivo") self.form(); self._velho(); } });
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
        "<fieldset><legend>Cargas</legend>" + sel("uso", "Uso", [["residencial", "Residencial"], ["escritorio", "Escritório"], ["loja", "Loja"], ["deposito", "Depósito"]]) + cp("q", "Carga de uso (kN/m²)", fmt(CG[uso] || 1.5, 1)) + cp("revPiso", "Revestimento de piso (kN/m²)", fmt(CG.revPiso, 1)) + cp("qCob", "Uso na cobertura (kN/m²)", fmt(CG.cobertura, 1)) + cp("telhado", "Telhado (kN/m²)", fmt(CG.telhado, 1)) + '<p class="muted" style="margin:-2px 0 6px">Telha cerâmica 0,7; colonial 0,85; fibrocimento até 5 mm 0,4; sem telhado 0.</p>' + cp("revParede", "Revestimento da parede (kN/m²)", fmt(CG.revParede, 2)) + '<p class="muted" style="margin:-2px 0 6px">Vazio: o peso das camadas de cada parede, com mínimo de ' + fmt(CG.revParede, 2) + ".</p>" + cp("vedacao", "Paredes de vedação (kN/m³)", fmt(CG.vedacao, 0)) + cp("platibanda", "Platibanda (m)", "0") +
        sel("laje", "Laje", [["macica", "Maciça"], ["unidirecional", "Vigota (menor vão)"]]) + sel("lajeContinua", "Nas paredes internas", [["sim", "Laje contínua"], ["nao", "Só apoiada"]]) + cp("espLaje", "Espessura, se não houver laje no modelo (m)", "0,10") + "</fieldset>" +
        '<fieldset><legend>Vento (NBR 6123)</legend><label style="display:flex;gap:6px;align-items:center;margin:4px 0"><input type="checkbox" data-alvest-c="ventoAtivo"' + (v("ventoAtivo") ? " checked" : "") + "> Calcular o vento</label>" + (v("ventoAtivo") ? cp("v0", "Velocidade básica V0 (m/s)", "ver mapa") + sel("categoria", "Categoria do terreno", LISTA.categoria.map(function (c) { return [c, c]; })) + sel("vizinhanca", "Prédio alto vizinho", [["nao", "Não"], ["sim", "Sim"]]) + cp("s1", "Fator S1 (relevo)", "1") + cp("s3", "Fator S3 (uso)", "1") : "") + "</fieldset>" +
        '<button type="button" class="btn primary" style="width:100%" data-alvest-ac="calcular">Calcular</button>';
    },
    resultado: function () {
      var z = document.querySelector('[data-alvest="res"]'), x = this._x, self = this; if (!z) return;
      var L = arr(estado().caixas).filter(function (c) { return c.tipo === "parede"; }), n = L.filter(function (c) { return c.graute && c.graute.ativo; }).length;
      var h = '<div class="st' + (n ? "" : " av") + '"><b>' + (n ? n + " de " + L.length + " parede(s) marcada(s) como estrutural." : (L.length ? "Nenhuma parede marcada como estrutural." : "Não há parede desenhada aqui.")) + "</b> " + (L.length ? "Só elas recebem laje e entram no cálculo." : "Desenhe as paredes em Arquitetura e volte.") + (L.length ? '<div style="margin-top:8px"><button type="button" class="btn sm" data-alvest-ac="paredes">Escolher paredes</button> <button type="button" class="btn sm primary" data-alvest-ac="calcular">Calcular</button></div>' : "") + "</div>";
      if (!x) { z.innerHTML = h + '<p class="muted">Confira os dados ao lado e clique em Calcular. O desenho não muda: o cálculo só lê as paredes, os vãos e as lajes.</p>'; return; }
      if (x.falta) { z.innerHTML = h + '<div class="st ruim" data-alvest="erros"><b>Falta corrigir antes de calcular</b><ul>' + x.falta.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>"; return; }
      var r = x.r;
      if (x.velho) h += '<div class="st av"><b>Os dados mudaram.</b> Clique em Calcular para atualizar o resultado.</div>';
      if (!r) { z.innerHTML = h + '<div class="st ruim"><ul>' + x.erros.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul></div>"; return; }
      var at = x.velho ? " disabled" : "";
      h += '<div class="st' + (r.ok ? "" : " ruim") + '" data-alvest="situacao"><b>' + (r.ok ? "Todas as paredes e vergas passam." : r.erros.length + (r.erros.length > 1 ? " pontos não passam." : " ponto não passa.")) + "</b>" + (r.ok ? "" : '<ul data-alvest="erros">' + r.erros.slice(0, 12).map(function (e, i) { return self._item(i, e); }).join("") + (r.erros.length > 12 ? "<li>e mais " + (r.erros.length - 12) + ", no memorial</li>" : "") + "</ul>") + "</div>" +
        '<div class="rs"><button type="button" class="btn sm primary" data-alvest-ac="memorial"' + at + '>Memorial de cálculo</button><button type="button" class="btn sm primary" data-alvest-ac="caderno"' + at + '>Caderno de montagem</button><button type="button" class="btn sm" data-alvest-ac="dxf"' + at + '>Caderno em DXF</button><label style="display:inline-flex;gap:6px;align-items:center;font-size:12px" title="Tamanho das folhas do caderno e do DXF. A folha que não couber em A2 sai em A1.">Folha<select class="inp" style="width:auto" data-alvest-folha="1">' + [["A1", "A1"], ["A0", "A0"], ["A2", "A2"], ["auto", "Automático"]].map(function (q) { return '<option value="' + q[0] + '"' + (q[0] === (self._b.folha || "A1") ? " selected" : "") + ">" + q[1] + "</option>"; }).join("") + "</select></label></div>";
      /* ABAS (27/12/2026, pedido do Rogério): o resultado em números e cada esforço em cores (js/alvmapaui.js) */
      var MP = global.AlvMapa, MU = global.AlvMapaUI, aba = MP && MU && !x.velho ? this._aba || "res" : "res";
      if (MP && MU) h += '<div class="mp-abas" role="tablist" data-alvest="abas">' + [{ id: "res", nome: "Tabelas" }].concat(MP.MODOS, global.AlvFundacaoUI ? [{ id: "fundacao", nome: "Fundação", titulo: "Sapata corrida, radier ou baldrame com blocos e estacas" }] : [], global.AlvLajeUI && global.AlvLaje ? [{ id: "laje", nome: "Laje", titulo: "A armação da laje sobre as paredes, como sai no caderno" }] : [], global.AlvFogoUI && global.AlvFogo ? [{ id: "fogo", nome: "Fogo", titulo: "Quanto tempo cada parede precisa aguentar no incêndio e quanto ela aguenta" }] : []).map(function (m) { return '<button type="button" role="tab" data-alvest-ac="aba:' + m.id + '" aria-selected="' + (m.id === aba) + '"' + (m.id === "res" ? "" : at) + (m.titulo ? ' title="' + esc(m.titulo) + '"' : "") + ">" + esc(m.nome) + "</button>"; }).join("") + "</div>";
      if (aba === "fundacao") { z.innerHTML = h + '<div data-alvest="fundacao" role="tabpanel"></div>'; global.AlvFundacaoUI.montar(z.querySelector('[data-alvest="fundacao"]'), { E: x.m.entrada, r: r, f: this._b.fund || {}, gravar: function (f) { self._b.fund = f; self._gravar(); }, desenhar: function (R) { self.desenharFundacao(R); } }); return; }
      if (aba === "laje" && global.AlvLajeUI) { z.innerHTML = h + '<div data-alvest="laje" role="tabpanel"></div>'; global.AlvLajeUI.montar(z.querySelector('[data-alvest="laje"]'), { E: x.m.entrada, f: this._b.laje || {}, folha: this._b.folha, gravar: function (f) { self._b.laje = f; self._gravar(); } }); return; }
      if (aba === "fogo" && global.AlvFogoUI) {
        z.innerHTML = h + '<div data-alvest="fogo" role="tabpanel"></div>'; global.AlvFogoUI.montar(z.querySelector('[data-alvest="fogo"]'), { E: x.m.entrada, r: r, uso: this._b.uso, f: this._b.fogo || {}, caixas: function () { return estado().caixas; }, gravar: function (f) { self._b.fogo = f; self._gravar(); },
          aviso: function (t) { toast(t, "aviso", 7000); }, sel: function () { var u; try { u = arr(global.BIM && BIM.selecao ? BIM.selecao().uids : []); } catch (e) { u = []; } var P = {}; arr(estado().caixas).forEach(function (c) { if (c && c.tipo === "parede" && !c.arco) P["edit:" + c.id] = c.id; }); return u.map(function (k) { return P[String(k)]; }).filter(Boolean); },
          ver: function (id) { self.verPecas([id], null, "3d", "Parede no 3D"); }, trocar: function (l, tipo, rot, fbk) { self.trocarTipo(l, tipo, rot, fbk); } }); return;
      }
      if (aba !== "res") { z.innerHTML = h + '<div data-alvest="mapa" role="tabpanel"></div>'; MU.montar(z.querySelector('[data-alvest="mapa"]'), { E: x.m.entrada, r: r, modo: aba, verParede: function (id, t) { self.verPecas([id], null, "3d", t); } }); return; }
      h += "<h4>Bloco de cada pavimento</h4>" + '<div class="rol"><table class="tbl" data-alvest="pavs"><thead><tr><th>Pavimento</th><th class="n">Bloco fbk</th><th class="n">Prisma fpk</th><th class="n">fpk pedido</th><th class="n">Argamassa</th><th class="n">Graute</th><th class="n">Uso</th></tr></thead><tbody>' + r.pavimentos.slice().reverse().map(function (p) { return "<tr" + (p.usoMax > 1.0001 ? ' class="x"' : "") + "><td>" + esc(p.nome) + '</td><td class="n">' + fmt(p.bloco.fbk, 0) + '</td><td class="n">' + fmt(p.bloco.fpk, 1) + '</td><td class="n">' + fmt(p.fpkReq, 2) + '</td><td class="n">' + fmt(p.bloco.fa, 0) + '</td><td class="n">' + fmt(p.bloco.fgk, 0) + '</td><td class="n">' + fmt(p.usoMax * 100, 0) + "%</td></tr>"; }).join("") + '</tbody></table></div><p class="muted" style="margin:-6px 0 10px">Resistências em MPa.</p>';
      h += "<h4>Paredes</h4>" + '<div class="rol"><table class="tbl" data-alvest="paredes"><thead><tr><th>Parede</th><th>Pavimento</th><th class="n">Trecho (m)</th><th class="n">Carga (kN/m)</th><th class="n">Uso</th><th>Graute</th><th>Ferro na ponta</th><th>Resultado</th><th></th></tr></thead><tbody>' + r.trechos.slice().sort(function (a, b) { return b.pav === a.pav ? 0 : a.pav - b.pav; }).map(function (k) { return "<tr" + (k.ok ? "" : ' class="x"') + "><td>" + esc(k.nome) + "</td><td>" + esc(r.pavimentos[k.pav].nome) + '</td><td class="n">' + fmt(k.s0) + " a " + fmt(k.s1) + '</td><td class="n">' + fmt(k.g + k.q, 1) + '</td><td class="n">' + fmt((k.graute ? k.usoG : k.uso) * 100, 0) + "%</td><td>" + (k.graute ? "em todos os furos" : "nos pontos") + "</td><td>" + (k.tracao && k.tracao.As > 0 && k.tracao.barras ? esc(k.tracao.barras.texto.replace("φ", "Ø")) : "não precisa") + "</td><td>" + (k.ok ? "passa" : "não passa") + '</td><td><button type="button" class="btn sm" data-alvest-ac="elev:' + esc(k.parede) + '" title="Abre a elevação desta parede com blocos, graute e ferros, como no caderno"' + at + ">Elevação</button></td></tr>"; }).join("") + "</tbody></table></div>";
      h += this._vergasHtml(r, at);
      h += this._telasHtml(at);
      var av = x.m.avisos.concat(arr(r.avisos)); if (av.length) h += '<h4>Conferir</h4><div class="st av"><ul data-alvest="conferir">' + av.slice(0, 30).map(function (a, i) { return self._item(arr(r.erros).length + i, a); }).join("") + (av.length > 30 ? "<li>e mais " + (av.length - 30) + ", no memorial</li>" : "") + "</ul></div>";
      h += '<p class="muted">Valores de resistência tirados de material de ensino sobre a NBR 16868-1:2020. O responsável técnico confere na norma antes de assinar. Este cálculo não faz: ' + esc(arr(r.naoVerificado).join("; ")) + ".</p>";
      z.innerHTML = h;
    },
    /* VERGAS (27/12/2026): cada vão com o que vence ele, e a troca entre canaleta e viga de concreto sem depender do aviso de erro */
    _vergasHtml: function (r, at) {
      var L = arr(r.vergas); if (!L.length) return "";
      return "<h4>Vergas</h4>" + '<div class="rol"><table class="tbl" data-alvest="vergas"><thead><tr><th>Parede</th><th>Pavimento</th><th class="n">Vão (m)</th><th>Peça</th><th>Ferro embaixo</th><th>Estribo</th><th class="n">Apoio (cm)</th><th>Resultado</th><th></th></tr></thead><tbody>' + L.slice(0, 60).map(function (v, i) {
        var c = v.tipo === "concreto", g = v.viga || {}, P = v.proposta, b = c ? '<button type="button" class="btn sm" data-alvest-ac="verga:' + i + ':canaleta"' + at + ' title="Tira a viga de concreto deste vão e calcula de novo">Voltar para canaleta</button>' : P && P.ok && v.vaoId != null ? '<button type="button" class="btn sm primary" data-alvest-ac="verga:' + i + ':vigaconcreto"' + at + ' title="Viga de ' + fmt(P.h * 100, 0) + " cm de altura, " + esc(P.barras.texto.replace("φ", "Ø")) + " embaixo, " + fmt(P.ap * 100, 0) + ' cm de apoio de cada lado">Trocar por viga de concreto</button>' : "";
        return "<tr" + (v.ok ? "" : ' class="x"') + "><td>" + esc(v.nome) + "</td><td>" + esc((r.pavimentos[v.pav] || {}).nome || "") + '</td><td class="n">' + fmt(v.vao) + "</td><td>" + (c ? "Viga de concreto " + (g.t ? fmt(g.t * 100, 1).replace(/,0$/, "") + " x " : "") + fmt(v.h * 100, 0) : "Canaleta, " + v.fiadas + (v.fiadas > 1 ? " fiadas" : " fiada")) + "</td><td>" + (v.barras ? esc(v.barras.texto.replace("φ", "Ø")) : "-") + "</td><td>" + (v.estribo ? esc(v.estribo.texto.replace("φ", "Ø")) : "não precisa") + '</td><td class="n">' + fmt(v.apoio * 100, 0) + "</td><td>" + (v.ok ? "passa" : esc(v.motivo || "não passa")) + '</td><td><div class="ac" style="margin:0;flex-wrap:nowrap">' + b + "</div></td></tr>";
      }).join("") + "</tbody></table></div>" + (L.length > 60 ? '<p class="muted">E mais ' + (L.length - 60) + ", no memorial.</p>" : "");
    },
    /* TELA DE AMARRAÇÃO (js/alvtela.js, 27/12/2026): cada encontro que não amarra por bloco, com a peça no desenho */
    _telas: function () { var d = null, o = []; try { d = this._x && this._x.r && !this._x.velho ? this.montagem() : null; } catch (e) { d = null; } arr(d && d.pavs).forEach(function (p) { arr(p.telas).forEach(function (t) { o.push({ p: p, t: t }); }); }); return o; },
    _telasHtml: function (at) {
      var T = global.AlvTela, L = T ? this._telas() : []; if (!L.length) return "";
      return '<h4>Tela de amarração</h4><p class="muted" style="margin:-4px 0 6px">Encontros em que o bloco não amarra. Vão na planta da 2ª fiada, nas elevações e numa folha própria do caderno.</p><div class="rol"><table class="tbl" data-alvest="telas"><thead><tr><th>Tela</th><th>Pavimento</th><th>Encontro</th><th>Por que</th><th>Medida</th><th class="n">Peças</th><th></th></tr></thead><tbody>' +
        L.slice(0, 40).map(function (q, i) { var t = q.t; return "<tr><td>" + esc(t.n) + "</td><td>" + esc(q.p.nome) + "</td><td>" + esc(t.nome + (t.nomeCom ? " com " + t.nomeCom : "")) + "</td><td>" + esc(T.MOTIVO[t.motivo]) + "</td><td>" + (t.rolo ? "80" : "50") + " × " + fmt(t.larg * 100, 1).replace(/,0$/, "") + ' cm</td><td class="n">' + t.ys.length + '</td><td><div class="ac" style="margin:0;flex-wrap:nowrap"><button type="button" class="btn sm" data-alvest-ac="tela3d:' + i + '"' + at + '>Ver no 3D</button><button type="button" class="btn sm" data-alvest-ac="telapl:' + i + '"' + at + ">Ver na planta</button></div></td></tr>"; }).join("") + "</tbody></table></div>" + (L.length > 40 ? '<p class="muted">E mais ' + (L.length - 40) + ", no caderno.</p>" : "");
    },
    /* QUADRO "CONFERIR" (27/12/2026, pedido do Rogério): cada ponto leva à peça e, quando há conserto certo, conserta (motor js/alvconferir.js) */
    _ctx: function () { var x = this._x || {}; var nv = []; try { nv = global.BimArqUI && BimArqUI.niveis ? arr(BimArqUI.niveis()) : []; } catch (e) {} return { estado: x.st, m: x.m, r: x.r, f: x.f, niveis: nv }; },
    _itens: function () { var x = this._x, C = global.AlvConferir; if (!x || !x.r || !C) return []; if (!x.itens) x.itens = C.itens(this._ctx()); return x.itens; },
    _item: function (i, t) {
      var it = this._itens()[i], b = "", at = this._x.velho ? " disabled" : ""; if (!it || it.texto !== t) return "<li>" + esc(t) + "</li>";
      function bt(ac, rot, dica, cl) { return '<button type="button" class="btn sm' + (cl || "") + '" data-alvest-ac="' + ac + '"' + (dica ? ' title="' + esc(dica) + '"' : "") + at + ">" + esc(rot) + "</button>"; }
      if (it.pecas.length) b += bt("ver3d:" + i, "Ver no 3D", "Minimiza esta janela e mostra a peça no 3D") + bt("planta:" + i, "Ver na planta", "Minimiza esta janela e mostra a peça na planta do pavimento");
      it.corr.forEach(function (k) { b += bt("corrigir:" + i + ":" + k.id, k.rotulo, k.dica, k.id === "desmarcar" ? "" : " primary"); });
      return "<li>" + esc(t) + (b ? '<div class="ac">' + b + "</div>" : "") + "</li>";
    },
    _minimizar: function () { var z = document.querySelector('#modal-bg [data-alvest="raiz"]'), m = z && z.closest("#modal-bg"), b = m && m.querySelector('[data-jn-acao="minimizar"]'); if (b) b.click(); return !!b; },
    /* a planta do pavimento da peça: o nível mais perto da base das paredes */
    _planta: function (y0) { var D = global.Bim2D, me = null; if (!D || !D.niveis) return null; arr(D.niveis()).forEach(function (n) { if (!me || Math.abs(n.y - y0) < Math.abs(me.y - y0)) me = n; }); return me ? D.idPlanta(me.id) : null; },
    ver: function (i, onde) {
      var it = this._itens()[i]; return it ? this.verPecas(it.pecas, it.y0, onde, it.texto, it.erro) : false;
    },
    verPecas: function (pecas, y0, onde, texto, erro, telas) {
      var b = global.BIM, G = global.Gestao, C = global.AlvConferir; if (!b) return false;
      var vivos = {}, st = estado(); arr(st.caixas).concat(arr(st.familias)).forEach(function (c) { if (c) vivos[String(c.id)] = 1; });
      var ids = pecas.map(String).filter(function (id) { return vivos[id]; }), uids = ids.map(function (id) { return "edit:" + id; });
      if (!ids.length) { toast("Essa peça não está mais no desenho. Clique em Calcular.", "aviso"); return false; }
      var pid = onde === "planta" ? this._planta(y0 == null ? 0 : y0) : null; if (onde === "planta" && !pid) { toast("Não há planta para este pavimento.", "aviso"); return false; }
      if (!this._minimizar()) UI.fecharModal();
      try { if (onde === "planta") global.Bim2D.abrir(pid); else if (G && G._bimVxAtivar) G._bimVxAtivar("3d"); } catch (e) {}
      function mostrar() {
        try { b.selecionar(uids, "trocar"); } catch (e1) {}
        if (onde !== "planta") { try { b.enquadrarUids(uids); } catch (e2) {} if (telas && global.AlvAssentamento3D) { try { AlvAssentamento3D.realcarTelas(st, ids); } catch (e3) {} } return true; }
        var D = global.Bim2D, k = D._cache && D._cache[pid], q = C.caixaPlanta(st, ids); if (!k || !k.svg || !q) return false;
        var m = 1.5; D._aplicarVb(pid, { x: q.x0 - m, y: q.z0 - m, w: q.x1 - q.x0 + 2 * m, h: q.z1 - q.z0 + 2 * m }); return true;
      }
      /* a planta aberta agora se desenha depois da aba aparecer: tenta até ela existir */
      var n = 0; (function tenta() { setTimeout(function () { if (!mostrar() && n++ < 20) tenta(); }, n ? 250 : 150); })();
      toast(texto + (/[.!]$/.test(texto) ? "" : ".") + " A janela do cálculo está minimizada embaixo.", erro ? "erro" : "info", 9000); return true;
    },
    /* FUNDAÇÃO (27/12/2026): a escolhida na aba, para o caderno e o memorial; e o desenho dela no projeto, num passo só do desfazer */
    _fund: function () { var x = this._x, F = global.AlvFundacaoUI, b = this._b || {}; return x && x.r && F && b.fund ? F.resultado(x.m.entrada, x.r, b.fund) : null; },
    _laje: function () { var x = this._x, b = this._b || {}; try { return x && x.r && global.AlvLajeUI ? AlvLajeUI.resultado(x.m.entrada, b.laje) : null; } catch (e) { return null; } },
    _fogo: function () { var x = this._x, b = this._b || {}; return x && x.r && global.AlvFogoUI && b.fogo ? AlvFogoUI.resultado(x.m.entrada, x.r, estado().caixas, b.fogo, b.uso) : null; },
    /* troca o tipo das paredes (aba Fogo), num passo só do desfazer, e calcula de novo com o peso do revestimento novo */
    trocarTipo: function (ids, tipo, rot, fbk) {
      var b = global.BIM, AT = global.AlvTipos, t = AT && AT.tipo(tipo), T = t && t.ok !== false && global.BimArq ? BimArq.tipoParede(t) : null; if (!T || !b || !b.editarLote) { toast("O tipo de parede não carregou. Recarregue a página.", "erro"); return false; }
      if (this._conferir()) { toast("O desenho mudou: clique em Calcular antes de trocar as paredes.", "aviso"); return false; }
      if (!b.editarLote({ op: "lote", id: "afg-" + Date.now().toString(36), origem: "alvfogo", pedido: "Alvenaria estrutural: " + rot, ops: arr(ids).map(function (id) { return { op: "ajustar", id: id, campos: { tipoParede: T } }; }) })) { toast("O editor não aceitou a troca.", "erro"); return false; }
      /* o ensaio pede um bloco mínimo: o campo "fbk por pavimento" recebe esse valor só até o pavimento que precisa; os de cima continuam por conta do programa */
      var ks = Object.keys(fbk || {}).map(Number), P = arr(this._x.r.pavimentos), at = String(this._b.fbk || "").split(/[;\/ ]+/).filter(Boolean), top = ks.length ? Math.max.apply(null, ks) : -1, i; for (i = 0; i <= top; i++) { var tem = P[i] && P[i].bloco ? P[i].bloco.fbk : 0; at[i] = String(Math.max(tem, fbk[i] || 0)).replace(".", ","); } if (ks.length) { this._b.fbk = at.join("; "); this._gravar(); this.form(); }
      this.acao("calcular"); toast(ids.length + (ids.length > 1 ? " paredes trocadas" : " parede trocada") + (ks.length ? ". Ctrl+Z desfaz a troca; o fbk fica no campo de Material." : ". Ctrl+Z desfaz."), "ok", 8000); return true;
    },
    desenharFundacao: function (R) {
      var A = global.AlvFundacao, b = global.BIM, x = this._x, st = estado(), ids = {}, y0 = 1e9, nv = null; if (!A || !b || !b.editarLote || !R || !R.ok) return false; if (this._conferir()) { toast("O desenho mudou: clique em Calcular antes de desenhar a fundação.", "aviso"); return false; }
      arr(x.m.entrada.paredes).forEach(function (p) { if (!p.pav) ids[p.id] = 1; }); arr(st.caixas).forEach(function (c) { if (ids[c.id]) y0 = Math.min(y0, Number(c.cy) - Number(c.altura) / 2); }); if (y0 > 1e8) y0 = 0;
      try { arr(global.BimArqUI && BimArqUI.niveis ? BimArqUI.niveis() : []).forEach(function (n) { if (n.id != null && Math.abs(Number(n.elevacao) - y0) < 0.02) nv = nv || n; }); } catch (e) {}
      var o = A.ops(R, { y0: y0, nivelId: nv ? nv.id : null, elev: nv ? Number(nv.elevacao) : null, antigas: arr(st.fundacoes).map(function (f) { return f.id; }), det: global.AlvCaderno && AlvCaderno.detalheFund ? AlvCaderno.detalheFund(this.montagem() || { pavs: [] }, R, []) : null }); if (!o.ok) { toast(o.motivo, "aviso", 8000); return false; }
      if (!b.editarLote({ op: "lote", id: "afu-" + Date.now().toString(36), origem: "alvfundacao", pedido: "Alvenaria estrutural: fundação, " + R.nome.toLowerCase(), ops: o.ops })) { toast("O editor não aceitou o desenho da fundação.", "erro"); return false; }
      toast("Fundação desenhada: " + o.novas + (o.novas > 1 ? " peças" : " peça") + (o.apagadas ? ", no lugar da anterior" : "") + ". Ctrl+Z desfaz.", "ok", 8000); return true;
    },
    corrigir: function (i, corr) {
      var it = i && typeof i === "object" ? i : this._itens()[i], C = global.AlvConferir, b = global.BIM, self = this, r; if (!it) return false;
      if (this._conferir()) { toast("O desenho mudou: clique em Calcular antes de corrigir.", "aviso"); return false; }
      r = C.ops(this._ctx(), it, corr); if (!r.ok) { toast(r.motivo, "aviso", 9000); return false; }
      if (r.acao) { this.acao(r.acao); return true; }
      if (r.form) {
        Object.keys(r.form).forEach(function (k) { self._b[k] = r.form[k]; }); this._gravar(); this.form();
        if (r.foco) { this._velho(); var c = document.querySelector('[data-alvest-c="' + r.foco + '"]'); if (c) { try { c.scrollIntoView({ block: "center" }); } catch (e) {} c.focus(); } toast("Informe a velocidade básica V0 e clique em Calcular.", "info"); return true; }
      } else if (!b || !b.editarLote || !b.editarLote({ op: "lote", id: "acf-" + Date.now().toString(36), origem: "alvconferir", pedido: "Alvenaria estrutural: " + r.texto, ops: r.ops })) { toast("O editor não aceitou a correção.", "erro"); return false; }
      this.acao("calcular"); toast(r.texto + (r.ops ? " Ctrl+Z desfaz." : ""), "ok", 8000); return true;
    },
    acao: function (a) {
      var self = this, pa = String(a).split(":");
      if (pa[0] === "ver3d" || pa[0] === "planta") { this.ver(+pa[1], pa[0]); return; }
      if (pa[0] === "tela3d" || pa[0] === "telapl") { var q = this._telas()[+pa[1]]; if (q) this.verPecas([q.t.parede].concat(q.t.com ? [q.t.com] : []), q.p.paredes[0] && q.p.paredes[0].f ? q.p.paredes[0].f.y0 : 0, pa[0] === "tela3d" ? "3d" : "planta", "Tela " + q.t.n + ": " + q.t.ys.length + (q.t.ys.length > 1 ? " peças" : " peça") + " de " + (q.t.rolo ? "80" : "50") + " cm, " + global.AlvTela.MOTIVO[q.t.motivo] + ".", false, true); return; }
      if (pa[0] === "aba") { this._aba = pa[1]; this.resultado(); var ab = document.querySelector('#modal-bg [data-alvest-ac="' + a + '"]'); if (ab) ab.focus({ preventScroll: true }); return; }
      if (pa[0] === "elev") { this.elevacao(String(a).slice(5)); return; }
      if (pa[0] === "corrigir") { this.corrigir(+pa[1], pa[2]); return; }
      if (pa[0] === "verga") { var vg = this._x && this._x.r && arr(this._x.r.vergas)[+pa[1]]; if (vg) this.corrigir({ texto: "", pecas: [vg.parede], pav: vg.pav, verga: vg }, pa[2]); return; }
      if (a === "paredes") { UI.fecharModal(); setTimeout(function () { try { global.BimEmBreveUI.abrirGraute(); } catch (e) { toast("Não consegui abrir a escolha das paredes.", "erro"); } }, 60); return; }
      if (a === "calcular") {
        var l = ler(this.colher()); if (!l.ok) { this._x = { falta: l.erros }; this.resultado(); return; }
        var st = estado(), va = vaosDe(st), ob = obraApp();
        try { this._x = rodar(st, va, l.f, { obra: ob.nome || "", niveis: this._niveis() }); this._x.st = st; this._x.va = va; this._x.f = l.f; this._x.assin = this._assina(); } catch (e) { this._x = { falta: ["O cálculo parou: " + (e && e.message) + "."] }; }
        this.resultado(); return;
      }
      this._conferir(); var x = this._x; if (!x || !x.r || x.velho) { toast(x && x.velho ? "O desenho ou os dados mudaram: clique em Calcular de novo." : "Calcule primeiro.", "aviso"); return; }
      if (a === "memorial") { if (!lic("gerar o memorial")) return; var em = empresaApp(), ob2 = obraApp(), g = global.AlvEstruturalMem.gerar(x.m.entrada, x.r, { obra: { nome: ob2.nome || "", local: ob2.endereco || ob2.local || "", proprietario: ob2.clienteNome || ob2.cliente || "" }, responsavel: { nome: em.d.responsavel || "", registro: em.d.crea || "", titulo: em.d.titulo || "" }, avisosModelo: x.m.avisos, fundacao: this._fund(), laje: this._laje(), fogo: this._fogo(), montagem: global.AlvCaderno ? AlvCaderno.montar(x.st, x.va, { modelo: x.m, resultado: x.r, familia: x.f.familia }) : null }); if (!g || !g.ok) { toast("O memorial não saiu: " + ((g && arr(g.pendencias)[0]) || "sem resultado") + ".", "erro", 9000); return; } this._abrir(g.html, "memorial-alvenaria-estrutural"); return; }
      if (a === "caderno" || a === "dxf") {
        if (!lic(a === "dxf" ? "exportar o caderno em DXF" : "gerar o caderno de montagem")) return;
        var c = this.caderno(); if (!c || !c.ok) { toast("O caderno não saiu: " + ((c && arr(c.avisos)[0]) || "sem folhas") + ".", "erro", 9000); return; }
        if (a === "caderno") this._abrir(global.AlvCaderno.html(c.folhas, "Alvenaria estrutural: caderno de montagem"), "caderno-alvenaria-estrutural");
        else { var P = global.PranchasDxf, Z = global.BimBcf, d = P && Z && Z.zipEscrever ? P.arquivos(c) : null; if (!d || !d.nomes.length) { toast("O DXF não saiu: " + ((d && d.avisos[0]) || "o gerador não carregou") + ".", "erro", 9000); return; } if (this._baixar("caderno-alvenaria-estrutural-dxf.zip", Z.zipEscrever(d.arquivos), "application/zip")) toast(d.nomes.length + " folhas em DXF, num arquivo .zip.", "ok", 7000); }
      }
    },
    /* O QUE OS CORTES E AS ELEVAÇÕES MOSTRAM (js/alvcorte.js): a mesma montagem do caderno. Vale o cálculo da tela se o desenho não mudou; senão recalcula com
       os dados guardados desta obra; se eles não bastam (falta o V0, por exemplo), sai a paginação com o graute das pontas, sem o ferro do cálculo.
       Guardado pela assinatura do desenho: a vista se redesenha a cada seleção e não pode pagar o cálculo de novo. */
    _mont: null,
    montagem: function () {
      var C = global.AlvCaderno, A = global.AlvEstrutural; if (!C || !A || !global.AlvUnidades) return null;
      var x = this._x, as = this._assina(), b = this._b || this._carregar(), usa = x && x.r && !x.velho && x.assin === as, ch = as + "|" + JSON.stringify(b) + "|" + this._chave(), g = this._mont; if (g && g.ch === ch && (!usa || g.r === x.r)) return g.d;
      var st = usa ? x.st : estado(), va = usa ? x.va : vaosDe(st), r = null, f = usa ? x.f : null, y = usa ? x : null;
      if (!y) { var l = ler(b); f = l.f; if (!l.ok) { f.ventoAtivo = false; if (l.erros.length > 1) { f = {}; Object.keys(PADRAO).forEach(function (k) { f[k] = PADRAO[k]; }); f.ventoAtivo = false; f.fbkLista = null; } } try { y = rodar(st, va, f, { niveis: this._niveis() }); } catch (e) { y = null; } }
      if (!y || !y.m || !y.m.entrada) return { ok: false, avisos: y ? arr(y.erros) : ["o cálculo parou."], pavs: [] };
      r = C.montar(st, va, { modelo: y.m, resultado: y.r, familia: f.familia }); this._mont = { ch: ch, d: r, r: y.r }; return r;
    },
    /* menu da parede (planta e 3D) */
    itensMenu: function (o) {
      var u = String((o && o.uid) || ""), c = /^edit:/.test(u) ? arr(estado().caixas).filter(function (q) { return q && "edit:" + q.id === u; })[0] : null, self = this; if (!c || c.tipo !== "parede" || c.arco || !(c.graute && c.graute.ativo) || !global.Bim2D || !Bim2D.elevacaoParede) return [];
      return [{ id: "alv-elevacao", rotulo: "Ver a parede como no caderno de montagem", fn: function () { self.elevacao(c.id); } }];
    },
    elevacao: function (id) { var d = this.montagem(), n = ""; arr(d && d.pavs).forEach(function (p) { p.paredes.forEach(function (w) { if (String(w.id) === String(id)) n = w.nome; }); }); this._minimizar(); return global.Bim2D.elevacaoParede(id, n); },
    caderno: function () {
      var x = this._x, em = empresaApp(), ob = obraApp(), cli = ob.clienteNome || ob.cliente || "", C = global.AlvCaderno; if (!x || !x.r || !C) return null;
      return C.gerar(C.montar(x.st, x.va, { modelo: x.m, resultado: x.r, familia: x.f.familia }), { obra: ob.nome || "", local: ob.endereco || ob.local || "", contratante: cli, proprietario: cli, empresa: em.d && em.d.nome ? em.d : "", logo: em.logo || null, responsavel: em.d.responsavel || "", registro: em.d.crea || "", tituloProfissional: em.d.titulo || "", codigo: "EST-ALV", revisao: "R00", formato: (this._b && this._b.folha) || "A1", fundacao: this._fund(), laje: this._laje(), fogo: this._fogo() });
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
