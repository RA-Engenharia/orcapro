/* =====================================================================
 * elefamilias.js — FAMÍLIAS ELÉTRICAS v2 com as cotas do catálogo real (lote L2a, 06/11/2026)
 *
 * Pedido do Rogério (06/11/2026): "versão atualizada da elétrica, igual ao hidrossanitário" — caixas 4×2, 4×4 e octogonal (PVC amarela e
 * metálica), tampas, placas, disjuntor, DR, DPS e o quadro montado com os dispositivos do projeto, TUDO igual ao produto de loja.
 *
 * COMO FUNCIONA. São famílias do js/familia.js com `geometria: "mob"` (o mesmo caminho do js/familiasluz.js): os parâmetros, os tipos
 * e o quantitativo são os de qualquer família (Propriedades, tipo, instância); a malha sai dos geradores de js/elefamiliasgeo.js, e as
 * famílias entram na biblioteca por FamiliasRA.registrar (via FamiliasMob.registrar). NÃO substitui nada: `ra-tomada`, `ra-interruptor`,
 * `ra-quadro-distribuicao` ficam como estão (projeto gravado abre igual). Os ids novos: ele-caixa-4x2, ele-caixa-4x4, ele-caixa-octogonal,
 * ele-placa-4x2, ele-placa-4x4, ele-tampa-octogonal, ele-disjuntor, ele-dr, ele-dps, ele-barramento-pente, ele-trilho-din,
 * ele-barramento-neutro, ele-barramento-terra, ele-quadro.
 *
 * DE ONDE VÊM OS NÚMEROS: SÓ do js/elecatalogodados.js (EleCatalogoDados — gerado de dados-fonte/eletrica/catalogo/*.json). Cada tipo
 * guarda `Item_catalogo` (o id do item), `Fonte` (documento e página) e `Nivel_fonte` (a pior fonte entre as cotas que ele usa); o
 * que é interpretação ou valor usual está dito na descrição do parâmetro. tools/test-ele-familias-v2.js confere que cada cota de cada
 * tipo é a do catálogo (com controle negativo).
 *
 * O QUADRO MONTADO PELO PROJETO: EleFamilias.montarQuadro(projeto) lê o Projeto_eletrico gravado pelo js/elecircuitos.js e devolve os
 * itens na ordem da fileira (geral → DPS → DR → disjuntores do DR → circuitos sem DR → reserva com tampa cega). A família ele-quadro
 * desenha esses itens. A troca do lançamento (ra-quadro-distribuicao → ele-quadro no elecircuitos) FICA PARA O L6 — os testes do
 * elecircuitos fixam o id antigo —, mas o ele-quadro já lê os MESMOS parâmetros (Material_quadro, Instalacao, Disjuntores, Corrente,
 * Projeto_eletrico) e tem mep.peca "quadro": o orçamento e o eletroduto no quadro funcionam sem mudar nada.
 *
 * SINAPI: EleFamilias.sinapi(famId, valores) casa a peça com os códigos que JÁ existem (BimInstSinapi, EleTabelas.SINAPI) e devolve
 * { status: "ok" | "provisorio" | "pendente", codigo, … }. Sem código na base → pendente, nunca o parecido.
 * ES5, IIFE, sem DOM.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require("./" + arq); } catch (e) { return null; } }
    return null;
  }
  var FM = dep("FamiliasMob", "familiasmob.js");
  var G = dep("EleFamiliasGeo", "elefamiliasgeo.js");
  var Cat = dep("EleCatalogoDados", "elecatalogodados.js");
  function num(v, d) { var n = typeof v === "number" ? v : parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }

  /* ------------------------------------------------ O CATÁLOGO (nunca zero em silêncio: cota que falta = erro na carga) */
  function item(id) { var x = Cat && Cat.item(id); if (!x) throw new Error("catálogo elétrico (L1) sem o item \"" + id + "\""); return x; }
  function cotaMM(id, nome) { var x = Cat && Cat.cota(id, nome); if (!x) throw new Error("catálogo elétrico (L1): o item \"" + id + "\" não tem a cota \"" + nome + "\""); return x.valor; }
  function cotaM(id, nome) { return cotaMM(id, nome) / 1000; }
  function cotaOr(id, nome, padraoMM) { var x = Cat && Cat.cota(id, nome); return (x ? x.valor : padraoMM) / 1000; }
  var ORDEM_NIVEL = { "primaria-lida": 0, "secundaria-lida": 1, "decisao-RA": 2, "sem-fonte-conferir": 3 };
  /* o pior nível entre as cotas do item que a família USA (as dadas em `nomes`; sem `nomes`, todas) */
  function nivelDe(ids, nomes) {
    var pior = "primaria-lida", lista = [], det = [];
    arr(ids).forEach(function (id) {
      var it = item(id);
      Object.keys(it.cotas).forEach(function (k) {
        if (nomes && nomes.indexOf(k) < 0) return;
        var n = Cat.cota(id, k).nivel;
        if ((ORDEM_NIVEL[n] || 0) > (ORDEM_NIVEL[pior] || 0)) pior = n;
        if (n !== "primaria-lida") det.push(k + ": " + n);
      });
      lista.push(it.fonte.nivel);
    });
    return { nivel: pior, detalhe: det };
  }
  function fonteDe(ids) {
    return arr(ids).map(function (id) { var it = item(id); return it.fonte.doc + (it.fonte.pagina ? " p." + it.fonte.pagina : "") + " [" + it.fonte.nivel + "]"; }).join(" | ");
  }

  /* ------------------------------------------------ PARÂMETROS */
  var P = FM.P, T = FM.T;
  function Pf(nome, tipoDado, valor, grupo, descricao, escopo) { return P(nome, tipoDado, valor, grupo, descricao, escopo); }
  function paramFonte() {
    return [
      Pf("Item_catalogo", "texto", "", "Fonte", "Id do item no catálogo elétrico da RA (dados-fonte/eletrica/catalogo), de onde saem as cotas do tipo"),
      Pf("Fonte", "texto", "", "Fonte", "Documento e página do fabricante (nível entre colchetes: primaria-lida, secundaria-lida, sem-fonte-conferir)"),
      Pf("Nivel_fonte", "texto", "", "Fonte", "A pior fonte entre as cotas usadas: primaria-lida · secundaria-lida · sem-fonte-conferir (valor usual, NÃO usar em projeto assinado)"),
      Pf("Cotas_a_conferir", "texto", "", "Fonte", "As cotas do tipo que NÃO são de ficha primária (nome: nível); vazio = todas primárias")
    ];
  }
  /* valores de fonte de um tipo */
  function vFonte(ids, nomes) {
    var n = nivelDe(ids, nomes);
    return { Item_catalogo: arr(ids)[0], Fonte: fonteDe(ids), Nivel_fonte: n.nivel, Cotas_a_conferir: n.detalhe.join("; ") };
  }
  function tipo(id, nome, valores, ids) {
    var t = T(id, nome, valores, fonteDe(ids));
    return t;
  }
  var LISTA_ID = [];
  var MODEL = " (modelagem RA — a ficha não publica)";

  /* o conector elétrico: sistema "eletrica", DN do eletroduto e a direção em que o tubo chega */
  function con(id, nome, x, y, z, dir, op) {
    var o = { id: id, nome: nome, sistema: "eletrica", dn: "Entrada_DN", x: x, y: y, z: z, papel: "entrada", dir: dir, origemPos: "catalogo" };
    if (op) o.opcional = true;
    return o;
  }
  function def(o) {
    var fam = FM.def({ id: o.id, nome: o.nome, categoria: o.categoria || "dispositivo_eletrico", descricao: o.descricao, semOrigem: true, parametros: o.parametros, tipos: o.tipos, gerar: o.gerar, quantDesc: o.nome });
    fam.descricao = o.descricao;
    fam.disciplina = "eletrica";
    if (o.mep) fam.mep = { peca: o.mep };
    if (o.conectores) fam.conectores = o.conectores;
    fam.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: o.nome };
    fam.catalogo = { ids: o.ids || [] };
    LISTA_ID.push(o.id);
    return fam;
  }
  function sim(v, nome) { return v[nome] === true; }

  /* =====================================================================
   * 1. CAIXAS DE EMBUTIR (4×2, 4×4) — PVC amarela (Tigre) e metálica estampada
   * ===================================================================== */
  var NOM = 4 * 25.4;   /* 101,6 mm: o lado nominal de 4 polegadas */
  /* PROPRIEDADES DAS CAIXAS (28/12/2026): só o que está escrito na ficha lida. Peso 0 e texto vazio = a ficha não traz (a soma de peso acusa a falta, nunca estima). A chapa de aço não tem ficha */
  var FT_AM = "Ficha técnica Tigreflex da Tigre, julho de 2025", NBR_CX = "ABNT NBR 15465 e NBR 5410", PVC_AM_TX = "PVC antichama, amarelo";
  var PROP_CX = {
    cx_4x2_pvc: { corpo: PVC_AM_TX, norma: NBR_CX, ip: "IP40", cod: "33043538", ent: "Laterais: 3/4, 1/2 e 3/4; em cima e embaixo: 1/2 e 3/4; fundo: 3/4, 1 e 3/4 (desenho da p. 3; a figura da p. 2 traz duas de 1 ou 3/4)", fonte: FT_AM + ", p. 1 a 3" },
    cx_4x4_pvc: { corpo: PVC_AM_TX, norma: NBR_CX, ip: "IP40", cod: "33043619", ent: "Cada lateral: 3/4, 1/2 e 3/4; fundo: três de 3/4 e duas de 1", fonte: FT_AM + ", p. 1 a 3" },
    cx_4x4_pvc_wavin: { corpo: "PVC que não propaga chama, preto", norma: "ABNT NBR 15465, NBR 5410 e NBR IEC 60670-1", ip: "", ent: "10 de 20 mm e 6 de 25 mm", temp: "Até 45 °C", peso: 0.069, cod: "11557", fonte: "Ficha técnica Eletroduto Rígido da Amanco Wavin (FTC000021), p. 2 e 13" },
    cx_oct_4x4_fundo_movel: { corpo: PVC_AM_TX, norma: NBR_CX, ip: "IP40", cod: "33043155", ent: "Até 1 polegada", carga: 8, fonte: FT_AM + ", p. 1, 2 e 4" },
    cx_oct_3x3_anel: { corpo: PVC_AM_TX, norma: NBR_CX, ip: "IP40", ent: "Até 1 polegada na linha; 3/4 nas laterais e no fundo (desenho)", fonte: FT_AM + ", p. 1 a 3" }
  };
  function paramsPropCx(teto) {
    var S = " (vazio = a ficha lida não traz)", G2 = "Propriedades", r = [
      Pf("Modelo_cod", "inteiro", 0, "Dimensões", teto ? "Forma da caixa de PVC: 0 = fundo móvel, com o aro e as orelhas de fora; 1 = 3×3 de anel deslizante. A metálica segue o Material_caixa" : "Forma da caixa de PVC: 0 = amarela, com cinta de encaixe; 1 = preta, para eletroduto rígido. A metálica segue o Material_caixa"),
      Pf("Material_corpo", "texto", "", G2, "Material e cor do corpo" + S), Pf("Norma", "texto", "", G2, "Normas citadas na ficha" + S), Pf("Grau_protecao", "texto", "", G2, "Grau de proteção" + S),
      Pf("Entradas", "texto", "", G2, "Entradas de eletroduto que a caixa traz marcadas" + S), Pf("Temperatura", "texto", "", G2, "Temperatura de uso" + S), Pf("Peso_kg", "numero", 0, G2, "Peso da peça (kg); 0 = a ficha lida não traz, e a soma de peso acusa a falta"),
      Pf("Fonte_propriedades", "texto", "", G2, "Documento e página de onde saíram as propriedades"), Pf("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")];
    if (teto) r.splice(6, 0, Pf("Carga_lingueta_kg", "numero", 0, G2, "Carga que a lingueta do fundo segura (kg; 0 = não tem ou a ficha não traz). Não serve para ventilador nem para o que vibra"));
    return r;
  }
  function comProp(base, cat) {
    var q = PROP_CX[cat]; if (!q) return base;
    base.Material_corpo = q.corpo; base.Norma = q.norma; base.Grau_protecao = q.ip; base.Entradas = q.ent; base.Fonte_propriedades = q.fonte;
    if (q.temp) base.Temperatura = q.temp; if (q.peso) base.Peso_kg = q.peso; if (q.cod) base.Codigo_fabricante = q.cod; if (q.carga) base.Carga_lingueta_kg = q.carga; return base;
  }
  /* A MALHA DA CAIXA (js/elefotocaixa.js). ⚠ As medidas entram presas à faixa que a peça aceita: um projeto com a caixa mexida à mão abre com a caixa, não com erro no lugar dela */
  function faixa(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fotoCaixa(c, nome, P, v, metal, yc) {
    var E = dep("EleFoto", "elefoto.js"); if (!E) throw new Error("a malha da peça (js/elefoto.js) não carregou");
    E.naCena(c, nome, P, { y: yc, mat: metal ? G.MAT.GALV : (txt(v.Material) || G.MAT.PVC_AM) });
  }
  function paramsCaixa(extra) {
    return [
      Pf("Material_caixa", "texto", "PVC", "Materiais", "PVC (antichama, amarela) ou Metalica (chapa estampada, galvanizada): muda a aparência e a composição SINAPI"),
      Pf("Material", "material", "pvc amarelo caixa", "Materiais", "Material do corpo (nome do 3D); a metálica usa o aço galvanizado estampado"),
      Pf("Largura", "comprimento", 0.07, "Dimensões", "Largura do corpo — catálogo"),
      Pf("Altura", "comprimento", 0.1085, "Dimensões", "Altura total, com as orelhas — catálogo"),
      Pf("Profundidade", "comprimento", 0.0475, "Dimensões", "Profundidade — catálogo"),
      Pf("Parede", "comprimento", 0.002, "Dimensões", "Espessura da parede (PVC) ou da chapa (metálica) — a ficha da caixa PVC NÃO publica a espessura: valor usual, a conferir"),
      Pf("Dist_furos", "comprimento", 0.0835, "Dimensões", "Distância entre os furos das orelhas (parafusos do suporte), na vertical — catálogo; metálica: usual (83,5), a conferir"),
      Pf("Dist_furos_h", "comprimento", 0, "Dimensões", "Distância horizontal entre os furos (4×4: 45 mm do catálogo); 0 = um furo por orelha"),
      Pf("Orelha_sai", "comprimento", 0, "Dimensões", "Medida antiga (quanto a borda passa das 4″ nominais). A forma da caixa sai hoje da cota total; fica para o projeto salvo abrir igual"),
      Pf("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto que entra (20 = 1/2″, 25 = 3/4″, 32 = 1″): é o tamanho da boca de ligação; as medalhas da caixa são as do catálogo", "instancia"),
      Pf("Altura_montagem", "comprimento", 0.30, "Restrições", "Do piso ao centro da caixa: a SINAPI separa baixa (0,30 m), média (1,30 m) e alta (2,00 m)", "instancia"),
      Pf("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (informativo)", "instancia")
    ].concat(extra || [], paramsPropCx(false), paramFonte());
  }
  function conectoresCaixa() {
    return [con("el", "Eletroduto (fundo)", "0", "Altura_montagem", "-Profundidade", { x: 0, y: 0, z: -1 }),
      con("el_e", "Eletroduto (lateral esquerda)", "-Largura/2", "Altura_montagem", "-Profundidade/2", { x: -1, y: 0, z: 0 }, true),
      con("el_d", "Eletroduto (lateral direita)", "Largura/2", "Altura_montagem", "-Profundidade/2", { x: 1, y: 0, z: 0 }, true)];
  }
  function gerarCaixa() {
    return function (c, v) {
      var metal = /^metal/i.test(txt(v.Material_caixa));
      fotoCaixa(c, "ele_caixa_luz", { mod: metal ? 2 : (Math.round(num(v.Modelo_cod, 0)) === 1 ? 1 : 0), W: faixa(num(v.Largura, 0.07), 0.04, 0.6), H: faixa(num(v.Altura, 0.1085), 0.05, 0.6), D: faixa(num(v.Profundidade, 0.0475), 0.028, 0.3), t: faixa(num(v.Parede, 0.002), 0.0008, 0.006),
        fv: Math.max(0, num(v.Dist_furos, 0.0835)), fh: Math.max(0, num(v.Dist_furos_h, 0)) }, v, metal, num(v.Altura_montagem, 0.3));
    };
  }
  function tipoCaixa(id, nome, cat, extra) {
    var it = item(cat), v = vFonte([cat], null), metal = /metal/.test(cat);
    var base = { Material_caixa: metal ? "Metalica" : "PVC", Material: metal ? G.MAT.GALV : (cat === "cx_4x4_pvc_wavin" ? "pvc preto da caixa" : G.MAT.PVC_AM), Modelo_cod: cat === "cx_4x4_pvc_wavin" ? 1 : 0,
      Largura: cotaM(cat, "largura_mm"), Altura: cotaM(cat, "altura_mm"), Profundidade: cotaM(cat, "profundidade_mm"),
      Parede: metal ? cotaM(cat, "chapa_mm") : cotaOr(cat, "parede_mm", 2), Dist_furos: cotaOr(cat, "dist_furos_orelha_mm", 83.5), Dist_furos_h: cotaOr(cat, "dist_furos_orelha_horizontal_mm", 0) };
    Object.keys(v).forEach(function (k) { base[k] = v[k]; });
    if (!metal && !Cat.cota(cat, "parede_mm")) base.Cotas_a_conferir = (base.Cotas_a_conferir ? base.Cotas_a_conferir + "; " : "") + "parede_mm: sem-fonte-conferir (a ficha não publica; usual 2 mm)";
    Object.keys(extra || {}).forEach(function (k) { base[k] = extra[k]; });
    void it;
    return tipo(id, nome, comProp(base, cat), [cat]);
  }
  var famCx42 = def({
    id: "ele-caixa-4x2", nome: "Caixa de luz 4×2 (embutir)", mep: "caixa_4x2", ids: ["cx_4x2_pvc", "cx_4x2_metal"], conectores: conectoresCaixa(),
    descricao: "Caixa de luz 4×2 de embutir (tomada, interruptor, ponto). A forma da peça do catálogo: a medalha de cada entrada cortada na parede com as duas pontes, a cinta da boca onde outra caixa se encaixa, as orelhas do parafuso a 83,5 mm e as fendas de recorte. PVC amarela (Tigre Tigreflex) ou metálica estampada, com a medalha dupla de 1 1/8″ e 7/8″. Origem: na face da parede, no centro da caixa; o corpo fica atrás e a boca abre para +Z. A SINAPI orça pelo material e pela altura (baixa, média, alta).",
    parametros: paramsCaixa(),
    tipos: [tipoCaixa("pvc", "PVC amarela 4×2 (Tigre)", "cx_4x2_pvc", { Orelha_sai: (cotaMM("cx_4x2_pvc", "altura_mm") - NOM) / 2 / 1000 }),
            tipoCaixa("metal", "Metálica estampada 4×2 (galvanizada)", "cx_4x2_metal")],
    gerar: gerarCaixa()
  });
  var famCx44 = def({
    id: "ele-caixa-4x4", nome: "Caixa de luz 4×4 (embutir)", mep: "caixa_4x4", ids: ["cx_4x4_pvc", "cx_4x4_pvc_wavin", "cx_4x4_metal"], conectores: conectoresCaixa(),
    descricao: "Caixa de luz 4×4 de embutir (dois a seis módulos na placa 4×4). A forma da peça do catálogo: quatro orelhas de parafuso (83,5 mm na vertical e 45 mm na horizontal), as medalhas cortadas na parede e no fundo e a borda reforçada. PVC amarela (Tigre), PVC preta (Amanco Wavin, para eletroduto rígido) ou metálica estampada. Origem: na face da parede, no centro da caixa; o corpo fica atrás e a boca abre para +Z.",
    parametros: paramsCaixa(),
    tipos: [tipoCaixa("pvc", "PVC amarela 4×4 (Tigre)", "cx_4x4_pvc"),
            tipoCaixa("wavin", "PVC 4×4 (Amanco Wavin, eletroduto rígido)", "cx_4x4_pvc_wavin"),
            tipoCaixa("metal", "Metálica estampada 4×4 (galvanizada)", "cx_4x4_metal", { Dist_furos: 0.0835, Dist_furos_h: 0.045 })],
    gerar: gerarCaixa()
  });

  /* =====================================================================
   * 2. CAIXA OCTOGONAL (laje, fundo móvel)
   * ===================================================================== */
  function paramsOct() {
    return [
      Pf("Material_caixa", "texto", "PVC", "Materiais", "PVC (antichama, amarela) ou Metalica (chapa estampada, galvanizada)"),
      Pf("Material", "material", "pvc amarelo caixa", "Materiais", "Material do corpo (nome do 3D)"),
      Pf("Diametro_total", "comprimento", 0.1056, "Dimensões", "Diâmetro do aro da boca (cota A da ficha Tigre); as orelhas de fora passam 7,6 mm dele, medido no desenho. Metálica: o diâmetro do catálogo"),
      Pf("Diametro_corpo", "comprimento", 0.0855, "Dimensões", "Distância entre faces do corpo de oito lados, por dentro (cota B da ficha Tigre, no desenho); 3×3 e metálica: por fora"),
      Pf("Profundidade", "comprimento", 0.0605, "Dimensões", "Profundidade — catálogo (cota C)"),
      Pf("Parede", "comprimento", 0.002, "Dimensões", "Espessura da parede / da chapa — PVC: usual, a ficha não publica; metálica: catálogo (chapa)"),
      Pf("Fundo_recuo", "comprimento", 0, "Dimensões", "Quanto o FUNDO MÓVEL desceu da posição de fábrica (0 = no fundo): o fundo se destaca e reduz a profundidade útil", "instancia"),
      Pf("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto que entra (20 ou 25): é o tamanho da boca de ligação; as medalhas da caixa são as do catálogo", "instancia"),
      Pf("Altura_montagem", "comprimento", 2.60, "Restrições", "Do piso à face de baixo da laje ou do forro (a boca da caixa)", "instancia"),
      Pf("Aplicacao", "texto", "laje", "Elétrica", "laje ou forro (a SINAPI orça só laje: o forro usa a de laje)", "instancia"),
      Pf("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (informativo)", "instancia")
    ].concat(paramsPropCx(true), paramFonte());
  }
  function tipoOct(id, nome, cat, corpoNome, extra) {
    var metal = /metal/.test(cat), v = vFonte([cat], null);
    var base = { Material_caixa: metal ? "Metalica" : "PVC", Material: metal ? G.MAT.GALV : G.MAT.PVC_AM, Profundidade: cotaM(cat, "profundidade_mm"), Parede: metal ? cotaM(cat, "chapa_mm") : 0.002 };
    if (cat === "cx_oct_4x4_fundo_movel") { base.Diametro_total = cotaM(cat, "diametro_externo_mm"); base.Diametro_corpo = cotaM(cat, corpoNome); }
    else if (cat === "cx_oct_3x3_anel") { base.Diametro_total = cotaM(cat, "dim_A_mm"); base.Diametro_corpo = cotaM(cat, corpoNome); base.Modelo_cod = 1; }
    else { base.Diametro_total = cotaM(cat, "diametro_externo_mm"); base.Diametro_corpo = base.Diametro_total; }
    Object.keys(v).forEach(function (k) { base[k] = v[k]; });
    Object.keys(extra || {}).forEach(function (k) { base[k] = extra[k]; });
    return tipo(id, nome, comProp(base, cat), [cat]);
  }
  var famOct = def({
    id: "ele-caixa-octogonal", nome: "Caixa octogonal 4×4 (laje)", mep: "caixa_octogonal", ids: ["cx_oct_4x4_fundo_movel", "cx_oct_3x3_anel", "cx_oct_4x4_metal"],
    conectores: [con("el", "Eletroduto (fundo móvel, por cima)", "0", "Altura_montagem + Profundidade", "0", { x: 0, y: 1, z: 0 }),
      con("el_l1", "Eletroduto (lateral +Z)", "0", "Altura_montagem + Profundidade*0.55", "Diametro_corpo/2", { x: 0, y: 0, z: 1 }, true),
      con("el_l2", "Eletroduto (lateral −Z)", "0", "Altura_montagem + Profundidade*0.55", "-Diametro_corpo/2", { x: 0, y: 0, z: -1 }, true)],
    descricao: "Caixa octogonal de embutir na laje (ponto de teto, luminária, caixa de passagem do forro). A forma da peça do catálogo: aro da boca, corpo de oito faces com a medalha cortada em cada uma, orelhas de fora que pregam na fôrma, orelhas do parafuso e o FUNDO MÓVEL (parâmetro Fundo_recuo) com a lingueta que segura luminária de até 8 kg. PVC amarela (Tigre, fundo móvel e 3×3 de anel deslizante) ou metálica estampada, de oito faces com a tampa redonda. Origem: na face de baixo da laje, no centro; a boca abre para BAIXO e o corpo sobe para dentro da laje. A lingueta da octogonal não serve para ventilador (nota da ficha Tigre).",
    parametros: paramsOct(),
    tipos: [tipoOct("pvc", "PVC amarela 4×4 fundo móvel (Tigre)", "cx_oct_4x4_fundo_movel", "dim_B_mm"),
            tipoOct("pvc3", "PVC amarela 3×3 com anel deslizante (Tigre)", "cx_oct_3x3_anel", "dim_B_mm"),
            tipoOct("metal", "Metálica estampada 4×4 (galvanizada)", "cx_oct_4x4_metal")],
    gerar: function (c, v) {
      var metal = /^metal/i.test(txt(v.Material_caixa));
      var m = metal ? 2 : (Math.round(num(v.Modelo_cod, 0)) === 1 ? 1 : 0), B = faixa(num(v.Diametro_corpo, 0.0855), 0.055, 0.4), A = metal ? B : Math.max(num(v.Diametro_total, 0.1056), m === 1 ? B * 1.11 + 0.001 : B * 1.1 + 0.0105);   /* o aro sempre abraça o corpo de oito faces */
      fotoCaixa(c, "ele_caixa_oct", { mod: m, A: A, B: B, D: faixa(num(v.Profundidade, 0.0605), 0.035, 0.3), t: faixa(num(v.Parede, 0.002), 0.0008, 0.006), recuo: Math.max(0, num(v.Fundo_recuo, 0)) }, v, metal, num(v.Altura_montagem, 2.6));
    }
  });

  /* =====================================================================
   * 3. PLACAS e TAMPA
   * ===================================================================== */
  var PASSO_POSTO = 0.0305;   /* medida antiga, guardada para o projeto salvo */
  function paramsPlaca(postos) {
    return [
      Pf("Postos", "inteiro", postos, "Elétrica", "Número de postos (módulos) da placa; 0 = placa cega"),
      Pf("Placa_L", "comprimento", 0.12, "Dimensões", "Lado MAIOR da placa — catálogo"),
      Pf("Placa_A", "comprimento", 0.083, "Dimensões", "Lado MENOR da placa — catálogo"),
      Pf("Espessura", "comprimento", 0.0025, "Dimensões", "Medida antiga (sem fonte). A placa hoje tem o perfil curvo da ficha, com 9,5 mm no meio; fica para o projeto salvo abrir igual"),
      Pf("Passo_posto", "comprimento", PASSO_POSTO, "Dimensões", "Medida antiga. O passo entre módulos hoje é o da ficha (22,4 mm)"),
      Pf("Janela_L", "comprimento", 0.0265, "Dimensões", "Medida antiga. A janela hoje é a da ficha (42,7 mm de largura)"),
      Pf("Janela_A", "comprimento", 0.0515, "Dimensões", "Medida antiga. A janela hoje é a da ficha (22,6 mm por módulo)"),
      Pf("Afastados", "simnao", false, "Dimensões", "2 postos AFASTADOS: duas janelas, com os centros a 44,7 mm (foto do produto)"),
      Pf("Marca_relevo", "simnao", false, "Dimensões", "Marca do fabricante em relevo no canto de baixo, como na foto. Só muda o desenho"),
      Pf("Modulo_preenchido", "texto", "cego", "Elétrica", "cego (módulo cego em cada posto) ou vazio (a janela aberta, como a placa sai da loja)", "instancia"),
      Pf("Altura_montagem", "comprimento", 0.30, "Restrições", "Do piso ao centro da placa", "instancia"),
      Pf("Material", "material", "plástico branco", "Materiais", "Termoplástico branco")
    ].concat(paramsPropPl(), paramFonte());
  }
  /* PROPRIEDADES E PREÇO DA PLACA (28/12/2026). Peso: o líquido da página de cada código no site do fabricante (placa, suporte e parafusos); placa sem código na linha = 0, e a soma acusa a falta.
     ⚠ PREÇO: a SINAPI só tem composição da placa de 3 postos (4×2) e de 6 postos (4×4), com o suporte e a instalação, uma por altura. Nas outras ela publica o INSUMO da placa e o do suporte: entra o
     material, marcado. A 4×4 de 3 e de 5 postos não tem insumo: pendente. Nunca o código da placa vizinha */
  var FT_LIZ = "Ficha técnica Tramontina DT-003-Rev.01 (placas Liz), p. 1; peso: página do produto no site da Tramontina, 28/12/2026";
  var PROP_PL = { "4x2": { cega: [0.045, "57106001"], p1: [0.043, "57106003"], p2: [0.040, "57106005"], p3: [0.043, "57106007"], p2af: [0.044, "57106006"] }, "4x4": { cega: [0.070, "57106021"], p2: [0.068, "57106023"], p6: [0.065, "57106031"] } };
  var INS_PL = { "4x2": { sup: ["38099", 1.42], n: { 0: ["38091", 2.28], 1: ["38092", 2.16], 2: ["38093", 2.24] } }, "4x4": { sup: ["38100", 2.33], n: { 0: ["38095", 4.83], 2: ["38096", 5.19], 4: ["38097", 5.57] } } };
  var COMP_PL = { "4x2": { n: 3, baixa: "91947", media: "91946", alta: "91945" }, "4x4": { n: 6, baixa: "91951", media: "91950", alta: "91949" } };
  function paramsPreco() {
    var G3 = "Catálogo e preço";
    return [Pf("Codigo_fabricante", "texto", "", G3, "Referência do fabricante"), Pf("Preco_unitario", "numero", 0, G3, "R$ por unidade, sem BDI: só quando não há composição SINAPI da peça"), Pf("Fonte_preco", "texto", "", G3), Pf("Data_preco", "texto", "", G3),
      Pf("Peca_catalogo", "texto", "", G3), Pf("Preco_provisorio", "simnao", false, G3), Pf("Motivo_preco", "texto", "", G3)];
  }
  function paramsPropPl() {
    var G2 = "Propriedades", S = " (vazio = a ficha lida não traz)";
    return [Pf("Material_corpo", "texto", "", G2, "Matéria-prima e acabamento" + S), Pf("Fixacao", "texto", "", G2, "Como a placa prende" + S), Pf("Itens_inclusos", "texto", "", G2, "O que vem com a placa" + S), Pf("Certificacao", "texto", "", G2, "Certificação" + S),
      Pf("Peso_kg", "numero", 0, G2, "Peso líquido da placa com suporte e parafusos (kg), sem os módulos: cada módulo cego soma 0,006 kg (cód. 57115090). 0 = sem fonte, e a soma de peso acusa a falta"),
      Pf("Fonte_propriedades", "texto", "", G2, "Documento e página de onde saíram as propriedades")].concat(paramsPreco());
  }
  function precoPlaca(kind, base, id) {
    var q = INS_PL[kind], i = q.n[base.Postos]; if (!i) return base;
    base.Preco_unitario = Math.round((i[1] + q.sup[1]) * 100) / 100; base.Fonte_preco = "SINAPI MG 06/2026, insumos: placa " + i[0] + " + suporte " + q.sup[0]; base.Data_preco = "06/2026"; base.Peca_catalogo = "ELE-PLACA-" + kind.toUpperCase() + "-" + id.toUpperCase();
    base.Preco_provisorio = true; base.Motivo_preco = "só o material (placa e suporte): a SINAPI não tem a composição desta placa instalada" + (base.Afastados ? ", nem separa postos juntos de afastados" : "") + (base.Postos ? "; o módulo cego não está no preço" : "");
    return base;
  }
  /* as composições da placa montada, uma por altura (os mesmos limites do alturaCaixa): só a linha da altura da peça tem quantidade */
  function servicosPlaca(f, kind) {
    var d = "Suporte parafusado com placa de encaixe " + (kind === "4x2" ? "4×2" : "4×4") + ", ", A = [["baixa", "baixo (0,30 m do piso)", "se(Altura_montagem < 0.8; 1; 0)"], ["media", "médio (1,30 m do piso)", "se(Altura_montagem < 0.8; 0; se(Altura_montagem < 1.65; 1; 0))"], ["alta", "alto (2,00 m do piso)", "se(Altura_montagem < 1.65; 0; 1)"]];
    f.servicos = A.map(function (a) { return { id: "placa_" + a[0], descricao: d + a[1], unidade: "un", quantidade: a[2], alternativa: true }; }); f.quantitativo.porServicos = true;
    f.tipos.forEach(function (t) { if (t.valores.Postos === COMP_PL[kind].n) { t.codigos = {}; A.forEach(function (a) { t.codigos["placa_" + a[0]] = COMP_PL[kind][a[0]]; }); } });
    return f;
  }
  function tipoPlaca(id, nome, cat, postos, extra) {
    var v = vFonte([cat], null), kind = /4x4/.test(cat) ? "4x4" : "4x2", pr = PROP_PL[kind][id];
    var base = { Postos: postos, Placa_L: cotaM(cat, "largura_mm"), Placa_A: cotaM(cat, "altura_mm"), Espessura: cotaM(cat, "espessura_mm") };
    Object.keys(v).forEach(function (k) { base[k] = v[k]; });
    Object.keys(extra || {}).forEach(function (k) { base[k] = extra[k]; });
    base.Marca_relevo = true; base.Material_corpo = "Termoplástico injetado, branco, alto brilho"; base.Fixacao = "Encaixe no suporte; parafuso autoatarraxante 3,5 × 22 mm bicromatizado amarelo, escondido pela placa"; base.Itens_inclusos = "Placa, suporte e parafusos";
    base.Certificacao = "Certificada em conjunto com os módulos de interruptor e tomada"; base.Fonte_propriedades = FT_LIZ; if (pr) { base.Peso_kg = pr[0]; base.Codigo_fabricante = pr[1]; }
    return tipo(id, nome, precoPlaca(kind, base, id), [cat]);
  }
  /* A MALHA DA PLACA (js/elefotoplaca.js): a 4×2 fica sempre EM PÉ, como na foto de cada código; um posto = módulo em pé, dois e três = módulos deitados e empilhados.
     ⚠ As medidas entram presas à faixa que a peça aceita e o posto a mais sai com aviso: projeto com a placa mexida à mão abre com a placa, não com erro no lugar dela */
  function gerarPlaca(kind) {
    return function (c, v) {
      var E = dep("EleFoto", "elefoto.js"), max = kind === "4x4" ? 6 : 3, n = Math.max(0, Math.round(num(v.Postos, 0))), L = num(v.Placa_L, 0.12), A = num(v.Placa_A, 0.083); if (!E) throw new Error("a malha da peça (js/elefoto.js) não carregou");
      if (n > max) { (c.avisos = c.avisos || []).push("A placa " + (kind === "4x4" ? "4×4" : "4×2") + " leva no máximo " + max + " postos; pediu " + n + "."); n = max; }
      E.naCena(c, "ele_placa", { k: kind === "4x4" ? 1 : 0, n: n, af: sim(v, "Afastados") ? 1 : 0, W: faixa(kind === "4x4" ? Math.max(L, A) : Math.min(L, A), kind === "4x4" ? 0.108 : 0.07, 0.4), L: faixa(kind === "4x4" ? Math.min(L, A) : Math.max(L, A), 0.1, 0.4),
        cheio: txt(v.Modulo_preenchido) === "vazio" ? 0 : 1, marca: sim(v, "Marca_relevo") ? 1 : 0 }, { y: num(v.Altura_montagem, 0.3), mat: txt(v.Material) || G.MAT.BRANCO });
    };
  }
  var RA_NOTA = "Medida informada pelo Rogério em 28/10/2026 para Tramontina Liz e Pial Plus (a mesma da ra-tomada); o varejo publica a medida do catálogo L1 — conferir na ficha do modelo comprado.";
  var famPl42 = def({
    id: "ele-placa-4x2", nome: "Placa 4×2 (cega, 1 a 3 postos)", ids: ["placa_cega_4x2", "placa_4x2_liz", "placa_2postos_afastados_liz"],
    descricao: "Placa (espelho) 4×2 da linha Liz: cega, com 1 posto (módulo em pé), 2 ou 3 postos juntos (módulos deitados, um em cima do outro) e 2 postos afastados. Perfil curvo, janela com chanfro, suporte e módulo cego da ficha do fabricante (Modulo_preenchido = vazio mostra a janela aberta). É a placa avulsa, para fechar caixa sem aparelho: a tomada e o interruptor já trazem a placa deles, e o preço dos dois já inclui suporte e placa. Origem: na face da parede, no centro da placa; a placa sai para +Z.",
    parametros: paramsPlaca(1),
    tipos: [tipoPlaca("cega", "Placa cega 4×2", "placa_cega_4x2", 0), tipoPlaca("p1", "Placa 4×2, 1 posto", "placa_4x2_liz", 1), tipoPlaca("p2", "Placa 4×2, 2 postos", "placa_4x2_liz", 2),
      tipoPlaca("p3", "Placa 4×2, 3 postos", "placa_4x2_liz", 3), tipoPlaca("p2af", "Placa 4×2, 2 postos afastados", "placa_2postos_afastados_liz", 2, { Afastados: true }),
      { id: "ra-cega", nome: "Placa cega 4×2 (115 × 73, medida da ra-tomada)", valores: { Postos: 0, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: RA_NOTA, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: RA_NOTA },
      { id: "ra-p1", nome: "Placa 4×2, 1 posto (115 × 73, medida da ra-tomada)", valores: { Postos: 1, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: RA_NOTA, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: RA_NOTA },
      { id: "ra-p2", nome: "Placa 4×2, 2 postos (115 × 73, medida da ra-tomada)", valores: { Postos: 2, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: RA_NOTA, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: RA_NOTA },
      { id: "ra-p3", nome: "Placa 4×2, 3 postos (115 × 73, medida da ra-tomada)", valores: { Postos: 3, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: RA_NOTA, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: RA_NOTA }],
    gerar: gerarPlaca("4x2")
  });
  famPl42.tipos.forEach(function (t) { if (/^ra-/.test(t.id)) precoPlaca("4x2", t.valores, t.id); }); servicosPlaca(famPl42, "4x2");
  var famPl44 = def({
    id: "ele-placa-4x4", nome: "Placa 4×4 (cega, 2 a 6 postos)", ids: ["placa_cega_4x4", "placa_4x4_liz"],
    descricao: "Placa (espelho) 4×4 da linha Liz: cega e de 2 a 6 postos em duas colunas de até três módulos deitados. Perfil curvo, janelas com chanfro e a nervura do meio, suporte e módulo cego da ficha do fabricante. A linha tem a cega, a de 2 e a de 6 postos; as de 3, 4 e 5 seguem a mesma arrumação e estão a conferir. É a placa avulsa: a tomada e o interruptor já trazem a deles. Origem: na face da parede, no centro da placa; a placa sai para +Z.",
    parametros: paramsPlaca(2).map(function (p) { if (p.nome === "Placa_L") p.valor = 0.125; if (p.nome === "Placa_A") p.valor = 0.125; if (p.nome === "Janela_A") p.valor = 0.0415; return p; }),
    tipos: [tipoPlaca("cega", "Placa cega 4×4", "placa_cega_4x4", 0), tipoPlaca("p2", "Placa 4×4, 2 postos", "placa_4x4_liz", 2), tipoPlaca("p3", "Placa 4×4, 3 postos", "placa_4x4_liz", 3),
      tipoPlaca("p4", "Placa 4×4, 4 postos", "placa_4x4_liz", 4), tipoPlaca("p5", "Placa 4×4, 5 postos", "placa_4x4_liz", 5), tipoPlaca("p6", "Placa 4×4, 6 postos", "placa_4x4_liz", 6),
      { id: "ra-p4", nome: "Placa 4×4, 4 postos (124 × 118, medida da ra-tomada)", valores: { Postos: 4, Placa_L: 0.124, Placa_A: 0.118, Espessura: 0.0025, Item_catalogo: "", Fonte: "Pial Plus, placa cega 4×4 branca, Telhanorte 632392 (a medida da ra-tomada, lote 2 de 28/10/2026)", Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: varejo" }, fonte: "varejo" }],
    gerar: gerarPlaca("4x4")
  });
  famPl44.tipos.forEach(function (t) { if (/^ra-/.test(t.id)) precoPlaca("4x4", t.valores, t.id); }); servicosPlaca(famPl44, "4x4");
  var famTampa = def({
    id: "ele-tampa-octogonal", nome: "Tampa da octogonal (cega ou com furo do plafon)", ids: ["tampa_octogonal"],
    descricao: "Tampa cega da caixa octogonal 4×4 (tampa de laje), lisa ou com o FURO CENTRAL do plafon (a passagem do cabo da luminária), com os dois parafusos sobre as orelhas. O diâmetro é o do catálogo (105,6 mm, o do conjunto com orelhas) e o furo central de 25 mm é modelagem. Origem: na face de baixo da laje; a tampa fica logo abaixo dela.",
    parametros: [
      Pf("Diametro", "comprimento", 0.1056, "Dimensões", "Diâmetro da tampa — catálogo (sem fonte: tomado do conjunto Tigre; conferir)"),
      Pf("Espessura", "comprimento", 0.002, "Dimensões", "Espessura da tampa (usual — conferir)"),
      Pf("Furo_central", "comprimento", 0, "Dimensões", "Diâmetro do furo central do plafon (0 = tampa cega); 25 mm" + MODEL),
      Pf("Altura_montagem", "comprimento", 2.60, "Restrições", "Do piso à face de baixo da laje ou do forro", "instancia"),
      Pf("Material", "material", "pvc amarelo caixa", "Materiais", "PVC amarelo, a cor da caixa")
    ].concat(paramFonte()),
    tipos: [tipo("cega", "Tampa cega", Object.assign({ Diametro: cotaM("tampa_octogonal", "diametro_mm"), Espessura: cotaM("tampa_octogonal", "espessura_mm"), Furo_central: 0 }, vFonte(["tampa_octogonal"], null)), ["tampa_octogonal"]),
      tipo("plafon", "Tampa com furo central (plafon)", Object.assign({ Diametro: cotaM("tampa_octogonal", "diametro_mm"), Espessura: cotaM("tampa_octogonal", "espessura_mm"), Furo_central: 0.025 }, vFonte(["tampa_octogonal"], null)), ["tampa_octogonal"])],
    gerar: function (c, v) {
      G.tampaOct(c, { d: Math.max(0.05, num(v.Diametro, 0.1056)), e: Math.max(0.001, num(v.Espessura, 0.002)), yc: num(v.Altura_montagem, 2.6), furo: Math.max(0, num(v.Furo_central, 0)), mat: txt(v.Material) || G.MAT.PVC_AM });
    }
  });

  /* =====================================================================
   * 3b. CAIXA DE PISO (tomada de piso): caixa de alumínio fundido + tampa (cega ou unha para módulo) — Tramontina, ficha DT-020-Rev.02
   * ===================================================================== */
  function paramsPiso() {
    return [
      Pf("Comprimento", "comprimento", 0.095, "Dimensões", "Cota A da ficha Tramontina (95 mm): eixo Z da família"),
      Pf("Largura", "comprimento", 0.065, "Dimensões", "Cota B da ficha Tramontina (65 mm na 4x2, 100 mm na 4x4): eixo X da família"),
      Pf("Profundidade", "comprimento", 0.045, "Dimensões", "Cota C da ficha Tramontina (45 mm baixa, 65 mm alta)"),
      Pf("Parede", "comprimento", 0.004, "Dimensões", "Espessura da parede da fundição (modelagem RA: a ficha NÃO publica) — sem-fonte-conferir"),
      Pf("Rosca", "texto", "furada", "Elétrica", "furada (um furo roscado BSP 1/2″, 3/4″ ou 1″ por lateral: 4x2 nas duas laterais menores, 4x4 nas quatro) ou cega (sem furação)"),
      Pf("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto que entra pela rosca (20 = 1/2″ ou 3/4″ BSP, 25 = 3/4″, 32 = 1″)", "instancia"),
      Pf("Tampa", "texto", "cega", "Elétrica", "sem (só a caixa) · cega · unha (janela para o módulo Liz/Giz/Lux2)", "instancia"),
      Pf("Tampa_comp", "comprimento", 0.11, "Dimensões", "Comprimento da tampa (eixo Z): 110 mm — varejo Tramontina, a ficha não traz as cotas da tampa"),
      Pf("Tampa_larg", "comprimento", 0.07, "Dimensões", "Largura da tampa (eixo X): 70 mm na 4x2, 110 mm na 4x4 — varejo"),
      Pf("Tampa_esp", "comprimento", 0.005, "Dimensões", "Espessura da tampa (modelagem RA: o varejo mistura 5 e 25 mm) — sem-fonte-conferir"),
      Pf("Altura_montagem", "comprimento", 0, "Restrições", "Do piso acabado à boca da caixa (0 = rente ao piso; a tampa fica 5 mm acima)", "instancia"),
      Pf("Material", "material", "aço galvanizado estampado", "Materiais", "Alumínio fundido (o 3D usa o metal acinzentado mais próximo)"),
      Pf("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (informativo)", "instancia")
    ].concat(paramFonte());
  }
  function conectoresPiso() {
    var y = "Altura_montagem - Profundidade/2";
    return [con("el_a", "Eletroduto (lateral menor −Z)", "0", y, "-Comprimento/2", { x: 0, y: 0, z: -1 }),
      con("el_b", "Eletroduto (lateral menor +Z)", "0", y, "Comprimento/2", { x: 0, y: 0, z: 1 }, true),
      con("el_c", "Eletroduto (lateral −X, só 4x4)", "-Largura/2", y, "0", { x: -1, y: 0, z: 0 }, true),
      con("el_d", "Eletroduto (lateral +X, só 4x4)", "Largura/2", y, "0", { x: 1, y: 0, z: 0 }, true)];
  }
  function tipoPiso(id, nome, cat, tampaCat) {
    var v = vFonte([cat, tampaCat], null), base = { Comprimento: cotaM(cat, "comprimento_mm"), Largura: cotaM(cat, "largura_mm"), Profundidade: cotaM(cat, "profundidade_mm"),
      Tampa_comp: cotaM(tampaCat, "comprimento_mm"), Tampa_larg: cotaM(tampaCat, "largura_mm"), Tampa_esp: cotaM(tampaCat, "espessura_mm") };
    Object.keys(v).forEach(function (k) { base[k] = v[k]; });
    base.Cotas_a_conferir = (base.Cotas_a_conferir ? base.Cotas_a_conferir + "; " : "") + "Parede: modelagem RA (a ficha não publica); a tampa 110 mm vem do varejo Tramontina";
    if (base.Nivel_fonte === "primaria-lida") base.Nivel_fonte = "secundaria-lida";
    return tipo(id, nome, base, [cat, tampaCat]);
  }
  var famPiso = def({
    id: "ele-caixa-piso", nome: "Caixa de piso (tomada de piso)", mep: "", ids: ["cx_piso_4x2", "cx_piso_4x4_baixa", "cx_piso_4x4_alta", "tampa_piso_4x2", "tampa_piso_4x4"], conectores: conectoresPiso(),
    descricao: "Caixa de piso de alumínio fundido Tramontina (ficha DT-020-Rev.02): 4x2 (95 x 65 x 45 mm), 4x4 baixa (95 x 100 x 45) e 4x4 alta (95 x 100 x 65), com quatro pinos de parafuso nos cantos, furo roscado BSP (4x2: nas duas laterais menores; 4x4: nas quatro) ou cega, e a tampa (cega ou unha para os módulos Liz/Giz/Lux2) por cima. Boca para CIMA: a origem fica no centro da caixa, na boca, e o corpo desce; Altura_montagem = distância do piso à boca (0 = rente). A tomada de piso é a caixa + a tampa unha + o módulo de tomada Tramontina (22 x 42 x 35 mm, ficha DT-019). Vale colocar à mão e mudar tipo, rosca, DN, tampa e altura. Cotas da caixa: ficha do fabricante; da tampa: varejo; parede e espessura da tampa: modelagem RA (sem-fonte-conferir). Sem composição SINAPI: orçar à parte.",
    parametros: paramsPiso(),
    tipos: [tipoPiso("4x2", "Caixa de piso 4x2 (95 × 65 × 45)", "cx_piso_4x2", "tampa_piso_4x2"), tipoPiso("4x4b", "Caixa de piso 4x4 baixa (95 × 100 × 45)", "cx_piso_4x4_baixa", "tampa_piso_4x4"),
            tipoPiso("4x4a", "Caixa de piso 4x4 alta (95 × 100 × 65)", "cx_piso_4x4_alta", "tampa_piso_4x4")],
    gerar: function (c, v) {
      var tm = txt(v.Tampa), kind = num(v.Largura, 0.065) > 0.08 ? "4x4" : "4x2";
      G.caixaPiso(c, { A: Math.max(0.05, num(v.Comprimento, 0.095)), B: Math.max(0.04, num(v.Largura, 0.065)), C: Math.max(0.03, num(v.Profundidade, 0.045)), t: Math.min(0.008, Math.max(0.0015, num(v.Parede, 0.004))),
        yc: num(v.Altura_montagem, 0), mat: txt(v.Material) || G.MAT.GALV, dn: num(v.Entrada_DN, 25), rosca: /^cega/i.test(txt(v.Rosca)) ? "cega" : "furada", kind: kind,
        tampa: /^cega/i.test(tm) ? "cega" : (/^unha/i.test(tm) ? "unha" : "sem"), tl: num(v.Tampa_comp, 0.11), tw: num(v.Tampa_larg, 0.07), te: num(v.Tampa_esp, 0.005) });
    }
  });

  /* =====================================================================
   * 4. DISPOSITIVOS DIN: disjuntor, DR, DPS, pente, trilho, barramentos
   * ===================================================================== */
  function paramsDin(extra) {
    return [
      Pf("Polos", "inteiro", 1, "Elétrica", "Número de polos"),
      Pf("Largura", "comprimento", 0.0177, "Dimensões", "Largura (17,7 mm por polo, passo do módulo DIN) — catálogo Steck"),
      Pf("Altura", "comprimento", 0.08, "Dimensões", "Altura total, com a trava do trilho — catálogo"),
      Pf("Profundidade", "comprimento", 0.073, "Dimensões", "Profundidade da ficha com a alavanca reta: no disjuntor é do trilho para a frente (a peça ainda passa 5,5 mm para trás dele); no DR e no DPS é a total"),
      Pf("Prof_corpo", "comprimento", 0.039, "Dimensões", "Profundidade até a frente do corpo, onde ficam os parafusos dos bornes — catálogo"),
      Pf("Altura_frontal", "comprimento", 0.0448, "Dimensões", "Altura da face frontal (a que passa pela janela do espelho) — catálogo"),
      Pf("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro do dispositivo", "instancia"),
      Pf("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (Cn) — informativo", "instancia")
    ].concat(extra || [], paramsPropDin(), paramFonte());
  }
  /* PROPRIEDADES DA FICHA (28/12/2026, pedido do Rogério: a peça leva as propriedades com a origem, e elas vão para o manual). Vêm de `propriedades` do item do
     catálogo; o que a ficha não traz fica vazio e é dito na descrição — nunca preenchido por analogia com outro fabricante. */
  var PROP_DIN = [["Norma", "norma"], ["Tensao", "tensao"], ["Tensao_impulso_kV", "tensao_impulso_kV"], ["Interrupcao", "interrupcao"], ["Grau_protecao", "grau_protecao"], ["Torque_Nm", "torque_Nm"], ["Decapagem_mm", "decapagem_mm"], ["Borne", "borne"],
    ["Temperatura", "temperatura"], ["Manobras", "manobras"], ["Fonte_propriedades", "fonte"]];
  function paramsPropDin() {
    var G2 = "Propriedades físicas", S = " (vazio = a ficha lida não traz)";
    return [Pf("Material_corpo", "texto", "", G2, "Material e cor do corpo" + S), Pf("Norma", "texto", "", G2, "Norma do produto na ficha" + S), Pf("Tensao", "texto", "", G2, "Tensão de operação e frequência" + S), Pf("Tensao_impulso_kV", "numero", 0, G2, "Tensão suportável de impulso Uimp (kV; 0 = a ficha lida não traz)"),
      Pf("Interrupcao", "texto", "", G2, "Capacidade de interrupção por tensão" + S), Pf("Grau_protecao", "texto", "", G2, "Grau de proteção IP" + S), Pf("Torque_Nm", "numero", 0, G2, "Aperto do parafuso do borne (N·m; 0 = a ficha lida não traz)"),
      Pf("Decapagem_mm", "numero", 0, G2, "Quanto desencapar do fio (mm; 0 = a ficha lida não traz)"), Pf("Borne", "texto", "", G2, "Seção de cabo que o borne aceita" + S), Pf("Temperatura", "texto", "", G2, "Temperatura de uso e de armazenagem" + S),
      Pf("Manobras", "texto", "", G2, "Durabilidade mecânica e elétrica" + S), Pf("Peso_kg", "numero", 0, G2, "Peso da peça (kg); 0 = a ficha lida não traz, e a soma de peso acusa a falta"), Pf("Fonte_propriedades", "texto", "", G2, "Documento e página de onde saíram as propriedades"),
      Pf("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")];
  }
  function propsDin(cat, sub) {
    var it = item(cat), q = it.propriedades || {}, o = {}, In = String(sub.In < 10 ? "0" + sub.In : sub.In);
    PROP_DIN.forEach(function (d) { if (q[d[1]] != null) o[d[0]] = q[d[1]]; });
    o.Material_corpo = txt(it.aparencia && it.aparencia.material);
    if (q.codigo) o.Codigo_fabricante = q.codigo.replace("{In}", In).replace("{polos}", sub.polos).replace("{Imax}", sub.Imax);
    if (q.peso_kg && q.peso_kg[sub.In] > 0) o.Peso_kg = q.peso_kg[sub.In];
    return o;
  }
  function gerarDin(tp) {
    return function (c, v) {
      var yc = num(v.Altura_montagem, 1.5);
      c.grupo(0, yc, 0, 0, function (g) {
        G.dispDin(g, { W: num(v.Largura, 0.0177), Ht: num(v.Altura, 0.08), Dc: num(v.Prof_corpo, 0.039), Dt: num(v.Profundidade, 0.073), Hf: num(v.Altura_frontal, 0.0448), polos: Math.max(1, Math.round(num(v.Polos, 1))), tipo: tp,
          In: num(v.Corrente_A, 0), curva: txt(v.Curva), kA: num(v.Icn_kA, 0), sens: num(v.Sensibilidade_mA, 30), imax: num(v.Imax_kA, 20), inom: num(v.Inominal_kA, 0), uc: num(v.Uc_V, 275), up: num(v.Up_kV, 0), claro: /^claro/i.test(txt(v.Cor_corpo)),
          ligado: sim(v, "Ligado"), mp: txt(v.Manipulo) === "preto" ? "preto" : "vermelho", nivel: 0 });
      });
    };
  }
  var LIGADO = "Alavanca para cima (ligado) ou para baixo (desligado, como sai da caixa). Só o desenho";
  function junta(vals) { for (var i = 1; i < arguments.length; i++) for (var k in arguments[i]) vals[k] = arguments[i][k]; return vals; }
  var IN_DISJ = [6, 10, 16, 20, 25, 32, 40, 50, 63], IN_GERAL = [80, 100, 125];
  var tiposDisj = [];
  [1, 2, 3, 4].forEach(function (p) {
    var cat = "disj_mini_" + p + "p_steck";
    IN_DISJ.forEach(function (In) {
      if (item(cat).eletrico.In_A.indexOf(In) < 0) return;
      var v = vFonte([cat], null), vals = { Polos: p, Corrente_A: In, Curva: "C", Rotulo: "C" + In, Icn_kA: item(cat).eletrico.Icn_kA, Largura: cotaM(cat, "largura_mm"), Altura: cotaM(cat, "altura_mm"), Profundidade: cotaM(cat, "profundidade_mm"),
        Prof_corpo: cotaM(cat, "profundidade_corpo_mm"), Altura_frontal: cotaM(cat, "altura_frontal_mm") };
      vals = junta(vals, v, propsDin(cat, { In: In, polos: p }));
      tiposDisj.push(tipo(p + "p-c" + In, "Mini-disjuntor " + p + "P curva C " + In + " A (Steck)", vals, [cat]));
    });
    if (p <= 4) IN_GERAL.forEach(function (In) {
      var cg = "disj_geral_80_125a_steck", v = vFonte([cg], null);
      var vals = { Polos: p, Corrente_A: In, Curva: item(cg).eletrico.curva, Rotulo: String(In), Icn_kA: item(cg).eletrico.Icn_kA, Largura: cotaM(cg, "largura_" + p + "p_mm"), Altura: cotaM(cg, "altura_mm"), Profundidade: cotaM(cg, "profundidade_mm"),
        Prof_corpo: cotaM(cg, "profundidade_corpo_mm"), Altura_frontal: cotaM(cg, "altura_frontal_mm") };
      vals = junta(vals, v, propsDin(cg, { In: In, polos: p }));
      tiposDisj.push(tipo("g" + p + "p-" + In, "Disjuntor geral " + p + "P " + In + " A (Steck, 80 a 125 A)", vals, [cg]));
    });
  });
  var famDisj = def({
    id: "ele-disjuntor", nome: "Disjuntor DIN (1P a 4P)", mep: "", ids: ["disj_mini_1p_steck", "disj_mini_2p_steck", "disj_mini_3p_steck", "disj_mini_4p_steck", "disj_geral_80_125a_steck"],
    descricao: "Mini-disjuntor DIN termomagnético 1P, 2P, 3P e 4P, curva C, 6 a 63 A (Steck: 17,7 mm por polo, 80 mm de altura, 73 mm do trilho à ponta da alavanca), e o geral de 80 a 125 A (27 mm por polo, 10 kA). A forma é a da ficha e da foto do produto: perfil com o rasgo do trilho de 35 mm e a trava, a face de 44,8 mm que passa pelo espelho, o tambor com a alavanca vermelha, o parafuso e a boca do fio em cada borne e a gravação (corrente, curva, tensão, capacidade de interrupção). Origem: no fundo do dispositivo, no centro; a frente em +Z.",
    parametros: paramsDin([Pf("Corrente_A", "numero", 16, "Elétrica", "Corrente nominal In (A)"), Pf("Curva", "texto", "C", "Elétrica", "Curva de disparo"), Pf("Rotulo", "texto", "C16", "Elétrica", "Como o quadro e a legenda escrevem este disjuntor (curva + In)"),
      Pf("Icn_kA", "numero", 3, "Elétrica", "Capacidade de interrupção (kA) — catálogo"), Pf("Ligado", "simnao", false, "Abertura", LIGADO, "instancia"), Pf("Manipulo", "texto", "vermelho", "Materiais", "vermelho (o produto da ficha) ou preto")]),
    tipos: tiposDisj, gerar: gerarDin("disj")
  });
  var tiposDr = [];
  [2, 4].forEach(function (p) {
    var cat = "idr_" + p + "p_30ma_steck";
    item(cat).eletrico.In_A.forEach(function (In) {
      var v = vFonte([cat], null), vals = { Polos: p, Corrente_A: In, Sensibilidade_mA: item(cat).eletrico.IDn_mA, Rotulo: In + "A", Largura: cotaM(cat, "largura_mm"), Altura: cotaM(cat, "altura_mm"), Profundidade: cotaM(cat, "profundidade_mm"),
        Prof_corpo: cotaM(cat, "profundidade_corpo_mm"), Altura_frontal: cotaM(cat, "altura_frontal_mm") };
      vals = junta(vals, v, propsDin(cat, { In: In, polos: p })); vals.Icn_kA = item(cat).eletrico.Inc_kA;
      tiposDr.push(tipo(p + "p-" + In, "IDR " + p + "P " + In + " A, 30 mA (Steck)", vals, [cat]));
    });
  });
  var famDr = def({
    id: "ele-dr", nome: "Interruptor diferencial residual (IDR/DR)", ids: ["idr_2p_30ma_steck", "idr_4p_30ma_steck"],
    descricao: "Interruptor diferencial residual (IDR) 2P e 4P de 25, 40 e 63 A, 30 mA (Steck: 36 e 72 mm de largura, 78 mm de profundidade; a altura de 82 mm é a do desenho em escala, dentro do limite de 90 da ficha). A forma é a da ficha e da foto do produto: alavanca vermelha, BOTÃO DE TESTE vermelho com o \"T\", o neutro marcado com \"N\", o esquema de ligação gravado na face e o parafuso e a boca do fio em cada borne. O DR protege pessoas contra choque e não substitui o disjuntor. Origem: no fundo do dispositivo, no centro; a frente em +Z.",
    parametros: paramsDin([Pf("Corrente_A", "numero", 25, "Elétrica", "Corrente nominal In (A)"), Pf("Sensibilidade_mA", "numero", 30, "Elétrica", "Corrente diferencial residual nominal IΔn (mA)"),
      Pf("Rotulo", "texto", "25A", "Elétrica", "Como o quadro e a legenda escrevem este DR"), Pf("Icn_kA", "numero", 6, "Elétrica", "Corrente condicional de curto-circuito (kA) — catálogo"), Pf("Ligado", "simnao", false, "Abertura", LIGADO, "instancia"),
      Pf("Manipulo", "texto", "vermelho", "Materiais", "vermelho (o produto da ficha) ou preto")]).map(function (p) { if (p.nome === "Polos") p.valor = 2; if (p.nome === "Largura") p.valor = 0.036; if (p.nome === "Altura") p.valor = 0.082; if (p.nome === "Profundidade") p.valor = 0.078; if (p.nome === "Prof_corpo") p.valor = 0.05; if (p.nome === "Altura_frontal") p.valor = 0.045; return p; }),
    tipos: tiposDr, gerar: gerarDin("dr")
  });
  var tiposDps = [];
  item("dps_classe2_1p_steck").eletrico.Imax_kA.forEach(function (kA, i) {
    var cat = "dps_classe2_1p_steck", e = item(cat).eletrico, v = vFonte([cat], null), vals = { Polos: 1, Uc_V: e.Uc_V, Imax_kA: kA, Inominal_kA: e.In_kA[i], Up_kV: e.Up_kV[i], Classe: "II", Rotulo: "II", Largura: cotaM(cat, "largura_mm"), Altura: cotaM(cat, "altura_mm"), Profundidade: cotaM(cat, "profundidade_mm"),
      Prof_corpo: cotaM(cat, "profundidade_corpo_mm"), Altura_frontal: cotaM(cat, "altura_face_mm") };
    vals = junta(vals, v, propsDin(cat, { In: kA, polos: 1, Imax: kA }));
    tiposDps.push(tipo("1p-" + kA + "ka", "DPS classe II 1P 275 V " + kA + " kA (Steck)", vals, [cat]));
  });
  var famDps = def({
    id: "ele-dps", nome: "DPS classe II (1P, 275 V)", ids: ["dps_classe2_1p_steck"],
    descricao: "Dispositivo de proteção contra surtos classe II 1P, 275 V, 20 ou 40 kA (Steck: 18 × 92 × 70 mm; 44 mm do trilho à frente do corpo). A forma é a do desenho e da foto do produto: corpo vermelho (ou cinza-claro, na referência de final C), a JANELA DE INDICAÇÃO (verde = funcionando, vermelha = trocar), a gravação (Imáx, In, Uc, Up) e o parafuso e a boca do fio em cada borne. Origem: no fundo do dispositivo, no centro; a frente em +Z.",
    parametros: paramsDin([Pf("Uc_V", "numero", 275, "Elétrica", "Tensão máxima de operação contínua Uc (V) — catálogo"), Pf("Imax_kA", "numero", 20, "Elétrica", "Corrente máxima de descarga Imáx, onda 8/20 µs (kA) — catálogo"),
      Pf("Inominal_kA", "numero", 10, "Elétrica", "Corrente nominal de descarga In, onda 8/20 µs (kA) — catálogo"), Pf("Up_kV", "numero", 1.3, "Elétrica", "Nível de proteção de tensão Up (kV) — catálogo"),
      Pf("Classe", "texto", "II", "Elétrica", "Classe do DPS"), Pf("Rotulo", "texto", "II", "Elétrica", "Como o quadro e a legenda escrevem este DPS"), Pf("Cor_corpo", "texto", "vermelho", "Materiais", "vermelho (referência de final V) ou claro (final C)")]).map(function (p) { if (p.nome === "Altura") p.valor = 0.092; if (p.nome === "Profundidade") p.valor = 0.07; if (p.nome === "Prof_corpo") p.valor = 0.044; if (p.nome === "Altura_frontal") p.valor = 0.045; return p; }),
    tipos: tiposDps, gerar: gerarDin("dps")
  });
  /* PENTE: a ficha dá comprimento, polos, fases e corrente; peso e preço são do varejo, um anúncio por referência, e só nas de 12 e 57 polos. [peso kg, R$, anúncio do peso, anúncio do preço] */
  var LJ = "Telhanorte, ref. ", PENTE_LOJA = { "12-1": [0.052, 23.9, "980323"], "12-2": [0.084, 43.9, "980340"], "12-3": [0.122, 82.9, "1399853", "980366"], "57-1": [0.247, 109.9, "1749714"], "57-2": [0.426, 234.9, "1749722"], "57-3": [0.597, 294.9, "1749730"] };
  var REF_PENTE = { 12: 210, 16: 285, 19: 320, 57: 1000 }, NF = { 1: "monofásico", 2: "bifásico", 3: "trifásico" };
  function tipoPente(id, n, f) {
    var cat = "pente_fase_" + n + "p", v = vFonte([cat], null), q = PENTE_LOJA[n + "-" + f], vals = { Polos: n, Fases: f, Comprimento: cotaM(cat, "comprimento_mm"), Passo: cotaM(cat, "passo_mm"), Espessura: cotaM(cat, "espessura_mm"), Codigo_fabricante: "S" + f + "F" + REF_PENTE[n] + "B" };
    Object.keys(v).forEach(function (k) { vals[k] = v[k]; });
    if (q) {
      vals.Peso_kg = q[0]; vals.Fonte_propriedades = "Ficha técnica Steck FT-04/03, p. 8; material, tensão e peso: " + LJ + q[2] + ", 28/12/2026"; vals.Preco_unitario = q[1]; vals.Fonte_preco = LJ + (q[3] || q[2]); vals.Data_preco = "28/12/2026";
      vals.Peca_catalogo = "ELE-PENTE-" + vals.Codigo_fabricante; vals.Preco_provisorio = true; vals.Motivo_preco = "preço de uma loja só, conferir; é o material, sem a montagem";
    }
    return tipo(id, "Barramento pente (fase) " + n + " polos" + (id === n + "p" ? "" : ", " + NF[f]), vals, [cat]);
  }
  var tiposPente = [12, 16, 19, 57].map(function (n) { return tipoPente(n + "p", n, 3); });   /* os quatro de sempre: o trifásico, o da foto */
  [1, 2].forEach(function (f) { [12, 16, 19, 57].forEach(function (n) { tiposPente.push(tipoPente(n + "p-" + f + "f", n, f)); }); });
  var famPente = def({
    id: "ele-barramento-pente", nome: "Barramento pente (fase)", ids: ["pente_fase_12p", "pente_fase_16p", "pente_fase_19p", "pente_fase_57p"],
    descricao: "Barramento pente de fase, 80 A, com 12, 16, 19 ou 57 polos (passo de 17,7 mm), monofásico, bifásico ou trifásico: perfil isolante cinza com um canal por fase, a barra de cobre dentro de cada canal e o dente que dobra até o alinhamento dos bornes de cima dos disjuntores (o primeiro dente é da fase 1, o segundo da fase 2, e repete). Substitui os fios de ligação entre disjuntores. Dente sem disjuntor leva o protetor isolante. Origem: no meio do comprimento, na face de onde os dentes saem; os dentes descem.",
    parametros: [Pf("Polos", "inteiro", 12, "Elétrica", "Número de polos (dentes)"), Pf("Fases", "inteiro", 3, "Elétrica", "1 monofásico, 2 bifásico ou 3 trifásico: um canal por fase"), Pf("Corrente_A", "numero", 80, "Elétrica", "Corrente do barramento (A) — ficha"),
      Pf("Comprimento", "comprimento", 0.21, "Dimensões", "Comprimento — catálogo"), Pf("Passo", "comprimento", 0.0177, "Dimensões", "Passo entre os dentes — catálogo (com 19 polos ele encolhe para caber nos 321 mm da ficha)"),
      Pf("Espessura", "comprimento", 0.0015, "Dimensões", "Espessura do cobre (usual — a ficha não publica)"), Pf("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso à face de onde os dentes saem", "instancia"),
      Pf("Material_corpo", "texto", "Cobre, com capa de termoplástico autoextinguível cinza", "Propriedades", "Materiais (varejo)"), Pf("Tensao", "texto", "440 V", "Propriedades", "Tensão de uso (gravação da peça e varejo)"),
      Pf("Peso_kg", "numero", 0, "Propriedades", "Peso (kg), do varejo; 0 = sem fonte, e a soma de peso acusa a falta"), Pf("Fonte_propriedades", "texto", "Ficha técnica Steck FT-04/03, p. 8", "Propriedades", "Documento e página de onde saíram as propriedades")].concat(paramsPreco(), paramFonte()),
    tipos: tiposPente,
    gerar: function (c, v) {
      var E = dep("EleFoto", "elefoto.js"), n = faixa(Math.round(num(v.Polos, 12)), 1, 80), L = faixa(num(v.Comprimento, 0.21), 0.02, 3), m = /F(\d+)B$/.exec(txt(v.Codigo_fabricante)); if (!E) throw new Error("a malha da peça (js/elefoto.js) não carregou");
      E.naCena(c, "ele_pente", { f: faixa(Math.round(num(v.Fases, 3)), 1, 3), n: n, L: L, p: num(v.Passo, 0.0177), e: faixa(num(v.Espessura, 0.0015), 0.0005, 0.00165), ref: m ? +m[1] : 0 }, { y: num(v.Altura_montagem, 1.5) });
    }
  });
  var catTrilho = "trilho_din_35";
  var famTrilho = def({
    id: "ele-trilho-din", nome: "Trilho DIN 35 mm", ids: [catTrilho],
    descricao: "Trilho DIN 35 × 7,5 mm (perfil chapéu, aço zincado) com as fendas de fixação. O comprimento é da instância (a barra do catálogo tem 2 m). Origem: no centro do trilho, na face de baixo; o chapéu sobe para +Z.",
    parametros: [Pf("Largura_perfil", "comprimento", cotaM(catTrilho, "largura_mm"), "Dimensões", "Largura do perfil — catálogo"), Pf("Altura_perfil", "comprimento", cotaM(catTrilho, "altura_mm"), "Dimensões", "Altura do chapéu (7,5 mm: da norma de perfil, não lida)"),
      Pf("Espessura", "comprimento", cotaM(catTrilho, "espessura_mm"), "Dimensões", "Espessura da chapa (usual — conferir)"), Pf("Comprimento", "comprimento", 0.30, "Dimensões", "Comprimento do trecho", "instancia"),
      Pf("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro do trilho", "instancia")].concat(paramFonte()),
    tipos: [tipo("t35", "Trilho DIN 35 × 7,5 (aço zincado)", Object.assign({ Largura_perfil: cotaM(catTrilho, "largura_mm"), Altura_perfil: cotaM(catTrilho, "altura_mm"), Espessura: cotaM(catTrilho, "espessura_mm") }, vFonte([catTrilho], null)), [catTrilho])],
    gerar: function (c, v) { c.grupo(0, num(v.Altura_montagem, 1.5), 0, 0, function (g) { G.trilho(g, { L: Math.max(0.05, num(v.Comprimento, 0.3)), esp: num(v.Espessura, 0.001), w: num(v.Largura_perfil, 0.035), h: num(v.Altura_perfil, 0.0075) }); }); }
  });
  /* PROPRIEDADES DO QUADRO E DAS BARRAS (28/12/2026): a mesma regra dos dispositivos — só o que a ficha do produto diz, com a página; vazio = a ficha não traz */
  var PROP_QD = [["Norma", "norma"], ["Grau_protecao", "grau_protecao"], ["Barramento_A", "barramento_A"], ["Tensao", "tensao"], ["Tensao_impulso_kV", "tensao_impulso_kV"], ["Interrupcao", "interrupcao"], ["Temperatura", "temperatura"], ["Entradas", "entradas"], ["Montagem", "montagem"], ["Fonte_propriedades", "fonte"]];
  function paramsPropQuadro(peso) {
    var G2 = "Propriedades físicas", S = " (vazio = a ficha lida não traz)";
    return [Pf("Material_corpo", "texto", "", G2, "Material e cor do corpo" + S), Pf("Norma", "texto", "", G2, "Normas do produto na ficha" + S), Pf("Grau_protecao", "texto", "", G2, "Grau de proteção" + S), Pf("Barramento_A", "numero", 0, G2, "Corrente do barramento de neutro e terra (A; 0 = a ficha lida não traz)"),
      Pf("Tensao", "texto", "", G2, "Tensão de operação e de isolamento" + S), Pf("Tensao_impulso_kV", "numero", 0, G2, "Tensão suportável de impulso Uimp (kV; 0 = a ficha lida não traz)"), Pf("Interrupcao", "texto", "", G2, "Corrente condicional de curto-circuito" + S), Pf("Temperatura", "texto", "", G2, "Temperatura de uso" + S),
      Pf("Entradas", "texto", "", G2, "Entradas de eletroduto" + S), Pf("Montagem", "texto", "", G2, "Como se instala, segundo a ficha" + S), Pf("Peso_kg", "numero", 0, G2, peso), Pf("Fonte_propriedades", "texto", "", G2, "Documento e página de onde saíram as propriedades"), Pf("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")];
  }
  function propsQuadro(cat, n) {
    var it = item(cat), q = it.propriedades, o = { Material_corpo: txt(it.aparencia && it.aparencia.material) }; if (!q) return o;
    PROP_QD.forEach(function (d) { if (q[d[1]] != null) o[d[0]] = q[d[1]]; });
    if (q.codigo) o.Codigo_fabricante = q.codigo; if (q.peso_kg && q.peso_kg[n] > 0) o.Peso_kg = q.peso_kg[n]; return o;
  }
  function tiposBarra(cor) {
    return [8, 12, 24, 36].map(function (n) {
      var cat = "barra_nt_" + n, vals = junta({ Disjuntores: n, Comprimento: cotaM(cat, "comprimento_mm"), Altura_barra: cotaM(cat, "altura_barra_mm"), Espessura_barra: cotaM(cat, "espessura_barra_mm"), Furo_grande: cotaM(cat, "furo_grande_mm"), Furo_pequeno: cotaM(cat, "furo_pequeno_mm") },
        vFonte([cat], null), propsQuadro(cat, n));
      return tipo("d" + n, "Barramento de " + cor + " para quadro de " + n + " disjuntores", vals, [cat]);
    });
  }
  function defBarra(id, nome, cor, ids) {
    return def({
      id: id, nome: nome, ids: ids,
      descricao: nome + " do kit do quadro (Wavin): barra de latão de 9,6 × 6,3 mm com os furos de 3,3 mm, os dois maiores de 5,5 mm e um parafuso para cada um, no comprimento do catálogo para o quadro de 8, 12, 24 ou 36 disjuntores. O suporte isolante das pontas sai " + (cor === "azul" ? "AZUL (neutro)" : "VERDE (terra)") + ", a cor que a NBR 5410 dá à função; no kit ele vem sem cor e é o adesivo que identifica. Origem: no centro da barra, no fundo; os parafusos saem para +Z.",
      parametros: [Pf("Disjuntores", "inteiro", 12, "Dimensões", "Quadro a que a barra serve (8, 12, 24 ou 36 disjuntores)"), Pf("Comprimento", "comprimento", 0.077, "Dimensões", "Comprimento da barra — catálogo"),
        Pf("Altura_barra", "comprimento", 0.0096, "Dimensões", "Altura da face dos furos — catálogo"), Pf("Espessura_barra", "comprimento", 0.0063, "Dimensões", "Espessura da barra — catálogo"),
        Pf("Furo_grande", "comprimento", 0.0055, "Dimensões", "Diâmetro dos dois furos grandes — catálogo"), Pf("Furo_pequeno", "comprimento", 0.0033, "Dimensões", "Diâmetro dos furos pequenos — catálogo"),
        Pf("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro da barra", "instancia")].concat(paramsPropQuadro("Peso de uma barra (kg): metade do kit da ficha, que traz as duas; 0 = sem peso publicado"), paramFonte()),
      tipos: tiposBarra(cor === "azul" ? "neutro" : "terra"),
      gerar: function (c, v) { c.grupo(0, num(v.Altura_montagem, 1.5), 0, 0, function (g) { G.barraNT(g, { L: num(v.Comprimento, 0.077), B: num(v.Altura_barra, 0.0096), C: num(v.Espessura_barra, 0.0063), D: num(v.Furo_grande, 0.0055), E: num(v.Furo_pequeno, 0.0033), cor: cor, nivel: 0 }); }); }
    });
  }
  var famBN = defBarra("ele-barramento-neutro", "Barramento de neutro", "azul", ["barra_nt_8", "barra_nt_12", "barra_nt_24", "barra_nt_36"]);
  var famBT = defBarra("ele-barramento-terra", "Barramento de terra", "verde", ["barra_nt_8", "barra_nt_12", "barra_nt_24", "barra_nt_36"]);

  /* =====================================================================
   * 5. QUADRO DE DISTRIBUIÇÃO MONTADO PELO PROJETO
   * ===================================================================== */
  var P17 = G.P17;
  var PADROES = [6, 12, 18, 24, 36];
  var CAP_PADRAO = { 6: [1, 6], 12: [1, 12], 18: [1, 18], 24: [2, 12], 36: [3, 12] };   /* [fileiras, módulos por fileira] do produto. ⚠ O de 18 tem UMA fileira de 18 (catálogo WEG, p. 5); até 28/12/2026 era montado em duas de 9 na mesma caixa */
  var CAP_CHAPA = { 18: [2, 9] };   /* o de chapa não tem ficha: continua na divisão usual */
  function capDe(n, metal) { return (metal && CAP_CHAPA[n]) || CAP_PADRAO[n]; }
  var CAT_PVC = { 6: "quadro_pvc_embutir_6din", 12: "quadro_pvc_embutir_12din", 18: "quadro_pvc_embutir_18din", 24: "quadro_pvc_embutir_24din", 36: "quadro_pvc_embutir_36din" };
  var CAT_BARRA = { 8: "barra_nt_8", 12: "barra_nt_12", 24: "barra_nt_24", 36: "barra_nt_36" };
  function barraDe(mod) { return CAT_BARRA[mod <= 8 ? 8 : (mod <= 12 ? 12 : (mod <= 24 ? 24 : 36))]; }
  /* as medidas de um dispositivo DIN do catálogo (metros) */
  function dimDisj(polos, In) {
    var geral = In > 63, cat = geral ? "disj_geral_80_125a_steck" : "disj_mini_" + polos + "p_steck";
    var d = { Ht: cotaM(cat, "altura_mm"), Dt: cotaM(cat, "profundidade_mm"), Dc: cotaM(cat, "profundidade_corpo_mm"), Hf: cotaM(cat, "altura_frontal_mm"), curva: "C", kA: item(cat).eletrico.Icn_kA };
    if (geral) { d.W = cotaM(cat, "largura_" + polos + "p_mm"); d.modulos = Math.ceil(d.W / P17 - 1e-9); }
    else d.modulos = polos;
    return d;
  }
  function dimDr(polos) { var cat = "idr_" + polos + "p_30ma_steck", e = item(cat).eletrico; return { Ht: cotaM(cat, "altura_mm"), Dt: cotaM(cat, "profundidade_mm"), Dc: cotaM(cat, "profundidade_corpo_mm"), Hf: cotaM(cat, "altura_frontal_mm"), kA: e.Inc_kA, sens: e.IDn_mA, modulos: polos }; }
  function dimDps(kA) { var cat = "dps_classe2_1p_steck", e = item(cat).eletrico, i = Math.max(0, e.Imax_kA.indexOf(kA)); return { Ht: cotaM(cat, "altura_mm"), Dt: cotaM(cat, "profundidade_mm"), Dc: cotaM(cat, "profundidade_corpo_mm"), Hf: cotaM(cat, "altura_face_mm"), uc: e.Uc_V, inom: e.In_kA[i], up: e.Up_kV[i], modulos: 1 }; }
  function lerProjeto(p) {
    if (p && typeof p === "object") return p;
    if (typeof p === "string" && p) { try { var o = JSON.parse(p); return o && typeof o === "object" ? o : null; } catch (e) { return null; } }
    return null;
  }
  function tipoIdDisj(polos, In) { if (In > 63) return "g" + polos + "p-" + In; return polos + "p-c" + In; }
  /* monta a lista de itens na ordem da fileira.
     projeto: o Projeto_eletrico (objeto ou JSON) — { circuitos:[{id, nome, tipo, polos, disjuntor, dr}], drs:[{id, In, polos, circuitos}], dps:{quantidade, in_kA}|null, geral:{In, polos} };
     opc: { capacidade (módulos), fileiras, capFileira, disjuntores (sem projeto: quantos 1P) } — sem `capacidade`, o menor quadro padrão (6/12/18/24/36) que cabe.
     Resultado: { itens, usados, capacidade, fileiras, capFileira, reserva, excedeu, avisos, temProjeto } — itens: { ordem, tipo: geral|dps|dr|disj|reserva, famId, tipoId, polos, In,
     modulos, fileira, coluna, rotulo, etiqueta, circuito, dr, dim } */
  function montarQuadro(projeto, opc) {
    opc = opc || {};
    var pj = lerProjeto(projeto), avisos = [], seq = [];
    function dispositivo(tipoK, famId, tipoId, polos, In, dim, rot, et, circ, dr) {
      return { tipo: tipoK, famId: famId, tipoId: tipoId, polos: polos, In: In, modulos: dim.modulos, rotulo: rot, etiqueta: et, circuito: circ || null, dr: dr || null, dim: dim };
    }
    if (pj && (arr(pj.circuitos).length || pj.geral || arr(pj.drs).length)) {
      var porId = {}; arr(pj.circuitos).forEach(function (cc) { porId[String(cc.id)] = cc; });
      var feitos = {};
      function addCirc(cc, drId) {
        if (!cc || feitos[cc.id]) return; feitos[cc.id] = 1;
        var polos = Math.max(1, Math.min(4, Math.round(num(cc.polos, 1)))), In = num(cc.disjuntor, 0), In2 = In;
        if (!(In > 0)) { avisos.push(cc.id + ": sem corrente de disjuntor no projeto — desenhado 1P sem marca."); seq.push(dispositivo("disj", "ele-disjuntor", null, polos, null, dimDisj(polos, 16), "", cc.id, cc.id, drId)); return; }
        if (In2 < 6) In2 = 6;
        if (IN_DISJ.indexOf(In2) < 0 && In2 <= 63) { var melhor = 63; IN_DISJ.forEach(function (x) { if (x >= In2 && x < melhor) melhor = x; }); avisos.push(cc.id + ": disjuntor de " + In + " A fora da série do catálogo — desenhado como " + melhor + " A."); In2 = melhor; }
        if (In > 125) { avisos.push(cc.id + ": disjuntor de " + In + " A passa de 125 A (maior do catálogo) — desenhado como 125 A."); In2 = 125; }
        else if (In > 63 && IN_GERAL.indexOf(In) < 0) { In2 = In <= 80 ? 80 : (In <= 100 ? 100 : 125); }
        seq.push(dispositivo("disj", "ele-disjuntor", tipoIdDisj(polos, In2), polos, In2, dimDisj(polos, In2), In2 > 63 ? String(In2) : "C" + In2, cc.id, cc.id, drId));
      }
      if (pj.geral && num(pj.geral.In, 0) > 0) {
        var pg = Math.max(1, Math.min(4, Math.round(num(pj.geral.polos, 1)))), Ig = num(pj.geral.In, 0), Ig2 = Ig;
        if (Ig > 125) { avisos.push("Geral de " + Ig + " A passa de 125 A (maior do catálogo) — desenhado como 125 A."); Ig2 = 125; }
        else if (Ig > 63) Ig2 = Ig <= 80 ? 80 : (Ig <= 100 ? 100 : 125);
        else if (Ig < 6) Ig2 = 6;
        else if (IN_DISJ.indexOf(Ig2) < 0) { var mg = 63; IN_DISJ.forEach(function (x) { if (x >= Ig2 && x < mg) mg = x; }); Ig2 = mg; }
        seq.push(dispositivo("geral", "ele-disjuntor", tipoIdDisj(pg, Ig2), pg, Ig2, dimDisj(pg, Ig2), Ig2 > 63 ? String(Ig2) : "C" + Ig2, "G", null, null));
      }
      if (pj.dps && num(pj.dps.quantidade, 0) > 0) {
        var kA = num(pj.dps.in_kA, 20) >= 40 ? 40 : 20;
        var cl = pj.dps.classe === "I" ? "I" : "II";
        if (cl === "I") avisos.push("DPS classe I desenhado com o corpo do DPS do catálogo (classe II): escolha o produto classe I e confira a largura.");
        for (var q = 0; q < Math.round(pj.dps.quantidade); q++) seq.push(dispositivo("dps", "ele-dps", "1p-" + kA + "ka", 1, kA, dimDps(kA), cl, "DPS", null, null));
      }
      arr(pj.drs).forEach(function (g) {
        var pd = num(g.polos, 2) >= 4 ? 4 : 2, Id = num(g.In, 0), Id2 = [25, 40, 63].filter(function (x) { return x >= Id; })[0] || 63;
        if (!(Id > 0)) avisos.push(g.id + ": sem corrente no projeto — desenhado 25 A.");
        else if (Id2 !== Id) avisos.push(g.id + ": DR de " + Id + " A fora da série do catálogo (25/40/63) — desenhado como " + Id2 + " A.");
        seq.push(dispositivo("dr", "ele-dr", pd + "p-" + (Id > 0 ? Id2 : 25), pd, Id > 0 ? Id2 : 25, dimDr(pd), (Id > 0 ? Id2 : 25) + "A", g.id, null, null));
        arr(g.circuitos).forEach(function (cid) { addCirc(porId[String(cid)], g.id); });
      });
      arr(pj.circuitos).forEach(function (cc) { addCirc(cc, null); });
    } else {
      var nd = Math.max(0, Math.round(num(opc.disjuntores, num(opc.capacidade, 0))));
      for (var i = 0; i < nd; i++) seq.push(dispositivo("disj", "ele-disjuntor", null, 1, null, dimDisj(1, 16), "", "", null, null));
    }
    /* capacidade e a fileira */
    var capFil, filas;
    function cabe(capRow, rows) {   /* simula a colocação (sem cruzar o fim da fileira) e devolve { ult, sobras } */
      var m = 0, ult = 0;
      seq.forEach(function (it) { var col = m % capRow; if (col + it.modulos > capRow) m += capRow - col; m += it.modulos; ult = m; });
      return { fim: ult, ok: ult <= capRow * rows };
    }
    if (num(opc.capacidade, 0) > 0) {
      capFil = num(opc.capFileira, 0) > 0 ? Math.round(opc.capFileira) : (CAP_PADRAO[opc.capacidade] ? CAP_PADRAO[opc.capacidade][1] : Math.min(12, Math.round(opc.capacidade)));
      filas = num(opc.fileiras, 0) > 0 ? Math.round(opc.fileiras) : Math.max(1, Math.ceil(opc.capacidade / capFil));
    } else {
      var ach = null;
      PADROES.forEach(function (n) { if (!ach && cabe(CAP_PADRAO[n][1], CAP_PADRAO[n][0]).ok) ach = n; });
      if (ach) { capFil = CAP_PADRAO[ach][1]; filas = CAP_PADRAO[ach][0]; }
      else { capFil = 12; filas = 3; while (!cabe(capFil, filas).ok && filas < 8) filas++; }
    }
    var capTotal = capFil * filas, m = 0, itens = [], excedeu = 0, usados = 0;
    seq.forEach(function (it) {
      var col = m % capFil;
      if (col + it.modulos > capFil) { var sobra = capFil - col; for (var s = 0; s < sobra && m < capTotal; s++) { itens.push(reserva(m, capFil, true)); m++; } col = 0; }
      if (m + it.modulos > capTotal) { excedeu += it.modulos; return; }
      var o = copia({ tipo: it.tipo, famId: it.famId, tipoId: it.tipoId, polos: it.polos, In: it.In, modulos: it.modulos, rotulo: it.rotulo, etiqueta: it.etiqueta, circuito: it.circuito, dr: it.dr, dim: it.dim });
      o.fileira = Math.floor(m / capFil); o.coluna = m % capFil; itens.push(o); m += it.modulos; usados += it.modulos;
    });
    while (m < capTotal) { itens.push(reserva(m, capFil, false)); m++; }
    function reserva(mm, cf, sobra) { return { tipo: "reserva", famId: "", tipoId: null, polos: 0, In: null, modulos: 1, rotulo: "", etiqueta: "", circuito: null, dr: null, fileira: Math.floor(mm / cf), coluna: mm % cf, sobra: !!sobra, dim: { Ht: 0.08, Dt: 0.073, Dc: 0.039, Hf: 0.0448, modulos: 1 } }; }
    if (excedeu) avisos.push("O quadro de " + capTotal + " módulos não comporta o projeto: faltam " + excedeu + " módulo(s) — escolha um quadro maior.");
    itens.forEach(function (it, i) { it.ordem = i; });
    return { itens: itens, usados: usados, capacidade: capTotal, fileiras: filas, capFileira: capFil, reserva: itens.filter(function (x) { return x.tipo === "reserva"; }).length, excedeu: excedeu, avisos: avisos, temProjeto: !!(pj && (arr(pj.circuitos).length || pj.geral)) };
  }

  /* o que o diagrama da porta escreve, na ordem do trilho: os MESMOS dados do projeto gravado (sem projeto, nada é escrito) */
  function diagramaDe(projeto, mont) {
    var pj = lerProjeto(projeto); if (!pj || !mont.temProjeto) return null;
    var por = {}; arr(pj.circuitos).forEach(function (cc) { por[String(cc.id)] = cc; });
    var linhas = [];
    mont.itens.forEach(function (it) {
      var cc = it.tipo === "disj" ? por[String(it.circuito)] : null; if (!cc) return;
      var nome = txt(cc.nome).replace(/\s*\([^)]*(ponto dedicado|decisão RA)[^)]*\)/gi, "");
      linhas.push({ id: String(cc.id), rotulo: it.rotulo || "?", secao: num(cc.secao, 0) > 0 ? String(cc.secao).replace(".", ",") : "", nome: nome, dr: it.dr ? String(it.dr) : "", fileira: it.fileira });
    });
    var g = pj.geral && num(pj.geral.In, 0) > 0 ? " - GERAL " + pj.geral.In + "A" : "";
    return { titulo: "DIAGRAMA DO QUADRO" + g + (pj.dps && num(pj.dps.quantidade, 0) > 0 ? " - DPS " + Math.round(pj.dps.quantidade) : ""), linhas: linhas };
  }

  /* fases do barramento: as do disjuntor geral */
  function fasesDe(projeto) { var pj = lerProjeto(projeto), g = pj && pj.geral; return Math.max(1, Math.min(3, Math.round(num(g && g.polos, 1)))); }

  /* os tipos do quadro: PVC de embutir com a forma do produto (12, 24 e 36: Wavin, porta branca em faixa; 6 e 18: WEG, porta fumê que abre para cima) e o metálico, sem ficha
     (medidas usuais do 12 DIN; os outros derivados dele) */
  var MODELO = { 6: "janela", 18: "janela" }, FRENTE_PASSA = 0.024;   /* quanto a frente Wavin passa da caixa de cada lado: lido no desenho em escala (p. 6), a ficha não cota */
  function tipoQuadro(n, metal, embutir) {   /* embutir (só com metal): o metálico de EMBUTIR (revisão M2, 07/11/2026): a SINAPI orça quadro de aço de embutir; o corpo é o do de sobrepor + a aba */
    var cat = CAT_PVC[n], cm = "quadro_metal_sobrepor_12din", fr = capDe(n, metal)[0], cap = capDe(n, metal)[1], cb = CAT_BARRA[n <= 8 ? 8 : (n <= 12 ? 12 : (n <= 24 ? 24 : 36))];
    var vals, ids;
    if (!metal) {
      ids = [cat, barraDe(n)];
      vals = { Material_quadro: "pvc", Instalacao: "embutir", Corrente: "", Disjuntores: n, Fileiras: fr, Modulos_fileira: cap, Largura: cotaM(cat, "largura_mm"), Altura: cotaM(cat, "altura_mm"), Profundidade: cotaM(cat, "profundidade_mm"),
        Aba: cotaOr(cat, "aba_frontal_mm", 22), Moldura: MODELO[n] ? cotaM(cat, "moldura_mm") : FRENTE_PASSA, Modelo: MODELO[n] || "faixa", Porta: MODELO[n] ? "fumê" : "branca", Parede: 0.0025, Material: G.MAT.QUADRO_PVC };
    } else {
      ids = [cm, cat, barraDe(n)];
      var L = n === 12 ? cotaMM(cm, "largura_mm") : Math.round((cap * 17.7 + (cotaMM(cm, "largura_mm") - 12 * 17.7)) * 2) / 2;
      var A = n === 12 ? cotaMM(cm, "altura_mm") : cotaMM(cm, "altura_mm") + (fr - 1) * 115;
      vals = { Material_quadro: "aco", Instalacao: embutir ? "embutir" : "sobrepor", Corrente: "100A", Disjuntores: n, Fileiras: fr, Modulos_fileira: cap, Largura: L / 1000, Altura: A / 1000, Profundidade: cotaM(cm, "profundidade_mm"), Aba: embutir ? 0.022 : 0, Moldura: embutir ? 0.022 : 0, Modelo: "chapa", Porta: "branca", Parede: cotaM(cm, "chapa_mm"), Material: G.MAT.QUADRO_METAL };
    }
    vals.Barra_N = cotaM(cb, "comprimento_mm"); vals.Barra_T = vals.Barra_N;
    var v = vFonte(ids, null);
    Object.keys(v).forEach(function (k) { vals[k] = v[k]; });
    junta(vals, propsQuadro(metal ? cm : cat, n));
    if (!metal) vals.Cotas_a_conferir = (vals.Cotas_a_conferir ? vals.Cotas_a_conferir + "; " : "") + "Parede: usual, a ficha não publica" + (MODELO[n] ? "; barras de neutro e terra: desenhadas com a seção das do quadro Wavin (a ficha do fabricante só traz as dela por código)" : "; Moldura e altura da porta: medidas no desenho em escala da ficha");
    if (metal) vals.Cotas_a_conferir = (vals.Cotas_a_conferir ? vals.Cotas_a_conferir + "; " : "") + (n === 12 ? "medidas: sem-fonte-conferir (usuais)" : "medidas DERIVADAS do metálico de 12 DIN (largura = módulos × 17,7 + a folga do 12; altura + 115 mm por fileira): sem-fonte-conferir");
    if (metal && embutir) vals.Cotas_a_conferir = (vals.Cotas_a_conferir ? vals.Cotas_a_conferir + "; " : "") + "metálico de EMBUTIR: corpo = o do de sobrepor e moldura de 22 mm — DERIVADO, sem-fonte-conferir (a ficha do metálico é só de sobrepor)";
    return tipo((metal ? (embutir ? "aco-e-" : "aco-s-") : "pvc-") + n, metal ? (embutir ? "Metálico de embutir, " : "Metálico de sobrepor, ") + n + " módulos DIN (chapa pintada, com porta)" : "PVC de embutir, " + n + " módulos DIN (porta " + vals.Porta + ")", vals, ids);
  }
  var tiposQ = []; PADROES.forEach(function (n) { tiposQ.push(tipoQuadro(n, false)); }); PADROES.forEach(function (n) { tiposQ.push(tipoQuadro(n, true)); }); PADROES.forEach(function (n) { tiposQ.push(tipoQuadro(n, true, true)); });
  /* os dados do quadro para a geometria e para a folha: uma leitura só dos parâmetros da família */
  function montagemDe(v) { return montarQuadro(v.Projeto_eletrico, { capacidade: Math.max(1, Math.round(num(v.Disjuntores, 12))), fileiras: Math.max(1, Math.round(num(v.Fileiras, 1))), capFileira: Math.max(1, Math.round(num(v.Modulos_fileira, 12))), disjuntores: Math.round(num(v.Disjuntores, 12)) }); }
  function dadosQuadro(v, mont) {
    var metal = txt(v.Material_quadro) === "aco" || num(v.Aba, 0) <= 0.001 && /sobrepor/.test(txt(v.Instalacao));
    /* projeto salvo antes de 28/12/2026 não tem Modelo nem Moldura: valem os do produto de mesmo material e capacidade */
    var md = txt(v.Modelo).toLowerCase(), nd = Math.round(num(v.Disjuntores, 12)), modelo = metal || /^chapa/.test(md) ? 2 : /^janela/.test(md) || !md && MODELO[nd] ? 1 : 0;
    var emb = txt(v.Instalacao) === "embutir", L = Math.max(0.12, num(v.Largura, 0.381)), A = Math.max(0.12, num(v.Altura, 0.199));
    var sob = !emb && modelo === 2 ? 0 : num(v.Moldura, -1) >= 0 ? v.Moldura : modelo === 2 ? num(v.Aba, 0.022) : modelo === 1 ? 0.006 : FRENTE_PASSA, cb = CAT_BARRA[nd <= 8 ? 8 : nd <= 12 ? 12 : nd <= 24 ? 24 : 36];
    return { modelo: modelo, L: L, A: A, D: Math.max(0.06, num(v.Profundidade, 0.1)), df: modelo === 1 ? Math.max(0.03, num(v.Aba, 0.034)) : num(v.Aba, 0.022), sob: Math.min(sob, L * 0.15, A * 0.15),
      t: Math.min(0.006, Math.max(0.0008, num(v.Parede, 0.0025))), yc: num(v.Altura_montagem, 1.5), rows: Math.max(1, Math.round(num(v.Fileiras, 1))), capRow: Math.max(1, Math.round(num(v.Modulos_fileira, 12))),
      itens: mont.itens, projeto: v.Projeto_eletrico, anilha: /^c[oó]d/i.test(txt(v.Anilhas)) ? "cores" : "amarela", diagrama: diagramaDe(v.Projeto_eletrico, mont), portaAberta: sim(v, "Porta_aberta"), fume: modelo !== 2 && /^fum/i.test(txt(v.Porta)), frente: v.Frente === undefined || sim(v, "Frente"),
      barraN: num(v.Barra_N, 0.077), barraT: num(v.Barra_T, 0.077), secao: { B: cotaM(cb, "altura_barra_mm"), C: cotaM(cb, "espessura_barra_mm"), D: cotaM(cb, "furo_grande_mm"), E: cotaM(cb, "furo_pequeno_mm") }, manipulo: txt(v.Manipulo) === "preto" ? "preto" : "vermelho",
      pente: v.Frente !== undefined && !sim(v, "Frente") && sim(v, "Porta_aberta") && mont.temProjeto ? fasesDe(v.Projeto_eletrico) : 0 };   /* ⚠ só em "ver por dentro" (as duas coisas juntas): com a porta fechada o quadro sem a frente mostra só as peças */
  }
  function ligacoesDoQuadro(v, mont) { return G && G.ligacoes ? G.ligacoes(dadosQuadro(v, mont || montagemDe(v))) : null; }
  var famQuadro = def({
    id: "ele-quadro", nome: "Quadro de distribuição (montado pelo projeto)", categoria: "equipamento_eletrico", mep: "quadro", ids: ["quadro_pvc_embutir_12din", "quadro_metal_sobrepor_12din"],
    conectores: [con("el", "Eletroduto (entrada, por cima)", "0", "Altura_montagem + Altura/2", "Profundidade/2", { x: 0, y: 1, z: 0 })],
    descricao: "Quadro de distribuição com a forma do produto e tudo dentro: a caixa com os discos de eletroduto, as torres do trilho, a frente com a janela de cada fileira, as barras de neutro (azul) e de terra (verde) e a porta. 12, 24 e 36 módulos: PVC Wavin, uma porta branca em faixa por fileira; 6 e 18: PVC WEG, porta fumê que abre para cima; metálico: chapa pintada, sem ficha de fabricante (medidas usuais). Os DISPOSITIVOS são montados pelo PROJETO: lê o Projeto_eletrico gravado pelo js/elecircuitos.js (geral → DPS → DR → disjuntores do DR → circuitos sem DR → reserva com tampa cega), com a etiqueta Cn de cada disjuntor; sem projeto, monta a quantidade de disjuntores 1P do tipo. Mesmos parâmetros do ra-quadro-distribuicao (Material_quadro, Instalacao, Disjuntores, Corrente) e mep.peca quadro: orçamento e eletroduto funcionam igual. Origem: no fundo do quadro (a parede), no meio da largura; a frente em +Z; Altura_montagem = o centro do quadro.",
    parametros: [
      Pf("Material_quadro", "texto", "pvc", "Elétrica", "pvc (de embutir) ou aco (chapa pintada) — o mesmo código do ra-quadro-distribuicao para o orçamento"),
      Pf("Instalacao", "texto", "embutir", "Elétrica", "embutir ou sobrepor"),
      Pf("Disjuntores", "inteiro", 12, "Elétrica", "Capacidade em módulos DIN (de 17,7 mm)"),
      Pf("Corrente", "texto", "", "Elétrica", "Barramento (aço): 100A, 150A"),
      Pf("Fileiras", "inteiro", 1, "Elétrica", "Fileiras de trilho DIN (derivado: altura ÷ 17,7 mm do catálogo)"),
      Pf("Modulos_fileira", "inteiro", 12, "Elétrica", "Módulos por fileira (derivado do catálogo)"),
      Pf("Modelo", "texto", "", "Dimensões", "Forma do produto: faixa (uma porta por fileira), janela (porta que abre para cima) ou chapa. Vazio = pelo material e pela capacidade"),
      Pf("Largura", "comprimento", 0.381, "Dimensões", "Largura EXTERNA (com a aba de embutir) — catálogo"),
      Pf("Altura", "comprimento", 0.199, "Dimensões", "Altura EXTERNA (com a aba de embutir) — catálogo"),
      Pf("Profundidade", "comprimento", 0.1, "Dimensões", "Profundidade — catálogo"),
      Pf("Aba", "comprimento", 0.022, "Dimensões", "Espessura da frente que fica para fora da parede (D da ficha Wavin; no WEG, a profundidade total menos a da caixa); 0 = sobrepor"),
      Pf("Moldura", "comprimento", -1, "Dimensões", "Quanto a frente passa da caixa, de cada lado, e tampa o corte da parede. Negativo = a do modelo"),
      Pf("Parede", "comprimento", 0.0025, "Dimensões", "Espessura da parede/chapa (PVC: usual, a ficha não publica; metálico: catálogo)"),
      Pf("Barra_N", "comprimento", 0.077, "Dimensões", "Comprimento da barra de neutro — catálogo (kit de barramento)"),
      Pf("Barra_T", "comprimento", 0.077, "Dimensões", "Comprimento da barra de terra — catálogo (kit de barramento)"),
      Pf("Material", "material", "plástico branco", "Materiais", "PVC antichama branco; metálico: chapa pintada"),
      Pf("Porta", "texto", "branca", "Materiais", "Porta de PVC: branca ou fumê (a linha Wavin só tem a branca; a WEG tem as duas). A de chapa é sempre fechada"),
      Pf("Manipulo", "texto", "vermelho", "Materiais", "Cor das alavancas dos disjuntores e DR: vermelho (o produto da ficha) ou preto"),
      Pf("Anilhas", "texto", "amarela", "Materiais", "Anilha com o número do circuito em cada fio: amarela (número preto) ou código de cores (cada algarismo numa cor)", "instancia"),
      Pf("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro do quadro", "instancia"),
      Pf("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto de entrada (informativo: o conector usa este DN)", "instancia"),
      Pf("Porta_aberta", "simnao", false, "Abertura", "Porta aberta (para ver os dispositivos) ou fechada, como o projeto abre. No 3D a porta também abre no duplo clique, sem mudar este parâmetro. A caixa envolvente é a do quadro fechado.", "instancia"),
      Pf("Frente", "simnao", true, "Abertura", "Espelho e porta no lugar. Desligado mostra o quadro por dentro: a caixa, o trilho, os dispositivos inteiros e as barras. Só muda o desenho", "instancia"),
      Pf("Projeto_eletrico", "texto", "", "Elétrica", "O projeto elétrico gravado pelo \"Circuitos e quadro\" (JSON); desenha os dispositivos na ordem da fileira. Vazio = só a quantidade de disjuntores.", "instancia")
    ].concat(paramsPropQuadro("Peso do quadro vazio com o kit de barramento (kg), sem os disjuntores; 0 = a ficha lida não traz, e a soma de peso acusa a falta"), paramFonte()),
    tipos: tiposQ,
    gerar: function (c, v) {
      var mont = montagemDe(v);
      mont.avisos.forEach(function (a) { (c.avisos = c.avisos || []).push(a); });
      G.quadro(c, dadosQuadro(v, mont));
    }
  });

  /* =====================================================================
   * 6. SINAPI — só os códigos que JÁ existem (BimInstSinapi, EleTabelas); sem código → pendente
   * ===================================================================== */
  function alturaCaixa(a) {
    var A = { baixa: 0.30, media: 1.30, alta: 2.00 }, melhor = "baixa", d0 = Infinity; a = num(a, 0.30);
    Object.keys(A).forEach(function (k) { var d = Math.abs(A[k] - a); if (d < d0) { d0 = d; melhor = k; } });
    return melhor;
  }
  function pend(motivo) { return { status: "pendente", codigo: "", motivo: motivo }; }
  function porChave(chave, extraFiltro) {
    var BS = dep("BimInstSinapi", "biminstsinapi.js"), L = BS && BS.chaves && BS.chaves[chave];
    if (!L || !L.length) return null;
    var c = L[0];
    if (extraFiltro) { var f = L.filter(extraFiltro)[0]; if (f) c = f; }
    return { status: "ok", codigo: c[0], unidade: c[1], descricao: c[2], chave: chave };
  }
  /* a caixa octogonal 3×3 de PVC é a do corpo de encaixe com anel (Modelo_cod 1); a metálica e a de fundo móvel são 4×4 */
  function octogonal3(v) { return !/^metal/i.test(txt(v && v.Material_caixa)) && Math.round(num(v && v.Modelo_cod, 0)) === 1; }
  function sinapi(famId, v) {
    v = v || {};
    var TB = dep("EleTabelas", "eletabelas.js");
    if (famId === "ele-caixa-4x2" || famId === "ele-caixa-4x4") {
      var mat = /^metal/i.test(txt(v.Material_caixa)) ? "metalica" : "pvc", ap = alturaCaixa(v.Altura_montagem), k = (famId === "ele-caixa-4x2" ? "caixa_4x2" : "caixa_4x4") + "|" + mat + "|" + ap + "|-";
      return porChave(k) || pend("a base de instalações não tem " + k);
    }
    if (famId === "ele-caixa-octogonal") {
      var m2 = /^metal/i.test(txt(v.Material_caixa)) ? "metalica" : "pvc", ap2 = txt(v.Aplicacao) === "forro" ? "forro" : "laje";
      /* ⚠ a 3×3 (Modelo_cod 1) tem composição própria, 91937: até 28/12/2026 ela saía com a da 4×4 (91936), que é outra caixa e outro preço */
      var tm2 = octogonal3(v) ? "3x3" : "-";
      return porChave("caixa_octogonal|" + m2 + "|" + ap2 + "|" + tm2) || pend("a base de instalações não tem a octogonal " + (tm2 === "3x3" ? "3×3 " : "") + m2 + " " + ap2);
    }
    if (famId === "ele-disjuntor") {
      var p = Math.round(num(v.Polos, 1)), In = num(v.Corrente_A, 0);
      if (!TB) return pend("EleTabelas não carregou");
      if (In < 10) return pend("a SINAPI MG 06/2026 não tem disjuntor DIN de " + In + " A (a série começa em 10 A) — nunca o parecido");
      var d = TB.disjuntorCodigo(p, In);
      if (!d) return pend("acima do maior disjuntor da SINAPI");
      return d.provisorio ? { status: "provisorio", codigo: d.codigo, motivo: d.motivo } : { status: "ok", codigo: d.codigo, unidade: "UN" };
    }
    if (famId === "ele-dr") {
      var pd = Math.round(num(v.Polos, 2)), Id = num(v.Corrente_A, 0), cod = TB && TB.SINAPI.dr[pd] && TB.SINAPI.dr[pd][Id];
      return cod ? { status: "ok", codigo: cod, unidade: "UN" } : pend("a SINAPI MG 06/2026 não tem DR " + pd + "P " + Id + " A (30 mA tipo AC)");
    }
    if (famId === "ele-dps") {
      if (num(v.Imax_kA, 20) !== 20) return pend("a composição SINAPI do DPS é de 20 kA; o de " + num(v.Imax_kA, 0) + " kA não tem código — nunca o parecido");
      return TB ? { status: "ok", codigo: TB.SINAPI.dps, unidade: "UN", motivo: "DPS 20 kA, 175 V ou 275 V, 1 polo" } : pend("EleTabelas não carregou");
    }
    if (famId === "ele-quadro") {
      var n = Math.round(num(v.Disjuntores, 0)), ch = "quadro|" + txt(v.Material_quadro) + "|" + txt(v.Instalacao) + "|" + n;
      return porChave(ch, function (c) { return !txt(v.Corrente) || !c[3] || c[3].corrente === txt(v.Corrente); }) || pend("a SINAPI MG 06/2026 não tem o quadro " + txt(v.Material_quadro) + " " + txt(v.Instalacao) + " de " + n + " módulos");
    }
    if (famId === "ele-placa-4x2" || famId === "ele-placa-4x4") {
      var kp = famId.slice(10), cp = COMP_PL[kp]; if (Math.round(num(v.Postos, 0)) === cp.n) return { status: "ok", codigo: cp[alturaCaixa(v.Altura_montagem)], unidade: "UN" };
      return pend("a SINAPI só tem a composição da placa " + (kp === "4x2" ? "4×2 de 3 postos" : "4×4 de 6 postos") + ", com suporte e instalação" + (num(v.Preco_unitario, 0) > 0 ? "; aqui entra o material (" + txt(v.Fonte_preco) + ")" : " — nunca a parecida"));
    }
    if (famId === "ele-tampa-octogonal") return pend("a tampa avulsa não tem composição nem insumo SINAPI");
    return pend("sem composição SINAPI nas bases carregadas para " + famId);
  }

  /* o registro: entra na biblioteca (FamiliasMob → FamiliasRA) e fica o rótulo da cor na miniatura */
  var COR_MINI = { "pvc amarelo caixa": "#ded028", "pvc preto da caixa": "#2c2b31", "pvc laranja reforçado": "#e8731a", "aço galvanizado estampado": "#b9bec4", "plástico branco": "#f3f3f0", "chapa pintada": "#dadada", "acrílico": "#e4eef2", "acrílico translúcido": "#e4eef2", "plástico cinza din": "#d8d8d8",
    "plástico cinza quente din": "#d5d0cd", "plástico branco din": "#ebecee", "plástico vermelho din": "#f0434c", "visor cinza din": "#9c9c9c", "plástico verde da caixa": "#0d4a22",   /* os tons da face iluminada da foto (js/elefotodin.js TOM) */
    "manípulo preto": "#141414", "manípulo vermelho": "#c82f34", "cobre": "#b87333", "cobre do pente": "#e8a887", "latão borne": "#d6b044", "isolação azul": "#1f5fb4", "isolação verde-amarela": "#4fa02a", "isolação preta": "#1c1c1e", "isolação vermelha": "#c0282d",
    "isolação verde": "#2e9e3e", "anilha amarela": "#f0c419", "anilha preta": "#222224", "anilha marrom": "#7a4a24", "anilha vermelha": "#c62828", "anilha laranja": "#ec7a1c", "anilha verde": "#2e8b3a", "anilha azul": "#2458b8", "anilha violeta": "#7a3fa0", "anilha cinza": "#9a9da1", "anilha branca": "#f2f2ee",
    "terminal branco": "#f1f1ed", "terminal cinza": "#8b9095", "terminal vermelho": "#d0312d", "terminal preto": "#232326", "terminal azul": "#2f6fd0", "terminal amarelo": "#f2cf2a", "isolação branca": "#eeeeea", "isolação cinza": "#8a8d90", "policarbonato fumê": "#4a545c", "policarbonato fumê escuro": "#3a3a3c", "botão de teste amarelo": "#f2c400", "indicador dps verde": "#73b588",
    "alumínio natural da peça": "#b9bdc1", "aço pintado branco": "#f2f2f0", "difusor leitoso": "#fafaf8", "acrílico leitoso cinza": "#c9cdcb", "alumínio facetado do refletor": "#e2e4e6", "acrílico amarelo do led": "#f0eba5", "acrílico amarelo vivo do led": "#f3e23a", "acrílico creme do led": "#e4e1bc", "plástico laranja da presilha": "#da8f54", "plástico metalizado do farol": "#d3d6d9",
    "plástico branco azulado": "#ebf0f5", "plástico cinza da marca": "#8d8f92", "alumínio pintado preto": "#2a2929", "vidro fosco da arandela": "#e6eaec", "lente cristal": "#eef4f8" };
  if (FM && FM.CORES) Object.keys(COR_MINI).forEach(function (k) { FM.CORES[k] = COR_MINI[k]; });
  if (FM && FM.registrar) FM.registrar();

  var EleFamilias = {
    ids: function () { return LISTA_ID.slice(); },
    obter: function (id) { return FM.obter(id); },
    montarQuadro: montarQuadro, ligacoesDoQuadro: ligacoesDoQuadro, octogonal3: octogonal3, sinapi: sinapi, lerProjeto: lerProjeto,
    MATERIAIS_COR: COR_MINI, PADROES_QUADRO: PADROES.slice(), CAP_PADRAO: copia(CAP_PADRAO),
    /* aplica o Material_caixa a uma instância: o tipo pvc/metal já traz as cotas */
    tiposDe: function (id) { var f = FM.obter(id); return f ? f.tipos : []; }
  };
  void famCx42; void famCx44; void famOct; void famPl42; void famPl44; void famTampa; void famPiso; void famDisj; void famDr; void famDps; void famPente; void famTrilho; void famBN; void famBT; void famQuadro;
  global.EleFamilias = EleFamilias;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFamilias;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
