/* =====================================================================
 * hidcadtuboui.js — "TUBOS PELAS LINHAS DO DWG" na tela (fiação do js/hidcadtubo.js; 01/12/2026, noite do fluxo à mão, frente F6).
 *
 * Onde o usuário acha: aba Hidrossanitário › painel Hidrossanitário › "Tubos pelas linhas do DWG".
 * Fluxo: diálogo (sistema, DN, material, altura — água: altura do tubo; esgoto: cota do início + declividade + saída —, e as camadas do desenho
 * vinculado) → "Ver prévia" abre a MESMA prévia do Traçar automático (tubos translúcidos, o cartão com os avisos e o que não virou tubo; Enter cria num
 * lote só, Esc cancela, UM Ctrl+Z desfaz). Em vez de camadas, "Escolher clicando" deixa clicar linhas ou polilinhas na planta (cada clique escolhe a
 * polilinha inteira da mesma camada; clique de novo desfaz; Enter volta ao diálogo).
 * Sem vínculo CAD / sem linhas: a mensagem diz o que fazer (Propriedades › Vínculos CAD).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n) { return global[n] || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function h(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function toast(t, k, ms) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info", ms || 7000); } catch (e) {} }   // hid:ok 7 s de toast
  function numBR(v) { if (v == null) return NaN; var n = Number(String(v).replace(",", ".").trim()); return isFinite(n) ? n : NaN; }
  function brs(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }   // hid:ok formatação

  var SISTEMAS = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"];
  /* o nome da camada que parece ser do sistema (marca já na lista; o usuário confere) */
  var RX_CAMADA = { agua_fria: /(^|[^A-Z])AF([^A-Z]|$)|AGUA.?FRIA|FRIA|HID.*AF|AGUA/i, agua_quente: /(^|[^A-Z])AQ([^A-Z]|$)|QUENTE/i, esgoto: /(^|[^A-Z])ES([^A-Z]|$)|ESGOTO|SANIT/i, ventilacao: /(^|[^A-Z])(VE|VT)([^A-Z]|$)|VENT/i, pluvial: /(^|[^A-Z])(AP|PL)([^A-Z]|$)|PLUV|CALHA/i };
  var PADRAO_ALTURA = { agua_fria: 0.60, agua_quente: 0.60, ventilacao: 2.50 };   // hid:ok alturas de trabalho de partida (m do piso), editáveis no diálogo

  var U = {
    VERSAO: 1, ultimo: null, opc: null, _sel: {}, _selSegs: null, _pickEnter: null, _realceId: null,
    _ctx: function () { var K = dep("HidKitUI"); return K && K._ctx ? K._ctx() : null; },
    _B2: function () { return dep("Bim2D"); },
    /* os níveis (pavimentos) que têm desenho CAD vinculado */
    niveis: function () {
      var b2 = U._B2(); if (!b2 || !b2.niveis || !b2.cadLista) return [];
      var out = []; try { arr(b2.niveis()).forEach(function (n) { if (arr(b2.cadLista(n.id)).length) out.push(n); }); } catch (e) { out = []; }
      return out;
    },
    _nivelPorId: function (id) { return U.niveis().filter(function (n) { return String(n.id) === String(id); })[0] || null; },
    _nivelPadrao: function (lista) {
      var base = null; try { var b = dep("BIM"), cx = b && b._instCtx ? b._instCtx() : null; if (cx && cx.edit && isFinite(+cx.edit.base)) base = +cx.edit.base; } catch (e) {}
      if (base == null || !lista.length) return lista[0] || null;
      var melhor = lista[0], d0 = Infinity; lista.forEach(function (n) { var d = Math.abs((+n.y || 0) - base); if (d < d0) { d0 = d; melhor = n; } });
      return melhor;
    },
    /* as linhas do desenho do nível (coordenadas da planta) */
    segsDoNivel: function (nivelId) { var b2 = U._B2(); if (!b2 || !b2.cadGeometria) return []; try { return arr(b2.cadGeometria(nivelId, true).segs); } catch (e) { return []; } },
    _caixas: function (estado) { var HT = dep("HidCadTubo"); return HT ? HT.caixasDoEstado(estado) : []; },
    _defaults: function (sis) {
      var I = dep("BimInst"), S = I && I.SISTEMAS[sis], M = S && I.MATERIAIS[S.material], uiC = dep("BimInstUI"), cfg = uiC && uiC.cfg;
      var dn = cfg && cfg.sistema === sis && cfg.dn > 0 ? cfg.dn : (M && M.dn ? M.dn : 25);   // hid:ok DN de partida só se o material não diz
      var cota = S && S.gravidade ? -((uiC && uiC.COBRIMENTO != null ? uiC.COBRIMENTO : 0.02) + dn / 2000) : (PADRAO_ALTURA[sis] != null ? PADRAO_ALTURA[sis] : 0.6);   // hid:ok cobrimento de partida e mm → m
      return { dn: dn, cota: cota, material: S ? S.material : "" };
    },

    /* ---------------------------------------------------------------- o diálogo */
    abrir: function (o) {
      o = o || {}; var UIg = global.UI, HT = dep("HidCadTubo"), I = dep("BimInst");
      if (!UIg || !UIg.modal || !HT || !I) { toast("Tubos pelas linhas do DWG: abra o BIM (módulos não carregados).", "aviso"); return null; }
      var c = U._ctx(); if (!c) { toast("Tubos pelas linhas do DWG: abra o modelo 3D (BIM) primeiro.", "aviso"); return null; }
      var niv = U.niveis();
      if (!niv.length) {
        var m0 = "Não há desenho CAD vinculado. Vincule o DWG ou DXF do hidráulico em Propriedades › Vínculos CAD (um por pavimento) e escolha este comando de novo.";
        U.ultimo = { ok: false, motivo: m0 }; status(m0); toast(m0, "aviso", 10000); return null;   // hid:ok 10 s
      }
      var op = U.opc || (U.opc = {});
      var nv = U._nivelPorId(op.nivelId) || U._nivelPadrao(niv); op.nivelId = nv.id;
      var segs = U.segsDoNivel(nv.id);
      if (!segs.length) {
        var m1 = "O desenho vinculado do pavimento " + (nv.nome || nv.id) + " não tem linhas que eu consiga ler. Vincule de novo o DWG ou DXF (Propriedades › Vínculos CAD).";
        U.ultimo = { ok: false, motivo: m1 }; status(m1); toast(m1, "aviso", 10000); return null;   // hid:ok 10 s
      }
      op.sistema = SISTEMAS.indexOf(op.sistema) >= 0 ? op.sistema : "agua_fria";
      var D = U._defaults(op.sistema), S = I.SISTEMAS[op.sistema];
      if (op.dn == null || op.sistemaDn !== op.sistema) { op.dn = D.dn; op.cota = D.cota; op.material = D.material; op.sistemaDn = op.sistema; }
      var cams = HT.camadas(segs), selN = Object.keys(U._sel).length;
      if (!arr(op.camadas).length && !selN) op.camadas = cams.filter(function (q) { return RX_CAMADA[op.sistema].test(q.nome); }).map(function (q) { return q.nome; });
      var caixas = U._caixas(c.estado);
      var optNivel = niv.map(function (n) { return '<option value="' + h(n.id) + '"' + (String(n.id) === String(nv.id) ? " selected" : "") + ">" + h(n.nome || n.id) + "</option>"; }).join("");
      var optSis = SISTEMAS.map(function (s) { return '<option value="' + s + '"' + (s === op.sistema ? " selected" : "") + ">" + h(I.SISTEMAS[s].nome) + "</option>"; }).join("");
      var optMat = S.materiais.map(function (m) { return '<option value="' + m + '"' + (m === op.material ? " selected" : "") + ">" + h(I.MATERIAIS[m] && I.MATERIAIS[m].nome ? I.MATERIAIS[m].nome : m) + "</option>"; }).join("");
      var optSaida = '<option value="auto">Automática: a ponta mais perto de caixa ou ralo' + (caixas.length ? " (" + caixas.length + " no projeto)" : " (não há caixa no projeto)") + "</option>" +
        '<option value="ponto"' + (op.saidaModo === "ponto" ? " selected" : "") + ">Digitar o ponto de saída (x; y, em metros da planta)</option>";
      var linhasCam = cams.map(function (q, i) {
        var marca = arr(op.camadas).indexOf(q.nome) >= 0;
        return '<label style="display:flex;gap:6px;align-items:center;margin:0 0 2px"><input type="checkbox" data-hct-cam="' + h(q.nome) + '"' + (marca && !selN ? " checked" : "") + (selN ? " disabled" : "") + "> <b>" + h(q.nome) + "</b> <span class=\"muted\">" + q.n + " linha" + (q.n > 1 ? "s" : "") + ", " + brs(q.comprimento, 1) + " m</span></label>";
      }).join("");
      var html = '<div id="hct" style="font-size:13px">' +
        '<p class="muted" style="margin:0 0 8px">O hidráulico desenhado em 2D no DWG vira tubo ligado no modelo: o que está a até 2 cm junta, as linhas ficam em 45° e 90° (até 3° de erro) e o resto aparece na lista do que não virou tubo.</p>' +
        (o.erro ? '<div style="border:1px solid var(--aviso,#c80);border-radius:10px;padding:6px 10px;margin-bottom:8px">' + h(o.erro) + "</div>" : "") +
        '<div style="display:grid;grid-template-columns:150px 1fr;gap:6px 8px;align-items:center;margin-bottom:8px">' +
        (niv.length > 1 ? '<label>Pavimento</label><select id="hct-nivel">' + optNivel + "</select>" : "") +
        '<label>Sistema</label><select id="hct-sis">' + optSis + "</select>" +
        '<label>DN (mm)</label><input id="hct-dn" inputmode="decimal" value="' + h(String(op.dn).replace(".", ",")) + '">' +
        '<label>Material</label><select id="hct-mat">' + optMat + "</select>" +
        '<label id="hct-cota-r">' + (S.gravidade ? "Cota do início (m do piso)" : "Altura do tubo (m do piso)") + '</label><input id="hct-cota" inputmode="decimal" value="' + h(String(Math.round(op.cota * 1000) / 1000).replace(".", ",")) + '">' +
        '<label class="hct-g"' + (S.gravidade ? "" : ' style="display:none"') + ">Declividade (%)</label><input class=\"hct-g\" id=\"hct-decl\" inputmode=\"decimal\" placeholder=\"mínima do DN\" value=\"" + h(op.declividade ? String(op.declividade).replace(".", ",") : "") + '"' + (S.gravidade ? "" : ' style="display:none"') + ">" +
        '<label class="hct-g"' + (S.gravidade ? "" : ' style="display:none"') + ">Saída do esgoto</label><span class=\"hct-g\"" + (S.gravidade ? "" : ' style="display:none"') + '><select id="hct-saida">' + optSaida + '</select> <input id="hct-saida-xy" placeholder="x; y" style="width:110px' + (op.saidaModo === "ponto" ? "" : ";display:none") + '" value="' + h(op.saidaTxt || "") + '"></span>' +
        "</div>" +
        '<div style="margin:6px 0 4px"><b>Linhas do desenho</b></div>' +
        (selN ? '<div style="margin-bottom:6px">Usando as <b>' + (U._selSegs ? U._selSegs.length : 0) + " linhas escolhidas na planta</b> (" + selN + " polilinha" + (selN > 1 ? "s" : "") + "). <a href=\"#\" id=\"hct-limpar\">Voltar às camadas</a></div>" : "") +
        '<div id="hct-cams" style="max-height:170px;overflow:auto;border:1px solid var(--linha,#ccc);border-radius:8px;padding:6px 8px">' + linhasCam + "</div>" +
        '<div style="margin-top:6px"><button type="button" id="hct-clicar">Escolher clicando na planta</button> <span class="muted" style="font-size:12px">clique linhas ou polilinhas do desenho; Enter volta aqui</span></div>' +
        "</div>";
      var bg = UIg.modal("Tubos pelas linhas do DWG", html, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { U._guardar(); UIg.fecharModal(); U._limparRealce(); } },
        { texto: "Ver prévia", classe: "primary", onClick: function () { U._guardar(); UIg.fecharModal(); U.previa(); } }
      ]);
      /* os ganchos do diálogo */
      var q = function (id) { return document.getElementById(id); };
      if (q("hct-sis")) q("hct-sis").addEventListener("change", function () { U._guardar(); U.opc.sistemaDn = null; U.opc.camadas = []; U.opc.declividade = ""; UIg.fecharModal(); U.abrir(); });
      if (q("hct-nivel")) q("hct-nivel").addEventListener("change", function () { U._guardar(); U._sel = {}; U._selSegs = null; U._limparRealce(); U.opc.camadas = []; UIg.fecharModal(); U.abrir(); });
      if (q("hct-saida")) q("hct-saida").addEventListener("change", function () { var xy = q("hct-saida-xy"); if (xy) xy.style.display = q("hct-saida").value === "ponto" ? "" : "none"; });
      if (q("hct-limpar")) q("hct-limpar").addEventListener("click", function (ev) { ev.preventDefault(); U._guardar(); U._sel = {}; U._selSegs = null; U._limparRealce(); U.opc.camadas = []; UIg.fecharModal(); U.abrir(); });
      if (q("hct-clicar")) q("hct-clicar").addEventListener("click", function () { U._guardar(); UIg.fecharModal(); U.escolherClicando(); });
      return bg;
    },
    /* o que está no diálogo vai para U.opc (e vale na próxima vez) */
    _guardar: function () {
      var op = U.opc || (U.opc = {}), q = function (id) { return document.getElementById(id); };
      if (!q("hct")) return;
      if (q("hct-nivel")) op.nivelId = q("hct-nivel").value;
      if (q("hct-sis")) op.sistema = q("hct-sis").value;
      if (q("hct-dn")) op.dn = numBR(q("hct-dn").value);
      if (q("hct-mat")) op.material = q("hct-mat").value;
      if (q("hct-cota")) op.cota = numBR(q("hct-cota").value);
      if (q("hct-decl")) { var d = numBR(q("hct-decl").value); op.declividade = isFinite(d) ? d : ""; }
      if (q("hct-saida")) op.saidaModo = q("hct-saida").value;
      if (q("hct-saida-xy")) op.saidaTxt = q("hct-saida-xy").value;
      if (q("hct-cams") && !Object.keys(U._sel).length) op.camadas = [].slice.call(document.querySelectorAll("#hct-cams [data-hct-cam]")).filter(function (e) { return e.checked; }).map(function (e) { return e.getAttribute("data-hct-cam"); });
    },

    /* ---------------------------------------------------------------- o clique nas linhas (planta 2D) */
    _plantaDoNivel: function (nivelId) {
      var b2 = U._B2(), U2 = dep("BimInstUI"), id = null;
      if (!b2 || !b2.def) return null;
      try { var a = U2 && U2._vistaAtiva ? U2._vistaAtiva() : null; if (a && a.tipo === "2d") { var d = b2.def(a.id); if (d && d.tipo === "planta" && d.nivel && String(d.nivel.id) === String(nivelId) && b2._cache && b2._cache[a.id]) id = a.id; } } catch (e) {}
      if (!id && b2._cache) Object.keys(b2._cache).forEach(function (k) { if (id) return; var d = null; try { d = b2.def(k); } catch (e) {} if (d && d.tipo === "planta" && d.nivel && String(d.nivel.id) === String(nivelId)) id = k; });
      return id;
    },
    escolherClicando: function () {
      var b2 = U._B2(), HT = dep("HidCadTubo"), op = U.opc || {}, nv = U._nivelPorId(op.nivelId);
      if (!b2 || !b2.escolherLinhasCad || !HT || !nv) return false;
      var pid = U._plantaDoNivel(nv.id);
      if (!pid) { var m = "Para clicar nas linhas, abra a planta (vista 2D) do pavimento " + (nv.nome || nv.id) + " com o desenho CAD à vista e use o botão de novo. (Dá para usar as camadas sem a planta.)"; toast(m, "aviso", 10000); status(m); U.abrir({ erro: m }); return false; }   // hid:ok 10 s
      var segs = U.segsDoNivel(nv.id);
      var tol = function () { var c = b2._cache[pid], r = 0.1; try { var mm = c.svg.getScreenCTM(); if (mm && mm.a) r = Math.max(0.02, 12 / Math.abs(mm.a)); } catch (e) {} return r; };   // hid:ok 12 px de alcance do clique; piso de 2 cm
      var resumo = function () {
        var n = Object.keys(U._sel).length, ls = U._selSegs ? U._selSegs.length : 0, comp = 0;
        arr(U._selSegs).forEach(function (s) { comp += Math.sqrt(Math.pow(s.x2 - s.x1, 2) + Math.pow(s.y2 - s.y1, 2)); });
        status(n ? n + " polilinha" + (n > 1 ? "s" : "") + " (" + ls + " linhas, " + brs(comp, 2) + " m) escolhida" + (n > 1 ? "s" : "") + ". Clique mais linhas (clicar de novo numa escolhida tira). Enter volta ao diálogo; Esc cancela." : "Clique uma linha ou polilinha do desenho do hidráulico. Enter volta ao diálogo; Esc cancela.");
      };
      var refazer = function () {
        var idx = []; Object.keys(U._sel).forEach(function (k) { U._sel[k].forEach(function (i) { if (idx.indexOf(i) < 0) idx.push(i); }); });
        U._selSegs = idx.sort(function (a, b) { return a - b; }).map(function (i) { return segs[i]; });
        U._realce(pid, U._selSegs);
      };
      b2.escolherLinhasCad(pid, function (p) {
        var r = HT.polilinhaEm(segs, p, tol());
        if (!r) { status("Nenhuma linha do desenho perto do clique. Clique em cima de uma linha do hidráulico."); return; }
        var chave = r.camada + "#" + Math.min.apply(null, r.indices);
        if (U._sel[chave]) delete U._sel[chave]; else U._sel[chave] = r.indices;
        refazer(); resumo();
      });
      if (U._pickEnter) document.removeEventListener("keydown", U._pickEnter, true);
      U._pickEnter = function (ev) {
        if (ev.key === "Enter" && b2._pick && b2._pick.modo === "linhas") {
          ev.preventDefault(); ev.stopPropagation(); b2.cancelarTraco(true);
          document.removeEventListener("keydown", U._pickEnter, true); U._pickEnter = null;
          U.abrir();
        } else if (ev.key === "Escape") { document.removeEventListener("keydown", U._pickEnter, true); U._pickEnter = null; U._sel = {}; U._selSegs = null; U._limparRealce(); }
      };
      document.addEventListener("keydown", U._pickEnter, true);
      refazer(); resumo();
      return true;
    },
    /* realça as linhas escolhidas na planta (um grupo SVG próprio; some ao cancelar/aplicar) */
    _realce: function (pid, segs) {
      var b2 = U._B2(), c = b2 && b2._cache ? b2._cache[pid] : null; if (!c || !c.svg) return;
      var NS = "http://www.w3.org/2000/svg", g = c.svg.querySelector("g.d2-cadsel");
      if (!g) { g = document.createElementNS(NS, "g"); g.setAttribute("class", "d2-cadsel"); g.setAttribute("pointer-events", "none"); c.svg.appendChild(g); }
      while (g.firstChild) g.removeChild(g.firstChild);
      arr(segs).forEach(function (s) {
        var ln = document.createElementNS(NS, "line");
        ln.setAttribute("x1", s.x1); ln.setAttribute("y1", s.y1); ln.setAttribute("x2", s.x2); ln.setAttribute("y2", s.y2);
        ln.setAttribute("stroke", "#e6007e"); ln.setAttribute("stroke-width", "3"); ln.setAttribute("vector-effect", "non-scaling-stroke"); g.appendChild(ln);
      });
      U._realceId = pid;
    },
    _limparRealce: function () {
      var b2 = U._B2(), c = b2 && b2._cache && U._realceId ? b2._cache[U._realceId] : null;
      if (c && c.svg) { var g = c.svg.querySelector("g.d2-cadsel"); if (g && g.parentNode) g.parentNode.removeChild(g); }
      U._realceId = null;
    },

    /* ---------------------------------------------------------------- a prévia */
    /* os parâmetros do motor, lidos de U.opc (o diálogo já gravou) → { erro } ou { o, segs, nv } */
    _parametros: function (c) {
      var op = U.opc || {}, nv = U._nivelPorId(op.nivelId); if (!nv) return { erro: "Escolha o pavimento." };
      var segsTodos = U.segsDoNivel(nv.id), selN = Object.keys(U._sel).length;
      var segs = selN && U._selSegs && U._selSegs.length ? U._selSegs : segsTodos, cam = selN ? [] : arr(op.camadas);
      if (!selN && !cam.length) return { erro: "Marque ao menos uma camada do desenho (ou escolha as linhas clicando na planta)." };
      if (!isFinite(op.dn) || !(op.dn > 0)) return { erro: "Informe o DN (mm)." };
      if (!isFinite(op.cota)) return { erro: "Informe a " + (dep("BimInst").SISTEMAS[op.sistema].gravidade ? "cota do início" : "altura do tubo") + " em metros." };
      var base = +nv.y || 0, o = { sistema: op.sistema, dn: op.dn, material: op.material, cota: base + op.cota, camadas: cam, caixas: U._caixas(c.estado), prefixo: "cad" };
      if (isFinite(op.declividade) && op.declividade > 0) o.declividade = op.declividade;
      if (op.saidaModo === "ponto") {
        var m = String(op.saidaTxt || "").split(/[;\s]+/).filter(Boolean).map(numBR);
        if (m.length < 2 || !isFinite(m[0]) || !isFinite(m[1])) return { erro: "Digite o ponto de saída como \"x; y\" em metros (as coordenadas da planta)." };
        o.saida = { x: m[0], y: m[1] };
      }
      return { o: o, segs: segs, nv: nv };
    },
    previa: function () {
      var c = U._ctx(), HT = dep("HidCadTubo"), E = dep("HidEditarUI");
      if (!c || !HT) { toast("Tubos pelas linhas do DWG: abra o BIM.", "aviso"); return null; }
      var pr = U._parametros(c); if (pr.erro) { U.ultimo = { ok: false, motivo: pr.erro }; U.abrir({ erro: pr.erro }); return null; }
      try { pr.o.ops = global.BIM && global.BIM.editarOps ? global.BIM.editarOps() : []; } catch (eO) {}   /* o histórico: o id de um tubo apagado não volta */
      pr.o.avaliarFam = c.avaliarFam;   /* as louças: o tubo novo não liga em cima de um ponto de aparelho */
      var r = HT.criar(c.estado, pr.segs, pr.o); U.ultimo = r;
      /* PAVIMENTO DA PEÇA (rodada 3, A5/A6): vale o pavimento ESCOLHIDO no diálogo, não o da planta aberta — e só se a cota do tubo cai na faixa dele (senão, nada) */
      try { var HPv = dep("HidPavimentos"), Ln = global.BimEdit && global.BimEdit.niveisAtuais ? global.BimEdit.niveisAtuais() : []; if (HPv && HPv.carimbar && r && r.ok && pr.nv) arr(r.ops).forEach(function (op) { HPv.carimbar(op, pr.nv.id, c.estado, Ln); }); } catch (eNv) { /* sem a marca: a peça fica como sempre */ }
      r.avisos = arr(r.avisos).slice();
      arr(r.naoVirou).slice(0, 6).forEach(function (n) { r.avisos.push("Não virou tubo" + (n.a ? " (em " + brs(n.a.x, 2) + "; " + brs(n.a.y, 2) + ")" : "") + ": " + n.texto + "."); });   // hid:ok mostra até 6 linhas
      if (arr(r.naoVirou).length > 6) r.avisos.push("… e mais " + (r.naoVirou.length - 6) + " linha(s) que não viraram tubo.");   // hid:ok
      if (!r.ok) { var msg = "Tubos pelas linhas do DWG: " + r.motivo; status(msg); toast(msg, "aviso", 10000); U.abrir({ erro: r.motivo + (arr(r.naoVirou).length ? " (" + r.naoVirou.length + " linha(s) ficaram de fora: " + r.naoVirou[0].texto + ")" : "") }); return null; }   // hid:ok 10 s
      var P = E && E._abrir ? E._abrir(c, "Tubos pelas linhas do DWG", function () { return r; }, 1) : null;
      if (!P) { toast("Tubos pelas linhas do DWG: a prévia do hidro não carregou.", "aviso"); return null; }
      U._limparRealce(); U._sel = {}; U._selSegs = null;
      return P;
    },

    /* ---------------------------------------------------------------- a fita */
    registrar: function (reg, R) {
      R = R || global.BimRibbon; if (!R || !reg) return false;
      var ID = "hid-cad-tubo";
      if (!(R.comando && R.comando(ID))) try {
        R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [
          { id: ID, rotulo: "Tubos pelas\nlinhas do DWG", icone: "grade", grande: true,
            dica: "O hidráulico desenhado em 2D no DWG vinculado vira tubo ligado no modelo: escolha o sistema, o DN e a altura (esgoto: cota do início, declividade e saída) e as camadas — ou clique as linhas na planta. Junta pontas a 2 cm, endireita 45° e 90°, o tê e o joelho saem sozinhos, a ponta que cai no tubo que já existe (mesmo sistema, até 5 cm) liga nele — no meio, o existente é dividido sem luva — e o que não virou tubo ou não ligou vem listado com o motivo. Prévia, Enter cria, um Ctrl+Z desfaz." }
        ]);
      } catch (e) {}
      reg[ID] = function () { U.abrir(); return true; };
      try { var BD = global.BimDisciplinas; if (BD && BD.declarar) BD.declarar([ID], "hidraulica"); } catch (eD) {}
      return true;
    },
    _registrarTarde: function () {
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || (R.comando && R.comando("hid-cad-tubo"))) return false;
        var reg = {}; U.registrar(reg, R); Cm.registrar(reg);
        var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita();
        return true;
      } catch (e) { return false; }
    }
  };
  /* o gancho no projeto inteligente (sem editar o js/hidkitui.js): o registrar dele chama o meu */
  (function embrulhar() {
    var K = global.HidKitUI; if (!K || K._hidCadTuboEmbrulho) return;
    K._hidCadTuboEmbrulho = true;
    var origR = K.registrar;
    if (typeof origR === "function") K.registrar = function (reg, R) { var r = origR.apply(this, arguments); try { U.registrar(reg, R); } catch (e) {} return r; };
  })();
  global.HidCadTuboUI = U;
  if (global.document && global.setTimeout) global.setTimeout(function () { U._registrarTarde(); }, 0);
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
