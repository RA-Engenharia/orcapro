/* =====================================================================
 * bimpropsui.js — a PALETA DE PROPRIEDADES (prévia
 * `?previa=modelador`). Fase P1, Frente C do plano do BIM
 * (seções 3.1 e 6.1).
 *
 * O defeito que ela fecha (1.3, item 1): cada módulo montava as
 * Propriedades à mão (js/bimarqui.js secoesProps, js/biminstui.js…), cada
 * um com os seus nomes e o seu jeito de gravar. Aqui a paleta PEDE TUDO AO
 * REGISTRO (js/bimparam.js): os grupos e a ordem, o rótulo PT-BR,
 * o tipo de dado, a faixa, se é de leitura e — o principal — QUAL OP GRAVA
 * cada parâmetro (`def.escrita`). A tela não sabe o que é uma parede.
 *
 * O QUE APARECE
 *   · Topo: o TIPO (família : tipo) num seletor com busca, e
 *     "Editar tipo" — o diálogo de Propriedades de tipo (parâmetros de tipo
 *     por grupo, "Duplicar…", "Renomear…", "afeta N instâncias"), que grava
 *     UMA op `ajustarTipo`.
 *   · Grupos na ordem de BimParam.GRUPOS, recolhíveis; o estado de
 *     cada grupo fica guardado por usuário.
 *   · Cada linha: rótulo PT-BR, valor editável conforme o dado; leitura
 *     em cinza. UMA op por mudança (Ctrl+Z desfaz a mudança).
 *   · Seleção múltipla: valor igual aparece, diferente mostra "‹vários›";
 *     editar aplica a todas num `lote` (B8) — um Ctrl+Z desfaz tudo. Com
 *     categorias misturadas, o filtro "Comum (N)" mostra o que todas têm.
 *   · Marca: não repete na categoria (erro na linha); "Renumerar" no menu.
 *     Porta e janela iguais (mesmo modelo e medida) podem levar a mesma.
 *
 * COMO GRAVA (def.escrita → op):
 *   ajustar.restricoes.<campo>  {op:"ajustar", id, campos:{restricoes:{…}}}
 *                               — as restrições COMPLETAS da peça, montadas
 *                               pelo BimArqUI._restrPeca (P1-B)
 *   ajustar.escada.<k>          {op:"ajustar", id, campos:{escada:{k}}} (presa
 *                               a nível: desnível e base viram restrições)
 *   marcar.<campo> / marcar.params.<id>   {op:"marcar", id, …}
 *   ajustarTipo.valores.<k> / ajustarTipo.nome   BimParam.editarTipo
 *   instancia.inst.<Nome>       {op:"instancia", id, inst:{Nome: v}}
 *   ajustarAmbiente.<campo>     {op:"ajustarAmbiente", id, campos:{campo: v}} (P2-C)
 *   ajustar.linhaLoc            {op:"ajustar", id, campos:{linhaLoc: "<nome da linha de localização>"}} (P4)
 *   graute.<campo>              {op:"graute", id, campos:{campo: v}} (EMBREVE, js/bimgraute.js)
 *   marcar.materialProj         {op:"marcar", id, materialProj:"<id>"} (MATERIAIS, js/bimmateriais.js)
 * Uma op vai pelo BIM.b2Op (ou instanciaAlterar); várias, num BIM.editarLote.
 *
 * PURO × TELA: tudo o que decide (modelo da paleta, ‹vários›, leitura do
 * valor digitado, a op de cada edição, a marca) são funções puras deste
 * objeto, testadas em Node (tools/test-bimpropsui.js). A tela só desenha e
 * repassa. Sem a prévia, `ativo()` é falso e as Propriedades de antes ficam.
 * ===================================================================== */
(function (global) {
  "use strict";

  /* ------------------------------------------------------------ utilidades */
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function igual(a, b) { return JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b); }
  function BPm() { return global.BimParam || null; }
  function Am() { return global.BimArq || null; }
  var VARIOS = "‹vários›";
  var NUMERICOS = { comprimento: 1, area: 1, volume: 1, angulo: 1, inclinacao: 1, massa: 1, secao: 1, inteiro: 1, numero: 1 };

  /* a peça do estado (caixa, cobertura ou família) pelo id */
  function elDe(estado, id) {
    var s = String(id), l = arr(estado && estado.caixas).concat(arr(estado && estado.coberturas)).concat(arr(estado && estado.familias)).concat(arr(estado && estado.forros)).concat(arr(estado && estado.rodapes)).concat(arr(estado && estado.ambientes));   /* P2-B: forros; P2-C: ambientes */
    var T11 = estado && estado.terreno; if (T11) l = l.concat(arr(T11.topos), arr(T11.subregioes), arr(T11.plataformas), arr(T11.divisas), arr(T11.componentes));   /* P11: terreno */
    l = l.concat(arr(estado && estado.telhados)).concat(arr(estado && estado.bordas)).concat(arr(estado && estado.fundacoes));   /* P3 */
    for (var i = 0; i < l.length; i++) if (l[i] && String(l[i].id) === s) return l[i];
    return null;
  }
  /* presa a nível (op v:2 ou migrada no replay): tem nível base e deslocamento */
  function presa(c) { return !!c && (c.nivelBase != null || c.nivelId != null) && c.deslocBase != null; }

  /* --------------------------------------------------- valor digitado */
  /* "2,80" · "2.80" · "2,80 m" · "280 cm" · "2800 mm" · "1.234,5" → número
     na unidade do parâmetro (m). Devolve { ok, valor } ou { ok:false, erro }. */
  function lerNumero(bruto, un) {
    var s = txt(bruto).trim().replace(/\s+/g, " ");
    if (!s) return { ok: false, erro: "Digite um valor." };
    var m = /^(-?[\d.,]+)\s*(mm|cm|m|m²|m2|m³|m3|°|%|kg|kg\/m|cm²|cm⁴|cm³|cm⁶|m²\/m)?$/i.exec(s);
    if (!m) return { ok: false, erro: "Número inválido: \"" + s + "\"." };
    var n = m[1];
    if (n.indexOf(",") >= 0) n = n.replace(/\./g, "").replace(",", ".");
    else if ((n.match(/\./g) || []).length > 1) n = n.replace(/\./g, "");
    var v = parseFloat(n);
    if (!isFinite(v)) return { ok: false, erro: "Número inválido: \"" + s + "\"." };
    var u = (m[2] || "").toLowerCase();
    if (un === "m" && u === "cm") v = v / 100;
    else if (un === "m" && u === "mm") v = v / 1000;
    else if (u && un && u !== un.toLowerCase() && !(u === "m2" && un === "m²") && !(u === "m3" && un === "m³")) return { ok: false, erro: "Unidade \"" + m[2] + "\" não serve aqui (o parâmetro é em " + un + ")." };
    return { ok: true, valor: Math.round(v * 1e6) / 1e6 };
  }
  function br(v, casas) {
    var s = (Math.round(v * Math.pow(10, casas)) / Math.pow(10, casas)).toFixed(casas), neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var p = s.split(".");
    return (neg ? "-" : "") + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (p[1] ? "," + p[1] : "");
  }
  /* o número no campo, sem a unidade (ela fica ao lado) */
  function numCampo(v, def) {
    if (!fin(Number(v))) return "";
    var tu = global.BimUnidades ? global.BimUnidades.campo(v, def) : null; if (tu != null) return tu;
    var BP = BPm(), t = BP ? BP.formatar(Number(v), def) : String(v), un = def && def.un;
    if (un && t.slice(-(un.length + 1)) === " " + un) t = t.slice(0, -(un.length + 1));
    else if (un && t.slice(-un.length) === un) t = t.slice(0, -un.length);
    return t;
  }

  /* -------- elétrica: trocar o tipo/família de um ponto (28/12/2026) */
  var INST_ELE = ["Altura_montagem", "Circuito", "Circuito_quadro", "Comando", "Comandos", "Esquemas", "Origem", "Ambiente_ligacao"];
  function ehEletrica(cat) { return cat === "dispositivo_eletrico" || cat === "luminaria" || cat === "equipamento_eletrico"; }
  /* a função da família no projeto: só troca por quem faz o mesmo (tomada por tomada, caixa 4x2/4x4 entre si). "" = só os tipos dela */
  function funcaoDe(ctx, famId) {
    var f = null; try { f = ctx.deps && typeof ctx.deps.familia === "function" ? ctx.deps.familia(famId) : null; } catch (e) { f = null; }
    var p = txt(f && f.mep && f.mep.peca);
    return p === "caixa_4x2" || p === "caixa_4x4" ? "caixa_parede" : p;
  }
  /* "s2" → "simples,simples"; "p1" → "paralelo"; misto e outros ("m2", "b1") → "" (quem lê deriva do tipo) */
  function esquemasDoTipo(tipoId) {
    var m = /^([spi])(\d)$/.exec(txt(tipoId)); if (!m) return "";
    var e = m[1] === "p" ? "paralelo" : (m[1] === "i" ? "intermediario" : "simples"), l = [], i;
    for (i = 0; i < +m[2]; i++) l.push(e);
    return l.join(",");
  }
  var BimPropsUI = {
    VARIOS: VARIOS,

    /* ================================================================ PURO */

    /* o contexto que as funções puras usam: o estado do editor, o resolvido
       do registro e o que cada categoria oferece de tipo. Na tela vem de
       `contextoTela`; no teste, montado à mão. */
    contexto: function (estado, deps, extra) {
      var BP = BPm(); extra = extra || {};
      deps = deps || {};
      if (global.BimUnidades) global.BimUnidades.usar(estado);   /* unidades do projeto (js/bimunidades.js): só mostram e leem */
      return {
        estado: estado, deps: deps, niveis: arr(deps.niveis),
        res: BP ? BP.resolver(estado, deps) : { pecas: [], porId: {}, avisos: [] },
        catalogos: extra.catalogos || {},
        restr: extra.restr || (global.BimArqUI && global.BimArqUI._restrPeca ? function (c, campo, v) { return global.BimArqUI._restrPeca(c, campo, v); } : null)
      };
    },

    /* o que pode ser editado e como: { tipo: numero|lista|simnao|texto,
       opcoes, un, faixa, leitura, motivo, tipoAfeta } — por definição e
       pelo estado das peças (ex.: "Deslocamento superior" só com a
       Restrição superior presa a um nível). */
    editor: function (ctx, def, pecas, opts) {
      var lado = (opts && opts.lado) || "instancia";
      var e = txt(def.escrita), ed = { tipo: "texto", opcoes: null, un: def.un || "", faixa: def.faixa || null, leitura: false, motivo: "" };
      if (NUMERICOS[def.dado]) ed.tipo = "numero";
      else if (def.dado === "simnao") ed.tipo = "simnao";
      else if (def.dado === "lista" || def.dado === "fase") { ed.tipo = "lista"; ed.opcoes = arr(def.opcoes).map(function (o) { return { id: String(o), rotulo: String(o) }; }); }
      /* P10 (js/bimfases.js): as fases do PROJETO (op fases), não só as do template */
      if (def.dado === "fase" && global.BimFases && global.BimFases.opcoesProps && ctx && ctx.estado) ed.opcoes = global.BimFases.opcoesProps(ctx.estado, def.id);
      else if (def.dado === "material" && def.fonte === "familia") {
        /* TIPOS: material de parâmetro de FAMÍLIA = os nomes que o 3D conhece (mobiliário/paisagismo) + o valor de hoje */
        ed.tipo = "lista"; var vistos = {}, FM = global.FamiliasMob, nomes = [];
        if (FM && FM.MAT) Object.keys(FM.MAT).forEach(function (k) { nomes.push(FM.MAT[k]); });
        if (FM && FM.TECIDOS) nomes = nomes.concat(FM.TECIDOS);
        var atual = arr(pecas)[0] && arr(pecas)[0].porId && arr(pecas)[0].porId[def.id] ? txt(arr(pecas)[0].porId[def.id].valor) : "";
        if (atual) nomes.unshift(atual);
        /* porta e janela têm a lista delas (js/esquadriareal.js): madeira, pintura, alumínio, vidro e ferragem */
        var ER = global.EsquadriaReal, catP = arr(pecas)[0] ? arr(pecas)[0].categoria : "";
        if ((catP === "porta" || catP === "janela") && ER && ER.materiais) nomes = (atual ? [atual] : []).concat(ER.materiais(def.campo || def.id, atual));
        ed.opcoes = nomes.filter(function (n) { var k = txt(n).toLowerCase(); if (!n || vistos[k]) return false; vistos[k] = 1; return true; }).map(function (n) { return { id: n, rotulo: n }; });
      } else if (def.dado === "material") {
        var A = Am(); ed.tipo = "lista";
        ed.opcoes = A ? Object.keys(A.MATERIAIS).map(function (k) { return { id: k, rotulo: A.MATERIAIS[k].rotulo }; }) : [];
      } else if (def.dado === "materialProjeto") {
        /* MATERIAIS (js/bimmateriais.js): os materiais DO PROJETO desta obra; "" = o da categoria */
        var MU = global.BimMateriaisUI; ed.tipo = "lista";
        try { ed.opcoes = MU && MU.opcoesProps ? MU.opcoesProps() : null; } catch (eM) { ed.opcoes = null; }
        if (!ed.opcoes || !ed.opcoes.length) ed.opcoes = [{ id: "", rotulo: "<Por categoria>" }];
      } else if (def.dado === "nivel") {
        ed.tipo = "lista";
        ed.opcoes = (/restricaoSuperior$/.test(e) ? [{ id: "", rotulo: "Não conectada" }] : []).concat(ctx.niveis.map(function (n) { return { id: String(n.id), rotulo: txt(n.nome) }; }));
      }
      function so(m) { ed.leitura = true; ed.motivo = m; return ed; }
      if (def.leitura || !e) return so(def.fonte === "derivado" ? "Calculado pelo modelo." : "Somente leitura.");
      /* TROCAR O DN: a LISTA dos DN comerciais que valem para o material de todas as peças selecionadas */
      if (e === "instAlterar.dn") { var dnsL = BimPropsUI.dnsComuns(ctx, pecas); if (dnsL.length) { ed.tipo = "lista"; ed.opcoes = dnsL.map(function (d) { return { id: String(d), rotulo: String(d) }; }); } }
      var virtual = pecas.some(function (p) { var R = BPm() && BPm().REGISTRO[p.categoria]; return R && R.virtual; });
      if (virtual) return so("Lance e patamar seguem a escada: edite a escada.");
      if (e === "ajustarTipo.ids") return so("Troque o tipo no seletor do topo.");
      if (e === "ajustarTipo.nome") return so("Use \"Renomear…\" em Editar tipo.");
      if (e === "família (tipo)") return so("É do tipo da família: troque o tipo ou use Editar família.");
      if (e === "ajustar.tipoParede") return so("As camadas vêm do tipo de parede: troque o tipo no seletor do topo.");
      if (e === "ajustar.anexarTopo") return so("Use o comando Anexar topo.");
      if (/^ajustarTipo\.valores\.perfil$/.test(e)) {
        if (lado !== "tipo") return so("É do tipo: use Editar tipo.");
        var semMapa = pecas.some(function (p) { var c = elDe(ctx.estado, p.id); return !(c && c.perfil && BimPropsUI.chavePerfil(def.id, c.perfil.forma)); });
        if (semMapa) return so("Esta medida não existe nesta forma de seção.");
        ed.tipo = "numero"; return ed;
      }
      if (/^ajustarTipo\.valores\./.test(e) && lado === "instancia") ed.tipoAfeta = true;
      /* TIPOS: número de parâmetro de família nunca negativo (o zero é barrado pelo avaliador em opTipo, onde a família não aceita) */
      if (def.fonte === "familia" && ed.tipo === "numero" && !ed.faixa && def.dado !== "angulo") ed.faixa = { min: 0, max: null };
      var mr = /^ajustar\.restricoes\.(\w+)$/.exec(e) || (/^ajustar\.escada\.(desnivel|base)$/.test(e) && pecas.every(function (p) { return presa(elDe(ctx.estado, p.id)); }) ? [0, /desnivel$/.test(e) ? "alturaNaoConectada" : "deslocBase"] : null);
      if (mr) {
        var campo = mr[1];
        if (!ctx.niveis.length) return so("A obra não tem níveis: crie os níveis para prender a peça.");
        for (var i = 0; i < pecas.length; i++) {
          var c = elDe(ctx.estado, pecas[i].id);
          if (!c) return so("Peça não encontrada.");
          if (campo !== "nivelBase" && !presa(c)) return so("Prenda a peça a um nível (restrição da base) para editar.");
          if (campo === "deslocSuperior" && c.restricaoSuperior == null) return so("Restrição superior: não conectada.");
          if (campo === "alturaNaoConectada" && c.restricaoSuperior != null) return so("A altura vem dos níveis (restrição superior).");
        }
        ed.restricao = campo;
        /* as mesmas travas do BimArq.normRestr (o que passar disso a op perderia calada) */
        if (campo === "alturaNaoConectada" && !ed.faixa) ed.faixa = { min: 0.1, max: 60 };
        if ((campo === "deslocBase" || campo === "deslocSuperior") && !ed.faixa) ed.faixa = { min: -200, max: 200 };
      }
      return ed;
    },

    /* o valor CRU de uma linha numa peça (o que se compara para o ‹vários› e
       o que o campo edita): o id do nível, a chave do material, o número */
    bruto: function (ctx, def, peca, it) {
      var e = txt(def.escrita), c = elDe(ctx.estado, peca.id);
      if (def.dado === "nivel" && c) {
        if (/restricaoSuperior$/.test(e)) return c.restricaoSuperior != null ? String(c.restricaoSuperior) : "";
        if (/nivelBase$/.test(e)) return c.nivelBase != null ? String(c.nivelBase) : (c.nivelId != null ? String(c.nivelId) : "");
        if (e === "forro.nivelId" || e === "telhado.nivelId" || e === "fundacao.nivelId") return c.nivelId != null ? String(c.nivelId) : "";   /* P2-B */
        if (e === "p11.plataforma.nivelId") return c.nivelId != null ? String(c.nivelId) : "";   /* P11 */
        /* P2-C: o limite superior do ambiente (vazio = o próprio nível) */
        if (/^ajustarAmbiente\.limiteSuperior$/.test(e)) return c.limiteSuperior != null ? String(c.limiteSuperior) : (c.nivelId != null ? String(c.nivelId) : "");
      }
      if (def.dado === "material" && c && c.material) return String(c.material);
      if (def.dado === "materialProjeto") return c && c.materialProj ? String(c.materialProj) : "";   /* MATERIAIS: o id (o select mostra o nome) */
      return it ? it.valor : null;
    },

    /* --------------------------------------------- o modelo da paleta
     * ids: a seleção; filtro: null (automático) | "comum" | categoria.
     * Devolve { pecas, cats:[{cat, nome, n}], filtro, secoes:[{grupo, linhas}],
     *           tipo:{cat, tipoId, nome, familia, varios, n} } */
    modelo: function (ctx, ids, filtro) {
      var BP = BPm(), res = ctx.res, todas = arr(ids).map(function (id) { return res.porId[String(id)]; }).filter(Boolean);
      var cats = [], porCat = {};
      todas.forEach(function (p) { if (!porCat[p.categoria]) { porCat[p.categoria] = { cat: p.categoria, nome: p.nomeCategoria, n: 0 }; cats.push(porCat[p.categoria]); } porCat[p.categoria].n++; });
      if (!filtro || (filtro !== "comum" && !porCat[filtro])) filtro = cats.length === 1 ? cats[0].cat : "comum";
      if (filtro === "comum" && cats.length === 1) filtro = cats[0].cat;
      var pecas = filtro === "comum" ? todas : todas.filter(function (p) { return p.categoria === filtro; });
      var out = { pecas: pecas, ids: pecas.map(function (p) { return p.id; }), cats: cats, filtro: filtro, secoes: [], tipo: null, marcaCat: null };
      if (!pecas.length || !BP) return out;
      /* as linhas: as da 1ª peça, na ordem dos grupos; no "Comum", só as que
         TODAS têm (pelo id do parâmetro) */
      var base = BP.secoes(pecas[0], { lado: "instancia" });
      base.forEach(function (sec) {
        var linhas = [];
        sec.itens.forEach(function (it0) {
          var def = it0.def;
          if (pecas.some(function (p) { return !p.porId[def.id] || p.porId[def.id].def.lado !== "instancia"; })) return;
          var defs = pecas.map(function (p) { return p.porId[def.id].def; });
          /* mesma id com escrita diferente entre categorias (ex.: Altura do pilar × parede): fica de leitura */
          var ed = defs.every(function (d) { return d.escrita === def.escrita && d.dado === def.dado; }) ? BimPropsUI.editor(ctx, def, pecas) : { tipo: "texto", leitura: true, motivo: "Categorias diferentes: edite uma de cada vez." };
          var brutos = pecas.map(function (p) { return BimPropsUI.bruto(ctx, def, p, p.porId[def.id]); });
          var varios = brutos.some(function (b) { return !igual(b, brutos[0]); });
          var it = pecas[0].porId[def.id];
          /* o "$" (entra no orçamento) some quando a peça é de concreto e a definição só alimenta o orçamento no aço (Peso exato, Área de pintura) */
          var semOrcLinha = !!def.orcSoAco && pecas.some(function (p) { var ii = p.porId[def.id]; return !(ii && ii.valorOrc != null); });
          linhas.push({ id: def.id, nome: def.nome, grupo: def.grupo, def: def, dado: def.dado, un: def.un || "", orc: semOrcLinha ? null : (def.orc || null),
                        valor: varios ? null : it.valor, bruto: varios ? null : brutos[0], texto: varios ? VARIOS : it.texto, varios: varios, editor: ed });
        });
        if (global.BimUnidades) global.BimUnidades.linhas([{ linhas: linhas }]);
        if (linhas.length) out.secoes.push({ grupo: sec.grupo, linhas: linhas });
      });
      /* o tipo: só com uma categoria */
      if (filtro !== "comum") {
        var t0 = pecas[0], mesmo = pecas.every(function (p) { return p.tipoId === t0.tipoId; });
        var famTxt = t0.porId.ELEM_FAMILY_PARAM ? t0.porId.ELEM_FAMILY_PARAM.valor : (BP.REGISTRO[t0.categoria] ? BP.REGISTRO[t0.categoria].familia : null);
        out.tipo = { cat: t0.categoria, tipoId: mesmo ? t0.tipoId : null, nome: mesmo ? t0.tipoNome : VARIOS, familia: famTxt || t0.nomeCategoria, varios: !mesmo, n: pecas.length,
                     editavel: mesmo && !(BP.REGISTRO[t0.categoria] && BP.REGISTRO[t0.categoria].virtual) };
        var R = BP.REGISTRO[t0.categoria]; if (R && R.prefixo && !R.virtual) out.marcaCat = t0.categoria;
      }
      return out;
    },

    /* os DN comerciais comuns aos materiais dos trechos (e dos trechos das conexões) selecionados */
    dnsComuns: function (ctx, pecas) {
      var BIi = global.BimInst; if (!BIi || !ctx || !ctx.estado || !ctx.estado.instalacoes) return [];
      var porId = {}, R = null, comum = null;
      arr(ctx.estado.instalacoes.trechos).forEach(function (t) { porId[t.id] = t; });
      arr(pecas).forEach(function (p) {
        var id = txt(p && p.id), mats = [];
        if (porId[id]) mats.push(porId[id].material);
        else {
          if (!R) { try { R = BIi.rede(ctx.estado, ctx.deps && ctx.deps.avaliarFam); } catch (eR) { R = { conexoes: [] }; } }
          var c = R.conexoes.filter(function (x) { return x.id === id; })[0];
          if (c) arr(c.ramos).forEach(function (r) { if (porId[r]) mats.push(porId[r].material); });
        }
        mats.forEach(function (mt) { var M = BIi.MATERIAIS[mt], d = M && !M.secao ? arr(M.dns) : []; comum = comum == null ? d.slice() : comum.filter(function (x) { return d.indexOf(x) >= 0; }); });
      });
      return comum || [];
    },
    /* ------------------------------------------------ a leitura do valor */
    lerValor: function (ed, def, bruto) {
      if (ed.tipo === "numero") {
        var r = (global.BimUnidades && global.BimUnidades.ler(bruto, def)) || lerNumero(bruto, def.un || "");   /* o digitado volta a metro aqui */
        if (!r.ok) return r;
        if (def.dado === "inteiro") { if (Math.abs(r.valor - Math.round(r.valor)) > 1e-9) return { ok: false, erro: "Use um número inteiro." }; r.valor = Math.round(r.valor); }
        var fx = ed.faixa;
        if (fx && ((fx.min != null && r.valor < fx.min - 1e-9) || (fx.max != null && r.valor > fx.max + 1e-9))) {
          var cas = def.dado === "comprimento" ? 2 : 2;
          if (fx.max == null) return { ok: false, erro: "Valor inválido: não pode ser menor que " + br(fx.min, cas) + (def.un ? " " + def.un : "") + "." };
          return { ok: false, erro: "Fora da faixa: de " + br(fx.min, cas) + " a " + br(fx.max, cas) + (def.un ? " " + def.un : "") + "." };
        }
        return r;
      }
      if (ed.tipo === "simnao") return { ok: true, valor: bruto === true || bruto === "true" || bruto === "Sim" || bruto === 1 };
      if (ed.tipo === "lista") {
        var s = txt(bruto);
        if (!arr(ed.opcoes).some(function (o) { return o.id === s; })) return { ok: false, erro: "Opção que não existe: \"" + s + "\"." };
        return { ok: true, valor: s };
      }
      return { ok: true, valor: txt(bruto).trim() };
    },

    /* ------------------------------------------------ marca */
    /* a marca não repete na categoria (a automática nunca repete; a digitada
       é conferida aqui, com a seleção inteira) */
    validarMarca: function (ctx, ids, marca) {
      var BP = BPm(), mk = txt(marca).trim();
      if (mk.length > 24) return { ok: false, erro: "A marca tem no máximo 24 caracteres." };
      if (!mk) return { ok: true };
      var porCat = {}, donos = {};   /* donos: portas iguais contam como uma só (a marca delas é a do quadro) */
      ids.forEach(function (id) { var p = ctx.res.porId[id]; if (p) { porCat[p.categoria] = (porCat[p.categoria] || 0) + 1; (donos[p.categoria] = donos[p.categoria] || {})[p.chaveMarca || "id:" + id] = 1; } });
      var rep = Object.keys(porCat).filter(function (k) { return Object.keys(donos[k]).length > 1; })[0];
      if (rep) return { ok: false, erro: "A marca \"" + mk + "\" ficaria repetida em " + porCat[rep] + " peças de " + BP.REGISTRO[rep].nome + (rep === "porta" || rep === "janela" ? " de modelos ou medidas diferentes. Escolha só as iguais, ou deixe vazio para a automática." : ". Deixe vazio para a automática ou use Renumerar.") };
      for (var i = 0; i < ids.length; i++) {
        var r = BP.opMarcar(ctx.res, ids[i], mk);
        /* sem o id interno da peça na mensagem: quem lê é o engenheiro */
        if (!r.ok) { var p = ctx.res.porId[ids[i]]; return { ok: false, erro: /já é de outra/.test(r.motivo) && p ? "A marca \"" + mk + "\" já está em outra peça de " + p.nomeCategoria + (p.chaveMarca ? ", de outro modelo ou medida: só as iguais dividem a marca." : ": a marca não repete na categoria.") : r.motivo }; }
      }
      return { ok: true };
    },
    opRenumerar: function (ctx, cat) { var BP = BPm(); return BP ? BP.opRenumerar(ctx.res, cat) : { ok: false, motivo: "Registro não carregado." }; },

    /* ------------------------------------------------ perfil do tipo */
    /* a medida do perfil (BimArq.PERFIS) que cada parâmetro de seção
       edita, por forma */
    SECAO: {
      STRUCTURAL_SECTION_COMMON_HEIGHT: { ret: "h", circ: "d", I: "d", U: "d", L: "a", "tubo-ret": "h", "tubo-circ": "D" },
      STRUCTURAL_SECTION_COMMON_WIDTH: { ret: "b", circ: "d", I: "bf", U: "bf", L: "b", "tubo-ret": "b", "tubo-circ": "D" },
      STRUCTURAL_SECTION_ISHAPE_WEBTHICKNESS: { I: "tw", U: "tw" },
      STRUCTURAL_SECTION_ISHAPE_FLANGETHICKNESS: { I: "tf", U: "tf" }
    },
    chavePerfil: function (defId, forma) { var m = BimPropsUI.SECAO[defId]; return m && m[forma] ? m[forma] : null; },
    /* os valores de TIPO que descrevem o perfil de uma peça (forma + medidas
       + material); `perfil: null` tira o nome do catálogo (a medida mudou) */
    valoresPerfil: function (c) {
      var A = Am(); if (!c || !c.perfil || !A || !A.PERFIS[c.perfil.forma]) return null;
      var v = { forma: c.perfil.forma, perfil: null };
      A.PERFIS[c.perfil.forma].campos.forEach(function (k) { if (fin(Number(c.perfil[k[0]]))) v[k[0]] = Number(c.perfil[k[0]]); });
      if (c.material) v.material = c.material;
      return v;
    },

    /* ------------------------------------------------ edição → op
     * ids: as peças (já do filtro); def; valor (já lido).
     * Devolve { ok, ops:[…] } ou { ok:false, erro }. */
    opsEdicao: function (ctx, ids, def, valor) {
      var BP = BPm(), e = txt(def.escrita), ops = [], erro = null;
      function falha(m) { erro = erro || m; }
      var m;
      if ((m = /^ajustar\.restricoes\.(\w+)$/.exec(e)) || (m = /^ajustar\.escada\.(desnivel|base)$/.exec(e))) {
        var campoR = m[1] === "desnivel" ? "alturaNaoConectada" : (m[1] === "base" ? "deslocBase" : m[1]);
        ids.forEach(function (id) {
          var c = elDe(ctx.estado, id); if (!c) return falha("Peça não encontrada: " + id + ".");
          if (/^ajustar\.escada\./.test(e) && !presa(c)) {   /* escada solta: a altura/base da própria escada */
            var esc = {}; esc[m[1]] = valor; ops.push({ op: "ajustar", id: c.id, campos: { escada: esc } }); return;
          }
          var rs = ctx.restr ? ctx.restr(c, campoR, campoR === "nivelBase" || campoR === "restricaoSuperior" ? valor : String(valor)) : null;
          if (!rs) return falha("Esta restrição não se aplica a esta peça agora.");
          ops.push({ op: "ajustar", id: c.id, campos: { restricoes: rs } });
        });
      } else if ((m = /^ajustar\.escada\.(\w+)$/.exec(e))) {
        ids.forEach(function (id) { var o = {}; o[m[1]] = valor; ops.push({ op: "ajustar", id: id, campos: { escada: o } }); });
      } else if (e === "marcar.marca") {
        var v = BimPropsUI.validarMarca(ctx, ids, valor);
        if (!v.ok) return { ok: false, erro: v.erro };
        ids.forEach(function (id) { ops.push({ op: "marcar", id: id, marca: txt(valor).trim() }); });
      } else if ((m = /^marcar\.params\.(.+)$/.exec(e))) {
        ids.forEach(function (id) { var pr = {}; pr[m[1]] = valor === "" ? null : valor; ops.push({ op: "marcar", id: id, params: pr }); });
      } else if ((m = /^marcar\.(\w+)$/.exec(e))) {
        ids.forEach(function (id) { var o = { op: "marcar", id: id }; o[m[1]] = txt(valor); ops.push(o); });
      } else if ((m = /^ajustarTipo\.valores\.(.+)$/.exec(e))) {
        /* parâmetro do TIPO: uma op por tipo (todas as instâncias dele mudam) */
        var vistos = {};
        ids.forEach(function (id) {
          var p = ctx.res.porId[id]; if (!p) return;
          var k = p.categoria + "|" + p.tipoId; if (vistos[k]) return; vistos[k] = 1;
          var val = {}; val[m[1]] = valor;
          /* BOCAS DAS FAMÍLIAS DE CAIXA/RALO (18/12/2026): Saida_altura, Entrada_prof e Bocas_abaixo_topo também são de TIPO — mesma faixa e mesma mensagem da instância (js/hidfambocas.js) */
          var HFBt = global.HidFamBocas, fiT = elDe(ctx.estado, id);
          if (HFBt && HFBt.validarValoresTipo && fiT && fiT.famId && ctx.deps && ctx.deps.avaliarFam) { var etT = HFBt.validarValoresTipo(ctx.estado, ctx.deps.avaliarFam, fiT, val); if (etT) { falha(etT); return; } }
          var r = BP.editarTipo(ctx.estado, p.categoria, p.tipoId, val, null, ctx.deps);
          if (r.ok) ops.push(r.op); else falha(r.motivo);
        });
      } else if ((m = /^rodape\.(altura|espessura|embutido|face|material)$/.exec(e))) {
        /* RODAPÉ 3D (js/bimrodape.js): editar um trecho edita o CONJUNTO (a op rodape) — todos os trechos dele seguem; uma op por conjunto */
        var BRo = global.BimRodape, vistosR = {};
        if (!BRo) return { ok: false, erro: "O motor do rodapé (js/bimrodape.js) não carregou." };
        ids.forEach(function (id) {
          var kp = BRo.chavePeca(id); if (!kp || vistosR[kp.spec]) return; vistosR[kp.spec] = 1;
          var d = {}, campo = m[1];
          if (campo === "altura" || campo === "espessura") d[campo] = Number(valor);
          else if (campo === "embutido") d.embutido = valor === true || valor === "true" || valor === "Sim";
          else if (campo === "face") d.face = ({ Dentro: "dentro", Fora: "fora", Ambas: "ambas" })[txt(valor)] || txt(valor).toLowerCase();
          else d.material = /^(|piso|igual ao piso)$/i.test(txt(valor).trim()) ? "piso" : txt(valor).trim();
          var oR = BRo.op(kp.spec, d); if (oR) ops.push(oR); else falha("Valor inválido para o rodapé.");
        });
      } else if (e === "forro.delimitaAmbiente") {
        /* "Delimitação de ambientes" do forro: Não fica gravado; Sim volta ao padrão (null) */
        ids.forEach(function (id) { ops.push({ op: "forro", id: id, delimitaAmbiente: valor === false ? false : null }); });
      } else if ((m = /^forro\.(nivelId|deslocNivel|inclinacao|dirInclinacao)$/.exec(e))) {
        /* P2-B: o forro (js/bimforro.js) se altera pela própria op, campo a campo */
        ids.forEach(function (id) { var o = { op: "forro", id: id }; o[m[1]] = m[1] === "nivelId" ? (valor === "" || valor == null ? null : String(valor)) : (valor === "" || valor == null ? null : Number(valor)); ops.push(o); });
      } else if ((m = /^p11\.(topossolido|subregiao|plataforma|divisa|compTerreno)\.(\w+)$/.exec(e))) {
        /* P11 (js/bimterreno.js): o terreno se altera pela própria op, campo a campo; vazio = null (volta ao padrão) */
        ids.forEach(function (id) {
          var o = { op: m[1], id: id }, v = valor === "" || valor == null ? null : valor;
          if (v !== null && (m[2] === "nivelId" || m[2] === "nome" || m[2] === "material")) v = String(v);
          else if (v !== null && m[2] !== "rotularMestras") v = Number(v);
          o[m[2]] = v; ops.push(o);
        });
      } else if (e === "forro.seguir" || e === "laje.seguir") {
        /* TUDO SEGUE AS PAREDES (29/10/2026): o mesmo "Seguir as paredes" Sim/Não do telhado, para o forro por contorno e a laje/piso por contorno.
           Não = grava o contorno de agora SEM o vínculo; Sim = liga cada aresta à face de parede paralela mais perto. Uma op por peça; Ctrl+Z desfaz. */
        var BCf = global.BimContorno, avF = [], ehForro = e === "forro.seguir";
        if (!BCf || !BCf.vincularArestas) return { ok: false, erro: "O motor do contorno (js/bimcontorno.js) não carregou." };
        for (var iF = 0; iF < ids.length; iF++) {
          var pF = elDe(ctx.estado, ids[iF]);
          if (!pF || arr(pF.contorno).length < 3 || pF.modo === "automatico" || arr(pF.contorno).some(function (q) { return q && q.m; })) return { ok: false, erro: ehForro ? "Seguir as paredes vale para o forro por contorno (o automático já se refaz pelas paredes)." : "Seguir as paredes vale para a laje/piso por contorno." };
          var RPf = BCf.ROT_PECA ? BCf.ROT_PECA[ehForro ? "forro" : "laje"] : null, alF = ehForro ? "interna" : (BCf.alinharDaLaje ? BCf.alinharDaLaje(pF) : "externa");
          var cF = JSON.parse(JSON.stringify(pF.contorno));
          var opF = function (C2) { var L = C2.map(function (q) { var o2 = { x: q.x, z: q.z }; if (q.pr != null && q.pr !== "") { o2.pr = q.pr; if (q.pf) o2.pf = q.pf; if (q.po != null) o2.po = q.po; } return o2; }); return ehForro ? { op: "forro", id: pF.id, contorno: L } : { op: "ajustar", id: pF.id, campos: { contorno: L } }; };
          if (valor === "Não") ops.push(opF(BCf.desvincular(cF)));
          else {
            var vF = BCf.vincularArestas(ctx.estado.caixas, cF, { alinhar: alF, nome: RPf && RPf.nome, de: RPf && RPf.de, rot: RPf && RPf.rot });
            if (!vF.ok) return { ok: false, erro: (vF.motivo || "Não deu para ligar às paredes.") + " " + (vF.corrigir || "") };
            ops.push(opF(vF.contorno)); avF.push((ehForro ? "Forro " : "Laje ") + pF.id + ": " + vF.resumo);
          }
        }
        if (avF.length) return { ok: true, ops: ops, avisos: avF };
      } else if (e === "ima.seguir") {
        /* ÍMÃ DA ESTRUTURA (29/10/2026, js/bimima.js): "Seguir as paredes" Sim/Não da viga e do pilar do modelador. Não = solta tudo (uma op); Sim = liga as pontas /
           o canto às faces de parede mais perto (BimIma.ajustarPeca) sem mexer na peça. Uma op por peça; Ctrl+Z desfaz. */
        var BIm = global.BimIma, avI = [];
        if (!BIm || !BIm.ajustarPeca) return { ok: false, erro: "O motor do ímã da estrutura (js/bimima.js) não carregou." };
        for (var iI = 0; iI < ids.length; iI++) {
          var pI = elDe(ctx.estado, ids[iI]);
          if (!pI || !BIm.tipoDe(pI)) return { ok: false, erro: "Seguir as paredes vale para viga e pilar retos (a curva ou a inclinada demais não segue)." };
          if (valor === "Não") { var oS = BIm.soltar(pI); if (oS) ops.push(oS); }
          else {
            var vI = BIm.ajustarPeca(ctx.estado, pI.id);
            if (!vI.ok) return { ok: false, erro: (vI.motivo || "Não deu para ligar às paredes.") + " " + (vI.corrigir || "") };
            ops.push(vI.op); avI.push((pI.tipo === "pilar" ? "Pilar " : "Viga ") + pI.id + ": " + vI.resumo);
          }
        }
        if (avI.length) return { ok: true, ops: ops, avisos: avI };
      } else if (e === "telhado.seguir") {
        /* TELHADO SEGUE AS PAREDES (29/10/2026): Não = grava o contorno de agora SEM o vínculo (uma op); Sim = liga cada aresta à
           face de parede paralela mais perto (BimContorno.vincularArestas) e grava UMA op. Ctrl+Z desfaz. */
        var BCs = global.BimContorno, avS = [];
        if (!BCs || !BCs.vincularArestas) return { ok: false, erro: "O motor do contorno (js/bimcontorno.js) não carregou." };
        for (var is = 0; is < ids.length; is++) {
          var ts = elDe(ctx.estado, ids[is]);
          if (!ts || ts.modo === "extrusao" || arr(ts.contorno).length < 3) return { ok: false, erro: "Seguir as paredes vale para o telhado por perímetro." };
          var cts = global.BimTelhado && global.BimTelhado.contornoComInclinacoes ? global.BimTelhado.contornoComInclinacoes(ts) : ts.contorno;
          if (valor === "Não") ops.push({ op: "telhado", id: ts.id, contorno: BCs.desvincular(cts) });
          else {
            var vs = BCs.vincularArestas(ctx.estado.caixas, cts, { alinhar: "externa" });
            if (!vs.ok) return { ok: false, erro: (vs.motivo || "Não deu para ligar às paredes.") + " " + (vs.corrigir || "") };
            ops.push({ op: "telhado", id: ts.id, contorno: vs.contorno }); avS.push("Telhado " + ts.id + ": " + vs.resumo);
          }
        }
        if (avS.length) return { ok: true, ops: ops, avisos: avS };
      } else if ((m = /^(telhado|borda|fundacao|platibanda)\.(\w+)$/.exec(e))) {
        /* P3: telhado, borda e fundação (js/bimtelhado.js, js/bimfundacao.js) se alteram pela própria op, campo a campo;
           vazio volta ao padrão (null). Texto: o nível, o telhado unido e a inclinação por aresta. */
        var TXT3 = { nivelId: 1, unir: 1, inclinacoes: 1 };
        ids.forEach(function (id) {
          var o = { op: m[1], id: id };
          o[m[2]] = valor === "" || valor == null ? null : (TXT3[m[2]] ? String(valor) : (m[2] === "nEstacas" ? Math.round(Number(valor)) : Number(valor)));
          ops.push(o);
        });
      } else if ((m = /^ajustarAmbiente\.(\w+)$/.exec(e))) {
        /* P2-C: os parâmetros do AMBIENTE (nome, número, acabamentos, limites) — op ajustarAmbiente; vazio volta ao automático */
        ids.forEach(function (id) { var cp = {}; cp[m[1]] = valor === "" || valor == null ? null : valor; ops.push({ op: "ajustarAmbiente", id: id, campos: cp }); });
      } else if (e === "ajustar.tipoPiso") {
        /* PISO NO CHÃO: o tipo de piso da laje (contrapiso sobre solo | radier | laje estrutural | automático) */
        ids.forEach(function (id) { ops.push({ op: "ajustar", id: id, campos: { tipoPiso: valor } }); });
      } else if (e === "ajustar.linhaLoc") {
        /* P4: a Linha de localização da parede (muda a referência; a parede não anda) */
        ids.forEach(function (id) { ops.push({ op: "ajustar", id: id, campos: { linhaLoc: valor } }); });
      } else if (e === "instSistema.nome") {
        /* P12: o nome do sistema (js/biminst.js) — gravado no trecho; vale para o sistema inteiro dele */
        ids.forEach(function (id) { ops.push({ op: "instSistema", id: id, nome: txt(valor).trim() }); });
      } else if ((m = /^instCota\.(p1|p2)$/.exec(e))) {
        /* DESLOCAMENTO INICIAL/FINAL: a ponta muda de cota e as pontas ligadas nela vão junto (js/biminst.js moverCota) */
        var BIc = global.BimInst, yv = Number(valor); if (!isFinite(yv)) return { ok: false, erro: "Cota inválida." };
        if (!BIc || !BIc.moverCota) return { ok: false, erro: "Motor das instalações não carregado." };
        for (var ic = 0; ic < ids.length; ic++) {
          var rc = BIc.moverCota(ctx.estado, ids[ic], m[1], yv);
          if (!rc.ok) return { ok: false, erro: rc.erro };
          rc.ops.forEach(function (o) { ops.push(o); });
        }
      } else if ((m = /^instAlterar\.(dn)$/.exec(e))) {
        /* TROCAR O DN EM UM CLIQUE (17/10/2026): tubo e/ou CONEXÃO; a conexão troca os trechos ligados nela, a redução
           entra sozinha, a inclinação do esgoto segue o DN novo (a jusante desce se faltar) — js/biminst.js trocarDn.
           DN fora da lista do material: não aplica. Tudo num lote: um Ctrl+Z desfaz. */
        var dnv = Number(valor); if (!(dnv > 0)) return { ok: false, erro: "DN inválido." };
        var BIi = global.BimInst, avF = ctx.deps && ctx.deps.avaliarFam;
        if (BIi && BIi.trocarDn && ctx.estado && ctx.estado.instalacoes) {
          var td = BIi.trocarDn(ctx.estado, avF, ids, dnv);
          if (!td.ok) return { ok: false, erro: td.erro };
          td.ops.forEach(function (o) { ops.push(o); });
          if (!ops.length) return { ok: false, erro: (td.avisos[0] || "Nada para mudar.") };
          return { ok: true, ops: ops, avisos: td.avisos };
        }
        ids.forEach(function (id) { ops.push({ op: "instAlterar", id: id, dn: dnv }); });
      } else if ((m = /^ajustar\.(estrut|rampa|guarda)\.(\w+)$/.exec(e))) {
        /* P9 — GANCHO: viga e pilar (justificação, deslocamentos, extensões, estilo de coluna —
           js/bimestrut.js), rampa e guarda-corpo, campo a campo. "Deslocamento do nível
           inicial/final" é o do nível de referência MAIS o da ponta: grava só a parte da ponta. */
        ids.forEach(function (id) {
          var c = elDe(ctx.estado, id); if (!c) return falha("Peça não encontrada: " + id + ".");
          var k = m[2], v = valor, cp = {}, campos = {};
          if (m[1] === "estrut" && (k === "deslocNivelIni" || k === "deslocNivelFim")) {
            var dk = k === "deslocNivelIni" ? "dIni" : "dFim", atual = BP.valor(ctx.res.porId[id], k === "deslocNivelIni" ? "STRUCTURAL_BEAM_END0_ELEVATION" : "STRUCTURAL_BEAM_END1_ELEVATION");
            if (!fin(Number(atual)) || !fin(Number(v))) return falha("Deslocamento inválido.");
            v = Math.round((Number(v) - (Number(atual) - (Number(c[dk]) || 0))) * 1e6) / 1e6; k = dk;
          }
          cp[k] = v === "" || v == null ? null : v; campos[m[1]] = cp;
          ops.push({ op: "ajustar", id: id, campos: campos });
        });
      } else if ((m = /^graute\.(\w+)$/.exec(e))) {
        /* EMBREVE: graute e armadura da parede (js/bimgraute.js) — op graute, campo a campo;
           o texto da tela ("10,0 mm", "20 MPa") vira o número da op; vazio volta ao padrão */
        var BG = global.BimGraute, vg = BG && BG.normalizar ? BG.normalizar(m[1], valor) : valor;
        if (vg === undefined) return { ok: false, erro: "Valor que não vale para este parâmetro." };
        ids.forEach(function (id) { var cg = {}; cg[m[1]] = vg; ops.push({ op: "graute", id: id, campos: cg }); });
      } else if ((m = /^instancia\.inst\.(.+)$/.exec(e))) {
        /* BOCAS DAS FAMÍLIAS DE CAIXA/RALO (18/12/2026): valor fora do que o corpo guarda NÃO é gravado — a mensagem traz os números (js/hidfambocas.js) */
        var HFBv = global.HidFamBocas, avFb = ctx.deps && ctx.deps.avaliarFam;
        if (HFBv && HFBv.validarEdicao && avFb && ctx.estado) { var vb = HFBv.validarEdicao(ctx.estado, avFb, ids, m[1], valor); if (!vb.ok) return { ok: false, erro: vb.erro }; }
        ids.forEach(function (id) { var o = {}; o[m[1]] = valor; ops.push({ op: "instancia", id: id, inst: o }); });
      } else if ((m = /^ajustarAmbiente\.(\w+)$/.exec(e))) {
        /* P2-D: Nome, Número, acabamentos, limite e deslocamentos do AMBIENTE (js/bimambiente.js);
           texto vazio = null (volta ao automático: número automático, nome "Ambiente") */
        ids.forEach(function (id) {
          if (!elDe(ctx.estado, id)) return falha("Ambiente não encontrado: " + id + ".");
          var cp = {}; cp[m[1]] = (valor === "" || valor == null) ? null : valor;
          ops.push({ op: "ajustarAmbiente", id: id, campos: cp });
        });
      } else return { ok: false, erro: "Este parâmetro não se edita aqui." };
      if (erro) return { ok: false, erro: erro };
      if (!ops.length) return { ok: false, erro: "Nada para mudar." };
      return { ok: true, ops: ops };
    },
    /* várias ops = UM lote (um Ctrl+Z desfaz tudo, B8) */
    empacotar: function (ops, rotulo, seq) {
      if (!ops || !ops.length) return null;
      if (ops.length === 1) return ops[0];
      return { op: "lote", id: "props-" + (seq != null ? seq : Date.now().toString(36)), origem: "propriedades", pedido: txt(rotulo).slice(0, 300), ops: ops };
    },

    /* ------------------------------------------------ tipos */
    /* os tipos que a categoria oferece no seletor do topo:
       [{ id, nome, familia, origem: "projeto"|"uso"|"catalogo", campos?, valores? }] */
    tiposDisponiveis: function (ctx, cat, famId) {
      var BP = BPm(), out = [], vistos = {};
      function add(t) { if (vistos[t.id]) return; vistos[t.id] = 1; out.push(t); }
      var R = BP && BP.REGISTRO[cat], fam = R && R.familia ? R.familia : null;
      var cg = ctx.catalogos || {};
      /* ELÉTRICA (28/12/2026, Rogério: "coloco outra família e ele não altera"): tomada, interruptor, luminária, quadro e caixa são famílias.
         A lista oferecia os tipos "em uso" (de outra origem), que a troca não sabia aplicar ("Este tipo não se troca por aqui", sem gravar
         nada). Agora: todos os tipos da família da peça e das outras famílias da MESMA função (tomada por tomada, luminária por luminária). */
      if (ehEletrica(cat) && famId) {
        arr(typeof cg.familia === "function" ? cg.familia(famId) : []).forEach(function (t) { add({ id: String(famId) + "|" + t.id, nome: t.nome, familia: t.familia || fam || "", origem: "familia", famId: String(famId), tipoFam: t.id, legado: !!t.legado }); });
        var g0 = funcaoDe(ctx, famId);
        if (g0 && typeof cg.familiasDaCategoria === "function") arr(cg.familiasDaCategoria(cat)).forEach(function (f) {
          if (String(f.id) === String(famId) || funcaoDe(ctx, f.id) !== g0) return;
          /* o seletor de tipo segue a mesma regra do "Trocar luminária": plafon de teto não vira arandela nem fita de sanca */
          if (cat === "luminaria" && global.EleSimbolos && !global.EleSimbolos.mesmaMontagem(famId, f.id)) return;
          arr(f.tipos).forEach(function (t) { add({ id: String(f.id) + "|" + t.id, nome: t.nome, familia: f.nome || String(f.id), origem: "familia", famId: String(f.id), tipoFam: t.id, legado: !!t.legado }); });
        });
        if (out.length) return out;
      }
      if (cat === "porta" || cat === "janela" || cat === "generico") {
        /* a família da peça vem primeiro, com os tipos dela (como antes) */
        arr(typeof cg.familia === "function" ? cg.familia(famId) : []).forEach(function (t) { add({ id: String(famId) + "|" + t.id, nome: t.nome, familia: t.familia || fam || "", origem: "familia", famId: String(famId), tipoFam: t.id, legado: !!t.legado }); });
        /* porta e janela: TODAS as outras famílias da mesma categoria (trocar por outra mantém a peça no mesmo vão) */
        if (cat !== "generico" && typeof cg.familiasDaCategoria === "function") {
          arr(cg.familiasDaCategoria(cat)).forEach(function (f) {
            if (String(f.id) === String(famId)) return;
            arr(f.tipos).forEach(function (t) { add({ id: String(f.id) + "|" + t.id, nome: t.nome, familia: f.nome || String(f.id), origem: "familia", famId: String(f.id), tipoFam: t.id }); });
          });
        }
        return out;
      }
      if (cg[cat] && cg[cat].length) cg[cat].forEach(function (t) {
        var it = { id: String(t.id), nome: t.nome, familia: t.familia || fam, origem: "catalogo" };
        /* o `campos` lazy do tipo de parede atravessa sem ser lido aqui (ler montaria as ~700 fotos) */
        var dsc = Object.getOwnPropertyDescriptor(t, "campos");
        if (dsc && dsc.get) Object.defineProperty(it, "campos", { enumerable: true, configurable: true, get: dsc.get }); else it.campos = t.campos;
        add(it);
      });
      arr(BP ? BP.tipos(ctx.estado, cat, ctx.deps) : []).forEach(function (t) {
        if (vistos[t.id]) return;
        add({ id: String(t.id), nome: t.nome, familia: fam, origem: t.projeto ? "projeto" : "uso", valores: t.valores, instancias: t.instancias });
      });
      return out;
    },
    /* trocar o tipo das peças selecionadas pelo item do seletor → ops */
    opsTrocarTipo: function (ctx, ids, cat, item) {
      var BP = BPm(), ops = [];
      if (!item) return { ok: false, erro: "Tipo não encontrado." };
      ids = ids.filter(function (id) { var p = ctx.res.porId[id]; return p && p.categoria === cat && p.tipoId !== item.id; });
      if (!ids.length) return { ok: false, erro: "As peças já são deste tipo." };
      if (item.origem === "familia") {
        var dpf = ctx.deps || {};
        /* OUTRA FAMÍLIA (29/10/2026): a instância troca de família e fica no MESMO vão — a hospedeira, a posição na parede, o giro e o
           peitoril não mudam (a op `instancia` com famId só troca a família; o `inst` da família velha não vale na nova, então só
           volta o que a nova família também tem: mesmo nome de parâmetro de instância — Largura, Altura, Peitoril…) */
        /* 14/11/2026 (print do Rogério: o clique no tipo Tigre da caixa de inspeção não fazia nada): a categoria CRUA da família (equipamento,
           loucas…) era comparada com a categoria da TELA (generico) — toda família hidro caía aqui com "não é de modelos genéricos". Compara
           na mesma régua da lista de peças (BimParam.catFamilia). */
        if (item.famId != null && BP && BP.catFamilia && BP.catFamilia({ famId: item.famId }, dpf) !== cat) return { ok: false, erro: "Esta família não é de " + (BP && BP.REGISTRO[cat] ? BP.REGISTRO[cat].nome.toLowerCase() : cat) + "." };
        /* revisão 14/11: em "modelos genéricos" (tudo que não é porta/janela/elétrica) a troca é só entre tipos da MESMA família —
           a caixa de inspeção não vira bacia pelo seletor de tipo */
        if (cat === "generico" && item.famId != null && ids.some(function (id) { var e0 = elDe(ctx.estado, id); return e0 && String(e0.famId) !== String(item.famId); })) return { ok: false, erro: "Em modelos genéricos o tipo troca só dentro da mesma família." };
        var fNova = item.famId != null && typeof dpf.familia === "function" ? dpf.familia(item.famId) : null;
        ids.forEach(function (id) {
          var el0 = elDe(ctx.estado, id), o = { op: "instancia", id: id, tipoId: String(item.tipoFam) };
          if (item.famId != null && el0 && String(el0.famId) !== String(item.famId)) {
            o.famId = String(item.famId);
            var manter = {}, tem = {}; arr(fNova && fNova.parametros).forEach(function (p) { if (p && p.escopo === "instancia" && !p.formula) tem[p.nome] = 1; });
            /* o que é do PROJETO e não da família (altura, circuito, comando) acompanha a troca, mesmo que a família nova não declare */
            if (ehEletrica(cat)) INST_ELE.forEach(function (k) { tem[k] = 1; });
            Object.keys(el0.inst || {}).forEach(function (k) { if (tem[k]) manter[k] = el0.inst[k]; });
            if (Object.keys(manter).length) o.inst = manter;
          }
          /* interruptor: os esquemas gravados (de onde saem o desenho no 3D e a composição do orçamento) seguem o TIPO escolhido; com o
             esquema antigo, trocar para paralelo não mudava nada */
          if (el0 && el0.inst && el0.inst.Esquemas && cat === "dispositivo_eletrico" && funcaoDe(ctx, item.famId || el0.famId) === "interruptor") {
            o.inst = o.inst || {}; o.inst.Esquemas = esquemasDoTipo(item.tipoFam);
          }
          ops.push(o);
        });
        return { ok: true, ops: ops };
      }
      if (cat === "forro" && item.origem !== "projeto") {   /* P2-B: o tipo do forro vai na op forro (catálogo pelo id, ou a foto das camadas); tipo do projeto = ajustarTipo, abaixo */
        var BFt = global.BimForro;
        ids.forEach(function (id) { var o = BFt ? BFt.opTrocarTipo(ctx.estado, id, item.campos && item.campos.forroTipoId ? item.campos.forroTipoId : item.id) : null; if (o) ops.push(o); });
        return ops.length ? { ok: true, ops: ops } : { ok: false, erro: "Tipo de forro não encontrado." };
      }
      if (cat === "telhado" && global.BimTelhado) {   /* P3: o tipo do telhado vai na op telhado (catálogo pelo id, ou a foto das camadas) */
        ids.forEach(function (id) { var o = global.BimTelhado.opTrocarTipo(ctx.estado, id, item.campos && item.campos.telhadoTipoId ? item.campos.telhadoTipoId : item.id); if (o) ops.push(o); });
        return ops.length ? { ok: true, ops: ops } : { ok: false, erro: "Tipo de telhado não encontrado." };
      }
      if (item.campos) { ids.forEach(function (id) { ops.push({ op: "ajustar", id: id, campos: clone(item.campos) }); }); return { ok: true, ops: ops }; }
      if (item.origem === "projeto") return { ok: true, ops: [{ op: "ajustarTipo", categoria: cat, tipoId: String(item.id), ids: ids.map(String) }] };
      if (item.perfilCatalogo) {
        /* perfil do catálogo (AISC): o tipo do projeto com esse perfil, ou um novo */
        var ja = arr(BP.tipos(ctx.estado, cat, ctx.deps)).filter(function (t) { return t.projeto && t.valores && t.valores.perfil === item.perfilCatalogo; })[0];
        if (ja) return { ok: true, ops: [{ op: "ajustarTipo", categoria: cat, tipoId: String(ja.id), ids: ids.map(String) }] };
        var nv = BP.criarTipo(ctx.estado, cat, item.perfilCatalogo, { perfil: item.perfilCatalogo, material: "aco" }, ids);
        return nv.ok ? { ok: true, ops: [nv.op] } : { ok: false, erro: nv.motivo };
      }
      /* tipo implícito em uso: vira tipo do projeto com o perfil de quem já é dele */
      if (cat === "pilar" || cat === "viga") {
        var amostra = elDe(ctx.estado, arr(item.instancias)[0]), val = BimPropsUI.valoresPerfil(amostra);
        if (!val) return { ok: false, erro: "Não achei o perfil deste tipo." };
        var r = BP.editarTipo(ctx.estado, cat, item.id, val, item.nome, ctx.deps);
        if (!r.ok) return { ok: false, erro: r.motivo };
        var op = r.op; op.ids = arr(op.ids).concat(ids.map(String)).filter(function (x, i, a) { return a.indexOf(x) === i; });
        return { ok: true, ops: [op] };
      }
      return { ok: false, erro: "Este tipo não se troca por aqui." };
    },

    /* ------------------------------------------------ Editar tipo */
    /* o diálogo de Propriedades de tipo: { cat, tipoId, nome, n, projeto,
       secoes:[{grupo, linhas}], rep } */
    modeloTipo: function (ctx, cat, tipoId) {
      var BP = BPm(); if (!BP) return null;
      var t = arr(BP.tipos(ctx.estado, cat, ctx.deps)).filter(function (q) { return String(q.id) === String(tipoId); })[0];
      if (!t || !t.instancias.length) return null;
      var rep = ctx.res.porId[t.instancias[0]]; if (!rep) return null;
      var elRep = elDe(ctx.estado, rep.id), famDef = null; try { famDef = elRep && elRep.famId != null && ctx.deps && typeof ctx.deps.familia === "function" ? ctx.deps.familia(elRep.famId) : null; } catch (eFd) { famDef = null; }
      function pFam(nome) { var k = txt(nome).toLowerCase(), r = null; arr(famDef && famDef.parametros).forEach(function (p) { if (p && txt(p.nome).toLowerCase() === k) r = p; }); return r; }
      /* TIPOS: Largura/Altura/Profundidade/Espessura das Cotas = o parâmetro de mesmo nome da família (editável no tipo, ou fórmula); sem ele, a linha some */
      var COTA = { famLargura: "Largura", famAltura: "Altura", famProfundidade: "Profundidade", famEspessuraFolha: "Espessura_folha" };
      var secoes = BP.secoes(rep, { lado: "tipo" }).map(function (s) {
        var linhas = [];
        s.itens.forEach(function (it) {
          var d = it.def, pf = null;
          if (famDef && d.calc && COTA[d.calc] && /^família \(tipo\)$/.test(txt(d.escrita))) {
            pf = pFam(COTA[d.calc]);
            if (!pf || it.valor == null || it.valor === "") return;
            var d2 = {}; Object.keys(d).forEach(function (k) { d2[k] = d[k]; });
            d2.escrita = pf.formula || pf.escopo === "instancia" ? null : "ajustarTipo.valores.fam:" + pf.nome; d2.leitura = !d2.escrita; d2.fonte = "familia"; d2.dado = d.dado;
            d = d2;
          }
          var ed = BimPropsUI.editor(ctx, d, [rep], { lado: "tipo" });
          if (ed.leitura && d.fonte === "familia" && /^FAM:/.test(txt(d.id))) { var pq = pFam(d.id.slice(4)); if (pq && pq.formula) ed.motivo = "Calculado pela fórmula: " + pq.formula; }
          else if (ed.leitura && pf && pf.formula) ed.motivo = "Calculado pela fórmula: " + pf.formula;
          linhas.push({ id: it.def.id, nome: it.def.nome, def: d, dado: d.dado, un: d.un || "", valor: it.valor, bruto: it.valor, texto: it.texto, editor: ed });
        });
        if (global.BimUnidades) global.BimUnidades.linhas([{ linhas: linhas }]);
        return { grupo: s.grupo, linhas: linhas };
      }).filter(function (s) { return s.linhas.length; });
      return { cat: cat, tipoId: String(t.id), nome: t.nome, projeto: !!t.projeto, n: t.instancias.length, instancias: t.instancias.slice(), secoes: secoes, rep: rep.id,
               /* TIPOS: tipo de família ainda da biblioteca (não é cópia da obra): editar pede duplicar */
               biblioteca: !t.projeto && !!famDef,
               familia: rep.porId.ELEM_FAMILY_PARAM ? rep.porId.ELEM_FAMILY_PARAM.valor : "" };
    },
    /* as mudanças do diálogo ({defId: valor lido}) → UMA op ajustarTipo */
    opTipo: function (ctx, mt, mudancas, nome) {
      var BP = BPm(), valores = {}, erro = null, perfil = null;
      Object.keys(mudancas || {}).forEach(function (defId) {
        var lin = null;
        mt.secoes.forEach(function (s) { s.linhas.forEach(function (l) { if (l.id === defId) lin = l; }); });
        if (!lin || lin.editor.leitura) { erro = erro || "\"" + (lin ? lin.nome : defId) + "\" não se edita aqui."; return; }
        var k = /^ajustarTipo\.valores\.(.+)$/.exec(txt(lin.def.escrita));
        if (!k) { erro = erro || "\"" + lin.nome + "\" não é do tipo."; return; }
        if (k[1] === "perfil") {
          var c = elDe(ctx.estado, mt.rep);
          perfil = perfil || BimPropsUI.valoresPerfil(c);
          var ch = perfil && BimPropsUI.chavePerfil(defId, perfil.forma);
          if (!ch) { erro = erro || "Medida que não existe nesta seção."; return; }
          perfil[ch] = mudancas[defId];
          if (perfil.forma === "circ" || perfil.forma === "tubo-circ") { /* altura = largura = diâmetro */ }
        } else valores[k[1]] = mudancas[defId];
      });
      if (erro) return { ok: false, erro: erro };
      if (perfil) Object.keys(perfil).forEach(function (q) { valores[q] = perfil[q]; });
      if (!Object.keys(valores).length && !nome) return { ok: false, erro: "Nada mudou." };
      var r = BP.editarTipo(ctx.estado, mt.cat, mt.tipoId, valores, nome || null, ctx.deps);
      if (r.ok) { var ev = BimPropsUI.conferirFamilia(ctx, mt, valores); if (ev) return { ok: false, erro: ev }; }
      return r.ok ? { ok: true, op: r.op, instancias: r.instancias } : { ok: false, erro: r.motivo };
    },
    /* TIPOS: família com valor novo no tipo — avalia a peça representante com os valores; se a família não aceita (medida ≤ 0, erro de fórmula), recusa com o motivo */
    conferirFamilia: function (ctx, mt, valores) {
      var ks = Object.keys(valores || {}).filter(function (k) { return k.indexOf("fam:") === 0; });
      if (!ks.length || !ctx.deps || typeof ctx.deps.avaliarFam !== "function") return null;
      var c = elDe(ctx.estado, mt.rep); if (!c || c.famId == null) return null;
      /* BOCAS DAS FAMÍLIAS DE CAIXA/RALO (18/12/2026): o "Editar tipo" passa por aqui — mesma faixa e mesma mensagem da instância (js/hidfambocas.js) */
      var HFBc = global.HidFamBocas;
      if (HFBc && HFBc.validarValoresTipo) { var vFb = {}; ks.forEach(function (k) { vFb[k] = valores[k]; }); var eFb = HFBc.validarValoresTipo(ctx.estado, ctx.deps.avaliarFam, c, vFb); if (eFb) return eFb; }
      var inst = clone(c.inst || {}), tv = clone(inst.$tipo || {});
      ks.forEach(function (k) { tv[k.slice(4)] = valores[k]; });
      inst.$tipo = tv;
      /* zero só onde a família usa zero (tipo ou padrão) ou onde o nome diz que é folga/recuo/pé: o resto é medida de peça */
      var famD = typeof ctx.deps.familia === "function" ? ctx.deps.familia(c.famId) : null, rec = null;
      ks.forEach(function (k) {
        var nome = k.slice(4), v = Number(valores[k]);
        if (rec || typeof valores[k] !== "number" || !(v <= 0)) return;
        var pf = null; arr(famD && famD.parametros).forEach(function (p) { if (p && txt(p.nome).toLowerCase() === nome.toLowerCase()) pf = p; });
        if (!pf || (pf.tipoDado !== "comprimento" && pf.tipoDado !== "numero" && pf.tipoDado !== "inteiro")) return;
        var temZero = pf.valor === 0 || arr(famD.tipos).some(function (t) { var q = t && t.valores ? t.valores[pf.nome] : undefined; return q === 0; });
        if (!temZero && !/(^|_)(pe|peitoril|base|folga|desloc\w*|recuo|offset|piso|inclinacao)($|_)/i.test(nome)) rec = "\"" + nome.replace(/_/g, " ") + "\" não pode ser zero nem negativo: é medida da peça.";
      });
      if (rec) return "A família não aceita esse valor: " + rec;
      var av = null; try { av = ctx.deps.avaliarFam(c.famId, c.tipoId, inst); } catch (e) { return "A família recusou o valor: " + (e && e.message); }
      if (av && av.ok === false) return "A família não aceita esse valor: " + txt(arr(av.erros)[0] || "medida inválida") + ".";
      return null;
    },
    /* "Duplicar…": tipo novo com os valores deste; as peças selecionadas passam para ele */
    opDuplicar: function (ctx, mt, nome, ids) {
      var BP = BPm(), nm = txt(nome).trim();
      if (!nm) return { ok: false, erro: "Dê um nome ao tipo novo." };
      if (arr(BP.tipos(ctx.estado, mt.cat, ctx.deps)).some(function (t) { return txt(t.nome).toLowerCase() === nm.toLowerCase(); })) return { ok: false, erro: "Já existe um tipo \"" + nm + "\" nesta categoria." };
      var t = arr(BP.tipos(ctx.estado, mt.cat, ctx.deps)).filter(function (q) { return String(q.id) === mt.tipoId; })[0];
      var val = t && t.projeto ? clone(t.valores) : {};
      if ((mt.cat === "pilar" || mt.cat === "viga") && !Object.keys(val).length) val = BimPropsUI.valoresPerfil(elDe(ctx.estado, mt.rep)) || {};
      Object.keys(val).forEach(function (k) { if (val[k] === null) delete val[k]; });
      delete val.marcaTipo;   /* o tipo novo ganha o código dele: com a Marca de tipo copiada, duas portas diferentes sairiam com a mesma P01 no quadro */
      var r = BP.criarTipo(ctx.estado, mt.cat, nm, val, ids);
      return r.ok ? { ok: true, op: r.op } : { ok: false, erro: r.motivo };
    },
    opRenomear: function (ctx, mt, nome) {
      var BP = BPm(), nm = txt(nome).trim();
      if (!nm) return { ok: false, erro: "O tipo precisa de nome." };
      if (arr(BP.tipos(ctx.estado, mt.cat, ctx.deps)).some(function (t) { return String(t.id) !== mt.tipoId && txt(t.nome).toLowerCase() === nm.toLowerCase(); })) return { ok: false, erro: "Já existe um tipo \"" + nm + "\" nesta categoria." };
      var r = BP.editarTipo(ctx.estado, mt.cat, mt.tipoId, {}, nm, ctx.deps);
      return r.ok ? { ok: true, op: r.op } : { ok: false, erro: r.motivo };
    },

    /* ================================================================ TELA */
    ativo: function () { try { return !!(global.BimPrevia && global.BimPrevia.modelador() && BPm() && global.BIM && global.BIM.editarEstado); } catch (e) { return false; } },
    _seq: 0,
    _G: null,
    _tela: null,   /* { uid, ids, filtro, extras, aoMudarExtra } da paleta na tela */

    /* o contexto da tela: o estado do editor e as dependências do registro */
    contextoTela: function () {
      var B = global.BIM, G = this._G, est = B && B.editarEstado ? B.editarEstado() : null;
      if (!est) return null;
      /* FLUIDEZ (17/10/2026): o esquema e o desenho da paleta pediam o contexto (o registro resolvido do modelo INTEIRO,
         ~20 ms no modelo médio) duas vezes por clique. Vale até o fim da tarefa e só para o MESMO estado do editor
         (op, desfazer e níveis trocam o estado → contexto novo). */
      /* ⚠ LISO (29/12/2026): valia só até o fim da tarefa, e cada CLIQUE numa parede refazia a conta do modelo inteiro (350 ms na casa de referência: a rede das
         instalações, os serviços, todas as peças) para mostrar uma peça. O estado do editor é TROCADO a cada operação, então o mesmo estado dá a mesma conta; o que
         vem de fora dele entra no carimbo. O que o carimbo não vê (família que chegou pela nuvem) vale no máximo CTX_VALE; quem grava família ou material chama esquecerContexto. */
      var mc = this._ctxTarefa, cb = this._carimbo(B, G), ag = Date.now();
      if (mc && mc.st === est.estado && mc.ops === est.ops && ag - mc.t < this.CTX_VALE && ag >= mc.t && igual(mc.fora.t, cb.t) && mc.fora.o.every(function (x, i) { return x === cb.o[i]; })) return mc.ctx;
      var ctxN = this._contextoTelaNovo(B, G, est);
      this._ctxTarefa = { st: est.estado, ops: est.ops, ctx: ctxN, fora: this._carimbo(B, G), t: ag };
      return ctxN;
    },
    CTX_VALE: 60000,
    /* o que o contexto lê FORA do estado do editor: `o` = objetos trocados quando mudam (comparados por identidade), `t` = texto */
    _carimbo: function (B, G) {
      function le(f) { try { return f(); } catch (e) { return null; } }
      return {
        o: [G || null, le(function () { return B.parametrosProjeto ? B.parametrosProjeto() : null; }), le(function () { return global.ConcUI && global.ConcUI.ultimoCalculo ? global.ConcUI.ultimoCalculo() : null; }),
            le(function () { return G && G._pesoOpts ? G._pesoOpts().densidades : null; }), le(function () { return global.BimMateriaisUI && global.BimMateriaisUI.ativo() ? global.BimMateriaisUI.lista() : null; }),
            global.HidFamilias || null, global.ClimFamilias || null, global.AlvTipos || null],
        t: [le(function () { return global.BimArqUI && global.BimArqUI.niveis ? JSON.stringify(global.BimArqUI.niveis()) : ""; }), le(function () { return global.AlvTipos ? Object.keys(global.AlvTipos.TIPOS).length : 0; }),
            le(function () { return G ? String(G._bimSel || "") : ""; })]
      };
    },
    esquecerContexto: function () { this._ctxTarefa = null; },
    _contextoTelaNovo: function (B, G, est) {
      try { if (G && G._famConfig) G._famConfig(); } catch (eF) {}
      var FU = global.FamiliaUI, A = Am(), AT = global.AlvTipos, RU = global.BimArqUI;
      function fam(id) { try { return FU && FU.obter ? FU.obter(id) : null; } catch (e) { return null; } }
      var deps = {
        avaliarFam: function (f, t, i) { return B.familiaAvaliar ? B.familiaAvaliar(f, t, i) : null; },
        categoriaFam: function (id) { var f = fam(id); return f ? f.categoria : null; },
        familia: fam, nomeFam: function (id) { var f = fam(id); return f ? f.nome : null; },
        niveis: RU && RU.niveis ? RU.niveis().map(function (n) { return { id: n.id, nome: n.nome, elevacao: +n.elevacao || 0 }; }) : [],
        /* P1-acab: os parâmetros do projeto da tela (BIM.parametrosProjeto) — os mesmos que o IFC leva */
        projeto: B.parametrosProjeto ? B.parametrosProjeto() : null,
        /* PROPRIEDADES FÍSICAS DO CONCRETO (js/concprops.js): o aço real do último Calcular, o γ informado para o material (painel Peso das peças) e o nome do material do projeto */
        concAco: function (id) { try { return global.ConcUI && global.ConcUI.acoDaPeca ? global.ConcUI.acoDaPeca(id, est.estado) : null; } catch (eCa) { return null; } },
        pesoUsuario: function (nome) {
          try {
            var dn = G && G._pesoOpts ? G._pesoOpts().densidades : null, k = global.BimPeso ? global.BimPeso.chaveMaterial(nome) : null;
            return dn && k && dn[k] ? dn[k] : null;
          } catch (ePu) { return null; }
        },
        nomeMaterialProj: function (id) { try { var mp = global.BimMateriaisUI && global.BimMateriaisUI.ativo() ? global.BimMateriaisUI.porId(id) : null; return mp ? mp.nome : null; } catch (eNm) { return null; } },
        mep: true   /* P12: tubos, conexões, acessórios, eletrodutos e eletrocalhas entram na paleta */
      };
      var cat = {};
      try {
        /* 30/11/2026: são ~700 tipos — a FOTO de cada um (tipoParede) só é montada quando alguém escolhe aquele item (getter);
           antes eram 171 fotos montadas a cada abertura da paleta. `familia` = o grupo do tipo (o seletor junta por ele). */
        if (AT && A) cat.parede = AT.listar().map(function (t) {
          var it = { id: t.id, nome: t.rotulo, familia: t.grupo || "" }, foto;
          Object.defineProperty(it, "campos", { enumerable: true, configurable: true, get: function () {
            if (foto === undefined) { var tp = null; try { tp = A.tipoParede(AT.tipo(t.id)); } catch (eTp) { tp = null; } foto = tp ? { tipoParede: tp } : null; }
            return foto;
          } });
          return it;
        });
        /* o seletor abre um cabeçalho a cada troca de `familia`: os tipos do mesmo grupo vão juntos (na ordem em que o grupo aparece) */
        if (cat.parede) { var ordG = {}, nG = 0; cat.parede.forEach(function (it, i) { if (!(it.familia in ordG)) ordG[it.familia] = nG++; it._i = i; });
          cat.parede.sort(function (x, y) { return ordG[x.familia] - ordG[y.familia] || x._i - y._i; }); }
      } catch (eP) {}
      if (A) {
        cat.laje = A.TIPOS_LAJE.map(function (t) { return { id: t.id, nome: t.rotulo, campos: { tipoLaje: t } }; });
        cat.escada = A.TIPOS_ESCADA.map(function (t) { return { id: t.id, nome: t.rotulo, campos: { escada: { tipoId: t.id, emax: t.emax, pmin: t.pmin, piso: t.piso, larguraMin: t.larguraMin } } }; });
      }
      if (global.BimForro) cat.forro = global.BimForro.TIPOS.map(function (t) { return { id: t.id, nome: t.rotulo, campos: { forroTipoId: t.id } }; });   /* P2-B */
      if (global.BimTelhado) cat.telhado = global.BimTelhado.TIPOS.map(function (t) { return { id: t.id, nome: t.rotulo, campos: { telhadoTipoId: t.id } }; });   /* P3 */
      cat.familia = function (famId) { var f = fam(famId); return f ? arr(f.tipos).map(function (t) { return { id: t.id, nome: t.nome, familia: f.nome, legado: !!t.legado }; }) : []; };
      /* SELETOR DE TIPO DE VERDADE (29/10/2026): todas as famílias carregadas da MESMA categoria (biblioteca do sistema + famílias do
         projeto), cada uma com os tipos dela — janela só troca por janela, porta por porta */
      cat.familiasDaCategoria = function (categoria) {
        var l = []; try { l = FU && FU.biblioteca ? FU.biblioteca({ registro: false }) : []; } catch (eB) { l = []; }
        return arr(l).filter(function (f) { return f && f.id && f.categoria === categoria && !f.oculta && arr(f.tipos).length; });
      };
      return this.contexto(est.estado, deps, { catalogos: cat });
    },
    /* a seleção atual: a do desenho de precisão (Ctrl+clique soma) quando ela
       contém a peça clicada; senão só a peça */
    _idsSelecao: function (id) {
      var ids = [String(id)];
      try {
        var pr = global.BIM && global.BIM.precisao ? global.BIM.precisao() : null, sel = pr && pr.selecao ? pr.selecao().map(String) : [];
        /* FLUIDEZ (17/10/2026): tubos e peças de instalação moram na seleção do 3D (BIM.selecao), não na do desenho de
           precisão — sem isto, vários tubos selecionados mostravam só o primeiro (sem ‹vários›) */
        try { var su = global.BIM && global.BIM.selecao ? (global.BIM.selecao().uids || []) : []; su.forEach(function (u) { u = String(u); if (/^edit:/.test(u) && sel.indexOf(u.slice(5)) < 0) sel.push(u.slice(5)); }); } catch (eS) {}
        if (sel.length > 1 && sel.indexOf(String(id)) >= 0) ids = sel;
      } catch (e) {}
      return ids;
    },

    /* o esquema que vai para o BimShell.pintarProps: ele desenha com `render`.
       null = esta peça não é do registro (IFC importado, instalação) — fica a
       tela de antes. opts.extras = seções no formato antigo (orçamento,
       estilo, abertura…), opts.aoMudarExtra = quem trata a mudança delas. */
    esquema: function (info, G, opts) {
      if (!this.ativo() || !info || !/^edit:/.test(String(info.uid || ""))) return null;
      this._G = G || this._G;
      var id = String(info.uid).slice(5), ctx = this.contextoTela();
      if (!ctx || !ctx.res.porId[id]) return null;
      var self = this, ids = this._idsSelecao(id).filter(function (x) { return !!ctx.res.porId[x]; });
      var antes = this._tela && this._tela.uid === info.uid && igual(this._tela.idsTodos, ids) ? this._tela.filtro : null;
      this._tela = { uid: info.uid, info: info, idsTodos: ids, filtro: antes, extras: (opts && opts.extras) || [], aoMudarExtra: opts && opts.aoMudarExtra };
      var p0 = ctx.res.porId[id];
      /* SELECIONAR INSTÂNCIAS (14/10/2026): com várias peças o título diz quantas ("12 selecionados") */
      return { bp1: true, daPeca: true, uid: info.uid, semEditarTipo: true, lote: ids.length > 1 ? ids.length : 0, titulo: ids.length > 1 ? ids.length + " selecionados" : p0.nomeCategoria, icone: p0.categoria === "parede" ? "parede" : (p0.categoria === "pilar" ? "pilar" : (p0.categoria === "ambiente" ? "ambiente" : "quadrado")), secoes: [],
               render: function (corpo) { self.render(corpo); },
               onMudar: function (pid, valor) {
                 /* ELEVAR: a seção Elevação é do js/bimelevarui.js (as peças do filtro da paleta) */
                 if (/^elev:/.test(String(pid)) && global.BimElevarUI) { var md0 = self._md, ids0 = md0 && md0.ids && md0.ids.length ? md0.ids : (self._tela ? self._tela.idsTodos : []); global.BimElevarUI.mudarCampo(ids0, pid, valor); self.aoMudarModelo(); return; }
                 if (self._tela && typeof self._tela.aoMudarExtra === "function") self._tela.aoMudarExtra(pid, valor); } };
    },
    /* o modelo mudou (op nova, desfazer, refazer, níveis): a paleta na tela se refaz */
    aoMudarModelo: function () {
      var self = this;
      if (this._agendado) return;
      this._agendado = true;
      setTimeout(function () { self._agendado = false; self.repintar(); }, 0);
    },
    repintar: function () {
      var S = global.BimShell, pr = S && S._estado ? S._estado.props : null;
      if (!pr || !pr.bp1 || !this._tela) return;
      var corpo = S._raiz ? S._raiz.querySelector(".rv-props .rv-doca-corpo") : null;
      if (!corpo) return;
      var ctx = this.contextoTela(), id = String(this._tela.uid).slice(5);
      if (!ctx || !ctx.res.porId[id]) { try { S.pintarProps(null); } catch (e) {} return; }
      this.render(corpo);
    },
    _status: function (t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} },
    /* manda as ops para o editor: uma → b2Op/instanciaAlterar; várias → lote */
    despachar: function (ops, rotulo) {
      var B = global.BIM; if (!B || !ops || !ops.length) return false;
      if (ops.length === 1) {
        var o = ops[0];
        if (o.op === "instancia") return B.instanciaAlterar ? B.instanciaAlterar(o.id, { famId: o.famId, tipoId: o.tipoId, inst: o.inst }) : false;
        if (o.op === "instAlterar" || o.op === "instSistema") return B.instOp ? B.instOp(o) : false;   /* P12: instalações */
        return B.b2Op ? B.b2Op(o) : false;
      }
      return B.editarLote ? B.editarLote(this.empacotar(ops, rotulo, ++this._seq + "-" + Date.now().toString(36))) : false;
    },

    /* --------------------------------------------- grupos recolhidos */
    _chaveGrupos: function () {
      var u = null;
      try { u = global.Auth && global.Auth.usuario ? global.Auth.usuario() : null; } catch (e) { u = null; }
      return "orcapro:bim:props-grupos:v1:" + (u ? (u._usuarioId || u.email || "local") : "local");
    },
    _recolhidos: function () {
      try { var o = JSON.parse(global.localStorage.getItem(this._chaveGrupos()) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; }
    },
    _recolher: function (grupo, sim) {
      try { var o = this._recolhidos(); if (sim) o[grupo] = 1; else delete o[grupo]; global.localStorage.setItem(this._chaveGrupos(), JSON.stringify(o)); } catch (e) {}
    },

    /* --------------------------------------------- desenho */
    render: function (corpo) {
      var self = this, ctx = this.contextoTela(); if (!ctx || !this._tela) return;
      var doc = corpo.ownerDocument || document;
      /* o foco volta para o mesmo campo depois de refazer (Tab segue) */
      var ae = doc.activeElement, focoId = ae && corpo.contains(ae) ? ae.getAttribute("data-bp1-foco") : null;
      var md = this.modelo(ctx, this._tela.idsTodos, this._tela.filtro);
      this._tela.filtro = md.filtro; this._ctx = ctx; this._md = md;
      /* a rolagem fica onde estava (refazer a paleta não a joga para o topo) */
      var mesma = corpo.getAttribute("data-bp1-uid") === String(this._tela.uid), rolagem = mesma ? corpo.scrollTop : 0;
      corpo.setAttribute("data-bp1-uid", String(this._tela.uid));
      corpo.innerHTML = "";
      var raiz = el(doc, "div", "bp1-paleta"); raiz.setAttribute("data-bp1", "paleta");
      corpo.appendChild(raiz);
      /* SELECIONAR INSTÂNCIAS (14/10/2026): "N selecionados" no alto — o valor diferente entre elas é ‹vários› */
      if (arr(this._tela.idsTodos).length > 1) { var nl = el(doc, "div", "bp1-lote", this._tela.idsTodos.length + " selecionados — o que muda aqui vale para todas (um Ctrl+Z)"); nl.setAttribute("data-bp1", "lote"); raiz.appendChild(nl); }
      raiz.appendChild(this._topo(doc, ctx, md));
      /* ponto de luz (28/12/2026): "Trocar luminária" pela foto, com onde aplicar (js/eletrocaluz.js) */
      if (global.EleTrocaLuz && md.tipo && md.tipo.cat === "luminaria") { var trl = global.EleTrocaLuz.bloco(doc, ctx, md); if (trl) raiz.appendChild(trl); }
      raiz.appendChild(this._linhaFiltro(doc, ctx, md));
      var tb = el(doc, "table", "rv-params bp1-params"), rec = this._recolhidos();
      /* seções de fora do registro, pedidas UMA vez por pintura; a marcada `topo` (o eletroduto: caminho, material, diâmetro) abre a paleta */
      var fora = md.ids.length === 1 && md.pecas[0].id === String(this._tela.uid).slice(5) ? arr(typeof this._tela.extras === "function" ? this._tela.extras() : this._tela.extras) : [];
      fora.forEach(function (s) { if (s && s.topo) tb.appendChild(self._grupoExtra(doc, s, !!rec["extra:" + s.nome])); });
      md.secoes.forEach(function (s) { tb.appendChild(self._grupo(doc, ctx, md, s, !!rec[s.grupo])); });
      /* as seções de fora do registro (orçamento, estilo, abertura…), só com uma peça */
      /* ELEVAR (js/bimelevarui.js, 15/10/2026): Elevação da base/do topo (e o nível de referência) da peça que NÃO está
         presa a nível — também com várias peças (‹vários›; mudar move todas pelo mesmo tanto, um Ctrl+Z) */
      try { var EU = global.BimElevarUI, sEl = EU && EU.secaoPaleta ? EU.secaoPaleta(md.ids) : null; if (sEl) tb.appendChild(self._grupoExtra(doc, sEl, !!rec["extra:" + sEl.nome])); } catch (eEl) {}
      /* ACABAMENTO E COR (js/metalacab.js): pilar e viga de aço do modelador — também com várias peças (‹vários›, um Ctrl+Z) */
      try { var MCu = global.MetalCriarUI, sAc = MCu && MCu.secaoPaleta ? MCu.secaoPaleta(md.ids) : null; if (sAc) tb.appendChild(self._grupoExtra(doc, sAc, !!rec["extra:" + sAc.nome])); } catch (eAc) {}
      /* N23 (25/10/2026): a peça do hidrossanitário — "Ligar esta peça" (js/hidkitui.js), com o automático desligado ou para refazer */
      try { var HSu = global.HidSubirTuboUI, sHs = HSu && HSu.secaoPaleta ? HSu.secaoPaleta(md.ids) : null; if (sHs) tb.appendChild(self._grupoExtra(doc, sHs, !!rec["extra:" + sHs.nome])); } catch (eHs) {}   /* SUBIR/DESCER TRECHO (js/hidsubirtuboui.js): o tubo horizontal do hidro */
      try { var HKu = global.HidKitUI, sHk = HKu && HKu.secaoPaleta ? HKu.secaoPaleta(md.ids) : null; if (sHk) tb.appendChild(self._grupoExtra(doc, sHk, !!rec["extra:" + sHk.nome])); } catch (eHk) {}
      /* FAMÍLIAS CAIXAS (14/11/2026): a caixa sifonada LEGADA (projeto salvo) — "Atualizar para as medidas da ficha" (js/hidcaixaficha.js) */
      try { var HCf = global.HidCaixaFicha, sCf = HCf && HCf.secaoPaleta ? HCf.secaoPaleta(md.ids) : null; if (sCf) tb.appendChild(self._grupoExtra(doc, sCf, !!rec["extra:" + sCf.nome])); } catch (eCf) {}
      /* BOCAS DA CAIXA (18/12/2026): o dado gravado fora da faixa (Entrada prof fundo demais) — aviso com os números e as duas correções (js/hidfambocas.js) */
      try { var HFBu = global.HidFamBocas, sFb = HFBu && HFBu.secaoPaleta ? HFBu.secaoPaleta(md.ids) : null; if (sFb) tb.appendChild(self._grupoExtra(doc, sFb, !!rec["extra:" + sFb.nome])); } catch (eFb) {}
      fora.forEach(function (x) { if (!x || !x.topo) tb.appendChild(self._grupoExtra(doc, x, !!rec["extra:" + x.nome])); });   /* P2-C: extras pode ser função (fresca a cada pintura) */
      raiz.appendChild(tb);
      if (ctx.res.avisos && ctx.res.avisos.length) {
        var av = ctx.res.avisos.filter(function (a) { return md.pecas.some(function (p) { return a.indexOf(p.id) >= 0; }); });
        if (av.length) raiz.appendChild(el(doc, "div", "rv-p-aviso", av.join(" ")));
      }
      if (global.BimShell && global.BimShell.ordenarProps) global.BimShell.ordenarProps(corpo);
      corpo.scrollTop = rolagem;
      if (focoId) { var f = raiz.querySelector('[data-bp1-foco="' + focoId + '"]'); if (f) try { f.focus({ preventScroll: true }); } catch (eF) {} }
    },
    _topo: function (doc, ctx, md) {
      var self = this, topo = el(doc, "div", "rv-tipo bp1-topo"), mini = el(doc, "div", "rv-tipo-mini");
      try { mini.innerHTML = (global.IconesBim || global.Icones) ? (global.IconesBim || global.Icones).get(md.tipo && md.tipo.cat === "parede" ? "parede" : (md.tipo && md.tipo.cat === "pilar" ? "pilar" : "quadrado"), 32) : ""; } catch (e) {}
      var foto = this._foto(doc, ctx, md, function (cx) { if (cx.parentNode === topo) { topo.replaceChild(mini, cx); topo.className = topo.className.replace(" bp1-topo-foto", ""); } });
      if (foto) topo.className += " bp1-topo-foto";
      /* parede: no lugar do ícone genérico, a miniatura do tipo que está na peça (o clique nela também abre a troca) */
      if (!foto && md.tipo && md.tipo.cat === "parede" && !md.tipo.varios && global.BimTipoCartoes) {
        var svgT = ""; try { svgT = global.BimTipoCartoes.miniatura(global.BimTipoCartoes.ler({ id: md.tipo.tipoId, nome: md.tipo.nome, campos: elDe(ctx.estado, md.ids[0]) }, global.AlvTipos)); } catch (eM) { svgT = ""; }
        if (svgT) { mini.innerHTML = svgT; mini.className += " bp1-mini-parede"; mini.title = "Trocar o tipo"; mini.onclick = function () { var b = topo.querySelector("button.bp1-tipo"); if (b && !b.disabled) b.click(); }; }
      }
      topo.appendChild(foto || mini);
      var sel = el(doc, "div", "rv-tipo-sel bp1-tipo-sel");
      if (!md.tipo) {
        sel.appendChild(el(doc, "div", "bp1-tipo-fam", "Várias categorias"));
        sel.appendChild(el(doc, "div", "bp1-tipo-nome", "Comum (" + md.pecas.length + ")"));
      } else {
        var bt = el(doc, "button", "bp1-tipo"); bt.type = "button";
        bt.setAttribute("aria-haspopup", "listbox"); bt.setAttribute("aria-expanded", "false"); bt.setAttribute("data-bp1-foco", "tipo");
        bt.setAttribute("data-bp1", "tipo");
        bt.appendChild(el(doc, "span", "bp1-tipo-fam", md.tipo.familia || ""));
        bt.appendChild(el(doc, "span", "bp1-tipo-nome", md.tipo.nome || ""));
        bt.title = "Trocar o tipo" + (md.pecas.length > 1 ? " das " + md.pecas.length + " peças" : "");
        if (!md.tipo.editavel && !md.tipo.varios) bt.disabled = true;
        bt.onclick = function () { self._abrirTipos(doc, sel, bt, ctx, md); };
        if (foto && !bt.disabled) { foto.title = bt.title; foto.style.cursor = "pointer"; foto.onclick = function () { bt.click(); }; }
        sel.appendChild(bt);
      }
      topo.appendChild(sel);
      return topo;
    },
    /* o RETRATO da peça escolhida no modelo (24/12/2026, js/retratopeca.js): porta, janela, móvel, louça — com as medidas DESTA peça, não as do tipo.
       Várias peças de tipos diferentes, parede, pilar: fica o ícone de sempre */
    _foto: function (doc, ctx, md, semFoto) {
      var R = global.RetratoPeca, e0 = md.tipo && !md.tipo.varios && md.pecas.length ? elDe(ctx.estado, md.pecas[0].id) : null, f = null;
      if (!e0 || e0.famId == null || !R || !R.quadro || !R.disponivel()) return null;
      try { f = ctx.deps && typeof ctx.deps.familia === "function" ? ctx.deps.familia(e0.famId) : null; } catch (e) { f = null; }
      return R.quadro(doc, { famId: String(e0.famId), tipoId: e0.tipoId, inst: e0.inst || {}, categoria: f ? f.categoria : "", alt: md.tipo.nome || "", semFoto: semFoto });
    },
    /* a foto de cada tipo na lista do topo (trocar a porta colocada): só dos que estão à vista */
    _fotosTipos: function (ul, itens, ctx) {
      var R = global.RetratoPeca; if (this._vitrine) { this._vitrine.parar(); this._vitrine = null; }
      if (!R || !R.vitrine || !R.disponivel()) return;
      function cat(t) { try { var f = ctx.deps && ctx.deps.familia ? ctx.deps.familia(t.famId) : null; return f ? f.categoria : ""; } catch (e) { return ""; } }
      this._vitrine = R.vitrine(ul, { itens: ul.querySelectorAll("img[data-bp1-foto]"),
        foto: function (im, cb) { var t = itens[+im.getAttribute("data-bp1-foto")]; return R.pedir(t.famId, t.tipoFam, R.medida("cartao", cat(t)), cb); },
        por: function (im, src) { if (src) im.src = src; } });
    },
    _linhaFiltro: function (doc, ctx, md) {
      var self = this, lin = el(doc, "div", "rv-tipo-linha bp1-linha");
      if (md.cats.length > 1) {
        var s = el(doc, "select", "bp1-filtro"); s.setAttribute("aria-label", "Categoria das propriedades"); s.setAttribute("data-bp1-foco", "filtro");
        var oc = el(doc, "option", null, "Comum (" + md.cats.reduce(function (a, c) { return a + c.n; }, 0) + ")"); oc.value = "comum"; s.appendChild(oc);
        md.cats.forEach(function (c) { var o = el(doc, "option", null, c.nome + " (" + c.n + ")"); o.value = c.cat; s.appendChild(o); });
        s.value = md.filtro;
        s.onchange = function () { self._tela.filtro = s.value; self.repintar(); };
        lin.appendChild(s);
      } else lin.appendChild(el(doc, "b", null, md.cats.length ? md.cats[0].nome + " (" + md.cats[0].n + ")" : ""));
      var et = el(doc, "button", "rv-btn-tipo", "Editar tipo"); et.type = "button"; et.setAttribute("data-bp1", "editar-tipo"); et.setAttribute("data-bp1-foco", "editar-tipo");
      et.disabled = !(md.tipo && md.tipo.tipoId && md.tipo.editavel);
      if (et.disabled) et.title = md.tipo && md.tipo.varios ? "As peças são de tipos diferentes" : "Esta peça não tem tipo editável";
      et.onclick = function () { self.abrirEditarTipo(md.tipo.cat, md.tipo.tipoId); };
      lin.appendChild(et);
      /* o menu: Renumerar as marcas da categoria */
      var mb = el(doc, "button", "rv-btn-tipo bp1-menu-btn", "Menu"); mb.type = "button"; mb.setAttribute("aria-haspopup", "menu"); mb.setAttribute("aria-expanded", "false");
      mb.setAttribute("data-bp1", "menu"); mb.setAttribute("data-bp1-foco", "menu");
      var menu = el(doc, "div", "bp1-menu"); menu.setAttribute("role", "menu"); menu.hidden = true;
      var cats = md.filtro === "comum" ? md.cats.map(function (c) { return c.cat; }) : [md.filtro];
      cats.forEach(function (cat) {
        var R = BPm().REGISTRO[cat]; if (!R || !R.prefixo || R.virtual) return;
        var it = el(doc, "button", "bp1-menu-item", "Renumerar marcas de " + R.nome); it.type = "button"; it.setAttribute("role", "menuitem"); it.setAttribute("data-bp1", "renumerar:" + cat);
        it.onclick = function () { fechar(); self.renumerar(cat); };
        menu.appendChild(it);
      });
      if (!menu.childNodes.length) mb.disabled = true;
      function fechar() { menu.hidden = true; mb.setAttribute("aria-expanded", "false"); }
      mb.onclick = function () { var abre = menu.hidden; menu.hidden = !abre; mb.setAttribute("aria-expanded", abre ? "true" : "false"); if (abre && menu.firstChild) menu.firstChild.focus(); };
      menu.onkeydown = function (ev) { if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); fechar(); mb.focus(); } };
      var caixa = el(doc, "span", "bp1-menu-caixa"); caixa.appendChild(mb); caixa.appendChild(menu);
      lin.appendChild(caixa);
      return lin;
    },
    _cabGrupo: function (doc, nome, fechado, chave) {
      var self = this, tr = el(doc, "tr", "bp1-g"), th = el(doc, "th"); th.colSpan = 2;
      var b = el(doc, "button", "bp1-g-btn"); b.type = "button"; b.setAttribute("aria-expanded", fechado ? "false" : "true"); b.setAttribute("data-bp1-foco", "g:" + chave);
      b.appendChild(el(doc, "span", "rv-seta", fechado ? "►" : "▼")); b.appendChild(doc.createTextNode(nome));
      b.onclick = function () {
        var tb = tr.parentNode, ab = b.getAttribute("aria-expanded") === "true";
        b.setAttribute("aria-expanded", ab ? "false" : "true"); b.firstChild.textContent = ab ? "►" : "▼";
        if (tb) tb.classList.toggle("bp1-fechado", ab);
        self._recolher(chave, ab);
      };
      th.appendChild(b); tr.appendChild(th);
      return tr;
    },
    _grupo: function (doc, ctx, md, s, fechado) {
      var self = this, tb = el(doc, "tbody", fechado ? "bp1-fechado" : null); tb.setAttribute("data-bp1-grupo", s.grupo);
      tb.appendChild(this._cabGrupo(doc, s.grupo, fechado, s.grupo));
      s.linhas.forEach(function (l) { tb.appendChild(self._linha(doc, ctx, md, l)); });
      return tb;
    },
    _grupoExtra: function (doc, s, fechado) {
      var self = this, tb = el(doc, "tbody", "bp1-extra" + (fechado ? " bp1-fechado" : "")); tb.setAttribute("data-bp1-grupo", "extra:" + s.nome);
      tb.appendChild(this._cabGrupo(doc, s.nome, fechado, "extra:" + s.nome));
      arr(s.params).forEach(function (p) {
        var tr = el(doc, "tr", "bp1-p" + (p.leitura ? " rv-p-off" : ""));
        var tdNm = el(doc, "td", "rv-p-nome", p.rotulo + (p.unidade ? " (" + p.unidade + ")" : "")); tdNm.title = tdNm.textContent; tr.appendChild(tdNm);
        var td = el(doc, "td", "rv-p-val");
        try { td.appendChild(global.BimShell._campo(p)); } catch (e) { td.appendChild(el(doc, "span", "rv-p-ro", txt(p.valor))); }
        tr.appendChild(td); tb.appendChild(tr);
      });
      return tb;
    },
    _linha: function (doc, ctx, md, l) {
      var self = this, ed = l.editor, tr = el(doc, "tr", "bp1-p" + (ed.leitura ? " rv-p-off" : ""));
      tr.setAttribute("data-bp1-param", l.id);
      var nome = el(doc, "td", "rv-p-nome"); nome.appendChild(doc.createTextNode(l.nome)); nome.title = l.nome;
      if (l.orc && l.orc.quantidade) { var cif = el(doc, "span", "bp1-orc", "$"); cif.title = "Entra no orçamento como " + (l.unOrc || l.un || "quantidade"); nome.appendChild(cif); }
      tr.appendChild(nome);
      var td = el(doc, "td", "rv-p-val"), idCampo = "bp1-c-" + l.id.replace(/[^A-Za-z0-9_-]/g, "_");
      nome.id = idCampo + "-r";
      if (ed.leitura) {
        var ro = el(doc, "span", "rv-p-ro", l.varios ? VARIOS : (l.texto || "")); ro.title = ed.motivo || ""; td.appendChild(ro);
      } else {
        var campo = this._campo(doc, ctx, md, l, idCampo);
        td.appendChild(campo);
      }
      var er = el(doc, "div", "bp1-erro"); er.setAttribute("role", "alert"); er.hidden = true; er.id = idCampo + "-e";
      td.appendChild(er);
      tr.appendChild(td);
      return tr;
    },
    _campo: function (doc, ctx, md, l, idCampo) {
      var self = this, ed = l.editor, c;
      function erro(tr, m) {
        var er = tr.querySelector(".bp1-erro"), inp = tr.querySelector("[data-bp1-foco]");
        if (er) { er.textContent = m || ""; er.hidden = !m; }
        if (inp) { if (m) { inp.setAttribute("aria-invalid", "true"); inp.setAttribute("aria-describedby", er.id); } else { inp.removeAttribute("aria-invalid"); inp.removeAttribute("aria-describedby"); } }
      }
      function gravar(bruto, alvo) {
        var tr = alvo.closest ? alvo.closest("tr") : null;
        var r = self.editar(l.id, bruto);
        if (!r.ok) { if (tr) erro(tr, r.erro); return false; }
        if (tr) erro(tr, null);
        return true;
      }
      if (ed.tipo === "lista") {
        c = el(doc, "select");
        if (l.varios) { var ov = el(doc, "option", null, VARIOS); ov.value = "\u0000"; ov.disabled = true; ov.selected = true; c.appendChild(ov); }
        /* 30/11/2026: opção com `grupo` (os 700 tipos de parede) entra num <optgroup> — o grupo na ordem em que aparece; sem grupo, no topo */
        var gruposL = {};
        arr(ed.opcoes).forEach(function (o) {
          var op = el(doc, "option", null, o.rotulo); op.value = o.id; if (!l.varios && String(l.bruto == null ? "" : l.bruto) === o.id) op.selected = true;
          if (!o.grupo) { c.appendChild(op); return; }
          if (!gruposL[o.grupo]) { gruposL[o.grupo] = el(doc, "optgroup"); gruposL[o.grupo].label = o.grupo; c.appendChild(gruposL[o.grupo]); }
          gruposL[o.grupo].appendChild(op);
        });
        c.onchange = function () { gravar(c.value, c); };
      } else if (ed.tipo === "simnao") {
        c = el(doc, "input"); c.type = "checkbox"; c.checked = !l.varios && !!l.bruto; c.indeterminate = !!l.varios;
        c.onchange = function () { gravar(c.checked, c); };
      } else {
        c = el(doc, "input"); c.type = "text";
        if (ed.tipo === "numero") c.setAttribute("inputmode", "decimal");
        var orig = l.varios ? "" : (ed.tipo === "numero" ? numCampo(l.bruto, l.def) : txt(l.bruto));
        c.value = orig;
        if (l.varios) c.placeholder = VARIOS;
        c.setAttribute("data-bp1-orig", orig);
        /* ⚠ Enter grava e o `change` do blur NÃO pode gravar de novo: o
           navegador dispara o change quando o campo perde o foco (inclusive
           ao ser trocado pela paleta refeita) — era uma op em dobro, e o
           Ctrl+Z parecia não desfazer. Gravou, o valor vira o "original". */
        function confirmar() {
          if (c.value === c.getAttribute("data-bp1-orig")) return;
          if (gravar(c.value, c)) c.setAttribute("data-bp1-orig", c.value);
        }
        c.onkeydown = function (ev) {
          if (ev.key === "Enter") { ev.preventDefault(); ev.stopPropagation(); if (c.value !== c.getAttribute("data-bp1-orig")) confirmar(); else c.blur(); }
          else if (ev.key === "Escape") {   /* Esc cancela: volta o valor e tira o erro */
            ev.preventDefault(); ev.stopPropagation();
            c.value = c.getAttribute("data-bp1-orig"); var tr = c.closest ? c.closest("tr") : null; if (tr) erro(tr, null); c.blur();
          }
        };
        c.onchange = confirmar;
      }
      c.id = idCampo; c.setAttribute("aria-labelledby", idCampo + "-r");
      c.setAttribute("data-bp1-foco", "p:" + l.id); c.setAttribute("data-rv-p", "bp1:" + l.id);
      if (ed.tipoAfeta) c.title = "Parâmetro do tipo: muda todas as peças deste tipo.";
      if (ed.tipo === "numero" && l.un) {
        var w = el(doc, "span", "bp1-num"); w.appendChild(c); w.appendChild(el(doc, "span", "bp1-un", l.un)); return w;
      }
      return c;
    },

    /* uma edição na paleta (também é a porta do e2e): lê, valida, faz as
       ops e manda. → { ok, erro?, ops? } */
    editar: function (defId, bruto) {
      var ctx = this.contextoTela(), md = ctx && this._tela ? this.modelo(ctx, this._tela.idsTodos, this._tela.filtro) : null;
      if (!md) return { ok: false, erro: "Nada selecionado." };
      var lin = null; md.secoes.forEach(function (s) { s.linhas.forEach(function (l) { if (l.id === defId) lin = l; }); });
      if (!lin) return { ok: false, erro: "Parâmetro não está na paleta: " + defId + "." };
      if (lin.editor.leitura) return { ok: false, erro: lin.editor.motivo || "Somente leitura." };
      var v = this.lerValor(lin.editor, lin.def, bruto);
      if (!v.ok) return v;
      var r = this.opsEdicao(ctx, md.ids, lin.def, v.valor);
      if (!r.ok) return r;
      if (!this.despachar(r.ops, lin.nome)) return { ok: false, erro: "O editor recusou a mudança." };
      if (r.avisos && r.avisos.length) { this._status(lin.nome + ": mudou — " + r.avisos.join("; ")); return { ok: true, ops: r.ops, avisos: r.avisos }; }
      this._status(lin.nome + ": " + (lin.editor.tipoAfeta ? "o tipo mudou (todas as peças dele)." : (md.ids.length > 1 ? md.ids.length + " peças mudaram (um Ctrl+Z desfaz tudo)." : "mudou.")));
      return { ok: true, ops: r.ops };
    },
    renumerar: function (cat) {
      var ctx = this.contextoTela(); if (!ctx) return false;
      var r = this.opRenumerar(ctx, cat);
      if (!r.ok) { this._status(r.motivo); return false; }
      var ok = this.despachar([r.op], "Renumerar");
      if (ok) this._status("Marcas renumeradas em " + BPm().REGISTRO[cat].nome + ".");
      return ok;
    },
    trocarTipo: function (itemId, busca, escolhido) {
      var ctx = this.contextoTela(), md = ctx && this._tela ? this.modelo(ctx, this._tela.idsTodos, this._tela.filtro) : null;
      if (!md || !md.tipo) return { ok: false, erro: "Escolha uma categoria." };
      var item = escolhido || this._listaTipos(ctx, md, busca || "").filter(function (t) { return t.id === itemId; })[0];
      var r = this.opsTrocarTipo(ctx, md.ids, md.tipo.cat, item);
      if (!r.ok) { this._status(r.erro); return r; }
      if (!this.despachar(r.ops, "Trocar tipo")) return { ok: false, erro: "O editor recusou a troca." };
      this._status("Tipo: " + item.nome + (md.ids.length > 1 ? " (" + md.ids.length + " peças)" : "") + ".");
      return { ok: true, ops: r.ops };
    },
    _listaTipos: function (ctx, md, busca) {
      var famId = null, c0 = elDe(ctx.estado, md.ids[0]); if (c0 && c0.famId) famId = c0.famId;
      var l = this.tiposDisponiveis(ctx, md.tipo.cat, famId), q = txt(busca).trim().toLowerCase();
      if (q) l = l.filter(function (t) { var x = txt(t.familia) + " " + txt(t.nome); return global.BimTipoCartoes ? global.BimTipoCartoes.bate(x, q) : x.toLowerCase().indexOf(q) >= 0; });
      /* LOTE 3-5 (13/11/2026): torneira e misturador com conjunto ENXUTO — os demais modelos do catálogo ficam "legado" (fora da lista,
         achados pela busca); o tipo continua na família, então o projeto salvo abre igual e o orçamento não muda */
      else { var atual = c0 && c0.tipoId != null ? String(c0.tipoId) : ""; l = l.filter(function (t) { return !t.legado || String(t.tipoFam) === atual; }); }   /* o tipo legado JÁ usado pela peça continua na lista */
      /* pilar e viga: o catálogo de perfis (AISC, js/perfisaco.js) entra na busca */
      var PA = global.PerfisAco;
      if (q && PA && PA.buscar && (md.tipo.cat === "pilar" || md.tipo.cat === "viga")) {
        arr(PA.buscar(busca, 8)).forEach(function (nm) { if (!l.some(function (t) { return t.nome === nm; })) l.push({ id: "aisc:" + nm, nome: nm, familia: "Catálogo AISC", origem: "aisc", perfilCatalogo: nm }); });
      }
      return l;
    },
    /* TROCAR O TIPO DA PEÇA COLOCADA pelos mesmos cartões com foto do clique na fita (js/biminsttipos.js): a listinha dentro do painel ficava espremida
       embaixo do retrato. Porta e janela podem ir para qualquer família da categoria; o componente, para os tipos da família dele */
    _abrirCartoes: function (bt, ctx, md) {
      var self = this, T = global.BimInstTipos, R = global.RetratoPeca, e0 = md.tipo && !md.tipo.varios ? elDe(ctx.estado, md.ids[0]) : null, cat = md.tipo ? md.tipo.cat : "", at = null;
      if (!e0 || e0.famId == null || !T || !T.abrirLista || !T.categoriaExterna || !R || !R.disponivel || !R.disponivel()) return false;
      if (cat !== "porta" && cat !== "janela") cat = "componente";
      if (!T.categoriaExterna(cat)) return false;
      at = T.tipo(cat + ":" + e0.famId + ":" + txt(e0.tipoId));
      if (!at) return false;   /* família fora do catálogo do seletor (tomada, acessório de tubo): a lista de sempre */
      if (ehEletrica(md.tipo.cat)) return false;   /* o ponto elétrico troca também de família: a lista abaixo mostra todas as que servem, com a foto */
      T.abrirLista(bt, { cat: cat, atual: at, alvo: {}, so: cat === "componente" ? function (t) { return t.famId === String(e0.famId); } : null,
        escolher: function (t) { var r = self.trocarTipo(t.famId + "|" + t.tipoId, ""); if (!r.ok) self._status(r.erro); } });
      return true;
    },
    _abrirTipos: function (doc, sel, bt, ctx, md) {
      if (this._abrirCartoes(bt, ctx, md)) return;
      var self = this, TC = global.BimTipoCartoes, varias = md.pecas.length;
      if (this._cartoes) { this._cartoes.fechar(true); return; }
      if (!TC) return;
      function temFoto(t) { return t.famId != null && !!(global.RetratoPeca && global.RetratoPeca.disponivel()); }
      bt.setAttribute("aria-expanded", "true");
      this._cartoes = TC.abrir({ doc: doc, host: sel.parentNode || sel, ancora: bt, atualId: md.tipo.tipoId, tipoAtual: md.tipo.varios ? "" : md.tipo.nome,
        titulo: varias > 1 ? "Trocar o tipo das " + varias + (md.tipo.cat === "parede" ? " paredes" : " peças") + " selecionadas" : "Trocar o tipo " + (md.tipo.cat === "parede" ? "desta parede" : "desta peça" + (md.tipo.familia ? " (" + txt(md.tipo.familia).toLowerCase() + ")" : "")),
        rotuloLista: "Tipos de " + md.tipo.familia, dicaBusca: md.tipo.cat === "parede" ? "Buscar, por exemplo: bloco 14 fachada" : "Buscar tipo",
        itens: function (q) { return self._listaTipos(ctx, md, q); }, ler: function (t) { return TC.ler(t, md.tipo.cat === "parede" ? global.AlvTipos : null); }, temFoto: temFoto,
        fotos: function (ul, itens) { self._fotosTipos(ul, itens, ctx); },
        escolher: function (t) { var r = self.trocarTipo(t.id, "", t); if (!r.ok) self._status(r.erro); },
        aoFechar: function (foco) { self._cartoes = null; if (self._vitrine) { self._vitrine.parar(); self._vitrine = null; } bt.setAttribute("aria-expanded", "false"); if (foco) bt.focus(); } });
    },

    /* --------------------------------------------- Editar tipo (diálogo) */
    abrirEditarTipo: function (cat, tipoId) {
      var self = this, ctx = this.contextoTela(), S = global.BimShell, raizS = S && S._raiz;
      if (!ctx || !raizS) return false;
      var mt = this.modeloTipo(ctx, cat, tipoId); if (!mt) { this._status("Tipo não encontrado."); return false; }
      var doc = raizS.ownerDocument || document, velho = raizS.querySelector(".bp1-dlg-fundo");
      if (velho) velho.parentNode.removeChild(velho);
      var volta = doc.activeElement, mud = {}, fecharAposNome = false;
      var fundo = el(doc, "div", "bp1-dlg-fundo"), dlg = el(doc, "div", "bp1-dlg");
      dlg.setAttribute("role", "dialog"); dlg.setAttribute("aria-modal", "true"); dlg.setAttribute("aria-labelledby", "bp1-dlg-tit"); dlg.setAttribute("data-bp1", "dialogo-tipo");
      fundo.appendChild(dlg); raizS.appendChild(fundo);
      function fechar() { if (fundo.parentNode) fundo.parentNode.removeChild(fundo); try { if (volta && volta.focus) volta.focus(); } catch (e) {} }
      function pintar() {
        dlg.innerHTML = "";
        var tit = el(doc, "div", "bp1-dlg-tit", "Propriedades de tipo"); tit.id = "bp1-dlg-tit"; dlg.appendChild(tit);
        var cab = el(doc, "div", "bp1-dlg-cab");
        cab.appendChild(el(doc, "div", null, "Família: " + (mt.familia || "")));
        var lt = el(doc, "div", "bp1-dlg-tipo"); lt.appendChild(el(doc, "span", null, "Tipo: ")); lt.appendChild(el(doc, "b", null, mt.nome));
        var bd = el(doc, "button", "rv-btn-tipo", "Duplicar…"); bd.type = "button"; bd.setAttribute("data-bp1", "duplicar");
        var br2 = el(doc, "button", "rv-btn-tipo", "Renomear…"); br2.type = "button"; br2.setAttribute("data-bp1", "renomear");
        lt.appendChild(bd); lt.appendChild(br2); cab.appendChild(lt);
        var aviso = el(doc, "div", "bp1-dlg-afeta", "Afeta " + mt.n + (mt.n === 1 ? " instância" : " instâncias") + " deste tipo no modelo."); aviso.setAttribute("data-bp1", "afeta");
        cab.appendChild(aviso);
        var nomeBox = el(doc, "div", "bp1-dlg-nome"); nomeBox.hidden = true; cab.appendChild(nomeBox);
        dlg.appendChild(cab);
        var corpo = el(doc, "div", "bp1-dlg-corpo"), tb = el(doc, "table", "rv-params bp1-params");
        mt.secoes.forEach(function (s) {
          var tbo = el(doc, "tbody"); tbo.appendChild(self._cabGrupo(doc, s.grupo, false, "tipo:" + s.grupo));
          s.linhas.forEach(function (l) {
            var ed = l.editor, tr = el(doc, "tr", "bp1-p" + (ed.leitura ? " rv-p-off" : "")); tr.setAttribute("data-bp1-param", l.id);
            var idc = "bp1-dt-" + l.id.replace(/[^A-Za-z0-9_-]/g, "_");
            var tdN = el(doc, "td", "rv-p-nome", l.nome); tdN.id = idc + "-r"; tr.appendChild(tdN);
            var td = el(doc, "td", "rv-p-val");
            if (ed.leitura) { var ro = el(doc, "span", "rv-p-ro", l.texto || ""); ro.title = ed.motivo || ""; td.appendChild(ro); }
            else {
              var c;
              if (ed.tipo === "lista") {
                c = el(doc, "select");
                arr(ed.opcoes).forEach(function (o) { var op = el(doc, "option", null, o.rotulo); op.value = o.id; if (String(mud[l.id] != null ? mud[l.id] : l.bruto) === o.id) op.selected = true; c.appendChild(op); });
              } else if (ed.tipo === "simnao") { c = el(doc, "input"); c.type = "checkbox"; c.checked = !!(mud[l.id] != null ? mud[l.id] : l.bruto); }
              else { c = el(doc, "input"); c.type = "text"; c.value = mud[l.id] != null ? (ed.tipo === "numero" ? numCampo(mud[l.id], l.def) : txt(mud[l.id])) : (ed.tipo === "numero" ? numCampo(l.bruto, l.def) : txt(l.bruto)); if (ed.tipo === "numero") c.setAttribute("inputmode", "decimal"); }
              c.id = idc; c.setAttribute("aria-labelledby", idc + "-r"); c.setAttribute("data-bp1-tp", l.id);
              var er = el(doc, "div", "bp1-erro"); er.setAttribute("role", "alert"); er.hidden = true; er.id = idc + "-e";
              (function (c, l, ed, er) {
                c.onchange = function () {
                  var v = self.lerValor(ed, l.def, c.type === "checkbox" ? c.checked : c.value);
                  if (!v.ok) { er.textContent = v.erro; er.hidden = false; c.setAttribute("aria-invalid", "true"); c.setAttribute("aria-describedby", er.id); delete mud[l.id]; return; }
                  er.hidden = true; c.removeAttribute("aria-invalid"); c.removeAttribute("aria-describedby");
                  if (igual(v.valor, l.bruto)) delete mud[l.id]; else mud[l.id] = v.valor;
                };
              })(c, l, ed, er);
              if (ed.tipo === "numero" && l.un) { var w = el(doc, "span", "bp1-num"); w.appendChild(c); w.appendChild(el(doc, "span", "bp1-un", l.un)); td.appendChild(w); } else td.appendChild(c);
              td.appendChild(er);
            }
            tr.appendChild(td); tbo.appendChild(tr);
          });
          tb.appendChild(tbo);
        });
        corpo.appendChild(tb); dlg.appendChild(corpo);
        var errG = el(doc, "div", "bp1-erro bp1-dlg-erro"); errG.setAttribute("role", "alert"); errG.hidden = true; dlg.appendChild(errG);
        var pe = el(doc, "div", "bp1-dlg-pe");
        var ok = el(doc, "button", "rv-btn-tipo bp1-primario", "OK"); ok.type = "button"; ok.setAttribute("data-bp1", "ok");
        var ap = el(doc, "button", "rv-btn-tipo", "Aplicar"); ap.type = "button"; ap.setAttribute("data-bp1", "aplicar");
        var cn = el(doc, "button", "rv-btn-tipo", "Cancelar"); cn.type = "button"; cn.setAttribute("data-bp1", "cancelar");
        pe.appendChild(ok); pe.appendChild(cn); pe.appendChild(ap); dlg.appendChild(pe);
        function mostrarErro(m) { errG.textContent = m || ""; errG.hidden = !m; }
        function aplicar() {
          /* o campo com foco ainda não disparou o change */
          var ae = doc.activeElement; if (ae && dlg.contains(ae) && ae.onchange && ae.getAttribute("data-bp1-tp")) ae.onchange();
          if (dlg.querySelector("[aria-invalid=true]")) { mostrarErro("Corrija o valor marcado."); return false; }
          if (!Object.keys(mud).length) return true;
          /* TIPOS: tipo de família da biblioteca não se edita no lugar: duplica para a obra (uma op só, um Ctrl+Z) e edita a cópia */
          if (mt.biblioteca) {
            pedirNome("Esta família é da biblioteca. Duplicar o tipo para editar? Nome do tipo novo:", mt.nome + " (obra)", function (nm) {
              var cB = self.contextoTela(), n2 = txt(nm).trim();
              if (!n2) return { ok: false, erro: "Dê um nome ao tipo novo." };
              if (arr(BPm().tipos(cB.estado, mt.cat, cB.deps)).some(function (t) { return txt(t.nome).toLowerCase() === n2.toLowerCase(); })) return { ok: false, erro: "Já existe um tipo \"" + n2 + "\" nesta categoria." };
              var rB = self.opTipo(cB, mt, mud, n2);
              if (!rB.ok) return rB;
              if (!self.despachar([rB.op], "Duplicar e editar tipo")) return { ok: false, erro: "O editor recusou a mudança." };
              self._status("Tipo " + n2 + " criado na obra: " + mt.n + (mt.n === 1 ? " peça passou" : " peças passaram") + " a ele.");
              var ntB = self.modeloTipo(self.contextoTela(), mt.cat, rB.op.tipoId); if (ntB) mt = ntB;
              mud = {};
              if (fecharAposNome) fechar();
              return { ok: true };
            });
            return false;
          }
          var c2 = self.contextoTela(), r = self.opTipo(c2, mt, mud);
          if (!r.ok) { mostrarErro(r.erro); return false; }
          if (!self.despachar([r.op], "Editar tipo")) { mostrarErro("O editor recusou a mudança."); return false; }
          self._status("Tipo " + mt.nome + ": " + mt.n + (mt.n === 1 ? " peça mudou." : " peças mudaram."));
          /* o tipo implícito virou tipo do projeto: o diálogo segue nele */
          var nt = self.modeloTipo(self.contextoTela(), mt.cat, r.op.tipoId); if (nt) mt = nt;
          mud = {}; return true;
        }
        function pedirNome(rot, inicial, fn) {
          nomeBox.innerHTML = ""; nomeBox.hidden = false;
          var lb = el(doc, "label", null, rot + " "), inp = el(doc, "input"); inp.type = "text"; inp.value = inicial; inp.setAttribute("data-bp1", "nome-tipo");
          var bok = el(doc, "button", "rv-btn-tipo", "OK"); bok.type = "button"; bok.setAttribute("data-bp1", "nome-ok");
          lb.appendChild(inp); nomeBox.appendChild(lb); nomeBox.appendChild(bok);
          function vai() { var r = fn(inp.value); if (!r.ok) { mostrarErro(r.erro); inp.focus(); return; } mostrarErro(null); nomeBox.hidden = true; pintar(); }
          bok.onclick = vai;
          inp.onkeydown = function (ev) { if (ev.key === "Enter") { ev.preventDefault(); ev.stopPropagation(); vai(); } else if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); nomeBox.hidden = true; bd.focus(); } };
          inp.focus(); inp.select();
        }
        bd.onclick = function () {
          pedirNome("Nome do tipo novo:", mt.nome + " 2", function (nm) {
            var c2 = self.contextoTela(), ids = self._tela ? self.modelo(c2, self._tela.idsTodos, self._tela.filtro).ids : [];
            var r = self.opDuplicar(c2, mt, nm, ids.length ? ids : null);
            if (!r.ok) return r;
            if (!self.despachar([r.op], "Duplicar tipo")) return { ok: false, erro: "O editor recusou o tipo novo." };
            var nt = self.modeloTipo(self.contextoTela(), mt.cat, r.op.tipoId);
            if (nt) mt = nt; else { mt.nome = nm; mt.tipoId = r.op.tipoId; }
            return { ok: true };
          });
        };
        br2.onclick = function () {
          pedirNome("Novo nome:", mt.nome, function (nm) {
            var r = self.opRenomear(self.contextoTela(), mt, nm);
            if (!r.ok) return r;
            if (!self.despachar([r.op], "Renomear tipo")) return { ok: false, erro: "O editor recusou o nome." };
            var nt = self.modeloTipo(self.contextoTela(), mt.cat, r.op.tipoId); if (nt) mt = nt; else mt.nome = nm;
            return { ok: true };
          });
        };
        ok.onclick = function () { fecharAposNome = true; if (aplicar()) fechar(); };
        ap.onclick = function () { fecharAposNome = false; if (aplicar()) pintar(); };
        cn.onclick = fechar;
      }
      dlg.onkeydown = function (ev) {
        if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); fechar(); }
        else if (ev.key === "Enter" && ev.target && ev.target.tagName !== "BUTTON" && ev.target.getAttribute("data-bp1") !== "nome-tipo") { ev.preventDefault(); ev.stopPropagation(); var okb = dlg.querySelector('[data-bp1="ok"]'); if (okb) okb.click(); }
        else if (ev.key === "Tab") {   /* o foco fica dentro do diálogo */
          var f = Array.prototype.filter.call(dlg.querySelectorAll("button, input, select"), function (x) { return !x.disabled && x.offsetParent !== null; });
          if (!f.length) return;
          if (ev.shiftKey && doc.activeElement === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); }
          else if (!ev.shiftKey && doc.activeElement === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
        }
      };
      pintar();
      var pri = dlg.querySelector("[data-bp1-tp]") || dlg.querySelector('[data-bp1="ok"]'); if (pri) pri.focus();
      return true;
    }
  };

  function el(doc, tag, cls, texto) { var e = doc.createElement(tag); if (cls) e.className = cls; if (texto != null) e.textContent = texto; return e; }

  BimPropsUI.lerNumero = lerNumero;
  BimPropsUI.numCampo = numCampo;
  BimPropsUI.elDe = elDe;
  global.BimPropsUI = BimPropsUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimPropsUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
