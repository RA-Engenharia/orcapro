/* =====================================================================
 * hidfamilias.js — FAMÍLIAS PARAMÉTRICAS (.opfam) DO HIDROSSANITÁRIO, geradas do catálogo
 * (fase 1 do plano: docs/hidro/PLANO-HIDROSSANITARIO.md §3, frente F4).
 *
 * UMA FAMÍLIA POR TIPO DE PRODUTO (bacia, lavatório, registro, caixa sifonada,
 * reservatório…); cada PRODUTO DO CATÁLOGO é um TIPO da família, com fabricante,
 * código, link e página da ficha, pressão e vazão quando o catálogo as dá, e as
 * cotas que o catálogo traz. Os conectores (sistema + DN + posição) seguem o
 * formato do js/familia.js e os sistemas do js/biminst.js (agua_fria, agua_quente,
 * esgoto…). Convenção local (familia.js): origem no PISO, X ao longo da parede,
 * Y para cima, Z para fora da parede.
 *
 * ⚠ REGRAS DESTE ARQUIVO (cada uma existe por um defeito que ela impede):
 *  1. NUNCA número inventado em silêncio. Toda cota que o catálogo não dá — ou que
 *     é só uma LETRA do desenho da ficha (A, B, C… sem legenda em texto) — entra com
 *     valor padrão E fica listada no parâmetro "Conferir" do tipo, no aviso da
 *     família e em HidFamilias.avisosDoTipo(). Sem isso um valor de reserva parece
 *     cota de fabricante e vai para o desenho.
 *  2. Cota lida por letra só vale dentro de uma faixa plausível (a faixa só DESCARTA
 *     leitura duvidosa; nunca cria valor). Fora dela usa-se o padrão e o fato vai
 *     para HidFamilias.problemas() — ex.: tabela da coluna atribuída ao lavatório.
 *  3. DN que o catálogo não dá fica 0 = "o dimensionamento define" (HidES/HidAF).
 *     DN de ramal é valor de norma e vem do HidNormas — não se escreve aqui
 *     (test-hid-sem-numero-magico.js).
 *  4. Peso e UHC NÃO são parâmetros: vêm do motor de norma. Preço e código SINAPI
 *     também não (quantitativo.codigo fica vazio; quem preenche é o orçamento).
 *  5. Posição de conector sem cota no catálogo: na extremidade do corpo e marcada
 *     "a conferir". Onde o catálogo dá a instalação (regras do Deca, pág. 31/68/69/
 *     116) a posição vem dela — eixos convertidos: Deca (x ao longo da parede,
 *     y distância da parede, z altura) → família (x, y = altura, z = para fora).
 *  6. Pset RA_Hidro: os parâmetros do grupo "RA_Hidro" são os que a exportação
 *     deve levar ao IFC (a ligação à exportação é de outra frente).
 * Todo número escrito no código fora de texto leva "hid:ok" (geometria padrão de
 * reserva, nunca valor de norma) — exigência do test-hid-sem-numero-magico.js.
 * ES5, IIFE, sem dependência de DOM.
 * ===================================================================== */
(function (global) {
  "use strict";

  function carregar(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require("./" + arquivo); } catch (e) { return null; } }
    return null;
  }
  var Cat = carregar("HidCatalogo", "hidcatalogo.js");
  var Fam = carregar("Familia", "familia.js");
  var OpF = carregar("OpFormato", "opformato.js");

  function txt(v) { return v == null ? "" : String(v); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function mm(v) { return Math.round(v * 10) / 10000; }                       /* hid:ok mm → m, 0,1 mm */
  function r4(v) { return Math.round(v * 10000) / 10000; }                    /* hid:ok arredondamento */
  var PSET = "RA_Hidro";
  var GRUPO = PSET;
  /* DIREÇÃO DE SAÍDA DO TUBO (papel/dir de cada conector — 27/10/2026, frente 2 "de onde é a entrada e a saída"): vetor unitário em
     coordenadas LOCAIS da família (convenção do js/familia.js: Y para cima, Z para FORA da parede). Ponto de parede → −Z (para dentro da
     parede); ponto de piso → −Y. O motor (js/biminst.js) ainda NÃO lê papel/dir/opcional/bidirecional: a leitura é da frente 1b; o auditor
     tools/hid-auditar-portas.js cobra que todo conector os declare. */
  var DIRS = { parede: [0, 0, -1], piso: [0, -1, 0], cima: [0, 1, 0], esq: [-1, 0, 0], dir: [1, 0, 0], frente: [0, 0, 1] };
  function dv(nome) { var a = DIRS[nome]; return { x: a[0], y: a[1], z: a[2] }; }

  /* ------------------------------------------------ leitores de cota */
  /* letra do desenho da ficha: sem legenda em texto → INTERPRETAÇÃO (a conferir) */
  function L(letra) { return function (it) { var v = it.dim[letra]; return v == null ? null : { v: mm(v), origem: "interpretado", letra: letra, bruto: v }; }; }
  /* cota com nome na legenda do próprio catálogo (ex.: altura_com_tampa_mm) → vale como o catálogo */
  function N(chave) { return function (it) { var v = it.dim[chave]; return v == null ? null : { v: mm(v), origem: "catalogo" }; }; }
  /* número impresso no NOME do produto (ex.: "CORPO CX SIFONADA 100X150XDN50": C x A x DN) */
  function NOME(idx) {
    return function (it) {
      var m = /(\d+(?:[.,]\d+)?)\s*X\s*(\d+(?:[.,]\d+)?)\s*X\s*DN\s*(\d+)/i.exec(it.descricao);
      if (!m) return null;
      return { v: mm(parseFloat(m[idx].replace(",", "."))), origem: "catalogo" };
    };
  }
  function DADO(chave, fator) { return function (it) { var v = it.dados[chave]; return typeof v === "number" ? { v: fator ? mm(v) : v, origem: "catalogo" } : null; }; }
  /* valor da regra de instalação do Deca (pos_mm em mm) → m; sempre "interpretado" quando aplicado a outra marca */
  function regra(cod) { return Cat ? Cat.porCodigo("Deca", cod) : null; }
  function conectorDaRegra(cod, sistema) {
    var r = regra(cod), cs = r ? arr(r.conectores) : [], i;
    for (i = 0; i < cs.length; i++) if (cs[i].sistema === sistema) return cs[i];
    return null;
  }
  function DECA(cod, sistema, eixo) {   /* eixo: "x" | "y" | "z" (do Deca) ou "dn" */
    return function () {
      var c = conectorDaRegra(cod, sistema);
      if (!c) return null;
      if (eixo === "dn") return typeof c.dn === "number" ? { v: c.dn, origem: "interpretado" } : null;
      var p = c.pos_mm || {};
      return { v: mm(typeof p[eixo] === "number" ? p[eixo] : 0), origem: "interpretado" };    /* hid:ok eixo ausente = 0 no catálogo */
    };
  }
  /* QUALIDADE VISUAL 2 (17/10/2026): a coluna suspensa NÃO segue os 200 mm da coluna de piso — o Deca dá a
     posição LATERAL de cada ponto de água em relação ao eixo do esgoto (interno 70 mm, externo 340 mm). O
     parâmetro é o afastamento ENTRE os dois pontos (água fria a +A/2, quente a −A/2): 2 × a lateral. */
  function DECALAT(cod, opcao) { return function () { var r = regra(cod), o = r && r.dados ? r.dados.opcoesLateraisPontoAgua_mm : null, v = o ? o[opcao] : null; return typeof v === "number" ? { v: mm(2 * v), origem: "interpretado" } : null; }; }   /* hid:ok os dois pontos são simétricos ao eixo */
  /* QUALIDADE VISUAL 2 (rodada 2) — CUBA FUNDA: os 160 mm do Deca (pág. 116) são da cuba de APOIO com válvula oculta.
     Na de embutir/sobrepor e na de semi-encaixe a bacia desce abaixo do tampo (Altura_cuba inteira / 0,55 dela, a
     proporção do desenho do js/hidlouca.js) e o ponto caía DENTRO dela (a frente das louças anotou). Lá o ponto fica
     abaixo do fundo + a válvula e o sifão de copo (VALV_SIFAO); a Tabela 3 do Deca dá 205–460 mm por produto Deca — os
     tipos do catálogo são Celite, então o valor sai "interpretado" e a conferir. */
  var APOIO_TAB3 = 0.35;   /* hid:ok Deca p.115 tabela 3: cuba de apoio, ponto de esgoto abaixo do tampo — o maior da classe (reserva da js/marmoraria.js) */
  var VALV_SIFAO = 0.11, SEMI_FUNDO = 0.55, CUBA_H = { def: 0.13, min: 0.08, max: 0.3 };   /* hid:ok geometria (válvula 3 cm + sifão de copo até a saída 8 cm; proporção do desenho; faixa do Altura_cuba) */
  function ESGOTO_CUBA(it) {
    var base = DECADADO(D_CUBA, "esgotoCubaValvulaOculta_abaixoDoTampo_mm")();
    var d = txt(it && it.descricao), mod = /APOIO/i.test(d) ? 0 : (/SEMI/i.test(d) ? 2 : 1);
    /* N23 EMBUTIDO (revisão adversarial, 26/10/2026): os 160 mm da Deca (p.116) são SÓ da cuba de apoio com VÁLVULA OCULTA ("Cuba de apoio
       (exceto cuba com válvula oculta)", dados-fonte/hidro/catalogos/deca-instalacao-loucas.json); a cuba de apoio comum vai pela Tabela 3
       (p.115), o maior da classe — 350 mm (a mesma leitura do js/marmoraria.js REGRA.esgoto.apoio): o sifão alcança o ponto mais alto
       encurtando o tubo, o mais baixo não. Agora que a saída do sifão vai até a parede, a altura importa. */
    if (mod === 0 && !/OCULTA/i.test(d)) { var Mm = carregar("Marmoraria", "marmoraria.js"), ap = Mm && Mm.REGRA && Mm.REGRA.esgoto ? Mm.REGRA.esgoto.apoio : null; return { v: typeof ap === "number" && ap > 0 ? ap : APOIO_TAB3, origem: "interpretado" }; }
    if (!base || mod === 0) return base;
    var hc = it && it.dim ? L("C")(it) : null, h = hc && hc.v >= CUBA_H.min && hc.v <= CUBA_H.max ? hc.v : CUBA_H.def;
    var fundo = mod === 1 ? h : h * SEMI_FUNDO;
    return { v: Math.max(base.v, Math.round((fundo + VALV_SIFAO) * 1000) / 1000), origem: "interpretado" };   /* hid:ok mm */
  }
  /* volume envolvente da válvula de descarga: a caixa da FORMA gerada (base da ficha + o acabamento do modelo do catálogo), no Embutir padrão — a base é a da ficha (90 x 89 x 122),
     o acabamento (placa/botão/alavanca do modelo Hydra) pode passar dela. eixo 0 = largura, 1 = altura, 2 = profundidade */
  function ENV_VD(eixo) {
    return function (it) {
      if (!Lou || !Lou.existe("valvula_descarga")) return null;
      var g = Lou.gerar("valvula_descarga", { W: 0.09, H: 0.089, P: 0.122, emb: 0.05, cod: it ? txt(it.codigo) : "" }, { nivel: 2 });
      if (!g || !g.ok) return null;
      var lo = 1e9, hi = -1e9, k = eixo, i;
      g.partes.forEach(function (p) { for (i = 0; i < p.v.length; i += 3) { lo = Math.min(lo, p.v[i + k]); hi = Math.max(hi, p.v[i + k]); } });
      return { v: Math.round((hi - lo) * 10000) / 10000, origem: "interpretado" };
    };
  }
  function DECADADO(cod, chave) { return function () { var r = regra(cod), v = r && r.dados ? r.dados[chave] : null; return typeof v === "number" ? { v: mm(v), origem: "interpretado" } : null; }; }

  /* ------------------------------------------- especificação dos parâmetros */
  /* ponto do mictório (letra F de água, E de esgoto) sobre a BASE da louça: letra − (D − C), todas da mesma ficha */
  function PONTO_MIC(letra) { return function (it) { var d = it.dim || {}; return typeof d[letra] === "number" && typeof d.D === "number" && typeof d.C === "number" ? { v: mm(d[letra] - (d.D - d.C)), origem: "interpretado" } : null; }; }
  function G(nome, def, faixa, le, desc) { return { nome: nome, tipoDado: "comprimento", def: def, faixa: faixa, le: le, desc: desc, grupo: "Dimensões" }; }
  function I(nome, def, le, desc) { return { nome: nome, tipoDado: "comprimento", def: def, faixa: null, le: le, desc: desc, grupo: "Instalação" }; }
  function DN(nome, le, desc) { return { nome: nome, tipoDado: "numero", def: 0, faixa: null, le: le, desc: (desc || "") + " (mm). 0 = o dimensionamento (HidES/HidAF) define", grupo: GRUPO, ehDN: true }; }
  function DNCAT(f) { return function (it) { var v = f(it); return typeof v === "number" ? { v: v, origem: "catalogo" } : null; }; }
  function DNINT(f) { return function (it) { var v = f(it); return typeof v === "number" ? { v: v, origem: "interpretado" } : null; }; }
  function DNREF(k) {   /* "DN100" / "DN50 / DN40" → o maior */
    return function (it) {
      var s = it.dimReferenciasDN ? txt(it.dimReferenciasDN[k]) : "", re = /DN\s*(\d+)/g, m, mx = null;
      while ((m = re.exec(s))) { var n = parseInt(m[1], 10); if (mx == null || n > mx) mx = n; } /* hid:ok base decimal */
      return mx == null ? null : { v: mx, origem: "catalogo" };
    };
  }
  function conectorCat(role) {   /* conectores[] do catálogo com papel entrada/saída (Amanco caixas) */
    return function (it) {
      var cs = arr(it.conectores), i;
      for (i = 0; i < cs.length; i++) if (txt(cs[i].papel).indexOf(role) === 0 && typeof cs[i].dn === "number") return { v: cs[i].dn, origem: "catalogo" };
      return null;
    };
  }

  /* ---------------------------------------------------------- FAMÍLIAS */
  var D_BACIA_CX = "DECA-INST-BACIA-CAIXA-ACOPLADA", D_BACIA_CV = "DECA-INST-BACIA-CONVENCIONAL", D_LAV_COL = "DECA-INST-LAVATORIO-COM-COLUNA",
      D_LAV_SUSP = "DECA-INST-LAVATORIO-COLUNA-SUSPENSA", D_CUBA = "DECA-INST-CUBA-DE-APOIO", D_VALV = "DECA-INST-VALVULA-DESCARGA-HYDRA";
  var AV_LETRAS = "Cotas lidas pelas LETRAS do desenho da ficha (sem legenda em texto): interpretação a conferir na imagem da página.";
  var AV_CONECTOR = "Posição dos conectores sem cota no catálogo: colocada na extremidade do corpo; conferir.";
  var AV_REGRA = "Posições de instalação = sugestão do catálogo Deca (regras das págs. 68-69/116), aplicadas a qualquer marca: confirmar com o folheto do modelo.";
  var AV_ESQ = "Volume envolvente esquemático (sem cota no catálogo): conferir antes de usar em desenho ou compatibilização.";

  var ESPECS = [
    { id: "hid-bacia-caixa-acoplada", nome: "Bacia sanitária com caixa acoplada", categoria: "loucas", sistemas: ["esgoto", "agua_fria"], tipos: ["bacia_caixa_acoplada"],
      descricao: "Bacia de piso com caixa acoplada. Origem = eixo da saída de esgoto, no piso; a parede fica em Z = −Esgoto_parede.",
      avisos: [AV_LETRAS, AV_REGRA, AV_CONECTOR],
      geo: [
        G("Comprimento", 0.65, [0.4, 0.9], L("A"), "Profundidade em planta (letra A da ficha)"),                    /* hid:ok geometria */
        G("Largura", 0.36, [0.25, 0.5], L("B"), "Largura em planta (letra B)"),                                      /* hid:ok geometria */
        G("Altura_borda", 0.4, [0.3, 0.55], L("C"), "Altura da borda/assento (letra C)"),                            /* hid:ok geometria */
        G("Altura_total", 0.8, [0.6, 1.1], L("D"), "Altura total com a caixa (letra D)"),                            /* hid:ok geometria */
        G("Prof_caixa", 0.2, null, null, "Profundidade da caixa acoplada (o catálogo só dá a caixa em ficha à parte)"), /* hid:ok geometria */
        I("Esgoto_parede", 0, DECA(D_BACIA_CX, "esgoto", "y"), "Eixo do esgoto até a parede acabada"),
        I("Agua_altura", 0, DECA(D_BACIA_CX, "agua_fria", "z"), "Altura do ponto de água sobre o piso"),
        I("Agua_lateral", 0, DECA(D_BACIA_CX, "agua_fria", "x"), "Afastamento lateral do ponto de água ao eixo do esgoto (− = à esquerda)"),
        DN("DN_esgoto", DECA(D_BACIA_CX, "esgoto", "dn"), "DN da saída de esgoto"),
        DN("DN_agua", null, "DN do ponto de água")
      ],
      solidos: [
        { id: "corpo", nome: "Bacia", forma: "caixa", x: "0", y: "0", z: "-Esgoto_parede + Comprimento/2", dx: "Largura", dy: "Altura_borda", dz: "Comprimento", material: "Material" },
        { id: "caixa", nome: "Caixa acoplada", forma: "caixa", x: "0", y: "Altura_borda", z: "-Esgoto_parede + Prof_caixa/2", dx: "Largura", dy: "Altura_total - Altura_borda", dz: "Prof_caixa", material: "Material" }
      ],
      conectores: [
        { id: "esgoto", nome: "Saída de esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "0", papel: "saida", dir: dv("piso"), origemPos: "regra", aConferir: "saída pelo PISO (a família não tem opção de saída pela parede)" },
        { id: "af", nome: "Água fria (caixa)", sistema: "agua_fria", dn: "DN_agua", x: "Agua_lateral", y: "Agua_altura", z: "-Esgoto_parede", papel: "entrada", dir: dv("parede"), origemPos: "regra" }
      ], material: "Louça branca" },

    { id: "hid-bacia-convencional", nome: "Bacia sanitária convencional (válvula de descarga)", categoria: "loucas", sistemas: ["esgoto", "agua_fria"], tipos: ["bacia_convencional"],
      descricao: "Bacia de piso para válvula de descarga ou caixa alta. Origem = eixo da saída de esgoto, no piso; a parede fica em Z = −Esgoto_parede.",
      avisos: [AV_LETRAS, AV_REGRA, AV_CONECTOR],
      geo: [
        G("Comprimento", 0.6, [0.4, 0.9], L("A"), "Profundidade em planta (letra A da ficha)"),                      /* hid:ok geometria */
        G("Largura", 0.36, [0.25, 0.5], L("B"), "Largura em planta (letra B)"),                                      /* hid:ok geometria */
        G("Altura_borda", 0.4, [0.3, 0.55], L("C"), "Altura da borda/assento (letra C)"),                            /* hid:ok geometria */
        I("Esgoto_parede", 0, DECA(D_BACIA_CV, "esgoto", "y"), "Eixo do esgoto até a parede acabada"),
        I("Agua_altura", 0, DECA(D_BACIA_CV, "agua_fria", "z"), "Altura do tubo de ligação sobre o piso"),
        I("Agua_lateral", 0, DECA(D_BACIA_CV, "agua_fria", "x"), "Afastamento lateral do ponto de água ao eixo do esgoto"),
        DN("DN_esgoto", DECA(D_BACIA_CV, "esgoto", "dn"), "DN da saída de esgoto"),
        DN("DN_agua", null, "DN do ponto de água (válvula de descarga)")
      ],
      solidos: [{ id: "corpo", nome: "Bacia", forma: "caixa", x: "0", y: "0", z: "-Esgoto_parede + Comprimento/2", dx: "Largura", dy: "Altura_borda", dz: "Comprimento", material: "Material" }],
      conectores: [
        { id: "esgoto", nome: "Saída de esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "0", papel: "saida", dir: dv("piso"), origemPos: "regra", aConferir: "saída pelo PISO (a família não tem opção de saída pela parede)" },
        { id: "af", nome: "Água fria (tubo de ligação)", sistema: "agua_fria", dn: "DN_agua", x: "Agua_lateral", y: "Agua_altura", z: "-Esgoto_parede", papel: "entrada", dir: dv("parede"), origemPos: "regra" }
      ], material: "Louça branca" },

    { id: "hid-lavatorio-coluna", nome: "Lavatório com coluna", categoria: "loucas", sistemas: ["esgoto", "agua_fria", "agua_quente"], tipos: ["lavatorio_coluna"],
      descricao: "Lavatório de pedestal. Origem no piso, centro do aparelho; a parede fica em Z = −Profundidade/2.",
      avisos: [AV_LETRAS, AV_REGRA, AV_CONECTOR, "Água quente à esquerda de quem olha a parede (convenção); conferir."],
      geo: [
        G("Largura", 0.55, [0.3, 0.8], L("B"), "Largura (letra B da ficha)"),                                        /* hid:ok geometria */
        G("Profundidade", 0.45, [0.25, 0.65], L("A"), "Profundidade (letra A)"),                                     /* hid:ok geometria */
        G("Altura_borda", 0.82, [0.7, 1], L("D"), "Altura da borda sobre o piso (letra D)"),                         /* hid:ok geometria */
        G("Altura_cuba", 0.16, null, null, "Espessura vertical da cuba (sem cota no catálogo)"),                      /* hid:ok geometria */
        G("Raio_coluna", 0.06, null, null, "Raio da coluna (sem cota no catálogo)"),                                  /* hid:ok geometria */
        I("Agua_altura", 0, DECA(D_LAV_COL, "agua_fria", "z"), "Altura dos pontos de água"),
        I("Esgoto_altura", 0, DECA(D_LAV_COL, "esgoto", "z"), "Altura do ponto de esgoto"),
        I("Agua_afastamento", 0, DECADADO(D_LAV_COL, "afastamentoEntrePontosAgua_mm"), "Afastamento entre os dois pontos de água"),
        DN("DN_esgoto", null, "DN do esgoto"), DN("DN_agua", null, "DN da água")
      ],
      solidos: [
        { id: "cuba", nome: "Lavatório", forma: "caixa", x: "0", y: "Altura_borda - Altura_cuba", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" },
        { id: "coluna", nome: "Coluna", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "-Profundidade/2 + Raio_coluna", raio: "Raio_coluna", altura: "Altura_borda - Altura_cuba", material: "Material" }
      ],
      conectores: [
        { id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "Esgoto_altura", z: "-Profundidade/2", papel: "saida", dir: dv("parede"), origemPos: "regra" },
        { id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: dv("parede"), origemPos: "regra" },
        { id: "aq", nome: "Água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: dv("parede"), origemPos: "regra" }
      ], material: "Louça branca" },

    { id: "hid-lavatorio-suspenso", nome: "Lavatório suspenso (coluna suspensa)", categoria: "loucas", sistemas: ["esgoto", "agua_fria", "agua_quente"], tipos: ["lavatorio_suspenso"],
      descricao: "Lavatório com coluna suspensa. Origem no piso, centro do aparelho; a parede fica em Z = −Profundidade/2.",
      avisos: [AV_LETRAS, AV_REGRA, AV_CONECTOR, "Água quente à esquerda de quem olha a parede (convenção); conferir."],
      geo: [
        G("Largura", 0.55, [0.3, 0.8], L("B"), "Largura (letra B da ficha)"),                                        /* hid:ok geometria */
        G("Profundidade", 0.45, [0.25, 0.65], L("A"), "Profundidade (letra A)"),                                     /* hid:ok geometria */
        G("Altura_borda", 0.82, [0.7, 1], L("D"), "Altura da borda sobre o piso (letra D)"),                         /* hid:ok geometria */
        G("Altura_cuba", 0.16, null, null, "Espessura vertical da cuba (sem cota no catálogo)"),                      /* hid:ok geometria */
        I("Agua_altura", 0, DECA(D_LAV_SUSP, "agua_fria", "z"), "Altura dos pontos de água"),
        I("Esgoto_altura", 0, DECA(D_LAV_SUSP, "esgoto", "z"), "Altura do ponto de esgoto"),
        I("Agua_afastamento", 0, DECALAT(D_LAV_SUSP, "interno"), "Afastamento entre os dois pontos de água: 2 × o ponto INTERNO do Deca (70 mm do eixo do esgoto, pág. 68; o externo é 340 mm)"),
        DN("DN_esgoto", null, "DN do esgoto"), DN("DN_agua", null, "DN da água")
      ],
      solidos: [{ id: "cuba", nome: "Lavatório", forma: "caixa", x: "0", y: "Altura_borda - Altura_cuba", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" }],
      conectores: [
        { id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "Esgoto_altura", z: "-Profundidade/2", papel: "saida", dir: dv("parede"), origemPos: "regra" },
        { id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: dv("parede"), origemPos: "regra" },
        { id: "aq", nome: "Água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Agua_afastamento/2", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: dv("parede"), origemPos: "regra" }
      ], material: "Louça branca" },

    { id: "hid-cuba-apoio", nome: "Cuba / lavatório de bancada", categoria: "loucas", sistemas: ["esgoto", "agua_fria", "agua_quente"], tipos: ["cuba"],
      descricao: "Cuba de apoio, de embutir ou de semi-encaixe. Origem = superfície do tampo, centro da cuba; ela sobe Altura_cuba acima do tampo.",
      avisos: [AV_LETRAS, AV_REGRA, AV_CONECTOR, "Esgoto 'abaixo do tampo' é a cota de cuba com válvula oculta (pág. 116); cuba comum varia por produto (tabela 3, pág. 115)."],
      geo: [
        G("Largura", 0.45, [0.25, 0.8], L("A"), "Largura (letra A da ficha)"),                                       /* hid:ok geometria */
        G("Profundidade", 0.4, [0.2, 0.65], L("B"), "Profundidade (letra B; ficha de cuba redonda só traz A e B)"),   /* hid:ok geometria */
        G("Altura_cuba", 0.13, [0.08, 0.3], L("C"), "Altura da cuba (letra C)"),                                     /* hid:ok geometria */
        I("Esgoto_abaixo_tampo", 0, ESGOTO_CUBA, "Ponto de esgoto abaixo do tampo (apoio: Deca p.115 tabela 3, 350 mm — 160 mm só com válvula oculta, p.116; embutir/semi-encaixe: abaixo da bacia + válvula + sifão, a conferir)"),
        DN("DN_esgoto", null, "DN do esgoto")
      ],
      solidos: [{ id: "cuba", nome: "Cuba", forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" }],
      /* FRENTE H7 (21/10/2026 — o Rogério: "coloquei uma cuba e ele não queria colocar de jeito nenhum a água fria nela, colocou só o
         esgoto"): a cuba de bancada só tinha o ponto de ESGOTO e o kit do lavatório ("ponto" af) acusava "sem ponto de água fria na
         família". Agora os pontos de água da TORNEIRA da cuba ficam na PAREDE atrás dela (Distancia_parede, que o Traçar
         automaticamente mede): mesa = 220 mm abaixo do tampo, parede = 220 mm acima (Deca p.116, a mesma leitura do js/marmoraria.js);
         água quente só com misturador (Agua_quente). Parâmetros e o engate flexível no bloco de geometria (adiante). */
      conectores: [{ id: "esgoto", nome: "Esgoto (saída do sifão, na parede)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "-Esgoto_abaixo_tampo", z: "se(Distancia_parede > Profundidade/2; -Distancia_parede; 0)", papel: "saida", dir: dv("parede"), origemPos: "regra", aConferir: "cota do esgoto abaixo do tampo varia por produto (Deca p.115 tabela 3)" },
        { id: "af", nome: "Água fria (torneira da cuba)", sistema: "agua_fria", dn: "DN_agua", x: "Agua_afastamento/2", y: "se(Torneira_de_parede; Agua_acima_tampo; -Agua_abaixo_tampo)", z: "-Distancia_parede", papel: "entrada", dir: dv("parede"), origemPos: "regra" },
        { id: "aq", nome: "Água quente (misturador da cuba)", sistema: "agua_quente", dn: "DN_agua", x: "-Agua_afastamento/2", y: "se(Torneira_de_parede; Agua_acima_tampo; -Agua_abaixo_tampo)", z: "-Distancia_parede", visivel: "Agua_quente", papel: "entrada", dir: dv("parede"), origemPos: "regra" }],
      material: "Louça branca" },

    { id: "hid-pia-cozinha", nome: "Pia de cozinha", categoria: "mobiliario", sistemas: ["esgoto"], tipos: [], generico: true,
      descricao: "Pia de cozinha. O catálogo extraído (F2) NÃO tem pia: família GENÉRICA, todas as cotas a conferir. Origem = superfície do tampo, centro da pia.",
      avisos: ["Sem produto de pia nos catálogos extraídos: todas as cotas são padrão de reserva — conferir ou preencher com o fabricante escolhido.", AV_CONECTOR],
      geo: [
        G("Largura", 1.2, [0.4, 2.5], null, "Largura da pia"),                                                        /* hid:ok geometria */
        G("Profundidade", 0.55, [0.35, 0.8], null, "Profundidade da pia"),                                           /* hid:ok geometria */
        G("Altura_cuba", 0.2, [0.1, 0.4], null, "Profundidade da cuba"),                                             /* hid:ok geometria */
        DN("DN_esgoto", null, "DN do esgoto")
      ],
      solidos: [{ id: "cuba", nome: "Pia", forma: "caixa", x: "0", y: "-Altura_cuba", z: "0", dx: "Largura", dy: "Altura_cuba", dz: "Profundidade", material: "Material" }],
      /* QUALIDADE VISUAL 2 (rodada 2): o ponto de esgoto é a SAÍDA do sifão sanfonado, na parede de trás (6 cm abaixo do
         fundo da cuba, como o js/hidlouca.js o desenha) — antes ficava na válvula, acima do sifão. Sem ficha de pia: a conferir */
      conectores: [{ id: "esgoto", nome: "Esgoto (saída do sifão, na parede)", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "-Altura_cuba - 0.06", z: "-se(Distancia_parede > 0; Distancia_parede; Profundidade/2)", papel: "saida", dir: dv("parede"), origemPos: "desenho", aConferir: "sem ficha de pia no catálogo: posição do desenho do sifão" }], material: "Aço inox" },   /* hid:ok geometria do sifão desenhado */

    { id: "hid-tanque-lavar", nome: "Tanque de lavar roupa", categoria: "loucas", sistemas: ["esgoto"], tipos: ["tanque"],
      descricao: "Tanque de louça (laundry sink). Origem no piso, centro do aparelho; a parede fica em Z = −Profundidade/2.",
      avisos: [AV_LETRAS, AV_CONECTOR, "A torneira é outra família (hid-torneira)."],
      geo: [
        G("Largura", 0.59, [0.4, 0.9], L("B"), "Largura (letra B da ficha)"),                                        /* hid:ok geometria */
        G("Profundidade", 0.52, [0.35, 0.7], L("A"), "Profundidade (letra A)"),                                      /* hid:ok geometria */
        G("Altura", 0.845, [0.6, 1.1], L("D"), "Altura total sobre o piso (letra D)"),                               /* hid:ok geometria */
        DN("DN_esgoto", null, "DN do esgoto")
      ],
      solidos: [{ id: "corpo", nome: "Tanque", forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
      conectores: [{ id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "0", z: "-Profundidade/2", papel: "saida", dir: dv("parede"), origemPos: "extremidade", aConferir: "altura do esgoto do tanque sem cota na ficha (colocado no piso, na parede de trás)" }], material: "Louça branca" },

    { id: "hid-mictorio", nome: "Mictório", categoria: "loucas", sistemas: ["agua_fria", "esgoto"], tipos: ["mictorio"],
      descricao: "Mictório de louça. Origem na base do aparelho, centro; a parede fica em Z = −Profundidade/2.",
      avisos: [AV_LETRAS, AV_CONECTOR, "A válvula de descarga é desenhada com os metais e está na composição do mictório (100858)."],
      geo: [
        G("Largura", 0.315, [0.2, 0.6], L("A"), "Largura (letra A da ficha)"),                                       /* hid:ok geometria */
        G("Profundidade", 0.345, [0.2, 0.6], L("B"), "Profundidade (letra B)"),                                      /* hid:ok geometria */
        G("Altura", 0.565, [0.4, 1.1], L("C"), "Altura do corpo (letra C; a letra D, 940 mm, pode ser altura de instalação)"), /* hid:ok geometria */
        DN("DN_agua", null, "DN da água"), DN("DN_esgoto", null, "DN do esgoto"),
        /* NBR 8160:1999, Tabela 3 (p.16): o UHC e o DN mínimo do ramal de descarga do mictório dependem do tipo de descarga.
           Índice da lista HidES.MICTORIO_DESCARGA; instância sem valor = padrão declarado do HidES (válvula: maior UHC e DN — lado seguro). */
        X("Tipo_descarga", "inteiro", 0, "Instalação", "Tipo de descarga (NBR 8160:1999, Tabela 3 — muda o UHC e o DN do ramal de descarga): 0 = válvula de descarga (padrão declarado: maior UHC e DN, lado seguro), 1 = caixa de descarga, 2 = descarga automática, 3 = de calha (UHC por metro: informe Comprimento_calha)"),
        X("Comprimento_calha", "comprimento", 0, "Instalação", "Mictório de calha (Tipo_descarga = 3): comprimento da calha em m — a Tabela 3 da NBR 8160 dá o UHC por metro; 0 = não informado"),
        /* PONTOS pela ficha (Celite 08280, pág. 52): F = piso até o ponto de água (1050), E = piso até a saída de esgoto (490), D = piso até o
           topo da louça (940), C = altura da louça (565). A origem da família é a BASE da louça (a 375 = D − C do piso, altura padrão da
           colocação em dados-fonte/hidro/kits/alturas-instalacao.json): os pontos ficam F − (D − C) e E − (D − C) acima dela */
        I("Agua_altura", 0.675, PONTO_MIC("F"), "Altura do ponto de água sobre a base da louça (letra F − (D − C) da pág. 52)"),   /* hid:ok geometria: padrão = F − (D − C) da ficha */
        I("Esgoto_altura", 0.115, PONTO_MIC("E"), "Altura da saída de esgoto sobre a base da louça (letra E − (D − C) da pág. 52)")   /* hid:ok geometria: padrão = E − (D − C) da ficha */
      ],
      solidos: [{ id: "corpo", nome: "Mictório", forma: "caixa", x: "0", y: "0", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
      conectores: [
        { id: "af", nome: "Água fria (válvula)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "Agua_altura", z: "-Profundidade/2", papel: "entrada", dir: dv("parede"), origemPos: "interpretado" },
        { id: "esgoto", nome: "Esgoto", sistema: "esgoto", dn: "DN_esgoto", x: "0", y: "Esgoto_altura", z: "-Profundidade/2", papel: "saida", dir: dv("parede"), origemPos: "interpretado" }
      ], material: "Louça branca" }
  ];

  /* --- metais (Docol): sem cota no catálogo; origem = ponto de alimentação de água --- */
  function metal(id, nome, tipos, sistemas, conectores, descr, extraAv) {
    return {
      id: id, nome: nome, categoria: "loucas", sistemas: sistemas, tipos: tipos, volume: true,
      descricao: descr + " Origem = ponto de alimentação de água (o catálogo não traz cotas de instalação): coloque a instância na altura do ponto.",
      avisos: [AV_ESQ].concat(extraAv || [], ["Pressão e temperatura do Docol são as impressas na PÁGINA do produto, não necessariamente de cada código."]),
      geo: [
        G("Largura", 0.06, null, null, "Largura do volume envolvente"),                                              /* hid:ok geometria */
        G("Altura", 0.12, null, null, "Altura do volume envolvente"),                                                /* hid:ok geometria */
        G("Profundidade", 0.15, null, null, "Projeção a partir do ponto de água"),                                   /* hid:ok geometria */
        DN("DN_agua", DNINT(function (it) { return it.dn; }), "DN da ligação (bitola do catálogo convertida pela correspondência polegada→DN dos catálogos)")
      ],
      solidos: [{ id: "corpo", nome: "Volume envolvente", forma: "caixa", x: "0", y: "0", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
      conectores: conectores, material: "Metal cromado"
    };
  }
  var CON_AF = [{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", papel: "entrada", dir: dv("parede"), origemPos: "extremidade", aConferir: "o catálogo Docol não traz cotas de instalação: ponto na origem da família, tubo chegando pela parede" }];
  var CON_AF_AQ = [{ id: "af", nome: "Água fria", sistema: "agua_fria", dn: "DN_agua", x: "0.04", y: "0", z: "0", papel: "entrada", dir: dv("parede"), origemPos: "extremidade", aConferir: "afastamento entre os pontos de AF e AQ sem cota no catálogo Docol" },       /* hid:ok afastamento entre pontos do misturador: a conferir */
                   { id: "aq", nome: "Água quente", sistema: "agua_quente", dn: "DN_agua", x: "-0.04", y: "0", z: "0", papel: "entrada", dir: dv("parede"), origemPos: "extremidade", aConferir: "afastamento entre os pontos de AF e AQ sem cota no catálogo Docol" }];  /* hid:ok idem */
  /* ⚠ REVISÃO H5 (21/10/2026, ALTO): o chuveiro só tinha o ponto de ÁGUA FRIA — com aquecedor no modelo, a ducha (o principal ponto
     de água quente da casa) ficava sem água quente e o Traçar não via nada a traçar. Agora a DUCHA (não elétrica: a metálica do
     catálogo Docol, que não aquece) tem o ponto de ÁGUA QUENTE do misturador de parede (registros de AF e AQ separados): na altura do
     registro de pressão (RP), ao lado do eixo do braço. O chuveiro ELÉTRICO (Eletrico = sim) aquece a água: só a água fria.
     Desnível = CH − RP da tabela da Tigre (Manual Técnico 2025, p.40: CH 2,20 m, RP 1,10 m — dados-fonte/hidro/kits/alturas-pontos.json);
     o afastamento lateral entre os registros não tem cota no catálogo (a conferir, aviso da família). */
  /* lote 39: chuveiro de teto recebe a água por cima (forro); o de parede continua como era */
  function chuvAf(c) { var o = {}, k; for (k in c) o[k] = c[k]; o.dirf = { x: "0", y: "se(No_teto; 1; 0)", z: "se(No_teto; 0; -1)" }; return o; }
  /* MISTURADOR DE EMBUTIR (29/12/2026, js/hidmistfam.js + js/hidmistura.js): com o misturador de verdade montado na parede, as duas águas chegam NELE; o braço do chuveiro
     recebe um tubo só, o da água misturada (sistema da água quente). Misturador_externo = não (padrão): tudo como antes, projeto salvo não muda */
  function semMist(c) { c.visivel = "1 - Misturador_externo"; return c; }
  function chuvMist(c) { var o = chuvAf(c); o.id = "mist"; o.nome = "Água misturada (vem do misturador de embutir)"; o.sistema = "agua_quente"; o.visivel = "Misturador_externo"; return o; }
  var CON_CHUVEIRO = [semMist(chuvAf(CON_AF[0])), { id: "aq", nome: "Água quente (misturador de parede, na altura do RP)", sistema: "agua_quente", dn: "DN_agua", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "0", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", papel: "entrada", dir: dv("parede"), origemPos: "interpretado", aConferir: "afastamento lateral entre os registros sem cota no catálogo (desnível CH − RP da Tigre p.40)" }, chuvMist(CON_AF[0])];
  ESPECS.push(metal("hid-chuveiro", "Chuveiro / ducha", ["chuveiro"], ["agua_fria", "agua_quente"], CON_CHUVEIRO, "Chuveiro e ducha de parede ou de teto (Docol). A ducha recebe água fria e água quente pelo misturador de parede (dois registros); o chuveiro elétrico, só água fria.",
    ["Afastamento lateral entre o registro de água fria e o de água quente do misturador sem cota no catálogo: conferir."]));
  ESPECS[ESPECS.length - 1].avisos.push("Chuveiros Docol com desenho cotado no catálogo geral (págs. 181 a 194): forma e medidas do próprio modelo. Os sem desenho usam o do Docol Clássico (pág. 186): conferir o modelo. O chuveiro ELÉTRICO mantém o desenho de chuveiro elétrico.");
  ESPECS[ESPECS.length - 1].geo.push(
    X("Eletrico", "simnao", false, "Instalação", "Chuveiro elétrico (corpo com resistência) no lugar da ducha metálica — só água fria (sem o ponto de água quente)"),
    X("Misturador_externo", "simnao", false, "Instalação", "O misturador de embutir está montado na parede: o chuveiro recebe só o tubo da água misturada (o programa liga e desliga)"),
    I("Misturador_desnivel", 1.1, null, "Desnível do braço (ponto CH) ao ponto de água quente do misturador (registro na altura RP): CH − RP da Tigre p.40 (2,20 − 1,10)"),   /* hid:ok geometria: CH − RP da tabela da Tigre p.40 */
    I("Misturador_afastamento", 0.15, null, "Afastamento lateral do ponto de água quente do misturador ao eixo do braço (sem cota no catálogo: a conferir)"));   /* hid:ok geometria a conferir (sem cota no catálogo) */
  ESPECS.push(metal("hid-ducha-higienica", "Ducha higiênica", ["ducha_higienica"], ["agua_fria"], CON_AF, "Ducha higiênica com registro (Docol).", []));
  ESPECS.push(metal("hid-torneira", "Torneira", ["torneira"], ["agua_fria"], CON_AF, "Torneira de lavatório, cozinha, jardim e tanque (Docol).", []));
  ESPECS.push(metal("hid-misturador", "Misturador (água fria + quente)", ["misturador"], ["agua_fria", "agua_quente"], CON_AF_AQ, "Misturador de lavatório, cozinha, bidê e chuveiro (Docol).",
    ["Afastamento entre os pontos de água fria e quente do misturador sem cota no catálogo: conferir."]));
  /* o misturador tem DOIS pontos: acerta a descrição da posição dos conectores */
  /* registros: em linha */
  function registro(id, nome, tipos, descr) {
    return {
      id: id, nome: nome, categoria: "acessorio_tubo", sistemas: ["agua_fria"], tipos: tipos, volume: true,
      descricao: descr + " Em linha: origem no centro do corpo, tubo ao longo do X.",
      avisos: [AV_ESQ, "DN do registro = o do catálogo (PVC soldável = diâmetro externo em mm; roscável/metal = bitola em polegada convertida pelos catálogos)."],
      geo: [
        G("Comprimento", 0.07, null, null, "Comprimento do corpo entre as pontas"),                                    /* hid:ok geometria */
        G("Altura", 0.08, null, null, "Altura do corpo com a manopla"),                                               /* hid:ok geometria */
        G("Profundidade", 0.05, null, null, "Largura do corpo"),                                                      /* hid:ok geometria */
        DN("DN_agua", DNCAT(function (it) { return it.dn; }), "DN do registro")
      ],
      solidos: [{ id: "corpo", nome: "Corpo do registro", forma: "caixa", x: "0", y: "-Altura/2", z: "0", dx: "Comprimento", dy: "Altura", dz: "Profundidade", material: "Material" }],
      conectores: [
        { id: "a", nome: "Ponta A (entrada)", sistema: "agua_fria", dn: "DN_agua", x: "-Comprimento/2", y: "0", z: "0", papel: "entrada", dir: dv("esq"), bidirecional: true, origemPos: "extremidade", aConferir: "comprimento do corpo é de reserva (o catálogo não cota)" },
        { id: "b", nome: "Ponta B (saída)", sistema: "agua_fria", dn: "DN_agua", x: "Comprimento/2", y: "0", z: "0", papel: "saida", dir: dv("dir"), bidirecional: true, origemPos: "extremidade", aConferir: "comprimento do corpo é de reserva (o catálogo não cota)" }
      ], material: "Metal"
    };
  }
  ESPECS.push(registro("hid-registro-gaveta", "Registro de gaveta", ["registro_gaveta"], "Registro de gaveta."));
  ESPECS.push(registro("hid-registro-pressao", "Registro de pressão", ["registro_pressao"], "Registro de pressão (chuveiro/torneira)."));
  ESPECS.push(registro("hid-registro-esfera", "Registro de esfera", ["registro_esfera"], "Registro de esfera, soldável e roscável."));

  ESPECS.push({
    id: "hid-valvula-descarga", nome: "Válvula de descarga", categoria: "acessorio_tubo", sistemas: ["agua_fria"], tipos: ["valvula_descarga"], volume: true,
    descricao: "Válvula de descarga Deca (Hydra e Slim). Origem = ponto da entrada de água; a bitola (DN32/DN40) é a do catálogo. Forma da BASE: ficha técnica da base de válvula de descarga 1 1/2\" embutida do fabricante (122 × 89 mm, orelhas a 80 mm, 90 mm de largura), enviada pelo usuário em 15/11/2026.",
    avisos: [AV_ESQ, "Vazão em L/s não consta do catálogo Deca (só o volume de descarga, em texto): fica por conta do motor de norma."],
    geo: [
      G("Largura", 0.09, null, ENV_VD(0), "Largura do volume envolvente: a base com as orelhas (ficha: 90 mm) ou a placa de acabamento do modelo, a maior"),   /* hid:ok geometria */
      G("Altura", 0.089, null, ENV_VD(1), "Altura do volume envolvente: a base (ficha: 89 mm) ou a placa de acabamento do modelo, a maior"),   /* hid:ok geometria */
      G("Profundidade", 0.122, null, ENV_VD(2), "Comprimento do volume envolvente: da face de trás do corpo (ficha: 122 mm até a ponta do acionador) à frente do acabamento do modelo"),   /* hid:ok geometria */
      X("Altura_base", "comprimento", 0.089, "Dimensões", "Altura total da BASE, do topo do sextavado ao pé da porca de nylon (ficha da base de válvula de descarga 1 1/2\": 89 mm); a entrada (topo) e a saída (pé) ficam nas pontas",  null),   /* hid:ok geometria */
      I("Altura_acionamento", 0, DECADADO(D_VALV, "alturaDoAcionamentoDaValvula_mm"), "Altura do acionamento sobre o piso (dica de instalação Hydra, pág. 31)"),
      DN("DN_agua", function (it) { var c = arr(it.conectores)[0]; return c && typeof c.dn === "number" ? { v: c.dn, origem: "catalogo" } : null; }, "DN da entrada"),
      X("Formato_acabamento", "inteiro", 0, "Forma 3D", "Acabamento de parede quando não há o modelo do catálogo (Código): 0 = placa cromada redonda com botão, 1 = quadrada com botão"),
      X("Pressao_recomendada", "texto", "2 a 40 mca", "Instalação", "Pressão de serviço recomendada na ficha da base (informativo; o cálculo usa a norma e o catálogo)"),
      X("Instalacao_eixo", "texto", "1,10 a 1,20 m do piso", "Instalação", "Altura do eixo do acionador (ficha; informativo): tubo de descarga DN 40 (1 1/2\") até a bacia"),
      X("Embutir", "comprimento", 0.05, "Instalação", "Eixo do corpo atrás da face da parede (m): o kit passa o mesmo do tubo embutido. Válvula EM LINHA: entrada no topo do corpo, saída no pé, sem joelho")   /* hid:ok geometria — o kit sobrescreve com a medida da parede */
    ],
    solidos: [{ id: "corpo", nome: "Volume envolvente", forma: "caixa", x: "0", y: "0", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }],
    /* ⚠ a SAÍDA (descarga para a bacia) é um conector de verdade (frente A, 19/10/2026 — D-02 do diagnóstico): sem ele a
       descida do kit começava no ar, abaixo da válvula, marcada "continua" para o verificador não acusar a ponta solta.
       Posição no volume envolvente esquemático (AV_ESQ): abaixo da entrada, no mesmo prumo */
    conectores: [{ id: "af", nome: "Entrada de água", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "Altura_base*0.5", z: "-Embutir", papel: "entrada", dir: dv("cima"), origemPos: "extremidade", aConferir: "a ficha Deca só dá o acionamento; entrada no topo do corpo (em linha), proporção a conferir" },
                 { id: "descarga", nome: "Saída para a bacia (descarga)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "-Altura_base*0.5", z: "-Embutir", papel: "saida", dir: dv("piso"), origemPos: "desenho", aConferir: "pé do corpo, no mesmo prumo da entrada (sem cota no catálogo)" }], material: "Metal"   /* hid:ok geometria do volume esquemático */
  });
  ESPECS.push({
    id: "hid-caixa-descarga-embutida", nome: "Caixa de descarga embutida", categoria: "equipamento", sistemas: ["agua_fria"], tipos: ["caixa_descarga_embutida"], volume: true,
    descricao: "Caixa de descarga embutida Deca (Hydra), mecânica ou pneumática. Origem = ponto da entrada de água, centro da caixa.",
    avisos: [AV_ESQ, "Altura, largura e espessura da caixa: vistas cotadas do Catálogo Hydra (págs. impressas 426-428); na 2502 (drywall) a profundidade é regulável 120–180 mm: adotada a mínima."],
    geo: [
      G("Largura", 0.46, null, DADO("largura_mm", true), "Largura (catálogo)"),                                       /* hid:ok geometria */
      G("Espessura", 0.08, null, DADO("espessura_mm", true), "Espessura da caixa (catálogo)"),                        /* hid:ok geometria */
      G("Altura", 0.6, null, DADO("altura_mm", true), "Altura da caixa (cota do desenho do catálogo Hydra, págs. 426-428)"),   /* hid:ok geometria — FAMÍLIAS REAIS 07/11/2026: 570 / 635 / 1150 lidos do desenho */
      DN("DN_agua", function (it) { var m = /DN\s*(\d+)/i.exec(txt(it.dados.registroIntegrado)); return m ? { v: parseInt(m[1], 10), origem: "catalogo" } : null; }, "DN do registro integrado") /* hid:ok base decimal */
    ],
    solidos: [{ id: "corpo", nome: "Caixa embutida", forma: "caixa", x: "0", y: "0", z: "-Espessura/2", dx: "Largura", dy: "Altura", dz: "Espessura", material: "Material" }],
    conectores: [{ id: "af", nome: "Entrada de água", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", papel: "entrada", dir: dv("parede"), origemPos: "extremidade", aConferir: "ponto de entrada sem cota no catálogo (caixa embutida: o tubo chega pela parede)" }], material: "Plástico"
  });

  /* --- caixas e ralos: origem no piso acabado, corpo para baixo (Y negativo) --- */
  var CX_CORPO = [{ id: "corpo", nome: "Corpo", forma: "caixa", x: "0", y: "-Altura", z: "0", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Material" }];
  /* CAIXA SIFONADA: N BOCAS DE ENTRADA + 1 de saída. O catálogo Amanco diz quantas entradas o modelo tem (parâmetro Entradas: 1, 3, 5 ou 7); a
     1ª fica sempre (id "entrada", como antes) e as demais aparecem pelo parâmetro (visivel). A ficha NÃO cota onde cada boca fica no corpo:
     distribuição pelas faces menos a da saída (+X), marcada "a conferir". Entrada além da 1ª que não recebe tubo é boca TAMPADA — por isso
     `opcional: true` (o motor deve honrar: não é desconexão). Tigre/sem número de entradas: só a 1ª. */
  var ENTRADAS_SIFONADA = [
    { id: "entrada", nome: "Entrada 1", sistema: "esgoto", dn: "DN_entrada", x: "se(Diametro_corpo > 0; -Diametro_corpo/2; -Largura/2)", y: "-Entrada_prof - Prolongador", z: "0", papel: "entrada", dir: dv("esq"), origemPos: "extremidade", aConferir: "tipo da ficha: Ø do corpo e altura das entradas da tabela das peças (a mesma do motor de bocas); demais tipos: posição não cotada" }
  ];
  (function () {
    var slots = [   /* [x, z, dir] — fração da Largura/Profundidade; a saída fica na face +X */
      ["0", "Profundidade/2", "frente"], ["0", "-Profundidade/2", "parede"], ["-Largura/4", "Profundidade/2", "frente"],
      ["-Largura/4", "-Profundidade/2", "parede"], ["Largura/4", "Profundidade/2", "frente"], ["Largura/4", "-Profundidade/2", "parede"]
    ], k;
    for (k = 0; k < slots.length; k++) {
      /* FAMÍLIAS CAIXAS: com o Ø do corpo da ficha (Diametro_corpo), a boca fica NO RAIO do corpo (as diagonais a 45°, como o js/hidbocas.js) */
      var rx = { "0": "0", "-Largura/4": "-0.7071*Diametro_corpo/2", "Largura/4": "0.7071*Diametro_corpo/2" }[slots[k][0]], rz = (slots[k][0] === "0" ? "" : "0.7071*") + "Diametro_corpo/2";
      ENTRADAS_SIFONADA.push({ id: "entrada" + (k + 2), nome: "Entrada " + (k + 2), sistema: "esgoto", dn: "DN_entrada", x: "se(Diametro_corpo > 0; " + rx + "; " + slots[k][0] + ")", y: "-Entrada_prof - Prolongador",
        z: "se(Diametro_corpo > 0; " + (/^-/.test(slots[k][1]) ? "-" : "") + rz + "; " + slots[k][1] + ")", visivel: "Entradas >= " + (k + 2),
        papel: "entrada", dir: dv(slots[k][2]), opcional: true, origemPos: "extremidade", aConferir: "posição das bocas de entrada não cotada na ficha; boca não usada fica tampada" });
    }
  })();
  ESPECS.push({
    id: "hid-caixa-sifonada", nome: "Caixa sifonada / caixa seca", categoria: "equipamento", sistemas: ["esgoto"], tipos: ["caixa_sifonada", "caixa_seca"], cortaPiso: true,
    descricao: "Caixa sifonada ou seca de PVC (Amanco, Tigre). Origem = piso acabado, centro da caixa; o corpo desce Altura abaixo do piso.",
    avisos: ["Amanco: Largura e Altura são os números 1º e 2º do nome do modelo (C×A×DN; a ficha confirma A = altura nominal). Tigre: o catálogo não define o significado de '100 x 140 x 50' — cotas a conferir.", AV_CONECTOR],
    geo: [
      G("Largura", 0.15, [0.08, 0.35], NOME(1), "Lado da caixa em planta"),                                           /* hid:ok geometria */
      G("Profundidade", 0.15, [0.08, 0.35], NOME(1), "Lado da caixa em planta (caixa quadrada)"),                     /* hid:ok geometria */
      G("Altura", 0.1, [0.05, 0.3], NOME(2), "Altura nominal do corpo"),                                              /* hid:ok geometria */
      DN("DN_entrada", conectorCat("entrada"), "DN das entradas"), DN("DN_saida", conectorCat("saida"), "DN da saída"),
      /* Obra de terceiro (06/11/2026): a ficha não cota a altura das bocas de entrada; 0 = no topo do corpo (como antes). O projeto que precisa
         (ramal que chega abaixo do piso acabado) grava a profundidade na instância — a conferir na ficha do produto escolhido */
      I("Entrada_prof", 0, null, "Profundidade do eixo das bocas de entrada abaixo do piso acabado (m); 0 = no topo do corpo (a ficha não cota)")
    ],
    extraDados: [["Fecho_hidrico_mm", "fechoHidrico_mm", "Fecho hídrico"], ["Entradas", "entradas", "Número de entradas"]],
    solidos: CX_CORPO,
    conectores: ENTRADAS_SIFONADA.concat([
      { id: "saida", nome: "Saída", sistema: "esgoto", dn: "DN_saida", x: "se(Diametro_corpo > 0; Diametro_corpo/2; Largura/2)", y: "se(Saida_altura > 0; -Altura + Saida_altura; -Altura) - Prolongador", z: "0", papel: "saida", dir: dv("dir"), origemPos: "extremidade", aConferir: "tipo da ficha: hSaida e Ø do corpo da tabela das peças (a mesma do motor de bocas); demais tipos: no fundo, lado oposto à 1ª entrada" }
    ]), material: "PVC"
  });
  ESPECS.push({
    id: "hid-ralo", nome: "Ralo", categoria: "equipamento", sistemas: ["esgoto"], tipos: ["ralo"], cortaPiso: true,
    descricao: "Ralo seco ou sifonado de PVC (Amanco, Tigre). Origem = piso acabado, centro; o corpo desce Altura abaixo do piso.",
    avisos: ["Amanco: Largura e Altura são os números do nome do modelo (grelha × altura × DN). Tigre: o catálogo não traz cotas — conferir.", AV_CONECTOR],
    geo: [
      G("Largura", 0.1, [0.05, 0.3], function (it) { var m = /(\d+)\s*X\s*(\d+)\s*X\s*DN/i.exec(it.descricao); return m ? { v: mm(parseInt(m[1], 10)), origem: "catalogo" } : null; }, "Lado/diâmetro da grelha"), /* hid:ok geometria */
      G("Profundidade", 0.1, [0.05, 0.3], function (it) { var m = /(\d+)\s*X\s*(\d+)\s*X\s*DN/i.exec(it.descricao); return m ? { v: mm(parseInt(m[1], 10)), origem: "catalogo" } : null; }, "Lado/diâmetro da grelha"), /* hid:ok geometria */
      G("Altura", 0.06, [0.02, 0.3], NOME(2), "Altura do corpo"),                                                     /* hid:ok geometria */
      DN("DN_saida", conectorCat("saida"), "DN da saída")
    ],
    extraDados: [["Fecho_hidrico_mm", "fechoHidrico_mm", "Fecho hídrico"]],
    solidos: CX_CORPO,
    conectores: [{ id: "saida", nome: "Saída", sistema: "esgoto", dn: "DN_saida", x: "se(Saida_lateral; Saida_x; 0)", y: "se(Saida_lateral; -Saida_eixo; -Altura)", z: "0", papel: "saida", dir: dv("piso"), dirf: { x: "se(Saida_lateral; 1; 0)", y: "se(Saida_lateral; 0; -1)", z: "0" }, origemPos: "extremidade", aConferir: "tipo de saída de lado (Amanco): no bocal lateral, na cota C da ficha; demais tipos: pelo fundo do corpo (DN da ficha)" }], material: "PVC"
  });
  /* RALO LINEAR (15/12/2026, pedido do dono): canal de inox com grelha de fendas (ou tampa lisa para receber o porcelanato) embutido no piso.
     Origem = piso acabado, centro do canal; o corpo desce Altura abaixo do piso e o corpo de saída mais Altura_saida. Os tipos GENÉRICOS (50/70/90/120 cm,
     sem marca) trazem só o comprimento; Largura, Altura e DN são medida de reserva a conferir — o catálogo de nenhum fabricante é citado nelas. O
     comprimento dos tipos Tigre vem do NOME do produto (50/70/90 cm), o único dado que o catálogo traz; o resto fica "a conferir" como no catálogo. */
  var DN_LINEAR = DN("DN_saida", null, "DN da saída do ralo linear"); DN_LINEAR.def = 40;   /* hid:ok DN 40 do pedido (genérico); 0 = o dimensionamento define */
  ESPECS.push({
    id: "hid-ralo-linear", nome: "Ralo linear", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true, cortaPiso: true,
    descricao: "Ralo linear (canal de inox com grelha de fendas ou tampa lisa para porcelanato) embutido no piso. Origem = piso acabado, centro do canal; o corpo desce abaixo do piso e a saída fica no fundo.",
    avisos: ["Medidas de reserva (sem marca): Largura, Altura do canal, corpo de saída e DN a conferir com o produto comprado.", AV_CONECTOR],
    geo: [
      G("Comprimento", 0.7, [0.3, 1.5], function (it) { var m = /Linear[^0-9]*(\d+)\s*(?:cm)?\s*(?:Flat|\b|$)/i.exec(String(it.descricao || "")); return m ? { v: mm(parseInt(m[1], 10) * 10), origem: "catalogo" } : null; }, "Comprimento do canal (a grelha)"),   /* hid:ok geometria */
      G("Largura", 0.07, [0.04, 0.15], null, "Largura da grelha"),                                                      /* hid:ok geometria */
      G("Altura", 0.06, [0.02, 0.15], null, "Altura do canal (do piso acabado ao fundo do canal)"),                    /* hid:ok geometria */
      G("Altura_saida", 0.04, [0.01, 0.12], null, "Corpo de saída abaixo do canal (até o eixo da saída no fundo)"),    /* hid:ok geometria */
      DN_LINEAR,
      XI("Saida_pos", "inteiro", 0, "Instalação", "Posição da saída: 0 = centro do canal; 1 = ponta (a 5 cm da extremidade)"),
      XI("Grelha_lisa", "simnao", false, "Forma 3D", "Grelha: não = com fendas transversais; sim = tampa lisa rebaixada que recebe a peça de porcelanato (ralo oculto)"),
      XI("Desenho_ralo", "inteiro", 0, "Forma 3D", "Forma da ficha do fabricante: 0 = a genérica; 1 grelha branca, 2 cinza, 3 cromada, 4 inox lisa, 5 invisível")
    ],
    solidos: [],
    conectores: [{ id: "saida", nome: "Saída", sistema: "esgoto", dn: "DN_saida", x: "se(Saida_pos > 0.5; Comprimento/2 - 0.05; 0)", y: "-Altura - Altura_saida", z: "0", papel: "saida", dir: dv("piso"), origemPos: "extremidade", aConferir: "saída pelo fundo do corpo de saída; posição (centro ou ponta) escolhida na instância" }], material: "Inox",
    tiposFicha: [["t-generico-linear-70", "Ralo linear 70 cm (genérico)", 0.7, false], ["t-generico-linear-50", "Ralo linear 50 cm (genérico)", 0.5, false], ["t-generico-linear-90", "Ralo linear 90 cm (genérico)", 0.9, false],
      ["t-generico-linear-120", "Ralo linear 120 cm (genérico)", 1.2, false], ["t-generico-linear-oculto-70", "Ralo linear oculto (porcelanato) 70 cm (genérico)", 0.7, true]].map(function (m) {
      return fichaQ(m[0], m[1], { Fabricante: "(genérico, sem marca)", Descricao_ficha: m[1], Comprimento: m[2], Largura: 0.07, Altura: 0.06, Altura_saida: 0.04, DN_saida: 40, Grelha_lisa: m[3] },   /* hid:ok medidas de reserva */
        "Tipo genérico RA (sem fabricante): comprimento nominal; demais medidas de reserva", ["Largura, Altura, Altura_saida e DN_saida: medida de reserva (sem fabricante) — conferir com o produto comprado", "Comprimento: medida nominal do tipo genérico (sem fabricante)"]);
    })
  });
  function caixaCil(id, nome, tipo, altLetra, descr, sistema) {
    sistema = sistema || "esgoto";
    return {
      id: id, nome: nome, categoria: "equipamento", sistemas: [sistema], tipos: [tipo],
      descricao: descr + " Origem = piso acabado, centro; o corpo desce Altura abaixo do piso.",
      avisos: [AV_LETRAS, AV_CONECTOR, "Diâmetro = DN nominal do catálogo (DN300 nas caixas Amanco); Tigre sem cotas."],
      geo: [
        G("Diametro", 0.3, [0.15, 0.6], function (it) { return typeof it.dn === "number" && it.dn >= 200 ? { v: mm(it.dn), origem: "catalogo" } : null; }, "Diâmetro nominal da caixa"),   /* hid:ok geometria */
        G("Altura", 0.42, [0.2, 0.9], L(altLetra), "Altura do corpo (letra " + altLetra + ")"),                       /* hid:ok geometria */
        DN("DN_entrada", DNREF("D2"), "DN da entrada"), DN("DN_saida", DNREF("D1"), "DN da saída")
      ],
      extraDados: [["Volume_retencao_L", "volumeRetencaoCaixaGordura_L", "Volume de retenção"]],
      solidos: [{ id: "corpo", nome: "Corpo", forma: "cilindro", eixo: "y", x: "0", y: "-Altura", z: "0", raio: "Diametro/2", altura: "Altura", material: "Material" }],
      conectores: [
        { id: "entrada", nome: "Entrada", sistema: sistema, dn: "DN_entrada", x: "-Diametro/2", y: "0", z: "0", papel: "entrada", dir: dv("esq"), origemPos: "extremidade", aConferir: "cota da entrada: letras do desenho da ficha, sem legenda em texto" },
        { id: "saida", nome: "Saída", sistema: sistema, dn: "DN_saida", x: "Diametro/2", y: "-Altura", z: "0", papel: "saida", dir: dv("dir"), origemPos: "extremidade", aConferir: "cota da saída: no fundo do corpo (abaixo da entrada); a ficha só dá letras do desenho" }
      ], material: "PVC"
    };
  }
  ESPECS.push(caixaCil("hid-caixa-gordura", "Caixa de gordura", "caixa_gordura", "C", "Caixa de gordura de PVC (Amanco DN300, Tigre)."));
  ESPECS.push(caixaCil("hid-caixa-inspecao", "Caixa de inspeção", "caixa_inspecao", "C1", "Caixa de inspeção de PVC (Amanco DN300, Tigre)."));
  /* FAMÍLIAS CAIXAS: no tipo Tigre (Estilo_tigre) as bocas da ficha ficam a Bocas_abaixo_topo do topo do corpo e na ponta das bolsas
     (Largura_bocais/2): entrada e saída na MESMA cota (ficha Tigre p.1). Os tipos Amanco seguem com as posições de antes. */
  ESPECS.forEach(function (e) {
    if (e.id !== "hid-caixa-gordura" && e.id !== "hid-caixa-inspecao") return;
    e.conectores.forEach(function (k) {
      /* 15/12/2026 (pedido do Rogério): o PROLONGADOR Tigre desce o corpo e as bocas — a cota da ligação desce junto */
      /* ⚠ 18/12/2026: a cota do conector Tigre continua "-Altura - Prolongador" (a de antes). Uma versão do dia trocou por Tampa_esp + Bocas_abaixo_topo e deslocou 16 conectores de tipo editado
         pelo "Editar tipo" (inst.$tipo), soltando tubo de cliente (revisão). O desenho NÃO precisa disso: a bolsa vai ao conector quando cabe no corpo (ligarBocas → cabe). */
      var YB_TIGRE = "-Altura - Prolongador";
      /* 26/12/2026: o tipo da ficha AMANCO (Estilo_amanco) leva os eixos lidos do desenho em escala da FT FTC000003: saída em Bocal_saida, a
         Altura abaixo do piso; entrada em Bocal_entrada, Desnivel_entrada acima. Os tipos antigos (Estilo_amanco não) ficam onde sempre estiveram. */
      if (k.id === "entrada") { k.x = "se(Estilo_amanco; -Bocal_entrada; se(Estilo_tigre; -Largura_bocais/2; -Diametro/2))"; k.y = "se(Estilo_amanco; Desnivel_entrada - Altura - Prolongador; se(Estilo_tigre; " + YB_TIGRE + "; 0))"; }
      if (k.id === "saida") { k.x = "se(Estilo_amanco; Bocal_saida; se(Estilo_tigre; Largura_bocais/2; Diametro/2))"; k.y = "se(Estilo_amanco; " + YB_TIGRE + "; se(Estilo_tigre; " + YB_TIGRE + "; " + k.y + "))"; k.aConferir = "tipo Tigre da ficha: entrada e saída na MESMA cota, a Bocas_abaixo_topo do topo do corpo, na ponta das bolsas; demais tipos: " + k.aConferir; }
      if (k.id === "entrada") k.aConferir = "tipo Tigre da ficha: na cota das bocas (Bocas_abaixo_topo), na ponta da bolsa; demais tipos: " + k.aConferir;
    });
    /* ⚠ AS BOCAS DE LADO DA INSPEÇÃO (30/12/2026, pedido 274). A ficha Tigre traz 4 × DN 100 em cruz (e a Amanco, a saída e três entradas), e o 3D já as
       desenhava; os conectores eram só os dois em linha. Resultado medido: o tubo que saía a 90° pela boca de lado virava "ponta solta" mais "Saída sem tubo",
       e a caixa no canto do ramal (o lugar mais comum dela) não ligava. São opcionais: sem tubo, ficam tampadas e não viram pendência. Só nos tipos
       com as medidas da ficha; os genéricos não têm essas bocas desenhadas. */
    if (e.id !== "hid-caixa-inspecao") return;
    var en = e.conectores.filter(function (k) { return k.id === "entrada"; })[0];
    [["entrada2", "Entrada 2 (de lado)", "", "frente"], ["entrada3", "Entrada 3 (de lado)", "-", "parede"]].forEach(function (b) {
      e.conectores.push({ id: b[0], nome: b[1], sistema: en.sistema, dn: "DN_entrada", x: "0", y: en.y, z: b[2] + "se(Estilo_amanco; Bocal_entrada; Largura_bocais_z/2)", visivel: "se(Estilo_amanco; 1; se(Estilo_tigre; 1; 0))",
        papel: "entrada", dir: dv(b[3]), opcional: true, origemPos: "extremidade", aConferir: "boca de lado da ficha (4 × DN 100 em cruz), na cota da entrada; boca sem tubo fica tampada" });
    });
  });
  /* pluvial (NBR 10844 5.7.3–5.7.5): inspeção aparente ou caixa de areia enterrada — os mesmos produtos de caixa de inspeção do catálogo */
  ESPECS.push(caixaCil("hid-caixa-areia", "Caixa de areia / inspeção (pluvial)", "caixa_inspecao", "C1", "Caixa de areia ou de inspeção do pluvial (produtos de caixa de inspeção do catálogo).", "pluvial"));

  /* --- reservatórios (Fortlev: cotas com nome na legenda; Amanco: só volume) --- */
  function reserv(id, nome, tipo, dia, alt, descr) {
    return {
      id: id, nome: nome, categoria: "equipamento", sistemas: ["agua_fria"], tipos: [tipo],
      descricao: descr + " Origem = centro da base, no piso.",
      avisos: [AV_CONECTOR, "Cotas do catálogo em metros aproximados (Fortlev); Amanco só traz o volume (cotas só em desenho). Extravasor e limpeza não estão modelados nesta versão."],
      geo: [
        G("Diametro", 1.2, [0.4, 4], N(dia), "Diâmetro externo (" + dia + ")"),                                       /* hid:ok geometria */
        G("Altura", 1, [0.3, 5], N(alt), "Altura total (" + alt + ")"),                                              /* hid:ok geometria */
        DN("DN_entrada", null, "DN da entrada"), DN("DN_saida", null, "DN da saída")
      ],
      extraDados: [["Volume_L", "volume_L", "Volume nominal (L)"], ["Flange_saida_max_mm", "flangeSaidaMaximo_mm", "Flange de saída: bitola máxima (mm); NÃO é o DN de projeto"]],
      solidos: [{ id: "corpo", nome: "Reservatório", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "Diametro/2", altura: "Altura", material: "Material" }],
      conectores: [
        { id: "entrada", nome: "Entrada (alimentação)", sistema: "agua_fria", dn: "DN_entrada", x: "-Diametro/2", y: "Altura", z: "0" },
        { id: "saida", nome: "Saída (consumo)", sistema: "agua_fria", dn: "DN_saida", x: "Diametro/2", y: "0", z: "0" }
      ], material: "Polietileno"
    };
  }
  /* SAÍDA da caixa d'água: a ponta do último toco desenhado (js/hidlouca.js, "lig-saida": adaptador até R + 0,03, toco de 4 cm, registro de 7 cm, toco de 5 cm = R + 0,19) — o tubo do barrilete pega ali, não 16 cm para dentro do registro (11/12/2026) */
  var SAIDA_PONTA_CX = "0.19";   /* hid:ok ponta do desenho da saída (adaptador 3 + toco 4 + registro 7 + toco 5 cm) */
  /* 24/12/2026: a cota do furo da saída. 0 (projeto antigo) = os 3 cm de sempre, para nenhum tubo já ligado perder o encaixe; o Traçar grava em
     Y_saida a cota em que a flange do adaptador do DN cabe acima da laje (HidLouca.cotaFuro) */
  var Y_FURO = "se(Y_saida > 0; Y_saida; 0.03)";   /* hid:ok geometria */
  ESPECS.push(reserv("hid-caixa-dagua", "Caixa d'água", "reservatorio_caixa_dagua", "diametro_com_tampa_mm", "altura_com_tampa_mm", "Caixa d'água de polietileno (Fortlev)."));
  ESPECS.push(reserv("hid-cisterna", "Cisterna", "reservatorio_cisterna", "diametro_base_mm", "altura_total_mm", "Cisterna (Fortlev e Amanco)."));
  ESPECS.push(reserv("hid-reservatorio-tanque", "Reservatório tipo tanque (polietileno)", "reservatorio_tanque", "diametro_total_mm", "altura_total_mm",
    "Tanques Fortlev (uso geral, verde, industrial) — são reservatórios, não o tanque de lavar roupa. Alguns são retangulares: comprimento × largura ficam em Cotas_ficha."));
  /* QUALIDADE VISUAL 2 (rodada 2): o furo da ENTRADA (torneira de boia) é no CORPO, abaixo da tampa — o conector estava na
     borda de cima (y = Altura, a tampa) e o adaptador desenhado (js/hidlouca.js) a 0,86 da altura do corpo; a SAÍDA é na
     base, no adaptador (3 cm acima do fundo, na face do corpo). Na caixa de polietileno os furos são feitos na obra (a
     ficha Fortlev não os cota): a posição é a do desenho, a conferir. Corpo: Altura_corpo/Diametro_corpo do catálogo,
     ou a proporção do desenho quando o tipo não traz. */
  (function () {
    var RES = {   /* hid:ok proporções e folgas do desenho dos reservatórios (js/hidlouca.js geoReservatorio) */
      "hid-caixa-dagua": { R: "se(Diametro_corpo > 0; Diametro_corpo; Diametro*0.993)/2", B: "se(Altura_corpo > 0; Altura_corpo; Altura*0.784)", kE: "0.97" },
      "hid-cisterna": { R: "Diametro/2", B: "se(Altura_corpo > 0; Altura_corpo; Altura*0.93)", kE: "0.96" },
      "hid-reservatorio-tanque": { R: "Diametro/2", B: "Altura*0.93", kE: "0.96" }
    };
    ESPECS.forEach(function (e) {
      var r = RES[e.id]; if (!r) return;
      /* AS CINCO TUBULAÇÕES DO RESERVATÓRIO (27/10/2026): alimentação (com a boia, perto do topo), distribuição (perto do fundo, ACIMA dele
         para não puxar sedimento), extravasor (acima do nível máximo), limpeza (no fundo) e ventilação (no topo, OPCIONAL: a tampa da caixa
         de polietileno já respira). `porta` = o nome padrão; os ids antigos (entrada/saida/saida2) ficam, as portas novas usam o próprio
         nome. A ficha Fortlev diz que a posição e o DN de extravasor/limpeza "a ficha só dá orientação em desenho": as alturas abaixo são a
         PROPORÇÃO do desenho do corpo, a conferir; o DN delas fica 0 = o dimensionamento define. Azimutes: alimentação −X, distribuição +X,
         extravasor +Z, limpeza −Z, sucção da cisterna a 45°. O sistema das portas de serviço (extravasor, limpeza) é agua_fria só para o
         motor tratá-las como linha de água; a destinação (visível/pluvial, NBR 5626) é do traçado — a conferir. */
      e.conectores = [
        { id: "entrada", nome: "Entrada (alimentação, no corpo)", sistema: "agua_fria", dn: "DN_entrada", x: "-(" + r.R + "*" + r.kE + " + 0.056)", y: e.id === "hid-cisterna" ? "(" + r.B + ")*0.86" : "se(Y_entrada > 0; Y_entrada; (" + r.B + ")*0.86)", z: "0",   /* hid:ok adaptador desenhado; Y_entrada = a altura que o Traçar grava (junto à tampa) */
          porta: "alimentacao", papel: "entrada", dir: dv("esq"), origemPos: "desenho", aConferir: "furo feito na obra (a ficha Fortlev não cota): altura = proporção do desenho, com a boia" },
        { id: "saida", nome: "Saída (consumo, na base)", sistema: "agua_fria", dn: "DN_saida", x: r.R + " + " + (e.id === "hid-caixa-dagua" ? SAIDA_PONTA_CX : "0.026"), y: e.id === "hid-cisterna" ? "0.03" : Y_FURO, z: "0",   /* hid:ok adaptador desenhado */
          porta: "distribuicao", papel: "saida", dir: dv("dir"), origemPos: "desenho", aConferir: "furo feito na obra: 3 cm acima do fundo (não puxa sedimento); a ficha não cota" },
        { id: "extravasor", nome: "Extravasor (acima do nível máximo)", sistema: "agua_fria", dn: "DN_extravasor", x: "0", y: "(" + r.B + ")*0.93", z: r.R,   /* hid:ok proporção do desenho */  /* o Traçar (barrilete) grava Ad/Ang/Y_extravasor: o conector SEGUE o furo e o tubo (27/10/2026, frente 1b-ii D9) — ver o ajuste logo abaixo do ESPECS.forEach */
          porta: "extravasor", papel: "saida", dir: dv("frente"), origemPos: "desenho", aConferir: "posição e DN do extravasor: a ficha Fortlev só dá orientação em desenho; altura = proporção do desenho acima da alimentação; furo na parede do corpo (o 3D ainda não desenha o adaptador dele)" },
        { id: "limpeza", nome: "Limpeza (no fundo)", sistema: "agua_fria", dn: "DN_limpeza", x: "0", y: "0", z: "-(" + r.R + ")",
          porta: "limpeza", papel: "saida", dir: dv("parede"), origemPos: "desenho", aConferir: "posição e DN da limpeza: a ficha só dá orientação em desenho; no fundo do corpo" },
        { id: "ventilacao", nome: "Ventilação (no topo, opcional)", sistema: "ventilacao", dn: "DN_ventilacao", x: "0", y: "(" + r.B + ")", z: "0",
          porta: "ventilacao", papel: "respiro", dir: dv("cima"), opcional: true, origemPos: "desenho", aConferir: "opcional: a tampa da caixa de polietileno já tem respiro; posição no topo, a ficha não cota" }
      ];
      e.geo.push(DN("DN_extravasor", null, "DN do extravasor"), DN("DN_limpeza", null, "DN da limpeza"), DN("DN_ventilacao", null, "DN da ventilação (opcional)"));
      e.avisos = e.avisos.map(function (a) { return a.replace(" Extravasor e limpeza não estão modelados nesta versão.", " Extravasor, limpeza e ventilação: posição e DN a conferir (a ficha Fortlev só dá orientação em desenho)."); });
      /* 27/10/2026 (frente 1b-ii, D9): o barrilete lança o extravasor e a limpeza e grava na instância o DN (Ad_), o ângulo a partir da saída (Ang_, rad) e a
         cota do eixo (Y_, m acima da base) de cada furo — o MESMO que o desenho do adaptador usa. O conector da porta passa a seguir esse furo (raio + 3 mm de folga do barrilete + o raio do tubo = Ad_/2000, o mesmo ponto onde o
         tubo nasce); sem o Traçar (Ad_ = 0) fica a posição de desenho de antes. Cisterna não tem esses parâmetros (o barrilete não a monta). */
      if (e.id !== "hid-cisterna") e.conectores.forEach(function (k) {
        if (k.id !== "extravasor" && k.id !== "limpeza") return;
        var A = "Ad_" + k.id, G2 = "Ang_" + k.id, Y2 = "Y_" + k.id;
        /* o raio de onde o barrilete tira o tubo = o MAIOR entre o corpo e o diâmetro nominal (js/hidbarrilete.js Rface), não a proporção 0,993 do desenho */
        var RF = e.id === "hid-caixa-dagua" ? "se(Diametro_corpo > Diametro; Diametro_corpo; Diametro)/2" : r.R;
        k.x = "se(" + A + " > 0; (" + RF + " + 0.003 + " + A + "/2000)*cos(" + G2 + "*57.2957795); " + k.x + ")";   /* hid:ok rad → graus; 0,003 = a folga que o barrilete deixa da face; Ad_/2000 = raio do tubo */
        k.y = "se(" + A + " > 0; " + Y2 + "; " + k.y + ")";
        k.z = "se(" + A + " > 0; -(" + RF + " + 0.003 + " + A + "/2000)*sen(" + G2 + "*57.2957795); " + k.z + ")";   /* hid:ok idem */
      });
      if (e.id === "hid-cisterna") e.conectores.push({ id: "succao", nome: "Sucção da bomba", sistema: "agua_fria", dn: "DN_succao", x: "(" + r.R + ")*0.7071", y: "0.05", z: "(" + r.R + ")*0.7071",   /* hid:ok furo a 45° na parede do corpo */
        porta: "succao", papel: "succao", dir: dv("dir"), origemPos: "desenho", aConferir: "sucção da bomba da cisterna: posição e DN de reserva (o dimensionamento da bomba define)" }), e.geo.push(DN("DN_succao", null, "DN da sucção da bomba (cisterna)"));
      /* N23 (26/10/2026): a 2ª saída (coluna exclusiva da válvula de descarga) — só existe quando o Traçar a grava (Ad_saida2 > 0), no
         mesmo raio e cota da saída, girada de Ang_saida2. O cálculo a trata como o mesmo nó da saída (js/hidgrafo.js) */
      if (e.id !== "hid-cisterna") e.conectores.push({ id: "saida2", nome: "2ª saída (válvula de descarga)", sistema: "agua_fria", dn: "Ad_saida2", visivel: "Ad_saida2 > 0", porta: "distribuicao", papel: "saida", dir: dv("dir"), origemPos: "desenho", aConferir: "a direção acompanha Ang_saida2 (aqui, no ângulo 0)",
        x: "(" + r.R + " + " + (e.id === "hid-caixa-dagua" ? SAIDA_PONTA_CX : "0.026") + ")*cos(Ang_saida2*57.2957795)", y: Y_FURO, z: "-(" + r.R + " + " + (e.id === "hid-caixa-dagua" ? SAIDA_PONTA_CX : "0.026") + ")*sen(Ang_saida2*57.2957795)" });   /* hid:ok rad → graus (as fórmulas da família usam graus) */
    });
  })();

  /* --- incêndio e bomba: famílias GENÉRICAS (o catálogo extraído não traz cotas desses produtos) ---
     As medidas de reserva do hidrante, do extintor e do sprinkler são as das peças do js/biminst.js (PECAS);
     bomba é reserva. Tudo a conferir com o folheto do modelo escolhido. */
  var AV_GENERICA = "Sem cotas do produto nos catálogos extraídos: todas as cotas são padrão de reserva — conferir ou preencher com o modelo escolhido.";
  ESPECS.push({
    id: "hid-bomba", nome: "Bomba centrífuga (motor + voluta + base)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
    descricao: "Bomba centrífuga de eixo horizontal. Origem = piso, centro da base; eixo da bomba ao longo do X; sucção em −X, recalque para cima.",
    avisos: [AV_GENERICA, AV_CONECTOR],
    geo: [
      G("Comprimento", 0.55, [0.2, 1.5], null, "Comprimento da base (eixo da bomba)"),                                    /* hid:ok geometria de reserva */
      G("Largura", 0.25, [0.12, 0.8], null, "Largura da base e da voluta"),                                               /* hid:ok geometria de reserva */
      G("Altura", 0.32, [0.15, 1], null, "Altura total até a boca de recalque"),                                          /* hid:ok geometria de reserva */
      DN("DN_succao", null, "DN da sucção"), DN("DN_recalque", null, "DN do recalque"),
      /* LOTE 3-5 (13/11/2026): bocas pela ficha (Dancor CAM-W4C, Catálogo Geral 60 Hz p.160, letras C e B+J). 0 = desenho antigo (projeto gravado com o t-generico não mexe) */
      X("Eixo_succao", "comprimento", 0, "Dimensões", "Altura do eixo da sucção acima do piso (letra C da ficha); 0 = proporção antiga (0,03 + Largura/2)"),
      X("Recuo_recalque", "comprimento", 0, "Dimensões", "Distância da face da sucção ao eixo do recalque (letras B + J da ficha); 0 = proporção antiga (30 % do comprimento)")
    ],
    solidos: [],
    conectores: [
      { id: "succao", nome: "Sucção", sistema: "agua_fria", dn: "DN_succao", x: "-Comprimento/2", y: "se(Eixo_succao > 0; Eixo_succao; 0.03 + Largura/2)", z: "0", papel: "succao", dir: dv("esq"), origemPos: "desenho", aConferir: "tipo genérico: bocais de reserva; nos tipos Dancor, letra C da ficha" },
      { id: "recalque", nome: "Recalque", sistema: "agua_fria", dn: "DN_recalque", x: "-Comprimento/2 + se(Recuo_recalque > 0; Recuo_recalque; Comprimento*0.3)", y: "Altura", z: "0", papel: "recalque", dir: dv("cima"), origemPos: "desenho", aConferir: "tipo genérico: bocais de reserva; nos tipos Dancor, letras B + J e D da ficha" }
    ], material: "Azul",
    /* Dancor CAM-W4C (Catálogo Geral 60 Hz, p.160, "Dimensionais (mm)"): A 186 (1/4 e 1/3 cv) / 211 (1/2 cv); B 55; C 76; D 170; E 137; F 156; G 173,5; J 40;
       sucção 1" e recalque 3/4" BSP. Comprimento = A + B; Largura = F (pé); Altura = D (topo do bocal de recalque); a caixa de ligação chega a G = 173,5 */
    tiposFicha: [["14", "1/4 cv", 0.186, 6.1], ["13", "1/3 cv", 0.186, 6.1], ["12", "1/2 cv", 0.211, 6.4]].map(function (m) {
      return fichaQ("t-dancor-cam-w4c-" + m[0], "Dancor CAM-W4C " + m[1] + " — " + Math.round((m[2] + 0.055) * 1000) + " × 156 × 170 mm, sucção 1\", recalque 3/4\"",
        { Fabricante: "Dancor", Linha: "Série CAM — CAM W-4C (centrífuga de aplicação múltipla)", Codigo: "CAM-W4C " + m[1], Descricao_ficha: "Motobomba centrífuga CAM-W4C " + m[1] + ", monofásica, 3.500 rpm",
          Link_ficha: "https://www.dancor.com.br/wp-content/uploads/2021/11/cam-w4c-pbe_cat-1.pdf", Edicao_ficha: "Catálogo Geral 60 Hz, página 160 (arquivo publicado em 11/2021)", Pagina_ficha: 1, Pagina_cotas: 1,
          Cotas_ficha: "A=" + Math.round(m[2] * 1000) + "; B=55; C=76; D=170; E=137; F=156; G=173,5; H=69,8; I=8,7; J=40; peso " + String(m[3]).replace(".", ",") + " kg",
          Comprimento: Math.round((m[2] + 0.055) * 1000) / 1000, Largura: 0.156, Altura: 0.17, Eixo_succao: 0.076, Recuo_recalque: 0.095, DN_succao: 25, DN_recalque: 20 },   /* hid:ok cotas da ficha Dancor CAM-W4C p.160 */
        "Dancor, Catálogo Geral 60 Hz, CAM W-4C, p.160 (Dimensionais): A " + Math.round(m[2] * 1000) + ", B 55, C 76, D 170, F 156, J 40 mm", ["Recuo_recalque (B + J: leitura do desenho lateral)"]);
    }) });
  /* N23 (23/10/2026): BASE DE APOIO da caixa d'água elevada — pedido do Rogério: "se a pressão não atende, sugere elevar a caixa com base
     de apoio, madeira ou metálica, estrutura + caixa em cima, peso cheio no cálculo do apoio, orçada". As cotas e as seções vêm do
     dimensionamento (js/hidbaseapoio.js), gravadas na INSTÂNCIA; o preço da metálica (sem composição SINAPI) vai pela referência
     pública marcada PROVISÓRIA (Preco_unitario/Fonte_preco — o Orçamento do modelo a lança como "REF-MERC"); a de madeira, pelas
     composições SINAPI dos serviços (op "orcar"). */
  function IC(nome, def, desc) { var g = I(nome, def, null, desc); g.semConferir = true; return g; }
  ESPECS.push({
    id: "hid-base-caixa", nome: "Base de apoio da caixa d'água (madeira ou metálica)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
    descricao: "Torre de apoio da caixa d'água elevada: 4 pilares, 2 vigas, barrotes, tablado, travessas e contraventamento em X nas 4 faces. Origem = centro da base, no apoio (laje/forro); o topo do tablado é a base da caixa. Seções pelo dimensionamento (peso da caixa CHEIA).",
    avisos: ["As seções e as cotas vêm do pré-dimensionamento (Corrigir da pressão / Montar barrilete): o vento (NBR 6123) e a ligação na laje de apoio ficam com o RT."],
    geo: [
      IC("Lado", 1.3, "Lado do tablado (m)"), IC("Altura", 1.0, "Altura do apoio ao topo do tablado (m)"), IC("Secao_pilar", 0.15, "Seção quadrada do pilar (m)"),   /* hid:ok reserva de desenho: o dimensionamento grava */
      IC("Base_viga", 0.06, "Base da viga principal (m)"), IC("Altura_viga", 0.16, "Altura da viga principal (m)"), IC("Base_barrote", 0.06, "Base do barrote (m)"),   /* hid:ok reserva de desenho */
      IC("Altura_barrote", 0.12, "Altura do barrote (m)"), IC("Espessura_tablado", 0.025, "Espessura do tablado (m)"),   /* hid:ok reserva de desenho */
      X("N_barrotes", "numero", 4, "Instalação", "Número de barrotes sobre as vigas"), X("Metalica", "simnao", false, "Instalação", "Estrutura metálica (tubo quadrado, chapa xadrez); não = madeira serrada"),   /* hid:ok reserva de desenho */
      X("Peso_cheio_kN", "numero", 0, "Instalação", "Peso da caixa CHEIA que o apoio recebe (kN, característico) — do dimensionamento"),
      X("Preco_unitario", "numero", 0, "Instalação", "Preço da base (R$) quando não há composição SINAPI (a metálica): referência pública"),
      X("Fonte_preco", "texto", "", "Instalação", "Fonte do preço (base pública, código, data)"), X("Peca_catalogo", "texto", "", "Instalação", "Identificação da referência de preço"),
      X("Preco_provisorio", "simnao", false, "Instalação", "Preço provisório (cotar com o fornecedor)"), X("Motivo_preco", "texto", "", "Instalação", "Por que o preço é provisório"), X("Data_preco", "texto", "", "Instalação", "Data-base do preço")
    ],
    solidos: [], conectores: [], material: "madeira escura",
    /* os SERVIÇOS MEDIDOS da base (o Orçamento do modelo: op "orcar" com medida "servico:<id>"; o código é da instância — a madeira; a
       metálica vai pela referência pública e não usa estes). As medidas são as da forma (js/hidlouca.js geoBaseCaixa) */
    servicos: [
      { id: "pilares", descricao: "Pilares da base (4 × a altura do pilar)", unidade: "m", quantidade: "4 * max(Secao_pilar; Altura - Espessura_tablado - Altura_barrote - Altura_viga)", codigo: "" },
      { id: "vigas", descricao: "Vigas principais (2 × o lado)", unidade: "m", quantidade: "2 * Lado", codigo: "" },
      { id: "barrotes", descricao: "Barrotes (n × o lado)", unidade: "m", quantidade: "N_barrotes * Lado", codigo: "" },
      { id: "contravento", descricao: "Travessas e diagonais (X nas 4 faces)", unidade: "m", quantidade: "4 * (Lado - Secao_pilar) + 8 * raiz((Lado - 2 * Secao_pilar) * (Lado - 2 * Secao_pilar) + (Altura - Espessura_tablado - Altura_barrote - Altura_viga) * (Altura - Espessura_tablado - Altura_barrote - Altura_viga))", codigo: "" },
      { id: "tablado", descricao: "Tablado (lado × lado)", unidade: "m2", quantidade: "Lado * Lado", codigo: "" }
    ] });
  ESPECS.push({
    id: "hid-hidrante-abrigo", nome: "Abrigo de hidrante (mangueira + registro)", categoria: "equipamento", sistemas: ["incendio"], tipos: [], generico: true,
    descricao: "Abrigo de mangueira com porta de vidro. Origem = piso, centro da caixa; a parede fica em Z = −Profundidade/2.",
    avisos: [AV_GENERICA, AV_CONECTOR],
    /* LOTE 3-5 (13/11/2026): o abrigo de sobrepor do mercado é 90 × 60 × 17 cm (altura × largura × profundidade) — SINAPI insumo 20963
       (abrigo para mangueira de sobrepor 90 × 60 × 17 cm, chapa de aço) e EstriboFire (AECweb, produto 95368, chapa 21, 1 mangueira de 20 a 30 m).
       É COTA DE CATÁLOGO GENÉRICO (norma/insumo), não de desenho cotado de fabricante: o tipo diz isso em Conferir. */
    tiposFicha: [fichaQ("t-abrigo-sobrepor-90x60x17", "Abrigo de sobrepor 90 × 60 × 17 cm (chapa de aço, porta com visor)",
      { Fabricante: "(catálogo genérico — EstriboFire/AECweb)", Linha: "Abrigo para mangueira de sobrepor", Codigo: "EstriboFire 90x60x17 (AECweb 95368)", Descricao_ficha: "Abrigo para mangueira de incêndio, de sobrepor, 90 × 60 × 17 cm, chapa de aço com pintura vermelha e visor (a mesma descrição do insumo SINAPI 20963)",
        Link_ficha: "https://www.aecweb.com.br/produto/abrigo-para-mangueira-com-tampa-de-vidro-sobrepor/95368", Edicao_ficha: "descrição do insumo SINAPI 20963 + página do produto EstriboFire no AECweb, lidas em 13/11/2026", Pagina_ficha: 1, Pagina_cotas: 1,
        Cotas_ficha: "altura 900; largura 600; profundidade 170 mm", Largura: 0.6, Altura: 0.9, Profundidade: 0.17 },
      "SINAPI insumo 20963 (abrigo de sobrepor 90 × 60 × 17 cm) e EstriboFire/AECweb 95368 — cota genérica de catálogo", ["Largura, Altura e Profundidade: cota genérica (SINAPI 20963), sem desenho cotado de fabricante — conferir o abrigo comprado", "posição do registro dentro do abrigo: desenho"])],
    geo: [
      G("Largura", 0.75, [0.3, 1.5], null, "Largura do abrigo"),                                                           /* hid:ok geometria de reserva (peça hidrante_abrigo do biminst) */
      G("Altura", 0.9, [0.4, 1.8], null, "Altura do abrigo"),                                                              /* hid:ok geometria de reserva (peça hidrante_abrigo do biminst) */
      G("Profundidade", 0.3, [0.15, 0.6], null, "Profundidade do abrigo"),                                                 /* hid:ok geometria de reserva (peça hidrante_abrigo do biminst) */
      DN("DN_ramal", null, "DN da ligação do registro")
    ],
    solidos: [],
    conectores: [{ id: "entrada", nome: "Entrada do registro", sistema: "incendio", dn: "DN_ramal", x: "-Largura*0.25", y: "Altura*0.35", z: "-Profundidade/2", papel: "entrada", dir: dv("parede"), origemPos: "desenho", aConferir: "abrigo genérico: posição do registro de reserva" }], material: "Vermelho" });
  ESPECS.push({
    id: "hid-extintor", nome: "Extintor portátil", categoria: "equipamento", sistemas: ["incendio"], tipos: [], generico: true,
    descricao: "Extintor portátil. Origem = piso, centro do cilindro. Sem conector: não liga a rede. A família com fabricante, capacidade e preço por tipo é a inc-extintor (IT 16); esta fica para o Hidro (cálculo e templates).",
    avisos: [AV_GENERICA],
    tiposFicha: [{ id: "t-kidde-kb-p4abc55", nome: "Kidde Brasil KB-P4ABC55 — pó ABC 4 kg, 445 × Ø137 mm",
      valores: { Fabricante: "Kidde Brasil", Linha: "Convencional", Codigo: "KB-P4ABC55", Descricao_ficha: "Extintor portátil com carga de pó ABC, 2-A:20-B:C, ABNT NBR 15808", Link_ficha: "https://www.aecweb.com.br/produto/extintor-portatil-com-carga-de-po-abc-linha-convencional/38687", Edicao_ficha: "página de produto no AECweb (Kidde Brasil), lida em 28/10/2026", Pagina_ficha: 1, Pagina_cotas: 1, Cotas_ficha: "altura 445 mm; diâmetro 137 mm; peso bruto aprox. 6,1 kg", Diametro: 0.137, Altura: 0.445, A_conferir: false, Conferir: "" },   /* hid:ok cotas da ficha Kidde Brasil KB-P4ABC55 */
      fonte: "Kidde Brasil, KB-P4ABC55, página de produto no AECweb (Convencional): altura 445 mm, Ø 137 mm" }],
    geo: [
      G("Diametro", 0.18, [0.08, 0.4], null, "Diâmetro do cilindro"),                                                      /* hid:ok geometria de reserva (peça extintor do biminst: raio 0,09) */
      G("Altura", 0.55, [0.3, 1.2], null, "Altura total com a válvula")                                                    /* hid:ok geometria de reserva (peça extintor do biminst) */
    ],
    solidos: [], conectores: [], material: "Vermelho" });
  ESPECS.push({
    id: "hid-sprinkler", nome: "Chuveiro automático (sprinkler pendente)", categoria: "equipamento", sistemas: ["incendio"], tipos: [], generico: true,
    descricao: "Sprinkler pendente. Origem = a rosca de ligação, no teto; o corpo desce Altura abaixo dela.",
    avisos: [AV_GENERICA, AV_CONECTOR],
    tiposFicha: [{ id: "t-reliable-kfr56", nome: "Reliable KFR56 — pendente 1/2\" NPT, K 5,6, 57 mm, defletor Ø 24 mm",
      valores: { Fabricante: "Reliable", Linha: "KFR56 (SIN RA3614)", Codigo: "KFR56 pendente", Descricao_ficha: "Sprinkler pendente de resposta rápida, K 5,6 (80 métrico), rosca 1/2\" NPT ou ISO7-1R1/2", Link_ficha: "https://www.reliablesprinkler.com/files/bulletins/036.pdf", Edicao_ficha: "Reliable Bulletin 036, julho/2025", Pagina_ficha: 2, Pagina_cotas: 2, Cotas_ficha: "figura 1 (p.2): altura total 2 1/4\" (57 mm), defletor 1\" (24 mm); com protetor S-1 opcional 3 1/4\" (83 mm)", Diametro: 0.024, Altura: 0.057, A_conferir: true, Conferir: "DN_ramal (DN: o dimensionamento define)" },   /* hid:ok cotas da ficha Reliable Bulletin 036 p.2 (Figura 1) */
      fonte: "Reliable, Bulletin 036 (jul/2025), p.2, Figura 1: altura 57 mm e defletor Ø 24 mm (cotas no desenho, lidas na imagem)" }],
    geo: [
      G("Diametro", 0.06, [0.03, 0.12], null, "Diâmetro do defletor"),                                                     /* hid:ok geometria de reserva (peça chuveiro_automatico do biminst) */
      G("Altura", 0.06, [0.03, 0.15], null, "Altura da rosca ao defletor"),                                                /* hid:ok geometria de reserva (peça chuveiro_automatico do biminst) */
      DN("DN_ramal", null, "DN da rosca de ligação")
    ],
    solidos: [],
    conectores: [{ id: "entrada", nome: "Rosca de ligação", sistema: "incendio", dn: "DN_ramal", x: "0", y: "0", z: "0", papel: "entrada", dir: dv("cima"), origemPos: "extremidade", aConferir: "sprinkler genérico: pendente, o ramal chega por cima" }], material: "Metal cromado" });

  /* ============================================================ GEOMETRIA FIEL
   * (pedido do Rogério, 17/10/2026: "equipamentos modelados como nos catálogos".)
   * Cada família ganha FORMA RECONHECÍVEL, toda em FÓRMULA das cotas do tipo — nada de malha importada:
   * revolução (bacia, lavatório, cuba, reservatório, extintor, crivo), cilindro e caixa. O VOLUME
   * ENVOLVENTE é o de sempre (Largura × Altura × Profundidade do tipo): a forma preenche a caixa das cotas e
   * os conectores seguem nas posições de antes — o teste test-hid-geometria.js prova as duas coisas.
   * Detalhe do fabricante que o catálogo não dá (curvas, raios) é proporção de reserva sobre a cota — e
   * a família segue marcada "a conferir". Teto de triângulos por família: ver TETO_TRIANGULOS. */
  function S(v) { return String(v); }
  function cxs(id, nome, x, y, z, dx, dy, dz, mat, vis) {
    var s = { id: id, nome: nome, forma: "caixa", x: S(x), y: S(y), z: S(z), dx: S(dx), dy: S(dy), dz: S(dz), material: mat || "Material" };
    if (vis) s.visivel = vis;
    return s;
  }
  function cil(id, nome, eixo, x, y, z, r, h, mat, vis) {
    var s = { id: id, nome: nome, forma: "cilindro", eixo: eixo, x: S(x), y: S(y), z: S(z), raio: S(r), altura: S(h), material: mat || "Material" };
    if (vis) s.visivel = vis;
    return s;
  }
  function rev(id, nome, x, y, z, perfil, o) {
    o = o || {};
    var s = { id: id, nome: nome, forma: "revolucao", x: S(x), y: S(y), z: S(z), perfil: perfil.map(function (q) { return [S(q[0]), S(q[1])]; }), material: o.mat || "Material" };
    if (o.ex) s.ex = S(o.ex);
    if (o.ez) s.ez = S(o.ez);
    if (o.rot) s.rot = S(o.rot);
    if (o.eixo) s.eixo = o.eixo;
    if (o.segmentos) s.segmentos = o.segmentos;
    if (o.fechar) s.fechar = o.fechar;
    if (o.vis) s.visivel = o.vis;
    return s;
  }
  var CROMO = "Metal cromado", INOX = "Inox", LOUCA = "Louça branca", VIDRO = "Vidro";
  /* bacia: concha oval por revolução (r em fração do semi-eixo), borda, cavidade e assento */
  function concha(zc, alt) {
    return rev("corpo", "Bacia", "0", "0", zc, [["0.55", "0"], ["0.66", alt + "*0.3"], ["0.9", alt + "*0.66"], ["1", alt + "*0.86"], ["1", alt + "*0.92"],
      ["0.8", alt + "*0.92"], ["0.7", alt + "*0.8"], ["0.3", alt + "*0.74"], ["0", alt + "*0.72"]], { ex: "Largura/2", ez: "Comprimento/2", mat: LOUCA });
  }
  function assento(zc, alt) {
    return rev("assento", "Assento", "0", "0", zc, [["1", alt + "*0.92"], ["1", alt], ["0.74", alt], ["0.74", alt + "*0.92"]], { ex: "Largura/2", ez: "Comprimento/2", fechar: "perfil", mat: "Branco" });
  }
  /* cuba retangular oca (fundo + 4 paredes), do y0 ao topo y0+h */
  function cubaOca(pref, y0, h, w, p, e, mat) {
    return [
      cxs(pref + "-fundo", "Fundo", "0", y0, "0", w, e, p, mat),
      cxs(pref + "-frente", "Parede frontal", "0", y0, "(" + p + ")/2 - " + e + "/2", w, h, e, mat),
      cxs(pref + "-fundo-p", "Parede de trás", "0", y0, "-(" + p + ")/2 + " + e + "/2", w, h, e, mat),
      cxs(pref + "-esq", "Parede esquerda", "-(" + w + ")/2 + " + e + "/2", y0, "0", e, h, "(" + p + ") - 2*" + e, mat),
      cxs(pref + "-dir", "Parede direita", "(" + w + ")/2 - " + e + "/2", y0, "0", e, h, "(" + p + ") - 2*" + e, mat)
    ];
  }
  var GEO_FAM = {
    "hid-bacia-caixa-acoplada": function () {
      var zc = "-Esgoto_parede + Comprimento/2", zq = "-Esgoto_parede + Prof_caixa/2";
      return [concha(zc, "Altura_borda"), assento(zc, "Altura_borda"),
        cxs("caixa", "Caixa acoplada", "0", "Altura_borda", zq, "Largura*0.92", "Altura_total - Altura_borda - 0.045", "Prof_caixa", LOUCA),
        cxs("tampa-caixa", "Tampa da caixa", "0", "Altura_total - 0.045", "-Esgoto_parede + Prof_caixa/2 + 0.01", "Largura*0.96", "0.03", "Prof_caixa + 0.02", LOUCA),
        cil("botao", "Botão de descarga", "y", "0", "Altura_total - 0.015", zq, "0.022", "0.015", CROMO)];
    },
    "hid-bacia-convencional": function () {
      var zc = "-Esgoto_parede + Comprimento/2";
      return [concha(zc, "Altura_borda"), assento(zc, "Altura_borda")];
    },
    "hid-lavatorio-coluna": function () {
      var alt = "Altura_cuba", y0 = "Altura_borda - Altura_cuba";
      return [rev("cuba", "Lavatório", "0", y0, "0", [["0.38", "0"], ["0.8", alt + "*0.4"], ["1", alt + "*0.82"], ["1", alt], ["0.84", alt], ["0.74", alt + "*0.5"], ["0", alt + "*0.4"]],
          { ex: "Largura/2", ez: "Profundidade/2", mat: LOUCA }),
        cxs("respaldo", "Respaldo", "0", y0, "-Profundidade/2 + 0.015", "Largura*0.9", alt, "0.03", LOUCA),
        rev("coluna", "Coluna", "0", "0", "-Profundidade/2 + Raio_coluna*1.5", [["Raio_coluna*1.5", "0"], ["Raio_coluna*1.5", "0.03"], ["Raio_coluna", "0.12"], ["Raio_coluna*1.1", y0]], { mat: LOUCA })];
    },
    "hid-lavatorio-suspenso": function () {
      var alt = "Altura_cuba", y0 = "Altura_borda - Altura_cuba";
      return [rev("cuba", "Lavatório", "0", y0, "0", [["0.38", "0"], ["0.8", alt + "*0.4"], ["1", alt + "*0.82"], ["1", alt], ["0.84", alt], ["0.74", alt + "*0.5"], ["0", alt + "*0.4"]],
          { ex: "Largura/2", ez: "Profundidade/2", mat: LOUCA }),
        cxs("respaldo", "Respaldo", "0", y0, "-Profundidade/2 + 0.015", "Largura*0.9", alt, "0.03", LOUCA),
        cxs("semicoluna", "Coluna suspensa", "0", "(" + y0 + ")*0.6", "-Profundidade/2 + 0.06", "0.1", "(" + y0 + ")*0.4", "0.12", LOUCA)];
    },
    "hid-cuba-apoio": function () {
      var alt = "Altura_cuba";
      return [rev("cuba", "Cuba", "0", "0", "0", [["0.5", "0"], ["0.85", alt + "*0.3"], ["1", alt + "*0.7"], ["1", alt], ["0.88", alt], ["0.78", alt + "*0.35"], ["0", alt + "*0.28"]],
          { ex: "Largura/2", ez: "Profundidade/2", mat: LOUCA }),
        cil("valvula", "Válvula e sifão", "y", "0", "-Esgoto_abaixo_tampo", "0", "0.02", "Esgoto_abaixo_tampo", CROMO, "Esgoto_abaixo_tampo > 0")];
    },
    "hid-pia-cozinha": function () {
      var wc = "Largura*0.5", pc = "(Profundidade - 0.1)", lado = "(Largura - " + wc + ")/2";
      return [cxs("tampo-frente", "Tampo (frente)", "0", "-0.02", "Profundidade/2 - 0.025", "Largura", "0.02", "0.05"),
        cxs("tampo-tras", "Tampo (fundo)", "0", "-0.02", "-Profundidade/2 + 0.025", "Largura", "0.02", "0.05"),
        cxs("tampo-esq", "Escorredor (esquerda)", "-(Largura + " + wc + ")/4", "-0.02", "0", lado, "0.02", pc),
        cxs("tampo-dir", "Escorredor (direita)", "(Largura + " + wc + ")/4", "-0.02", "0", lado, "0.02", pc)
      ].concat(cubaOca("cuba", "-Altura_cuba", "Altura_cuba", wc, pc, "0.01"));
    },
    "hid-tanque-lavar": function () {
      var y0 = "Altura*0.55", cuba = cubaOca("cuba", y0, "Altura*0.4", "Largura", "Profundidade", "0.025", LOUCA);
      cuba[2] = cxs("cuba-respaldo", "Respaldo", "0", y0, "-Profundidade/2 + 0.0125", "Largura", "Altura*0.45", "0.025", LOUCA);
      return [cxs("coluna", "Coluna", "0", "0", "-Profundidade/2 + Profundidade*0.2", "Largura*0.45", y0, "Profundidade*0.4", LOUCA)].concat(cuba);
    },
    "hid-mictorio": function () {
      return [cxs("placa", "Placa traseira", "0", "0", "-Profundidade/2 + Profundidade*0.15", "Largura", "Altura", "Profundidade*0.3", LOUCA),
        rev("concha", "Concha", "0", "0", "Profundidade*0.1", [["0.45", "0"], ["0.75", "Altura*0.2"], ["1", "Altura*0.5"], ["0.9", "Altura*0.8"], ["0.6", "Altura*0.97"], ["0.3", "Altura"]],
          { ex: "Largura/2*0.92", ez: "Profundidade*0.4", mat: LOUCA })];
    },
    "hid-chuveiro": function () {
      return [cil("haste", "Haste", "y", "0", "0", "0.012", "0.012", "Altura", CROMO),
        cil("braco", "Braço", "z", "0", "Altura - 0.012", "0", "0.012", "Profundidade - Largura/2", CROMO),
        rev("crivo", "Crivo", "0", "Altura - 0.012 - Altura*0.3", "Profundidade - Largura/2", [["1", "0"], ["1", "Altura*0.06"], ["0.35", "Altura*0.3"]], { ex: "Largura/2", ez: "Largura/2", mat: CROMO })];
    },
    "hid-ducha-higienica": function () {
      var yc = "Largura/2";
      return [cil("canopla", "Canopla", "z", "0", yc, "0", "Largura/2 - 0.005", "0.01", CROMO),
        cil("corpo", "Corpo do registro", "z", "0", yc, "0.01", "0.014", "Profundidade*0.6", CROMO),
        cil("volante", "Volante", "y", "0", yc + " + 0.014", "Profundidade*0.4", "0.018", "0.012", CROMO),
        cil("ducha", "Ducha", "y", "0", "0.04", "Profundidade - 0.014", "0.011", "Altura - 0.04", CROMO)];
    },
    "hid-torneira": function () {
      var zc = "Largura/2";
      return [cil("canopla", "Canopla", "y", "0", "0", zc, "Largura*0.4", "0.02", CROMO),
        cil("corpo", "Corpo", "y", "0", "0", zc, "0.015", "Altura*0.85", CROMO),
        cil("bica", "Bica", "z", "0", "Altura*0.85 - 0.012", zc, "0.01", "Profundidade - Largura/2", CROMO),
        cil("arejador", "Arejador", "y", "0", "Altura*0.85 - 0.032", "Profundidade - 0.012", "0.012", "0.02", CROMO),
        cil("volante", "Volante", "y", "0", "Altura*0.85", zc, "Largura/2", "Altura*0.15", CROMO)];
    },
    "hid-misturador": function () {
      var zc = "Largura/2";
      return [cil("canopla-af", "Canopla (fria)", "z", "0.04", "0.03", "0", "0.03", "0.01", CROMO),
        cil("canopla-aq", "Canopla (quente)", "z", "-0.04", "0.03", "0", "0.03", "0.01", CROMO),
        cil("corpo-af", "Registro (frio)", "z", "0.04", "0.03", "0.01", "0.015", "Profundidade*0.4", CROMO),
        cil("corpo-aq", "Registro (quente)", "z", "-0.04", "0.03", "0.01", "0.015", "Profundidade*0.4", CROMO),
        cil("volante-af", "Volante (frio)", "z", "0.04", "0.03", "Profundidade*0.4", "0.025", "0.015", CROMO),
        cil("volante-aq", "Volante (quente)", "z", "-0.04", "0.03", "Profundidade*0.4", "0.025", "0.015", CROMO),
        cil("cruzeta", "Cruzeta", "x", "-0.04", "0.03", "0.012", "0.01", "0.08", CROMO),
        cil("coluna-central", "Coluna central", "y", "0", "0.03", "0.012", "0.012", "Altura - 0.042", CROMO),
        cil("bica", "Bica", "z", "0", "Altura - 0.012", "0", "0.011", "Profundidade", CROMO)];
    }
  };
  /* registros em linha: corpo ao longo do X (conectores nas pontas), castelo e manopla para cima; Altura inclui a manopla */
  function geoRegistro(tipo) {
    return function () {
      var r = "Profundidade/2", topo = "Altura - Profundidade/2";
      var s = [cil("corpo", "Corpo", "x", "-Comprimento/2", "0", "0", r, "Comprimento", CROMO),
        cil("castelo", "Castelo", "y", "0", "0", "0", "Profundidade*0.35", "(" + topo + ")*0.4", CROMO)];
      if (tipo === "esfera") {
        s.push(cil("haste", "Haste", "y", "0", "0", "0", "Profundidade*0.12", "(" + topo + ") - 0.008", CROMO));
        s.push(cxs("alavanca", "Alavanca", "0", "(" + topo + ") - 0.008", "0", "Comprimento*0.8", "0.008", "Profundidade*0.3", "Vermelho"));
      } else {
        s.push(cil("haste", "Haste", "y", "0", "0", "0", "Profundidade*0.12", "(" + topo + ") - 0.012", CROMO));
        s.push(cil("volante", "Volante", "y", "0", "(" + topo + ") - 0.012", "0", tipo === "pressao" ? "Profundidade*0.4" : r, "0.012", tipo === "pressao" ? CROMO : "Vermelho"));
      }
      return s;
    };
  }
  GEO_FAM["hid-registro-gaveta"] = geoRegistro("gaveta");
  GEO_FAM["hid-registro-pressao"] = geoRegistro("pressao");
  GEO_FAM["hid-registro-esfera"] = geoRegistro("esfera");
  GEO_FAM["hid-valvula-descarga"] = function () {
    /* FORMA DA BASE pela ficha (15/11/2026): corpo cilíndrico deitado no eixo do acionador, bocal de entrada em cima (sextavado) e saída embaixo com a porca de
       nylon branca, orelhas laterais, flange, castelo, haste e plaqueta; os dois bocais no prumo (z = −Embutir), a entrada em +Altura/2 e a saída em −Altura/2.
       Esta é a forma paramétrica da família; a malha de revolução (chanfros, mola, recartilha) é a de js/hidlouca.js (geoValvula) */
    var zr = "-Embutir-0.045";
    return [cil("corpo", "Corpo da base", "z", "0", "0", zr, "0.026", "0.083", "Latão"),
      cil("flange", "Flange do assento do castelo", "z", "0", "0", zr + "+0.0745", "0.034", "0.0085", "Latão"),
      cil("entrada", "Bocal de entrada (rosca fêmea)", "y", "0", "0", "-Embutir", "0.0215", "Altura_base*0.5-0.0125", "Latão"),
      cil("sextavado", "Sextavado da entrada", "y", "0", "Altura_base*0.5-0.0125", "-Embutir", "0.018", "0.0125", "Latão"),
      cil("saida", "Bocal de saída", "y", "0", "-Altura_base*0.5+0.009", "-Embutir", "0.0155", "Altura_base*0.5-0.009-0.014", "Latão"),
      cil("porca-nylon", "Porca de nylon da saída", "y", "0", "-Altura_base*0.5", "-Embutir", "0.0285", "0.025", "Branco"),
      cxs("orelha-esq", "Orelha de fixação esquerda", "-0.03125", "0", zr + "+0.081", "0.0275", "0.009", "0.004", "Latão"),
      cxs("orelha-dir", "Orelha de fixação direita", "0.03125", "0", zr + "+0.081", "0.0275", "0.009", "0.004", "Latão"),
      cil("castelo", "Castelo", "z", "0", "0", zr + "+0.0825", "0.0205", "0.018", "Latão"),
      cil("haste", "Haste de acionamento", "z", "0", "0", zr + "+0.1003", "0.005", "0.0162", CROMO),
      cxs("plaqueta", "Plaqueta cromada", "0", "0", zr + "+0.1185", "0.024", "0.017", "0.004", CROMO),
      cil("parafuso", "Parafuso de latão", "z", "0", "0", zr + "+0.1205", "0.0045", "0.0015", "Latão"),
      cxs("placa", "Acabamento na parede", "0", "0", "0.002", "0.11", "0.11", "0.004", CROMO),
      cil("botao", "Botão", "z", "0", "0", "0.004", "0.0155", "0.006", CROMO)];
  };
  GEO_FAM["hid-caixa-descarga-embutida"] = function () {
    return [cxs("corpo", "Caixa embutida", "0", "0", "-Espessura*0.075", "Largura", "Altura", "Espessura*0.85", "Branco"),
      cxs("placa", "Placa de acionamento", "0", "Altura*0.55", "Espessura*0.425", "Largura*0.7", "Altura*0.28", "Espessura*0.15", CROMO),
      cil("botao-1", "Botão (descarga menor)", "z", "-Largura*0.12", "Altura*0.69", "Espessura*0.4", "0.02", "Espessura*0.1", "Branco"),
      cil("botao-2", "Botão (descarga maior)", "z", "Largura*0.12", "Altura*0.69", "Espessura*0.4", "0.02", "Espessura*0.1", "Branco")];
  };
  GEO_FAM["hid-caixa-sifonada"] = function () {
    return [cxs("corpo", "Corpo", "0", "-Altura", "0", "Largura", "Altura - 0.008", "Profundidade", "PVC"),
      cxs("grelha", "Porta-grelha", "0", "-0.008", "0", "Largura", "0.008", "Profundidade", INOX),
      cil("grelha-ralo", "Grelha redonda", "y", "0", "-0.008", "0", "min(Largura; Profundidade)*0.36", "0.008", INOX)];
  };
  GEO_FAM["hid-ralo"] = function () {
    return [cil("corpo", "Corpo", "y", "0", "-Altura", "0", "min(Largura; Profundidade)/2*0.92", "Altura - 0.006", "PVC"),
      cil("aro", "Aro", "y", "0", "-0.006", "0", "min(Largura; Profundidade)/2", "0.006", INOX),
      cil("grelha", "Grelha", "y", "0", "-0.002", "0", "min(Largura; Profundidade)/2*0.8", "0.002", "Preto")];
  };
  GEO_FAM["hid-ralo-linear"] = function () {
    /* canal de inox + moldura + grelha com 14 fendas transversais (preto); a versão lisa troca a grelha por tampa rebaixada + a peça de porcelanato rente ao piso */
    var s = [cxs("canal", "Canal de inox", "0", "-Altura", "0", "Comprimento - 0.008", "Altura - 0.004", "Largura - 0.012", INOX),
      cxs("moldura", "Moldura", "0", "-0.004", "0", "Comprimento", "0.004", "Largura", INOX),
      cxs("grelha", "Grelha", "0", "-0.002", "0", "Comprimento - 0.012", "0.002", "Largura - 0.016", INOX, "1 - Grelha_lisa"),
      cxs("tampa-lisa", "Tampa lisa rebaixada", "0", "-0.012", "0", "Comprimento - 0.012", "0.004", "Largura - 0.016", INOX, "Grelha_lisa"),
      cxs("peca-porcelanato", "Peça de porcelanato (recebida na tampa)", "0", "-0.008", "0", "Comprimento - 0.016", "0.008", "Largura - 0.02", "Cinza claro", "Grelha_lisa"),
      cil("corpo-saida", "Corpo de saída", "y", "se(Saida_pos > 0.5; Comprimento/2 - 0.05; 0)", "-Altura - Altura_saida", "0", "max(0.02; se(DN_saida > 0; DN_saida; 40)/2000 + 0.008)", "Altura_saida + 0.002", "PVC")];
    var i, n = 14;
    for (i = 0; i < n; i++) s.push(cxs("fenda-" + (i + 1), "Fenda " + (i + 1), "-(Comprimento - 0.03)/2 + (Comprimento - 0.03)*" + (i + 0.5) / n, "-0.0024", "0", "(Comprimento - 0.03)/" + (n * 2.4), "0.0026", "Largura - 0.03", "Preto", "1 - Grelha_lisa"));
    /* 27/12/2026: os tipos "-ficha" (Desenho_ralo) trocam estas formas pela peça da foto do fabricante (js/hidlouca.js geoRaloLinear) */
    s.forEach(function (x) { x.visivel = x.visivel ? "Desenho_ralo < 1 e (" + x.visivel + ")" : "Desenho_ralo < 1"; });
    s.push({ id: "ficha", nome: "Ralo linear (forma da ficha)", forma: "gerada", gerador: "ralo_linear", x: "0", y: "0", z: "0", visivel: "Desenho_ralo > 0",
      p: { L: "Comprimento", W: "Largura", H: "Altura", Hs: "Altura_saida", des: "Desenho_ralo", sp: "se(Saida_pos > 0.5; 1; 0)" }, material: "Material",
      env: { x: "0", y: "-Altura - Altura_saida", z: "0", dx: "Comprimento", dy: "Altura + Altura_saida", dz: "Largura" } });
    return s;
  };
  function geoCaixaCil() {
    return [cil("corpo", "Corpo", "y", "0", "-Altura", "0", "Diametro/2", "Altura - 0.02", "PVC"),
      cil("tampa", "Tampa", "y", "0", "-0.02", "0", "Diametro/2", "0.02", "Cinza claro"),
      cxs("puxador", "Puxador da tampa", "0", "-0.01", "0", "Diametro*0.25", "0.01", "0.012", "Cinza escuro")];
  }
  GEO_FAM["hid-caixa-gordura"] = geoCaixaCil;
  GEO_FAM["hid-caixa-inspecao"] = geoCaixaCil;
  /* reservatórios Fortlev: corpo levemente cônico (base menor), aba da tampa e tampa abaulada; a cisterna e o tanque vão retos */
  function geoReservatorio(cisterna) {
    return function () {
      var R = "Diametro/2", H = "Altura";
      var perfil = cisterna
        ? [["0.97", "0"], ["0.97", H + "*0.9"], ["1", H + "*0.9"], ["1", H + "*0.93"], ["0.9", H + "*0.93"], ["0.3", H + "*0.985"]]
        : [["0.88", "0"], ["0.97", H + "*0.93"], ["1", H + "*0.93"], ["1", H + "*0.96"], ["0.92", H + "*0.96"], ["0.85", H + "*0.985"], ["0.15", H]];
      perfil = perfil.map(function (q) { return [R + "*" + q[0], q[1]]; });
      var s = [rev("corpo", "Reservatório", "0", "0", "0", perfil, { mat: cisterna ? "Concreto" : "Polietileno azul" })];
      if (cisterna) s.push(cil("boca", "Boca de inspeção", "y", "0", H + "*0.985", "0", R + "*0.3", H + "*0.015", "Cinza escuro"));
      s.push(cil("tubo-entrada", "Tubo de entrada", "x", "-" + R, H + "*0.985 - 0.015", "0", "0.015", "0.1", "PVC"));
      s.push(cil("tubo-saida", "Tubo de saída", "x", R + "*0.88", "0.02", "0", "0.02", R + "*0.12", "PVC"));
      return s;
    };
  }
  GEO_FAM["hid-caixa-dagua"] = geoReservatorio(false);
  GEO_FAM["hid-cisterna"] = geoReservatorio(true);
  GEO_FAM["hid-reservatorio-tanque"] = geoReservatorio(false);
  GEO_FAM["hid-bomba"] = function () {
    var yc = "se(Eixo_succao > 0; Eixo_succao; 0.03 + Largura/2)";
    return [cxs("base", "Base", "0", "0", "0", "Comprimento", "0.03", "Largura", "Cinza escuro"),
      cil("motor", "Motor", "x", "-Comprimento/2 + Comprimento*0.4", yc, "0", "Largura*0.4", "Comprimento*0.5", "Azul"),
      cil("ventilador", "Tampa do ventilador", "x", "-Comprimento/2 + Comprimento*0.9", yc, "0", "Largura*0.34", "Comprimento*0.1", "Preto"),
      cxs("caixa-ligacao", "Caixa de ligação", "-Comprimento/2 + Comprimento*0.65", yc + " + Largura*0.4", "0", "Comprimento*0.14", "Largura*0.12", "Largura*0.2", "Preto"),
      cil("voluta", "Voluta", "x", "-Comprimento/2 + Comprimento*0.18", yc, "0", "Largura/2", "Comprimento*0.22", "Ferro fundido"),
      cil("succao", "Boca de sucção", "x", "-Comprimento/2", yc, "0", "Largura*0.14", "Comprimento*0.18", "Ferro fundido"),
      cil("recalque", "Boca de recalque", "y", "-Comprimento/2 + Comprimento*0.3", yc, "0", "Largura*0.12", "Altura - (" + yc + ")", "Ferro fundido")];
  };
  GEO_FAM["hid-hidrante-abrigo"] = function () {
    var t = "0.04";
    /* FAMÍLIAS R2 (print): a caixa era um bloco cheio e escondia a mangueira atrás do vidro — agora é a caixa de chapa ABERTA na frente
       (fundo + 4 laterais), como o abrigo do catálogo, e a mangueira aparece pelo visor */
    var ch = "0.008";
    return [cxs("corpo", "Fundo do abrigo", "0", "0", "-Profundidade/2 + " + ch + "/2", "Largura", "Altura", ch, "Vermelho"),
      cxs("lat-esq", "Lateral (esquerda)", "-Largura/2 + " + ch + "/2", "0", "0", ch, "Altura", "Profundidade", "Vermelho"),
      cxs("lat-dir", "Lateral (direita)", "Largura/2 - " + ch + "/2", "0", "0", ch, "Altura", "Profundidade", "Vermelho"),
      cxs("teto", "Teto", "0", "Altura - " + ch, "0", "Largura", ch, "Profundidade", "Vermelho"),
      cxs("piso", "Fundo de baixo", "0", "0", "0", "Largura", ch, "Profundidade", "Vermelho"),
      cxs("vidro", "Porta de vidro", "0", "Altura*0.06", "Profundidade/2 - 0.005", "Largura - 2*" + t, "Altura - 0.12*Altura", "0.01", VIDRO),
      cxs("moldura-sup", "Moldura (alto)", "0", "Altura - " + t, "Profundidade/2 - 0.01", "Largura", t, "0.02", "Vermelho"),
      cxs("moldura-inf", "Moldura (baixo)", "0", "0", "Profundidade/2 - 0.01", "Largura", t, "0.02", "Vermelho"),
      cxs("moldura-esq", "Moldura (esquerda)", "-Largura/2 + " + t + "/2", "0", "Profundidade/2 - 0.01", t, "Altura", "0.02", "Vermelho"),
      cxs("moldura-dir", "Moldura (direita)", "Largura/2 - " + t + "/2", "0", "Profundidade/2 - 0.01", t, "Altura", "0.02", "Vermelho"),
      cil("rolo", "Mangueira enrolada", "z", "Largura*0.15", "Altura*0.5", "-Profundidade/2 + 0.03", "Altura*0.18", "Profundidade*0.4", "Branco"),
      cil("registro", "Registro", "z", "-Largura*0.25", "Altura*0.35", "-Profundidade/2", "0.03", "Profundidade*0.5", "Latão")];
  };
  GEO_FAM["hid-extintor"] = function () {
    var R = "Diametro/2", H = "Altura";
    return [rev("cilindro", "Cilindro", "0", "0", "0", [[R + "*0.62", "0"], [R, H + "*0.05"], [R, H + "*0.74"], [R + "*0.55", H + "*0.84"], [R + "*0.2", H + "*0.88"]], { mat: "Vermelho" }),
      cil("cabeca", "Cabeça e válvula", "y", "0", H + "*0.88", "0", R + "*0.3", H + "*0.1", "Preto"),
      cxs("alavanca", "Alavanca", "0", H + " - 0.012", "0", "0.03", "0.012", "Diametro*0.9", "Preto"),
      cil("manometro", "Manômetro", "z", "0", H + "*0.9", "0", "0.018", R + "*0.3", CROMO),
      /* LOTE 3-5: mangueira e difusor (Kidde KB-P4ABC55: a mangueira desce pela lateral até a presilha no cilindro) */
      cil("mangueira", "Mangueira", "y", R + " + 0.008", H + "*0.42", "0", "0.006", H + "*0.46", "Preto"),
      cil("difusor", "Difusor", "y", R + " + 0.008", H + "*0.36", "0", "0.009", H + "*0.06", "Preto"),
      cxs("presilha", "Presilha da mangueira", R + " - 0.002", H + "*0.36", "0", "0.016", "0.012", "0.02", "Preto")];
  };
  GEO_FAM["hid-sprinkler"] = function () {
    return [cil("niple", "Rosca", "y", "0", "-Altura*0.3", "0", "0.0107", "Altura*0.3", "Latão"),   /* 1/2\" NPT: Ø externo 21,3 mm */
      cil("corpo", "Corpo (chaves da rosca)", "y", "0", "-Altura*0.5", "0", "0.0095", "Altura*0.2", "Latão"),   /* Lote 1b: o corpo era mais largo que o defletor da ficha (Reliable KFR56: defletor Ø 24 mm, armação estreita); Ø de desenho, conferir */
      cxs("braco-1", "Braço (1)", "Diametro*0.33", "-Altura + 0.003", "0", "0.004", "Altura*0.5", "0.008", "Latão"),
      cxs("braco-2", "Braço (2)", "-Diametro*0.33", "-Altura + 0.003", "0", "0.004", "Altura*0.5", "0.008", "Latão"),
      cil("bulbo", "Ampola", "y", "0", "-Altura*0.9", "0", "0.003", "Altura*0.25", "Vermelho"),
      cil("defletor", "Defletor", "y", "0", "-Altura", "0", "Diametro/2", "0.003", "Latão")];
  };

  /* teto de triângulos por família (ver tools/test-hid-geometria.js, que mede e reprova passando disso) */
  /* o hidrômetro (corpo, relojoaria, porcas, dois registros e o cavalete, tudo em revolução) é peça de 1 por ligação: teto próprio, como o do pressurizador */
  var TETO_HIDROMETRO = 3200;   // hid:ok teto de desenho 3D do conjunto do hidrômetro
  var TETO_TRIANGULOS = 2000;                                                                                       /* hid:ok teto de desenho 3D por família */

  /* geometria de reserva dos metais: cotas do volume envolvente que a forma preenche (a conferir, como antes) */
  function padrao(id, nome, v) { ESPECS.forEach(function (e) { if (e.id === id) e.geo.forEach(function (g) { if (g.nome === nome) g.def = v; }); }); }
  padrao("hid-chuveiro", "Largura", 0.15); padrao("hid-chuveiro", "Altura", 0.35); padrao("hid-chuveiro", "Profundidade", 0.25);  /* hid:ok geometria de reserva: crivo Ø150, braço de parede */
  padrao("hid-ducha-higienica", "Largura", 0.168); padrao("hid-ducha-higienica", "Altura", 0.16); padrao("hid-ducha-higienica", "Profundidade", 0.09);  /* hid:ok geometria do desenho Docol Trio pág. 44 (registro + suporte com o gatilho ao lado) */
  padrao("hid-misturador", "Largura", 0.14); padrao("hid-misturador", "Altura", 0.16); padrao("hid-misturador", "Profundidade", 0.17);  /* hid:ok geometria de reserva: duas manoplas a ±0,04 */
  /* hid:geometria-inicio — ============================================ GEOMETRIA REAL (QUALIDADE VISUAL 3)
   * (17/10/2026: o Rogério reprovou o 3D — "a bacia e o lavatório viraram caixas brancas".) A forma de cada
   * louça, metal e equipamento passa a ser GERADA pelo js/hidlouca.js (loft de seções, torno, tubo varrido,
   * caixa arredondada) a partir das MESMAS cotas do tipo: o sólido { forma: "gerada" } leva o nome do gerador e
   * os parâmetros dele em fórmula. Os CONECTORES não mudam (são da frente de traçado). Detalhe que o catálogo não
   * dá (curva da louça, raio, espessura, posição da torneira) é PROPORÇÃO DE DESENHO RA sobre a cota — aviso
   * AV_FORMA em toda família gerada. Sem o gerador carregado, valem as formas de antes (GEO_FAM) e a caixa `env`.
   * Nenhum objeto, malha ou nome de fabricante: só "bacia com caixa acoplada", "lavatório com coluna"…
   * Os números deste bloco são desenho, nunca valor de norma. */
  var Lou = carregar("HidLouca", "hidlouca.js");
  var AV_FORMA = "Forma 3D desenhada pela RA a partir das cotas do catálogo (curvas, raios, espessuras e a posição de metais/sifão são proporção de desenho, não cota do fabricante): para o objeto oficial, importe a família do fabricante (Biblioteca de famílias › Importar família).";
  /* parâmetro extra da família: liga/desliga (instância) ou lido da DESCRIÇÃO do catálogo (tipo) — não entra no "Conferir" */
  function XI(nome, tipoDado, def, grupo, desc) { var x = X(nome, tipoDado, def, grupo, desc); x.instancia = true; return x; }   /* parâmetro de INSTÂNCIA (cada caixa o seu prolongador) */
  function X(nome, tipoDado, def, grupo, desc, le) { return { nome: nome, tipoDado: tipoDado, def: def, faixa: null, le: le || null, desc: desc, grupo: grupo, semConferir: true }; }
  function DESC(re, sim, nao) { return function (it) { return { v: re.test(txt(it.descricao)) ? sim : nao, origem: "catalogo" }; }; }
  var METAIS = X("Com_metais", "simnao", true, "Instalação", "Desenha os metais, a válvula, o sifão e os engates (desligue quando a torneira/o sifão for outra família)");
  /* BANCADA DE PEDRA SOB A CUBA (pedido 247, 30/12/2026): desligada por padrão; a geometria mora em js/hidlouca.js (bancadaDePedra). Medidas iniciais = as
     do módulo de marmoraria (bancada de banheiro: saia de 10 cm, frontão de 10 cm) com 1,20 × 0,55 m; a pessoa acerta nas Propriedades */
  function pedraX(pedra, m) {
    var G = "Bancada de pedra"; m = m || {};
    return [XI("Com_pedra", "simnao", false, G, "Desenha a bancada de pedra sob a cuba, com o recorte, a saia e o frontão"),
      comLista(XI("Pedra_material", "texto", pedra, G, "Pedra da bancada (as do módulo de marmoraria)"), nomesDePedra(pedra)),
      XI("Pedra_outra", "texto", "", G, "Outra pedra: digite o nome; preenchido, vale no lugar da lista"),
      XI("Pedra_comprimento", "comprimento", m.comp || 1.2, G, "Comprimento do tampo"), XI("Pedra_profundidade", "comprimento", m.prof || 0.55, G, "Profundidade do tampo, da parede à borda da frente"),
      XI("Pedra_espessura", "comprimento", 0.02, G, "Espessura da pedra"),
      XI("Pedra_posicao", "comprimento", 0, G, "Da ponta esquerda do tampo ao eixo da cuba; 0 = cuba no meio"),
      XI("Frontao_altura", "comprimento", 0.1, G, "Altura do frontão (rodabanca) no fundo; 0 = sem"),
      XI("Saia_altura", "comprimento", m.saia || 0.1, G, "Altura da saia medida do topo do tampo; 0 = sem"),
      XI("Pedra_borda_boleada", "simnao", true, G, "Quina boleada na borda da frente e no recorte da cuba de embutir")];
  }
  function comLista(p, opcoes) { p.opcoes = opcoes; return p; }
  /* os nomes do catálogo de pedras da marmoraria, sem as grafias repetidas ("... (chapa)"); sem o catálogo carregado, a lista curta */
  function nomesDePedra(padrao) {
    var M = carregar("MarmorariaDados", "marmorariadados.js"), o = [padrao];
    ((M && M.pedras) || []).forEach(function (p) { if (p.nome.indexOf("(") < 0 && o.indexOf(p.nome) < 0) o.push(p.nome); });
    if (o.length < 2) ["Branco Dallas", "Preto São Gabriel", "Cinza Corumbá", "Verde Ubatuba"].forEach(function (n) { if (o.indexOf(n) < 0) o.push(n); });
    return o;
  }
  var TAMPA = X("Tampa_aberta", "simnao", true, "Instalação", "Tampa do assento levantada (padrão: sim — a vista de cima mostra a abertura do assento, não um bloco)");
  /* N23 (26/10/2026): os ADAPTADORES COM FLANGE da caixa no DN real (antes Ø 52 mm fixo). Quem grava é o Traçar automaticamente
     (js/hidbarrilete.js); 0 = DN 25 na entrada/saída e a peça não desenhada no extravasor, na limpeza e na 2ª saída. Ângulo em
     radianos a partir da saída (o eixo +X da família); cota em m acima da base. */
  var GA = "Adaptadores (Traçar)";
  var ADAPT_X = [X("Ad_entrada", "numero", 0, GA, "DN do adaptador da entrada (boia), mm"), X("Y_entrada", "numero", 0, GA, "Cota do eixo da entrada (boia) acima da base (m); 0 = 86 % do corpo"), X("Ad_saida", "numero", 0, GA, "DN do adaptador da saída, mm"), X("Y_saida", "numero", 0, GA, "Cota do eixo da saída acima da base (m); 0 = 3 cm"),
    X("Ad_saida2", "numero", 0, GA, "DN da 2ª saída (coluna exclusiva da válvula de descarga), mm; 0 = sem"), X("Ang_saida2", "numero", 0, GA, "Ângulo da 2ª saída (rad, a partir da 1ª)"),
    X("Ad_extravasor", "numero", 0, GA, "DN do adaptador do extravasor (ladrão), mm; 0 = sem"), X("Ang_extravasor", "numero", 0, GA, "Ângulo do extravasor (rad, a partir da saída)"), X("Y_extravasor", "numero", 0, GA, "Cota do eixo do extravasor acima da base (m)"),
    X("Ad_limpeza", "numero", 0, GA, "DN do adaptador da limpeza, mm; 0 = sem"), X("Ang_limpeza", "numero", 0, GA, "Ângulo da limpeza (rad, a partir da saída)"), X("Y_limpeza", "numero", 0, GA, "Cota do eixo da limpeza acima da base (m)")];
  ADAPT_X.forEach(function (x) { x.instancia = true; });   /* de cada caixa (o Traçar grava na instância), não do tipo */
  /* LIGAÇÕES DA CAIXA D'ÁGUA (14/11/2026, pedido do Rogério — foto da caixa de cobertura): entrada com torneira de boia, saída e limpeza com registro
     de gaveta, extravasor com o tubo descendente. Sim = desenha as quatro bocas modeladas (o DN vem de DN_entrada/saída/extravasor/limpeza; 0 = 25/32/32/32).
     ⚠ some sozinho quando o Traçar gravou Ad_saida (os tubos e registros reais são os do barrilete; desenhar de novo duplicaria). Só desenho:
     nenhum conector, quantitativo ou serviço lê este parâmetro. */
  var LIGACOES = X("Com_ligacoes", "simnao", true, "Instalação", "Desenha as ligações da caixa: entrada com torneira de boia, saída e limpeza com registro de gaveta, extravasor com tubo descendente (DN em DN_entrada, DN_saida, DN_extravasor, DN_limpeza; 0 = 25/32/32/32 mm)");
  /* cada família → { g: gerador, p: {chave: fórmula}, env: caixa de reserva, x: parâmetros extras } */
  var CX_INSPECAO = [G("Corpo_diametro", 0.332, [0.2, 0.5], L("A"), "Ø do tambor (letra A da ficha, pág. 8)"), G("Corpo_altura", 0.201, [0.1, 0.5], L("B"), "Altura do tambor sob a tampa (letra B, pág. 8)"),   /* hid:ok geometria: o padrão é a DN300 da ficha */
    G("Largura_bocais", 0.424, [0.3, 0.7], L("C1"), "Largura nos bocais, eixo X (letra C1, pág. 8)"), G("Largura_bocais_z", 0.386, [0.3, 0.7], L("C2"), "Largura nos bocais, eixo Z (letra C2, pág. 8)"),   /* hid:ok geometria */
    G("Tampa_lado", 0.321, [0.2, 0.5], L("F"), "Lado da tampa quadrada (letra F, pág. 8)"), G("Tampa_esp", 0.047, [0.02, 0.1], L("G"), "Espessura da tampa (letra G, pág. 8)")];   /* hid:ok geometria */
  /* METAIS (24/12/2026): a forma e o volume de cada torneira/misturador saem do USO escrito na descrição do catálogo; as cotas (m) são as dos
     desenhos cotados do catálogo geral Docol (torneiras págs. 44/45/91, misturadores págs. 44/91). Modelo sem desenho próprio usa o do mesmo uso
     ("interpretado": fica em Conferir) */
  function usoTorneira(d) { return /Jardim|Tanque/i.test(d) ? 0 : /PressMatic|Press /i.test(d) ? 6 : /Cozinha|Pia/i.test(d) ? (/Parede/i.test(d) ? 4 : 3) : /Parede|Longa/i.test(d) ? 5 : /Bica Alta/i.test(d) ? 2 : 1; }
  function usoMisturador(d) { return /Bid[eê]/i.test(d) ? 4 : /Cozinha|Pia/i.test(d) ? (/Parede/i.test(d) ? 3 : 2) : /Parede|Banheira|Chuveiro|Ducha/i.test(d) ? 1 : 0; }
  var COTAS_METAL = {   /* [Largura, Altura, Profundidade] por uso */
    "hid-torneira": [[0.057, 0.118, 0.108], [0.060, 0.083, 0.154], [0.099, 0.210, 0.178], [0.099, 0.347, 0.233], [0.099, 0.310, 0.257], [0.057, 0.094, 0.150], [0.046, 0.118, 0.135]],   /* hid:ok geometria dos desenhos cotados Docol págs. 44, 45 e 91 (uso 6 sem desenho: a conferir) */
    "hid-misturador": [[0.260, 0.210, 0.176], [0.260, 0.090, 0.170], [0.322, 0.347, 0.233], [0.322, 0.294, 0.257], [0.230, 0.054, 0.110]] };   /* hid:ok geometria dos desenhos cotados Docol págs. 44 e 91 (misturador de parede de lavatório sem desenho: a conferir) */
  var PROL_DESC = "Prolongador DN 300 entre o corpo e o porta-tampa (0 = sem): o corpo e as bocas descem essa altura e a tampa fica no piso. Altura útil: Amanco 70900 = 170 mm, 70901 = 390 mm (FT pág. 10); Tigre 27801552 (cortável)";   // hid:ok texto/padrão neutro da ficha
  /* a forma e os eixos das caixas Amanco da ficha (26/12/2026) */
  var PAR_AMANCO = [X("Estilo_amanco", "simnao", false, "Forma 3D", "Caixa Amanco pelo desenho da ficha FTC000003 (PVC bege, bolsas abertas, sifão/calha, tampa redonda na moldura quadrada) — o tipo da ficha liga"),
    X("Com_tampa", "simnao", true, "Forma 3D", "Desenha o porta-tampa e a tampa (o corpo vendido sozinho não os inclui)"), X("Com_cesto", "simnao", false, "Forma 3D", "Desenha o cesto de limpeza da caixa de gordura"),
    X("Bocal_saida", "comprimento", 0, "Dimensões", "Do eixo da caixa à ponta da bolsa de saída (desenho da ficha)"), X("Bocal_entrada", "comprimento", 0, "Dimensões", "Do eixo da caixa à ponta das bolsas de entrada (desenho da ficha)"),   // hid:ok texto/padrão neutro da ficha
    X("Desnivel_entrada", "comprimento", 0, "Dimensões", "Eixo da entrada acima do eixo da saída (desenho da ficha)")];   // hid:ok texto/padrão neutro da ficha
  /* 28/12/2026: a forma do próprio código (js/hidloucaforma.js). Só os tipos conferidos no desenho cotado ligam (js/hidfichadesenho.js); 0 = a forma geral */
  var FORMA_LOUCA = X("Desenho_louca", "inteiro", 0, "Forma 3D", "Código da louça cujo desenho cotado dá a forma (silhuetas de lado, de frente e de cima); 0 = a forma geral, só com as cotas da ficha"),
    FORMA_COLUNA = X("Desenho_coluna", "inteiro", 0, "Forma 3D", "Código da coluna cujo desenho cotado dá a forma; 0 = a coluna geral");
  var GERADA = {
    "hid-bacia-caixa-acoplada": { g: "bacia_caixa", p: { L: "Largura", C: "Comprimento", Hb: "Altura_borda", Ht: "Altura_total", Pc: "Prof_caixa", Ep: "Esgoto_parede", Aa: "Agua_altura", Al: "Agua_lateral", aberta: "Tampa_aberta", metais: "Com_metais", reto: "Formato_reto", alavanca: "Alavanca_lateral", des: "Desenho_louca" },
      env: ["0", "0", "-Esgoto_parede + Comprimento/2", "Largura", "Altura_total", "Comprimento"], x: [METAIS, TAMPA, X("Formato_reto", "simnao", false, "Forma 3D", "Bacia e assento de cantos retos (Celite 54361/54359/66353); não = arredondada"),
        X("Alavanca_lateral", "simnao", false, "Forma 3D", "Descarga por alavanca na frente da caixa (Celite 54361/54359); não = botão duplo na tampa"), FORMA_LOUCA] },
    "hid-bacia-convencional": { g: "bacia_valvula", p: { L: "Largura", C: "Comprimento", Hb: "Altura_borda", Ep: "Esgoto_parede", Aa: "Agua_altura", Al: "Agua_lateral", aberta: "Tampa_aberta", metais: "Com_metais", des: "Desenho_louca" },
      env: ["0", "0", "-Esgoto_parede + Comprimento/2", "Largura", "Altura_borda", "Comprimento"], x: [METAIS, TAMPA, FORMA_LOUCA] },
    "hid-lavatorio-coluna": { g: "lavatorio", p: { W: "Largura", P: "Profundidade", Hb: "Altura_borda", Hc: "Altura_cuba", Rc: "Raio_coluna", Aa: "Agua_altura", Ea: "Esgoto_altura", Af: "Agua_afastamento", suspenso: "0", reta: "Coluna_reta", metais: "Com_metais", semColuna: "Sem_coluna", costas: "Costas_altura", des: "Desenho_louca", colDes: "Desenho_coluna" },
      env: ["0", "se(Sem_coluna; Altura_borda - Altura_cuba; 0)", "0", "Largura", "se(Costas_altura > 0; Costas_altura; se(Sem_coluna; Altura_cuba; Altura_borda))", "Profundidade"], x: [METAIS, X("Coluna_reta", "simnao", false, "Forma 3D", "Coluna lisa e reta (Celite 12201); não = coluna com cintura e pé aberto"),
        X("Sem_coluna", "simnao", false, "Forma 3D", "Lavatório preso só na parede ou apoiado em bancada, com o sifão aparente (Celite 91038, 32036, 04013, 10165)"),
        X("Costas_altura", "comprimento", 0, "Forma 3D", "Altura do painel de louça na parede, a partir do pé da bacia (Celite 04038, cota E); 0 = não tem"), FORMA_LOUCA, FORMA_COLUNA] },
    "hid-lavatorio-suspenso": { g: "lavatorio", p: { W: "Largura", P: "Profundidade", Hb: "Altura_borda", Hc: "Altura_cuba", Rc: "0.055", Aa: "Agua_altura", Ea: "Esgoto_altura", Af: "Agua_afastamento", suspenso: "1", metais: "Com_metais", des: "Desenho_louca", colDes: "Desenho_coluna" },
      env: ["0", "Altura_borda - Altura_cuba", "0", "Largura", "Altura_cuba", "Profundidade"], x: [METAIS, FORMA_LOUCA, FORMA_COLUNA] },
    "hid-cuba-apoio": { g: "cuba", p: { W: "Largura", P: "Profundidade", Hc: "Altura_cuba", Ea: "Esgoto_abaixo_tampo", Dp: "Distancia_parede", modelo: "Modelo_cuba", ret: "Retangular", metais: "Com_metais", parede: "Torneira_de_parede", Aw: "Agua_acima_tampo", Af: "Agua_afastamento", quente: "Agua_quente", des: "Desenho_louca", Ab: "Agua_abaixo_tampo", Ed: "Engate_diametro", pd: "Com_pedra", pdC: "Pedra_comprimento", pdP: "Pedra_profundidade", pdE: "Pedra_espessura", pdX: "Pedra_posicao", pdF: "Frontao_altura", pdS: "Saia_altura", pdB: "Pedra_borda_boleada", pedra: "@Pedra_material", pedraOutra: "@Pedra_outra", cod: "@Codigo" },
      env: ["0", "0", "0", "Largura", "Altura_cuba", "Profundidade"],
      x: [METAIS, X("Modelo_cuba", "inteiro", 0, "Forma 3D", "0 = de apoio (sobre o tampo), 1 = de embutir/sobrepor (a cuba que não diz \"de apoio\" nem \"semi-encaixe\" é de embutir), 2 = de semi-encaixe — lido da descrição do catálogo", function (it) { var d = txt(it.descricao); return { v: /APOIO/i.test(d) ? 0 : (/SEMI/i.test(d) ? 2 : 1), origem: "catalogo" }; }),
        X("Retangular", "simnao", false, "Forma 3D", "Cuba retangular/quadrada (lido da descrição do catálogo); não = oval/redonda", DESC(/RETANG|QUADRAD|QR?\s*\d/i, 1, 0)), FORMA_LOUCA].concat(pedraX("Branco Dallas")) },
    "hid-pia-cozinha": { g: "pia", p: { L: "Largura", P: "Profundidade", Hc: "Altura_cuba", metais: "Com_metais", Dp: "Distancia_parede", pd: "Com_pedra", pdC: "Pedra_comprimento", pdP: "Pedra_profundidade", pdE: "Pedra_espessura", pdX: "Pedra_posicao", pdF: "Frontao_altura", pdS: "Saia_altura", pdB: "Pedra_borda_boleada", pedra: "@Pedra_material", pedraOutra: "@Pedra_outra", cod: "@Codigo" }, env: ["0", "-Altura_cuba", "0", "Largura", "Altura_cuba", "Profundidade"], x: [METAIS] },
    "hid-tanque-lavar": { g: "tanque", p: { W: "Largura", P: "Profundidade", H: "Altura", metais: "Com_metais", des: "Desenho_louca" }, env: ["0", "0", "0", "Largura", "Altura", "Profundidade"], x: [METAIS, FORMA_LOUCA] },
    "hid-mictorio": { g: "mictorio", p: { W: "Largura", P: "Profundidade", H: "Altura", Ya: "Agua_altura", Ye: "Esgoto_altura", metais: "Com_metais", des: "Desenho_louca" }, env: ["0", "0", "0", "Largura", "Altura", "Profundidade"], x: [METAIS, FORMA_LOUCA] },
    "hid-chuveiro": { g: "chuveiro", p: { L: "se(Eletrico; Largura; Cl_diametro)", H: "se(Eletrico; Altura; Cl_queda)", P: "se(Eletrico; Profundidade; Cl_alcance)", eletrico: "Eletrico", est: "1", des: "Desenho_chuveiro" },
      env: ["0", "se(Eletrico; 0; -Cl_queda)", "se(No_teto; 0; se(Eletrico; Profundidade; Cl_alcance)/2)", "se(Eletrico; Largura; Cl_diametro)", "se(Eletrico; Altura; Cl_queda)", "se(Eletrico; Profundidade; Cl_alcance)"],
      x: [X("Eletrico", "simnao", false, "Instalação", "Chuveiro elétrico (corpo com resistência) no lugar da ducha metálica — mantém o desenho de chuveiro elétrico"),
        X("No_teto", "simnao", false, "Forma 3D", "Chuveiro de teto: a peça desce do ponto, centrada nele"),
        X("Desenho_chuveiro", "inteiro", 0, "Forma 3D", "Forma própria do desenho cotado Docol: 0 = Clássico; 1 e 2 Square, 3 e 4 Bilbao, 5 e 6 Fiji, 7 Technoshower, 8 e 9 Barcelona, 10 Clássico de teto, 11 a 15 Lumina (cromado e cores), 16 Tradicional de teto, 17 BonnaDucha de teto, 18 Éden, 19 BonnaDucha, 20 Alta Segurança"),
        X("Cl_diametro", "comprimento", 0.0958, "Dimensões", "Ø do crivo do Docol Clássico (catálogo geral pág. 186: 95,8 mm) — chuveiro de parede NÃO elétrico"),   /* hid:ok Docol pág. 186 */
        X("Cl_queda", "comprimento", 0.1137, "Dimensões", "Do eixo do braço à face do crivo (pág. 186: 113,7 mm)"),   /* hid:ok Docol pág. 186 */
        X("Cl_alcance", "comprimento", 0.2237, "Dimensões", "Da parede à borda do crivo (pág. 186: 223,7 mm)")] },   /* hid:ok Docol pág. 186 */
    "hid-ducha-higienica": { g: "ducha_higienica", p: { W: "Largura", H: "Altura", P: "Profundidade", des: "Desenho_ducha" }, env: ["0", "-Altura*0.8", "Profundidade/2", "Largura", "Altura", "Profundidade"], x: [X("Desenho_ducha", "inteiro", 0, "Forma 3D", "Forma própria do desenho cotado Docol (volante da linha, canopla e gatilho); 0 = a ducha genérica da família")] },
    "hid-torneira": { g: "torneira", p: { W: "Largura", H: "Altura", P: "Profundidade", modelo: "Modelo_torneira", uso: "Uso_metal", des: "Desenho_metal" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"],
      x: [X("Desenho_metal", "inteiro", 0, "Forma 3D", "Forma própria da linha, do desenho cotado: 0 = a forma do uso; 1 e 2 Square de parede, 3 e 4 Epic de mesa, 5 Mangiare, 6 City de parede, 7 longa 1158, 8 a 12 Brilho (mesa, bica alta, misturador, tanque 1134, jardim 1130), 13 a 18 Pertutti, 19 a 26 cozinha Brilho e Pertutti, 27 a 31 Itapema Bella, 32 a 34 Delicatta, 35 a 39 Riva, 40 a 43 Docolinova, 44 a 48 Street, 49 a 52 Triplus, 53 a 57 Lóggica, 58 a 61 Next, 62 a 66 City, 67 a 70 City preta e branca, 71 a 83 Square, Square Edge e Square Cross, 84 a 86 Epic, 87 a 92 Kira, 93 a 97 Priori, 98 a 102 Provence, 103 a 107 Astor, 108 a 111 Match, 112 a 116 Adhara, 117 a 128 Stillo, 129 Uno monobloco, 130 a 143 cozinha Itapema Bella, Delicatta e Riva, 144 a 155 cozinha Vitta, Inova e Trio, 156 a 167 cozinha Street, Triplus e Uno, 168 a 181 cozinha City, Degusto, Áttica, Lóggica e Monet, 182 a 195 monocomandos Epic, Priori, Kira, Monet, Lóggica, Nexus e Prinz, 196 a 204 cozinha Massima, Bistrô, Lóggica, Prinz e Novità, 205 a 212 Trio, 213 a 221 ResidencialFlex, 222 a 241 sensor e PressMatic, 242 a 251 Fiesta, 252 a 257 cozinha com saída para filtro, 258 a 260 Way, 261 boia, 262 a 268 termostáticos e bases embutidas"),
        X("Modelo_torneira", "inteiro", 0, "Forma 3D", "0 = de parede (origem no ponto de água da parede), 1 = de mesa (origem na base, sobre o tampo) — lido da descrição do catálogo", DESC(/MESA/i, 1, 0)),
        X("Uso_metal", "inteiro", -1, "Forma 3D", "Forma da torneira: 0 jardim/tanque, 1 lavatório de mesa, 2 mesa bica alta, 3 cozinha de mesa, 4 cozinha de parede, 5 parede longa, 6 fechamento automático, 7 fechamento automático inclinado (-1 = pelo modelo) — lido da descrição do catálogo", function (it) { return { v: usoTorneira(txt(it.descricao)), origem: "catalogo" }; })] },
    "hid-misturador": { g: "misturador", p: { W: "Largura", H: "Altura", P: "Profundidade", modelo: "Modelo_torneira", uso: "Uso_metal", des: "Desenho_metal" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"],
      x: [X("Desenho_metal", "inteiro", 0, "Forma 3D", "Forma própria da linha, do desenho cotado: 0 = a forma do uso; 1 e 2 Square de parede, 3 e 4 Epic de mesa, 5 Mangiare, 6 City de parede, 7 longa 1158, 8 a 12 Brilho (mesa, bica alta, misturador, tanque 1134, jardim 1130), 13 a 18 Pertutti, 19 a 26 cozinha Brilho e Pertutti, 27 a 31 Itapema Bella, 32 a 34 Delicatta, 35 a 39 Riva, 40 a 43 Docolinova, 44 a 48 Street, 49 a 52 Triplus, 53 a 57 Lóggica, 58 a 61 Next, 62 a 66 City, 67 a 70 City preta e branca, 71 a 83 Square, Square Edge e Square Cross, 84 a 86 Epic, 87 a 92 Kira, 93 a 97 Priori, 98 a 102 Provence, 103 a 107 Astor, 108 a 111 Match, 112 a 116 Adhara, 117 a 128 Stillo, 129 Uno monobloco, 130 a 143 cozinha Itapema Bella, Delicatta e Riva, 144 a 155 cozinha Vitta, Inova e Trio, 156 a 167 cozinha Street, Triplus e Uno, 168 a 181 cozinha City, Degusto, Áttica, Lóggica e Monet, 182 a 195 monocomandos Epic, Priori, Kira, Monet, Lóggica, Nexus e Prinz, 196 a 204 cozinha Massima, Bistrô, Lóggica, Prinz e Novità, 205 a 212 Trio, 213 a 221 ResidencialFlex, 222 a 241 sensor e PressMatic, 242 a 251 Fiesta, 252 a 257 cozinha com saída para filtro, 258 a 260 Way, 261 boia, 262 a 268 termostáticos e bases embutidas"),
        X("Modelo_torneira", "inteiro", 0, "Forma 3D", "0 = de parede, 1 = de mesa — lido da descrição do catálogo", DESC(/MESA/i, 1, 0)),
        X("Uso_metal", "inteiro", -1, "Forma 3D", "Forma do misturador: 0 lavatório de mesa, 1 lavatório de parede, 2 cozinha de mesa, 3 cozinha de parede, 4 bidê (-1 = pelo modelo) — lido da descrição do catálogo", function (it) { return { v: usoMisturador(txt(it.descricao)), origem: "catalogo" }; })] },
    "hid-registro-gaveta": { g: "registro", p: { des: "Desenho_registro", al: "Alavanca_largura", C: "Comprimento", H: "Altura", P: "Profundidade", tipo: "0", parede: "Na_parede", dn: "DN_agua" }, env: ["0", "-Profundidade/2", "Altura/2", "Comprimento", "Profundidade", "Altura"],
      x: [X("Desenho_registro", "inteiro", 0, "Forma 3D", "Forma própria da ficha do fabricante: 0 = a forma genérica; 1 VS, 2 duas porcas, 3 compacto, 4 borboleta, 5 gaveta de acionamento restrito, 6 registro cromado de PVC"), X("Alavanca_largura", "comprimento", 0, "Dimensões", "Largura da alavanca (cota C da ficha); 0 = pela proporção do desenho"), X("Na_parede", "simnao", true, "Instalação", "Embutido na parede: castelo, canopla e volante para fora da parede (+Z); não = volante para cima (barrilete)")] },
    "hid-registro-pressao": { g: "registro", p: { des: "Desenho_registro", C: "Comprimento", H: "Altura", P: "Profundidade", tipo: "1", parede: "Na_parede", dn: "DN_agua" }, env: ["0", "-Profundidade/2", "Altura/2", "Comprimento", "Profundidade", "Altura"],
      x: [X("Desenho_registro", "inteiro", 0, "Forma 3D", "Forma própria da ficha do fabricante: 0 = a forma genérica; 6 = registro cromado de PVC (chuveiro)"), X("Na_parede", "simnao", true, "Instalação", "Embutido na parede: castelo, canopla e volante para fora da parede (+Z); não = volante para cima")] },
    "hid-registro-esfera": { g: "registro", p: { des: "Desenho_registro", al: "Alavanca_largura", C: "Comprimento", H: "Altura", P: "Profundidade", tipo: "2", parede: "Na_parede", dn: "DN_agua" }, env: ["0", "-Profundidade/2", "0", "Comprimento", "Altura", "Profundidade"],
      x: [X("Desenho_registro", "inteiro", 0, "Forma 3D", "Forma própria da ficha do fabricante: 0 = a forma genérica; 1 VS, 2 duas porcas, 3 compacto, 4 borboleta, 5 gaveta de acionamento restrito, 6 registro cromado de PVC"), X("Alavanca_largura", "comprimento", 0, "Dimensões", "Largura da alavanca (cota C da ficha); 0 = pela proporção do desenho"), X("Na_parede", "simnao", false, "Instalação", "Alavanca para fora da parede (+Z); não = alavanca para cima")] },
    "hid-valvula-descarga": { g: "valvula_descarga", p: { W: "Largura", H: "Altura_base", P: "Profundidade", emb: "Embutir", acab: "Formato_acabamento", cod: "@Codigo" },   /* @: o texto do parâmetro (o modelo do acabamento, catálogo Hydra) */ env: ["0", "0", "-Embutir+0.016", "Largura", "Altura", "Profundidade"], x: [] },   /* a base desce até a saída (conector descarga, D-02) */
    "hid-caixa-descarga-embutida": { g: "caixa_descarga_embutida", p: { W: "Largura", H: "Altura", E: "Espessura" }, env: ["0", "0", "-Espessura/2", "Largura", "Altura", "Espessura"], x: [] },
    "hid-caixa-sifonada": { g: "caixa_sifonada", p: { W: "Largura", P: "Profundidade", H: "Altura", pf: "se(Peca_ficha; 1; 0)", dn: "se(DN_saida > 0; DN_saida; 50)", Pl: "Prolongador" }, env: ["0", "-Altura - Prolongador", "0", "Largura", "Altura + Prolongador", "Profundidade"],
      x: [X("Peca_ficha", "simnao", false, "Forma 3D", "Corpo, grelha e bocas desenhados pelas cotas da ficha (o mesmo motor da peça do traçado, js/biminstgeo.js)"),
        X("Diametro_corpo", "comprimento", 0, "Dimensões", "Ø do corpo pela ficha (as bocas ficam nesse raio); 0 = a regra antiga (a face da Largura)"),
        X("Saida_altura", "comprimento", 0, "Dimensões", "Eixo da saída acima do fundo do corpo (hSaida da ficha); 0 = no fundo"), XI("Prolongador", "comprimento", 0, "Dimensões", "Prolongador entre o corpo e o porta-grelha (0 = sem): o corpo e as bocas descem essa altura e a grelha fica no piso")] },
    "hid-ralo": { g: "ralo", p: { D: "min(Largura; Profundidade)", H: "Altura", quadrado: "Grelha_quadrada", oculto: "Grelha_oculta", lat: "se(Saida_lateral; 1; 0)", Sx: "Saida_x", Se: "Saida_eixo", cz: "se(Corpo_cinza; 1; 0)", al: "se(Grelha_aluminio; 1; 0)" }, env: ["se(Saida_lateral; (Saida_x - Largura/2)/2; 0)", "-Altura", "0", "se(Saida_lateral; Saida_x + Largura/2; Largura)", "Altura", "Profundidade"],
      x: [X("Grelha_quadrada", "simnao", true, "Forma 3D", "Grelha quadrada (lido da descrição do catálogo: QD/QUADRADO); não = redonda", DESC(/\bQD\b|QUADRAD|\bQ\b/i, 1, 0)),
        X("Grelha_oculta", "simnao", false, "Forma 3D", "Ralo oculto: tampa lisa que recebe a peça de porcelanato (sem fendas); não = grelha com fendas"),
        X("Saida_lateral", "simnao", false, "Forma 3D", "Saída de lado (bocal horizontal abaixo da grelha); não = saída pelo fundo"),
        X("Saida_x", "comprimento", 0.0645, "Dimensões", "Saída de lado: do centro da grelha à ponta do bocal"),   /* hid:ok Amanco FTC000036 p.9: C 114,5 menos meia grelha de 100 */
        X("Saida_eixo", "comprimento", 0.033, "Dimensões", "Saída de lado: eixo do bocal abaixo do piso"),   /* hid:ok Amanco FTC000036 p.9: lida em escala no desenho */
        X("Corpo_cinza", "simnao", false, "Forma 3D", "Corpo de PVC cinza (não = branco)"), X("Grelha_aluminio", "simnao", false, "Forma 3D", "Grelha de alumínio com fendas em diagonal")] },
    /* CAIXAS ENTERRADAS (27/10/2026): cada uma tem a FORMA do produto da Amanco Wavin (FT FTC000003, págs. 7 a 10) — ver o bloco no js/hidlouca.js.
       `Altura` (a profundidade do ponto de saída, usada pelo nivelamento e pelos conectores) NÃO muda: o desenho é que ganhou a forma do catálogo. */
    "hid-caixa-gordura": { g: "caixa_gordura", p: { D: "Corpo_diametro", H: "Corpo_altura", Ft: "Tampa_lado", Gt: "Tampa_esp", Cx: "Largura_bocais", Cz: "Largura_bocais", Dn: "se(DN_saida > 0; DN_saida; 100)", n3: "1", tg: "se(Estilo_tigre; 1; 0)", yb: "Bocas_abaixo_topo", Fpt: "Porta_tampa_lado", Pl: "se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", am: "se(Estilo_amanco; 1; 0)", gd: "1", ct: "se(Com_tampa; 1; 0)", cc: "se(Com_cesto; 1; 0)", Xs: "Bocal_saida", Xe: "Bocal_entrada", Ys: "Altura", dE: "Desnivel_entrada", De: "se(DN_entrada > 0; DN_entrada; 75)" },   /* hid:ok DN100 da saída (D1 da ficha) quando o tipo não traz; DN75 = D2 */
      env: ["0", "-max(Altura; Tampa_esp + Corpo_altura) - Prolongador", "0", "max(max(Largura_bocais; Tampa_lado); se(Estilo_amanco; 2*Bocal_saida; 0))", "max(Altura; Tampa_esp + Corpo_altura) + Prolongador", "max(Corpo_diametro; Tampa_lado)"],
      x: [G("Corpo_diametro", 0.308, [0.2, 0.5], L("A"), "Ø do corpo (letra A da ficha, pág. 7)"), G("Corpo_altura", 0.461, [0.3, 0.8], L("B"), "Altura do corpo sob a tampa (letra B, pág. 7)"),   /* hid:ok geometria: o padrão é a DN300 da ficha */
        G("Largura_bocais", 0.422, [0.3, 0.7], L("C"), "Largura total com os bocais (letra C, pág. 7)"), G("Tampa_lado", 0.321, [0.2, 0.5], L("F"), "Lado da tampa quadrada (letra F, pág. 7)"),   /* hid:ok geometria */
        G("Tampa_esp", 0.047, [0.02, 0.1], L("G"), "Espessura da tampa (letra G, pág. 7)"), X("Estilo_tigre", "simnao", false, "Forma 3D", "Forma das caixas múltiplas Tigre (corpo cinza-escuro, porta-tampa e tampa reforçada preta) — o tipo da ficha Tigre liga"), X("Bocas_abaixo_topo", "comprimento", 0, "Dimensões", "Eixo das bocas abaixo do topo do corpo (letra C do desenho Tigre); 0 = a regra antiga"), X("Porta_tampa_lado", "comprimento", 0, "Dimensões", "Lado do porta-tampa (Tigre: C = 388 mm); 0 = 1,11 × a tampa"), XI("Prolongador", "comprimento", 0, "Dimensões", PROL_DESC)].concat(PAR_AMANCO) },   /* hid:ok geometria */
    "hid-caixa-inspecao": { g: "caixa_inspecao", p: { D: "Corpo_diametro", H: "Corpo_altura", Ft: "Tampa_lado", Gt: "Tampa_esp", Cx: "Largura_bocais", Cz: "Largura_bocais_z", Pr: "max(0; Altura - Tampa_esp - Corpo_altura)", Dn: "se(DN_saida > 0; DN_saida; 100)", tg: "se(Estilo_tigre; 1; 0)", yb: "Bocas_abaixo_topo", Fpt: "Porta_tampa_lado", Pl: "se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", am: "se(Estilo_amanco; 1; 0)", gd: "0", ct: "se(Com_tampa; 1; 0)", cc: "0", Xs: "Bocal_saida", Xe: "Bocal_entrada", Ys: "Altura", dE: "Desnivel_entrada", De: "se(DN_entrada > 0; DN_entrada; 100)" },   /* hid:ok DN100 dos bocais (D1/D2 da ficha) quando o tipo não traz; o prolongador DN300 (Amanco p.10) é cortado até a profundidade do ponto de saída */
      env: ["0", "-max(Altura; Tampa_esp + Corpo_altura) - Prolongador", "0", "max(max(Largura_bocais; Tampa_lado); se(Estilo_amanco; 2*Bocal_saida; 0))", "max(Altura; Tampa_esp + Corpo_altura) + Prolongador", "max(Largura_bocais_z; Tampa_lado)"],
      x: CX_INSPECAO.concat([XI("Prolongador", "comprimento", 0, "Dimensões", PROL_DESC), X("Estilo_tigre", "simnao", false, "Forma 3D", "Forma das caixas múltiplas Tigre (corpo cinza-escuro, porta-tampa e tampa reforçada preta) — o tipo da ficha Tigre liga"), X("Bocas_abaixo_topo", "comprimento", 0, "Dimensões", "Eixo das bocas abaixo do topo do corpo (letra C do desenho Tigre); 0 = a regra antiga"), X("Porta_tampa_lado", "comprimento", 0, "Dimensões", "Lado do porta-tampa (Tigre: C = 388 mm); 0 = 1,11 × a tampa")]).concat(PAR_AMANCO) },
    "hid-caixa-areia": { g: "caixa_inspecao", p: { D: "Corpo_diametro", H: "Corpo_altura", Ft: "Tampa_lado", Gt: "Tampa_esp", Cx: "Largura_bocais", Cz: "Largura_bocais_z", Pr: "max(0; Altura + Bolsao - Tampa_esp - Corpo_altura)", Dn: "se(DN_saida > 0; DN_saida; 100)" },   /* hid:ok DN100 dos bocais quando o tipo não traz */
      env: ["0", "-max(Altura + Bolsao; Tampa_esp + Corpo_altura)", "0", "max(Largura_bocais; Tampa_lado)", "max(Altura + Bolsao; Tampa_esp + Corpo_altura)", "max(Largura_bocais_z; Tampa_lado)"],
      x: CX_INSPECAO.concat([X("Bolsao", "comprimento", 0.15, "Dimensões", "Bolsão de areia abaixo do tubo de saída (NBR 10844: ≥ 0,15 m): o tambor da inspeção sobre um prolongador DN300 cortado até a profundidade da saída + o bolsão (Amanco FT p.10, prolongador 300 × 200 ou 300 × 420)")]) },   /* hid:ok 0,15 m: mínimo da NBR 10844 */
    "hid-caixa-dagua": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "Altura_corpo", Dc: "Diametro_corpo", Db: "Diametro_base", Dt: "0", tipo: "0", mc: "1", aS: "Ad_saida", yS: "Y_saida", aE: "Ad_entrada", yE: "Y_entrada", a2: "Ad_saida2", g2: "Ang_saida2", aX: "Ad_extravasor", gX: "Ang_extravasor", yX: "Y_extravasor", aL: "Ad_limpeza", gL: "Ang_limpeza", yL: "Y_limpeza", lg: "se(Com_ligacoes; se(Ad_saida > 0; 0; 1); 0)", dE: "DN_entrada", dS: "DN_saida", dX: "DN_extravasor", dL: "DN_limpeza" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
      x: ADAPT_X.concat([LIGACOES, G("Altura_corpo", 0, [0.2, 4], N("altura_sem_tampa_mm"), "Altura sem a tampa (B da ficha); 0 = proporção do 1000 L"), G("Diametro_corpo", 0, [0.3, 4], N("diametro_sem_tampa_mm"), "Diâmetro sem a tampa (D da ficha); 0 = proporção"),
        G("Diametro_base", 0, [0.3, 4], N("diametro_base_mm"), "Diâmetro da base (E da ficha); 0 = proporção")]) },
    "hid-cisterna": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "Altura_corpo", Dc: "0", Db: "0", Dt: "Diametro_tampa", tipo: "1" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
      x: [G("Altura_corpo", 0, [0.2, 4], N("altura_corpo_mm"), "Altura do corpo sem a tampa; 0 = proporção"), G("Diametro_tampa", 0, [0.1, 2], N("diametro_tampa_mm"), "Diâmetro da tampa de inspeção; 0 = proporção")] },
    "hid-reservatorio-tanque": { g: "reservatorio", p: { D: "Diametro", H: "Altura", Hc: "0", Dc: "0", Db: "0", Dt: "Diametro_tampa", tipo: "2", mc: "1", aS: "Ad_saida", yS: "Y_saida", aE: "Ad_entrada", yE: "Y_entrada", a2: "Ad_saida2", g2: "Ang_saida2", aX: "Ad_extravasor", gX: "Ang_extravasor", yX: "Y_extravasor", aL: "Ad_limpeza", gL: "Ang_limpeza", yL: "Y_limpeza" }, env: ["0", "0", "0", "Diametro", "Altura", "Diametro"],
      x: ADAPT_X.concat([G("Diametro_tampa", 0, [0.1, 2], N("diametro_tampa_inspecao_mm"), "Diâmetro da tampa de inspeção; 0 = proporção")]) },
    "hid-bomba": { g: "bomba", p: { C: "Comprimento", W: "Largura", H: "Altura", yc: "Eixo_succao", xr: "Recuo_recalque" }, env: ["0", "0", "0", "Comprimento", "Altura", "Largura"], x: [] },
    "hid-base-caixa": { g: "base_caixa", p: { L: "Lado", H: "Altura", sp: "Secao_pilar", bv: "Base_viga", hv: "Altura_viga", bb: "Base_barrote", hb: "Altura_barrote", nb: "N_barrotes", et: "Espessura_tablado", met: "se(Metalica; 1; 0)" },
      env: ["0", "0", "0", "Lado", "Altura", "Lado"], x: [] },
    "hid-aquecedor-gas": { g: "aquecedor", p: { W: "Largura", H: "Altura", P: "Profundidade", ch: "1" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"], x: [] },
    /* FRENTE H6: o elétrico de passagem (mesmo corpo, sem gás nem chaminé) e os de ACUMULAÇÃO (boiler elétrico de parede e a gás de piso) */
    "hid-aquecedor-eletrico-passagem": { g: "aquecedor", p: { W: "Largura", H: "Altura", P: "Profundidade", ch: "0" }, env: ["0", "0", "Profundidade/2", "Largura", "Altura", "Profundidade"], x: [] },
    "hid-boiler-eletrico": { g: "boiler", p: { D: "Diametro", H: "se(Horizontal; Diametro; Altura)", Lh: "se(Horizontal; Comprimento; 0)", hz: "se(Horizontal; 1; 0)", gas: "0", ix: "se(Desenho_reservatorio; 1; 0)", vs: "se(Valvula_seguranca; 1; 0)", vh: "Valvula_altura", xa: "se(Horizontal; Comprimento/4; Diametro/4)" },
      env: ["0", "se(Valvula_seguranca; -Valvula_altura; 0)", "Diametro/2", "se(Horizontal; Comprimento; Diametro)", "se(Horizontal; Diametro; Altura) + se(Valvula_seguranca; Valvula_altura; 0)", "Diametro"], x: [] },
    "hid-boiler-gas": { g: "boiler", p: { D: "Diametro", H: "Altura", Lh: "0", hz: "0", gas: "1", vs: "0", vh: "0", xa: "Diametro/4" }, env: ["0", "0", "Diametro/2", "Diametro", "Altura + 0.22", "Diametro"], x: [] }
  };
  /* AQUECEDOR A GÁS DE PASSAGEM (família nova): tipos = os aquecedores de passagem do catálogo. Cotas: as do
     catálogo com nome (altura_mm…) ou as da ficha impressa "Dimensões LxAxP (cm)"; conectores sem cota → a conferir */
  function DIMFICHA(idx, chave) {
    return function (it) {
      var v = it.dim ? it.dim[chave] : null;
      if (typeof v === "number") return { v: mm(v), origem: "catalogo" };
      var fi = it.dados && it.dados.fichaTecnicaComoImpressa, s = "";
      if (fi) Object.keys(fi).forEach(function (k) { if (/Dimens.es\s+LxAxP\s*\(cm\)/i.test(k) && !/embalagem/i.test(k)) s = txt(fi[k]); });
      var m = /([\d.,]+)\s*x\s*([\d.,]+)\s*x\s*([\d.,]+)/i.exec(s);
      return m ? { v: parseFloat(m[idx + 1].replace(",", ".")) / 100, origem: "catalogo" } : null;
    };
  }
  ESPECS.push({
    id: "hid-aquecedor-gas", nome: "Aquecedor a gás de passagem", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_gas_passagem"],
    descricao: "Aquecedor de passagem a gás, de parede. Origem = centro da face de baixo, rente à parede; o corpo sobe Altura e sai Profundidade da parede. Coloque a instância na altura de instalação do manual do modelo.",
    avisos: [AV_CONECTOR, "Entrada de água fria à direita e saída de água quente à esquerda de quem olha o aparelho (a ficha de alguns modelos diz isso em texto); a ligação de gás e a chaminé estão desenhadas, sem conector (a rede de gás não é traçada por esta família)."],
    geo: [
      G("Largura", 0.35, [0.2, 0.8], DIMFICHA(0, "largura_mm"), "Largura (catálogo)"),
      G("Altura", 0.6, [0.3, 1.2], DIMFICHA(1, "altura_mm"), "Altura (catálogo)"),
      G("Profundidade", 0.17, [0.08, 0.45], DIMFICHA(2, "profundidade_mm"), "Profundidade (catálogo)"),
      DN("DN_agua", null, "DN das ligações de água")
    ],
    solidos: [],
    conectores: [
      { id: "af", nome: "Entrada de água fria", sistema: "agua_fria", dn: "DN_agua", x: "Largura/4", y: "0", z: "Profundidade*0.45", papel: "entrada", dir: dv("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" },
      { id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Largura/4", y: "0", z: "Profundidade*0.45", papel: "saida", dir: dv("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" }
    ], material: "Branco" });
  /* FRENTE H6 (21/10/2026): NBR 13103:2024 — o TIPO quanto à exaustão (Anexo A), a POTÊNCIA e o duto viram parâmetros do tipo, lidos da
     ficha. "B23 (exaustão forçada)" (Rinnai) = B23; "Forçada" sem dizer onde está o ventilador (Komeco) = "B22/B23" (as regras dos dois
     são as mesmas: 6.4.2.1, 7.3), INTERPRETADO; tiragem "Natural" com chaminé (Orbis) = B11, INTERPRETADO (a ficha não diz se tem o
     sensor AS/BS do 6.3.2.1). Sem fonte = vazio → pendência no Traçar, nunca um padrão silencioso. */
  function SC(g) { g.semConferir = true; return g; }   /* cota que só vale numa orientação (vertical × horizontal) ou de desenho: não entra no Conferir */
  function XC(nome, tipoDado, def, grupo, desc, le) { var o = X(nome, tipoDado, def, grupo, desc, le); o.semConferir = false; return o; }
  function fichaImp(it, re) { var fi = it.dados && it.dados.fichaTecnicaComoImpressa, s = null; if (fi) Object.keys(fi).forEach(function (k) { if (s == null && re.test(k)) s = txt(fi[k]); }); return s; }
  function TIPOGAS(it) {
    var d = it.dados || {}, t = txt(d.tipoDeExaustao), m = /\b(A[123]?(AS)?|B11(AS|BS)?|B2[23]|C[135])\b/.exec(t.toUpperCase());
    if (m) return { v: m[1], origem: "catalogo" };
    if (/natural/i.test(t)) return { v: "B11", origem: "interpretado" };
    var ex = fichaImp(it, /^Exaust/i) || t;
    if (/for[cç]ad/i.test(ex)) return { v: "B22/B23", origem: "interpretado" };
    return null;
  }
  function POTGAS(it) {
    var d = it.dados || {}, n = typeof d.potenciaNominal_kW === "number" ? d.potenciaNominal_kW : null;
    if (n == null && (typeof d.potenciaNominal_kW_GLP === "number" || typeof d.potenciaNominal_kW_GN === "number")) n = Math.max(typeof d.potenciaNominal_kW_GLP === "number" ? d.potenciaNominal_kW_GLP : 0, typeof d.potenciaNominal_kW_GN === "number" ? d.potenciaNominal_kW_GN : 0);   /* a maior dos dois gases (lado seguro) */
    if (n == null) { var s = fichaImp(it, /^Pot[eê]ncia nominal/i), m = s ? /\(([\d.,]+)\s*kW\)/i.exec(s) : null; if (m) n = parseFloat(m[1].replace(",", ".")); }
    return n != null && n > 0 ? { v: n, origem: "catalogo" } : null;
  }
  function CHAMGAS(it) {
    var d = it.dados || {}, n = typeof d.diametroChamine_mm === "number" ? d.diametroChamine_mm : null;
    if (n == null) { var s = fichaImp(it, /^Di[aâ]metro da chamin/i); if (s && isFinite(parseFloat(s))) n = parseFloat(s); }
    return n != null && n > 0 ? { v: n, origem: "catalogo" } : null;
  }
  function DADONUM(chave) { return function (it) { var v = (it.dados || {})[chave]; return typeof v === "number" ? { v: v, origem: "catalogo" } : null; }; }
  function DADOTXT(chave) { return function (it) { var v = (it.dados || {})[chave]; return v != null && txt(v) ? { v: txt(v), origem: "catalogo" } : null; }; }
  var PARAM_GAS = [
    XC("Tipo_NBR13103", "texto", "", GRUPO, "Tipo do aparelho a gás quanto à exaustão (ABNT NBR 13103:2024, Anexo A): A1/A2/A3 (AS = sensor), B11/B11AS/B11BS, B22, B23, C1/C3/C5. Vazio = a ficha não diz (pendência)", TIPOGAS),
    XC("Potencia_kW", "numero", 0, GRUPO, "Potência nominal do aparelho a gás (kW), da ficha; 0 = a ficha não dá (pendência)", POTGAS),
    X("Chamine_diametro_mm", "numero", 0, GRUPO, "Diâmetro do duto de exaustão da ficha (mm); 0 = a ficha não dá → NBR 13103, Anexo E, Método 2", CHAMGAS),
    X("Chamine_saida", "texto", "fachada", "Instalação", "Por onde sai o duto de exaustão: fachada (pela parede atrás do aparelho) ou cobertura (B11 acima de 24,4 kW: NBR 13103:2024 7.2.1)")
  ];
  ESPECS.forEach(function (e) { if (e.id === "hid-aquecedor-gas") PARAM_GAS.forEach(function (g) { e.geo.push(g); }); });
  /* N23 (23/10/2026, orçamento 100 %): a peça SEM composição SINAPI do produto (o chuveiro/ducha metálico — a SINAPI só tem o elétrico
     de plástico) entra no Orçamento do modelo pela referência de PREÇO da ficha (js/hidpecas.js, estimativa com a fonte), marcada
     PROVISÓRIA — antes ficava "pendente" e o chuveiro saía do orçamento. O "Equipar ambiente" grava estes campos na instância */
  var PRECO_INST = [X("Preco_unitario", "numero", 0, "Instalação", "Preço da peça (R$) quando não há composição SINAPI do produto: a referência da ficha"),
    X("Fonte_preco", "texto", "", "Instalação", "Fonte do preço (base, código, data)"), X("Peca_catalogo", "texto", "", "Instalação", "Identificação da referência de preço"),
    X("Preco_provisorio", "simnao", false, "Instalação", "Preço provisório (cotar com o fornecedor)"), X("Motivo_preco", "texto", "", "Instalação", "Por que o preço é provisório"), X("Data_preco", "texto", "", "Instalação", "Data-base do preço")];
  /* CASO B (15/11/2026): o USO da pia/cuba (instância) — vazio = automático pelo cômodo (lavanderia / área de serviço = tanque, sem caixa de gordura); escrito manda: "pia de cozinha", "tanque / lavanderia" ou "lavatório" (js/hidkit.js aparelhoDoElemento) */
  ESPECS.forEach(function (e) { if (e.id === "hid-pia-cozinha" && !e.geo.some(function (x) { return x.nome === "Uso"; })) e.geo.push(X("Uso", "texto", "", "Instalação", "Uso para o esgoto (NBR 8160): \"pia de cozinha\" (caixa de gordura), \"tanque / lavanderia\" ou \"lavatório\". Vazio = automático pelo cômodo (lavanderia / área de serviço = tanque)")); });
  /* CUBAS E PIA DE INOX (30/12/2026): as fichas Tramontina entram como tipos DEPOIS do genérico (o que o Colocar insere não muda). A distância da parede ao eixo vale
     para a cuba na pedra; no genérico fica 0 e a boca do esgoto continua onde estava */
  ESPECS.forEach(function (e) {
    if (e.id !== "hid-pia-cozinha" || e.geo.some(function (x) { return x.nome === "Com_pedra"; })) return;
    e.geo = e.geo.concat([X("Distancia_parede", "comprimento", 0, "Instalação", "Da parede ao eixo da cuba; 0 = fundo da peça encostado"),
      X("Sifao_no_valor", "simnao", false, "Instalação", "O orçamento leva o sifão junto da peça")], pedraX("Preto São Gabriel", { comp: 1.5, prof: 0.6, saia: 0.04 }));
  });
  /* 25/12/2026: a torneira e o misturador avulsos têm o uso no nome do produto; quando ele não diz (misturador termostático, base de embutir), a pessoa escreve aqui e a vazão da norma entra no cálculo (js/hidaf.js usoDoMetal) */
  ESPECS.forEach(function (e) { if ((e.id === "hid-torneira" || e.id === "hid-misturador") && !e.geo.some(function (x) { return x.nome === "Uso"; })) e.geo.push(X("Uso", "texto", "", "Instalação", "Para que serve este ponto (vazão da norma no cálculo da água): jardim, tanque, máquina de lavar, pia de cozinha, lavatório, chuveiro, banheira ou bidê. Vazio = pelo nome do produto")); });
  ESPECS.forEach(function (e) { if (e.id === "hid-chuveiro") PRECO_INST.forEach(function (g) { if (!e.geo.some(function (x) { return x.nome === g.nome; })) e.geo.push(JSON.parse(JSON.stringify(g))); }); });
  /* AQUECEDOR ELÉTRICO DE PASSAGEM (central, vários pontos): Cardal Aquecedor Central (manual IM-588/R.01). Origem e conectores como o
     de passagem a gás (centro da face de baixo, rente à parede; entradas embaixo — a ficha cota o corpo, não a posição das roscas) */
  ESPECS.push({
    id: "hid-aquecedor-eletrico-passagem", nome: "Aquecedor elétrico de passagem", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_eletrico_passagem"],
    descricao: "Aquecedor elétrico de passagem de parede (central, atende vários pontos). Origem = centro da face de baixo, rente à parede; o corpo sobe Altura e sai Profundidade da parede.",
    avisos: [AV_CONECTOR, "Entrada de água fria e saída de água quente com rosca macho 1/2\" BSP (ficha); a posição exata das roscas na face de baixo não é cotada. O circuito exclusivo (disjuntor e fio da ficha) é do projeto elétrico: o Traçar lança o ponto de força como pendência."],
    geo: [
      G("Largura", 0.154, [0.08, 0.6], DIMFICHA(0, "largura_mm"), "Largura (catálogo)"),
      G("Altura", 0.205, [0.1, 0.9], DIMFICHA(1, "altura_mm"), "Altura (catálogo)"),
      G("Profundidade", 0.112, [0.05, 0.4], DIMFICHA(2, "profundidade_mm"), "Profundidade (catálogo)"),
      DN("DN_agua", null, "DN das ligações de água"),
      XC("Potencia_W", "numero", 0, GRUPO, "Potência elétrica (W) da ficha", DADONUM("potencia_W")),
      X("Tensao_V", "texto", "", GRUPO, "Tensão (ficha)", DADOTXT("tensao_V")),
      X("Disjuntor_A", "numero", 0, GRUPO, "Disjuntor indicado pelo fabricante (A); 0 = a ficha não dá", DADONUM("disjuntor_A")),
      X("Bitola_mm2", "numero", 0, GRUPO, "Seção mínima do fio indicada pelo fabricante (mm²); 0 = a ficha não dá", DADONUM("bitolaFio_mm2"))
    ],
    solidos: [],
    conectores: [
      { id: "af", nome: "Entrada de água fria", sistema: "agua_fria", dn: "DN_agua", x: "Largura/4", y: "0", z: "Profundidade*0.45", papel: "entrada", dir: dv("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" },
      { id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Largura/4", y: "0", z: "Profundidade*0.45", papel: "saida", dir: dv("piso"), origemPos: "interpretado", aConferir: "ligações na base do aparelho (a ficha não cota; AF à direita, AQ à esquerda de quem olha)" }
    ], material: "Branco" });
  /* AQUECEDOR ELÉTRICO DE ACUMULAÇÃO (boiler de parede, vertical ou horizontal): Cumulus (manual rev. out/2004) e Albacete (manual
     08/07/2021). A VÁLVULA DE SEGURANÇA de pressão faz parte do conjunto: o manual Cumulus (p.8) manda instalá-la na ENTRADA DE ÁGUA
     FRIA, entre o registro de gaveta e o aquecedor, nunca na saída de água quente; o Albacete (p.4): "na entrada de água fria". A
     entrada de água fria da família é a ponta de baixo da válvula (o Traçar liga ali; o registro fica a montante). O RESPIRO (Cumulus
     p.3/9/10: no ponto mais alto da água quente, 0,80 m acima do nível máximo da caixa d'água, em instalação de baixa pressão) não é
     modelado: o Traçar o declara como pendência com o valor. */
  ESPECS.push({
    id: "hid-boiler-eletrico", nome: "Aquecedor elétrico de acumulação (boiler)", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_eletrico_acumulacao", "reservatorio_termico"],
    descricao: "Boiler elétrico de parede (cilindro vertical ou horizontal). Origem = centro da face de baixo, rente à parede; o corpo sai Diametro da parede. Válvula de segurança na entrada de água fria (manual do fabricante).",
    avisos: [AV_CONECTOR, "Conexões de água na face de baixo (posição não cotada na ficha). Válvula de segurança na entrada de água fria (manual Cumulus p.8; Albacete p.4). Respiro em instalação de baixa pressão: pendência do Traçar."],
    geo: [
      G("Diametro", 0.46, [0.25, 0.9], N("diametro_mm"), "Diâmetro do corpo (catálogo)"),
      SC(G("Altura", 0.96, [0.3, 3], N("altura_mm"), "Altura total do vertical (catálogo; no horizontal não é usada)")),
      SC(G("Comprimento", 0.94, [0.3, 3], N("largura_mm"), "Comprimento do horizontal (catálogo; no vertical não é usado)")),
      DN("DN_agua", null, "DN das ligações de água"),
      X("Horizontal", "simnao", false, GRUPO, "Boiler horizontal (lido do modelo do catálogo)", function (it) { return { v: !!it.horizontal || /horizontal/i.test(txt(it.codigo)) || (it.tipo === "reservatorio_termico" && !/VERT/i.test(txt(it.codigo))), origem: "catalogo" }; }),   /* Heliotek: MK/MKP sem "VERT" é o deitado (LxAxP 680x680x900) */
      X("Desenho_reservatorio", "simnao", false, GRUPO, "Reservatório térmico solar de inox (desenho pela foto e ficha do fabricante)", function (it) { return { v: it.tipo === "reservatorio_termico", origem: "catalogo" }; }),
      XC("Potencia_W", "numero", 0, GRUPO, "Potência da resistência (W) da ficha; 0 = a ficha não dá", DADONUM("potencia_W")),
      X("Tensao_V", "texto", "", GRUPO, "Tensão (ficha)", DADOTXT("tensao_V")),
      X("Valvula_seguranca", "simnao", true, "Instalação", "Válvula de segurança de pressão na entrada de água fria (manual do fabricante: entre o registro e o aquecedor)"),
      SC(I("Valvula_altura", 0.12, null, "Altura da válvula de segurança abaixo do corpo (desenho: o conector de água fria é a ponta de baixo dela)"))
    ],
    extraDados: [["Volume_L", "volume_L", "Volume nominal (L)"]],
    solidos: [],
    conectores: [
      { id: "af", nome: "Entrada de água fria (ponta da válvula de segurança)", sistema: "agua_fria", dn: "DN_agua", x: "se(Horizontal; Comprimento/4; Diametro/4)", y: "se(Valvula_seguranca; -Valvula_altura; 0)", z: "Diametro/2", papel: "entrada", dir: dv("piso"), origemPos: "catalogo", aConferir: "sentido do tubo (para baixo) assumido pela posição das conexões do manual" },
      { id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-se(Horizontal; Comprimento/4; Diametro/4)", y: "0", z: "Diametro/2", papel: "saida", dir: dv("piso"), origemPos: "catalogo", aConferir: "sentido do tubo (para baixo) assumido pela posição das conexões do manual" }
    ], material: "Branco" });
  /* AQUECEDOR A GÁS DE ACUMULAÇÃO (boiler de piso): Orbis (ficha HTML do site oficial; o manual só sai com cadastro — não baixado).
     A ficha não cota as conexões: água fria e água quente no TOPO (o padrão do tipo; a conferir), chaminé no centro do topo. A válvula
     de segurança para alívio de pressão é do próprio produto ("Válvula de segurança para alívio de pressão", ficha). */
  ESPECS.push({
    id: "hid-boiler-gas", nome: "Aquecedor a gás de acumulação (boiler)", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente"], tipos: ["aquecedor_gas_acumulacao"],
    descricao: "Boiler a gás de piso (cilindro vertical, chaminé no topo). Origem = centro da base no piso, rente à parede.",
    avisos: [AV_CONECTOR, "Conexões de água no topo (a ficha do fabricante não as cota: posição a conferir). Válvula de segurança de alívio de pressão: do produto (ficha). Ficha: 'local permanentemente ventilado' — a ventilação e o duto de exaustão são conferidos pela NBR 13103 no Traçar."],
    geo: [
      G("Diametro", 0.45, [0.3, 0.9], N("diametro_mm"), "Diâmetro (catálogo)"),
      G("Altura", 1.5, [0.6, 2.4], N("altura_mm"), "Altura (catálogo)"),
      DN("DN_agua", null, "DN das ligações de água")
    ].concat(PARAM_GAS),
    extraDados: [["Volume_L", "volume_L", "Volume nominal (L)"]],
    solidos: [],
    conectores: [
      { id: "af", nome: "Entrada de água fria", sistema: "agua_fria", dn: "DN_agua", x: "Diametro/4", y: "Altura", z: "Diametro/2", papel: "entrada", dir: dv("cima"), origemPos: "interpretado", aConferir: "ligações no topo (a ficha Orbis não cota)" },
      { id: "aq", nome: "Saída de água quente", sistema: "agua_quente", dn: "DN_agua", x: "-Diametro/4", y: "Altura", z: "Diametro/2", papel: "saida", dir: dv("cima"), origemPos: "interpretado", aConferir: "ligações no topo (a ficha Orbis não cota)" }
    ], material: "Branco" });
  /* registros embutidos: a canopla (Ø) e o castelo com o volante são o volume envolvente de reserva */
  /* reservas pelas FICHAS COTADAS (QV3, rodada final): acabamento DocolBase (canopla Ø 58, projeção 64,9 da parede + 50 de
     embutimento), torneira de mesa Docol Trio (Ø 47,3 × 83 × 154), motobomba Dancor CAM-W4C ½ cv (266 × 156 × 202 = D 170
     + os 32 mm a mais do eixo pela fórmula do conector) — continuam "a conferir" no tipo */
  padrao("hid-registro-gaveta", "Altura", 0.115); padrao("hid-registro-gaveta", "Profundidade", 0.058);
  padrao("hid-registro-pressao", "Altura", 0.115); padrao("hid-registro-pressao", "Profundidade", 0.058);
  padrao("hid-bomba", "Comprimento", 0.266); padrao("hid-bomba", "Largura", 0.156); padrao("hid-bomba", "Altura", 0.202);
  padrao("hid-chuveiro", "Altura", 0.2); padrao("hid-chuveiro", "Profundidade", 0.38);   /* o chuveiro ELÉTRICO segue com estas medidas; o de parede usa as Cl_* (Docol Clássico) */
  padrao("hid-torneira", "Largura", 0.057); padrao("hid-torneira", "Altura", 0.118); padrao("hid-torneira", "Profundidade", 0.108);   /* genérica = a de jardim/tanque de parede (Docol Trio 1130, pág. 45) */
  padrao("hid-misturador", "Altura", 0.2); padrao("hid-misturador", "Profundidade", 0.16);

  /* ======================== SANEAMENTO ENTERRADO E EQUIPAMENTOS (06/11/2026) ========================
   * Pedido do Rogério: um hidrossanitário de terceiro modelado DENTRO do sistema, só com famílias, tubos e conexões do sistema —
   * "nada de volumetria esquisita". O CATÁLOGO só tem famílias e tipos GENÉRICOS (o "t-generico" de cada família, com as cotas padrão
   * marcadas "a conferir") e o que vem de FABRICANTE (Bakof, Komeco). As cotas de uma obra (detalhes do projeto de terceiro) NUNCA
   * entram aqui: quem monta o modelo (tools/hid-montar-de-json.js) cria os tipos locais DENTRO do .opbim, lendo-as de um JSON externo.
   * PORTAS DE PROJETO: as caixas e poços recebem tubos em posições que o PROJETO define (não o catálogo). Cada porta é um
   * conjunto de parâmetros de INSTÂNCIA (P1_x, P1_y, P1_z em m no sistema local da família; P1_dn em mm; 0 = porta inexistente)
   * gravados por quem monta o modelo no ponto do traçado. Origem das câmaras enterradas: TOPO DA TAMPA, centro; o corpo desce. */
  var GP = "Portas de projeto";
  function portasProjeto(n, sistema, rotulo) {
    var ps = [], cs = [], i, k;
    for (i = 1; i <= n; i++) {
      k = "P" + i;
      ps.push(X(k + "_x", "comprimento", 0, GP, rotulo + " " + i + ": X local do ponto de ligação (m)"), X(k + "_y", "comprimento", 0, GP, rotulo + " " + i + ": Y local (m; negativo = abaixo do topo)"),
        X(k + "_z", "comprimento", 0, GP, rotulo + " " + i + ": Z local (m)"), X(k + "_dn", "numero", 0, GP, rotulo + " " + i + ": DN do tubo (mm); 0 = porta inexistente"));
      cs.push({ id: "p" + i, nome: rotulo + " " + i, sistema: sistema, dn: k + "_dn", x: k + "_x", y: k + "_y", z: k + "_z", visivel: k + "_dn > 0", porta: "p" + i,
        papel: "entrada", dir: dv("esq"), bidirecional: true, origemPos: "projeto", aConferir: "porta no ponto do traçado do projeto (gravada na instância)" });
    }
    ps.forEach(function (p) { p.instancia = true; });
    return { params: ps, conectores: cs };
  }
  function fichaQ(id, nome, valores, fonte, conferir) {
    var v = JSON.parse(JSON.stringify(valores)); v.Conferir = conferir.join("; "); v.A_conferir = conferir.length > 0;
    return { id: id, nome: nome, valores: v, fonte: fonte, conferir: conferir.slice() };
  }
  var AV_PORTAS = "Portas de projeto: as ligações ficam onde o projeto manda (parâmetros P1…Pn da instância); sem DN a porta não existe.";
  var NOVAS = {};

  /* 1) SUMIDOURO DE ANÉIS DE CONCRETO com envelope de brita 3 e manta geotêxtil */
  var pSum = portasProjeto(2, "esgoto", "Entrada");   /* a ducha (águas servidas) chega em porta; a limpeza do reservatório (pluvial) termina em tela sobre a grelha */
  ESPECS.push({ id: "hid-sumidouro-aneis", nome: "Sumidouro de anéis de concreto (brita 3 e manta geotêxtil)", categoria: "equipamento", sistemas: ["pluvial", "esgoto"], tipos: [], generico: true,
    descricao: "Sumidouro de anéis pré-moldados de concreto com tampa hermética, grelha metálica e envelope de brita 3 envolto em manta geotêxtil (a manta não é desenhada no 3D). Origem = topo da tampa, centro; o corpo desce.",
    avisos: [AV_PORTAS, "A tubulação de LIMPEZA do reservatório descarrega POR CIMA da grelha, sem ligar dentro do sumidouro (nota do projeto): termina numa tela, não numa porta."],
    geo: [G("Diametro_interno", 0.6, [0.3, 2], null, "Ø interno dos anéis"), G("Espessura_anel", 0.1, [0.04, 0.2], null, "Espessura da parede do anel"),
      G("Altura_util", 1, [0.3, 3], null, "Altura útil abaixo da grelha"), G("Altura_anel", 0.5, [0.2, 1], null, "Altura de UM anel pré-moldado"),
      G("Brita_fundo", 0.2, [0, 0.6], null, "Camada de brita sob o fundo"), G("Lado_brita", 1.9, [0.8, 4], null, "Lado do envelope de brita em planta"),
      G("Tampa_esp", 0.05, [0.02, 0.2], null, "Espessura da tampa hermética"), I("Prof_grelha", 0.2, null, "Profundidade da grelha abaixo do topo da tampa (m) — da instância")].concat(pSum.params),
    solidos: [], conectores: pSum.conectores, material: "Concreto", });
  NOVAS["hid-sumidouro-aneis"] = { g: "sumidouro_aneis", p: { Di: "Diametro_interno", E: "Espessura_anel", Hr: "Prof_grelha - Tampa_esp + Altura_util", Ha: "Altura_anel", Hb: "Brita_fundo", Lb: "Lado_brita", Tt: "Tampa_esp", Pg: "Prof_grelha" },
    env: ["0", "-(Prof_grelha + Altura_util + Brita_fundo)", "0", "Lado_brita", "Prof_grelha + Altura_util + Brita_fundo", "Lado_brita"], x: [] };

  /* 2) CÂMARA CILÍNDRICA ENTERRADA — poço de recalque (poço úmido), PV da concessionária, caixa de gradeamento de PRFV */
  var pCil = portasProjeto(3, "esgoto", "Porta");
  ESPECS.push({ id: "hid-camara-cilindrica", nome: "Câmara cilíndrica enterrada (poço de recalque, PV, gradeamento)", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true,
    descricao: "Poço/caixa cilíndrica enterrada: parede, laje de fundo e tampa. Origem = topo da tampa, centro; o corpo desce Tampa_esp + Profundidade_interna.",
    avisos: [AV_PORTAS],
    geo: [G("Diametro_interno", 0.8, [0.3, 3], null, "Ø interno"), G("Espessura_parede", 0.1, [0.004, 0.3], null, "Espessura da parede"),
      G("Tampa_esp", 0.05, [0.01, 0.3], null, "Espessura da tampa"), G("Laje_fundo", 0.15, [0.004, 0.4], null, "Espessura da laje de fundo"),
      X("Diametro_tampa", "comprimento", 0, "Forma 3D", "Ø da tampa (0 = o externo)"), X("Diametro_base", "comprimento", 0, "Forma 3D", "Ø da laje de base (0 = o externo)"),
      X("PRFV", "simnao", false, "Materiais", "Corpo de PRFV (produto industrializado); não = concreto"),
      I("Profundidade_interna", 1, null, "Do fundo da tampa ao fundo interno (m) — da instância, pelo traçado")].concat(pCil.params),
    solidos: [], conectores: pCil.conectores, material: "Concreto", });
  NOVAS["hid-camara-cilindrica"] = { g: "camara_cil", p: { Di: "Diametro_interno", E: "Espessura_parede", H: "Profundidade_interna", Tt: "Tampa_esp", Hl: "Laje_fundo", Dt: "Diametro_tampa", Db: "Diametro_base", mat: "se(PRFV; 1; 0)" },
    env: ["0", "-(Tampa_esp + Profundidade_interna + Laje_fundo)", "0", "max(Diametro_interno + 2*Espessura_parede; max(Diametro_tampa; Diametro_base))", "Tampa_esp + Profundidade_interna + Laje_fundo", "max(Diametro_interno + 2*Espessura_parede; max(Diametro_tampa; Diametro_base))"], x: [] };

  /* 3) CÂMARA RETANGULAR ENTERRADA — inspeção, gordura especial, quebra de pressão, retenção de sólidos grosseiros */
  var pRet = portasProjeto(4, "esgoto", "Porta");
  ESPECS.push({ id: "hid-camara-retangular", nome: "Caixa retangular enterrada (inspeção, gordura, quebra de pressão, retenção)", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true,
    descricao: "Caixa de alvenaria/concreto enterrada: 4 paredes, laje de fundo, tampa; septo e grade de barras opcionais. Origem = topo da tampa, centro; X = comprimento interno.",
    avisos: [AV_PORTAS],
    geo: [G("Comprimento_interno", 0.6, [0.3, 3], null, "Comprimento interno (X)"), G("Largura_interna", 0.6, [0.3, 3], null, "Largura interna (Z)"),
      G("Espessura_parede", 0.1, [0.05, 0.4], null, "Espessura da parede"), G("Tampa_esp", 0.05, [0.02, 0.2], null, "Espessura da tampa"), G("Laje_fundo", 0.1, [0.05, 0.3], null, "Laje de fundo"),
      X("Septo", "simnao", false, "Instalação", "Tem septo"), X("Grade", "simnao", false, "Instalação", "Tem grade de barras"),
      I("Profundidade_interna", 0.6, null, "Do fundo da tampa ao fundo interno (m) — da instância"), I("Septo_x", 0, null, "X do septo (m)"),
      I("Septo_fundo", 0.6, null, "Fundo do septo abaixo do topo da tampa (m)"), I("Septo_topo", 0.1, null, "Topo do septo abaixo do topo da tampa (m)"),
      I("Grade_x", 0, null, "X do pé da grade (m)"), I("Grade_angulo", 55, null, "Inclinação da grade em relação à horizontal (graus)"), I("Grade_espacamento", 0.0275, null, "Espaçamento entre as barras (m)")].concat(pRet.params),
    solidos: [], conectores: pRet.conectores, material: "Concreto", });
  NOVAS["hid-camara-retangular"] = { g: "camara_ret", p: { Li: "Comprimento_interno", Wi: "Largura_interna", E: "Espessura_parede", H: "Profundidade_interna", Tt: "Tampa_esp", Hl: "Laje_fundo",
      se: "se(Septo; 1; 0)", sx: "Septo_x", sb: "Septo_fundo", st: "Septo_topo", gr: "se(Grade; 1; 0)", gx: "Grade_x", ga: "Grade_angulo", eg: "Grade_espacamento" },
    env: ["0", "-(Tampa_esp + Profundidade_interna + Laje_fundo)", "0", "Comprimento_interno + 2*Espessura_parede", "Tampa_esp + Profundidade_interna + Laje_fundo", "Largura_interna + 2*Espessura_parede"], x: [] };

  /* 4) RESERVATÓRIO RETANGULAR DE PRFV (paredes inclinadas) — Bakof Tec */
  var pRes = { params: [], conectores: [] };
  [["alimentacao", "agua_fria", "Alimentação (boia)", "entrada"], ["saida", "agua_fria", "Saída (consumo)", "saida"], ["saida2", "agua_fria", "2ª saída (consumo)", "saida"],
    ["extravasor", "pluvial", "Extravasor", "saida"], ["limpeza", "pluvial", "Limpeza", "saida"]].forEach(function (d) {
    var k = "R_" + d[0];
    pRes.params.push(X(k + "_x", "comprimento", 0, GP, d[2] + ": X local (m)"), X(k + "_y", "comprimento", 0, GP, d[2] + ": Y local, acima da base (m)"), X(k + "_z", "comprimento", 0, GP, d[2] + ": Z local (m)"),
      X(k + "_dn", "numero", 0, GP, d[2] + ": DN (mm); 0 = sem tubo nesta porta"));
    pRes.conectores.push({ id: d[0], nome: d[2], sistema: d[1], dn: k + "_dn", x: k + "_x", y: k + "_y", z: k + "_z", visivel: k + "_dn > 0", porta: d[0], papel: d[3], dir: dv("esq"),
      origemPos: "projeto", aConferir: "furo feito na obra no ponto do projeto (a ficha não cota)" });
  });
  pRes.params.forEach(function (p) { p.instancia = true; });
  ESPECS.push({ id: "hid-reservatorio-retangular", nome: "Reservatório retangular de PRFV (paredes inclinadas)", categoria: "equipamento", sistemas: ["agua_fria", "pluvial"], tipos: [], generico: true,
    descricao: "Reservatório retangular de fibra de vidro com paredes inclinadas e tampa. Origem = centro da base; X = comprimento.",
    avisos: [AV_PORTAS, "Extravasor e limpeza: sistema pluvial (descarregam em local visível/sumidouro, nunca no esgoto — nota do projeto)."],
    geo: [G("Comprimento_topo", 1.88, [0.5, 5], null, "Comprimento no topo"), G("Largura_topo", 1.23, [0.4, 4], null, "Largura no topo"),
      G("Comprimento_fundo", 1.53, [0.4, 5], null, "Comprimento no fundo"), G("Largura_fundo", 0.88, [0.3, 4], null, "Largura no fundo"),
      G("Altura", 0.68, [0.3, 3], null, "Altura total"), G("Tampa_altura", 0.06, [0.01, 0.3], null, "Altura da tampa"), G("Raio_canto", 0.2, [0.01, 0.6], null, "Raio de canto em planta (topo)")].concat(pRes.params),
    solidos: [], conectores: pRes.conectores, material: "Azul",
    tiposFicha: [fichaQ("t-bakof-tec-1000", "Bakof Tec 1.000 L (PRFV)",
      { Fabricante: "Bakof", Linha: "Bakof Tec", Codigo: "Bakof Tec 1000 L", Descricao_ficha: "Reservatório Bakof Tec 1000 L — compr. 1,88 m, largura 1,23 m, altura 0,68 m (tabela do fabricante)", Link_ficha: "https://www.bakof.com.br", Arquivo_ficha: "", Edicao_ficha: "tabela do fabricante Bakof Tec — a conferir na ficha vigente",
        Pagina_ficha: 1, Pagina_cotas: 1, Cotas_ficha: "topo 1,88 × 1,23; fundo 1,53 × 0,88; altura 0,68", Comprimento_topo: 1.88, Largura_topo: 1.23, Comprimento_fundo: 1.53, Largura_fundo: 0.88, Altura: 0.68, Tampa_altura: 0.06, Raio_canto: 0.2 },
      "Bakof (fabricante), tabela do reservatório Bakof Tec — a conferir na ficha vigente", ["ficha do fabricante (conferir a edição vigente)", "Tampa_altura e Raio_canto (a tabela não traz: de desenho)", "posição dos furos (feitos na obra, no ponto do projeto)"])] });
  NOVAS["hid-reservatorio-retangular"] = { g: "reservatorio_ret", p: { Lt: "Comprimento_topo", Wt: "Largura_topo", Lb: "Comprimento_fundo", Wb: "Largura_fundo", H: "Altura", Ht: "Tampa_altura", Rc: "Raio_canto" },
    env: ["0", "0", "0", "Comprimento_topo + 0.06", "Altura", "Largura_topo + 0.06"], x: [] };

  /* 5) PRESSURIZADOR COMPACTO (gabinete vertical) — Komeco TP 825 */
  ESPECS.push({ id: "hid-pressurizador-compacto", nome: "Pressurizador compacto (gabinete vertical)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
    descricao: "Pressurizador compacto de gabinete vertical, sobre base nivelada. Origem = centro da base.",
    avisos: [AV_CONECTOR, "Posição das bocas de entrada e saída no gabinete: a ficha não cota (no alto, de desenho)."],
    geo: [G("Largura", 0.165, [0.1, 0.6], null, "Largura (L)"), G("Altura", 0.42, [0.2, 1], null, "Altura (A)"), G("Profundidade", 0.21, [0.1, 0.6], null, "Profundidade (P)"),
      DN("DN_entrada", null, "DN da entrada"), DN("DN_saida", null, "DN da saída"), X("Peso_kg", "numero", 0, GP, "Peso líquido (kg) da ficha")],
    solidos: [], material: "Branco",
    conectores: [
      { id: "entrada", nome: "Entrada (sucção)", sistema: "agua_fria", dn: "DN_entrada", x: "0", y: "Altura + 0.035", z: "-Profundidade/4", papel: "succao", dir: dv("cima"), origemPos: "desenho", aConferir: "a ficha não cota a posição da boca" },
      { id: "saida", nome: "Saída (recalque)", sistema: "agua_fria", dn: "DN_saida", x: "0", y: "Altura + 0.035", z: "Profundidade/4", papel: "recalque", dir: dv("cima"), origemPos: "desenho", aConferir: "a ficha não cota a posição da boca" }],
    tiposFicha: [fichaQ("t-komeco-tp825-g2", "Komeco TP 825 (G2) — 165 × 420 × 210 mm, 7,6 kg, conexões 1\"",
      { Fabricante: "Komeco", Linha: "TP 820/825 G2", Codigo: "TP 825", Descricao_ficha: "Pressurizador TP 825: dimensões L × A × P 165 × 420 × 210 mm, peso líquido 7,6 kg, conexões de entrada/saída 1\"",
        Link_ficha: "https://www.komeco.com.br/arquivos/datasheet/bombas-pressurizadores/pressurizadores/datasheet-bomba-tp-820-825.pdf", Edicao_ficha: "datasheet TP 820/825 G2 (Komeco) e boletim BTAQC 002/17", Pagina_ficha: 1, Pagina_cotas: 1,
        Cotas_ficha: "165 × 420 × 210 mm; 7,6 kg; conexões 1\"", Largura: 0.165, Altura: 0.42, Profundidade: 0.21, Peso_kg: 7.6 },
      "Komeco, datasheet TP 820/825 G2 (komeco.com.br) e boletim técnico BTAQC 002/17", ["posição das bocas no gabinete (a ficha não cota)", "geração do produto: conferir a geração (G2) na ficha vigente do fabricante"])] });
  NOVAS["hid-pressurizador-compacto"] = { g: "pressurizador", p: { L: "Largura", H: "Altura", Pp: "Profundidade" }, env: ["0", "0", "0", "Largura", "Altura + 0.035", "Profundidade"], x: [] };

  /* 6) MOTOBOMBA SUBMERSÍVEL — LOTE 3-5 (13/11/2026): tipos pela ficha KSB KRT Drainer (Catálogo Linha Housing 17/04/18, p.36, "Dimensionais":
     A = largura total até a face do recalque lateral, B = altura total, C = eixo do recalque DN2 acima da base). O "t-generico" (projeto antigo)
     continua com a caixa de reserva e o recalque no topo; nos tipos da ficha a saída é LATERAL e sobe por uma curva de 90° (o desenho de instalação,
     item 8 da mesma página): o conector "recalque" fica no topo da curva, para cima, como antes. */
  ESPECS.push({ id: "hid-bomba-submersivel", nome: "Motobomba submersível (drenagem e águas servidas)", categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: true,
    descricao: "Motobomba submersível no fundo do poço úmido. Origem = centro da base; o recalque sai pela lateral (+X) e sobe por uma curva de 90° (tipos da ficha KSB) ou pelo topo (genérico).",
    avisos: ["Tipo genérico: MEDIDA A CONFERIR (caixa de reserva). Tipos KSB KRT Drainer: A, B, C e o recalque pela ficha; o diâmetro do corpo é leitura do desenho (a ficha não cota). Esgoto bruto: conferir a passagem de sólidos exigida.", AV_CONECTOR],
    geo: [G("Largura", 0.24, [0.1, 0.8], null, "Largura (X) — letra A da ficha (até a face do recalque)"), G("Profundidade", 0.18, [0.1, 0.8], null, "Profundidade (Z) — diâmetro do corpo"), G("Altura", 0.46, [0.2, 1.5], null, "Altura total — letra B da ficha"),
      DN("DN_recalque", null, "DN do recalque"),
      X("Saida_lateral", "simnao", false, "Dimensões", "Recalque lateral com curva de 90° (ficha KSB); não = boca no topo (genérico)"),
      X("Cota_recalque", "comprimento", 0, "Dimensões", "Eixo do recalque lateral acima da base — letra C da ficha")],
    solidos: [], material: "Ferro fundido",
    conectores: [{ id: "recalque", nome: "Recalque", sistema: "esgoto", dn: "DN_recalque", x: "se(Saida_lateral; Largura/2 + 0.05; 0)", y: "se(Saida_lateral; Cota_recalque + 0.09; Altura)", z: "0", papel: "recalque", dir: dv("cima"), origemPos: "desenho", aConferir: "genérico: medida a conferir; KSB: letras A e C da ficha + curva de 90°" }],
    tiposFicha: [["fi-m500", "KRT Drainer FI M 500 (1/2 cv, monofásica)", 0.222, 0.41, 0.13, "35", 13.5], ["fi-m1000", "KRT Drainer FI M 1000.1 (1 cv, monofásica)", 0.222, 0.464, 0.13, "35", 18.5],
      ["f1500", "KRT Drainer F 1500 (1,5 cv, trifásica)", 0.32, 0.37, 0.141, "9", 28], ["k1500", "KRT Drainer K 1500 (1,5 cv, trifásica)", 0.334, 0.429, 0.211, "35", 36]].map(function (m) {
      return fichaQ("t-ksb-krt-" + m[0], "KSB " + m[1] + " — A " + Math.round(m[2] * 1000) + " × B " + Math.round(m[3] * 1000) + " mm, recalque 2\" BSP",
        { Fabricante: "KSB", Linha: "KRT Drainer (submersível)", Codigo: m[1], Descricao_ficha: "Bomba submersível KSB " + m[1] + ", passagem de sólidos " + m[5] + " mm, recalque 2\" BSP",
          Link_ficha: "https://www.ksb.com/pt-br", Arquivo_ficha: "KSB - Catalogo Linha Housing 170418.pdf", Edicao_ficha: "Catálogo Linha Housing (17/04/2018), p.36", Pagina_ficha: 36, Pagina_cotas: 36,
          Cotas_ficha: "A=" + Math.round(m[2] * 1000) + "; B=" + Math.round(m[3] * 1000) + "; C=" + Math.round(m[4] * 1000) + "; recalque 2\" BSP; peso " + String(m[6]).replace(".", ",") + " kg",
          Largura: m[2], Altura: m[3], Profundidade: Math.round(m[2] * 0.62 * 1000) / 1000, Saida_lateral: true, Cota_recalque: m[4], DN_recalque: 50 },   /* hid:ok cotas da ficha KSB KRT Drainer p.36 */
        "KSB, Catálogo Linha Housing 17/04/2018, p.36 (Dimensionais): A " + Math.round(m[2] * 1000) + ", B " + Math.round(m[3] * 1000) + ", C " + Math.round(m[4] * 1000) + " mm",
        ["Profundidade (diâmetro do corpo: 0,62 × A, leitura do desenho; a ficha não cota)", "curva de 90° no recalque: desenho de instalação da ficha (item 8)"]);
    }) });
  /* 8) DUCHA ELÉTRICA ZAGONEL — LOTE 3-5 (13/11/2026, pedido do Rogério com as fichas): Moment Eletrônica e Ducali Eletrônica pelo desenho
     cotado e pelas características técnicas das fichas do fabricante (js/hidlouca.js geoDuchaZagonel). Origem = o ponto de água. */
  var FZ_MOMENT = "https://www.zagonel.com.br/uploads/file-1774627382583-930118458.pdf", FZ_DUCALI = "https://novo.zagonel.com.br/uploads/file-1762438448021-923946897.pdf";
  function tipoZagonel(id, nome, mod, W, Pp, H, Hc, pot, tensao, codigo, pVazao) {
    var moment = mod === 1;
    return fichaQ(id, nome, { Fabricante: "Zagonel", Linha: moment ? "Moment Eletrônica" : "Ducali Eletrônica", Codigo: codigo,
      Descricao_ficha: (moment ? "Ducha Moment Eletrônica " : "Ducha Ducali Eletrônica ") + pot + " W " + tensao + " V, branca",
      Link_ficha: moment ? FZ_MOMENT : FZ_DUCALI, Edicao_ficha: moment ? "Ficha técnica Zagonel Rev. 03 — mar/2026" : "Ficha técnica Zagonel Rev. 02 — jun/2024", Pagina_ficha: 3, Pagina_cotas: 8,
      Cotas_ficha: moment ? "182 × 350 (planta); 126 (cabeça); 360 (até o puxador); espalhador Ø150 (75 furos Ø0,9)" : "476 × 265; 237 (corpo); 458 (total); espalhador 210 × 130 (76 furos Ø1)",
      /* revisão 13/11: a pressão MÍNIMA que o cálculo de cores usa é a "mínima para vazão (3 L/min)" da ficha (Moment 16 kPa, Ducali 10 kPa);
         a de ACIONAMENTO (10 kPa nas duas) fica no campo próprio */
      Pressao_min_kPa: pVazao, Pressao_acionamento_kPa: 10, Pressao_max_kPa: 400, Pressao_texto: "acionamento 10 kPa; mínima para vazão (3 L/min) " + pVazao + " kPa; estática máxima 400 kPa",
      Eletrico: true,
      Modelo: mod, Largura: W, Profundidade: Pp, Altura: H, Altura_cabeca: Hc, Potencia_W: pot, Tensao_V: tensao, DN_agua: 20 },
      "Zagonel, ficha técnica " + (moment ? "Moment Eletrônica (Rev.03)" : "Ducali Eletrônica (Rev.02)") + ": desenho cotado p.8 e características técnicas p.3", ["DN_agua (rosca 1/2\" = DN 20 soldável: regra de ligação)"]);
  }
  ESPECS.push({ id: "hid-ducha-eletrica", nome: "Ducha elétrica (Zagonel Moment / Ducali, Lorenzetti Acqua Duo)", categoria: "aparelho", sistemas: ["agua_fria", "eletrica"], tipos: [], generico: true,
    descricao: "Ducha elétrica de parede pelo desenho cotado do fabricante. Origem = o ponto de água (rosca de 1/2\"); a ducha sai da parede para +Z.",
    avisos: ["Tipos com a ficha Zagonel (desenho p.8 e características p.3). Raios, espessura da placa e braços: proporção do desenho."],
    geo: [G("Largura", 0.182, [0.1, 0.6], null, "Largura (ficha)"), G("Profundidade", 0.35, [0.15, 0.7], null, "Da parede à frente (ficha)"), G("Altura", 0.36, [0.1, 0.8], null, "Altura total até a ponta do puxador (ficha)"),
      X("Altura_cabeca", "comprimento", 0.126, "Dimensões", "Moment: topo do espalhador ao fundo da câmara (126); Ducali: topo ao fundo do corpo (237)"),
      X("Modelo", "numero", 1, "Dimensões", "1 = Zagonel Moment (espalhador redondo, entrada no topo); 2 = Zagonel Ducali (placa, entrada atrás); 3 = Lorenzetti Acqua Duo (espalhador quadrado, entrada atrás). Acima de 1,5 = entrada atrás (geometria e conector usam a mesma régua)"),
      X("Pressao_acionamento_kPa", "numero", 0, "Dados", "Pressão mínima de ACIONAMENTO da resistência (kPa) — ficha; a mínima para vazão vai em Pressao_min_kPa"),
      X("Eletrico", "simnao", true, "Dados", "Aparelho elétrico (entra na carga do quadro como chuveiro elétrico — js/eleaparelhosdados.js)"),
      X("Potencia_W", "numero", 0, "Dados", "Potência nominal (W) da ficha"), X("Tensao_V", "numero", 0, "Dados", "Tensão nominal (V)"), DN("DN_agua", null, "DN da água fria")],
    solidos: [], material: "Branco",
    conectores: [
      { id: "af", nome: "Água fria (rosca no topo)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0.03", visivel: "Modelo < 1.5", papel: "entrada", dir: dv("cima"), rosca: "1/2", origemPos: "catalogo", aConferir: "rosca de 1/2\" no topo (desenho da ficha)" },
      { id: "af_parede", nome: "Água fria (rosca na parede)", sistema: "agua_fria", dn: "DN_agua", x: "0", y: "0", z: "0", visivel: "Modelo > 1.5", papel: "entrada", dir: dv("parede"), rosca: "1/2", origemPos: "catalogo", aConferir: "rosca de 1/2\" atrás do corpo (desenho da ficha)" }],
    tiposFicha: [
      tipoZagonel("t-zagonel-moment-7500-220", "Zagonel Moment Eletrônica 7.500 W 220 V — 182 × 350 × 360 mm", 1, 0.182, 0.35, 0.36, 0.126, 7500, 220, "DMOEL75220BR03", 16),
      tipoZagonel("t-zagonel-moment-6800-220", "Zagonel Moment Eletrônica 6.800 W 220 V — 182 × 350 × 360 mm", 1, 0.182, 0.35, 0.36, 0.126, 6800, 220, "DMOEL68220BR03", 16),
      tipoZagonel("t-zagonel-ducali-7500-220", "Zagonel Ducali Eletrônica 7.500 W 220 V — 476 × 265 × 458 mm", 2, 0.265, 0.476, 0.458, 0.237, 7500, 220, "DDCEL75220BR03", 10),
      tipoZagonel("t-zagonel-ducali-6800-220", "Zagonel Ducali Eletrônica 6.800 W 220 V — 476 × 265 × 458 mm", 2, 0.265, 0.476, 0.458, 0.237, 6800, 220, "DDCEL68220BR03", 10),
      tipoZagonel("t-zagonel-ducali-4400-220", "Zagonel Ducali Eletrônica 4.400 W 220 V — 476 × 265 × 458 mm", 2, 0.265, 0.476, 0.458, 0.237, 4400, 220, "DDCEL44220BR03", 10),
      /* FAMÍLIAS R2 (14/11/2026): LORENZETTI ACQUA DUO (linha Acqua Ultra) 7.800 W 220 V. Potência, disjuntor, pressões (10 a 400 kPa) e a
         entrada DN15 (1/2"): manual do FABRICANTE (lorenzetti.com.br/manuais/acquaultra, seção 2 "Especificação", tabela da linha Acqua Ultra:
         127 V 5.500 W; 220 V 6.800 W; 220 V 7.800 W com disjuntor 40 A e cabo 6 mm²). O manual não traz desenho cotado: A × L × P
         228 × 210 × 520 mm seguem do varejo (Ponto Frio / AnalisaMelhor) — FONTE SECUNDÁRIA, marcada em Conferir. */
      fichaQ("t-lorenzetti-acqua-duo-7800-220", "Lorenzetti Acqua Duo Ultra 7.800 W 220 V — 210 × 520 × 228 mm",
        { Fabricante: "Lorenzetti", Linha: "Acqua Duo (Ultra)", Codigo: "Acqua Duo Ultra 7800W 220V", Descricao_ficha: "Ducha eletrônica Acqua Duo Ultra, 7.800 W, 220 V, multitemperatura",
          Link_ficha: "https://www.lorenzetti.com.br/manuais/acquaultra/", Edicao_ficha: "manual Lorenzetti Acqua Ultra (site do fabricante, seção 2: tabela de especificação, lida em 14/11/2026); medidas: Ponto Frio / AnalisaMelhor (varejo)", Pagina_ficha: 2, Pagina_cotas: 0,
          Cotas_ficha: "A × L × P = 228 × 210 × 520 mm (varejo); espalhador quadrado", Pressao_min_kPa: 10, Pressao_acionamento_kPa: 10, Pressao_max_kPa: 400,
          Pressao_texto: "funcionamento de 1,0 a 40 m.c.a. (10 a 400 kPa) — manual Lorenzetti", Eletrico: true,
          Modelo: 3, Largura: 0.21, Profundidade: 0.52, Altura: 0.228, Altura_cabeca: 0.228, Potencia_W: 7800, Tensao_V: 220, DN_agua: 20 },
        "Lorenzetti, manual Acqua Ultra no site do fabricante (potência 7.800 W, disjuntor 40 A, pressões 10–400 kPa, entrada DN15); medidas do varejo (fonte secundária)",
        ["Largura, Profundidade e Altura: medidas do varejo (o manual não traz desenho cotado) — conferir na caixa do produto", "corpo, braço e espessura do espalhador: proporção da foto", "DN_agua (rosca 1/2\" = DN 20 soldável: regra de ligação)"])] });
  NOVAS["hid-ducha-eletrica"] = { g: "ducha_zagonel", p: { W: "Largura", P: "Profundidade", H: "Altura", Hc: "Altura_cabeca", mod: "se(Modelo > 2.5; 3; se(Modelo > 1.5; 2; 1))" },
    env: ["0", "se(Modelo > 1.5; 0.022 - Altura; -0.012 - Altura)", "Profundidade/2", "Largura", "Altura + 0.012", "Profundidade"], x: [] };

  /* 9) TORNEIRA DE BOIA — FAMÍLIAS R2 (14/11/2026): Docol Alta Vazão 1/2" 00032100 pelo desenho cotado (Catálogo Geral Docol, p.253).
     Família solta (a peça da entrada da caixa); a caixa d'água e o barrilete NÃO mudam (o motor continua lançando a entrada pela porta
     "alimentacao" do reservatório). Origem = a ponta da rosca; o tubo chega por −X.
     28/12/2026 (pedido 231): entram as duas da FORTLEV (Mini Catálogo Rev. Out-25, p. 13), a marca da caixa d'água. Altura_nivel é a cota A da ficha, do eixo da entrada ao nível da água com a torneira
     fechada: quem desenha o corte da caixa lê o nível daqui. No tipo Docol ela fica 0 (a ficha dela não cota o nível). */
  ESPECS.push({ id: "hid-torneira-boia", nome: "Torneira de boia", categoria: "acessorio_tubo", sistemas: ["agua_fria"], tipos: [], generico: true,
    descricao: "Torneira de boia de entrada de reservatório. Origem = a ponta da rosca G 1/2\" (passa pela parede da caixa); a boia fica dentro da caixa, em +X.",
    avisos: ["Docol: cotas do desenho da p.253; cabeça, porca e degraus da boia pela proporção do desenho. Fortlev: as três cotas da p.13; o resto pela proporção do desenho e pela foto da mesma página."],
    geo: [G("Comprimento", 0.1665, [0.1, 0.5], null, "Da ponta da rosca ao fim do regulador (Docol) ou ao fim do flutuador, instalada (Fortlev) — ficha"), G("Altura", 0.25, [0.12, 0.5], null, "Altura total da peça (ficha Docol; na Fortlev, a cota do nível mais o raio da flange)"),
      G("Largura", 0.072, [0.04, 0.2], null, "Largura em planta (Docol: 33 + 39 da ficha; Fortlev: flutuador pela foto)"),
      G("Altura_nivel", 0, [0, 0.5], null, "Altura entre o eixo da entrada e o nível da água com a torneira fechada (ficha). 0 = a ficha não informa"), G("Comprimento_haste", 0, [0, 0.5], null, "Comprimento da haste (ficha). 0 = a ficha não informa"),
      X("Modelo_boia", "inteiro", 0, "Dimensões", "Forma: 0 = boia vertical; 1 = haste de alumínio com flutuador; 2 = haste de ABS com catraca de regulagem de nível"), DN("DN_entrada", null, "DN da entrada")],
    solidos: [], material: "Branco",
    conectores: [{ id: "entrada", nome: "Entrada (rosca)", sistema: "agua_fria", dn: "DN_entrada", x: "0", y: "0", z: "0", papel: "entrada", dir: dv("esq"), origemPos: "catalogo", aConferir: "ponta da rosca do desenho da ficha" }],
    tiposFicha: [fichaQ("t-docol-00032100", "Docol Torneira de Boia Alta Vazão 1/2\" — 00032100",
      { Fabricante: "Docol", Linha: "Docol Básicos — Torneira de boia", Codigo: "00032100", Descricao_ficha: "Torneira de Boia Alta Vazão 1/2\" (peneira, regulagem de nível, porca de conexão tipo união)",
        Link_ficha: "http://api.aecweb.com.br/cls/catalogos/docol/catalogo_geral_docol.pdf", Arquivo_ficha: "Docol - Catalogo Geral de Produtos.pdf", Edicao_ficha: "Catálogo Geral Docol (AECweb)", Pagina_ficha: 253, Pagina_cotas: 253,
        Cotas_ficha: "166,5; 106; 33 (eixo ao topo); 250 (altura); G 1/2\"; planta 33 + 39", Vazao_L_min: 40, Pressao_texto: "1.200 L em 30 min com pressão dinâmica de 3 kgf/cm² (gráfico da ficha)",
        Comprimento: 0.1665, Altura: 0.25, Largura: 0.072, Altura_nivel: 0, Comprimento_haste: 0, DN_entrada: 20 },
      "Docol, Catálogo Geral, p.253 (desenho cotado da Torneira de Boia Alta Vazão)", ["Largura (planta 33 + 39 = 72 mm: soma de duas cotas do desenho)", "DN_entrada (rosca G 1/2\" = DN 20 soldável: regra de ligação)", "Vazao_L_min: 1.200 L / 30 min do gráfico a 300 kPa (não é vazão nominal)", "Altura_nivel e Comprimento_haste: a ficha não informa (0)"])].concat([["1.669.013.1", "haste de alumínio", 1], ["1.670.013.1", "haste de ABS com catraca de regulagem de nível", 2]].map(function (b) {
      return fichaQ("t-fortlev-" + b[0].replace(/\./g, "-"), "Fortlev Torneira de boia, " + b[1] + " — " + b[0],
        { Fabricante: "Fortlev", Linha: "Torneira de boia Fortlev", Codigo: b[0], Descricao_ficha: "Torneira de boia Fortlev, " + b[1] + ", bitolas de 1/2\" e 3/4\" na mesma peça",
          Link_ficha: "https://www.fortlev.com.br/wp-content/uploads/2025/12/Mini_Catalogo_PT_Fortlev_Rev.Out-25.pdf", Arquivo_ficha: "Fortlev - Mini Catalogo Rev Out-25.pdf", Edicao_ficha: "Catálogo de Produtos (Mini Catálogo) Rev. Out-25", Pagina_ficha: 13, Pagina_cotas: 13,
          Cotas_ficha: "A = 0,15 m (altura entre a entrada e o nível da água); B = 0,41 m (comprimento da torneira instalada); C = 0,17 m (comprimento da haste)",
          Pressao_max_kPa: 735.5, Pressao_texto: "Pressão de serviço: 7,5 kgf/cm². Atende à NBR 14534:2000 (ficha, p. 13)",
          Comprimento: 0.41, Altura: 0.1653, Largura: 0.078, Altura_nivel: 0.15, Comprimento_haste: 0.17, Modelo_boia: b[2], DN_entrada: 20 },
        "Fortlev, Mini Catálogo Rev. Out-25, p.13 (torneira de boia: desenho cotado, tabela e foto)",
        ["Largura (o flutuador não tem cota: proporção da foto)", "Altura (a cota do nível mais o raio da flange, medido no desenho)", "DN_entrada (a peça tem rosca de 1/2\" e de 3/4\": 1/2\" = DN 20 e 3/4\" = DN 25 soldável, regra de ligação; a composição SINAPI é a 94795 na de 1/2\" e a 94796 na de 3/4\")"]);
    })) });
  NOVAS["hid-torneira-boia"] = { g: "boia", p: { L: "Comprimento", H: "Altura", W: "Largura", na: "Altura_nivel", ch: "Comprimento_haste", fv: "Modelo_boia" },
    env: ["Comprimento/2", "se(Modelo_boia > 0.5; -Altura_nivel; 0.033*Altura/0.25 - Altura)", "0", "Comprimento", "Altura", "Largura"], x: [] };

  /* 7) TELA NA PONTA DO TUBO — saída do extravasor e da limpeza (nota do projeto: "telas ou malhas de material resistente") */
  ESPECS.push({ id: "hid-tela-ponta", nome: "Tela de proteção na ponta do tubo (extravasor / limpeza)", categoria: "equipamento", sistemas: ["pluvial"], tipos: [], generico: true,
    descricao: "Tela ou malha de material resistente na ponta livre do tubo (extravasor em local visível, limpeza sobre a grelha do sumidouro). Origem = ponta do tubo; o tubo chega pelo −X.",
    avisos: ["A área livre das frestas deve passar a da seção interna do tubo (nota do projeto). Produto não especificado: luva + tela de desenho."],
    geo: [DN("DN_tubo", null, "DN do tubo")],
    solidos: [], material: "Inox",
    conectores: [{ id: "tubo", nome: "Tubo", sistema: "pluvial", dn: "DN_tubo", x: "0", y: "0", z: "0", papel: "entrada", dir: dv("esq"), origemPos: "desenho", aConferir: "produto não especificado no projeto" }], });
  GEO_FAM["hid-bomba-submersivel"] = function () {
    /* genérico (Saida_lateral = não): a caixa de reserva de antes. Ficha KSB: corpo redondo (hidráulica embaixo, motor em cima, alça), recalque lateral e curva */
    var L = "Saida_lateral", G0 = "nao(Saida_lateral)", xc = "-Largura/2 + Profundidade/2", R = "Profundidade/2", rr = "max(0.02; DN_recalque/2000 + 0.004)";
    return [cxs("corpo", "Motobomba (volume a conferir)", "0", "0", "0", "Largura", "Altura*0.85", "Profundidade", "Ferro fundido", G0),
      cil("pescoco", "Boca de recalque", "y", "0", "Altura*0.85", "0", rr, "Altura*0.15", "Ferro fundido", G0),
      cxs("alca", "Alça de içamento", "0", "Altura*0.85", "Profundidade*0.3", "Largura*0.6", "Altura*0.1", "0.012", "Aço", G0),
      rev("hidraulica", "Carcaça da hidráulica e pés", xc, "0", "0", [[R + "*0.7", "0"], [R + "*0.98", "0.012"], [R, "Cota_recalque*0.4"], [R, "Cota_recalque + 0.045"], [R + "*0.86", "Cota_recalque + 0.06"]], { mat: "Ferro fundido", vis: L }),
      rev("motor", "Motor (carcaça)", xc, "Cota_recalque + 0.06", "0", [[R + "*0.86", "0"], [R + "*0.86", "(Altura - Cota_recalque)*0.62"], [R + "*0.7", "(Altura - Cota_recalque)*0.7"], ["0", "(Altura - Cota_recalque)*0.72"]], { mat: "Cinza escuro", vis: L }),
      cxs("alca-ksb", "Alça de içamento", xc, "Cota_recalque + 0.06 + (Altura - Cota_recalque)*0.7", "0", "Profundidade*0.55", "Altura - Cota_recalque - 0.06 - (Altura - Cota_recalque)*0.7", "0.014", "Preto", L),
      cil("saida", "Bocal do recalque 2\" BSP", "x", xc + " + " + R + "*0.9", "Cota_recalque", "0", rr, "Largura/2 - (" + xc + " + " + R + "*0.9)", "Ferro fundido", L),
      cil("tubo-curva", "Curva de 90° (trecho horizontal)", "x", "Largura/2", "Cota_recalque", "0", rr + " + 0.004", "0.05 + " + rr, "PVC", L),
      cil("subida", "Curva de 90° (trecho de subida)", "y", "Largura/2 + 0.05", "Cota_recalque - " + rr, "0", rr + " + 0.004", "0.09 + " + rr, "PVC", L)];
  };
  GEO_FAM["hid-tela-ponta"] = function () {
    return [cil("luva", "Luva", "x", "0", "0", "0", "max(0.012; DN_tubo/2000 + 0.004)", "0.04", "PVC"),
      cil("tela", "Tela", "x", "0.04", "0", "0", "max(0.012; DN_tubo/2000 + 0.004)", "0.003", "Inox")];
  };
  /* 7) MOTOBOMBA CENTRÍFUGA MONOESTÁGIO SCHNEIDER BC-22 R — "Dimensões do produto" da lâmina técnica BC-22 (2023, p.2), 60 Hz, motor trifásico, bocais roscados BSP
     (15/11/2026, pedido do Rogério: casa de reservatórios inferiores). Fonte das cotas:
     https://schneidermotobombas.blob.core.windows.net/media/324812/schneider_lamina_tecnica_bc-22_2023.pdf (e a tabela de seleção 2024,
     https://schneidermotobombas.blob.core.windows.net/media/321009/schneider_tabela_selecao_2024_web.pdf, que dá sucção × recalque de cada modelo).
     ⚠ A lâmina NÃO tem a BC-22 R 1 1/4 de 3 cv: o 3 cv existe na BC-22 R 1 A/B (sucção 1 1/4", recalque 1"); a R 1 1/4 começa em 5 cv (sucção 1 1/2", recalque 1 1/4").
     A família traz os quatro: o 3 cv R 1 B (padrão — é o do projeto de referência: bocal de recalque 1" = DN 25 = o AR-01) e a R 1 1/4 de 5, 7,5 e 10 cv. */
  var PBC = [["Comprimento_total", 0.454, [0.2, 1.2], "Comprimento total da motobomba (A da lâmina)"], ["Carcaca_comprimento", 0.168, [0.08, 0.4], "Da face da sucção ao flange do motor (D)"],
    ["Eixo_altura", 0.09, [0.04, 0.3], "Eixo da bomba acima da base (J)"], ["Largura_pes", 0.14, [0.08, 0.4], "Largura dos pés (H)"],
    ["Pe_motor_B", 0.1, [0.05, 0.3], "Distância entre os furos dos pés do motor (B)"], ["Pe_motor_C", 0.056, [0.02, 0.2], "Do flange ao 1º pé do motor (C)"],
    ["Topo_recalque", 0.148, [0.06, 0.4], "Do eixo ao topo da boca de recalque (F — leitura do desenho: conferir)"], ["Pos_recalque", 0.056, [0.02, 0.2], "Da face da sucção ao eixo do recalque (G — leitura do desenho: conferir)"],
    ["Lado_recalque", 0.133, [0.06, 0.3], "Do eixo ao lado do recalque (K)"], ["Lado_caixa_ligacao", 0.149, [0.06, 0.4], "Do eixo ao lado da caixa de ligação do motor (L)"]];
  var BC_LAMINA = "Schneider Motobombas (Franklin Electric), lâmina técnica BC-22 (2023), p.2 \"Dimensões do produto\" — https://schneidermotobombas.blob.core.windows.net/media/324812/schneider_lamina_tecnica_bc-22_2023.pdf";
  var BC_CONFERIR = ["raio do motor e da carcaça, aletas, tampa do ventilador e ombro da voluta (proporção do desenho: a lâmina só cota o conjunto)", "F, G e K lidos como distâncias ao EIXO (leitura nossa dos colchetes do desenho)",
    "vazão e altura manométrica (a lâmina dimensional não traz: o ponto de operação é do projeto)", "DN nominal equivalente à rosca BSP (1\" = DN 25, 1 1/4\" = DN 32, 1 1/2\" = DN 40)", "cor (a lâmina não mostra o produto)"];
  function mmq(v) { return Math.round(v * 1000); }
  function tipoBC(id, mod, cv, sucBSP, recBSP, dnS, dnR, d) {
    var ch = "A=" + mmq(d.A) + "; B=" + mmq(d.B) + "; C=" + mmq(d.C) + "; D=" + mmq(d.D) + "; E=" + mmq(d.E) + "; F=" + mmq(d.F) + "; G=" + mmq(d.G) + "; H=" + mmq(d.H) + "; J=" + mmq(d.J) + "; K=" + mmq(d.K) + "; L=" + mmq(d.L) + "; M=" + mmq(d.M);
    return fichaQ(id, "Schneider " + mod + " " + cv + " cv trifásica — " + mmq(d.A) + " mm de comprimento, sucção " + sucBSP + "\", recalque " + recBSP + "\"",
      { Fabricante: "Schneider Motobombas", Linha: "Série BC-22 (centrífuga monoestágio, bocais roscados)", Codigo: mod + " " + cv + " cv", Descricao_ficha: "Motobomba centrífuga monoestágio " + mod + ", " + cv + " cv, trifásica, 60 Hz, bocais roscados BSP, sucção " + sucBSP + " × recalque " + recBSP,
        Link_ficha: "https://schneidermotobombas.blob.core.windows.net/media/324812/schneider_lamina_tecnica_bc-22_2023.pdf", Edicao_ficha: "Lâmina técnica BC-22 (2023), Dimensões do produto, 60 Hz", Pagina_ficha: 2, Pagina_cotas: 2, Cotas_ficha: ch,
        Comprimento_total: d.A, Carcaca_comprimento: d.D, Eixo_altura: d.J, Largura_pes: d.H, Pe_motor_B: d.B, Pe_motor_C: d.C, Topo_recalque: d.F, Pos_recalque: d.G, Lado_recalque: d.K, Lado_caixa_ligacao: d.L,
        DN_succao: dnS, DN_recalque: dnR, Potencia_cv: cv, Modelo: mod + " " + cv + " cv" }, BC_LAMINA, BC_CONFERIR);
  }
  ESPECS.push({ id: "hid-motobomba-centrifuga", nome: "Motobomba centrífuga monoestágio (Schneider BC-22, rosca BSP)", categoria: "equipamento", sistemas: ["agua_fria"], tipos: [], generico: true,
    descricao: "Motobomba centrífuga monoestágio com motor trifásico e bocais roscados. Origem = centro do comprimento, no piso; eixo ao longo do X, sucção em −X (face da carcaça), motor para +X, recalque para cima do lado +Z, caixa de ligação do lado −Z.",
    avisos: [AV_CONECTOR, "Cotas da lâmina técnica Schneider BC-22 (2023): comprimento, pés, eixo, bocais e lados. Raio do motor/carcaça, aletas e ventilador são proporção do desenho; F, G e K são lidos como distâncias ao eixo. Vazão e altura manométrica: o ponto de operação é do projeto (a lâmina dimensional não traz)."],
    geo: PBC.map(function (a) { return G(a[0], a[1], a[2], null, a[3]); }).concat([DN("DN_succao", null, "DN da sucção (rosca BSP de cada modelo)"), DN("DN_recalque", null, "DN do recalque (rosca BSP de cada modelo)"),
      X("Potencia_cv", "numero", 0, "Hidráulica", "Potência nominal do motor (cv)"), X("Vazao_m3h", "numero", 0, "Hidráulica", "Vazão do ponto de operação (m³/h) — do projeto; 0 = a definir"),
      X("Altura_manometrica_m", "numero", 0, "Hidráulica", "Altura manométrica do ponto de operação (m.c.a.) — do projeto; 0 = a definir"), X("Modelo", "texto", "", "Identificação", "Modelo do fabricante (texto)")]),
    solidos: [], material: "Azul",
    conectores: [
      { id: "succao", nome: "Sucção", sistema: "agua_fria", dn: "DN_succao", x: "-Comprimento_total/2", y: "Eixo_altura", z: "0", papel: "succao", dir: dv("esq"), origemPos: "desenho", aConferir: "face da carcaça no eixo (J da lâmina)" },
      { id: "recalque", nome: "Recalque", sistema: "agua_fria", dn: "DN_recalque", x: "-Comprimento_total/2 + Pos_recalque", y: "Eixo_altura + Topo_recalque", z: "Lado_recalque - (DN_recalque/2000 + 0.014)*1.25", papel: "recalque", dir: dv("cima"), origemPos: "desenho", aConferir: "F, G e K lidos como distâncias ao eixo (leitura do desenho da lâmina)" }],
    tiposFicha: [
      tipoBC("t-schneider-bc22-r1b-3cv", "BC-22 R 1 B", 3, "1 1/4", "1", 32, 25, { A: 0.454, B: 0.1, C: 0.056, D: 0.168, E: 0.135, F: 0.148, G: 0.056, H: 0.14, J: 0.09, K: 0.133, L: 0.149, M: 0.303 }),
      tipoBC("t-schneider-bc22-r114-5cv", "BC-22 R 1 1/4", 5, "1 1/2", "1 1/4", 40, 32, { A: 0.49, B: 0.14, C: 0.063, D: 0.173, E: 0.141, F: 0.148, G: 0.061, H: 0.16, J: 0.1, K: 0.133, L: 0.167, M: 0.326 }),
      tipoBC("t-schneider-bc22-r114-75cv", "BC-22 R 1 1/4", 7.5, "1 1/2", "1 1/4", 40, 32, { A: 0.507, B: 0.14, C: 0.07, D: 0.173, E: 0.141, F: 0.148, G: 0.061, H: 0.19, J: 0.112, K: 0.133, L: 0.192, M: 0.346 }),
      tipoBC("t-schneider-bc22-r114-10cv", "BC-22 R 1 1/4", 10, "1 1/2", "1 1/4", 40, 32, { A: 0.546, B: 0.14, C: 0.089, D: 0.173, E: 0.141, F: 0.148, G: 0.061, H: 0.216, J: 0.132, K: 0.133, L: 0.192, M: 0.373 })] });
  NOVAS["hid-motobomba-centrifuga"] = { g: "motobomba_bc", p: { la: "Comprimento_total", ld: "Carcaca_comprimento", hj: "Eixo_altura", lb: "Largura_pes", fb: "Pe_motor_B", fc: "Pe_motor_C", ff: "Topo_recalque", gg: "Pos_recalque", kk: "Lado_recalque", ll: "Lado_caixa_ligacao",
      ds: "se(DN_succao > 0; DN_succao; 32)", dr: "se(DN_recalque > 0; DN_recalque; 25)" },
    env: ["0", "0", "(Lado_recalque - Lado_caixa_ligacao)/2", "Comprimento_total", "Eixo_altura + Topo_recalque", "Lado_recalque + Lado_caixa_ligacao"], x: [] };

  /* 8) CONJUNTO DE RESERVATÓRIOS COM MOTOBOMBA ("casa de reservatórios inferiores", referência do Rogério, 15/11/2026) — 1 a 3 reservatórios de volume paramétrico lado a lado
     sobre base de concreto, a motobomba no vão, barrilete de sucção e de recalque com RE e VR, extravasor + limpeza até o ralo de coleta, alimentação ALP-01 e recalque AR-01.
     O desenho é o js/hidlouca.js geoCasaReservatorios (usa a MESMA geoReservatorio da caixa d'água, com as ligações, e a geoMotobombaBC). Origem = centro do vão da bomba, no eixo das
     caixas, no piso da base; FRENTE (barrilete e bomba) para +Z; alimentação e coletor atrás (−Z). Os conectores abaixo usam essas coordenadas (o gerador já devolve o conjunto girado). */
  var ESC = "((Volume_L/3000)^(1/3))", RCX = "(1.14*" + ESC + ")", RRX = "(1.11*" + ESC + ")", NQ = "min(3; max(1; arred(Quantidade_reservatorios; 0)))", MQ = "piso(" + NQ + "/2)", PASSO = "(2*" + RCX + " + Espaco_caixas)";
  /* extremos em X do conjunto (antes do giro de 180°: o gerador devolve x → −x): esquerda = a borda da caixa mais afastada (ou −0,3 m da bomba) − a folga da base; direita = o ralo + 0,3 m */
  var XMINC = "(se(" + MQ + " > 0; -(Vao_bomba/2 + 2*" + RCX + " + (" + MQ + " - 1)*" + PASSO + "); -0.3) - Base_folga)", XMAXC = "(Vao_bomba/2 + " + RCX + " + (" + NQ + " - " + MQ + " - 1)*" + PASSO + " + " + RCX + " + 0.164 + DN_extravasor/2000 + 0.002 + 0.8)";
  function dnPadrao(nome, def, desc) { var g = DN(nome, null, desc); g.def = def; return g; }
  var LIG_CASA = {}; Object.keys(LIGACOES).forEach(function (k2) { LIG_CASA[k2] = LIGACOES[k2]; });   /* cópia: marcar a do conjunto como da instância não pode mexer na caixa d'água avulsa */
  var CASA_BOMBA = PBC.map(function (a) { return G("Bomba_" + a[0].toLowerCase(), a[1], a[2], null, "Motobomba: " + a[3]); });
  ESPECS.push({ id: "hid-conjunto-reservatorios-motobomba", nome: "Conjunto de reservatórios com motobomba (casa de reservatórios inferiores)", categoria: "equipamento", sistemas: ["agua_fria", "pluvial"], tipos: [], generico: true,
    descricao: "Casa de reservatórios inferiores: 1 a 3 reservatórios (volume paramétrico) lado a lado sobre base de concreto, motobomba centrífuga no vão entre eles, barrilete de sucção e de recalque com registros de esfera (RE) e válvulas de retenção (VR), extravasor e limpeza de todas as caixas juntando num tubo até o ralo de coleta, entrada de alimentação ALP-01 (vem do hidrômetro) e recalque AR-01 (segue para o reservatório superior). Origem = centro do vão da bomba, no piso da base; frente (barrilete e bomba) para +Z.",
    avisos: [AV_CONECTOR, "Cotas do reservatório: as da caixa Fortlev 3000 L (catálogo 0.202.000.5) ESCALADAS por ∛(Volume/3000) — volume paramétrico por semelhança (a conferir; para o produto real use o tipo da caixa d'água). Motobomba: Schneider BC-22 R 1 B 3 cv (lâmina técnica 2023). Vazão 14,8 m³/h e altura manométrica 43,12 m são o ponto de projeto da referência do Rogério (a bomba do catálogo dá a curva: conferir o ponto). Etiquetas ALP-01 e AR-01 fixas no desenho; DN do coletor, dimensões da base e distâncias do barrilete são de desenho (a conferir no projeto)."],
    geo: [X("Quantidade_reservatorios", "inteiro", 2, "Dimensões", "Número de reservatórios (1 a 3)"), X("Volume_L", "numero", 3000, "Dimensões", "Volume de cada reservatório (L) — por semelhança com a Fortlev 3000 L"),
      G("Base_altura", 0.15, [0.05, 0.6], null, "Altura da base de concreto"), G("Base_folga", 0.3, [0.1, 1], null, "Folga da base além das caixas e do barrilete"),
      G("Vao_bomba", 1.2, [0.8, 3], null, "Vão entre as caixas onde fica a motobomba"), G("Espaco_caixas", 0.45, [0.3, 1.5], null, "Espaço entre caixas vizinhas (passa o tubo descendente do extravasor)"),
      G("Dist_barrilete", 0.55, [0.4, 1.5], null, "Do fundo das caixas (frente) ao eixo do barrilete de sucção"), G("Dist_bomba", 0.45, [0.35, 1.5], null, "Do barrilete à face de sucção da bomba (cabe o RE)"),
      G("Recalque_altura", 1, [0.4, 3], null, "Do topo da bomba à ponta marcada do recalque (AR-01)"), G("Alimentacao_extensao", 0.4, [0.1, 2], null, "Quanto a alimentação (boia) avança para trás depois do adaptador"),
      dnPadrao("DN_succao", 40, "DN do barrilete de sucção"), dnPadrao("DN_recalque", 25, "DN do recalque (AR-01: ø25 na referência)"), dnPadrao("DN_alimentacao", 25, "DN da alimentação (ALP-01: ø25 na referência)"),
      dnPadrao("DN_extravasor", 50, "DN do extravasor/limpeza e do coletor até o ralo (adotado: a conferir no projeto)"), LIG_CASA]
      .concat(CASA_BOMBA).concat([X("Bomba_dn_succao", "numero", 32, "Motobomba", "DN do bocal de sucção da bomba (BC-22 R 1 B: 1 1/4\" = DN 32)"), X("Bomba_dn_recalque", "numero", 25, "Motobomba", "DN do bocal de recalque da bomba (1\" = DN 25)"),
        X("Potencia_cv", "numero", 3, "Hidráulica", "Potência do motor (cv) — a referência do Rogério"), X("Vazao_m3h", "numero", 14.8, "Hidráulica", "Vazão de operação (m³/h) — ponto de projeto da referência do Rogério (a bomba: 4,525 m³/h de projeto)"),
        X("Altura_manometrica_m", "numero", 43.12, "Hidráulica", "Altura manométrica (m.c.a.) — ponto de projeto da referência do Rogério"), X("Modelo_bomba", "texto", "Schneider BC-22 R 1 B 3 cv", "Identificação", "Fabricante e modelo da motobomba (texto)")]),
    solidos: [], material: "Concreto",
    conectores: [
      { id: "alimentacao", nome: "Alimentação ALP-01 (vem do hidrômetro)", sistema: "agua_fria", dn: "DN_alimentacao", x: "se(" + MQ + " > 0; Vao_bomba/2 + " + RCX + " + (" + MQ + " - 1)*" + PASSO + "; -(Vao_bomba/2 + " + RCX + "))", y: "Base_altura + 1.21*" + ESC + "*0.86",
        z: "-(" + RRX + "*0.97 + 0.06 + Alimentacao_extensao)", papel: "entrada", dir: dv("parede"), origemPos: "desenho", aConferir: "etiqueta ALP-01 da referência; ponta da alimentação da 1ª caixa (a posição acompanha o desenho do conjunto)" },
      { id: "recalque", nome: "Recalque AR-01 (segue para o reservatório superior)", sistema: "agua_fria", dn: "DN_recalque", x: "Bomba_lado_recalque - (Bomba_dn_recalque/2000 + 0.014)*1.25", y: "Base_altura + Bomba_eixo_altura + Bomba_topo_recalque + Recalque_altura",
        z: RCX + " + Dist_barrilete - Dist_bomba - Bomba_pos_recalque", papel: "recalque", dir: dv("cima"), origemPos: "desenho", aConferir: "etiqueta AR-01 da referência; ponta do recalque acima da bomba" },
      { id: "ralo", nome: "Ralo de coleta (extravasor e limpeza)", sistema: "pluvial", dn: "DN_extravasor", visivel: "Com_ligacoes",
        x: "-(Vao_bomba/2 + " + RCX + " + (" + NQ + " - " + MQ + " - 1)*" + PASSO + " + " + RCX + " + 0.164 + DN_extravasor/2000 + 0.002 + 0.5)", y: "Base_altura - min(Base_altura; 0.1)", z: "-(" + RCX + " + 0.5)",
        papel: "saida", dir: dv("piso"), origemPos: "desenho", aConferir: "descarga do ralo: o destino é do projeto (nunca no esgoto sanitário: nota do projeto)" }] });
  NOVAS["hid-conjunto-reservatorios-motobomba"] = { g: "casa_reservatorios", p: { n: "Quantidade_reservatorios", V: "Volume_L", hb: "Base_altura", fo: "Base_folga", vao: "Vao_bomba", gt: "Espaco_caixas", db: "Dist_barrilete", dp: "Dist_bomba", ha: "Recalque_altura", ext: "Alimentacao_extensao",
      dS: "se(DN_succao > 0; DN_succao; 40)", dR: "se(DN_recalque > 0; DN_recalque; 25)", dA: "se(DN_alimentacao > 0; DN_alimentacao; 25)", dX: "se(DN_extravasor > 0; DN_extravasor; 50)", lg: "se(Com_ligacoes; 1; 0)",
      la: "Bomba_comprimento_total", ld: "Bomba_carcaca_comprimento", hj: "Bomba_eixo_altura", lb: "Bomba_largura_pes", fb: "Bomba_pe_motor_b", fc: "Bomba_pe_motor_c", ff: "Bomba_topo_recalque", gg: "Bomba_pos_recalque", kk: "Bomba_lado_recalque", ll: "Bomba_lado_caixa_ligacao", bs: "Bomba_dn_succao", br: "Bomba_dn_recalque" },
    env: ["-(" + XMAXC + " + " + XMINC + ")/2", "0", "(Dist_barrilete + Base_folga - 0.7)/2", XMAXC + " - " + XMINC, "Base_altura + 1.49*" + ESC, "2*" + RCX + " + Dist_barrilete + Base_folga + 0.9"], x: [] };

  /* 9) CENTRAL DE ÁGUA QUENTE E FRIA COM BOILER (referência do Rogério, 15/11/2026) — boiler de ALTA PRESSÃO horizontal (800 L), 1 a 3 caixas d'água de polietileno (1.500 L) sobre ESTRADO de
     madeira, pressurizador (a motobomba BC-22 de 3 cv, a da mesma geração do conjunto de reservatórios), vaso de expansão, barrilete de ÁGUA FRIA com N saídas numeradas AF-1…AF-n (cada uma
     com registro e etiqueta) e barrilete de ÁGUA QUENTE com M saídas AQ-1…AQ-m (CPVC), recirculação em amarelo. O desenho é o js/hidlouca.js geoCentralAgua (a MESMA geoReservatorio da caixa
     d'água e a MESMA geoMotobombaBC). Origem = eixo da subida do recalque (início do barrilete AF), no piso, Z = o barrilete AF; frente = +Z; as caixas ficam atrás, à esquerda.
     QUANTIDADE DE SAÍDAS: a família declara um conector por saída até o MÁXIMO (24 AF, 16 AQ) e cada um só aparece se N_saidas ≥ seu número (`visivel`), o mesmo limite do gerador —
     mudar N_saidas muda o número de saídas desenhadas e de conectores juntos (test-hid-central-agua-boiler.js). */
  var ECE = "((Volume_caixa_L/3000)^(1/3))", RCE = "(1.14*" + ECE + ")", RRE = "(1.11*" + ECE + ")", SBE = "((Volume_boiler_L/800)^(1/3))";
  var NQE = "min(3; max(1; arred(N_caixas; 0)))", NAFE = "min(24; max(1; arred(N_saidas_AF; 0)))", NAQE = "min(16; max(1; arred(N_saidas_AQ; 0)))", PAE = "(2*" + RCE + " + Espaco_caixas)";
  var XAQ0E = "(Dist_boiler + 0.3*1.95*" + SBE + ")", ZCXE = "(-Dist_barrilete - " + RRE + " - 0.49)", RVE = "(" + RCE + " + 0.164 + DN_extravasor/2000 + 0.002)", X0UE = "(-Dist_caixas - 0.1 - " + RCE + " - (" + NQE + " - 1)*" + PAE + ")";
  var XRECE = "max(" + XAQ0E + " + (" + NAQE + " - 1)*Passo_saidas + 0.2; Dist_boiler + 0.975*" + SBE + " + 0.3)";
  var XMAXE = "(max(" + XRECE + "; 0.15 + (" + NAFE + " - 1)*Passo_saidas + 0.1) + 0.1)", XMINE = "(" + X0UE + " - " + RCE + " - 0.55)";
  var ZMINE = "(" + ZCXE + " - (" + RRE + "*0.97 + 0.06 + Alimentacao_extensao) - 0.05)", ZMAXE = "(Espaco_barriletes + 0.1)";
  var CENTRAL_CONECT = [];
  (function () {
    var k;
    for (k = 1; k <= 24; k++) CENTRAL_CONECT.push({ id: "af-" + k, nome: "Saída AF-" + k + " (ponta com registro e etiqueta, pronta para a coluna)", sistema: "agua_fria", dn: "DN_saida_AF", x: "0.15 + " + (k - 1) + "*Passo_saidas", y: "Altura_barrilete_AF + Saida_altura", z: "0",
      visivel: NAFE + " >= " + k, papel: "saida", dir: dv("cima"), origemPos: "desenho", aConferir: "ponta da saída numerada (a etiqueta AF-" + k + " é a do desenho)" });
    for (k = 1; k <= 16; k++) CENTRAL_CONECT.push({ id: "aq-" + k, nome: "Saída AQ-" + k + " (ponta com registro e etiqueta, pronta para a coluna)", sistema: "agua_quente", dn: "DN_saida_AQ", x: XAQ0E + " + " + (k - 1) + "*Passo_saidas", y: "Altura_barrilete_AQ + Saida_altura", z: "Espaco_barriletes",
      visivel: NAQE + " >= " + k, papel: "saida", dir: dv("cima"), origemPos: "desenho", aConferir: "ponta da saída numerada (a etiqueta AQ-" + k + " é a do desenho)" });
  })();
  CENTRAL_CONECT.push({ id: "alimentacao", nome: "Alimentação das caixas (boia da 1ª caixa)", sistema: "agua_fria", dn: "DN_alimentacao", x: "-Dist_caixas - 0.1 - " + RCE, y: "Estrado_altura + 1.21*" + ECE + "*0.86",
    z: ZCXE + " - (" + RRE + "*0.97 + 0.06 + Alimentacao_extensao)", papel: "entrada", dir: dv("parede"), origemPos: "desenho", aConferir: "ponta da alimentação da 1ª caixa (a posição acompanha o desenho)" });
  CENTRAL_CONECT.push({ id: "extravasor", nome: "Extravasor e limpeza (ponta do coletor)", sistema: "pluvial", dn: "DN_extravasor", visivel: "Com_ligacoes", x: X0UE + " - " + RVE + " - 0.3", y: "Estrado_altura + 0.02", z: ZCXE + " - " + RRE + " - 0.5",
    papel: "saida", dir: dv("esq"), origemPos: "desenho", aConferir: "destino do extravasor é do projeto (nunca no esgoto sanitário)" });
  var CENTRAL_BOMBA = PBC.map(function (a) { return G("Bomba_" + a[0].toLowerCase(), a[1], a[2], null, "Pressurizador (motobomba): " + a[3]); });
  var LIG_CENTRAL = {}; Object.keys(LIGACOES).forEach(function (k2) { LIG_CENTRAL[k2] = LIGACOES[k2]; });
  ESPECS.push({ id: "hid-central-agua-boiler", nome: "Central de água quente e fria com boiler", categoria: "equipamento", sistemas: ["agua_fria", "agua_quente", "pluvial"], tipos: [], generico: true,
    descricao: "Central de água quente e fria: boiler de alta pressão horizontal (800 L, sobre pés), 1 a 3 caixas d'água de polietileno (1.500 L) sobre estrado de madeira, pressurizador e vaso de expansão, barrilete de água fria com N saídas numeradas AF-1…AF-n e barrilete de água quente com M saídas AQ-1…AQ-m (cada saída com registro e etiqueta), recirculação em amarelo. Origem = eixo da subida do recalque (início do barrilete AF), no piso; frente = +Z; as caixas atrás, à esquerda.",
    avisos: [AV_CONECTOR, "Boiler: cotas da ficha Komeco \"Reservatório térmico 800 AP\" (880 × 1950 mm, 40 m.c.a.); outro volume por semelhança ∛(V/800) (a conferir). Posição dos bocais, altura dos pés (0,25 m) e cor (verde/cinza da referência do Rogério) não vêm da ficha. Caixas: Fortlev 3000 L escalada por ∛(V/3000), como no conjunto de reservatórios. Pressurizador: a BC-22 de 3 cv (lâmina Schneider 2023); a bomba sobe em ø25 e o barrilete AF é ø50 (a ampliação não é modelada). AQ em CPVC (NBR 15884; DN 35 existe no CPVC, não no PVC soldável); a saída AQ de DN 28 é o CPVC mais próximo do ø25 pedido. Estrado: madeira do desenho (o dimensionamento é do projeto). Vazão e pressão do pressurizador e o ponto do vaso de expansão: do projeto."],
    geo: [X("N_saidas_AF", "inteiro", 12, "Dimensões", "Número de saídas de água fria (AF-1…AF-n; 1 a 24)"), X("N_saidas_AQ", "inteiro", 8, "Dimensões", "Número de saídas de água quente (AQ-1…AQ-m; 1 a 16)"),
      X("Volume_boiler_L", "numero", 800, "Dimensões", "Volume do boiler (L): a ficha Komeco 800 AP (880 × 1950 mm); outro volume por semelhança"), X("Volume_caixa_L", "numero", 1500, "Dimensões", "Volume de cada caixa d'água (L) — por semelhança com a Fortlev 3000 L"),
      X("N_caixas", "inteiro", 2, "Dimensões", "Número de caixas d'água (1 a 3)"), X("Com_pressurizador", "simnao", true, "Instalação", "Com pressurizador (motobomba) e vaso de expansão entre as caixas e o barrilete"),
      G("Passo_saidas", 0.22, [0.15, 0.5], null, "Distância entre saídas vizinhas do mesmo barrilete"), G("Altura_barrilete_AF", 1, [0.8, 1.5], null, "Altura do eixo do barrilete de água fria"),
      G("Altura_barrilete_AQ", 1.6, [1.2, 2.2], null, "Altura do eixo do barrilete de água quente (acima das pontas da água fria)"), G("Saida_altura", 0.45, [0.3, 0.5], null, "Quanto cada saída sobe acima do barrilete (limitada: a AQ passa sobre as pontas da AF)"),
      G("Espaco_barriletes", 0.55, [0.4, 1.5], null, "Distância entre o barrilete AF e o AQ (em Z)"), G("Dist_barrilete", 0.9, [0.7, 2], null, "Do barrilete AF ao eixo da sucção da bomba e do boiler"),
      G("Dist_caixas", 0.9, [0.6, 3], null, "Do eixo da subida do recalque à borda do estrado (à esquerda)"), G("Dist_boiler", 2.4, [1.4, 4], null, "Do eixo da subida do recalque ao centro do boiler"),
      G("Pe_boiler_altura", 0.25, [0.1, 0.6], null, "Altura dos pés do boiler (do piso ao corpo): desenho, a ficha não cota"), G("Estrado_altura", 0.22, [0.15, 0.5], null, "Altura do estrado de madeira (pés, vigas e tábuas)"),
      G("Espaco_caixas", 0.45, [0.3, 1.5], null, "Espaço entre caixas vizinhas (passa o tubo descendente do extravasor)"), G("Alimentacao_extensao", 0.4, [0.1, 2], null, "Quanto a alimentação (boia) avança para trás depois do adaptador"),
      dnPadrao("DN_barrilete_AF", 50, "DN do barrilete de água fria (ø50 na referência)"), dnPadrao("DN_barrilete_AQ", 35, "DN do barrilete de água quente (CPVC ø35: existe no CPVC, não no PVC soldável)"),
      dnPadrao("DN_saida_AF", 25, "DN de cada saída de água fria (ramal; ø25 na referência)"), dnPadrao("DN_saida_AQ", 28, "DN de cada saída de água quente (CPVC 28: o mais próximo do ø25 da referência)"),
      dnPadrao("DN_succao", 50, "DN do barrilete de sucção das caixas"), dnPadrao("DN_alimentacao", 25, "DN da alimentação das caixas"), dnPadrao("DN_extravasor", 50, "DN do extravasor/limpeza e do coletor (adotado: a conferir no projeto)"), LIG_CENTRAL]
      .concat(CENTRAL_BOMBA).concat([X("Bomba_dn_succao", "numero", 32, "Pressurizador", "DN do bocal de sucção (BC-22 R 1 B: 1 1/4\" = DN 32)"), X("Bomba_dn_recalque", "numero", 25, "Pressurizador", "DN do bocal de recalque (1\" = DN 25)"),
        X("Potencia_cv", "numero", 3, "Hidráulica", "Potência do pressurizador (cv)"), X("Vazao_m3h", "numero", 0, "Hidráulica", "Vazão do ponto de operação (m³/h) — do projeto; 0 = a definir"),
        X("Altura_manometrica_m", "numero", 0, "Hidráulica", "Altura manométrica (m.c.a.) — do projeto; 0 = a definir"), X("Modelo_bomba", "texto", "Schneider BC-22 R 1 B 3 cv", "Identificação", "Fabricante e modelo do pressurizador (texto)")]),
    solidos: [], material: "equipamento verde", conectores: CENTRAL_CONECT,
    tiposFicha: [fichaQ("t-boiler-800-ap", "Boiler de alta pressão 800 L horizontal (Komeco 800 AP: 880 × 1950 mm, 40 m.c.a.)",
      { Fabricante: "Komeco", Linha: "Reservatório térmico 800 AP (alta pressão)", Codigo: "800 AP", Descricao_ficha: "Reservatório térmico de alta pressão 800 L, horizontal ou vertical, pressão máxima de trabalho 40 m.c.a. (392 kPa)",
        Link_ficha: "https://komeco.com.br/arquivos/datasheet/aquecimento-solar/reservatorio-termico/datasheet-reservatorio-termico-prime.pdf", Edicao_ficha: "Datasheet Reservatório Térmico Prime (folheto Komeco), \"Dimensões dos reservatórios\": 800 AP = 880 × 1950 mm", Pagina_ficha: 1, Pagina_cotas: 1, Cotas_ficha: "diâmetro externo=880; comprimento=1950",
        Volume_boiler_L: 800 }, "Komeco, datasheet do reservatório térmico (https://komeco.com.br/arquivos/datasheet/aquecimento-solar/reservatorio-termico/datasheet-reservatorio-termico-prime.pdf)",
      ["posição e diâmetro dos bocais (a lâmina não cota: o desenho põe AF no tampo esquerdo, AQ no topo e recirculação no tampo direito)", "altura dos pés e cor verde/cinza (a referência do Rogério; a Komeco é em aço inox)", "outro volume por semelhança ∛(V/800): a linha Komeco não é semelhante entre volumes (600 AP = 700 × 2280)"])] });
  NOVAS["hid-central-agua-boiler"] = { g: "central_agua", p: { nAF: "N_saidas_AF", nAQ: "N_saidas_AQ", n: "N_caixas", Vc: "Volume_caixa_L", Vb: "Volume_boiler_L", hs: "Pe_boiler_altura", he: "Estrado_altura", hj: "Bomba_eixo_altura", db: "Dist_barrilete", dc: "Dist_caixas", gt: "Espaco_caixas",
      xb: "Dist_boiler", pa: "Passo_saidas", eb: "Espaco_barriletes", haf: "Altura_barrilete_AF", haq: "Altura_barrilete_AQ", sa: "Saida_altura", pr: "se(Com_pressurizador; 1; 0)", lg: "se(Com_ligacoes; 1; 0)", ext: "Alimentacao_extensao",
      dS: "se(DN_succao > 0; DN_succao; 50)", dA: "se(DN_alimentacao > 0; DN_alimentacao; 25)", dX: "se(DN_extravasor > 0; DN_extravasor; 50)", dAF: "se(DN_barrilete_AF > 0; DN_barrilete_AF; 50)", dAQ: "se(DN_barrilete_AQ > 0; DN_barrilete_AQ; 35)", dQ: "se(DN_barrilete_AQ > 0; DN_barrilete_AQ; 35)",
      dsAF: "se(DN_saida_AF > 0; DN_saida_AF; 25)", dsAQ: "se(DN_saida_AQ > 0; DN_saida_AQ; 28)", dV: "se(Bomba_dn_recalque > 0; Bomba_dn_recalque; 25)",
      la: "Bomba_comprimento_total", ld: "Bomba_carcaca_comprimento", lb: "Bomba_largura_pes", fb: "Bomba_pe_motor_b", fc: "Bomba_pe_motor_c", ff: "Bomba_topo_recalque", gg: "Bomba_pos_recalque", kk: "Bomba_lado_recalque", ll: "Bomba_lado_caixa_ligacao", bs: "Bomba_dn_succao", br: "Bomba_dn_recalque" },
    env: ["(" + XMAXE + " + " + XMINE + ")/2", "0", "(" + ZMAXE + " + " + ZMINE + ")/2", XMAXE + " - " + XMINE, "Altura_barrilete_AQ + Saida_altura + 0.1", ZMAXE + " - " + ZMINE], x: [] };
  ESPECS.forEach(function (e) { if (e.id === "hid-central-agua-boiler") e.geo.forEach(function (g) { g.instancia = true; }); });   /* montada por INSTÂNCIA: N de saídas, volumes, DN e distâncias são do projeto */

  /* ESGOTO SÉRIE NORMAL — 5 CONEXÕES DA FICHA (15/11/2026, pedido do Rogério: "crie as conexões que faltam como famílias paramétricas")
     Fonte única das cotas: js/hidcatalogosn.js (ficha técnica de esgoto série normal, 2015, p.4 a p.8) — a base de edição segue a Predial 2025 que o sistema já usa;
     a ficha só preenche o que a 2025 não tem (estas cinco peças). Cada tipo é um DN; a cota entra como "catalogo" e a fonte vai no campo de fonte
     ("Tigre FT Esgoto SN 2015, p.N" — a marca só aparece ali). O que o desenho da ficha não explica (o SENTIDO de cada letra) é leitura nossa e vai para o
     "Conferir" do tipo — nunca cota inventada em silêncio. Origem = o eixo do tubo; o tubo corre pelo X (como os registros). Sem composição SINAPI mapeada no repositório:
     a ficha da peça fica "pendente" (tools/gerar-hid-pecas.js), nunca a parecida. Traçado: nenhuma regra mexida — a peça é só colocada (Colocar). */
  var CSN = carregar("HidCatalogoSN", "hidcatalogosn.js");
  if (CSN && CSN.DADOS && CSN.DADOS.curvar45) (function () {
    var SND = CSN.DADOS, FSN = "Tigre FT Esgoto SN 2015";
    var ANG = "min(45; max(0; Angulo))";   /* hid:ok o ângulo do produto é 0 a 45° (ficha p.5) */
    var AV_SN = "Forma 3D desenhada pela RA a partir das cotas da ficha (a ficha não explica o sentido de cada letra: a leitura vai no Conferir do tipo); proporções de desenho não são cota do fabricante.";
    function snTipo(fid, dn, pag, v, cotasTxt, conferir) {
      v.DN_esgoto = dn; v.Origem_cotas = "catalogo"; v.Fonte_cotas = FSN + ", p." + pag;
      v.Pagina_ficha = pag; v.Pagina_cotas = pag; v.Edicao_ficha = "Ficha técnica de esgoto série normal (2015)"; v.Cotas_ficha = cotasTxt + " (mm)";
      v.Descricao_ficha = "Conexão de esgoto série normal DN " + dn + " — cotas da ficha";
      return fichaQ("t-sn-dn" + dn, "DN " + dn + " — cotas da ficha", v, FSN + ", p." + pag, conferir);
    }
    function dnGeo() { return DN("DN_esgoto", null, "DN do esgoto"); }
    function paramsFonte() { return [X("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo (catalogo = lidas da ficha)"), X("Fonte_cotas", "texto", "", "Dimensões", "Documento e página da ficha de onde as cotas vêm")]; }
    function conV(id, nome, papel, x, dirNome, bidir, conf) { return { id: id, nome: nome, sistema: "esgoto", dn: "DN_esgoto", x: x, y: "0", z: "0", papel: papel, dir: dv(dirNome), bidirecional: bidir, origemPos: "extremidade", aConferir: conf }; }
    function cota(t, letra, dn) { return t.cotas[letra][String(dn)]; }

    /* ---- ACABAMENTO (15/11/2026, 2ª rodada: "peça de verdade, vista de perto"). Todas as peças são CASCAS OCAS (perfil fechado: parede de
       espessura real, sem face interna sobrando); a espessura é a do tubo SN da própria ficha (p.7, "e"), a ficha não cota a parede destas peças.
       A bolsa leva o que a peça moldada leva: chanfro de entrada, colar na face e ALOJAMENTO do anel (o anel de borracha é uma peça à parte, dentro do
       alojamento, só a boca dele aparece). Proporções de desenho (hid:ok) — nenhuma é cota do fabricante. */
    function Z(s) { return "(" + s + ")"; }
    function pol(R, ang) { return [Z(R + "*sen(" + ang + ")"), Z(R + "*cos(" + ang + ")")]; }   /* ponto da esfera de raio R no ângulo ang (graus) contado do eixo +X */
    var ARC = [118, 105, 92, 80, 68];   /* hid:ok ângulos da calota da articulação (desenho) */
    /* bolsa com a boca em xm, interior para o lado s (+1 = para +X, −1 = para −X); u = profundidade a partir da boca */
    function bocaSN(xm, s, rb, rSb, Pb, Pa) {
      function d(u) { return Z(xm + (s > 0 ? " + " : " - ") + Z(u)); }
      var ch = Z(Pa + "*0.6"), chi = Z(Pa + "*0.8"), ga = Z(Pb + "*0.12"), gb = Z(ga + " + " + Pa + "*3.2"), rg = Z(rb + " + " + Pa + "*1.2"), c = Z(Pa + "*0.35");   /* hid:ok proporção de desenho */
      var rin = Z(rb + " - 0.0004"), rout = Z(rg + " - 0.0001"), u1 = Z(ga + " + 0.0001"), u2 = Z(gb + " - 0.0001");   /* hid:ok folga do anel no alojamento: 0,1 mm; o anel avança 0,4 mm no furo */
      return {
        fora: [[rSb, d(Pb)], [rSb, d(ch)], [Z(rSb + " - " + ch), d("0")]],
        dentro: [[Z(rb + " + " + chi), d("0")], [rb, d(chi)], [rb, d(ga)], [rg, d(ga)], [rg, d(gb)], [rb, d(gb)]],
        anel: [[rin, d(Z(u1 + " + " + c))], [Z(rin + " + " + c), d(u1)], [Z(rout + " - " + c), d(u1)], [rout, d(Z(u1 + " + " + c))], [rout, d(Z(u2 + " - " + c))], [Z(rout + " - " + c), d(u2)], [Z(rin + " + " + c), d(u2)], [rin, d(Z(u2 + " - " + c))]]
      };
    }
    /* seta de fluxo em relevo apontando para +X (haste = caixa, ponta = triângulo extrudado); sinal +1 = lado +Z, −1 = lado −Z */
    function relevoSeta(id, x0, x1, yh, zFace, zIn, sinal) {
      var xm = Z(x0 + " + (" + x1 + " - " + x0 + ")*0.62"), hh = Z(yh + "*0.34"), hc = Z(yh), alt = Z(zFace + " - " + zIn);   /* hid:ok proporção de desenho: haste 62 % do comprimento, 34 % da altura */
      var zc = sinal > 0 ? Z(zIn + " + " + alt + "/2") : Z("-" + zIn + " - " + alt + "/2");
      return [cxs(id + "-haste", "Seta de fluxo em relevo (haste)", Z("(" + x0 + " + " + xm + ")/2"), "-" + hh, zc, Z(xm + " - " + x0), Z("2*" + hh), alt, "Cinza escuro"),
        { id: id + "-ponta", nome: "Seta de fluxo em relevo (ponta)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: sinal > 0 ? zIn : "-" + zFace, altura: alt, contorno: [[xm, "-" + hc], [x1, "0"], [xm, hc]], material: "Cinza escuro" }];
    }

    /* 1) CURVAR 45° AJUSTÁVEL (p.5): segmento com ponta + segmento com bolsa + porca de travamento + anel; o ângulo é parâmetro (0 a 45°) */
    var Tc = SND.curvar45, tiposC = Tc.dns.map(function (dn) {
      var A = cota(Tc, "A", dn), B = cota(Tc, "B", dn), DE = cota(Tc, "DE", dn), d = cota(Tc, "d", dn), e = cota(Tc, "e", dn), pe = SND.tubo.e[String(dn)], pb = SND.tubo.B[String(dn)];
      return snTipo("hid-sn-curvar-45", dn, Tc.pag, { Comprimento_bolsa: mm(A), Comprimento_ponta: mm(B), DE_ponta: mm(DE), D_bolsa: mm(d), Espessura_porca: mm(e), Parede: mm(pe), Prof_bolsa: mm(pb) },
        "A=" + A + "; B=" + B + "; DE=" + DE + "; d=" + d + "; e=" + e + "; parede=" + pe + " e profundidade da bolsa=" + pb + " (tubo SN, p.7)",
        ["Sentido das letras (leitura nossa do desenho): A = comprimento do segmento com bolsa, B = do segmento com ponta, DE = Ø externo da ponta, d = Ø interno da bolsa, e = espessura da porca medida entre as faces planas (porca sextavada: a distância entre faces é d + 2e)",
         "Parede e profundidade da bolsa: as do tubo SN da ficha (p.7); a ficha não cota a parede desta peça", "Articulação esférica (só por fora: o interior é tubo oco contínuo), raio da esfera (DE/2 + e/2), porca maciça de espessura axial 0,56 d e furo em ampulheta, alojamento e anel de vedação: proporção de desenho, a ficha não cota", "Comprimento total a 0° = A + B (soma dos dois segmentos)"]);
    });
    ESPECS.push({ id: "hid-sn-curvar-45", nome: "Curva ajustável 45° de esgoto (0° a 45°)", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: tiposC,
      descricao: "Curva ajustável de esgoto série normal: segmento com ponta lisa chanfrada e segmento com bolsa (alojamento do anel), articulados numa junta esférica e envolvidos pela porca sextavada; o ângulo é parâmetro (0° a 45°). Origem = o centro da articulação, no eixo do tubo; a ponta fica no −X.",
      avisos: [AV_SN, "O ângulo fora de 0° a 45° é limitado a essa faixa (produto da ficha)."],
      geo: [G("Comprimento_bolsa", mm(cota(Tc, "A", Tc.dns[0])), null, null, "A: comprimento do segmento com bolsa (ficha)"), G("Comprimento_ponta", mm(cota(Tc, "B", Tc.dns[0])), null, null, "B: comprimento do segmento com ponta (ficha)"),
        G("DE_ponta", mm(cota(Tc, "DE", Tc.dns[0])), null, null, "DE: Ø externo da ponta (ficha)"), G("D_bolsa", mm(cota(Tc, "d", Tc.dns[0])), null, null, "d: Ø interno da bolsa (ficha)"),
        G("Espessura_porca", mm(cota(Tc, "e", Tc.dns[0])), null, null, "e: espessura da porca de travamento (ficha)"),
        G("Parede", mm(SND.tubo.e[String(Tc.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), G("Prof_bolsa", mm(SND.tubo.B[String(Tc.dns[0])]), null, null, "Profundidade da bolsa (a do tubo SN, ficha p.7)"),
        X("Angulo", "numero", 45, "Instalação", "Ângulo de abertura do segmento com bolsa em graus (0 a 45; o produto não passa de 45)"), dnGeo()].concat(paramsFonte()),   /* hid:ok ângulo padrão = o máximo do produto */
      solidos: [], material: "PVC",
      conectores: [conV("ponta", "Ponta (segmento com ponta)", "entrada", "-Comprimento_ponta", "esq", true, "posição = extremidade do segmento (cota B da ficha)"),
        { id: "bolsa", nome: "Bolsa (segmento com bolsa, no ângulo)", sistema: "esgoto", dn: "DN_esgoto", x: "Comprimento_bolsa*cos(" + ANG + ")", y: "0", z: "-Comprimento_bolsa*sen(" + ANG + ")", papel: "saida",
          dir: dv("dir"), dirf: { x: "cos(" + ANG + ")", y: "0", z: "-sen(" + ANG + ")" }, bidirecional: true, origemPos: "extremidade", aConferir: "posição = extremidade do segmento com bolsa (cota A da ficha), no ângulo escolhido" }] });
    GEO_FAM["hid-sn-curvar-45"] = function () {
      var r0 = "(DE_ponta/2)", ri0 = "(DE_ponta/2 - Parede)", Rj = "(DE_ponta/2 + Espessura_porca*0.5)", tb = "(Parede*1.5)", Rji = "(" + Rj + " - " + tb + ")", Rsi = "(" + Rj + " + 0.0003)";   /* hid:ok proporção de desenho; folga esfera × concha 0,3 mm */
      var ch = "(Parede*0.6)", lc = "(Parede*2.2)", rb = "(D_bolsa/2)", rS = "(D_bolsa/2 + Parede*2)", rSb = "(D_bolsa/2 + Parede*3)";
      /* PONTA: tubo oco de ponta lisa chanfrada, que termina numa calota esférica (a bola da articulação) */
      var pP = [[ri0, "-Comprimento_ponta"], [Z(r0 + " - " + ch), "-Comprimento_ponta"], [r0, Z("-Comprimento_ponta + " + lc)], [r0, Z("-raiz(" + Rj + "*" + Rj + " - " + r0 + "*" + r0 + ")")]], k;
      for (k = 0; k < ARC.length; k++) pP.push(pol(Rj, ARC[k]));
      var rrim = Z(ri0 + " + Parede"), xrim = Z("raiz(" + Rj + "*" + Rj + " - " + rrim + "*" + rrim + ")");   /* a calota termina logo acima do furo do tubo: pela boca da bolsa só se vê o furo reto (anel de 1 parede), a esfera fica por fora, coberta pela concha e pela porca */
      pP.push([rrim, xrim]);
      pP.push([ri0, xrim]);   /* a bola é só por fora: o furo do tubo segue reto até a face da calota (interior oco contínuo, a esfera não aparece por dentro da bolsa) */
      /* BOLSA: concha esférica concêntrica com a bola (folga de 0,3 mm), corpo, colar da bolsa e alojamento do anel */
      var bo = bocaSN("Comprimento_bolsa", -1, rb, rSb, "Prof_bolsa", "Parede"), rm = Z("(" + rb + " + " + rS + ")/2");
      var pS = [[rb, Z("raiz(" + Rsi + "*" + Rsi + " - " + rb + "*" + rb + ")")], [rm, Z("raiz(" + Rsi + "*" + Rsi + " - " + rm + "*" + rm + ")")], [rS, Z("raiz(" + Rsi + "*" + Rsi + " - " + rS + "*" + rS + ")")],
        [rS, Z("Comprimento_bolsa - Prof_bolsa - Parede*1.5")]].concat(bo.fora).concat(bo.dentro);
      /* PORCA: maciça, sextavada (6 lados), espessura axial ≈ 0,56 d, chanfro nas faces e furo redondo em ampulheta: a cintura abraça a bola da junta e as bocas deixam o tubo inclinado passar nos 45° */
      var wn = "(D_bolsa*0.28)", Rfu = Z("max(" + Rj + "; " + rS + "/cos(22.5) + " + wn + "*tan(22.5)) + 0.0003"), Rwa = Z(Rj + " + 0.0003"), apoF = Z("max(DE_ponta/2 + Espessura_porca; " + Rfu + " + D_bolsa*0.1)");   /* hid:ok proporção de desenho; folga 0,3 mm */
      var pNp = { pa: apoF, pw: wn, pr: Rfu, pq: Rwa };
      return [rev("ponta", "Segmento com ponta", "0", "0", "0", pP, { eixo: "x", mat: "PVC", fechar: "perfil" }),
        rev("bolsa", "Segmento com bolsa", "0", "0", "0", pS, { eixo: "x", mat: "PVC", fechar: "perfil", rot: ANG }),
        rev("anel", "Anel de vedação da bolsa", "0", "0", "0", bo.anel, { eixo: "x", mat: "Preto", fechar: "perfil", rot: ANG }),
        { id: "porca", nome: "Porca de travamento sextavada", forma: "gerada", gerador: "porca_sextavada", x: "0", y: "0", z: "0", rot: ANG + "/2", p: pNp, material: "Cinza escuro",   /* hid:ok a porca fica na bissetriz */
          env: { x: "-" + wn, y: "-" + apoF, z: "-" + apoF, dx: Z("2*" + wn), dy: Z("2*" + apoF), dz: Z("2*" + apoF) } }];
    };

    /* 2) VÁLVULA DE RETENÇÃO (p.8): corpo com duas bolsas, parte central alargada, tampa de inspeção aparafusada e seta de fluxo */
    var Tv = SND.valvulaRetencao, tiposV = Tv.dns.map(function (dn) {
      var A = cota(Tv, "A", dn), B = cota(Tv, "B", dn), C = cota(Tv, "C", dn), D = cota(Tv, "D", dn), DE = cota(Tv, "DE", dn), DL = cota(Tv, "DL", dn), pe = SND.tubo.e[String(dn)];
      return snTipo("hid-sn-valvula-retencao", dn, Tv.pag, { Comprimento_total: mm(A), Prof_bolsa: mm(B), Cota_C: mm(C), D_tubo: mm(D), DE_corpo: mm(DE), Largura_tampa: mm(DL), Altura_tampa: mm(DL / 4), Parede: mm(pe), Prof_bolsa_tubo: mm(SND.tubo.B[String(dn)]) },   /* hid:ok altura da tampa = proporção de desenho */
        "A=" + A + "; B=" + B + "; C=" + C + "; D=" + D + "; DE=" + DE + "; DL=" + DL + "; parede=" + pe + " (tubo SN, p.7)",
        ["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = comprimento de cada bolsa, D = Ø do tubo que entra, DE = Ø externo do corpo, DL = Ø da tampa superior", "Altura_tampa (DL/4: proporção de desenho, a ficha não cota)", "Prof_bolsa_tubo (a do tubo SN da ficha, p.7: 55 / 73 mm)", "C: o sentido no desenho não foi lido — a cota fica no tipo, não é usada no desenho", "B (92,2 / 121,5) tampouco entra no desenho: a bolsa é desenhada com a profundidade do tubo SN da ficha (p.7: 55 / 73), o que deixa a parte alargada com ~60 % do comprimento",
         "Parede: a do tubo SN da ficha (p.7); a ficha não cota a parede desta peça. Altura da tampa (DL/4), pescoço, aro, parafusos, transição do corpo e seta de fluxo: proporção de desenho", "Sentido do fluxo: a ficha não marca a seta — a face +X é a saída por convenção; conferir a seta do produto"]);
    });
    ESPECS.push({ id: "hid-sn-valvula-retencao", nome: "Válvula de retenção de esgoto", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: tiposV,
      descricao: "Válvula de retenção de esgoto série normal: corpo com duas bolsas (alojamento do anel), parte central alargada e tampa de inspeção superior encaixada e aparafusada, com a seta de fluxo em relevo. Origem = centro do corpo, no eixo do tubo; o tubo corre pelo X (entrada em −X, saída em +X).",
      avisos: [AV_SN],
      geo: [G("Comprimento_total", mm(cota(Tv, "A", Tv.dns[0])), null, null, "A: comprimento total (ficha)"), G("Prof_bolsa", mm(cota(Tv, "B", Tv.dns[0])), null, null, "B: comprimento de cada bolsa (ficha)"),
        G("Cota_C", mm(cota(Tv, "C", Tv.dns[0])), null, null, "C da ficha (sentido não lido; não usada no desenho)"), G("D_tubo", mm(cota(Tv, "D", Tv.dns[0])), null, null, "D: Ø do tubo que entra (ficha)"),
        G("DE_corpo", mm(cota(Tv, "DE", Tv.dns[0])), null, null, "DE: Ø externo do corpo (ficha)"), G("Largura_tampa", mm(cota(Tv, "DL", Tv.dns[0])), null, null, "DL: Ø da tampa superior (ficha)"),
        G("Altura_tampa", mm(cota(Tv, "DL", Tv.dns[0]) / 4), null, null, "Altura da tampa acima do corpo (proporção de desenho)"), G("Parede", mm(SND.tubo.e[String(Tv.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), G("Prof_bolsa_tubo", mm(SND.tubo.B[String(Tv.dns[0])]), null, null, "Profundidade da bolsa desenhada (a do tubo SN, ficha p.7)"), dnGeo()].concat(paramsFonte()),   /* hid:ok proporção de desenho */
      solidos: [], material: "PVC",
      conectores: [conV("entrada", "Bolsa de entrada", "entrada", "-Comprimento_total/2", "esq", false, "posição = face da bolsa (cota A da ficha)"), conV("saida", "Bolsa de saída", "saida", "Comprimento_total/2", "dir", false, "posição = face da bolsa (cota A da ficha)")] });
    GEO_FAM["hid-sn-valvula-retencao"] = function () {
      var P = "Parede", rb = "(D_tubo/2)", rB = "(D_tubo/2 + Parede*2.5)", rbf = "(D_tubo/2 - Parede)", Rc = "(DE_corpo/2 - 0.0004)", Rci = Z(Rc + " - Parede*1.5"), Lc = "(Comprimento_total - 2*Prof_bolsa_tubo)", tc = Z(Lc + "*0.28");   /* hid:ok proporção de desenho; o corpo é 0,4 mm mais fino que o DE para a seta ficar em relevo dentro da cota */
      var xo = "(Comprimento_total/2 - Prof_bolsa_tubo)", xi = Z(xo + " - " + tc);
      var bL = bocaSN("-Comprimento_total/2", +1, rb, rB, "Prof_bolsa_tubo", P), bR = bocaSN("Comprimento_total/2", -1, rb, rB, "Prof_bolsa_tubo", P);
      /* corpo: um só perfil fechado — boca esquerda, colar, cone, parte central alargada, cone, colar, boca direita; volta pelo furo com o degrau do fundo da bolsa */
      var corpo = [bL.dentro[0]].concat(bL.fora.slice().reverse()).concat([[Rc, "-" + xi], [Rc, xi]]).concat(bR.fora).concat(bR.dentro)
        .concat([[rb, xo], [rbf, xo], [Rci, xi], [Rci, "-" + xi], [rbf, "-" + xo], [rb, "-" + xo]]).concat([bL.dentro[5], bL.dentro[4], bL.dentro[3], bL.dentro[2], bL.dentro[1]]);
      /* TAMPA DE INSPEÇÃO (proporcional ao corpo): pescoço oco que nasce no corpo, aro com assento, tampa ENCAIXADA no aro (0,3 mm de folga) e quatro parafusos */
      var rf = "(DE_corpo/2*0.8)", rn = Z(rf + "*0.8"), rin = Z(rn + " - Parede*1.5"), rl = Z(rf + "*0.88"), rfi = Z(rl + " + 0.0003"), yb = Z(Rc + "*0.5"), yt = Z(Rc + " + Altura_tampa"), yf0 = Z(Rc + " + Altura_tampa*0.55"), hl = Z(P + "*3"), ylt = Z(yt + " - " + P + "*0.5"), ys = Z(ylt + " - " + hl), cc = Z(P + "*0.6");   /* hid:ok proporção de desenho: aro de Ø = 80 % do DE (a largura da parte alargada), centrado no corpo; a ficha dá DL = 150 (94 % de DE): conferir */
      var pescoco = [[rin, yb], [rn, yb], [rn, yf0], [rf, yf0], [rf, Z(yt + " - " + cc)], [Z(rf + " - " + cc), yt], [Z(rfi + " + " + cc), yt], [rfi, Z(yt + " - " + cc)], [rfi, ys], [rin, ys]];
      var tampa = [[Z(rl + " - " + P), Z(ys + " + 0.0001")], [rl, Z(ys + " + 0.0001 + " + P)], [rl, Z(ylt + " - " + cc)], [Z(rl + " - " + cc), ylt], [Z(rl + "*0.5"), ylt], [Z(rl + "*0.5"), Z(ylt + " + " + P + "*0.3")]];   /* hid:ok miolo da tampa em relevo */
      var sol = [rev("corpo", "Corpo com duas bolsas e parte central alargada", "0", "0", "0", corpo, { eixo: "x", mat: "PVC", fechar: "perfil" }),
        rev("pescoco", "Pescoço e aro da tampa", "0", "0", "0", pescoco, { eixo: "y", mat: "PVC", fechar: "perfil" }),
        rev("tampa", "Tampa de inspeção encaixada", "0", "0", "0", tampa, { eixo: "y", mat: "Cinza claro" }),
        rev("anel-esq", "Anel de vedação da bolsa de entrada", "0", "0", "0", bL.anel, { eixo: "x", mat: "Preto", fechar: "perfil" }),
        rev("anel-dir", "Anel de vedação da bolsa de saída", "0", "0", "0", bR.anel, { eixo: "x", mat: "Preto", fechar: "perfil" })];
      var zf = "(DE_corpo/2)", zi = Z("raiz(" + Rc + "*" + Rc + " - (" + Lc + "*0.1)*(" + Lc + "*0.1)) - 0.0003"), flat = Z(Lc + " - 2*" + tc), xa = Z("-" + flat + "*0.4"), xb = Z(flat + "*0.4");   /* hid:ok seta: 80 % do trecho reto, meia altura = 10 % do trecho central */
      relevoSeta("seta-a", xa, xb, Z(Lc + "*0.1"), zf, zi, +1).concat(relevoSeta("seta-b", xa, xb, Z(Lc + "*0.1"), zf, zi, -1)).forEach(function (q) { sol.push(q); });
      var k, rs = Z("(" + rf + " + " + rfi + ")/2");
      for (k = 0; k < 4; k++) sol.push(cil("parafuso" + (k + 1), "Parafuso da tampa " + (k + 1), "y", Z(rs + "*cos(" + (45 + 90 * k) + ")"), Z(yt + " + 0.00005"), Z(rs + "*sen(" + (45 + 90 * k) + ")"), Z(P + "*1.7"), Z(P + "*1.6"), "Metal cromado"));   /* hid:ok quatro parafusos a 45° */
      return sol;
    };

    /* 3) PROLONGAMENTO PARA VÁLVULA DE RETENÇÃO (p.8) */
    var Tp = SND.prolongamentoValvula, tiposP = Tp.dns.map(function (dn) {
      var A = cota(Tp, "A", dn), B = cota(Tp, "B", dn), DE = cota(Tp, "DE", dn), pe = SND.tubo.e[String(dn)];
      return snTipo("hid-sn-prolongamento-valvula", dn, Tp.pag, { Comprimento_total: mm(A), Comprimento_ressalto: mm(B), DE_corpo: mm(DE), Parede: mm(pe) }, "A=" + A + "; B=" + B + "; DE=" + DE + "; parede=" + pe + " (tubo SN, p.7)",
        ["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = profundidade da bolsa da ponta que encosta na válvula, DE = Ø externo da ponta lisa (e Ø interno da bolsa)", "Parede: a do tubo SN da ficha (p.7); colar da bolsa, alojamento e anel: proporção de desenho"]);   /* hid:ok proporção de desenho */
    });
    ESPECS.push({ id: "hid-sn-prolongamento-valvula", nome: "Prolongamento para válvula de retenção", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: tiposP,
      descricao: "Prolongamento (extensão) que acompanha a válvula de retenção de esgoto: tubo com ponta lisa chanfrada de um lado e bolsa com alojamento do anel do outro. Origem = centro da peça, no eixo do tubo; a bolsa fica na face +X (a que encosta na válvula).",
      avisos: [AV_SN],
      geo: [G("Comprimento_total", mm(cota(Tp, "A", Tp.dns[0])), null, null, "A: comprimento total (ficha)"), G("Comprimento_ressalto", mm(cota(Tp, "B", Tp.dns[0])), null, null, "B: profundidade da bolsa (ficha)"),
        G("DE_corpo", mm(cota(Tp, "DE", Tp.dns[0])), null, null, "DE: Ø externo da ponta (ficha)"), G("Parede", mm(SND.tubo.e[String(Tp.dns[0])]), null, null, "Espessura da parede (a do tubo SN, ficha p.7)"), dnGeo()].concat(paramsFonte()),
      solidos: [], material: "PVC",
      conectores: [conV("a", "Ponta A", "entrada", "-Comprimento_total/2", "esq", true, "posição = extremidade (cota A da ficha)"), conV("b", "Ponta B (bolsa, lado da válvula)", "saida", "Comprimento_total/2", "dir", true, "posição = extremidade (cota A da ficha)")] });
    GEO_FAM["hid-sn-prolongamento-valvula"] = function () {
      var P = "Parede", r0 = "(DE_corpo/2)", ri = "(DE_corpo/2 - Parede)", rSb = "(DE_corpo/2 + Parede*3)", ch = "(Parede*0.6)", lc = "(Parede*2.2)", cn = "(Parede*1.5)";   /* hid:ok proporção de desenho */
      var bo = bocaSN("Comprimento_total/2", -1, r0, rSb, "Comprimento_ressalto", P);
      var perfil = [[ri, "-Comprimento_total/2"], [Z(r0 + " - " + ch), "-Comprimento_total/2"], [r0, Z("-Comprimento_total/2 + " + lc)], [r0, Z("Comprimento_total/2 - Comprimento_ressalto - " + cn)]].concat(bo.fora).concat(bo.dentro).concat([[ri, Z("Comprimento_total/2 - Comprimento_ressalto")]]);
      return [rev("corpo", "Prolongamento (ponta e bolsa)", "0", "0", "0", perfil, { eixo: "x", mat: "PVC", fechar: "perfil" }),
        rev("anel", "Anel de vedação da bolsa", "0", "0", "0", bo.anel, { eixo: "x", mat: "Preto", fechar: "perfil" })];
    };

    /* 4) ADAPTADOR PARA MÁQUINA DE LAVAR LOUÇA 25/22-40/50 (p.4): ponta da mangueira (22/25, com frisos) e degraus para o tubo de 40 ou de 50 */
    var Ta = SND.adaptadores.maquinaLavarLouca, pagA = SND.adaptadores.pag, tiposA = [40, 50].map(function (dn) {
      var pe = SND.tubo.e[String(dn)];
      return snTipo("hid-sn-adaptador-lavar-louca", dn, pagA, { Comprimento_total: mm(Ta.A), Comprimento_mangueira: mm(Ta.L), D1: mm(Ta.D1), D2: mm(Ta.D2), D3: mm(Ta.D3), D4: mm(Ta.D4), DN_mangueira: Ta.D2, Parede: mm(pe) },
        "k=" + Ta.k + "; D1=" + Ta.D1 + "; D2=" + Ta.D2 + "; D3=" + Ta.D3 + "; D4=" + Ta.D4 + "; L=" + Ta.L + "; A=" + Ta.A + "; parede=" + pe + " (tubo SN DN " + dn + ", p.7)",
        ["Sentido das letras (leitura nossa do desenho): D1 e D2 = Ø da ponta da mangueira (22 raiz do friso e 25 crista), D3 e D4 = Ø externo dos degraus que entram no tubo de 40 e no de 50, L = comprimento da ponta da mangueira, A = comprimento total",
         "Parede: a do tubo SN do DN da peça (p.7), a ficha não cota; três frisos de mangueira, transições cônicas e chanfros: proporção de desenho", "DN do ponto da mangueira = D2 (25): a ficha dá Ø, não DN"]);
    });
    ESPECS.push({ id: "hid-sn-adaptador-lavar-louca", nome: "Adaptador para máquina de lavar louça (25/22 × 40/50)", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: tiposA,
      descricao: "Adaptador da saída da máquina de lavar louça para o tubo de esgoto de 40 ou de 50: ponta da mangueira com frisos e degraus cônicos D3/D4. Origem = centro da peça, no eixo; a ponta da mangueira fica no −X.",
      avisos: [AV_SN],
      geo: [G("Comprimento_total", mm(Ta.A), null, null, "A: comprimento total (ficha)"), G("Comprimento_mangueira", mm(Ta.L), null, null, "L: comprimento da ponta da mangueira (ficha)"), G("D1", mm(Ta.D1), null, null, "D1 (ficha)"),
        G("D2", mm(Ta.D2), null, null, "D2 (ficha)"), G("D3", mm(Ta.D3), null, null, "D3 (ficha)"), G("D4", mm(Ta.D4), null, null, "D4 (ficha)"), G("Parede", mm(SND.tubo.e["40"]), null, null, "Espessura da parede (a do tubo SN do DN, ficha p.7)"), DN("DN_mangueira", null, "DN do ponto da mangueira (= D2 da ficha)"), dnGeo()].concat(paramsFonte()),
      solidos: [], material: "PVC",
      conectores: [{ id: "mangueira", nome: "Ponta da mangueira (máquina)", sistema: "esgoto", dn: "DN_mangueira", x: "-Comprimento_total/2", y: "0", z: "0", papel: "entrada", dir: dv("esq"), bidirecional: false, origemPos: "extremidade", aConferir: "posição = extremidade (cota A da ficha)" },
        conV("tubo", "Tubo de esgoto (40 ou 50)", "saida", "Comprimento_total/2", "dir", false, "posição = extremidade (cota A da ficha)")] });
    GEO_FAM["hid-sn-adaptador-lavar-louca"] = function () {
      var x0 = "(-Comprimento_total/2)", xL = Z("-Comprimento_total/2 + Comprimento_mangueira"), w = "(Comprimento_mangueira/3)", R1 = "(D1/2)", R2 = "(D2/2)", R3 = "(D3/2)", R4 = "(D4/2)", P = "Parede", ch = "(Parede*0.6)";   /* hid:ok três frisos; chanfro de desenho */
      var rbn = Z(R1 + " - " + P), rb3 = Z(R3 + " - " + P), rb4 = Z(R4 + " - " + P), c13 = Z("(" + R3 + " - " + R1 + ")*0.6"), c34 = Z("(" + R4 + " - " + R3 + ")*0.8"), xm = Z(xL + " + (Comprimento_total - Comprimento_mangueira)*0.5");   /* hid:ok cone das transições */
      var p = [[rbn, x0], [Z(R1 + " - " + ch), x0], [R1, Z(x0 + " + " + ch)]], k;
      for (k = 0; k < 3; k++) {
        var xs = Z(x0 + " + " + k + "*" + w);
        p.push([R1, Z(xs + " + " + w + "*0.08")], [R2, Z(xs + " + " + w + "*0.7")], [R2, Z(xs + " + " + w + "*0.78")], [R1, Z(xs + " + " + w + "*0.84")]);   /* hid:ok friso de mangueira: rampa e queda */
      }
      p.push([R1, xL], [R3, Z(xL + " + " + c13)], [R3, xm], [R4, Z(xm + " + " + c34)], [R4, Z("Comprimento_total/2 - " + ch)], [Z(R4 + " - " + ch), "Comprimento_total/2"], [rb4, "Comprimento_total/2"],
        [rb4, Z(xm + " + " + c34)], [rb3, xm], [rb3, Z(xL + " + " + c13)], [rbn, xL]);
      return [rev("corpo", "Adaptador (ponta da mangueira com frisos e degraus)", "0", "0", "0", p, { eixo: "x", mat: "PVC", fechar: "perfil" })];
    };

    /* 5) ADAPTADOR PARA SAÍDA DE VASO SANITÁRIO DN 100 (p.4): lado do tubo + encaixe no vaso, com a aba de assentamento e o anel de vedação */
    var Ts = SND.adaptadores.saidaVaso100, tiposS = [snTipo("hid-sn-adaptador-saida-vaso", 100, pagA, { Comprimento_total: mm(Ts.A), Comprimento_encaixe: mm(Ts.B), D_encaixe: mm(Ts.C), DE_tubo: mm(Ts.DE), Parede: mm(SND.tubo.e["100"]) },
      "A=" + Ts.A + "; B=" + Ts.B + "; C=" + Ts.C + "; DE=" + Ts.DE + "; parede=" + SND.tubo.e["100"] + " (tubo SN DN 100, p.7)",
      ["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = comprimento do encaixe no vaso, C = Ø do encaixe no vaso, DE = Ø externo do lado do tubo", "Parede: a do tubo SN DN 100 (p.7), a ficha não cota; aba de assentamento (Ø 1,24 DE, 2,4 parede de largura), alojamento e anel de vedação (a meia profundidade do encaixe, 14 % de B de largura): proporção de desenho"])];   /* hid:ok proporção de desenho */
    ESPECS.push({ id: "hid-sn-adaptador-saida-vaso", nome: "Adaptador para saída de vaso sanitário DN 100", categoria: "conexao_tubo", sistemas: ["esgoto"], tipos: [], generico: false, tiposFicha: tiposS,
      descricao: "Adaptador entre a saída do vaso sanitário e o tubo de esgoto DN 100: ponta lisa chanfrada do lado do tubo, aba de assentamento e encaixe com anel de vedação no alojamento. Origem = centro da peça, no eixo; o encaixe no vaso fica na face +X.",
      avisos: [AV_SN],
      geo: [G("Comprimento_total", mm(Ts.A), null, null, "A: comprimento total (ficha)"), G("Comprimento_encaixe", mm(Ts.B), null, null, "B: comprimento do encaixe no vaso (ficha)"), G("D_encaixe", mm(Ts.C), null, null, "C: Ø do encaixe no vaso (ficha)"),
        G("DE_tubo", mm(Ts.DE), null, null, "DE: Ø externo do lado do tubo (ficha)"), G("Parede", mm(SND.tubo.e["100"]), null, null, "Espessura da parede (a do tubo SN DN 100, ficha p.7)"), dnGeo()].concat(paramsFonte()),
      solidos: [], material: "PVC",
      conectores: [conV("vaso", "Saída do vaso (encaixe)", "entrada", "Comprimento_total/2", "dir", false, "posição = face do encaixe (cota A da ficha)"), conV("tubo", "Tubo de esgoto", "saida", "-Comprimento_total/2", "esq", false, "posição = extremidade (cota A da ficha)")] });
    GEO_FAM["hid-sn-adaptador-saida-vaso"] = function () {
      var P = "Parede", re = "(DE_tubo/2)", rc = "(D_encaixe/2)", rbr = Z(rc + " - " + P + "*2"), ch = Z(P + "*0.6"), lc = Z(P + "*2.2"), ch2 = Z(P + "*1.2"), xe = "(Comprimento_total/2 - Comprimento_encaixe)";   /* hid:ok proporção de desenho */
      var xg0 = Z(xe + " + Comprimento_encaixe*0.43"), xg1 = Z(xg0 + " + Comprimento_encaixe*0.14"), rgr = Z(rc + " - " + P + "*1.4"), rA = Z(re + " + DE_tubo*0.12"), ta = Z(P + "*2.4"), ca = Z(P + "*0.5");   /* hid:ok alojamento e aba */
      var perfil = [[rbr, "-Comprimento_total/2"], [Z(re + " - " + ch), "-Comprimento_total/2"], [re, Z("-Comprimento_total/2 + " + lc)], [re, xe], [rc, xe], [rc, xg0], [rgr, xg0], [rgr, xg1], [rc, xg1], [rc, Z("Comprimento_total/2 - " + ch2)], [Z(rc + " - " + ch2), "Comprimento_total/2"], [rbr, "Comprimento_total/2"]];
      var aba = [[Z(re + " + 0.0001"), Z(xe + " - " + ta)], [Z(rA + " - " + ca), Z(xe + " - " + ta)], [rA, Z(xe + " - " + ta + " + " + ca)], [rA, Z(xe + " - " + ca)], [Z(rA + " - " + ca), xe], [Z(re + " + 0.0001"), xe]];
      var anel = [[Z(rgr + " + 0.0001"), Z(xg0 + " + 0.0001")], [Z(rc + " + 0.0006 - " + ca + "*0.6"), Z(xg0 + " + 0.0001")], [Z(rc + " + 0.0006"), Z(xg0 + " + 0.0001 + " + ca + "*0.6")], [Z(rc + " + 0.0006"), Z(xg1 + " - 0.0001 - " + ca + "*0.6")], [Z(rc + " + 0.0006 - " + ca + "*0.6"), Z(xg1 + " - 0.0001")], [Z(rgr + " + 0.0001"), Z(xg1 + " - 0.0001")]];   /* hid:ok o anel avança 0,6 mm sobre o encaixe */
      return [rev("corpo", "Adaptador (ponta lisa, encaixe com alojamento)", "0", "0", "0", perfil, { eixo: "x", mat: "PVC", fechar: "perfil" }),
        rev("aba", "Aba de assentamento", "0", "0", "0", aba, { eixo: "x", mat: "PVC", fechar: "perfil" }),
        rev("anel", "Anel de vedação do encaixe", "0", "0", "0", anel, { eixo: "x", mat: "Preto", fechar: "perfil" })];
    };
  })();

  /* CONEXÕES TIGRE QUE NÃO TINHAM PEÇA (26/12/2026, lote 15 do catálogo). Fonte única das cotas: js/hidcatalogotg.js (página de cada produto
     no site do fabricante). O traçado NÃO as usa (conexão de traçado é por material e DN, não por marca): são peças para COLOCAR pela
     biblioteca, com as portas nas pontas. O sentido das letras, e o que a página não cota (parede, frisos, porca), vai no "Conferir". */
  var CTG = carregar("HidCatalogoTG", "hidcatalogotg.js");
  if (CTG && CTG.DADOS) (function () {
    var D = CTG.DADOS;
    var AV_TG = "Forma 3D desenhada pela RA a partir das cotas da página do produto e da foto; o que a página não cota é proporção de desenho (ver Conferir).";
    function Z(x) { return "(" + x + ")"; }
    function tipoTG(fid, grupo, cod, v, cotasTxt, conferir, rot) {
      var url = D.base + grupo.pagina;
      v.Fabricante = "Tigre"; v.Codigo = cod; v.Origem_cotas = "catalogo"; v.Fonte_cotas = D.fonte + " " + grupo.pagina; v.Link_ficha = url;
      v.Edicao_ficha = "Página do produto lida em " + D.lidoEm; v.Cotas_ficha = cotasTxt + " (mm)"; v.Descricao_ficha = rot;
      return fichaQ("t-tg-" + cod, rot + " (" + cod + ")", v, D.fonte + " " + grupo.pagina, conferir);
    }
    function params(extra) {
      return [X("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), X("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(extra);   /* Fabricante, Codigo, Link_ficha... o motor de família já declara */
    }
    function porta(id, nome, sistema, dn, x, dirNome, papel) { return { id: id, nome: nome, sistema: sistema, dn: dn, x: x, y: "0", z: "0", papel: papel, dir: dv(dirNome), bidirecional: true, origemPos: "extremidade", conferir: "posição = extremidade da peça" }; }
    function dnP(nome, desc) { return DN(nome, null, desc); }
    function familia(id, nome, sistemas, tipos, descricao, geo, conectores, material) {
      ESPECS.push({ id: id, nome: nome, categoria: "conexao_tubo", sistemas: sistemas, tipos: [], generico: false, tiposFicha: tipos, descricao: descricao, avisos: [AV_TG], geo: geo, solidos: [], material: material, conectores: conectores });
    }
    var chaves = function (o) { return Object.keys(o.itens); };

    /* 1) BUCHA DE REDUÇÃO LONGA série reforçada: ponta (De) que entra na bolsa do tubo grande, cone e a bolsa menor (D, profundidade B) */
    var Gb = D.buchaLongaSR;
    familia("hid-tg-bucha-longa", "Bucha de redução longa série reforçada", ["esgoto"], chaves(Gb).map(function (c) {
      var t = Gb.itens[c];
      return tipoTG("hid-tg-bucha-longa", Gb, c, { Comprimento_total: mm(t.A), Prof_bolsa: mm(t.B), DE_ponta: mm(t.De), D_bolsa: mm(t.D), DN_esgoto: t.dn, DN_menor: t.dn2 }, "A=" + t.A + "; B=" + t.B + "; De=" + t.De + "; D=" + t.D,
        ["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = profundidade da bolsa menor, De = externo da ponta, D = interno da bolsa", "Parede, cone e colar da bolsa: proporção de desenho"], "Bucha de redução longa SR " + t.dn + " x " + t.dn2);
    }), "Bucha de redução longa de esgoto série reforçada: entra na bolsa do tubo maior e recebe o tubo menor. Origem = centro da peça; a ponta fica no −X.",
      params([G("Comprimento_total", 0.0878, null, null, "A: comprimento total"), G("Prof_bolsa", 0.037, null, null, "B: profundidade da bolsa"), G("DE_ponta", 0.0507, null, null, "De: externo da ponta"), G("D_bolsa", 0.04, null, null, "D: interno da bolsa"),
        dnP("DN_esgoto", "DN maior"), dnP("DN_menor", "DN menor")]),
      [porta("maior", "Ponta (tubo maior)", "esgoto", "DN_esgoto", "-Comprimento_total/2", "esq", "entrada"), porta("menor", "Bolsa (tubo menor)", "esgoto", "DN_menor", "Comprimento_total/2", "dir", "saida")], "PVC série reforçada");
    GEO_FAM["hid-tg-bucha-longa"] = function () {
      var x0 = "(-Comprimento_total/2)", x1 = "(Comprimento_total/2)", P = "(DE_ponta*0.055)", re = "(DE_ponta/2)", ri = "(D_bolsa/2)", rso = Z(ri + " + " + P), xb = Z(x1 + " - Prof_bolsa"), xs = Z(xb + " - (" + re + " - " + rso + ")");   /* hid:ok parede de desenho */
      var c0 = Z(x1 + " - Comprimento_total*0.11"), c1 = Z(x1 + " - Comprimento_total*0.025"), rc = Z(rso + " + " + P + "*0.8"), rf = Z(ri + " - " + P + "*0.8");   /* hid:ok colar da bolsa (desenho) */
      var perfil = [[Z(re + " - " + P), x0], [Z(re + " - " + P + "*0.4"), x0], [re, Z(x0 + " + " + P)], [re, xs], [rso, xb], [rso, c0], [rc, Z(c0 + " + " + P + "*0.5")], [rc, Z(c1 + " - " + P + "*0.5")], [rso, c1], [rso, x1],
        [ri, x1], [ri, xb], [rf, Z(xb + " - 0.0003")], [rf, Z(xs + " - " + P)], [Z(re + " - " + P), Z(xs + " - (" + re + " - " + P + " - " + rf + ") - " + P)]];
      return [rev("corpo", "Bucha (ponta, cone e bolsa)", "0", "0", "0", perfil, { eixo: "x", mat: "PVC série reforçada", fechar: "perfil" })];
    };

    /* 2) LUVA DE CORRER série reforçada: tubo com os dois anéis de vedação perto das bocas */
    var Gl = D.luvaCorrerSR;
    familia("hid-tg-luva-correr", "Luva de correr série reforçada", ["esgoto"], chaves(Gl).map(function (c) {
      var t = Gl.itens[c];
      return tipoTG("hid-tg-luva-correr", Gl, c, { Comprimento_total: mm(t.A), Diametro_interno: mm(t.D), DN_esgoto: t.dn }, "A=" + t.A + "; D=" + t.D,
        ["Sentido das letras (leitura nossa do desenho): A = comprimento, D = diâmetro interno", "Parede e posição dos anéis: proporção do desenho (o desenho não está em escala)"], "Luva de correr SR DN " + t.dn);
    }), "Luva de correr de esgoto série reforçada: desliza sobre o tubo para emendar ou consertar; um anel de vedação em cada boca. Origem = centro.",
      params([G("Comprimento_total", 0.0825, null, null, "A: comprimento"), G("Diametro_interno", 0.0507, null, null, "D: diâmetro interno"), dnP("DN_esgoto", "DN do esgoto")]),
      [porta("a", "Boca A", "esgoto", "DN_esgoto", "-Comprimento_total/2", "esq", "entrada"), porta("b", "Boca B", "esgoto", "DN_esgoto", "Comprimento_total/2", "dir", "saida")], "PVC série reforçada");
    GEO_FAM["hid-tg-luva-correr"] = function () {
      var L = "Comprimento_total", x0 = "(-Comprimento_total/2)", x1 = "(Comprimento_total/2)", ri = "(Diametro_interno/2)", P = "(Diametro_interno*0.035)", re = Z(ri + " + " + P), rb = Z(ri + " + " + P + "*2.6"), rg = Z(ri + " + " + P + "*1.6");   /* hid:ok parede e ressalto do anel (desenho) */
      function de0(f) { return Z(x0 + " + " + L + "*" + f); } function de1(f) { return Z(x1 + " - " + L + "*" + f); }
      var perfil = [[ri, x0], [re, x0], [re, de0("0.075")], [rb, de0("0.09")], [rb, de0("0.23")], [re, de0("0.245")], [re, de1("0.245")], [rb, de1("0.23")], [rb, de1("0.09")], [re, de1("0.075")], [re, x1], [ri, x1],
        [ri, de1("0.115")], [rg, de1("0.115")], [rg, de1("0.2")], [ri, de1("0.2")], [ri, de0("0.2")], [rg, de0("0.2")], [rg, de0("0.115")], [ri, de0("0.115")]];
      function anel(id, a, b) { return rev(id, "Anel de vedação", "0", "0", "0", [[Z(ri + " + 0.0001"), a], [Z(rg + " - 0.0001"), a], [Z(rg + " - 0.0001"), b], [Z(ri + " + 0.0001"), b]], { eixo: "x", mat: "Preto", fechar: "perfil" }); }
      return [rev("corpo", "Luva de correr", "0", "0", "0", perfil, { eixo: "x", mat: "PVC série reforçada", fechar: "perfil" }), anel("anel-a", de0("0.12"), de0("0.195")), anel("anel-b", de1("0.195"), de1("0.12"))];
    };

    /* rosca desenhada: dentes em dente de serra entre xa e xb no raio r (o passo é de desenho) */
    function dentes(xa, xb, r, n) { var out = [], k, p = "(" + xb + " - " + xa + ")/" + n; for (k = 0; k < n; k++) out.push([Z(r + "*0.965"), Z(xa + " + " + p + "*" + k)], [r, Z(xa + " + " + p + "*" + (k + 0.5))]); out.push([Z(r + "*0.965"), xb]); return out; }   /* hid:ok altura do dente (desenho) */
    function flange(id, nome, xa, esp, R, mat) { return rev(id, nome, "0", "0", "0", [["0.001", xa], [R, xa], [R, Z(xa + " + " + esp)], ["0.001", Z(xa + " + " + esp)]], { eixo: "x", mat: mat, fechar: "perfil" }); }
    function porca(id, xa, esp, R) { return rev(id, "Porca", "0", "0", "0", [["0.001", xa], [R, xa], [R, Z(xa + " + " + esp)], ["0.001", Z(xa + " + " + esp)]], { eixo: "x", mat: "PVC marrom", fechar: "perfil", segmentos: 8 }); }
    var ROSCA_MM = { "1/2": 21, "3/4": 26.5, "1": 33, "1 1/4": 42, "1 1/2": 48, "2": 60, "2 1/2": 75, "3": 88, "4": 113 };   /* diâmetro DE DESENHO da rosca pela polegada (não é cota da página) */

    /* 3) ADAPTADOR PARA CAIXA D'ÁGUA COM REGISTRO: ponta roscada, duas flanges com a junta, corpo do registro de esfera, alavanca e bolsa.
       ⚠ Até 27/12/2026 as letras da página do produto foram lidas sem desenho (B = flange até a bolsa, A1 = altura da alavanca) e a peça saía errada. O
       Catálogo de água fria 2024 (p.90) tem o desenho cotado: A vai da ponta da ALAVANCA à ponta da rosca, A1 da face da flange à ponta da rosca e B é a
       altura total. O tipo antigo fica igual e legado (projeto salvo não muda); o "-ficha", antes dele, é o que se coloca. */
    var Gr = D.adaptadorRegistro, FONTE_AF = "Tigre, Catálogo de água fria 2024 (inglês)", LINK_AF = "https://tigresite.s3.amazonaws.com/2024/06/TG-457-23-CATALOGO-AGUA-FRIA-2024_ingles_BAIXA-1.pdf", tiposReg = [];
    chaves(Gr).forEach(function (c) {
      var t = Gr.itens[c], rot = "Adaptador para caixa d’água com registro " + t.dn + " x " + t.rosca + "\"", cotas = "A=" + t.A + "; A1=" + t.A1 + "; B=" + t.B + "; C=" + t.dn + "; D=" + t.D + "; rosca " + t.rosca + "\"";
      var passa = Math.round(t.A * 1.3) / 10;   /* hid:ok quanto a alavanca passa da bolsa = 13 % de A, medido no desenho (não é cotado) */
      var velho = tipoTG("hid-tg-adaptador-registro", Gr, c, { Comprimento_total: mm(t.A), Comprimento_flange_bolsa: mm(t.B), D_flange: mm(t.D), D_rosca: mm(ROSCA_MM[t.rosca]), Altura_alavanca: mm(t.A1), DN_agua: t.dn }, cotas,
        ["Tipo antigo, mantido para o projeto salvo: a leitura nossa anterior das letras (B = da flange à bolsa, A1 = altura da alavanca) estava errada; use o tipo com o desenho cotado", "D_rosca é um diâmetro de desenho aproximado", "Prof_rosca e Alavanca_passa não existem neste desenho antigo"].concat(t.fora ? ["A página marca este código como descontinuado"] : []), rot);
      var v = { Fabricante: "Tigre", Codigo: c, Origem_cotas: "catalogo", Fonte_cotas: FONTE_AF + ", p.90", Link_ficha: LINK_AF, Edicao_ficha: "Catálogo de 2024", Pagina_ficha: "90", Cotas_ficha: cotas + " (mm)", Descricao_ficha: rot,
        Desenho_reg: 1, Comprimento_total: mm(t.A), Prof_rosca: mm(t.A1), Comprimento_flange_bolsa: mm(t.A - t.A1 - passa), D_flange: mm(t.D), D_rosca: mm(ROSCA_MM[t.rosca]), Altura_alavanca: mm(t.B - t.D / 2), Alavanca_passa: mm(passa), DN_agua: t.dn };
      var novo = fichaQ("t-tg-" + c + "-ficha", rot + " (" + c + ") — medidas da ficha", v, FONTE_AF + ", p.90", [
        "Desenho cotado (p.90), leitura nossa das letras: A = da ponta da alavanca à ponta da rosca, A1 = da face da flange à ponta da rosca, B = altura total, C = bitola, D = Ø da flange",
        "Quanto a alavanca passa da bolsa (Alavanca_passa), porca, junta, nervuras e corpo do registro: proporção do desenho, não são cotados",
        "Comprimento_flange_bolsa e Altura_alavanca são derivados das cotas (A − A1 − Alavanca_passa; B − D/2)",
        "Rosca " + t.rosca + "\" desenhada com diâmetro aproximado (D_rosca)"].concat(t.fora ? ["A página do produto marca este código como descontinuado"] : []));
      velho.legado = true; tiposReg.push(novo, velho);
    });
    familia("hid-tg-adaptador-registro", "Adaptador para caixa d’água com registro", ["agua_fria"], tiposReg, "Adaptador de saída de caixa d'água com registro de esfera embutido: a ponta roscada atravessa a parede da caixa e as flanges com junta vedam. Origem = centro; a rosca fica no −X.",
      params([G("Comprimento_total", 0.124, null, null, "A: comprimento total"), G("Comprimento_flange_bolsa", 0.075, null, null, "Da flange à boca da bolsa"), G("D_flange", 0.0703, null, null, "D: diâmetro da flange"),
        G("D_rosca", 0.0265, null, null, "Diâmetro de desenho da rosca"), G("Altura_alavanca", 0.043, null, null, "Topo da alavanca acima do eixo"), dnP("DN_agua", "Bitola da bolsa"),
        XI("Desenho_reg", "inteiro", 0, "Forma 3D", "0 = a forma antiga; 1 = a do desenho cotado"), G("Prof_rosca", 0.043, null, null, "A1: da face da flange à ponta da rosca"), G("Alavanca_passa", 0, null, null, "Quanto a alavanca passa da boca da bolsa")]),
      [porta("caixa", "Lado da caixa (rosca)", "agua_fria", "DN_agua", "-Comprimento_total/2", "esq", "entrada"), porta("rede", "Bolsa (rede)", "agua_fria", "DN_agua", "Comprimento_total/2 - Alavanca_passa", "dir", "saida")], "PVC marrom");
    GEO_FAM["hid-tg-adaptador-registro"] = function () {
      var x0 = "(-Comprimento_total/2)", x1 = "(Comprimento_total/2)", DN = "(DN_agua/1000)", rb = Z(DN + "/2"), rso = Z(DN + "*0.62"), rf = "(D_flange/2)", tf = "(D_flange*0.085)", tj = "(D_flange*0.06)";   /* hid:ok proporção da foto */
      var xF = Z(x1 + " - Comprimento_flange_bolsa"), xf1 = Z(xF + " - " + tf), xj = Z(xf1 + " - " + tj), xT = Z(xj + " - " + tf), rt = "(D_rosca/2)", ri = Z(rt + "*0.72"), Rc = Z("max(" + rso + "*1.08; D_rosca*0.6)"), B = "Comprimento_flange_bolsa";   /* hid:ok proporção da foto */
      var rosca = [[ri, x0]].concat(dentes(x0, xT, rt, 9)).concat([[rt, xF], [ri, xF]]);
      var xv = Z(xF + " + " + B + "*0.3"), bj = Z(Rc + "*1.22");   /* hid:ok bojo da esfera do registro (foto) */
      var corpo = [[ri, xF], [Rc, xF], [Rc, Z(xv + " - " + B + "*0.2")], [bj, Z(xv + " - " + B + "*0.08")], [bj, Z(xv + " + " + B + "*0.08")], [Rc, Z(xv + " + " + B + "*0.2")], [Rc, Z(x1 + " - " + B + "*0.42")], [rso, Z(x1 + " - " + B + "*0.34")], [rso, x1], [rb, x1], [rb, Z(x1 + " - " + B + "*0.3")], [ri, Z(x1 + " - " + B + "*0.34")]];   /* hid:ok bolsa e corpo (desenho) */
      var yh = "(Altura_alavanca)", eh = "(Altura_alavanca*0.2)", L = "Comprimento_total", wa = "(D_flange*0.17)", wb = "(D_flange*0.1)";   /* hid:ok haste e alavanca (foto) */
      var xa = Z(xv + " - " + L + "*0.08"), xb = Z(xv + " + " + L + "*0.6");   /* hid:ok vão da alavanca (foto) */
      var velhos = [rev("rosca", "Ponta roscada", "0", "0", "0", rosca, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
        flange("flange-caixa", "Flange (lado da caixa)", xT, tf, rf, "PVC marrom"), flange("junta", "Junta de vedação", xj, tj, Z(rf + "*0.94"), "Preto"), flange("flange", "Flange", xf1, tf, rf, "PVC marrom"),
        rev("corpo", "Corpo do registro e bolsa", "0", "0", "0", corpo, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
        cil("haste", "Haste do registro", "y", xv, "0", "0", Z(Rc + "*0.55"), Z(yh + " - " + eh), "PVC marrom"),
        cil("cubo", "Cubo da alavanca", "y", xv, Z(yh + " - " + eh + "*2"), "0", Z(Rc + "*0.72"), Z(eh + "*2"), "laranja"),
        { id: "alavanca", nome: "Alavanca", forma: "extrusao", plano: "planta", x: "0", y: Z(yh + " - " + eh), z: "0", altura: eh, material: "laranja",
          contorno: [[xa, wa], [Z(xv + " + " + L + "*0.12"), wa], [Z(xb + " - " + wb), wb], [xb, Z(wb + "*0.5")], [xb, "-" + Z(wb + "*0.5")], [Z(xb + " - " + wb), "-" + wb], [Z(xv + " + " + L + "*0.12"), "-" + wa], [xa, "-" + wa]] }];   /* hid:ok alavanca afinando (foto) */
      velhos.forEach(function (q) { q.visivel = "Desenho_reg < 1"; });
      /* a forma do desenho cotado: rosca e A1 no −X, face da flange em x0 + A1, bolsa em x1 − Alavanca_passa e a alavanca até x1 */
      var f0 = Z(x0 + " + Prof_rosca"), pr = "Prof_rosca", bo = Z(x1 + " - Alavanca_passa"), c0 = Z(x0 + " + " + L + "*0.55"), tb = "(Prof_rosca*0.28)", rn = "(D_flange*0.24)", bn = "(D_flange*0.29)", rc = Z(DN + "*0.68"), lc = "(Comprimento_flange_bolsa)";   /* hid:ok proporções medidas no desenho cotado (flange, bojo e haste) */
      var roscaN = [[ri, x0]].concat(dentes(x0, f0, rt, 9)).concat([[ri, f0]]);
      var corpoN = [[ri, f0], [rn, f0], [rn, Z(c0 + " - " + lc + "*0.22")], [bn, Z(c0 + " - " + lc + "*0.1")], [bn, Z(c0 + " + " + lc + "*0.12")], [rso, Z(c0 + " + " + lc + "*0.26")], [rso, Z(bo + " - " + lc + "*0.14")], [rc, Z(bo + " - " + lc + "*0.14")], [rc, bo], [rb, bo], [rb, Z(bo + " - " + lc + "*0.24")], [ri, Z(bo + " - " + lc + "*0.28")]];   /* hid:ok corpo, colar e fundo da bolsa (desenho) */
      var hs = Z(yh + " - " + eh), ha = Z(x0 + " + " + L + "*0.45"), hb = x1, hm = Z(c0 + " + " + L + "*0.06"), na = "(D_flange*0.14)", nb = "(D_flange*0.075)", ner = "(D_flange*0.05)", xn = Z(f0 + " + " + tb), lr = Z(rf + " - " + bn + "*0.9"), zm = Z("(" + rf + " + " + bn + "*0.9)/2");   /* hid:ok haste, alavanca e nervuras (desenho) */
      function nervura(id, y, z, dy, dz) { return { id: id, nome: "Nervura da flange", forma: "caixa", x: Z(xn + " + " + ner + "/2"), y: y, z: z, dx: ner, dy: dy, dz: dz, material: "PVC marrom" }; }
      var novos = [rev("rosca-c", "Ponta roscada", "0", "0", "0", roscaN, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
        flange("porca-c", "Porca-flange (lado de fora da parede)", Z(f0 + " - " + pr + "*0.57"), Z(pr + "*0.33"), Z(rf + "*0.92"), "PVC marrom"),   /* hid:ok porca do desenho */
        flange("junta-c", "Junta de vedação", Z(f0 + " - " + pr + "*0.06"), Z(pr + "*0.06"), Z(rf + "*0.9"), "Borracha preta"),   /* hid:ok junta (desenho) */
        flange("flange-c", "Flange", f0, tb, rf, "PVC marrom"),
        rev("corpo-c", "Corpo do registro e bolsa", "0", "0", "0", corpoN, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
        nervura("nervura-baixo", "-" + rf, "0", lr, ner), nervura("nervura-frente", "-" + ner + "/2", zm, ner, lr), nervura("nervura-fundo", "-" + ner + "/2", "-" + zm, ner, lr),
        cil("haste-c", "Haste do registro", "y", c0, "0", "0", Z(bn + "*0.45"), hs, "PVC marrom"),   /* hid:ok haste (desenho) */
        { id: "alavanca-c", nome: "Alavanca", forma: "gerada", gerador: "alavanca_registro", x: "0", y: "0", z: "0", material: "PVC", cor: "#ce4003",   /* hid:ok o laranja #e8891c da foto escrito em LINEAR: a tela lê a cor do sólido como linear (luzNum), e em sRGB ela saía amarelada */
          p: { xa: ha, xm: hm, xb: hb, y: hs, e: eh, wa: na, wb: nb, xv: c0, rh: Z(bn + "*0.62") }, env: { x: ha, y: Z(hs + " - " + eh), z: "-" + na, dx: Z(hb + " - " + ha), dy: Z(eh + "*2"), dz: Z(na + "*2") } }];   /* hid:ok cubo (desenho) */
      novos.forEach(function (q) { q.visivel = "Desenho_reg > 0"; });
      return velhos.concat(novos);
    };

    /* 4) ADAPTADOR SOLDÁVEL COM FLANGES LIVRES (curto e longo): tubo roscado com as duas flanges soltas e a bolsa numa ponta */
    [["hid-tg-flanges-curto", "Adaptador com flanges livres para caixa d’água", D.flangesCurto, 0.44, 0.7, "curto"], ["hid-tg-flanges-longo", "Adaptador longo com flanges livres para caixa d’água", D.flangesLongo, 0.57, 0.75, "longo"]].forEach(function (q) {
      var fid = q[0], G0 = q[2];
      familia(fid, q[1], ["agua_fria"], chaves(G0).map(function (c) {
        var t = G0.itens[c];
        return tipoTG(fid, G0, c, { Comprimento_total: mm(t.A), D_flange: mm(t.Dn), D_rosca: mm(ROSCA_MM[t.rosca]), Flange_1: mm(Math.round(t.A * q[3])), Flange_2: mm(Math.round(t.A * q[4])), DN_agua: t.dn },
          "A=" + t.A + "; D=" + t.rosca + "\"; Dn=" + t.Dn, ["Comprimento, rosca e Ø da flange conferidos no desenho cotado (Tigre, Catálogo de água fria 2024 em inglês, p.91); leitura nossa das letras",
            "Flanges soltas: a posição no tubo é a da foto (Flange_1 e Flange_2, editáveis); rosca (D_rosca), bolsa e porcas: proporção de desenho"], "Adaptador com flanges livres " + q[5] + " " + t.dn + " x " + t.rosca + "\"");
      }), "Adaptador de caixa d'água de tubo roscado com duas flanges soltas, para parede grossa; bolsa soldável numa ponta. Origem = centro; a bolsa fica no +X.",
        params([G("Comprimento_total", mm(q[5] === "curto" ? 250 : 290), null, null, "A: comprimento"), G("D_flange", 0.175, null, null, "Dn: diâmetro da flange"), G("D_rosca", 0.075, null, null, "Diâmetro de desenho da rosca"),
          G("Flange_1", 0.11, null, null, "Posição da 1ª flange a partir da ponta roscada"), G("Flange_2", 0.175, null, null, "Posição da 2ª flange a partir da ponta roscada"), dnP("DN_agua", "Bitola da bolsa")]),
        [porta("caixa", "Lado da caixa (ponta roscada)", "agua_fria", "DN_agua", "-Comprimento_total/2", "esq", "entrada"), porta("rede", "Bolsa (rede)", "agua_fria", "DN_agua", "Comprimento_total/2", "dir", "saida")], "PVC marrom");
      GEO_FAM[fid] = function () {
        var x0 = "(-Comprimento_total/2)", x1 = "(Comprimento_total/2)", DN = "(DN_agua/1000)", rb = Z(DN + "/2"), rso = Z(DN + "*0.6"), rt = "(D_rosca/2)", ri = Z(rt + "*0.82"), rf = "(D_flange/2)", tf = "(D_flange*0.05)", tp = "(D_flange*0.09)";   /* hid:ok proporção da foto */
        var xs = Z(x1 + " - Comprimento_total*0.12"), a = Z(x0 + " + Flange_1"), b = Z(x0 + " + Flange_2");   /* hid:ok bolsa = 12 % do comprimento (foto) */
        var tubo = [[ri, x0]].concat(dentes(x0, xs, rt, 30)).concat([[rso, xs], [rso, x1], [rb, x1], [rb, Z(xs + " + 0.004")], [ri, Z(xs + " + 0.002")]]);
        return [rev("tubo", "Tubo roscado e bolsa", "0", "0", "0", tubo, { eixo: "x", mat: "PVC marrom", fechar: "perfil" }),
          porca("porca-1", Z(a + " - " + tp), tp, Z(rt + "*1.28")), flange("flange-1", "Flange 1", a, tf, rf, "PVC marrom"),   /* hid:ok porca sextavada (desenho) */
          flange("flange-2", "Flange 2", b, tf, rf, "PVC marrom"), porca("porca-2", Z(b + " + " + tf), tp, Z(rt + "*1.28"))];   /* hid:ok porca (desenho) */
      };
    });
  })();

  /* ACESSÓRIOS DN 300 DA CAIXA AMANCO QUE NÃO TINHAM PEÇA (26/12/2026, lote 16). Cotas só de js/hidcatalogoam.js (ficha com desenho cotado).
     São peças de REPOSIÇÃO/complemento, para colocar pela biblioteca; as caixas que já existem não mudam. */
  var CAM = carregar("HidCatalogoAM", "hidcatalogoam.js");
  if (CAM && CAM.DADOS) (function () {
    var D = CAM.DADOS;
    var AV_AM = "Forma 3D desenhada pela RA a partir das cotas e do desenho da ficha; o que a ficha não cota é proporção de desenho (ver Conferir).";
    function Z(x) { return "(" + x + ")"; }
    function tipoAM(grupo, cod, v, cotasTxt, conferir, rot) {
      v.Fabricante = "Amanco Wavin"; v.Codigo = cod; v.Origem_cotas = "catalogo"; v.Fonte_cotas = D.fonte + ", p." + grupo.pag; v.Link_ficha = D.link; v.Pagina_ficha = grupo.pag;
      v.Edicao_ficha = "Revisão agosto/2024, lida em " + D.lidoEm; v.Cotas_ficha = cotasTxt + " (mm)"; v.Descricao_ficha = rot;
      return fichaQ("t-am-" + cod, rot + " (" + cod + ")", v, D.fonte + ", p." + grupo.pag, conferir);
    }
    function familia(id, nome, grupo, mk, descricao, geo, conectores, material, sistemas) {
      ESPECS.push({ id: id, nome: nome, categoria: "equipamento", sistemas: sistemas || ["esgoto"], tipos: [], generico: false,
        tiposFicha: Object.keys(grupo.itens).map(function (c) { return mk(c, grupo.itens[c]); }), descricao: descricao, avisos: [AV_AM],
        geo: [X("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), X("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(geo), solidos: [], material: material, conectores: conectores || [] });
    }
    function bx(id, nome, x, y, z, dx, dy, dz, mat) { return { id: id, nome: nome, forma: "caixa", x: x, y: y, z: z, dx: dx, dy: dy, dz: dz, material: mat }; }

    /* 1) TAMPA COM PORTA-TAMPA: aba, saia abaixo da aba, corpo quadrado, escoras e a tampa redonda em relevo com os quatro rasgos */
    var Gt = D.tampa;
    familia("hid-am-tampa-dn300", "Tampa e porta-tampa da caixa DN 300", Gt, function (c, t) {
      return tipoAM(Gt, c, { Largura_aba: mm(t.A), Largura_corpo: mm(t.B), Altura_total: mm(t.C), Altura_sobre_aba: mm(t.D) }, "A=" + t.A + "; B=" + t.B + "; C=" + t.C + "; D=" + t.D,
        ["Sentido das letras (leitura nossa do desenho): A = largura na aba, B = largura do corpo, C = altura total, D = altura acima da aba", "Relevos, rasgos, escoras e diâmetro da tampa redonda: proporção da foto"], "Tampa e porta-tampa DN 300");
    }, "Tampa redonda com porta-tampa quadrado para as caixas de gordura e de inspeção DN 300. Origem = centro da base.",
      [G("Largura_aba", 0.361, null, null, "A: largura na aba"), G("Largura_corpo", 0.321, null, null, "B: largura do corpo"), G("Altura_total", 0.064, null, null, "C: altura total"), G("Altura_sobre_aba", 0.047, null, null, "D: altura acima da aba")], [], "PVC bege claro Amanco");
    GEO_FAM["hid-am-tampa-dn300"] = function () {
      var A = "Largura_aba", B = "Largura_corpo", H = "Altura_total", ya = "(Altura_total - Altura_sobre_aba)", ea = "0.004", M = "PVC bege claro Amanco", R = Z(B + "*0.43");   /* hid:ok proporção da foto */
      var out = [bx("saia", "Saia de encaixe", "0", "0", "0", Z(B + "*0.94"), ya, Z(B + "*0.94"), M), bx("aba", "Aba", "0", ya, "0", A, ea, A, M),
        bx("corpo", "Porta-tampa", "0", Z(ya + " + " + ea), "0", B, Z("Altura_sobre_aba - " + ea + " - 0.002"), B, M),
        cil("tampa", "Tampa redonda", "y", "0", Z(H + " - 0.002"), "0", R, "0.0012", M),
        cil("miolo", "Miolo da tampa", "y", "0", Z(H + " - 0.0008"), "0", Z(R + "*0.2"), "0.0008", M)];
      /* relevo em blocos da tampa (foto): três coroas de gomos */
      [[0.42, 8], [0.66, 14], [0.88, 18]].forEach(function (q, k) {
        for (var n = 0; n < q[1]; n++) {
          var ang = 360 * (n + 0.5) / q[1], rad = ang * Math.PI / 180;
          if (k === 2 && Math.abs(((ang % 90) - 45)) < 14) continue;   /* os rasgos ocupam as diagonais */
          var cx = Z(R + "*" + Z((q[0] * Math.cos(rad)).toFixed(4))), cz = Z(R + "*" + Z((-q[0] * Math.sin(rad)).toFixed(4)));
          var g = bx("gomo-" + k + "-" + n, "Relevo da tampa", cx, Z(H + " - 0.0008"), cz, Z(R + "*0.16"), "0.0008", Z(R + "*" + (2 * Math.PI * q[0] / q[1] * 0.68).toFixed(4)), M); g.rot = String(ang.toFixed(1)); out.push(g);
        }
      });
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s, i) {
        var px = Z((s[0] < 0 ? "-" : "") + B + "*0.21"), pz = Z((s[1] < 0 ? "-" : "") + B + "*0.21");   /* hid:ok posição dos rasgos (foto) */
        out.push(bx("rasgo-" + (i + 1), "Rasgo da tampa", px, Z(H + " - 0.0008"), pz, Z(B + "*0.075"), "0.0008", Z(B + "*0.05"), "Preto"));
      });
      [-1, 1].forEach(function (s, i) {
        [-0.36, -0.12, 0.12, 0.36].forEach(function (f, j) {
          var d = Z((s < 0 ? "-" : "") + Z(Z(B + " + " + Z(A + " - " + B) + "*0.45") + "/2")), t = Z(B + "*" + Z(String(f)));
          out.push(bx("escora-x" + i + j, "Escora", d, Z(ya + " + " + ea), t, Z(Z(A + " - " + B) + "*0.45"), Z("Altura_sobre_aba*0.6"), "0.003", M));
          out.push(bx("escora-z" + i + j, "Escora", t, Z(ya + " + " + ea), d, "0.003", Z("Altura_sobre_aba*0.6"), Z(Z(A + " - " + B) + "*0.45"), M));
        });
      });
      return out;
    };

    /* 2) PROLONGADOR: tubo Ø 300 com a bolsa em cima */
    var Gp = D.prolongador;
    familia("hid-am-prolongador-dn300", "Prolongador da caixa DN 300", Gp, function (c, t) {
      return tipoAM(Gp, c, { Comprimento_total: mm(t.A), DE_bolsa: mm(t.B), Comprimento_tubo: mm(t.C), DE_tubo: mm(t.D) }, "A=" + t.A + "; B=" + t.B + "; C=" + t.C + "; D=" + t.D,
        ["Sentido das letras (leitura nossa do desenho): A = comprimento total, B = Ø da bolsa, C = comprimento abaixo da bolsa, D = Ø do tubo", "Parede 3,5 mm (a do tubo leve DN 300 da mesma ficha) e bolsa para cima: nossa leitura"], "Prolongador DN 300 x " + t.A);
    }, "Prolongador das caixas DN 300: a ponta entra na caixa e a bolsa recebe o porta-tampa. Origem = centro da base.",
      [G("Comprimento_total", 0.2, null, null, "A: comprimento total"), G("DE_bolsa", 0.307, null, null, "B: Ø da bolsa"), G("Comprimento_tubo", 0.17, null, null, "C: abaixo da bolsa"), G("DE_tubo", 0.3, null, null, "D: Ø do tubo")], [], "PVC bege claro Amanco");
    GEO_FAM["hid-am-prolongador-dn300"] = function () {
      var re = "(DE_tubo/2)", rb = "(DE_bolsa/2)", e = "0.0035", C = "Comprimento_tubo", A = "Comprimento_total", ri = Z(re + " - " + e), yb = Z(C + " + 0.006");   /* hid:ok parede do tubo leve DN 300 da ficha */
      var perfil = [[ri, "0"], [re, "0"], [re, C], [rb, yb], [rb, A], [Z(rb + " - " + e), A], [Z(rb + " - " + e), yb], [ri, C]];
      return [rev("tubo", "Prolongador com bolsa", "0", "0", "0", perfil, { eixo: "y", mat: "PVC bege claro Amanco", fechar: "perfil" })];
    };

    /* 3) CESTO DE LIMPEZA: balde cônico com os rasgos nos lados e a alça em arco */
    var Gc = D.cesto;
    familia("hid-am-cesto-dn300", "Cesto de limpeza da caixa de gordura DN 300", Gc, function (c, t) {
      return tipoAM(Gc, c, { Largura: mm(t.A), Altura_total: mm(t.B), Altura_cesto: mm(t.C) }, "A=" + t.A + "; B=" + t.B + "; C=" + t.C,
        ["Sentido das letras (leitura nossa do desenho): A = largura, B = altura com a alça, C = altura sem a alça", "Conicidade, rasgos, presilhas e alça: proporção do desenho"], "Cesto de limpeza DN 300");
    }, "Cesto removível da caixa de gordura DN 300: retém o sólido e sai pela alça. Origem = centro da base.",
      [G("Largura", 0.324, null, null, "A: largura"), G("Altura_total", 0.493, null, null, "B: altura com a alça"), G("Altura_cesto", 0.363, null, null, "C: altura sem a alça")], [], "PVC bege claro Amanco");
    GEO_FAM["hid-am-cesto-dn300"] = function () {
      var A = "Largura", H = "Altura_cesto", M = "PVC bege claro Amanco", r0 = Z(A + "*0.36"), r1 = Z(A + "*0.46"), rm = Z(A + "/2"), e = "0.003";   /* hid:ok conicidade (desenho) */
      var perfil = [["0.001", "0.012"], [Z(r0 + " - 0.012"), "0.012"], [Z(r0 + " - 0.012"), "0"], [r0, "0"], [r1, Z(H + "*0.87")], [rm, Z(H + "*0.89")], [rm, H], [Z(rm + " - " + e), H],
        [Z(rm + " - " + e), Z(H + "*0.9")], [Z(r1 + " - " + e), Z(H + "*0.87")], [Z(r0 + " - " + e), "0.015"], ["0.001", "0.015"]];
      var out = [rev("balde", "Corpo do cesto", "0", "0", "0", perfil, { eixo: "y", mat: M, fechar: "perfil" })];
      [-1, 1].forEach(function (s, i) {
        [0.14, 0.24, 0.34, 0.44].forEach(function (f, j) {
          var y = Z(H + "*" + f), r = Z(r0 + " + (" + r1 + " - " + r0 + ")*" + Z(f + "/0.87")), x = Z((s < 0 ? "-" : "") + Z(r + " - 0.0015"));   /* hid:ok rasgos (desenho) */
          out.push(bx("rasgo-" + i + j, "Rasgo de drenagem", x, y, "0", "0.006", "0.012", Z(A + "*0.22"), "Preto"));
        });
      });
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (s, i) {
        var d = Z(rm + " - 0.004"), px = s[0] ? Z((s[0] < 0 ? "-" : "") + d) : "0", pz = s[1] ? Z((s[1] < 0 ? "-" : "") + d) : "0";
        out.push(bx("presilha-" + (i + 1), "Presilha", px, Z(H + "*0.93"), pz, s[0] ? "0.008" : Z(A + "*0.14"), Z(H + "*0.07"), s[1] ? "0.008" : Z(A + "*0.14"), M));   /* hid:ok presilhas (foto) */
      });
      /* alça: arco do topo do cesto até a altura B (contorno no plano da frente) */
      var ha = Z("Altura_total - " + H), w = Z(A + "*0.34"), t = "0.009", ang = [0, 20, 40, 60, 80, 90, 100, 120, 140, 160, 180], fora = [], dentro = [];   /* hid:ok largura da alça (desenho) */
      ang.forEach(function (g) {
        var c = Math.cos(g * Math.PI / 180).toFixed(4), sn = Math.sin(g * Math.PI / 180).toFixed(4);
        fora.push([Z(w + "*" + Z(c)), Z(H + " + " + ha + "*" + sn)]); dentro.unshift([Z(Z(w + " - " + t) + "*" + Z(c)), Z(H + " + " + Z(ha + " - " + t) + "*" + sn)]);
      });
      out.push({ id: "alca", nome: "Alça", forma: "extrusao", plano: "frente", x: "0", y: "0", z: "-0.006", altura: "0.012", material: M, contorno: fora.concat(dentro) });
      return out;
    };

    /* 4) SIFONAGEM DN 100 (reposição): tubo em pé com a ponta chanfrada, curva no alto e a saída horizontal */
    var Gs = D.sifonagem;
    familia("hid-am-sifonagem-dn300", "Sifonagem da caixa de gordura DN 300", Gs, function (c, t) {
      return tipoAM(Gs, c, { Largura_total: mm(t.A), Altura_total: mm(t.B), Altura_direita: mm(t.C), DE_tubo: mm(t.D), Altura_esquerda: mm(t.E), Avanco_saida: mm(t.F), DE_saida: mm(t.G), DN_esgoto: t.dn },
        "A=" + t.A + "; B=" + t.B + "; C=" + t.C + "; D=" + t.D + "; E=" + t.E + "; F=" + t.F + "; G=" + t.G,
        ["Sentido das letras (leitura nossa do desenho): A = largura total, B = altura, C e E = lados direito e esquerdo, D = Ø do tubo, F = avanço da saída, G = Ø da saída", "Raio da curva, argola e ponta chanfrada: proporção do desenho"], "Sifonagem DN 100 x 200 (reposição)");
    }, "Sifão interno de reposição da caixa de gordura DN 300: liga a água de baixo do tubo à saída DN 100. Origem = eixo do tubo, na ponta de baixo.",
      [G("Largura_total", 0.1213, null, null, "A: largura"), G("Altura_total", 0.3463, null, null, "B: altura"), G("Altura_direita", 0.2492, null, null, "C"), G("DE_tubo", 0.094, null, null, "D: Ø do tubo"), G("Altura_esquerda", 0.1997, null, null, "E"),
        G("Avanco_saida", 0.0242, null, null, "F: avanço da saída"), G("DE_saida", 0.0936, null, null, "G: Ø da saída"), DN("DN_esgoto", null, "DN da saída")],
      [{ id: "saida", nome: "Saída (parede da caixa)", sistema: "esgoto", dn: "DN_esgoto", x: "DE_tubo/2 - Largura_total", y: "Altura_total - DE_saida/2", z: "0", papel: "saida", dir: dv("esq"), bidirecional: false, origemPos: "extremidade", conferir: "posição = face da saída" }], "PVC cinza claro Amanco");
    GEO_FAM["hid-am-sifonagem-dn300"] = function () {
      var r = "(DE_tubo/2)", rg = "(DE_saida/2)", B = "Altura_total", M = "PVC cinza claro Amanco", e = "0.0025", yb = Z("Altura_total - Altura_esquerda - DE_saida"), ya = Z(B + " - " + rg), xs = Z("DE_tubo/2 - Largura_total");
      var tubo = [[Z(r + " - " + e), Z(yb + " - 0.001")], [r, Z(yb + " - 0.001")], [r, ya], [Z(r + " - " + e), ya]];
      var out = [rev("tubo", "Tubo", "0", "0", "0", tubo, { eixo: "y", mat: M, fechar: "perfil" })];
      /* ponta chanfrada: fatias em z para a boca ficar redonda (de −x, mais alta, a +x, no chão) */
      [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].forEach(function (k, i) {   /* 15 fatias */
        var f = k / 7.5;
        var h = Math.sqrt(1 - f * f), hx = Z(r + "*" + h.toFixed(4)), y0 = Z(yb + "*" + ((1 + h) / 2).toFixed(4)), y1 = Z(yb + "*" + ((1 - h) / 2).toFixed(4));
        out.push({ id: "ponta-" + (i + 1), nome: "Ponta chanfrada", forma: "extrusao", plano: "frente", x: "0", y: "0", z: Z(r + "*" + Z((f - 1 / 15).toFixed(4))), altura: Z(r + "*" + (2 / 15).toFixed(4)), material: M, contorno: [["-" + hx, y0], [hx, y1], [hx, yb], ["-" + hx, yb]] });
      });
      [0.3, 0.42, 0.54].forEach(function (f, i) { out.push(rev("friso-" + (i + 1), "Friso", "0", Z(yb + " + Altura_esquerda*" + f), "0", [[Z(r + " - 0.0004"), "0"], [Z(r + " + 0.0005"), "0.0015"], [Z(r + " - 0.0004"), "0.003"]], { eixo: "y", mat: M, fechar: "perfil" })); });   /* hid:ok frisos (foto) */
      /* curva: a calota no encontro do tubo vertical com a saída, e a saída com o colar na boca */
      var cal = [["0.001", "0"]], k; for (k = 0; k <= 6; k++) cal.push([Z(rg + "*" + Math.max(0.02, Math.cos(k * Math.PI / 12)).toFixed(4)), Z(rg + "*" + Math.sin(k * Math.PI / 12).toFixed(4))]);
      out.push(rev("curva", "Curva", "0", ya, "0", cal, { eixo: "y", mat: M, fechar: "perfil" }));
      var lx = Z("-" + xs), perfil = [[Z(rg + " - " + e), "0"], [rg, "0"], [rg, "0.012"], [Z(rg + " - 0.0012"), "0.014"], [Z(rg + " - 0.0012"), lx], [Z(rg + " - " + e), lx]];
      out.push(rev("saida", "Saída", xs, ya, "0", perfil, { eixo: "x", mat: M, fechar: "perfil" }));
      out.push(rev("argola", "Argola", Z(r + "*0.6"), Z(B + " - 0.016"), "-0.004", [["0.008", "0"], ["0.016", "0"], ["0.016", "0.008"], ["0.008", "0.008"]], { eixo: "z", mat: M, fechar: "perfil" }));   /* hid:ok argola (desenho) */
      return out;
    };
  })();

  /* RALOS, GRELHAS, PORTA-GRELHAS E ACESSÓRIOS DE CAIXA TIGRE (28/12/2026). Cotas só de js/hidcatalogotg.js (catálogo de esgoto 2016, com desenho
     cotado); o que o catálogo não cota vai no "Conferir". Peças para COLOCAR pela biblioteca: as caixas e ralos de antes não mudam. */
  if (CTG && CTG.DADOS && CTG.DADOS.grelhas) (function () {
    var D = CTG.DADOS;
    var AV = "Forma 3D desenhada pela RA com as cotas do catálogo; fendas, relevos, paredes e o que o catálogo não cota saem em proporção da foto e do desenho (ver Conferir).";
    var FENDA = "Fendas, ondulado e logotipo: contorno lido da foto do produto, em proporção (o catálogo não cota)";
    /* material com a cor do produto, não o PVC creme de sempre. A ficha de caixas e ralos 2019 (p. 2) diz de que a GRELHA é feita: branca de polietileno, cromada de ABS, titânio de PBT.
       Corpo, porta-grelha e acessório são de PVC; do porta-grelha cromado e do prata a ficha só dá a cor */
    var BR = "PVC branco Tigre", COR = { branca: BR, cromada: "Metal cromado", prata: "Alumínio" }, CORG = { branca: "Polietileno branco Tigre", cromada: "ABS cromado", inox: "Inox", titanio: "Plástico PBT cinza titânio Tigre" };
    /* o cálculo do esgoto reconhece estas peças (js/hidgrafo.js PECA_DA_FAMILIA): a Girafácil é caixa sifonada; os quatro ralos são secos, e a pessoa precisa saber disso antes de ligar tubo */
    var EMBUTIDA = /^hid-tg-(girafacil|ralo-)/, AV_SECO = "Ralo seco: não tem fecho hídrico. No cálculo do esgoto ele não vale como desconector; o que ele recebe precisa passar por uma caixa sifonada ou por um ralo sifonado.";
    var NOME_COR = { branca: "branca", cromada: "cromada", inox: "inox", titanio: "titânio", prata: "prata" };
    function tipo(fid, G0, c, t, v, cotasTxt, conferir, rot) {
      v.Fabricante = "Tigre"; v.Codigo = c; v.Origem_cotas = "catalogo"; v.Fonte_cotas = G0.fonte.fonte + ", p." + t.pag; v.Link_ficha = G0.fonte.link; v.Pagina_ficha = t.pag;
      v.Edicao_ficha = G0.fonte.edicao; v.Cotas_ficha = cotasTxt + " (mm)"; v.Descricao_ficha = rot;
      return fichaQ("t-tg-" + c, rot + " (" + c + ")", v, G0.fonte.fonte + ", p." + t.pag, conferir);
    }
    function X0(nome, def, desc) { return X(nome, "numero", def, "Forma 3D", desc); }
    /* o PRIMEIRO tipo é o que entra ao colocar a peça: a branca de 100 mais comum (os códigos, sozinhos, sairiam em ordem numérica) */
    var PRIMEIRO = ["27505333", "27671004", "27621007", "27038107", "27289207"];
    function ordem(itens) { var ks = Object.keys(itens), p = ks.filter(function (k) { return PRIMEIRO.indexOf(k) >= 0; }); return p.concat(ks.filter(function (k) { return PRIMEIRO.indexOf(k) < 0; })); }
    /* peça embutida: a Largura é a do que aparece no piso (borda ou porta-grelha) e é por ela que a laje, o contrapiso e o porcelanato são recortados (js/bimedit.js furosDosRalos). Sem ela o recorte
       saía pela envolvente, com as bocas laterais juntas, e sobrava um vão de até 5 cm em volta da grelha */
    var LARG = G("Largura", 0.107, null, null, "Largura no piso acabado (o recorte do piso segue esta medida)");
    function familia(id, nome, G0, mk, descricao, geo, conectores, material, gerador, p, env) {
      ESPECS.push({ id: id, nome: nome, categoria: "equipamento", sistemas: ["esgoto"], tipos: [], generico: false,
        tiposFicha: ordem(G0.itens).map(function (c) { return mk(c, G0.itens[c]); }), descricao: descricao, avisos: /^hid-tg-ralo-/.test(id) ? [AV, AV_SECO] : [AV], cortaPiso: EMBUTIDA.test(id),
        geo: [X("Origem_cotas", "texto", "", "Dimensões", "Origem das cotas do tipo"), X("Fonte_cotas", "texto", "", "Dimensões", "Página das cotas")].concat(EMBUTIDA.test(id) ? [LARG] : [], geo), solidos: [], material: material, conectores: conectores || [] });
      GEO_FAM[id] = function () {
        return [{ id: "forma", nome: nome, forma: "gerada", gerador: gerador, x: "0", y: "0", z: "0", p: JSON.parse(JSON.stringify(p)), material: "Material",
          env: { x: env[0], y: env[1], z: env[2], dx: env[3], dy: env[4], dz: env[5] } }];
      };
    }
    function porta(id, nome, dn, x, y, z, dir) { return { id: id, nome: nome, sistema: "esgoto", dn: dn, x: x, y: y, z: z, papel: id === "saida" ? "saida" : "entrada", dir: dir, bidirecional: false, origemPos: "extremidade", conferir: "posição = extremidade da bolsa (altura e ângulo: ver o Conferir do tipo)" }; }
    var DQ = function (dn) { return { nome: dn, tipoDado: "numero", def: 0, faixa: null, le: null, desc: "DN (mm). 0 = o dimensionamento define", grupo: GRUPO, ehDN: true }; };

    /* 1) GRELHAS (ecológica, cromada, inox e abre e fecha) */
    familia("hid-tg-grelha", "Grelha para caixa sifonada e ralo", D.grelhas, function (c, t) {
      var conf = [FENDA, "Letras: DE/L = lado ou Ø, C = altura total (a barriga de baixo), e = espessura da borda"];
      if (t.eSemCota) conf.push("O catálogo não imprime o e desta medida: usado o da mesma grelha em outra cor");
      if (t.d === 4) conf.push("No desenho cotado a altura aparece como h; o número é o C da tabela");
      if (t.d === 4) conf.push("A ficha de 2019 imprime para a redonda os números da quadrada; valem os do catálogo de 2016");
      var nomeD = ["", "ecológica", "", "inox", "abre e fecha"][t.d], rot = "Grelha " + (nomeD && t.d !== 3 ? nomeD + " " : "") + (t.r ? "redonda " : "quadrada ") + NOME_COR[t.cor] + " " + t.bit;
      return tipo("hid-tg-grelha", D.grelhas, c, t, { Lado: mm(t.l), Altura: mm(t.C), Espessura: mm(t.e), Redonda: t.r, Desenho: t.d, Material: CORG[t.cor] },
        (t.r ? "DE=" : "L=") + t.l + "; C=" + t.C + "; e=" + t.e, conf, rot);
    }, "Grelha de piso para caixa sifonada, ralo e porta-grelha. Origem = face de cima (piso acabado), centro.",
      [G("Lado", 0.0969, null, null, "DE/L: lado ou diâmetro"), G("Altura", 0.009, null, null, "C: altura total"), G("Espessura", 0.004, null, null, "e: espessura da borda"),
        X0("Redonda", 1, "1 = redonda, 0 = quadrada"), X0("Desenho", 1, "1 ecológica, 2 cromada, 3 inox em onda, 4 abre e fecha")], [], CORG.branca,
      "grelha_tg", { lado: "Lado", ct: "Altura", esp: "Espessura", red: "Redonda", des: "Desenho" }, ["-Lado/2", "-Altura", "-Lado/2", "Lado", "Altura + 0.0015", "Lado"]);

    /* 2) TAMPAS CEGAS */
    familia("hid-tg-tampa-cega", "Tampa cega para caixa", D.tampas, function (c, t) {
      var conf = ["Letras: D/A = Ø ou lado, d/B = encaixe de baixo, C = altura total, e = espessura"];
      if (!t.C) conf.push("O catálogo não cota a altura C desta medida: Altura desenhada com 8,5 mm (a da 150)");
      conf.push("O material da tampa não vem na ficha: mostrado como PVC branco");
      return tipo("hid-tg-tampa-cega", D.tampas, c, t, { Lado: mm(t.l), Encaixe: mm(t.d), Altura: mm(t.C || 8.5), Espessura: mm(t.e), Redonda: t.r, Desenho: 0 },
        (t.r ? "D=" + t.l + "; d=" + t.d : "A=" + t.l + "; B=" + t.d) + (t.C ? "; C=" + t.C : "") + "; e=" + t.e, conf, "Tampa cega " + (t.r ? "redonda" : "quadrada") + " branca " + t.bit);
    }, "Tampa cega branca para caixa sifonada. Origem = face de cima, centro.",
      [G("Lado", 0.2505, null, null, "D/A: diâmetro ou lado"), G("Encaixe", 0.237, null, null, "d/B: encaixe de baixo"), G("Altura", 0.013, null, null, "C: altura total"), G("Espessura", 0.003, null, null, "e: espessura"),
        X0("Redonda", 1, "1 = redonda, 0 = quadrada"), X0("Desenho", 0, "0 = tampa cega")], [], BR,
      "grelha_tg", { lado: "Lado", ct: "Altura", esp: "Espessura", red: "Redonda", des: "Desenho", enc: "Encaixe" }, ["-Lado/2", "-Altura", "-Lado/2", "Lado", "Altura", "Lado"]);

    /* 3) PORTA-GRELHAS */
    familia("hid-tg-porta-grelha", "Porta-grelha", D.portaGrelhas, function (c, t) {
      var conf = [t.t === 1 ? "Letras: DE = aba, d = boca, C = altura, e = aba" : "Letras: A = lado, B = " + (t.t === 2 ? "boca redonda" : "encaixe da grelha") + ", C = altura", "Paredes, rebaixo e saia: proporção do desenho e da foto"];
      if (t.outroCodigo) conf.push("O catálogo de 2016 numera esta peça como " + t.outroCodigo);
      if (t.t === 3) conf.push("Aba: a espessura não é cotada, desenhada com 4 mm");
      var rot = "Porta-grelha " + (t.t === 1 ? "redondo " : t.t === 2 ? "quadrado para grelha redonda " : "quadrado para grelha quadrada ") + NOME_COR[t.cor].replace("branca", "branco") + " " + t.bit;
      return tipo("hid-tg-porta-grelha", D.portaGrelhas, c, t, { Lado_aba: mm(t.A), Boca: mm(t.B), Altura: mm(t.C), Aba: mm(t.e || 4), Modelo: t.t, Material: COR[t.cor] },
        (t.t === 1 ? "DE=" + t.A + "; d=" + t.B : "A=" + t.A + "; B=" + t.B) + "; C=" + t.C + (t.e ? "; e=" + t.e : ""), conf, rot);
    }, "Porta-grelha: encaixa na caixa sifonada ou no ralo e recebe a grelha. Origem = face de cima, centro.",
      [G("Lado_aba", 0.107, null, null, "DE/A: aba"), G("Boca", 0.0975, null, null, "d/B: boca"), G("Altura", 0.0215, null, null, "C: altura"), G("Aba", 0.0065, null, null, "e: espessura da aba"),
        X0("Modelo", 1, "1 redondo, 2 quadrado com boca redonda, 3 quadrado com encaixe quadrado")], [], BR,
      "porta_grelha_tg", { tipo: "Modelo", aba: "Lado_aba", boca: "Boca", ct: "Altura", esp: "Aba" }, ["-Lado_aba/2", "-Altura", "-Lado_aba/2", "Lado_aba", "Altura", "Lado_aba"]);

    /* 4) RALO CÔNICO E CORPO DE RALO CILÍNDRICO (bolsa de saída embaixo) */
    var geoR = [G("Boca", 0.0975, null, null, "D: diâmetro da boca"), G("Borda", 0.103, null, null, "DE: diâmetro externo da borda"), G("Altura", 0.037, null, null, "A: altura"),
      G("Prof_bolsa", 0.018, null, null, "F: profundidade da bolsa de saída"), G("D_saida", 0.04, null, null, "d: saída"), X0("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), DQ("DN_saida")];
    var saidaBaixo = [porta("saida", "Saída (embaixo)", "DN_saida", "0", "-Altura", "0", dv("piso"))];
    familia("hid-tg-ralo-conico", "Ralo cônico 100 x 40 com grelha", D.raloConico, function (c, t) {
      return tipo("hid-tg-ralo-conico", D.raloConico, c, t, { Largura: mm(t.DE), Boca: mm(t.D), Borda: mm(t.DE), Altura: mm(t.A), Prof_bolsa: mm(t.F), D_saida: mm(t.d), Grelha_ralo: 1, DN_saida: t.d },
        "DE=" + t.DE + "; D=" + t.D + "; A=" + t.A + "; F=" + t.F + "; d=" + t.d, ["Ø da base do cone, degraus, nervuras e fendas da grelha: proporção do desenho e da foto", "A foto mostra um pedaço de tubo encaixado na saída; o desenho cotado não tem: seguimos o desenho", "A ficha de 2019 chama a peça de corpo de ralo sifonado; o catálogo de 2016 (p. 61) diz que ralo seco não tem sifão: conferir na peça"], "Ralo cônico 100 x 40 com grelha branca");
    }, "Ralo cônico de piso com saída DN 40 embaixo. Origem = face de cima (piso acabado), centro.", geoR, saidaBaixo, BR,
      "ralo_tg", { forma: "1", boca: "Boca", ext: "Borda", alt: "Altura", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Borda/2", "-Altura", "-Borda/2", "Borda", "Altura + 0.001", "Borda"]);
    familia("hid-tg-ralo-cilindrico", "Corpo de ralo cilíndrico 100 x 40", D.raloCilindrico, function (c, t) {
      return tipo("hid-tg-ralo-cilindrico", D.raloCilindrico, c, t, { Largura: mm(t.colar), Boca: mm(t.D), Borda: mm(t.DE), Colar: mm(t.colar), Altura: mm(t.A), Prof_bolsa: mm(t.F), D_saida: mm(t.d), Grelha_ralo: 0, DN_saida: t.d },
        "A=" + t.A + "; D=" + t.D + "; d=" + t.d + "; DE=" + t.DE + "; F=" + t.F, ["Colar (Ø externo da boca, 107) não está no desenho cotado: vem da família do fabricante", "Parede e altura do colar: proporção do desenho", "O sino por dentro aparece na foto e não é cotado: desenhado em proporção. O catálogo trata a peça como ralo seco: conferir na peça se ele forma fecho hídrico"], "Corpo de ralo cilíndrico 100 x 40");
    }, "Corpo de ralo cilíndrico com saída DN 40 embaixo (sem grelha). Origem = face de cima, centro.", JSON.parse(JSON.stringify(geoR)).concat([G("Colar", 0.107, null, null, "Ø externo do colar da boca")]), saidaBaixo, BR,
      "ralo_tg", { forma: "2", boca: "Boca", ext: "Borda", colar: "Colar", alt: "Altura", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Colar/2", "-Altura", "-Colar/2", "Colar", "Altura", "Colar"]);

    /* 5) RALO QUADRADO com saída lateral */
    var YQ = "-Altura + D_saida/2 + 0.004";   /* o mesmo eixo que o gerador desenha */
    familia("hid-tg-ralo-quadrado", "Ralo quadrado 100 x 53 x 40", D.raloQuadrado, function (c, t) {
      return tipo("hid-tg-ralo-quadrado", D.raloQuadrado, c, t, { Largura: mm(t.L1), Borda: mm(t.L1), Boca: mm(t.L2), Lado_corpo: mm(t.L), Altura: mm(t.A), Saliencia: mm(t.F), D_saida: mm(t.d), Grelha_ralo: t.grelha, DN_saida: 40 },
        "L1=" + t.L1 + "; L2=" + t.L2 + "; L=" + t.L + "; A=" + t.A + "; F=" + t.F + "; d=" + t.d, ["Na tabela do catálogo as letras vêm trocadas entre si: os números valem pela posição no desenho", "L1 (borda por fora, 103,8) vem da ficha de caixas e ralos 2019, corpo do ralo quadrado", "Altura do eixo da saída lateral não cotada: proporção do desenho", "No desenho a cota F parece medida a partir da borda L2; a ponta da saída segue contada a partir do corpo (L), como antes"],
        "Ralo quadrado 100 x 53 x 40 " + (t.grelha === 1 ? "com grelha branca" : t.grelha === 3 ? "com grelha inox" : "(só o corpo)"));
    }, "Ralo de piso quadrado com saída lateral (+X). Origem = face de cima (piso acabado), centro.",
      [G("Boca", 0.0995, null, null, "L2: boca"), G("Lado_corpo", 0.0948, null, null, "L: lado do corpo"), G("Altura", 0.053, null, null, "A: altura"), G("Saliencia", 0.025, null, null, "F: ponta de saída além do corpo"),
        G("D_saida", 0.037, null, null, "d: saída"), X0("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), DQ("DN_saida"), G("Borda", 0.1038, null, null, "L1: borda por fora")],
      [porta("saida", "Saída lateral", "DN_saida", "Lado_corpo/2 + Saliencia", YQ, "0", dv("dir"))], BR,
      "ralo_tg", { forma: "3", boca: "Boca", borda: "Borda", ext: "Lado_corpo", alt: "Altura", saliencia: "Saliencia", d: "D_saida", g: "Grelha_ralo" }, ["-Borda/2", "-Altura", "-Borda/2", "Borda/2 + Lado_corpo/2 + Saliencia", "Altura + 0.001", "Borda"]);

    /* 6) RALO COM SAÍDA ARTICULADA */
    familia("hid-tg-ralo-articulado", "Ralo com saída articulada 100 x 40", D.raloArticulado, function (c, t) {
      return tipo("hid-tg-ralo-articulado", D.raloArticulado, c, t, { Largura: 0.107, Boca: mm(t.D), Colar: mm(t.colar), Topo: mm(t.B), Altura: mm(t.H), Altura_corpo: mm(t.h), Prof_bolsa: mm(t.b), D_saida: mm(t.d), Grelha_ralo: 1, DN_saida: t.d },
        "B=" + t.B + "; D=" + t.D + "; d=" + t.d + "; H=" + t.H + "; b=" + t.b + "; h=" + t.h, ["B é a profundidade do encaixe por dentro; o Colar (altura por fora, 24 mm) não está no desenho cotado: vem da família do fabricante", "A saída gira (articulada): desenhada na vertical, como no desenho do catálogo; posição lateral da saída por proporção",
          "No catálogo de 2016 este código é o conjunto sem grelha; a lista atual descreve com grelha redonda branca (seguida)", "D = 101,6 é o encaixe por dentro; por fora a borda mede 107, a mesma do ralo cilíndrico (proporção da foto)", "Cesto de limpeza interno não desenhado"], "Ralo com saída articulada 100 x 40 redondo branco");
    }, "Ralo com saída articulada DN 40. Origem = face de cima (piso acabado), centro.",
      [G("Boca", 0.1016, null, null, "D: diâmetro"), G("Topo", 0.0157, null, null, "B: profundidade do encaixe"), G("Colar", 0.0242, null, null, "Altura do colar da boca"), G("Altura", 0.0845, null, null, "H: altura total"), G("Altura_corpo", 0.073, null, null, "h: altura do corpo"),
        G("Prof_bolsa", 0.018, null, null, "b: profundidade da bolsa"), G("D_saida", 0.04, null, null, "d: saída"), X0("Grelha_ralo", 1, "0 sem grelha, 1 branca, 3 inox"), DQ("DN_saida")],
      [porta("saida", "Saída articulada", "DN_saida", "-Boca*0.38", "-Altura", "0", dv("piso"))], BR,
      "ralo_tg", { forma: "4", boca: "Boca", colar: "Colar", topo: "Topo", alt: "Altura", corpo: "Altura_corpo", bolsa: "Prof_bolsa", d: "D_saida", g: "Grelha_ralo" }, ["-Boca/2 - 0.0105", "-Altura", "-Boca/2 - 0.0027", "Boca + 0.0132", "Altura + 0.001", "Boca + 0.0054"]);

    /* 7) CAIXA SIFONADA GIRAFÁCIL: cinco entradas DN 40 (catálogo); os ângulos e as alturas das bocas não são cotados */
    var PG = { 100: { sq: [100, 95, 22, 4], rd: [107, 97.5, 21.5, 6.5], gsq: [94.2, 8.5, 3.5], grd: [96.9, 9, 4] }, 150: { sq: [155.5, 150.8, 22, 4], rd: [156.5, 151.6, 22, 7], gsq: [149.8, 9.6, 3.8], grd: [151, 9, 3.5] } };
    var conG = [porta("saida", "Saída", "DN_saida", "-(Diametro/2 + 0.036)", "-Altura + Altura_saida", "0", dv("esq"))];
    [-90, -45, 0, 45, 90].forEach(function (a, i) {
      var rad = a * Math.PI / 180, cx = Math.cos(rad).toFixed(4), cz = Math.sin(rad).toFixed(4);
      conG.push(porta("e" + (i + 1), "Entrada " + (i + 1) + " (" + a + "°)", "DN_entrada", "(Diametro/2 + 0.022)*(" + cx + ")", "-Altura + Altura_entrada", "(Diametro/2 + 0.022)*(" + cz + ")", { x: Math.abs(Math.cos(rad)) < 1e-9 ? 0 : Math.cos(rad), y: 0, z: Math.sin(rad) }));   /* ⚠ direção sem arredondar: a auditoria de portas exige vetor unitário */
    });
    familia("hid-tg-girafacil", "Caixa sifonada Girafácil", D.girafacil, function (c, t) {
      var p = PG[t.bit], s = t.r ? p.rd : p.sq, gr = t.r ? p.grd : p.gsq, inox = t.g === 3;
      var conf = ["5 entradas DN 40 (catálogo); os ângulos (−90°, −45°, 0°, 45°, 90°) não são cotados: proporção do desenho", "Altura_saida e Altura_entrada não são cotadas: medidas em escala no desenho (saída a 0,22 da altura, sem passar do fundo; entradas 35 mm abaixo do topo)",
        "F = 50,5 lido como o fecho hídrico (o catálogo e a ficha de 2019 dizem 50 mm)", "Sifão, divisória e faixa da trava: proporção da foto; a cesta de limpeza não é desenhada"];
      if (!t.g) conf.push("Sem grelha nesta peça: PG_aba, PG_boca, PG_altura, PG_esp, Grelha_lado, Grelha_altura e Grelha_esp não se aplicam");
      if (inox && c.charAt(6) === "5" || c === "27038358" || c === "27038564") conf.push("No catálogo de 2016 este código é a grelha redonda inox; a lista atual descreve quadrada inox (seguida)");
      var rot = "Girafácil " + (t.bit === 100 ? "100 x 140 x 50" : "150 x 170 x 75") + (t.g ? " com grelha " + (t.r ? "redonda " : "quadrada ") + (inox ? "inox" : "branca") : " (só o corpo)");
      return tipo("hid-tg-girafacil", D.girafacil, c, t, { Largura: t.g ? mm(s[0]) : mm(t.D + 6), Diametro: mm(t.D), Altura: mm(t.H), Fecho: mm(t.F), D_saida: mm(t.d1), D_entrada: mm(t.d2),
        Altura_saida: mm(Math.round(Math.max(t.H * 0.22, t.d1 / 2 + 5))), Altura_entrada: mm(Math.round(t.H - 35)), Com_grelha: t.g, Grelha_redonda: t.r,
        PG_aba: mm(s[0]), PG_boca: mm(s[1]), PG_altura: mm(s[2]), PG_esp: mm(s[3]), Grelha_lado: mm(gr[0]), Grelha_altura: mm(gr[1]), Grelha_esp: mm(gr[2]), DN_saida: t.bit === 100 ? 50 : 75, DN_entrada: 40 },
        "D=" + t.D + "; F=" + t.F + "; H=" + t.H + "; d1=" + t.d1 + "; d2=" + t.d2 + (t.g ? "; porta-grelha (p.47) " + s[0] + " x " + s[1] + " x " + s[2] + ", aba " + s[3] + "; grelha (p.42-44) " + gr[0] + " x " + gr[1] + " x " + gr[2] : ""), conf, rot);
    }, "Caixa sifonada com corpo giratório: 5 entradas DN 40 e saída no −X. Origem = piso acabado, centro.",
      [G("Diametro", 0.1016, null, null, "D: diâmetro do corpo"), G("Altura", 0.1415, null, null, "H: altura total"), G("Fecho", 0.0505, null, null, "F: fecho hídrico"), G("D_saida", 0.0507, null, null, "d1: saída"), G("D_entrada", 0.04, null, null, "d2: entradas"),
        G("Altura_saida", 0.031, null, null, "Eixo da saída acima do fundo (proporção)"), G("Altura_entrada", 0.107, null, null, "Eixo das entradas acima do fundo (proporção)"),
        X0("Com_grelha", 1, "0 sem grelha, 1 branca, 3 inox"), X0("Grelha_redonda", 0, "1 = redonda"), G("PG_aba", 0.1, null, null, "Porta-grelha: aba"), G("PG_boca", 0.095, null, null, "Porta-grelha: boca"),
        G("PG_altura", 0.022, null, null, "Porta-grelha: altura"), G("PG_esp", 0.004, null, null, "Porta-grelha: aba"), G("Grelha_lado", 0.0942, null, null, "Grelha: lado ou Ø"), G("Grelha_altura", 0.0085, null, null, "Grelha: altura"), G("Grelha_esp", 0.0035, null, null, "Grelha: espessura"),
        DQ("DN_saida"), DQ("DN_entrada")], conG, BR,
      "girafacil_tg", { diam: "Diametro", alt: "Altura", d1: "D_saida", d2: "D_entrada", hs: "Altura_saida", he: "Altura_entrada", g: "Com_grelha", red: "Grelha_redonda", paba: "PG_aba", pboca: "PG_boca", pct: "PG_altura", pesp: "PG_esp", lado: "Grelha_lado", ct: "Grelha_altura", esp: "Grelha_esp" },
      ["-(Diametro/2 + 0.036)", "-Altura", "-(Diametro/2 + 0.022)", "Diametro + 0.058", "Altura + 0.001", "Diametro + 0.044"]);

    /* 8) ANTIESPUMA, ANTI-INFILTRAÇÃO, LUVA COM FIXADORES, PROLONGAMENTO E ADAPTADOR DO RALO LINEAR */
    familia("hid-tg-antiespuma", "Antiespuma para caixa sifonada", D.antiespuma, function (c, t) {
      return tipo("hid-tg-antiespuma", D.antiespuma, c, t, { Diametro: mm(t.D), Disco: mm(t.B), Largura_bico: mm(t.L), Altura: mm(t.H) }, "B=" + t.B + "; D=" + t.D + "; L=" + t.L + "; H=" + t.H,
        ["Largura_bico (L) e Altura (H) vêm da ficha de caixas e ralos 2019", "Disco (B = 6,3) é o número impresso nos dois catálogos; no desenho em escala e na foto o aro tem perto de 15,6 mm: a peça é desenhada com a altura da foto, conferir na peça", "Lobos, grade, dentes e bico: contorno lido da foto, em proporção", "Letras em relevo (soltar, apertar) não desenhadas"], "Antiespuma " + t.bit);
    }, "Dispositivo antiespuma que vai dentro da caixa sifonada. Origem = face de cima, centro.",
      [G("Diametro", 0.091, null, null, "D: diâmetro"), G("Disco", 0.0063, null, null, "B: espessura do disco"), G("Largura_bico", 0.05, null, null, "L: largura do bico"), G("Altura", 0.0773, null, null, "H: altura")], [], "Polipropileno preto",
      "antiespuma_tg", { diam: "Diametro", disco: "Disco", larg: "Largura_bico", alt: "Altura" }, ["-Diametro/2", "-Altura", "-Diametro/2", "Diametro", "Altura + 0.001", "Diametro"]);
    familia("hid-tg-anti-infiltracao", "Anti-infiltração para caixa sifonada", D.antiInfiltracao, function (c, t) {
      return tipo("hid-tg-anti-infiltracao", D.antiInfiltracao, c, t, { Aba_externa: mm(t.D1), Bolsa: mm(t.D), Ponta: mm(t.DE), Profundidade: mm(t.C), Acima_da_aba: mm(t.E) }, "C=" + t.C + "; D=" + t.D + "; DE=" + t.DE + "; D1=" + t.D1 + "; E=" + t.E,
        ["Sentido das letras: leitura nossa do desenho (E = parte acima da aba)", "Espessura e inclinação da aba e travas internas: proporção do desenho e da foto; a tela da aba não é desenhada"], "Anti-infiltração " + t.bit);
    }, "Anel com aba para a impermeabilização em volta da caixa sifonada. Origem = plano da aba, centro.",
      [G("Aba_externa", 0.2181, null, null, "D1: diâmetro da aba"), G("Bolsa", 0.1016, null, null, "D: bolsa"), G("Ponta", 0.0978, null, null, "DE: ponta"), G("Profundidade", 0.04, null, null, "C: altura total"), G("Acima_da_aba", 0.024, null, null, "E: acima da aba")], [], BR,
      "anti_infiltracao_tg", { aba: "Aba_externa", bolsa: "Bolsa", ext: "Ponta", ct: "Profundidade", acima: "Acima_da_aba" }, ["-Aba_externa/2", "-(Profundidade - Acima_da_aba)", "-Aba_externa/2", "Aba_externa", "Profundidade", "Aba_externa"]);
    familia("hid-tg-luva-fixadores", "Luva simples com fixadores para caixa sifonada", D.luvaFixadores, function (c, t) {
      return tipo("hid-tg-luva-fixadores", D.luvaFixadores, c, t, { Diametro: mm(t.D), Altura: mm(t.H), Altura_batente: mm(t.h2), DN_esgoto: t.bit }, "D=" + t.D + "; H=" + t.H + "; h2=" + t.h2,
        ["h2 é medido do plano dos olhais até o batente (leitura nossa do desenho)", "Parede, batente, friso e olhais: proporção do desenho e da foto (quatro olhais, pela ficha de 2019); o olhal parece ter 19 mm na foto e 27,7 no desenho: desenhado com 22"], "Luva simples com fixadores " + t.bit);
    }, "Luva para passagem na laje com quatro olhais de fixação. Origem = centro da base.",
      [G("Diametro", 0.1016, null, null, "D: diâmetro"), G("Altura", 0.0677, null, null, "H: altura"), G("Altura_batente", 0.0405, null, null, "h2: batente acima dos olhais"), DQ("DN_esgoto")], [], BR,
      "luva_fix_tg", { diam: "Diametro", alt: "Altura", h2: "Altura_batente" }, ["-(Diametro/2 + 0.022)", "0", "-(Diametro/2 + 0.022)", "Diametro + 0.044", "Altura", "Diametro + 0.044"]);
    familia("hid-tg-prolongamento-cs", "Prolongamento para caixa sifonada", D.prolongamento, function (c, t) {
      return tipo("hid-tg-prolongamento-cs", D.prolongamento, c, t, { DE_tubo: mm(t.DE), Parede: mm(t.e), Altura: mm(t.A) }, "A=" + t.A + "; e=" + t.e + "; DE=" + t.DE, ["Corte reto nas pontas (o catálogo mostra o tubo cortado na obra)"], "Prolongamento " + t.bit + " x " + t.A);
    }, "Prolongamento (tubo) para subir a caixa sifonada até o piso. Origem = centro da base.",
      [G("DE_tubo", 0.1016, null, null, "DE: diâmetro externo"), G("Parede", 0.0018, null, null, "e: parede"), G("Altura", 0.2, null, null, "A: comprimento")], [], BR,
      "prolongamento_tg", { ext: "DE_tubo", parede: "Parede", alt: "Altura" }, ["-DE_tubo/2", "0", "-DE_tubo/2", "DE_tubo", "Altura", "DE_tubo"]);
    familia("hid-tg-adaptador-linear", "Adaptador do ralo linear para caixa sifonada", D.adaptadorLinear, function (c, t) {
      return tipo("hid-tg-adaptador-linear", D.adaptadorLinear, c, t, { Diametro: mm(t.D2), D_bolsa: mm(t.D1), Altura: mm(t.H), Prof_bolsa: mm(t.H1), DN_entrada: t.D1 }, "D1=" + t.D1 + "; D2=" + t.D2 + "; H=" + t.H + "; H1=" + t.H1,
        ["Paredes: proporção do desenho"], "Adaptador ralo linear " + t.bit);
    }, "Adaptador que liga o ralo linear (DN 40) à boca da caixa sifonada. Origem = centro da base.",
      [G("Diametro", 0.1016, null, null, "D2: diâmetro"), G("D_bolsa", 0.04, null, null, "D1: bolsa de cima"), G("Altura", 0.032, null, null, "H: altura"), G("Prof_bolsa", 0.016, null, null, "H1: profundidade da bolsa"), DQ("DN_entrada")],
      [porta("ralo", "Entrada do ralo linear", "DN_entrada", "0", "Altura", "0", dv("cima"))], BR,
      "adaptador_linear_tg", { diam: "Diametro", d1: "D_bolsa", alt: "Altura", h1: "Prof_bolsa" }, ["-Diametro/2", "0", "-Diametro/2", "Diametro", "Altura", "Diametro"]);
  })();

  /* o conjunto é montado por INSTÂNCIA (cada casa de reservatórios tem o seu N, volume, vão e DN): todos os parâmetros dele são da instância; na motobomba, o ponto de operação (vazão e altura) é do projeto */
  ESPECS.forEach(function (e) {
    if (e.id === "hid-conjunto-reservatorios-motobomba") e.geo.forEach(function (g) { g.instancia = true; });
    if (e.id === "hid-motobomba-centrifuga") e.geo.forEach(function (g) { if (g.nome === "Vazao_m3h" || g.nome === "Altura_manometrica_m") g.instancia = true; });
  });
  Object.keys(NOVAS).forEach(function (k) { GERADA[k] = NOVAS[k]; });
  /* AS BOCAS DESENHADAS = OS CONECTORES (18/12/2026, uso real do Rogério na 1.2.580: Entrada_prof 0,20 + Prolongador 0,20 numa caixa sifonada da ficha — os anéis dos conectores ficaram 0,40 m
     abaixo do piso e as bolsas desenhadas, na altura da ficha). A geometria da caixa/ralo recebe CADA conector como parâmetro (b<i>x/y/z = as MESMAS fórmulas do conector, direção, DN, papel e
     visibilidade): o desenho (js/hidlouca.js bocasDe) põe a bolsa nesse ponto e nessa direção. Parâmetro que mexe numa boca mexe no desenho junto, com qualquer valor. */
  var BOCAS_DESENHADAS = { "hid-caixa-sifonada": "Diametro_corpo", "hid-caixa-gordura": "", "hid-caixa-inspecao": "", "hid-caixa-areia": "" };
  /* O FUNDO DO CORPO de cada família (fórmula, local; o Prolongador desce corpo e bocas juntos) e o RAIO da bolsa (meia DN + 8 mm: a luva da ficha, js/biminstgeo.js cotasConexao od).
     ⚠ A bolsa só é desenhada NO CONECTOR quando cabe INTEIRA entre o piso (y = 0: o topo, ou o porta-grelha) e o fundo do corpo. Conector fora do corpo (tipo com y = 0 na fórmula, caixa
     legada, dado gravado à mão como Entrada_prof 0,20 + Prolongador 0,20) fica com o desenho de antes — nenhuma boca nova furando o piso nem pendurada abaixo do corpo (revisão 18/12/2026). */
  var FUNDO_CORPO = { "hid-caixa-sifonada": "-Altura - Prolongador", "hid-caixa-gordura": "-(Tampa_esp + Corpo_altura) - se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))",
    "hid-caixa-inspecao": "-max(Altura; Tampa_esp + Corpo_altura) - se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-areia": "-max(Altura + Bolsao; Tampa_esp + Corpo_altura)" };
  /* O TOPO da ENTRADA segue a convenção que a ficha já grava: o TUBO (meia DN) fica 5 mm abaixo do topo — Entrada_prof padrão = meia DN + 5 mm (0,025 m no DN 40). É a cota que a ficha
     põe nos conectores dos clientes; mudar o padrão do tipo moveria esses conectores. Por isso a parede da bolsa (meia DN + 8 mm) pode entrar até 3 mm na zona do porta-grelha (raio da
     bolsa − meia DN − 5 mm); o que passa disso (conector acima de −(meia DN + 5 mm)) está fora. A saída e o fundo do corpo seguem a regra da bolsa inteira (raio). */
  /* O TOPO do corpo (onde a zona do porta-grelha começa): o Prolongador desce o corpo e as bocas JUNTOS, então o topo de referência da entrada é −Prolongador, não o piso (revisão 18/12/2026: com
     Prolongador 0,20 e Entrada_prof 0 a bolsa subia 22 mm para dentro do prolongador) */
  var TOPO_CORPO = { "hid-caixa-sifonada": "-Prolongador", "hid-caixa-gordura": "-se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-inspecao": "-se(Estilo_tigre; Prolongador; se(Estilo_amanco; Prolongador; 0))", "hid-caixa-areia": "0" };
  function cabeDa(e, k) {
    var y = "(" + String(k.y) + ")", dn = "se((" + String(k.dn || 0) + ") > 0; (" + String(k.dn || 0) + "); 100)", r = "((" + dn + " + 16)/2000)";   /* hid:ok meia DN + 8 mm (mm → m) */
    var topo = k.papel === "saida" ? y + " + " + r + " <= 0.001" : y + " + " + dn + "/2000 + 0.005 <= (" + TOPO_CORPO[e.id] + ") + 0.001";   /* hid:ok meia DN + 5 mm da ficha (mm → m) */
    return "se(" + topo + "; 1; 0) * se(" + y + " - " + r + " >= (" + FUNDO_CORPO[e.id] + ") - 0.001; 1; 0)";
  }
  function ligarBocas(e, d) {
    arr(e.conectores).forEach(function (k, i) {
      var n = "b" + i, dr = k.dir || { x: 0, y: 0, z: 0 };
      k.cabe = cabeDa(e, k); d.p[n + "k"] = k.cabe;
      d.p[n + "x"] = String(k.x); d.p[n + "y"] = String(k.y); d.p[n + "z"] = String(k.z);
      d.p[n + "dx"] = String(dr.x || 0); d.p[n + "dy"] = String(dr.y || 0); d.p[n + "dz"] = String(dr.z || 0);
      d.p[n + "n"] = String(k.dn || 0); d.p[n + "p"] = k.papel === "saida" ? "2" : "1"; d.p[n + "v"] = k.visivel ? "se(" + k.visivel + "; 1; 0)" : "1";
    });
    if (BOCAS_DESENHADAS[e.id]) d.p.dc = BOCAS_DESENHADAS[e.id];   /* o Ø do corpo da ficha (as bocas ficam no raio dele) */
  }
  function solidoGerado(e, d) {
    return { id: "forma", nome: e.nome, forma: "gerada", gerador: d.g, x: "0", y: "0", z: "0", p: JSON.parse(JSON.stringify(d.p)), material: "Material",
      env: { x: d.env[0], y: d.env[1], z: d.env[2], dx: d.env[3], dy: d.env[4], dz: d.env[5] } };
  }
  var SEM_DESENHO = { "hid-torneira": 6, "hid-misturador": 1 };   /* o uso sem desenho cotado em COTAS_METAL */
  function leitor(famId, nome, le, faixa, desc) { ESPECS.forEach(function (e) { if (e.id === famId) e.geo.forEach(function (g) { if (g.nome === nome) { g.le = le; g.faixa = faixa; if (desc) g.desc = desc; } }); }); }
  leitor("hid-bacia-caixa-acoplada", "Prof_caixa", L("L"), [0.1, 0.26], "Profundidade da caixa acoplada (letra L do desenho: Celite pág. 19/32)");
  leitor("hid-mictorio", "Largura", L("B"), [0.2, 0.6], "Largura (letra B: no desenho da pág. 52 o B é a largura, o A a profundidade)");
  leitor("hid-mictorio", "Profundidade", L("A"), [0.2, 0.6], "Profundidade (letra A do desenho, pág. 52)");
  ["hid-torneira", "hid-misturador"].forEach(function (id) {
    var uso = id === "hid-torneira" ? usoTorneira : usoMisturador;
    ["Largura", "Altura", "Profundidade"].forEach(function (nome, i) {
      /* ⚠ não é a ficha DESTE código: são 12 jogos de medida para 304 metais. Escrever "interpretado da ficha" faria a pessoa confiar numa cota que ninguém leu (revisão da 1.2.612) */
      leitor(id, nome, function (it) { var u = uso(txt(it.descricao)); return { v: COTAS_METAL[id][u][i], origem: "interpretado", nota: SEM_DESENHO[id] === u ? "medida estimada: o catálogo não traz desenho cotado deste uso" : "medida de referência: desenho cotado de um modelo do mesmo uso no catálogo Docol" }; }, null, nome + " (desenho cotado do mesmo uso no catálogo geral Docol)");
    });
  });
  ESPECS.forEach(function (e) {
    var d = Lou && GERADA[e.id];
    if (d && Lou.existe(d.g)) {
      d.x.forEach(function (p) { if (!e.geo.some(function (g) { return g.nome === p.nome; })) e.geo.push(p); });
      if (BOCAS_DESENHADAS[e.id] != null) ligarBocas(e, d);
      e.solidos = [solidoGerado(e, d)];
      if (e.avisos.indexOf(AV_FORMA) < 0) e.avisos.push(AV_FORMA);
    } else if (GEO_FAM[e.id]) e.solidos = GEO_FAM[e.id]();
  });
  /* REVISÃO H5 (21/10/2026, modelar como se executa): a DUCHA (não elétrica) tem o REGISTRO DO MISTURADOR de água quente na parede,
     no ponto de AQ (altura RP, ao lado do braço) — a canopla e o volante do acabamento DocolBase (Docol, catálogo geral pág. 44: canopla
     Ø 58 × 40 mm, volante Ø 57 × 25 mm; as mesmas cotas do registro do traçado, js/biminstgeo.js), saindo da face da parede. Assim a
     caixa envolvente da família inclui o conector de AQ (test-hid-geometria). O chuveiro ELÉTRICO não tem (visivel = 1 − Eletrico) */
  ESPECS.forEach(function (e) {
    if (e.id !== "hid-chuveiro") return;
    e.solidos = e.solidos.concat([
      { id: "misturador-aq-canopla", nome: "Registro do misturador (água quente): canopla", forma: "cilindro", eixo: "z", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "0", raio: "Canopla_diametro/2", altura: "Canopla_altura", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", naParede: true, material: "Material" },
      { id: "misturador-aq-volante", nome: "Registro do misturador (água quente): volante", forma: "cilindro", eixo: "z", x: "-Misturador_afastamento", y: "-Misturador_desnivel", z: "Canopla_altura", raio: "Volante_diametro/2", altura: "Volante_altura", visivel: "(1 - Eletrico)*(1 - Misturador_externo)", naParede: true, material: "Material" }]);
    e.geo.push(
      I("Canopla_diametro", 0.058, null, "Diâmetro da canopla do registro do misturador (DocolBase, Docol catálogo geral p.44: Ø 58 mm)"),
      I("Canopla_altura", 0.04, null, "Altura da canopla do registro do misturador (DocolBase, Docol catálogo geral p.44: 40 mm)"),
      I("Volante_diametro", 0.057, null, "Diâmetro do volante do registro do misturador (DocolBase, Docol catálogo geral p.44: Ø 57 mm)"),
      I("Volante_altura", 0.025, null, "Altura do volante do registro do misturador (DocolBase, Docol catálogo geral p.44: 25 mm)"));
  });
  /* FRENTE H7 (21/10/2026): a CUBA DE BANCADA recebe água — a torneira (de mesa ou de parede) e o ponto na parede atrás da cuba.
     A origem da família é a face do tampo, no eixo da cuba: a parede fica a Distancia_parede atrás (o Traçar automaticamente mede a
     parede de verdade e acerta este valor; o padrão é a bancada de 0,55 m do js/marmoraria.js com a cuba centrada). O ENGATE flexível
     sai do ponto da parede e chega sob a torneira: além de ser a peça da obra, põe a face de trás do corpo na parede (o ponto vira
     ponto de PAREDE no js/biminst.js e o traçado chega por dentro dela). Alturas: Deca p.116 (cotas do desenho 220/200 — a leitura do
     js/marmoraria.js REGRA: água 220 mm abaixo do tampo, 200 mm entre os pontos; metais de parede 170 a 220 mm acima — adotado 220). */
  var MMR = (function () { var M = carregar("Marmoraria", "marmoraria.js"); return (M && M.REGRA) || {}; })();
  ESPECS.forEach(function (e) {
    if (e.id !== "hid-cuba-apoio") return;
    var yA = "se(Torneira_de_parede; Agua_acima_tampo; -Agua_abaixo_tampo)", vis = "Distancia_parede > Profundidade/2";
    var ZT = "se(Modelo_cuba = 1; max(-Profundidade/2 - 0.05; -Distancia_parede + 0.03); -Profundidade/2 + min(0.08; Profundidade*0.2))";   /* o z da torneira de mesa: js/hidlouca.js geoCuba (zT) */
    /* 29/12/2026: na cuba com a forma do próprio código (js/hidloucaforma.js) a torneira sai do furo do desenho ou, sem furo na louça, do tampo. Os engates vão até lá;
       ⚠ marcados naParede para o volume que o traçado desvia continuar o de antes (js/hidlouca.js caixaDoTracado soma os de antes) */
    var ZN = "max(-Distancia_parede + 0.03; -Profundidade/2 + Torneira_recuo)", ZA = "se(Torneira_recuo = 0; " + ZT + "; " + ZN + ")", GERAL = " e Torneira_recuo = 0";
    var YT = "se(Modelo_cuba = 1; 0; Altura_cuba*se(Modelo_cuba = 2; 0.45; 1))";   /* a base da torneira: o deck da cuba (yTopo) */
    e.solidos = e.solidos.concat([
      /* Lote 1b (28/10/2026): o engate TERMINAVA NO AR (parava na face de trás da cuba, 20 cm da torneira e 22 cm abaixo dela): a conferência da galeria achou a peça solta.
         Agora, com a torneira de MESA, ele corre do ponto da parede até o prumo da torneira (ZT = o z da torneira do js/hidlouca.js geoCuba), segue pelo x até o eixo e SOBE até a
         base da torneira: um tubo contínuo, sem ponta solta. Com a torneira de PAREDE o trecho da parede fica como era (a torneira de parede não é desenhada nesta família). */
      { id: "engate-af", nome: "Engate flexível da água fria (do ponto na parede à torneira)", forma: "cilindro", eixo: "z", x: "Agua_afastamento/2", y: yA, z: "-Distancia_parede", raio: "Engate_diametro/2", altura: "se(Torneira_de_parede; max(0.01; Distancia_parede - Profundidade/2); max(0.01; Distancia_parede + " + ZA + "))", material: "Metal cromado", visivel: vis, naParede: true },
      { id: "engate-aq", nome: "Engate flexível da água quente (do ponto na parede ao misturador)", forma: "cilindro", eixo: "z", x: "-Agua_afastamento/2", y: yA, z: "-Distancia_parede", raio: "Engate_diametro/2", altura: "se(Torneira_de_parede; max(0.01; Distancia_parede - Profundidade/2); max(0.01; Distancia_parede + " + ZA + "))", material: "Metal cromado", visivel: "Agua_quente e (" + vis + ")", naParede: true },
      { id: "engate-af-x", nome: "Engate da água fria: do prumo do ponto ao eixo da torneira", forma: "cilindro", eixo: "x", x: "0", y: yA, z: ZT, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "(" + vis + ") e Torneira_de_parede = 0" + GERAL },
      { id: "engate-af-x-ficha", nome: "Engate da água fria: do prumo do ponto ao eixo da torneira", forma: "cilindro", eixo: "x", x: "0", y: yA, z: ZN, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "(" + vis + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true },
      { id: "engate-aq-x", nome: "Engate da água quente: do prumo do ponto ao eixo do misturador", forma: "cilindro", eixo: "x", x: "-Agua_afastamento/2", y: yA, z: ZT, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "Agua_quente e (" + vis + ") e Torneira_de_parede = 0" + GERAL },
      { id: "engate-aq-x-ficha", nome: "Engate da água quente: do prumo do ponto ao eixo do misturador", forma: "cilindro", eixo: "x", x: "-Agua_afastamento/2", y: yA, z: ZN, raio: "Engate_diametro/2", altura: "Agua_afastamento/2", material: "Metal cromado", visivel: "Agua_quente e (" + vis + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true },
      { id: "engate-sobe", nome: "Engate: sobe até a base da torneira", forma: "cilindro", eixo: "y", x: "0", y: yA, z: ZT, raio: "Engate_diametro/2", altura: "max(0.01; " + YT + " - (" + yA + "))", material: "Metal cromado", visivel: "(" + vis + ") e Torneira_de_parede = 0" + GERAL },
      { id: "engate-sobe-ficha", nome: "Engate: sobe até a base da torneira", forma: "cilindro", eixo: "y", x: "0", y: yA, z: ZN, raio: "Engate_diametro/2", altura: "max(0.01; se(Torneira_recuo < 0; 0; Borda_tampo) - (" + yA + "))", material: "Metal cromado", visivel: "(" + vis + ") e Torneira_de_parede = 0 e Torneira_recuo <> 0", naParede: true }]);
    e.geo.push(
      X("Torneira_de_parede", "simnao", false, "Instalação", "Torneira de PAREDE (o ponto de água sobe para 220 mm acima do tampo, Deca p.116); desligado = torneira de MESA (ponto 220 mm abaixo do tampo)"),
      X("Agua_quente", "simnao", false, "Instalação", "Misturador (água fria + quente): dois pontos a ±Agua_afastamento/2 do eixo; desligado = torneira só de água fria (um ponto, a Agua_afastamento/2 do eixo: o esgoto da cuba entra na parede no eixo e a água não cruza com ele — critério RA R-C3, N23 26/10/2026)"),
      X("Torneira_recuo", "comprimento", 0, "Forma 3D", "Da borda de trás da cuba ao eixo da torneira, lido no desenho do código; negativo = a louça não tem furo e a torneira sai do tampo; 0 = a posição da forma geral"),
      X("Borda_tampo", "comprimento", 0, "Forma 3D", "Altura da mesa da torneira acima do tampo, lida no desenho do código; 0 = a da forma geral"),
      I("Distancia_parede", 0.275, null, "Do eixo da cuba à face da parede atrás dela (m). Padrão = a bancada de 0,55 m com a cuba centrada (js/marmoraria.js); o Traçar automaticamente mede a parede e acerta"),
      I("Agua_abaixo_tampo", num0(MMR.aguaAbaixoTampo) || 0.22, null, "Ponto de água da torneira de MESA abaixo da face do tampo — Deca p.116 (220 mm)"),
      I("Agua_acima_tampo", num0(MMR.metalParedeAcimaTampo) || 0.22, null, "Ponto de água da torneira de PAREDE acima da face do tampo — Deca p.116 (170 a 220 mm; adotado 220)"),
      I("Agua_afastamento", num0(MMR.entrePontosAgua) || 0.2, null, "Afastamento entre os pontos de água fria e quente do misturador — Deca p.116 (200 mm)"),
      I("Engate_diametro", 0.016, null, "Diâmetro do engate flexível desenhado (geometria de desenho)"),
      DN("DN_agua", null, "DN da água"));
  });
  function num0(v) { var n = Number(v); return isFinite(n) && n > 0 ? n : 0; }
  /* hid:geometria-fim */

  /* -------------------------------------------------- PARÂMETROS COMUNS */
  function P(nome, tipoDado, valor, descricao) { return { nome: nome, tipoDado: tipoDado, escopo: "tipo", valor: valor, grupo: GRUPO, descricao: descricao }; }
  var COMUNS = [
    P("Fabricante", "texto", "", "Fabricante do produto"), P("Linha", "texto", "", "Linha/ficha do catálogo"), P("Codigo", "texto", "", "Código do fabricante (não é código SINAPI)"),
    P("Descricao_ficha", "texto", "", "Descrição como impressa no catálogo"), P("Link_ficha", "texto", "", "Endereço da ficha/catálogo do fabricante"),
    P("Arquivo_ficha", "texto", "", "Nome do PDF guardado na biblioteca técnica"), P("Edicao_ficha", "texto", "", "Edição/revisão da ficha"),
    P("Pagina_ficha", "inteiro", 0, "Página do PDF onde o produto aparece (0 = família genérica, sem ficha)"), P("Pagina_cotas", "inteiro", 0, "Página do PDF com a tabela de cotas (0 = não há)"),
    P("Vazao_L_min", "numero", 0, "Vazão do catálogo em L/min (0 = o catálogo não informa; vazão de projeto vem do motor de norma)"),
    P("Pressao_min_kPa", "numero", 0, "Pressão mínima de operação do catálogo (kPa; 0 = não informa)"), P("Pressao_max_kPa", "numero", 0, "Pressão máxima de operação do catálogo (kPa; 0 = não informa)"),
    P("Pressao_texto", "texto", "", "Pressão como impressa no catálogo"), P("Cotas_ficha", "texto", "", "Cotas brutas da ficha em mm (letras do desenho)"),
    /* LOTE 3-5 (13/11/2026): de onde vêm vazão e pressões do aparelho de consumo — "ficha" (catálogo do fabricante) ou "norma" (NBR 5626) — e a fonte escrita */
    /* FAMÍLIAS CAIXAS: o link do produto no fabricante e o PREÇO DE REFERÊNCIA (lido, com loja e data) — informativo: o orçamento
       segue pela composição SINAPI/mapa de sempre (nunca este número) */
    P("Link_fabricante", "texto", "", "Página do produto no site do fabricante"), P("Preco_referencia", "numero", 0, "Preço de referência lido (R$; 0 = não lido) — NÃO entra no orçamento"),
    P("Preco_fonte", "texto", "", "Onde o preço de referência foi lido (loja/anúncio)"), P("Preco_data", "texto", "", "Data da leitura do preço de referência (AAAA-MM-DD)"),
    P("Origem_hidraulica", "texto", "", "ficha = valores do catálogo do fabricante; norma = mínimo da NBR 5626 (sem ficha); vazio = não é aparelho de consumo"),
    P("Fonte_hidraulica", "texto", "", "Documento, item/tabela e página de cada valor hidráulico do tipo"),
    P("A_conferir", "simnao", true, "Sim = há cota/posição/DN que o catálogo não dá ou que é leitura de letra do desenho"),
    P("Conferir", "texto", "", "Lista do que conferir neste tipo (ver também HidFamilias.avisosDoTipo)"),
    P("Sistemas_RA", "texto", "", "Sistemas dos conectores (biminst)")
  ];

  /* ----------------------------------------------------------- MONTAGEM */
  var PROBLEMAS = [];
  function nomeLimpo(it) {
    var segs = txt(it.descricao).split("|").map(function (s) { return s.trim(); }), bons;
    if (it.fabricante === "Celite") {
      bons = segs.filter(function (s) { return s && !/[a-z]{3}/.test(s); }); /* hid:ok tamanho de palavra */
      if (bons.length) return bons.join(" ").replace(/\s+/g, " ").slice(0, 80);                                       /* hid:ok corte de texto */
    }
    return txt(it.descricao).replace(/\s*\|\s*/g, " · ").replace(/\s+/g, " ").slice(0, 80);                         /* hid:ok corte de texto */
  }
  var VAZIO = { dim: {}, dimTexto: {}, dados: {}, conectores: [], descricao: "", dn: null };
  /* lê o parâmetro do item; item null = valor PADRÃO DA FAMÍLIA (só regras de instalação do Deca respondem) */
  function lerParam(p, it, fam, tipoNome) {
    var r = p.le ? p.le(it || VAZIO) : null;
    if (it && r && p.faixa && (r.v < p.faixa[0] || r.v > p.faixa[1])) {
      PROBLEMAS.push({ familia: fam, tipo: tipoNome, param: p.nome, letra: r.letra || "", valorMm: r.bruto != null ? r.bruto : Math.round(r.v * 1000),    /* hid:ok m → mm */
        motivo: "cota fora da faixa plausível — leitura da letra descartada, usado o padrão (tabela provavelmente de outro produto)" });
      return { rejeitado: true, v: null, origem: "padrao" };
    }
    return r;
  }
  function cotasTexto(it) {
    var o = [];
    Object.keys(it.dim).forEach(function (k) { o.push(k + "=" + it.dim[k]); });
    Object.keys(it.dimTexto).forEach(function (k) { o.push(k + "=" + it.dimTexto[k]); });
    /* FAMÍLIAS REAIS (07/11/2026): ficha sem letras de desenho, mas com as cotas em mm nos dados (ex.: caixa de descarga embutida
       Hydra: largura, altura e espessura da vista cotada) — também são cota de catálogo */
    if (!o.length) Object.keys(it.dados || {}).forEach(function (k) { if (/^(largura|altura|espessura|comprimento|profundidade|diametro)_mm$/.test(k) && typeof it.dados[k] === "number") o.push(k.replace(/_mm$/, "") + "=" + it.dados[k]); });
    return o.join("; ");
  }
  function sistemasTxt(e) { return e.sistemas.join(","); }

  function parametrosDe(e) {
    var ps = [], seen = {};
    COMUNS.forEach(function (c) { ps.push(JSON.parse(JSON.stringify(c))); });
    ps.forEach(function (p) { if (p.nome === "Sistemas_RA") p.valor = sistemasTxt(e); });
    e.geo.forEach(function (g) {
      var def = g.def, r = g.le ? lerParam(g, null, e.id, "") : null;
      if (r && r.v != null && (g.grupo === "Instalação" || g.ehDN)) def = r.v;               /* padrão da família = valor da regra de instalação do catálogo */
      if (seen[g.nome]) return; seen[g.nome] = 1;
      ps.push({ nome: g.nome, tipoDado: g.tipoDado, escopo: g.grupo === "Instalação" || g.instancia ? "instancia" : "tipo", valor: def, grupo: g.grupo, descricao: g.desc });
      if (g.opcoes) ps[ps.length - 1].opcoes = g.opcoes.slice();   /* o parâmetro com lista vira caixa de escolha nas Propriedades (js/bimparam.js defsDaFamilia) */
      if (g.semConferir && g.grupo === "Dimensões") ps[ps.length - 1].soNumaOrientacao = true;   /* FRENTE H6: a cota do boiler que só vale no vertical (Altura) ou no horizontal (Comprimento) — o tipo da outra orientação não a tem */
    });
    arr(e.extraDados).forEach(function (x) { ps.push({ nome: x[0], tipoDado: "numero", escopo: "tipo", valor: 0, grupo: GRUPO, descricao: x[2] + " (0 = o catálogo não informa)" }); });
    ps.push({ nome: "Material", tipoDado: "material", escopo: "tipo", valor: e.material || "", grupo: "Materiais", descricao: "Material de aparência" });
    return ps;
  }

  /* FAMÍLIAS REAIS (07/11/2026, pedido do Rogério: tirar o "a conferir" das louças com a cota do catálogo e a fonte): o sentido
     de cada LETRA do desenho Celite foi conferido nas vistas cotadas (Catálogo Geral Celite, pág. 21 — bacia com caixa acoplada
     54359/54510; pág. 19 — bacia convencional 54321; as demais páginas usam o mesmo desenho). Caixa acoplada: A comprimento, B
     largura, C altura da borda, D altura total, E projeção da parede, F parede → eixo do esgoto, G afastamento lateral da água,
     H altura da água, J largura da caixa, L profundidade da caixa. Convencional: A comprimento, B largura, C altura da borda,
     D projeção, E parede → eixo do esgoto, F altura da entrada de água (no eixo). Só vale para o tipo cujo desenho tem o MESMO
     arranjo (as cotas de instalação nas faixas desse desenho) e, para posição de ponto de ligação, só quando o valor que o
     sistema já usa É o da letra (nada muda de lugar). */
  var DESENHO_CELITE = {
    "hid-bacia-caixa-acoplada": { ok: function (D) { return D.F >= 300 && D.F <= 305 && D.H === 200 && (D.G === 150 || D.G === 190) && D.L > 100 && D.L < 260; },   /* hid:ok faixas e mm do desenho Celite */
      letra: { Comprimento: "A", Largura: "B", Altura_borda: "C", Altura_total: "D", Prof_caixa: "L" }, pos: { Esgoto_parede: "F", Agua_altura: "H", Agua_lateral: "G" } },
    "hid-bacia-convencional": { ok: function (D) { return D.E === 260 && D.F === 330 && D.A > 400 && D.A < 700; },   /* hid:ok faixas e mm do desenho Celite */
      letra: { Comprimento: "A", Largura: "B", Altura_borda: "C" }, pos: { Esgoto_parede: "E", Agua_altura: "F", Agua_lateral: "0" } }   /* hid:ok faixas e mm do desenho Celite */
  };
  function conferidoNoDesenho(famId, nome, v, it) {
    var R = DESENHO_CELITE[famId], D = it && it.dim; if (!R || !D || !R.ok(D)) return false;
    if (R.letra[nome]) return true;
    var L = R.pos[nome]; if (!L) return false;
    var alvo = L === "0" ? 0 : D[L] / 1000; return typeof v === "number" && typeof alvo === "number" && Math.abs(Math.abs(v) - alvo) < 0.0005;   /* hid:ok faixas e mm do desenho Celite */
  }
  function montarTipo(e, it) {
    var valores = {}, conferir = [], avisos = [], nome = it.fabricante + " " + it.codigo + " — " + nomeLimpo(it);
    var f = Cat.fonte(it);
    valores.Fabricante = it.fabricante; valores.Linha = it.linha; valores.Codigo = it.codigo; valores.Descricao_ficha = txt(it.descricao).replace(/\s*\|\s*/g, " | ");
    valores.Link_ficha = it.fonte.url; valores.Arquivo_ficha = it.fonte.arquivo; valores.Edicao_ficha = it.fonte.edicao;
    valores.Pagina_ficha = it.fonte.pagina; valores.Pagina_cotas = it.fonte.paginaDim || 0;
    valores.Vazao_L_min = it.vazao_L_min != null ? it.vazao_L_min : 0;
    valores.Pressao_min_kPa = it.pressaoMin_kPa != null ? it.pressaoMin_kPa : 0; valores.Pressao_max_kPa = it.pressaoMax_kPa != null ? it.pressaoMax_kPa : 0;
    valores.Pressao_texto = it.pressaoTexto; valores.Cotas_ficha = cotasTexto(it);
    e.geo.forEach(function (g) {
      var r = g.le ? lerParam(g, it, e.id, nome) : null;
      if (r && r.rejeitado) { conferir.push(g.nome + " (letra " + (PROBLEMAS[PROBLEMAS.length - 1].letra) + " = " + PROBLEMAS[PROBLEMAS.length - 1].valorMm + " mm descartada: fora da faixa plausível)"); avisos.push("Cota " + g.nome + ": a letra da ficha trouxe valor fora da faixa plausível; usado o padrão."); return; }
      if (r && r.v != null) {
        valores[g.nome] = g.ehDN || typeof r.v !== "number" ? r.v : r4(r.v);   /* FRENTE H6: texto (o tipo da NBR 13103) não passa pelo arredondamento */
        if (r.origem !== "catalogo" && !conferidoNoDesenho(e.id, g.nome, r.v, it)) conferir.push(g.nome + (g.ehDN ? " (DN vindo de regra/interpretação)" : r.letra ? " (letra " + r.letra + ")" : r.nota ? " (" + r.nota + ")" : (r.origem === "interpretado" ? " (interpretado da ficha: " + r.v + ")" : " (regra de instalação Deca)")));
      } else if (!g.semConferir) conferir.push(g.nome + (g.ehDN ? " (DN: o dimensionamento define)" : " (padrão de reserva)"));   /* semConferir: liga/desliga de desenho (QUALIDADE VISUAL 3) */
    });
    arr(e.extraDados).forEach(function (x) { var v = it.dados[x[1]]; if (typeof v === "number") valores[x[0]] = v; });
    if (it.fabricante === "Amanco Wavin" && it.tipo === "caixa_sifonada" && typeof it.dim.A === "number") { /* A = altura nominal confirmada pela ficha; já vem do nome */ }
    if (txt(it.dados.bitolaCatalogo)) valores.Cotas_ficha = (valores.Cotas_ficha ? valores.Cotas_ficha + "; " : "") + "bitola_catalogo=" + it.dados.bitolaCatalogo;
    if (it.dimLetras) avisos.push(AV_LETRAS);
    avisos = avisos.concat(e.avisos);
    valores.Conferir = conferir.join("; ");
    valores.A_conferir = conferir.length > 0;
    return { id: "t-" + it.id, nome: nome, valores: valores, fonte: f.texto, avisos: avisos, conferir: conferir };
  }

  function montarGenerico(e) {
    var conferir = e.geo.filter(function (g) { return !g.semConferir; }).map(function (g) { return g.nome + (g.ehDN ? " (DN: o dimensionamento define)" : " (padrão de reserva)"); });
    return { id: "t-generico", nome: "Genérico (sem produto no catálogo) — a conferir",
      valores: { Fabricante: "(sem produto no catálogo)", Conferir: conferir.join("; "), A_conferir: true }, fonte: "", avisos: e.avisos.slice(), conferir: conferir };
  }

  /* LOTE 3-5 (13/11/2026, pedido do Rogério: "torneira demais — qualidade, não quantidade"): torneira e misturador mostram UM tipo por USO
     (o 1º modelo do catálogo em cada uso, na ordem do catálogo); os outros ~290 ficam com `legado: true` — fora da lista do seletor e do painel, mas DEFINIDOS:
     o projeto salvo com qualquer um deles abre igual (mesmo id, mesmos conectores e quantitativo) e a busca do seletor ainda os acha. */
  var USOS_ENXUTOS = {
    "hid-torneira": [/Lavatório de Mesa$/, /Lavatório de Mesa Bica Alta$/, /Lavatório de Parede$/, /Lavatório de Mesa PressMatic/, /Cozinha de Mesa 1\/2”$/, /Cozinha de Parede 1\/2” e 3\/4”$/, /Jardim\/Tanque/, /Longa de Parede/],
    "hid-misturador": [/Misturador para Lavatório de Mesa$/, /Misturador para Lavatório de Mesa Bica Alta$/, /Misturador para Lavatório de Parede$/, /Misturador Monocomando para Lavatório de Mesa$/,
      /Misturador para Cozinha de Mesa( 1\/2”)?$/, /Misturador para Cozinha de Parede( 1\/2” e 3\/4”)?$/, /Misturador Monocomando para Cozinha de Mesa$/, /Misturador para Bidê$/]
  };
  /* LOTE 3-5 (13/11/2026, pedido do Rogério): TODO aparelho de consumo leva vazão, pressão mínima e estática máxima — alimentam o cálculo de
     pressão em cores do barrilete. Valor da ficha vence; o que a ficha não traz vem da NORMA, com a fonte escrita e Origem_hidraulica = "norma":
       pressão dinâmica mínima no ponto 10 kPa (NBR 5626:2020, 6.9.2) e estática máxima 400 kPa (6.9.4) — dados-fonte/hidro/normas/nbr5626-2020.json;
       vazão de projeto da NBR 5626:1998 Tabela A.1 (excluída na edição 2020; lida via TCC UFRGS 2022 — fonte SECUNDÁRIA) — dados-fonte/hidro/normas/nbr5626.json.
     Nada de valor inventado: aparelho sem linha na Tabela A.1 (aquecedor, boiler) fica sem vazão de norma e diz isso na fonte. */
  var CONSUMO = {   /* família → vazão de projeto (L/s) da Tabela A.1, por nome do tipo quando a linha depende do uso */
    "hid-bacia-caixa-acoplada": 0.15, "hid-caixa-descarga-embutida": 0.15, "hid-bacia-convencional": 1.7, "hid-valvula-descarga": 1.7,
    "hid-lavatorio-coluna": 0.15, "hid-lavatorio-suspenso": 0.15, "hid-cuba-apoio": 0.15, "hid-pia-cozinha": 0.25, "hid-tanque-lavar": 0.25, "hid-mictorio": 0.15,
    "hid-chuveiro": 0.2, "hid-ducha-higienica": 0.2, "hid-ducha-eletrica": 0.1,   /* Tabela A.1: "Chuveiro elétrico — registro de pressão" 0,10 L/s */
    "hid-torneira": function (n) { return /Cozinha|Pia/i.test(n) ? 0.25 : /Jardim|Tanque|Longa/i.test(n) ? 0.2 : 0.15; },
    "hid-misturador": function (n) { return /Bidê/i.test(n) ? 0.1 : /Cozinha/i.test(n) ? 0.25 : /Banheira/i.test(n) ? 0.3 : /Chuveiro|Ducha/i.test(n) ? 0.2 : 0.15; },
    "hid-aquecedor-gas": null, "hid-aquecedor-eletrico-passagem": null, "hid-boiler-eletrico": null, "hid-boiler-gas": null
  };
  var F_PMIN = "NBR 5626:2020, 6.9.2 (pressão dinâmica mínima no ponto de utilização, 10 kPa)", F_PMAX = "NBR 5626:2020, 6.9.4 (pressão estática máxima, 400 kPa)",
      F_VAZ = "NBR 5626:1998, Tabela A.1 (vazão de projeto; via RHEINHEIMER, TCC UFRGS 2022, p.33 — fonte secundária)";
  function hidraulica(fam) {
    if (!Object.prototype.hasOwnProperty.call(CONSUMO, fam.id)) return;
    var regra = CONSUMO[fam.id];
    fam.tipos.forEach(function (t) {
      var v = t.valores, fontes = [], deNorma = false, temFicha = v.Vazao_L_min > 0 || v.Pressao_min_kPa > 0 || v.Pressao_max_kPa > 0;
      if (!(v.Vazao_L_min > 0)) {
        var q = typeof regra === "function" ? regra(String(t.nome)) : regra;
        if (q > 0) { v.Vazao_L_min = Math.round(q * 60 * 100) / 100; fontes.push("vazão " + v.Vazao_L_min + " L/min: " + F_VAZ); deNorma = true; }
        else fontes.push("vazão: a Tabela A.1 não tem linha para este aparelho — usar a da ficha do modelo");
      } else fontes.push("vazão " + v.Vazao_L_min + " L/min: ficha do fabricante");
      if (!(v.Pressao_min_kPa > 0)) { v.Pressao_min_kPa = 10; fontes.push("pressão mínima 10 kPa: " + F_PMIN); deNorma = true; } else fontes.push("pressão mínima " + v.Pressao_min_kPa + " kPa: ficha do fabricante");
      if (!(v.Pressao_max_kPa > 0)) { v.Pressao_max_kPa = 400; fontes.push("estática máxima 400 kPa: " + F_PMAX); deNorma = true; } else fontes.push("pressão máxima " + v.Pressao_max_kPa + " kPa: ficha do fabricante");
      v.Origem_hidraulica = deNorma ? (temFicha ? "ficha + norma" : "norma") : "ficha";
      v.Fonte_hidraulica = fontes.join("; ");
    });
  }
  /* FAMÍLIAS CAIXAS (14/11/2026, pedido do Rogério: "entra no fabricante, acha o modelo, tem os preços, coloca o link, pega a foto"): os tipos
     Tigre das caixas múltiplas vinham do catálogo predial SEM cotas (tudo "padrão de reserva"). As cotas são as da FICHA do fabricante:
       Caixa de Gordura DN 100 (100019323): ficha técnica Tigre "Caixas de Gordura" (nov/2018, p.1 desenho e p.4 tampa) e a página do produto
       em tigre.com.br (tabela: D = 295, E = 392, h = 449, C = 5, Dn1 50, Dn2 75, Dn3 100); tampa reforçada A = B = 348, porta-tampa C = 388, E = 50.
       Caixa de Inspeção DN 100 (27801056): AECweb (Tigre) 218 × 300 mm, 3 entradas DN 100 + saída DN 100; a mesma tampa e porta-tampa da linha.
     O PREÇO é de REFERÊNCIA (parâmetro informativo — o orçamento segue pela composição SINAPI/mapa): o valor lido, a loja e a data. */
  var FICHA_TIGRE = {
    "hid-caixa-gordura": { tipo: /^t-tigre-100019323/, v: { Corpo_diametro: 0.295, Corpo_altura: 0.399, Largura_bocais: 0.392, Tampa_lado: 0.348, Tampa_esp: 0.05, Porta_tampa_lado: 0.388, Bocas_abaixo_topo: 0.05,
        Altura: 0.1, DN_entrada: 75, DN_saida: 100, Diametro: 0.3, Estilo_tigre: true, Volume_retencao_L: 18,   /* DN_entrada 75 = a entrada Dn2 da ficha (as outras duas são DN 50, Dn1); a família tem um DN de entrada só */
        Cotas_ficha: "D=295; E=392; h=449; C=5 cm; Dn1=50; Dn2=75; Dn3=100; tampa A=B=348, porta-tampa C=388, E=50 (ficha Tigre nov/2018 + tigre.com.br)",
        Link_fabricante: "https://www.tigre.com.br/produto/caixa-de-gordura-dn-100", Link_ficha: "https://tigresite.s3.amazonaws.com/fichastecnica/default/files/produtos/ficha-tecnica/FT_Caixa%20de%20Gordura-compactado%20%281%29.pdf",
        Edicao_ficha: "ficha técnica Tigre Caixas de Gordura (nov/2018) e página do produto (lida em 14/11/2026)", Pagina_ficha: 1, Pagina_cotas: 4,
        Preco_referencia: 373.7, Preco_fonte: "Amazon BR, anúncio Caixa de gordura DN 100 Tigre (busca do Rogério, print de 14/11/2026)", Preco_data: "2026-11-14" },
      conferir: ["Diametro (D = 295 arredondado a 300 para o desenho)", "Corpo_altura (h = 449 menos a tampa de 50: leitura do desenho)", "Altura (ponto de saída a C = 5 cm do topo do corpo + a tampa)", "Boca DN 100: a ficha não cota o eixo nem a ponta; a foto da ficha indica 122 mm abaixo do topo e 218 mm do centro (no modelo, 100 e 196 mm)", "DN_entrada 75 = a entrada Dn2 da ficha; as duas laterais (Dn1) são DN 50"] },
    "hid-caixa-inspecao": { tipo: /^t-tigre-27801056/, v: { Corpo_diametro: 0.3, Corpo_altura: 0.199, Largura_bocais: 0.458, Largura_bocais_z: 0.458, Tampa_lado: 0.348, Tampa_esp: 0.05, Porta_tampa_lado: 0.388,
        Bocas_abaixo_topo: 0.109, Altura: 0.159, DN_entrada: 100, DN_saida: 100, Diametro: 0.3, Estilo_tigre: true,
        Cotas_ficha: "ficha Tigre caixa de inspeção ESG DN100: A=388 (porta-tampa), C=458 (nos bocais), D=300 (corpo), H=249; 4 x DN 100; tampa A=B=348, E=50",
        Link_fabricante: "https://www.aecweb.com.br/produto/caixa-de-inspecao-tigre/12995", Link_ficha: "https://www.aecweb.com.br/produto/caixa-de-inspecao-tigre/12995",
        Edicao_ficha: "AECweb (página da Tigre, lida em 14/11/2026); tampa: ficha técnica Tigre da linha (nov/2018, p.4)", Pagina_ficha: 1, Pagina_cotas: 1,
        Preco_referencia: 0, Preco_fonte: "sem preço lido do modelo 27801056 (as ofertas da busca são de outros modelos)", Preco_data: "" },
      conferir: ["Corpo_altura (H = 249 menos a tampa de 50)", "Altura (ponto de saída: Bocas_abaixo_topo + a tampa de 50 mm; derivada, leitura do desenho)", "Largura_bocais e Largura_bocais_z (Ø 300 + as bolsas DN 100: leitura da foto, a ficha não cota)", "Bocas_abaixo_topo (meia altura do corpo: foto)"] }
  };
  /* FAMÍLIAS CAIXAS (14/11/2026, "uma fonte só"): as caixas sifonadas Amanco do catálogo levam as cotas da MESMA tabela que o motor de bocas
     (js/hidbocas.js) e a peça do traçado (js/biminstgeo.js cotasPeca) usam — js/biminstgeodados.js pecas.caixa_sifonada (ficha Amanco
     "caixas sifonadas e ralos", p.8): Ø do corpo, altura, hSaida (eixo da saída acima do fundo), DN e número de entradas. As entradas ficam
     a DN/2 + 5 mm abaixo do topo do corpo (a regra do js/hidbocas.js). */
  function dadosPecas() { var D = global.HidGeoDados || (typeof require === "function" ? (function () { try { return require("./biminstgeodados.js"); } catch (e) { return null; } })() : null); return (D && (D.pecas || (global.HidGeoDados && global.HidGeoDados.pecas))) || null; }
  function fichaSifonada(fam) {
    if (fam.id !== "hid-caixa-sifonada") return;
    var tab = (dadosPecas() || {}).caixa_sifonada; if (!tab) return;
    /* decisão da coordenação (14/11): o tipo ANTIGO fica igual ao master (legado: fora da lista, abre e desenha como antes — o projeto salvo
       não solta cano); a geometria da ficha vai num TIPO NOVO "<id>-ficha", logo antes dele (o padrão da família). Trocar uma caixa antiga: js/hidcaixaficha.js */
    var novos = [];
    fam.tipos.forEach(function (t0) {
      var v0 = t0.valores; if (v0.Fabricante !== "Amanco Wavin" || !/SIFONADA/i.test(String(v0.Descricao_ficha || "")) || !(v0.Largura > 0) || !(v0.Altura > 0)) return;
      if (!tab[Math.round(v0.Largura * 1000) + "x" + Math.round(v0.Altura * 1000) + "x" + Math.round(v0.DN_saida || 0)]) return;
      var t = JSON.parse(JSON.stringify(t0)); t.id = t0.id + "-ficha"; t.nome = t0.nome + " — medidas da ficha"; t0.legado = true; novos.push([t0, t]);
    });
    novos.forEach(function (par) { var i = fam.tipos.indexOf(par[0]); fam.tipos.splice(i, 0, par[1]); });   /* antes do antigo: o 1º tipo da família (o padrão de quem coloca) é o da ficha */
    novos.map(function (par) { return par[1]; }).forEach(function (t) {
      var v = t.valores; if (v.Fabricante !== "Amanco Wavin" || !/SIFONADA/i.test(String(v.Descricao_ficha || "")) || !(v.Largura > 0) || !(v.Altura > 0)) return;   /* a caixa SECA não é a peça da tabela (sem sifão) */
      var ct = tab[Math.round(v.Largura * 1000) + "x" + Math.round(v.Altura * 1000) + "x" + Math.round(v.DN_saida || 0)]; if (!ct) return;
      v.Peca_ficha = true; v.Diametro_corpo = ct.diam / 1000; v.Saida_altura = Math.round(ct.hSaida * 10) / 10000;
      v.Entrada_prof = Math.round(ct.dnEntrada / 2 + 5) / 1000; v.DN_entrada = ct.dnEntrada; v.Entradas = ct.entradas;
      v.Cotas_ficha = "Ø corpo " + ct.diam + "; altura " + ct.alt + "; saída a " + ct.hSaida + " do fundo (DN " + ct.dnSaida + "); " + ct.entradas + " entradas DN " + ct.dnEntrada + "; fecho " + ct.fecho + " mm (ficha Amanco p." + ct.pag + ", js/biminstgeodados.js)";
      var conf = ["Diametro_corpo e Saida_altura: leitura do desenho cotado da ficha (p." + ct.pag + ") — a mesma do motor de bocas"];
      v.Conferir = conf.join("; "); v.A_conferir = true; t.conferir = conf;
    });
  }
  /* CAIXAS TIGRE (15/11/2026, pedido do Rogério: "não consegui ver as caixas da Tigre... o que não estiver modelado completamente, tira da biblioteca e deixa só o correto").
     O catálogo predial Tigre (p.28) dá código e BITOLA (C x A x DN do nome do produto), nenhuma cota de desenho. Regra desta função:
       - a caixa sifonada Tigre cuja bitola é uma das da tabela da ficha (js/biminstgeodados.js caixa_sifonada = ficha Amanco "caixas sifonadas e ralos" p.8:
         100x100x50, 100x150x50, 150x150x50, 150x185x75, 250x172x50, 250x230x75 — a MESMA bitola nominal da NBR 8160) vira um tipo "<id>-ficha" com o corpo,
         a grelha e as bocas desenhados pelo mesmo motor da peça do traçado, DN de entrada e de saída preenchidos (sem DN o traçado não liga);
         o tipo antigo fica LEGADO (igual ao de antes: projeto salvo abre e desenha igual). Cotas internas = da tabela da bitola: A CONFERIR com a peça Tigre;
       - uma só variante por bitola (a de grelha quadrada branca; redonda, inox e "só o corpo" são o mesmo corpo com outra grelha — o desenho tem UMA grelha): as outras
         ficam OCULTAS com o motivo (o dado fica; o traçado não escolhe);
       - o que não tem forma modelada (Girafácil, série reforçada, caixa seca, ralo linear, ralo sem altura no nome, caixa de areia com o tipo Tigre sem cotas) fica OCULTO. */
  /* oculta = também `legado` (as listas do painel, do seletor e das Propriedades já tiram o legado, menos o tipo ATUAL da peça: projeto salvo abre igual); `oculta` + motivo é o registro do porquê */
  function ocultar(t, motivo) { t.oculta = true; t.legado = true; t.motivoOculta = motivo; }
  function fichaSifonadaTigre(fam) {
    if (fam.id !== "hid-caixa-sifonada") return;
    var tab = (dadosPecas() || {}).caixa_sifonada; if (!tab) return;
    var reps = {}, novos = [];
    fam.tipos.forEach(function (t0) {
      var v0 = t0.valores; if (v0.Fabricante !== "Tigre" || /-ficha$/.test(t0.id)) return;
      var d = String(v0.Descricao_ficha || ""), m = /bitola_catalogo=(\d+) x (\d+) x (\d+)/.exec(String(v0.Cotas_ficha || ""));
      var chave = m ? m[1] + "x" + m[2] + "x" + m[3] : "";
      if (!/^Caixa Sifonada (DN|com Tampa)/.test(d) || !tab[chave]) return;   /* Girafácil (100x140, 150x170), série reforçada e caixa seca: sem a forma da bitola */
      if (/s[óo] o corpo|Redonda|Inox/i.test(d)) { ocultar(t0, "variante de grelha/acabamento da bitola " + chave + " (redonda, inox ou só o corpo): o desenho 3D tem uma grelha só; use o tipo da grelha quadrada"); return; }
      if (reps[chave]) { ocultar(t0, "segundo código da bitola " + chave + " (mesmo corpo e mesma grelha do tipo mostrado)"); return; }
      reps[chave] = t0;
      var ct = tab[chave], t = JSON.parse(JSON.stringify(t0)), v = t.valores;
      t.id = t0.id + "-ficha"; t.nome = t0.nome + " — medidas da ficha"; t0.legado = true;
      v.Largura = mm(parseInt(m[1], 10)); v.Profundidade = v.Largura; v.Altura = mm(parseInt(m[2], 10)); v.DN_saida = parseInt(m[3], 10);
      v.Peca_ficha = true; v.Diametro_corpo = ct.diam / 1000; v.Saida_altura = Math.round(ct.hSaida * 10) / 10000;
      v.Entrada_prof = Math.round(ct.dnEntrada / 2 + 5) / 1000; v.DN_entrada = ct.dnEntrada; v.Entradas = ct.entradas; v.Fecho_hidrico_mm = ct.fecho;
      v.Cotas_ficha = "nominal " + chave.replace(/x/g, " x ") + " (catálogo Tigre p.28: C x A x DN do nome do produto); corpo, saída e bocas: Ø " + ct.diam + "; saída a " + ct.hSaida + " do fundo (DN " + ct.dnSaida + "); " + ct.entradas + " entradas DN " + ct.dnEntrada + " — tabela da MESMA bitola nominal (ficha Amanco p." + ct.pag + ", js/biminstgeodados.js)";
      var conf = ["Largura, Profundidade e Altura: C x A do nome do produto (interpretado: a ficha Tigre não define o sentido); Entrada_prof, Diametro_corpo, Saida_altura, nº e DN das entradas: a ficha Tigre não cota (interpretado da ficha Amanco p." + ct.pag + ", mesma bitola nominal); conferir com a peça Tigre",
        "significado de C x A x DN do nome Tigre: a ficha Tigre não define (adotado o da NBR 8160, o mesmo do nome Amanco)"];
      v.Conferir = conf.join("; "); v.A_conferir = true; t.conferir = conf; t.fonte = "Tigre: " + v.Edicao_ficha + ", p." + v.Pagina_ficha + " (bitola) + tabela nominal da ficha p." + ct.pag;
      t.avisos = t.avisos.concat(["Corpo, grelha e bocas desenhados pelo motor da peça do traçado a partir da tabela da MESMA bitola nominal; a ficha Tigre não cota o desenho — a conferir com a peça Tigre."]);
      novos.push([t0, t]);
    });
    novos.forEach(function (par) { fam.tipos.splice(fam.tipos.indexOf(par[0]), 0, par[1]); });
    /* MEDIDA OFICIAL DA TIGRE QUE CONTRARIA A DO NOME (26/12/2026, lote 1 do catálogo): a família do fabricante (dados-fonte/hidro/
       tigre-cotas-rfa.json) E a página do produto dizem a mesma coisa — 100 x 150 x 50 tem 155 de altura (não 150) e a 250 x 230 x 75
       recebe DN 50 (não 40). ⚠ O tipo "-ficha" NÃO muda: projeto salvo aponta para ele, e mudar a altura ou o DN mexe na boca onde o
       tubo está ligado. Entra o tipo "-tg-ficha", que passa a ser o oferecido; o "-ficha" vira legado. */
    var OFICIAL = { "100x150x50": { Altura: 0.155 }, "250x230x75": { DN_entrada: 50 } };   // hid:ok cotas do fabricante (tigre-cotas-rfa.json), não é norma
    Object.keys(OFICIAL).forEach(function (chave) {
      var rep = reps[chave]; if (!rep) return;
      var base = fam.tipos.filter(function (t) { return t.id === rep.id + "-ficha"; })[0]; if (!base) return;
      var t = JSON.parse(JSON.stringify(base)), v = t.valores, o = OFICIAL[chave], ditas = [];
      t.id = rep.id + "-tg-ficha"; base.legado = true;
      if (o.Altura) { v.Altura = o.Altura; ditas.push("altura " + Math.round(o.Altura * 1000) + " mm"); }
      if (o.DN_entrada) { v.DN_entrada = o.DN_entrada; v.Entrada_prof = Math.round(o.DN_entrada / 2 + 5) / 1000; ditas.push("entradas DN " + o.DN_entrada); }   // hid:ok folga do desenho da boca, não é norma
      v.Cotas_ficha = v.Cotas_ficha + "; Tigre (família do fabricante e página do produto): " + ditas.join(" e ");
      v.Link_ficha = "https://www.tigre.com.br/produto/corpo-caixa-sifonada";
      fam.tipos.splice(fam.tipos.indexOf(base), 0, t);
    });
    /* COTAS DO CORPO PELO DESENHO DA TIGRE (26/12/2026, lote 14): a página "Corpo Caixa Sifonada" do fabricante cota o Ø do corpo (D)
       e a altura do eixo da saída acima do fundo (B); até aqui valiam os da ficha Amanco da mesma bitola (250 x 230 x 75: saída a
       126 mm, o desenho Tigre dá 169). ⚠ Os tipos anteriores NÃO mudam (projeto salvo aponta para eles e a saída é onde o tubo está
       ligado): entra "-tgc-ficha", que passa a ser o oferecido. A posição das entradas continua sem cota. */
    var CORPO_TG = { "100x100x50": [101.6, 56], "100x150x50": [101.6, 105], "150x150x50": [150, 105], "150x185x75": [150, 121], "250x172x50": [250, 111], "250x230x75": [250, 169] };   /* hid:ok cotas D e B do desenho do fabricante, em mm */
    Object.keys(CORPO_TG).forEach(function (chave) {
      var rep = reps[chave]; if (!rep) return;
      var base = fam.tipos.filter(function (t) { return t.id.indexOf(rep.id + "-") === 0 && !t.legado; })[0]; if (!base) return;
      var t = JSON.parse(JSON.stringify(base)), v = t.valores, c = CORPO_TG[chave];
      t.id = rep.id + "-tgc-ficha"; base.legado = true;
      v.Diametro_corpo = c[0] / 1000; v.Saida_altura = c[1] / 1000;
      v.Cotas_ficha = v.Cotas_ficha + "; desenho Tigre do corpo da mesma bitola (substitui o Ø e a saída da tabela): Ø " + String(c[0]).replace(".", ",") + " e saída a " + c[1] + " mm do fundo";
      var conf = ["Diametro_corpo e Saida_altura: desenho cotado da Tigre para o corpo da mesma bitola (página Corpo Caixa Sifonada, lida em 26/12/2026)",
        "Entrada_prof e posição das entradas: a Tigre não cota", "Largura, Profundidade e Altura: C x A do nome do produto (o sentido de C não é definido pela Tigre)"];
      v.Conferir = conf.join("; "); v.A_conferir = true; t.conferir = conf;
      v.Link_ficha = "https://www.tigre.com.br/produto/corpo-caixa-sifonada";
      t.avisos = (t.avisos || []).filter(function (a) { return !/a ficha Tigre não cota o desenho/.test(a); }).concat(["Ø do corpo e altura da saída pelo desenho Tigre; grelha, fecho e entradas pela tabela da mesma bitola — a conferir com a peça."]);
      fam.tipos.splice(fam.tipos.indexOf(base), 0, t);
    });
    fam.tipos.forEach(function (t) {
      var v = t.valores, d = String(v.Descricao_ficha || "");
      if (t.oculta || t.legado || /-ficha$/.test(t.id)) return;
      if (v.Fabricante === "Tigre" && /Girafácil/.test(d)) ocultar(t, "Girafácil (caixa regulável): a bitola do nome (100x140x50, 150x170x75) não tem forma modelada nem cota de desenho");
      else if (v.Fabricante === "Tigre" && /Reforçada/.test(d)) ocultar(t, "série reforçada: corpo sem forma modelada nem cota de desenho");
      else if (/CX SECA|Caixa Seca/i.test(d)) ocultar(t, "caixa seca (sem sifão): o desenho da família é o da sifonada; sem forma modelada da ficha");
    });
  }
  /* RALO TIGRE: "Ralo Quadrado 100 x 53 x 40" = grelha x altura x DN da saída (o mesmo sentido do nome Amanco "100X52XDN40"). Os outros ralos Tigre da lista
     (cilíndrico/cônico/saída articulada "100 x 40" e o linear) não trazem a altura do corpo ou têm outra forma: ocultos. */
  function fichaRaloTigre(fam) {
    if (fam.id !== "hid-ralo") return;
    var novos = [];
    fam.tipos.slice().forEach(function (t0) {
      var t = t0, v = t.valores; if (v.Fabricante !== "Tigre" || /-ficha$/.test(t.id)) return;
      var d = String(v.Descricao_ficha || ""), m = /^Ralo Quadrado (\d+) x (\d+) x (\d+)/.exec(d);
      if (m && /Inox/i.test(d)) { ocultar(t, "mesma bitola 100 x 53 x 40 com grelha inox: o desenho do ralo tem uma grelha só (igual à do tipo branco mostrado)"); return; }
      if (m && !/s[óo] corpo/i.test(d)) {
        /* o tipo antigo fica IGUAL (legado: projeto salvo abre igual); as cotas nominais vão num tipo "-ficha", o padrão de quem coloca */
        t = JSON.parse(JSON.stringify(t0)); v = t.valores; t.id = t0.id + "-ficha"; t.nome = t0.nome + " — medidas do nome do produto"; t0.legado = true; novos.push([t0, t]);
        v.Largura = mm(parseInt(m[1], 10)); v.Profundidade = v.Largura; v.Altura = mm(parseInt(m[2], 10)); v.DN_saida = parseInt(m[3], 10);
        v.Cotas_ficha = "nominal " + m[1] + " x " + m[2] + " x " + m[3] + " (catálogo Tigre p.28: grelha x altura x DN da saída do nome do produto)";
        var conf = ["Largura, Profundidade, Altura e DN da saída: bitola do nome do produto (interpretado: a ficha Tigre não cota o desenho); conferir com a peça Tigre"];
        v.Conferir = conf.join("; "); v.A_conferir = true; t.conferir = conf; return;
      }
      if (/Linear/i.test(d)) ocultar(t, "ralo linear: movido para a família Ralo linear (hid-ralo-linear), com forma de canal; este tipo fica só para o projeto salvo abrir igual");
      else if (/s[óo] corpo/i.test(d)) ocultar(t, "só o corpo (sem grelha): o desenho do ralo é o completo com grelha");
      else ocultar(t, "o nome do produto traz só a grelha e o DN (100 x 40), sem a altura do corpo: cota sem fonte");
    });
    novos.forEach(function (par) { fam.tipos.splice(fam.tipos.indexOf(par[0]), 0, par[1]); });
  }
  /* CAIXA DE AREIA: o tipo Tigre da caixa de inspeção do catálogo vem sem cotas (reserva) e sem DN; a Tigre com cotas da ficha é o "-ficha" da gordura e da inspeção */
  function ocultarCaixasSemCota(fam) {
    if (fam.id !== "hid-caixa-areia") return;
    fam.tipos.forEach(function (t) {
      if (t.valores.Fabricante === "Tigre" && !t.oculta) ocultar(t, "tipo Tigre da caixa de inspeção sem cotas de desenho e sem DN (reserva); a caixa de areia usa a Amanco DN300 da ficha");
    });
  }
  /* REGISTROS TIGRE (16/11/2026): o catálogo predial não cota o registro (tudo "padrão de reserva": 70 × 80 × 50 mm em qualquer DN, enquanto o
     de esfera de DN 60 tem 173,5 mm entre as pontas). As medidas são os NÚMEROS da tabela de cotas do fabricante (dados-fonte/hidro/tigre-cotas-rfa.json,
     caixa do tipo de mesmo código: comprimento entre as pontas, largura do corpo, altura com a manopla), em mm [C, P, A]. Só números — nenhuma geometria
     do fabricante vai no produto. O comprimento passa a ser a distância entre os conectores (o Colocar e o traçado leem dela). A forma é desenho RA
     (cilindro, castelo, haste, alavanca): a caixa bate com a do fabricante, os detalhes são proporção de desenho. */
  var TIGRE_REGISTRO = {
    "27958001": [87.4, 56, 83], "27958281": [87.4, 56, 83], "27958028": [83, 60.6, 90.2], "27958303": [83, 60.6, 90.2], "27958044": [96.5, 68.5, 100.8], "27958320": [96.5, 68.5, 100.8],
    "27958060": [120.5, 83.6, 112.8], "27958346": [120.5, 83.6, 112.8], "27958087": [142.7, 96.7, 138.9], "27958362": [142.7, 96.7, 138.9], "27958109": [173.5, 115.8, 160.9], "27958389": [173.5, 115.8, 160.9],
    "27950302": [83.7, 32.7, 54.9], "27950310": [89.7, 40.6, 62.7], "27950329": [117, 52.4, 77], "27950337": [124.1, 56.5, 86.6], "27950345": [159.9, 75.3, 106.5], "27950353": [160, 86, 118.8],
    "27940102": [66, 65.7, 136.9], "27940510": [67.6, 65.7, 129.7]
  };
  function cotasTigreRegistro(fam) {
    if (!/^hid-registro-(gaveta|pressao|esfera)$/.test(fam.id)) return;
    fam.tipos.forEach(function (t) {
      var v = t.valores, c = TIGRE_REGISTRO[String(v.Codigo)]; if (v.Fabricante !== "Tigre" || !c) return;
      /* esfera: Altura = a caixa inteira (da base do corpo ao topo da alavanca). Gaveta e pressão (castelo para fora da parede, origem no eixo do tubo): a Altura
         do parâmetro é medida a partir do EIXO; o corpo desce 1,15 × o raio (rb = 0,32 × a largura, no máximo 22 mm) abaixo dele e a caixa do fabricante o inclui */
      var abaixo = /^hid-registro-esfera$/.test(fam.id) ? 0 : Math.min(0.32 * c[1], 22) * 1.15;
      v.Comprimento = mm(c[0]); v.Profundidade = mm(c[1]); v.Altura = mm(c[2] - abaixo);
      v.Cotas_ficha = (v.Cotas_ficha ? v.Cotas_ficha + "; " : "") + "caixa do fabricante (cód. " + v.Codigo + "): comprimento " + c[0] + ", largura " + c[1] + ", altura total " + c[2] + " mm" + (abaixo ? "; Altura do parâmetro (medida do eixo) = " + (Math.round((c[2] - abaixo) * 10) / 10) + " mm = altura total menos o corpo abaixo do eixo (" + (Math.round(abaixo * 10) / 10) + " mm)" : "");
      var resto = String(v.Conferir || "").split("; ").filter(function (x) { return x && !/\(padrão de reserva\)$/.test(x); });
      v.Conferir = resto.join("; "); t.conferir = (t.conferir || []).filter(function (x) { return !/\(padrão de reserva\)$/.test(x); });
      if (!resto.length) v.A_conferir = false;
      t.avisos = (t.avisos || []).filter(function (x) { return x !== AV_ESQ; });
      t.avisos.push("Comprimento, largura e altura: a caixa do registro do fabricante (cód. " + v.Codigo + ", tabela de cotas); a forma é desenho RA (a conferir os detalhes).");
    });
  }
  function fichaTigre(fam) {
    var F = FICHA_TIGRE[fam.id]; if (!F) return;
    /* revisão 14/11 (C1): o tipo Tigre do catálogo fica IGUAL ao master (legado: projeto salvo com tubo nas bocas antigas não solta cano nem
       muda o cálculo — DN, retenção); as cotas da ficha vão num tipo NOVO "<id>-ficha", posto ANTES dele (o padrão de quem coloca a caixa) */
    var pares = [];
    fam.tipos.forEach(function (t0) { if (F.tipo.test(t0.id) && !/-ficha$/.test(t0.id)) pares.push(t0); });
    pares.forEach(function (t0) {
      var t = JSON.parse(JSON.stringify(t0)); t.id = t0.id + "-ficha"; t.nome = t0.nome + " — medidas da ficha"; t0.legado = true;
      Object.keys(F.v).forEach(function (k) { t.valores[k] = F.v[k]; });
      t.valores.Conferir = F.conferir.join("; "); t.valores.A_conferir = true; t.conferir = F.conferir.slice();
      t.fonte = "Tigre: " + F.v.Edicao_ficha;
      /* ⚠ 15/12/2026 (o Rogério colocou a caixa e "não deu nada"): o tipo da ficha Tigre é o PRIMEIRO da família — quem coloca a caixa pega o
         tipos[0], que era o Amanco (sem prolongador desenhado). Só a ordem muda: os ids e os projetos salvos ficam iguais. */
      fam.tipos.splice(fam.tipos.indexOf(t0), 1); fam.tipos.unshift(t); fam.tipos.splice(1, 0, t0);
      fam.tipoIcone = t.id;   /* a miniatura do seletor sai do tipo da ficha Tigre (tools/hid-icones.html) */
    });
  }
  /* CAIXAS AMANCO DA FICHA (26/12/2026). O tipo antigo lia C (a LARGURA nos bocais, 422 / 424) como Altura e punha a entrada no piso e a saída
     no fundo. Ele fica IGUAL (legado: projeto salvo não solta tubo); o desenho certo vai num tipo NOVO "<id>-ficha", antes dele.
     Os eixos das bocas não têm cota na ficha: saem do DESENHO, que está em escala (conferido contra A, B, C, E, F e G com até 2 mm). */
  var AMANCO_CAIXA = {
    "hid-caixa-gordura": { pag: 7, v: { Corpo_diametro: 0.308, Corpo_altura: 0.461, Largura_bocais: 0.422, Tampa_lado: 0.321, Tampa_esp: 0.047, Altura: 0.166, DN_saida: 100, DN_entrada: 75, Bocal_saida: 0.231, Bocal_entrada: 0.19, Desnivel_entrada: 0.043 },   // hid:ok ficha Amanco FTC000003
      cotas: "A=308; B=461; C=422; E=508; F=321; G=47; D1=DN100 (saída); D2=DN75; D3=DN50/40",   // hid:ok ficha Amanco FTC000003
      itens: { "21524": { Com_tampa: true, Com_cesto: true }, "13152": { Com_tampa: false, Com_cesto: false }, "21523": { Com_tampa: false, Com_cesto: true } } },   // hid:ok ficha Amanco FTC000003
    "hid-caixa-inspecao": { pag: 8, v: { Corpo_diametro: 0.332, Corpo_altura: 0.201, Largura_bocais: 0.424, Largura_bocais_z: 0.386, Tampa_lado: 0.321, Tampa_esp: 0.047, Altura: 0.165, DN_saida: 100, DN_entrada: 100, Bocal_saida: 0.231, Bocal_entrada: 0.193, Desnivel_entrada: 0.029 },   // hid:ok ficha Amanco FTC000003
      cotas: "A=332; B=201; C1=424; C2=386; E=248; F=321; G=47; D1=D2=DN100",   // hid:ok ficha Amanco FTC000003
      itens: { "23122": { Com_tampa: true }, "13154": { Com_tampa: false, pag: 9 } } }   // hid:ok ficha Amanco FTC000003
  };
  function fichaAmancoCaixa(fam) {
    var F = AMANCO_CAIXA[fam.id]; if (!F) return;
    fam.tipos.filter(function (t) { return t.valores.Fabricante === "Amanco Wavin" && F.itens[t.valores.Codigo] && !/-ficha$/.test(t.id); }).forEach(function (t0) {
      var t = JSON.parse(JSON.stringify(t0)), v = t.valores, it = F.itens[v.Codigo], pag = it.pag || F.pag;
      t.id = t0.id + "-ficha"; t.nome = t0.nome + " — medidas da ficha"; t0.legado = true;
      Object.keys(F.v).forEach(function (k) { v[k] = F.v[k]; });
      v.Estilo_amanco = true; v.Com_tampa = it.Com_tampa; v.Com_cesto = !!it.Com_cesto; v.Pagina_cotas = pag;
      v.Cotas_ficha = F.cotas + " (Amanco Wavin FT FTC000003, pág. " + pag + ")";   // hid:ok ficha Amanco FTC000003
      var conf = ["Altura (eixo da saída abaixo do piso), Desnivel_entrada, Bocal_saida e Bocal_entrada: a ficha não os cota (interpretada da ficha, pág. " + F.pag + ": lida em escala no desenho)"];
      v.Conferir = conf.join("; "); v.A_conferir = true; t.conferir = conf;
      t.avisos = arr(t0.avisos).filter(function (a) { return a !== AV_LETRAS && a !== AV_CONECTOR && !/Tigre sem cotas/.test(a); });
      if (!it.Com_tampa) t.avisos.push("O corpo não inclui a tampa: a Amanco vende a tampa com porta-tampa à parte (cód. 13151, pág. 9).");   // hid:ok ficha Amanco FTC000003
      fam.tipos.splice(fam.tipos.indexOf(t0), 0, t);   // hid:ok ficha Amanco FTC000003
    });
  }
  /* RALOS AMANCO DE SAÍDA LATERAL (26/12/2026): o nome do produto diz "saída lateral" e o desenho da ficha cota a saída de lado; o tipo antigo (saída pelo fundo) fica IGUAL, como
     legado (projeto salvo abre igual). O tipo novo leva o sufixo "-lateral" e NÃO "-ficha": o "Atualizar para as medidas da ficha" (js/hidcaixaficha.js) não o oferece, porque a troca
     levaria a ponta do tubo do fundo para o lado e o tubo atravessaria o corpo do ralo. */
  var AMANCO_LATERAL = { "20500": { C: 114.5, A: 52, B: 94.6, pag: 9 }, "20515": { C: 116.5, A: 52, B: 97.8, pag: 9 }, "10343": { C: 114.5, A: 52, B: 94.6, pag: 9, cinza: true },   /* hid:ok ficha Amanco FTC000036 */
    "20499": { C: 113.8, A: 52, B: 94.6, pag: 11 }, "10342": { C: 113.8, A: 52, B: 94.6, pag: 11, cinza: true } };   /* hid:ok ficha Amanco FTC000036 */
  function fichaRaloLateral(fam) {
    if (fam.id !== "hid-ralo") return;
    fam.tipos.filter(function (t) { return t.valores.Fabricante === "Amanco Wavin" && AMANCO_LATERAL[t.valores.Codigo]; }).forEach(function (t0) {
      var t = JSON.parse(JSON.stringify(t0)), v = t.valores, it = AMANCO_LATERAL[v.Codigo];
      t.id = t0.id + "-lateral"; t.nome = t0.nome + " — medidas da ficha"; t0.legado = true;
      v.Largura = 0.1; v.Profundidade = 0.1; v.Altura = mm(it.A); v.DN_saida = 40; v.Saida_lateral = true; v.Saida_x = mm(it.C - 50); v.Saida_eixo = 0.033;   /* hid:ok ficha Amanco FTC000036: grelha 100, DN 40, eixo lido em escala */
      v.Corpo_cinza = !!it.cinza; v.Grelha_aluminio = !!it.cinza; v.Pagina_cotas = it.pag;
      v.Cotas_ficha = "A=" + it.A + "; B=" + String(it.B).replace(".", ",") + "; C=" + String(it.C).replace(".", ",") + " (Amanco Wavin FT FTC000036, pág. " + it.pag + ")";
      var conf = ["Eixo da saída abaixo do piso: a ficha não o cota (interpretada da ficha, pág. " + it.pag + ": lida em escala no desenho); ponta do bocal = cota C menos meia grelha (100 do nome do produto)"];
      v.Conferir = conf.join("; "); v.A_conferir = true; t.conferir = conf;
      t.avisos = arr(t0.avisos).filter(function (a) { return a !== AV_CONECTOR && !/Tigre/.test(a); });
      fam.tipos.splice(fam.tipos.indexOf(t0), 0, t);   // hid:ok ficha Amanco FTC000036
    });
    /* ⚠ O PADRÃO CONTINUA DE SAÍDA PELO FUNDO (26/12/2026): com o lateral em primeiro, o ralo posto sem escolher o modelo nascia com a boca para um lado só, e unir (UB) a um tubo do outro lado era
       recusado; a descida pronta (test-hid-unir-conexao [11a]) sumiu. O primeiro da lista é o ralo seco cilíndrico de saída CENTRAL (20514, mesma grelha, altura e DN do 20500). */
    var ic = -1; fam.tipos.forEach(function (t, i) { if (ic < 0 && t.valores.Fabricante === "Amanco Wavin" && String(t.valores.Codigo) === "20514") ic = i; });
    if (ic > 0) fam.tipos.unshift(fam.tipos.splice(ic, 1)[0]);
  }
  function enxugar(fam) {
    var usos = USOS_ENXUTOS[fam.id]; if (!usos) return;
    var fica = {};
    usos.forEach(function (re) {
      var t = fam.tipos.filter(function (x) { return re.test(String(x.nome).replace(/^[^—]*— /, "").trim()); })[0];
      if (t) fica[t.id] = 1;
    });
    fam.tipos.forEach(function (t) { if (!fica[t.id]) t.legado = true; });
  }
  /* RALO LINEAR TIGRE: os tipos "Ralo Linear 50/70/90 cm" e "Invisível" do catálogo passam a ter forma (a família do ralo linear). Só o COMPRIMENTO vem do nome do
     produto; Largura, Altura e DN seguem "a conferir" como no catálogo. O "Invisível" é a tampa lisa. Os tipos antigos de hid-ralo ficam ocultos (projeto salvo abre igual). */
  function tigreLinear(fam, e) {
    Cat.porTipo("ralo").forEach(function (it) {
      if (it.fabricante !== "Tigre" || !/Linear/i.test(txt(it.descricao))) return;
      var t = montarTipo(e, it), cm = /(\d+)\s*cm/i.exec(txt(it.descricao));
      /* a pág. do catálogo geral não cota a peça: o comprimento é o do nome do produto ("50cm"), e a origem fica escrita */
      if (cm && t.valores.Comprimento * 100 === Number(cm[1])) t.valores.Cotas_ficha = (t.valores.Cotas_ficha ? t.valores.Cotas_ficha + "; " : "") + "comprimento " + cm[1] + " cm (nome do produto)";   // hid:ok metro para centímetro, só no texto
      if (/Invis/i.test(txt(it.descricao))) { t.valores.Grelha_lisa = true; }
      fam.tipos.push(t);
    });
  }
  /* RALO (15/12/2026): tipos GENÉRICOS (sem marca) além dos do catálogo: quadrado 10x10 e 15x15, redondo Ø100 e o ralo oculto (tampa lisa p/ porcelanato).
     Vão no FIM da lista — o padrão de quem coloca o ralo (o 1º tipo não legado) não muda. Altura e DN: reserva. */
  function raloGenericos(fam) {
    if (fam.id !== "hid-ralo") return;
    [["t-generico-quadrado-10", "Ralo quadrado 10 × 10 cm (genérico)", 0.1, true, false], ["t-generico-quadrado-15", "Ralo quadrado 15 × 15 cm (genérico)", 0.15, true, false],
      ["t-generico-redondo-100", "Ralo redondo Ø 100 mm (genérico)", 0.1, false, false], ["t-generico-oculto-100", "Ralo oculto 10 × 10 cm — tampa lisa para porcelanato (genérico)", 0.1, true, true]].forEach(function (m) {
      var t = fichaQ(m[0], m[1], { Fabricante: "(genérico, sem marca)", Descricao_ficha: m[1], Largura: m[2], Profundidade: m[2], Altura: 0.06, DN_saida: 40, Grelha_quadrada: m[3], Grelha_oculta: m[4] },   /* hid:ok medidas de reserva */
        "Tipo genérico RA (sem fabricante): lado/diâmetro nominal; demais medidas de reserva", ["Altura e DN_saida: medida de reserva (sem fabricante) — conferir com o produto comprado", "Largura e Profundidade: medida nominal do tipo genérico (sem fabricante)"]);
      t.avisos = fam.avisos.slice(); fam.tipos.push(t);
    });
  }
  /* FICHAS TRAMONTINA (assets.tramontina.com.br/upload/tramon/imagens/TEC/<código>FIP001.pdf, pág. 2). Valor: só a New Raggi tem composição que descreve a peça
     (106772 = pia de inox AISI 430 com 1 cuba central, válvula e escorredor duplo, 0,55 × 1,20 m). As cubas de inox da SINAPI são de 12 cm de fundo (86900: 46 × 30;
     100852: 56 × 33) e as destas fichas têm de 14,5 a 20,5 cm: ficam sem código, com o motivo. O sifão sanfonado desenhado vai pela 86883 */
  /* hid:fisica-inicio — cotas da ficha técnica (pág. 2) e códigos da base, fontes no comentário acima */
  var SEM_CUBA_INOX = "cuba de inox sem composição de mesma medida (a SINAPI publica 46 × 30 × 12 e 56 × 33 × 12 cm): cotar com o fornecedor";
  var PIAS_FICHA = [
    ["93041", "New Raggi 40 — pia de apoio inox 120 × 52,5 cm", "93041/527", 1.2, 0.525, 0.13, 0, "106772", "A=525; B=1200; C=400; D=340; E=600; G=222,5; cuba de 13 cm; espelho 28 mm; AISI 430; válvula 3½\"",
      ["Posição e frisos do escorredor, saia da frente e cantos: proporção da foto da ficha"]],
    ["94024", "Lavínia 56 BL — cuba de embutir inox 56 × 34 cm", "94024/102", 0.59, 0.37, 0.17, 0.3, "", "boca 560×340 R80; aba 590×370; fundo 170; ralo a 112 da borda de trás; recorte 550×330 R75; AISI 304; válvula 4½\"",
      ["Distância da parede (30 cm): proporção de um tampo de 60 cm"]],
    ["94007", "Quadrum 50 U — cuba de embutir inox 50 × 40 cm, canto reto", "94007/112", 0.54, 0.44, 0.205, 0.3, "", "boca 500×400 R12; aba 540×440 de cantos chanfrados; fundo 205; ralo a 140 de trás; recorte 500×400 R12; AISI 304 1,0 mm; válvula 4½\"",
      ["Chanfro da aba: proporção do desenho", "Distância da parede (30 cm): proporção de um tampo de 60 cm"]],
    ["93806", "Morgana 60 FX — cuba de sobrepor inox 68,5 × 48,5 cm", "93806/122", 0.685, 0.485, 0.203, 0.3, "", "fora 685×485; boca 600×397; fundo 203; ralo a 342,5 da ponta e 267,5 de trás; recorte 660×460 R30; AISI 304 0,8 mm; válvula 4½\"",
      ["Recorte das torneiras, furos e cantos: proporção do desenho da ficha", "Distância da parede (30 cm): proporção de um tampo de 60 cm"]],
    ["94032", "Isis 2C 34 B6 — cuba dupla de embutir inox 78 × 40 cm", "94032/102", 0.78, 0.398, 0.145, 0.3, "", "fora 780×398; duas bocas 340×340 R100 com 40 entre elas; fundo 145; ralos a 248 da ponta, 284 entre si, 199 de trás; recorte 751×369 R125,3; válvula 4½\"",
      ["Canto da aba: proporção do desenho", "Distância da parede (30 cm): proporção de um tampo de 60 cm"]]
  ];
  function piasInox(fam) {
    if (fam.id !== "hid-pia-cozinha") return;
    fam.servicos = [{ id: "sifao", descricao: "Sifão da pia (desligue \"Com metais\" quando for outra família)", unidade: "un", quantidade: "se(Com_metais; se(Sifao_no_valor; 1; 0); 0)", alternativa: true }];
    PIAS_FICHA.forEach(function (m) {
      var t = fichaQ("t-tramontina-" + m[0], "Tramontina " + m[1] + " (" + m[2] + ")", { Fabricante: "Tramontina", Codigo: m[2], Descricao_ficha: m[1], Largura: m[3], Profundidade: m[4],
        Altura_cuba: m[5], Distancia_parede: m[6], Sifao_no_valor: true, Pagina_cotas: 2, Pagina_ficha: 2,
        Link_ficha: "https://assets.tramontina.com.br/upload/tramon/imagens/TEC/" + m[2].split("/")[0] + "FIP001.pdf", Cotas_ficha: m[8] + " (Tramontina, ficha " + m[2].split("/")[0] + "FIP001, pág. 2)" },   /* hid:ok cotas da ficha */
        "Tramontina, ficha técnica " + m[2].split("/")[0] + "FIP001, pág. 2", m[9]);
      t.codigos = { sifao: "86883" };
      if (m[7]) t.codigo = m[7]; else t.semPreco = SEM_CUBA_INOX;
      t.avisos = ["Orçamento (SINAPI 06/2026): " + (m[7] ? "pia " + m[7] : "cuba SEM código — " + SEM_CUBA_INOX) + "; sifão 86883. A torneira é da família Torneira; a pedra (\"Com pedra\") é cotada à parte."];
      fam.tipos.push(t);
    });
  }
  /* hid:fisica-fim */
  function construir(e) {
    var fam = {
      id: e.id, nome: e.nome, categoria: e.categoria, hospedagem: "livre", pset: PSET, origem: "HidCatalogo", aparelhoPrograma: APARELHO[e.id] || null,
      descricao: e.descricao + " [Gerada do catálogo — não editar à mão; regerar por HidFamilias.]",
      avisos: e.avisos.slice(), sistemas: e.sistemas.slice(),
      parametros: parametrosDe(e), tipos: [], solidos: JSON.parse(JSON.stringify(e.solidos)), conectores: JSON.parse(JSON.stringify(e.conectores)),
      quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: e.nome }
    };
    if (e.cortaPiso) fam.cortaPiso = true;   /* embutida no piso: corta a laje, o contrapiso e o porcelanato (BimEdit.furosDosRalos) */
    if (e.servicos) { fam.servicos = JSON.parse(JSON.stringify(e.servicos)); fam.quantitativo.porServicos = true; }   /* N23: os serviços medidos (a base da caixa d'água) — o orçamento é por eles (js/orcmodelo.js) */
    /* LOTE 1b (28/10/2026): tipos de FICHA escritos à mão (peça sem catálogo em dados-fonte/hidro/catalogos): vêm ANTES do genérico, que continua existindo
       (projeto antigo grava "t-generico"). Cada um leva fabricante, documento, página e a cota lida. */
    arr(e.tiposFicha).forEach(function (tf) { var novo = { id: tf.id, nome: tf.nome, valores: JSON.parse(JSON.stringify(tf.valores)), fonte: tf.fonte, avisos: arr(tf.avisos).slice(), conferir: arr(tf.conferir).slice() }; if (tf.legado) novo.legado = true; fam.tipos.push(novo); });
    if (e.generico) fam.tipos.push(montarGenerico(e));
    else {
      var its = [];
      e.tipos.forEach(function (t) { Cat.porTipo(t).forEach(function (x) { its.push(x); }); });
      its.forEach(function (x) {
        var tp = montarTipo(e, x);
        /* ⚠ RESERVATÓRIO TÉRMICO (26/12/2026): não há preço levantado do produto. Ele NÃO herda o preço do boiler de mesmo volume nem o
           mais alto da família (hidpecas mostrava R$ 9.860,43 de um Albacete 200 L num Heliotek 400 L): sai sem preço, com o aviso */
        if (x.tipo === "reservatorio_termico") tp.semPreco = "sem preço: " + x.fabricante + " " + x.codigo + " não tem composição SINAPI nem preço levantado do produto — cotar com o fornecedor";
        fam.tipos.push(tp);
      });
    }
    if (e.id === "hid-ralo-linear") tigreLinear(fam, e);
    enxugar(fam);
    fichaTigre(fam);
    fichaAmancoCaixa(fam);
    fichaSifonada(fam);
    fichaSifonadaTigre(fam);
    fichaRaloTigre(fam); fichaRaloLateral(fam);
    raloGenericos(fam);
    piasInox(fam);
    cotasTigreRegistro(fam);
    ocultarCaixasSemCota(fam);
    var HFD = carregar("HidFichaDesenho", "hidfichadesenho.js"); if (HFD) HFD.aplicar(fam);   /* torneiras, misturadores e louças com desenho cotado do próprio código */
    /* a miniatura do cartão da família é o tipo que o Colocar insere por padrão (o 1º não legado): o que se vê é o que entra */
    if (/^hid-(caixa-sifonada|ralo|caixa-areia)$/.test(fam.id) || /^hid-tg-(grelha|tampa-cega|porta-grelha|ralo-|girafacil|adaptador-registro)/.test(fam.id)) { var t0 = fam.tipos.filter(function (t) { return !t.legado; })[0]; if (t0) fam.tipoIcone = t0.id; }
    hidraulica(fam);
    return fam;
  }

  /* nome do aparelho no programa de necessidades (HidPrograma): bacia com caixa E bacia com válvula são "bacia".
     null = peça de rede/acessório, não conta como aparelho. Quem mapeia família → chave do HidNormas lê este campo. */
  var APARELHO = { "hid-bacia-caixa-acoplada": "bacia", "hid-bacia-convencional": "bacia", "hid-lavatorio-coluna": "lavatorio", "hid-lavatorio-suspenso": "lavatorio",
    "hid-cuba-apoio": "lavatorio", "hid-pia-cozinha": "pia", "hid-tanque-lavar": "tanque", "hid-mictorio": "mictorio", "hid-chuveiro": "chuveiro",
    "hid-ducha-higienica": "ducha_higienica", "hid-torneira": null, "hid-misturador": null,
    "hid-ducha-eletrica": "chuveiro" };   /* LOTE 3-5 (revisão 13/11): a ducha elétrica Zagonel entra no programa de aparelhos como chuveiro (peso e vazão) */
  var CACHE = null;
  function todas() {
    if (CACHE) return CACHE;
    if (!Cat) throw new Error("hidfamilias: js/hidcatalogo.js não carregou");
    PROBLEMAS = [];
    CACHE = ESPECS.map(construir);
    /* PRESSURIZAÇÃO (js/hidpressao.js): as famílias de cada pressurizador do catálogo (volumetria da ficha), base, união e ponto de força */
    var HPZ = carregar("HidPressao", "hidpressao.js");
    try { if (HPZ && HPZ.familias) HPZ.familias().forEach(function (f) { CACHE.push(JSON.parse(JSON.stringify(f))); }); } catch (eP) {}
    /* HIDRÔMETRO (21/12/2026, pedido do Rogério): a família paramétrica hospedada na parede, com o kit do cavalete e os modelos mais usados (js/hidhidrometro.js) */
    var HHM = carregar("HidHidrometro", "hidhidrometro.js");
    try { if (HHM && HHM.familia) CACHE.push(HHM.familia()); } catch (eH) {}
    /* MISTURADOR DE EMBUTIR (29/12/2026, pedido do Rogério: "sempre que tem água quente e água fria, tem um misturador"): bruto + acabamento (js/hidmistfam.js) */
    var HMF = carregar("HidMistFam", "hidmistfam.js");
    try { if (HMF && HMF.familia) CACHE.push(HMF.familia()); } catch (eM) {}
    return CACHE;
  }
  function porId(id) { var t = todas(), i; for (i = 0; i < t.length; i++) if (t[i].id === id) return t[i]; return null; }
  function ids() { return ESPECS.map(function (e) { return e.id; }); }
  function avisosDoTipo(famId, tipoId) {
    var f = porId(famId), t = null, i;
    if (!f) return [];
    for (i = 0; i < f.tipos.length; i++) if (f.tipos[i].id === tipoId) t = f.tipos[i];
    return t ? t.avisos.slice() : [];
  }
  function problemas() { todas(); return PROBLEMAS.slice(); }
  /* .opfam pelo js/opformato.js (cabeçalho + hash). Devolve o TEXTO do arquivo. */
  function paraOpfam(id, meta) {
    var f = porId(id);
    if (!f) throw new Error("hidfamilias: família \"" + id + "\" não existe");
    if (!OpF) throw new Error("hidfamilias: js/opformato.js não carregou");
    return OpF.familiaParaArquivo(f, meta || { autor: "RA Engenharia", descricao: f.nome + " — gerada do catálogo hidrossanitário" });
  }
  function resumo() { return todas().map(function (f) { return { id: f.id, nome: f.nome, tipos: f.tipos.length, aConferir: f.tipos.filter(function (t) { return t.conferir.length; }).length }; }); }

  function tiposAtivos(id) { var f = porId(id); return f ? f.tipos.filter(function (t) { return !t.oculta; }) : []; }
  var HidFamilias = { todas: todas, porId: porId, tiposAtivos: tiposAtivos, ids: ids, paraOpfam: paraOpfam, avisosDoTipo: avisosDoTipo, problemas: problemas, resumo: resumo, TETO_HIDROMETRO: TETO_HIDROMETRO, TETO_TRIANGULOS: TETO_TRIANGULOS, TETO_CONEXAO_SN: 4800, PSET: PSET, validar: function (id) { return Fam.validar(porId(id)); } };
  global.HidFamilias = HidFamilias;
  if (typeof module !== "undefined" && module.exports) module.exports = HidFamilias;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
