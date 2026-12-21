/* =====================================================================
 * blocokorcdoc.js — DOCUMENTO DO ORÇAMENTO do Blocok (A4 retrato, HTML
 * imprimível) e a ANÁLISE que o alimenta (resumo por etapa, curva ABC,
 * peças de fábrica F/E, prazo, condições comerciais). Motor PURO, ES5,
 * sem DOM, Node-testável. Fica em cima de BlocokOrc (custo e prazo) e de
 * BlocokFabrica (peças F e E): aqui só se agrupa, se ordena e se escreve.
 *
 *   BlocokOrcDoc.analisar(resultado, opcoes) → { ok, orc, crono, fab, etapas, abcServicos,
 *                                              abcInsumos, fabrica, totais, prazo, condicoes, avisos }
 *   BlocokOrcDoc.gerar(resultado, opcoes)    → { ok, html, analise, avisos }
 *
 *   opcoes  cfg (BlocokOrc) · eletrica (lista {parede,x,y,tipo} ou {pontos,trechos})
 *           · precosFabrica { forma, desmoldante, eletroduto, caixa4x2, caixa4x4 } (R$ por unidade).
 *             Chave ausente/vazia = PREÇO DE REFERÊNCIA lido da base SINAPI da UF (PRECOS_FABRICA_REF = só códigos);
 *           · uf, desonerado, baseSinapi (criarBase): a UF/regime da referência; sem baseSinapi o Node lê o arquivo da UF
 *             (padrão: UF do local da obra, senão MG);
 *             número = preço informado (sobrescreve); null = apagado ("a informar", item fica parcial)
 *           · condicoes { validadeDias, formaPagamento, medicao, prazoPagamentoDias, bdiPct,
 *             garantia, frete, reajuste, observacoes }
 *           · obra { nome, cliente, local } · documento { numero, revisao, data }
 *           · responsavel { nome, abrev, conselho, crea, empresa }
 *
 * ⚠ REGRAS QUE NÃO DOBRAM (é dinheiro):
 *   1. NENHUM PREÇO É INVENTADO. Fôrma removível, desmoldante, eletroduto e caixas das
 *      peças F e E entram como ITENS DE REFERÊNCIA com preço EDITÁVEL (opcoes.precosFabrica).
 *      O preço vem da base SINAPI da UF escolhida (código, descrição, UF, competência e regime
 *      aparecem na fonte; o teste confere contra o arquivo de cada UF). Insumo ausente na UF = "a informar"
 *      com aviso, nunca de outra UF. Só a fôrma (perda ÷ reutilizações) e o desmoldante (consumo) têm
 *      conta por cima do insumo, e a conta aparece escrita. Item sem preço (null = apagado) NÃO soma no
 *      total e o total sai marcado "parcial" — nunca zero silencioso.
 *   2. As etapas do resumo REPARTEM as linhas do BlocokOrc sem mudar valor: a soma das
 *      etapas é igual ao custo direto do orçamento (o teste confere).
 *   3. BDI só entra se o usuário informar condicoes.bdiPct. Condição comercial sem dado
 *      aparece "[a definir]" em vermelho; o motor não preenche prazo, pagamento nem
 *      validade por conta própria.
 *   4. Curva ABC: classe A até 80 % acumulado, B até 95 %, C o resto (corte clássico).
 * Teste: node tools/test-blocokorcdoc.js
 * ===================================================================== */
(function (root, factory) {
  if (typeof module !== "undefined" && module.exports) module.exports = factory(require("./blocokorc.js"), require("./blocokfabrica.js"), require("./blocokmarca.js"));
  else root.BlocokOrcDoc = factory(root.BlocokOrc, root.BlocokFabrica, root.BlocokMarca);
})(typeof self !== "undefined" ? self : this, function (BlocokOrc, BlocokFabrica, BlocokMarca) {
  "use strict";

  var NB = String.fromCharCode(160);
  var AZUL = "#00406A", MARROM = "#6F5F48", VERDE = "#3F7818", AREIA = "#A89868", LARANJA = "#c8761a";
  function num(v) { var n = +v; return isFinite(n) ? n : 0; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : {}; }
  function r2(n) { return Math.round(num(n) * 100) / 100; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) {
    if (!fin(v)) return null;
    c = c == null ? 2 : c;
    var s = Math.abs(v).toFixed(c), p = s.split("."), i = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."), t = c ? i + "," + p[1] : i;
    return (v < 0 && +s !== 0 ? "-" : "") + t;
  }
  var PH = '<span class="ph">[a definir]</span>', INF = '<span class="ph">a informar</span>';
  function N(v, c, u) { var s = br(v, c); return s == null ? PH : s + (u ? NB + u : ""); }
  function R(v) { var s = br(v, 2); return s == null ? PH : "R$" + NB + s; }
  function RP(v) { if (!fin(v)) return PH; var c = Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? 2 : (Math.abs(v) < 1 ? 4 : 3); return "R$" + NB + br(v, c); }   /* preço unitário sem esconder as casas (7,835; 0,0301) */
  function pct(v, c) { return fin(v) ? br(v, c == null ? 1 : c) + NB + "%" : PH; }

  /* ---- etapa do resumo por código de composição (a mesma linha vai para UMA etapa só) ---- */
  var ETAPAS = [
    { id: "fundacao", nome: "Fundação e esperas", foraEscopo: true, nota: "Fora do escopo Blocok: valor a definir pelo projeto de fundação." },
    { id: "comuns", nome: "Paredes e peças comuns (fornecimento dos painéis)", cods: /^BLK-01/ },
    { id: "F", nome: "Peças F — fôrma removível (fabricação)", fabrica: "F" },
    { id: "E", nome: "Peças E — elétrica embutida (fabricação)", fabrica: "E" },
    { id: "reforcos", nome: "Reforços — concreto e aço (pilaretes, vergas, cintas)", cods: /^BLK-0[34]$/ },
    { id: "montagem", nome: "Montagem (assentamento, escoramento, ligações, encunhamento)", cods: /^BLK-0[2578]$/ },
    { id: "juntas", nome: "Tratamento de juntas e acabamento", cods: /^BLK-06$/, nota: "Massa corrida e pintura finais são fora do escopo Blocok (a definir)." }
  ];

  /* ---- preços de referência da fábrica: PARAMÉTRICOS pela UF/regime que o usuário escolher ----
   * PRECOS_FABRICA_REF guarda só CÓDIGO + a regra (reutilizações, coeficiente); o VALOR é lido, na hora, da
   * base SINAPI analítica da UF (data/sinapi-<UF>-analitico.json; desonerado: data/sinapi-<UF>-desonerada-analitico.json.gz),
   * entregue em opcoes.baseSinapi (criarBase) ou, no Node, lida do arquivo (baseDeArquivo). NUNCA se pega
   * insumo de outra UF em silêncio: código ausente na UF = item "a informar" + aviso.
   * Premissas RA (editáveis, não são da SINAPI): 10 reutilizações da chapa; 0,1 L/m² de desmoldante SÓ se a
   * composição 92524 da UF não trouxer o coeficiente. A perda da chapa (coeficiente do 1345 na composição
   * SINAPI 92268, 1,05 na BA) é lida da base da UF — não é fixa. */
  var REUTILIZACOES_FORMA = 10, CONSUMO_DESMOLDANTE_PADRAO_RA = 0.1;
  var UFS = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
  var PRECOS_FABRICA_REF = {
    forma: { insumo: "1345", composicao: "92268", reutilizacoes: REUTILIZACOES_FORMA, unidade: "m²", nome: "chapa de compensado plastificado" },
    desmoldante: { insumo: "2692", composicao: "92524", coefPadraoRA: CONSUMO_DESMOLDANTE_PADRAO_RA, unidade: "m²", nome: "desmoldante para fôrma de madeira" },
    eletroduto: { insumo: "2688", unidade: "m", nome: "eletroduto PVC flexível corrugado 25 mm (3/4\")" },
    caixa4x2: { insumo: "1872", unidade: "un", nome: "caixa PVC 4x2" },
    caixa4x4: { insumo: "1873", unidade: "un", nome: "caixa PVC 4x4" }
  };
  function r5(n) { return Math.round(n * 100000) / 100000; }
  function normComp(c) { c = String(c || ""); var m = /^(\d{4})-(\d{2})$/.exec(c); return m ? m[2] + "/" + m[1] : c; }
  /* UF a partir de "Cidade/UF", "Cidade - UF", "UF": só aceita sigla de verdade (27) */
  function ufDoLocal(txt) {
    var m = /(?:^|[\s\/,\-–(])([A-Za-z]{2})\s*\)?\s*$/.exec(String(txt || "").trim()), u = m ? m[1].toUpperCase() : "";
    return UFS.indexOf(u) >= 0 ? u : null;
  }
  /* base SINAPI de uma UF a partir do JSON analítico ({mes, uf, dados:[{codigo, insumos:[{codigo, descricao, unidade, coeficiente, custoUnitario}]}]}) */
  function criarBase(j, desonerado) {
    var comps = {}, ins = null, mes = normComp(j && j.mes), uf = String(j && j.uf || "").toUpperCase();
    arr(j && j.dados).forEach(function (c) { comps[String(c.codigo)] = c; });
    function indice() { if (ins) return ins; ins = {}; Object.keys(comps).forEach(function (k) { arr(comps[k].insumos).forEach(function (i) { var c = String(i.codigo); if (!ins[c]) ins[c] = i; }); }); return ins; }
    return {
      uf: uf, competencia: mes, desonerado: !!desonerado,
      rotulo: "SINAPI " + uf + " " + mes + ", " + (desonerado ? "desonerado" : "não desonerado"),
      insumo: function (cod) { var i = indice()[String(cod)]; return i && fin(i.custoUnitario) ? { codigo: String(i.codigo), descricao: i.descricao, unidade: i.unidade, preco: i.custoUnitario } : null; },
      coef: function (comp, cod) { var c = comps[String(comp)], f = null; if (c) arr(c.insumos).forEach(function (i) { if (String(i.codigo) === String(cod) && fin(i.coeficiente)) f = i.coeficiente; }); return f; }
    };
  }
  var _cacheBase = {};
  /* Node (testes, blocok-saida): lê o arquivo da UF. Navegador: quem carrega é a tela (Analitico._fetchJson) e entrega criarBase. */
  function baseDeArquivo(uf, desonerado, dir) {
    uf = String(uf || "").toUpperCase();
    if (UFS.indexOf(uf) < 0 || typeof module === "undefined" || !module.exports) return null;
    var k = uf + "|" + (desonerado ? "d" : "o") + "|" + (dir || "");
    if (Object.prototype.hasOwnProperty.call(_cacheBase, k)) return _cacheBase[k];
    var fs = require("fs"), pa = require("path"), zl = require("zlib"), d = dir || pa.join(__dirname, "..", "data"), j = null;
    var arqs = desonerado ? ["sinapi-" + uf + "-desonerada-analitico.json.gz", "sinapi-" + uf + "-desonerada-analitico.json"] : ["sinapi-" + uf + "-analitico.json", "sinapi-" + uf + "-analitico.json.gz"];
    for (var i = 0; i < arqs.length && !j; i++) {
      var f = pa.join(d, arqs[i]);
      try { if (fs.existsSync(f)) { var b = fs.readFileSync(f); j = JSON.parse((/\.gz$/.test(f) ? zl.gunzipSync(b) : b).toString("utf8")); } } catch (e) { j = null; }
    }
    return (_cacheBase[k] = j ? criarBase(j, desonerado) : null);
  }
  function fonteRef(r) { return r ? "SINAPI " + r.codigo + " · " + r.uf + " " + r.competencia + (r.desonerado ? " desonerado" : " não desonerado") + " — " + r.conta : ""; }
  /* referência de UM item na base dada: { ok, preco, codigo, descricao, uf, competencia, desonerado, conta, nota, valorBase, unidadeBase, coef, perda } ou { ok:false, aviso } */
  function referencia(chave, base) {
    var s = PRECOS_FABRICA_REF[chave];
    if (!s) return { ok: false, aviso: "item sem referência" };
    if (!base) return { ok: false, aviso: "base SINAPI da UF não carregada: preço de referência indisponível" };
    var rot = base.rotulo, i = base.insumo(s.insumo);
    if (!i) return { ok: false, aviso: "código SINAPI " + s.insumo + " (" + s.nome + ") não existe na base " + rot + " — preencha o preço" };
    var r = { ok: true, codigo: s.insumo, descricao: i.descricao, unidadeBase: i.unidade, valorBase: i.preco, uf: base.uf, competencia: base.competencia, desonerado: base.desonerado, rotulo: rot, unidade: s.unidade, nome: s.nome };
    function brs(v, c) { return br(v, c); }
    if (chave === "forma") {
      var perda = base.coef(s.composicao, s.insumo);
      if (!fin(perda)) return { ok: false, aviso: "composição SINAPI " + s.composicao + " (perda da chapa) não existe na base " + rot + " — preencha o preço da fôrma" };
      r.perda = perda; r.preco = r5(i.preco * perda / s.reutilizacoes);
      r.conta = "R$ " + brs(i.preco, 2) + "/m² (insumo " + s.insumo + ") × perda " + brs(perda, 3) + " (coeficiente na composição SINAPI " + s.composicao + ") ÷ " + s.reutilizacoes + " reutilizações (premissa RA, editável) = R$ " + brs(r.preco, 4) + "/m² de fôrma por uso";
      r.nota = "A SINAPI não tem insumo de 18 mm: o " + s.insumo + " é o que a SINAPI usa nas composições de fôrma plastificada de 18 mm (" + s.composicao + ").";
    } else if (chave === "desmoldante") {
      var cf = base.coef(s.composicao, s.insumo), ra = !fin(cf); if (ra) cf = s.coefPadraoRA;
      r.coef = cf; r.preco = r5(i.preco * cf);
      r.conta = "R$ " + brs(i.preco, 2) + "/L × " + brs(cf, 3) + " L/m² (" + (ra ? "premissa RA, editável: a composição " + s.composicao + " não traz o consumo nesta base" : "consumo na composição SINAPI " + s.composicao) + ") = R$ " + brs(r.preco, 5) + "/m² de fôrma por uso";
      r.nota = ra ? "Consumo de 0,1 L/m² é premissa RA (a SINAPI da UF não traz)." : "Consumo lido da composição SINAPI " + s.composicao + " da UF.";
    } else {
      r.preco = i.preco; r.conta = "Preço direto do insumo (R$ " + brs(i.preco, 2) + "/" + i.unidade.toLowerCase() + "); sem perda e sem mão de obra";
      r.nota = chave === "eletroduto" ? "Corrugado de 3/4\" (25 mm), o mais usado em embutido; só o material (a instalação já está na fabricação da peça E)." : "Caixa de luz PVC (insumo de embutir para eletroduto corrugado).";
    }
    return r;
  }
  /* a base que vale: opcoes.baseSinapi > arquivo da UF (Node) */
  function baseDe(op, obraLocal) {
    if (op.baseSinapi) return op.baseSinapi;
    var uf = (op.uf && String(op.uf).toUpperCase()) || ufDoLocal(obraLocal) || "MG";
    return baseDeArquivo(uf, !!op.desonerado);
  }
  /* qual preço vale e de onde vem: número = informado; null = apagado; ausente/vazio = referência da base */
  function precoDe(chave, pf, base) {
    var ref = referencia(chave, base), tem = Object.prototype.hasOwnProperty.call(pf, chave), v = pf[chave];
    if (tem && v === null) return { preco: null, origem: "sem preço", ref: ref.ok ? ref : null, aviso: null };
    if (fin(v)) return { preco: v, origem: "informado", ref: ref.ok ? ref : null, aviso: null };
    if (ref.ok) return { preco: ref.preco, origem: "referência", ref: ref, aviso: null };
    return { preco: null, origem: "sem preço", ref: null, aviso: ref.aviso };
  }

  /* ---- itens de referência da fábrica (F e E): quantidade do motor, preço de referência ou do usuário ---- */
  function itensFabrica(fab, pf, base) {
    pf = obj(pf);
    var rs = fab && fab.ok ? fab.resumo : null, cx = rs ? rs.caixas : 0, el = fab ? fab.eletrica : null;
    var cx42 = 0, cx44 = 0;
    if (fab && fab.ok) fab.todas.forEach(function (i0) { if (i0.eletrica) i0.eletrica.caixas.forEach(function (c) { if (c.tipo === "4x4") cx44++; else cx42++; }); });
    function it(id, etapa, desc, un, qtd, chave, nota) {
      var pd = precoDe(chave, pf, base), p = pd.preco;
      return { id: id, etapa: etapa, descricao: desc, unidade: un, quantidade: fin(qtd) ? Math.round(qtd * 1000) / 1000 : 0, chave: chave, preco: p, valor: p == null ? null : r2(qtd * p), nota: nota,
        origem: pd.origem, ref: pd.ref, aviso: pd.aviso, fonte: pd.origem === "referência" ? fonteRef(pd.ref) + " (referência — editável)" : pd.origem === "informado" ? "preço informado pelo usuário" + (pd.ref ? " (referência: " + fonteRef(pd.ref) + ")" : "") : (pd.aviso || "sem preço") };
    }
    return [
      it("FAB-01", "F", "Fôrma removível das peças F (superfície de fôrma, reutilizável: custo por m² por uso, já com a vida útil)", "m²", rs ? rs.areaFormaM2 : 0, "forma", "Preço de referência; para trocar, informe opcoes.precosFabrica.forma (R$/m² já com a vida útil)."),
      it("FAB-02", "F", "Desmoldante para a fôrma (por m² de superfície de fôrma)", "m²", rs ? rs.areaFormaM2 : 0, "desmoldante", "Preço de referência; para trocar, informe opcoes.precosFabrica.desmoldante (R$/m² de fôrma)."),
      it("FAB-03", "E", "Eletroduto embutido nas peças E, com pontas macho e fêmea", "m", rs ? rs.eletrodutoM : 0, "eletroduto", el && el.estado === "aguardando" ? "Aguardando projeto elétrico: a quantidade aparece quando o projeto elétrico for feito no sistema." : "Preço do corrugado de 3/4\"; confira o diâmetro no projeto elétrico."),
      it("FAB-04", "E", "Caixa de embutir 4x2", "un", cx42, "caixa4x2", "Quantidade do projeto elétrico."),
      it("FAB-05", "E", "Caixa de embutir 4x4", "un", cx44, "caixa4x4", "Quantidade do projeto elétrico.")
    ];
  }

  /* ---- curva ABC (ordem decrescente, % acumulado, classe) ---- */
  function abc(itens, chaveValor) {
    var tot = 0; itens.forEach(function (i) { tot += num(i[chaveValor]); });
    var l = itens.slice().sort(function (a, b) { return num(b[chaveValor]) - num(a[chaveValor]); }), ac = 0;
    return l.map(function (i, k) {
      var p = tot > 0 ? num(i[chaveValor]) / tot * 100 : 0, antes = ac; ac += p;
      var o = {}; for (var kk in i) o[kk] = i[kk];
      o.ordem = k + 1; o.pct = Math.round(p * 100) / 100; o.pctAcum = Math.round(Math.min(ac, 100) * 100) / 100;
      o.classe = antes < 80 ? "A" : (antes < 95 ? "B" : "C");
      return o;
    });
  }

  /* ---------------------------------------------------------------- analisar */
  function analisar(res, op) {
    op = op || {};
    var avisos = [], cfg = op.cfg || {};
    if (!res || !arr(res.paredes).length) return { ok: false, avisos: ["Orçamento não gerado: o resultado do cálculo (BlocokCalc.calcular) não tem paredes."] };
    var orc = BlocokOrc.orcar(res, cfg), crono = BlocokOrc.cronograma(res, cfg), fab = null;
    try { fab = BlocokFabrica.gerar(res, { eletrica: op.eletrica }); } catch (e) { avisos.push("Peças de fábrica não calculadas: " + (e && e.message ? e.message : e)); }
    var linhas = arr(orc.linhas), totD = obj(orc.totais), area = num(totD.areaParedeM2);
    var baseF = baseDe(op, op.local || (op.obra && op.obra.local)), itensF = itensFabrica(fab, op.precosFabrica, baseF);
    var avisosF = []; itensF.forEach(function (i) { if (i.aviso && avisosF.indexOf(i.aviso) < 0) avisosF.push(i.aviso); });
    avisosF.forEach(function (t) { avisos.push(t); });
    /* etapas: cada linha do BlocokOrc vai para exatamente uma etapa; F e E levam os itens de referência */
    var usadas = {};
    var etapas = ETAPAS.map(function (e) {
      var ls = e.cods ? linhas.filter(function (l) { if (e.cods.test(l.codigo)) { usadas[l.codigo] = true; return true; } return false; }) : [];
      var itens = e.fabrica ? itensF.filter(function (i) { return i.etapa === e.fabrica; }) : [];
      var MO = 0, MAT = 0, EQ = 0, total = 0;
      ls.forEach(function (l) { MO += num(l.MO); MAT += num(l.MAT); EQ += num(l.EQ); total += num(l.custoTotal); });
      var fabTot = 0, semPreco = 0; itens.forEach(function (i) { if (i.valor == null) semPreco++; else fabTot += i.valor; });
      return { id: e.id, nome: e.nome, nota: e.nota || "", foraEscopo: !!e.foraEscopo, linhas: ls, itensFabrica: itens, MO: r2(MO), MAT: r2(MAT), EQ: r2(EQ),
        custo: r2(total + fabTot), custoOrc: r2(total), custoFabrica: r2(fabTot), itensSemPreco: semPreco, aDefinir: !!e.foraEscopo };
    });
    linhas.forEach(function (l) { if (!usadas[l.codigo]) avisos.push("Linha " + l.codigo + " sem etapa no resumo: somada em 'Montagem'."); });
    var perdidas = linhas.filter(function (l) { return !usadas[l.codigo]; });
    if (perdidas.length) { var m = etapas[5]; perdidas.forEach(function (l) { m.linhas.push(l); m.custoOrc = r2(m.custoOrc + num(l.custoTotal)); m.custo = r2(m.custo + num(l.custoTotal)); m.MO = r2(m.MO + num(l.MO)); m.MAT = r2(m.MAT + num(l.MAT)); m.EQ = r2(m.EQ + num(l.EQ)); }); }
    var custoDireto = r2(totD.total), fabTotal = 0, fabSem = 0;
    itensF.forEach(function (i) { if (i.valor == null) fabSem++; else fabTotal += i.valor; });
    fabTotal = r2(fabTotal);
    var totalComFab = r2(custoDireto + fabTotal), parcial = !!totD.parcial || fabSem > 0;
    etapas.forEach(function (e) { e.pct = totalComFab > 0 ? Math.round(e.custo / totalComFab * 10000) / 100 : 0; e.porM2 = area > 0 ? r2(e.custo / area) : null; });
    /* ABC de serviços e de insumos (insumo = soma por chave, em todas as composições) */
    var serv = linhas.map(function (l) { return { codigo: l.codigo, descricao: l.descricao, unidade: l.unidade, quantidade: l.quantidade, custo: num(l.custoTotal), etapa: l.etapa }; });
    itensF.forEach(function (i) { if (i.valor != null) serv.push({ codigo: i.id, descricao: i.descricao, unidade: i.unidade, quantidade: i.quantidade, custo: i.valor, etapa: "Fabricação" }); });
    var ins = {};
    linhas.forEach(function (l) {
      arr(l.insumosPreco).forEach(function (p) {
        if (!fin(p.preco)) return;
        var k = p.chave, q = num(l.quantidade) * num(p.coeficiente);
        if (!ins[k]) ins[k] = { chave: k, descricao: p.descricao, unidade: p.unidade, tipo: p.tipo, quantidade: 0, custo: 0, preco: p.preco };
        ins[k].quantidade += q; ins[k].custo += q * p.preco;
      });
      /* a verba em % da mão de obra (ferramentas miúdas/EPI) não vem em insumosPreco: é o que sobra entre o total da linha e a soma dos insumos */
      var soma = 0; arr(l.insumosPreco).forEach(function (p) { if (fin(p.preco)) soma += num(l.quantidade) * num(p.coeficiente) * p.preco; });
      var verba = num(l.custoTotal) - soma;
      if (verba > 0.005) {
        if (!ins["verba.pct-mo"]) ins["verba.pct-mo"] = { chave: "verba.pct-mo", descricao: "Ferramentas manuais e pequenos equipamentos (verba em % da mão de obra; parâmetro RA editável)", unidade: "vb", tipo: "EQ", quantidade: 0, custo: 0, preco: null };
        ins["verba.pct-mo"].custo += verba; ins["verba.pct-mo"].quantidade += 1;
      }
    });
    var insL = Object.keys(ins).map(function (k) { ins[k].quantidade = Math.round(ins[k].quantidade * 1000) / 1000; ins[k].custo = r2(ins[k].custo); return ins[k]; });
    var cond = obj(op.condicoes), bdi = fin(cond.bdiPct) ? cond.bdiPct : null;
    var venda = bdi == null ? null : r2(totalComFab * (1 + bdi / 100));
    var prazo = { dias: crono && crono.ok ? crono.duracaoTotal : null, atividades: arr(crono && crono.atividades), avisos: arr(crono && crono.avisos) };
    var condicoes = [
      ["Validade da proposta", fin(cond.validadeDias) ? cond.validadeDias + NB + "dias" : null],
      ["Forma de pagamento", cond.formaPagamento || null],
      ["Medição", cond.medicao || null],
      ["Prazo de pagamento da medição", fin(cond.prazoPagamentoDias) ? cond.prazoPagamentoDias + NB + "dias" : null],
      ["BDI (incluindo impostos)", bdi == null ? null : pct(bdi, 2)],
      ["Frete e descarga dos painéis", cond.frete || null],
      ["Reajuste", cond.reajuste || null],
      ["Garantia", cond.garantia || null],
      ["Observações", cond.observacoes || null]
    ];
    return { ok: true, orc: orc, crono: crono, fab: fab, etapas: etapas, abcServicos: abc(serv, "custo"), abcInsumos: abc(insL, "custo"), fabrica: { itens: itensF, total: fabTotal, itensSemPreco: fabSem, avisos: avisosF, base: baseF ? { uf: baseF.uf, competencia: baseF.competencia, desonerado: baseF.desonerado, rotulo: baseF.rotulo } : null },
      totais: { custoDireto: custoDireto, fabrica: fabTotal, totalComFabrica: totalComFab, parcial: parcial, areaM2: area, custoPorM2: area > 0 ? r2(totalComFab / area) : null, custoPorM2Orc: totD.custoPorM2, bdiPct: bdi, venda: venda, vendaPorM2: venda != null && area > 0 ? r2(venda / area) : null, mercado: orc.mercado },
      prazo: prazo, condicoes: condicoes, avisos: avisos };
  }

  /* ------------------------------------------------------------------- CSS */
  var CSS = [
    "@page { size: A4; margin: 17mm 13mm 16mm 16mm }",
    "html { -webkit-print-color-adjust: exact; print-color-adjust: exact }",
    "body { font: 9pt/1.4 'Segoe UI', Helvetica, Arial, sans-serif; color: #1d2733; margin: 0 }",
    "@media screen { body { max-width: 182mm; margin: 10mm auto; padding: 0 10mm } }",
    ".wmk { position: fixed; left: 0; top: 0; width: 100%; height: 100%; background-repeat: no-repeat; background-position: center; background-size: 140mm; opacity: .07; z-index: -1 }",
    "h1 { font-size: 15pt; color: " + AZUL + "; margin: 0 0 2mm; border-bottom: .5mm solid " + AREIA + "; padding-bottom: 1mm } h2 { font-size: 10.5pt; color: " + AZUL + "; margin: 4mm 0 1.5mm }",
    "h1 small { display: block; font-size: 7.5pt; letter-spacing: .5mm; text-transform: uppercase; color: " + MARROM + "; font-weight: 600 }",
    "section { page-break-before: always } section.sem { page-break-before: auto }",
    "table { border-collapse: collapse; width: 100%; margin: 1.5mm 0 3mm } th { background: " + AZUL + "; color: #fff; font-size: 7.6pt; padding: .9mm 1.4mm; text-align: left; border: .2mm solid " + AZUL + " }",
    "td { font-size: 8pt; padding: .7mm 1.4mm; border: .2mm solid #c9d2d8; vertical-align: top } tr:nth-child(even) td { background: #f3f6f8 } tr { page-break-inside: avoid }",
    "td.n, th.n { text-align: right; white-space: nowrap } .tot td { font-weight: 700; background: #e3ebf1 !important } .ph { color: #b3261e; font-weight: 600 } .est { color: #8a5a00; font-style: italic }",
    ".box { border: .3mm solid " + AREIA + "; background: #faf7f0; padding: 1.6mm 3mm; margin: 2mm 0; font-size: 8.4pt } .aten { border-left: 1.2mm solid " + LARANJA + "; background: #fdf3e6; padding: 1.4mm 3mm; margin: 2mm 0; font-size: 8.4pt }",
    ".barra { display: block; height: 3mm; background: " + AZUL + "; } .barra.b { background: " + LARANJA + " } .barra.c { background: #9aa6ae } .gantt { position: relative; height: 3.4mm; background: #eef2f5 } .gantt i { position: absolute; top: .4mm; height: 2.6mm; background: " + AZUL + " } .gantt i.crit { background: " + LARANJA + " }",
    ".capa { page-break-after: always; min-height: 240mm; position: relative } .capa .logos { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14mm } .capa .logos img { height: 20mm } .capa .logos b { color: " + AZUL + "; font-size: 13pt }",
    ".capa .sup { font-size: 9.5pt; letter-spacing: .9mm; text-transform: uppercase; color: " + MARROM + "; font-weight: 600 } .capa .t1 { font-size: 28pt; font-weight: 800; color: " + AZUL + "; line-height: 1.05; margin: 3mm 0 2mm }",
    ".capa .faixa { display: flex; height: 1.6mm; margin: 6mm 0 8mm } .capa .faixa span { display: block; height: 100% } .capa .kpis { display: flex; gap: 4mm; margin: 8mm 0 } .capa .kpi { flex: 1; border: .35mm solid " + AZUL + "; padding: 3mm; text-align: center } .capa .kpi b { display: block; font-size: 15pt; color: " + AZUL + " } .capa .kpi small { font-size: 7.5pt; color: #4a5664 }",
    ".idx { columns: 2; font-size: 9pt } .idx div { margin-bottom: 1mm }"
  ].join("\n");

  /* ------------------------------------------------------------------ HTML */
  function tab(cols, rows, classeTot) {
    return "<table><tr>" + cols.map(function (c) { return "<th" + (c.n ? ' class="n"' : "") + (c.w ? ' style="width:' + c.w + ';min-width:' + c.w + '"' : "") + ">" + c.h + "</th>"; }).join("") + "</tr>" +
      rows.map(function (r, i) { var tot = classeTot && r._tot; return "<tr" + (tot ? ' class="tot"' : "") + ">" + cols.map(function (c) { var v = r[c.k]; return "<td" + (c.n ? ' class="n"' : "") + ">" + (v == null ? "" : v) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }

  function gerar(res, op) {
    op = op || {};
    var a = analisar(res, op);
    if (!a.ok) return { ok: false, html: "", analise: a, avisos: a.avisos };
    var avisos = a.avisos.slice(), obraO = obj(op.obra), docO = obj(op.documento), rtO = obj(op.responsavel), T = a.totais, orc = a.orc;
    var logoK = BlocokMarca ? BlocokMarca.logoPreto : null;
    var rt = (rtO.nome || rtO.crea) ? ((rtO.abrev ? rtO.abrev + " " : "") + (rtO.nome || "")).trim() + (rtO.crea ? " — " + (rtO.conselho || "CREA") + " " + rtO.crea : "") : null;
    var dataTxt = docO.data || (res.data ? String(res.data).split("-").reverse().join("/") : null);
    var tituloDoc = "Orçamento — Alvenaria Blocok — " + (obraO.nome || "obra");
    var parcialTxt = T.parcial ? ' <span class="ph">(parcial: há item sem preço)</span>' : "";

    /* capa */
    var capa = '<div class="capa"><div class="logos"><b>' + esc(rtO.empresa || "RA Engenharia Especial") + "</b>" + (logoK ? '<img src="' + logoK + '" alt="Blocok Paredes Prontas">' : "") + "</div>" +
      '<div class="sup">Orçamento executivo</div><div class="t1">Alvenaria Blocok<br>' + esc(obraO.nome || "[OBRA]") + "</div>" +
      '<div style="font-size:10.5pt;color:#3d4b55">Resumo por etapa, composições detalhadas, peças de fábrica, curva ABC, prazo e condições comerciais.</div>' +
      '<div class="faixa"><span style="flex:6;background:' + AZUL + '"></span><span style="flex:2;background:' + VERDE + '"></span><span style="flex:1;background:' + AREIA + '"></span></div>' +
      '<div class="kpis"><div class="kpi"><b>' + R(T.totalComFabrica) + "</b><small>Custo direto" + (T.fabrica ? " + fabricação F/E" : "") + " (sem BDI)</small></div><div class=\"kpi\"><b>" + (T.custoPorM2 == null ? PH : R(T.custoPorM2)) + "</b><small>por m² de parede (" + N(T.areaM2, 1, "m²") + ")</small></div><div class=\"kpi\"><b>" +
      (a.prazo.dias == null ? PH : a.prazo.dias + NB + "dias") + "</b><small>prazo de execução do escopo Blocok (úteis)</small></div></div>" +
      (T.parcial ? '<div class="aten"><b>Total parcial.</b> ' + (a.fabrica.itensSemPreco ? "Há item de fabricação (fôrma, desmoldante, eletroduto ou caixa) sem preço: fica sem valor e não entra no total. " : "") + "O orçamento só deixa de ser parcial quando todos os preços forem informados.</div>" : "") +
      '<div style="margin-top:8mm;font-size:9pt;color:#3d4b55"><b>Obra:</b> ' + esc(obraO.nome || "[OBRA]") + (obraO.local ? " — " + esc(obraO.local) : "") + (obraO.cliente ? " · <b>Cliente:</b> " + esc(obraO.cliente) : "") + "<br><b>Responsável técnico:</b> " + (rt ? esc(rt) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') +
      "<br><b>Documento:</b> " + (docO.numero ? esc(docO.numero) : PH) + (docO.revisao ? " · Revisão " + esc(docO.revisao) : "") + " · <b>Data:</b> " + (dataTxt ? esc(dataTxt) : PH) + " · <b>Data-base dos preços:</b> " + esc(orc.dataBasePrecos || "") + "</div></div>";

    /* 1. resumo por etapa */
    var linhasR = a.etapas.map(function (e) {
      return { n: e.nome + (e.nota ? '<br><span class="est">' + esc(e.nota) + "</span>" : "") + (e.itensSemPreco ? '<br><span class="ph">' + e.itensSemPreco + " item(ns) de referência sem preço</span>" : ""),
        MO: e.aDefinir ? "—" : R(e.MO), MAT: e.aDefinir ? "—" : R(e.MAT), EQ: e.aDefinir ? "—" : R(e.EQ), custo: e.aDefinir ? PH : (e.itensFabrica.length && e.itensSemPreco === e.itensFabrica.length && !e.custoOrc ? INF : R(e.custo)),
        pct: e.aDefinir ? "—" : pct(e.pct), m2: e.aDefinir || e.porM2 == null ? "—" : R(e.porM2),
        barra: e.aDefinir ? "" : '<span class="barra" style="width:' + Math.max(0.5, e.pct * 0.9) + 'mm"></span>' };
    });
    linhasR.push({ _tot: true, n: "Custo direto total" + (T.fabrica ? " (com fabricação F/E)" : ""), MO: R(orc.totais.MO), MAT: R(orc.totais.MAT), EQ: R(orc.totais.EQ), custo: R(T.totalComFabrica) + parcialTxt, pct: "100,0" + NB + "%", m2: T.custoPorM2 == null ? "—" : R(T.custoPorM2), barra: "" });
    var s1 = '<section class="sem"><h1><small>1</small>Resumo por etapa</h1>' + tab([{ h: "Etapa", k: "n", w: "62mm" }, { h: "MO", k: "MO", n: 1 }, { h: "Material", k: "MAT", n: 1 }, { h: "Equip.", k: "EQ", n: 1 }, { h: "Custo", k: "custo", n: 1 }, { h: "%", k: "pct", n: 1 }, { h: "R$/m²", k: "m2", n: 1 }, { h: "", k: "barra", w: "22mm" }], linhasR, true) +
      '<div class="box">Custo direto: <b>sem BDI nem impostos</b>' + (T.bdiPct == null ? ". BDI " + PH + "." : "; com BDI de " + pct(T.bdiPct, 2) + " o preço de venda é <b>" + R(T.venda) + "</b> (" + R(T.vendaPorM2) + "/m²).") +
      " Fundação, laje e acabamento final ficam fora do escopo Blocok e aparecem como \"a definir\".</div>" +
      (obj(T.mercado).texto ? '<div class="box"><b>Conferência de mercado (referência, não é preço deste orçamento):</b> ' + esc(T.mercado.texto) + "</div>" : "");
    var horas = obj(orc.totais.horas), hTxt = Object.keys(horas).map(function (k) { return esc(k) + ": " + N(horas[k], 1, "h"); }).join(" · ");
    s1 += "<p>Mão de obra: " + (hTxt || PH) + " — total " + N(orc.totais.horasTotal, 1, "h") + " (" + N(orc.totais.horasPorM2, 2, "h/m²") + ").</p></section>";

    /* 2. orçamento por serviço (linhas) */
    var linhasS = [];
    a.etapas.forEach(function (e) { e.linhas.forEach(function (l) { linhasS.push({ cod: esc(l.codigo), d: esc(l.descricao), un: esc(l.unidade), q: N(l.quantidade, 2), pu: R(l.custoUnitario), tot: R(l.custoTotal), org: esc(l.origemPreco || "") }); }); });
    linhasS.push({ _tot: true, cod: "", d: "Total do orçamento Blocok (custo direto)", un: "", q: "", pu: "", tot: R(orc.totais.total), org: "" });
    var s2 = "<section><h1><small>2</small>Orçamento por serviço</h1>" + tab([{ h: "Código", k: "cod" }, { h: "Serviço", k: "d" }, { h: "Un.", k: "un" }, { h: "Quant.", k: "q", n: 1 }, { h: "Unitário", k: "pu", n: 1 }, { h: "Total", k: "tot", n: 1 }, { h: "Origem do preço", k: "org" }], linhasS, true) +
      '<div class="aten">Composições BLK-xx são <b>próprias</b>: não existem na SINAPI e nenhum código SINAPI foi inventado. Coeficiente sem fonte publicada é parâmetro RA editável; o preço vem de ' + "configuração do usuário, base informada ou referência RA (cada linha diz a origem).</div></section>";

    /* 3. composições detalhadas */
    var s3 = "<section><h1><small>3</small>Composições detalhadas</h1>";
    a.etapas.forEach(function (e) {
      e.linhas.forEach(function (l) {
        var rows = arr(l.insumosPreco).map(function (p) {
          var q = num(l.quantidade) * num(p.coeficiente);
          return { t: esc(p.tipo), d: esc(p.descricao), un: esc(p.unidade), c: N(p.coeficiente, 4), pr: fin(p.preco) ? R(p.preco) : '<span class="ph">sem preço</span>', sub: fin(p.preco) ? R(p.coeficiente * p.preco) : "—", tt: fin(p.preco) ? R(q * p.preco) : "—", o: esc(p.origemCoeficiente || "") };
        });
        var somaU = 0; arr(l.insumosPreco).forEach(function (p) { if (fin(p.preco)) somaU += num(p.coeficiente) * p.preco; });
        if (num(l.custoUnitario) - somaU > 0.005) rows.push({ t: "EQ", d: "Ferramentas manuais e pequenos equipamentos (verba em % da mão de obra)", un: "%MO", c: "", pr: "", sub: R(num(l.custoUnitario) - somaU), tt: R((num(l.custoUnitario) - somaU) * num(l.quantidade)), o: "parâmetro RA (editável)" });
        rows.push({ _tot: true, t: "", d: "Custo unitário da composição (" + esc(l.unidade) + ")", un: "", c: "", pr: "", sub: R(l.custoUnitario), tt: R(l.custoTotal), o: "" });
        s3 += "<h2>" + esc(l.codigo) + " — " + esc(l.descricao) + "</h2><div style=\"font-size:8pt;color:#4a5664\">Quantidade: " + N(l.quantidade, 2, l.unidade) + " · etapa: " + esc(e.nome) + "</div>" +
          tab([{ h: "Tipo", k: "t" }, { h: "Insumo", k: "d" }, { h: "Un.", k: "un" }, { h: "Coef.", k: "c", n: 1 }, { h: "Preço", k: "pr", n: 1 }, { h: "Custo unit.", k: "sub", n: 1 }, { h: "Custo total", k: "tt", n: 1 }, { h: "Origem do coef.", k: "o" }], rows, true);
      });
    });
    s3 += "</section>";

    /* 4. peças F e E */
    var fab = a.fab, rs = fab && fab.ok ? fab.resumo : null, s4 = "<section><h1><small>4</small>Peças de fábrica F e E</h1>";
    if (rs) {
      var leg = arr(fab.legenda).map(function (t) { return '<tr><td style="width:10mm;background:' + t.cor + ";border:.3mm solid " + t.forte + '"></td><td>' + esc(t.nome) + "</td><td class=\"n\">" + (t.id === "comum" ? rs.comuns : t.id === "recortada" ? rs.recortadas : t.id === "E" ? rs.totalE : (rs.F[t.id] || 0)) + "</td></tr>"; }).join("");
      s4 += "<p>As peças com reforço (pilarete, verga, contraverga, cinta) vêm de fábrica com o EPS já retirado e uma <b>fôrma removível</b> no lugar (com desmoldante), sem maçarico na obra. As peças com eletroduto e caixa vêm com a elétrica embutida e pontas macho e fêmea. Mesmas cores e numeração das pranchas.</p>" +
        '<table><tr><th>Cor</th><th>Tipo de peça</th><th class="n">Quantidade</th></tr>' + leg + "</table>" +
        "<p>Volume de EPS que sai de fábrica: <b>" + N(rs.volumeEpsM3 * 1000, 0, "L") + "</b> (" + N(rs.volumeEpsM3, 2, "m³") + "); superfície de fôrma: <b>" + N(rs.areaFormaM2, 2, "m²") + "</b>.</p>";
    }
    s4 += "<h2>Itens de referência de fabricação (preço editável)</h2>" + tab([{ h: "Item", k: "id" }, { h: "Descrição", k: "d" }, { h: "Un.", k: "un" }, { h: "Quant.", k: "q", n: 1 }, { h: "Preço unit.", k: "p", n: 1 }, { h: "Valor", k: "v", n: 1 }, { h: "Fonte do preço", k: "o" }],
      a.fabrica.itens.map(function (i) { return { id: i.id, d: esc(i.descricao), un: i.unidade, q: N(i.quantidade, 2), p: i.preco == null ? INF : RP(i.preco), v: i.valor == null ? INF : R(i.valor), o: esc(i.fonte) + (i.ref ? '<br><span class="est">' + esc(i.ref.descricao) + "</span>" : "") }; })) +
      '<div class="aten">Preços de <b>referência</b> da ' + (a.fabrica.base ? esc(a.fabrica.base.rotulo) : "SINAPI (base da UF não carregada)") + ' (código, UF, competência e regime na coluna da fonte). Fôrma = chapa × perda ÷ ' + REUTILIZACOES_FORMA + ' reutilizações e desmoldante = consumo SINAPI × preço: contas de referência da RA, <b>editáveis</b> (informe em <i>precosFabrica</i>: forma, desmoldante, eletroduto, caixa4x2, caixa4x4). Item apagado ou sem insumo na UF fica sem preço, não soma e deixa o orçamento parcial; confira com o seu fornecedor.' +
      (a.fabrica.avisos.length ? "<br><b>Atenção:</b> " + a.fabrica.avisos.map(esc).join(" · ") : "") +
      (fab && fab.eletrica && fab.eletrica.estado === "aguardando" ? " <b>Aguardando projeto elétrico</b>: as peças E serão geradas automaticamente quando o projeto elétrico for feito no sistema." : "") + "</div></section>";

    /* 5. curva ABC */
    function linhasAbc(l, ins) { return l.map(function (i) { return { o: i.ordem, c: ins ? esc(i.chave) : esc(i.codigo), d: esc(i.descricao), v: R(i.custo), p: pct(i.pct, 2), ac: pct(i.pctAcum, 2), cl: "<b>" + i.classe + "</b>", b: '<span class="barra ' + (i.classe === "A" ? "" : i.classe === "B" ? "b" : "c") + '" style="width:' + Math.max(0.5, i.pct * 0.6) + 'mm"></span>' }; }); }
    var colsAbc = function (ins) { return [{ h: "#", k: "o", n: 1 }, { h: ins ? "Insumo (chave)" : "Código", k: "c" }, { h: "Descrição", k: "d" }, { h: "Valor", k: "v", n: 1 }, { h: "%", k: "p", n: 1 }, { h: "% acum.", k: "ac", n: 1 }, { h: "Classe", k: "cl" }, { h: "", k: "b", w: "34mm" }]; };
    var s5 = "<section><h1><small>5</small>Curva ABC</h1><h2>Serviços</h2>" + tab(colsAbc(false), linhasAbc(a.abcServicos, false)) +
      "<h2>Insumos (somados em todas as composições)</h2>" + tab(colsAbc(true), linhasAbc(a.abcInsumos, true)) +
      '<div class="box">Classe A: até 80 % do custo acumulado; B: até 95 %; C: o restante. Onde cortar custo primeiro: itens A.</div></section>';

    /* 6. cronograma */
    var at = a.prazo.atividades, dTot = Math.max(1, num(a.prazo.dias));
    var linhasC = at.map(function (x) {
      var dur = x.duracaoCalc != null ? x.duracaoCalc : x.duracao;
      return { n: esc(x.nome) + (x.foraEscopo ? ' <span class="est">(fora do escopo Blocok)</span>' : ""), d: x.duracao == null && x.aDefinir ? PH : N(dur, 0), i: N(x.inicio, 0), f: N(x.fim, 0),
        g: '<div class="gantt"><i class="' + (x.critica ? "crit" : "") + '" style="left:' + (num(x.inicio) / dTot * 100) + "%;width:" + Math.max(1, (num(x.fim) - num(x.inicio)) / dTot * 100) + '%"></i></div>' };
    });
    var s6 = "<section><h1><small>6</small>Prazo de execução</h1><p>Duração do escopo Blocok: <b>" + (a.prazo.dias == null ? PH : N(a.prazo.dias, 0, "dias úteis")) + "</b> (dia 0 = início da obra; produtividade do fabricante e equipe de referência da RA). Em laranja, o caminho crítico.</p>" +
      tab([{ h: "Atividade", k: "n" }, { h: "Dias", k: "d", n: 1 }, { h: "Início", k: "i", n: 1 }, { h: "Fim", k: "f", n: 1 }, { h: "Gantt", k: "g", w: "70mm" }], linhasC) +
      (a.prazo.avisos.length ? '<div class="aten"><b>A definir:</b><ul style="margin:1mm 0 0 4mm;padding:0">' + a.prazo.avisos.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" : "") + "</section>";

    /* 7. condições comerciais */
    var s7 = "<section><h1><small>7</small>Condições comerciais</h1>" + tab([{ h: "Condição", k: "c", w: "58mm" }, { h: "Definição", k: "v" }], a.condicoes.map(function (c) { return { c: c[0], v: c[1] == null ? PH : esc(c[1]) }; })) +
      '<div class="box"><b>Incluído:</b> fornecimento dos painéis Blocok (placa 90 × 90 cm), assentamento, escoramento das vergas, concreto e aço dos pilaretes, vergas e cintas, ligações, encunhamento e tratamento de juntas, conforme as composições. <b>Excluído:</b> fundação, laje e cobertura, esquadrias, instalações (fora as peças E já embutidas), massa corrida e pintura finais, frete (salvo indicação acima), BDI e impostos (salvo indicação acima).</div>' +
      "<h2>Responsáveis</h2><table><tr><td style=\"height:16mm;width:50%\"><br><br>" + (rt ? esc(rt) : '<span class="ph">[RESPONSÁVEL TÉCNICO — CREA]</span>') + "<br><small>Responsável técnico</small></td><td><br><br>" + (obraO.cliente ? esc(obraO.cliente) : PH) + "<br><small>Contratante</small></td></tr></table></section>";

    /* 8. premissas e pendências */
    var pend = [];
    arr(orc.pendencias).forEach(function (p) { pend.push(p.texto); });
    arr(orc.notas).forEach(function (p) { pend.push(p.texto); });
    arr(res.pendencias).forEach(function (p) { pend.push(p.texto || String(p)); });
    var s8 = "<section class=\"sem\"><h1><small>8</small>Premissas, notas e pendências</h1><ul>" + pend.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";

    var html = "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><meta name='generator' content='OrçaPRO — BlocokOrcDoc'><title>" + esc(tituloDoc) + "</title><style>" + CSS + "</style></head><body>" +
      (logoK ? '<div class="wmk" data-marca="blocok" style="background-image:url(' + logoK + ')"></div>' : "") + capa + s1 + s2 + s3 + s4 + s5 + s6 + s7 + s8 + "</body></html>";

    /* varredura: valor indefinido não pode ir para o papel */
    var txt = html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
    var ach = txt.match(/\b(undefined|NaN|null|Infinity)\b/g);
    if (ach) {
      avisos.push("O orçamento continha " + ach.length + " valor(es) indefinido(s), trocado(s) por \"[valor indefinido]\".");
      html = html.replace(/(>[^<]*?)\b(undefined|NaN|null|Infinity)\b/g, function (m0, x) { return x + '<span class="ph">[valor indefinido]</span>'; });
    }
    if (T.parcial) avisos.push("Total parcial: há item de referência sem preço (fabricação F/E) ou linha sem preço no orçamento.");
    return { ok: true, html: html, analise: a, avisos: avisos };
  }

  return { analisar: analisar, gerar: gerar, ETAPAS: ETAPAS, _abc: abc, _itensFabrica: itensFabrica, PRECOS_FABRICA_REF: PRECOS_FABRICA_REF, REUTILIZACOES_FORMA: REUTILIZACOES_FORMA, CONSUMO_DESMOLDANTE_PADRAO_RA: CONSUMO_DESMOLDANTE_PADRAO_RA, UFS: UFS,
    referencia: referencia, criarBase: criarBase, baseDeArquivo: baseDeArquivo, ufDoLocal: ufDoLocal };
});
