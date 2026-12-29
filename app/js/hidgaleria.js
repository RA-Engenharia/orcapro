/* =====================================================================
 * hidgaleria.js (HidGaleria) — a GALERIA DE ESCOLHA das peças do hidrossanitário (motor PURO, ES5). 23/12/2026.
 *
 * Pedido do RT da RA: "quando a gente for selecionar as conexões, os tubos e etc., deve mostrar essas imagens [as fotos do catálogo] para a
 * pessoa escolher para modelar. Não a nossa modelagem… num lugar bem mais organizadinho para a gente ver todas elas… fácil de encontrar".
 * Antes era uma lista de 100 linhas em ordem alfabética, com a figura do modelo em 26 px e o material repetido no nome.
 *
 *   foto(q)            q = { cat|grupo, material, tipo, variante, famId, fabricante } → { src, figura, foto, desenho, codigo, origem, titulo } ou null
 *   secao(q)           → { id, nome }: a prateleira da peça (material nas conexões, sistema nos tubos, aparelho nas louças…)
 *   familiaTipo(q)     → { id, nome }: Joelhos, Curvas, Tês… (o 2º filtro)
 *   nomeCurto(q)       o nome sem o material (que já está no título da prateleira)
 *   bitolas(dns)       "20 a 110 mm" | "20 × 1/2 a 60 × 2"
 *   montar(itens, { cat, secao, tipo, ordemDaBusca })  → { chips:[{id,nome,n}], tipos:[{id,nome,n}], secoes:[{id,nome,itens}] , total }
 *
 * ⚠ A FOTO É DO PRODUTO DO CATÁLOGO: a família de outro fabricante NUNCA recebe a foto alheia (a caixa sifonada Tigre não mostra a da Amanco):
 *   sem foto do próprio fabricante, fica a figura do modelo. Trocar a foto pela "parecida" faria a pessoa comprar a peça errada.
 * Teste: node tools/test-hid-galeria.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function norm(s) { s = txt(s); return (s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s).toLowerCase(); }
  var PASTA = "img/hid-pecas/", LADO = 256;   // hid:ok tamanho do arquivo da figura (px)

  /* ------------------------------------------------------------- a foto */
  /* peça do traçado → o que o catálogo tem dela */
  var PECA = { caixa_sifonada: { tipo: "caixa_sifonada" }, terminal_ventilacao: { material: "pvc_esgoto", tipo: "terminal_ventilacao" }, espera_maquina: { material: "pvc_esgoto", tipo: "joelho90" } };
  function mesmaMarca(a, b) { a = norm(a); b = norm(b); return !a || !b || /^\(/.test(a) || a.indexOf(b) >= 0 || b.indexOf(a) >= 0; }
  /* mesmo fabricante, OUTRO produto (registro Docol "Acionamento Restrito" × o de acabamento): com o código do tipo em mãos e a tabela da ficha, só vale se o código for dela */
  function mesmoCodigo(cod, tab) {
    var c = txt(cod).replace(/\D/g, "").replace(/^0+/, ""), ks = Object.keys(tab || {}); if (!c || !ks.length) return true;
    return ks.some(function (k) { return txt(tab[k]).split("/").some(function (x) { return x.replace(/\D/g, "").replace(/^0+/, "") === c; }); });
  }
  /* FOTO DE CATÁLOGO DAS FAMÍLIAS (27/12/2026, js/famfotos.js): só onde o catálogo do hidro não tem foto própria */
  function daFamilia(q) {
    var F = dep("FamFotos", "./famfotos.js"); if (!F) return null;
    var r = q.famId ? F.de(q.famId, { nome: q.tipoNome, valores: { Fabricante: q.fabricante, Codigo: q.codigo } }) : F.daPeca({ tipo: q.tipo, material: q.material, variante: q.variante });
    if (!r) return null;
    return { src: r.foto, figura: null, foto: r.foto, desenho: null, codigos: null, titulo: r.produto, fabricante: r.fabricante, origem: F.origem(r), famFoto: r };
  }
  function foto(q) {
    var F = dep("HidFotos", "./hidfotos.js"); if (!F || !q) return null;
    var p = null;
    if (q.peca) { var pc = PECA[q.peca]; p = pc ? F.daPeca(pc) : null; }
    else if (q.variante) p = F.daPeca({ tipo: txt(q.tipo), variante: q.variante });
    else if (q.famId) { p = F.daPeca({ familia: q.famId, codigo: q.codigo }); if (p && !p.exato && (!mesmaMarca(q.fabricante, p.fabricante) || !mesmoCodigo(q.codigo, p.codigos))) p = null; }
    else if (q.tipo && q.material) p = F.daPeca({ material: q.material, tipo: q.tipo });
    if (!p || !p.figura) return q.peca ? null : daFamilia(q);
    return { src: PASTA + p.figura + "-" + LADO + ".webp", figura: p.figura, foto: p.foto, desenho: p.desenho, codigos: p.codigos, titulo: p.titulo, fabricante: p.fabricante, origem: F.origem(p) };
  }

  /* ------------------------------------------------------------- as prateleiras */
  /* id, nome na tela; a ORDEM desta lista é a da tela */
  var MATERIAIS = [["pvc_soldavel", "Água fria, PVC soldável marrom"], ["pvc_descarga", "Descarga, PVC branco"], ["pvc_roscavel", "Água fria, PVC roscável"], ["cpvc", "Água quente, CPVC"], ["ppr", "Água quente, PPR"], ["cobre", "Água quente, cobre"],
    ["pvc_esgoto", "Esgoto, PVC série normal"], ["pvc_serie_r", "Esgoto e pluvial, PVC série reforçada"], ["pvc_esgoto_enterrado", "Esgoto enterrado, PVC ocre"], ["soltas", "Peças avulsas de esgoto"], ["semcatalogo", "Sem peça no catálogo"]];
  var SISTEMAS = [["agua_fria", "Água fria"], ["agua_quente", "Água quente"], ["esgoto", "Esgoto"], ["ventilacao", "Ventilação"], ["pluvial", "Águas pluviais"], ["dreno", "Dreno de ar-condicionado"], ["frigorigeno", "Linha frigorígena"], ["incendio", "Incêndio"], ["industrial", "Industrial"]];
  var APARELHOS = [["bacias", "Bacias sanitárias", /bacia|vaso sanit/], ["descarga", "Válvulas e caixas de descarga", /descarga/], ["mictorios", "Mictórios", /mictor/], ["lavatorios", "Lavatórios e cubas", /lavatorio|\bcuba/],
    ["pias", "Pias e tanques de lavar", /\bpia\b|tanque de lavar/], ["chuveiros", "Chuveiros e duchas", /chuveiro|ducha/], ["torneiras", "Torneiras e misturadores", /torneira|misturador/],
    ["sifonadas", "Caixas sifonadas", /caixa sifonada/], ["ralos", "Ralos", /\bralo/], ["gordura", "Caixas de gordura", /gordura 100|^caixa de gordura/], ["inspecao", "Caixas de inspeção e de areia", /caixa de inspecao|caixa de areia/],
    ["reservatorios", "Caixas d'água e reservatórios", /caixa d.agua|cisterna|reservatorio|tanque (cil|ret)/], ["infiltracao", "Sumidouros e valas", /sumidouro|vala/],
    ["pressurizadores", "Pressurizadores", /pressurizador/], ["bombas", "Bombas", /bomba/], ["aquecedores", "Aquecedores e boilers", /aquecedor|boiler/], ["hidrometro", "Hidrômetro", /hidrometro/], ["outros", "Outros", null]];
  var ACESSORIOS = [["esfera", "Registros de esfera", /registro de esfera/], ["gaveta", "Registros de gaveta", /registro de gaveta/], ["pressao", "Registros de pressão", /registro de pressao/], ["retencao", "Válvulas de retenção", /retencao/],
    ["boia", "Torneiras de boia", /boia/], ["unioes", "Uniões", /uniao/], ["adaptadores", "Adaptadores", /adaptador/], ["outros", "Outros", null]];
  var TIPOS = [["joelhos", "Joelhos", /^joelho/], ["curvas", "Curvas", /^curva/], ["tes", "Tês", /^te(_|$)/], ["juncoes", "Junções", /^(juncao|cruzeta)/], ["luvas", "Luvas", /^luva(?!_reducao)/], ["reducoes", "Reduções e buchas", /^(reducao|bucha|luva_reducao)/],
    ["adaptadores", "Adaptadores", /^(adaptador|transicao)/], ["unioes", "Uniões", /^uniao/], ["tampoes", "Caps e plugs", /^(cap|plug)/], ["terminais", "Terminais", /^terminal/], ["outras", "Outras", null]];
  /* dentro do tipo, a peça simples primeiro (a mais usada); a lista alfabética punha o joelho 45° e o com bucha antes do 90° */
  var ORDEM = ["joelho90", "joelho45", "joelho90_reducao", "joelho_bucha", "joelho_rosca", "curva90", "curva90_curta", "curva45", "curva45_curta", "te", "te_reducao", "te_bucha", "te_rosca", "te_transicao", "te_inspecao",
    "juncao", "juncao_reducao", "juncao_dupla", "juncao_invertida", "luva", "luva_correr", "luva_bucha", "luva_rosca", "bucha", "bucha_longa", "luva_reducao", "reducao", "adaptador", "adaptador_caixa", "transicao", "uniao", "uniao_mista", "uniao_flangeada", "cap", "plug"];
  function ordemPeca(t) { var i = ORDEM.indexOf(txt(t)); return i < 0 ? ORDEM.length : i; }
  function achar(lista, s) { for (var i = 0; i < lista.length; i++) if (!lista[i][2] || lista[i][2].test(s)) return lista[i]; return lista[lista.length - 1]; }
  /* o nome no FILTRO é curto (cabe numa fileira); o título da prateleira traz o nome inteiro */
  var CURTO = { pvc_soldavel: "Água fria", pvc_descarga: "Descarga", pvc_roscavel: "Roscável", cpvc: "CPVC", ppr: "PPR", cobre: "Cobre", pvc_esgoto: "Esgoto", pvc_serie_r: "Esgoto série R", pvc_esgoto_enterrado: "Ocre", soltas: "Avulsas", semcatalogo: "Sem catálogo",
    pluvial: "Pluvial", dreno: "Dreno", frigorigeno: "Frigorígena", bacias: "Bacias", descarga: "Descarga", lavatorios: "Lavatórios", pias: "Pias e tanques", chuveiros: "Chuveiros", torneiras: "Torneiras", sifonadas: "Sifonadas", gordura: "Gordura", inspecao: "Inspeção e areia",
    reservatorios: "Caixas d'água", infiltracao: "Sumidouros", aquecedores: "Aquecedores", esfera: "Esfera", gaveta: "Gaveta", pressao: "Pressão", retencao: "Retenção", boia: "Boia",
    reducoes: "Reduções", tampoes: "Caps e plugs" };
  function daLista(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i][0] === id) return lista[i]; return null; }
  /* a cor do sistema (a mesma dos tubos no desenho) ajuda a achar a prateleira */
  var COR_MAT = { pvc_soldavel: "agua_fria", pvc_descarga: "agua_fria", pvc_roscavel: "agua_fria", cpvc: "agua_quente", ppr: "agua_quente", cobre: "agua_quente", pvc_esgoto: "esgoto", pvc_esgoto_enterrado: "esgoto", soltas: "esgoto", pvc_serie_r: "pluvial" };
  function corDo(sis) { var B = dep("BimInst", "./biminst.js"), S = B && B.SISTEMAS ? B.SISTEMAS[sis] : null; return S && S.cor ? S.cor : ""; }
  function par(l) { return { id: l[0], nome: l[1], curto: CURTO[l[0]] || l[1], cor: corDo(COR_MAT[l[0]] || l[0]) }; }

  /* o texto por onde a peça se classifica: o começo do nome (a marca e a descrição longa entre parênteses não mudam a prateleira) */
  function chaveNome(q) { return norm(q.nome).replace(/^(lou|esg|af|aq|eq|inc|clim)_/, "").replace(/\(.*$/, ""); }
  /* cat = o menu aberto: no de Acessório a união e o adaptador vão para a prateleira deles, não para a do material */
  function secao(q, cat) {
    var g = cat === "acessorio" && q.cat ? cat : q.cat || "", l;
    if (g === "tubo") { l = daLista(SISTEMAS, q.sistema); return l ? par(l) : { id: q.sistema || "outros", nome: q.sistemaNome || "Outros" }; }
    if (g === "conexao") {
      if (q.famId) return par(daLista(MATERIAIS, "soltas"));
      if (!q.material) return par(daLista(MATERIAIS, "semcatalogo"));
      l = daLista(MATERIAIS, q.material); return l ? par(l) : { id: q.material, nome: q.materialNome || q.material };
    }
    if (g === "acessorio") return par(achar(ACESSORIOS, chaveNome(q)));
    if (g === "aparelho") return par(achar(APARELHOS, chaveNome(q)));
    return { id: norm(q.grupo) || "outros", nome: q.grupo || "Outros" };
  }
  /* o que vai escrito no cartão: o nome curto e a linha de baixo (bitolas; na prateleira que mistura materiais, o material também) */
  function rotulo(it, cat) {
    var q = it.galeria || {}, mistura = q.cat === "conexao" && cat === "acessorio", b = it.bitolas || "";
    return { nome: it.curto || txt(it.nome), sub: mistura ? [it.materialNome, b].filter(Boolean).join(", ") : b };
  }
  function ordemSecao(cat, id) {
    var L = cat === "tubo" ? SISTEMAS : cat === "conexao" ? MATERIAIS : cat === "acessorio" ? ACESSORIOS : cat === "aparelho" ? APARELHOS : [], i;
    for (i = 0; i < L.length; i++) if (L[i][0] === id) return i;
    return L.length;
  }
  function familiaTipo(q) { return q.cat === "conexao" && q.tipo ? par(achar(TIPOS, txt(q.tipo))) : null; }
  function ordemTipo(id) { for (var i = 0; i < TIPOS.length; i++) if (TIPOS[i][0] === id) return i; return TIPOS.length; }

  function maiuscula(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function nomeCurto(q) {
    var n = txt(q.nome).replace(/^[A-ZÇ]+_/, ""), p = n.split(" — ");
    if (q.cat === "conexao" && p.length > 1) n = p[0];
    else if (q.cat === "acessorio" && q.variante && p.length > 1) n = maiuscula(p.slice(1).join(" — "));
    else if (q.cat === "tubo") n = n.replace(/^Tubo (de )?/, "Tubo $1");
    return n;
  }
  function bitola(s) { return txt(s).replace(/\s*[xX×]\s*/g, " × ").replace(/ ?¼/g, " 1/4").replace(/ ?½/g, " 1/2").replace(/ ?¾/g, " 3/4"); }
  function bitolas(dns) {
    var l = arr(dns).map(txt).filter(function (s) { return s && /\d/.test(s); }); if (!l.length) return "";
    var so = l.every(function (s) { return /^\d+([.,]\d+)?$/.test(s); }), a = bitola(l[0]), b = bitola(l[l.length - 1]);
    if (so && l.length > 1) { var o = l.map(function (s) { return Number(s.replace(",", ".")); }).sort(function (x, y) { return x - y; }); a = txt(o[0]).replace(".", ","); b = txt(o[o.length - 1]).replace(".", ","); }
    return (a === b ? a : a + " a " + b) + (so ? " mm" : "");
  }

  /* itens: cada um com .galeria = { cat, material, tipo, … } (ver HidComponentes); devolve as prateleiras já filtradas e os dois filtros com a contagem */
  function montar(itens, op) {
    var o = op || {}, cat = o.cat, chips = {}, ordC = [], tipos = {}, secs = {}, ordS = [], total = 0;
    arr(itens).forEach(function (it, i) {
      var q = it.galeria || { grupo: it.grupo }, s = secao(q, cat), qc = cat === "acessorio" && q.cat ? cat : q.cat, t = cat === "acessorio" ? null : familiaTipo(q);
      var ord = (o.grupos ? o.grupos.indexOf(it.grupo) * 100 : 0) + ordemSecao(qc, s.id);   // hid:ok grupo primeiro, prateleira depois
      s.id = (qc || "grupo") + ":" + s.id;   /* "outros" existe em mais de uma categoria */
      var passaS = !o.secao || o.secao === s.id, passaT = !o.tipo || (t && t.id === o.tipo);
      /* cada filtro conta com o OUTRO aplicado: o número do chip é o que aparece ao clicar nele */
      if (!chips[s.id]) { chips[s.id] = { id: s.id, nome: s.nome, curto: s.curto || s.nome, n: 0, ord: ord, cor: s.cor || "" }; ordC.push(s.id); }
      if (passaT) chips[s.id].n++;
      if (t) { if (!tipos[t.id]) tipos[t.id] = { id: t.id, nome: t.nome, curto: t.curto, n: 0, ord: ordemTipo(t.id) }; if (passaS) tipos[t.id].n++; }
      if (!passaS || !passaT) return;
      total++;
      if (!secs[s.id]) { secs[s.id] = { id: s.id, nome: s.nome, ord: ord, cor: s.cor || "", grupo: it.grupo, itens: [] }; ordS.push(s.id); }
      secs[s.id].itens.push({ it: it, i: i, t: t ? ordemTipo(t.id) : 0, p: ordemPeca(q.tipo) });
    });
    function porOrdem(a, b) { return a.ord - b.ord; }
    var S = ordS.map(function (id) { return secs[id]; }); if (!o.ordemDaBusca) S.sort(porOrdem);
    S.forEach(function (s) {
      /* na prateleira: joelhos, curvas, tês… e, dentro do tipo, a ordem da lista; quem busca por texto vê na ordem da busca */
      if (!o.ordemDaBusca) s.itens.sort(function (a, b) { return a.t - b.t || a.p - b.p || a.i - b.i; });
      s.itens = s.itens.map(function (x) { return x.it; });
    });
    return { chips: ordC.map(function (id) { return chips[id]; }).sort(porOrdem), tipos: Object.keys(tipos).map(function (id) { return tipos[id]; }).sort(porOrdem), secoes: S, total: total };
  }

  var API = { foto: foto, secao: secao, familiaTipo: familiaTipo, nomeCurto: nomeCurto, rotulo: rotulo, bitolas: bitolas, montar: montar, ordemSecao: ordemSecao, PASTA: PASTA };
  global.HidGaleria = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
