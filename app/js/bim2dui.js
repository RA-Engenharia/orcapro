/* =====================================================================
 * bim2dui.js — as VISTAS 2D do BIM: plantas por nível e cortes A, B, C…
 * (07/10/2026, pedido do Rogério: "planta baixa em linha,
 * com linha fina ou grossa; cortes A, B, C, D na lateral; cota com estilo,
 * com opção de tirar").
 *
 * Quem faz o quê:
 *   BIM.vista2d (js/bim.js) ... extrai o desenho do modelo (corte exato +
 *                               arestas visíveis), em vetor;
 *   Desenho2D (js/desenho2d.js) penas, cotas, marcas e o SVG (motor puro);
 *   este arquivo .............. a TELA: abre a vista numa aba, zoom/arrasto,
 *                               traçar corte com dois cliques na planta, as
 *                               Propriedades da vista e o que fica gravado.
 * O que fica gravado é POR OBRA (ou por modelo, sem obra), na chave
 * `orcapro:bim:desenho2d:<obra>`: os cortes (pontos, lado, profundidade) e o
 * estilo de cada vista. Só parâmetros — o desenho é refeito do modelo.
 * ===================================================================== */
(function (global) {
  "use strict";

  function D2() { return global.Desenho2D; }
  function B() { return global.BIM; }
  function toast(t, tipo) { try { if (global.UI && UI.toast) UI.toast(t, tipo || "info"); } catch (e) {} }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function num(v, pad) { var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? n : pad; }

  var Bim2D = {
    _cfg: { obraKey: "geral", niveis: null },
    _cache: {},          /* id → { dados, tela, vb, el } */
    _pick: null,         /* traçando corte: { id (planta), pts:[] } */

    /* ---------------------------------------------------------- estado */
    configurar: function (cfg) {
      cfg = cfg || {};
      var mudou = cfg.obraKey && cfg.obraKey !== this._cfg.obraKey;
      if (cfg.obraKey) this._cfg.obraKey = String(cfg.obraKey);
      if (typeof cfg.niveis === "function") this._cfg.niveis = cfg.niveis;
      if (typeof cfg.abrir === "function") this._cfg.abrir = cfg.abrir;
      if (typeof cfg.aoMudar === "function") this._cfg.aoMudar = cfg.aoMudar;
      if (typeof cfg.fechar === "function") this._cfg.fechar = cfg.fechar;
      if (typeof cfg.vincular === "function") this._cfg.vincular = cfg.vincular;
      if (mudou) { this._cache = {}; this._est = null; this._cadMem = {}; this._cadPedido = {}; this._pre = {}; this._ger++; if (this._fila) this._fila.limpar(); }   /* FLUIDEZ: o de antemão é da obra que saiu */
    },
    _chave: function () { return "orcapro:bim:desenho2d:" + this._cfg.obraKey; },
    estado: function () {
      if (this._est) return this._est;
      var e = null;
      try { e = JSON.parse(localStorage.getItem(this._chave()) || "null"); } catch (x) { e = null; }
      if (!e || typeof e !== "object") e = {};
      if (!Array.isArray(e.cortes)) e.cortes = [];
      if (!e.estilos || typeof e.estilos !== "object") e.estilos = {};
      if (!e.plantas || typeof e.plantas !== "object") e.plantas = {};
      if (!e.rotulos || typeof e.rotulos !== "object" || Array.isArray(e.rotulos)) e.rotulos = {};   /* RÓTULOS ARRASTADOS: vista → { "esq:<id>" | "amb:<id>": { dx, dz } } (m do desenho) */
      if (!e.acima || typeof e.acima !== "object" || Array.isArray(e.acima)) e.acima = {};   /* ACIMA DO CORTE: a opção de cada vista (id → {on, modo, altura, rotulo}) */
      this._est = e;
      return e;
    },
    /* RÓTULOS ARRASTÁVEIS (19/11/2026): a marca de esquadria (círculo + medidas) e o identificador de ambiente (nome + área) podem ser arrastados na planta para
       não ficarem um sobre o outro. O deslocamento { dx, dz } fica POR VISTA e POR ELEMENTO no estado das vistas; o desenho (tela, folha e PDF leem o mesmo _anotar) soma
       o deslocamento à posição automática; sem deslocamento = posição automática. */
    rotuloOff: function (vistaId, chave) {
      var r = this.estado().rotulos[vistaId], o = r && r[chave];
      return o && isFinite(o.dx) && isFinite(o.dz) && (o.dx || o.dz) ? (o.b ? { dx: +o.dx, dz: +o.dz, b: 1 } : { dx: +o.dx, dz: +o.dz }) : null;
    },
    rotuloMover: function (vistaId, chave, dx, dz) {
      var e = this.estado(); if (!vistaId || !chave || !isFinite(dx) || !isFinite(dz)) return false;
      if (!dx && !dz) return this.rotuloRedefinir(vistaId, chave);
      if (!e.rotulos[vistaId]) e.rotulos[vistaId] = {};
      /* b: o deslocamento conta da posição automática nova (a marca que foge do arco da porta, js/desenho2d.js); quem já estava arrastado segue na antiga */
      var antes = e.rotulos[vistaId][chave], novo = { dx: Math.round(dx * 10000) / 10000, dz: Math.round(dz * 10000) / 10000 };
      if (String(chave).indexOf("esq:") === 0 && (!antes || antes.b)) novo.b = 1;
      e.rotulos[vistaId][chave] = novo;
      this._gravar(); return true;
    },
    rotuloRedefinir: function (vistaId, chave) {
      var e = this.estado(), r = e.rotulos[vistaId]; if (!r) return false;
      if (chave) { if (!r[chave]) return false; delete r[chave]; } else delete e.rotulos[vistaId];
      if (!Object.keys(r).length) delete e.rotulos[vistaId];
      this._gravar(); return true;
    },
    _aplicarRotulos: function (d, out) {
      var self = this;
      if (out.esquadrias) out.esquadrias.forEach(function (q) { var o = self.rotuloOff(d.id, "esq:" + q.id); if (o) q.off = o; });
      if (out.ambientes && out.ambientes.itens) out.ambientes.itens.forEach(function (it) { var o = self.rotuloOff(d.id, "amb:" + it.id); if (o) it.off = o; });
    },
    _gravar: function () { try { localStorage.setItem(this._chave(), JSON.stringify(this.estado())); } catch (x) { toast("Não consegui guardar as vistas 2D neste aparelho (armazenamento cheio).", "erro"); } },
    _avisarMudou: function () { try { if (this._cfg.aoMudar) this._cfg.aoMudar(); } catch (e) {} try { this.agendarAntes(); } catch (eA) {} },   /* FLUIDEZ: vista nova (corte, elevação) entra no desenho de antemão */

    /* níveis das plantas: [{ id, nome, y }] (y = cota de MUNDO do piso) */
    niveis: function () {
      var L = [];
      try { if (this._cfg.niveis) L = this._cfg.niveis() || []; } catch (e) { L = []; }
      return L.length ? L : this.niveisDoModelo();
    },
    /* os níveis lidos do PRÓPRIO modelo (a obra sem nível cadastrado usa estes). Separados porque a cota do corte guarda o id do nível em que
       nasceu, e ele tem de ser achado também depois de a pessoa cadastrar os níveis da obra (js/bimcotas.js nivelDaRef). */
    niveisDoModelo: function () {
      var p = B() && B().pavimentos2d ? B().pavimentos2d() : { pav: [] };
      var L = (p.pav || []).map(function (x, i) { return { id: "pav" + i, nome: x.nome, y: x.y }; });
      /* sem nível nenhum e sem modelo, a planta do Térreo existe do mesmo jeito (20/10/2026): é nela que a
         primeira parede nasce — antes ela só aparecia depois da 1ª peça. Mesmo id do caso com modelo. */
      /* EDIFICAÇÃO (23/10/2026): sem pavimento declarado (IFC do SketchUp) o piso vem das peças verticais da CASA (cotas) ou do pé
         da casa — não do pé do terreno. O 1º nível mantém o id "modelo" (as folhas já guardadas apontam para d2p-modelo). */
      if (!L.length && p.cotas && p.cotas.length) L = p.cotas.map(function (c, i) { return { id: i ? "cota" + i : "modelo", nome: c.nome, y: c.y }; });
      if (!L.length) { var cxN = p.caixaEdif || p.caixa; L = [{ id: "modelo", nome: "Térreo", y: cxN ? cxN.min[1] : 0 }]; }
      return L;
    },
    cortes: function () { return this.estado().cortes.slice(); },
    /* ACIMA DO CORTE (14/10/2026, js/desenho2d.js Acima): a opção da vista — mostrar as peças acima do
       plano de corte em projeção tracejada, até o nível de cima (padrão) ou até uma altura do piso.
       Gravada POR VISTA; ligada por padrão. Planta de forro não tem (ela já olha para cima). */
    acimaCfg: function (id) { var D = D2(); return D && D.Acima ? D.Acima.cfg(this.estado().acima[id]) : { on: false }; },
    /* a marca das esquadrias está ligada nesta vista? escolha da pessoa; senão, ligada na planta baixa e desligada na de cobertura (nome da vista/nível) e na de forro */
    _marcaEsqLigada: function (d) {
      var est = this.estilo(d.id);
      if (typeof est.marcaEsquadrias === "boolean") return est.marcaEsquadrias;
      if (d.p6 === "forro" || d.p6base === "forro") return false;
      var BT = global.BimTelhado;
      return !(BT && BT.caimentoAuto && BT.caimentoAuto(d.nome + " " + (d.nivel && d.nivel.nome), null));
    },
    /* as marcas das esquadrias desta planta (js/bimconstruirdemolir.js): [{ id, marca, texto… }]; vazia com a opção desligada */
    marcasEsquadrias: function (d) {
      var CD = global.BimConstruirDemolir, b = B(), ez = b && b.editarEstado ? b.editarEstado() : null;
      if (!d || !d.nivel || !CD || !CD.marcasPlanta || !ez || !ez.estado || !this._marcaEsqLigada(d)) return [];
      return CD.marcasPlanta(ez.estado, { avaliarFam: b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null,
        deps: { categoriaFam: b.familiaCategoria ? function (id) { return b.familiaCategoria(id); } : null }, yMin: d.nivel.y - 0.5, yMax: d.nivel.y + 0.5 });
    },
    /* HIDRO (F4 da noite de 01/12/2026, js/hidetiquetas.js): a SETA DE ESCOAMENTO (esgoto e pluvial) e a COTA DE FUNDO (CF) na planta da tela — ficam no estilo da vista,
       como "Mostrar marca de esquadrias": a seta liga sozinha (a prancha já a tem), a CF só quando a pessoa pede */
    /* PLANTA ELÉTRICA "COMO NO PROJETO" (18/12/2026): a vista é de disciplina elétrica? (o kit "Planta elétrica" ou a disciplina Elétrica da vista) */
    _vistaEletrica: function (d) {
      if (!d || d.tipo !== "planta") return false;
      try {
        var M = global.BimModeloVista, F = global.BimFoco, v = M && M.estado ? M.estado().vistas[d.id] : null;
        if (!v) return false;
        var rlE = M.realceNaTela ? M.realceNaTela(d.id) : null;
        if (rlE === "eletrica") return true;   /* COORDENAÇÃO COM DESTAQUE: o eletroduto corre acima do corte — destacar a Elétrica na planta de arquitetura mostra o projeto dela */
        if (v.modeloId === "ra-planta-eletrica") return true;
        var ef = M.efetivo(v, M.estado());
        return !!(ef && ef.disciplina && F && F.daVista && F.daVista(ef.disciplina) === "eletrica");
      } catch (e) { return false; }
    },
    /* as opções da planta elétrica desta vista (null fora da vista elétrica). Sem escolha da pessoa, tudo ligado: a vista nasce como a prancha */
    /* ⚠ QUEM MODELA VÊ O QUE MODELA (18/12/2026, revisão adversarial): com uma ferramenta de modelar armada NESTA planta (eletroduto, tomada,
       parede…) o "como no projeto" fica SUSPENSO — a vista volta ao desenho do modelo, sem o desenho do projeto (e as máscaras brancas dele) por
       cima do eletroduto que a pessoa está desenhando, e o clique pega a peça. Desarmada, o projeto volta (a escolha da pessoa não muda).
       Só a TELA: a folha (folha = true) sai sempre como a escolha. */
    _eleModelando: function (d) {
      try { var PM = global.BimPlantaModelar; return !!(d && PM && PM.ocupado && PM.ocupado() && (!PM._vistaAtiva || PM._vistaAtiva() === d.id)); } catch (e) { return false; }
    },
    _eleRefCfg: function (d, folha) {
      if (!this._vistaEletrica(d)) return null;
      var e = this.estilo(d.id), escolha = e.eleComoProjeto !== false, mod = !folha && escolha && this._eleModelando(d);
      return { como: escolha && !mod, escolha: escolha, suspenso: mod, eletrodutos: e.eleEletrodutos !== false, fiacao: e.eleFiacao !== false, textos: e.eleTextos !== false };
    },
    /* o armar/desarmar da ferramenta não redesenha a vista: o ponteiro sobre ela confere e redesenha só quando o estado mudou (barato: o projeto está guardado).
       ⚠ compara o MESMO valor que o desenho guardou (cfg.suspenso = escolha && modelando), não o "modelando" puro (2ª revisão, 18/12/2026): com o "como
       no projeto" desligado e a ferramenta armada, os dois nunca batiam e cada pointermove refazia a planta inteira, sem fim. Vista que deixou de ser
       elétrica (ou sumiu) sai da conferência. */
    _eleConfereModelar: function (id) {
      var s = this._eleSusp; if (!s || !Object.prototype.hasOwnProperty.call(s, id)) return false;
      var d = this.def(id), cf = d ? this._eleRefCfg(d) : null;
      if (!cf) { delete s[id]; return false; }
      if (!!cf.suspenso === s[id]) return false;
      this.redesenhar(id, false); return true;
    },
    _setaLigada: function (d) { var est = this.estilo(d.id); return typeof est.setaEscoamento === "boolean" ? est.setaEscoamento : true; },
    _cotaFundoLigada: function (d) { var est = this.estilo(d.id); return typeof est.cotaFundo === "boolean" ? est.cotaFundo : false; },
    /* o que a planta de instalações recebe a mais: o rótulo automático some do tubo que tem etiqueta posta NESTA vista (não duplica), a seta e a CF */
    _opcInst: function (d, estado) {
      var o = {}, HE = global.HidEtiquetas;
      try {
        if (HE && estado && estado.identificadores && estado.identificadores.length) {
          var MV = global.BimModeloVista, raiz = MV && MV.raizAnotacao ? MV.raizAnotacao(d.id) : d.id, m = HE.etiquetados(estado, d.id, raiz);
          if (Object.keys(m).length) o.semRotulo = m;
        }
        if (this._setaLigada(d)) o.setas = { k: (this.estilo(d.id).escala || 50) / 1000 };
        if (this._cotaFundoLigada(d)) o.cotaFundo = { piso: d.nivel.y };
      } catch (e) { /* planta de sempre */ }
      return o;
    },
    _acimaVale: function (d) { return !!(d && d.tipo === "planta" && d.p6 !== "forro" && d.p6base !== "forro"); },
    /* o topo da faixa acima do corte em cota de MUNDO (null = desligado) */
    acimaTopo: function (d, yCorte) {
      var D = D2(); if (!D || !D.Acima || !this._acimaVale(d)) return null;
      return D.Acima.topo(this.acimaCfg(d.id), d.nivel.y, yCorte, this.niveis());
    },
    /* o topo da faixa da COBERTURA (17/12/2026): nível de cima + 0,60 m; no último pavimento, sem limite (js/desenho2d.js Acima.topoCob) */
    acimaTopoCob: function (d, yCorte) {
      var D = D2(); if (!D || !D.Acima || !D.Acima.topoCob || !this._acimaVale(d)) return null;
      return D.Acima.topoCob(this.acimaCfg(d.id), d.nivel.y, yCorte, this.niveis());
    },
    /* INSTALAÇÕES ACIMA DO CORTE (26/11/2026) — até onde a planta mostra tubo e peça acima do plano de corte.
       Roteiro do defeito: a faixa era fixa em 3 m acima do corte. Com pé-direito de 2,80 m, a caixa d'água e
       o barrilete lançados na COBERTURA entravam (tracejados) na planta do pavimento de baixo, e a pessoa lia
       como "ficou tudo no mesmo plano". O que está do nível de cima para cima é da planta DELE.
       Agora: até 1 cm abaixo do nível de cima (o tubo sob a laje continua, tracejado); sem nível acima — a
       planta do último piso — valem os 3 m de sempre. ⚠ A porta é por planta: Propriedades › Extensões ›
       "Instalações acima do corte" › "Até 3 m acima do corte". */
    /* a escolha mora no NÍVEL (estado.plantas), como a altura do corte: vale para a planta dele e para as vistas novas (d2v-) do mesmo nível */
    instAcimaModo: function (d) { var pp = (d && d.nivel && this.estado().plantas[d.nivel.id]) || {}; return pp.instAcima === "3m" ? "3m" : "nivel"; },
    instTopo: function (d) {
      var yc = d.nivel.y + d.altura, t3 = yc + 3;
      if (this.instAcimaModo(d) === "3m") return t3;
      var prox = null;
      this.niveis().forEach(function (n) { if (n.y > yc + 1e-6 && (prox === null || n.y < prox)) prox = n.y; });
      return prox === null ? t3 : Math.min(t3, prox - 0.01);
    },
    idPlanta: function (nivelId) { return "d2p-" + String(nivelId).replace(/[^\w-]/g, "_"); },
    idCorte: function (cid) { return "d2c-" + cid; },
    ehVista2d: function (id) { return /^d2[pcve]-/.test(String(id || "")); },
    /* PLANTA = a do nível (d2p-) OU uma planta nova/duplicada (d2v- de tipo planta, js/bimmodelovista.js) — 01/12/2026: o ambiente
       não respondia ao clique na planta duplicada e ela não se redesenhava depois das mudanças, porque só a d2p- contava */
    ehPlanta: function (id) {
      var s = String(id || ""); if (/^d2p-/.test(s)) return true; if (!/^d2v-/.test(s)) return false;
      try { var d = this.def(s); return !!(d && d.tipo === "planta"); } catch (e) { return false; }
    },   /* d2e- = ELEVAÇÃO gerada do modelo (norte/sul/leste/oeste), sem marca na planta e sem a prévia do modelador */
    DIRS_ELEV: ["norte", "sul", "leste", "oeste"],
    idElevacao: function (dir) { return "d2e-" + dir; },   /* P6: d2v- = vistas novas (js/bimmodelovista.js) */
    /* P6 — GANCHO: as vistas novas (d2v-) e o nome dado pelo usuário (renomear) */
    def: function (id) {
      var M6 = this._p6(), d = this._defBase(id) || (M6 ? this._p6Def(id) : null);
      return d && M6 ? M6.nomear(id, d) : d;
    },
    _defBase: function (id) {
      var self = this;
      if (/^d2p-/.test(id)) {
        var nv = null; this.niveis().forEach(function (n) { if (self.idPlanta(n.id) === id) nv = n; });
        if (!nv) return null;
        var pp = this.estado().plantas[nv.id] || {};
        return { id: id, tipo: "planta", nome: "Planta baixa — " + nv.nome, nivel: nv, altura: num(pp.altura, 1.2), abaixo: num(pp.abaixo, 0.05) };
      }
      /* ELEVAÇÃO sem a prévia (folha puxa "Elevação Norte…"): o MESMO motor do corte olhando de fora — a linha fica fora da edificação (linhaElevacao) e a profundidade é o modelo inteiro */
      if (/^d2e-/.test(id)) {
        var dirE = String(id).slice(4); if (this.DIRS_ELEV.indexOf(dirE) < 0) return null;
        var pE = B() && B().pavimentos2d ? B().pavimentos2d() : null; if (!pE || !(pE.caixaEdif || pE.caixa)) return null;
        var lnE = this.linhaElevacao(dirE, pE.caixaEdif || pE.caixa), NOM = { norte: "Elevação Norte", sul: "Elevação Sul", leste: "Elevação Leste", oeste: "Elevação Oeste" };
        return { id: id, tipo: "corte", elev: dirE, nome: NOM[dirE], corte: { id: id, letra: "", ax: lnE.ax, az: lnE.az, bx: lnE.bx, bz: lnE.bz, inv: false, prof: lnE.prof } };
      }
      if (/^d2c-/.test(id)) {
        var c = null; this.estado().cortes.forEach(function (x) { if (self.idCorte(x.id) === id) c = x; });
        if (!c) return null;
        return { id: id, tipo: "corte", nome: "Corte " + c.letra, corte: c };
      }
      return null;
    },
    estilo: function (id) {
      var e = this.estado().estilos[id];
      if (!e) {
        /* o template (.optpl) traz o estilo padrão de planta e de corte */
        var pd = (this.estado().padrao || {})[/^d2p-/.test(id) ? "planta" : "corte"];
        /* PLANTAS POR DISCIPLINA: a automática nasce com o estilo da planta de piso do mesmo nível (penas, cotas, unidade) */
        var VDe = global.BimVistasDisc, MVe = this._p6(), vA = VDe && MVe && VDe.ehAuto(id) ? MVe.estado().vistas[id] : null;
        if (vA && vA.nivelId != null) { var nat = this.estado().estilos[VDe.idNativa(vA.nivelId)]; pd = nat ? (function () { var o = clone(nat); delete o.convencao; return o; })() : (this.estado().padrao || {}).planta; }
        e = pd ? D2().normEstilo(clone(pd)) : D2().estiloPadrao();
        /* ⚠ PADRÃO DA PLANTA HIDRO (15/12/2026, Rogério: pedido sobre a visibilidade da planta): a planta hidrossanitária nasce com o corte das paredes em CINZA
           sólido claro (a arquitetura de fundo, como o meio-tom do template MEP), não com a hachura diagonal da arquitetura, que competia com o tubo. Só no nascimento: quem mudar, fica. */
        if (vA && VDe.kitDoId(id) === "hidro") e.preenchimento = "cinza";
        var c = this._cache[id];
        if (c && c.dados) { var cx = D2().caixa(c.dados); if (cx) e.escala = D2().escalaQueCabe(cx.x1 - cx.x0, cx.y1 - cx.y0); }
        /* PLANTA DE INSTALAÇÕES (paridade, 18/10/2026): a escala que cabe a casa inteira (1:100) deixava o rótulo de 1,8 mm de
           papel ilegível no banheiro. Com instalação no modelo a planta nasce em 1:50, e em 1:25 quando a instalação inteira
           cabe num ambiente pequeno (≤ 4 m) */
        try {
          var ehP8 = !(global.BimInstUI && global.BimInstUI._previaHidro && !global.BimInstUI._previaHidro());   /* P8: a escala da planta de instalações só com a prévia hidro */
          var eI = ehP8 && /^d2p-/.test(id) && B() && B().editarEstado ? B().editarEstado() : null, trI = eI && eI.estado && eI.estado.instalacoes ? eI.estado.instalacoes.trechos : [];
          if (trI && trI.length) {
            var xs = [], zs = []; trI.forEach(function (t) { xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z); });
            var lI = Math.max(Math.max.apply(null, xs) - Math.min.apply(null, xs), Math.max.apply(null, zs) - Math.min.apply(null, zs));
            e.escala = Math.min(e.escala || 50, lI <= 4 ? 25 : 50);
          }
        } catch (eEsc) { /* sem instalação: fica a escala que cabe */ }
        /* a automática que ninguém mexeu não grava estilo: segue a planta de piso até a pessoa mudar algo nela (prop grava) */
        if (!vA) this.estado().estilos[id] = e; else this._cru = { id: id, e: e };
      }
      var en = D2().normEstilo(e), M6 = this._p6();
      var fim = M6 ? M6.sobreporEstilo(id, en) : en;   /* P6: a escala da vista (ou do modelo de vista ligado) */
      /* COTAS AUTOMÁTICAS (27/10/2026): vista com cota do motor novo (arq-*) mostra SÓ ela — as nativas do desenho saem.
         Calculado do estado: o Ctrl+Z do lote devolve as nativas junto. */
      try {
        var eA = B() && B().editarEstado ? B().editarEstado() : null, BCa = global.BimCotas;
        if (eA && eA.estado && BCa && BCa.vistaTemCotasArq && BCa.vistaTemCotasArq(eA.estado, M6 && M6.raizAnotacao && global.BimVistasDisc && global.BimVistasDisc.ehAuto(id) ? M6.raizAnotacao(id) : id)) { var cp = {}; Object.keys(fim).forEach(function (k) { cp[k] = fim[k]; }); cp.cotas = false; fim = cp; }
      } catch (eNat) { /* sem o motor: o desenho segue com as cotas nativas */ }
      if (global.BimGrafico) fim = global.BimGrafico.vestirVista(fim);   /* PADRÃO GRÁFICO: a parede cortada em cinza limpo, na tela como na folha */
      if (M6 && M6.vestirVisual) fim = M6.vestirVisual(id, fim);   /* MODELO DE VISTA PRONTO (js/bimvisual.js): por último, só para desenhar */
      return fim;
    },

    /* o estilo CRU da vista, pronto para mudar e gravar — nunca o já sobreposto (gravar a convenção, a escala ou o "sem cotas" do modelo de vista deixava a vista presa neles) */
    _estiloGravar: function (id) {
      var E = this.estado().estilos;
      if (!E[id]) { this._cru = null; this.estilo(id); if (!E[id]) E[id] = this._cru && this._cru.id === id ? D2().normEstilo(this._cru.e) : (function (x) { var o = clone(x); return global.BimGrafico ? global.BimGrafico.despir(o) : o; })(this.estilo(id)); }
      return E[id];
    },
    /* ----------------------------------------------------------- dados */
    /* PROJETO DO ZERO (20/10/2026, pedido do Rogério: "só depois que puxo uma parede é que a planta baixa libera"):
       com o modelo ainda sem peça nenhuma a vista é a FOLHA EM BRANCO da área de trabalho — o SVG existe, os cliques
       das ferramentas caem nele (js/bimplantamodelar.js) e a primeira parede nasce na planta. Antes, a vista dizia
       "Abra um modelo primeiro." e não havia onde clicar. */
    _extrair: function (d) {
      var r = this._extrairModelo(d);
      if (r && !r.ok && r.vazio && d && d.tipo !== "desenho") return this._vazio(d);
      return r;
    },
    /* a área de trabalho da folha vazia: a do template (estado().area, em metro do mundo) ou 12 × 10 m na origem */
    areaVazia: function () {
      var a = this.estado().area;
      return (a && isFinite(a.x0) && isFinite(a.z0) && a.x1 > a.x0 && a.z1 > a.z0) ? a : { x0: 0, z0: 0, x1: 12, z1: 10 };
    },
    _vazio: function (d) {
      var a = this.areaVazia(), ehCorte = d.tipo === "corte" || d.tipo === "elevacao" || !!d.corte;
      var area;
      if (ehCorte) {
        var c = d.corte || d.linha || {}, L = Math.sqrt(Math.pow((c.bx || 0) - (c.ax || 0), 2) + Math.pow((c.bz || 0) - (c.az || 0), 2));
        if (!(L > 0.05)) L = Math.max(a.x1 - a.x0, a.z1 - a.z0);
        area = { x0: 0, y0: -3.5, x1: L, y1: 0.5 };
      } else area = { x0: a.x0, y0: a.z0, x1: a.x1, y1: a.z1 };
      return { ok: true, tipo: ehCorte ? "corte" : "planta", vazio: true, area: area, cortes: [], linhas: [], linhasK: [], p6Estilos: {}, info: { ms: 0, vazio: true } };
    },
    _extrairModelo: function (d) {
      var b = B(); if (!b || !b.vista2d) return { ok: false, erro: "O visualizador 3D ainda não abriu." };
      /* CONSTRUIR E DEMOLIR: a vista na convenção de reforma é cortada com todas as fases na cena */
      var P10c = global.BimP10UI;
      if (P10c && P10c.comTodasAsFases && !P10c._forc && this._temConvencao(d)) { var selfC = this; return P10c.comTodasAsFases(function () { return selfC._extrairModelo0(d, b); }); }
      return this._extrairModelo0(d, b);
    },
    _temConvencao: function (d) {
      try { var e = this.estado().estilos[d.id], M = this._p6(), v = M ? M.estado().vistas[d.id] : null, ef = v ? M.efetivo(v, M.estado()) : null; return !!((e && e.convencao && e.convencao !== "padrao") || (ef && ef.convencao) || (M && M._convForcada)); } catch (x) { return false; }
    },
    _extrairModelo0: function (d, b) {
      if (this._p6() && !/^d2e-/.test(String(d.id))) { var r6 = this._p6Extrair(d, b); if (r6) return r6; }   /* P6: V/G, faixa, forro, recorte */
      /* p6Tag: cada contorno/aresta leva o uid da peça — é por ele que o clique na vista SELECIONA (js/bimselecao.js) */
      if (d.tipo === "planta") return b.vista2d({ tipo: "planta", yCorte: d.nivel.y + d.altura, yFundo: d.nivel.y - d.abaixo, p6Tag: true, instAssinc: !!this._assinc, acimaTopo: this.acimaTopo(d, d.nivel.y + d.altura), acimaTopoCob: this.acimaTopoCob(d, d.nivel.y + d.altura) });   /* ACIMA DO CORTE */
      var c = d.corte;
      return b.vista2d({ tipo: "corte", ax: c.ax, az: c.az, bx: c.bx, bz: c.bz, inv: !!c.inv, prof: c.prof > 0 ? c.prof : null, elevacao: !!d.elev, p6Tag: true, instAssinc: !!this._assinc });
    },
    /* BLOCOS NA PLANTA (js/alvplanta.js): a 1ª e a 2ª fiada das paredes de bloco/tijolo. A vista escolhe ("" | "1" | "2" | "12") e a parede pode
       forçar ("sim": mostra mesmo com a vista desligada, na 1ª fiada) ou sair ("nao"). Só entram as paredes CORTADAS nesta planta.
       ⚠ A paginação fica em cache por parede (chave = o que entra no motor: medidas, vãos e encontros): sem isso cada clique refazia todas. */
    _blocosPlanta: function (d, dados) {
      var AP = global.AlvPlanta, A3 = global.AlvAssentamento3D, AS = global.AlvAssentamento, BA = global.BimArq, b = B();
      if (!AP || !A3 || !AS || !BA || !BA.frameDe || !b || !b.editarEstado) return null;
      var modo = this.estilo(d.id).blocosPlanta || "", ee = b.editarEstado(), st = ee && ee.estado;
      if (!st || !st.caixas || (!modo && !st.caixas.some(function (c) { return c && c.blocosPlanta === "sim"; }))) return null;
      var vistas = {}, temUid = false;
      (dados.cortes || []).forEach(function (c) {
        [c].concat(c.partes || []).forEach(function (q) { if (q && q.u) { temUid = true; if (c.fase !== "demolido") vistas[q.u] = 1; } });
      });
      var yc = dados.yCorte != null ? dados.yCorte : d.nivel.y + d.altura, porId = {};
      st.caixas.forEach(function (c) {
        if (!c || c.tipo !== "parede" || c.arco || c.blocosPlanta === "nao" || (!modo && c.blocosPlanta !== "sim")) return;
        if (!A3.familiaDe(c, false)) return;
        var f = BA.frameDe(c);
        if (!(yc > f.y0 + 1e-6 && yc < f.y1 - 1e-6)) return;
        if (temUid && !vistas["edit:" + c.id]) return;   /* oculta na vista (visibilidade, fase, disciplina) */
        porId[String(c.id)] = c;
      });
      if (!Object.keys(porId).length) return null;
      var vm = {};
      try { if (global.BimEdit) vm = global.BimEdit.vaosDasParedes(st, b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null); } catch (eV) { vm = {}; }
      var cache = this._blocoCache || (this._blocoCache = {}), PC = global.ParedeCamadas, ls = [];
      A3.paredesDoEstado(st, vm, true, BA.frameDe, BA.aMundo, false).forEach(function (w) {
        var c = porId[w.id]; if (!c) return;
        var ent = AP.entradaPlanta(w.entrada, yc - w.f.y0), chave = JSON.stringify([ent, w.junta]);
        var guard = cache[w.id];
        if (!guard || guard.chave !== chave) guard = cache[w.id] = { chave: chave, res: AS.paginar(ent, w.junta ? { junta: w.junta } : null) };
        if (!guard.res || !guard.res.ok) return;
        var wN = 0;
        if (PC && PC.ehCamadas(c)) { var L = PC.layout(c), k = L.camadas[L.nucleo]; if (k) wN = (k.w0 + k.w1) / 2 * L.sgn; }
        var m = modo || "1", o = { id: w.id };
        var a = { wN: wN, ini: !!(ent.ini && ent.ini.tipo && ent.ini.tipo !== "livre"), fim: !!(ent.fim && ent.fim.tipo && ent.fim.tipo !== "livre") };
        if (m !== "2") { a.fiada = 1; o.f1 = AP.planta(c, guard.res, a); }
        if (m !== "1") { a.fiada = 2; o.f2 = AP.planta(c, guard.res, a); }
        /* fora do módulo: o recado de quanto mexer (só sugere); refeito só quando a parede muda, junto com a fiada */
        if (guard.sug === undefined) guard.sug = AP.sugestao(ent, w.junta ? { junta: w.junta } : null);
        if (guard.sug && guard.sug.texto) o.sugBase = { c: c, wN: wN, sug: guard.sug };
        ls.push(o);
      });
      if (!ls.length) return null;
      /* o recado fica do lado de fora do conjunto, afastado da parede */
      var mx = 0, mz = 0; st.caixas.forEach(function (c) { if (porId[String(c.id)]) { mx += Number(c.cx) || 0; mz += Number(c.cz) || 0; } });
      var nP = Object.keys(porId).length, k = (this.estilo(d.id).escala || 50) / 1000; mx /= nP; mz /= nP;
      ls.forEach(function (o) {
        var s = o.sugBase; if (!s) return; delete o.sugBase;
        var c = s.c, co = Math.cos(Number(c.rotY) || 0), si = Math.sin(Number(c.rotY) || 0), u = s.sug.x - (Number(c.comprimento) || 0) / 2;
        var lado = ((Number(c.cx) - mx) * si + (Number(c.cz) - mz) * co) >= 0 ? 1 : -1, w2 = s.wN + lado * ((Number(c.espessura) || 0.14) / 2 + 9 * k);
        /* parede "em pé" na tela: o texto começa na parede e cresce para fora, sem cruzar o desenho */
        var nx = lado * si;
        /* parede "deitada": por dentro, que por fora ficam as marcas de esquadria e as cotas */
        if (Math.abs(nx) <= 0.7) { lado = -lado; w2 = s.wN + lado * ((Number(c.espessura) || 0.14) / 2 + 6 * k); nx = lado * si; }
        o.sug = { texto: s.sug.texto, x: Number(c.cx) + u * co + w2 * si, z: Number(c.cz) - u * si + w2 * co, ancora: nx > 0.7 ? "start" : (nx < -0.7 ? "end" : "middle") };
      });
      var est = this.estilo(d.id), extras = { cotas: !!est.blocosCotas, graute: null };
      if (est.blocosGraute && global.BimGraute) {
        try { extras.graute = AP.pontosGraute(ls, global.BimGraute.calcular(st, vm).paredes); } catch (eG) { extras.graute = []; }
      }
      (this._blocoUlt || (this._blocoUlt = {}))[d.id] = { ls: ls, graute: extras.graute };
      this._blocoExtras = extras;
      return ls;
    },
    /* TELA DE AMARRAÇÃO NA PLANTA (js/alvtela.js, 27/12/2026, pedido do Rogério: "se em algum ponto pedir tela de amarração mostra no projeto").
       Nasce ligada: quem não ligou "Blocos na planta" também precisa ver onde a obra põe a tela. Só existe com parede estrutural no projeto,
       e esse teste vem primeiro porque é barato: a planta de quem não usa alvenaria estrutural não pagina nada.
       ⚠ `jaTem` = as paredes que os blocos já desenharam com a tela junto: sem a conta, a faixa saía duas vezes no mesmo lugar. */
    _telasPlanta: function (d, dados, jaTem) {
      var AP = global.AlvPlanta, A3 = global.AlvAssentamento3D, AS = global.AlvAssentamento, U = global.AlvUnidades, BA = global.BimArq, b = B();
      var liga = this.estilo(d.id).telaAmarracao !== false, feitas = {};
      (jaTem || []).forEach(function (w) { feitas[String(w.id)] = 1; if (!liga) { if (w.f1) w.f1.telas = []; if (w.f2) w.f2.telas = []; } });
      if (!liga || !AP || !A3 || !AS || !U || !global.AlvTela || !BA || !BA.frameDe || !b || !b.editarEstado) return null;
      var ee = b.editarEstado(), st = ee && ee.estado;
      if (!st || !(st.caixas || []).some(function (c) { var F = c && c.tipo === "parede" ? U.familia(A3.familiaDe(c, false)) : null; return !!F && F.funcao === "estrutural"; })) return null;
      var vistas = {}, temUid = false, yc = dados.yCorte != null ? dados.yCorte : d.nivel.y + d.altura, vm = {}, ls = [], PC = global.ParedeCamadas;
      (dados.cortes || []).forEach(function (c) { [c].concat(c.partes || []).forEach(function (q) { if (q && q.u) { temUid = true; if (c.fase !== "demolido") vistas[q.u] = 1; } }); });
      try { if (global.BimEdit) vm = global.BimEdit.vaosDasParedes(st, b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null); } catch (eV) { vm = {}; }
      var cache = this._telaCache || (this._telaCache = {});
      A3.paredesDoEstado(st, vm, true, BA.frameDe, BA.aMundo, false).forEach(function (w) {
        if (!(w.entrada.telas || []).length || feitas[w.id] || w.c.arco) return;
        if (!(yc > w.f.y0 + 1e-6 && yc < w.f.y1 - 1e-6) || (temUid && !vistas["edit:" + w.id])) return;
        var chave = JSON.stringify([w.entrada, w.junta]), g = cache[w.id], wN = 0;
        if (!g || g.chave !== chave) g = cache[w.id] = { chave: chave, res: AS.paginar(w.entrada, w.junta ? { junta: w.junta } : null) };
        if (!g.res || !g.res.ok) return;
        if (PC && PC.ehCamadas(w.c)) { var L = PC.layout(w.c), k = L.camadas[L.nucleo]; if (k) wN = (k.w0 + k.w1) / 2 * L.sgn; }
        AP.planta(w.c, g.res, { fiada: 1, wN: wN }).telas.forEach(function (t) { ls.push({ id: w.id, motivo: t.motivo, pts: t.pts }); });
      });
      return ls.length ? ls : null;
    },
    /* ALVENARIA ESTRUTURAL COMO NO CADERNO DE MONTAGEM, no corte e na elevação (js/alvcorte.js, 27/12/2026). A opção é da vista (estilo.alvMontagem).
       ⚠ Os dados são os do caderno (js/alvestruturalui.js montagem, com o último cálculo): corte e caderno não podem mostrar coisas diferentes. */
    _alvQuadro: function (d) { var V = global.BimVistaPlano; if (!V || !global.AlvCorte || !d || d.tipo !== "corte" || !d.corte) return null; var M = this._p6(), v = M ? M.estado().vistas[d.id] : null; return v && (v.iso || v.detalhe) ? null : V.quadro(d); },
    _alvOculta: function (id) { var M = this._p6(), f = null; try { f = M ? M.defExtracao(id).p6Ocultar : null; } catch (e) { f = null; } return typeof f === "function" ? function (cid) { return !!f({ tipo: "IFCWALL", mid: "edit", expressID: cid }); } : null; },
    alvTem: function (id) { var d = this.def(id), q = this._alvQuadro(d), b = B(), ee = q && b && b.editarEstado ? b.editarEstado() : null; return !!(ee && ee.estado && global.AlvCorte.tem(ee.estado.caixas, q, this._alvOculta(id))); },
    _alvMontagem: function (d, dados) {
      if (!this.estilo(d.id).alvMontagem) return null; var q = this._alvQuadro(d), AU = global.AlvEstruturalUI, b = B(); if (!q || !AU || !AU.montagem) return null;
      var dd = AU.montagem(); if (!dd || !dd.ok) return null; var r = dados && dados.p6Recorte, oc = this._alvOculta(d.id), st = b.editarEstado().estado, C = this._alvCache || (this._alvCache = {});
      var ch = JSON.stringify([d.corte, r ? [r.x0, r.y0, r.x1, r.y1] : 0, (st.caixas || []).filter(function (c) { return c && /^(parede|laje|viga|pilar)$/.test(c.tipo); }).map(function (c) { return oc && oc(c.id) ? 1 : 0; }).join("")]);
      if (!C[d.id] || C[d.id].dd !== dd || C[d.id].ch !== ch) C[d.id] = { dd: dd, ch: ch, m: global.AlvCorte.montar(dd, q, { caixas: st.caixas, oculta: oc, recorte: r ? [Math.min(r.x0, r.x1), Math.min(r.y0, r.y1), Math.max(r.x0, r.x1), Math.max(r.y0, r.y1)] : null }) };
      return C[d.id].m.ok ? C[d.id].m : null;
    },
    /* o botão NA PRÓPRIA VISTA: aparece sempre que o corte ou a elevação mostra parede estrutural */
    _alvBotao: function (id) {
      var c = this._cache[id], doc = global.document, self = this; if (!c || !c.el || !doc) return; var bt = c.el.querySelector(".d2-alv-bt"), ha = false; try { ha = this.alvTem(id); } catch (e) { ha = false; }
      if (!ha) { if (bt) bt.parentNode.removeChild(bt); return; }
      var on = !!this.estilo(id).alvMontagem;
      if (!bt) { bt = doc.createElement("button"); bt.type = "button"; bt.className = "d2-alv-bt"; bt.setAttribute("data-d2-alv", "1"); c.el.appendChild(bt); ["pointerdown", "mousedown", "dblclick", "wheel"].forEach(function (t) { bt.addEventListener(t, function (ev) { ev.stopPropagation(); }); }); bt.addEventListener("click", function (ev) { ev.stopPropagation(); self.alvLigar(id, !self.estilo(id).alvMontagem); }); }
      bt.setAttribute("aria-pressed", on ? "true" : "false"); bt.textContent = on ? "Voltar ao desenho normal" : "Ver blocos, graute e ferros";
      bt.title = on ? "Mostra as paredes como nas outras vistas" : "Mostra as paredes estruturais desta vista como no caderno de montagem";
    },
    alvLigar: function (id, on) {
      var AU = global.AlvEstruturalUI; if (on && AU && AU.montagem) { var dd = AU.montagem(); if (!dd || !dd.ok) { toast("Não consegui montar a alvenaria: " + ((dd && dd.avisos && dd.avisos[0]) || "o cálculo não carregou."), "aviso"); return false; } }
      var c = this._cache[id], todo = !!(c && c.vb && c.vbTotal && Math.abs(c.vb.w - c.vbTotal.w) < 0.02 && Math.abs(c.vb.x - c.vbTotal.x) < 0.02);
      this._mudar(id, "alvMontagem", !!on); if (todo) this.ajustar(id);   /* a vista inteira na tela continua inteira: a legenda entra embaixo */
      try { if (global.BimShell && global.BimShell.pintarProps) global.BimShell.pintarProps(this.props(id)); } catch (e) {} return true;
    },
    /* a ELEVAÇÃO DE UMA PAREDE estrutural: a vista dela já aberta é reposicionada (a parede pode ter andado); senão nasce agora */
    elevacaoParede: function (cid, nome) {
      var M = this._p6(), AC = global.AlvCorte, b = B(), st = b && b.editarEstado ? b.editarEstado().estado : null; if (!M || !AC || !st) { toast("Abra um modelo primeiro.", "aviso"); return null; }
      var c = (st.caixas || []).filter(function (q) { return q && String(q.id) === String(cid); })[0]; if (!c || c.tipo !== "parede" || c.arco) { toast("A elevação de montagem é de uma parede reta.", "aviso"); return null; }
      var l = AC.linhaDaParede(c, st.caixas), vs = M.estado().vistas, v = null; Object.keys(vs).forEach(function (k) { if (vs[k].alvParede === String(cid)) v = vs[k]; });
      if (v) { v.linha = l.linha; v.recorte = l.recorte; M.gravar(); }
      else { v = M.criar("elevacao", { nome: "Montagem da parede " + (nome || cid), linha: l.linha, recorte: l.recorte, numero: nome || "", escala: 25, alvParede: String(cid) }); if (!v) return null; }
      this._mudarEstilo(v.id, "alvMontagem", true); if (this._cache[v.id]) this._cache[v.id].dados = null;
      return this._p6Depois(v, true, "Elevação de montagem da parede " + (nome || "") + " aberta. Ela fica no Navegador, em Elevações.");
    },
    _mudarEstilo: function (id, k, valor) { var est = this._estiloGravar(id); est[k] = valor; this.estado().estilos[id] = D2().normEstilo(est); this._gravar(); },
    /* o clique no alvéolo (ponto do desenho = mundo x, z). Devolve true quando gravou; a gravação é a op "graute" de sempre (Ctrl+Z desfaz) */
    alternarGraute: function (id, pt) {
      var AP = global.AlvPlanta, BG = global.BimGraute, u = this._blocoUlt && this._blocoUlt[id], b = B();
      if (!AP || !BG || !BG.alternar || !u || !b || !b.editarLote || !this.estilo(id).blocosGraute) return false;
      var cel = AP.celulaDe(u.ls, pt[0], pt[1], 0); if (!cel) return false;
      var st = b.editarEstado().estado, vm = {};
      try { if (global.BimEdit) vm = global.BimEdit.vaosDasParedes(st, b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null); } catch (eV) { vm = {}; }
      var ops = BG.alternar(st, vm, cel, function (p) { var c2 = AP.celulaDe(u.ls, p.x, p.z); return !!c2 && c2.x === cel.x && c2.z === cel.z; });
      if (!ops.length) return false;
      return !!b.editarLote({ op: "lote", id: "gr-" + Date.now().toString(36), origem: "graute", pedido: "Graute no alvéolo", ops: ops });
    },
    /* o que o desenho leva além do modelo: marcas de corte (planta) e níveis (corte) */
    /* `folha` (js/bimfolhaui.js): a folha só vale a disciplina ESCOLHIDA da vista — a que segue a fita sai como sempre */
    _anotar: function (d, dados, folha) {
      if (d.tipo === "desenho") return { tipo: "desenho", cortes: dados.cortes || [], linhas: dados.linhas || [], linhasK: dados.linhasK };   /* P6: vista de desenho */
      var out6 = this._anotarBase(d, dados, folha);
      /* DISCIPLINA QUE SOME (29/11/2026, js/bimfoco.js OCULTA_EM): a imagem raster (nível Alto) da peça que sai desta vista (a elétrica na Hidráulica) não vai ao desenho */
      try {
        var M6o = this._p6();
        if (M6o && M6o.ocultaDeSistema && out6 && out6.instImagens && M6o.ocultaDeSistema(d.id, !!folha)) {
          out6.instImagens = out6.instImagens.filter(function (im) { return !(im && im.discOc); });
          if (!out6.instImagens.length) delete out6.instImagens;
        }
      } catch (eOi) { /* fica como está */ }
      /* DISCIPLINA DA VISTA (17/11/2026): o traço de instalação de OUTRA disciplina leva `fundo` (meio-tom em js/desenho2d.js svgInst); Coordenação: nada muda */
      try {
        var M6f = this._p6(), fdS = M6f && M6f.fundoDeSistema ? M6f.fundoDeSistema(d.id, false) : null;
        if (fdS && out6 && out6.inst) {
          var marca = function (l) { if (!l || !fdS(l.sistema)) return l; var o = {}; Object.keys(l).forEach(function (k) { o[k] = l[k]; }); o.fundo = true; return o; };
          out6.inst = Object.assign({}, out6.inst, { linhas: (out6.inst.linhas || []).map(marca), simbolos: (out6.inst.simbolos || []).map(marca) });
        }
        /* DESTAQUE NA TELA (29/12/2026): as camadas da parede são desenhadas à parte, em preto, por cima do meio-tom dela — vão claras junto */
        var rlW = M6f && !folha && M6f.realceNaTela ? M6f.realceNaTela(d.id) : null;
        if (rlW && out6 && out6.wf && global.BimFoco && global.BimFoco.fundoNaVista(rlW, "IFCWALL", "")) out6.wfFundo = true;
      } catch (eFd) { /* sem marca: o desenho de sempre */ }
      if (this._p6()) this._p6Anotar(d, dados, out6);   /* P6: chave de estilo das arestas e as marcas das vistas novas */
      /* UM SÍMBOLO POR PEÇA (28/12/2026): as linhas que o símbolo elétrico substitui saem do desenho (só aqui, numa cópia: o dado da vista fica) */
      var oc = out6 && out6.ocultarUd, U6 = dados.linhasUd;
      if (oc && U6 && out6.linhas === dados.linhas) {
        var ln = [], kn = [];
        dados.linhas.forEach(function (l, i) { if (U6[i] && oc[U6[i].u]) return; ln.push(l); if (out6.linhasK) kn.push(out6.linhasK[i]); });
        if (ln.length !== dados.linhas.length) { out6.linhas = ln; if (out6.linhasK) out6.linhasK = kn; }
      }
      if (out6) delete out6.ocultarUd;
      if (out6 && global.BimVisual) { try { this._anotarVisual(d, dados, out6); } catch (eVs) { try { console.warn("[modelo de vista]", eVs); } catch (x) {} } }
      return out6;
    },
    /* MODELO DE VISTA PRONTO (js/bimvisual.js): o que só ele escreve no CORTE — a marca dos outros cortes que cruzam este e o nome do cômodo com o nível do piso. Vem do modelo:
       as linhas de corte e os ambientes que a planta já mostra, cortados pelo plano desta vista */
    _anotarVisual: function (d, dados, out) {
      if (d.tipo !== "corte" || !dados.quadro) return;
      var e = this.estilo(d.id), V = e.visual ? global.BimVisual.ler(e.visual, e.visualTipo) : null;
      if (V && e.visualTipo === "elevacao" && !out.chao) {   /* a fachada não corta o solo: a linha de terra é a do piso mais baixo, de fora a fora */
        var yT = this._chaoFachada(), cxE = yT != null && D2().caixa({ cortes: dados.cortes, linhas: dados.linhas }); if (cxE) out.chao = { segs: [[cxE.x0, dados.quadro.O[1] - yT, cxE.x1, dados.quadro.O[1] - yT]], tira: [] };
      }
      if (!V || !d.corte || d.elev || e.visualTipo === "elevacao" || (!V.secao.noCorte && !V.ambiente.noCorte)) return;
      var q = dados.quadro, C = d.corte, A = [C.ax, C.az], D = [C.bx - C.ax, C.bz - C.az], self = this;
      function xDe(t) { return (A[0] + D[0] * t - q.O[0]) * q.r[0] + (A[1] + D[1] * t - q.O[2]) * q.r[2]; }
      function cruza(p, w) { var ex = w[0] - p[0], ez = w[1] - p[1], den = D[0] * ez - D[1] * ex; if (Math.abs(den) < 1e-9) return null; var t = ((p[0] - A[0]) * ez - (p[1] - A[1]) * ex) / den, u = ((p[0] - A[0]) * D[1] - (p[1] - A[1]) * D[0]) / den; return { t: t, u: u }; }
      if (V.secao.noCorte) {
        var L = this.estado().cortes.map(function (c) { return { id: c.id, letra: c.letra, l: c, vista: self.idCorte(c.id) }; }), M = this._p6(), vs = M ? M.estado().vistas : {};
        Object.keys(vs).forEach(function (k) { var v = vs[k]; if (v && v.tipo === "corte" && v.linha && !v.detalhe && !L.some(function (m) { return m.vista === k; })) L.push({ id: k, letra: v.marca || "?", l: v.linha, vista: k }); });
        out.cortesCruzados = L.filter(function (m) { return m.vista !== d.id && m.l !== C; }).map(function (m) {
          var h = cruza([m.l.ax, m.l.az], [m.l.bx, m.l.bz]); if (!h || h.t < 0 || h.t > 1 || h.u < 0 || h.u > 1) return null;
          var nx = m.l.bz - m.l.az, nz = m.l.ax - m.l.bx, s = (nx * q.r[0] + nz * q.r[2]) * (m.l.inv ? -1 : 1), fo = self._p6FolhaDe(m.vista);
          return { id: m.id, letra: m.letra, folha: fo ? fo.folha : "", x: xDe(h.t), olha: s < 0 ? -1 : 1 };
        }).filter(function (x) { return x; });
      }
      var AU = global.BimAmbienteUI;
      if (V.ambiente.noCorte && AU && AU.anotarPlanta) {
        var nv = this.niveis(), J = [];
        nv.forEach(function (n) {
          var am = AU.anotarPlanta({ id: d.id, tipo: "planta", nome: "", nivel: n, altura: 1.2, abaixo: 0.05 }, e, nv);
          ((am && am.itens) || []).forEach(function (it) {
            var P = it.pts || [], ts = [], i; for (i = 0; i < P.length; i++) { var h = cruza(P[i], P[(i + 1) % P.length]); if (h && h.u >= 0 && h.u < 1 && h.t >= 0 && h.t <= 1) ts.push(h.t); }
            ts.sort(function (a, b) { return a - b; });
            for (i = 0; i + 1 < ts.length; i += 2) { var x0 = xDe(ts[i]), x1 = xDe(ts[i + 1]); if (Math.abs(x1 - x0) > 0.6) J.push({ nome: String(it.linha1 || ""), x0: Math.min(x0, x1), x1: Math.max(x0, x1), y: -n.y, cota: n.y }); }
          });
        });
        out.comodosCorte = J;
      }
    },
    /* a altura do terreno na fachada: 10 cm abaixo do nível mais baixo (o desnível da soleira); null = sem nível */
    _chaoFachada: function () { var L = this.niveis().map(function (n) { return n.y; }).filter(function (y) { return isFinite(y); }); return L.length ? Math.min.apply(null, L) - 0.1 : null; },
    /* O FUNDO PINTADO da vista (js/bimvisualfundo.js): cor, textura, vidro e sombra por baixo das linhas. `o.tela` = devolve a tela (canvas) em vez do texto da imagem.
       ⚠ some na foto a mesma peça que some no desenho em linha (V/G, disciplina, a caixa da construção) e, no corte e na fachada, o que está enterrado */
    fotoVisual: function (id, dados, e, o) {
      var V = e && e.visual && global.BimVisual ? global.BimVisual.ler(e.visual, e.visualTipo) : null, b = B(), M = this._p6(); if (!V || !V.fundo || !dados || !dados.quadro || !b || !b.fundoVista) return null;
      var cx = dados.p6Recorte || D2().caixa({ cortes: dados.cortes, linhas: dados.linhas }); if (!cx || !(cx.x1 - cx.x0 > 0.05)) return null;
      var v = M && M.estado().vistas[id], ef = v ? M.efetivo(v, M.estado()) : null, vg = M ? M.defExtracao(id).p6Ocultar : null, dOc = ef && M._ocultaDeDisciplina ? M._ocultaDeDisciplina(ef) : null, op = o || {};
      op.escala = e.escala; op.papel = V.papel; op.oculta = function (ud) { return !!((vg && vg(ud)) || (dOc && dOc(String(ud.tipo || ""), ud.expressID != null ? ud.mid + ":" + ud.expressID : ""))); };
      if (dados.chao && dados.chao.segs && dados.chao.segs.length) op.chaoY = dados.quadro.O[1] - Math.max.apply(null, dados.chao.segs.map(function (s) { return Math.max(s[1], s[3]); }));
      else if (e.visualTipo === "elevacao" && this._chaoFachada() != null) op.chaoY = this._chaoFachada();
      op.aguaCortada = !!(dados.chao && dados.chao.segs && dados.chao.segs.some(function (s) { return s[4]; }));
      var r = b.fundoVista(dados.quadro, { x0: cx.x0, y0: cx.y0, x1: cx.x1, y1: cx.y1 }, V.fundo, op); return r && r.ok ? r : null;
    },
    /* na TELA a foto vem DEPOIS das linhas: o desenho aparece na hora e a cor entra em seguida, sem prender a edição. Guardada enquanto a vista for a mesma */
    _fundoTela: function (id) {
      var c = this._cache[id], self = this, e = this.estilo(id), V = e.visual && global.BimVisual ? global.BimVisual.ler(e.visual, e.visualTipo) : null; if (!c) return;
      function solta(f) { if (f && f.url) { try { global.URL.revokeObjectURL(f.url); } catch (eU) { /* já solta */ } } }
      if (!V || !V.fundo || !c.dados) { solta(c._fd); c._fd = null; return; }
      var ch = V.id + "|" + e.visualTipo + "|" + e.escala, dd = c.dados, f = c._fd;
      function por(q) {
        var s = c.svg, ap = s && s.querySelectorAll(".d2-papel,.d2-vs-chao"), im; if (!ap || !ap.length) return; ap = ap[ap.length - 1];
        im = s.querySelector(".d2-fundo-img") || global.document.createElementNS("http://www.w3.org/2000/svg", "image");
        im.setAttribute("class", "d2-fundo-img"); im.setAttribute("x", q.x); im.setAttribute("y", q.y); im.setAttribute("width", q.w); im.setAttribute("height", q.h); im.setAttribute("preserveAspectRatio", "none"); im.setAttribute("style", "pointer-events:none"); im.setAttribute("href", q.url);
        if (im.parentNode !== ap.parentNode) ap.parentNode.insertBefore(im, ap.nextSibling);
      }
      if (f && f.url && f.ch.indexOf(V.id + "|") === 0) por(f);   /* a de antes segura o lugar até a nova chegar: a cor não pisca a cada edição */
      if (f && f.dados === dd && f.ch === ch) return;
      if (c._fdPed && c._fdPed.dados === dd && c._fdPed.ch === ch) return;
      var ped = c._fdPed = { dados: dd, ch: ch }, b = B();
      function vale() { return c._fdPed === ped && self._cache[id] === c && c.dados === dd; }
      (b && b.fundoPreparar ? b.fundoPreparar(V.fundo) : Promise.resolve()).then(function () { return new Promise(function (ok) { setTimeout(ok, 60); }); }).then(function () {
        if (!vale()) return; var r = self.fotoVisual(id, dd, self.estilo(id), { tela: true }); if (!r) { c._fdPed = null; return; }
        r.tela.toBlob(function (bl) { if (!vale() || !bl) return; solta(c._fd); c._fd = { dados: dd, ch: ch, url: global.URL.createObjectURL(bl), x: r.x, y: r.y, w: r.w, h: r.h }; c._fdPed = null; por(c._fd); });
      }).catch(function (eF) { c._fdPed = null; try { console.warn("[modelo de vista] o fundo não saiu", eF); } catch (x) {} });
    },
    /* RÓTULOS DAS INSTALAÇÕES SEM SOBREPOSIÇÃO (regra das pranchas da RA): cada "ES Ø100 i=1%" vai para o lugar livre
       ao longo do próprio trecho (js/biminstnivel.js rotular): nunca texto sobre texto, evitando cruzar tubo (peso alto)
       e o resto do desenho (peso baixo). A posição volta no formato do js/desenho2d.js svgInst (translate − 0,6k, rotate). */
    _rotulosInst: function (d, dados, ins, segRot, pecas) {
      var NV = global.BimInstNivel; if (!NV || !NV.rotular || !ins || !ins.textos || !ins.textos.length) return;
      var k = (this.estilo(d.id).escala || 50) / 1000, h = 1.8 * k;
      var obst = [], L = dados.linhas || [], U = dados.linhasUd || [], I = dados.linhasIfc || [];
      /* ⚡ 1ª ABERTURA DA PLANTA (04/12/2026): o tipo IFC é testado uma vez por TIPO (poucos), não por linha (~550 mil numa obra de
         19 mil peças) — o mesmo teste, guardado num mapa */
      var ehTubo = Object.create(null);   /* sem protótipo: um tipo "constructor" não vira tubo */
      for (var i = 0; i < L.length; i++) {
        var tI = String(I[i] || ""), eI = ehTubo[tI]; if (eI === undefined) eI = ehTubo[tI] = /^IFC(PIPE|FLOW|DUCT|CABLE|VALVE)/.test(tI);
        var ehT = (U[i] && U[i].inst) || eI;
        obst.push({ seg: L[i], peso: ehT ? 10 : 1 });
      }
      /* o tubo, a conexão e a caixa da apresentação de prancha são POLÍGONO (corte de instalação): as bordas deles também
         são tubo para o rótulo (senão o "ES Ø100" caía em cima do tubo cheio) */
      (dados.cortes || []).forEach(function (c) {
        if (!c || !c.pts || !(c.inst || (c.k && String(c.k).indexOf("|inst:") >= 0))) return;
        for (var j = 0; j < c.pts.length; j++) { var a2 = c.pts[j], b2 = c.pts[(j + 1) % c.pts.length]; obst.push({ seg: [a2[0], a2[1], b2[0], b2[1]], peso: 10 }); }
      });
      /* ⚠ RÓTULO SÓ DE TUBO DESENHADO NESTA VISTA (17/10/2026: "AF Ø20", "ES Ø75" órfãos, sem tubo, no rodapé da planta
         recortada no desenho à mão): a camada de rótulos olha o pavimento inteiro; o desenho, só o recorte, a faixa, o
         V/G e a disciplina da vista. Fica o rótulo cujo trecho tem traço no desenho (o uid na linha); sem o uid nas linhas
         (vista sem a P6), vale a região de recorte. */
      var desenhados = null, rec = dados.p6Recorte || null;
      if (U.length) { desenhados = {}; U.forEach(function (u) { if (u && u.u) desenhados[String(u.u)] = 1; }); }
      /* no Médio/Alto o tubo e a caixa são POLÍGONO preenchido (corte de instalação): o uid deles vem dos cortes */
      (dados.cortes || []).forEach(function (c) { if (c && c.u) { if (!desenhados) desenhados = {}; desenhados[String(c.u)] = 1; } });
      var vale = function (sr) {
        if (!sr) return false;
        if (desenhados) return !!desenhados["edit:" + sr.id];
        if (!rec) return true;
        var s = sr.seg, mx = (s[0] + s[2]) / 2, my = (s[1] + s[3]) / 2;
        return mx >= Math.min(rec.x0, rec.x1) && mx <= Math.max(rec.x0, rec.x1) && my >= Math.min(rec.y0, rec.y1) && my <= Math.max(rec.y0, rec.y1);
      };
      var tx = [], resto = ins.textos.filter(function (t) { return t.legenda; });
      ins.textos.forEach(function (t) {
        if (t.legenda) return;
        var sr = segRot[Math.round(t.x * 1000) + "|" + Math.round(t.y * 1000)] || null;
        if (!vale(sr)) return;
        /* trecho cortado pela região de recorte: o rótulo vai para o pedaço que APARECE (senão sai solto fora do desenho) */
        var sg = sr.seg;
        if (rec) {
          var x0 = Math.min(rec.x0, rec.x1), x1 = Math.max(rec.x0, rec.x1), y0 = Math.min(rec.y0, rec.y1), y1 = Math.max(rec.y0, rec.y1);
          var dx = sg[2] - sg[0], dy = sg[3] - sg[1], t0 = 0, t1 = 1, ok = true;
          [[-dx, sg[0] - x0], [dx, x1 - sg[0]], [-dy, sg[1] - y0], [dy, y1 - sg[1]]].forEach(function (q) {
            if (!ok) return; if (Math.abs(q[0]) < 1e-12) { if (q[1] < 0) ok = false; return; }
            var r = q[1] / q[0]; if (q[0] < 0) { if (r > t0) t0 = r; } else if (r < t1) t1 = r;
          });
          if (!ok || t1 - t0 < 1e-6) return;
          sg = [sg[0] + dx * t0, sg[1] + dy * t0, sg[0] + dx * t1, sg[1] + dy * t1];
        }
        /* ⚠ `sistema` segue junto (18/12/2026, revisão adversarial): sem ele o "ELE Ø25 · fiação" arrumado aqui perdia a marca "eletrica"
           e o filtro da planta "como no projeto elétrico" (ficaE, mais abaixo) deixava o rótulo do trecho flutuando sobre o desenho do projeto */
        tx.push({ t: t.t, x: (sg[0] + sg[2]) / 2, y: (sg[1] + sg[3]) / 2, rot: +t.rot || 0, cor: t.cor, seg: sg, id: sr.id, sistema: t.sistema });
      });
      /* CAIXA SIFONADA, RALO, CAIXA DE GORDURA/INSPEÇÃO: o rótulo VERMELHO com a sigla e o tamanho ("CS 150x185x75mm"), como
         na planta de referência do Rogério — só da peça desenhada nesta vista */
      var BIx0 = global.BimInst;
      (pecas || []).forEach(function (pc) {
        var tr = NV.rotuloPeca ? NV.rotuloPeca(pc) : null; if (!tr) return;
        if (desenhados ? !desenhados["edit:" + pc.id] : (rec && !(pc.x >= Math.min(rec.x0, rec.x1) && pc.x <= Math.max(rec.x0, rec.x1) && pc.z >= Math.min(rec.y0, rec.y1) && pc.z <= Math.max(rec.y0, rec.y1)))) return;
        var Pp = (BIx0 && BIx0.PECAS && BIx0.PECAS[pc.peca]) || {}, rP = Pp.forma === "caixa" ? (Pp.w || 0.1) / 2 : (Pp.r || 0.05);
        tx.push({ t: tr, x: pc.x, y: pc.z, rot: 0, cor: "#c00000", seg: [pc.x, pc.z, pc.x, pc.z], raio: rP, id: pc.id, peca: true });   /* o rótulo vai AO LADO da peça (js/biminstnivel.js rotular) */
      });
      /* LIGAÇÃO ELÉTRICA (21/10/2026): o símbolo do interruptor (S, S3w, S4w) e o circuito·comando da luminária — texto LIVRE
         (sem trecho), posto ao lado da peça pelo mesmo arrumador de rótulos */
      ins.textos.forEach(function (t) {
        if (!t.livre) return;
        if (rec && !(t.x >= Math.min(rec.x0, rec.x1) && t.x <= Math.max(rec.x0, rec.x1) && t.y >= Math.min(rec.y0, rec.y1) && t.y <= Math.max(rec.y0, rec.y1))) return;
        /* ⚠ `sistema` segue junto (18/12/2026): sem ele o "C12·a" arrumado aqui perdia a marca "eletrica" e a planta elétrica "como no projeto"
           (js/bim2dui.js _anotarBase) não conseguia tirá-lo — o projeto e a camada de instalação saíam um por cima do outro */
        tx.push({ t: t.t, x: t.x, y: t.y, rot: 0, cor: t.cor, seg: [t.x, t.y, t.x, t.y], raio: 0.05, id: t.id, peca: true, sistema: t.sistema });
      });
      /* AVISO: inclinação ABAIXO DA MÍNIMA (esgoto: 2 % até DN 75, 1 % acima — BimInst.inclinacaoMinima, a mesma regra do
         Verificar sistemas) não se esconde: o rótulo sai na cor de aviso. Mede a inclinação no próprio trecho do modelo
         (|Δy| / comprimento em planta), não no texto — o "i=0,72%" do subcoletor DN 100 é aviso. */
      var BIx = global.BimInst, trs = {};
      try { var eT = B() && B().editarEstado ? B().editarEstado() : null; ((eT && eT.estado && eT.estado.instalacoes && eT.estado.instalacoes.trechos) || []).forEach(function (t) { trs[t.id] = t; }); } catch (eTr) {}
      tx.forEach(function (t) {
        var tr = trs[t.id], abaixo = false;
        if (tr && BIx && BIx.inclinacaoMinima && BIx.SISTEMAS && BIx.SISTEMAS[tr.sistema] && BIx.SISTEMAS[tr.sistema].gravidade) {
          var Lh = Math.sqrt((tr.p2.x - tr.p1.x) * (tr.p2.x - tr.p1.x) + (tr.p2.z - tr.p1.z) * (tr.p2.z - tr.p1.z));
          /* a MESMA regra do aviso do trecho (BimInst.abaixoDaMinima): ≥ no arredondamento do rótulo — o "i=1,0%" nunca sai vermelho */
          if (Lh > 1e-6) { var iT = Math.abs(tr.p2.y - tr.p1.y) / Lh * 100;
            abaixo = BIx.abaixoDaMinima ? BIx.abaixoDaMinima(tr.sistema, tr.dn, iT) : iT < BIx.inclinacaoMinima(tr.sistema, tr.dn) - 1e-6; }
        } else if (/(^|\s)i=0(,0+)?%/.test(t.t)) abaixo = true;
        if (abaixo) { t.cor = "#c00000"; t.aviso = true; }
      });
      var pos = NV.rotular(tx, obst, { h: h, larg: 0.58 });
      /* a LINHA DE CHAMADA do rótulo que foi para longe do que ele marca (traço fino na cor do rótulo) */
      pos.forEach(function (p) { if (p && p.chamada) (ins.linhas = ins.linhas || []).push({ seg: p.chamada, cor: p.cor || "#000000", chamada: true, id: p.id, sistema: p.sistema }); });
      ins.textos = pos.filter(Boolean).map(function (p) {
        var a = (+p.rot || 0) * Math.PI / 180, cy = -0.35 * h;   /* o centro do texto no referencial dele (linha de base em 0) */
        return { t: p.t, cor: p.cor, rot: p.rot, x: p.x + Math.sin(a) * cy, y: p.y - Math.cos(a) * cy + 0.6 * k, semLugar: p.semLugar, aviso: !!p.aviso, id: p.id, sistema: p.sistema };
      }).concat(resto);
    },
    /* o símbolo elétrico É o elemento (js/elesimbolos.js naVista): diz quais linhas ele substitui e deixa no dado da vista a área de clique e o
       realce de cada peça (js/bimselecao.js lê dados.eleHit / dados.eleAlias) */
    _eleSimbolos: function (d, dados, out, folha, prE) {
      var ES = global.EleSimbolos, b = B(), e = b && b.editarEstado ? b.editarEstado() : null, I5 = global.BimInst;
      if (!ES || !e || !e.estado) return;
      var rede = null;
      try { if (I5 && ((e.estado.instalacoes || {}).pecas || []).length) rede = (I5.redeDesenho && b.familiaVersao) ? I5.redeDesenho(e.estado, b.familiaAvaliar, b.familiaVersao()) : I5.rede(e.estado, b.familiaAvaliar); } catch (eRd) { rede = null; }
      var r = ES.naVista({ estado: e.estado, ligacoes: rede && rede.ligacoes, linhas: dados.linhas, linhasUd: dados.linhasUd,
        itens: out.eleRef ? out.eleRef.itens : [], pecas: prE && prE.pecas, poses: prE && prE.poses, desenhando: !!(prE && prE.desenhando) });
      if (out.eleRef) out.eleRef.itens = r.itens;
      out.ocultarUd = r.ocultar;
      if (!folha) {
        var cc = this._cache[d.id], alvo = cc && cc.dados ? cc.dados : dados;
        alvo.eleHit = r.hit; alvo.eleAlias = r.alias;
      }
    },
    _anotarBase: function (d, dados, folha) {
      var self = this, out = { tipo: dados.tipo, cortes: dados.cortes, linhas: dados.linhas };
      if (dados.chao) out.chao = dados.chao;   /* a linha de terra do corte (js/bimgrafico.js) */
      if (dados.area) out.area = dados.area;   /* vista sem traço nenhum (o detalhe isométrico é a foto): o quadro é este */
      if (dados.instImagens) { out.instImagens = dados.instImagens; if (dados.instClip) out.instClip = dados.instClip; }   /* PARIDADE: a vista da cena das instalações (Alto) */
      if (dados.portas && dados.portas.length) out.portas = dados.portas;   /* PORTA: folha aberta + arco do giro (js/simboloporta.js) */
      if (dados.subj && d.tipo === "planta" && !folha) out.subj = dados.subj;   /* SUBJACENTE (js/bimmodelovista.js, C7): outro nível por baixo, só na tela */
      /* ACIMA DO CORTE: a projeção tracejada e o rótulo (o modo do rótulo é da vista) */
      if (d.tipo === "planta" && dados.acima && dados.acima.length && this.acimaCfg(d.id).on) { out.acima = dados.acima; out.acimaRotulo = this.acimaCfg(d.id).rotulo; }
      if (d.tipo === "planta") {
        out.cad = this._cadDesenho(d.nivel.id);
        /* B5: instalações por cima, na cor do sistema (js/biminst.js planta) */
        try {
          var b5 = B(), I5 = global.BimInst;
          if (I5 && b5 && b5.editarEstado) {
            var e5 = b5.editarEstado();
            if (e5 && e5.estado && e5.estado.instalacoes && (e5.estado.instalacoes.trechos.length || e5.estado.instalacoes.pecas.length || (e5.estado.instalacoes.referencias || []).length))
              /* faixa das instalações: até 0,80 m ABAIXO do nível (o esgoto e o pluvial
                 correm sob o piso e são desenhados na planta do pavimento, como no
                 projeto hidrossanitário) e, acima do corte (forro/laje: tracejado), até o nível de cima — instTopo */
              out.inst = I5.planta(e5.estado, Object.assign(this._opcInst(d, e5.estado), { yFundo: d.nivel.y - Math.max(d.abaixo, 0.8), yCorte: d.nivel.y + d.altura, yTopo: this.instTopo(d), rede: (I5.redeDesenho && b5.familiaVersao) ? I5.redeDesenho(e5.estado, b5.familiaAvaliar, b5.familiaVersao()) : I5.rede(e5.estado, b5.familiaAvaliar),
                legenda: !!(global.BimInstUI && global.BimInstUI.legendaLigada && global.BimInstUI.legendaLigada()) }));   /* P12: legenda de tubulação (ligável) */
            /* O "S" VELHO SAI (28/12/2026, pedido do Rogério: "está tendo duas simbologias"): o interruptor já é desenhado com o símbolo da legenda
               (js/elesimbolos.js), que diz o tipo pela forma; do rótulo de js/biminst.js planta ("S3w a") fica só a letra do comando */
            if (out.inst && global.EleSimbolos) {
              var semS = {}; Object.keys(out.inst).forEach(function (k) { semS[k] = out.inst[k]; });
              semS.textos = (out.inst.textos || []).map(function (t) {
                var mS = t && t.livre && t.sistema === "eletrica" ? /^S(?:3w|4w)?(?:\+S(?:3w|4w)?)*(?: +|$)/.exec(String(t.t)) : null;
                if (!mS) return t;
                var o = {}; Object.keys(t).forEach(function (k) { o[k] = t[k]; }); o.t = String(t.t).slice(mS[0].length); return o;
              }).filter(function (t) { return !t || t.t !== ""; });
              out.inst = semS;
            }
            /* DISCIPLINA QUE SOME (29/11/2026, pedido do Rogério): na vista Hidráulica o traço do eletroduto, a caixa elétrica, o "S a" do interruptor e o
               "C14·a" do circuito (js/biminst.js planta, `sistema` "eletrica") SAEM daqui — antes dos rótulos serem arrumados, para não sobrar rótulo solto */
            try {
              var M6x = this._p6(), ocS = out.inst && M6x && M6x.ocultaDeSistema ? M6x.ocultaDeSistema(d.id, !!folha) : null;
              if (ocS) {
                var fica5 = function (l) { return !l || l.legenda || !ocS(l.sistema); }, i5 = {};
                Object.keys(out.inst).forEach(function (k) { i5[k] = out.inst[k]; });
                i5.linhas = (out.inst.linhas || []).filter(fica5); i5.simbolos = (out.inst.simbolos || []).filter(fica5); i5.textos = (out.inst.textos || []).filter(fica5);
                if (out.inst.setas) i5.setas = out.inst.setas.filter(fica5);   /* a seta de escoamento segue a disciplina da vista */
                out.inst = i5;
              }
            } catch (eOc) { /* sem filtro: a camada de sempre */ }
            /* NÍVEL DE DETALHE (js/biminstnivel.js): abaixo do Alto o tubo já vem no DESENHO, em linha única na pena e
               cor do sistema, com os símbolos do nível (BIM.vista2d) — o traço grosso e as bolotas de conexão desta
               camada sairiam por cima, em dobro. Ficam os rótulos (DN, i %) e a legenda. No Alto, a camada de sempre. */
            /* 17/10/2026 (pedido do Rogério, "não sei o que são esses pontos"): as BOLINHAS cheias desta camada eram a marca
               de cada conexão deduzida (BimInst.planta, tipo "conexao") e o traço colorido no meio do tubo duplo era o eixo
               desta camada por cima do tubo cortado. Com o nível de detalhe, o desenho da instalação vem do BIM.vista2d em
               TODOS os níveis — aqui ficam só os rótulos (DN, i %), postos sem sobreposição, e a legenda. */
            var nd5 = dados.info && dados.info.nivelInst ? dados.info.nivelInst.usado : null;
            if (out.inst && nd5) {
              var segRot = {};
              (out.inst.linhas || []).forEach(function (l) { if (!l.legenda && l.seg) segRot[Math.round((l.seg[0] + l.seg[2]) * 500) + "|" + Math.round((l.seg[1] + l.seg[3]) * 500)] = { seg: l.seg, id: l.id }; });
              out.inst.linhas = (out.inst.linhas || []).filter(function (l) { return l.legenda || l.ref; });   /* a linha de referência (RP) não é tubo: fica em qualquer nível de detalhe */
              out.inst.simbolos = [];
              try { this._rotulosInst(d, dados, out.inst, segRot, e5.estado.instalacoes.pecas); } catch (eRot) {}
            }
          }
        } catch (eI5) {}
        /* ⚠ PLANTA ELÉTRICA "COMO NO PROJETO" (18/12/2026, pedido do Rogério: a vista "Planta elétrica" só mostrava "C12·a" e "S a"): o desenho da prancha
           elétrica — o arco de cada ligação, os símbolos, as marcas de fiação horizontais, as chamadas, o rótulo do ponto e o bloco do ambiente — vem das MESMAS
           primitivas da prancha (js/eleprancharef.js plantaPrimitivas, por js/elecircuitosui.js primitivasVista, guardadas por estado do modelo). Camadas nas
           Propriedades da vista (Eletrodutos, Fiação, Textos). Com ele ligado, o traço, a caixa e os rótulos ELÉTRICOS da camada de instalação saem: o projeto
           já diz o circuito e o comando, e os dois desenhos juntos se atropelam. Sem projeto gravado (ou fora da vista elétrica), a vista de sempre. */
        try {
          var cfE = this._eleRefCfg(d, folha), UIe = global.EleCircuitosUI;
          if (!folha) { if (cfE) { this._eleSusp = this._eleSusp || {}; this._eleSusp[d.id] = !!cfE.suspenso; } else if (this._eleSusp) delete this._eleSusp[d.id]; }
          if (cfE && cfE.como && UIe && UIe.primitivasVista) {
            /* ⚠ NA TELA, O CÁLCULO SAI DO REDESENHO (18/12/2026, revisão adversarial): a planta do projeto leva segundos e a vista redesenha a cada
               clique de edição — na tela vai o modo assíncrono (o desenho de antes + "Desenhando a planta elétrica…" até a nova ficar pronta, e aí
               esta vista se redesenha sozinha). A FOLHA (PDF/impressão) não pode sair com o desenho velho: calcula na hora, como antes. */
            var selfE = this, idE = d.id;
            /* aoComecar: o aviso pintado antes da fatia pesada; visivel: a vista aberta, mostrando (não escondida), ainda elétrica e com o "como no
               projeto" valendo — sem nenhuma assim, o cálculo fica pendente (2ª revisão, 18/12/2026) */
            var prE = UIe.primitivasVista(d.nivel.y, this.estilo(d.id).escala, folha ? null : { assincrono: true, quem: idE,
              aoPronto: function () { try { selfE.redesenhar(idE, false); } catch (eRp) {} },
              aoComecar: function () { try { selfE._eleDes = selfE._eleDes || {}; selfE._eleDes[idE] = true; selfE._marcaDesenhando(idE); } catch (eAc) {} },
              visivel: function () {
                var cV = selfE._cache && selfE._cache[idE], dV = selfE.def(idE), cfV = dV ? selfE._eleRefCfg(dV) : null;
                if (!cV || !cV.el || !cfV || !cfV.como) return false;
                if (cV.el.isConnected === false) return false;
                return !cV.el.getClientRects || cV.el.getClientRects().length > 0;
              } });
            if (!folha) { this._eleDes = this._eleDes || {}; this._eleDes[idE] = !!(prE && prE.desenhando); }
            /* enquanto a planta do projeto é refeita depois de uma edição (o desenho na tela é o de antes), o traço e a caixa elétricos da camada de
               instalação ficam POR BAIXO, em meio-tom (o `fundo` do js/desenho2d.js svgInst): a peça recém-posta não some até o projeto novo chegar */
            var editandoE = !folha && !!(prE && prE.desenhando);
            if (prE && prE.ok) {
              var camE = { eletrodutos: cfE.eletrodutos, simbolos: true, fiacao: cfE.fiacao, textos: cfE.textos, ambientes: cfE.textos, arquitetura: false };
              out.eleRef = { itens: (prE.itens || []).filter(function (it) { return camE[it.camada] !== false; }), avisos: prE.avisos || [], escala: prE.escala, pav: prE.pav };
              if (out.inst) {
                var ie = {}, ficaE = function (l) { return !l || l.legenda || l.sistema !== "eletrica"; };
                var meioE = function (l) { if (ficaE(l)) return l; var o = {}; Object.keys(l).forEach(function (k) { o[k] = l[k]; }); o.fundo = true; return o; };
                Object.keys(out.inst).forEach(function (k) { ie[k] = out.inst[k]; });
                ie.linhas = editandoE ? (out.inst.linhas || []).filter(function (l) { return ficaE(l) || !l.chamada; }).map(meioE) : (out.inst.linhas || []).filter(ficaE);
                ie.simbolos = editandoE ? (out.inst.simbolos || []).map(meioE) : (out.inst.simbolos || []).filter(ficaE);
                ie.textos = (out.inst.textos || []).filter(ficaE);   /* os rótulos elétricos da instalação nunca: o projeto já escreve os dele */
                out.inst = ie;
              }
            } else if (prE && prE.motivo) out.eleRefMotivo = prE.motivo;
          } else if (!folha && this._eleDes) this._eleDes[d.id] = false;
        } catch (eER) { /* sem a planta do projeto: a vista de sempre */ }
        try { this._eleSimbolos(d, dados, out, folha, out.eleRef ? prE : null); } catch (eES) { /* sem a troca: o desenho de sempre */ }
        /* PLANTA DE COBERTURA (19/11/2026): seta de caimento de cada água + % + tipo de telha, lidos do modelo (BimTelhado.caimentosPlanta). Opção "Mostrar caimento e telha":
           sem escolha da pessoa, liga sozinha nas vistas de cobertura/platibanda/telhado. */
        try {
          var BT7 = global.BimTelhado, bz7 = B(), ez7 = bz7 && bz7.editarEstado ? bz7.editarEstado() : null, est7 = this.estilo(d.id), vp7 = null;
          try { var M7 = this._p6(); vp7 = M7 && M7.estado ? M7.estado().vistas[d.id] : null; } catch (eV7) { vp7 = null; }
          var lig7 = typeof est7.caimentoTelha === "boolean" ? est7.caimentoTelha : (BT7 && BT7.caimentoAuto ? BT7.caimentoAuto(d.nome + " " + (d.nivel && d.nivel.nome), vp7 && vp7.modeloId) : false);
          if (lig7 && BT7 && BT7.caimentosPlanta && ez7 && ez7.estado && ez7.estado.telhados && ez7.estado.telhados.length) {
            var cm7 = BT7.caimentosPlanta(ez7.estado, {});
            if (cm7.length) out.caimentos = cm7;
          }
        } catch (eCm) { /* sem seta: a planta de sempre */ }
        /* MARCA DAS ESQUADRIAS (19/11/2026): P01/J01 + medidas, lidas do modelo (BimConstruirDemolir.marcasPlanta), as mesmas marcas do quadro "Portas e janelas".
           Opção "Mostrar marca de esquadrias": sem escolha, liga nas plantas baixas e desliga nas de cobertura e de forro. */
        try { var mq8 = this.marcasEsquadrias(d); if (mq8.length) { out.esquadrias = mq8; this._aplicarRotulos(d, out); } } catch (eEq) { /* sem marca: a planta de sempre */ }
        /* WOOD FRAME (js/woodframequadro.js): as camadas e os montantes das paredes de quadro de madeira, cortados pelo plano desta planta.
           O desenho escolhe o que mostra pelo nível de detalhe da vista (Alto: camadas + montantes + cota; Médio: só as camadas; Baixo: nada). */
        try {
          var WQ = global.WoodFrameQuadro, ewf = B() && B().editarEstado ? B().editarEstado() : null;
          if (WQ && ewf && ewf.estado && (ewf.estado.caixas || []).some(function (c) { return WQ.ehWf(c); })) {
            var vzW = WQ.vaosDasParedes(ewf.estado, {}), hW = dados.yCorte != null ? dados.yCorte : d.nivel.y + d.altura, lsW = [];
            ewf.estado.caixas.forEach(function (c) { if (!WQ.ehWf(c)) return; var pl = WQ.planta(c, vzW[c.id] ? vzW[c.id].aceitos : [], hW); if (pl) lsW.push(pl); });
            if (lsW.length) out.wf = lsW;
          }
        } catch (eWf) { /* sem quadro: a planta de sempre */ }
        /* PAREDE EM CAMADAS (js/paredecamadas.js, 29/11/2026): as camadas de toda parede de tipo com revestimento (chapisco, emboço, bloco,
           chapa de gesso…), cada uma com a hachura dela, no MESMO formato do quadro do wood frame — o js/desenho2d.js pinta as duas igual e o
           nível de detalhe vale igual (Baixo: só o contorno). As faixas são as do 3D: o canto dobra igual nas duas vistas. */
        try {
          var PCm = global.ParedeCamadas, BA = global.BimArq, epc = B() && B().editarEstado ? B().editarEstado() : null;
          if (PCm && BA && BA.pecasParede && epc && epc.estado && (epc.estado.caixas || []).some(function (c) { return PCm.ehCamadas(c); })) {
            var WQc = global.WoodFrameQuadro, vzC = WQc && WQc.vaosDasParedes ? WQc.vaosDasParedes(epc.estado, {}) : {};
            var hC = dados.yCorte != null ? dados.yCorte : d.nivel.y + d.altura, porIdC = {}, lsC = [];
            epc.estado.caixas.forEach(function (c) { if (c && c.tipo === "parede") porIdC[c.id] = c; });
            var fsC = null; try { var M6c = global.BimModeloVista, v6c = M6c && M6c.ativo && M6c.ativo() ? M6c.estado().vistas[d.id] : null; fsC = v6c ? M6c._faseDe(M6c.efetivo(v6c, M6c.estado())) : null; } catch (eFc) { fsC = null; }
            epc.estado.caixas.forEach(function (c) {
              if (!PCm.ehCamadas(c)) return;
              var ac = vzC[c.id] ? vzC[c.id].aceitos : [], pr = BA.pecasParede(c, ac);
              var pl = pr && pr.pecas ? PCm.planta(c, pr.pecas, hC, porIdC) : null;
              /* PAREDE SECA (js/paredeseca.js): os perfis de aço cortados pelo plano (o "C" do montante, a ombreira) — saem no detalhe Alto */
              if (pl && global.ParedeSeca && ParedeSeca.ehSeca(c)) { var rq = ParedeSeca.paraParede(c, ac); if (rq && rq.ok) pl.itens = pl.itens.concat(ParedeSeca.plantaPerfis(rq, hC)); }
              if (pl && fsC && fsC("edit:" + c.id) && fsC("edit:" + c.id).status === "existente") pl.existente = true;   /* ESTILO DO CADERNO: só a parede existente leva a hachura cinza-clara */
              if (pl) lsC.push(pl);
            });
            if (lsC.length) out.wf = (out.wf || []).concat(lsC);
          }
        } catch (ePc) { /* sem camadas: a planta de sempre */ }
        try { if (this._blocoUlt) delete this._blocoUlt[d.id]; var bl = this._blocosPlanta(d, dados); if (bl) { out.blocos = bl; out.blocosX = this._blocoExtras; } } catch (eBl) { try { console.warn("[blocos na planta]", eBl); } catch (x) {} }
        try { var tl = this._telasPlanta(d, dados, out.blocos); if (tl) out.telas = tl; } catch (eTl) { try { console.warn("[tela de amarração]", eTl); } catch (x) {} }
        out.marcas = this.estado().cortes.map(function (c) {
          var dx = c.bx - c.ax, dz = c.bz - c.az, L = Math.sqrt(dx * dx + dz * dz) || 1, nx = dz / L, nz = -dx / L;
          if (c.inv) { nx = -nx; nz = -nz; }
          return { id: c.id, letra: c.letra, a: [c.ax, c.az], b: [c.bx, c.bz], olhar: [nx, nz] };
        });
        /* B3 (prévia do modelador): as COTAS PERMANENTES do editor entram na planta — o plano (x, z)
           do mundo é o (x, y) do desenho. Só leitura: a cota mora nas ops do editor. */
        try {
          var bz = B(), ez = (global.BimPrevia && global.BimPrevia.modelador() && bz && bz.editarEstado) ? bz.editarEstado() : null;
          out.cotasModelo = ((ez && ez.estado && ez.estado.cotas) || []).map(function (c) { return { id: c.id, a: [c.a.x, c.a.z], b: [c.b.x, c.b.z], off: c.off, valor: c.valor }; });
        } catch (eCz) { out.cotasModelo = []; }
        /* METÁLICA (js/metalcriarui.js): as cotas entre os eixos paralelos da grade (6,00 · 6,00 · total) */
        try { if (global.MetalCriarUI && global.MetalCriarUI.cotasEixosPlanta) out.cotasModelo = out.cotasModelo.concat(global.MetalCriarUI.cotasEixosPlanta()); } catch (eCe) {}
        /* P2-D (js/bimambienteui.js, prévia do modelador): os AMBIENTES do nível —
           identificador (nome; número · área), esquema de cores e legenda */
        try {
          var AU = global.BimAmbienteUI;
          if (AU && AU.anotarPlanta) { var am = AU.anotarPlanta(d, this.estilo(d.id), this.niveis()); if (am) { out.ambientes = am; this._aplicarRotulos(d, out); } }
        } catch (eAm) {}
        /* P5 (js/bimanot.js, prévia do modelador): identificadores (porta P01, parede PA-1…) — texto do registro */
        try {
          var AN5 = global.BimAnot, com5 = {}; (out.esquadrias || []).forEach(function (q) { com5[q.id] = q.marca; });
          if (AN5 && AN5.anotarPlanta) { var an5 = AN5.anotarPlanta(d, this.estilo(d.id), { marcadas: com5 }); if (an5) out.anotacao = an5; }
        } catch (eAn5) {}
        /* P11 (js/bimterrenoui.js): curvas de nível, rótulos, divisa, plataforma e o norte — como vínculo em meio-tom */
        try { if (global.BimTerrenoUI && global.BimTerrenoUI.ativo()) out.cad = (out.cad || []).concat(global.BimTerrenoUI.anotarPlanta(d, this.niveis())); } catch (eT11) {}
      } else {
        out.niveis = this.niveis().map(function (n) { return { nome: n.nome, y: -n.y, cota: n.y }; });
        try { var alvM = this._alvMontagem(d, dados); if (alvM) out.alvMontagem = alvM; } catch (eAm2) { try { console.warn("[alvenaria no corte]", eAm2); } catch (x) {} }
      }
      /* EIXOS da grade (B2, modelador): na planta a linha inteira; no corte, onde
         o eixo cruza a linha do corte vira uma vertical com a bolinha em cima */
      var eixos = [];
      try { var ee = B() && B().editarEstado ? B().editarEstado() : null; eixos = (ee && ee.estado && ee.estado.eixos) || []; } catch (eE) { eixos = []; }
      if (eixos.length) {
        if (d.tipo === "planta") out.eixos = eixos.map(function (x) { return { id: x.id, nome: x.nome, a: [x.x0, x.z0], b: [x.x1, x.z1] }; });
        else {
          var c = d.corte, dx = c.bx - c.ax, dz = c.bz - c.az, L = Math.sqrt(dx * dx + dz * dz) || 1, nx = dz / L, nz = -dx / L;
          if (c.inv) { nx = -nx; nz = -nz; }
          out.eixos = [];
          eixos.forEach(function (x) {
            var ex = x.x1 - x.x0, ez = x.z1 - x.z0, den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) return;
            var r = ((x.x0 - c.ax) * dz - (x.z0 - c.az) * dx) / den; if (r < -1e-6 || r > 1 + 1e-6) return;   /* o eixo não cruza o corte */
            var X = x.x0 + r * ex, Z = x.z0 + r * ez;
            out.eixos.push({ id: x.id, nome: x.nome, x: (X - c.ax) * (-nz) + (Z - c.az) * nx });
          });
        }
      }
      /* P7 (js/bimanot2dui.js, prévia do modelador): a anotação DESTA vista */
      try { var A7 = global.BimAnot2DUI; if (A7 && A7.anotarVista) { var a7 = A7.anotarVista(d); if (a7) out.anotP7 = a7; } } catch (eA7) {}
      /* V/G › Anotação (js/bimmodelovista.js, C3): eixos, cotas, textos, níveis e etiquetas que ESTA vista desligou */
      try { var M6a = global.BimModeloVista; if (M6a && M6a.posAnotacao && M6a.ativo && M6a.ativo()) M6a.posAnotacao(d.id, out); } catch (eAn) {}
      return out;
    },

    /* ------------------------------------------------------------ tela */
    montar: function (tela, id) {
      if (/^d2t-/.test(String(id))) return !!(global.BimTabelaUI && global.BimTabelaUI.montar(tela, id));   /* P5: a TABELA abre numa aba de vista (js/bimtabelaui.js) */
      var d = this.def(id); if (!tela || !d) return false;
      var c = this._cache[id] || (this._cache[id] = {});
      c.tela = tela;
      var v = tela.querySelector(".d2-vista-tela");
      if (!v) { v = document.createElement("div"); v.className = "d2-vista-tela"; tela.appendChild(v); }
      c.el = v;
      this._ligarInteracao(v, id);
      /* FLUIDEZ: a vista que ficou escondida durante uma mudança do modelo (c.sujo) se refaz ao aparecer */
      var sujo = !!c.sujo; c.sujo = false;
      if (sujo && c.dados) { var vbS = c.vb ? clone(c.vb) : null, okS = this._redesenhar(id, true, true); if (okS && vbS) this._aplicarVb(id, vbS); return okS; }
      /* FLUIDEZ (25/10/2026): a vista que nunca abriu e foi DESENHADA DE ANTEMÃO (segundo plano) — o dado só vale com a
         mesma chave (cena, vista, instalações, geração de mudança); senão extrai agora, como sempre */
      if (!c.dados && !sujo) { var pre = this._usarAntes(id); if (pre) { c.dados = pre; c.info = pre.info; } }
      return this._redesenhar(id, !c.dados, true);
    },
    /* FLUIDEZ: a vista está na tela (a aba dela na frente)? */
    visivel: function (id) { var c = this._cache[id]; if (!c || !c.el) return false; try { return c.el.getClientRects().length > 0; } catch (e) { return true; } },
    /* FECHAR O PROJETO (15/11/2026): o `configurar` só esvazia os caches quando a OBRA muda — dois projetos da MESMA
       obra, ou A→B→A, herdavam o desenho, o de antemão e o traço de corte do projeto que saiu. Esvazia sempre (só
       memória: o estado gravado da obra fica, e é relido do disco por quem abrir). */
    descartar: function () {
      this._cache = {}; this._est = null; this._cadMem = {}; this._cadPedido = {}; this._pre = {}; this._pick = null; this._ger++;
      if (this._fila) { try { this._fila.limpar(); } catch (e) {} }
    },
    desmontar: function (id) { if (/^d2t-/.test(String(id)) && global.BimTabelaUI) global.BimTabelaUI.desmontar(id); /* P5 */ delete this._cache[id]; if (this._pick && this._pick.id === id) this._pick = null; },

    /* =================================================================
     * FLUIDEZ (25/10/2026) — A VISTA 2D FEITA ANTES DE SER PEDIDA
     *
     * ⚠ ROTEIRO (tools/medir-fluidez.js): depois de editar no 3D, voltar para a planta levava 0,4–0,8 s — a planta
     * escondida ficava "suja" e era refeita NA HORA do clique; e a 1ª planta do projeto exemplo, 1,1–1,5 s.
     * Agora, com a pessoa PARADA (js/bimfluidez.js Fila: sem mouse/teclado há 1 s e a câmera parada, uma tarefa por vez):
     *  1. a vista aberta e escondida que ficou suja é refeita em segundo plano — quando a pessoa clica, já está pronta.
     *     A camada de seleção/alças (que mede a escala na TELA) é repintada quando a vista aparece (`camadaPend`).
     *  2. a planta de trabalho, o 1º corte e a 1ª elevação que ainda NÃO abriram têm o dado extraído de antemão
     *     (`_pre`). ⚠ O dado só é usado se a CHAVE for a mesma da hora da extração: a assinatura da cena COM a
     *     visibilidade e os materiais (BIM.assinaturaVista), a definição da vista, o "acima do corte", o estado das
     *     vistas da P6 (V/G, faixa), o nível de detalhe das instalações e a GERAÇÃO de mudança (`_ger`, que sobe a cada
     *     "o modelo mudou" — sujar, atualizar, fase). Qualquer diferença = extrai na hora, como antes.
     * O desenho de antemão é CACHE: some quando a obra muda (configurar) e nunca é gravado.
     * ================================================================= */
    _ger: 0,
    _pre: {},
    _fila: null,
    ANTES_MAX: 3,
    /* FLUIDEZ (29/11/2026): a vista ESCONDIDA (refazer / de antemão) só com a pessoa parada — ver Fila.pedir (js/bimfluidez.js). 30/11/2026: 6 s → 20 s.
       Na Casa 487 cada edição deixava DOIS cortes escondidos para refazer (0,16 + 0,39 s) e, na pausa de pensar, o clique seguinte caía no meio deles
       ("está ficando muito pesado"). A vista escondida se refaz ao aparecer (montar), como sempre; o de antemão só na pausa longa */
    QUIETO_FUNDO_MS: 20000,
    /* o modelo mudou (alguém vai refazer as vistas): o desenho de antemão deixa de valer e a fila é chamada */
    mudou: function () { this._ger++; this._agendarFundo(); },
    /* a vista escondida que precisa ser refeita (js/bimambienteui.js, js/bimp10ui.js) */
    sujar: function (id) { var c = this._cache[id]; if (c) c.sujo = true; this.mudou(); },
    _filaObj: function () {
      if (this._fila) return this._fila;
      var BF = global.BimFluidez; if (!BF || !BF.Fila || typeof setTimeout !== "function") return null;
      var self = this, doc = global.document;
      this._fila = new BF.Fila({
        agora: function () { return Date.now(); },
        agendar: function (fn, ms) { return setTimeout(function () { if (typeof global.requestIdleCallback === "function") global.requestIdleCallback(fn, { timeout: 3000 }); else fn(); }, ms); },
        cancelar: function (h) { clearTimeout(h); },
        /* fora da tela do BIM não adianta (e a pessoa está fazendo outra coisa no app); com a câmera do 3D mexendo (giro,
           voo, passeio — também sem mouse) espera ela parar: o desenho no meio do giro é um tranco */
        ocupado: function () {
          try {
            if (doc && doc.body && !doc.body.classList.contains("bim-app")) return true;
            var b = B(); return !!(b && b.cameraParadaMs && b.cameraParadaMs() < 600);
          } catch (e) { return false; }
        },
        log: function (m, e) { try { if (global.console && console.warn) console.warn("[bim2d] " + m, e && e.message ? e.message : e || ""); } catch (x) {} }
      });
      if (doc && doc.addEventListener) {
        var f = this._fila, ent = function () { f.entrada(); };
        ["pointerdown", "pointermove", "wheel", "keydown"].forEach(function (t) { try { doc.addEventListener(t, ent, { capture: true, passive: true }); } catch (e) {} });
      }
      return this._fila;
    },
    /* as vistas que valem ser feitas de antemão: a planta de trabalho (a do comando "Planta baixa" — o 1º nível que não
       é terreno/fundação, a mesma regra do Gestao._d2PlantaPadrao), o 1º corte e a 1ª elevação */
    _idsAntes: function () {
      var ids = [], L = this.niveis(), nv = L.filter(function (n) { return !/terreno|funda|sondag/i.test(n.nome || ""); })[0] || L[0];
      if (nv) ids.push(this.idPlanta(nv.id));
      var cs = this.estado().cortes; if (cs.length) ids.push(this.idCorte(cs[0].id));
      var M6 = this._p6();
      if (M6) { try { var vs = M6.estado().vistas || {}, el = Object.keys(vs).filter(function (k) { return vs[k] && vs[k].tipo === "elevacao"; })[0]; if (el) ids.push(el); } catch (e) {} }
      return ids.slice(0, this.ANTES_MAX);
    },
    /* a chave do desenho de antemão — null = não dá para garantir (não guarda nem usa) */
    _chaveAntes: function (id) {
      var b = B(), d = this.def(id); if (!b || !b.assinaturaVista || !d) return null;
      var sig = null; try { sig = b.assinaturaVista(); } catch (e) { sig = null; } if (!sig) return null;
      var H = global.BimFluidez && global.BimFluidez.Hash ? new global.BimFluidez.Hash() : null; if (!H) return null;
      try {
        var M6 = this._p6(), U = global.BimInstUI;
        H.txt(JSON.stringify(d)).txt(JSON.stringify(this.acimaCfg(id))).txt(this._temConvencao(d) ? "cv" : "").txt(JSON.stringify(this.estado().area || null));
        /* P6: o que a extração lê da vista — a configuração EFETIVA (com o modelo de vista: V/G, faixa, recorte, nível de
           detalhe, estilo visual) e se os estilos RA já carregaram. ⚠ Vista com FILTRO por conjunto depende das seleções
           da obra (BimSet): não é feita de antemão (null). */
        if (M6) {
          var est6 = M6.estado(), vv = est6.vistas[id] || M6.vistaPadrao(/^d2c-/.test(String(id)) ? "corte" : "planta"), ef6 = M6.efetivo(vv, est6);
          if (ef6 && ef6.filtros && Object.keys(ef6.filtros).length) return null;
          H.txt(JSON.stringify(ef6)).txt(JSON.stringify(est6.vistas[id] || null)).num(M6.dados && M6.dados().prontos ? 1 : 0).txt((M6.realceNaTela && M6.realceNaTela(id)) || "");
        } else H.txt("-");
        H.txt(JSON.stringify([U ? U._nivelFeito || "" : "", U && U._previaHidro ? !!U._previaHidro() : null, global.HidSombra ? global.HidSombra.ligada !== false : null, U ? U.modoCor || "" : ""]));
      } catch (e2) { return null; }
      return this._ger + "|" + sig + "|" + H.valor();
    },
    _usarAntes: function (id) {
      var p = this._pre[id]; if (!p) return null;
      delete this._pre[id];
      var k = this._chaveAntes(id);
      return k && k === p.chave ? p.dados : null;
    },
    /* quantas vistas estão prontas de antemão (o vigia e a e2e leem) */
    antesProntas: function () { var self = this; return Object.keys(this._pre).filter(function (k) { return self._pre[k] && self._pre[k].chave === self._chaveAntes(k); }); },
    soltarAntes: function () { this._pre = {}; },
    /* chama a fila: vista suja escondida (prioridade 2) e desenho de antemão (1) */
    _agendarFundo: function () {
      var f = this._filaObj(); if (!f) return;
      var self = this;
      Object.keys(this._cache).forEach(function (k) {
        var c = self._cache[k]; if (!c || !c.sujo || !c.el || !self.ehVista2d(k)) return;
        f.pedir("refazer:" + k, function () { self._refazerFundo(k); }, 2, self.QUIETO_FUNDO_MS);
      });
      /* LISO (29/12/2026): depois de editar, a conta do painel Propriedades (o registro do modelo inteiro) era feita no PRIMEIRO clique, que esperava por ela (~0,5 s na casa de
         exemplo). Sai agora na pausa da pessoa, antes das vistas escondidas; clicou antes disso, é feita no clique, como sempre. */
      if (global.BimPropsUI && global.BimPropsUI.ativo && global.BimPropsUI.ativo()) f.pedir("propriedades", function () { global.BimPropsUI.contextoTela(); }, 3);
      this.agendarAntes();
    },
    agendarAntes: function () {
      var f = this._filaObj(); if (!f) return;
      var self = this;
      this._idsAntes().forEach(function (k) { if (!self._cache[k]) f.pedir("antes:" + k, function () { self._antesFundo(k); }, 1, self.QUIETO_FUNDO_MS); });
    },
    _refazerFundo: function (id) {
      var c = this._cache[id]; if (!c || !c.sujo || !c.el || this.visivel(id)) return false;
      c.sujo = false;
      this._fundo = true;
      /* C3: a vista escondida vai ao Worker com prioridade BAIXA, como o _antesFundo (a da tela passa na frente) */
      var HSf = global.HidSombra; if (HSf) HSf.prioAgora = 0;
      try { this.atualizar(id); } finally { this._fundo = false; if (HSf) HSf.prioAgora = 1; }
      c.camadaPend = true;   /* a seleção e as alças medem a escala na tela: repintam quando a vista aparecer */
      return true;
    },
    _antesFundo: function (id) {
      if (this._cache[id]) return false;   /* abriu enquanto esperava: quem desenha é o montar */
      var d = this.def(id); if (!d) return false;
      var k = this._chaveAntes(id); if (!k) return false;
      if (this._pre[id] && this._pre[id].chave === k) return false;   /* já pronto e valendo */
      var self = this, BMU = global.BimMateriaisUI, r = null;
      /* C3: o desenho de antemão vai ao Worker com prioridade BAIXA (a vista na tela passa na frente) */
      var HSp = global.HidSombra, run = function () { if (HSp) HSp.prioAgora = 0; try { return self._extrairTela(d); } finally { if (HSp) HSp.prioAgora = 1; } };
      r = BMU && BMU.emLote ? BMU.emLote(run) : run();
      if (!r || !r.ok) return false;
      /* a chave de DEPOIS: se a extração mexeu na cena (o nível de detalhe da louça vai ao máximo), vale a de depois */
      var k2 = this._chaveAntes(id); if (!k2) return false;
      this._pre[id] = { chave: k2, dados: r, em: Date.now() };
      var ks = Object.keys(this._pre); if (ks.length > this.ANTES_MAX) { ks.sort(function (a, b) { return self._pre[a].em - self._pre[b].em; }); delete this._pre[ks[0]]; }
      return true;
    },
    /* as camadas por cima do desenho (elástico da ferramenta, seleção e alças, marca de corte) — também depois do
       segundo plano, quando a vista aparece */
    _camadas: function (id) {
      try { if (global.BimPlantaModelar && global.BimPlantaModelar.aposDesenhar) global.BimPlantaModelar.aposDesenhar(id); } catch (ePM) {}   /* PLANTA: o elástico volta por cima do desenho novo */
      try { if (global.BimSelecao && global.BimSelecao.aposDesenhar) global.BimSelecao.aposDesenhar(id); } catch (eSL) {}   /* SELECIONAR: o realce e as alças voltam por cima */
      try { if (global.InfCercaUI && global.InfCercaUI.aposDesenhar) global.InfCercaUI.aposDesenhar(id); } catch (eCe) {}   /* CERCA selecionada: o destaque laranja volta por cima */
      try { if (global.BimMarcaCorte && global.BimMarcaCorte.aposDesenhar) global.BimMarcaCorte.aposDesenhar(id); } catch (eMC) {}   /* MARCA DE CORTE selecionada: as alças voltam (js/bimmarcacorte.js) */
    },

    /* ⚠ C3 (16/11/2026): a extração para a TELA — a planta/corte Alto das instalações (js/biminstsombra.js) vai ao Web
       Worker: a vista aparece já (sem a sombra, ou com a da edição anterior) com o selo "desenhando", e quando o Worker
       termina o HidSombra.aoPronto refaz SÓ as vistas que esperavam. Roteiro do defeito: a 1ª planta de ~1.000 peças
       congelava a página ~39 s. A folha/PDF/DXF chamam o _extrair (síncrono, completo). */
    _extrairTela: function (d) {
      this._ligarSombra();
      this._assinc = true;
      try { return this._extrair(d); } finally { this._assinc = false; }
    },
    /* REVESTIMENTO COM VOLUME (js/bimrevest3d.js): a fila das pedras acabou — refaz só as vistas que saíram com a chapa provisória (a escondida, com a pessoa parada) */
    revestPronto: function () {
      var self = this, escondidas = 0; function falta(d) { return !!(d && d.info && d.info.revestPendente); }
      Object.keys(self._pre).forEach(function (k) { if (falta(self._pre[k].dados)) delete self._pre[k]; });
      Object.keys(self._cache).forEach(function (k) {
        var c = self._cache[k]; if (!c || !c.el || (!falta(c.dados) && !falta(c._pend))) return;
        if (self.visivel && !self.visivel(k)) { c.sujo = true; escondidas++; return; }
        self._fundo = true; try { self.atualizar(k); } catch (e) { /* a vista fechou no meio */ } finally { self._fundo = false; }
      });
      if (escondidas) { try { self._agendarFundo(); } catch (eF) { /* sem fila */ } }
    },
    /* o editor zerou (lixeira, projeto que saiu): a vista na tela volta à folha vazia agora; as escondidas, quando aparecerem */
    esvaziou: function () {
      var self = this;
      this._pre = {};
      clearTimeout(this._esvT);
      this._esvT = setTimeout(function () {
        Object.keys(self._cache).forEach(function (k) {
          var c = self._cache[k]; if (!c || !c.el) return;
          if (self.visivel && !self.visivel(k)) { c.sujo = true; return; }
          try { self.atualizar(k); } catch (e) { /* a vista fechou no meio */ }
        });
      }, 30);
    },
    _desenhandoDe: function (dados) { try { var s = dados && dados.info && dados.info.nivelInst && dados.info.nivelInst.sombra; return !!(s && s.desenhando); } catch (e) { return false; } },
    _ligarSombra: function () {
      var HS = global.HidSombra, self = this; if (!HS || HS._b2Ligado) return;
      HS._b2Ligado = true;
      HS.aoPronto = function () {
        Object.keys(self._pre).forEach(function (k) { if (self._desenhandoDe(self._pre[k].dados)) delete self._pre[k]; });   /* o de antemão incompleto não vale */
        var escondidas = 0;
        Object.keys(self._cache).forEach(function (k) {
          var c = self._cache[k]; if (!c || !c.el) return;
          /* a edição adiada (ver _redesenharCorpo): o desenho novo entra agora, já com a sombra, num redesenho só */
          if (c._pend) { clearTimeout(c._pendT); c.dados = c._pend; c.info = c._pend.info; c._pend = null; }
          if (!self._desenhandoDe(c.dados)) return;
          if (self.visivel && !self.visivel(k)) { c.sujo = true; escondidas++; return; }
          var ap = false; try { ap = self._aplicarSombra(k); } catch (eA) { ap = false; try { if (global.console) console.warn("[bim2d] a sombra pronta não entrou direto; extraindo de novo", eA && eA.message); } catch (x) {} }
          if (ap) return;
          self._fundo = true;   /* não é "o modelo mudou": a mesma vista, agora com a sombra pronta */
          try { self.atualizar(k); } catch (e) {} finally { self._fundo = false; }
        });
        /* ⚠ TROCA DE VISTA (16/11/2026, tools/e2e-bim-troca-vista.js, GPU real, ~1.000 peças Alto): a sombra que chegou com
           a vista ESCONDIDA só a marcava suja — ninguém chamava a fila de segundo plano, e a vista era refeita inteira na
           hora em que aparecia (a 1ª volta planta↔3D: 0,12 s → 1,9 s). Agora a fila a refaz com a pessoa parada
           (_refazerFundo: o mesmo atualizar, a mesma saída); se a pessoa voltar antes, é como era. */
        if (escondidas) { try { self._agendarFundo(); } catch (eF) {} }
      };
    },
    /* ⚠ C3 (16/11/2026): a sombra que o Worker acabou de desenhar entra no desenho JÁ EXTRAÍDO da vista, no lugar das
       arestas provisórias (as da edição anterior), sem extrair a vista inteira de novo (~0,7–1 s na thread da página com
       ~1.450 peças, medido na e2e). As mesmas linhas, na mesma posição, com o mesmo estilo que o js/bim.js daria — e o
       pós-extração da P6 (estilos, recorte) refeito sobre o bruto. Qualquer dúvida (forro espelhado, resultado que não
       está mais guardado, vista mudada) → false, e quem chama extrai de novo como antes. A e2e compara o resultado com o
       da extração síncrona completa (tools/e2e-hid-sombra-worker.js [3]). */
    /* ⚠ TROCA DE VISTA (16/11/2026, tools/e2e-bim-troca-vista.js, ~1.000 peças, GPU real): o pós-extração da P6 aqui
       FORA do lote dos materiais refazia o mapa peça → material a cada pergunta (~0,6 s de classificar/materialDasPecas
       por sombra que chega) e o redesenhar logo depois fazia o mapa de novo. Num lote só: o mesmo mapa, a mesma saída. */
    _aplicarSombra: function (id) {
      var self = this, BMU = global.BimMateriaisUI;
      if (BMU && typeof BMU.emLote === "function") return BMU.emLote(function () { return self._aplicarSombraCorpo(id); });
      return this._aplicarSombraCorpo(id);
    },
    _aplicarSombraCorpo: function (id) {
      var c = this._cache[id], HS = global.HidSombra; if (!c || !c.dados || !HS || !HS.pronto) return false;
      var bruto = c.dados._bruto || c.dados, ni = bruto.info && bruto.info.nivelInst, sb = ni && ni.sombra, pt = sb && sb._patch;
      if (!pt || pt.forro || !bruto.linhas) return false;
      var res = HS.pronto(pt.assin); if (!res) return false;
      var d = this.def(id); if (!d) return false;
      var L = [], LI = [], LU = [];
      res.arestas.forEach(function (ar) {
        var ifc = pt.ifc[ar.id] || "IFCPIPESEGMENT";
        L.push(ar.seg.slice()); LI.push(ifc);
        if (pt.tag) LU.push({ t: ifc, u: "edit:" + ar.id, inst: ar.papel === "louca" ? { k: "p5louca", pena: 1, cor: "#8c8c8c", padrao: "continua" } : (ar.sil ? { k: "p5silhueta", pena: 1, cor: "#1c1c1c", padrao: "continua" } : { k: "p5aresta", pena: 1, cor: "#1c1c1c", padrao: "continua" }) });
      });
      /* ⚠ sem splice.apply: com ~195 mil arestas o apply estoura o limite de argumentos (a sombra não entrava e a vista
         ficava "desenhando" para sempre — e2e 16/11/2026) */
      var troca = function (v, novo) { return v.slice(0, pt.ini).concat(novo, v.slice(pt.ini + pt.n)); };
      bruto.linhas = troca(bruto.linhas, L);
      if (bruto.linhasIfc) bruto.linhasIfc = troca(bruto.linhasIfc, LI);
      if (pt.tag && bruto.linhasUd) bruto.linhasUd = troca(bruto.linhasUd, LU);
      var ims = res.imagens.map(function (im) { var hr = im.href || im._href || (im._href = HS.pngDe(im)); return { x: im.x, y: im.y, w: im.w, h: im.h, ang: im.ang, href: hr, u: "edit:" + im.id, papel: im.papel }; }).filter(function (im) { return !!im.href; });
      bruto.instImagens = ims.length ? ims : undefined;
      ni.imagens = ims; sb.desenhando = false; sb._patch = null; sb.imagens = ims.length; sb.arestas = res.arestas.length; ni.linhas = (ni.linhas || 0) - pt.n + L.length;
      var M = this._p6(), dados = bruto;
      if (c.dados._bruto && M) { try { dados = M.posExtracao(d.id, bruto, d.p6 === "chamada" ? d.ret : null); } catch (eP) { return false; } }
      else if (M && c.dados === bruto) { try { dados = M.posExtracao(d.id, bruto, d.p6 === "chamada" ? d.ret : null); } catch (eP2) { return false; } }
      c.dados = dados; c.info = dados.info;
      var vb = c.vb ? clone(c.vb) : null;
      this.redesenhar(id, false);
      if (vb) this._aplicarVb(id, vb);
      return true;
    },
    _marcaDesenhando: function (id) {
      var c = this._cache[id], doc = global.document; if (!c || !c.el || !doc) return;
      var sel = c.el.querySelector(".d2-desenhando"), inst = this._desenhandoDe(c.dados), ele = !!(this._eleDes && this._eleDes[id]);   /* ele: a planta do projeto elétrico sendo refeita (_anotar) */
      if (!inst && !ele) { if (sel) sel.parentNode.removeChild(sel); return; }
      if (!sel) { sel = doc.createElement("div"); sel.className = "d2-desenhando"; sel.setAttribute("role", "status"); c.el.appendChild(sel); }
      sel.setAttribute("data-d2-desenhando", inst ? "inst" : "ele");
      sel.textContent = inst ? "Desenhando as instalações…" : "Desenhando a planta elétrica…";
      sel.title = "A planta das instalações está sendo desenhada em segundo plano: a tela continua livre e o desenho aparece aqui quando ficar pronto.";
    },
    /* refaz o SVG (e, com `recalcular`, extrai de novo do modelo) */
    redesenhar: function (id, recalcular) { return this._redesenhar(id, recalcular, false); },
    /* interno = o montar (a vista abrindo ou voltando à grade): não é "o modelo mudou" */
    _redesenhar: function (id, recalcular, interno) {
      /* FLUIDEZ: pedir para extrair de novo de fora = o modelo pode ter mudado → o desenho de antemão não vale mais */
      if (recalcular && !interno && !this._fundo) this._ger++;
      /* FLUIDEZ: o desenho inteiro num lote dos materiais (o mapa peça → material uma vez só) */
      var self = this, BMU = global.BimMateriaisUI;
      if (BMU && typeof BMU.emLote === "function") return BMU.emLote(function () { return self._redesenharCorpo(id, recalcular); });
      return this._redesenharCorpo(id, recalcular);
    },
    _redesenharCorpo: function (id, recalcular) {
      var d = this.def(id), c = this._cache[id]; if (!d || !c || !c.el) return false;
      /* C3: só o SVG (seleção, estilo) com uma edição esperando a sombra: o desenho completo vem logo, não refaz duas vezes */
      if (!recalcular && c._pend) return true;
      c.camadaPend = false;
      if (recalcular || !c.dados) {
        var r = this._extrairTela(d);
        /* A4 (rodada 3 do Hidro): o desenho da TELA extraído com o Isolar/meio-tom/Revelar ligado leva a marca — a folha nunca o reaproveita (js/bimfolhaui.js desenho) */
        if (r && r.ok) { try { var M6x = this._p6 ? this._p6() : null; r._temp = !!(M6x && M6x.temporarioAtivo && M6x.temporarioAtivo()); } catch (eTm) { r._temp = false; } }
        if (!r || !r.ok) { c.el.innerHTML = '<div class="d2-vazio">' + ((r && r.erro) || "Não consegui gerar o desenho.") + "</div>"; c.dados = null; c._pend = null; return false; }
        /* ⚠ C3 (16/11/2026) UM REDESENHO POR EDIÇÃO: a vista já tem desenho completo e a nova só espera a sombra do Worker
           (na edição ~0,7 s): a tela fica com o desenho de antes e o novo entra UMA vez quando a sombra chegar (aoPronto).
           Medido na e2e: eram três redesenhos completos por edição (seleção, selo, sombra), ~1,5–2 s cada. Se o Worker
           passar de ADIAR_MS, o desenho sai com o selo, como na 1ª planta. */
        if (c.dados && !this._desenhandoDe(c.dados) && this._desenhandoDe(r) && r.info.nivelInst.sombra.provisoria) {   /* só na EDIÇÃO (a 1ª planta sai já, com o selo — e2e 16/11: adiada, ela esperava 6 s sem selo) */
          var self = this; clearTimeout(c._pendT); c._pend = r;
          c._pendT = setTimeout(function () { if (c._pend !== r) return; c._pend = null; c.dados = r; c.info = r.info; self.redesenhar(id, false); }, this.ADIAR_MS || 6000);
          return true;
        }
        c._pend = null; clearTimeout(c._pendT);
        c.dados = r; c.info = r.info;
      }
      var ex = { titulo: d.nome }, M6 = this._p6(); if (M6) M6.extraSvg(id, c.dados, ex);   /* P6: estilos de objeto RA */
      /* CORES POR CATEGORIA (js/bimcorescatui.js): só a TELA recebe as cópias pintadas — c.dados (que a folha e o DXF também leem) fica intacto */
      var dadosTela = c.dados;
      try { if (global.BimCoresCatUI) dadosTela = global.BimCoresCatUI.aplicar2D(id, c.dados, ex) || c.dados; } catch (eCC) { dadosTela = c.dados; }
      /* VISTA DE CÁLCULO (js/hidvistacalcui.js): verde passa, amarelo no limite, vermelho não passa; também só na TELA, por cima das cores por categoria */
      try { if (global.HidVistaCalcUI && global.HidVistaCalcUI.ligada) dadosTela = global.HidVistaCalcUI.aplicar2D(id, dadosTela, ex) || dadosTela; } catch (eVC) { /* sem a pintura, o desenho sai normal */ }
      var res = D2().svg(this._anotar(d, dadosTela), this.estilo(id), ex);
      var vbAnt = c.vb;
      c.el.innerHTML = res.svg;
      c.svg = c.el.querySelector("svg");
      c.vbTotal = res.vb;
      if (M6 && M6.instLeve && M6.instLeve(id)) c.el.setAttribute("data-d2-leve", "1"); else c.el.removeAttribute("data-d2-leve");   /* PADRÃO GRÁFICO: a instalação de fundo (js/bimgrafico.js) */
      /* FLUIDEZ (29/11/2026): o número deste desenho — as anotações (js/bimanot2dui.js aposRebuild) não refazem a vista que já foi
         desenhada DEPOIS da edição (o desenho já levou as cotas do estado novo; eram ~0,27 s a mais por Delete na Casa 487) */
      c.svgN = (this._nSvg = (this._nSvg || 0) + 1);
      if (global.BimVisual) {   /* MODELO DE VISTA PRONTO: o papel do modelo vai até a borda da tela, e a foto pintada entra depois das linhas */
        var pV = c.svg && c.svg.getAttribute && c.svg.getAttribute("data-d2-visual") ? c.svg.style.getPropertyValue("--d2-papel") : ""; if (c.el && c.el.style) c.el.style.background = pV || "";
        try { this._fundoTela(id); } catch (eFt) { try { console.warn("[modelo de vista]", eFt); } catch (x) {} }
      }
      if (c._ocultosJa || c._fixosJa) this._aplicarOcultos(c);
      if (vbAnt && !recalcular) this._aplicarVb(id, vbAnt); else this._aplicarVb(id, res.vb);
      if (this._pick && this._pick.id === id) c.el.setAttribute("data-d2-pick", "1");
      this._marcaDesenhando(id);
      this._alvBotao(id);
      this._camadas(id);
      if (global.DetalheIsoUI && global.DetalheIsoUI.camada) { try { global.DetalheIsoUI.camada(id); } catch (eDi) {} }   /* alças e cursor do isométrico voltam depois do redesenho */
      /* MAPA DE FUNDO (js/infmapaplantaui.js): o SVG foi refeito por innerHTML, a foto georreferenciada é reinserida embaixo de tudo */
      if (global.InfMapaPlantaUI) { try { global.InfMapaPlantaUI.aplicar(id); } catch (eMp) {} }
      return true;
    },
    _aplicarVb: function (id, vb) {
      var c = this._cache[id]; if (!c || !c.svg) return;
      c.vb = { x: vb.x, y: vb.y, w: vb.w, h: vb.h };
      c._vbStr = vb.x + " " + vb.y + " " + vb.w + " " + vb.h;   /* o que escalaTela confere contra o atributo do SVG */
      c.svg.setAttribute("viewBox", c._vbStr);
      this._penasZoom(id);
      if (global.InfMapaPlantaUI) { try { global.InfMapaPlantaUI.agendar(id); } catch (eMp) {} }   /* a nitidez da foto segue o zoom */
    },
    /* PENAS NO ZOOM (js/bimpenaszoom.js): a espessura da linha, a hachura e os textos seguem o zoom como a pena de papel
       (só estilo — nenhuma geometria refeita). Um quadro de animação por vista: a roda do mouse não refaz nada a cada passo. */
    _penasZoom: function (id) {
      var c = this._cache[id], PZ = global.BimPenasZoom; if (!c || !c.svg || !PZ || c._pzAg) return;
      /* vista escondida (outra aba na frente): o getScreenCTM devolve 1 px/m e as penas apagariam textos e hachuras, que ficavam
         apagados ao voltar para a aba. Quem refaz é o ResizeObserver, quando a vista reaparece. */
      if (c._sz && !(c._sz.w > 0 && c._sz.h > 0)) return;
      var self = this, f = global.requestAnimationFrame || function (fn) { return global.setTimeout(fn, 16); };
      c._pzAg = true;
      f(function () {
        c._pzAg = false;
        try { var e = self.estilo ? self.estilo(id) : null; if (c.svg) PZ.aplicar(c.svg, { escala: e && e.escala, escalaTela: self.escalaTela(id), modelo: !!(e && e.visual) }); } catch (ePZ) {}
      });
    },
    /* ESCALA DA TELA SEM LAYOUT FORÇADO (RODADA 11, 19/12/2026): px de tela por unidade do desenho (metro) = o `getScreenCTM().a` do SVG da vista.
       O zoom só troca o viewBox (_aplicarVb) e o SVG ocupa 100% da vista com preserveAspectRatio padrão (xMidYMid meet): a escala é
       min(largura/vb.w, altura/vb.h) — conta de dois números, sem tocar o layout. A LARGURA e a ALTURA vêm do ResizeObserver da vista
       (c._sz, ligado em _ligarInteracao), nunca de clientWidth/getBoundingClientRect (que forçam layout).
       ⚠ O que a conta não sabe (transform CSS num ancestral, SVG que não ocupa a vista toda) é absorvido por um fator de CALIBRAÇÃO k =
       getScreenCTM().a / conta, tirado UMA vez por tamanho (e por SVG: o redesenho troca o elemento). Depois disso, zoom e arrasto não
       tocam o layout. Sem tamanho ainda (o ResizeObserver não respondeu), sem viewBox, ou com o atributo do SVG diferente do c.vb
       (alguém mexeu por fora): cai no getScreenCTM, o comportamento de antes. Devolve 0 se nem isso der (vista escondida).
       Prova: tools/e2e-bim-velocidade-r11.js (= getScreenCTM().a com erro < 1e-6, em várias escalas, depois de redimensionar, planta e corte). */
    escalaTela: function (id) {
      var c = this._cache[id]; if (!c || !c.svg || !c.svg.getScreenCTM) return 0;
      var sz = c._sz, vb = c.vb;
      if (sz && sz.w > 0 && sz.h > 0 && vb && vb.w > 0 && vb.h > 0 && c.svg.getAttribute("viewBox") === c._vbStr) {
        var conta = Math.min(sz.w / vb.w, sz.h / vb.h), k = c._k;
        if (k && k.svg === c.svg && k.sz === sz) return conta * k.v;
        /* ⚠ SVG TROCADO, MESMO TAMANHO E MESMO viewBox (19/12/2026, noite da velocidade): o redesenho (innerHTML) gera um <svg> novo do mesmo
           tamanho e a calibração k era refeita com getScreenCTM — layout forçado (~35 ms) logo depois de mexer no DOM. O k é do ENCAIXE do svg
           na vista (transform CSS do ancestral, margem), que o redesenho não muda: reaproveita o k do svg anterior SE o tamanho (o MESMO objeto
           c._sz, só o ResizeObserver o troca) e o preserveAspectRatio forem os mesmos (o viewBox muda com o zoom e o k não depende dele). Qualquer outra coisa recalibra, como antes. */
        if (k && k.sz === sz && k.id === (c.svg.getAttribute("preserveAspectRatio") || "")) { c._k = { svg: c.svg, sz: sz, v: k.v, id: k.id }; return conta * k.v; }
        var m0 = c.svg.getScreenCTM();
        if (m0 && m0.a > 0) { c._k = { svg: c.svg, sz: sz, v: m0.a / conta, id: c.svg.getAttribute("preserveAspectRatio") || "" }; return m0.a; }
        return 0;
      }
      var m = c.svg.getScreenCTM(); return m && m.a > 0 ? m.a : 0;
    },
    ajustar: function (id) { var c = this._cache[id]; if (c && c.vbTotal) this._aplicarVb(id, c.vbTotal); },
    /* P2-D: o modelo mudou — refaz o desenho do modelo SEM perder o zoom (o
       "Atualizar desenho" volta ao enquadramento; este não) */
    atualizar: function (id) {
      var c = this._cache[id]; if (!c || !c.el) return false;
      var vb = c.vb ? clone(c.vb) : null, ok = this.redesenhar(id, true);
      if (ok && vb) this._aplicarVb(id, vb);
      return ok;
    },
    /* APAGAR JÁ (29/11/2026, pedido do Rogério: "clicar para deletar, já deletar"): no Delete, a imagem da peça (planta Alto das
       instalações, data-d2-inst-img) some da vista NA HORA — o desenho novo (~1 s na Casa 487: refazer as instalações + extrair a
       planta) entra depois e substitui tudo. Enquanto a vista seguir com o desenho de ANTES (c.dados o mesmo: a sombra do Worker
       ainda vindo), todo redesenho dela continua escondendo. Devolve a função que desfaz (o editor recusou o apagar). */
    ocultarJa: function (uids) {
      var self = this, lista = (uids || []).map(String).filter(function (u) { return /^edit:/.test(u); });
      if (!lista.length) return function () {};
      var feitos = [];
      Object.keys(this._cache).forEach(function (k) {
        var c = self._cache[k]; if (!c || !c.el || !c.dados) return;
        if (c._ocultosDe !== c.dados) { c._ocultosJa = {}; c._ocultosDe = c.dados; }
        lista.forEach(function (u) { c._ocultosJa[u] = 1; });
        self._aplicarOcultos(c); feitos.push(k);
      });
      return function () {
        feitos.forEach(function (k) { var c = self._cache[k]; if (!c) return; c._ocultosJa = null; c._ocultosDe = null; try { self.redesenhar(k, false); } catch (e) {} });
      };
    },
    /* TUBO JÁ (29/11/2026, mesmo pedido: "puxar o tubo, ele já apareceu de uma vez"): o trecho recém-criado fica na vista como a
       prévia (`no` = cópia do g da prévia do js/bimplantamodelar.js) até o desenho novo chegar — as mesmas regras do ocultarJa */
    fixarJa: function (id, no) {
      var c = this._cache[id]; if (!c || !c.svg || !c.dados || !no) return false;
      if (c._fixosDe !== c.dados) { c._fixosJa = []; c._fixosDe = c.dados; }
      no.setAttribute("data-d2-provisorio", "1"); no.setAttribute("pointer-events", "none");
      c._fixosJa.push(no); c.svg.appendChild(no); this._fixosN = (this._fixosN || 0) + 1;   /* gancho de teste: quantos provisórios já entraram */
      /* rede de segurança: o provisório nunca fica mais que 10 s (o desenho novo chega bem antes) */
      var self = this; clearTimeout(c._fixosT); c._fixosT = setTimeout(function () { if (!c._fixosJa) return; c._fixosJa.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); }); c._fixosJa = null; c._fixosDe = null; }, 10000);
      return true;
    },
    _aplicarOcultos: function (c) {
      if (!c || !c.el) return;
      if (c._fixosJa) {
        if (c._fixosDe !== c.dados) { c._fixosJa = null; c._fixosDe = null; }
        else if (c.svg) c._fixosJa.forEach(function (no) { if (no.parentNode !== c.svg) c.svg.appendChild(no); });
      }
      if (!c._ocultosJa) return;
      if (c._ocultosDe !== c.dados) { c._ocultosJa = null; c._ocultosDe = null; return; }   /* desenho novo: ele já sabe o que existe */
      var ims = c.el.querySelectorAll ? c.el.querySelectorAll("image[data-d2-inst-img]") : [];
      for (var i = 0; i < ims.length; i++) if (c._ocultosJa[ims[i].getAttribute("data-d2-inst-img")]) ims[i].setAttribute("visibility", "hidden");
    },
    plantasAbertas: function () { var self = this; return Object.keys(this._cache).filter(function (k) { return self.ehPlanta(k); }); },
    _ptSvg: function (id, ev) {
      var c = this._cache[id]; if (!c || !c.svg || !c.svg.getScreenCTM) return null;
      /* ⚠ LISO (29/12/2026): getScreenCTM obriga o navegador a refazer estilo e posição NA HORA. O mesmo movimento do mouse perguntava aqui 5 ou 6 vezes, logo depois de o
         realce mexer no desenho: 4,5 ms por movimento só nisto. A matriz é a mesma enquanto a vista não mexe (mesmo desenho, mesmo viewBox, mesmo tamanho), e no passeio
         do mouse vale por 200 ms: um painel que empurre a vista sem mudar o tamanho é visto no movimento seguinte. O CLIQUE sempre pergunta de novo. */
      var g = c._ptM, passeio = ev && ev.type === "pointermove" && !ev.buttons, ag = passeio ? Date.now() : 0;
      if (!(g && g.svg === c.svg && g.vb === c._vbStr && g.sz === c._sz && (g.ev === ev || (passeio && ag - g.t < 200 && ag >= g.t)))) {
        var m = c.svg.getScreenCTM(); if (!m) return null;
        m = m.inverse(); g = c._ptM = { svg: c.svg, vb: c._vbStr, sz: c._sz, t: ag, a: m.a, b: m.b, c: m.c, d: m.d, e: m.e, f: m.f };
      }
      g.ev = ev;
      return [g.a * ev.clientX + g.c * ev.clientY + g.e, g.b * ev.clientX + g.d * ev.clientY + g.f];
    },
    _ligarInteracao: function (v, id) {
      if (v._d2Ligado) return; v._d2Ligado = true;
      var self = this, arr = null, rot = null, celPend = null;
      v.addEventListener("pointerup", function (ev) {
        var p0 = celPend; celPend = null;
        if (!p0 || Math.abs(ev.clientX - p0.x) > 4 || Math.abs(ev.clientY - p0.y) > 4) return;
        var pt = self._ptSvg(id, ev); if (pt) self.alternarGraute(id, pt);
      });
      /* FLUIDEZ (17/10/2026): a vista marcada "suja" enquanto escondida (js/bimambienteui.js) se refaz quando aparece */
      /* FLUIDEZ (25/10/2026): refeita em segundo plano (escondida) → ao aparecer, só a camada de seleção/alças (camadaPend) */
      try { if (global.ResizeObserver) new global.ResizeObserver(function (ents) { var c0 = self._cache[id]; if (!c0) return; if (ents && ents.length) { var cr = ents[ents.length - 1].contentRect, nova = !(c0._sz && c0._sz.w > 0) && cr.width > 0; c0._sz = { w: cr.width, h: cr.height };
        /* ⚠ 27/12/2026: vista desenhada antes de aparecer dá escala 1 px/m, e a alça da peça selecionada saía cem vezes maior: uma faixa azul no pé da elevação */
        if (nova && self.visivel(id)) try { if (global.BimSelecao) global.BimSelecao.desenhar(id); } catch (eAl) {} }   /* RODADA 11: o tamanho da vista, para escalaTela (sem layout forçado) */
        if (!self.visivel(id)) return; if (c0.sujo) { c0.sujo = false; self._fundo = true; try { self.atualizar(id); } finally { self._fundo = false; } } else if (c0.camadaPend) { c0.camadaPend = false; self._camadas(id); } self._penasZoom(id); }).observe(v); } catch (eRO) {}
      v.addEventListener("wheel", function (ev) {
        var c = self._cache[id]; if (!c || !c.vb) return;
        ev.preventDefault();
        var p = self._ptSvg(id, ev); if (!p) return;
        /* ZOOM SUAVE (29/11/2026, js/bimzoomsuave.js): o passo segue o tamanho do giro e entra aos poucos nos quadros seguintes —
           antes era ×1,18 de uma vez por evento ("vai pum, pum, pum"). Um dente comum (100 px) dá o mesmo ×1,18 de antes. */
        var ZSv = global.BimZoomSuave;
        if (!ZSv) { var f = ev.deltaY > 0 ? 1.18 : 1 / 1.18, vb = c.vb; self._aplicarVb(id, { x: p[0] - (p[0] - vb.x) * f, y: p[1] - (p[1] - vb.y) * f, w: vb.w * f, h: vb.h * f }); return; }
        if (!c._zs) c._zs = ZSv.animador({
          agora: function () { return global.performance && performance.now ? performance.now() : Date.now(); },
          quadro: function (fn) { return (global.requestAnimationFrame || function (g) { return setTimeout(g, 16); })(fn); },
          aplicar: function (parte, m) {
            var c2 = self._cache[id]; if (!c2 || !c2.vb) { m.resto = 0; return; }
            var g = Math.exp(parte), v = c2.vb, q = m.p;
            self._aplicarVb(id, { x: q[0] - (q[0] - v.x) * g, y: q[1] - (q[1] - v.y) * g, w: v.w * g, h: v.h * g });
          }
        });
        c._zs.somar({ resto: ZSv.logFator(ev, 1.18, v.clientHeight), p: p });
      }, { passive: false });
      /* NativBIM ACERVO (E1, 04/12/2026, js/acervoui.js): o cartão arrastado do Acervo cai NA PLANTA também — o BIM abre na planta
         baixa e é nela que a maioria modela. Arma a família do cartão e entrega o ponto solto ao mesmo clique da planta
         (BimPlantaModelar.clique2d: snaps, nível da planta, hospedagem em parede). O stopPropagation impede o drop do 3D
         (js/bim.js onDrop, que fica no host por baixo) de colocar a peça de novo pela câmera escondida. */
      var TIPO_ACV = "text/x-nativbim-acervo";
      var ehAcervo = function (ev) { var ts = ev.dataTransfer && ev.dataTransfer.types; return !!ts && [].indexOf.call(ts, TIPO_ACV) >= 0; };
      v.addEventListener("dragover", function (ev) { if (ehAcervo(ev) && self.ehPlanta(id)) { ev.preventDefault(); ev.dataTransfer.dropEffect = "copy"; } });
      v.addEventListener("drop", function (ev) {
        if (!ehAcervo(ev)) return;
        ev.preventDefault(); ev.stopPropagation();
        var stt = function (t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (eS) {} };
        if (!self.ehPlanta(id)) { stt("Solte a peça do Acervo na planta baixa ou no 3D."); return; }
        var AC = global.AcervoUI, d = AC && AC.pecaDoArrasto ? AC.pecaDoArrasto(ev.dataTransfer.getData(TIPO_ACV)) : null, Bb = global.BIM;
        if (!d) { stt("Não reconheci a peça arrastada do Acervo."); return; }
        if (!Bb || !Bb.editarArmarFamilia || !Bb.editarArmarFamilia(d.famId, d.tipoId)) { stt("Esta peça do Acervo não está na biblioteca deste BIM."); return; }
        var PMa = global.BimPlantaModelar, pt = self._ptSvg(id, ev), n0 = Bb.editarOps ? Bb.editarOps().length : 0;
        var foi = !!(PMa && PMa.clique2d && pt && PMa.clique2d(id, { button: 0, clientX: ev.clientX, clientY: ev.clientY, target: ev.target, shiftKey: false, ctrlKey: false, metaKey: false }, pt));
        var pos = Bb.editarOps ? Bb.editarOps().length > n0 : foi;
        /* o arrasto coloca UMA peça (como no 3D, js/bim.js S._acervoSoltar): desarma, senão o próximo clique na planta punha outra */
        try { Bb.editarArmar(null); } catch (eD) {}
        stt(pos ? "Peça do Acervo colocada. Arraste outra, ou use “Colocar no modelo” na ficha para pôr várias." : "Não consegui colocar a peça neste ponto da planta.");
      });
      v.addEventListener("pointerdown", function (ev) {
        try { self._eleConfereModelar(id); } catch (eCm) {}   /* a vista elétrica: ferramenta armada/desarmada desde o último desenho */
        var c = self._cache[id]; if (!c || !c.vb) return;
        if (c._zs) c._zs.concluir();   /* ZOOM SUAVE: o botão apertado assenta o zoom (o ponto do clique é o que a pessoa vê) */
        if (self._pick && self._pick.id === id && ev.button === 0) { self._clicarPick(id, ev); return; }
        /* ISOMÉTRICO PARAMÉTRICO (js/detalheisoui.js): girar arrastando, alças do corte e clique na parede */
        var DIu = global.DetalheIsoUI;
        if (DIu && DIu.down && ev.button === 0 && DIu.down(id, ev, self._ptSvg(id, ev))) { ev.preventDefault(); try { v.setPointerCapture(ev.pointerId); } catch (eDi) {} return; }
        /* CONTA-GOTAS (js/bimcontagotas.js): Alt+clique capta o tipo da peça e arma a ferramenta dela; Ctrl+Alt+clique aplica.
           ANTES de qualquer ferramenta: com a Parede armada, o Alt+clique numa porta tem de captar a porta, não começar parede.
           (Com um traço em andamento o Alt é do traço — o próprio conta-gotas recusa.) */
        var CGd = global.BimContaGotas;
        if (CGd && CGd.down2d && ev.altKey && ev.button === 0 && CGd.down2d(id, ev, self._ptSvg(id, ev))) { ev.preventDefault(); ev.stopPropagation(); return; }
        /* RECORTE DA VISTA (js/bimrecortearr.js): sem ferramenta armada, pegar a borda da região arrasta o recorte */
        var RAr = global.BimRecorteArr;
        if (RAr && RAr.down(id, ev, self._ptSvg(id, ev))) { ev.preventDefault(); ev.stopPropagation(); try { v.setPointerCapture(ev.pointerId); } catch (eRa) {} return; }
        /* P7 (js/bimanot2dui.js): ferramenta de anotação armada, ou clique numa anotação (seleciona) */
        var A7 = global.BimAnot2DUI;
        if (A7 && A7.clique2d && ev.button === 0 && A7.clique2d(id, ev, self._ptSvg(id, ev))) return;
        /* PLANTA (js/bimplantamodelar.js): ferramenta de modelar armada (parede, porta, laje, pilar…) —
           o clique na planta é o ponto dela, com snaps e ortogonal; o botão do meio continua arrastando */
        var PMd = global.BimPlantaModelar;
        if (PMd && PMd.clique2d && ev.button === 0 && PMd.clique2d(id, ev, self._ptSvg(id, ev))) return;
        /* GRAUTE NA MÃO: com "Graute e ferragem" ligado, um clique (sem arrastar) no alvéolo põe ou tira o ponto */
        celPend = null;
        if (ev.button === 0 && !ev.ctrlKey && !ev.shiftKey && !ev.altKey && self.estilo(id).blocosGraute && self._blocoUlt && self._blocoUlt[id] && global.AlvPlanta) {
          var pG = self._ptSvg(id, ev);
          /* em cima do alvéolo o clique é do graute: não seleciona nem arrasta a parede */
          if (pG && global.AlvPlanta.celulaDe(self._blocoUlt[id].ls, pG[0], pG[1], 0)) { celPend = { x: ev.clientX, y: ev.clientY }; ev.preventDefault(); return; }
        }
        var M6 = self._p6();   /* P6: ferramentas (recorte, chamada, linha, elevação interior) e as marcas das vistas novas */
        if (M6 && ev.button === 0) {
          if (M6.clique2d(id, ev, self._ptSvg(id, ev))) return;
          var mv = ev.target && ev.target.closest ? ev.target.closest("[data-d2-vista]") : null;
          if (mv) { self.abrir(mv.getAttribute("data-d2-vista")); return; }
        }
        /* P2-D (js/bimambienteui.js): com Ambiente/Separador armado o clique na planta é o
           ponto; sem ferramenta, o clique no identificador seleciona o ambiente */
        /* ARRASTAR RÓTULO (19/11/2026): botão esquerdo na marca de esquadria ou no identificador de ambiente e arrastar; sem mover, o clique segue como sempre (seleciona o ambiente) */
        var rEl = ev.button === 0 && ev.target && ev.target.closest ? ev.target.closest("[data-d2-rotulo]") : null;
        /* 01/12/2026: a etiqueta da porta desenhada POR CIMA do nome do ambiente ("80×210" sobre "CLOSET") escondia o rótulo do clique */
        if (!rEl && ev.button === 0 && typeof document !== "undefined" && document.elementsFromPoint) {
          try { var pilhaR = document.elementsFromPoint(ev.clientX, ev.clientY) || []; for (var ir = 0; ir < pilhaR.length && ir < 12 && !rEl; ir++) { var er = pilhaR[ir]; if (er && er.closest && /d2-amb-(tx|alvo)/.test(er.getAttribute && er.getAttribute("class") || "")) rEl = er.closest(".d2-amb-tag[data-d2-rotulo]"); } } catch (eR) {}
        }
        var AUr = global.BimAmbienteUI;
        /* 30/11/2026: com a ferramenta Ambiente armada o nome também se arrasta ("cliquei no nome, quero puxar para um lado"); o clique SEM arrastar segue para a ferramenta */
        if (rEl && !(global.BimPlantaModelar && global.BimPlantaModelar.ocupado && global.BimPlantaModelar.ocupado()) && !(AUr && AUr.ferramenta && AUr.ferramenta() === "separador")) {
          var ch = rEl.getAttribute("data-d2-rotulo"), p0 = self._ptSvg(id, ev), o0 = self.rotuloOff(id, ch);
          if (!o0) { var au0 = String(rEl.getAttribute("data-d2-auto") || "").split(" ").map(Number); if (au0.length === 2 && isFinite(au0[0]) && isFinite(au0[1])) o0 = { dx: au0[0], dz: au0[1] }; }   /* parte de onde o nome ESTÁ na tela (o lugar automático), não do centro do cômodo */
          if (p0) {
            rot = { chave: ch, el: rEl, p0: p0, x: ev.clientX, y: ev.clientY, o0: o0 || { dx: 0, dz: 0 }, moveu: false, dx: 0, dz: 0 };
            try { v.setPointerCapture(ev.pointerId); } catch (eRc) {}
            return;
          }
        }
        /* CERCA (js/infcercaui.js, 06/12/2026): o clique na linha de uma cerca a seleciona (abre a janela Cercas, destaca; Delete apaga) — ANTES do clique de ambiente/anotação e do SELECIONAR do BIM (a cerca é fina: o ambiente que a contém não pode engoli-la; fora dela o clique limpa a seleção da cerca e segue), a 7 px de tolerância */
        try { var CEu = global.InfCercaUI; if (CEu && CEu.down2d && ev.button === 0 && ev.pointerType !== "touch" && !(global.BimSelecao && global.BimSelecao.mao && global.BimSelecao.mao()) && CEu.down2d(id, ev, self._ptSvg(id, ev), global.BimSelecao && global.BimSelecao._escala ? 7 / global.BimSelecao._escala(id) : 0.35)) return; } catch (eCe) {}
        var AU = global.BimAmbienteUI;
        if (AU && AU.clique2d && ev.button === 0 && AU.clique2d(id, ev, self._ptSvg(id, ev))) return;
        var AN5 = global.BimAnot;   /* P5: Identificar por categoria (clique na peça) e clique na etiqueta seleciona */
        if (AN5 && AN5.clique2d && ev.button === 0 && AN5.clique2d(id, ev, self._ptSvg(id, ev))) return;
        var nvEl = ev.target && ev.target.closest ? ev.target.closest("[data-d2-nivel]") : null;
        if (nvEl && ev.button === 0) { self._menuNivel(id, nvEl.getAttribute("data-d2-nivel"), ev); return; }
        var marca = ev.target && ev.target.closest ? ev.target.closest("[data-d2-corte]") : null;
        if (marca && ev.button === 0) { self.abrir(self.idCorte(marca.getAttribute("data-d2-corte"))); return; }
        /* SELECIONAR (js/bimselecao.js, 09/10/2026): sem ferramenta, o botão ESQUERDO seleciona (clique),
           faz a janela (arrastar no vazio), move a peça e estica pela alça. Mover a vista é o botão do
           MEIO — o esquerdo só move a vista com a Mão ligada ou com o dedo (o toque fica como era). */
        var SL = global.BimSelecao;
        if (SL && SL.down2d && SL.down2d(id, ev, self._ptSvg(id, ev))) return;
        if (SL ? !SL.panPlanta(ev) : (ev.button !== 0 && ev.button !== 1)) return;
        var m = c.svg.getScreenCTM(); if (!m) return;
        arr = { x: ev.clientX, y: ev.clientY, vb: clone(c.vb), s: 1 / m.a, toque: ev.pointerType === "touch" };
        try { v.setPointerCapture(ev.pointerId); } catch (e) {}
        v.setAttribute("data-d2-arrasta", "1");
      });
      /* o botão do meio não liga a rolagem automática do navegador (ele é o "mover a vista") */
      v.addEventListener("mousedown", function (ev) { if (ev.button === 1) ev.preventDefault(); });
      v.addEventListener("auxclick", function (ev) { if (ev.button === 1) ev.preventDefault(); });
      v.addEventListener("pointermove", function (ev) {
        try { self._eleConfereModelar(id); } catch (eCm2) {}
        if (global.DetalheIsoUI && global.DetalheIsoUI.move && global.DetalheIsoUI._arr && global.DetalheIsoUI.move(id, ev, self._ptSvg(id, ev))) return;
        if (!arr && !rot && global.BimRecorteArr && global.BimRecorteArr.move(id, ev, self._ptSvg(id, ev), v)) return;
        if (rot) {   /* arrastando um rótulo: o grupo acompanha o mouse; o desenho refeito vem ao soltar */
          if (!rot.moveu && Math.abs(ev.clientX - rot.x) + Math.abs(ev.clientY - rot.y) < 4) return;
          var pm = self._ptSvg(id, ev); if (!pm) return;
          rot.moveu = true; rot.dx = pm[0] - rot.p0[0]; rot.dz = pm[1] - rot.p0[1];
          try { rot.el.setAttribute("transform", "translate(" + rot.dx + " " + rot.dz + ")"); } catch (eT) {}
          return;
        }
        var SLm = global.BimSelecao;   /* SELECIONAR: a janela, o arrasto da peça/alça e o realce sob o cursor */
        if (!arr && SLm && SLm.move2d && SLm.move2d(id, ev, self._ptSvg(id, ev))) return;
        if (self._pick && self._pick.id === id && self._pick.pts.length === 1) self._mostrarPick(id, ev);
        var M6m = self._p6(); if (!arr && M6m && M6m.mover2d) M6m.mover2d(id, ev, self._ptSvg(id, ev));   /* DETALHE: o retângulo ao vivo */
        var AU = global.BimAmbienteUI;   /* P2-D: o realce da região antes do clique */
        if (!arr && AU && AU.mover2d) AU.mover2d(id, ev, self._ptSvg(id, ev));
        if (!arr && global.BimAnot2DUI && global.BimAnot2DUI._f) global.BimAnot2DUI.mover2d(id, ev, self._ptSvg(id, ev));   /* P7: o elástico da anotação */
        else if (!arr && global.BimAnot2DUI && global.BimAnot2DUI.realce2d) global.BimAnot2DUI.realce2d(id, ev);   /* sem ferramenta: a cota perto do cursor acende (o clique vai pegar) */
        if (!arr && global.BimPlantaModelar && global.BimPlantaModelar.mover2d) global.BimPlantaModelar.mover2d(id, ev, self._ptSvg(id, ev));   /* PLANTA: snap, elástico e a forma */
        if (!arr) return;
        var dx = (ev.clientX - arr.x) * arr.s, dy = (ev.clientY - arr.y) * arr.s;
        self._aplicarVb(id, { x: arr.vb.x - dx, y: arr.vb.y - dy, w: arr.vb.w, h: arr.vb.h });
      });
      function solta(ev) {
        if (ev && global.BimRecorteArr && global.BimRecorteArr.up(id, ev, ev.type === "pointercancel")) return;
        if (ev && global.DetalheIsoUI && global.DetalheIsoUI.up && global.DetalheIsoUI.up(id, ev, self._ptSvg(id, ev), ev.type === "pointercancel")) return;
        var M6s = self._p6(); if (M6s && M6s.solta2d && ev && ev.type === "pointerup" && M6s.solta2d(id, ev, self._ptSvg(id, ev))) return;   /* DETALHE: arrastar e soltar */
        if (rot) {
          var r0 = rot; rot = null;
          if (r0.moveu && ev && ev.type === "pointerup") { self.rotuloMover(id, r0.chave, r0.o0.dx + r0.dx, r0.o0.dz + r0.dz); self.redesenhar(id, false); }
          else if (r0.moveu) { try { r0.el.removeAttribute("transform"); } catch (eR) {} }
          else if (ev && ev.type === "pointerup" && global.BimAmbienteUI && global.BimAmbienteUI.ferramenta && global.BimAmbienteUI.ferramenta() && global.BimAmbienteUI.clique2d) global.BimAmbienteUI.clique2d(id, ev, self._ptSvg(id, ev));   /* ferramenta armada: o clique é dela */
          else if (ev && ev.type === "pointerup" && /^amb:/.test(r0.chave) && global.BimAmbienteUI && global.BimAmbienteUI.selecionar) global.BimAmbienteUI.selecionar(r0.chave.slice(4));   /* sem arrastar: o clique de sempre (seleciona o ambiente) */
          return;
        }
        var SLu = global.BimSelecao;
        /* SELECIONAR: o toque simples (o dedo não andou) seleciona; o arrasto do esquerdo termina aqui */
        if (arr && arr.toque && ev && ev.type === "pointerup" && SLu && SLu.clique2d && Math.abs(ev.clientX - arr.x) + Math.abs(ev.clientY - arr.y) < 8) SLu.clique2d(id, ev, self._ptSvg(id, ev));
        else if (!arr && SLu && SLu.up2d && ev) SLu.up2d(id, ev, self._ptSvg(id, ev), ev.type === "pointercancel");
        arr = null; v.removeAttribute("data-d2-arrasta");
      }
      v.addEventListener("pointerup", solta); v.addEventListener("pointercancel", solta);
      v.addEventListener("dblclick", function (ev) {
        /* DUPLO CLIQUE no rótulo arrastado: volta à posição automática */
        var rD = ev.target && ev.target.closest ? ev.target.closest("[data-d2-rotulo]") : null;
        if (rD && self.rotuloRedefinir(id, rD.getAttribute("data-d2-rotulo"))) { self.redesenhar(id, false); status("Rótulo na posição automática."); return; }
        /* PLANTA: com a ferramenta de modelar armada o duplo clique é ponto, não "enquadrar" */
        if (global.BimPlantaModelar && global.BimPlantaModelar.ocupado && global.BimPlantaModelar.ocupado()) return;
        /* PAGINAÇÃO desenhada na planta (piso/revestimento): duplo clique abre o modal para alterar */
        try { var BPUd = global.BimPaginacaoUI, cd = self._cache[id]; if (BPUd && BPUd.duploDoDesenho && cd && cd.svg && BPUd.duploDoDesenho(cd.svg, ev, self._ptSvg(id, ev))) { ev.preventDefault(); return; } } catch (ePg) {}
        /* M5 (14/10/2026): duplo clique numa peça de PEÇA PRONTA abre o diálogo dela (js/metalcomponenteui.js) */
        try { var SLd = global.BimSelecao, Cd = global.MetalComponenteUI, ud = SLd && SLd.pecaEm && ev ? SLd.pecaEm(id, self._ptSvg(id, ev)) : null; if (ud && global.HidPerfilUI && global.HidPerfilUI.duplo(ud)) { ev.preventDefault(); return; } /* a linha do perfil longitudinal: abre a vista dele */ if (ud && Cd && Cd.duplo && Cd.duplo(ud)) return; if (ud && global.MetalElementoUI && global.MetalElementoUI.duplo(ud)) return; } catch (eD) {}
        self.ajustar(id);
      });
    },

    /* --------------------------------------------- traçar corte na planta */
    tracarCorte: function (idPlanta) {
      var c = this._cache[idPlanta]; if (!c || !c.el) return false;
      this._pick = { id: idPlanta, pts: [] };
      c.el.setAttribute("data-d2-pick", "1");
      var letra = D2().proximaLetra(this.estado().cortes.map(function (x) { return x.letra; }));
      status("Corte " + letra + ": clique o 1º ponto na planta (Esc cancela; Shift solta o ângulo).");
      var self = this;
      if (!this._escPick) {
        this._escPick = function (ev) { if (ev.key === "Escape" && self._pick) { self.cancelarTraco(); ev.stopPropagation(); } };
        document.addEventListener("keydown", this._escPick, true);
      }
      return true;
    },
    cancelarTraco: function (calado) {
      if (!this._pick) return;
      var c = this._cache[this._pick.id]; if (c && c.el) { c.el.removeAttribute("data-d2-pick"); var g = c.el.querySelector(".d2-pick"); if (g) g.parentNode.removeChild(g); }
      var eraCad = this._pick.modo === "cad", eraLinhas = this._pick.modo === "linhas";
      this._pick = null; if (!calado) status(eraLinhas ? "Escolha de linhas do desenho cancelada." : (eraCad ? "Alinhamento cancelado." : "Corte cancelado."));
    },
    _travar: function (a, p, livre) {
      if (livre) return p;
      var dx = p[0] - a[0], dy = p[1] - a[1];
      return Math.abs(dx) >= Math.abs(dy) ? [p[0], a[1]] : [a[0], p[1]];   /* ortogonal, como a maioria dos cortes */
    },
    _mostrarPick: function (id, ev) {
      var c = this._cache[id], p = this._ptSvg(id, ev); if (!c || !p || !c.svg) return;
      var a = this._pick.pts[0], q = this._pick.modo === "cad" ? p : this._travar(a, p, ev.shiftKey);   /* alinhar desenho: o destino é livre */
      var g = c.svg.querySelector(".d2-pick");
      if (!g) { g = document.createElementNS("http://www.w3.org/2000/svg", "line"); g.setAttribute("class", "d2-pick"); g.setAttribute("vector-effect", "non-scaling-stroke"); c.svg.appendChild(g); }
      g.setAttribute("x1", a[0]); g.setAttribute("y1", a[1]); g.setAttribute("x2", q[0]); g.setAttribute("y2", q[1]);
    },
    _clicarPick: function (id, ev) {
      if (this._pick.modo === "linhas") { var pL = this._ptSvg(id, ev); if (pL && typeof this._pick.cb === "function") this._pick.cb({ x: pL[0], y: pL[1] }, ev); return; }   /* F6 (js/hidcadtuboui.js): o clique numa linha do desenho CAD escolhe a polilinha */
      if (this._pick.modo === "cad") { this._clicarPickCad(id, ev); return; }
      var p = this._ptSvg(id, ev); if (!p) return;
      var pk = this._pick;
      if (!pk.pts.length) { pk.pts.push(p); status("Agora o 2º ponto (Shift solta o ângulo)."); return; }
      var a = pk.pts[0], b = this._travar(a, p, ev.shiftKey);
      this.cancelarTraco(true);
      if (Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])) < 0.3) { toast("Corte curto demais: clique dois pontos mais afastados.", "aviso"); return; }
      this.criarCorte(a[0], a[1], b[0], b[1]);
    },
    /* cria o corte (pontos em X/Z do mundo) e abre a vista dele */
    criarCorte: function (ax, az, bx, bz, opts) {
      var e = this.estado();
      var letra = D2().proximaLetra(e.cortes.map(function (x) { return x.letra; }));
      var c = { id: "c" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), letra: letra, ax: ax, az: az, bx: bx, bz: bz, inv: !!(opts && opts.inv), prof: 0 };
      if (opts && opts.letra && e.cortes.every(function (x) { return x.letra !== opts.letra; })) c.letra = letra = String(opts.letra);
      if (opts && opts.pvAuto) c.pvAuto = true;   /* posto pelo gerador de pranchas: ele o reposiciona se a caixa da edificação mudar */
      e.cortes.push(c); this._gravar();
      /* as plantas abertas ganham a marca do corte novo */
      var self = this; Object.keys(this._cache).forEach(function (k) { if (self.ehPlanta(k)) self.redesenhar(k, false); });
      this._avisarMudou();
      if (opts && opts.silencioso) return c;   /* o template de início cria os cortes A e B sem abrir aba nem avisar */
      this.abrir(this.idCorte(c.id));
      toast("Corte " + letra + " criado. Ele está em Navegador de projeto › Cortes.", "ok");
      status("Corte " + letra + " criado e aberto. A marca dele está na planta; os parâmetros, em Propriedades.");
      return c;
    },
    /* muda a linha de um corte já criado (o gerador de pranchas põe o corte antigo, feito sobre o terreno, no meio da casa) */
    moverCorte: function (cid, ax, az, bx, bz, marcarAuto) {
      var c = null; this.estado().cortes.forEach(function (x) { if (x.id === cid) c = x; });
      if (!c || ![ax, az, bx, bz].every(function (v) { return isFinite(v); })) return false;
      c.ax = ax; c.az = az; c.bx = bx; c.bz = bz; if (marcarAuto) c.pvAuto = true;
      this._gravar();
      var self = this, idc = this.idCorte(cid);
      Object.keys(this._cache).forEach(function (k) { if (k === idc || self.ehPlanta(k)) self.redesenhar(k, false); });
      this._avisarMudou();
      return true;
    },
    /* corte pelo meio do modelo: 'longitudinal' (ao longo do lado maior) ou 'transversal' */
    corteRapido: function (modo) {
      var p = B() && B().pavimentos2d ? B().pavimentos2d() : null;
      if (!p || !p.caixa) { toast("Abra um modelo primeiro.", "aviso"); return null; }
      var cxE = p.caixaEdif || p.caixa;   /* EDIFICAÇÃO: o meio da casa, não o do terreno */
      var mn = cxE.min, mx = cxE.max, lx = mx[0] - mn[0], lz = mx[2] - mn[2], cx = (mn[0] + mx[0]) / 2, cz = (mn[2] + mx[2]) / 2, m = 1;
      var aoLongoX = (modo === "longitudinal") === (lx >= lz);
      return aoLongoX ? this.criarCorte(mn[0] - m, cz, mx[0] + m, cz) : this.criarCorte(cx, mx[2] + m, cx, mn[2] - m);
    },
    excluirCorte: function (cid) {
      var e = this.estado(), n0 = e.cortes.length, self = this;
      e.cortes = e.cortes.filter(function (x) { return x.id !== cid; });
      if (e.cortes.length === n0) return false;
      delete e.estilos[this.idCorte(cid)];
      try { if (global.BimCoresCatUI) global.BimCoresCatUI.vistaSaiu(this.idCorte(cid)); } catch (eCC) {}   /* CORES POR CATEGORIA: o corte apagado não deixa estado guardado */
      this._gravar();
      Object.keys(this._cache).forEach(function (k) { if (self.ehPlanta(k)) self.redesenhar(k, false); });
      this._avisarMudou();
      return true;
    },
    abrir: function (id) { if (this._cfg.abrir) this._cfg.abrir(id, (this.def(id) || {}).nome || id); },

    /* ------------------------------------------ vínculo CAD (DWG/DXF) na planta
     * Vincular CAD: o desenho fica por baixo da planta, em
     * cinza, com deslocamento e rotação próprios. O que fica gravado:
     *   estado.cad[nivelId] = [{ id, nome, w, h, dx, dy, rot, vis, n, nt, cortado }]
     *   e as LINHAS numa chave separada (orcapro:bim:cad:<obra>:<id>) — um DWG
     *   de prefeitura tem dezenas de milhares de linhas, e misturar com o estado
     *   das vistas faria o estado inteiro falhar ao gravar.
     * ⚠ AS LINHAS MORAM NO INDEXEDDB (js/idb.js), NÃO NO localStorage (17/12/2026).
     *   O vigia de saúde mediu o localStorage do Rogério em 100 % (5,24 M de
     *   caracteres) por semanas: 4,4 M eram 10 vínculos CAD de UMA obra. Com ele
     *   cheio, toda entidade fora do banco (preferências, equipe, log) recusava
     *   gravar com "Armazenamento CHEIO". A chave é a mesma; o Store.pronto move
     *   as antigas do localStorage para o banco na abertura do app. Ler é
     *   assíncrono: a planta desenha sem o CAD e se redesenha quando ele chega.
     * Coordenadas: o DXF chega em METROS (js/dxf.js), com Y para cima; a linha
     * vai guardada relativa ao canto do desenho. Na tela (planta: X = x, Y = z):
     *   X = dx + (u·cos − v·sen) · Y = dy − (u·sen + v·cos)  */
    MAX_CAD_SEG: 20000,
    _cadMem: {},
    _cadChave: function (lid) { return "orcapro:bim:cad:" + this._cfg.obraKey + ":" + lid; },
    cadLista: function (nivelId) { var c = this.estado().cad || {}; return (c[nivelId] || []).slice(); },
    _cadDados: function (lid) {
      if (this._cadMem[lid]) return this._cadMem[lid];
      var k = this._cadChave(lid), x = null;
      /* legado: ainda no localStorage (o Store.pronto não terminou de mover) — usa e manda para o banco */
      try { x = JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { x = null; }
      if (x && Array.isArray(x.s)) { this._cadMem[lid] = x; this._cadNoBanco(k, x, true)["catch"](function () {}); return x; }   /* sem banco: fica no localStorage, como antes */
      this._cadBuscar(lid);
      return null;
    },
    /* ⚠ ANTES DE MONTAR O .opbim (revisão 17/12/2026): a leitura do banco é assíncrona, e quem trabalhava só no 3D salvava o
       projeto sem nunca ter pedido as linhas — o arquivo saía SEM o DWG. Esta promessa traz todos os vínculos da obra para a
       memória; nunca rejeita (banco que não abre = nada guardado nele, o localStorage já foi lido). */
    cadCarregar: function () {
      var self = this, I = global.Idb, c = {}, falta = [];
      try { c = this.estado().cad || {}; } catch (e) { c = {}; }
      Object.keys(c).forEach(function (nv) { (c[nv] || []).forEach(function (v) {
        if (!v || !v.id || self._cadMem[v.id]) return;
        var x = null; try { x = JSON.parse(localStorage.getItem(self._cadChave(v.id)) || "null"); } catch (e2) { x = null; }
        if (x && Array.isArray(x.s)) self._cadMem[v.id] = x; else falta.push(v.id);
      }); });
      if (!falta.length || !I || !I.disponivel || !I.disponivel()) return Promise.resolve(0);
      return Promise.all(falta.map(function (lid) {
        var k = self._cadChave(lid);
        return I.get(k).then(function (v) { if (v && Array.isArray(v.s) && self._cadChave(lid) === k) self._cadMem[lid] = v; }, function () {});
      })).then(function () { return falta.length; });
    },
    /* busca no banco e redesenha as plantas quando chega; uma busca por chave, e a que voltou vazia não se repete */
    _cadBuscar: function (lid) {
      var I = global.Idb, self = this, k = this._cadChave(lid);
      if (!I || !I.disponivel || !I.disponivel()) return;
      if (!this._cadPedido) this._cadPedido = {};
      if (this._cadPedido[k]) return;
      this._cadPedido[k] = 1;
      I.get(k).then(function (v) {
        if (!v || !Array.isArray(v.s)) { self._cadPedido[k] = 2; return; }      /* 2 = não existe: não pergunta de novo */
        delete self._cadPedido[k];
        if (self._cadChave(lid) !== k) return;                                  /* trocou de obra no meio */
        self._cadMem[lid] = v;
        Object.keys(self._cache).forEach(function (kv) { var dk = self.def(kv); if (dk && dk.tipo === "planta") self.redesenhar(kv, false); });
      }, function () { self._cadPedido[k] = 2; });   /* banco que existe e não abre (aba anônima): não abre de novo a cada redesenho */
    },
    /* grava no banco; tirarDoLs: apaga a cópia do localStorage SÓ depois de ler de volta do banco o mesmo conteúdo */
    _cadNoBanco: function (k, dados, tirarDoLs) {
      var I = global.Idb; if (!I || !I.disponivel || !I.disponivel()) return Promise.reject(new Error("sem banco"));
      var txt = JSON.stringify(dados);
      return I.set(k, dados).then(function () { return I.get(k); }).then(function (v) {
        if (!v || JSON.stringify(v) !== txt) throw new Error("o banco devolveu outro conteúdo");
        if (tirarDoLs) { try { localStorage.removeItem(k); } catch (e) {} }
        return true;
      });
    },
    /* guarda as linhas de um vínculo (vincular ou abrir projeto). → true se dá para tentar; aoFalhar() quando nem o banco nem o localStorage aceitaram */
    _cadGuardar: function (lid, dados, aoFalhar, aoGravar) {
      var k = this._cadChave(lid);
      this._cadMem[lid] = dados;
      if (this._cadPedido) delete this._cadPedido[k];
      function noLs() { try { localStorage.setItem(k, JSON.stringify(dados)); return true; } catch (e) { return false; } }
      var I = global.Idb; if (!I || !I.disponivel || !I.disponivel()) return noLs();   /* sem banco (Node, navegador sem IndexedDB): na hora, como antes */
      var p = null; try { p = this._cadNoBanco(k, dados, true); } catch (e) { p = null; }
      if (!p) return noLs();
      p.then(function () { if (aoGravar) aoGravar(); }, function () { if (!noLs()) { if (aoFalhar) aoFalhar(); } else if (aoGravar) aoGravar(); });
      this._cadPendente = true;
      return true;
    },
    /* opts (SEPARAR POR PAVIMENTO, js/cadsepara.js): { pos:{dx,dy} — onde o canto do recorte cai na planta (sem ele: centro do
       modelo, como sempre) · grupo — a marca dos recortes do MESMO arquivo, que andam juntos ao alinhar } */
    vincularCad: function (id, nome, dxf, opts) {
      opts = opts || {};
      var d = this.def(id); if (!d || d.tipo !== "planta") return { ok: false, erro: "O vínculo CAD vai numa planta baixa: abra uma planta primeiro." };
      var segs = (dxf && dxf.segmentos) || [], ex = dxf && dxf.extents;
      if (!segs.length || !ex) return { ok: false, erro: "O desenho não tem linhas." };
      var cortado = segs.length > this.MAX_CAD_SEG; if (cortado) segs = segs.slice(0, this.MAX_CAD_SEG);
      function r3(v) { return Math.round(v * 1000) / 1000; }
      var s = []; segs.forEach(function (g) { s.push(r3(g.x1 - ex.x0), r3(g.y1 - ex.y0), r3(g.x2 - ex.x0), r3(g.y2 - ex.y0)); });
      var t = (dxf.textos || []).slice(0, 3000).filter(function (x) { return isFinite(x.x) && isFinite(x.y) && x.txt; })
        .map(function (x) { return [r3(x.x - ex.x0), r3(x.y - ex.y0), String(x.txt).slice(0, 120)]; });
      var w = ex.x1 - ex.x0, h = ex.y1 - ex.y0, dx = 0, dy = h;
      /* começa com o centro do desenho no centro do modelo: depois ajusta em Propriedades */
      var p = B() && B().pavimentos2d ? B().pavimentos2d() : null;
      if (p && p.caixa) { dx = (p.caixa.min[0] + p.caixa.max[0]) / 2 - w / 2; dy = (p.caixa.min[2] + p.caixa.max[2]) / 2 + h / 2; }
      if (opts.pos && isFinite(+opts.pos.dx) && isFinite(+opts.pos.dy)) { dx = +opts.pos.dx; dy = +opts.pos.dy; }
      /* ⚠ o contador: vários recortes do mesmo arquivo são gravados no mesmo milissegundo — só Date+sorteio já repetiu id em teste */
      this._cadSeq = (this._cadSeq || 0) + 1;
      var lid = "cad" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36) + this._cadSeq.toString(36);
      /* CAMADA, BLOCO E ARCO de cada linha + os blocos (26/11/2026, js/cadambientes.js): as paredes de referência saem das
         camadas de parede, a porta fecha o cômodo pelo arco, e a louça vem do bloco. Vínculo antigo (sem isso) ainda abre:
         a tela avisa que precisa vincular de novo para ler camadas e blocos. */
      var ly = [], Lmap = {}, Lnom = [], fl = [];
      segs.forEach(function (g) { var nm = String(g.layer == null ? "0" : g.layer); if (Lmap[nm] == null) { Lmap[nm] = Lnom.length; Lnom.push(nm); } ly.push(Lmap[nm]); fl.push((g.bloco ? 1 : 0) + (g.curva ? 2 : 0)); });
      var bk = ((dxf && dxf.inserts) || []).slice(0, 2000).filter(function (b) { return b && !b.nivel && isFinite(b.cx != null ? b.cx : b.x); }).map(function (b) {
        return [r3((b.cx != null ? b.cx : b.x) - ex.x0), r3((b.cy != null ? b.cy : b.y) - ex.y0), String(b.nome || "").slice(0, 60), String(b.layer || "").slice(0, 40), r3(+b.w || 0), r3(+b.h || 0), r3(+b.rot || 0), b.espelhado ? 1 : 0];
      });
      var dados = { s: s, t: t, ly: ly, L: Lnom, fl: fl, b: bk };
      var reg = null, self = this;
      /* ⚠ "não gravado" até o banco CONFIRMAR (revisão 17/12/2026): fechar o app antes do fim da transação deixava um vínculo marcado como guardado e sem linhas */
      this._cadPendente = false;
      var gravou = this._cadGuardar(lid, dados, function () {
        if (reg) { reg.temp = true; self._gravar(); }
        if (!opts.calado) toast("O desenho é grande para guardar neste aparelho: ele fica só até fechar o OrçaPRO.", "aviso");
      }, function () { if (reg && reg.temp) { reg.temp = false; self._gravar(); } });
      var pendente = this._cadPendente;
      var e = this.estado(); if (!e.cad || typeof e.cad !== "object") e.cad = {};
      var L = e.cad[d.nivel.id] || (e.cad[d.nivel.id] = []);
      reg = { id: lid, nome: String(nome || "Desenho CAD").slice(0, 80), w: r3(w), h: r3(h), dx: r3(dx), dy: r3(dy), rot: 0, vis: true, n: s.length / 4, nt: t.length, cortado: cortado, temp: !gravou || pendente };
      if (opts.grupo) reg.grupo = String(opts.grupo).slice(0, 40);
      L.push(reg);
      this._gravar(); this._avisarMudou();
      if (!gravou && !opts.calado) toast("O desenho é grande para guardar neste aparelho: ele fica só até fechar o OrçaPRO.", "aviso");
      return { ok: true, id: lid, segmentos: s.length / 4, textos: t.length, cortado: cortado, gravou: gravou, dx: reg.dx, dy: reg.dy };
    },
    /* os vínculos que andam com este: ele e, se "mover junto" estiver ligado, os outros recortes do mesmo arquivo (um por pavimento).
       Roteiro: as plantas separadas saem EMPILHADAS; mover só a do térreo para casar com o modelo desempilharia as outras. */
    _cadDoGrupo: function (v) {
      if (!v.grupo || v.junto === false) return [v];
      var c = this.estado().cad || {}, out = [];
      Object.keys(c).forEach(function (k) { (c[k] || []).forEach(function (x) { if (x.grupo === v.grupo) out.push(x); }); });
      return out.length ? out : [v];
    },
    /* desloca o vínculo (e o grupo dele) em metros da planta; redesenha as plantas abertas */
    moverCad: function (lid, ddx, ddy) {
      var v = this._cadAchar(lid); if (!v || !isFinite(ddx) || !isFinite(ddy)) return 0;
      var G = this._cadDoGrupo(v), self = this;
      G.forEach(function (x) { x.dx = Math.round(((+x.dx || 0) + ddx) * 1000) / 1000; x.dy = Math.round(((+x.dy || 0) + ddy) * 1000) / 1000; });
      this._gravar();
      Object.keys(this._cache).forEach(function (k) { var dk = self.def(k); if (dk && dk.tipo === "planta") self.redesenhar(k, false); });
      return G.length;
    },
    /* ALINHAR POR PONTO: clique um ponto do desenho CAD (encaixa na ponta de linha mais próxima) e depois onde ele deve ficar */
    alinharCad: function (idPlanta, lid) {
      var c = this._cache[idPlanta], v = this._cadAchar(lid); if (!c || !c.el || !v) return false;
      if (this._pick) this.cancelarTraco(true);
      this._pick = { id: idPlanta, pts: [], modo: "cad", lid: lid };
      c.el.setAttribute("data-d2-pick", "1");
      status("Alinhar desenho: clique um ponto do desenho CAD (um canto de parede). Esc cancela.");
      var self = this;
      if (!this._escPick) {
        this._escPick = function (ev) { if (ev.key === "Escape" && self._pick) { self.cancelarTraco(); ev.stopPropagation(); } };
        document.addEventListener("keydown", this._escPick, true);
      }
      return true;
    },
    /* ESCOLHER LINHAS DO DESENHO CAD (F6, js/hidcadtuboui.js — tubos pelas linhas do DWG): cada clique na planta chama cb({ x, y }, ev) com o ponto em
       coordenadas da planta; Esc cancela. Quem chama decide o que o clique escolhe e quando termina (cancelarTraco). */
    escolherLinhasCad: function (idPlanta, cb) {
      var c = this._cache[idPlanta]; if (!c || !c.el) return false;
      if (this._pick) this.cancelarTraco(true);
      this._pick = { id: idPlanta, pts: [], modo: "linhas", cb: cb };
      c.el.setAttribute("data-d2-pick", "1");
      var self = this;
      if (!this._escPick) {
        this._escPick = function (ev) { if (ev.key === "Escape" && self._pick) { self.cancelarTraco(); ev.stopPropagation(); } };
        document.addEventListener("keydown", this._escPick, true);
      }
      return true;
    },
    /* a ponta de linha do vínculo mais próxima de p (planta), até `raio` m; senão o próprio p */
    _cadPonta: function (nivelId, lid, p, raio) {
      var melhor = null, dm = raio * raio;
      this._cadDesenho(nivelId).forEach(function (g) {
        if (g.id !== lid) return;
        for (var i = 0; i + 1 < g.seg.length; i += 2) { var dx = g.seg[i] - p[0], dy = g.seg[i + 1] - p[1], q = dx * dx + dy * dy; if (q < dm) { dm = q; melhor = [g.seg[i], g.seg[i + 1]]; } }
      });
      return melhor || p;
    },
    _clicarPickCad: function (id, ev) {
      var p = this._ptSvg(id, ev), pk = this._pick, d = this.def(id); if (!p || !d) return;
      if (!pk.pts.length) {
        /* o encaixe acompanha o zoom: ~12 px de tela em metros da planta */
        var c = this._cache[id], raio = 0.3;
        try { var m = c.svg.getScreenCTM(); if (m && m.a) raio = Math.max(0.02, 12 / Math.abs(m.a)); } catch (e) {}
        pk.pts.push(this._cadPonta(d.nivel.id, pk.lid, p, raio));
        status("Agora clique ONDE esse ponto deve ficar (no modelo ou na planta). Esc cancela.");
        return;
      }
      var a = pk.pts[0], lid = pk.lid;
      this.cancelarTraco(true);
      var n = this.moverCad(lid, p[0] - a[0], p[1] - a[1]);
      status("Desenho alinhado" + (n > 1 ? ": os " + n + " pavimentos do mesmo arquivo andaram juntos." : "."));
    },
    _cadAchar: function (lid) {
      var c = this.estado().cad || {}, r = null;
      Object.keys(c).forEach(function (k) { (c[k] || []).forEach(function (x) { if (x.id === lid) r = x; }); });
      return r;
    },
    excluirCad: function (lid) {
      var c = this.estado().cad || {}, achou = false;
      Object.keys(c).forEach(function (k) { var n0 = (c[k] || []).length; c[k] = (c[k] || []).filter(function (x) { return x.id !== lid; }); if (c[k].length !== n0) achou = true; });
      if (!achou) return false;
      delete this._cadMem[lid];
      var kx = this._cadChave(lid);
      try { localStorage.removeItem(kx); } catch (e) {}
      try { if (global.Idb && global.Idb.disponivel()) global.Idb.del(kx)["catch"](function () {}); } catch (e2) {}
      this._gravar(); this._avisarMudou();
      return true;
    },
    /* vínculos visíveis do nível → [{ seg:[x1,y1,x2,y2,…], tx:[[X,Y,txt]] }] em coordenadas da planta */
    _cadDesenho: function (nivelId) {
      var self = this, out = [];
      this.cadLista(nivelId).forEach(function (v) {
        if (!v.vis) return;
        var dd = self._cadDados(v.id); if (!dd) return;
        var a = (+v.rot || 0) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), dx = +v.dx || 0, dy = +v.dy || 0;
        var seg = new Array(dd.s.length);
        for (var i = 0; i + 3 < dd.s.length; i += 4) {
          var u1 = dd.s[i], v1 = dd.s[i + 1], u2 = dd.s[i + 2], v2 = dd.s[i + 3];
          seg[i] = dx + u1 * co - v1 * si; seg[i + 1] = dy - (u1 * si + v1 * co);
          seg[i + 2] = dx + u2 * co - v2 * si; seg[i + 3] = dy - (u2 * si + v2 * co);
        }
        out.push({ id: v.id, seg: seg, tx: (dd.t || []).map(function (t) { return [dx + t[0] * co - t[1] * si, dy - (t[0] * si + t[1] * co), t[2]]; }) });
      });
      return out;
    },

    /* A GEOMETRIA dos vínculos do nível para os motores (js/cadambientes.js), em coordenadas da planta:
       { segs:[{x1,y1,x2,y2,layer,bloco,curva}], textos:[{x,y,txt}], ins:[{nome,layer,x,y,w,h,rot,espelhado}], ids:[], semCamadas }
       `todos`: inclui vínculo oculto (a referência vale mesmo com o fundo desligado na planta) */
    cadGeometria: function (nivelId, todos, soId) {
      var self = this, out = { segs: [], textos: [], ins: [], ids: [], semCamadas: false };
      this.cadLista(nivelId).forEach(function (v) {
        if (!v.vis && !todos) return;
        if (soId != null && String(v.id) !== String(soId)) return;   /* um vínculo só (js/cadambientesui.js: planta baixa e layout do mesmo piso no mesmo nível) */
        var dd = self._cadDados(v.id); if (!dd) return;
        out.ids.push(v.id);
        if (!dd.ly) out.semCamadas = true;
        var a = (+v.rot || 0) * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), dx = +v.dx || 0, dy = +v.dy || 0;
        function X(u, w) { return dx + u * co - w * si; } function Y(u, w) { return dy - (u * si + w * co); }
        for (var i = 0, k = 0; i + 3 < dd.s.length; i += 4, k++) {
          var g = { x1: X(dd.s[i], dd.s[i + 1]), y1: Y(dd.s[i], dd.s[i + 1]), x2: X(dd.s[i + 2], dd.s[i + 3]), y2: Y(dd.s[i + 2], dd.s[i + 3]), layer: dd.ly && dd.L ? dd.L[dd.ly[k]] : "" };
          if (dd.fl) { if (dd.fl[k] & 1) g.bloco = true; if (dd.fl[k] & 2) g.curva = true; }
          out.segs.push(g);
        }
        (dd.t || []).forEach(function (t) { out.textos.push({ x: X(t[0], t[1]), y: Y(t[0], t[1]), txt: t[2] }); });
        /* ⚠ o Y da planta é para BAIXO e o do CAD para cima: a rotação do bloco troca de sentido */
        (dd.b || []).forEach(function (b) { out.ins.push({ nome: b[2], layer: b[3], x: X(b[0], b[1]), y: Y(b[0], b[1]), w: b[4], h: b[5], rot: -(b[6] || 0) - (+v.rot || 0), espelhado: !!b[7] }); });
      });
      return out;
    },

    /* -------------------------------------------- Propriedades da vista */
    props: function (id) {
      if (/^d2t-/.test(String(id))) return global.BimTabelaUI ? global.BimTabelaUI.propsVista(id) : null;   /* P5: Propriedades da tabela */
      var self = this, d = this.def(id); if (!d) return null;
      var M6 = this._p6(); if (M6 && d.tipo === "desenho") return M6.propsDesenho(id, d);   /* P6: vista de desenho */
      var e = this.estilo(id), D = D2(), c = this._cache[id] || {};
      function op(obj) { return Object.keys(obj).map(function (k) { return { id: k, rotulo: typeof obj[k] === "string" ? obj[k] : obj[k].rotulo }; }); }
      var secoes = [
        { nome: "Gráficos", params: [
          { id: "escala", rotulo: "Escala", tipo: "lista", valor: String(e.escala), opcoes: D.ESCALAS.map(function (s) { return { id: String(s), rotulo: "1:" + s }; }) },
          { id: "pena", rotulo: "Espessura das linhas", tipo: "lista", valor: e.pena, opcoes: op(D.PENAS) },
          { id: "preenchimento", rotulo: "Preenchimento do corte", tipo: "lista", valor: e.preenchimento, opcoes: op(D.PREENCHIMENTOS) },
          { id: "titulo", rotulo: "Título da vista", tipo: "sim-nao", valor: e.titulo },
          /* CONVENÇÃO DE REFORMA (19/10/2026): a construir em vermelho com hachura, a demolir em amarelo tracejado, existente em preto/cinza, com legenda */
          { id: "convencao", rotulo: "Convenção de reforma", tipo: "lista", valor: e.convencao || "padrao", opcoes: op(D.CONVENCOES) },
          /* padrão de detalhamento da empresa (js/padraodet.js): cota, unidade, texto e escala de uma vez */
          { id: "padraodet", rotulo: "Padrão da empresa", tipo: "botao", rotuloBotao: "Aplicar Padrão de detalhamento", fn: function () { self.aplicarPadraoDet(id); } }
        ].concat(d.tipo === "planta" ? [{ id: "marcasCorte", rotulo: "Marcas de corte", tipo: "sim-nao", valor: e.marcasCorte },
                                       { id: "marcaEsquadrias", rotulo: "Mostrar marca de esquadrias", tipo: "sim-nao", valor: this._marcaEsqLigada(d) },
                                       { id: "blocosPlanta", rotulo: "Blocos na planta", tipo: "lista", valor: e.blocosPlanta || "", opcoes: [{ id: "", rotulo: "Desligado" }, { id: "1", rotulo: "1ª fiada" }, { id: "2", rotulo: "2ª fiada" }, { id: "12", rotulo: "As duas (2ª tracejada)" }] },
                                       { id: "blocosCotas", rotulo: "Medidas nas amarrações", tipo: "sim-nao", valor: !!e.blocosCotas },
                                       { id: "blocosGraute", rotulo: "Graute e ferragem (clique no alvéolo)", tipo: "sim-nao", valor: !!e.blocosGraute },
                                       { id: "telaAmarracao", rotulo: "Tela de amarração (alvenaria estrutural)", tipo: "sim-nao", valor: e.telaAmarracao !== false },
                                       { id: "setaEscoamento", rotulo: "Mostrar seta de escoamento (esgoto e pluvial)", tipo: "sim-nao", valor: this._setaLigada(d) },
                                       { id: "cotaFundo", rotulo: "Mostrar cota de fundo do esgoto (CF)", tipo: "sim-nao", valor: this._cotaFundoLigada(d) },
                                       { id: "caimentoTelha", rotulo: "Mostrar caimento e telha", tipo: "sim-nao", valor: typeof e.caimentoTelha === "boolean" ? e.caimentoTelha : !!(global.BimTelhado && global.BimTelhado.caimentoAuto && global.BimTelhado.caimentoAuto(d.nome + " " + (d.nivel && d.nivel.nome), null)) }]
                                     : [{ id: "niveis", rotulo: "Níveis", tipo: "sim-nao", valor: e.niveis }].concat(this.alvTem(id) || e.alvMontagem ? [{ id: "alvMontagem", rotulo: "Alvenaria como no caderno de montagem", tipo: "sim-nao", valor: !!e.alvMontagem }] : [])) },
        { nome: "Cotas", params: [
          { id: "cotas", rotulo: "Mostrar cotas", tipo: "sim-nao", valor: e.cotas },
          { id: "cotaParcial", rotulo: "Cota em cadeia", tipo: "sim-nao", valor: e.cotaParcial },
          { id: "marcaCota", rotulo: "Marca da cota", tipo: "lista", valor: e.marcaCota, opcoes: op(D.MARCAS_COTA) },
          { id: "textoCota", rotulo: "Altura do texto", unidade: "mm", tipo: "numero", passo: 0.5, valor: e.textoCota },
          { id: "unidade", rotulo: "Unidade", tipo: "lista", valor: e.unidade, opcoes: op(D.UNIDADES) },
          { id: "casas", rotulo: "Casas decimais", tipo: "lista", valor: String(e.casas), opcoes: [{ id: "0", rotulo: "0" }, { id: "1", rotulo: "1" }, { id: "2", rotulo: "2" }, { id: "3", rotulo: "3" }] },
          /* COR DAS COTAS (16/11/2026): padrão das cotas desta vista (linha, chamadas, marcas e texto); vale na tela, na folha/PDF e no DXF. A cota selecionada pode ter cor própria. */
          { id: "corCotas", rotulo: "Cor das cotas desta vista", tipo: "lista", valor: e.corCotas || "", opcoes: D.opcoesCor(e.corCotas) },
          { id: "corCotas-outra", rotulo: "Outra cor", tipo: "botao", rotuloBotao: "Escolher outra cor…", fn: function () { D.escolherCor(e.corCotas, function (cor) { self._mudar(id, "corCotas", cor); try { global.BimShell.pintarProps(self.props(id)); } catch (eP) {} }); } }
        ] }
      ];
      /* PLANTA ELÉTRICA "COMO NO PROJETO" (18/12/2026): só na vista elétrica; as camadas valem quando o "como no projeto" está ligado */
      var cfP = d.tipo === "planta" ? this._eleRefCfg(d) : null;
      if (cfP) {
        var pE = [{ id: "eleComoProjeto", rotulo: "Como no projeto elétrico", tipo: "sim-nao", valor: cfP.escolha }];
        if (cfP.suspenso) pE.push({ id: "eleRefSusp", rotulo: "Planta do projeto", leitura: true, valor: "Suspensa enquanto uma ferramenta de modelar está armada nesta planta (volta ao desarmar)." });
        if (cfP.escolha) pE.push({ id: "eleEletrodutos", rotulo: "Eletrodutos (ligações em arco)", tipo: "sim-nao", valor: cfP.eletrodutos },
          { id: "eleFiacao", rotulo: "Fiação (marcas e chamadas)", tipo: "sim-nao", valor: cfP.fiacao },
          { id: "eleTextos", rotulo: "Textos (rótulos e ambientes)", tipo: "sim-nao", valor: cfP.textos });
        if (cfP.como) { try { var prP = global.EleCircuitosUI && global.EleCircuitosUI.primitivasVista ? global.EleCircuitosUI.primitivasVista(d.nivel.y, e.escala, { assincrono: true }) : null;   /* a mesma da vista (guardada); sem ela, NÃO calcula aqui (o painel não trava) */
          if (prP && !prP.ok && prP.motivo) pE.push({ id: "eleRefInfo", rotulo: "Planta do projeto", leitura: true, valor: prP.motivo });
          else if (prP && prP.ok && prP.avisos && prP.avisos.length) pE.push({ id: "eleRefInfo", rotulo: "Planta do projeto", leitura: true, valor: prP.avisos.join(" · ") }); } catch (ePP) {} }
        secoes.splice(1, 0, { nome: "Planta elétrica", params: pE });
      }
      /* NÍVEIS (16/11/2026): no corte/elevação, cada nível mostra/oculta nesta vista (tela, folha, PDF e DXF) */
      if (d.tipo !== "planta" && c.dados) {
        var NL = D.niveisDaVista(c.dados, e);
        if (NL.length) secoes.push({ nome: "Níveis (mostrar nesta vista)", params: NL.map(function (n) {
          return { id: "nv:" + n.chave, rotulo: n.nome + " " + D.fmtCota(n.cota), tipo: "sim-nao", valor: !n.oculto };
        }).concat([
          { id: "nv-todos", rotulo: "Níveis", tipo: "botao", rotuloBotao: "Mostrar todos", fn: function () { self._niveisTodos(id, true); try { global.BimShell.pintarProps(self.props(id)); } catch (eP) {} } },
          { id: "nv-nenhum", rotulo: "Níveis", tipo: "botao", rotuloBotao: "Ocultar todos", fn: function () { self._niveisTodos(id, false); try { global.BimShell.pintarProps(self.props(id)); } catch (eP) {} } }
        ]) });
      }
      if (d.tipo === "planta") {
        secoes.push({ nome: "Extensões (faixa de vista)", params: [
          { id: "altura", rotulo: "Altura do corte", unidade: "m", tipo: "numero", passo: 0.05, valor: d.altura },
          { id: "abaixo", rotulo: "Ver abaixo do piso", unidade: "m", tipo: "numero", passo: 0.05, valor: d.abaixo },
          { id: "instAcima", rotulo: "Instalações acima do corte", tipo: "lista", valor: this.instAcimaModo(d), opcoes: [{ id: "nivel", rotulo: "Até o nível de cima" }, { id: "3m", rotulo: "Até 3 m acima do corte" }] }
        ] });
      } else {
        secoes.push({ nome: "Extensões", params: [
          { id: "prof", rotulo: "Profundidade de vista (0 = tudo)", unidade: "m", tipo: "numero", passo: 0.5, valor: d.corte.prof || 0 },
          { id: "inv", rotulo: "Olhar para o outro lado", tipo: "sim-nao", valor: !!d.corte.inv }
        ] });
      }
      /* ACIMA DO CORTE: a opção da vista (planta baixa, estrutural e o detalhe dela; o forro não) */
      if (this._acimaVale(d)) {
        var ac = this.acimaCfg(id), D3 = D2().Acima, nAc = c.dados && c.dados.acima ? c.dados.acima.length : 0;
        var pa = [
          { id: "acima:on", rotulo: "Mostrar acima do corte", tipo: "sim-nao", valor: ac.on },
          { id: "acima:modo", rotulo: "Faixa acima do corte", tipo: "lista", valor: ac.modo, opcoes: op(D3.MODOS) }
        ];
        if (ac.modo === "altura") pa.push({ id: "acima:altura", rotulo: "Topo da faixa (do piso)", unidade: "m", tipo: "numero", passo: 0.1, valor: ac.altura });
        pa.push({ id: "acima:rotulo", rotulo: "Rótulo das peças acima", tipo: "lista", valor: ac.rotulo, opcoes: op(D3.ROTULOS) });
        if (ac.on) pa.push({ id: "acima:info", rotulo: "Peças acima", leitura: true, valor: nAc + (nAc === 1 ? " peça tracejada" : " peças tracejadas") + (c.dados && c.dados.acimaTopo != null ? " (até " + D2().fmtCota(c.dados.acimaTopo) + ")" : "") });
        secoes.push({ nome: "Acima do plano de corte", params: pa });
      }
      /* CORES POR CATEGORIA: liga/desliga e "imprimir com as cores" desta vista */
      try { var sCC = global.BimCoresCatUI ? global.BimCoresCatUI.secaoVista(id) : null; if (sCC) secoes.push(sCC); } catch (eSCC) {}
      /* P2-D: "Esquema de cores" e identificadores de ambiente da planta (js/bimambienteui.js) */
      if (d.tipo === "planta" && global.BimAmbienteUI && global.BimAmbienteUI.secaoVista) {
        try { var sa = global.BimAmbienteUI.secaoVista(e); if (sa) secoes.push(sa); } catch (eSa) {}
      }
      if (d.tipo === "planta") {
        var vc = [];
        this.cadLista(d.nivel.id).forEach(function (v) {
          var p = "cad-" + v.id + "-";
          vc.push({ id: p + "nome", rotulo: "Desenho", leitura: true, valor: v.nome + " · " + v.n + " linhas" + (v.cortado ? " (limitado)" : "") + (v.temp ? " · não gravado" : "") });
          vc.push({ id: p + "vis", rotulo: "Mostrar", tipo: "sim-nao", valor: !!v.vis });
          vc.push({ id: p + "dx", rotulo: "Deslocamento X", unidade: "m", tipo: "numero", passo: 0.05, valor: v.dx });
          vc.push({ id: p + "dy", rotulo: "Deslocamento Y", unidade: "m", tipo: "numero", passo: 0.05, valor: v.dy });
          vc.push({ id: p + "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 1, valor: v.rot || 0 });
          vc.push({ id: p + "alinhar", rotulo: "Posição", tipo: "botao", rotuloBotao: "Alinhar por ponto…", fn: function () { self.alinharCad(id, v.id); } });
          if (v.grupo) vc.push({ id: p + "junto", rotulo: "Mover junto os outros pavimentos", tipo: "sim-nao", valor: v.junto !== false });
          vc.push({ id: p + "excluir", rotulo: "Vínculo", tipo: "botao", rotuloBotao: "Remover vínculo", fn: function () { self.excluirCad(v.id); self.redesenhar(id, false); status("Vínculo CAD removido."); } });
        });
        /* DO DESENHO PARA O PROJETO (js/cadambientesui.js): paredes de referência para o traçado, ambientes com o nome do desenho, volumetria e louças */
        if (vc.length && global.CadAmbientesUI) vc.push({ id: "cad-ambientes", rotulo: "Projeto", tipo: "botao", rotuloBotao: "Paredes, ambientes e louças do desenho…", fn: function () { global.CadAmbientesUI.abrir(d.nivel.id); } });
        if (this._cfg.vincular) vc.push({ id: "cad-novo", rotulo: "DWG / DXF", tipo: "botao", rotuloBotao: "Vincular desenho CAD…", fn: function () { self._cfg.vincular(id); } });
        if (vc.length) secoes.push({ nome: "Vínculos CAD", params: vc });
      }
      var ident = [
        { id: "nome", rotulo: "Nome da vista", leitura: true, valor: d.nome },
        { id: "ajustar", rotulo: "Enquadrar", tipo: "botao", rotuloBotao: "Ajustar à tela", fn: function () { self.ajustar(id); } },
        { id: "atualizar", rotulo: "Modelo mudou?", tipo: "botao", rotuloBotao: "Atualizar desenho", fn: function () { self.redesenhar(id, true); status("Desenho refeito a partir do modelo."); } }
      ];
      if (d.tipo === "planta") ident.push({ id: "novo-corte", rotulo: "Corte", tipo: "botao", rotuloBotao: "Traçar corte nesta planta", fn: function () { self.tracarCorte(id); } });
      else ident.push({ id: "excluir", rotulo: "Corte", tipo: "botao", rotuloBotao: "Excluir este corte", fn: function () { self._pedirExclusao(d.corte); } });
      if (c.info) ident.push({ id: "info", rotulo: "Desenho", leitura: true, valor: (c.dados ? c.dados.cortes.length : 0) + " contornos · " + (c.dados ? c.dados.linhas.length : 0) + " linhas · " + c.info.ms + " ms" });
      secoes.push({ nome: "Identidade", params: ident });
      var out = {
        daVista: true, semEditarTipo: true, titulo: d.nome, icone: d.tipo === "planta" ? "planta" : "corte", secoes: secoes,
        onMudar: function (pid, valor) { self._mudar(id, pid, valor); return self.props(id); }
      };
      return M6 ? M6.estenderProps(id, d, out) : out;   /* P6: modelo de vista, V/G, faixa, recorte, nome */
    },
    _mudar: function (id, pid, valor) {
      var d = this.def(id); if (!d) return;
      if (/^cc:/.test(String(pid)) && global.BimCoresCatUI && global.BimCoresCatUI.mudarVista(id, pid, valor)) return;   /* CORES POR CATEGORIA */
      var M6 = this._p6(); if (M6 && M6.mudar(id, pid, valor)) return;   /* P6 */
      var e = this.estado();
      var mc = /^cad-(\w+)-(vis|dx|dy|rot|junto)$/.exec(pid);
      if (mc) {
        var v = this._cadAchar(mc[1]); if (!v) return;
        /* deslocamento digitado: os outros pavimentos do mesmo arquivo andam junto (moverCad) — senão desempilham */
        if (mc[2] === "dx" || mc[2] === "dy") {
          var novo = num(valor, +v[mc[2]] || 0), dif = novo - (+v[mc[2]] || 0);
          var nG = this.moverCad(v.id, mc[2] === "dx" ? dif : 0, mc[2] === "dy" ? dif : 0);
          if (nG > 1) status("Os " + nG + " pavimentos do mesmo arquivo andaram juntos (para mover só este, desligue \"Mover junto os outros pavimentos\").");
          return;
        }
        if (mc[2] === "junto") { v.junto = !!valor; this._gravar(); return; }
        v[mc[2]] = mc[2] === "vis" ? !!valor : num(valor, v[mc[2]] || 0);
        this._gravar(); this.redesenhar(id, false); return;
      }
      var ma = /^acima:(on|modo|altura|rotulo)$/.exec(pid);
      if (ma) {   /* ACIMA DO CORTE: gravado por vista; ligar/desligar e a faixa re-extraem, o rótulo só redesenha */
        var D4 = D2().Acima, cur = D4.cfg(e.acima[id]);
        if (ma[1] === "on") cur.on = !!valor && valor !== "false";
        else if (ma[1] === "modo") cur.modo = D4.MODOS[valor] ? valor : cur.modo;
        else if (ma[1] === "altura") cur.altura = num(valor, cur.altura);
        else cur.rotulo = D4.ROTULOS[valor] ? valor : cur.rotulo;
        e.acima[id] = D4.cfg(cur);
        this._gravar(); if (ma[1] !== "rotulo") this.atualizar(id); else this.redesenhar(id, false);   /* sem perder o zoom */
        status(cur.on ? (ma[1] === "rotulo" ? "Rótulo das peças acima do corte: " + D4.ROTULOS[e.acima[id].rotulo] + "." : "Peças acima do corte em projeção tracejada, " + (e.acima[id].modo === "altura" ? "até " + D2().fmtNum(e.acima[id].altura, 2) + " m do piso." : "até o nível de cima.")) : "Peças acima do corte escondidas nesta vista.");
        return;
      }
      if (pid === "instAcima" && d.nivel) {
        var pi = e.plantas[d.nivel.id] || (e.plantas[d.nivel.id] = {});
        pi.instAcima = valor === "3m" ? "3m" : "nivel";
        this._gravar(); this.redesenhar(id, true);
        status(pi.instAcima === "3m" ? "Instalações acima do corte: até 3 m — o que está no pavimento de cima aparece tracejado nesta planta." : "Instalações acima do corte: até o nível de cima — o que é do pavimento de cima fica na planta dele.");
        return;
      }
      if (pid === "altura" || pid === "abaixo") {
        var pp = e.plantas[d.nivel.id] || (e.plantas[d.nivel.id] = {});
        pp[pid] = Math.max(pid === "altura" ? 0.1 : 0, num(valor, pid === "altura" ? 1.2 : 0.05));
        this._gravar(); this.redesenhar(id, true); return;
      }
      if (pid === "prof" || pid === "inv") {
        d.corte[pid] = pid === "inv" ? !!valor : Math.max(0, num(valor, 0));
        this._gravar(); this.redesenhar(id, true);
        var self = this; Object.keys(this._cache).forEach(function (k) { if (self.ehPlanta(k)) self.redesenhar(k, false); });
        return;
      }
      var mnv = /^nv:(.+)$/.exec(String(pid));
      if (mnv) { this._nivelVisivel(id, mnv[1], valor === true || valor === "true" || valor === 1 || valor === "1"); return; }
      var est = this._estiloGravar(id);
      est[pid] = (pid === "escala" || pid === "casas" || pid === "textoCota") ? num(valor, est[pid]) : valor;
      if (pid === "preenchimento") est.corteForcado = true;   /* escolhido na vista: vale também nas vistas com estilos de objeto (P6) */
      if (pid === "marcaEsquadrias") est.marcaEsquadrias = valor === true || valor === "true" || valor === 1 || valor === "1";   /* a marca vem do modelo: refaz a extração */
      if (pid === "caimentoTelha") est.caimentoTelha = valor === true || valor === "true" || valor === 1 || valor === "1";   /* a seta vem do modelo: refaz a extração */
      e.estilos[id] = D2().normEstilo(est);
      if (pid === "setaEscoamento" || pid === "cotaFundo") est[pid] = valor === true || valor === "true" || valor === 1 || valor === "1";   /* vem do modelo de instalações: refaz a extração */
      var eleP = /^ele(ComoProjeto|Eletrodutos|Fiacao|Textos)$/.test(String(pid));
      if (eleP) est[pid] = valor === true || valor === "true" || valor === 1 || valor === "1";   /* a planta elétrica do projeto entra na anotação: refaz */
      e.estilos[id] = D2().normEstilo(est);
      this._gravar(); this.redesenhar(id, eleP || pid === "caimentoTelha" || pid === "marcaEsquadrias" || pid === "setaEscoamento" || pid === "cotaFundo" || pid === "convencao");
      if (pid === "eleComoProjeto") { try { global.BimShell.pintarProps(this.props(id)); } catch (eEP) {} }   /* as camadas aparecem/somem com o "como no projeto" */
      if (pid === "convencao") { try { if (global.BimFolhaUI && global.BimFolhaUI._esquecerDesenhos) global.BimFolhaUI._esquecerDesenhos(id); } catch (eCv) {} }   /* a convenção muda a EXTRAÇÃO (todas as fases na cena) */
    },
    /* NÍVEIS ocultos por vista (estilo.niveisOcultos, chave "nome|cota"): gravado no projeto com o estilo da vista */
    _nivelVisivel: function (id, chave, visivel) {
      var e = this.estado(), est = this._estiloGravar(id), L = (est.niveisOcultos || []).filter(function (q) { return q !== chave; });
      if (!visivel) L.push(chave);
      est.niveisOcultos = L; e.estilos[id] = D2().normEstilo(est);
      this._gravar(); this.redesenhar(id, false);
    },
    _niveisTodos: function (id, visivel) {
      var c = this._cache[id], e = this.estado(), est = this._estiloGravar(id);
      est.niveisOcultos = visivel || !c || !c.dados ? [] : D2().niveisDaVista(c.dados, { niveisOcultos: [] }).map(function (n) { return n.chave; });
      e.estilos[id] = D2().normEstilo(est); this._gravar(); this.redesenhar(id, false);
      status(visivel ? "Todos os níveis aparecem nesta vista." : "Níveis ocultos nesta vista (Propriedades › Níveis para voltar).");
    },
    /* clique num nível do desenho → "Ocultar nesta vista" */
    _menuNivel: function (id, chave, ev) {
      var self = this, nome = String(chave).split("|")[0] || "nível"; this._fecharMenuNivel();
      var m = document.createElement("div"); m.setAttribute("data-d2-menu-nivel", "1");
      m.style.cssText = "position:fixed;z-index:9999;left:" + Math.round(ev.clientX + 4) + "px;top:" + Math.round(ev.clientY + 4) + "px;background:#fff;color:#111;border:1px solid #888;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,.25);padding:4px;font:13px Arial,sans-serif";
      var b1 = document.createElement("button"), b2 = document.createElement("button");
      [b1, b2].forEach(function (b) { b.type = "button"; b.style.cssText = "display:block;width:100%;text-align:left;padding:6px 10px;border:0;background:none;cursor:pointer;font:inherit;color:inherit"; });
      b1.textContent = "Ocultar “" + nome + "” nesta vista"; b2.textContent = "Mostrar todos os níveis";
      b1.addEventListener("click", function () { self._fecharMenuNivel(); self._nivelVisivel(id, chave, false); status("Nível “" + nome + "” oculto nesta vista (Propriedades › Níveis para voltar)."); });
      b2.addEventListener("click", function () { self._fecharMenuNivel(); self._niveisTodos(id, true); });
      m.appendChild(b1); m.appendChild(b2); document.body.appendChild(m); this._menuNv = m;
      setTimeout(function () { var f = function (e2) { if (self._menuNv && !self._menuNv.contains(e2.target)) { self._fecharMenuNivel(); document.removeEventListener("pointerdown", f, true); } }; document.addEventListener("pointerdown", f, true); }, 0);
    },
    _fecharMenuNivel: function () { if (this._menuNv && this._menuNv.parentNode) this._menuNv.parentNode.removeChild(this._menuNv); this._menuNv = null; },
    /* aplica o padrão de detalhamento da empresa a ESTA vista (o resto do estilo — pena, preenchimento — fica) */
    aplicarPadraoDet: function (id) {
      var P = global.PadraoDet; if (!P || !this.def(id)) return false;
      var empresa = (global.Auth && global.Auth.empresaId) ? global.Auth.empresaId() : null;
      var pd = P.estilo2D(P.ler(empresa)), e = this.estado();
      var est = this._estiloGravar(id);
      ["escala", "marcaCota", "textoCota", "unidade", "casas"].forEach(function (k) { est[k] = pd[k]; });
      e.estilos[id] = D2().normEstilo(est);
      this._gravar(); this.redesenhar(id, false);
      status("Padrão de detalhamento aplicado: cota em " + pd.unidade + ", texto " + pd.textoCota + " mm, 1:" + pd.escala + ".");
      return true;
    },
    _pedirExclusao: function (c) {
      var self = this;
      if (global.UI && UI.modal) {
        UI.modal("Excluir o Corte " + c.letra + "?", "<p>A vista do corte e a marca dele na planta saem. O modelo não muda.</p>", [
          { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
          { texto: "Excluir corte", classe: "danger", onClick: function () { UI.fecharModal(); if (self._cfg.fechar) self._cfg.fechar(self.idCorte(c.id)); self.excluirCorte(c.id); toast("Corte " + c.letra + " excluído.", "ok"); } }
        ]);
      }
    },

    /* =====================================================================
     * P6 — VISTAS NOVAS (Frente C do plano do BIM): elevação
     * (as 4 da construção + interior), planta de forro refletido, planta
     * estrutural, vista de desenho e chamada de detalhe. O OBJETO de cada vista
     * (escala, modelo, V/G, faixa, recorte) mora no js/bimmodelovista.js, com
     * id `d2v-…`; aqui fica o que é do DESENHO: a definição para o BIM.vista2d,
     * as marcas nas vistas-mãe e a criação. Sem a prévia do modelador, `_p6()`
     * é nulo e nada disto roda.
     * ===================================================================== */
    _p6: function () { var M = global.BimModeloVista; return M && M.ativo && M.ativo() ? M : null; },
    _p6Def: function (id, prof) {
      var M = this._p6(); if (!M || !/^d2v-/.test(String(id)) || (prof || 0) > 4) return null;
      var v = M.estado().vistas[id]; if (!v) return null;
      if (v.tipo === "planta" || v.tipo === "forro" || v.tipo === "estrutural") {
        var nv = null; this.niveis().forEach(function (n) { if (String(n.id) === String(v.nivelId)) nv = n; });
        if (!nv) return null;
        var f = M.efetivo(v, M.estado()).faixa || M.FAIXA_PADRAO[v.tipo];
        return { id: id, tipo: "planta", p6: v.tipo, nome: v.nome, nivel: nv, altura: f.corte, abaixo: Math.max(0, -Math.min(f.inf, f.prof)), topo: f.sup };
      }
      if ((v.tipo === "corte" || v.tipo === "elevacao") && v.linha) {
        return { id: id, tipo: "corte", p6: v.tipo, nome: v.nome, corte: { id: id, letra: v.marca || "", ax: v.linha.ax, az: v.linha.az, bx: v.linha.bx, bz: v.linha.bz, inv: !!v.linha.inv, prof: v.linha.prof || 0 } };
      }
      if (v.tipo === "chamada" && v.paiId && v.paiId !== id && v.ret) {
        var pai = /^d2v-/.test(v.paiId) ? this._p6Def(v.paiId, (prof || 0) + 1) : this._defBase(v.paiId);
        if (!pai || pai.tipo === "desenho") return null;
        var o = {}; Object.keys(pai).forEach(function (k) { o[k] = pai[k]; });
        o.id = id; o.p6base = pai.p6 || null; o.p6 = "chamada"; o.nome = v.nome; o.pai = v.paiId; o.ret = v.ret; if (v.forma) { o.forma = v.forma; o.circ = v.circ; }
        return o;
      }
      if (v.tipo === "desenho") return { id: id, tipo: "desenho", p6: "desenho", nome: v.nome };
      return null;
    },
    /* extrai pelo BIM.vista2d com o V/G, a faixa (4 planos) e o forro refletido da vista */
    _p6Extrair: function (d, b) {
      var M = this._p6(); if (!M) return null;
      if (d.tipo === "desenho") {
        var v = M.estado().vistas[d.id] || {}, L = [], K = [], est = {};
        Object.keys(v.linhas2d || {}).forEach(function (k) {
          var q = v.linhas2d[k], ch = "OST_Lines|p" + q.pena;
          L.push([q.x1, q.y1, q.x2, q.y2]); K.push(ch);
          if (!est[ch]) { est[ch] = M.estiloCategoria("OST_Lines", M.vistaPadrao("desenho"), M.dados().estilos, null); est[ch].proj = M.penaDaLinha ? M.penaDaLinha(q.pena) : q.pena; }
        });
        return { ok: true, tipo: "desenho", cortes: [], linhas: L, linhasK: K, p6Estilos: est, info: { ms: 0 } };
      }
      var def, ext = M.defExtracao(d.id);
      if (d.tipo === "planta") {
        var vv = d.p6 === "chamada" ? null : M.estado().vistas[d.id], ef = vv ? M.efetivo(vv, M.estado()) : null, f = ef && ef.faixa;
        var corte = f ? f.corte : d.altura, fundo = f ? Math.min(f.inf, f.prof) : -d.abaixo, topo = f ? f.sup : (d.topo != null ? d.topo : 2.3);
        def = (d.p6 === "forro" || d.p6base === "forro") ? { tipo: "forro", yCorte: d.nivel.y + corte, yTopo: d.nivel.y + Math.max(topo, corte + 0.1) }
                                                         : { tipo: "planta", yCorte: d.nivel.y + corte, yFundo: d.nivel.y + fundo, acimaTopo: this.acimaTopo(d, d.nivel.y + corte), acimaTopoCob: this.acimaTopoCob(d, d.nivel.y + corte) };   /* ACIMA DO CORTE */
      } else {
        var c = d.corte;
        def = { tipo: "corte", ax: c.ax, az: c.az, bx: c.bx, bz: c.bz, inv: !!c.inv, prof: c.prof > 0 ? c.prof : null };
      }
      Object.keys(ext).forEach(function (k) { def[k] = ext[k]; });
      /* a DISCIPLINA da vista vai junto: a planta hidrossanitária desenha os tubos na cor por sistema (js/bim.js, 15/12/2026) */
      try { var vD = M.estado().vistas[d.id], eD = vD ? M.efetivo(vD, M.estado()) : null; if (eD && eD.disciplina) def.disciplina = eD.disciplina; var rlD = M.realceNaTela ? M.realceNaTela(d.id) : null; if (rlD && rlD !== "coordenacao") def.disciplina = rlD; } catch (eDi) {}
      var vDt = M.estado().vistas[d.id]; if (vDt && vDt.detalhe) { def.instDetalhe = true; def.instFrente = vDt.detFrente || 0; }   /* DETALHE por retângulo (js/bim.js) */
      /* DETALHE ISOMÉTRICO: a imagem é a foto da cena (a mesma do isométrico das pranchas do hidro); as chamadas são anotações */
      if (vDt && vDt.iso) { var fDt = this._fotoDetalheIso(vDt); return M.posExtracao(d.id, fDt, vDt.iso.param ? fDt.area : null); }   /* o livre: o quadro é o do plano de agora */
      if (vDt && vDt.tipo === "elevacao") { def.elevacao = true; if (vDt.interior) def.elevInterior = true; }   /* na elevação de arquitetura a parede tampa a instalação de dentro (js/bim.js tampaInst) */
      if (this._assinc) def.instAssinc = true;   /* C3: a planta Alto das instalações no Worker (ver _extrairTela) */
      var bruto = b.vista2d(def), pos = M.posExtracao(d.id, bruto, d.p6 === "chamada" ? d.ret : null);
      /* C3: desenhando no Worker — o bruto fica junto até a sombra chegar (_aplicarSombra refaz só o pós-extração) */
      if (pos && pos !== bruto && this._desenhandoDe(bruto)) pos._bruto = bruto;
      return pos;
    },
    /* o que o desenho leva da P6: a chave de estilo de cada aresta e as marcas */
    _p6Anotar: function (d, dados, out) {
      var M = this._p6(); if (!M) return out;
      out.linhasK = dados.linhasK;
      var mk = this._p6Marcas(d), v = M.estado().vistas[d.id];
      if (v && v.iso) out.detalhe = {};   /* sem isso o papel guardava a faixa dos níveis à direita (coisa de corte) e sobrava branco na folha */
      if (v && dados.p6Recorte && M.efetivo(v, M.estado()).recorte.visivel) { var r = dados.p6Recorte; mk.push({ tipo: "recorte", x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 }); }
      if (d.p6 === "chamada") {
        out.marcas = []; out.eixos = [];
        var R = d.ret;
        if (out.ambientes && out.ambientes.itens) out.ambientes.itens = out.ambientes.itens.filter(function (it) { return it.x >= R.x0 && it.x <= R.x1 && it.y >= R.y0 && it.y <= R.y1; });
      }
      /* DETALHE: quebras, pontas em S, camadas da parede e piso acabado — só na vista de detalhe (as outras saem iguais) */
      var DC = global.DetalheCorte;
      if (DC && v && v.detalhe && !v.iso && v.linha && dados.p6Recorte) {
        try {
          var stD = B() && B().editarEstado ? B().editarEstado().estado : null;
          out.detalhe = DC.elementos({ cortes: dados.cortes, recorte: dados.p6Recorte, escala: M.efetivo(v, M.estado()).escala, estado: stD, linha: v.linha, piso: v.detPiso || 0, acabado: !!v.detAcabado, estilos: dados.p6Estilos,
            corDe: (function () {   /* a ponta em S leva a cor do SISTEMA do tubo */
              var cor = {}, I = global.BimInst;
              try { var R = I.rede(stD, B().familiaAvaliar); (R.trechos || []).forEach(function (t) { var s = I.SISTEMAS[t.sistema]; if (s) cor["edit:" + t.id] = s.cor; }); } catch (eC) {}
              return function (u) { return cor[u] || null; };
            })() });
        } catch (eDt) { try { if (global.console) global.console.warn("[detalhe] " + (eDt && eDt.message)); } catch (eC) {} }
      }
      if (mk.length) out.marcasP6 = mk;
      return out;
    },
    /* as marcas das vistas P6 que aparecem nesta vista */
    /* em que folha a vista esta: { folha: "A-05", detalhe: "2" } ou null (falha = sem folha) */
    _p6FolhaDe: function (vistaId) {
      try {
        var BF = global.BimFolhaUI, PR = global.Prancha; if (!BF || !PR || !PR.vistaEmFolha || !BF.registros) return null;
        var em = PR.vistaEmFolha(BF.registros().map(function (r) { return PR.normalizar(r); }), vistaId); if (!em) return null;
        return { folha: String(PR.numeroFolha(em.prancha, em.folha) || ""), detalhe: em.bloco && em.bloco.numeroDetalhe != null ? String(em.bloco.numeroDetalhe) : "" };
      } catch (e) { return null; }
    },
    /* a folha mudou (a vista de detalhe entrou ou saiu dela): as vistas-mae redesenham a bolha so se o "n / folha" de alguma chamada mudou */
    atualizarBolhasFolha: function () {
      var M = this._p6(); if (!M) return false;
      var self = this, sig = [], pais = {};
      var vs = M.estado().vistas || {};
      Object.keys(vs).forEach(function (k) { var v = vs[k]; if (v && v.tipo === "chamada" && v.paiId) { var f = self._p6FolhaDe(k); sig.push(k + "=" + (f ? f.folha + "/" + f.detalhe : "")); pais[v.paiId] = 1; } });
      var s = sig.join("|"); if (s === this._sigFolhas) return false;
      this._sigFolhas = s;
      Object.keys(pais).forEach(function (p) { if (self._cache[p]) self.redesenhar(p, false); });
      return true;
    },
    _p6Marcas: function (d) {
      var M = this._p6(), out = [], self = this; if (!M) return out;
      var est = M.estado();
      function olhar(L) { var dx = L.bx - L.ax, dz = L.bz - L.az, n = Math.sqrt(dx * dx + dz * dz) || 1, nx = dz / n, nz = -dx / n; return L.inv ? [-nx, -nz] : [nx, nz]; }
      Object.keys(est.vistas).forEach(function (k) {
        var v = est.vistas[k];
        if (d.tipo === "planta" && d.p6 !== "chamada" && v.linha) {
          if (v.tipo === "elevacao" && (!v.interior || String(v.nivelId) === String(d.nivel && d.nivel.id))) {
            var L = v.linha, cx = v.ponto ? v.ponto.x : (L.ax + L.bx) / 2, cy = v.ponto ? v.ponto.z : (L.az + L.bz) / 2;
            out.push({ tipo: "elevacao", id: k, x: cx, y: cy, dir: olhar(L), rotulo: v.numero || "" });
          }
          /* a marca do DETALHE só na planta do nível dele: nas outras plantas ela não aponta nada */
          if (v.tipo === "corte" && !v.iso && (!v.detalhe || String(v.nivelId) === String(d.nivel && d.nivel.id))) out.push({ tipo: "corte", id: k, letra: v.marca || "?", a: [v.linha.ax, v.linha.az], b: [v.linha.bx, v.linha.bz], olhar: olhar(v.linha) });
        }
        if (v.tipo === "chamada" && v.paiId === d.id && v.ret) {
          /* a bolha leva o numero do detalhe e, com a vista numa FOLHA, o numero da folha (n / folha, como numa chamada de detalhe) */
          var fo = self._p6FolhaDe(k);
          out.push({ tipo: "chamada", id: k, x0: v.ret.x0, y0: v.ret.y0, x1: v.ret.x1, y1: v.ret.y1, rotulo: (fo && fo.detalhe) || v.numero || "", folha: fo ? fo.folha : "", forma: v.forma || "", circ: v.forma ? v.circ : null });
        }
      });
      return out;
    },
    _p6Depois: function (v, abrir, msg) {
      var self = this;
      Object.keys(this._cache).forEach(function (k) { var dd = self.def(k); if (dd && dd.tipo !== "desenho") self.redesenhar(k, false); });
      this._avisarMudou();
      if (abrir !== false) this.abrir(v.id);
      if (msg) { toast(msg, "ok"); status(msg); }
      return v;
    },
    /* ELEVAÇÃO da construção: a marca fica FORA do modelo olhando para ele
       (norte = para cima na planta = −z). A linha A→B dá o X da vista; a
       normal (olhar) aponta para o modelo; profundidade = o modelo inteiro. */
    linhaElevacao: function (dir, caixa) {
      var mn = caixa.min, mx = caixa.max, x0 = mn[0], x1 = mx[0], z0 = mn[2], z1 = mx[2], m = 1.0;
      var af = Math.max(2, 0.12 * Math.max(x1 - x0, z1 - z0)), lx = x1 - x0, lz = z1 - z0;
      if (dir === "sul") return { ax: x0 - m, az: z1 + af, bx: x1 + m, bz: z1 + af, inv: false, prof: lz + af + 2 };
      if (dir === "norte") return { ax: x1 + m, az: z0 - af, bx: x0 - m, bz: z0 - af, inv: false, prof: lz + af + 2 };
      if (dir === "leste") return { ax: x1 + af, az: z1 + m, bx: x1 + af, bz: z0 - m, inv: false, prof: lx + af + 2 };
      return { ax: x0 - af, az: z0 - m, bx: x0 - af, bz: z1 + m, inv: false, prof: lx + af + 2 };
    },
    criarElevacao: function (dir, opts) {
      var M = this._p6(); if (!M) return null;
      /* opts.caixa (template de início, 20/10/2026): a elevação de um projeto que ainda não tem peça olha para a
         área de trabalho do template — a marca já fica nas plantas */
      var p = (opts && opts.caixa) ? { caixa: opts.caixa } : (B() && B().pavimentos2d ? B().pavimentos2d() : null);
      if (!p || !p.caixa) { toast("Abra um modelo primeiro: a elevação é desenhada dele.", "aviso"); return null; }
      if (["norte", "sul", "leste", "oeste"].indexOf(dir) < 0) dir = "sul";
      var NOMES = { norte: "Elevação Norte", sul: "Elevação Sul", leste: "Elevação Leste", oeste: "Elevação Oeste" };
      /* EDIFICAÇÃO: as quatro faces da CASA (sem o terreno); pvAuto marca a elevação que o gerador de pranchas pode reposicionar */
      var v = M.criar("elevacao", { nome: NOMES[dir], linha: this.linhaElevacao(dir, p.caixaEdif || p.caixa), numero: { norte: "N", sul: "S", leste: "L", oeste: "O" }[dir], pvDir: dir, pvAuto: !!(opts && opts.pvAuto) });
      return this._p6Depois(v, opts && opts.abrir, (opts && opts.silencioso) ? "" : "“" + v.nome + "” criada: a marca está nas plantas e a vista em Navegador › Elevações.");
    },
    /* ELEVAÇÃO INTERIOR: o clique dentro do cômodo; olha para a parede CORTADA mais
       perto; a região de recorte vai de uma parede lateral à outra e do piso ao teto */
    criarElevacaoInterior: function (idPlanta, pt) {
      var M = this._p6(), d = this.def(idPlanta), c = this._cache[idPlanta];
      if (!M || !d || d.tipo !== "planta" || !c || !c.dados) { toast("A elevação interior é marcada numa planta aberta.", "aviso"); return null; }
      var dirs = [[0, -1], [0, 1], [1, 0], [-1, 0]], melhor = null, dist = Infinity;
      dirs.forEach(function (q) { var t = M.raioAteCorte(c.dados.cortes, pt, q); if (t < dist) { dist = t; melhor = q; } });
      if (!melhor || !isFinite(dist)) { toast("Clique DENTRO de um cômodo fechado por paredes.", "aviso"); return null; }
      var u = [-melhor[1], melhor[0]], sB = M.raioAteCorte(c.dados.cortes, pt, u), sA = M.raioAteCorte(c.dados.cortes, pt, [-u[0], -u[1]]);
      if (!isFinite(sA) || !isFinite(sB)) { toast("Não achei as paredes dos lados: clique dentro de um cômodo fechado.", "aviso"); return null; }
      var A = [pt[0] - u[0] * sA, pt[1] - u[1] * sA], Bp = [pt[0] + u[0] * sB, pt[1] + u[1] * sB], nv = d.nivel;
      var acima = this.niveis().filter(function (n) { return n.y > nv.y + 0.5; }).map(function (n) { return n.y; }).sort(function (a, b) { return a - b; })[0];
      var topo = (acima != null ? acima : nv.y + 3.0) + 0.15;
      var n = Object.keys(M.estado().vistas).filter(function (k) { return M.estado().vistas[k].interior; }).length + 1;
      var v = M.criar("elevacao", { nome: "Elevação interior " + n, interior: true, nivelId: nv.id, ponto: { x: pt[0], z: pt[1] }, numero: String(n),
        linha: { ax: A[0], az: A[1], bx: Bp[0], bz: Bp[1], inv: false, prof: dist + 0.06 },
        recorte: { ativo: true, visivel: false, x0: 0, y0: -topo, x1: sA + sB, y1: -(nv.y - 0.15) } });
      return this._p6Depois(v, true, "“" + v.nome + "” criada, olhando para a parede a " + D2().fmtNum(dist, 2) + " m do clique.");
    },
    /* PLANTA DE FORRO REFLETIDO e PLANTA ESTRUTURAL de um nível (o modelo RA do tipo vem ligado) */
    criarPlantaP6: function (tipo, nivel) {
      var M = this._p6(); if (!M || !nivel) return null;
      var rot = tipo === "forro" ? "Planta de forro — " : tipo === "estrutural" ? "Planta estrutural — " : "Planta baixa — ";
      var v = M.criar(tipo, { nome: rot + nivel.nome, nivelId: nivel.id });
      return this._p6Depois(v, true, "“" + v.nome + "” criada com o modelo de vista RA do tipo.");
    },
    /* PLANTA DE COBERTURA (Telhado paramétrico): a planta do nível pedido, com o modelo de vista RA de cobertura e a faixa pelo TOPO do modelo
       (o plano de corte acima do telhado: a planta mostra a volumetria de cima). topo = a cota absoluta mais alta (m). */
    criarPlantaCobertura: function (nivel, topo) {
      var M = this._p6Depois && this._p6(); if (!M || !nivel) return null;
      var elev = Number(nivel.elevacao) || 0, alto = isFinite(Number(topo)) ? Number(topo) - elev : 12;
      var v = M.criar("planta", { nome: "Planta de cobertura — " + nivel.nome, nivelId: nivel.id, modeloId: "ra-planta-cobertura", faixa: { sup: Math.round((alto + 1) * 100) / 100, corte: Math.round((alto + 0.5) * 100) / 100, inf: 0, prof: 0 } });
      return this._p6Depois(v, true, "“" + v.nome + "” criada: a planta olha o telhado de cima.");
    },
    criarDesenhoP6: function () {
      var M = this._p6(); if (!M) return null;
      var v = M.criar("desenho", { nome: "Vista de desenho" });
      this._p6Depois(v, true, "“" + v.nome + "” criada. Em Propriedades: Desenhar linhas.");
      try { M.armarPick(v.id, "linha"); } catch (e) {}
      return v;
    },
    /* DETALHE por retângulo (js/detalhecorte.js): ret = {x0,z0,x1,z1} na planta. Cria a vista em corte, as chamadas e a
       cota H num passo só. Devolve a vista (ou null, com o motivo na tela). */
    criarDetalheArea: function (idPlanta, ret, opc) {
      var M = this._p6(), d = this.def(idPlanta), DC = global.DetalheCorte, b = B();
      opc = opc || {};
      if (!M || !DC || !d || d.tipo !== "planta") { toast("O detalhe é marcado numa planta aberta.", "aviso"); return null; }
      /* o ISOMÉTRICO é o livre: giro, sistemas, corte das paredes e anotações que se refazem (js/detalheisoui.js) */
      if (opc.tipo === "iso" && global.DetalheIsoUI && global.DetalheIso) return global.DetalheIsoUI.criar(idPlanta, ret, opc);
      var st = null; try { st = b.editarEstado().estado; } catch (e0) { st = null; }
      if (!st) { toast("Abra um modelo primeiro.", "aviso"); return null; }
      var I = global.BimInst, FP = global.HidFichaPeca, AC = global.BimAcabamento, R = null;
      try { R = I ? I.rede(st, b.familiaAvaliar) : null; } catch (e1) { R = null; }
      var piso = d.nivel.y, teto = null;
      this.niveis().forEach(function (n) { if (n.y > piso + 0.5 && (teto === null || n.y < teto)) teto = n.y; });
      var ehIso = opc.tipo === "iso";
      var p = DC[ehIso ? "planejarIso" : "planejar"]({ estado: st, R: R, ret: ret, piso: piso, teto: teto === null ? piso + 3 : teto, olhar: opc.olhar, escala: opc.escala,
        loucas: this._loucasDe(st),
        fichaDe: function (uid) { try { return FP ? FP.montar(st, b.familiaAvaliar, R, uid, null) : null; } catch (e2) { return null; } },
        acabamento: function (q) { try { return AC && AC.ambienteNoPonto ? AC.ambienteNoPonto(st, q) : null; } catch (e3) { return null; } } });
      if (!p.ok) { toast(p.motivo, "aviso"); return null; }
      /* o corte e o isométrico do MESMO retângulo levam o mesmo número: "Detalhe 1" e "Detalhe 1 - Isométrico" */
      var n = M.proximoDetalhe(), vs = M.estado().vistas, sufixo = ehIso ? " - Isométrico" : "", usados = {};
      Object.keys(vs).forEach(function (k) { usados[String(vs[k].nome || "").toLowerCase()] = 1; });
      Object.keys(vs).some(function (k) {
        var q = vs[k]; if (!q.detalhe || !!q.iso === ehIso || !DC.mesmoRet(q.detRet, ret) || usados[("Detalhe " + q.numero + sufixo).toLowerCase()]) return false;
        n = q.numero; return true;
      });
      var v = M.criarDetalhe({ nome: "Detalhe " + n + sufixo, numero: String(n), marca: "D" + n, detalhe: true, detFrente: p.frente, detPiso: p.piso,
        detRet: { x0: ret.x0, z0: ret.z0, x1: ret.x1, z1: ret.z1 }, iso: ehIso ? p.iso : null,
        detAcabado: p.chamadas.some(function (c) { return c.uid === "piso"; }),
        nivelId: d.nivel.id, disciplina: "hidraulica", discExp: true, nivelDetalhe: "alto", escala: p.escala, semModelo: true,
        linha: p.linha, recorte: { ativo: true, visivel: false, x0: p.recorte.x0, y0: p.recorte.y0, x1: p.recorte.x1, y1: p.recorte.y1 } },
        function (vista) { return Bim2D.opsDoDetalhe(vista.id, p); });
      return this._p6Depois(v, true, "“" + v.nome + "” criada (1:" + v.escala + "): está no Navegador › Vistas de detalhe; arraste para a folha.");
    },
    _fotoDetalheIso: function (v, emLinhas) {
      var b = B(), q = v.iso, rc = v.recorte, st = null;
      var vazio = { ok: true, tipo: "corte", cortes: [], linhas: [], linhasIfc: [], info: {} };
      try { st = b.editarEstado().estado; } catch (e0) { st = null; }
      if (!st || !b.fotoIso || !rc) return vazio;
      /* isométrico LIVRE: a câmera, a caixa, as paredes e o quadro saem do modelo de AGORA (nada do que ficou guardado na vista) */
      var pl = null;
      if (q.param && global.DetalheIsoUI) {
        pl = global.DetalheIsoUI.plano(v);
        if (!pl || !pl.ok) { vazio.info.erroFoto = (pl && pl.motivo) || "sem plano"; vazio.area = { x0: rc.x0, y0: rc.y0, x1: rc.x1, y1: rc.y1 }; return vazio; }
        q = pl.iso; rc = pl.recorte;
      }
      if (!q.V) return vazio;
      var I = global.BimInst, cores = {}, loucas = this._loucasDe(st, !!pl).map(function (l) { return String(l.id); });
      Object.keys((I && I.SISTEMAS) || {}).forEach(function (k) { cores[k] = global.DetalheCorte.corCheia(I.SISTEMAS[k].cor); });
      var c = [(q.min[0] + q.max[0]) / 2, (q.min[1] + q.max[1]) / 2, (q.min[2] + q.max[2]) / 2];
      var dot = function (a) { return a[0] * c[0] + a[1] * c[1] + a[2] * c[2]; };
      var mm = (rc.x1 - rc.x0) / (v.escala || 10) * 1000;
      var det = { paredes: q.paredes, loucas: loucas, cores: cores };
      if (pl) { det.livre = true; det.sis = q.sis; det.tMin = q.tMin; det.tMax = q.tMax; det.pMin = q.pMin; det.pMax = q.pMax; det.contornos = pl.parCortes; }
      var r = b.fotoIso({ detalhe: det, R: q.R, U: q.U, V: q.V, T: c, uT: dot(q.R), vT: -dot(q.U),
        u0: rc.x0, u1: rc.x1, v0: rc.y0, v1: rc.y1, min: q.min, max: q.max, largura: Math.round(mm * 14), vetor: !!emLinhas });
      vazio.area = { x0: rc.x0, y0: rc.y0, x1: rc.x1, y1: rc.y1 };
      if (r && r.ok && r.url) vazio.instImagens = [{ x: rc.x0, y: rc.y0, w: rc.x1 - rc.x0, h: rc.y1 - rc.y0, ang: 0, href: r.url }];
      else vazio.info.erroFoto = (r && r.erro) || "sem foto";
      if (emLinhas && r && r.vetor) { vazio.linhas = r.vetor.map(function (q) { return q.seg; }); vazio.linhasIfc = r.vetor.map(function (q) { return q.ifc; }); vazio.linhasCor = r.vetor.map(function (q) { return q.cor; }); }
      /* no CAD o corte da parede também aparece (na foto ele é desenhado na cena) */
      if (emLinhas && pl && vazio.linhas.length) pl.parCortes.forEach(function (w) {
        var P0 = function (x, y, z) { var q0 = { x: x, y: y, z: z }; return [pl.cam.x(q0), pl.cam.y(q0)]; }, X = [w.x0, w.x1], Y = [w.y0, w.y1], Z = [w.z0, w.z1], seg = function (a, b) { vazio.linhas.push([a[0], a[1], b[0], b[1]]); vazio.linhasIfc.push("IFCWALL"); vazio.linhasCor.push(null); };
        Y.forEach(function (y) { Z.forEach(function (z) { seg(P0(X[0], y, z), P0(X[1], y, z)); }); });
        Y.forEach(function (y) { X.forEach(function (x) { seg(P0(x, y, Z[0]), P0(x, y, Z[1])); }); });
        X.forEach(function (x) { Z.forEach(function (z) { seg(P0(x, Y[0], z), P0(x, Y[1], z)); }); });
      });
      return vazio;
    },
    /* PARA O CAD: o detalhe isométrico na tela e no PDF é a foto da cena; no DXF ele sai em linhas, das mesmas peças da
       foto (o arquivo trazia só as chamadas, apontando para o nada). null = a vista não é um detalhe isométrico. */
    detalheEmLinhas: function (idVista) {
      var M = this._p6(), v = M ? M.estado().vistas[idVista] : null; if (!v || !v.iso) return null;
      var r = this._fotoDetalheIso(v, true); return r.linhas.length ? r : null;
    },
    /* a caixa no mundo de cada louça (bacia, lavatório, pia, tanque): o detalhe as faz caber e sabe o que elas escondem */
    /* comPia (só o detalhe isométrico): a pia de cozinha é "mobiliário" na biblioteca, mas tem ligação de esgoto — no isométrico ela é louça do sistema e precisa aparecer */
    _loucasDe: function (st, comPia) {
      var out = [], b = B(), NV = global.BimInstNivel, F = global.FamiliaUI;
      if (!b || !b.familiaAvaliar || !NV || !F || !F.biblioteca) return out;
      var cat = {}; try { F.biblioteca().forEach(function (f) { cat[f.id] = f.categoria; }); } catch (e0) { return out; }
      (st.familias || []).forEach(function (fi) {
        var aparelho = NV.classeDaCategoria(cat[fi.famId]) === "aparelho";
        if (!aparelho && !(comPia && cat[fi.famId] === "mobiliario")) return;
        var av = null; try { av = b.familiaAvaliar(fi.famId, fi.tipoId, fi.inst); } catch (e1) { av = null; }
        var c = av && av.caixa; if (!c || !isFinite(c.x0)) return;
        if (!aparelho && !(av.conectores && av.conectores.length)) return;
        var co = Math.cos(fi.rotY || 0), si = Math.sin(fi.rotY || 0), xs = [], zs = [];
        [[c.x0, c.z0], [c.x0, c.z1], [c.x1, c.z0], [c.x1, c.z1]].forEach(function (q) { xs.push(fi.x + q[0] * co + q[1] * si); zs.push(fi.z - q[0] * si + q[1] * co); });
        out.push({ id: fi.id, x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: fi.y + c.y0, y1: fi.y + c.y1, z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs), vazado: !aparelho });
      });
      return out;
    },
    /* as chamadas e a cota H do plano como anotações comuns (mover, editar, apagar, acrescentar) */
    opsDoDetalhe: function (idVista, p) {
      var A = global.BimAnotP7, ops = []; if (!A) return ops;
      var base = "an-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e5).toString(36), mm = p.escala / 1000, i = 0;
      (p.chamadas || []).forEach(function (c) {
        var r = A.opTexto({ id: base + "-" + (++i), vista: idVista, x: c.x, y: c.y, texto: c.texto, tipoTexto: "tdet", comLider: true, lx: c.ponto[0], ly: c.ponto[1], alinhH: c.lado === "esq" ? "Direita" : "Esquerda", cot: c.cot });
        if (r.ok) ops.push(r.op);
      });
      if (p.cotaH) {
        var xc = p.cotaH.x, xr = xc - 4 * mm;
        var rc = A.opCota({ id: base + "-" + (++i), vista: idVista, cota: "linear", orient: "v", refs: [{ x: xr, y: p.cotaH.yTopo }, { x: xr, y: p.cotaH.yBase }], off: xr - xc, prefixo: "H = " });
        if (rc.ok) ops.push(rc.op);
      }
      return ops;
    },
    /* CHAMADA DE DETALHE: a região (coordenadas da vista-mãe) vira uma vista em escala maior */
    criarChamada: function (idPai, ret, extra) {
      var M = this._p6(), pai = this.def(idPai); if (!M || !pai || pai.tipo === "desenho") return null;
      var n = Object.keys(M.estado().vistas).filter(function (k) { return M.estado().vistas[k].tipo === "chamada"; }).length + 1;
      /* o DETALHE por retângulo tem numeração própria e o mesmo nome "Detalhe N": pula os números que ele já usa */
      var deDet = {}; Object.keys(M.estado().vistas).forEach(function (k) { var q = M.estado().vistas[k]; if (q.detalhe) deDet[q.numero] = 1; });
      while (deDet[String(n)]) n++;
      var campos = { nome: "Detalhe " + n, paiId: idPai, ret: ret, numero: String(n) };
      if (extra && extra.forma === "circulo") { campos.forma = "circulo"; campos.circ = extra.circ; }   /* CHAMADA CIRCULAR */
      var v = M.criar("chamada", campos);
      return this._p6Depois(v, true, "“" + v.nome + "” criada (1:" + v.escala + "): a marca está em " + pai.nome + ".");
    }
  };

  global.Bim2D = Bim2D;
  if (typeof module !== "undefined" && module.exports) module.exports = Bim2D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
