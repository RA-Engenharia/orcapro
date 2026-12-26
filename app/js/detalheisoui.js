/* =========================================================================
 * detalheisoui.js — a fiação do DETALHE ISOMÉTRICO PARAMÉTRICO (motor: js/detalheiso.js)
 *
 * Junta o que o motor precisa (rede, louças, fichas, cálculo), guarda o último
 * plano de cada vista, entrega as anotações derivadas ao js/bimanot.js e traduz
 * o que a pessoa faz nelas (mover, escrever, apagar) em AJUSTE DA VISTA.
 *
 * ⚠ Nada aqui grava op do MODELO (tubo, parede, DN, caimento): só o ajuste da
 * vista (op "vistaAjuste" do js/bimmodelovista.js). Gerar ou mexer numa vista
 * nunca altera a obra.
 * ===================================================================== */
(function (global) {
  "use strict";

  function B() { return global.BIM; }
  function M() { return global.BimModeloVista; }
  function P() { return global.Bim2D; }
  function DI() { return global.DetalheIso; }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function ehDerivada(o) { return o && typeof o.id === "string" && o.id.indexOf("di|") === 0; }

  var DetalheIsoUI = {
    _c: {},

    estado: function () { try { return B().editarEstado().estado; } catch (e) { return null; } },
    vista: function (id) { var m = M(), v = m && m.estado ? m.estado().vistas[id] : null; return v && v.iso && v.iso.param ? v : null; },
    ehParametrica: function (id) { return !!this.vista(id); },

    /* a cota do piso do nível da vista e o teto (o nível de cima) */
    niveisDe: function (nivelId) {
      var p = P(), L = p && p.niveis ? p.niveis() : [], piso = null, teto = null;
      L.forEach(function (n) { if (String(n.id) === String(nivelId)) piso = n.y; });
      if (piso === null) piso = L.length ? L[0].y : 0;
      L.forEach(function (n) { if (n.y > piso + 0.5 && (teto === null || n.y < teto)) teto = n.y; });
      return { piso: piso, teto: teto === null ? piso + 3 : teto };
    },

    /* PRESSÃO SÓ DO CÁLCULO: sem resultado, ou com resultado que já não vale para o modelo aberto, não há número nenhum — e a
       mensagem diz o que fazer. O resultado não sobrevive a recarregar a página: dimensionar de novo. */
    dados: function () {
      var out = { pressao: null, minimo: null, semPressao: "" }, U = global.HidCalcUI, E = null;
      try { E = U ? U.estado : null; } catch (e) { E = null; }
      if (!E || !E.resultado) { out.semPressao = "o cálculo ainda não foi feito nesta sessão. Use Hidrossanitário › Dimensionar."; return out; }
      var velho = true;
      try { velho = !!(U.modeloMudou && U.modeloMudou()) || (E.chave != null && !!U.chaveCalculo && E.chave !== U.chaveCalculo()); } catch (e1) { velho = true; }
      if (velho) { out.semPressao = "o modelo mudou depois do cálculo. Dimensione de novo (Hidrossanitário › Dimensionar)."; return out; }
      var res = E.resultado; try { if (U.resultadoDocumentos) res = U.resultadoDocumentos() || res; } catch (e2) {}
      var HI = global.HidIsometrico, HP = global.HidPranchas, ix = null;
      try { ix = HI && HI.indicesResultado ? HI.indicesResultado(res) : null; } catch (e3) { ix = null; }
      if (!ix || !HP || !HP._int || !HP._int.textoPressao) { out.semPressao = "o módulo das pranchas do hidrossanitário não carregou. Abra o Hidrossanitário e tente de novo."; return out; }
      /* a água quente com a MESMA conta da fria (o índice das pranchas só traz os pontos da fria) */
      var aq = { pontoAF: {} }, SQ = res && res.sistemas && res.sistemas.agua_quente;
      ((SQ && SQ.pontos) || []).forEach(function (pt) {
        if (pt.famInst == null || pt.pressaoDinamica_kpa == null) return;
        var pm = null; (SQ.trechos || []).forEach(function (t) { if (pm == null && t.para === pt.no && t.pressaoMontante_kpa != null) pm = t.pressaoMontante_kpa; });
        aq.pontoAF[pt.famInst] = { pj_kpa: pt.pressaoDinamica_kpa, pm_kpa: pm };
      });
      out.pressao = function (famInst, sis) { var t = HP._int.textoPressao(sis === "agua_quente" ? aq : ix, famInst); return t ? t.split(" / ").join("\n") : null; };
      out.minimo = function (trechoId, sis) { var o = ix[sis] && ix[sis][trechoId]; return o && o.declividadeMin_pct != null ? o.declividadeMin_pct : null; };
      return out;
    },
    chaveDados: function () {
      var U = global.HidCalcUI, E = null; try { E = U ? U.estado : null; } catch (e) {}
      return E && E.resultado ? "c" + (E.chave || "") + "|" + (E.opsNoCalculo || "") : "-";
    },

    /* o que o motor precisa, do modelo aberto. `extra` troca ajustes (a prévia do giro) */
    entrada: function (nivelId, ret, ajustes, escala, vista) {
      var b = B(), st = this.estado(); if (!st) return null;
      var I = global.BimInst, FP = global.HidFichaPeca, AC = global.BimAcabamento, R = null;
      try { R = I ? I.rede(st, b.familiaAvaliar) : null; } catch (e1) { R = null; }
      var n = this.niveisDe(nivelId), p = P();
      return { estado: st, R: R, ret: ret, piso: n.piso, teto: n.teto, escala: escala, vista: vista, aj: ajustes,
        loucas: p && p._loucasDe ? p._loucasDe(st, true) : [],
        /* o nome do aparelho do ponto ("LAVATÓRIO"…): é o que diz de quem são a altura e a pressão */
        aparelho: function (famInst) {
          try {
            var fi = null; (st.familias || []).forEach(function (x) { if (String(x.id) === String(famInst)) fi = x; });
            var nome = ""; if (fi) global.FamiliaUI.biblioteca().forEach(function (f) { if (f.id === fi.famId) nome = f.nome || ""; });
            return nome;
          } catch (e4) { return ""; }
        },
        fichaDe: function (uid) { try { return FP ? FP.montar(st, b.familiaAvaliar, R, uid, null) : null; } catch (e2) { return null; } },
        acabamento: function (q) { try { return AC && AC.ambienteNoPonto ? AC.ambienteNoPonto(st, q) : null; } catch (e3) { return null; } },
        dados: this.dados() };
    },

    _chave: function (v) {
      var ops = []; try { ops = B().editarOps() || []; } catch (e) {}
      var ult = ""; try { ult = JSON.stringify(ops[ops.length - 1] || ""); } catch (e1) {}
      return ops.length + "|" + ult.slice(0, 400) + "|" + ult.length + "|" + JSON.stringify(v.iso) + "|" + v.escala + "|" + this.chaveDados();
    },
    /* o plano da vista, refeito quando o modelo, a vista ou o cálculo mudam */
    plano: function (v) {
      if (!v || !v.iso || !v.iso.param || !DI()) return null;
      var k = this._chave(v), c = this._c[v.id];
      if (c && c.k === k) return c.p;
      var o = this.entrada(v.nivelId, v.detRet, v.iso, v.escala, v.id);
      var p = o ? DI().planejar(o) : { ok: false, motivo: "Abra um modelo primeiro.", itens: [], faltas: [] };
      this._c[v.id] = { k: k, p: p };
      return p;
    },
    limpar: function (id) { if (id) delete this._c[id]; else this._c = {}; },
    itens: function (vistaId) {
      var v = this.vista(vistaId); if (!v) return [];
      var p = this.plano(v); return p && p.ok ? p.itens : [];
    },

    /* ------------------------------------------------------------ CRIAR */
    criar: function (idPlanta, ret, opc) {
      var m = M(), p2 = P(), d = p2.def(idPlanta), D = global.DetalheCorte, st = this.estado();
      opc = opc || {};
      if (!m || !d || !st || !DI()) { toast("O detalhe é marcado numa planta aberta.", "aviso"); return null; }
      var o0 = this.entrada(d.nivel.id, ret, {}, null, "");
      var giro = DI().giroInicial(st, ret, opc.olhar), escala = opc.escala || null;
      var listas = [DI().listaDe(opc.sistemas)];
      if (opc.sistemas === "cada") {
        listas = DI().sistemasNaRegiao(o0.R, ret).map(function (s) { return [s]; });
        if (!listas.length) { toast("Nesta região não há tubulação de água, esgoto, ventilação nem pluvial: nada foi criado.", "aviso"); return null; }
      }
      var planos = [], motivo = "";
      for (var i = 0; i < listas.length; i++) {
        var o = {}; Object.keys(o0).forEach(function (k) { o[k] = o0[k]; });
        o.aj = { giro: giro, sis: listas[i] }; o.escala = escala; o.semAnotacoes = true;
        var p = DI().planejar(o);
        if (p.ok) planos.push({ p: p, sis: listas[i] }); else motivo = p.motivo;
      }
      if (!planos.length) { toast(motivo || "Nada para mostrar nesta região.", "aviso"); return null; }
      /* o corte e o isométrico do MESMO retângulo levam o mesmo número */
      var n = m.proximoDetalhe(), vs = m.estado().vistas, usados = {};
      Object.keys(vs).forEach(function (k) { usados[String(vs[k].nome || "").toLowerCase()] = 1; });
      Object.keys(vs).some(function (k) {
        var q = vs[k]; if (!q.detalhe || !D.mesmoRet(q.detRet, ret)) return false;
        if (planos.some(function (x) { return usados[DI().nomeVista(q.numero, x.sis).toLowerCase()]; })) return false;
        n = q.numero; return true;
      });
      var linha = D.linhaDoRet(o0.R, ret, opc.olhar).linha; linha.inv = false;
      var campos = planos.map(function (x) {
        var iso = {}; Object.keys(x.p.ajustes).forEach(function (k) { iso[k] = x.p.ajustes[k]; }); iso.param = 1; iso.sx = x.p.iso.sx; iso.sz = x.p.iso.sz;
        return { nome: DI().nomeVista(n, x.sis), numero: String(n), marca: "D" + n, detalhe: true, detFrente: 0, detPiso: x.p.piso, detRet: { x0: ret.x0, z0: ret.z0, x1: ret.x1, z1: ret.z1 },
          iso: iso, nivelId: d.nivel.id, disciplina: "hidraulica", discExp: true, nivelDetalhe: "alto", escala: x.p.escala, semModelo: true, linha: linha,
          recorte: { ativo: true, visivel: false, x0: x.p.recorte.x0, y0: x.p.recorte.y0, x1: x.p.recorte.x1, y1: x.p.recorte.y1 } };
      });
      var novas = m.criarDetalhes(campos);
      if (!novas.length) return null;
      var v = novas[0], msg = novas.length > 1
        ? novas.length + " vistas criadas (" + novas.map(function (q) { return "“" + q.nome + "”"; }).join(", ") + "): estão no Navegador › Vistas de detalhe. Um Ctrl+Z tira todas."
        : "“" + v.nome + "” criada (1:" + v.escala + "): está no Navegador › Vistas de detalhe; arraste para a folha.";
      var r = p2._p6Depois(v, true, msg);
      this.avisarFaltas(v);
      return r;
    },
    /* o que não deu para escrever (pressão sem cálculo): diz, em vez de calar */
    avisarFaltas: function (v) {
      var p = this.plano(v);
      if (p && p.ok && p.faltas.length) toast(p.faltas.join(" "), "aviso");
    },

    /* ------------------------------------------------------------ AJUSTAR A VISTA (um Ctrl+Z por ação) */
    mudar: function (id, rotulo, fn) {
      var m = M(), v = this.vista(id); if (!v) return false;
      var self = this, nomeNovo = null;
      var ret = m.mutar(rotulo, [{ a: "vistas", k: id }], function () {
        var atual = m.estado().vistas[id], iso = copia(atual.iso);
        var n = copia(atual);
        if (fn(iso, n) === false) return false;
        n.iso = iso;
        /* o quadro, o piso e a caixa saem de novo do modelo: é o que a folha usa para medir a vista */
        self.limpar(id);
        var p = self.plano(n); self.limpar(id);
        if (!p || !p.ok) { toast((p && p.motivo) || "Não consegui refazer o isométrico.", "aviso"); return false; }
        Object.keys(p.ajustes).forEach(function (k) { n.iso[k] = p.ajustes[k]; }); n.iso.param = 1; n.iso.sx = p.iso.sx; n.iso.sz = p.iso.sz;
        n.recorte = { ativo: true, visivel: false, x0: p.recorte.x0, y0: p.recorte.y0, x1: p.recorte.x1, y1: p.recorte.y1 };
        n.detPiso = p.piso;
        nomeNovo = self.nomeAutomatico(atual, p.ajustes.sis);
        if (nomeNovo) n.nome = nomeNovo;
        m.estado().vistas[id] = m.normVista(n);
      });
      if (ret !== false) {
        self.limpar(id);
        if (nomeNovo && m._renomearAba) { m._renomearAba(id, nomeNovo); try { m._arvore(); } catch (eA) {} }
        self.esquecerFolha(id); self.redesenhar(id);
      }
      return ret !== false;
    },
    /* trocou o sistema: o nome que o programa deu acompanha; o nome que a pessoa escreveu fica */
    nomeAutomatico: function (v, lista) {
      var r = /^Detalhe (\d+) - Isométrico( [a-zA-ZÀ-ÿ ,]+?)?( \(\d+\))?$/.exec(String(v.nome || "")); if (!r) return null;
      var base = DI().nomeVista(r[1], lista), antes = DI().nomeVista(r[1], v.iso && v.iso.sis);
      if (base === antes) return null;
      var usados = {}, vs = M().estado().vistas; Object.keys(vs).forEach(function (k) { if (k !== v.id) usados[String(vs[k].nome || "").toLowerCase()] = 1; });
      var nome = base, i = 2; while (usados[nome.toLowerCase()]) nome = base + " (" + (i++) + ")";
      return nome;
    },
    redesenhar: function (id) {
      var p = P();
      try { if (p && p._cache && p._cache[id]) p.redesenhar(id, true); } catch (e) {}
    },
    esquecerFolha: function (id) {
      try { var F = global.BimFolhaUI && global.BimFolhaUI._desenhos; if (F) Object.keys(F).forEach(function (k) { if (k === id || k.indexOf(id + "@") === 0 || k.indexOf(id + "#") === 0) delete F[k]; }); } catch (e) {}
    },
    repintar: function () { var m = M(); try { if (m && m._repintarProps) m._repintarProps(); } catch (e) {} },

    /* ------------------------------------------------------------ PROPRIEDADES */
    secoes: function (id, v) {
      var self = this, D = DI(), p = this.plano(v), q = D.normAjustes(v.iso), md = this.modoDe(id);
      function botao(pid, rotulo, texto, fn) { return { id: pid, rotulo: rotulo, tipo: "botao", rotuloBotao: texto, fn: function () { fn(); self.repintar(); } }; }
      var vista = [
        { id: "iso:sis", rotulo: "Sistemas", tipo: "lista", valor: D.idDe(q.sis), opcoes: D.OPCOES },
        { id: "iso:giro", rotulo: "Giro", unidade: "°", tipo: "numero", passo: 5, valor: Math.round(q.giro * 10) / 10 },
        { id: "iso:incl", rotulo: "Inclinação", unidade: "°", tipo: "numero", passo: 5, valor: Math.round(q.incl * 10) / 10 }
      ];
      D.CANTOS.forEach(function (c) {
        vista.push(botao("iso:canto:" + c.giro, "Canto", c.rotulo, function () { self.mudar(id, "Girar o isométrico", function (iso) { iso.giro = c.giro; iso.incl = D.INCL_ISO; }); }));
      });
      vista.push(botao("iso:girar", "Com o mouse", md === "girar" ? "Terminar de girar" : "Girar arrastando", function () { self.alternar(id, "girar"); }));
      var secs = [{ nome: "Isométrico", params: vista },
        { nome: "Anotações automáticas", params: D.GRUPOS.map(function (g) { return { id: "iso:g:" + g.id, rotulo: g.rotulo, tipo: "sim-nao", valor: q.grupos[g.id] !== 0 }; }) }];
      if (!p || !p.ok) { secs.push({ nome: "Atenção", params: [{ id: "iso:erro", rotulo: "Desenho", leitura: true, valor: (p && p.motivo) || "sem desenho" }] }); return secs; }
      var vezes = {}, pars = p.paredes.filter(function (w) { return w.caixa; }).map(function (w) {
        var nome = "Parede " + w.lado; vezes[nome] = (vezes[nome] || 0) + 1;
        return { id: "iso:par:" + w.id, rotulo: nome + (vezes[nome] > 1 ? " " + vezes[nome] : "") + " (" + String(Math.round(w.comprimento * 100) / 100).replace(".", ",") + " m)", tipo: "sim-nao", valor: !!w.vis };
      });
      if (Object.keys(q.par).length) pars.push(botao("iso:par-auto", "Escolha feita à mão", "Voltar ao automático", function () { self.mudar(id, "Paredes no automático", function (iso) { iso.par = {}; }); }));
      if (pars.length) secs.push({ nome: "Paredes", params: pars });
      var r = p.ret, c = p.caixaPar, r2 = function (x) { return Math.round(x * 100) / 100; };
      var corte = [
        { id: "iso:corte:h", rotulo: "Altura da parede", unidade: "m", tipo: "numero", passo: 0.1, valor: r2(p.alturaParede) },
        { id: "iso:corte:o", rotulo: "Lado oeste", unidade: "m", tipo: "numero", passo: 0.1, valor: r2(r.x0 - c.x0) },
        { id: "iso:corte:l", rotulo: "Lado leste", unidade: "m", tipo: "numero", passo: 0.1, valor: r2(c.x1 - r.x1) },
        { id: "iso:corte:n", rotulo: "Lado norte", unidade: "m", tipo: "numero", passo: 0.1, valor: r2(r.z0 - c.z0) },
        { id: "iso:corte:s", rotulo: "Lado sul", unidade: "m", tipo: "numero", passo: 0.1, valor: r2(c.z1 - r.z1) },
        botao("iso:alcas", "Na vista", md === "corte" ? "Esconder as alças" : "Ajustar arrastando", function () { self.alternar(id, "corte"); })
      ];
      if (q.corte) corte.push(botao("iso:corte-auto", "Corte feito à mão", "Voltar ao automático", function () { self.mudar(id, "Corte das paredes no automático", function (iso) { iso.corte = null; }); }));
      secs.push({ nome: "Corte das paredes (não corta o tubo)", params: corte });
      if (p.faltas.length) secs.push({ nome: "Atenção", params: p.faltas.map(function (t, i) { return { id: "iso:falta:" + i, rotulo: "Aviso", leitura: true, valor: t }; }) });
      return secs;
    },
    /* uma propriedade "iso:…" mudou no painel */
    prop: function (id, pid, valor) {
      var D = DI(), m;
      if (pid === "iso:sis") return this.mudar(id, "Sistemas do isométrico", function (iso) { iso.sis = D.listaDe(valor); });
      if (pid === "iso:giro" || pid === "iso:incl") {
        if (!isFinite(+valor)) return false;
        return this.mudar(id, "Girar o isométrico", function (iso) { iso[pid.slice(4)] = +valor; });
      }
      if ((m = /^iso:g:(\w+)$/.exec(pid))) return this.mudar(id, "Anotações do isométrico", function (iso) { iso.grupos = copia(iso.grupos) || {}; iso.grupos[m[1]] = valor ? 1 : 0; });
      if ((m = /^iso:par:(.+)$/.exec(pid))) return this.parede(id, m[1], !!valor);
      if ((m = /^iso:corte:([holns])$/.exec(pid))) return this.corte(id, m[1], valor);
      return false;
    },
    parede: function (id, parede, ver) {
      return this.mudar(id, ver ? "Mostrar parede" : "Esconder parede", function (iso) { iso.par = copia(iso.par) || {}; iso.par[parede] = ver ? 1 : 0; });
    },
    corte: function (id, lado, valor) {
      return this.mudar(id, "Cortar parede", function (iso) {
        var c = copia(iso.corte) || {};
        if (valor === "" || valor == null || !isFinite(+valor)) delete c[lado]; else c[lado] = +valor;
        iso.corte = c;
      });
    },

    /* ------------------------------------------------------------ NA VISTA: girar arrastando, alças do corte, clicar na parede
     * Tudo aqui é desenho POR CIMA na tela (grupo .diso-ui): nada disto vai para a folha, o PDF ou o DXF. */
    _modo: null, _arr: null, _pend: null,
    modoDe: function (id) { return this._modo && this._modo.id === id ? this._modo.tipo : ""; },
    alternar: function (id, tipo) {
      var antes = this.modoDe(id);
      this.sair();
      if (antes === tipo) { this.status("Pronto."); return; }
      this._modo = { id: id, tipo: tipo };
      this.ligarEsc();
      this.camada(id);
      this.status(tipo === "girar" ? "Arraste na vista para girar (de lado: giro; para cima e para baixo: inclinação). Esc termina."
        : "Arraste as alças para cortar a parede: a de cima muda a altura, as do piso mudam os lados. O tubo não é cortado. Esc termina.");
    },
    sair: function () {
      var id = this._modo && this._modo.id;
      this._modo = null; this._arr = null; this._pend = null; this.fecharBalao();
      if (id) this.camada(id);
    },
    status: function (t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} },
    ligarEsc: function () {
      var self = this; if (this._esc || !global.document) return;
      this._esc = function (ev) { if (ev.key === "Escape" && (self._modo || self._balao)) { self.sair(); self.repintar(); ev.stopPropagation(); } };
      global.document.addEventListener("keydown", this._esc, true);
    },
    _svg: function (id) { var p = P(), c = p && p._cache ? p._cache[id] : null; return c && c.svg ? c : null; },
    _el: function (pai, tag, attrs) {
      var e = global.document.createElementNS("http://www.w3.org/2000/svg", tag);
      Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
      pai.appendChild(e); return e;
    },
    _limparCamada: function (c) { var g = c.svg.querySelector("g.diso-ui"); if (g) g.parentNode.removeChild(g); },
    /* px de tela em unidades do desenho */
    _px: function (id, n) { var p = P(), e = p && p.escalaTela ? p.escalaTela(id) : 0; return n / (e > 0 ? e : 100); },
    camada: function (id) {
      var c = this._svg(id); if (!c) return;
      this._limparCamada(c);
      var md = this.modoDe(id);
      c.svg.style.cursor = md === "girar" ? "grab" : "";
      if (md !== "corte") return;
      var v = this.vista(id), p = v ? this.plano(v) : null; if (!p || !p.ok) return;
      this.alcas(id, c, p, p.caixaPar, p.alturaParede);
    },
    /* a caixa do corte das paredes em arame e as 5 alças */
    alcas: function (id, c, p, caixa, altura) {
      var cam = p.cam, g = this._el(c.svg, "g", { "class": "diso-ui" }), y0 = p.piso, y1 = p.piso + altura, self = this;
      function xy(x, y, z) { var q = { x: x, y: y, z: z }; return [cam.x(q), cam.y(q)]; }
      var X = [caixa.x0, caixa.x1], Z = [caixa.z0, caixa.z1], d = "";
      function seg(a, b) { d += "M" + a[0] + " " + a[1] + "L" + b[0] + " " + b[1]; }
      [y0, y1].forEach(function (y) { Z.forEach(function (z) { seg(xy(X[0], y, z), xy(X[1], y, z)); }); X.forEach(function (x) { seg(xy(x, y, Z[0]), xy(x, y, Z[1])); }); });
      X.forEach(function (x) { Z.forEach(function (z) { seg(xy(x, y0, z), xy(x, y1, z)); }); });
      this._el(g, "path", { d: d, fill: "none", stroke: "#1f6fd6", "stroke-width": "1.2", "stroke-dasharray": "6 4", "vector-effect": "non-scaling-stroke" });
      var xc = (caixa.x0 + caixa.x1) / 2, zc = (caixa.z0 + caixa.z1) / 2;
      var pontos = { h: xy(cam.sx > 0 ? caixa.x0 : caixa.x1, y1, cam.sz > 0 ? caixa.z0 : caixa.z1), o: xy(caixa.x0, y0, zc), l: xy(caixa.x1, y0, zc), n: xy(xc, y0, caixa.z0), s: xy(xc, y0, caixa.z1) };
      var nomes = { h: "Altura da parede", o: "Lado oeste", l: "Lado leste", n: "Lado norte", s: "Lado sul" };
      Object.keys(pontos).forEach(function (k) {
        var h = self._el(g, "circle", { cx: pontos[k][0], cy: pontos[k][1], r: self._px(id, 7), fill: k === "h" ? "#1f6fd6" : "#ffffff", stroke: "#1f6fd6", "stroke-width": "2", "vector-effect": "non-scaling-stroke", "data-diso": k });
        h.style.cursor = k === "h" ? "ns-resize" : "move";
        self._el(h, "title", {}).textContent = nomes[k] + " (arraste)";
      });
    },
    /* a prévia leve do giro: paredes, piso e tubos em linha; o desenho final sai ao soltar */
    previa: function (id, c, p, giro, incl) {
      var D = DI(), cam = D.camara(giro, incl), vb = c.vb, g;
      this._limparCamada(c);
      g = this._el(c.svg, "g", { "class": "diso-ui" });
      this._el(g, "rect", { x: vb.x, y: vb.y, width: vb.w, height: vb.h, fill: "#ffffff" });
      var mn = p.iso.min, mx = p.iso.max, meio = { x: (mn[0] + mx[0]) / 2, y: (mn[1] + mx[1]) / 2, z: (mn[2] + mx[2]) / 2 };
      var ox = vb.x + vb.w / 2 - cam.x(meio), oy = vb.y + vb.h / 2 - cam.y(meio), self = this;
      function xy(q) { return (cam.x(q) + ox) + "," + (cam.y(q) + oy); }
      var t = p.caixaTubo;
      this._el(g, "polygon", { points: [xy({ x: t.x0, y: p.piso, z: t.z0 }), xy({ x: t.x1, y: p.piso, z: t.z0 }), xy({ x: t.x1, y: p.piso, z: t.z1 }), xy({ x: t.x0, y: p.piso, z: t.z1 })].join(" "), fill: "#efefef", stroke: "#a6a6a6", "stroke-width": "1", "vector-effect": "non-scaling-stroke" });
      D.paredesVistas(p.paredes, cam, p.ajustes.par).forEach(function (w) {
        if (!w.vis || !w.caixa) return;
        self._el(g, "polygon", { points: D.contorno(w.caixa, cam).map(function (q) { return (q[0] + ox) + "," + (q[1] + oy); }).join(" "), fill: "#f9f8f6", "fill-opacity": "0.6", stroke: "#8e8e8e", "stroke-width": "1", "vector-effect": "non-scaling-stroke" });
      });
      var I = global.BimInst, K = global.DetalheCorte;
      p.dentro.trechos.forEach(function (s) {
        var sis = I && I.SISTEMAS && I.SISTEMAS[s.t.sistema], cor = sis && K && K.corCheia ? K.corCheia(sis.cor) : "#1f6fd6", a = xy(s.a).split(","), b = xy(s.b).split(",");
        self._el(g, "line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: cor, "stroke-width": "4", "stroke-linecap": "round", "vector-effect": "non-scaling-stroke" });
      });
      var tx = this._el(g, "text", { x: vb.x + this._px(id, 12), y: vb.y + this._px(id, 24), "font-size": this._px(id, 14), fill: "#1c1c1c" });
      tx.textContent = "Giro " + Math.round(giro) + "° · Inclinação " + Math.round(incl) + "°";
      c.svg.style.cursor = "grabbing";
    },
    /* o clique está dentro do polígono convexo? */
    _dentro: function (poly, q) {
      var sinal = 0;
      for (var i = 0; i < poly.length; i++) {
        var a = poly[i], b = poly[(i + 1) % poly.length], v = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]);
        if (v > 1e-12) { if (sinal < 0) return false; sinal = 1; } else if (v < -1e-12) { if (sinal > 0) return false; sinal = -1; }
      }
      return poly.length > 2;
    },
    /* a parede sob o clique, se o clique não for num tubo (o tubo é o assunto: nele o clique é do resto do programa) */
    paredeEm: function (id, pt) {
      var v = this.vista(id), p = v && pt ? this.plano(v) : null; if (!p || !p.ok) return null;
      var perto = p.dentro.trechos.some(function (s) {
        var ax = p.cam.x(s.a), ay = p.cam.y(s.a), dx = p.cam.x(s.b) - ax, dy = p.cam.y(s.b) - ay, L2 = dx * dx + dy * dy, t = L2 > 0 ? Math.max(0, Math.min(1, ((pt[0] - ax) * dx + (pt[1] - ay) * dy) / L2)) : 0;
        var ex = ax + dx * t - pt[0], ey = ay + dy * t - pt[1]; return ex * ex + ey * ey < 0.0036;
      });
      if (perto) return null;
      var self = this, achou = null;
      p.paredes.forEach(function (w) { if (!achou && w.vis && w.poly && self._dentro(w.poly, pt)) achou = w; });
      return achou;
    },
    down: function (id, ev, pt) {
      this.fecharBalao();
      if (!pt || !this.vista(id)) return false;
      var md = this.modoDe(id), v = this.vista(id), p = this.plano(v); if (!p || !p.ok) return false;
      if (md === "girar") { this._arr = { id: id, tipo: "girar", x: ev.clientX, y: ev.clientY, g0: p.ajustes.giro, i0: p.ajustes.incl, p: p, g: null }; return true; }
      var alvo = ev.target && ev.target.getAttribute ? ev.target.getAttribute("data-diso") : null;
      if (md === "corte" && alvo) {
        var r = p.ret, c = p.caixaPar;
        var val = { h: p.alturaParede, o: r.x0 - c.x0, l: c.x1 - r.x1, n: r.z0 - c.z0, s: c.z1 - r.z1 }[alvo];
        this._arr = { id: id, tipo: "corte", lado: alvo, pt: pt, v0: val, valor: null, p: p };
        return true;
      }
      var alvoAnot = ev.target && ev.target.closest ? ev.target.closest(".a7-item") : null;
      /* o mesmo alcance de quem seleciona a anotação (7 px do texto ou da linha): sem isto o clique selecionava a chamada E abria o balão da parede */
      var AN = global.BimAnot2DUI; if (!alvoAnot && AN && AN._pertoUtil) alvoAnot = AN._pertoUtil(id, ev, pt);
      if (!md && !alvoAnot) { var w = this.paredeEm(id, pt); if (w) this._pend = { id: id, parede: w, x: ev.clientX, y: ev.clientY }; }
      return false;   /* o clique segue para quem sempre o tratou (selecionar, mover a vista) */
    },
    move: function (id, ev, pt) {
      var a = this._arr; if (!a || a.id !== id) return false;
      var c = this._svg(id); if (!c) return false;
      var D = DI();
      if (a.tipo === "girar") {
        var dx = ev.clientX - a.x, dy = ev.clientY - a.y;
        if (a.g === null && Math.abs(dx) + Math.abs(dy) < 4) return true;
        /* pegar o desenho e puxar para a direita gira a peça para a direita */
        var g = ((a.g0 - dx * 0.4) % 360 + 360) % 360, i = Math.max(0, Math.min(90, a.i0 + dy * 0.3));
        /* gruda nos cantos e na inclinação isométrica: acertar no olho é quase impossível */
        var g45 = Math.round(g / 45) * 45; if (Math.abs(g - g45) < 3) g = g45 % 360;
        [0, D.INCL_ISO, 90].forEach(function (k) { if (Math.abs(i - k) < 2) i = k; });
        a.g = g; a.i = i;
        this.previa(id, c, a.p, g, i);
        return true;
      }
      if (!pt) return true;
      var cam = a.p.cam, dir = { h: [0, 1, 0], o: [-1, 0, 0], l: [1, 0, 0], n: [0, 0, -1], s: [0, 0, 1] }[a.lado];
      var q = { x: dir[0], y: dir[1], z: dir[2] }, ex = cam.x(q), ey = cam.y(q), e2 = ex * ex + ey * ey;
      if (e2 < 0.01) { this.status("Neste ângulo essa alça não tem como ser arrastada: gire a vista ou digite o valor em Propriedades."); return true; }
      var val = a.v0 + ((pt[0] - a.pt[0]) * ex + (pt[1] - a.pt[1]) * ey) / e2;
      val = Math.round(val * 20) / 20;
      if (a.lado === "h") val = Math.max(0.05, val);
      a.valor = val;
      var cx = copia(a.p.caixaPar), r = a.p.ret, alt = a.p.alturaParede;
      if (a.lado === "h") alt = val; else if (a.lado === "o") cx.x0 = r.x0 - val; else if (a.lado === "l") cx.x1 = r.x1 + val; else if (a.lado === "n") cx.z0 = r.z0 - val; else cx.z1 = r.z1 + val;
      this._limparCamada(c);
      this.alcas(id, c, a.p, cx, alt);
      this.status((a.lado === "h" ? "Altura da parede: " : "Lado: ") + String(val.toFixed(2)).replace(".", ",") + " m");
      return true;
    },
    up: function (id, ev, pt, cancelado) {
      var a = this._arr; this._arr = null;
      if (a && a.id === id) {
        if (a.tipo === "girar") {
          if (!cancelado && a.g !== null) this.mudar(id, "Girar o isométrico", function (iso) { iso.giro = a.g; iso.incl = a.i; });
          this.camada(id);
        } else {
          if (!cancelado && a.valor !== null && a.valor !== a.v0) this.corte(id, a.lado, a.valor);
          else this.camada(id);
        }
        this.repintar();
        return true;
      }
      var pd = this._pend; this._pend = null;
      if (pd && pd.id === id && !cancelado && ev && Math.abs(ev.clientX - pd.x) + Math.abs(ev.clientY - pd.y) < 4) this.balao(id, pd.parede, ev);
      return false;
    },
    /* clicou na parede: um botãozinho no lugar do clique. Esconder direto no clique apagava parede sem a pessoa querer */
    balao: function (id, w, ev) {
      var c = this._svg(id), self = this, doc = global.document; if (!c || !c.el || !doc) return;
      this.fecharBalao(); this.ligarEsc();
      var r = c.el.getBoundingClientRect(), b = doc.createElement("div"), bt = doc.createElement("button");
      b.className = "diso-balao";
      b.style.cssText = "position:absolute;z-index:30;left:" + Math.max(4, ev.clientX - r.left + 8) + "px;top:" + Math.max(4, ev.clientY - r.top + 8) + "px;background:#fff;border:1px solid #8a94a3;border-radius:6px;box-shadow:0 3px 10px rgba(0,0,0,.18);padding:4px";
      bt.type = "button"; bt.textContent = "Esconder esta parede (" + w.lado + ")";
      bt.style.cssText = "border:0;background:transparent;color:#1c1c1c;font-size:12px;padding:4px 8px;cursor:pointer";
      bt.onclick = function () { self.fecharBalao(); if (self.parede(id, w.id, false)) { self.repintar(); self.status("Parede escondida. Ela volta em Propriedades › Paredes."); } };
      /* o aperto no botão não pode chegar à vista (começaria um arrasto e fecharia o balão antes do clique) */
      b.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
      b.addEventListener("pointerup", function (e) { e.stopPropagation(); });
      b.appendChild(bt);
      if (global.getComputedStyle && global.getComputedStyle(c.el).position === "static") c.el.style.position = "relative";
      c.el.appendChild(b); this._balao = b;
    },
    fecharBalao: function () { var b = this._balao; this._balao = null; if (b && b.parentNode) b.parentNode.removeChild(b); },

    /* ------------------------------------------------------------ O QUE A PESSOA FEZ NAS ANOTAÇÕES
     * mover, apagar e escrever numa anotação automática viram ajuste da vista (o texto anda, a ponta continua na peça; apagada não volta).
     * Devolve null quando a op não é desta vista. Lote misto (automática + desenhada à mão) continua um Ctrl+Z só. */
    aplicarOp: function (o) {
      if (!o) return null;
      var L = o.op === "lote" ? (o.ops || []) : [o];
      if (!L.some(ehDerivada)) return null;
      var self = this, m = M(), outras = L.filter(function (x) { return !ehDerivada(x); }), porVista = {}, semEfeito = false;
      L.filter(ehDerivada).forEach(function (x) { var vid = x.id.split("|")[1]; (porVista[vid] = porVista[vid] || []).push(x); });
      var muda = [];
      Object.keys(porVista).forEach(function (vid) {
        var v = self.vista(vid); if (!v) return;
        self.limpar(vid);   /* a prévia do arrasto mexeu no plano guardado: a conta parte do plano limpo */
        var p = self.plano(v); if (!p || !p.ok) return;
        var antes = m._snap("vistas", vid), iso = copia(v.iso); iso.aj = iso.aj || {};
        porVista[vid].forEach(function (x) {
          var it = p.itens.filter(function (q) { return q.id === x.id; })[0]; if (!it) return;
          var ch = it.chaveIso, a = copia(iso.aj[ch]) || {};
          if (x.op === "mover") { a.dx = (a.dx || 0) + (+x.dx || 0); a.dy = (a.dy || 0) + (+x.dy || 0); }
          else if (x.op === "apagar") a = { apagada: 1 };
          else if (x.op === "anot2dAjustar" && x.campos) {
            var c = x.campos;
            if (c.texto != null) a.texto = String(c.texto);
            else if (c.off != null && it.tipo === "cota") a.dx = (a.dx || 0) + (it.off - (+c.off));
            else if (c.tmov && it.tipo === "cota" && c.tmov["0"]) { a.dx = (a.dx || 0) + (+c.tmov["0"].x || 0); a.dy = a.dy || 0; }
            else semEfeito = true;
          } else semEfeito = true;
          iso.aj[ch] = a;
        });
        var n = copia(v); n.iso = iso; m.estado().vistas[vid] = m.normVista(n);
        var depois = m._snap("vistas", vid);
        if (JSON.stringify(antes) !== JSON.stringify(depois)) muda.push({ a: "vistas", k: vid, antes: antes, depois: depois });
      });
      if (semEfeito) toast("Nesta anotação automática dá para mover, reescrever o texto ou apagar.", "info");
      var ok = true;
      if (muda.length) {
        m.gravar();
        if (outras.length) ok = !!B().b2Op({ op: "lote", id: "dis-" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), ops: outras, vistaMuda: muda });
        else ok = m._empurrarOp("Anotação do detalhe", muda);
      } else if (outras.length) ok = !!B().b2Op(outras.length === 1 ? outras[0] : { op: "lote", id: "dis-" + Date.now().toString(36), ops: outras });
      muda.forEach(function (q) { self.limpar(q.k); self.redesenhar(q.k); });
      return ok;
    }
  };

  /* gancho do js/bimanot.js: as anotações automáticas entram junto das da vista (tela, folha, PDF e DXF leem daqui) */
  global.BimAnotDerivadas = function (estado, vista) { try { return DetalheIsoUI.itens(vista); } catch (e) { return []; } };
  global.DetalheIsoUI = DetalheIsoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = DetalheIsoUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
