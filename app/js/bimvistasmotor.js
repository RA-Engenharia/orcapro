/* =====================================================================
 * bimvistasmotor.js — o MOTOR PURO da gerência de vistas (frente C da noite
 * de 30/11 → 01/12/2026): o que o Navegador das vistas, o V/G completo, o
 * editor de modelos de vista, os estilos de objeto do projeto e a fase por
 * vista precisam decidir, SEM tela. A tela (js/bimvistasui.js) só chama isto
 * e põe o resultado numa op desfazível (BimModeloVista.mutar).
 *
 * Opera sobre o estado das vistas (BimModeloVista.estado(): { vistas, modelos,
 * estilosObj }) e muda o que recebe — quem chama envolve em `mutar` para o
 * Ctrl+Z. Nada aqui lê DOM, localStorage ou o editor.
 *
 *   C1  duplicar(estado, origem, modo, novoId, opc)  Duplicar · Com detalhes · Como dependente
 *       podeExcluir / idsDaExclusao                  a última planta do nível e a vista aberta não saem
 *   C3  linhaVG(catId, ef, estilos)                  a linha do V/G com a ORIGEM de cada valor (RA · projeto · vista)
 *   C4  modelos: criar, duplicar, renomear, excluir (com substituto), editar, aplicar a várias vistas
 *   C5  estilos de objeto do projeto: definir, redefinir para RA, efetivo por categoria e subcategoria
 *   C6  faseDaVista                                  a fase da vista (própria) ou a do aparelho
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
  function M() { return dep("BimModeloVista", "./bimmodelovista.js"); }
  var PLANTAS = { planta: 1, forro: 1, estrutural: 1 };

  var MODOS_DUP = { so: "Duplicar", detalhes: "Duplicar com detalhes", dependente: "Duplicar como dependente" };

  var BimVistasMotor = {
    MODOS_DUP: MODOS_DUP,

    /* ============================================================ C1 — duplicar em 3 modos */
    /* nome "… Cópia 1" (ou "… Dependente 1") sem repetir entre as vistas e as nativas */
    _nomeCopia: function (estado, base, sufixo, extras) {
      var usados = {};
      Object.keys(obj(estado && estado.vistas)).forEach(function (k) { usados[txt(estado.vistas[k].nome).toLowerCase()] = 1; });
      arr(extras).forEach(function (x) { usados[txt(x).toLowerCase()] = 1; });
      var n = 1, nome = base + " " + sufixo + " " + n;
      while (usados[nome.toLowerCase()]) nome = base + " " + sufixo + " " + (++n);
      return nome;
    },
    /* duplicar(estado, origem, modo, novoId, opc)
         origem = a vista-objeto (já com id), modo = so | detalhes | dependente
         opc = { extras: [nomes nativos], anotacoes: [itens anot2d da vista MÃE], novoIdAnot: fn(i) → id }
       → { ok, vista, opsAnot: [ops "anot2d" copiadas] } — NÃO grava no estado (quem chama põe em estado.vistas dentro do mutar).
       Duplicar = só a vista (parâmetros e V/G próprios, SEM anotação 2D).
       Com detalhes = a vista + uma CÓPIA de cada anotação 2D (cotas, textos, linhas… ganham id novo e a vista nova).
       Como dependente = vista que SEGUE a mãe (V/G, escala, recorte, anotações: BimModeloVista.efetivo) e é rotulada "Dependente de X". */
    duplicar: function (estado, origem, modo, novoId, opc) {
      opc = opc || {};
      var Mv = M();
      if (!MODOS_DUP[modo]) return { ok: false, erro: "Modo de duplicação desconhecido." };
      if (!origem || !origem.id) return { ok: false, erro: "Vista de origem não encontrada." };
      var mae = origem;
      if (modo === "dependente") {
        /* dependente de dependente não existe: a nova segue a MÃE da origem */
        if (origem.depId && obj(estado && estado.vistas)[origem.depId]) mae = estado.vistas[origem.depId];
        if (mae.tipo === "desenho") return { ok: false, erro: "A vista de desenho não tem dependente: ela é um papel em branco." };
      }
      var o = Mv.normVista(clone(origem));
      o.id = novoId;
      var base = txt(mae.nome) || Mv.TIPOS[o.tipo];
      o.nome = this._nomeCopia(estado, base, modo === "dependente" ? "Dependente" : "Cópia", opc.extras);
      if (o.tipo === "corte") o.marca = null;
      var ops = [];
      if (modo === "so") { delete o.depId; }
      if (modo === "detalhes") {
        delete o.depId;
        arr(opc.anotacoes).forEach(function (it, i) {
          if (!it || !it.tipo) return;
          var c = clone(it); c.op = "anot2d"; c.id = opc.novoIdAnot ? opc.novoIdAnot(i, it) : (novoId + "-a" + i); c.vista = novoId;
          delete c.calc; delete c.violada; delete c.orfa;
          ops.push(c);
        });
      }
      if (modo === "dependente") {
        o.depId = mae.id;
        o.modeloId = null; /* o dependente não leva modelo próprio: segue a mãe já resolvida */
        /* a vista dependente é a MESMA vista olhando a mesma coisa: copia o que a identifica (nível, linha do corte/elevação, ponto…) e as faixas dela */
        if (mae.linha) o.linha = clone(mae.linha);
        if (mae.nivelId != null) o.nivelId = mae.nivelId;
      }
      return { ok: true, vista: o, opsAnot: ops, modo: modo };
    },
    /* a vista cuja anotação esta vista usa: a dependente usa a da mãe (js/bimanot.js lê e grava por aqui) */
    raizAnotacao: function (estado, id) {
      var v = obj(estado && estado.vistas)[id];
      return v && v.depId && obj(estado.vistas)[v.depId] ? v.depId : id;
    },
    dependentesDe: function (estado, id) {
      return Object.keys(obj(estado && estado.vistas)).filter(function (k) { return estado.vistas[k] && estado.vistas[k].depId === id; });
    },

    /* ============================================================ C1 — excluir com as regras */
    /* podeExcluir(estado, id, ctx) — ctx = { nativa: bool (a planta/corte automático do nível/da planta), ativa: id da aba na frente,
         abertas: [ids com aba], plantas: [{ id, nivelId, tipo }] todas as plantas DE PISO (nativas e criadas) }
       → { ok } | { ok:false, codigo, motivo }.   Códigos: "nativa" · "ativa" · "ultima" · "inexistente" */
    podeExcluir: function (estado, id, ctx) {
      ctx = ctx || {};
      var v = obj(estado && estado.vistas)[id];
      if (!v && !ctx.nativa) return { ok: false, codigo: "inexistente", motivo: "Vista não encontrada." };
      if (ctx.nativa) return { ok: false, codigo: "nativa", motivo: "Esta vista é automática (a planta do nível ou o corte traçado): ela sai quando o nível ou o corte sai." };
      var grupo = [id].concat(this.dependentesDe(estado, id));
      if (ctx.ativa && grupo.indexOf(ctx.ativa) >= 0) return { ok: false, codigo: "ativa", motivo: "Esta vista está aberta na tela. Troque para outra vista antes de excluir." };
      if (v.tipo === "planta") {
        /* a ÚLTIMA planta de piso do nível não sai: o nível ficaria sem planta */
        var outras = arr(ctx.plantas).filter(function (p) { return p && p.tipo === "planta" && String(p.nivelId) === String(v.nivelId) && grupo.indexOf(p.id) < 0; });
        if (!outras.length) return { ok: false, codigo: "ultima", motivo: "Esta é a última planta de piso do nível: o nível não pode ficar sem planta. Crie outra antes de excluir esta." };
      }
      return { ok: true, ids: this.idsDaExclusao(estado, id) };
    },
    /* o que sai junto: a vista, as dependentes dela e as chamadas de detalhe (paiId) dela */
    idsDaExclusao: function (estado, id) {
      var vs = obj(estado && estado.vistas), out = [id];
      Object.keys(vs).forEach(function (k) { if (k !== id && (vs[k].depId === id || vs[k].paiId === id) && out.indexOf(k) < 0) out.push(k); });
      return out;
    },

    /* ============================================================ C3 — a linha do V/G */
    /* o que o V/G mostra por categoria: o valor FINAL e de onde ele veio.
       origem: { cor, penaProj, penaCorte, padrao, preench } = "ra" | "projeto" | "vista" */
    linhaVG: function (catId, ef, estilos) {
      var Mv = M(), c = obj(obj(estilos && estilos.categorias)[catId]), ob = obj(obj(ef && ef.objProj)[catId]), ov = obj(obj(ef && ef.vg)[catId]);
      var fin = Mv.estiloCategoria(catId, ef, estilos, null);
      var orig = function (kOb, kOv) { return ov[kOv] != null ? "vista" : ob[kOb] != null ? "projeto" : "ra"; };
      return {
        id: catId, nome: c.nome || catId,
        visivel: fin.visivel, meioTom: fin.meioTom, transp: fin.transp || 0,
        penaProj: fin.proj, penaCorte: fin.corte, cor: fin.cor, padrao: fin.padrao,
        pcPad: fin.preench, pcCor: fin.corPreench || "", psPad: fin.preenchSup || "", psCor: fin.corPreenchSup || "",
        origem: {
          penaProj: orig("penaProj", "penaProj"), penaCorte: orig("penaCorte", "penaCorte"), cor: orig("cor", "cor"),
          padrao: orig("padraoLinha", "padrao"), pcPad: orig("preenchimento", "pcPad"), pcCor: ov.pcCor ? "vista" : ob.corPreench ? "projeto" : "ra"
        },
        mexida: Object.keys(ov).length > 0
      };
    },

    /* ============================================================ C4 — modelos de vista */
    nomeModeloLivre: function (estado, nome, idIgnorar) {
      var n = txt(nome).trim().toLowerCase(); if (!n) return false;
      var Mv = M();
      if (Object.keys(Mv.MODELOS_RA).some(function (k) { return k !== idIgnorar && txt(Mv.MODELOS_RA[k].nome).toLowerCase() === n; })) return false;
      return !Object.keys(obj(estado && estado.modelos)).some(function (k) { return k !== idIgnorar && txt(estado.modelos[k].nome).toLowerCase() === n; });
    },
    _nomeModeloUnico: function (estado, base) {
      var nome = txt(base).trim() || "Modelo de vista", n = 1, b = nome;
      while (!this.nomeModeloLivre(estado, nome)) nome = b + " " + (++n);
      return nome;
    },
    /* modelo novo (vazio, ainda sem parâmetro travado) de um tipo de vista */
    criarModelo: function (estado, nome, tipoVista, id) {
      var Mv = M(); if (!Mv.TIPOS[tipoVista]) return { ok: false, erro: "Tipo de vista desconhecido." };
      var n = txt(nome).trim();
      if (n && !this.nomeModeloLivre(estado, n)) return { ok: false, erro: "Já existe um modelo de vista chamado “" + n + "”." };
      var nomeF = n || this._nomeModeloUnico(estado, "Modelo de vista");
      var base = Mv.vistaPadrao(tipoVista);
      var m = Mv.normModelo({ id: id, nome: nomeF, tipoVista: tipoVista, campos: { escala: true, nivelDetalhe: true }, valores: { escala: base.escala, nivelDetalhe: base.nivelDetalhe } });
      estado.modelos = estado.modelos || {}; estado.modelos[id] = m;
      return { ok: true, modelo: m };
    },
    duplicarModelo: function (estado, idOrigem, novoId, nome) {
      var Mv = M(), o = Mv.modelo(estado, idOrigem); if (!o) return { ok: false, erro: "Modelo de vista não encontrado." };
      var n = txt(nome).trim();
      if (n && !this.nomeModeloLivre(estado, n)) return { ok: false, erro: "Já existe um modelo de vista chamado “" + n + "”." };
      var c = Mv.normModelo({ id: novoId, nome: n || this._nomeModeloUnico(estado, txt(o.nome) + " (cópia)"), tipoVista: o.tipoVista, campos: clone(o.campos), valores: clone(o.valores) });
      c.ra = false;
      estado.modelos = estado.modelos || {}; estado.modelos[novoId] = c;
      return { ok: true, modelo: c };
    },
    renomearModelo: function (estado, id, nome) {
      var Mv = M(), m = Mv.modelo(estado, id);
      if (!m) return { ok: false, erro: "Modelo de vista não encontrado." };
      if (m.ra) return { ok: false, erro: "Os modelos da RA não se renomeiam: duplique para editar." };
      var n = txt(nome).trim().slice(0, 80);
      if (!n) return { ok: false, erro: "O nome do modelo não pode ficar vazio." };
      if (!this.nomeModeloLivre(estado, n, id)) return { ok: false, erro: "Já existe um modelo de vista chamado “" + n + "”." };
      m.nome = n; return { ok: true, nome: n };
    },
    usoDoModelo: function (estado, id) {
      return Object.keys(obj(estado && estado.vistas)).filter(function (k) { return estado.vistas[k] && estado.vistas[k].modeloId === id; });
    },
    /* excluir: modelo da RA não sai; em uso pede o SUBSTITUTO (outro modelo que sirva ao mesmo tipo de vista) ou "" (sem modelo — a vista fica com o valor que o modelo dava) */
    excluirModelo: function (estado, id, substitutoId) {
      var Mv = M(), m = Mv.modelo(estado, id);
      if (!m) return { ok: false, erro: "Modelo de vista não encontrado." };
      if (m.ra) return { ok: false, erro: "Os modelos da RA não se excluem." };
      var uso = this.usoDoModelo(estado, id);
      if (uso.length && substitutoId === undefined) return { ok: false, codigo: "emUso", uso: uso, erro: "O modelo está em uso por " + uso.length + (uso.length === 1 ? " vista" : " vistas") + ": escolha o modelo substituto." };
      var sub = null;
      if (uso.length && substitutoId) {
        sub = Mv.modelo(estado, substitutoId);
        if (!sub || sub.id === id) return { ok: false, erro: "Modelo substituto inválido." };
        var serve = uso.every(function (k) { return Mv.modelos(estado, estado.vistas[k].tipo).some(function (x) { return x.id === sub.id; }); });
        if (!serve) return { ok: false, erro: "O modelo substituto não serve para todos os tipos de vista que usam este." };
      }
      uso.forEach(function (k) {
        var v = estado.vistas[k];
        if (sub) v.modeloId = sub.id;
        else {
          /* sem substituto: a vista GUARDA o que o modelo lhe dava (nada muda no desenho) e solta o modelo */
          var ef = Mv.efetivo(v, estado);
          Object.keys(m.campos).forEach(function (c) {
            if (m.campos[c] && ef[c] !== undefined) {
              v[c] = clone(ef[c]);
              /* ⚠ a disciplina que a vista GUARDA é escolha dela (discExp); sem isto ela voltava a seguir a fita e a vista mudava de desenho (achado da e2e, 01/12/2026) */
              if (c === "disciplina") v.discExp = true;
            }
          });
          v.modeloId = null;
        }
      });
      delete estado.modelos[id];
      return { ok: true, uso: uso, substituto: sub ? sub.id : null };
    },
    /* editar um modelo do PROJETO: { nome?, campos?: {campo: bool}, valores?: {campo: valor} } — ligar um campo que não tem valor busca o padrão do tipo */
    editarModelo: function (estado, id, mud) {
      var Mv = M(), m = obj(estado && estado.modelos)[id];
      if (!m) return { ok: false, erro: Mv.modelo(estado, id) ? "Os modelos da RA são só leitura: duplique para editar." : "Modelo de vista não encontrado." };
      mud = obj(mud);
      if (mud.nome != null) { var r = this.renomearModelo(estado, id, mud.nome); if (!r.ok) return r; }
      var campos = clone(m.campos), valores = clone(m.valores);
      Object.keys(obj(mud.campos)).forEach(function (c) {
        if (!Mv.CAMPOS[c]) return;
        if (Mv.CAMPOS[c].so && !Mv.CAMPOS[c].so[m.tipoVista]) return;
        if (mud.campos[c]) { campos[c] = true; if (valores[c] === undefined) { var p = Mv.vistaPadrao(m.tipoVista); valores[c] = clone(c === "fase" || c === "filtroFase" ? (c === "fase" ? "" : "tudo") : p[c]); } }
        else { delete campos[c]; delete valores[c]; }
      });
      Object.keys(obj(mud.valores)).forEach(function (c) { if (campos[c]) valores[c] = clone(mud.valores[c]); });
      var n = Mv.normModelo({ id: id, nome: m.nome, tipoVista: m.tipoVista, campos: campos, valores: valores });
      /* normModelo tira o campo cujo valor é vazio (fase "") — o campo de fase só vale com valor */
      estado.modelos[id] = n;
      return { ok: true, modelo: n };
    },
    /* aplicar um modelo a uma ou várias vistas: "ligar" (trava) ou "uma vez" (copia e solta). → { ok, aplicadas: [ids], ignoradas: [{id, motivo}] } */
    aplicarModelo: function (estado, modeloId, vistaIds, modo) {
      var Mv = M(), m = Mv.modelo(estado, modeloId);
      if (!m) return { ok: false, erro: "Modelo de vista não encontrado." };
      var ap = [], ig = [];
      arr(vistaIds).forEach(function (id) {
        var v = obj(estado.vistas)[id];
        if (!v) { ig.push({ id: id, motivo: "vista não encontrada" }); return; }
        if (v.depId) { ig.push({ id: id, motivo: "vista dependente: ela segue a mãe" }); return; }
        if (!Mv.modelos(estado, v.tipo).some(function (x) { return x.id === m.id; })) { ig.push({ id: id, motivo: "o modelo é de outro tipo de vista" }); return; }
        if (modo === "ligar") Mv.vincularModelo(v, m.id); else Mv.aplicarModelo(v, m);
        ap.push(id);
      });
      return { ok: ap.length > 0, aplicadas: ap, ignoradas: ig, erro: ap.length ? "" : "Nenhuma vista recebeu o modelo." };
    },

    /* ============================================================ C5 — estilos de objeto do projeto */
    /* a chave de um estilo de objeto: "OST_Walls" (categoria) ou "OST_Walls/Estrutura" (subcategoria) */
    chaveEstiloObj: function (catId, sub) { return sub ? catId + "/" + sub : catId; },
    /* o estilo que vale numa categoria (ou subcategoria): RA ← projeto. A subcategoria herda a categoria no que não tem. */
    estiloObjetoEfetivo: function (estilos, objProj, catId, sub) {
      var c = obj(obj(estilos && estilos.categorias)[catId]), cs = sub ? obj(obj(c.subcategorias)[sub]) : {}, ob = obj(obj(objProj)[catId]), os = sub ? obj(obj(objProj)[catId + "/" + sub]) : {};
      /* ordem: o do projeto NA subcategoria → o da RA na subcategoria → o do projeto na categoria → o da RA na categoria */
      function pega(k) {
        if (os[k] != null) return { v: os[k], de: "projeto" };
        if (sub && cs[k] != null) return { v: cs[k], de: "ra" };
        if (ob[k] != null) return { v: ob[k], de: "projeto" };
        return { v: c[k], de: "ra" };
      }
      var pp = pega("penaProj"), pc = pega("penaCorte"), pad = pega("padraoLinha"), co = pega("cor"), pre = pega("preenchimento"), cpre = pega("corPreench");
      return { penaProj: pp.v || 2, penaCorte: pc.v || 3, padraoLinha: pad.v || "continua", cor: co.v || "#000000", preenchimento: pre.v || "vazio", corPreench: cpre.v || "",
               origem: { penaProj: pp.de, penaCorte: pc.de, padraoLinha: pad.de, cor: co.de, preenchimento: pre.de, corPreench: cpre.de }, mexido: !!(Object.keys(os).length || (!sub && Object.keys(ob).length)) };
    },
    definirEstiloObj: function (estado, chave, campos) {
      var Mv = M(); estado.estilosObj = estado.estilosObj || {};
      if (!/^[A-Za-z0-9_]+(\/[^\/]{1,60})?$/.test(txt(chave))) return { ok: false, erro: "Categoria inválida." };
      var novo = Mv.normEstiloObj(Object.assign({}, obj(estado.estilosObj[chave]), obj(campos)));
      if (novo) estado.estilosObj[chave] = novo; else delete estado.estilosObj[chave];
      return { ok: true, estilo: novo };
    },
    /* "Redefinir para RA": a categoria (e as subcategorias dela, se `comSub`) volta ao Padrão RA */
    redefinirEstiloObj: function (estado, chave, comSub) {
      var eo = estado.estilosObj = estado.estilosObj || {}, n = 0;
      Object.keys(eo).forEach(function (k) { if (k === chave || (comSub && k.indexOf(chave + "/") === 0)) { delete eo[k]; n++; } });
      return { ok: true, n: n };
    },

    /* ============================================================ C6 — fase por vista */
    /* a fase e o filtro que valem para a vista: os dela (guardados) ou, sem eles, os do aparelho (como era antes da fase por vista) */
    faseDaVista: function (efetivo, aparelho) {
      var ap = obj(aparelho);
      return { fase: efetivo && efetivo.fase ? efetivo.fase : (ap.fase || null), filtro: efetivo && efetivo.filtroFase ? efetivo.filtroFase : (ap.filtro || "tudo"), propria: !!(efetivo && efetivo.fase) };
    }
  };

  global.BimVistasMotor = BimVistasMotor;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVistasMotor;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
