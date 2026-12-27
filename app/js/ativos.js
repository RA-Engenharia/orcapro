/* =====================================================================
 * ativos.js — MOTOR da ficha do equipamento instalado ("Gêmeo da Obra").
 *
 * Puro: sem DOM, sem Store, sem rede. Roda no gate em Node. A tela é o
 * js/ativosui.js. Especificação: ESPEC-GEMEO-DA-OBRA.md.
 *
 * O QUE UMA FICHA GUARDA (entidade `bim_ativos`, sincroniza): o que é, onde
 * está, de quem veio, desde quando e até quando tem garantia, e a peça do
 * modelo (`modeloId::GlobalId`, js/bimid.js).
 *
 * ⚠ PRAZO SEM FONTE NÃO VIRA DATA. Falta prazo, início ou fonte: o estado é
 *   `pendente`, nunca "em dia". A construtora responde pelo que esta tela diz.
 * ⚠ SITUAÇÃO SE CALCULA, NÃO SE GRAVA. "Vencida" depende de hoje.
 * ⚠ NÃO CHAMA `BimFoco` NEM `BimId`: os dois só carregam com a tela do BIM, e
 *   este arquivo é do núcleo (a obra e o sino o usam sem abrir o 3D). A lista
 *   de categorias é própria; tools/test-ativos.js reprova se um id sair de lá.
 * ⚠ Ficha NÃO é patrimônio: `patrimonio` é bem da empresa; isto é da obra
 *   entregue. E ficha não mexe em dinheiro: só aponta para a nota.
 * ===================================================================== */
(function (global) {
  "use strict";

  /* id = o de BimFoco.CATEGORIAS. `lote` = já vem marcada no "Criar do modelo". */
  var CATEGORIAS = [
    { id: "reservatorios", rotulo: "Bombas, reservatórios e equipamentos hidráulicos", lote: true },
    { id: "equipclima", rotulo: "Climatização", lote: true },
    { id: "quadros", rotulo: "Quadros elétricos", lote: true },
    { id: "aparelhos", rotulo: "Louças e metais", lote: false },
    { id: "registros", rotulo: "Registros e válvulas", lote: false },
    { id: "luminarias", rotulo: "Luminárias", lote: false },
    { id: "portas", rotulo: "Portas", lote: false },
    { id: "janelas", rotulo: "Janelas", lote: false },
    { id: "coberturas", rotulo: "Coberturas", lote: false },
    { id: "outros", rotulo: "Outros equipamentos", lote: false }
  ];
  var BASES = [["", "—"], ["nota", "Data da nota"], ["instalacao", "Data da instalação"], ["entrega", "Entrega da obra"], ["outra", "Outra data"]];
  var FONTES = [["", "—"], ["fabricante", "Fabricante (certificado ou manual)"], ["contrato", "Contrato"], ["norma", "Norma técnica"], ["responsavel", "Responsável técnico"]];
  var SITUACOES = [["ativo", "Em uso"], ["substituido", "Substituído"], ["retirado", "Retirado"]];
  var ESTADOS = {
    vigente: { rotulo: "Em garantia", cor: 0x2f9e58 },
    vencendo: { rotulo: "Garantia vencendo", cor: 0xe08a00 },
    vencida: { rotulo: "Garantia vencida", cor: 0xd1332b },
    pendente: { rotulo: "Garantia pendente", cor: 0x8a939b }
  };
  var AVISO_DIAS = 60;
  var MAX_HIST = 60, MAX_ANTIGAS = 20, MAX_MESES = 600;

  /* ------------------------------------------------------------ miudezas */
  function str(v, max) { v = (v == null) ? "" : String(v); v = v.replace(/[\u0000-\u001f]+/g, " ").trim(); return max ? v.slice(0, max) : v; }
  function ids(lista) { var m = {}; lista.forEach(function (p) { m[p.id === undefined ? p[0] : p.id] = 1; }); return m; }
  var CAT_OK = ids(CATEGORIAS), BASE_OK = ids(BASES), FONTE_OK = ids(FONTES), SIT_OK = ids(SITUACOES);
  function tem(mapa, k) { return Object.prototype.hasOwnProperty.call(mapa, k); }
  function copia(r) { var o = {}; for (var k in (r || {})) if (tem(r, k)) o[k] = r[k]; return o; }
  function inteiro(v) { var s = str(v); return /^\d+$/.test(s) ? parseInt(s, 10) : NaN; }
  function rotulo(lista, id) {
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].id === id) return lista[i].rotulo;
      if (lista[i][0] === id) return lista[i][1];
    }
    return "";
  }
  function textos(l) {
    var visto = {}, out = [];
    (Array.isArray(l) ? l : []).forEach(function (x) { x = str(x, 300); if (x && !tem(visto, x)) { visto[x] = 1; out.push(x); } });
    return out;
  }

  /* ------------------------------------------------------------ datas
   * Texto AAAA-MM-DD do começo ao fim. ⚠ `new Date("AAAA-MM-DD")` é meia-noite
   * em Londres: no Brasil vira o dia anterior. */
  function diasDoMes(a, m) { return [31, (a % 4 === 0 && a % 100 !== 0) || a % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; }
  function partes(d) {
    var m = String(d == null ? "" : d).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    var a = +m[1], me = +m[2], di = +m[3];
    if (me < 1 || me > 12 || di < 1 || di > diasDoMes(a, me)) return null;
    return { a: a, m: me, d: di };
  }
  function dataOk(d) { return !!partes(d); }
  function dois(n) { return n < 10 ? "0" + n : String(n); }
  function somarMeses(d, n) {
    var p = partes(d); if (!p) return "";
    var t = p.a * 12 + (p.m - 1) + n, a = Math.floor(t / 12), m = t - a * 12 + 1;
    /* o dia que não existe cai no último do mês: 31/01 + 1 = 28/02 */
    return a + "-" + dois(m) + "-" + dois(Math.min(p.d, diasDoMes(a, m)));
  }
  function diasEntre(de, ate) {
    var x = partes(de), y = partes(ate); if (!x || !y) return NaN;
    return Math.round((Date.UTC(y.a, y.m - 1, y.d) - Date.UTC(x.a, x.m - 1, x.d)) / 86400000);
  }
  function hojeLocal() { var h = new Date(); return h.getFullYear() + "-" + dois(h.getMonth() + 1) + "-" + dois(h.getDate()); }
  function dataBR(d) { var p = partes(d); return p ? dois(p.d) + "/" + dois(p.m) + "/" + p.a : ""; }

  /* ------------------------------------------------------------ registro
   * Campo desconhecido é PRESERVADO: aparelho em versão mais nova pode ter
   * gravado algo que este ainda não conhece, e o sync devolveria sem ele. */
  function normalizar(r) {
    var o = copia(r), q = inteiro(o.qtd), g = inteiro(o.garantiaMeses), n = inteiro(o.notaItem);
    o.obraId = str(o.obraId, 80); o.obraNome = str(o.obraNome, 160);
    o.nome = str(o.nome, 160);
    o.categoria = tem(CAT_OK, o.categoria) ? o.categoria : "outros";
    o.qtd = q >= 1 ? q : 1;
    o.chaves = textos(o.chaves);
    o.chavesAntigas = textos(o.chavesAntigas).slice(-MAX_ANTIGAS);
    ["pavimento", "ambiente", "marca", "modelo", "serie"].forEach(function (k) { o[k] = str(o[k], 120); });
    o.fornecedorId = str(o.fornecedorId, 80); o.fornecedorNome = str(o.fornecedorNome, 160);
    o.notaId = str(o.notaId, 80); o.notaItem = o.notaId && n >= 1 ? n : 0;
    o.instaladoEm = dataOk(o.instaladoEm) ? o.instaladoEm : ""; o.instaladoPor = str(o.instaladoPor, 160);
    o.garantiaMeses = g >= 0 ? Math.min(g, MAX_MESES) : 0;
    o.garantiaInicio = dataOk(o.garantiaInicio) ? o.garantiaInicio : "";
    o.garantiaBase = tem(BASE_OK, o.garantiaBase) ? o.garantiaBase : "";
    o.garantiaFonte = tem(FONTE_OK, o.garantiaFonte) ? o.garantiaFonte : "";
    o.garantiaRef = str(o.garantiaRef, 200);
    o.docIds = textos(o.docIds);
    o.situacao = tem(SIT_OK, o.situacao) ? o.situacao : "ativo";
    o.substituidoPor = str(o.substituidoPor, 80);
    o.obs = str(o.obs, 1000);
    o.hist = cortarHist(Array.isArray(o.hist) ? o.hist : []);
    return o;
  }
  /* o primeiro evento diz quem criou a ficha: ele não sai no corte */
  function cortarHist(h) { return h.length > MAX_HIST ? [h[0]].concat(h.slice(h.length - MAX_HIST + 1)) : h.slice(); }
  function evento(r, acao, por, detalhe, em) {
    var o = copia(r);
    o.hist = cortarHist((Array.isArray(o.hist) ? o.hist : []).concat([{ em: str(em, 40), por: str(por, 120), acao: str(acao, 60), detalhe: str(detalhe, 300) }]));
    return o;
  }

  /* ------------------------------------------------------------ ligação com a peça */
  /* `modelo::eid:123` é o último recurso do BimId: não sobrevive ao próximo IFC */
  function chaveInstavel(ch) { var s = str(ch), i = s.indexOf("::"); return i <= 0 || s.length <= i + 2 || s.slice(i + 2, i + 6) === "eid:"; }
  function ehAtiva(r) { return !!r && (r.situacao || "ativo") === "ativo"; }
  function porChave(fichas) {
    var m = {};
    (fichas || []).forEach(function (r) { if (ehAtiva(r)) textos(r.chaves).forEach(function (c) { if (!tem(m, c)) m[c] = r.id; }); });
    return m;
  }
  var SEM_IDENTIDADE = "Esta peça veio sem identidade no IFC. A ligação se perderia na próxima versão do arquivo. " +
    "Peça ao projetista um IFC com GlobalId, ou salve a ficha sem lugar no 3D.";
  function donaDaChave(ch, fichas, menosId) {
    var l = fichas || [];
    for (var i = 0; i < l.length; i++) if (l[i] && l[i].id !== menosId && ehAtiva(l[i]) && textos(l[i].chaves).indexOf(ch) >= 0) return l[i];
    return null;
  }
  function ligar(r, chave, fichas) {
    var ch = str(chave, 300);
    if (chaveInstavel(ch)) return { ok: false, reg: r, motivo: SEM_IDENTIDADE };
    if (textos(r.chaves).indexOf(ch) >= 0) return { ok: true, reg: copia(r), motivo: "" };
    var dona = donaDaChave(ch, fichas, r.id);
    if (dona) return { ok: false, reg: r, fichaId: dona.id, motivo: "Esta peça já está na ficha \u201C" + str(dona.nome) + "\u201D." };
    var o = copia(r);
    o.chaves = textos(o.chaves).concat([ch]);
    o.chavesAntigas = textos(o.chavesAntigas).filter(function (x) { return x !== ch; });
    return { ok: true, reg: o, motivo: "" };
  }
  function desligar(r, chave) {
    var ch = str(chave, 300), l = textos(r.chaves);
    if (l.indexOf(ch) < 0) return { ok: false, reg: r, motivo: "Esta peça não está ligada a esta ficha." };
    var o = copia(r);
    o.chaves = l.filter(function (x) { return x !== ch; });
    o.chavesAntigas = textos(textos(o.chavesAntigas).filter(function (x) { return x !== ch; }).concat([ch])).slice(-MAX_ANTIGAS);
    return { ok: true, reg: o, motivo: "" };
  }
  /* A nova herda o lugar; a antiga guarda o rastro. Quem chama grava as duas
     JUNTAS (Store.salvarVarios): pela metade, a peça teria duas donas ou nenhuma. */
  function substituir(antiga, nova, ctx) {
    ctx = ctx || {};
    if (!ehAtiva(antiga)) return { ok: false, motivo: "Só dá para substituir equipamento em uso." };
    if (!nova || !str(nova.id) || nova.id === antiga.id) return { ok: false, motivo: "A ficha nova precisa de identidade própria." };
    var a = copia(antiga), n = copia(nova);
    n.chaves = textos(a.chaves);
    n.chavesAntigas = [];
    ["obraId", "obraNome", "pavimento", "ambiente"].forEach(function (k) { if (!str(n[k])) n[k] = a[k]; });
    n.situacao = "ativo"; n.substituidoPor = "";
    a.chavesAntigas = textos(textos(a.chavesAntigas).concat(textos(a.chaves))).slice(-MAX_ANTIGAS);
    a.chaves = []; a.situacao = "substituido"; a.substituidoPor = n.id;
    a = evento(a, "substituído", ctx.por, "Por: " + str(n.nome), ctx.em);
    n = evento(n, "criada", ctx.por, "No lugar de: " + str(a.nome), ctx.em);
    return { ok: true, antiga: normalizar(a), nova: normalizar(n), motivo: "" };
  }

  /* ------------------------------------------------------------ validação
   * Recebe o que a PESSOA digitou, antes de `normalizar`: normalizar apaga a
   * data impossível, e o erro sumiria junto com ela. */
  function validar(r, ctx) {
    r = r || {}; ctx = ctx || {};
    var e = [];
    function erro(campo, msg) { e.push({ campo: campo, msg: msg }); }
    if (!str(r.nome)) erro("nome", "Dê um nome ao equipamento.");
    if (r.qtd !== undefined && r.qtd !== "" && !(inteiro(r.qtd) >= 1)) erro("qtd", "A quantidade é um número inteiro, de 1 em diante.");
    if (r.garantiaMeses !== undefined && r.garantiaMeses !== "" && !(inteiro(r.garantiaMeses) >= 0 && inteiro(r.garantiaMeses) <= MAX_MESES)) erro("garantiaMeses", "A garantia é em meses inteiros, até " + MAX_MESES + ".");
    [["instaladoEm", "A data de instalação não existe."], ["garantiaInicio", "A data de início da garantia não existe."]].forEach(function (p) {
      if (str(r[p[0]]) && !dataOk(str(r[p[0]]))) erro(p[0], p[1]);
    });
    if (inteiro(r.notaItem) >= 1) {
      if (!str(r.notaId)) erro("notaItem", "Escolha a nota antes do item.");
      else if (ctx.nota && !(ctx.nota.itens || []).some(function (it) { return inteiro(it && it.numero) === inteiro(r.notaItem); })) erro("notaItem", "Este item não existe na nota escolhida.");
    }
    if ((r.situacao || "ativo") === "ativo") textos(r.chaves).forEach(function (c) {
      if (chaveInstavel(c)) { erro("chaves", SEM_IDENTIDADE); return; }
      var dona = donaDaChave(c, ctx.fichas, r.id);
      if (dona) erro("chaves", "A peça já está na ficha \u201C" + str(dona.nome) + "\u201D.");
    });
    return { ok: !e.length, erros: e };
  }

  /* ------------------------------------------------------------ garantia
   * `obra` ausente (excluída) usa o início congelado na ficha; `obra` presente
   * SEM entrega é pendência de verdade: não se inventa a data. */
  function inicioDaGarantia(r, obra) {
    if (r.garantiaBase !== "entrega") return dataOk(r.garantiaInicio) ? r.garantiaInicio : "";
    if (obra) return dataOk(obra.entregaEm) ? obra.entregaEm : "";
    return dataOk(r.garantiaInicio) ? r.garantiaInicio : "";
  }
  function garantia(r, obra, hoje) {
    r = r || {};
    var meses = inteiro(r.garantiaMeses), ini = inicioDaGarantia(r, obra), h = dataOk(hoje) ? hoje : hojeLocal(), falta = [];
    if (!(meses >= 1)) falta.push("o prazo");
    if (!ini) falta.push(r.garantiaBase === "entrega" ? "a data de entrega da obra" : "a data de início");
    if (!str(r.garantiaFonte) || !tem(FONTE_OK, r.garantiaFonte)) falta.push("a fonte do prazo");
    if (falta.length) return { estado: "pendente", inicio: ini, ate: "", dias: null, motivo: "Falta " + juntar(falta) + "." };
    var ate = somarMeses(ini, meses), d = diasEntre(h, ate);
    return { estado: d < 0 ? "vencida" : d <= AVISO_DIAS ? "vencendo" : "vigente", inicio: ini, ate: ate, dias: d, motivo: "" };
  }
  /* "vencida até" não se diz: cada estado com o seu verbo */
  function textoGarantia(g) {
    var d = g && g.ate ? dataBR(g.ate) : ""; if (!d) return ESTADOS[(g && g.estado) || "pendente"].rotulo;
    return g.estado === "vencida" ? "Garantia vencida em " + d : g.estado === "vencendo" ? "Garantia vence em " + d : "Em garantia até " + d;
  }
  function juntar(l) { return l.length < 2 ? (l[0] || "") : l.slice(0, -1).join(", ") + " e " + l[l.length - 1]; }
  /* ⚠ A garantia sobrevive à obra (decisão D1). A que conta da entrega lê a
     data NA OBRA: excluída a obra, a data iria junto. Congela antes. */
  function congelarEntrega(r, obra) {
    var o = copia(r);
    if (o.garantiaBase === "entrega" && obra && dataOk(obra.entregaEm)) o.garantiaInicio = obra.entregaEm;
    if (obra && str(obra.nome)) o.obraNome = str(obra.nome, 160);
    return o;
  }

  function pendencias(r, ctx) {
    r = r || {}; ctx = ctx || {};
    var p = [], g = garantia(r, ctx.obra, ctx.hoje);
    if (!str(r.marca) && !str(r.modelo)) p.push("Falta marca e modelo.");
    if (!str(r.instaladoEm)) p.push("Falta a data de instalação.");
    if (g.estado === "pendente") p.push("Garantia: " + g.motivo.charAt(0).toLowerCase() + g.motivo.slice(1));
    if (!str(r.notaId)) p.push("Sem nota fiscal ligada.");
    if (!textos(r.docIds).length) p.push("Sem manual ou termo de garantia.");
    if (!textos(r.chaves).length && ehAtiva(r)) p.push(textos(r.chavesAntigas).length ? "Desligada da peça do modelo: confira e ligue de novo." : "Sem lugar no 3D.");
    return p;
  }

  /* ------------------------------------------------------------ do modelo para a ficha
   * A CLASSE decide. O que o exportador mandou como genérico (IFC2x3 manda a
   * bomba em IFCFLOWMOVINGDEVICE e a condensadora em IFCENERGYCONVERSIONDEVICE;
   * muita família vira IFCBUILDINGELEMENTPROXY) é reconhecido pelo NOME, e aí
   * `certeza` é falsa: aparece na lista, DESMARCADO, para a pessoa confirmar. */
  var POR_CLASSE = [
    [/^IFC(PUMP|TANK|FLOWTREATMENTDEVICE)/, "reservatorios"],
    [/^IFC(UNITARYEQUIPMENT|AIRTOAIRHEATRECOVERY|FAN|COIL|CHILLER|COMPRESSOR|HEATEXCHANGER|EVAPORATIVECOOLER|EVAPORATOR|CONDENSER|COOLINGTOWER|COOLEDBEAM|SPACEHEATER|BOILER)/, "equipclima"],
    [/^IFC(ELECTRICDISTRIBUTIONBOARD|ELECTRICDISTRIBUTIONPOINT|ELECTRICFLOWSTORAGEDEVICE)/, "quadros"],
    [/^IFC(ELECTRICGENERATOR|ELECTRICMOTOR|SOLARDEVICE|TRANSFORMER|TRANSPORTELEMENT)/, "outros"],
    [/^IFCSANITARYTERMINAL/, "aparelhos"], [/^IFCVALVE/, "registros"], [/^IFC(LIGHTFIXTURE|LAMP)/, "luminarias"],
    [/^IFCDOOR/, "portas"], [/^IFCWINDOW/, "janelas"], [/^IFCROOF/, "coberturas"]
  ];
  var GENERICA = /^IFC(FLOWMOVINGDEVICE|ENERGYCONVERSIONDEVICE|BUILDINGELEMENTPROXY|FLOWTERMINAL|FLOWCONTROLLER|DISTRIBUTIONELEMENT|DISTRIBUTIONFLOWELEMENT|DISCRETEACCESSORY|ELECTRICALELEMENT|EQUIPMENTELEMENT|FURNISHINGELEMENT)/;
  /* nesta classe vem de tudo (caixa d'água, mas também caixa de gordura, TV e lava e seca): quem decide é o nome,
     e o que o nome não diz entra como "outros", DESMARCADO — some da lista seria pior que aparecer para conferir */
  var ARMAZENA = /^IFCFLOWSTORAGEDEVICE/;
  var PARTE = /^(base|suporte|apoio|tampa|abrigo)\b/;   /* "base de apoio da caixa d'água" não é a caixa */
  var POR_NOME = [
    [/\b(condensador\w*|evaporador\w*|split|ar condicionado|cassete|fan ?coil|chiller|vrf|exaustor\w*|ventilador\w*)\b/, "equipclima"],
    [/\b(bomba\w*|motobomba\w*|pressurizador\w*|reservatorio\w*|caixa d agua|cisterna\w*|aquecedor\w*|boiler\w*|filtro\w*)\b/, "reservatorios"],
    [/\b(quadro (eletrico|de distribuicao|geral|de luz|de medicao)|qdc?\d*|qgbt|centro de medicao)\b/, "quadros"],
    [/\b(elevador\w*|plataforma elevatoria|gerador\w*|nobreak\w*|inversor\w*|portao (eletronico|automatico)|motor de portao)\b/, "outros"],
    [/\b(bacia sanitaria|vaso sanitario|mictorio\w*|lavatorio\w*|chuveiro\w*|ducha\w*|torneira\w*)\b/, "aparelhos"],
    /* só no COMEÇO do nome: "Banheira de hidromassagem" sim, "Ilha de cozinha com cuba, cooktop" é marcenaria */
    [/^(banheira|spa|ofuro)\b/, "reservatorios"],
    [/^(geladeira|refrigerador|freezer|adega|cooktop|fogao|forno|torre quente|micro ondas|coifa|depurador|lava (e seca|loucas|roupas)|lavadora|secadora|maquina de lavar)\b/, "outros"]
  ];
  function limpo(s) {
    s = str(s).toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s.replace(/[^a-z0-9]+/g, " ").trim();
  }
  function categoriaDaPeca(el) {
    var t = str(el && el.tipo).toUpperCase(), i;
    for (i = 0; i < POR_CLASSE.length; i++) if (POR_CLASSE[i][0].test(t)) return { id: POR_CLASSE[i][1], certeza: true };
    var arm = ARMAZENA.test(t); if (!arm && !GENERICA.test(t)) return null;
    var n = limpo([el.familia, el.tipoNome, el.nome].join(" "));
    if (!PARTE.test(n)) for (i = 0; i < POR_NOME.length; i++) if (POR_NOME[i][0].test(n)) return { id: POR_NOME[i][1], certeza: arm };
    return arm ? { id: "outros", certeza: false, semNome: true } : null;
  }
  /* O QUE A PEÇA DIZ DE SI (grupos = BIM.propriedades(uid)). Só propriedade com o
     NOME certo e valor escrito: "Modelo" solto e traço no lugar do valor não contam. */
  var PROP = {
    marca: /^(manufacturer|fabricante|marca)$/, modelo: /^(model ?label|model ?reference|modelo do fabricante|modelo)$/,
    serie: /^(serial ?number|numero de serie|n de serie)$/, ambiente: /^(space|room ?name|ambiente)$/
  };
  /* PEÇA MODELADA NO PRÓPRIO SISTEMA: `familia` é um objeto ({ famId, tipoId }) e o nome sai "Família : Tipo" ou
     "Registro de gaveta · DN 20 (id-da-peça)". `tipo` = o tipo no catálogo da família: traz fabricante e código. */
  function nativa(e, tipo) {
    var n = str(e && e.nome, 300), id = str(e && e.id), v = (tipo && tipo.valores) || {}, i;
    if (id) ["(" + id + ")", "(sintética " + id + ")", "(sintético " + id + ")"].forEach(function (f) { if (n.slice(-f.length) === f) n = n.slice(0, -f.length).trim(); });
    if (!e || !e.familia || typeof e.familia !== "object") return { nome: n, familia: "", tipoNome: "", marca: "", modelo: "" };
    i = n.indexOf(" : ");
    return { nome: i > 0 ? n.slice(0, i) : n, familia: i > 0 ? n.slice(0, i) : n, tipoNome: i > 0 ? n.slice(i + 3) : "", marca: dito(v.Fabricante), modelo: dito(v.Codigo) || dito(v.Modelo) };
  }
  /* o valor escrito, ou "" quando o campo diz que não sabe: "—", "N/A", "(sem produto no catálogo)" não são marca */
  function dito(v) { v = str(v, 120); var n = limpo(v); return !n || /^(n a|nao informado|none|null|unset|undefined|default|generico|sem (produto|marca|fabricante|modelo)\b.*)$/.test(n) ? "" : v; }
  function daPeca(el, grupos) {
    var o = copia(el), k;
    (grupos || []).forEach(function (g) {
      var cod = "", fab = false;
      ((g && g.props) || []).forEach(function (p) {
        var n = limpo(p && p.n), v = dito(p && p.v); if (!v) return;
        if (n === "codigo") cod = v; if (PROP.marca.test(n)) fab = true;
        for (k in PROP) if (tem(PROP, k) && !str(o[k]) && PROP[k].test(n)) o[k] = v;
      });
      if (cod && fab && !str(o.modelo)) o.modelo = cod;   /* "Codigo" sozinho pode ser do orçamento: só vale ao lado do fabricante */
    });
    /* "Família:Tipo:123456" é como o programa de origem nomeia a instância: o número é o id dela, não o nome */
    o.nomeFicha = nomeLimpo(o.nome || o.familia);
    return o;
  }
  /* "Família : Tipo" (o IFC que este sistema exporta): o nome é a família; o tipo aparece ao lado na lista */
  function doTipo(s) { s = str(s, 300); var i = s.indexOf(" : "); return i > 0 ? s.slice(i + 3) : ""; }
  function nomeLimpo(s) { return str(s, 300).split(" : ")[0].slice(0, 160).replace(/:\d{3,}$/, "").replace(/^([^:]+):\1$/, "$1").replace(/:/g, " "); }

  /* elementos: [{ chave, instavel, tipo, nome, familia, tipoNome, pavimento, ambiente, marca, modelo, serie }] */
  function candidatos(elementos, fichas, categorias) {
    var tomadas = porChave(fichas), grupos = {}, ordem = [], fora = { semIdentidade: 0, jaTemFicha: 0 }, so = null, visto = {};
    if (categorias) { so = {}; categorias.forEach(function (c) { so[c] = 1; }); }
    (elementos || []).forEach(function (el) {
      var c = categoriaDaPeca(el); if (!c || (so && !so[c.id])) return;
      if (!el.chave || el.instavel || chaveInstavel(el.chave)) { fora.semIdentidade++; return; }
      if (tem(visto, el.chave)) return; visto[el.chave] = 1;
      if (tem(tomadas, el.chave)) { fora.jaTemFicha++; return; }
      var nome = (doTipo(el.nome) && nomeLimpo(el.nome)) || nomeLimpo(el.familia) || nomeLimpo(el.nome) || str(el.tipoNome) || rotulo(CATEGORIAS, c.id);
      var tn = str(el.tipoNome) || doTipo(el.nome), k = c.id + "|" + limpo(nome) + "|" + limpo(tn);
      if (!tem(grupos, k)) {
        grupos[k] = { id: k, categoria: c.id, nome: nome, tipoNome: tn, certeza: c.certeza, semNome: !!c.semNome, marcado: false, pecas: [] };
        ordem.push(k);
      }
      if (!c.certeza) grupos[k].certeza = false;
      grupos[k].pecas.push(el);
    });
    var lote = {}, pos = {};
    CATEGORIAS.forEach(function (c, i) { lote[c.id] = c.lote; pos[c.id] = i; });
    var l = ordem.map(function (k) { var g = grupos[k]; g.marcado = !!(lote[g.categoria] && g.certeza); return g; });
    l.sort(function (a, b) { return pos[a.categoria] - pos[b.categoria] || (a.nome < b.nome ? -1 : a.nome > b.nome ? 1 : 0); });
    return { grupos: l, fora: fora };
  }
  /* o valor só vale para a ficha do grupo se TODAS as peças disserem o mesmo */
  function comum(pecas, campo) {
    var v = str(pecas[0] && pecas[0][campo]);
    return pecas.every(function (p) { return str(p[campo]) === v; }) ? v : "";
  }
  function emLote(grupos, modo, ctx) {
    ctx = ctx || {};
    var tomadas = porChave(ctx.fichas), novas = [];
    function nova(g, nome, pecas) {
      var r = { id: ctx.novoId(), obraId: ctx.obraId, obraNome: ctx.obraNome, nome: nome, categoria: g.categoria, qtd: pecas.length, situacao: "ativo",
        chaves: pecas.map(function (p) { return p.chave; }) };
      ["pavimento", "ambiente", "marca", "modelo", "serie"].forEach(function (k) { r[k] = comum(pecas, k); });
      novas.push(normalizar(evento(r, "criada", ctx.por, "A partir do modelo", ctx.em)));
    }
    (grupos || []).forEach(function (g) {
      var livres = (g.pecas || []).filter(function (p) {
        if (!p.chave || p.instavel || chaveInstavel(p.chave) || tem(tomadas, p.chave)) return false;
        tomadas[p.chave] = 1; return true;
      });
      if (!livres.length) return;
      if ((g.modo || modo) === "uma-por-grupo") { nova(g, g.nome, livres); return; }
      livres.forEach(function (p, i) { nova(g, livres.length > 1 ? g.nome + " " + (i + 1) : g.nome, [p]); });
    });
    return novas;
  }

  /* ------------------------------------------------------------ cor no modelo */
  function pintura(fichas, obra, hoje) {
    var out = { mapa: {}, contagem: { vigente: 0, vencendo: 0, vencida: 0, pendente: 0 }, semLugar: 0 };
    (fichas || []).forEach(function (r) {
      if (!ehAtiva(r)) return;
      var e = garantia(r, obra, hoje).estado, l = textos(r.chaves);
      out.contagem[e]++;
      if (!l.length) out.semLugar++;
      l.forEach(function (c) { out.mapa[c] = ESTADOS[e].cor; });
    });
    return out;
  }

  /* ------------------------------------------------------------ versão nova do modelo */
  /* fichas em uso com peça que saiu; quem relata é o BimFed.impacto */
  function afetadas(fichas, sairam) {
    var foi = {}; (sairam || []).forEach(function (c) { foi[str(c)] = 1; });
    return (fichas || []).filter(ehAtiva).map(function (r) {
      return { ficha: r, perdidas: textos(r.chaves).filter(function (c) { return tem(foi, c); }) };
    }).filter(function (x) { return x.perdidas.length; });
  }

  /* ------------------------------------------------------------ o que pode sair do escritório
   * ⚠ LISTA DO QUE SAI, nunca do que fica: campo novo nasce escondido. Sem
   *   valor, sem nota, sem fornecedor, sem observação. A série só sai se a
   *   empresa ligar (decisão D4). */
  function paraLink(r, obra, hoje, opc) {
    r = r || {};
    var g = garantia(r, obra, hoje);
    var o = { id: str(r.id), nome: str(r.nome), categoria: str(r.categoria), qtd: inteiro(r.qtd) >= 1 ? inteiro(r.qtd) : 1, pavimento: str(r.pavimento),
      ambiente: str(r.ambiente), marca: str(r.marca), modelo: str(r.modelo), instaladoEm: str(r.instaladoEm), garantia: g.estado, garantiaAte: g.ate };
    if (opc && opc.serie) o.serie = str(r.serie);
    return o;
  }

  var Ativos = {
    CATEGORIAS: CATEGORIAS, BASES: BASES, FONTES: FONTES, SITUACOES: SITUACOES, ESTADOS: ESTADOS, AVISO_DIAS: AVISO_DIAS, MAX_HIST: MAX_HIST,
    MAX_ANTIGAS: MAX_ANTIGAS, SEM_IDENTIDADE: SEM_IDENTIDADE,
    rotulo: rotulo, dataOk: dataOk, somarMeses: somarMeses, diasEntre: diasEntre, hojeLocal: hojeLocal, dataBR: dataBR,
    normalizar: normalizar, validar: validar, garantia: garantia, textoGarantia: textoGarantia, congelarEntrega: congelarEntrega, pendencias: pendencias, evento: evento,
    ehAtiva: ehAtiva, chaveInstavel: chaveInstavel, porChave: porChave, ligar: ligar, desligar: desligar, substituir: substituir,
    categoriaDaPeca: categoriaDaPeca, daPeca: daPeca, nativa: nativa, candidatos: candidatos, emLote: emLote, pintura: pintura, afetadas: afetadas, paraLink: paraLink
  };
  if (typeof module !== "undefined" && module.exports) module.exports = Ativos;
  global.Ativos = Ativos;
})(typeof window !== "undefined" ? window : this);
