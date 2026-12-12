/* =====================================================================
 * infviaui.js — TELA DAS VIAS (INF-4, NativBIM Infra). Fiação fina sobre os motores js/infviasecao.js, infviacorredor.js, inffamilias.js,
 * infviainterseccao.js e o resultado de js/infviaops.js. Mesmo molde de js/infeixoui.js.
 *
 * O QUE ESTÁ AQUI
 *   · O PAINEL (janela flutuante) com quatro abas: Seção-tipo (editor com o desenho ao vivo e a biblioteca), Corredor (eixo + greide + seção, regiões,
 *     talude, Fh e os resultados: volumes, áreas, comprimentos), Interseção (T ou cruz, raio, resultado da esquina) e Famílias de via (boca de lobo,
 *     poço de visita, rampa de acessibilidade, colocadas por estaca e lado).
 *   · O DESENHO: no 3D (corredor, esquinas e famílias com os materiais PBR e as texturas 2K já existentes, na escala real; o terreno recortado na pegada pela
 *     superfície final) e na planta (meio-fio, passeio, pegadas, famílias).
 *   · A PERSISTÊNCIA: ops infSecaoTipo, infCorredor, infIntersecao, infFamiliaVia (js/infviaops.js); a geometria grande fica no resultado em cache, fora da op.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function OP() { return dep("InfViaOps", "./infviaops.js"); }
  function VS() { return dep("InfViaSecao", "./infviasecao.js"); }
  function CO() { return dep("InfViaCorredor", "./infviacorredor.js"); }
  function FM() { return dep("InfFamilias", "./inffamilias.js"); }
  function EU() { return dep("InfEixoUI", "./infeixoui.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fm(v, c) { return fin(Number(v)) && v != null ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var seq = 0;
  function novoId(p) { seq++; return p + Date.now().toString(36) + seq; }

  /* ------------------------------------------------------------------ MATERIAIS PBR (3D) */
  /* cor sRGB, rugosidade e textura CC0 do pipeline 2K (data/texturas2k.json: "m" = lado da peça em metros, "asp" = proporção); a UV da malha é em metros,
     então o repeat é 1/m. Sem a textura (ela não vem no pacote: js/bimpesado.js) o material segue com a cor — nunca quebra. */
  var BASE_MAT = {
    asfalto: { slug: "asfalto_cbuq", cor: [0.24, 0.24, 0.25], tom: [0.62, 0.62, 0.64], rug: 0.94, metal: 0 }, concreto_liso_claro: { slug: "concreto_liso_claro", cor: [0.66, 0.66, 0.64], tom: [0.9, 0.9, 0.88], rug: 0.88, metal: 0 },
    concreto_natural_greige: { slug: "concreto_natural_greige", cor: [0.62, 0.60, 0.56], rug: 0.92, metal: 0 }, grama: { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.80, 0.79, 0.60], rug: 1, metal: 0 }, terra: { slug: "terra", cor: [0.45, 0.33, 0.22], rug: 1, metal: 0 }
  };
  var _man = null, _manPedido = false, _tex = {}, _mats = {};
  function manifesto() {
    if (_man || _manPedido || typeof fetch !== "function") return _man;
    _manPedido = true;
    try { fetch("data/texturas2k.json").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { _man = j && j.slugs ? j.slugs : {}; Object.keys(_tex).forEach(function (k) { ajustarRepeat(_tex[k], k); }); }).catch(function () { _man = {}; }); } catch (e) { _man = {}; }
    return _man;
  }
  function ajustarRepeat(lista, slug) {
    var e = _man && _man[slug], m = e && e.m > 0 ? e.m : 2, asp = e && e.asp > 0 ? e.asp : 1;
    lista.forEach(function (t) { if (t && t.repeat) { t.repeat.set(1 / m, 1 / (m * asp)); t.needsUpdate = true; } });
  }
  /* ⚠ O three do app é o r150: a textura de COR se marca com `encoding = sRGBEncoding` (o `colorSpace` só existe do r152 em diante). Sem a marca a foto escura do asfalto era lida como linear e a
     rua saía quase branca (medido em 05/12/2026: cor 1,0,0 saía 255/180/150). Normal e rugosidade são dado: ficam sem a marca. */
  function marcaSRGB(T3, t) { if (T3.sRGBEncoding != null) t.encoding = T3.sRGBEncoding; if (T3.SRGBColorSpace && "colorSpace" in t) t.colorSpace = T3.SRGBColorSpace; }
  function materialVia(T3, g) {
    var pb = g.pbr, base = pb ? { slug: (pb.slug !== undefined ? pb.slug : g.material) || null, cor: pb.cor, rug: pb.rug, metal: pb.metal, tom: pb.tom || null, soRelevo: !!pb.soRelevo } : (BASE_MAT[g.material] || { slug: g.material || null, cor: [0.6, 0.6, 0.58], rug: 0.9, metal: 0 });
    var vc = !!(g.col && g.col.length && g.col.length === g.pos.length), sobre = g.cls === "marcacao" || g.cls === "piso_tatil" || g.cls === "piso_tatil_relevo", key = (base.slug || "") + "|" + base.cor.join(",") + "|" + (base.tom ? base.tom.join(",") : "") + "|" + base.rug + "|" + base.metal + "|" + (base.soRelevo ? "r" : "") + "|" + (vc ? "vc" : "") + (sobre ? "|sobre" : "");
    if (_mats[key]) return _mats[key];
    var po = sobre ? -5 : -2;
    var m = new T3.MeshStandardMaterial({ roughness: base.rug, metalness: base.metal || 0, side: T3.DoubleSide, vertexColors: vc, polygonOffset: true, polygonOffsetFactor: po, polygonOffsetUnits: po });
    function cor(c) { if (m.color && m.color.setRGB && T3.SRGBColorSpace) m.color.setRGB(c[0], c[1], c[2], T3.SRGBColorSpace); else m.color.setRGB(c[0], c[1], c[2]); }
    cor(base.cor);
    /* o chão não espelha o céu: com o reflexo do ambiente cheio o asfalto e o terreno branqueavam de longe (ângulo rasante); só o metal reflete de verdade */
    m.envMapIntensity = (base.metal || 0) > 0.3 ? 1 : 0.7;
    _mats[key] = m;
    if (base.slug && T3.TextureLoader && typeof document !== "undefined") {
      manifesto();
      var slug = base.slug, ld = new T3.TextureLoader(), lista = _tex[slug] = _tex[slug] || [];
      function carrega(arq, srgb, aplicar) {
        try {
          var t = ld.load("img/texturas2k/" + slug + "/" + arq, function () { m.needsUpdate = true; aplicar(t); }, undefined, function () { /* sem a peça 2K: segue a cor */ });
          t.wrapS = t.wrapT = T3.RepeatWrapping; t.anisotropy = 16; if (srgb) marcaSRGB(T3, t); lista.push(t); ajustarRepeat([t], slug);
        } catch (e) { /* sem textura */ }
      }
      if (!base.soRelevo) carrega("cor.jpg", true, function (t) { m.map = t; cor(base.tom || [1, 1, 1]);
        /* grama e terra na sombra não ficam pretas: um brilho próprio baixo, com a mesma textura, imita a luz que volta do céu (o ambiente do Realista é fraco para o chão) */
        if (slug === "grama" || slug === "terra") { m.emissiveMap = t; m.emissive.setRGB(0.16, 0.16, 0.16); } });
      carrega("normal.jpg", false, function (t) { m.normalMap = t; });
      carrega("rugosidade.jpg", false, function (t) { m.roughnessMap = t; m.roughness = Math.min(1, base.rug * 1.05); });
    }
    return m;
  }
  /* o TERRENO ao redor da via: grama seca de loteamento (textura 2K) com a cor variando em manchas largas (por vértice) e sombreado liso; as peças recortadas na pegada seguem a mesma regra */
  function materialTerreno(T3, tipo) {
    var g = { cls: "terreno", material: tipo === "terra" ? "terra" : "grama", pbr: tipo === "terra" ? { slug: "terra", cor: [0.45, 0.33, 0.22], tom: [0.78, 0.74, 0.70], rug: 1, metal: 0 } : { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.80, 0.79, 0.60], rug: 1, metal: 0 }, pos: [0], col: [1] };
    return materialVia(T3, g);
  }
  /* mancha de cor do terreno (multiplicador): baixa frequência, determinística */
  function manchaTerreno(x, z) {
    function h(a, b) { var q = Math.imul((a * 73856093) ^ (b * 19349663), 2654435761) >>> 0; return q / 4294967296; }
    function sm(t) { return t * t * (3 - 2 * t); }
    function r(sc, k) { var a = Math.floor(x / sc), fa = x / sc - a, b = Math.floor(z / sc), fb = z / sc - b, u = sm(fa), w = sm(fb); return (h(a + k, b) * (1 - u) + h(a + 1 + k, b) * u) * (1 - w) + (h(a + k, b + 1) * (1 - u) + h(a + 1 + k, b + 1) * u) * w; }
    return 0.80 + 0.40 * (0.6 * r(37, 3) + 0.4 * r(11, 9));
  }
  function geometriaDe(T3, g) {
    var geo = new T3.BufferGeometry();
    geo.setAttribute("position", new T3.Float32BufferAttribute(g.pos, 3));
    if (g.nor && g.nor.length === g.pos.length) geo.setAttribute("normal", new T3.Float32BufferAttribute(g.nor, 3));
    if (g.uv && g.uv.length === (g.pos.length / 3) * 2) geo.setAttribute("uv", new T3.Float32BufferAttribute(g.uv, 2));
    if (g.col && g.col.length === g.pos.length) geo.setAttribute("color", new T3.Float32BufferAttribute(g.col, 3));
    geo.setIndex(g.idx);
    if (!geo.getAttribute("normal")) geo.computeVertexNormals();
    return geo;
  }

  /* ------------------------------------------------------------------ UI */
  var InfViaUI = {
    VERSAO: 2, novoId: novoId, materialVia: materialVia, materialTerreno: materialTerreno, manchaTerreno: manchaTerreno,
    _ui: null, _painel: null, _aba: "secao", _sec: null, _cor: null, _int: null, _draft: null, _msg: "",
    cfgCor: { eixoId: "", tipoPadrao: "rua_local", passo: 10, corteH: 1, aterroH: 1.5, talude: true, fh: "" },
    cfgInt: { tipo: "T", a: "", b: "", raio: "", lado: "" },
    cfgFam: { familia: "boca_lobo", corredor: "", s: "", lado: 1, h: 1, tipoBL: "BLS", D: 80, largura: 1.5 },

    _estado: function () { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; },
    _ops: function () { var b = global.BIM; try { return b && b.editarOps ? b.editarOps() : []; } catch (e) { return []; } },
    _enviar: function (o) { var b = global.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(o); return !!(b && b.instOp && b.instOp(o)); },
    toast: function (m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} },
    resultado: function (st) { var O = OP(); if (!O) return null; try { return O.obter(this._ops(), st || this._estado()); } catch (e) { return null; } },
    /* seções-tipo disponíveis: biblioteca + as das ops */
    tipos: function () { var r = this.resultado(), V = VS(), t = {}; if (r) return r.tipos; if (V) { var b = V.biblioteca(); Object.keys(b).forEach(function (k) { t[k] = b[k]; }); V.tiposDasOps(this._ops()).forEach(function (x) { t[x.id] = x; }); } return t; },
    tiposDasOps: function () { var V = VS(); return V ? V.tiposDasOps(this._ops()) : []; },
    eixos: function () { var U = EU(); return U ? U.eixosDasOps(this._ops()).map(function (p) { return { id: p.eixo.id, nome: p.eixo.nome || ("Eixo " + p.eixo.id), greide: !!(p.greide && arr(p.greide.pivs).length >= 2) }; }) : []; },
    corredores: function () { var O = OP(); return O ? O.dasOps(this._ops()).corredores : []; },
    gravar: function (o) { if (!o) return false; this._enviar(o); return true; },
    apagar: function (tipoApagar, alvo) { var O = OP(); this._enviar(O.opApagar(tipoApagar, null, alvo)); },

    /* ---------------- fita */
    registrar: function (R, reg, ui) {
      this._ui = ui; var self = this;
      if (!R || !reg) return false;
      R.acrescentar("massa-terreno", "Massa e terreno", "Vias", [
        { id: "inf-via-secao", rotulo: "Seção-tipo\nda via", icone: "regua", grande: true, dica: "Seção-tipo da via: faixas, sarjeta, meio-fio, calçada e canteiro, com as camadas do pavimento. Editor com o desenho ao vivo e a biblioteca (rua local, coletora, avenida com canteiro). O que não tem fonte lida leva a pendência." },
        { id: "inf-via-corredor", rotulo: "Corredor", icone: "planta", grande: true, dica: "Corredor da via: junta o eixo, o greide e a seção-tipo sobre o terreno, com talude até o terreno, volumes de corte e aterro, áreas e comprimentos, e desenha a via no 3D com o terreno recortado." },
        { id: "inf-via-intersecao", rotulo: "Interseção", icone: "tabela", grande: true, dica: "Interseção de duas vias (T ou cruz) com raio de esquina: abre a janela na principal, corta a secundária, arredonda o meio-fio, faz a rampa de acessibilidade com piso tátil e recorta o terreno." },
        /* ⚠ o comando inf-via-eixo-ver já tinha a ação (abaixo) e o lugar na organização da fita (js/bimfita.js), mas o botão nunca foi criado: o teste test-bimdisciplinas acusava o comando órfão */
        { id: "inf-via-eixo-ver", rotulo: "Ver eixo\nno 3D", icone: "olho", grande: true, tipo: "alterna", persistente: true, dica: "Mostra a linha do eixo e as estacas no 3D mesmo com a janela do eixo fechada; clique de novo para esconder." },
        { id: "inf-via-familias", rotulo: "Famílias\nde via", icone: "familia", grande: true, dica: "Famílias da via em porte real: boca de lobo (guia-chapéu), poço de visita com tampão de ferro fundido e rampa de acessibilidade com piso tátil, colocadas por estaca e lado." }
      ]);
      reg["inf-via-secao"] = function () { self.abrirPainel("secao"); return true; };
      reg["inf-via-corredor"] = function () { self.abrirPainel("corredor"); return true; };
      reg["inf-via-intersecao"] = function () { self.abrirPainel("intersecao"); return true; };
      reg["inf-via-familias"] = function () { self.abrirPainel("familias"); return true; };
      reg["inf-via-eixo-ver"] = function (e) { var E = EU(); if (E && E.ligarVer) E.ligarVer(!!(e && e.ligado === true)); return true; };
      return true;
    },

    /* ---------------- planta 2D */
    anotarPlanta: function () {
      var out = [], res = this.resultado(), C = CO(); if (!res || !C) return out;
      try {
        res.corredores.forEach(function (c) {
          if (!c.ok) return; var E = c.R.estacoes, seg = [], i, lado;
          function ponto(st, lad, qual) {
            var tr = st.perfil.trechos, t = null, k;
            if (qual === "face") { for (k = 0; k < tr.length; k++) if (tr[k].cls === "meio_fio" && tr[k].lado === lad && tr[k].sinal > 0) t = tr[k]; if (!t) return null; var o = lad > 0 ? t.off0 : t.off1; return [st.x + st.nn[0] * o, st.z + st.nn[1] * o]; }
            var u = lad > 0 ? tr[tr.length - 1] : tr[0], oo = lad > 0 ? u.off1 : u.off0; return [st.x + st.nn[0] * oo, st.z + st.nn[1] * oo];
          }
          for (i = 1; i < E.length; i++) {
            var a = E[i - 1], b = E[i]; if (!a.ok || !b.ok || !C.mesmo(a, b) || b.s - a.s < 1e-9) continue;
            var jan = C.aberto(c.R.def, a.s, b.s);
            [-1, 1].forEach(function (ld) {
              if (ld < 0 ? jan.E : jan.D) return;
              ["face", "fora"].forEach(function (q) { var p0 = ponto(a, ld, q), p1 = ponto(b, ld, q); if (p0 && p1) seg.push(p0[0], p0[1], p1[0], p1[1]); });
            });
          }
          if (seg.length) out.push({ id: "inf-via-" + c.id, seg: seg, tx: [] });
        });
        res.intersecoes.forEach(function (r) {
          if (!r.ok || !r.M) return; var seg = [];
          arr(r.M.pegadas).forEach(function (P) { for (var k = 0; k < P.length; k++) { var a = P[k], b = P[(k + 1) % P.length]; seg.push(a[0], a[1], b[0], b[1]); } });
          if (seg.length) out.push({ id: "inf-esq-" + r.id, seg: seg, tx: [] });
        });
        res.familias.forEach(function (f) {
          if (!f.ok) return; var seg = [], tx = [];
          if (f.op.familia === "pv") { var rr = 0.365, n = 20, cx = f.pos[0], cz = f.pos[1]; for (var k = 0; k < n; k++) { var t0 = k * 2 * Math.PI / n, t1 = (k + 1) * 2 * Math.PI / n; seg.push(cx + rr * Math.cos(t0), cz + rr * Math.sin(t0), cx + rr * Math.cos(t1), cz + rr * Math.sin(t1)); } tx.push([cx + 0.6, cz, "PV"]); }
          else if (f.pegada) { var P = f.pegada; for (var q = 0; q < P.length; q++) { var a2 = P[q], b2 = P[(q + 1) % P.length]; seg.push(a2[0], a2[1], b2[0], b2[1]); } tx.push([f.pos[0], f.pos[1] - 0.8, f.op.familia === "boca_lobo" ? "BL" : "RA"]); }
          if (seg.length) out.push({ id: "inf-fam-" + f.id, seg: seg, tx: tx });
        });
      } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },

    /* ---------------- terreno recortado na pegada pela superfície final */
    recorte: function (st, topoId) {
      var res = this.resultado(st); if (!res) return null;
      var r = res.recortes[String(topoId)]; return r && r.pecas ? r : null;
    },

    /* ---------------- 3D */
    desenhar3d: function (grp, T3, st, mat) {
      var res = this.resultado(st), C = CO(), F = FM(); if (!res || !grp || !T3 || !C) return;
      var self = this, SOMBRA = { meio_fio: 1, parede: 1, piso_tatil_relevo: 1, piso_tatil: 1, boca_lobo_guia: 1, boca_lobo_grelha: 1, boca_lobo_tampa: 1, boca_lobo_pega: 1, pv_aro: 1, pv_tampa: 1, pv_nervura: 1, rampa: 1, calcada: 1 };
      function poe(g, ordem) {
        if (!g || !g.idx || !g.idx.length || !g.pos.length) return;
        var me = new T3.Mesh(geometriaDe(T3, g), materialVia(T3, g)); me.raycast = function () {}; me.renderOrder = (g.cls === "marcacao" || g.cls === "piso_tatil" || g.cls === "piso_tatil_relevo") ? 2 : (ordem || 0); me.userData.infVia = g.cls || true;
        me.receiveShadow = true; me.castShadow = !!SOMBRA[g.cls]; grp.add(me);
      }
      try {
        res.corredores.forEach(function (c) {
          if (!c.ok) return;
          if (!c._malha) {
            var reb = res.familias.filter(function (f) { return f.ok && f.rebaixo && String(f.op.corredorId) === String(c.id); }).map(function (f) { return f.rebaixo; });
            c._malha = C.malha(c.R, { rebaixos: reb });
          }
          c._malha.grupos.forEach(function (g) { poe(g); });
          /* INF-9: faces de corte das camadas do pavimento nas pontas do corredor (só onde um pavimento foi aplicado: o tipo derivado `<tipo>@<id>`); mesma conta do perfil, sem dado novo */
          if (global.InfPavSolido && String(c.tipoPadrao || (c.R.def && c.R.def.tipoPadrao) || "").indexOf("@") > 0) {
            if (!c._pav3d) { try { c._pav3d = global.InfPavSolido.malhaDe(c.R, {}); } catch (ePav) { c._pav3d = []; self._erro3d = String(ePav && ePav.stack || ePav); } }
            c._pav3d.forEach(function (g) { poe(g, 1); });
          }
          /* juntas de dilatação do passeio de concreto (o intertravado já tem as suas) a cada 1,50 m */
          var tp = c.R.def && c.R.def.tipos && c.R.def.tipos[c.R.def.tipoPadrao], cal = null; if (tp) arr(tp.lado).forEach(function (e) { if (e.tipo === "calcada" && !cal) cal = e; });
          if (F && (!cal || !cal.material || cal.material === "concreto_natural_greige")) { if (!c._juntas) c._juntas = F.juntasTransversais(c.R, { cada: 1.5, largura: 0.012 }); c._juntas.grupos.forEach(function (g) { poe(g, 1); }); }
        });
        res.intersecoes.forEach(function (r) { if (r.ok && r.M) r.M.grupos.forEach(function (g) { poe(g, 1); }); });
        res.familias.forEach(function (f) { if (f.ok) f.grupos.forEach(function (g) { poe(g, 2); }); });
      } catch (e) { self._erro3d = String(e && e.stack || e); /* o desenho nunca derruba o 3D */ }
    },

    /* ---------------- painel */
    _el: function (tag, at, filhos) {
      var d = global.document, e = d.createElement(tag), k;
      if (at) for (k in at) { if (k === "style") e.style.cssText = at[k]; else if (k === "texto") e.textContent = at[k]; else if (k.indexOf("on") === 0) e[k] = at[k]; else e.setAttribute(k, at[k]); }
      arr(filhos).forEach(function (f) { if (f == null) return; e.appendChild(typeof f === "string" ? d.createTextNode(f) : f); });
      return e;
    },
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
    abrirPainel: function (aba) {
      var d = global.document; if (!d) return false;
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { if (aba) this._aba = aba; this.render(); try { this._painel.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada (js/infjanela.js): só se atualiza */
      if (aba) this._aba = aba;
      if (!this._painel) {
        var p = this._el("div", { id: "inf-via-painel", style: "position:fixed;right:14px;top:84px;width:980px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:99999;font:12px/1.35 Arial,Helvetica,sans-serif" });
        d.body.appendChild(p); this._painel = p;
      }
      this._posicionar(); this.render(); return true;
    },
    _posicionar: function () {
      var p = this._painel, d = global.document; if (!p || !d) return;
      var ar = d.querySelector(".rv-area") || d.querySelector(".rv-centro"), r = ar && ar.getBoundingClientRect ? ar.getBoundingClientRect() : null;
      if (!r || !(r.width > 200)) { p.style.top = "190px"; return; }
      var w = Math.min(980, r.width - 16);
      p.style.left = Math.max(r.right - w - 8, 0) + "px"; p.style.right = "auto"; p.style.top = (r.top + 6) + "px"; p.style.width = w + "px"; p.style.maxHeight = Math.max(r.height - 14, 240) + "px";
    },
    _msgs: function (corpo, lista, cor) { var E = this._el.bind(this); arr(lista).forEach(function (m) { corpo.appendChild(E("div", { style: "color:" + (cor || "#b00020") + ";margin:2px 0", texto: "• " + m })); }); },
    _campo: function (rot, valor, aoMudar, largura, tipo, extra) {
      var E = this._el.bind(this), i = E("input", { type: tipo || "text", value: valor == null ? "" : String(valor), style: "width:" + (largura || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px" });
      if (extra) for (var k in extra) i.setAttribute(k, extra[k]);
      i.onchange = function () { aoMudar(i.type === "checkbox" ? i.checked : i.value); };
      if (tipo === "checkbox") i.checked = !!valor;
      return E("label", { style: "display:inline-flex;flex-direction:column;margin:0 8px 6px 0;font-size:11px;color:#374151" }, [rot, i]);
    },
    _sel: function (rot, valor, opcoes, aoMudar, attr, largura) {
      var E = this._el.bind(this), s = E("select", { style: "padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;min-width:120px;max-width:" + (largura || 220) + "px" });
      if (attr) for (var k in attr) s.setAttribute(k, attr[k]);
      opcoes.forEach(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (String(o[0]) === String(valor)) op.selected = true; s.appendChild(op); });
      s.onchange = function () { aoMudar(s.value); };
      return E("label", { style: "display:inline-flex;flex-direction:column;margin:0 8px 6px 0;font-size:11px;color:#374151" }, [rot, s]);
    },
    _botao: function (rot, fn, attr, cor) {
      var E = this._el.bind(this), b = E("button", { type: "button", style: "padding:3px 10px;cursor:pointer;margin:0 6px 4px 0;border:1px solid #6b7280;border-radius:4px;background:" + (cor || "#f3f4f6"), texto: rot, onclick: fn });
      if (attr) for (var k in attr) b.setAttribute(k, attr[k]);
      return b;
    },
    _tabela: function (cab, linhas, estilo) {
      var E = this._el.bind(this);
      return E("table", { style: "border-collapse:collapse;margin:6px 0;" + (estilo || "") }, [E("thead", null, [E("tr", null, cab.map(function (c) { return E("th", { style: "border:1px solid #cbd5e1;padding:2px 6px;background:#eef2f7;text-align:center;font-weight:600", texto: c }); }))]),
        E("tbody", null, linhas.map(function (l) { return E("tr", null, l.map(function (c) { return E("td", { style: "border:1px solid #e2e8f0;padding:2px 6px;text-align:right" }, [c == null ? "" : (typeof c === "object" ? c : String(c))]); })); }))]);
    },
    render: function () {
      var self = this, p = this._painel; if (!p) return;
      var rolagem = p.scrollTop; p.innerHTML = "";
      /* JANELA PADRÃO (js/infjanela.js): barra com arrastar, minimizar, ampliar e fechar; o cabeçalho próprio (abas) fica logo abaixo dela */
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-via", titulo: "Vias", rolar: true, aoFechar: function () { self.fechar(); } }); } catch (eJan) {} var E = this._el.bind(this);
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f3d2a;color:#fff;position:sticky;top:36px;z-index:2" });
      cab.appendChild(E("b", { texto: "Vias" }));
      [["secao", "Seção-tipo"], ["corredor", "Corredor"], ["intersecao", "Interseção"], ["familias", "Famílias de via"]].forEach(function (t) {
        cab.appendChild(E("button", { type: "button", "data-aba": t[0], style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:" + (self._aba === t[0] ? "#f2b01e" : "#2c5a43") + ";color:" + (self._aba === t[0] ? "#111" : "#fff"), texto: t[1], onclick: function () { self._aba = t[0]; self.render(); } }));
      });
      cab.appendChild(E("span", { style: "flex:1" }));
      cab.appendChild(E("button", { type: "button", "data-fechar": "1", style: "border:0;border-radius:4px;padding:4px 9px;cursor:pointer;background:#374151;color:#fff", texto: "Fechar", onclick: function () { self.fechar(); } }));
      p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      if (this._msg) { corpo.appendChild(E("div", { "data-msg": "1", style: "background:#fef3c7;border:1px solid #f59e0b;padding:4px 8px;margin-bottom:6px;border-radius:4px", texto: this._msg })); }
      try {
        if (this._aba === "secao") this._abaSecao(corpo); else if (this._aba === "corredor") this._abaCorredor(corpo); else if (this._aba === "intersecao") this._abaInterseccao(corpo); else this._abaFamilias(corpo);
      } catch (e) { corpo.appendChild(E("p", { style: "color:#b00020", texto: "Falha ao montar a aba: " + (e && e.message ? e.message : e) })); }
      p.scrollTop = rolagem;
    },
    _resumoGeral: function (corpo) {
      var res = this.resultado(), E = this._el.bind(this); if (!res || !res.resumo) return;
      var r = res.resumo;
      corpo.appendChild(E("div", { "data-resumo-geral": "1", style: "margin:4px 0 8px;padding:5px 8px;background:#ecfdf5;border:1px solid #6ee7b7;border-radius:4px;font-weight:600",
        texto: "Vias: " + fm(r.comprimento, 1) + " m de corredor · corte " + fm(r.corte, 1) + " m³ · aterro " + fm(r.aterro, 1) + " m³ · revestimento " + fm(r.revestimento, 1) + " m² · calçada " + fm(r.calcada, 1) + " m² · meio-fio " + fm(r.meioFioM, 1) + " m · " + r.nBocas + " boca(s) de lobo · " + r.nPvs + " PV · " + r.nRampas + " rampa(s)" }));
    },

    /* ---- aba: seção-tipo */
    _secaoAtual: function () {
      var T = this.tipos(), id = this._sec; if (!id || !T[id]) { id = Object.keys(T)[0]; this._sec = id; }
      return T[id] || null;
    },
    _desenhoSecao: function (T) {
      var V = VS(), NS = "http://www.w3.org/2000/svg", d = global.document; if (!V) return null;
      var P = V.perfil(T, { cotaEixo: 0, iE: 0.02, iD: 0.02 }), pts = P.pontos, fo = P.formacao || [];
      var W = 940, H = 230, ml = 30, mr = 20, mt = 14, mb = 22, xmin = P.offE, xmax = P.offD, ymin = 1e9, ymax = -1e9;
      pts.forEach(function (q) { ymin = Math.min(ymin, q.y); ymax = Math.max(ymax, q.y); }); fo.forEach(function (q) { ymin = Math.min(ymin, q.y); ymax = Math.max(ymax, q.y); });
      var esc = Math.min((W - ml - mr) / Math.max(xmax - xmin, 1e-6), (H - mt - mb) / Math.max((ymax - ymin) * 2, 1e-6));   /* altura exagerada 2× só para ler */
      var cx = function (x) { return ml + (x - xmin) * esc + ((W - ml - mr) - (xmax - xmin) * esc) / 2; }, cy = function (y) { return mt + (ymax - y) * esc * 2; };
      var svg = d.createElementNS(NS, "svg"); svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("data-secao-svg", "1"); svg.style.cssText = "background:#fafafa;border:1px solid #cbd5e1";
      function n(tag, at) { var e = d.createElementNS(NS, tag), k; for (k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; }
      var COR = { pista: "#6b7280", ciclo: "#b45309", sarjeta: "#9ca3af", meio_fio: "#d1d5db", calcada: "#cbd5e1", canteiro: "#86a85a" };
      /* a faixa entre a superfície e a formação, por trecho */
      P.trechos.forEach(function (t) {
        var a = [[t.off0, t.y0], [t.off1, t.y1], [t.off1, t.yf1], [t.off0, t.yf0]].map(function (q) { return cx(q[0]).toFixed(1) + "," + cy(q[1]).toFixed(1); }).join(" ");
        n("polygon", { points: a, fill: COR[t.cls] || "#9ca3af", stroke: "#374151", "stroke-width": 0.6, opacity: 0.85, "data-trecho": t.cls });
      });
      n("polyline", { points: pts.map(function (q) { return cx(q.off).toFixed(1) + "," + cy(q.y).toFixed(1); }).join(" "), fill: "none", stroke: "#111827", "stroke-width": 1.6 });
      n("line", { x1: cx(0), x2: cx(0), y1: mt, y2: H - mb, stroke: "#dc2626", "stroke-dasharray": "4 3" });
      var t0 = n("text", { x: cx(0) + 4, y: mt + 8, "font-size": 10, fill: "#dc2626" }); t0.textContent = "eixo";
      var t1 = n("text", { x: ml, y: H - 6, "font-size": 10, fill: "#4b5563" }); t1.textContent = "largura total " + fm(P.larguraTotal, 2) + " m (altura exagerada 2×)";
      return svg;
    },
    _abaSecao: function (corpo) {
      var self = this, E = this._el.bind(this), V = VS(), T = this._secaoAtual(); if (!V || !T) { corpo.appendChild(E("p", { texto: "O motor da seção-tipo não carregou." })); return; }
      var minhas = this.tiposDasOps().map(function (x) { return x.id; }), ehMinha = minhas.indexOf(T.id) >= 0, lib = V.biblioteca();
      var opcoes = Object.keys(this.tipos()).map(function (k) { var t = self.tipos()[k]; return [k, (t.nome || k) + (lib[k] && minhas.indexOf(k) < 0 ? " (biblioteca)" : "")]; });
      var barra = E("div", { style: "display:flex;align-items:flex-end;flex-wrap:wrap" });
      barra.appendChild(this._sel("Seção-tipo", T.id, opcoes, function (v) { self._sec = v; self.render(); }, { "data-sec-sel": "1" }, 340));
      barra.appendChild(this._botao(ehMinha ? "Duplicar" : "Copiar para editar", function () { var c = clone(T); c.id = novoId("sec"); c.nome = (T.nome || "Seção") + " (cópia)"; if (self.gravar(V.opSecaoTipo(c))) { self._sec = c.id; } self.render(); }, { "data-sec-copiar": "1" }));
      if (ehMinha) barra.appendChild(this._botao("Apagar", function () { self.apagar("infSecaoTipoApagar", T.id); self._sec = null; self.render(); }, { "data-sec-apagar": "1" }, "#fee2e2"));
      corpo.appendChild(barra);
      if (!ehMinha) corpo.appendChild(E("div", { style: "color:#92400e;margin:2px 0 6px", texto: "Esta é a seção da biblioteca (não se edita direto). Use \"Copiar para editar\": a cópia vai para o projeto e é a que o corredor usa." }));
      var svg = this._desenhoSecao(T); if (svg) corpo.appendChild(svg);
      var vv = V.validar(T);
      this._msgs(corpo, vv.avisos); this._msgs(corpo, vv.pendencias, "#92400e");
      if (!ehMinha) return;
      function gravar(fn) { var c = clone(T); fn(c); self.gravar(V.opSecaoTipo(c)); self.render(); }
      corpo.appendChild(E("div", { style: "margin-top:6px" }, [
        this._campo("Nome", T.nome, function (v) { gravar(function (c) { c.nome = v; }); }, 220, "text", { "data-sec-nome": "1" }),
        this._campo("Fonte das medidas", T.fonte, function (v) { gravar(function (c) { c.fonte = v; }); }, 360),
        this._campo("Espelhar (esquerdo = direito)", T.espelhar, function (v) { gravar(function (c) { c.espelhar = !!v; if (!c.espelhar && (!c.ladoE || !c.ladoE.length)) c.ladoE = clone(c.lado); }); }, 20, "checkbox", { "data-sec-espelhar": "1" })]));
      /* sinalização horizontal (pintura): central tracejada/contínua/dupla/nenhuma, linhas de borda brancas e desgaste da pista; os tamanhos iniciais seguem o padrão de rua urbana e se ajustam ao projeto */
      var SN = V.normSinal ? V.normSinal(T.sinalizacao) : (T.sinalizacao || {});
      corpo.appendChild(E("div", { style: "margin-top:6px;display:flex;align-items:flex-end;flex-wrap:wrap" }, [
        this._sel("Linha central", SN.central, [["tracejada", "tracejada amarela"], ["continua", "contínua amarela"], ["dupla", "dupla contínua amarela"], ["nenhuma", "sem linha central"]], function (v) { gravar(function (c) { c.sinalizacao = V.normSinal(c.sinalizacao); c.sinalizacao.central = v; }); }, { "data-sec-central": "1" }, 210),
        this._campo("Linhas de borda brancas", SN.bordas, function (v) { gravar(function (c) { c.sinalizacao = V.normSinal(c.sinalizacao); c.sinalizacao.bordas = !!v; }); }, 20, "checkbox", { "data-sec-bordas": "1" }),
        this._campo("Desgaste da pista (trilhas de roda)", SN.desgaste, function (v) { gravar(function (c) { c.sinalizacao = V.normSinal(c.sinalizacao); c.sinalizacao.desgaste = !!v; }); }, 20, "checkbox", { "data-sec-desgaste": "1" })]));
      var CAMPOS = { faixa: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], acostamento: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], estacionamento: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], ciclovia: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]],
        sarjeta: [["largura", "Largura (m)"], ["caimento", "Caimento (%)"]], canteiro: [["largura", "Largura (m)"]], meio_fio: [["altura", "Altura (m)"]], calcada: [["faixaServico", "Serviço (m)"], ["faixaLivre", "Livre (m)"], ["faixaAcesso", "Acesso (m)"], ["caimento", "Caimento (%)"]] };
      function tabelaLado(chave, rot) {
        var L = T[chave]; corpo.appendChild(E("div", { style: "margin-top:6px" }, [E("b", { texto: rot + " (do eixo para fora)" })]));
        var linhas = L.map(function (e, i) {
          var campos = arr(CAMPOS[e.tipo]).map(function (c) {
            var inp = E("input", { type: "text", value: e[c[0]] == null ? "" : e[c[0]], title: c[1], style: "width:58px;text-align:right", "data-sec-campo": chave + ":" + i + ":" + c[0] });
            inp.onchange = function () { var nv = num(inp.value, null); gravar(function (cc) { cc[chave][i][c[0]] = nv; }); };
            return E("span", { style: "margin-right:6px;font-size:11px" }, [c[1] + " ", inp]);
          });
          if (e.tipo === "calcada") {
            var ac = E("select", { style: "font-size:11px", title: "Acabamento do passeio", "data-sec-acabamento": chave + ":" + i });
            [["concreto_natural_greige", "concreto vassourado (com juntas)"], ["piso_permeavel", "piso intertravado"]].forEach(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if ((e.material || "concreto_natural_greige") === o[0]) op.selected = true; ac.appendChild(op); });
            ac.onchange = function () { gravar(function (cc) { cc[chave][i].material = ac.value; }); }; campos.unshift(ac);
          }
          if (e.tipo === "meio_fio") {
            var ms = E("select", { style: "font-size:11px", "data-sec-modelo": chave + ":" + i }); Object.keys(V.MODELOS_MEIO_FIO).forEach(function (k) { var o = E("option", { value: k, texto: V.MODELOS_MEIO_FIO[k].rotulo }); if (e.modelo === k) o.selected = true; ms.appendChild(o); });
            ms.onchange = function () { var m = V.MODELOS_MEIO_FIO[ms.value]; gravar(function (cc) { var x = cc[chave][i]; x.modelo = ms.value; x.altura = m.altura; x.topo = m.topo; x.base = m.base; x.raio = m.raio; x.embutido = m.embutido; }); };
            campos.unshift(ms);
            var sn = E("select", { style: "font-size:11px;margin-left:4px", "data-sec-sentido": chave + ":" + i }); [["sobe", "sobe (ao passeio)"], ["desce", "desce (canteiro)"]].forEach(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (e.sentido === o[0]) op.selected = true; sn.appendChild(op); });
            sn.onchange = function () { gravar(function (cc) { cc[chave][i].sentido = sn.value; }); }; campos.push(sn);
          }
          var acoes = E("span", null, [
            self._botao("↑", function () { if (i > 0) gravar(function (cc) { var x = cc[chave].splice(i, 1)[0]; cc[chave].splice(i - 1, 0, x); }); }, { title: "Subir" }), self._botao("↓", function () { if (i < L.length - 1) gravar(function (cc) { var x = cc[chave].splice(i, 1)[0]; cc[chave].splice(i + 1, 0, x); }); }, { title: "Descer" }),
            self._botao("×", function () { if (L.length > 1) gravar(function (cc) { cc[chave].splice(i, 1); }); }, { title: "Remover o elemento", "data-sec-remover": chave + ":" + i })]);
          return [String(i + 1), V.ROTULO[e.tipo] || e.tipo, E("span", { style: "text-align:left;display:inline-block" }, campos), acoes];
        });
        corpo.appendChild(self._tabela(["#", "Elemento", "Medidas", ""], linhas, "font-size:11px"));
        var add = E("select", { style: "font-size:11px", "data-sec-novo": chave }); Object.keys(V.ROTULO).forEach(function (k) { add.appendChild(E("option", { value: k, texto: V.ROTULO[k] })); });
        corpo.appendChild(E("div", null, [add, self._botao("+ elemento", function () { gravar(function (cc) { cc[chave].push({ tipo: add.value }); }); }, { "data-sec-add": chave })]));
      }
      tabelaLado("lado", T.espelhar ? "Lado (direito e esquerdo iguais)" : "Lado direito"); if (!T.espelhar) tabelaLado("ladoE", "Lado esquerdo");
      corpo.appendChild(E("div", { style: "margin-top:8px" }, [E("b", { texto: "Camadas do pavimento (pista e sarjeta)" })]));
      function tabelaCamadas(chave, rot) {
        var linhas = T[chave].map(function (c, i) {
          function inp(campo, v, w) { var e = E("input", { type: "text", value: v, style: "width:" + w + "px;text-align:right", "data-sec-cam": chave + ":" + i + ":" + campo }); e.onchange = function () { gravar(function (cc) { cc[chave][i][campo] = campo === "espessura" || campo === "excesso" ? num(e.value, 0) : e.value; }); }; return e; }
          return [inp("nome", c.nome, 110), inp("material", c.material, 150), inp("espessura", c.espessura, 60), inp("excesso", c.excesso, 50), self._botao("×", function () { gravar(function (cc) { cc[chave].splice(i, 1); }); }, { title: "Remover" })];
        });
        corpo.appendChild(E("div", { style: "margin-top:4px" }, [E("i", { texto: rot })])); corpo.appendChild(self._tabela(["Camada", "Material", "Espessura (m)", "Excesso (m)", ""], linhas, "font-size:11px"));
        corpo.appendChild(self._botao("+ camada", function () { gravar(function (cc) { cc[chave].push({ id: "c" + (cc[chave].length + 1), nome: "Camada", material: "", espessura: 0.1 }); }); }, { "data-sec-addcam": chave }));
      }
      tabelaCamadas("camadas", "Pavimento da pista e da sarjeta (de cima para baixo)"); tabelaCamadas("camadasCalcada", "Passeio (calçada)");
      corpo.appendChild(E("div", { style: "margin-top:4px" }, [this._campo("Fonte do dimensionamento das camadas", T.fonteCamadas, function (v) { gravar(function (cc) { cc.fonteCamadas = v; }); }, 460)]));
    },

    /* ---- aba: corredor */
    _abaCorredor: function (corpo) {
      var self = this, E = this._el.bind(this), O = OP(), cfg = this.cfgCor, eixos = this.eixos(), tipos = this.tipos(), res = this.resultado();
      this._resumoGeral(corpo);
      corpo.appendChild(E("div", { style: "margin:4px 0" }, [E("b", { texto: "Novo corredor" })]));
      if (!cfg.eixoId || !eixos.some(function (e) { return String(e.id) === String(cfg.eixoId); })) cfg.eixoId = eixos.length ? eixos[0].id : "";
      var f = E("div", { style: "display:flex;flex-wrap:wrap;align-items:flex-end" });
      f.appendChild(this._sel("Eixo (com greide)", cfg.eixoId, eixos.map(function (e) { return [e.id, e.nome + (e.greide ? "" : " — sem greide")]; }), function (v) { cfg.eixoId = v; }, { "data-cor-eixo": "1" }, 240));
      f.appendChild(this._sel("Seção-tipo", cfg.tipoPadrao, Object.keys(tipos).map(function (k) { return [k, tipos[k].nome || k]; }), function (v) { cfg.tipoPadrao = v; }, { "data-cor-tipo": "1" }, 300));
      f.appendChild(this._campo("Passo (m)", cfg.passo, function (v) { cfg.passo = num(v, 10); }, 50, "text", { "data-cor-passo": "1" }));
      f.appendChild(this._campo("Talude até o terreno", cfg.talude, function (v) { cfg.talude = !!v; }, 20, "checkbox", { "data-cor-talude": "1" }));
      f.appendChild(this._campo("Corte (H:V)", cfg.corteH, function (v) { cfg.corteH = num(v, 1); }, 50));
      f.appendChild(this._campo("Aterro (H:V)", cfg.aterroH, function (v) { cfg.aterroH = num(v, 1.5); }, 50));
      f.appendChild(this._campo("Fh (opcional)", cfg.fh, function (v) { cfg.fh = v; }, 50));
      f.appendChild(this._botao("Criar corredor", function () {
        if (!cfg.eixoId) { self._msg = "Crie primeiro um eixo e o greide dele (ferramenta Eixo e aba Perfil e greide)."; self.render(); return; }
        var eix = eixos.filter(function (e) { return String(e.id) === String(cfg.eixoId); })[0];
        var o = O.opCorredor({ id: novoId("cor"), nome: "Via " + (eix ? eix.nome : ""), eixoId: cfg.eixoId, tipoPadrao: cfg.tipoPadrao, passo: cfg.passo, talude: { ativo: cfg.talude, corteH: cfg.corteH, aterroH: cfg.aterroH }, fh: num(cfg.fh, null) });
        self._msg = ""; if (self.gravar(o)) { self._cor = o.id; if (eix && !eix.greide) self._msg = "O eixo ainda não tem greide: o corredor só calcula depois (aba Perfil e greide)."; } self.render();
      }, { "data-cor-criar": "1" }, "#d1fae5"));
      corpo.appendChild(f);
      var lista = this.corredores();
      if (!lista.length) { corpo.appendChild(E("p", { texto: "Nenhum corredor ainda." })); return; }
      var at = lista.filter(function (c) { return String(c.id) === String(self._cor); })[0] || lista[lista.length - 1]; this._cor = at.id;
      var barra = E("div", { style: "display:flex;align-items:flex-end;margin-top:8px" });
      barra.appendChild(this._sel("Corredor", at.id, lista.map(function (c) { return [c.id, c.nome || c.id]; }), function (v) { self._cor = v; self.render(); }, { "data-cor-sel": "1" }, 280));
      barra.appendChild(this._botao("Apagar corredor", function () { self.apagar("infCorredorApagar", at.id); self._cor = null; self.render(); }, { "data-cor-apagar": "1" }, "#fee2e2"));
      corpo.appendChild(barra);
      function regrava(fn) { var o = clone(at); fn(o); self.gravar(O.opCorredor(o)); self.render(); }
      var e2 = E("div", null, [
        this._campo("Nome", at.nome, function (v) { regrava(function (o) { o.nome = v; }); }, 180),
        this._sel("Seção-tipo padrão", at.tipoPadrao, Object.keys(tipos).map(function (k) { return [k, tipos[k].nome || k]; }), function (v) { regrava(function (o) { o.tipoPadrao = v; }); }, { "data-cor-tipo-at": "1" }, 280),
        this._campo("Passo (m)", at.passo == null ? 10 : at.passo, function (v) { regrava(function (o) { o.passo = num(v, 10); }); }, 50),
        this._campo("Talude", !at.talude || at.talude.ativo !== false, function (v) { regrava(function (o) { o.talude = o.talude || {}; o.talude.ativo = !!v; }); }, 20, "checkbox"),
        this._campo("Corte H:V", at.talude ? at.talude.corteH : 1, function (v) { regrava(function (o) { o.talude = o.talude || {}; o.talude.corteH = num(v, 1); }); }, 50),
        this._campo("Aterro H:V", at.talude ? at.talude.aterroH : 1.5, function (v) { regrava(function (o) { o.talude = o.talude || {}; o.talude.aterroH = num(v, 1.5); }); }, 50),
        this._campo("Fh", at.fh == null ? "" : at.fh, function (v) { regrava(function (o) { o.fh = v === "" ? null : num(v, null); }); }, 50)]);
      corpo.appendChild(e2);
      /* regiões (seção diferente num trecho, com transição) */
      corpo.appendChild(E("div", { style: "margin-top:4px" }, [E("b", { texto: "Regiões (outra seção-tipo em um trecho; a mudança é gradual na transição, se as seções têm a mesma estrutura)" })]));
      var linhasR = arr(at.regioes).map(function (g, i) {
        function inp(c, v, w) { var e = E("input", { type: "text", value: v, style: "width:" + w + "px;text-align:right", "data-cor-reg": c + i }); e.onchange = function () { regrava(function (o) { o.regioes[i][c] = c === "tipo" ? e.value : num(e.value, 0); }); }; return e; }
        var sl = E("select", { "data-cor-reg": "tipo" + i }); Object.keys(tipos).forEach(function (k) { var op = E("option", { value: k, texto: tipos[k].nome || k }); if (g.tipo === k) op.selected = true; sl.appendChild(op); }); sl.onchange = function () { regrava(function (o) { o.regioes[i].tipo = sl.value; }); };
        return [String(i + 1), inp("s0", g.s0, 70), inp("s1", g.s1, 70), sl, inp("transicao", g.transicao, 60), self._botao("×", function () { regrava(function (o) { o.regioes.splice(i, 1); }); }, { title: "Remover a região" })];
      });
      corpo.appendChild(this._tabela(["#", "De (m)", "Até (m)", "Seção-tipo", "Transição (m)", ""], linhasR, "font-size:11px"));
      corpo.appendChild(this._botao("+ região", function () { var c = res && res.corredores.filter(function (x) { return x.id === at.id; })[0], fim = c && c.ok ? c.R.estacoes[c.R.estacoes.length - 1].s : 100; regrava(function (o) { o.regioes = o.regioes || []; o.regioes.push({ s0: 0, s1: Math.round(fim / 2), tipo: at.tipoPadrao, transicao: 0 }); }); }, { "data-cor-addreg": "1" }));
      /* resultados */
      var item = res && res.corredores.filter(function (x) { return x.id === at.id; })[0];
      if (!item) { this._msgs(corpo, (res ? res.avisos : []).filter(function (a) { return a.indexOf(at.nome || at.id) >= 0; })); return; }
      if (!item.ok) { this._msgs(corpo, [item.motivo || "O corredor não calculou."]); return; }
      var R = item.R, t = R.totais;
      corpo.appendChild(E("div", { "data-cor-resultado": "1", style: "margin:8px 0 2px;font-weight:600", texto: "Resultados: comprimento " + fm(t.comprimento, 2) + " m · corte " + fm(R.volCorte, 2) + " m³ (plataforma " + fm(t.corteP, 2) + " + talude " + fm(t.corteT, 2) + ") · aterro " + fm(R.volAterro, 2) + " m³ (plataforma " + fm(t.aterroP, 2) + " + talude " + fm(t.aterroT, 2) + ")" }));
      corpo.appendChild(this._tabela(["Quantidade", "Valor", "Un."], [["Revestimento da pista", fm(t.revestimento, 2), "m²"], ["Sarjeta (área)", fm(t.sarjeta, 2), "m²"], ["Calçada", fm(t.calcada, 2), "m²"], ["Canteiro", fm(t.canteiro, 2), "m²"], ["Ciclovia", fm(t.ciclo, 2), "m²"], ["Talude (superfície)", fm(t.taludeArea, 2), "m²"], ["Meio-fio", fm(t.meioFioM, 2), "m"], ["Sarjeta (comprimento)", fm(t.sarjetaM, 2), "m"], ["Concreto do meio-fio", fm(t.concretoMeioFio, 3), "m³"]]));
      var cam = Object.keys(t.camadas || {}).map(function (id) { var c = t.camadas[id]; return [c.nome, c.material, fm(c.espessura, 3), fm(c.volume, 2)]; }).concat(Object.keys(t.camadasCalcada || {}).map(function (id) { var c = t.camadasCalcada[id]; return [c.nome + " (passeio)", c.material, fm(c.espessura, 3), fm(c.volume, 2)]; }));
      if (cam.length) corpo.appendChild(this._tabela(["Camada", "Material", "Espessura (m)", "Volume (m³)"], cam));
      this._msgs(corpo, R.avisos); this._msgs(corpo, R.pendencias, "#92400e");
    },

    /* ---- aba: interseção */
    _abaInterseccao: function (corpo) {
      var self = this, E = this._el.bind(this), O = OP(), cfg = this.cfgInt, cors = this.corredores(), res = this.resultado();
      this._resumoGeral(corpo);
      corpo.appendChild(E("div", { style: "margin:4px 0" }, [E("b", { texto: "Nova interseção (os dois eixos têm de se cruzar)" })]));
      var ids = cors.map(function (c) { return String(c.id); });
      if (ids.indexOf(String(cfg.a)) < 0) cfg.a = ids[0] || ""; if (ids.indexOf(String(cfg.b)) < 0 || String(cfg.b) === String(cfg.a)) cfg.b = ids.filter(function (x) { return x !== String(cfg.a); })[0] || "";
      var op = cors.map(function (c) { return [c.id, c.nome || c.id]; });
      var f = E("div", { style: "display:flex;flex-wrap:wrap;align-items:flex-end" });
      f.appendChild(this._sel("Tipo", cfg.tipo, [["T", "T (a secundária termina na principal)"], ["cruz", "Cruz (a secundária atravessa)"]], function (v) { cfg.tipo = v; }, { "data-int-tipo": "1" }, 260));
      f.appendChild(this._sel("Via principal", cfg.a, op, function (v) { cfg.a = v; }, { "data-int-a": "1" }, 220));
      f.appendChild(this._sel("Via secundária", cfg.b, op, function (v) { cfg.b = v; }, { "data-int-b": "1" }, 220));
      f.appendChild(this._campo("Raio de esquina (m; vazio = valor inicial 6,00, pendente)", cfg.raio, function (v) { cfg.raio = v; }, 70, "text", { "data-int-raio": "1" }));
      f.appendChild(this._sel("Lado (T)", cfg.lado, [["", "automático"], ["1", "direito da principal"], ["-1", "esquerdo da principal"]], function (v) { cfg.lado = v; }, { "data-int-lado": "1" }, 160));
      f.appendChild(this._botao("Criar interseção", function () {
        var o = O.opIntersecao({ id: novoId("int"), tipo: cfg.tipo, corredorA: cfg.a, corredorB: cfg.b, raio: num(cfg.raio, null), lado: cfg.lado === "" ? null : Number(cfg.lado) });
        if (!o) { self._msg = "Escolha duas vias diferentes (crie os corredores antes)."; self.render(); return; }
        self._msg = ""; if (self.gravar(o)) self._int = o.id; self.render();
      }, { "data-int-criar": "1" }, "#d1fae5"));
      corpo.appendChild(f);
      var lista = O.dasOps(this._ops()).intersecoes;
      if (!lista.length) { corpo.appendChild(E("p", { texto: "Nenhuma interseção ainda." })); return; }
      lista.forEach(function (o) {
        var r = res && res.intersecoes.filter(function (x) { return x.id === o.id; })[0], nome = function (id) { var c = cors.filter(function (x) { return String(x.id) === String(id); })[0]; return c ? (c.nome || c.id) : id + " (apagado)"; };
        var cx = E("div", { "data-int-item": o.id, style: "border:1px solid #d1d5db;border-radius:4px;padding:6px 8px;margin:6px 0" });
        cx.appendChild(E("b", { texto: (o.tipo === "T" ? "T" : "Cruz") + ": " + nome(o.corredorA) + " × " + nome(o.corredorB) + ", raio " + (o.raio != null ? fm(o.raio, 2) + " m" : "6,00 m (valor inicial)") + " " }));
        cx.appendChild(self._botao("Apagar", function () { self.apagar("infIntersecaoApagar", o.id); self.render(); }, { "data-int-apagar": o.id }, "#fee2e2"));
        if (!r || !r.ok) { self._msgs(cx, [r ? (r.motivo || "não montada") : "sem resultado"]); }
        else {
          var q = r.M.quant, pl = r.plano;
          cx.appendChild(E("div", { "data-int-resultado": o.id, texto: "Cruzamento na estaca " + fm(pl.ponto.s1, 2) + " da principal e " + fm(pl.ponto.s2, 2) + " da secundária; ângulo " + fm(pl.angulo * 180 / Math.PI, 1) + "°. Janela na principal: " + pl.principal.aberturas.map(function (j) { return fm(j.s0, 2) + " a " + fm(j.s1, 2) + " m"; }).join("; ") + "." }));
          cx.appendChild(self._tabela(["Esquina", "Valor", "Un."], [["Pavimento acrescentado (arredondamento)", fm(r.M.lados.reduce(function (s, L) { return s + (L.areaPavimento || 0); }, 0), 2), "m²"], ["Meio-fio em volta das esquinas", fm(q.meioFioM, 2), "m"], ["Sarjeta", fm(q.sarjetaM, 2), "m"], ["Passeio de canto", fm(q.calcadaM2, 2), "m²"], ["Rampas de acessibilidade", String(q.nRampas), "un"], ["Piso tátil (alerta)", fm(q.pisoTatilM2, 2), "m²"]]));
        }
        self._msgs(cx, r ? r.avisos : []); self._msgs(cx, r ? r.pendencias : [], "#92400e");
        corpo.appendChild(cx);
      });
    },

    /* ---- aba: famílias */
    _abaFamilias: function (corpo) {
      var self = this, E = this._el.bind(this), O = OP(), cfg = this.cfgFam, cors = this.corredores(), res = this.resultado();
      this._resumoGeral(corpo);
      corpo.appendChild(E("div", { style: "margin:4px 0" }, [E("b", { texto: "Colocar uma família na via (por estaca e lado)" })]));
      var ids = cors.map(function (c) { return String(c.id); }); if (ids.indexOf(String(cfg.corredor)) < 0) cfg.corredor = ids[0] || "";
      var f = E("div", { style: "display:flex;flex-wrap:wrap;align-items:flex-end" });
      f.appendChild(this._sel("Família", cfg.familia, [["boca_lobo", "Boca de lobo"], ["pv", "Poço de visita"], ["rampa", "Rampa de acessibilidade"]], function (v) { cfg.familia = v; self.render(); }, { "data-fam-tipo": "1" }, 200));
      f.appendChild(this._sel("Corredor", cfg.corredor, cors.map(function (c) { return [c.id, c.nome || c.id]; }), function (v) { cfg.corredor = v; }, { "data-fam-corredor": "1" }, 220));
      f.appendChild(this._campo("Estaca (m)", cfg.s, function (v) { cfg.s = v; }, 70, "text", { "data-fam-s": "1" }));
      f.appendChild(this._sel("Lado", String(cfg.lado), [["1", "direito"], ["-1", "esquerdo"]], function (v) { cfg.lado = Number(v); }, { "data-fam-lado": "1" }, 110));
      if (cfg.familia === "boca_lobo") { f.appendChild(this._sel("Tipo", cfg.tipoBL, [["BLS", "Simples (guia-chapéu)"], ["BLG", "Com grelha"]], function (v) { cfg.tipoBL = v; }, { "data-fam-bl": "1" }, 170)); f.appendChild(this._campo("Profundidade da caixa (m)", cfg.h, function (v) { cfg.h = num(v, 1); }, 60, "text", { "data-fam-h": "1" })); }
      if (cfg.familia === "pv") f.appendChild(this._sel("Diâmetro (cm)", String(cfg.D), [["40", "40"], ["60", "60"], ["80", "80"], ["100", "100"], ["120", "120"], ["150", "150"]], function (v) { cfg.D = Number(v); }, { "data-fam-d": "1" }, 90));
      if (cfg.familia === "rampa") f.appendChild(this._campo("Largura da rampa (m)", cfg.largura, function (v) { cfg.largura = num(v, 1.5); }, 60, "text", { "data-fam-larg": "1" }));
      f.appendChild(this._botao("Colocar", function () {
        var o = O.opFamiliaVia({ id: novoId("fam"), familia: cfg.familia, corredorId: cfg.corredor, s: num(cfg.s, NaN), lado: cfg.lado, h: cfg.h, tipoBL: cfg.tipoBL, D: cfg.D, largura: cfg.largura });
        if (!o) { self._msg = "Informe o corredor e a estaca (m)."; self.render(); return; }
        self._msg = ""; self.gravar(o); self.render();
      }, { "data-fam-colocar": "1" }, "#d1fae5"));
      corpo.appendChild(f);
      var lista = O.dasOps(this._ops()).familias;
      if (!lista.length) { corpo.appendChild(E("p", { texto: "Nenhuma família colocada ainda." })); return; }
      var linhas = lista.map(function (o) {
        var r = res && res.familias.filter(function (x) { return x.id === o.id; })[0], c = cors.filter(function (x) { return String(x.id) === String(o.corredorId); })[0], m = r && r.medidas;
        var det = !r ? "sem resultado" : (!r.ok ? (r.motivo || "não colocada") : (o.familia === "boca_lobo" ? "abertura " + fm(m.abertura, 2) + " m, profundidade " + fm(o.h, 2) + " m" : (o.familia === "pv" ? "Ø " + fm(m.D, 0) + " cm, caixa H " + fm(m.H, 2) + " m" : "rampa " + fm(m.largura, 2) + " × " + fm(m.comprimento, 2) + " m, i " + fm(m.inclinacao * 100, 2) + " %, piso tátil " + fm(m.alerta ? m.alerta.area : 0, 2) + " m²")));
        return [OP().FAMILIAS[o.familia], c ? (c.nome || c.id) : o.corredorId + " (apagado)", fm(o.s, 2), o.lado > 0 ? "direito" : "esquerdo", det, self._botao("×", function () { self.apagar("infFamiliaViaApagar", o.id); self.render(); }, { title: "Remover", "data-fam-apagar": o.id })];
      });
      corpo.appendChild(this._tabela(["Família", "Corredor", "Estaca (m)", "Lado", "Medidas", ""], linhas, "font-size:11px"));
      this._msgs(corpo, res ? res.familias.filter(function (x) { return !x.ok; }).map(function (x) { return x.motivo; }) : []);
      var pf = []; if (res) res.familias.forEach(function (x) { arr(x.pendencias).forEach(function (p) { if (pf.indexOf(p) < 0) pf.push(p); }); }); this._msgs(corpo, pf, "#92400e");
    }
  };
  global.InfViaUI = InfViaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfViaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
