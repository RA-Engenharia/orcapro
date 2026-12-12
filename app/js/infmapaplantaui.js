/* =====================================================================
 * infmapaplantaui.js — A TELA DO MAPA DE FUNDO NA PLANTA BAIXA (NativBIM Infra, 05/12/2026; prévia `?previa=modelador`). O motor é o js/infmapaplanta.js (puro).
 *
 * O QUE FAZ: com o botão "Mapa de fundo" da barra de baixo da planta (ou "Fundo: Satélite" nas Propriedades da vista), a foto de satélite da Esri entra como
 * <image> DENTRO do SVG da planta, embaixo de tudo (logo depois do papel), girada pelo norte da obra e na escala do desenho. Tudo o que a planta desenha por cima
 * (paredes, a Linha de divisa, a Cerca) continua clicável e os cliques da ferramenta armada caem no lugar certo sobre a foto: a planta entrega o ponto em metros
 * da obra, que é o mesmo quadro da foto (nada de conta extra no clique).
 *   · transparência ajustável (a faixa na barra e o campo nas Propriedades); grava por obra, só o parâmetro (a FOTO não é gravada: os termos de guarda da Esri
 *     não foram conferidos);
 *   · nitidez pelo zoom: ao aproximar/afastar a vista a tela pede o nível certo (z16 a z19), em lotes de até 48 blocos, e junta os blocos num mosaico só (sem emenda);
 *   · a atribuição da Esri fica visível sobre a planta; sem georreferência da obra, uma linha diz onde localizar.
 * ⚠ O SVG da planta é refeito a cada redesenho (innerHTML): por isso `aplicar` roda no fim de cada redesenho e no fim de cada mudança de viewBox (ganchos em
 *   js/bim2dui.js) e re-insere a imagem a partir do mosaico em memória — sem pedir a rede de novo.
 * FOLHA E PDF (06/12/2026): a vista da folha (js/bimfolhaui.js `desenho`) leva a foto quando o "Mapa de fundo" está ligado na planta (ou a opção "Na folha/PDF" manda), na resolução do PAPEL (escala x dpi, com tetos —
 *   InfMapaPlanta.resolucaoFolha), alinhada aos eixos do desenho e com a atribuição da Esri no pé da vista. O DXF continua sem a foto (é referência de traçado).
 * ⚠ A coordenada sai deste aparelho só como z/x/y de bloco para o servidor da RA (rota /ia/geo/imagem, licença ativa).
 * ===================================================================== */
(function (global) {
  "use strict";
  var SVGNS = "http://www.w3.org/2000/svg";
  function M() { return global.InfMapaPlanta || null; }
  function B2() { return global.Bim2D || null; }
  function B() { return global.BIM || null; }
  function txt(v) { return v == null ? "" : String(v); }
  function toast(t, tipo) { try { if (global.UI && global.UI.toast) global.UI.toast(t, tipo || "info"); } catch (e) {} }
  function estadoObra() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }

  var Tiles = {}, ordemTiles = [], TILES_MAX = 1200;   // z/x/y → { img } (só na sessão)
  var Planos = {};   // id da vista → { plano, url, ocupado, seq, falha, msg }
  var Agenda = {};   // id → timer do pedido pelo zoom
  var _st = null, _stObra = null;

  /* ---------------------------------------------------------- rede (a mesma do mapa do terreno) */
  function post(rota, corpo) {
    var G = global.Gestao;
    if (G && G._icarGeoPost) return G._icarGeoPost(rota, corpo);
    var back = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041", chave = (global.Licenca && global.Licenca.chave) ? global.Licenca.chave() : "";
    return global.fetch(back + rota, { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": chave }, body: JSON.stringify(corpo || {}) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j || {} }; }, function () { return { s: r.status, j: {} }; }); }, function () { return { s: 0, j: { error: "sem conexão" } }; });
  }
  function chaveT(t) { return t.z + "/" + t.x + "/" + t.y; }
  function guardarTile(t, img) { var k = chaveT(t); if (!Tiles[k]) ordemTiles.push(k); Tiles[k] = { img: img }; while (ordemTiles.length > TILES_MAX) delete Tiles[ordemTiles.shift()]; }
  function decodificar(jpg, doc) {
    return new Promise(function (res) { if (!jpg) { res(null); return; } var im = new (doc && doc.defaultView && doc.defaultView.Image ? doc.defaultView.Image : global.Image)(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = "data:image/jpeg;base64," + jpg; });
  }
  /* baixa os blocos que faltam, um lote depois do outro. Devolve { baixados, falhas, motivo?, licenca? } */
  function baixar(plano, seq, id, doc) {
    var falta = plano.tiles.filter(function (t) { return !Tiles[chaveT(t)]; }), res = { baixados: 0, falhas: 0, motivo: null, licenca: false, semChave: false };
    var lotes = []; for (var i = 0; i < falta.length; i += M().LIM.lote) lotes.push(falta.slice(i, i + M().LIM.lote));
    function proximo(n) {
      if (n >= lotes.length) return Promise.resolve(res);
      if (Planos[id] && Planos[id].seq !== seq) return Promise.resolve(res);
      var lote = lotes[n];
      return post("/ia/geo/imagem", { tiles: lote.map(function (t) { return { z: t.z, x: t.x, y: t.y }; }) }).then(function (x) {
        if (Planos[id] && Planos[id].seq !== seq) return res;
        if (x.s === 503 && x.j && x.j.semChave) { res.motivo = "falta a chave da Esri no servidor da RA"; res.semChave = true; return res; }
        if (x.s === 403) { res.motivo = "a foto de satélite exige a licença do OrçaPRO ativa neste programa"; res.licenca = true; return res; }
        if (x.s === 0) { res.motivo = "sem conexão com o servidor da RA"; return res; }
        if (x.s !== 200 || !x.j || !x.j.tiles) { res.motivo = (x.j && x.j.error) ? String(x.j.error).slice(0, 120) : "o servidor respondeu " + x.s; return res; }
        return Promise.all(x.j.tiles.map(function (r) { return decodificar(r && r.jpg, doc); })).then(function (ims) {
          ims.forEach(function (im, ii) { if (im) { guardarTile(lote[ii], im); res.baixados++; } else res.falhas++; });
          return proximo(n + 1);
        });
      });
    }
    return proximo(0);
  }
  /* o mosaico do plano numa imagem só (⚠ uma imagem por plano: bloco solto girado deixa emenda de 1 px entre eles) */
  function mosaico(plano, doc) {
    var cvs = doc.createElement("canvas"); cvs.width = plano.w; cvs.height = plano.h;
    var c = cvs.getContext("2d"), ok = 0; c.fillStyle = "#3b4a35"; c.fillRect(0, 0, plano.w, plano.h);
    plano.tiles.forEach(function (t) { var e = Tiles[chaveT(t)]; if (e && e.img) { try { c.drawImage(e.img, (t.x - plano.x0) * 256, (t.y - plano.y0) * 256, 256, 256); ok++; } catch (eD) {} } });
    var url = null; try { url = ok ? cvs.toDataURL("image/jpeg", 0.88) : null; } catch (eU) { url = null; }
    return { url: url, ok: ok, de: plano.tiles.length };
  }

  /* ---------------------------------------------------------- o que fica gravado (por obra) */
  function chave() { var b = B2(); return "orcapro:inf:mapaplanta:" + ((b && b._cfg && b._cfg.obraKey) || "geral"); }
  function estado() {
    var k = chave(); if (_st && _stObra === k) return _st;
    var o = null; try { o = JSON.parse(global.localStorage.getItem(k) || "null"); } catch (e) { o = null; }
    _st = M() ? M().normalizar(o) : { ligado: {}, opacidade: 0.75 }; _stObra = k; return _st;
  }
  function gravar() { try { global.localStorage.setItem(chave(), JSON.stringify(estado())); } catch (e) {} }

  /* ---------------------------------------------------------- a imagem dentro do SVG da planta */
  function planta(id) { var P = B2(), d = P && P.def ? P.def(id) : null; return d && d.tipo === "planta" ? d : null; }
  function caixaVisivel(c) {
    /* o que a tela mostra de fato: o viewBox é "meet" dentro do elemento — a área visível é maior que o viewBox num dos lados */
    var vb = c.vb || c.vbTotal; if (!vb || !c.svg) return null;
    var r = c.svg.getBoundingClientRect ? c.svg.getBoundingClientRect() : null, W = r && r.width > 20 ? r.width : 0, H = r && r.height > 20 ? r.height : 0;
    if (!W || !H) return { caixa: M().caixaDeViewBox(vb), mPorPx: vb.w / 900 };
    var esc = Math.min(W / vb.w, H / vb.h), vw = W / esc, vh = H / esc, cx = vb.x + vb.w / 2, cz = vb.y + vb.h / 2;
    return { caixa: { x0: cx - vw / 2, z0: cz - vh / 2, x1: cx + vw / 2, z1: cz + vh / 2 }, mPorPx: 1 / esc };
  }
  function recadoEl(c, texto, aviso) {
    var doc = c.el.ownerDocument, el = c.el.querySelector("[data-inf-mapa-recado]");
    if (!texto) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
    if (!el) {
      el = doc.createElement("div"); el.setAttribute("data-inf-mapa-recado", "1");
      el.style.cssText = "position:absolute;left:6px;bottom:6px;z-index:5;max-width:min(560px,70%);padding:3px 8px;border-radius:4px;font:11px/1.35 system-ui,sans-serif;pointer-events:none;";
      if (!/absolute|relative|fixed/.test(global.getComputedStyle ? global.getComputedStyle(c.el).position : "")) c.el.style.position = "relative";
      c.el.appendChild(el);
    }
    el.style.background = aviso ? "rgba(255,244,224,.96)" : "rgba(255,255,255,.88)"; el.style.color = aviso ? "#5c3500" : "#334155"; el.style.border = "1px solid " + (aviso ? "#e0a64a" : "#cbd5e1");
    el.textContent = texto;
  }
  function tirar(c) {
    if (!c || !c.svg) return;
    var g = c.svg.querySelector("[data-inf-mapa-fundo]"); if (g && g.parentNode) g.parentNode.removeChild(g);
    recadoEl(c, null);
  }
  function inserir(c, P) {
    var doc = c.svg.ownerDocument, g = c.svg.querySelector("[data-inf-mapa-fundo]");
    if (g && g.parentNode) g.parentNode.removeChild(g);
    g = doc.createElementNS(SVGNS, "g"); g.setAttribute("data-inf-mapa-fundo", "1"); g.setAttribute("pointer-events", "none"); g.setAttribute("class", "inf-mapa-fundo");
    var im = doc.createElementNS(SVGNS, "image");
    im.setAttribute("href", P.url); im.setAttributeNS("http://www.w3.org/1999/xlink", "href", P.url);
    im.setAttribute("x", "0"); im.setAttribute("y", "0"); im.setAttribute("width", String(P.plano.w)); im.setAttribute("height", String(P.plano.h));
    im.setAttribute("preserveAspectRatio", "none"); im.setAttribute("transform", M().transformSvg(P.plano.matriz)); im.setAttribute("opacity", String(estado().opacidade));
    g.appendChild(im);
    /* logo depois do papel branco: embaixo de tudo o que a planta desenha */
    var papel = c.svg.querySelector(".d2-papel");
    if (papel && papel.parentNode === c.svg) c.svg.insertBefore(g, papel.nextSibling); else c.svg.insertBefore(g, c.svg.firstChild ? c.svg.firstChild.nextSibling : null);
    var rot = "Mapa de fundo (satélite) · z" + P.plano.z + " · " + String(P.plano.resolucao_m).replace(".", ",") + " m/px · " + M().ATRIBUICAO;
    recadoEl(c, rot + (P.plano.aviso ? " — " + P.plano.aviso : ""), !!P.plano.aviso);
  }

  /* ---------------------------------------------------------- A FOLHA E O PDF (06/12/2026) */
  var FundoFolha = {}, FolhaFalha = {}, FolhaOcupada = {};   // chave → { uri, z, dpi, ... } · falha recente · pedido em andamento
  function chaveFolha(id, vb, escala) { var r = function (v) { return Math.round(v * 100) / 100; }; return id + "|" + [vb.x, vb.y, vb.w, vb.h].map(r).join(",") + "|" + escala + "|" + estado().opacidade; }
  /* a folha leva o mapa? a opção "Na folha/PDF" (s.folha: true/false) manda; sem ela, ACOMPANHA a vista (ligado = leva) */
  function usarNaFolha(id) { var s = estado(); if (!planta(id)) return false; return s.folha === true || s.folha === false ? s.folha : !!s.ligado[id]; }
  /* o raster da folha: mosaico → canvas alinhado aos eixos do desenho, com a transparência assada sobre o branco do papel */
  function rasterFolha(plano, caixa, mPorPx, pxW, pxH, opac, doc) {
    var mos = doc.createElement("canvas"); mos.width = plano.w; mos.height = plano.h;
    var cm = mos.getContext("2d"), ok = 0; cm.fillStyle = "#3b4a35"; cm.fillRect(0, 0, plano.w, plano.h);
    plano.tiles.forEach(function (t) { var e = Tiles[chaveT(t)]; if (e && e.img) { try { cm.drawImage(e.img, (t.x - plano.x0) * 256, (t.y - plano.y0) * 256, 256, 256); ok++; } catch (eD) {} } });
    if (!ok) return { url: null, ok: 0, de: plano.tiles.length };
    var cvs = doc.createElement("canvas"); cvs.width = pxW; cvs.height = pxH;
    var c = cvs.getContext("2d"); c.fillStyle = "#ffffff"; c.fillRect(0, 0, pxW, pxH); c.globalAlpha = opac;
    try { c.imageSmoothingQuality = "high"; } catch (eQ) {}
    var T = M().matrizParaRaster(plano.matriz, caixa, mPorPx); c.setTransform(T[0], T[1], T[2], T[3], T[4], T[5]); c.drawImage(mos, 0, 0);
    var url = null; try { url = cvs.toDataURL("image/jpeg", 0.9); } catch (eU) { url = null; }
    return { url: url, ok: ok, de: plano.tiles.length };
  }
  function repintarFolhas(id) {
    var BF = global.BimFolhaUI; if (!BF) return;
    try { if (BF._esquecerDesenhos) BF._esquecerDesenhos(id); } catch (e1) {}
    try { if (BF._telas && BF.pintar) Object.keys(BF._telas).forEach(function (k) { try { BF.pintar(k); } catch (e2) {} }); } catch (e3) {}
  }

  var UI = {
    ativo: previa,
    estado: estado,
    _planos: Planos,
    _tiles: function () { return Tiles; },
    ligado: function (id) { return !!estado().ligado[id]; },
    opacidade: function () { return estado().opacidade; },
    geo: function () { var T = global.BimTerrenoUI; return M().geoDaObra(estadoObra(), T && T.localObra ? T.localObra() : null); },
    /* liga/desliga o mapa de fundo da vista `id` (uma planta). Sem georreferência: o recado, e nada liga. */
    alternar: function (id, ligar) {
      var P = planta(id); if (!P) { toast("O mapa de fundo vale na planta baixa.", "aviso"); return false; }
      var s = estado(), novo = ligar == null ? !s.ligado[id] : !!ligar;
      if (novo && !this.geo()) { toast(M().MSG_SEM_GEO, "aviso"); this._recado(id, M().MSG_SEM_GEO, true); this.pintarBarras(); return false; }
      if (novo) s.ligado[id] = true; else delete s.ligado[id];
      gravar(); this.pintarBarras();
      var c = B2() && B2()._cache[id];
      if (novo) { delete Planos[id]; this.aplicar(id); } else if (c) { if (Planos[id]) Planos[id].seq++; tirar(c); }
      try { var MVp = global.BimModeloVista; if (MVp && MVp._repintarProps) MVp._repintarProps(); } catch (eRp) {}
      return novo;
    },
    mudarOpacidade: function (valor) {
      var o = Number(String(valor).replace(",", ".")); if (!isFinite(o)) return false;
      estado().opacidade = Math.max(0.1, Math.min(1, o)); gravar();
      var P = B2(), cache = P && P._cache;
      if (cache) Object.keys(cache).forEach(function (k) { var c = cache[k], im = c && c.svg ? c.svg.querySelector("[data-inf-mapa-fundo] image") : null; if (im) im.setAttribute("opacity", String(estado().opacidade)); });
      this.pintarBarras();
      return true;
    },
    _recado: function (id, texto, aviso) { var P = B2(), c = P && P._cache[id]; if (c && c.el) recadoEl(c, texto, aviso); },
    /* Propriedades da vista (js/bimmodelovista.js estenderProps/_mudar0): "Fundo" e "Transparência do mapa" */
    paramsProps: function (id) {
      if (!planta(id) || !previa()) return [];
      var self = this, on = this.ligado(id);
      return [
        { id: "p6:mapa", rotulo: "Fundo", tipo: "lista", valor: on ? "sat" : "", opcoes: [{ id: "", rotulo: "Nenhum" }, { id: "sat", rotulo: "Satélite (Esri)" }] },
        { id: "p6:mapaop", rotulo: "Transparência do mapa", unidade: "%", tipo: "numero", passo: 5, valor: Math.round((1 - estado().opacidade) * 100) }
      ];
    },
    mudarProp: function (id, pid, valor) {
      if (pid === "p6:mapa") { this.alternar(id, valor === "sat"); return true; }
      if (pid === "p6:mapaop") { var t = Number(String(valor).replace(",", ".")); if (isFinite(t)) this.mudarOpacidade(1 - Math.max(0, Math.min(90, t)) / 100); return true; }
      return false;
    },
    /* a barra de baixo (planta): o botão e a faixa de transparência */
    botaoBarra: function (el, ico) {
      var self = this, caixa = el("span", "rv-vb-mapa"); caixa.setAttribute("data-rv-vb2d-mapa", "1"); caixa.style.cssText = "display:inline-flex;align-items:center;gap:4px";
      var b = el("button", "rv-vb"); b.type = "button"; b.setAttribute("data-rv-vb", "mapa-fundo"); b.title = "Mapa de fundo (satélite Esri) embaixo da planta, na posição e no norte da obra: para traçar divisa, limite e cercas pela referência real";
      b.setAttribute("aria-label", b.title); b.setAttribute("aria-pressed", "false");
      b.innerHTML = (ico ? ico("obra", 14) : "") + "<span>Mapa de fundo</span>";
      b.onclick = function (ev) { ev.stopPropagation(); var id = self._idAtivoBarra(); if (id) self.alternar(id); };
      var r = el("input"); r.type = "range"; r.min = "0"; r.max = "90"; r.step = "5"; r.setAttribute("data-rv-vb", "mapa-fundo-op"); r.title = "Transparência do mapa de fundo"; r.setAttribute("aria-label", "Transparência do mapa de fundo");
      r.style.cssText = "width:70px;height:14px"; r.value = String(Math.round((1 - estado().opacidade) * 100));
      r.oninput = function (ev) { ev.stopPropagation(); self.mudarOpacidade(1 - (Number(r.value) || 0) / 100); };
      r.onclick = function (ev) { ev.stopPropagation(); };
      /* "incluir mapa de fundo" na folha e no PDF: acompanha a vista (padrão), sempre ou nunca */
      var sf = el("select", "rv-vb-sel"); sf.style.cssText = "height:20px;font-size:11px;max-width:118px"; sf.setAttribute("data-rv-vb", "mapa-fundo-folha"); sf.title = "Mapa de fundo na folha e no PDF: acompanha a vista (padrão), sempre ou nunca"; sf.setAttribute("aria-label", "Mapa de fundo na folha e no PDF");
      [["vista", "Folha: como a vista"], ["sim", "Folha: com mapa"], ["nao", "Folha: sem mapa"]].forEach(function (o) { var op = el("option"); op.value = o[0]; op.textContent = o[1]; sf.appendChild(op); });
      sf.value = self.opcaoFolha(); sf.onchange = function (ev) { ev.stopPropagation(); self.mudarOpcaoFolha(sf.value); repintarFolhas(self._idAtivoBarra()); }; sf.onclick = function (ev) { ev.stopPropagation(); };
      caixa.appendChild(b); caixa.appendChild(r); caixa.appendChild(sf);
      return caixa;
    },
    _idAtivoBarra: function () { var V = global.BimVistasUI; return V && V._vista2d ? V._vista2d() : null; },
    /* repinta o estado dos botões da barra (a vista ativa) */
    pintarBarras: function () {
      var doc = global.document; if (!doc) return;
      var id = this._idAtivoBarra(), pl = id ? planta(id) : null, on = pl ? this.ligado(id) : false;
      [].forEach.call(doc.querySelectorAll('[data-rv-vb="mapa-fundo"]'), function (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.disabled = !pl; });
      [].forEach.call(doc.querySelectorAll('[data-rv-vb="mapa-fundo-op"]'), function (r) { r.disabled = !pl || !on; r.value = String(Math.round((1 - estado().opacidade) * 100)); });
      [].forEach.call(doc.querySelectorAll('[data-rv-vb="mapa-fundo-folha"]'), function (s) { s.value = UI.opcaoFolha(); });
      [].forEach.call(doc.querySelectorAll("[data-rv-vb2d-mapa]"), function (s) { s.style.display = pl ? "inline-flex" : "none"; });
    },

    /* ----------------------------------------------- aplicar na planta (a cada redesenho e a cada zoom) */
    aplicar: function (id) { var r = this._aplicarFundo(id); try { this._hachura(id); } catch (eH) {} return r; },
    /* ÁREAS REINTERPOLADAS NA PLANTA (js/infrelevomata.js): cada ponto do Terreno pelo mapa guarda a origem (`o`: r = reinterpolado sob mata, l = leito/margem forçado, e = eixo do leito).
       ⚠ Só CONTORNO tracejado fino + preenchimento ≤ 12 % (união das células em polígonos de borda suave; sem os quadrados opacos de 30 m que tampavam a foto e as curvas).
       Padrão DESLIGADO (caixa do Terreno pelo mapa). Por cima da foto e por baixo do desenho; só na tela, como a foto. */
    _hachura: function (id) {
      var P = B2(), c = P && P._cache ? P._cache[id] : null; if (!c || !c.svg) return false;
      var velho = c.svg.querySelector("[data-inf-mata]"); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
      if (!planta(id)) return false;
      var U = global.InfMapaUI, ligado = !!(U && U.veg && U.veg().hachura === true); if (!ligado) return false;
      var RM = global.InfRelevoMata; if (!RM || !RM.contornos) return false;
      var st = estadoObra(), topos = st && st.terreno && st.terreno.topos ? st.terreno.topos : [], doc = c.svg.ownerDocument, g = null, n = 0;
      function caminho(L, fecha) { return "M" + L.map(function (q) { return (Math.round(q.x * 100) / 100) + " " + (Math.round(q.z * 100) / 100); }).join("L") + (fecha ? "Z" : ""); }
      function elemento(d, fill, fop, stroke, sw, tracejado) {
        var e = doc.createElementNS(SVGNS, "path"); e.setAttribute("d", d); e.setAttribute("fill", fill); if (fill !== "none") { e.setAttribute("fill-opacity", fop); e.setAttribute("fill-rule", "evenodd"); }
        e.setAttribute("stroke", stroke); e.setAttribute("stroke-width", String(sw)); e.setAttribute("vector-effect", "non-scaling-stroke"); if (tracejado) e.setAttribute("stroke-dasharray", "6 4"); e.setAttribute("stroke-linejoin", "round");
        return e;
      }
      topos.forEach(function (t) {
        if (!t || !t.pontos || !t.geo || !t.geo.vegCorrigida) return;
        var ex = +t.geo.espacamentoLeste_m || +t.geo.espacamento_m || 30, ez = +t.geo.espacamentoNorte_m || +t.geo.espacamento_m || 30;
        var cn = t._cont && t._cont.ref === t.pontos ? t._cont.v : null;
        if (!cn) { cn = RM.contornos(t.pontos, ex, ez); try { Object.defineProperty(t, "_cont", { value: { ref: t.pontos, v: cn }, enumerable: false, configurable: true, writable: true }); } catch (eC) {} }
        if (!g) { g = doc.createElementNS(SVGNS, "g"); g.setAttribute("data-inf-mata", "1"); g.setAttribute("pointer-events", "none"); }
        if (cn.r.length) { g.appendChild(elemento(cn.r.map(function (L) { return caminho(L, true); }).join(""), "#00aa46", "0.10", "#007a32", 1.2, true)); n += cn.r.length; }
        if (cn.l.length) { g.appendChild(elemento(cn.l.map(function (L) { return caminho(L, true); }).join(""), "#146eff", "0.10", "#1458d9", 1.2, true)); n += cn.l.length; }
        cn.eixos.forEach(function (L) { g.appendChild(elemento(caminho(L, false), "none", "0", "#1458d9", 1.6, false)); n++; });
      });
      if (!g) return false;
      g.setAttribute("data-n", String(n));
      var fundo = c.svg.querySelector("[data-inf-mapa-fundo]"), papel = c.svg.querySelector(".d2-papel"), ref = fundo || papel;
      if (ref && ref.parentNode === c.svg) c.svg.insertBefore(g, ref.nextSibling); else c.svg.insertBefore(g, c.svg.firstChild ? c.svg.firstChild.nextSibling : null);
      return true;
    },
    reaplicar: function () { var P = B2(), self = this; if (!P || !P._cache) return; Object.keys(P._cache).forEach(function (id) { try { self._hachura(id); } catch (e) {} }); },
    _aplicarFundo: function (id) {
      var P = B2(), c = P && P._cache ? P._cache[id] : null; if (!c || !c.svg || !c.el) return false;
      if (!planta(id) || !this.ligado(id)) { if (c.svg.querySelector("[data-inf-mapa-fundo]")) tirar(c); return false; }
      var info = Planos[id] || (Planos[id] = { plano: null, url: null, ocupado: false, seq: 0 }), geo = this.geo();
      if (!geo) { tirar(c); this._recado(id, M().MSG_SEM_GEO, true); return false; }
      var vis = caixaVisivel(c); if (!vis) return false;
      var opc = { mPorPx: vis.mPorPx };
      if (info.zMax != null) opc.zMax = info.zMax;
      /* o mosaico que já está em memória serve: só reinsere (o SVG foi refeito) */
      if (info.plano && info.url && M().serve(info.plano, vis.caixa, geo, opc) && info.geoSig === JSON.stringify([geo.lat, geo.lon, geo.norte])) { inserir(c, info); return true; }
      /* senão: vale o antigo enquanto o novo vem (a foto não some no meio do zoom) */
      if (info.plano && info.url) inserir(c, info);
      this.agendar(id, 0);
      return true;
    },
    /* pedir o nível de nitidez do zoom de agora (com pequeno atraso: a roda do mouse não pede foto a cada passo) */
    agendar: function (id, ms) {
      var self = this; if (Agenda[id]) global.clearTimeout(Agenda[id]);
      Agenda[id] = global.setTimeout(function () { Agenda[id] = null; self._pedir(id); }, ms == null ? 350 : ms);
    },
    _pedir: function (id) {
      var self = this, P = B2(), c = P && P._cache ? P._cache[id] : null; if (!c || !c.svg || !this.ligado(id)) return Promise.resolve(false);
      var info = Planos[id] || (Planos[id] = { plano: null, url: null, ocupado: false, seq: 0 }), geo = this.geo();
      if (!geo) return Promise.resolve(false);
      var vis = caixaVisivel(c); if (!vis) return Promise.resolve(false);
      var opc = { mPorPx: vis.mPorPx }; if (info.zMax != null) opc.zMax = info.zMax;
      var sig = JSON.stringify([geo.lat, geo.lon, geo.norte]);
      if (info.plano && info.url && M().serve(info.plano, vis.caixa, geo, opc) && info.geoSig === sig) return Promise.resolve(true);
      if (info.bloqueio && info.bloqueio.ate > Date.now()) return Promise.resolve(false);   // sem licença/sem chave: não fica batendo no servidor
      if (info.ocupado) { info.refazer = true; return Promise.resolve(false); }
      var pe = M().planejarEtapas(vis.caixa, geo, opc);
      if (!pe.ok) { tirar(c); recadoEl(c, pe.motivo, true); return Promise.resolve(false); }
      var seq = ++info.seq; info.ocupado = true; info.refazer = false;
      var doc = c.el.ownerDocument;
      /* progressivo: a etapa grossa (≤ 64 blocos) entra logo; a fina (até 400, em lotes de 64) entra por cima. Os blocos já baixados vêm do cache (Tiles). */
      function etapa(q) {
        var plano = pe.etapas[q], ultima = q === pe.etapas.length - 1;
        recadoEl(c, "Mapa de fundo: carregando " + plano.tiles.filter(function (t) { return !Tiles[chaveT(t)]; }).length + " bloco(s) z" + plano.z + "…", false);
        return baixar(plano, seq, id, doc).then(function (r) {
          if (info.seq !== seq) { info.ocupado = false; if (info.refazer) self.agendar(id, 50); return false; }
          var disponiveis = plano.tiles.filter(function (t) { return !!Tiles[chaveT(t)]; }).length;
          /* z19 que a Esri não cobre naquela região devolve bloco vazio: desce um nível sozinho (a nitidez cai, a foto não some) */
          if (disponiveis < plano.tiles.length * 0.5 && plano.z > M().LIM.zMin && !r.motivo) { info.ocupado = false; info.zMax = plano.z - 1; return self._pedir(id); }
          if (r.motivo && !disponiveis) {
            info.ocupado = false;
            if (info.plano && info.url) return false;   // a etapa grossa já está na tela: fica com ela
            info.bloqueio = { ate: Date.now() + 20000 };
            var msg = "Mapa de fundo: " + r.motivo + ".";
            if (r.licenca) msg += " Ative a licença: clique no seu nome › Licença › cole a chave › Ativar.";
            recadoEl(c, msg, true); toast(msg, "aviso"); return false;
          }
          info.bloqueio = null;
          var mo = mosaico(plano, doc);
          if (!mo.url) { info.ocupado = false; recadoEl(c, "Mapa de fundo: nenhum bloco da foto veio (a Esri não tem imagem deste lugar).", true); return false; }
          plano.pedidoZ = pe.pedidoZ;   // o nível pedido pela escala da tela: a etapa fina limitada pelo teto não vira pedido novo a cada redesenho
          info.plano = plano; info.url = mo.url; info.geoSig = sig; info.ok = mo.ok; info.de = mo.de;
          if (mo.ok < mo.de) plano.aviso = (plano.aviso ? plano.aviso + " " : "") + (mo.de - mo.ok) + " bloco(s) sem foto (sem rede ou sem imagem ali).";
          var c2 = P._cache[id]; if (c2 && c2.svg) inserir(c2, info);
          if (!ultima) return etapa(q + 1);
          info.ocupado = false;
          if (info.refazer) self.agendar(id, 50);
          return true;
        });
      }
      return etapa(0);
    },
    /* ---- folha e PDF ---- */
    usarNaFolha: usarNaFolha,
    opcaoFolha: function () { var f = estado().folha; return f === true ? "sim" : (f === false ? "nao" : "vista"); },
    mudarOpcaoFolha: function (v) { var s = estado(); if (v === "sim") s.folha = true; else if (v === "nao") s.folha = false; else delete s.folha; gravar(); FolhaFalha = {}; this.pintarBarras(); return this.opcaoFolha(); },
    /* o que a vista da folha injeta, SÍNCRONO: o raster já preparado (prepararFolha) ou "" (sem mapa: a folha sai como sempre saiu) */
    fundoFolha: function (id, vb, escala) {
      if (!vb || !(escala > 0) || !usarNaFolha(id)) return null;
      var f = FundoFolha[chaveFolha(id, vb, escala)]; return f || null;
    },
    /* a folha precisa do mapa e ainda não tem? (a tela pede em segundo plano e se repinta quando chega) */
    pedirFolha: function (id, vb, escala) {
      if (!vb || !(escala > 0) || !usarNaFolha(id)) return false;
      var k = chaveFolha(id, vb, escala); if (FundoFolha[k] || FolhaOcupada[k] || (FolhaFalha[k] && FolhaFalha[k] > Date.now())) return false;
      var self = this; this.prepararFolha(id, vb, escala).then(function (r) { if (r && r.ok) repintarFolhas(id); });
      return true;
    },
    /* baixa a foto na resolução do papel e guarda o raster. → Promise<{ ok, motivo?, z?, dpi?, limitadoPor?, ... }> */
    prepararFolha: function (id, vb, escala, doc) {
      var k = chaveFolha(id, vb || { x: 0, y: 0, w: 0, h: 0 }, escala);
      if (!planta(id) || !vb) return Promise.resolve({ ok: false, motivo: "não é planta" });
      if (FundoFolha[k]) return Promise.resolve({ ok: true, z: FundoFolha[k].z, dpi: FundoFolha[k].dpi, limitadoPor: FundoFolha[k].limitadoPor, cache: true });
      var geo = this.geo(); if (!geo) { FolhaFalha[k] = Date.now() + 20000; return Promise.resolve({ ok: false, motivo: M().MSG_SEM_GEO }); }
      var rs = M().resolucaoFolha(vb, escala, geo.lat); if (!rs.ok) return Promise.resolve(rs);
      var caixa = M().caixaDeViewBox(vb), plano = M().planejar(caixa, geo, { mPorPx: rs.mPorPx, tilesMax: M().LIM.tilesTotal, margem: 0 });
      if (!plano.ok) { FolhaFalha[k] = Date.now() + 20000; return Promise.resolve(plano); }
      doc = doc || global.document; FolhaOcupada[k] = true;
      return baixar(plano, 0, "folha:" + id, doc).then(function (r) {
        FolhaOcupada[k] = false;
        var disp = plano.tiles.filter(function (t) { return !!Tiles[chaveT(t)]; }).length;
        if (!disp) { FolhaFalha[k] = Date.now() + 20000; return { ok: false, motivo: r.motivo || "nenhum bloco da foto veio" }; }
        var ra = rasterFolha(plano, caixa, rs.mPorPx, rs.pxW, rs.pxH, estado().opacidade, doc);
        if (!ra.url) { FolhaFalha[k] = Date.now() + 20000; return { ok: false, motivo: "não montei a imagem" }; }
        FundoFolha[k] = { uri: ra.url, z: plano.z, pxW: rs.pxW, pxH: rs.pxH, dpi: rs.dpiEfetivo, limitadoPor: rs.limitadoPor, blocos: ra.ok, de: ra.de, texto: M().rodapeFolha(plano.z, rs.dpiEfetivo) };
        return { ok: true, z: plano.z, dpi: rs.dpiEfetivo, limitadoPor: rs.limitadoPor, blocos: ra.ok, de: ra.de };
      });
    },
    _fundoFolha: function () { return FundoFolha; },
    _limparFolha: function () { FundoFolha = {}; FolhaFalha = {}; FolhaOcupada = {}; },
    /* a imagem está na planta? (gancho de teste) */
    estadoDe: function (id) {
      var P = B2(), c = P && P._cache ? P._cache[id] : null, im = c && c.svg ? c.svg.querySelector("[data-inf-mapa-fundo] image") : null, info = Planos[id] || {};
      return { ligado: this.ligado(id), imagem: !!im, transform: im ? im.getAttribute("transform") : null, opacidade: im ? im.getAttribute("opacity") : null, z: info.plano ? info.plano.z : null,
        blocos: info.plano ? info.plano.tiles.length : 0, resolucao: info.plano ? info.plano.resolucao_m : null, matriz: info.plano ? info.plano.matriz : null, erro: info.plano ? info.plano.erroMax_m : null,
        recado: c && c.el && c.el.querySelector("[data-inf-mapa-recado]") ? c.el.querySelector("[data-inf-mapa-recado]").textContent : null, atribuicao: !!(c && c.el && /Esri/.test((c.el.querySelector("[data-inf-mapa-recado]") || {}).textContent || "")) };
    }
  };

  global.InfMapaPlantaUI = UI;
  if (typeof module !== "undefined" && module.exports) module.exports = UI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
