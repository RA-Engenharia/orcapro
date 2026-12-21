/* =====================================================================
 * bimestilovista.js — O ESTILO DA VISTA (motor PURO, ES5, Node-testável).
 *
 * Necessidade (20/12/2026): era cansativo abrir a planta arquitetônica de cada nível, depois a de piso de cada nível, a do hidro de
 * cada nível. O desejado é abrir a planta baixa e, no filtro da barra de status, escolher o estilo: planta piso, caderno executivo, projeto executivo,
 * construir e demolir, hidrossanitário, elétrica… e a vista muda na hora. No corte também: corte executivo, corte hidro etc.
 *
 * O ESTILO é UM parâmetro da vista (v.estilo) que resume o que antes eram vários: o MODELO DE VISTA (modeloId), a disciplina, o V/G de
 * cada kit (js/bimvistasdisc.js) e, agora, o jeito de DESENHAR (cota vermelha do caderno, parede só com linha de camada, etiqueta do
 * ambiente com os códigos de acabamento, paginação de piso em cinza). Trocar o estilo regrava esses campos na vista aberta
 * (BimModeloVista.mudarEstilo, UMA op "vistaAjuste": Ctrl+Z volta). As vistas automáticas por kit continuam existindo.
 *
 * ⚠ A PAGINAÇÃO DE PISO só aparece nos estilos Arquitetônica, Paginação de piso e Caderno executivo ("polui o projeto"). Em qualquer
 * outra vista fica escondida. A vista pode sobrepor o padrão do estilo com o V/G: a chave "OST_PisoPaginacao" (visível true/false).
 *
 * Os parâmetros de DESENHO (cam/etq/cota/piso) moram no js/desenho2d.js (ESTILOS_VISTA), que é quem desenha e roda sem o BIM; aqui só
 * o que é da vista (nome, modelo, disciplina, V/G, paginação).
 *
 * Teste: node tools/test-bimestilovista.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function VD() { return dep("BimVistasDisc", "./bimvistasdisc.js"); }
  function D2() { return dep("Desenho2D", "./desenho2d.js"); }

  var CHAVE_PAG = "OST_PisoPaginacao";   /* a categoria "virtual" do V/G: a paginação de piso */
  var OCULTO = { visivel: false }, MEIO = { meioTom: true };
  /* vgDe([[categorias, sobreposição], …]) */
  function vgDe(pares) {
    var o = {};
    pares.forEach(function (p) { arr(p[0]).forEach(function (c) { o[c] = clone(p[1]); }); });
    return o;
  }
  var HIDRO = ["OST_PipeCurves", "OST_PipeFitting", "OST_PipeAccessory"];
  var ELETR = ["OST_Conduit", "OST_CableTray", "OST_CableTrayFitting", "OST_ConduitFitting", "OST_ElectricalFixtures", "OST_ElectricalEquipment"];
  var CLIMA = ["OST_DuctCurves", "OST_DuctFitting", "OST_DuctTerminal"];
  var MOVEIS = ["OST_Furniture", "OST_FurnitureSystems", "OST_Casework", "OST_Entourage"];
  var EQUIP = ["OST_GenericModel", "OST_PlumbingFixtures", "OST_PlumbingEquipment", "OST_MechanicalEquipment"];
  var VEDA = ["OST_Walls", "OST_Doors", "OST_Windows"];
  var VG_ARQ = vgDe([[HIDRO, OCULTO], [ELETR, OCULTO], [CLIMA, OCULTO]]);

  /* PLANTA: `kit` = o kit de js/bimvistasdisc.js (modelo, disciplina e V/G vêm dele); sem kit, o estilo define os seus.
     `pag` = a paginação de piso aparece por padrão neste estilo. */
  var PLANTA = [
    { id: "arq", rotulo: "Arquitetônica", kit: "arquitetura", pag: false },   /* 21/12/2026: a Arquitetônica é só arquitetura — a paginação vive na "Paginação de piso" (e no Caderno) */
    { id: "piso", rotulo: "Paginação de piso", kit: "piso", pag: true },
    { id: "caderno", rotulo: "Caderno executivo", tipo: "planta", modelo: "ra-planta-caderno", nome: "Planta do caderno executivo RA", disc: "arquitetura", vg: VG_ARQ, pag: true },
    { id: "exec", rotulo: "Projeto executivo", tipo: "planta", modelo: "ra-planta-executivo", nome: "Planta do projeto executivo RA", disc: "arquitetura", vg: VG_ARQ, pag: false },
    { id: "cd", rotulo: "Construir e demolir", kit: "cd", pag: false },
    { id: "forro", rotulo: "Forro", kit: "forro", pag: false },
    { id: "estrutural", rotulo: "Estrutural", kit: "estrutural", pag: false },
    { id: "hidro", rotulo: "Hidrossanitário", kit: "hidro", pag: false },
    { id: "eletrica", rotulo: "Elétrica", kit: "eletrica", pag: false },
    { id: "clima", rotulo: "Climatização", kit: "clima", pag: false }
  ];
  /* CORTE / ELEVAÇÃO: o modelo de vista (tipoVista corte) de cada estilo */
  var CORTE = [
    { id: "corte-exec", rotulo: "Corte executivo", tipo: "corte", modelo: "ra-corte-exec", nome: "Corte executivo RA", disc: "arquitetura", vg: VG_ARQ },
    { id: "corte-arq", rotulo: "Corte arquitetônico", tipo: "corte", modelo: "ra-corte", disc: "arquitetura", vg: {} },
    { id: "corte-hidro", rotulo: "Hidrossanitário", tipo: "corte", modelo: "ra-corte-hidro", nome: "Corte hidrossanitário RA", disc: "hidraulica", vg: vgDe([[ELETR, OCULTO], [CLIMA, OCULTO], [MOVEIS, OCULTO], [VEDA, MEIO]]) },
    { id: "corte-eletrica", rotulo: "Elétrica", tipo: "corte", modelo: "ra-corte-eletrica", nome: "Corte elétrico RA", disc: "eletrica", vg: vgDe([[HIDRO, OCULTO], [CLIMA, OCULTO], [MOVEIS, MEIO]]) },
    { id: "corte-estrutural", rotulo: "Estrutural", tipo: "corte", modelo: "ra-corte-estrutural", nome: "Corte estrutural RA", disc: "estrutural", vg: vgDe([[HIDRO, OCULTO], [ELETR, OCULTO], [CLIMA, OCULTO], [MOVEIS, OCULTO], [["OST_Doors", "OST_Windows"], OCULTO], [["OST_Walls"], MEIO]]) }
  ];
  /* ⚠ ARQUITETURA PURA (21/12/2026): nestes estilos a planta NÃO mostra hidrossanitário, elétrica nem climatização — nem o tubo, nem a seta de
     escoamento, o "CF +0,33", o "ø100 i=1,0%", o "TQ-1", nem a luminária e o ponto de forro. O dado fica no modelo; só não se desenha. O V/G gravado na vista NÃO
     basta (vista antiga guarda o kit antigo, e a seta/os rótulos de instalação não passam por ele): o filtro vale pelo estilo, a cada desenho. */
  var SO_ARQ = { arq: 1, piso: 1, caderno: 1, cd: 1, exec: 1 };   /* exec (21/12/2026): o projeto executivo de arquitetura também sai sem instalações */
  var VG_NAO_ARQ = vgDe([[HIDRO.concat(ELETR, CLIMA, ["OST_LightingFixtures", "OST_LightingDevices"]), OCULTO]]);
  var TODOS = PLANTA.concat(CORTE), POR_ID = {};
  TODOS.forEach(function (s) { POR_ID[s.id] = s; });
  var PLANTAS_T = { planta: 1, forro: 1, estrutural: 1 }, CORTES_T = { corte: 1, elevacao: 1 };
  /* ⚠ MESMA REGRA NA GRAVAÇÃO E NA LEITURA (revisão 20/12/2026): aplicar() aceita um estilo de CORTE numa ELEVAÇÃO (a família é a mesma: CORTES_T), mas estiloDe() exigia
     o tipo IGUAL — "aplicar hidro na elevação" devolvia true e a leitura do estilo devolvia null (o seletor voltava a "outro modelo"). Os dois passam por aqui. */
  function mesmoTipo(tEstilo, tVista) { return tEstilo === tVista || !!(CORTES_T[tEstilo] && CORTES_T[tVista]); }

  /* o estilo resolvido: { id, rotulo, tipo, modelo, disc, vg, pag, kit } (o kit empresta modelo, disciplina e V/G) */
  function resolver(s) {
    if (!s) return null;
    var o = { id: s.id, rotulo: s.rotulo, kit: s.kit || null, pag: !!s.pag, tipo: s.tipo, modelo: s.modelo, nome: s.nome, disc: s.disc, vg: clone(s.vg || {}) };
    if (s.kit) {
      var D = VD(), k = D && D.kit ? D.kit(s.kit) : null;
      if (!k) return null;
      o.tipo = k.tipo; o.modelo = k.modelo; o.nome = k.nome; o.disc = k.discVista; o.vg = clone(k.vg || {});
    }
    return o;
  }

  /* os MODELOS DE VISTA dos estilos que não são kit (entram no MODELOS_RA do js/bimmodelovista.js). Travam disciplina e estilo visual;
     escala, V/G e faixa ficam da vista (cada projeto ajusta sem largar o modelo) — como nos kits. */
  function modelos() {
    var out = {};
    TODOS.forEach(function (s) {
      if (s.kit || !s.modelo || s.modelo === "ra-corte") return;
      out[s.modelo] = { id: s.modelo, nome: s.nome, tipoVista: s.tipo, ra: true, campos: { disciplina: true, estiloVisual: true },
        valores: { disciplina: s.disc, estiloVisual: "linhasOcultas" } };
    });
    return out;
  }

  var BimEstiloVista = {
    PLANTA: PLANTA, CORTE: CORTE, CHAVE_PAG: CHAVE_PAG, modelos: modelos,
    estilo: function (id) { return resolver(POR_ID[id]); },
    /* a lista do seletor para uma vista (por tipo): [{ id, rotulo }] */
    opcoes: function (v) {
      var t = obj(v).tipo, L = PLANTAS_T[t] ? PLANTA : CORTES_T[t] ? CORTE : [];
      return L.map(function (s) { return { id: s.id, rotulo: s.rotulo }; });
    },
    /* o estilo que a vista É: o gravado (se o modelo de vista ainda é o dele) ou o que o modelo de vista diz; planta sem modelo = Arquitetônica */
    estiloDe: function (v) {
      v = obj(v); var t = v.tipo, L = PLANTAS_T[t] ? PLANTA : CORTES_T[t] ? CORTE : null; if (!L) return null;
      var g = POR_ID[v.estilo], r = g ? resolver(g) : null;
      if (r && (!v.modeloId || v.modeloId === r.modelo) && mesmoTipo(r.tipo, t)) return r.id;
      if (v.modeloId) for (var i = 0; i < L.length; i++) { var q = resolver(L[i]); if (q && q.modelo === v.modeloId && mesmoTipo(q.tipo, t)) return q.id; }
      if (t === "planta") return v.modeloId ? null : "arq";   /* com um modelo de vista que não é de estilo (cobertura, do usuário…): sem estilo */
      if (t === "forro") return "forro";
      if (t === "estrutural") return v.modeloId && v.modeloId !== "ra-planta-estrutural" ? null : "estrutural";
      return v.modeloId ? null : "corte-arq";
    },
    /* a paginação de piso aparece nesta vista? O V/G da vista (OST_PisoPaginacao) manda; sem ele, o padrão do estilo */
    paginacaoVisivel: function (v) {
      v = obj(v); var ov = obj(obj(v.vg)[CHAVE_PAG]);
      if (ov.visivel === true || ov.visivel === false) return ov.visivel;
      var id = this.estiloDe(v), s = id ? POR_ID[id] : null;
      return !!(s && s.pag);
    },
    /* aplica o estilo na vista (muta v): modelo, disciplina, V/G do estilo e, se preciso, o tipo da planta (forro/estrutural olham outros planos).
       ctx = { faixaPadrao: { planta, forro, estrutural } }. Devolve true quando mudou algo. */
    aplicar: function (v, estiloId, ctx) {
      var s = resolver(POR_ID[estiloId]); if (!v || !s) return false;
      var t = v.tipo, mesmaFamilia = (PLANTAS_T[t] && PLANTAS_T[s.tipo]) || mesmoTipo(s.tipo, t);
      if (!mesmaFamilia) return false;
      var antes = JSON.stringify([v.estilo, v.modeloId, v.disciplina, v.vg, v.tipo, v.convencao, v.faixa]);
      if (PLANTAS_T[t] && s.tipo !== t) {
        v.tipo = s.tipo;
        var fp = ctx && ctx.faixaPadrao && ctx.faixaPadrao[s.tipo]; if (fp) v.faixa = clone(fp);
      }
      v.estilo = s.id; v.modeloId = s.modelo; v.disciplina = s.disc; v.discExp = true;
      v.vg = clone(s.vg || {});
      delete v.convencao;   /* a de construir e demolir vem do modelo de vista do kit (travada); os outros estilos não têm convenção */
      return JSON.stringify([v.estilo, v.modeloId, v.disciplina, v.vg, v.tipo, v.convencao, v.faixa]) !== antes;
    },
    /* a vista (com estilo gravado) é de arquitetura pura? Então instalações, elétrica e clima não se desenham */
    soArquitetura: function (v) { v = obj(v); if (!txt(v.estilo)) return false; var id = this.estiloDe(v); return !!(id && SO_ARQ[id]); },
    /* as categorias que somem do V/G nesses estilos (null = não se aplica) */
    vgSoArquitetura: function (v) { return this.soArquitetura(v) ? clone(VG_NAO_ARQ) : null; },
    /* o que o desenho precisa saber do estilo: o nome que o js/desenho2d.js entende (ESTILOS_VISTA) */
    paraDesenho: function (v) {
      var id = this.estiloDe(v), D = D2();
      return id && D && D.ESTILOS_VISTA && D.ESTILOS_VISTA[id] ? id : "";
    }
  };

  global.BimEstiloVista = BimEstiloVista;
  if (typeof module !== "undefined" && module.exports) module.exports = BimEstiloVista;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
