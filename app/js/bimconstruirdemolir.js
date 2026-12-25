/* =====================================================================
 * bimconstruirdemolir.js — PRANCHA "CONSTRUIR E DEMOLIR" (motor PURO, ES5, Node-testável).
 *
 * Pedido do Rogério (19/11/2026): um botão no BIM que gera a prancha de reforma pronta — hachura por fase, legenda, notas
 * padrão e tabela de demolição —, para qualquer projeto. A FASE de cada peça NÃO é um parâmetro novo: o BIM já tem fase
 * (js/bimfases.js — "Fase criada" / "Fase demolida", editáveis nas Propriedades). Aqui ela é lida em três nomes de obra:
 *
 *   Existente   criada antes da fase de agora e não demolida
 *   Nova        criada na fase de agora
 *   A demolir   existente, com "Fase demolida" = a fase de agora
 *
 * PROJETO DE REFORMA = a op `fases` com `reforma:true` (js/bimfases.js): peça SEM fase marcada vale Existente (nos demais
 * projetos vale Nova, como sempre). Na reforma o piso de cada ambiente vira "remover piso existente + piso novo" (o piso
 * novo é o acabamento do ambiente, que o orçamento já mede); `pisoManter` lista os ambientes que NÃO removem o piso.
 *
 *   BimConstruirDemolir.faseDe(estado, peca)                 "Existente" | "Nova" | "A demolir" | null (futuro/passado)
 *   BimConstruirDemolir.opFase(estado, ids, fase)            a op `marcar` que põe a peça nessa fase (lote = um Ctrl+Z)
 *   BimConstruirDemolir.estiloDe(item)                       a chave de estilo (hachura/cor) por categoria e fase
 *   BimConstruirDemolir.legenda(estado, opc)                 SÓ as categorias presentes no modelo
 *   BimConstruirDemolir.tabelaDemolicao / tabelaConstrucao / tabelaEsquadrias (estado, opc)   → { titulo, cabecalho, linhas, dados }
 *   BimConstruirDemolir.servicosOrc(estado, opc)             remoção de piso por ambiente (código SINAPI CONFERIDO ou PENDENTE)
 *   BimConstruirDemolir.blocosDaFolha(estado, area, opc)     legenda + notas + tabela de demolição prontas para a folha
 *
 * ⚠ NUNCA se inventa código SINAPI: a remoção de piso só ganha composição quando o acabamento do ambiente diz o material
 *   (cerâmica/porcelanato → 97633; madeira → 97643); o resto sai PENDENTE com o motivo. O teste confere código, unidade e
 *   descrição na base local (data/sinapi-MG-2026-06.json).
 * Teste: node tools/test-construir-demolir.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function br(v) { return r2(v).toFixed(2).replace(".", ","); }

  var FASES = ["Existente", "Nova", "A demolir"];
  var FONTE = "SINAPI 06/2026 (data/sinapi-MG-2026-06.json) — conferido em tools/test-construir-demolir.js";

  /* o ESTILO por categoria: cor em hex, preenchimento, tracejado (mm de papel) e hachura ("diagonal" | "azul" | "drywall").
     `desenha` = a planta 2D (js/desenho2d.js) já desenha esta chave (a hachura de drywall precisa do material da peça no corte, que a vista ainda não leva). */
  var ESTILOS = {
    existente:            { rotulo: "Existente a manter", cor: "#6b6b6b", fill: "#bdbdbd", hachura: null, tracejado: null, desenha: true },
    demolir_parede:       { rotulo: "Parede a demolir", cor: "#1f8a3b", fill: "none", hachura: null, tracejado: [1.5, 1], desenha: true },
    nova_alvenaria:       { rotulo: "Alvenaria nova", cor: "#d00000", fill: "#d00000", hachura: null, tracejado: null, desenha: true },
    nova_drywall:         { rotulo: "Drywall novo", cor: "#d00000", fill: "none", hachura: "drywall", tracejado: null, desenha: false },
    piso_remover:         { rotulo: "Piso a remover", cor: "#333333", fill: "none", hachura: "diagonal", tracejado: null, desenha: true },
    revestimento_remover: { rotulo: "Revestimento / louça a remover", cor: "#0b5fff", fill: "none", hachura: "azul", tracejado: null, desenha: false }
  };
  var ORDEM_LEGENDA = ["existente", "demolir_parede", "nova_alvenaria", "nova_drywall", "piso_remover", "revestimento_remover"];

  var NOTAS_PADRAO = [
    "Impermeabilizar todas as áreas molhadas.",
    "Conferir todas as medidas no local antes da execução.",
    "Os elementos a demolir só serão retirados após a verificação de que não são estruturais.",
    "O entulho da demolição será removido e destinado conforme a legislação local."
  ];

  /* o serviço de REMOÇÃO DE PISO por material do acabamento (código, unidade e descrição LIDOS da base local; o teste confere) */
  var MAPA_PISO = [
    { re: /cer[aâ]mic|porcelanat|azulej/i, codigo: "97633", unidade: "M2", descricao: "DEMOLIÇÃO DE REVESTIMENTO CERÂMICO, DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" },
    { re: /madeira|assoalho|tabua|taco/i, codigo: "97643", unidade: "M2", descricao: "REMOÇÃO DE PISO DE MADEIRA (ASSOALHO E BARROTE), DE FORMA MANUAL, SEM REAPROVEITAMENTO. AF_09/2023" }
  ];

  /* ------------------------------------------------------------ a fase em três nomes */
  function nomeFase(status) {
    if (status === "existente") return "Existente";
    if (status === "demolido") return "A demolir";
    if (status === "novo" || status === "temporario") return "Nova";
    return null;   /* futuro e passado não aparecem */
  }
  /* as peças do estado com a fase em três nomes: [{ id, origem, categoria, el, status, fase }] */
  function pecasDaFase(estado, deps) {
    var BF = dep("BimFases", "./bimfases.js"); if (!BF) return [];
    deps = comCategoria(deps);
    var cls = BF.classificar(estado || {}, undefined, deps);
    return BF.pecas(estado || {}, deps).map(function (p) {
      var st = cls.porId[p.id];
      return { id: p.id, origem: p.origem, categoria: categoriaDe(p), el: p.el, status: st, fase: nomeFase(st) };
    });
  }
  /* sem o gancho da tela, a categoria da família sai do catálogo RA (porta, janela…) */
  function comCategoria(deps) {
    if (deps && typeof deps.categoriaFam === "function") return deps;
    var RA = dep("FamiliasRA", "./familiasra.js"), o = {}, cat = {};   /* RA.obter copia a família inteira: uma vez por família, não por peça */
    Object.keys(deps || {}).forEach(function (k) { o[k] = deps[k]; });
    o.categoriaFam = function (id) { if (!cat.hasOwnProperty(id)) { var f = RA && RA.obter ? RA.obter(id, true) : null; cat[id] = f ? f.categoria : null; } return cat[id]; };
    return o;
  }
  var RE_LOUCA = /bacia|vaso|lavat[oó]rio|\bpia\b|cuba|tanque|bidet|mict[oó]rio|chuveiro|loucas?\b/i;
  var RE_DRYWALL = /drywall|dry-wall|gesso acartonado|placa de gesso|steel ?frame/i;
  /* categoria desta lib: parede | porta | janela | louca | outro */
  function categoriaDe(p) {
    var el = p.el || {};
    if (p.origem === "caixa" && (p.categoria === "parede" || el.tipo === "parede")) return "parede";
    if (p.origem === "familia") {
      if (p.categoria === "porta" || p.categoria === "janela") return p.categoria;
      if (RE_LOUCA.test(txt(el.famId) + " " + txt(el.tipoId))) return "louca";
    }
    return "outro";
  }
  function ehDrywall(el) { return RE_DRYWALL.test(JSON.stringify((el && el.tipoParede) || "") + " " + txt(el && el.material)); }

  /* a chave de estilo de uma peça (null = sem convenção na prancha: categoria que a prancha não pinta) */
  function estiloDe(item) {
    var c = item && item.categoria, f = item && item.fase;
    if (!f) return null;
    if (c === "parede" || c === "porta" || c === "janela") {
      if (f === "Existente") return "existente";
      if (f === "A demolir") return "demolir_parede";
      return c === "parede" && ehDrywall(item.el) ? "nova_drywall" : "nova_alvenaria";
    }
    if (c === "louca") return f === "A demolir" ? "revestimento_remover" : null;
    return null;
  }

  /* ------------------------------------------------------------ projeto de reforma e piso */
  function reforma(estado) { return !!(estado && estado.fases && estado.fases.reforma === true); }
  function pisoRemove(estado, ambId) {
    if (!reforma(estado)) return false;
    return arr(estado.fases.pisoManter).map(String).indexOf(String(ambId)) < 0;
  }
  function ambientesPiso(estado) {
    return arr(estado && estado.ambientes).filter(function (a) { return a && a.id != null; })
      .map(function (a) { return { id: String(a.id), nome: txt(a.nome) || "Ambiente", remover: pisoRemove(estado, a.id), piso: txt(a.acabPiso) }; });
  }
  /* a op que liga/desliga a reforma e os ambientes que mantêm o piso (BimFases.opFases) */
  function opReforma(estado, ligada, manter) {
    var BF = dep("BimFases", "./bimfases.js"); if (!BF) return { ok: false, motivo: "Motor de fases não carregado." };
    var o = { reforma: !!ligada };
    if (Array.isArray(manter)) o.pisoManter = manter;
    return BF.opFases(BF.lista(estado), o);
  }

  /* a op que põe as peças numa das três fases (Existente | Nova | A demolir) */
  function opFase(estado, ids, fase, deps) {
    var BF = dep("BimFases", "./bimfases.js"); if (!BF) return { ok: false, motivo: "Motor de fases não carregado." };
    var l = BF.lista(estado);
    if (FASES.indexOf(fase) < 0) return { ok: false, motivo: "Fase inválida: " + fase + "." };
    if (l.length < 2) return { ok: false, motivo: "O projeto tem uma fase só: crie a fase \"Construção nova\" em Gerenciar › Fases." };
    var nova = BF.faseNova(l), exist = l[0], porId = {};
    BF.pecas(estado, deps).forEach(function (p) { porId[p.id] = p; });
    var alvo = arr(ids).map(String).filter(function (id) { return porId[id]; });
    if (!alvo.length) return { ok: false, motivo: "Selecione peças que tenham fase (parede, porta, janela, louça…)." };
    var campos = fase === "Existente" ? { faseCriada: exist, faseDemolida: BF.NENHUM } : (fase === "Nova" ? { faseCriada: nova, faseDemolida: BF.NENHUM } : { faseCriada: exist, faseDemolida: nova });
    var ops = alvo.map(function (id) { return { op: "marcar", id: id, faseCriada: campos.faseCriada, faseDemolida: campos.faseDemolida }; });
    return { ok: true, op: ops.length === 1 ? ops[0] : { op: "lote", id: "fase-" + alvo.join("-").slice(0, 40), origem: "fase", ops: ops }, ids: alvo };
  }

  /* ------------------------------------------------------------ legenda: só o que existe no modelo */
  function legenda(estado, opc) {
    opc = opc || {};
    var pecas = pecasDaFase(estado, opc.deps), tem = {};
    pecas.forEach(function (p) { var k = estiloDe(p); if (k) tem[k] = (tem[k] || 0) + 1; });
    arr(estado && estado.ambientes).forEach(function (a) { if (a && a.id != null && pisoRemove(estado, a.id)) tem.piso_remover = (tem.piso_remover || 0) + 1; });
    var itens = ORDEM_LEGENDA.filter(function (k) { return tem[k] && (opc.incluirDrywall !== false || k !== "nova_drywall"); }).map(function (k) {
      var e = ESTILOS[k]; return { chave: k, rotulo: e.rotulo, cor: e.cor, fill: e.fill, hachura: e.hachura, tracejado: !!e.tracejado, n: tem[k] };
    });
    return { itens: itens, presentes: itens.map(function (i) { return i.chave; }) };
  }

  /* ------------------------------------------------------------ tabelas (as áreas vêm da geometria: BimAcabamento / BimParam) */
  function quantidadesAmb(estado, opc) {
    var BA = dep("BimAcabamento", "./bimacabamento.js"); if (!BA) return { porId: {} };
    opc = opc || {};
    return BA.quantidades(estado, { avaliarFam: opc.avaliarFam, vaos: opc.vaos, forroDe: opc.forroDe, niveis: opc.niveis });
  }
  /* PAREDE A DEMOLIR (17/12/2026, Reforma Casa 487): ela NÃO é borda de ambiente nenhum — os ambientes são delimitados
     pelas paredes que FICAM, e a parede tirada entre a cozinha e a sala cai no meio do ambiente novo. O quadro somava as
     faces das bordas e dava 0,00 com 14 paredes a demolir no modelo. Agora cada parede demolida conta UMA vez (área de
     um plano, já sem os vãos) no ambiente onde ela está; a que não cai em nenhum (muro, fachada) vai em "Fora dos ambientes". */
  function dentroPol(pol, x, z) {
    var d = false;
    for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) {
      var a = pol[i], b = pol[j];
      if (((a.z > z) !== (b.z > z)) && (x < (b.x - a.x) * (z - a.z) / ((b.z - a.z) || 1e-12) + a.x)) d = !d;
    }
    return d;
  }
  function noAmbiente(a, x, z) {
    var k = a && a.calc; if (!k || k.estado !== "delimitado" || arr(k.contorno).length < 3) return false;
    if (!dentroPol(k.contorno, x, z)) return false;
    return !arr(k.furos).some(function (f) { return arr(f).length >= 3 && dentroPol(f, x, z); });
  }
  function demolidasPorAmbiente(estado, opc, pecas) {
    var E = dep("BimEdit", "./bimedit.js"), vaos = {};
    try { vaos = E && E.vaosDasParedes && opc && opc.avaliarFam ? E.vaosDasParedes(estado, opc.avaliarFam) : {}; } catch (eV) { vaos = {}; }
    var amb = arr(estado && estado.ambientes), por = {}, fora = 0, nFora = 0;
    pecas.forEach(function (p) {
      if (p.categoria !== "parede" || p.fase !== "A demolir" || !p.el) return;
      var c = p.el, L = +c.comprimento, h = +c.altura;
      if (!(L > 0) || !(h > 0)) return;
      var area = L * h;
      try { var m = E && E.medidasDe ? E.medidasDe(c, vaos[c.id] ? vaos[c.id].areaVaos : 0, true) : null; if (m && fin(m.area) && m.area >= 0) area = m.area; } catch (eM) {}
      var r = +c.rotY || 0, ux = Math.cos(r), uz = -Math.sin(r), nx = -uz, nz = ux, cx = +c.cx || 0, cz = +c.cz || 0;
      var off = (+c.espessura || 0.15) / 2 + 0.1, base = (+c.cy || 0) - h / 2;
      var pts = [[cx, cz], [cx + nx * off, cz + nz * off], [cx - nx * off, cz - nz * off]];
      var noNivel = amb.filter(function (a) { var k = a && a.calc; return k && (!fin(k.base) || (base > k.base - 0.6 && base < (fin(k.topo) ? k.topo : k.base + 3) - 0.1)); });
      var alvo = null;
      for (var i = 0; i < pts.length && !alvo; i++) alvo = noNivel.filter(function (a) { return noAmbiente(a, pts[i][0], pts[i][1]); })[0] || null;
      if (alvo) por[String(alvo.id)] = (por[String(alvo.id)] || 0) + area; else { fora += area; nFora++; }
    });
    return { por: por, fora: fora, nFora: nFora };
  }
  /* m² de parede por face voltada para o ambiente, por fase da parede: a face de cada lado já desconta os vãos */
  function porAmbiente(estado, opc) {
    var Q = quantidadesAmb(estado, opc), st = {}, el = {}, drywall = {};
    var pecasF = pecasDaFase(estado, opc && opc.deps), DEM = demolidasPorAmbiente(estado, opc, pecasF);
    pecasF.forEach(function (p) { if (p.categoria === "parede") { st[p.id] = p.fase; el[p.id] = p.el; drywall[p.id] = ehDrywall(p.el); } });
    var out = [], avisos = [];
    arr(estado && estado.ambientes).forEach(function (a) {
      if (!a || a.id == null) return;
      var q = Q.porId[String(a.id)];
      var o = { id: String(a.id), nome: txt(a.nome) || "Ambiente", delimitado: !!(q && q.estado === "delimitado"), demolirParede: 0, novaAlvenaria: 0, novaDrywall: 0, pisoRemover: 0, areaPiso: 0 };
      if (!o.delimitado) { avisos.push("Ambiente \"" + o.nome + "\" não delimitado: sem quantidade (feche a região com paredes)."); out.push(o); return; }
      arr(q.lados).forEach(function (ld) {
        if (ld.tipo !== "parede" || !fin(ld.area) || ld.duplicado) return;
        var f = st[String(ld.id)];
        if (f === "Nova") { if (drywall[String(ld.id)]) o.novaDrywall += ld.area; else o.novaAlvenaria += ld.area; }
      });
      o.demolirParede = DEM.por[o.id] || 0;
      o.areaPiso = fin(q.areaPiso) ? q.areaPiso : 0;
      if (pisoRemove(estado, a.id)) o.pisoRemover = o.areaPiso;
      out.push(o);
    });
    return { ambientes: out, avisos: avisos, demolirFora: DEM.fora, demolirForaN: DEM.nFora };
  }
  function soma(l, k) { return l.reduce(function (s, x) { return s + (x[k] || 0); }, 0); }

  /* DEMOLIÇÃO: m² de parede a demolir (face voltada ao ambiente) e de piso a remover, por ambiente */
  function tabelaDemolicao(estado, opc) {
    var r = porAmbiente(estado, opc), l = r.ambientes.filter(function (a) { return a.delimitado && (a.demolirParede > 0 || a.pisoRemover > 0); });
    var linhas = l.map(function (a) { return [a.nome, br(a.demolirParede), br(a.pisoRemover)]; });
    var fora = r.demolirFora > 0.005 ? r.demolirFora : 0;
    if (fora) linhas.push(["Fora dos ambientes (muro, fachada)", br(fora), "0,00"]);
    var tp = soma(l, "demolirParede") + fora, ts = soma(l, "pisoRemover");
    if (!linhas.length) linhas.push(["Nada a demolir", "0,00", "0,00"]); else linhas.push(["TOTAL", br(tp), br(ts)]);
    return { titulo: "QUADRO DE DEMOLIÇÃO", cabecalho: ["Ambiente", "Parede a demolir (m²)", "Piso a remover (m²)"], linhas: linhas,
             dados: { ambientes: l, foraParede: r2(fora), totalParede: r2(tp), totalPiso: r2(ts) }, avisos: r.avisos };
  }
  /* CONSTRUÇÃO: m² de parede nova por ambiente (alvenaria e drywall separados) */
  function tabelaConstrucao(estado, opc) {
    var r = porAmbiente(estado, opc), l = r.ambientes.filter(function (a) { return a.delimitado && (a.novaAlvenaria > 0 || a.novaDrywall > 0); });
    var linhas = l.map(function (a) { return [a.nome, br(a.novaAlvenaria), br(a.novaDrywall)]; });
    var ta = soma(l, "novaAlvenaria"), td = soma(l, "novaDrywall");
    if (!linhas.length) linhas.push(["Nada a construir", "0,00", "0,00"]); else linhas.push(["TOTAL", br(ta), br(td)]);
    return { titulo: "QUADRO DE CONSTRUÇÃO", cabecalho: ["Ambiente", "Alvenaria nova (m²)", "Drywall novo (m²)"], linhas: linhas,
             dados: { ambientes: l, totalAlvenaria: r2(ta), totalDrywall: r2(td) }, avisos: r.avisos };
  }
  /* MARCA DAS ESQUADRIAS (19/11/2026): P01, P02… e J01, J02… (dois dígitos: o padrão de escritório pedido para as pranchas em 15/11/2026) — um número por TIPO de vão (família + tipo +
     largura + altura + peitoril), na ordem em que o vão aparece no modelo (ordem estável). A mesma peça em outro ACABAMENTO leva o mesmo número com letra: P05 e P05A.
     ⚠ CÓDIGO JÁ IMPRESSO NÃO TROCA DE DONO (24/12/2026). A folha está na mão de quem compra e de quem assenta: a P02 de ontem não pode ser outra porta hoje. Por isso
       · o número é o da ordem do modelo, a mesma conta das pranchas até a 1.2.611; o acabamento entra só como letra (contá-lo na chave empurrava P06 para P07 em diante);
       · batizar uma porta à mão não mexe no número das outras: o número dela fica vago;
       · quem perde o número para uma marca digitada ("P1" escrito na porta de 90) vai para o fim da fila, e não para o número de outra;
       · a peça livre (pele de vidro entre pilares) numera depois das que ficam em parede: ela não entra no quadro das pranchas e roubava o J01 da primeira janela;
       · a marca que o "Renumerar" antigo gravou peça a peça (até a 1.2.611) não é digitada (js/bimparam.js, marcaLote);
       · o número próprio de cada peça ("T-P02-01", "T-P02-02"…) não é código de modelo (numeradaPorPeca).
     ⚠ É A ÚNICA NUMERAÇÃO DE ESQUADRIA DO SISTEMA (24/12/2026): a planta 2D, o quadro "Portas e janelas", as pranchas executivas (js/arqmodelo.js) e o campo Marca de
     Propriedades (js/bimparam.js) leem daqui. Eram três contas, e a mesma porta saía P1 na planta, P01 na prancha e P03 em Propriedades.
     [{ id, tipo, marca, auto (o código sem a marca digitada), chave, famId, tipoId, nome, material, larg, alt, peit (m, o VÃO; null = sem medida avaliada), folha ({larg, alt} | null),
        fase, x, z, nx, nz, esp, texto }]
     (x, z) = o vão no plano; (nx, nz) = a normal da parede voltada PARA FORA da obra (lado oposto ao centro das paredes); texto = "80×210" ou "120×120/110" (cm). */
  function cmTxt(v) { return String(Math.round(v * 100)); }
  function textoMedidas(tipo, larg, alt, peit) {
    if (!fin(larg) || !fin(alt)) return "";   /* sem medida: só a marca (nada de "s/ medida" no desenho) */
    return cmTxt(larg) + "×" + cmTxt(alt) + (tipo === "janela" ? "/" + cmTxt(fin(peit) ? peit : 0) : "");
  }
  /* A MEDIDA DA PORTA É A DA FOLHA (24/12/2026). O vão da parede leva o batente (a porta de 80×210 pede um vão de 90×215), e era o vão que saía na planta e no quadro. Quem
     orça, compra e assenta chama a porta pela folha; o vão continua escrito no quadro, para quem levanta a parede. null = a folha é o próprio vão (correr, vidro temperado,
     alumínio) ou a família não diz a medida dela. Janela se mede pelo vão. */
  function medidaFolha(tipo, av, larg, alt) {
    var v = av && av.valores, l = v ? +v.Largura : NaN, a = v ? +v.Altura : NaN;
    if (tipo !== "porta" || !fin(l) || !fin(a) || !fin(larg) || !fin(alt) || l <= 0 || a <= 0) return null;
    if (l > larg + 0.001 || a > alt + 0.001 || larg - l > 0.3 || alt - a > 0.3) return null;   /* a Largura e a Altura desta família não são as de uma folha dentro deste vão */
    return larg - l < 0.001 && alt - a < 0.001 ? null : { larg: l, alt: a };
  }
  /* O MATERIAL DA ESQUADRIA, por extenso: "Madeira", "Alumínio branco e vidro fumê", "Laca branca, batente em madeira". É o da peça do modelo (o da família, ou o que a pessoa
     trocou no tipo). ⚠ Antes (até 24/12/2026) só se lia a instância, e o material de porta e janela é do TIPO: o quadro dizia "informe" até para o que já estava escolhido.
     O vidro só entra se a peça DESENHADA tem uma parte dele (js/esquadriareal.js: a porta de correr aparente traz o parâmetro mesmo no modelo de folha cheia). Família sem
     material = "" (o quadro pede "informe"). */
  function materialDe(av, inst) {
    var v = {}, ins = inst || {}, ER = dep("EsquadriaReal", "./esquadriareal.js"), sol = null;
    try { sol = av && av.esquadria && ER && ER.solidos ? ER.solidos(av) : null; } catch (e) { sol = null; }
    if (!sol && av && Array.isArray(av.solidos)) sol = av.solidos;
    [(av && av.valores) || {}, ins.$tipo || {}, ins].forEach(function (o, i) { if (i !== 1 || !(av && av.valores)) Object.keys(o).forEach(function (k) { if (/^Material_/.test(k) && typeof o[k] === "string" && o[k].trim()) v[k] = o[k].trim(); }); });
    function min(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
    var folha = v.Material_folha || "", vidro = v.Material_vidro || "", corpo;
    if (/^vidro/i.test(folha)) { vidro = folha; folha = ""; }
    if (vidro && sol && !sol.some(function (s) { return s && s.material === vidro; })) vidro = "";
    corpo = folha || v.Material_marco || v.Material_batente || "";
    if (!corpo) return vidro;
    return corpo + (folha && v.Material_batente && v.Material_batente !== folha ? ", batente em " + min(v.Material_batente) : "") + (vidro ? " e " + min(vidro) : "");
  }
  /* a "Marca de tipo" que a pessoa escreveu no tipo da família: vale para todas as peças dele (é o jeito de rebatizar P01 de uma vez só) */
  function marcaDoTipo(estado, cat, el, av) {
    var l = arr(estado && estado.projeto && estado.projeto.tipos && estado.projeto.tipos[cat]); if (!l.length) return "";
    var BP = dep("BimParam", "./bimparam.js"), id = BP && BP.tipoIdDe ? BP.tipoIdDe(el, cat, av) : null, i;
    for (i = 0; i < l.length; i++) if (l[i] && String(l[i].id) === String(id)) return txt(l[i].valores && l[i].valores.marcaTipo).trim();
    return "";
  }
  /* CADA PEÇA COM O SEU NÚMERO (24/12/2026). Há obra em que toda porta e janela leva número próprio na Marca ("T-P02-01", "T-P02-02": pavimento, modelo e a vez), para entrega
     e vistoria. O quadro compra por MODELO: lido como código, um prédio de 266 vãos virava um quadro de 266 linhas de uma unidade e uma folha de caderno por porta. Entre as
     iguais (mesmo modelo, medida e acabamento), a maioria com número diferente = o número é da peça: ele continua em Propriedades e na etiqueta, e o código da planta, do quadro
     e das pranchas segue o do modelo. Todas as iguais com a mesma marca = a pessoa rebatizou o código, e vale o que ela escreveu. */
  function numeradaPorPeca(l) {
    var g = {}, diferentes = 0, repetidas = 0;
    l.forEach(function (q) { if (q.propria) { var k = q.tipo + "|" + q.chave; (g[k] = g[k] || []).push(q.propria.toUpperCase()); } });
    Object.keys(g).forEach(function (k) { var v = {}, d = 0; g[k].forEach(function (m) { if (!v[m]) { v[m] = 1; d++; } }); diferentes += d - 1; repetidas += g[k].length - d; });
    return diferentes > repetidas;
  }
  /* o recado do quadro e das pranchas quando a obra numera peça a peça ("" = não é o caso) */
  function recadoPorPeca(l) {
    var c = l.filter(function (q) { return q.daPeca; }); if (!c.length) return "";
    return "As portas e janelas têm número próprio (" + c[0].daPeca + (c.length > 1 ? ", " + c[1].daPeca + (c.length > 2 ? "…" : "") : "") + "): o quadro junta as iguais pelo código do modelo (" + c[0].marca + "), e o número de cada uma continua em Propriedades e na etiqueta.";
  }
  function esquadriasMarcadas(estado, opc) {
    opc = opc || {};
    var av = opc.avaliarFam || (opc.deps && opc.deps.avaliarFam) || null;
    var pecas = pecasDaFase(estado, opc.deps), paredes = {}, nPar = 0, mx = 0, mz = 0;
    pecas.forEach(function (p) { if (p.categoria === "parede" && fin(p.el.cx) && fin(p.el.cz)) { paredes[p.id] = p.el; nPar++; mx += p.el.cx; mz += p.el.cz; } });
    if (nPar) { mx /= nPar; mz /= nPar; }
    var n = { porta: 0, janela: 0 }, out = [], nomes = {}, RA = dep("FamiliasRA", "./familiasra.js");
    function nomeDe(id) {   /* RA.obter devolve uma CÓPIA da família (45 µs): num prédio de 1.200 vãos era um terço desta conta, que o painel de Propriedades refaz a cada clique */
      if (!nomes.hasOwnProperty(id)) { var reg = null; try { reg = RA && RA.obter ? RA.obter(id, true) : null; } catch (e2) { reg = null; } nomes[id] = txt(reg && reg.nome) || txt(id); }
      return nomes[id];
    }
    pecas.forEach(function (p) {
      if (p.categoria !== "porta" && p.categoria !== "janela") return;
      var el = p.el || {}, tipo = p.categoria, ab = null, par = el.host ? paredes[String(el.host.id)] : null;
      /* só os vãos do pavimento da vista: a base da parede cai na faixa [yMin, yMax]. ⚠ A NUMERAÇÃO É DA OBRA INTEIRA (24/12/2026): o vão de outro
         pavimento conta e sai só no fim. Antes ele nem entrava, a planta do 2º pavimento recomeçava em P1 e a mesma porta tinha um código na planta
         e outro no quadro "Portas e janelas". */
      var fora = opc.yMin != null && opc.yMax != null && par && fin(par.cy) && fin(par.altura) && (par.cy - par.altura / 2 < opc.yMin || par.cy - par.altura / 2 > opc.yMax);
      try {
        var r = typeof av === "function" ? av(el.famId, el.tipoId, el.inst) : null; ab = r && r.abertura && r.abertura.largura > 0 ? r.abertura : null;
        /* FAMÍLIA LIVRE (pele de vidro entre pilares): sem vão de parede — a largura é o comprimento da caixa da peça, a altura é a altura dela, o peitoril é a base (nunca abaixo de 0) */
        if (!ab && r && r.caixa && fin(r.caixa.x0) && fin(r.caixa.x1) && fin(r.caixa.y0) && fin(r.caixa.y1)) {
          var cw = Math.max(r.caixa.x1 - r.caixa.x0, fin(r.caixa.z0) && fin(r.caixa.z1) ? r.caixa.z1 - r.caixa.z0 : 0), pb = Math.max(0, r.caixa.y0), ch = r.caixa.y1 - pb;   /* a base abaixo do piso (trilho embutido) não conta */
          if (cw > 0 && ch > 0) ab = { largura: cw, altura: ch, peitoril: pb };
        }
      } catch (e) { ab = null; }
      var larg = ab ? ab.largura : null, alt = ab ? ab.altura : null, peit = ab ? (fin(ab.peitoril) ? ab.peitoril : 0) : null, folha = medidaFolha(tipo, r, larg, alt);
      /* o vão não passa da parede que o hospeda: peitoril + altura maior que a parede = altura lida errada (a da extremidade/nível, não a do vão) → corta na altura da parede */
      if (ab && par && fin(par.altura) && par.altura > 0 && peit + alt > par.altura + 0.02) { alt = Math.max(0.05, par.altura - peit); if (folha && folha.alt > alt) folha = null; }
      var mat = materialDe(r, el.inst), base = [txt(el.famId), txt(el.tipoId), larg, alt, peit].join("|"), chave = base + "|" + mat;   /* porta branca e porta de madeira são dois códigos (P05 e P05A): o quadro tem uma linha por código, com o material */
      var nrm = { x: 0, z: 0 }, esp = par && fin(par.espessura) ? par.espessura : 0.15;
      if (par && fin(par.rotY)) {
        nrm = { x: Math.sin(par.rotY), z: Math.cos(par.rotY) };   /* normal da parede (a parede vai de (cos, −sin)) */
        if ((el.x - mx) * nrm.x + (el.z - mz) * nrm.z < 0) { nrm.x = -nrm.x; nrm.z = -nrm.z; }   /* para o lado oposto ao centro da obra */
      }
      out.push({ id: p.id, tipo: tipo, chave: chave, base: base, marca: "", famId: txt(el.famId), tipoId: txt(el.tipoId), nome: nomeDe(el.famId),
                 material: mat, larg: larg, alt: alt, peit: tipo === "janela" ? peit : null, base0: peit, folha: folha, fase: p.fase,
                 x: fin(el.x) ? el.x : null, z: fin(el.z) ? el.z : null, nx: nrm.x, nz: nrm.z, esp: esp, hostId: el.host ? String(el.host.id) : "", texto: textoMedidas(tipo, folha ? folha.larg : larg, folha ? folha.alt : alt, peit),
                 fora: !!fora, propria: el.marcaLote ? "" : txt(el.marca).trim(), doTipo: marcaDoTipo(estado, tipo, el, r) });
    });
    var porPeca = numeradaPorPeca(out);
    out.forEach(function (q) { q.daPeca = porPeca ? q.propria : ""; q.digitada = (porPeca ? "" : q.propria) || q.doTipo; });   /* daPeca = o número só dela: Propriedades e etiqueta, nunca o quadro */
    /* UM RÓTULO POR VÃO: duas esquadrias da mesma categoria no mesmo ponto da mesma parede (a janela e a peça por cima dela) saem como um vão só — fica a de maior área.
       ⚠ Uma SOBRE a outra (a janela do térreo e a do 2º pavimento, numa parede de dois andares) são dois vãos (24/12/2026): a de cima sumia do quadro e ninguém a comprava.
       Na planta sai a mais baixa, que é a que o corte pega. */
    function mesmaAltura(a, b) {
      if (!fin(a.alt) || !fin(b.alt)) return true;   /* sem medida avaliada não dá para dizer que são duas */
      return Math.min(a.base0 + a.alt, b.base0 + b.alt) - Math.max(a.base0, b.base0) > 0.5 * Math.min(a.alt, b.alt);
    }
    var res = [], resto = [], naPlanta = opc.yMin != null && opc.yMax != null;
    out.forEach(function (q, i) { q.ord = i; });
    out.forEach(function (q) {
      if (!q.fase) { resto.push(q); return; }
      var dup = -1;
      res.forEach(function (o, i) {
        if (dup >= 0 || o.tipo !== q.tipo || o.x == null || q.x == null || Math.abs(o.x - q.x) >= 0.1 || Math.abs(o.z - q.z) >= 0.1 || o.hostId !== q.hostId) return;
        if (mesmaAltura(o, q)) dup = i; else if (naPlanta) (o.base0 > q.base0 ? o : q).fora = true;
      });
      if (dup < 0) res.push(q); else if ((q.larg || 0) * (q.alt || 0) > (res[dup].larg || 0) * (res[dup].alt || 0)) { resto.push(res[dup]); res[dup] = q; } else resto.push(q);
    });
    /* a marca só depois de tirar o vão repetido: P01, J01… A Marca DIGITADA em Propriedades vale como está (24/12/2026): com um código só por esquadria na planta, ignorar o que
       a pessoa escreveu sumiria com ele. `resto` = o que não sai na planta: a peça por cima do mesmo vão numera na vez dela (a folha já impressa a conta), a de fase que não é a
       de agora numera por último, sem abrir buraco. */
    function semZero(s) { return s.toUpperCase().replace(/^(\D+)0+(\d)/, "$1$2"); }   /* a "P1" digitada e a P01 automática são o mesmo código para quem lê a planta */
    function dois(v) { return (v < 10 ? "0" : "") + v; }
    function vez(q) { return !q.fase ? 2 : q.hostId ? 0 : 1; }   /* em parede; solta; fora da fase de agora */
    var fila = out.slice().sort(function (a, b) { return vez(a) - vez(b) || a.ord - b.ord; }), nBase = {}, acab = {}, donoDig = {}, codDe = {};
    fila.forEach(function (q) {
      var kb = q.tipo + "|" + q.base, kc = q.tipo + "|" + q.chave;
      if (!nBase[kb]) { nBase[kb] = ++n[q.tipo]; acab[kb] = []; }
      if (acab[kb].indexOf(kc) < 0) acab[kb].push(kc);
      if (q.digitada) { var sz = semZero(q.digitada); if (!donoDig[sz]) donoDig[sz] = { de: {}, como: q.digitada }; donoDig[sz].de[kc] = 1; }
    });
    /* livre = ninguém digitou este código em OUTRA esquadria; digitado nela mesma ("P1" na porta que já era a P01), a grafia da pessoa vale para todas as iguais */
    function livre(cod, kc) { var d = donoDig[semZero(cod)]; return !d || !!d.de[kc]; }
    Object.keys(nBase).forEach(function (kb) {
      var pf = kb.charAt(0) === "p" ? "P" : "J", tp = kb.slice(0, kb.indexOf("|")), num = nBase[kb], letra = 0;
      acab[kb].forEach(function (kc, i) {
        var cod;
        if (i === 0) { cod = pf + dois(num); while (!livre(cod, kc)) { num = ++n[tp]; cod = pf + dois(num); } }
        else do { cod = pf + dois(num) + (letra < 26 ? "" : String.fromCharCode(64 + Math.floor(letra / 26))) + String.fromCharCode(65 + letra % 26); letra++; } while (!livre(cod, kc));
        var d = donoDig[semZero(cod)]; codDe[kc] = d ? d.como : cod;
      });
    });
    function numerar(q) { q.auto = codDe[q.tipo + "|" + q.chave] || ""; q.marca = q.digitada && semZero(q.digitada) !== semZero(q.auto) ? q.digitada : q.auto; }
    res.forEach(numerar);
    if (opc.todas) { resto.forEach(numerar); return res.concat(resto); }
    return res.filter(function (q) { return !q.fora; });
  }
  /* O CÓDIGO DE CADA PORTA E JANELA, por id: { id: { marca, auto, daPeca, chave, folha } } — para o campo Marca (js/bimparam.js) e as pranchas executivas (js/arqmodelo.js) */
  function codigos(estado, opc) {
    var o = {}, r = {}; Object.keys(opc || {}).forEach(function (k) { if (k !== "yMin" && k !== "yMax") o[k] = opc[k]; }); o.todas = true;
    esquadriasMarcadas(estado, o).forEach(function (q) { r[q.id] = { marca: q.marca, auto: q.auto, daPeca: q.daPeca, chave: q.tipo + "|" + q.chave, folha: q.folha }; });
    return r;
  }
  /* P02 antes de P10; o código digitado ("PM-3") entra pela letra e depois pelo número */
  function ordemMarca(a, b) {
    var x = /^(\D*)(\d*)(.*)$/.exec(a), y = /^(\D*)(\d*)(.*)$/.exec(b);
    if (x[1] !== y[1]) return x[1] < y[1] ? -1 : 1;
    return (+x[2] || 0) - (+y[2] || 0) || (x[3] < y[3] ? -1 : x[3] > y[3] ? 1 : 0);
  }
  /* o que a planta 2D desenha: [{ marca, texto, centro: {x, z} em m do desenho, tipo }] — uma marca por vão, fora da parede; some o vão a demolir? não: A demolir também leva a marca */
  function marcasPlanta(estado, opc) {
    return esquadriasMarcadas(estado, opc).filter(function (q) { return q.x != null && q.z != null; }).map(function (q) {
      return { id: q.id, marca: q.marca, daPeca: q.daPeca, texto: q.texto, tipo: q.tipo, centro: { x: q.x, z: q.z }, normal: { x: q.nx, z: q.nz }, esp: q.esp };
    });
  }
  /* PORTAS E JANELAS (quadro de esquadrias): uma linha por marca — Marca, Tipo/descrição, Largura, Altura, Peitoril (janela), Quantidade e Material (cm). Largura e altura da porta: as
     da folha, com o vão da parede escrito na descrição quando ele é maior. */
  function tabelaEsquadrias(estado, opc) {
    var l = esquadriasMarcadas(estado, opc), por = {}, ordem = [], medidas = {}, avisos = [];
    l.forEach(function (q) {
      /* a mesma marca digitada em duas medidas não vira uma linha só: o quadro diria que as duas são iguais */
      var kq = [q.tipo, q.marca, q.chave].join("|"), km = q.marca.toUpperCase();
      if (!por[kq]) { por[kq] = { marca: q.marca, tipo: q.tipo, nome: q.nome, larg: q.larg, alt: q.alt, peit: q.peit, folha: q.folha, material: q.material, qtd: 0, ids: [] }; ordem.push(kq); }
      por[kq].qtd++; por[kq].ids.push(q.id);
      if (medidas[km] == null) medidas[km] = q.chave;
      else if (medidas[km] !== q.chave && medidas[km] !== true) { medidas[km] = true; avisos.push("A marca \"" + q.marca + "\" está em esquadrias diferentes: confira o campo Marca em Propriedades."); }
    });
    ordem.sort(function (a, b) { return por[a].tipo === por[b].tipo ? ordemMarca(por[a].marca, por[b].marca) : (por[a].tipo === "porta" ? -1 : 1); });   /* portas antes das janelas */
    var grupos = ordem.map(function (m) { return por[m]; });
    var linhas = grupos.map(function (g) {
      var l = g.folha ? g.folha.larg : g.larg, a = g.folha ? g.folha.alt : g.alt, tipo = g.tipo === "porta" ? "Porta" : "Janela";
      return [g.marca, (g.nome.toLowerCase().indexOf(tipo.toLowerCase()) === 0 ? "" : tipo + " ") + g.nome + (g.folha ? " (vão " + cmTxt(g.larg) + "×" + cmTxt(g.alt) + ")" : ""),
              fin(l) ? cmTxt(l) : "s/ medida", fin(a) ? cmTxt(a) : "s/ medida", g.tipo === "janela" && fin(g.peit) ? cmTxt(g.peit) : "-", String(g.qtd), g.material || "informe"];
    });
    if (!linhas.length) linhas.push(["Nenhuma esquadria", "", "", "", "", "", ""]);
    var n = { Existente: 0, Nova: 0, "A demolir": 0 }; l.forEach(function (p) { n[p.fase]++; });
    var rec = recadoPorPeca(l); if (rec) avisos.push(rec);
    return { titulo: "PORTAS E JANELAS", cabecalho: ["Marca", "Tipo / descrição", "Largura (cm)", "Altura (cm)", "Peitoril (cm)", "Quantidade", "Material"], linhas: linhas,
             dados: { n: n, total: l.length, grupos: grupos, esquadrias: l }, avisos: avisos };
  }
  var TABELAS = { demolicao: tabelaDemolicao, construcao: tabelaConstrucao, esquadrias: tabelaEsquadrias };

  /* ------------------------------------------------------------ orçamento: remoção do piso da reforma */
  function servicoPiso(piso) {
    var s = txt(piso).trim();
    if (!s) return { codigo: null, motivo: "o ambiente não tem o acabamento do piso preenchido: sem o material não há composição de remoção — pendente" };
    for (var i = 0; i < MAPA_PISO.length; i++) if (MAPA_PISO[i].re.test(s)) return { codigo: MAPA_PISO[i].codigo, unidade: MAPA_PISO[i].unidade, descricao: MAPA_PISO[i].descricao, fonte: "mapa" };
    return { codigo: null, motivo: "piso \"" + s + "\": o mapa de remoção cobre cerâmica/porcelanato e madeira — escolha a composição à mão — pendente" };
  }
  /* o que o orçamento ganha na reforma: [{ id, rotulo, ambId, quantidade, unidade, codigo|null, descricao, motivo? }] */
  function servicosOrc(estado, opc) {
    if (!reforma(estado)) return [];
    var Q = quantidadesAmb(estado, opc), out = [];
    arr(estado.ambientes).forEach(function (a) {
      if (!a || a.id == null || !pisoRemove(estado, a.id)) return;
      var q = Q.porId[String(a.id)], nome = txt(a.nome) || "Ambiente", sv = servicoPiso(a.acabPiso);
      var s = { id: "remover-piso:" + a.id, ambId: String(a.id), rotulo: "Remoção de piso existente — " + nome, quantidade: q && fin(q.areaPiso) ? q.areaPiso : 0, unidade: sv.unidade || "M2" };
      if (!(q && q.estado === "delimitado" && fin(q.areaPiso))) { s.codigo = null; s.motivo = "ambiente não delimitado: sem área de piso — pendente"; }
      else if (!sv.codigo) { s.codigo = null; s.motivo = sv.motivo; }
      else { s.codigo = sv.codigo; s.descricao = sv.descricao; }
      out.push(s);
    });
    return out;
  }

  /* ------------------------------------------------------------ a folha */
  /* legenda + notas + tabela de demolição, na coluna da direita da área de desenho (mm do canto da folha). Devolve blocos para o Prancha.normalizar. */
  function blocosDaFolha(estado, area, opc) {
    opc = opc || {};
    var lg = legenda(estado, { incluirDrywall: opc.incluirDrywall, deps: opc.deps }), W = Math.max(40, Math.min(75, area.w * 0.22)), x = area.x + area.w - W, y = area.y + 4, blocos = [];
    if (lg.itens.length) {
      blocos.push({ tipo: "tabela", x: x, y: y, w: W, h: (lg.itens.length + 1) * 5, titulo: "LEGENDA", cabecalho: ["Convenção"],
                    linhas: lg.itens.map(function (i) { return [i.rotulo]; }),
                    amostras: lg.itens.map(function (i) { return { cor: i.cor, fill: i.fill, hachura: i.hachura, tracejado: i.tracejado }; }) });
      y += (lg.itens.length + 1) * 5 + 10;
    }
    var notas = arr(opc.notas).length ? arr(opc.notas) : NOTAS_PADRAO, linhasN = ["NOTAS"];
    notas.forEach(function (n, i) { linhasN.push((i + 1) + ". " + n); });
    var alt = 2.2, hN = linhasN.length * 3.6 + 4;
    blocos.push({ tipo: "texto", x: x, y: y, w: W, h: hN, alt: alt, linhas: linhasN });
    y += hN + 6;
    var td = tabelaDemolicao(estado, opc);
    blocos.push({ tipo: "tabela", x: x, y: y, w: W, h: Math.max(10, (td.linhas.length + 1) * 5), titulo: td.titulo, cabecalho: td.cabecalho, linhas: td.linhas });
    return { blocos: blocos, legenda: lg, demolicao: td };
  }

  var BimConstruirDemolir = {
    FASES: FASES, ESTILOS: ESTILOS, ORDEM_LEGENDA: ORDEM_LEGENDA, NOTAS_PADRAO: NOTAS_PADRAO, MAPA_PISO: MAPA_PISO, FONTE: FONTE, TABELAS: TABELAS,
    nomeFase: nomeFase, categoriaDe: categoriaDe, ehDrywall: ehDrywall, reforma: reforma, pisoRemove: pisoRemove, ambientesPiso: ambientesPiso,
    pecasDaFase: pecasDaFase, estiloDe: estiloDe, opFase: opFase, opReforma: opReforma,
    faseDe: function (estado, id, deps) { var p = pecasDaFase(estado, deps).filter(function (x) { return x.id === String(id); })[0]; return p ? p.fase : null; },
    legenda: legenda, porAmbiente: porAmbiente, tabelaDemolicao: tabelaDemolicao, tabelaConstrucao: tabelaConstrucao, tabelaEsquadrias: tabelaEsquadrias, esquadriasMarcadas: esquadriasMarcadas, codigos: codigos, recadoPorPeca: recadoPorPeca, medidaFolha: medidaFolha, materialDe: materialDe, ordemMarca: ordemMarca, marcasPlanta: marcasPlanta, textoMedidas: textoMedidas,
    servicoPiso: servicoPiso, servicosOrc: servicosOrc, blocosDaFolha: blocosDaFolha
  };

  global.BimConstruirDemolir = BimConstruirDemolir;
  if (typeof module !== "undefined" && module.exports) module.exports = BimConstruirDemolir;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
