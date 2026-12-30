/* =====================================================================
 * familiasexaust.js — FAMÍLIAS DA EXAUSTÃO DE BANHEIRO SEM JANELA (29/12/2026). Mesma máquina das de acessibilidade (js/familiasacs.js).
 *
 * exa-parede     exaustor na parede externa, com a luva atravessando a parede       exa-teto       o mesmo aparelho no forro
 * exa-luminaria  exaustor de forro com luminária                                     exa-linha      exaustor em linha, dentro do forro, para duto comprido
 * exa-boca       boca regulável no forro (a tomada de ar do exaustor em linha)      exa-veneziana  veneziana autofechante na fachada ou no shaft
 * exa-chapeu     terminal na cobertura                                                exa-grelha-porta  grelha de passagem de ar na porta
 *
 * ⚠ REGRAS (cada uma por um defeito que ela impede):
 *  1. VAZÃO POR TENSÃO. O mesmo SILENT-100 dá 90 m³/h em 127 V e 75 em 220 V: escolher pela vazão "do modelo" erra o banheiro. Vazao_127 e Vazao_220 são dois números.
 *  2. A vazão da ficha é com a BOCA LIVRE; com duto ela cai. Isso está escrito no tipo (Vazao_condicao) e o motor (js/exaustauto.js) diz na tela.
 *  3. MEDIDA COM FONTE. O que a ficha não traz sai "PENDENTE: conferir" (Medida_pendente), nunca um número com cara de catálogo.
 *  4. SINAPI de MG 06/2026 NÃO tem exaustor: o preço é o maior preço público lido, provisório, com a base e o código. Sem preço lido = sem preço.
 *  5. Origem: peças de parede no piso, na face da parede (Z = 0), frente em +Z; as de forro no piso, embaixo do centro. A cota vem de Altura_montagem.
 * ES5, IIFE, sem DOM.  Teste: node tools/test-exaustor.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var FM = dep("FamiliasMob", "./familiasmob.js"); if (!FM) return;
  var P = FM.P, DATA = "2026-12-29", IDS = [], PEND = "PENDENTE: conferir";
  var PB = "polipropileno branco", PP = "plástico preto", GALV = "aço galvanizado", AL = "alumínio (esquadria)", FOSCO = "difusor leitoso", INOX = "aço inox";
  var NOVAS = { "polipropileno branco": "#eaebeb", "aço galvanizado": "#aab0b4", "alumínio (esquadria)": "#d3d6d8", "difusor leitoso": "#ffffff", "aço inox": "#c6cacf", "equipamento verde": "#8cc63f", "plástico": "#d6d8da" };
  Object.keys(NOVAS).forEach(function (k) { if (!FM.CORES[k]) FM.CORES[k] = NOVAS[k]; });
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }

  var CAT = "https://valeclima.com.br/_files/ugd/106d20_5a5a7bfa968e4eab8e9dbb50d3dce52c.pdf", SIL = "https://statics.solerpalau.com/media/import/documentation/EN_SILENT.pdf", AEC = "https://www.aecweb.com.br/produto/";
  var LEIT = " (o desenho da ficha não dá nome às cotas: face, saliência e bocal são leitura nossa, conferir)";
  /* AS FICHAS LIDAS (29/12/2026): fabricante, modelo, medidas, endereço */
  var FICHA = {
    s100: ["Soler & Palau", "SILENT-100 CZ", "face de 158 mm, 109,3 mm de fundo, bocal Ø 98,9 mm de 84,6 mm" + LEIT, SIL], s100t: ["Soler & Palau", "SILENT-100 CRZ (temporizador)", "as medidas do SILENT-100: face de 158 mm, 109,3 mm de fundo, bocal Ø 98,9 mm" + LEIT, SIL],
    s200: ["Soler & Palau", "SILENT-200 CZ", "face de 180 mm, 119 mm de fundo, bocal Ø 118 mm de 89 mm" + LEIT, SIL], s200t: ["Soler & Palau", "SILENT-200 CRZ (temporizador)", "as medidas do SILENT-200: face de 180 mm, 119 mm de fundo, bocal Ø 118 mm" + LEIT, SIL],
    s300: ["Soler & Palau", "SILENT-300 CZ PLUS", "face de 214 mm, 148,8 mm de fundo, bocal Ø 146,5 mm" + LEIT, SIL],
    itc100: ["ITC Exaustores", "ITC 100", "grade de 170 × 170 mm, corpo Ø 98 mm, saída e furo de 100 mm, hélice de 90 mm; o fundo não está na ficha: conferir", AEC + "exaustor-itc-100/25290"],
    itclux: ["ITC Exaustores", "ITC Lux", "grade de 170 × 170 mm, corpo Ø 98 mm, saída e furo de 100 mm, soquete para duas lâmpadas; o fundo e a altura do vidro não estão na ficha: conferir", AEC + "exaustor-itc-lux/25287"],
    td250: ["Soler & Palau", "TD-MIXVENT TD-250/100", "303 mm de comprimento, corpo Ø 176 mm, altura 188 mm, bocal Ø 97 mm, eixo a 115 mm da base", CAT], td350: ["Soler & Palau", "TD-MIXVENT TD-350/125", "303 mm de comprimento, corpo Ø 176 mm, altura 188 mm, bocal Ø 123 mm, eixo a 115 mm da base", CAT],
    td500: ["Soler & Palau", "TD-MIXVENT TD-500/150", "295 mm de comprimento, corpo Ø 200 mm, altura 212 mm, bocal Ø 147 mm, eixo a 127 mm da base", CAT],
    boc100: ["Soler & Palau", "BOC-100", "bocal Ø 100 mm, aba Ø 137 mm, 47 mm de altura", CAT], perw: ["Soler & Palau", "PER-100 W", "123 × 123 mm, 12 mm de espessura, passagem Ø 98 mm", CAT],
    itc150: ["ITC Exaustores", "Grade com aletas móveis, 150 mm", "duto de 150 mm, aletas que fecham sozinhas, ABS com proteção UV; a medida de fora não está na ficha: conferir", AEC + "grade-com-aletas-moveis/139143"],
    ags: ["TROX", "AGS-T", "grelha de porta de alumínio com contramoldura, lâminas fixas em V; área livre da tabela do fabricante", "https://cdn.trox.de/public/bc2b876dd0924db4/40e8ff3276726da5bbefe5aaafec5ce0/c1001_ah_vat.pdf"]
  };
  var ORSE = [277.96, "ORSE-SE 05/2026, código 11148 (exaustor para banheiro Ventokit C 80 A ou similar, fornecido e instalado)"], SEINF = [175.36, "SEINFRA-CE tabela 028.1, código C3873 (grelha de alumínio até 0,25 m², fornecida e montada)"];
  var PRECO = [
    P("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, SEM BDI: o maior preço público lido (provisório). A SINAPI de MG 06/2026 não tem exaustor"), P("Fonte_preco", "texto", "", "Catálogo e preço", "De onde veio o preço"), P("Data_preco", "texto", "", "Catálogo e preço", "Data da consulta (AAAA-MM-DD)"),
    P("Peca_catalogo", "texto", "", "Catálogo e preço", "Identificador da peça na referência de mercado"), P("Preco_provisorio", "simnao", false, "Catálogo e preço", "Preço provisório: cotar com o fornecedor"), P("Motivo_preco", "texto", "", "Catálogo e preço", "Por que o preço é provisório"),
    P("Medida_fonte", "texto", PEND, "Catálogo e preço", "De onde vieram as medidas"), P("Medida_pendente", "simnao", false, "Catálogo e preço", "Medida sem fonte lida: conferir antes de executar"),
    P("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha de onde saíram as medidas (referência: pode ser outro equivalente)"), P("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"), P("Link_ficha", "texto", "", "Catálogo e preço", "Endereço da ficha")
  ];
  var PAR = [
    P("Vazao_127", "numero", 0, "Ventilação", "Vazão da ficha em 127 V, 60 Hz (m³/h); 0 = a ficha não traz"), P("Vazao_220", "numero", 0, "Ventilação", "Vazão da ficha em 220 V, 60 Hz (m³/h); 0 = a ficha não traz"), P("Vazao_condicao", "texto", "boca livre: com duto a vazão cai, conferir na curva do fabricante", "Ventilação", "Em que condição a vazão foi medida"),
    P("Ruido_dBA", "numero", 0, "Ventilação", "Ruído da ficha em 127 V (dB(A)); 0 = a ficha não traz"), P("Potencia_W", "numero", 0, "Elétrica", "Potência em 127 V (W)"), P("Tensao_V", "texto", "127", "Elétrica", "Tensão do aparelho", "instancia"),
    P("Temporizador", "texto", "", "Elétrica", "Regulagem do atraso para desligar"), P("Acionamento", "texto", "com a luz do banheiro", "Elétrica", "Como liga: com a luz, com a luz e desligando depois, ou sempre ligado", "instancia"), P("Peso_kg", "numero", 0, "Propriedades físicas", "Peso da peça (kg); 0 = a ficha não traz"),
    P("Vazao_exigida", "numero", 0, "Ventilação", "Vazão exigida no cômodo (m³/h), calculada", "instancia")
  ];
  function ALT(v, d) { return P("Altura_montagem", "comprimento", v, "Restrições", d, "instancia"); }
  /* m = [chave da ficha, pendente?] */
  function T(id, nome, v, m, p, motivo) {
    var q = m && FICHA[m[0]]; if (q) { v.Fabricante = q[0]; v.Modelo = q[1]; v.Link_ficha = q[3]; }
    v.Medida_fonte = q ? q[0] + " " + q[1] + ": " + q[2] : PEND; v.Medida_pendente = !q || !!m[1];
    if (p) { v.Preco_unitario = p[0]; v.Fonte_preco = "PROVISÓRIO: maior preço público lido, " + p[1]; v.Data_preco = DATA; v.Peca_catalogo = "EXA-" + id.toUpperCase(); v.Preco_provisorio = true; v.Motivo_preco = motivo || "sem composição SINAPI com preço: cotar com o fornecedor"; }
    return { id: id, nome: nome, valores: v };
  }
  function fam(o) {
    var f = FM.def({ id: o.id, nome: o.nome, categoria: "equipamento", descricao: o.descricao, semOrigem: true, centro: o.centro, parametros: o.parametros.concat(PRECO), tipos: o.tipos, gerar: o.gerar });
    f.descricao = o.descricao; f.disciplina = "climatizacao"; delete f.previa;
    f.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: o.quant || o.nome };
    if (o.conectores) f.conectores = o.conectores; if (o.avisos) f.avisos = o.avisos; IDS.push(o.id); return f;
  }
  var PAREDE = " Origem no piso, na face da parede; a frente aponta para dentro do cômodo.", FORRO = " Origem no piso, embaixo do centro da peça.";

  /* ------------------------------------------------------------ o MESMO aparelho na parede e no teto
   * lado(c, teto, y): devolve chapa e disco no referencial da peça: u para a direita, w para cima (ou para o fundo), prof = distância da face para DENTRO do cômodo.
   * ⚠ um desenho só: duas cópias (uma da parede, outra do teto) acabariam com medidas diferentes para o mesmo produto. */
  function lado(c, teto, y) {
    return {
      chapa: function (m, u, w, L, H, p0, p1, r) { if (teto) c.caixaR(m, u, y - p1, w, L, p1 - p0, H, r, { k: 3 }); else c.caixaR(m, u, y + w - H / 2, (p0 + p1) / 2, L, H, p1 - p0, r, { k: 3 }); },
      disco: function (m, u, w, r, p0, p1, seg) { if (teto) c.cil(m, u, y - p1, w, r, p1 - p0, { seg: seg || 36 }); else c.cilH(m, u, y + w, (p0 + p1) / 2, r, p1 - p0, "z", { seg: seg || 36 }); },
      cupula: function (m, r, h, p0) { if (teto) c.elipsoide(m, 0, y - p0, 0, r, h, r, { seg: 32 }); else c.elipsoide(m, 0, y, p0, r, r, h, { seg: 32 }); }
    };
  }
  /* face, saliência, bocal (Ø e comprimento), estilo da frente */
  function aparelho(c, v, teto, estilo) {
    var y = num(v.Altura_montagem, 2.3), G = lado(c, teto, y), F = v.Face, S = v.Saliencia, r = v.Bocal_diametro / 2, B = v.Bocal_comprimento, i;
    G.disco(PB, 0, 0, r, -B, 0.002); G.disco(PP, 0, 0, r - 0.004, -B - 0.0006, -B + 0.002);      /* bocal que entra no duto, com a aba antirretorno no fundo */
    G.chapa(PB, 0, 0, 2 * r - 0.012, 0.0022, -B - 0.0022, -B, 0.0008); G.chapa(PB, 0, 0, 0.0022, 2 * r - 0.012, -B - 0.0022, -B, 0.0008);
    if (estilo === "silent") {
      /* base, fresta em volta (por onde o ar entra) e tampa lisa à frente */
      G.chapa(PB, 0, 0, F, F, 0, S * 0.42, 0.005); G.chapa(PP, 0, 0, F - 0.016, F - 0.016, S * 0.4, S * 0.66, 0.002); G.chapa(PB, 0, 0, F - 0.006, F - 0.006, S * 0.64, S, 0.005);
      [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { G.chapa(PB, a * (F / 2 - 0.02), b * (F / 2 - 0.02), 0.012, 0.012, S * 0.38, S * 0.68, 0.002); }); });
      G.disco("equipamento verde", F / 2 - 0.022, -F / 2 + 0.018, 0.0024, S - 0.001, S + 0.0008, 14); G.chapa("plástico", -F / 2 + 0.034, -F / 2 + 0.018, 0.026, 0.004, S - 0.001, S + 0.0004, 0.0004);
      return;
    }
    /* grade com aletas: moldura, fundo escuro, hélice e motor atrás, aletas inclinadas à frente */
    var ab = 0.0145, L = F - 2 * ab, n = Math.round(L / 0.017); G.chapa(PP, 0, 0, L + 0.004, L + 0.004, 0.0005, 0.002, 0.0005);
    [-1, 1].forEach(function (s) { G.chapa(PB, s * (F - ab) / 2, 0, ab, F, 0, S, 0.004); G.chapa(PB, 0, s * (F - ab) / 2, F, ab, 0, S, 0.004); });
    if (estilo === "luz") {
      /* luminária: grade em volta (ar) e vidro leitoso no meio */
      var rv = F * 0.36; G.chapa(PB, 0, 0, L, L, 0.002, S * 0.5, 0.002); [0.0, 1].forEach(function (k) { for (i = 0; i < 9; i++) { var u = -L / 2 + (i + 0.5) * L / 9; G.chapa(PP, k ? u : (u < 0 ? -1 : 1) * (L / 2 - 0.007), k ? (i % 2 ? 1 : -1) * (L / 2 - 0.007) : u, k ? L / 9 - 0.005 : 0.007, k ? 0.007 : L / 9 - 0.005, S * 0.48, S * 0.53, 0.0006); } });
      G.disco(INOX, 0, 0, rv + 0.003, S * 0.45, S * 1.0, 40); G.cupula(FOSCO, rv, v.Altura_vidro, S * 0.9); return;
    }
    G.disco("plástico", 0, 0, 0.017, 0.001, S * 0.35, 20); for (i = 0; i < 5; i++) { var a5 = i * Math.PI * 2 / 5; for (var q = 1; q <= 3; q++) G.disco("plástico", Math.cos(a5 + q * 0.13) * (0.012 + q * 0.0095), Math.sin(a5 + q * 0.13) * (0.012 + q * 0.0095), 0.0075 + q * 0.0008, 0.0022, 0.0042, 14); }
    for (i = 0; i < n; i++) G.chapa(PB, 0, -L / 2 + (i + 0.5) * L / n, L, L / n * 0.55, S * 0.4, S * 0.86, 0.0016);
  }
  var DIM = [P("Face", "comprimento", 0.158, "Dimensões", "Lado da frente quadrada"), P("Saliencia", "comprimento", 0.0247, "Dimensões", "Quanto a frente sai da parede ou do forro"), P("Bocal_diametro", "comprimento", 0.0989, "Dimensões", "Diâmetro do bocal"), P("Bocal_comprimento", "comprimento", 0.0846, "Dimensões", "Quanto o bocal entra"), P("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa no bocal (mm)")];
  function sil(F, tot, boc, D, duto, q127, q220, db, w, kg, tmp) { return { Face: F, Saliencia: Math.round((tot - boc) * 1e4) / 1e4, Bocal_diametro: D, Bocal_comprimento: boc, Duto_mm: duto, Vazao_127: q127, Vazao_220: q220, Ruido_dBA: db, Potencia_W: w, Peso_kg: kg, Temporizador: tmp ? "1 a 30 minutos" : "" }; }
  function tiposSilent() {
    return [T("silent-100", "S&P SILENT-100, 90 m³/h em 127 V", sil(0.158, 0.1093, 0.0846, 0.0989, 100, 90, 75, 34, 8, 0.57), ["s100"], ORSE), T("silent-100-tempo", "S&P SILENT-100 com temporizador, 90 m³/h", sil(0.158, 0.1093, 0.0846, 0.0989, 100, 90, 75, 34, 8, 0.57, true), ["s100t"], ORSE),
      T("itc-100", "ITC 100, 98 m³/h", { Face: 0.17, Saliencia: 0.02, Bocal_diametro: 0.098, Bocal_comprimento: 0.08, Duto_mm: 100, Vazao_127: 98, Vazao_220: 98, Potencia_W: 16, Estilo: "grade" }, ["itc100", true], ORSE),
      T("silent-200", "S&P SILENT-200, 180 m³/h em 127 V", sil(0.18, 0.119, 0.089, 0.118, 125, 180, 145, 46, 20, 0.77), ["s200"], ORSE), T("silent-200-tempo", "S&P SILENT-200 com temporizador, 180 m³/h", sil(0.18, 0.119, 0.089, 0.118, 125, 180, 145, 46, 20, 0.77, true), ["s200t"], ORSE),
      T("silent-300", "S&P SILENT-300 PLUS, 330 m³/h em 127 V", sil(0.214, 0.1488, 0.1133, 0.1465, 150, 330, 340, 48, 21, 1.25), ["s300"], ORSE)];
  }
  var EST = P("Estilo", "texto", "silent", "Dimensões", "Frente: tampa lisa (silent) ou grade com aletas (grade)");
  function conArF(y) { return { id: "ar", nome: "Saída de ar", sistema: "ar", dn: "Duto_mm", x: "0", y: y, z: "0", papel: "saida", dir: { x: 0, y: 1, z: 0 }, opcional: true, origemPos: "desenho", aConferir: "o bocal da ficha" }; }
  function conEl(y, z) { return { id: "forca", nome: "Força", sistema: "eletrica", dn: "20", x: "0.05", y: y, z: z, papel: "entrada", dir: z === "0" ? { x: 0, y: 1, z: 0 } : { x: 0, y: 0, z: -1 }, opcional: true, origemPos: "desenho", aConferir: "entrada do cabo: conferir no manual do modelo comprado" }; }

  fam({ id: "exa-parede", nome: "Exaustor de banheiro, na parede", parametros: DIM.concat([EST, ALT(2.3, "Do piso ao centro do aparelho")], PAR), tipos: tiposSilent(), quant: "Exaustor de banheiro para parede",
    descricao: "Exaustor axial na parede externa: o ar sai direto pela fachada, pela luva que atravessa a parede. Ligação com a luz do banheiro." + PAREDE, conectores: [conEl("Altura_montagem", "0 - 0.002")], gerar: function (c, v) { aparelho(c, v, false, v.Estilo === "grade" ? "grade" : "silent"); } });
  fam({ id: "exa-teto", nome: "Exaustor de banheiro, no forro", centro: true, parametros: DIM.concat([EST, ALT(2.4, "Do piso ao forro (a face do forro)")], PAR), tipos: tiposSilent(), quant: "Exaustor de banheiro para forro",
    descricao: "Exaustor axial encaixado no forro, ligado por duto à fachada, à cobertura ou ao shaft. O fabricante indica duto curto." + FORRO, conectores: [conArF("Altura_montagem + Bocal_comprimento"), conEl("Altura_montagem + 0.03", "0")], gerar: function (c, v) { aparelho(c, v, true, v.Estilo === "grade" ? "grade" : "silent"); } });
  fam({ id: "exa-luminaria", nome: "Exaustor de forro com luminária", centro: true, parametros: DIM.concat([P("Altura_vidro", "comprimento", 0.045, "Dimensões", "Altura do vidro da luminária"), ALT(2.4, "Do piso ao forro (a face do forro)")], PAR), quant: "Exaustor de banheiro com luminária",
    tipos: [T("itc-lux", "ITC Lux, 98 m³/h, com luminária", { Face: 0.17, Saliencia: 0.02, Bocal_diametro: 0.098, Bocal_comprimento: 0.08, Duto_mm: 100, Vazao_127: 98, Vazao_220: 98, Potencia_W: 16 }, ["itclux", true], ORSE, "preço de exaustor sem luminária: cotar com o fornecedor")],
    descricao: "Exaustor de forro com luminária para duas lâmpadas no mesmo aparelho." + FORRO, conectores: [conArF("Altura_montagem + Bocal_comprimento"), conEl("Altura_montagem + 0.03", "0")], gerar: function (c, v) { aparelho(c, v, true, "luz"); } });

  /* ------------------------------------------------------------ EXAUSTOR EM LINHA (eixo em X, pendurado pela base) */
  fam({ id: "exa-linha", nome: "Exaustor em linha, dentro do forro", centro: true, quant: "Exaustor helicocentrífugo em linha",
    parametros: [P("Comprimento", "comprimento", 0.303, "Dimensões", "De bocal a bocal"), P("Corpo_diametro", "comprimento", 0.176, "Dimensões", "Diâmetro do corpo"), P("Altura", "comprimento", 0.188, "Dimensões", "Altura com a caixa de ligação"), P("Bocal_diametro", "comprimento", 0.097, "Dimensões", "Diâmetro do bocal"), P("Eixo_base", "comprimento", 0.115, "Dimensões", "Do eixo à base de fixação"), P("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa no bocal (mm)"), ALT(2.55, "Do piso ao eixo do aparelho")].concat(PAR),
    tipos: [T("td-250", "S&P TD-250/100, 260 m³/h", { Vazao_127: 260, Ruido_dBA: 36, Potencia_W: 37, Peso_kg: 2 }, ["td250"]), T("td-350", "S&P TD-350/125, 380 m³/h", { Bocal_diametro: 0.123, Duto_mm: 125, Vazao_127: 380, Ruido_dBA: 34, Potencia_W: 43, Peso_kg: 2 }, ["td350"]),
      T("td-500", "S&P TD-500/150, 580 m³/h", { Comprimento: 0.295, Corpo_diametro: 0.2, Altura: 0.212, Bocal_diametro: 0.147, Eixo_base: 0.127, Duto_mm: 150, Vazao_127: 580, Ruido_dBA: 39, Potencia_W: 70, Peso_kg: 2.7 }, ["td500"])],
    descricao: "Exaustor helicocentrífugo instalado no meio do duto, dentro do forro: vence duto comprido e deixa o ruído longe do banheiro." + FORRO, avisos: ["Sem preço público lido para o exaustor em linha: cotar com o fornecedor."],
    conectores: [{ id: "entrada", nome: "Entrada de ar", sistema: "ar", dn: "Duto_mm", x: "0 - Comprimento / 2", y: "Altura_montagem", z: "0", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, opcional: true, origemPos: "desenho" }, { id: "saida", nome: "Saída de ar", sistema: "ar", dn: "Duto_mm", x: "Comprimento / 2", y: "Altura_montagem", z: "0", papel: "saida", dir: { x: 1, y: 0, z: 0 }, opcional: true, origemPos: "desenho" }],
    gerar: function (c, v) {
      var y = num(v.Altura_montagem, 2.55), L = v.Comprimento, R = v.Corpo_diametro / 2, r = v.Bocal_diametro / 2, B = v.Eixo_base, bo = 0.045, co = 0.05, m = L / 2 - bo - co;
      [-1, 1].forEach(function (s) { c.cilH(PB, s * (L / 2 - bo / 2), y, 0, r, bo, "x", { seg: 32 }); c.cilH(PP, s * (L / 2 - 0.0002), y, 0, r - 0.004, 0.001, "x", { seg: 32 }); [0.012, 0.026].forEach(function (q) { c.cilH("plástico", s * (L / 2 - q), y, 0, r + 0.0012, 0.003, "x", { seg: 32 }); });
        c.cilH(PB, s * (m + co / 2), y, 0, s > 0 ? r + 0.004 : R, co, "x", { seg: 36, r2: s > 0 ? R : r + 0.004 }); c.cilH(INOX, s * m, y, 0, R + 0.003, 0.012, "x", { seg: 36 }); });
      c.cilH(PB, 0, y, 0, R, 2 * m, "x", { seg: 40 }); c.caixaR(PB, 0, y + R - 0.012, 0, 0.09, Math.max(0.03, v.Altura - B - R + 0.012), 0.08, 0.004, { k: 2 }); c.cil(PP, 0.052, y + R + 0.004, 0, 0.007, 0.012, { seg: 14, rotZ: 90 });
      /* base de fixação: pés e chapa. ⚠ a base fica para CIMA (pendurado na laje) */
      c.caixaR(PB, 0, y + B - 0.006, 0, 0.12, 0.006, 0.11, 0.002, { k: 1 }); [-1, 1].forEach(function (s) { c.caixaR(PB, 0, y + R * 0.6, s * 0.047, 0.1, B - R * 0.6 - 0.002, 0.006, 0.002, { k: 1 }); });
    } });

  /* ------------------------------------------------------------ BOCA, VENEZIANA, CHAPÉU E GRELHA */
  fam({ id: "exa-boca", nome: "Boca de exaustão regulável, no forro", centro: true, quant: "Boca de exaustão regulável", parametros: [P("Aba", "comprimento", 0.137, "Dimensões", "Diâmetro da aba"), P("Bocal_diametro", "comprimento", 0.1, "Dimensões", "Diâmetro do bocal"), P("Altura", "comprimento", 0.047, "Dimensões", "Altura do bocal"), P("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa (mm)"), ALT(2.4, "Do piso ao forro")],
    tipos: [T("boc-100", "S&P BOC-100", {}, ["boc100"])], descricao: "Boca redonda no forro, com disco que regula a passagem. É por onde o ar entra quando o exaustor fica em linha." + FORRO, conectores: [conArF("Altura_montagem + Altura")],
    gerar: function (c, v) { var y = num(v.Altura_montagem, 2.4), R = v.Aba / 2, r = v.Bocal_diametro / 2; c.cil(PB, 0, y, 0, r, v.Altura, { seg: 36 }); c.cil(PB, 0, y - 0.006, 0, R - 0.006, 0.006, { seg: 40, r2: R }); c.cil(PP, 0, y - 0.0066, 0, r - 0.003, 0.001, { seg: 36 }); c.cil(PB, 0, y - 0.02, 0, r * 0.62, 0.005, { seg: 36, r2: r * 0.74 }); c.cil(PB, 0, y - 0.0205, 0, r * 0.56, 0.0008, { seg: 36, r2: r * 0.62 }); c.cil(INOX, 0, y - 0.016, 0, 0.004, 0.016, { seg: 14 }); } });
  fam({ id: "exa-veneziana", nome: "Veneziana autofechante", quant: "Veneziana autofechante para exaustor", parametros: [P("Lado", "comprimento", 0.123, "Dimensões", "Lado da moldura"), P("Espessura", "comprimento", 0.012, "Dimensões", "Quanto sai da parede"), P("Passagem", "comprimento", 0.098, "Dimensões", "Diâmetro da passagem"), P("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa (mm)"), P("Luva", "comprimento", 0, "Dimensões", "Comprimento da luva que atravessa a parede", "instancia"), ALT(2.5, "Do piso ao centro")],
    tipos: [T("per-100", "S&P PER-100 W, duto de 100 mm", {}, ["perw"]), T("itc-150", "ITC com aletas móveis, duto de 150 mm", { Lado: 0.19, Passagem: 0.148, Duto_mm: 150, Espessura: 0.018 }, ["itc150", true]), T("125", "Duto de 125 mm", { Lado: 0.155, Passagem: 0.123, Duto_mm: 125, Espessura: 0.015 }, null)],
    descricao: "Terminal do lado de fora: as aletas abrem com o ar do exaustor e fecham sozinhas quando ele para, sem deixar entrar vento, chuva e bicho. Leva a luva que atravessa a parede. Origem no piso, na face de FORA da parede; a frente aponta para fora.",
    gerar: function (c, v) {
      var y = num(v.Altura_montagem, 2.5), L = v.Lado, E = v.Espessura, r = v.Passagem / 2, ab = (L - 2 * r) / 2, luva = num(v.Luva, 0), n = 4, i;
      c.caixaR(PB, 0, y - L / 2, 0.0015, L, L, 0.003, 0.001, { k: 1 }); [-1, 1].forEach(function (s) { c.caixaR(PB, s * (L - ab) / 2, y - L / 2, E / 2, ab, L, E, 0.003, { k: 2 }); c.caixaR(PB, 0, y + s * (L - ab) / 2 - ab / 2, E / 2, L, ab, E, 0.003, { k: 2 }); });
      var A = L - 2 * ab, h = A / n; for (i = 0; i < n; i++) { c.caixaR(PB, 0, y - A / 2 + i * h, E * 0.55 + 0.001, A - 0.003, h - 0.0012, 0.0035, 0.0012, { k: 1 }); c.caixaR(PB, 0, y - A / 2 + i * h, E * 0.55 + 0.004, A - 0.003, 0.005, 0.005, 0.0015, { k: 1 }); }
      if (luva > 0.01) c.cilH("plástico", 0, y, -luva / 2, r, luva, "z", { seg: 32 });
    } });
  fam({ id: "exa-chapeu", nome: "Terminal de exaustão na cobertura", centro: true, quant: "Terminal de exaustão com chapéu", parametros: [P("Diametro", "comprimento", 0.1, "Dimensões", "Diâmetro do duto"), P("Altura", "comprimento", 0.35, "Dimensões", "Do telhado ou da laje ao chapéu"), P("Duto_mm", "numero", 100, "Dimensões", "Duto (mm)")],
    tipos: [T("100", "Duto de 100 mm", {}, null), T("125", "Duto de 125 mm", { Diametro: 0.125, Duto_mm: 125 }, null), T("150", "Duto de 150 mm", { Diametro: 0.15, Duto_mm: 150 }, null)],
    descricao: "Terminal com chapéu contra chuva e tela contra inseto, em cima do telhado ou da laje, com a gola de vedação. Origem no centro, na face de cima da cobertura.", avisos: ["Medidas do terminal sem ficha lida: conferir."],
    gerar: function (c, v) { var r = v.Diametro / 2, H = v.Altura, i; c.cil(GALV, 0, 0, 0, r * 2.1, 0.004, { seg: 32 }); c.cil(GALV, 0, 0.004, 0, r * 1.35, 0.06, { seg: 32, r2: r * 1.04 }); c.cil(GALV, 0, 0, 0, r, H - 0.07, { seg: 32 }); c.cil(PP, 0, H - 0.07, 0, r * 0.96, 0.05, { seg: 24 }); for (i = 0; i < 4; i++) { var a = i * Math.PI / 2 + 0.4; c.caixa(GALV, Math.cos(a) * r * 0.98, H - 0.09, Math.sin(a) * r * 0.98, 0.012, 0.08, 0.012); } c.cil(GALV, 0, H - 0.02, 0, r * 1.75, 0.075, { seg: 32, r2: 0.004 }); c.cil(GALV, 0, H - 0.026, 0, r * 1.75, 0.006, { seg: 32 }); } });
  /* TROX AGS: largura, altura (mm) e área livre (cm²) da tabela do fabricante */
  var AGS = [[325, 125, 110], [425, 125, 145], [325, 165, 155], [525, 125, 180], [425, 165, 207], [325, 225, 240], [525, 165, 259], [425, 225, 320], [525, 225, 400]];
  fam({ id: "exa-grelha-porta", nome: "Grelha de passagem de ar na porta", centro: true, quant: "Grelha de porta de alumínio", parametros: [P("Largura", "comprimento", 0.325, "Dimensões", "Largura"), P("Altura", "comprimento", 0.165, "Dimensões", "Altura"), P("Area_livre_cm2", "numero", 155, "Ventilação", "Área livre da tabela do fabricante (cm²)"), P("Espessura_porta", "comprimento", 0.035, "Dimensões", "Espessura da folha da porta", "instancia"), ALT(0.2, "Do piso à borda de baixo da grelha")],
    tipos: AGS.map(function (q) { return T("ags-" + q[0] + "x" + q[1], "TROX AGS-T " + q[0] + " × " + q[1] + " mm, " + q[2] + " cm² livres", { Largura: q[0] / 1000, Altura: q[1] / 1000, Area_livre_cm2: q[2] }, ["ags"], SEINF, "preço de grelha de alumínio até 0,25 m²: cotar a grelha de porta"); }),
    descricao: "Grelha de alumínio com lâminas em V na parte de baixo da porta: deixa o ar entrar quando o exaustor liga, sem dar visão. Origem no piso, no meio da espessura da porta.",
    gerar: function (c, v) {
      var y = num(v.Altura_montagem, 0.2), L = v.Largura, H = v.Altura, e = v.Espessura_porta, ab = 0.018, n = Math.max(4, Math.round((H - 2 * ab) / 0.0165)), h = (H - 2 * ab) / n, i;
      [-1, 1].forEach(function (s) { var z = s * (e / 2 + 0.002); [-1, 1].forEach(function (q) { c.caixaR(AL, q * (L - ab) / 2, y, z, ab, H, 0.004, 0.0015, { k: 1 }); c.caixaR(AL, 0, y + (q > 0 ? H - ab : 0), z, L, ab, 0.004, 0.0015, { k: 1 }); }); });
      /* cada lâmina em V: duas abas inclinadas que se encontram no meio da porta (por isso não dá para ver do outro lado) */
      for (i = 0; i < n; i++) { var yb = y + ab + i * h; c.caixa(AL, 0, yb + h * 0.5, 0, L - 2 * ab, 0.0016, e * 0.24); [-1, 1].forEach(function (s) { c.caixa(AL, 0, yb + h * 0.25, s * e * 0.2, L - 2 * ab, 0.0016 + h * 0.28, e * 0.18); c.caixa(AL, 0, yb, s * e * 0.4, L - 2 * ab, 0.0016 + h * 0.28, e * 0.2); }); }
    } });

  FM.registrar();
  var FamiliasExaust = { IDS: IDS, FICHA: FICHA, AGS: AGS, MATERIAIS: NOVAS, DATA_PRECO: DATA };
  global.FamiliasExaust = FamiliasExaust;
  if (typeof module !== "undefined" && module.exports) module.exports = FamiliasExaust;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
