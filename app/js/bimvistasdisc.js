/* =====================================================================
 * bimvistasdisc.js — PLANTAS POR DISCIPLINA, prontas em cada nível (motor PURO, ES5, Node-testável).
 *
 * Pedido do Rogério (02/12/2026): "para todas as disciplinas ter os presets ali, para o usuário já estar tudo configurado.
 * Sempre que eu criar um nível, ele já criar essas plantas também. Se o usuário quiser deletar, ele deleta."
 *
 * COMO FUNCIONA: para cada NÍVEL da obra × cada KIT desta lista existe uma vista de id FIXO ("d2v-auto-<kit>-<nível>") no
 * estado das vistas (js/bimmodelovista.js), já com tipo, disciplina, modelo de vista RA e visibilidade.
 *   · a vista que ninguém mexeu NÃO é gravada: nasce do nível toda vez que a obra abre. Por isso ela não engorda o arquivo,
 *     não marca o projeto como alterado, acompanha o nome do nível e some com o nível apagado;
 *   · mexeu (Propriedades, V/G, nome, recorte), ela passa a ser gravada como qualquer vista;
 *   · EXCLUÍDA, o id fica em `auto.fora` e ela não volta (Ctrl+Z desfaz);
 *   · o projeto pode desligar um kit inteiro (`auto.desl`, Organizar navegador);
 *   · quem já tinha feito à mão a planta de forro ou a estrutural de um nível não ganha outra igual.
 * A planta nativa do nível ("Planta baixa — X", d2p-) continua sendo a Planta de piso.
 *
 * CONSTRUIR E DEMOLIR (kit "cd"): convenção de reforma (a construir vermelho, a demolir amarelo tracejado, existente cinza),
 * com todas as fases à vista, e as ANOTAÇÕES e cotas da planta nativa do mesmo nível (raizAnotacao): as mesmas medidas da
 * planta executiva, sem refazer nada.
 *
 * Teste: node tools/test-bimvistasdisc.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  var OCULTO = { visivel: false }, MEIO = { meioTom: true };
  /* vg([categorias], sobreposição, [categorias], sobreposição, …) */
  function vg() {
    var o = {};
    for (var i = 0; i + 1 < arguments.length; i += 2) { var ov = arguments[i + 1]; arr(arguments[i]).forEach(function (c) { o[c] = clone(ov); }); }
    return o;
  }
  var HIDRO = ["OST_PipeCurves", "OST_PipeFitting", "OST_PipeAccessory"];
  var ELETR = ["OST_Conduit", "OST_CableTray", "OST_CableTrayFitting", "OST_ConduitFitting", "OST_ElectricalFixtures", "OST_ElectricalEquipment"];
  var CLIMA = ["OST_DuctCurves", "OST_DuctFitting", "OST_DuctTerminal"];
  var MOVEIS = ["OST_Furniture", "OST_FurnitureSystems", "OST_Casework", "OST_Entourage"];
  var EQUIP = ["OST_GenericModel", "OST_PlumbingFixtures", "OST_PlumbingEquipment", "OST_MechanicalEquipment"];
  var VEDA = ["OST_Walls", "OST_Doors", "OST_Windows"];

  /* a ORDEM é a do Navegador. `disc` = a disciplina da fita (licença: BimPrevia.disciplina); `discVista` = o campo Disciplina da vista */
  var KITS = [
    { id: "arquitetura", grupo: "Plantas de arquitetura", nome: "Planta de arquitetura", tipo: "planta", modelo: "ra-planta-arquitetura", disc: "civil", discVista: "arquitetura", icone: "planta", raiz: true,
      vg: vg(HIDRO, OCULTO, ELETR, OCULTO, CLIMA, OCULTO) },
    /* PAGINAÇÃO DE PISO (20/12/2026, caderno executivo): a planta de piso do nível com as peças em cinza, o rodapé laranja e as setas de início.
       Só ela, a Arquitetônica e o Caderno mostram a paginação (js/bimestilovista.js); mobiliário e instalações saem para o piso aparecer. */
    { id: "piso", grupo: "Plantas de paginação de piso", nome: "Planta de paginação de piso", tipo: "planta", modelo: "ra-planta-piso", disc: "civil", discVista: "arquitetura", icone: "planta", raiz: true,
      vg: vg(HIDRO, OCULTO, ELETR, OCULTO, CLIMA, OCULTO, MOVEIS, OCULTO, EQUIP, OCULTO) },
    { id: "cd", grupo: "Plantas de construir e demolir", nome: "Planta de construir e demolir", tipo: "planta", modelo: "ra-planta-construir-demolir", disc: "civil", discVista: "arquitetura", icone: "construirDemolir", raiz: true,
      vg: vg(HIDRO, OCULTO, ELETR, OCULTO, CLIMA, OCULTO, MOVEIS, MEIO, EQUIP, MEIO) },
    { id: "forro", grupo: "Plantas de forro", nome: "Planta de forro", tipo: "forro", modelo: "ra-planta-forro", disc: "civil", discVista: "arquitetura", icone: "planta" },
    { id: "estrutural", grupo: "Plantas estruturais", nome: "Planta estrutural", tipo: "estrutural", modelo: "ra-planta-estrutural", disc: "estrutura", discVista: "estrutural", icone: "estrutura" },
    { id: "metalica", grupo: "Plantas de estrutura metálica", nome: "Planta de estrutura metálica", tipo: "planta", modelo: "ra-planta-metalica", disc: "metalica", discVista: "estrutural", icone: "guindaste",
      vg: vg(HIDRO, OCULTO, ELETR, OCULTO, CLIMA, OCULTO, MOVEIS, OCULTO, VEDA, MEIO) },
    { id: "madeira", grupo: "Plantas de estrutura de madeira", nome: "Planta de estrutura de madeira", tipo: "planta", modelo: "ra-planta-madeira", disc: "marcenaria", discVista: "estrutural", icone: "estrutura",
      vg: vg(HIDRO, OCULTO, ELETR, OCULTO, CLIMA, OCULTO, MOVEIS, OCULTO, VEDA, MEIO) },
    { id: "hidro", grupo: "Plantas hidrossanitárias", nome: "Planta hidrossanitária", tipo: "planta", modelo: "ra-planta-hidro", disc: "hidraulica", discVista: "hidraulica", icone: "link",
      vg: vg(ELETR, OCULTO, CLIMA, OCULTO, MOVEIS, OCULTO, VEDA, MEIO) },   /* ⚠ 15/12/2026 template hidro do Revit: arquitetura (parede, porta, janela) em MEIO-TOM, mobiliário DESLIGADO, louça e tubo normais */
    { id: "eletrica", grupo: "Plantas elétricas", nome: "Planta elétrica", tipo: "planta", modelo: "ra-planta-eletrica", disc: "eletrica", discVista: "eletrica", icone: "vento",
      vg: vg(HIDRO, OCULTO, CLIMA, OCULTO, MOVEIS, MEIO) },
    { id: "clima", grupo: "Plantas de climatização", nome: "Planta de climatização", tipo: "planta", modelo: "ra-planta-climatizacao", disc: "hidraulica", discVista: "mecanica", icone: "vento",
      vg: vg(HIDRO, OCULTO, ELETR, OCULTO, MOVEIS, MEIO) }
  ];
  var POR_ID = {}, POR_MODELO = {};
  KITS.forEach(function (k) { POR_ID[k.id] = k; if (k.tipo === "planta") POR_MODELO[k.modelo] = k; });

  /* os MODELOS DE VISTA RA dos kits (entram no js/bimmodelovista.js MODELOS_RA). Travam a disciplina e o estilo visual (e a convenção e o
     filtro de fase na Construir e demolir); a escala, o V/G e a faixa ficam da vista: cada projeto ajusta sem largar o modelo. */
  function modelos() {
    var out = {};
    KITS.forEach(function (k) {
      if (k.tipo !== "planta") return;
      var m = { id: k.modelo, nome: k.nome + " RA", tipoVista: "planta", ra: true, campos: { disciplina: true, estiloVisual: true }, valores: { disciplina: k.discVista, estiloVisual: "linhasOcultas" } };
      if (k.id === "cd") { m.campos.convencao = true; m.campos.filtroFase = true; m.valores.convencao = "reforma"; m.valores.filtroFase = "tudo"; }
      out[k.modelo] = m;
    });
    return out;
  }

  var RE_AUTO = /^d2v-auto-([a-z]+)-(.+)$/;
  function chave(nivelId) { return txt(nivelId).replace(/[^\w-]/g, "_"); }

  var BimVistasDisc = {
    KITS: KITS,
    modelos: modelos,
    kit: function (id) { return POR_ID[id] || null; },
    idAuto: function (kitId, nivelId) { return "d2v-auto-" + kitId + "-" + chave(nivelId); },
    ehAuto: function (id) { return RE_AUTO.test(txt(id)); },
    kitDoId: function (id) { var m = RE_AUTO.exec(txt(id)); return m && POR_ID[m[1]] ? m[1] : null; },
    /* o kit de uma vista: a automática pelo id; a feita à mão, pelo modelo de vista ligado */
    kitDaVista: function (id, v) {
      var m = v && POR_MODELO[v.modeloId]; if (m) return m.id;
      var k = POR_ID[this.kitDoId(id)]; if (!k || (v && (v.tipo !== k.tipo || (v.modeloId && v.modeloId !== k.modelo)))) return null;   /* trocou de tipo ou de modelo: sai do grupo da disciplina */
      return k.id;
    },
    /* a planta de piso nativa do nível (js/bim2dui.js idPlanta) */
    idNativa: function (nivelId) { return "d2p-" + chave(nivelId); },
    /* a vista cujas anotações esta usa (arquitetura e construir/demolir: as da planta nativa do nível); null = as dela */
    raizAnotacao: function (id, v) { var k = this.ehAuto(id) ? POR_ID[this.kitDaVista(id, v)] : null; return k && k.raiz && v && v.nivelId != null ? this.idNativa(v.nivelId) : null; },

    /* `auto` do estado das vistas, conferido: { fora: {id:1}, desl: {kit:1}, folhasCD: {"01/4":1} } — só mapas (a nuvem recusa lista em lista) */
    normAuto: function (a) {
      a = obj(a); var o = { fora: {}, desl: {}, folhasCD: {} };
      Object.keys(obj(a.fora)).forEach(function (k) { if (RE_AUTO.test(k) && a.fora[k]) o.fora[k] = 1; });
      Object.keys(obj(a.desl)).forEach(function (k) { if (POR_ID[k] && a.desl[k]) o.desl[k] = 1; });
      Object.keys(obj(a.folhasCD)).forEach(function (k) { if (k && a.folhasCD[k]) o.folhasCD[txt(k).slice(0, 40)] = 1; });
      return o;
    },
    vazio: function (a) { return !Object.keys(obj(a && a.fora)).length && !Object.keys(obj(a && a.desl)).length && !Object.keys(obj(a && a.folhasCD)).length; },

    /* a vista automática de um kit num nível (o "molde"): `norm` = BimModeloVista.normVista; ctx = { escala } */
    molde: function (kit, nivel, norm, ctx) {
      ctx = ctx || {};
      var v = { id: this.idAuto(kit.id, nivel.id), tipo: kit.tipo, nome: kit.nome + " — " + txt(nivel.nome), nivelId: txt(nivel.id), disciplina: kit.discVista, discExp: true, modeloId: kit.modelo,
                nivelDetalhe: "medio", estiloVisual: "linhasOcultas", vg: clone(kit.vg || {}), escala: ctx.escala > 0 ? ctx.escala : 50 };
      return norm(v);   /* a convenção e o filtro de fase da construir e demolir vêm do MODELO ligado: trocar o modelo ou o tipo tira a convenção */
    },
    /* quem já tinha feito à mão a planta daquele tipo naquele nível (forro, estrutural) ANTES deste recurso não ganha outra. ⚠ Só as de antes: a cópia ou a planta
       criada depois não pode tirar a automática (o "Duplicar" sumia com a mãe, com a dependente e com o quadro da folha). A hora da criação está no id (d2v-<base36>). */
    CORTE: Date.UTC(2026, 11, 2, 22, 0, 0),
    _jaTem: function (vistas, kit, nivelId) {
      if (kit.tipo === "planta") return false;
      var corte = this.CORTE;
      return Object.keys(vistas).some(function (k) { var v = vistas[k], t = /^d2v-[0-9a-z]{8}/.test(k) ? parseInt(k.slice(4, 12), 36) : Infinity; return v && !RE_AUTO.test(k) && !(t >= corte) && !v.depId && v.tipo === kit.tipo && txt(v.nivelId) === txt(nivelId) && v.modeloId !== "ra-planta-fundacao"; });
    },
    /* completar(p6, niveis, norm, ctx): põe no estado EM MEMÓRIA as vistas automáticas que faltam, refaz as que ninguém mexeu (nível renomeado,
       escala da nativa) e tira as de nível que não existe mais. Devolve { n: criadas, tirou }.
       ctx = { escalaDe(nivelId), nomes: [nomes em uso] }. A licença e o kit desligado só escondem do Navegador (some na lista, não na folha que a usa). */
    completar: function (p6, niveis, norm, ctx) {
      var self = this, r = { n: 0, tirou: 0 };
      if (!p6 || !p6.vistas || !arr(niveis).length) return r;
      ctx = ctx || {};
      var ger = this._ger(p6), a = p6.auto || (p6.auto = this.normAuto(null)), quero = {}, nomes = {};
      Object.keys(p6.vistas).forEach(function (k) { if (!RE_AUTO.test(k) || !self.limpa(p6, k)) nomes[txt(p6.vistas[k].nome).toLowerCase()] = 1; });
      arr(ctx.nomes).forEach(function (n) { nomes[txt(n).toLowerCase()] = 1; });
      KITS.forEach(function (kit) {
        arr(niveis).forEach(function (nv) {
          if (!nv || nv.id == null) return;
          var id = self.idAuto(kit.id, nv.id); if (a.fora[id]) return;
          var at = p6.vistas[id];
          if (at && !self.limpa(p6, id)) { quero[id] = 1; return; }   /* mexida: é do usuário */
          if (self._jaTem(p6.vistas, kit, nv.id)) return;
          quero[id] = 1;
          var m = self.molde(kit, nv, norm, { escala: ctx.escalaDe ? ctx.escalaDe(nv.id) : 0 }), base = m.nome, i = 1;
          while (nomes[m.nome.toLowerCase()]) m.nome = base + " (" + (++i) + ")";   /* dois níveis com o mesmo nome, ou nome já usado à mão */
          nomes[m.nome.toLowerCase()] = 1;
          var js = JSON.stringify(m);
          if (!at) r.n++;
          if (!at || ger[id] !== js) { p6.vistas[id] = m; ger[id] = js; }
        });
      });
      Object.keys(ger).forEach(function (id) {
        if (quero[id]) return;
        if (p6.vistas[id] && self.limpa(p6, id)) { delete p6.vistas[id]; r.tirou++; }
        delete ger[id];
      });
      return r;
    },
    /* o que foi gerado (id → JSON do molde) fica preso ao objeto do estado, fora do que se grava */
    _ger: function (p6) {
      if (!p6._autoGer) Object.defineProperty(p6, "_autoGer", { value: {}, enumerable: false, configurable: true, writable: true });
      return p6._autoGer;
    },
    /* a vista automática está como nasceu? (não vai para o arquivo) */
    limpa: function (p6, id) { var g = p6 && p6._autoGer ? p6._autoGer[id] : null; return !!g && !!p6.vistas[id] && JSON.stringify(p6.vistas[id]) === g; },
    /* o estado que se GRAVA: sem as automáticas limpas e sem o `auto` vazio */
    paraGravar: function (p6) {
      var self = this, o = {};
      Object.keys(p6).forEach(function (k) { o[k] = p6[k]; });
      o.vistas = {};
      Object.keys(obj(p6.vistas)).forEach(function (k) { if (!(RE_AUTO.test(k) && self.limpa(p6, k))) o.vistas[k] = p6.vistas[k]; });
      if (this.vazio(p6.auto)) delete o.auto;
      return o;
    },
    /* liga o toJSON (não enumerável): JSON.stringify do estado, em qualquer lugar, sai sem as automáticas limpas */
    ligarGravar: function (p6) {
      var self = this;
      Object.defineProperty(p6, "toJSON", { value: function () { return self.paraGravar(this); }, enumerable: false, configurable: true, writable: true });
      return p6;
    },
    /* excluir / desfazer a exclusão */
    marcarFora: function (p6, id, fora) {
      if (!RE_AUTO.test(txt(id))) return false;
      var a = p6.auto || (p6.auto = this.normAuto(null));
      if (fora) a.fora[id] = 1; else delete a.fora[id];
      return true;
    },

    /* ------------------------------------------------ a FOLHA Construir e Demolir (puro) */
    /* o número da cópia: "01/4" → o próximo NN livre ("05/5" quando 02/4…04/4 estão em uso); "A-03" → "A-04" (o de sempre, com `prox`) */
    numeroCopia: function (numero, usados, prox) {
      var m = /^(\d+)\/(\d+)$/.exec(txt(numero).trim());
      if (!m) return prox ? prox() : "";
      var w = m[1].length, ws = m[2].length, tot = parseInt(m[2], 10), emUso = {};
      arr(usados).forEach(function (u) { var q = /^(\d+)\/\d+$/.exec(txt(u).trim()); if (q) emUso[parseInt(q[1], 10)] = 1; });
      function p(n, l) { return ("000000" + n).slice(-Math.max(l, txt(n).length)); }
      for (var n = parseInt(m[1], 10) + 1; n < 1000; n++) if (!emUso[n]) return p(n, w) + "/" + p(Math.max(tot, n), ws);
      return "";
    },
    /* a folha nova a partir da folha `f` (clonada): as plantas, os cortes e as elevações na convenção; a vista 3D, o texto e a tabela seguem */
    folhaConstruirDemolir: function (f, opc) {
      opc = opc || {};
      var n = clone(f), q = 0;
      arr(n.blocos).forEach(function (b) { if (b && b.tipo === "viewport" && !/^d3:/.test(txt(b.vistaId))) { b.convencao = "reforma"; q++; } });
      n.conteudo = opc.nome || ("Construir e Demolir" + (n.conteudo ? " - " + n.conteudo : ""));
      n.auto = ""; n.cdDe = txt(f.id);   /* de que folha esta cópia saiu: o pedido do arquivo não a repete */
      return { folha: n, vistas: q };
    },
    /* a legenda da folha: só as situações que existem no modelo. conv = Desenho2D.CONV_REFORMA; n = { novo, demolido, existente } (contagens) */
    blocoLegenda: function (conv, n, x, y, w) {
      n = n || {};
      var it = [["novo", n.novo], ["demolido", n.demolido], ["existente", n.existente]].filter(function (p) { return p[1] > 0 && conv && conv[p[0]]; });
      if (!it.length) return null;
      return { tipo: "tabela", x: x, y: y, w: w, h: (it.length + 1) * 5, titulo: "LEGENDA", cabecalho: ["Construir e demolir"],
        linhas: it.map(function (p) { return [conv[p[0]].rotulo]; }),
        amostras: it.map(function (p) { var c = conv[p[0]]; return { cor: c.cor, fill: c.fill, hachura: null, tracejado: !!c.tracejado }; }) };
    }
  };

  global.BimVistasDisc = BimVistasDisc;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVistasDisc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
